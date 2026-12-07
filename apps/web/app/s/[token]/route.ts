import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { env } from '@/lib/env';
import { clientIp, HttpError, rateLimit } from '@/lib/http';
import { notice } from '@/lib/pages';
import { cookieOptions, SESSION_COOKIE, signSession } from '@/lib/session';
import { hashToken, TOKEN_RE } from '@/lib/token';

export const dynamic = 'force-dynamic';

/** Đổi link riêng → cookie phiên. Token không bao giờ nằm lại trên trình duyệt. */
export async function GET(req: NextRequest, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const e = env();
  try {
    await rateLimit(`s:${clientIp(req)}`, 20);
  } catch (err) {
    if (err instanceof HttpError)
      return notice('Thử lại sau ít phút', 'Mở link quá nhiều lần, đợi một chút rồi mở lại.', 429);
    throw err;
  }
  const bad = () =>
    notice(
      'Link không còn dùng được',
      'Link này sai hoặc đã được thay. Em nhắn chị gửi lại link mới nhé.',
      404,
    );
  if (!TOKEN_RE.test(token)) return bad();

  const { data: st, error } = await db()
    .from('students')
    .select('id, code, active')
    .eq('token_hash', hashToken(token, e.TOKEN_PEPPER))
    .maybeSingle();
  if (error) throw error;
  if (!st || !st.active) return bad();

  const { data: ses, error: e2 } = await db()
    .from('sessions')
    .insert({ student_id: st.id, user_agent: req.headers.get('user-agent')?.slice(0, 200) ?? null })
    .select('id')
    .single();
  if (e2) throw e2;

  const jwt = await signSession({ studentId: st.id, sessionId: ses.id, code: st.code }, e.SESSION_SECRET);
  const to = new URL('/', req.url);
  const bt = req.nextUrl.searchParams.get('bt');
  if (bt) to.searchParams.set('bt', bt);
  const res = NextResponse.redirect(to, 303);
  res.cookies.set(SESSION_COOKIE, jwt, cookieOptions);
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
