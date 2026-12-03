'use server';

import { authFetch } from "@/lib/auth/auth-fetch";
import { removeSession, setSession } from "@/lib/auth/session";
import { deleteVerifEmail, setVerifEmail } from "@/lib/auth/verifEmail";
import { FormState } from "@/lib/definitions";
import { forgotPasswordSchema, resetPasswordSchema, signinFormSchema, signupFormSchema } from "@/lib/utils";
import z from "zod";

export type ResendResult = {
  success: boolean;
  message: string;
  seconds?: number;
  alreadyVerified?: boolean;
};

const TOO_MANY = 'Terlalu banyak percobaan. Coba lagi beberapa saat lagi.';

export async function signUp(formData: FormData): Promise<FormState> {
  const rawData = {
    name: formData.get('name') as string,
    company: formData.get('company') as string,
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  };

  const validatedFields = signupFormSchema.safeParse({
    name: formData.get('name'),
    company: formData.get('company'),
    email: formData.get('email'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword')
  });

  if (!validatedFields.success) {
    return {
      inputs: rawData,
      errors: z.flattenError(validatedFields.error).fieldErrors,
    };
  }

  const res = await authFetch('/auth/register', {
    name: rawData.name,
    company: rawData.company,
    email: rawData.email,
    password: rawData.password,
  });

  if (!res.ok) {
    if (res.status === 409) return { success: false, message: 'Email sudah terdaftar. Silakan masuk dengan magic link, atau atur password lewat "Lupa password".' };
    if (res.status === 429) return { success: false, message: TOO_MANY };
    return { success: false, message: res.message };
  }

  await setVerifEmail({ ...rawData });
  return { success: true, message: 'Pendaftaran berhasil.' };
}

export async function signIn(formData: FormData): Promise<FormState> {
  const rawData = {
    email: formData.get('email') as string,
    password: formData.get('password') as string
  };

  const validatedFields = signinFormSchema.safeParse({
    email: rawData.email
  });

  if (!validatedFields.success) {
    return {
      inputs: { email: rawData.email },
      errors: z.flattenError(validatedFields.error).fieldErrors,
    };
  }

  const res = await authFetch<{
    accessToken: string; refreshToken: string; expiresIn: number; refreshExpiresIn: number;
  }>('/auth/login', {
    email: rawData.email,
    password: rawData.password
  });

  if (!res.ok) {
    if (res.status === 429) return { success: false, message: TOO_MANY };
    return { success: false, message: res.message };
  }

  await setSession({
    accessToken: res.data.accessToken,
    refreshToken: res.data.refreshToken,
    expiresIn: res.data.expiresIn,
    refreshExpiresIn: res.data.refreshExpiresIn
  });

  return { success: true, message: 'Login berhasil' };
}

export async function forgotPassword(formData: FormData): Promise<FormState> {
  const email = formData.get('email') as string;

  const validatedFields = forgotPasswordSchema.safeParse({ email });

  if (!validatedFields.success) {
    return {
      inputs: { email },
      errors: z.flattenError(validatedFields.error).fieldErrors,
    };
  }

  const res = await authFetch('/auth/forgot-password', {
    email
  });

  if (!res.ok) {
    if (res.status === 429) return { success: false, seconds: res.seconds, message: TOO_MANY };
    return { success: false, message: res.message };
  }

  return { success: true, message: 'Link berhasil terkirim' };
}

export async function resetPassword(formData: FormData, token: string): Promise<FormState> {
  const password = formData.get('password') as string;
  const confirmPassword = formData.get('confirmPassword') as string;

  const validatedFields = resetPasswordSchema.safeParse({
    password, confirmPassword
  });

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
    };
  }

  const res = await authFetch('/auth/reset-password', {
    token, password
  });

  if (!res.ok) {
    if (res.status === 429) return { success: false, seconds: res.seconds, message: TOO_MANY };
    return { success: false, message: res.message };
  }
  return { success: true, message: 'Kata sandi berhasil diubah' };
}

export async function verifyEmail(token: string): Promise<FormState> {
  const res = await authFetch<{ seconds: number; }>('/auth/verify-email', {
    token
  });

  if (!res.ok) {
    if (res.status === 429) return { success: false, seconds: res.seconds, message: TOO_MANY };
    return { success: false, message: res.message };
  }

  await deleteVerifEmail();

  return { success: true, message: 'Verifikasi email berhasil' };
}

export async function resendVerificationMail(email: string): Promise<ResendResult> {
  const res = await authFetch<{ seconds: number; alreadyVerified: boolean; }>('/auth/send-mail', {
    type: "EMAIL_VERIFY",
    email
  });

  if (!res.ok) {
    if (res.status === 429) return { success: false, seconds: res.seconds, message: TOO_MANY };
    return { success: false, message: res.message };
  }

  if (res.data?.alreadyVerified) {
    await deleteVerifEmail();
    return { success: true, alreadyVerified: true, message: 'Email sudah terverifikasi' };
  }

  return { success: true, seconds: res.data.seconds, message: 'Link berhasil terkirim. Cek email kamu untuk verifikasi (berlaku 24 jam).' };
}

export async function requestMagicLink(formData: FormData, next?: string): Promise<FormState> {
  const email = formData.get('email') as string;

  const validatedFields = forgotPasswordSchema.safeParse({ email });

  if (!validatedFields.success) {
    return {
      inputs: { email },
      errors: z.flattenError(validatedFields.error).fieldErrors,
    };
  }

  const res = await authFetch(`/auth/magic-link?next=${next}`, {
    email
  });

  if (!res.ok) {
    if (res.status === 429) return { success: false, seconds: res.seconds, message: TOO_MANY };
    return { success: false, message: res.message };
  }

  return { success: true, message: `Link berhasil terkirim ke email ${email}` };
}

export async function logout() {
  await removeSession();
}