import {
  getApiBaseUrl,
  clearAccessToken,
  adminFetch,
  readApiError,
} from '@/lib/api';



interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: import('@/lib/staffAccess').StaffRole;
}

interface AdminAuthResponse {
  admin: AdminUser;
}

interface ApiEnvelope<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await adminFetch(`${getApiBaseUrl()}${path}`, init);

  let payload: ApiEnvelope<T> | null = null;
  const rawBody = await response.text();

  if (rawBody) {
    try {
      payload = JSON.parse(rawBody) as ApiEnvelope<T>;
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    throw new Error(payload?.message || 'Authentication request failed');
  }

  return (payload?.data ?? payload) as T;
}

export async function getCurrentAdmin() {
  const data = await request<{ admin: AdminUser | null }>('/api/auth/me');
  return data.admin;
}

export async function loginAdmin(credentials: { email: string; password: string; rememberMe?: boolean }) {
  const data = await request<AdminAuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });


  return data;
}

export async function logoutAdmin() {
  try {
    return await request<{ success: boolean }>('/api/auth/logout', {
      method: 'POST',
    });
  } finally {
    clearAccessToken();
  }
}
