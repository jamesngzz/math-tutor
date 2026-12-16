import type { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { ok, rateLimit, requireStudent, route } from '@/lib/http';

export const dynamic = 'force-dynamic';

/**
 * Web Toán 6: các lần chị thưởng lượt quay (bảng spin_grants, chung với Toán 7 theo student_id) mà trang em chưa nhận.
 * Chép từ /api/grants, chỉ đổi phiên sang 't6' (cookie t6sid, mã T6-).
 */
export const GET = route(async (req: NextRequest) => {
  const s = await requireStudent(req, 't6');
  await rateLimit(`gr6:${s.studentId}`, 20);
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
