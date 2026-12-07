import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { env } from '@/lib/env';
import { route } from '@/lib/http';
import { SESSION_COOKIE, verifySession } from '@/lib/session';

export const dynamic = 'force-dynamic';

/** Đăng xuất máy này (dùng khi em học trên máy chung). */
export const POST = route(async (req: NextRequest) => {
  const s = await verifySession(req.cookies.get(SESSION_COOKIE)?.value, env().SESSION_SECRET);
  if (s) await db().from('sessions').delete().eq('id', s.sessionId);
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE);
  return res;
});
