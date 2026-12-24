/**
 * @file src/models/Admin.ts
 * @description Mongoose schema and model for administrator accounts.
 */

import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcrypt';
import { BaseDocument } from '@/types/common';

export interface IAdmin extends BaseDocument {
  name: string;
  email: string;
  password: string;
  role: import('@/types/common').UserRole;
  recoveryHash?: string;
  recoveryExpiry?: Date;
  refreshTokenHash?: string;
  sessionVersion: number;
  disabled: boolean;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const adminSchema = new Schema<IAdmin>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      unique: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters long'],
      select: false,
    },
    role: {
      type: String,
      enum: ['admin', 'manager', 'editor', 'sales', 'recruiter', 'viewer', 'superadmin'],
      required: true,
    },
    recoveryHash: { type: String, select: false },
    recoveryExpiry: { type: Date, select: false },
    sessionVersion: { type: Number, default: 0, select: false },
    disabled: { type: Boolean, default: false },
    refreshTokenHash: {
      select: false,
      type: String,
      default: undefined,
    },
  },
  {
    timestamps: true,
  }
);

adminSchema.pre('save', async function (this: IAdmin & mongoose.Document) {
  if (!this.isModified('password')) {
    return;
  }

  if (!this.isNew && this.sessionVersion === undefined) throw new Error("Select sessionVersion before changing password");
  this.sessionVersion = (this.sessionVersion ?? 0) + 1;
  this.password = await bcrypt.hash(this.password, 12);
});

adminSchema.methods.comparePassword = async function (this: IAdmin, candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export const Admin = mongoose.model<IAdmin>('Admin', adminSchema);
