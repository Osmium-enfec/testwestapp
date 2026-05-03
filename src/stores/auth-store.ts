import { create } from 'zustand';
import type { Role } from '@/types';
import type { AuthRegisterRequest } from '@/types/auth-api';
import { ApiHttpError } from '@/lib/api/errors';
import { API_BASE_URL } from '@/lib/api/client';
import { authApi, normalizeAuthToken } from '@/lib/api/auth-service';
import { secureStorage } from '@/lib/storage';

type AuthState = {
  hydrated: boolean;
  token: string | null;
  role: Role | null;
  userId: string;
  /** Last API error message (cleared at start of each auth attempt). */
  lastAuthError: string | null;

  bootstrap: () => Promise<void>;
  loginWithPassword: (email: string, password: string) => Promise<void>;
  registerAccount: (body: AuthRegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  clearAuthError: () => void;
};

function messageFromError(e: unknown): string {
  if (e instanceof ApiHttpError) return e.message || `Error ${e.status}`;
  if (e instanceof Error) return e.message;
  return 'Something went wrong';
}

async function hydrateFromToken(token: string, set: (p: Partial<AuthState>) => void) {
  const { userId, role } = await authApi.resolveSession(token);
  if (!role || !userId) {
    throw new Error('Could not resolve your account (missing id or role).');
  }
  set({ token, userId, role });
}

export const useAuthStore = create<AuthState>((set) => ({
  hydrated: false,
  token: null,
  role: null,
  userId: '',
  lastAuthError: null,

  clearAuthError: () => set({ lastAuthError: null }),

  bootstrap: async () => {
    set({ hydrated: false, lastAuthError: null });
    const token = await secureStorage.getToken();
    const baseMissing = !API_BASE_URL?.trim();

    if (!token) {
      set({ hydrated: true, token: null, role: null, userId: '' });
      return;
    }

    if (baseMissing) {
      await secureStorage.clearToken();
      set({
        hydrated: true,
        token: null,
        role: null,
        userId: '',
        lastAuthError: 'Set EXPO_PUBLIC_API_URL in .env to use the live API.',
      });
      return;
    }

    try {
      await hydrateFromToken(token, (p) => set(p));
      set({ hydrated: true });
    } catch {
      await secureStorage.clearToken();
      set({
        hydrated: true,
        token: null,
        role: null,
        userId: '',
      });
    }
  },

  loginWithPassword: async (email, password) => {
    set({ lastAuthError: null });
    const baseMissing = !API_BASE_URL?.trim();
    if (baseMissing) {
      set({ lastAuthError: 'Missing EXPO_PUBLIC_API_URL.' });
      return;
    }

    try {
      const payload = await authApi.login({ email, password });
      const token = normalizeAuthToken(payload);
      if (!token) {
        throw new Error('Unexpected login response: no JWT token.');
      }
      await secureStorage.setToken(token);
      await hydrateFromToken(token, (p) => set(p));
      set({ hydrated: true });
    } catch (e) {
      set({
        token: null,
        role: null,
        userId: '',
        lastAuthError: messageFromError(e),
      });
      throw e;
    }
  },

  registerAccount: async (body) => {
    set({ lastAuthError: null });
    const baseMissing = !API_BASE_URL?.trim();
    if (baseMissing) {
      set({ lastAuthError: 'Missing EXPO_PUBLIC_API_URL.' });
      return;
    }

    try {
      const registerBody: AuthRegisterRequest = {
        email: body.email.trim(),
        password: body.password,
        role: body.role,
        firstName: body.firstName?.trim() || undefined,
        lastName: body.lastName?.trim() || undefined,
        ...(body.profile ? { profile: body.profile } : {}),
      };
      await authApi.register(registerBody);
      await useAuthStore.getState().loginWithPassword(registerBody.email, registerBody.password);
    } catch (e) {
      set({
        lastAuthError: messageFromError(e),
      });
      throw e;
    }
  },

  logout: async () => {
    await secureStorage.clearToken();
    set({ token: null, role: null, userId: '', lastAuthError: null });
  },
}));
