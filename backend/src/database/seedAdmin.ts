/**
 * @file src/database/seedAdmin.ts
 * @description Seed a default administrator account for authentication testing.
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { Admin } from '../models/Admin';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const MONGODB_URI = process.env.MONGODB_URI?.trim();
const defaultEmail = process.env.DEFAULT_ADMIN_EMAIL?.trim().toLowerCase();
const defaultPassword = process.env.DEFAULT_ADMIN_PASSWORD;
if (!MONGODB_URI || !defaultEmail || !defaultPassword || defaultPassword.length < 16 ||
    Buffer.byteLength(defaultPassword) > 72 || process.env.ALLOW_ADMIN_BOOTSTRAP !== 'yes') {
  throw new Error('Explicit bootstrap opt-in, database, email and a unique 16–72 byte password required');
}
const uri = MONGODB_URI;
const bootstrapRole = process.env.BOOTSTRAP_ROLE || 'admin';
if (!['admin', 'manager', 'editor', 'sales', 'recruiter', 'viewer'].includes(bootstrapRole)) {
  throw new Error('Unsupported staff role');
}

async function seedAdmin() {
  try {
    console.log('[Seed:Admin] Connecting to MongoDB...');
    await mongoose.connect(uri);
    console.log('[Seed:Admin] Connected successfully.');


    const existingAdmin = await Admin.findOne({ email: defaultEmail });
    if (existingAdmin) {
      console.log('[Seed:Admin] Default admin already exists.');
      return;
    }

    const admin = new Admin({
      name: process.env.BOOTSTRAP_NAME?.trim() || 'TechVistar Staff',
      email: defaultEmail,
      password: defaultPassword,
      role: bootstrapRole,
    });

    await admin.save();

    console.log('[Seed:Admin] Default admin created successfully.');
  } catch (error) {
    console.error('[Seed:Admin] Seeding error');
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log('[Seed:Admin] Disconnected.');
  }
}

seedAdmin();
