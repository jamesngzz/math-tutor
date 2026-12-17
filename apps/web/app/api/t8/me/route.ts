import type { NextRequest } from 'next/server';
import { T8_COOKIE } from '@/lib/course';
import { db } from '@/lib/db';
import { env } from '@/lib/env';
import { ok, requireStudent, route } from '@/lib/http';
import { cookieOptions, signSession } from '@/lib/session';

export const dynamic = 'force-dynamic';

/** Hồ sơ + trạng thái Toán 8 (bài chẩn đoán nằm trong state, kể cả các câu đã làm). Gia hạn cookie khi dùng. */
export const GET = route(async (req: NextRequest) => {
  const s = await requireStudent(req, 't8');
  const st = await db()
    .from('student_state')
    .select('state, rev')
    .eq('student_id', s.studentId)
    .maybeSingle();
  if (st.error) throw st.error;
  const res = ok({ code: s.code, state: st.data?.state ?? null, rev: st.data?.rev ?? 0 });
  res.cookies.set(T8_COOKIE, await signSession(s, env().SESSION_SECRET), cookieOptions);
  return res;
});
