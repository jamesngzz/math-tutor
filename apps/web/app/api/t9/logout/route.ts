import { NextResponse, type NextRequest } from 'next/server';
import { T9_COOKIE } from '@/lib/course';
import { db } from '@/lib/db';
import { env } from '@/lib/env';
import { route } from '@/lib/http';
import { verifySession } from '@/lib/session';

export const dynamic = 'force-dynamic';

/** Đăng xuất web Toán 9 trên máy này. */
export const POST = route(async (req: NextRequest) => {
  const s = await verifySession(req.cookies.get(T9_COOKIE)?.value, env().SESSION_SECRET);
  if (s) await db().from('sessions').delete().eq('id', s.sessionId);
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(T9_COOKIE);
  return res;
});
