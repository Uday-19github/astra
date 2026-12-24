import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

const origin = 'http://localhost:8097';
const port = process.env.PORT || '5017';
assert(/^50(17|18|19)$/.test(port));
const api = 'http://127.0.0.1:' + port + '/api';
const email = process.env.DEFAULT_ADMIN_EMAIL;
const password = process.env.DEFAULT_ADMIN_PASSWORD;
assert.equal(email, 'qa@example.com');
assert(password && process.env.SMOKE_LOCAL === 'yes');
async function call(path, expected, body, headers = {}) {
  const response = await fetch(api + path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json', ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  assert.equal(response.status, expected, path + ' status ' + response.status);
  const payload = await response.json();
  assert(!payload.stack);
  console.log(response.status, path);
  return { response, data: payload.data };
}
const health = await call('/health', 200);
assert.deepEqual(health.data, { status: 'ok' });
assert.equal(health.response.headers.get('x-content-type-options'), 'nosniff');
assert.equal(health.response.headers.get('access-control-allow-origin'), origin);
await call('/health', 403, undefined, { Origin: 'https://untrusted.invalid' });
await call('/contact/admin', 401);
await call('/contact', 422, {});
await call('/contact', 400, { name: { '$bad': true } });
await call('/services', 200);
await call('/careers/jobs', 200);
await call('/auth/login', 422, { email: [], password: [] });
const login = await call('/auth/login', 200, { email, password, rememberMe: true });
assert(!login.data.token);
const cookie = login.response.headers.get('set-cookie');
for (const attribute of ['HttpOnly', 'Secure', 'Max-Age=', 'SameSite=None']) assert(cookie.includes(attribute));
const headers = { Cookie: cookie.split(';')[0] };
const session = await call('/auth/me', 200, undefined, headers);
assert.equal(session.data.admin.email, email);
await call('/admin/dashboard', 200, undefined, headers);
const marker = randomUUID();
await call('/contact', 201, { name:'Local verification', email:'contact@example.com',
  phone:'+12025550123', serviceInterested:'other', message:marker });
const contacts = await call('/contact/admin', 200, undefined, headers);
assert(JSON.stringify(contacts.data).includes(marker));
await call('/auth/logout', 200, {}, headers);
await call('/contact/admin', 401, undefined, headers);
assert.equal((await call('/auth/me', 200, undefined, headers)).data.admin, null);
const invalid = await fetch(api + '/contact', {
  method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: '{',
});
assert.equal(invalid.status, 400);
assert.equal((await invalid.json()).message, 'Malformed request body');
for (let i = 0; i < 4; i++) await call('/auth/login', 422, {});
await call('/auth/login', 429, {});
console.log('Production smoke passed');
