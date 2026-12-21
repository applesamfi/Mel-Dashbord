import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { createSessionToken, verifyCredential } from '../../../lib/auth';

export async function POST(request: Request) {
  const formData = await request.formData();
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  if (!email || !password) {
    return NextResponse.json(
      { error: 'Email and password are required.' },
      { status: 400 },
    );
  }

  const validEmail = process.env.MEL_ADMIN_EMAIL?.trim().toLowerCase();
  const validPassword = process.env.MEL_ADMIN_PASSWORD;
  const sessionSecret = process.env.MEL_SESSION_SECRET;

  if (!validEmail || !validPassword || !sessionSecret) {
    return NextResponse.json(
      { error: 'Authentication is not configured.' },
      { status: 503 },
    );
  }

  if (
    !verifyCredential(email.toLowerCase(), validEmail) ||
    !verifyCredential(password, validPassword)
  ) {
    return NextResponse.json(
      { error: 'Invalid email or password.' },
      { status: 401 },
    );
  }

  const cookieStore = await cookies();
  cookieStore.set('mel_session', createSessionToken(email, sessionSecret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 8,
  });

  return NextResponse.json({ ok: true });
}
