import type { NextRequest } from 'next/server';
import { T9_COOKIE } from '@/lib/course';
import { db } from '@/lib/db';
import { env } from '@/lib/env';
import { ok, requireStudent, route } from '@/lib/http';
import { cookieOptions, signSession } from '@/lib/session';

export const dynamic = 'force-dynamic';

const MAX_LOGS = 5000;

/** Hồ sơ + trạng thái Toán 9 + lịch sử từng câu (sự kiện 't9_log'). Gia hạn cookie khi dùng. */
export const GET = route(async (req: NextRequest) => {
  const s = await requireStudent(req, 't9');
  const [st, logs] = await Promise.all([
    db().from('student_state').select('state, rev').eq('student_id', s.studentId).maybeSingle(),
    db()
      .from('events')
      .select('payload')
      .eq('student_id', s.studentId)
      .eq('kind', 't9_log')
      .order('ts_client', { ascending: true, nullsFirst: true })
      .order('id', { ascending: true })
      .limit(MAX_LOGS),
  ]);
  if (st.error) throw st.error;
  if (logs.error) throw logs.error;
  const res = ok({
    code: s.code,
    state: st.data?.state ?? null,
    rev: st.data?.rev ?? 0,
    logs: (logs.data ?? []).map((r) => r.payload),
  });
  res.cookies.set(T9_COOKIE, await signSession(s, env().SESSION_SECRET), cookieOptions);
  return res;
});
