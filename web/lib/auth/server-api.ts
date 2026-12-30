import 'server-only';

import { cookies, headers } from 'next/headers';
import { clientHeaders } from './client-headers';
import { AT, decryptCookie } from './cookies';

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string;  }
  | { ok: false; status: number; message: string; seconds?: number };

type Params = Record<string, string | number | boolean | null | undefined>;

type FetchOptions = Omit<RequestInit, 'method' | 'body' | 'headers'>;

type RequestOptions = FetchOptions & {
  method: 'GET' | 'POST';
  auth?: boolean;
  params?: Params;
  body?: unknown;
};

const MESSAGES = {
  unknown: 'Terjadi kesalahan. Silakan coba lagi.',
  unauthorized: 'Sesi kamu sudah berakhir. Silakan masuk kembali.',
  network: 'Server sedang mengalami gangguan. Silakan coba lagi sebentar lagi.',
};

async function getAccessToken() {
  const jar = await cookies();
  const session = await decryptCookie(jar.get(AT)?.value);
  return session?.accessToken;
}

function buildUrl(path: string, params: Params = {}) {
  const url = new URL(`${process.env.API_URL}${path}`);

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  }

  return url;
}

async function request<T>(
  path: string,
  { auth = false, params, body, ...init }: RequestOptions,
): Promise<ApiResult<T>> {
  const requestHeaders: Record<string, string> = {
    ...clientHeaders(await headers()),
  };

  if (body !== undefined) {
    requestHeaders['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = await getAccessToken();
    if (!token) {
      return { ok: false, status: 401, message: MESSAGES.unauthorized };
    }
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(buildUrl(path, params), {
      cache: 'no-store',
      ...init,
      headers: requestHeaders,
      body: JSON.stringify(body),
    });

    const json = await res.json().catch(() => null);

    if (!res.ok) {
      const message = Array.isArray(json?.message)
        ? json.message[0]
        : json?.message;

      return {
        ok: false,
        status: res.status,
        message: message ?? MESSAGES.unknown,
        seconds: json?.seconds,
      };
    }

    return { ok: true, data: json as T };
  } catch (error) {
    console.error(`[api] ${init.method} ${path}`, error);
    return { ok: false, status: 0, message: MESSAGES.network };
  }
}

export function authPost<T>(path: string, body: unknown) {
  return request<T>(path, { method: 'POST', body });
}

export function authGet<T>(path: string, params?: Params, options?: FetchOptions) {
  return request<T>(path, { ...options, method: 'GET', auth: true, params });
}