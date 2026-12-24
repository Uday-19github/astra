import { createHash, randomBytes } from 'node:crypto';
import bcrypt from 'bcrypt';
import { createMailTransport } from '@/services/mail.service';
import type { RequestHandler } from 'express';
import { env } from '@/config/env';
import { Admin } from '@/models/Admin';
import { ApiError } from '@/utils/ApiError';
import { logger } from '@/utils/logger';

function digest(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

async function sendRecovery(email: string) {
  const token = randomBytes(32).toString('hex');
  const admin = await Admin.findOneAndUpdate(
    { email, disabled: { $ne: true } },
    { $set: { recoveryHash: digest(token), recoveryExpiry: new Date(Date.now() + 15 * 60_000) } },
  );
  if (!admin) return;
  const transport = createMailTransport();
  await transport.sendMail({
    from: env.mailFrom, to: admin.email, subject: 'Reset your TechVistar password',
    html: '<p><img src="' + env.clientUrl + '/brand/email.png" width="190" alt="TechVistar"></p><p>Reset your password within 15 minutes.</p>' +
      '<p><a href="' + env.clientUrl + '/admin/recovery#' + token + '">Reset password</a></p>' +
      '<p>If you did not request this change, ignore this message.</p>',
    text: 'TechVistar — Use this link within 15 minutes to change your password. If you did not request it, ignore this message.\n' +
      env.clientUrl + '/admin/recovery#' + token,
  });
}

export const requestRecovery: RequestHandler = (req, res) => {
  res.set('Cache-Control', 'no-store');
  if (!env.mailHost || !env.mailUser || !env.mailPass || !env.mailFrom) {
    res.status(503).json({ message: 'Email recovery is unavailable. Contact your workspace administrator.' });
    return;
  }
  const email = req.body?.email;
  if (typeof email !== 'string' || email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
    res.status(422).json({ message: 'Enter a valid email address.' });
    return;
  }
  void sendRecovery(email.trim().toLowerCase()).catch(() => logger.error('[Recovery] Delivery failed'));
  res.status(202).json({ message: 'If the account is eligible, a reset link will arrive by email.' });
};

export const completeRecovery: RequestHandler = async (req, res, next) => {
  try {
    const { token, password } = req.body ?? {};
    if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token) ||
        typeof password !== 'string' || password.trim().length < 16 || Buffer.byteLength(password) > 72) {
      throw ApiError.badRequest('Check your reset link and use at least 16 characters and at most 72 bytes.');
    }
    const hashed = await bcrypt.hash(password, 12);
    const result = await Admin.updateOne({
      recoveryHash: digest(token), recoveryExpiry: { $gt: new Date() }, disabled: { $ne: true },
    }, {
      $set: { password: hashed }, $inc: { sessionVersion: 1 },
      $unset: { recoveryHash: 1, recoveryExpiry: 1, refreshTokenHash: 1 },
    });
    if (!result.modifiedCount) throw ApiError.badRequest('This reset link is invalid or expired.');
    res.json({ message: 'Password updated. Sign in again.' });
  } catch (error) {
    next(error);
  }
};
