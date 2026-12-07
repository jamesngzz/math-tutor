import type { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { env } from '@/lib/env';
import { ok, requireStudent, route } from '@/lib/http';
import { cookieOptions, SESSION_COOKIE, signSession } from '@/lib/session';

export const dynamic = 'force-dynamic';

/** Hồ sơ + trạng thái gộp của em (để máy mới lấy lại tiến độ). Gia hạn cookie khi dùng. */
export const GET = route(async (req: NextRequest) => {
  const s = await requireStudent(req);
  const { data, error } = await db()
    .from('student_state')
    .select('state, rev, updated_at')
    .eq('student_id', s.studentId)
    .maybeSingle();
  if (error) throw error;
  const res = ok({ code: s.code, state: data?.state ?? null, rev: data?.rev ?? 0 });
  res.cookies.set(SESSION_COOKIE, await signSession(s, env().SESSION_SECRET), cookieOptions);
  return res;
});
