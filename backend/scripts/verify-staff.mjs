// Run only against a new disposable fixture DB. No mail is transmitted.
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import mongoose from 'mongoose';
import { createRequire } from 'node:module';
const nodemailer = createRequire(import.meta.url)('nodemailer');
import { once } from 'node:events';

assert.equal(process.env.SMOKE_LOCAL, 'yes');
assert(/^mongodb:\/\/127\.0\.0\.1:\d+\/techvistar_audit$/.test(process.env.MONGODB_URI));
const key = () => randomBytes(22).toString('hex');
process.env.MAIL_USER = 'local@example.com';
process.env.MAIL_PASS = key();
process.env.MAIL_FROM = 'local@example.com';
process.env.MAIL_HOST = 'localhost';
process.env.INQUIRY_NOTIFY_TO = 'inbox@example.com';
let delivery;
nodemailer.createTransport = () => ({ sendMail: async mail => { delivery = mail; } });
const { default: { default: app } } = await import('../dist/app.js');
const { Admin } = await import('../dist/models/Admin.js');
await mongoose.connect(process.env.MONGODB_URI);
const server = app.listen(0, '127.0.0.1');
await once(server, 'listening');
const url = 'http://127.0.0.1:' + server.address().port + '/api';
let cookie;
async function request(path, status, data, method = data ? 'POST' : 'GET') {
  const headers = { Origin: process.env.CLIENT_URL, ...(cookie ? { Cookie: cookie } : {}) };
  if (!(data instanceof FormData)) headers['Content-Type'] = 'application/json';
  const res = await fetch(url + path, { method, headers, body: data instanceof FormData ? data : JSON.stringify(data) });
  assert.equal(res.status, status, path + ' unexpected HTTP ' + res.status);
  if (path === '/auth/login' && res.ok) cookie = res.headers.get('set-cookie').split(';')[0];
  return (await res.json()).data;
}

try {
  await request('/contact', 201, {
    name: 'Local QA', phone: '9876543210', email: 'synthetic@example.com',
    serviceInterested: 'digital-marketing', message: 'Synthetic inquiry for the staff notification check.',
  });
  assert.equal(delivery?.to, 'inbox@example.com');
  assert(delivery.text.includes('/admin/contacts'));
  assert(!JSON.stringify(delivery).includes('synthetic@example.com'));
  delivery = undefined;
  const matrix = {
    manager: ['/admin/dashboard', '/contact/admin', '/careers/apply/admin'],
    editor: ['/services/admin', '/portfolio/admin', '/industries/admin'],
    sales: ['/contact/admin', '/newsletter/admin'],
    recruiter: ['/careers/jobs/admin', '/careers/apply/admin'],
    viewer: ['/services/admin'],
  };
  for (const [role, allowed] of Object.entries(matrix)) {
    const email = role + key().slice(0, 6) + '@example.com';
    const password = key();
    const admin = await Admin.create({ name: 'Local test', email, password, role });
    await request('/auth/login', 200, { email, password });
    for (const path of allowed) await request(path, 200);
    const denied = role === 'manager' ? '/contact/admin/000000000000000000000000/permanent' :
      role === 'sales' ? '/careers/apply/admin' : '/contact/admin';
    await request(denied, 403, undefined, role === 'manager' ? 'DELETE' : 'GET');
    if (role === 'viewer') await request('/services/admin', 403, {});
    if (role === 'manager') {
      const prior = await request('/pages/admin/config', 200);
      const title = 'Local publishing check ' + key().slice(0, 6);
      await request('/pages/admin/config', 200, { about: { seoTitle: title } }, 'PUT');
      const current = await request('/pages/config', 200);
      assert.equal(current.about.seoTitle, title);
      assert.deepEqual(current.careers, prior.careers);
      const file = new FormData();
      file.set('image', new Blob(['invalid'], { type: 'image/png' }), 'example.png');
      await request('/upload/image', 400, file);
      console.log('CMS publish, read-back, unrelated section and invalid upload passed');
    }
    if (role === 'editor') {
      await request('/auth/recovery', 202, { email });
      for (let i = 0; !delivery && i < 100; i++) await new Promise(resolve => setTimeout(resolve, 30));
      assert(delivery?.to === email);
      const token = delivery.text.split('#').pop();
      const replacement = key();
      await request('/auth/reset', 200, { token, password: replacement });
      await request('/auth/reset', 400, { token, password: replacement });
      await request('/services/admin', 401);
      await request('/auth/login', 401, { email, password });
      await request('/auth/login', 200, { email, password: replacement });
      console.log('Captured reset, one-time use and prior session revocation passed');
    }
    await Admin.updateOne({ _id: admin._id }, { $set: { disabled: true } });
    await request(allowed[0], 401);
    console.log(role + ' allow, deny and deactivation passed');
  }
} finally {
  server.close();
  await mongoose.disconnect();
}
