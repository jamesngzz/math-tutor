import type { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { ok, rateLimit, requireStudent, route } from '@/lib/http';

export const dynamic = 'force-dynamic';

/** Các lần chị thưởng lượt quay mà trang em chưa nhận. */
export const GET = route(async (req: NextRequest) => {
  const s = await requireStudent(req);
  await rateLimit(`gr:${s.studentId}`, 20);
  const { data, error } = await db()
    .from('spin_grants')
    .select('id, n, reason')
    .eq('student_id', s.studentId)
    .is('applied_at', null)
    .order('created_at')
    .limit(50);
  if (error) throw error;
  return ok({ grants: data });
});
