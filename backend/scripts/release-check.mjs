// Read-only. Run each mode inside its respective deployment environment.
import { access, constants, stat } from 'node:fs/promises';
import { isAbsolute } from 'node:path';
import { createRequire } from 'node:module';

const scope = process.argv[2];
const problems = [];
function check(ok, field) {
  if (!ok) problems.push(field);
}
function hosted(value) {
  try {
    const u = new URL(value);
    return u.origin === value.replace(/\/$/, '') && u.protocol === 'https:' &&
      !/^(localhost|127\.|0\.0\.0\.0|\[::1\])|\.(localhost|invalid|example|test)$/i.test(u.hostname);
  } catch {
    return false;
  }
}
if (scope === 'frontend') {
  for (const name of ['VITE_SITE_URL', 'VITE_API_BASE_URL']) check(hosted(process.env[name]), name);
} else if (scope === 'backend') {
  check(process.env.NODE_ENV === 'production', 'NODE_ENV');
  for (const key of ['MONGODB_URI', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET', 'CLIENT_URL',
    'CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET',
    'MAIL_HOST', 'MAIL_PORT', 'MAIL_USER', 'MAIL_PASS', 'MAIL_FROM', 'INQUIRY_NOTIFY_TO', 'UPLOAD_DIR']) {
    check(process.env[key]?.trim(), key);
  }
  if (!problems.length) {
    try {
      const { env } = createRequire(import.meta.url)('../dist/config/env.js');
      check(env.clientUrls.every(hosted), 'CLIENT_URL');
      check(!/(@|\/\/)(localhost|127\.|\[::1\])/i.test(env.mongoUri), 'MONGODB_URI');
      check(env.cloudinaryCloudName !== 'offline', 'CLOUDINARY_CLOUD_NAME');
      check(env.mailPort <= 65535 && env.mailFrom.includes('@'), 'mail settings');
      check(isAbsolute(env.uploadDir), 'absolute UPLOAD_DIR');
      try {
        check((await stat(env.uploadDir)).isDirectory(), 'UPLOAD_DIR directory');
        await access(env.uploadDir, constants.R_OK | constants.W_OK);
      } catch {
        problems.push('UPLOAD_DIR access');
      }
    } catch {
      problems.push('compiled backend configuration (run build first)');
    }
  }
  for (const key of ['ALLOW_LOCAL_RESEED', 'ALLOW_ADMIN_BOOTSTRAP', 'DEFAULT_ADMIN_PASSWORD', 'SMOKE_LOCAL']) {
    check(!process.env[key], 'unset ' + key);
  }
} else {
  problems.push('expected scope frontend or backend');
}
if (problems.length) {
  console.error('Release configuration incomplete — ' + problems.join(', '));
  process.exitCode = 1;
} else {
  console.log('Configuration checks passed. Provider delivery, credential rotation and recovery still require evidence.');
}
