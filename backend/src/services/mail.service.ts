import nodemailer from 'nodemailer';
import { env } from '@/config/env';
import { logger } from '@/utils/logger';

export function createMailTransport() {
  return nodemailer.createTransport({
    host: env.mailHost, port: env.mailPort, secure: env.mailPort === 465,
    requireTLS: env.mailPort !== 465, auth: { user: env.mailUser, pass: env.mailPass },
    connectionTimeout: 10000, socketTimeout: 20000,
  });
}

// The saved inbox record is authoritative. A relay outage must not cause duplicate inquiries.
export async function notifyInbox(contactId: string): Promise<void> {
  if (!env.inquiryNotifyTo) return;
  if (!env.mailUser || !env.mailPass || !env.mailHost || !env.mailFrom) {
    logger.error('[Inbox] Alert transport unavailable', { contactId });
    return;
  }
  try {
    await createMailTransport().sendMail({
      from: env.mailFrom,
      to: env.inquiryNotifyTo,
      subject: 'New TechVistar project inquiry',
      text: 'A new inquiry is ready for review. Sign in to the staff inbox at ' +
        env.clientUrl + '/admin/contacts',
    });
  } catch {
    logger.error('[Inbox] Alert delivery failed', { contactId });
  }
}
