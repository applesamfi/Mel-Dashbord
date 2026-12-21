import { NextRequest, NextResponse } from 'next/server';
import { verifySessionToken } from './lib/auth';

export function proxy(request: NextRequest) {
  const sessionSecret = process.env.MEL_SESSION_SECRET;
  const sessionToken = request.cookies.get('mel_session')?.value;
  const isAuthenticated =
    Boolean(sessionSecret) &&
    verifySessionToken(sessionToken, sessionSecret as string);

  if (!isAuthenticated) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|login|_next/static|_next/image|favicon.ico).*)'],
};
