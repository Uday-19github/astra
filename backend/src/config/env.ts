/**
 * @file src/config/env.ts
 * @description Centralised environment variable configuration.
 *
 * ARCHITECTURE DECISION:
 *   All process.env access is isolated here. No other file should call
 *   process.env directly. This enables:
 *   - Single source of truth for all config
 *   - Early validation at startup (fail fast principle)
 *   - Easy mocking in tests
 *   - TypeScript-typed access everywhere
 */

// ─── Helper: Validate required variables ─────────────────────────────────────
// Exported for use by feature configs that require mandatory env vars (e.g. JWT in production)
export function required(key: string): string {
  const value = process.env[key]?.trim();
  if (!value || /^your_|^replace_me/i.test(value)) {
    throw new Error(`[Config] Missing required environment variable: ${key}`);
  }
  return value;
}

// ─── Helper: Optional variable with fallback ──────────────────────────────────
function optional(key: string, fallback: string): string {
  return process.env[key] ?? fallback;
}

// ─── Helper: Parse integer env var ────────────────────────────────────────────
function optionalInt(key: string, fallback: number): number {
  const value = process.env[key];
  if (value === undefined) return fallback;
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) throw new Error('Invalid positive integer for ' + key);
  return parsed;
}

export function normalizeOrigin(origin: string): string {
  const trimmed = origin.trim();
  if (!trimmed) return trimmed;
  return trimmed.replace(/\/+$/, '');
}

// ─── Helper: Parse comma-separated client URLs ───────────────────────────────
function parseClientUrls(raw: string): string[] {
  const urls = raw
    .split(',')
    .map((entry) => normalizeOrigin(entry))
    .filter(Boolean);
  return urls.length > 0 ? [...new Set(urls)] : ['http://localhost:8080'];
}

const mode = optional('NODE_ENV', 'development');
if (!['development', 'test', 'production'].includes(mode)) throw new Error('Invalid NODE_ENV');
const production = mode === 'production';
const originList = production ? required('CLIENT_URL') : optional('CLIENT_URL', 'http://localhost:8080');
if (!originList.split(',').every(value => normalizeOrigin(value))) throw new Error('Empty CLIENT_URL origin');
const clientUrls = parseClientUrls(originList);
for (const origin of clientUrls) {
  const url = new URL(origin);
  const local = ['localhost','127.0.0.1','[::1]'].includes(url.hostname);
  if (url.origin !== origin || !(url.protocol === 'https:' || (local && url.protocol === 'http:'))) {
    throw new Error('CLIENT_URL must contain exact HTTPS origins or local loopback URLs');
  }
}
const mongoUri = production ? required('MONGODB_URI') : optional('MONGODB_URI', 'mongodb://127.0.0.1:27017/techvistar');
if (!/^mongodb(?:\+srv)?:\/\/[^/]+\/[^?\s]+(?:\?.*)?$/.test(mongoUri)) throw new Error('Invalid MongoDB URI or missing database');
const access = required('JWT_ACCESS_SECRET');
const refresh = required('JWT_REFRESH_SECRET');
if (access === refresh || [access, refresh].some(key => key.length < 32 || new Set(key).size < 10 || /change_me|placeholder/i.test(key))) {
  throw new Error('Use independent random signing secrets of at least 32 characters');
}
const port = optionalInt('PORT', 5000);
if (port > 65535) throw new Error('Invalid PORT');
const proxyHops = Number(optional('TRUST_PROXY_HOPS', '0'));
if (!Number.isInteger(proxyHops) || proxyHops < 0 || proxyHops > 5) throw new Error('Invalid proxy hop count');
function duration(key: string, fallback: string, limit: number) {
  const value = optional(key, fallback);
  const parts = /^([1-9]\d*)([smhd])$/.exec(value);
  if (!parts || Number(parts[1]) * ({s:1,m:60,h:3600,d:86400} as Record<string,number>)[parts[2]] > limit)
    throw new Error('Invalid or excessive duration for ' + key);
  return value;
}

const inquiryNotifyTo = optional('INQUIRY_NOTIFY_TO', '').trim();
if (inquiryNotifyTo && !/^[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+$/.test(inquiryNotifyTo)) {
  throw new Error('INQUIRY_NOTIFY_TO must be a single email address');
}

export const env = {
  inquiryNotifyTo,

  // ── Server ────────────────────────────────────────────────────────────────
  nodeEnv:    optional('NODE_ENV', 'development'),
  port, proxyHops,
  clientUrl:  clientUrls[0],
  clientUrls,
  apiPrefix:  optional('API_PREFIX', '/api'),

  // ── Database (MongoDB) ────────────────────────────────────────────────────
  // In development, defaults to local MongoDB.
  // In production, MONGODB_URI must be set (e.g. MongoDB Atlas connection string).
  mongoUri,
  jwtAccessSecret: access,
  jwtRefreshSecret: refresh,
  accessTokenExpiry: duration('ACCESS_TOKEN_EXPIRY', '15m', 3600),
  refreshTokenExpiry: duration('REFRESH_TOKEN_EXPIRY', '7d', 2592000),
  loginRateLimitWindow: optionalInt('LOGIN_RATE_LIMIT_WINDOW', process.env.NODE_ENV === 'development' ? 60 * 1000 : 15 * 60 * 1000),
  loginRateLimitMax:    optionalInt('LOGIN_RATE_LIMIT_MAX', process.env.NODE_ENV === 'development' ? 100 : 5),

  // ── Cloudinary (Media Uploads — Phase 1.5) ───────────────────────────────
  // Required — server refuses to start without a valid Cloudinary account.
  cloudinaryCloudName: required('CLOUDINARY_CLOUD_NAME'),
  cloudinaryApiKey:    required('CLOUDINARY_API_KEY'),
  cloudinaryApiSecret: required('CLOUDINARY_API_SECRET'),

  // ── Email (Nodemailer — Phase 3) ──────────────────────────────────────────
  mailHost:    optional('MAIL_HOST', 'smtp.gmail.com'),
  mailPort:    optionalInt('MAIL_PORT', 587),
  mailUser:    optional('MAIL_USER', ''),
  mailPass:    optional('MAIL_PASS', ''),
  mailFrom:    optional('MAIL_FROM', 'TechVistar <no-reply@techvistar.in>'),

  // ── AI Services (Phase 4) ─────────────────────────────────────────────────
  openaiApiKey: optional('OPENAI_API_KEY', ''),
  geminiApiKey: optional('GEMINI_API_KEY', ''),

  // ── Logging ───────────────────────────────────────────────────────────────
  // Levels: error | warn | info | http | debug
  logLevel:  optional('LOG_LEVEL', 'http'),
  uploadDir: optional('UPLOAD_DIR', 'uploads'),

  // ── Derived helpers ───────────────────────────────────────────────────────
  // isDev and isProd are used throughout the codebase for conditional behaviour
  // (e.g. show error stack in dev, hide in prod)
  get isDev()  { return this.nodeEnv === 'development'; },
  get isProd() { return this.nodeEnv === 'production'; },
  get isTest() { return this.nodeEnv === 'test'; },
} as const;

// ─── Type export ──────────────────────────────────────────────────────────────
// Other files can import this type to annotate any function that receives config
export type Env = typeof env;
