import type { Role } from '@/types';
import type { AuthLoginRequest, AuthMeUser, AuthRegisterRequest } from '@/types/auth-api';
import { apiFetch, apiFetchAuth } from './client';

/** Extract bearer token from common login response shapes. */
export function normalizeAuthToken(payload: unknown): string | null {
  if (!payload || typeof payload !== 'object') return null;
  const root = payload as Record<string, unknown>;
  const direct = root.token ?? root.accessToken ?? root.access_token ?? root.jwt;
  if (typeof direct === 'string' && direct.length > 0) return direct;
  const nested = root.data as Record<string, unknown> | undefined;
  if (nested && typeof nested === 'object') {
    const t = nested.token ?? nested.accessToken ?? nested.access_token;
    if (typeof t === 'string' && t.length > 0) return t;
  }
  return null;
}

function normalizeRole(role: string): Role | null {
  const u = role.toUpperCase();
  const allowed = ['STUDENT', 'PARENT', 'TEACHER', 'SCHOOL', 'SOLO', 'ADMIN'];
  return allowed.includes(u) ? (u as Role) : null;
}

export function mapMeUser(raw: AuthMeUser | Record<string, unknown>): { userId: string; role: Role | null } {
  const id = typeof raw.id === 'string' ? raw.id : String(raw.userId ?? raw._id ?? '');
  const rawRole =
    typeof raw.role === 'string'
      ? raw.role
      : typeof (raw as { userRole?: string }).userRole === 'string'
        ? (raw as { userRole?: string }).userRole!
        : '';
  const role = rawRole ? normalizeRole(rawRole) : null;
  return { userId: id || 'unknown', role };
}

export const authApi = {
  login(body: AuthLoginRequest): Promise<unknown> {
    return apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  register(body: AuthRegisterRequest): Promise<unknown> {
    return apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  me(token: string): Promise<unknown> {
    return apiFetchAuth('/auth/me', token, {
      method: 'GET',
    });
  },

  resolveSession(token: string): Promise<{ userId: string; role: Role | null }> {
    return authApi.me(token).then((data) =>
      mapMeUser((typeof data === 'object' && data !== null ? data : {}) as AuthMeUser),
    );
  },
};
