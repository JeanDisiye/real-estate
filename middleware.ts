import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect /admin routes
  if (!pathname.startsWith('/admin')) {
    return NextResponse.next();
  }

  // Allow access to the login page itself
  if (pathname === '/admin/login') {
    return NextResponse.next();
  }

  const token = request.cookies.get('admin-auth')?.value;
  const expected = process.env.ADMIN_SESSION_TOKEN;

  if (token && expected && token === expected) {
    return NextResponse.next();
  }

  // Not authenticated – redirect to login
  const loginUrl = new URL('/admin/login', request.url);
  loginUrl.searchParams.set('from', pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/admin/:path*'],
};
