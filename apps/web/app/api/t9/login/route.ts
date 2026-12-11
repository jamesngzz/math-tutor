import { NextResponse, type NextRequest } from 'next/server';
import { Login } from '@toan7/schemas';
import { isT9Code } from '@/lib/course';
import { db } from '@/lib/db';
import { clientIp, HttpError, rateLimit, readJson, route } from '@/lib/http';
import { verifyPassword } from '@/lib/password';
import { startStudentSession } from '@/lib/student-session';

export const dynamic = 'force-dynamic';

/** Web Toán 9: chỉ nhận mã bắt đầu bằng T9-. Sai thì báo chung, không lộ mã nào tồn tại. */
export const POST = route(async (req: NextRequest) => {
  const { code, password } = await readJson(req, Login);
  const c = code.toUpperCase();
  await rateLimit(`login-ip:${clientIp(req)}`, 10, 60);
  await rateLimit(`login-code:${c}`, 10, 900);
  const { data: st, error } = await db()
    .from('students')
    .select('id, code, active, password_hash')
    .eq('code', c)
    .maybeSingle();
  if (error) throw error;
  const good = verifyPassword(password, st?.password_hash);
  if (!st || !good || !isT9Code(st.code)) throw new HttpError(401, 'bad_login', 'Mã hoặc mật khẩu chưa đúng');
  if (!st.active) throw new HttpError(403, 'inactive', 'Tài khoản đang khoá, em nhắn chị nhé');
  const res = NextResponse.json({ ok: true, code: st.code });
  await startStudentSession(req, res, st, 'password');
  return res;
});
