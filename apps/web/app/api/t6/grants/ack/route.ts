import type { NextRequest } from 'next/server';
import { GrantAck } from '@toan7/schemas';
import { db } from '@/lib/db';
import { ok, rateLimit, readJson, requireStudent, route } from '@/lib/http';

export const dynamic = 'force-dynamic';

/** Web Toán 6: trang em báo đã cộng xong các lần thưởng (chỉ đánh dấu được thưởng của chính em). */
export const POST = route(async (req: NextRequest) => {
  const s = await requireStudent(req, 't6');
  await rateLimit(`gr6:${s.studentId}`, 20);
  const { ids } = await readJson(req, GrantAck);
  const { data, error } = await db()
    .from('spin_grants')
    .update({ applied_at: new Date().toISOString() })
    .eq('student_id', s.studentId)
    .in('id', ids)
    .is('applied_at', null)
    .select('id');
  if (error) throw error;
  return ok({ acked: data?.length ?? 0 });
});
