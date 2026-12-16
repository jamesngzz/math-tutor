import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { env } from '@/lib/env';
import { clientIp, HttpError, rateLimit } from '@/lib/http';
import { notice } from '@/lib/pages';
import { startStudentSession } from '@/lib/student-session';
import { hashToken, TOKEN_RE } from '@/lib/token';
import { courseOf, homeOf } from '@/lib/course';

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

  // Link riêng của em lớp 9 mở web Toán 9, lớp 6 mở web Toán 6; em lớp 7 vẫn về trang chính như cũ.
  const to = new URL(homeOf(courseOf(st.code)), req.url);
  const bt = req.nextUrl.searchParams.get('bt');
  if (bt) to.searchParams.set('bt', bt);
  const res = NextResponse.redirect(to, 303);
  await startStudentSession(req, res, st, 'link');
  return res;
}
