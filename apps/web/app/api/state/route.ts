import type { NextRequest } from 'next/server';
import { StatePut } from '@toan7/schemas';
import { db } from '@/lib/db';
import { ok, rateLimit, readJson, requireStudent, route } from '@/lib/http';

export const dynamic = 'force-dynamic';

/** Lưu trạng thái gộp (tiến độ, mastery, trò chơi...) để em đổi máy vẫn làm tiếp. */
export const PUT = route(async (req: NextRequest) => {
  const s = await requireStudent(req);
  await rateLimit(`st:${s.studentId}`, 30);
  const { state } = await readJson(req, StatePut);
  const { data: cur } = await db()
    .from('student_state')
    .select('rev')
    .eq('student_id', s.studentId)
    .maybeSingle();
  const rev = (cur?.rev ?? 0) + 1;
  const { error } = await db()
    .from('student_state')
    .upsert({ student_id: s.studentId, state, rev, updated_at: new Date().toISOString() });
  if (error) throw error;
  return ok({ rev });
});
