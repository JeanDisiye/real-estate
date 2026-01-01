import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const url = new URL(req.url);
  const from = url.searchParams.get('from') || '/admin/properties/new';

  try {
    const formData = await req.formData();
    const password = formData.get('password');

    const correctPassword = process.env.ADMIN_PASSWORD;
    const sessionToken = process.env.ADMIN_SESSION_TOKEN;

    if (!correctPassword || !sessionToken) {
      console.error("Environment variables missing!");
      return new NextResponse('Configuration Error', { status: 500 });
    }

    if (password !== correctPassword) {
      const loginUrl = new URL('/admin/login', req.url);
      loginUrl.searchParams.set('from', from);
      loginUrl.searchParams.set('error', 'Invalid password');
      return NextResponse.redirect(loginUrl);
    }

    const redirectUrl = new URL(from, req.url);
    const res = NextResponse.redirect(redirectUrl);

    res.cookies.set('admin-auth', sessionToken, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 8, // 8 hours
    });

    return res;
  } catch (err) {
    return new NextResponse('Internal Error', { status: 500 });
  }
}