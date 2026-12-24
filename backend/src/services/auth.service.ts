import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '@/config/env';
import { Admin } from '@/models/Admin';
import { ApiError } from '@/utils/ApiError';

const issuer = 'techvistar-api';
const audience = 'techvistar-admin';

export const authService = {
  async login({ email, password }: { email: string; password: string }) {
    const admin = await Admin.findOne({ email }).select('+password +sessionVersion');
    if (!admin || admin.disabled || !(await admin.comparePassword(password))) {
      throw ApiError.unauthorized('Invalid email or password');
    }
    const accessToken = jwt.sign({ version: admin.sessionVersion ?? 0 }, env.jwtAccessSecret, {
      subject: String(admin._id), issuer, audience, algorithm: 'HS256',
      expiresIn: env.accessTokenExpiry as SignOptions['expiresIn'],
    });
    return { admin: { id: String(admin._id), name: admin.name, email: admin.email, role: admin.role }, accessToken };
  },

  async current(token?: string) {
    if (!token) return null;
    let claims;
    try {
      claims = jwt.verify(token, env.jwtAccessSecret, { issuer, audience, algorithms: ['HS256'] });
    } catch {
      return null;
    }
    if (typeof claims === 'string' || !claims.sub || !claims.exp || !Number.isInteger(claims.version)) return null;
    const admin = await Admin.findById(claims.sub).select('+sessionVersion');
    if (!admin || admin.disabled || (admin.sessionVersion ?? 0) !== claims.version) return null;
    return admin;
  },

  async logout(token?: string) {
    const admin = await this.current(token);
    if (admin) await Admin.updateOne({ _id: admin._id }, {
      $inc: { sessionVersion: 1 }, $unset: { refreshTokenHash: 1 },
    });
  },
};
