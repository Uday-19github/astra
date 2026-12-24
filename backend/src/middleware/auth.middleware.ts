import { NextFunction, Request, Response } from 'express';
import { ApiError } from '@/utils/ApiError';
import { extractBearerToken } from '@/utils/auth.utils';
import { canAccess } from '@/utils/permissions';
import { authService } from '@/services/auth.service';

export async function authMiddleware(req: Request, res: Response, next: NextFunction): Promise<void> {
  res.set('Cache-Control', 'private, no-store');
  try {
    const admin = await authService.current(req.cookies?.accessToken ?? extractBearerToken(req.header('Authorization')));
    if (!admin) return next(ApiError.unauthorized('Authentication required'));
    if (!canAccess(admin.role, req.baseUrl, req.path, req.method)) return next(ApiError.forbidden());
    req.user = { id: String(admin._id), email: admin.email, role: admin.role };
    next();
  } catch (error) {
    next(error);
  }
}
