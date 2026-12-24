import 'server-only';
import { clientHeaders } from './client-headers';
import { cookies, headers } from 'next/headers';
import { AT, decryptCookie, RT } from './cookies';

export type ApiResult<T> =
  | { ok: true; data: T; }
  | { ok: false; status: number; message: string; seconds?: number; };

export async function authPost<T>(path: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(`${process.env.API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...clientHeaders(await headers()) },
      body: JSON.stringify(body),
      cache: 'no-store'
    });

    const json = await res.json().catch(() => null);
    if (!res.ok) {
      const m = json?.message;
      return { ok: false, status: res.status, seconds: json?.seconds, message: Array.isArray(m) ? m[0] : (m ?? `Something wen't wrong.`) };
    }
    return { ok: true, data: json as T };
  } catch (error) {
    return { ok: false, status: 0, message: 'Server sedang mengalami gangguan. Silakan coba lagi sebentar lagi.' };
  }
}

export async function authGet<T>(
  path: string,
  params?: Record<string, string | number | boolean | undefined | null>,
  options?: Omit<RequestInit, 'method' | 'body' | 'headers'>
): Promise<ApiResult<T>> {
  try {
    const jar = await cookies();
    const at = (await decryptCookie(jar.get(AT)?.value))?.accessToken;

    const url = new URL(`${process.env.API_URL}${path}`);

    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== null && value !== '') {
          url.searchParams.set(key, String(value));
        }
      }
    }

    const res = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        ...clientHeaders(await headers()),
        Authorization: `Bearer ${at}`
      },
      cache: 'no-store',
      ...options,
    });

    const json = await res.json().catch(() => null);
    if (!res.ok) {
      const m = json?.message;
      return {
        ok: false,
        status: res.status,
        seconds: json?.seconds,
        message: Array.isArray(m) ? m[0] : (m ?? "Something went wrong."),
      };
    }

    return { ok: true, data: json as T };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      message: 'Server sedang mengalami gangguan. Silakan coba lagi sebentar lagi.',
    };
  }
}