/**
 * @file src/controllers/auth.controller.ts
 * @description Controller for admin authentication endpoints.
 */

import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '@/utils/ApiResponse';
import { authService } from '@/services/auth.service';
import { validateAdminLoginInput } from '@/validators/auth.validator';
import { getAccessTokenCookieOptions, extractBearerToken } from '@/utils/auth.utils';

const ACCESS_TOKEN_COOKIE_NAME = 'accessToken';

class AuthController {
  async login(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    try {
      const { email, password } = validateAdminLoginInput(req.body);
      const result = await authService.login({ email, password });

      const options = getAccessTokenCookieOptions();
      res.cookie(ACCESS_TOKEN_COOKIE_NAME, result.accessToken, {
        ...options, maxAge: req.body.rememberMe === true ? options.maxAge : undefined,
      });

      return ApiResponse.success(res, {
        admin: result.admin,
        // Preserve bearer access for non-browser automation only.
        ...(!req.header('Origin') && !req.header('Sec-Fetch-Site') ? { token: result.accessToken } : {}),
      }, 'Admin logged in successfully');
    } catch (err) {
      return next(err);
    }
  }

  async me(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    try {
      const token =
        req.cookies?.accessToken ??
        extractBearerToken(req.header('Authorization'));

      const admin = await authService.current(token);
      return ApiResponse.success(res, { admin: admin ? {
        id: String(admin._id), name: admin.name, email: admin.email, role: admin.role,
      } : null }, 'Session checked');
    } catch (error) {
      return next(error);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    try {
      const { httpOnly, secure, sameSite, path } = getAccessTokenCookieOptions();
      res.clearCookie(ACCESS_TOKEN_COOKIE_NAME, { httpOnly, secure, sameSite, path });
      await authService.logout(req.cookies?.accessToken ?? extractBearerToken(req.header('Authorization')));
      return ApiResponse.success(res, null, 'Admin logged out successfully');
    } catch (error) {
      return next(error);
    }
  }
}
export const authController = new AuthController();
