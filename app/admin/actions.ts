'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { login, logout } from '@/src/server/admin-store.mjs';

export async function signIn(form: FormData) {
  const name = String(form.get('name') ?? '').trim().toLowerCase();
  const password = String(form.get('password') ?? '');
  const token = /^[a-z0-9_.-]{1,40}$/.test(name) && password.length <= 128 && login(name, password);
  if (!token) redirect('/admin?error=1');
  (await cookies()).set('ek_session', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: 8*3600 });
  redirect('/admin');
}

export async function signOut() {
  const jar = await cookies();
  logout(jar.get('ek_session')?.value);
  jar.delete('ek_session');
  redirect('/admin');
}
