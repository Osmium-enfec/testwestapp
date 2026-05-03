import { ApiHttpError } from './errors';

const API_BASE_URL = (process.env.EXPO_PUBLIC_API_URL ?? '').replace(/\/$/, '');

function mergeHeaders(
  base: Record<string, string>,
  incoming?: HeadersInit,
): Record<string, string> {
  if (!incoming) return { ...base };
  if (incoming instanceof Headers) {
    const out = { ...base };
    incoming.forEach((v, k) => {
      out[k] = v;
    });
    return out;
  }
  if (Array.isArray(incoming)) {
    const out = { ...base };
    incoming.forEach(([k, v]) => {
      out[k] = v;
    });
    return out;
  }
  return { ...base, ...incoming };
}

async function apiRequest<T>(
  path: string,
  init?: RequestInit & { authToken?: string | null },
): Promise<T> {
  const url = `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const { authToken: token, headers: hdrIn, ...rest } = init ?? {};
  const headers = mergeHeaders({ Accept: 'application/json', 'Content-Type': 'application/json' }, hdrIn);
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(url, { ...rest, headers });

  const raw = await response.text();
  let body: unknown;
  const trimmed = raw.trim();
  if (trimmed) {
    try {
      body = JSON.parse(trimmed) as unknown;
    } catch {
      body = raw;
    }
  } else {
    body = {};
  }

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    if (typeof body === 'string' && body.trim()) message = body.slice(0, 500);
    else if (body && typeof body === 'object' && 'message' in body) {
      const m = (body as { message?: unknown }).message;
      message = typeof m === 'string' ? m : JSON.stringify(m);
    } else if (body && typeof body === 'object' && typeof (body as { error?: unknown }).error === 'string') {
      message = (body as { error: string }).error;
    }
    throw new ApiHttpError(message, response.status, body);
  }

  return body as T;
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  return apiRequest<T>(path, init);
}

export async function apiFetchAuth<T>(
  path: string,
  token: string,
  init?: RequestInit,
): Promise<T> {
  return apiRequest<T>(path, { ...init, authToken: token });
}

export { API_BASE_URL };
