import { NextRequest, NextResponse } from 'next/server';

export function proxy(request: NextRequest) {
  const isAuthenticated = request.cookies.get('mel_session')?.value === 'authenticated';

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
