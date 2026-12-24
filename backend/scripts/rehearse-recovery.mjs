// Local acceptance check only. Never point a rehearsal at a live database.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import mongoose from 'mongoose';
import { mkdir, writeFile, readFile, unlink, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const uri = process.env.MONGODB_URI;
assert(/^mongodb:\/\/127\.0\.0\.1:\d+\/techvistar_audit$/.test(uri));
assert.equal(process.env.SMOKE_LOCAL, 'yes');
const client = new mongoose.mongo.MongoClient(uri);
const id = randomUUID();
const folder = join(tmpdir(), 'tv-recovery-' + id);
const path = join(folder, 'contacts.bson');
try {
  await client.connect();
  const rows = await client.db().collection('contacts').find({ email: 'contact@example.com' }).toArray();
  assert(rows.length);
  await mkdir(folder, { mode: 0o700 });
  await writeFile(path, mongoose.mongo.BSON.serialize({ rows }), { flag: 'wx', mode: 0o600 });
  const restored = mongoose.mongo.BSON.deserialize(await readFile(path)).rows;
  const target = client.db('restore_' + id).collection('contacts');
  await target.insertMany(restored);
  const result = await target.find().sort({ _id: 1 }).toArray();
  assert.deepEqual(result, rows.sort((a,b) => String(a._id).localeCompare(String(b._id))));
  console.log('Local contact BSON round trip verified in a separate database');
} finally {
  await client.close();
  await unlink(path).catch(() => {});
  await rmdir(folder).catch(() => {});
}
