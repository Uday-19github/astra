/**
 * @file src/routes/auth.routes.ts
 * @description Route definitions for admin authentication endpoints.
 */

import { Router } from 'express';
import { authController } from '@/controllers/auth.controller';
import { authLimiter } from '@/middleware/rateLimit.middleware';

import { completeRecovery, requestRecovery } from '@/controllers/recovery.controller';
import rateLimit from 'express-rate-limit';

const recoveryLimit = rateLimit({ windowMs: 900000, limit: 5, standardHeaders: true, legacyHeaders: false,
  message: { message: 'Too many recovery attempts. Try again in 15 minutes.' } });
const router = Router();
router.use((_req, res, next) => { res.set('Cache-Control', 'private, no-store'); next(); });

router.post('/recovery', recoveryLimit, requestRecovery);
router.post('/reset', recoveryLimit, completeRecovery);
router.get('/me', authController.me);
router.post('/login', authLimiter, authController.login);
router.post('/logout', authController.logout);

export default router;
