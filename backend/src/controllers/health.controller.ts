import { Request, Response } from 'express';
import { ApiResponse } from '@/utils/ApiResponse';
import { getDbStatus } from '@/config/database';

export async function healthCheck(_req: Request, res: Response): Promise<void> {
  const ready = getDbStatus() === 'connected';
  res.set('Cache-Control', 'no-store');
  ApiResponse.success(res, { status: ready ? 'ok' : 'degraded' },
    ready ? 'Ready' : 'Database unavailable', ready ? 200 : 503);
}
