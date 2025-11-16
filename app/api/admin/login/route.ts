import { NextRequest, NextResponse } from 'next/server';

// Demo-only admin credentials. In real apps, use a proper auth provider.
const ADMIN_USER = process.env.ADMIN_USER || 'admin@jobfinder.local';
const ADMIN_PASS = process.env.ADMIN_PASS || 'admin123';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  if (email === ADMIN_USER && password === ADMIN_PASS) {
    const token = `adm-${(typeof crypto !== 'undefined' && 'randomUUID' in crypto)
      // @ts-ignore
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2)}-${Date.now()}`;
    const res = NextResponse.json({ token });
    res.cookies.set('admin_token', token, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 8 });
    return res;
  }
  return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
}
