import 'server-only';
import type { NextRequest, NextResponse } from 'next/server';
import { db } from './db';
import { env } from './env';
import { cookieOf, courseOf } from './course';
import { cookieOptions, signSession } from './session';

/** Tạo dòng sessions + đặt cookie phiên. Dùng chung cho đăng nhập bằng mật khẩu và bằng link. */
export async function startStudentSession(
  req: NextRequest,
  res: NextResponse,
  st: { id: string; code: string },
  via: 'password' | 'link',
) {
  const { data, error } = await db()
    .from('sessions')
    .insert({
      student_id: st.id,
      user_agent: req.headers.get('user-agent')?.slice(0, 200) ?? null,
      app_version: via,
    })
    .select('id')
    .single();
  if (error) throw error;
  const jwt = await signSession(
    { studentId: st.id, sessionId: data.id, code: st.code },
    env().SESSION_SECRET,
  );
  // Cookie theo lớp của mã: mã T9- nhận cookie của web Toán 9, T6- của web Toán 6, mã khác nhận cookie Toán 7.
  res.cookies.set(cookieOf(courseOf(st.code)), jwt, cookieOptions);
  res.headers.set('Cache-Control', 'no-store');
}
