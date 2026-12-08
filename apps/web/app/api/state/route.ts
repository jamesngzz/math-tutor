import { NextResponse, type NextRequest } from 'next/server';
import { StatePut } from '@toan7/schemas';
import { db } from '@/lib/db';
import { ok, rateLimit, readJson, requireStudent, route } from '@/lib/http';

export const dynamic = 'force-dynamic';

/**
 * Lưu trạng thái gộp (tiến độ, mastery, trò chơi, lượt quay...).
 * Chống ghi đè khi em dùng nhiều máy: máy gửi kèm baseRev (bản máy chủ nó đã có).
 * Nếu máy chủ đã có bản mới hơn (máy khác vừa lưu) → 409 kèm bản mới; máy này tải về rồi làm tiếp.
 */
export const PUT = route(async (req: NextRequest) => {
  const s = await requireStudent(req);
  await rateLimit(`st:${s.studentId}`, 30);
  const { state, baseRev } = await readJson(req, StatePut);
  const now = new Date().toISOString();

  if (baseRev === undefined) {
    // Trang cũ đang mở dở (chưa có baseRev): giữ cách ghi cũ.
    const { data: cur } = await db()
      .from('student_state')
      .select('rev')
      .eq('student_id', s.studentId)
      .maybeSingle();
    const rev = (cur?.rev ?? 0) + 1;
    const { error } = await db()
      .from('student_state')
      .upsert({ student_id: s.studentId, state, rev, updated_at: now });
    if (error) throw error;
    return ok({ rev });
  }

  const { data: upd, error } = await db()
    .from('student_state')
    .update({ state, rev: baseRev + 1, updated_at: now })
    .eq('student_id', s.studentId)
    .eq('rev', baseRev)
    .select('rev')
    .maybeSingle();
  if (error) throw error;
  if (upd) return ok({ rev: upd.rev });

  if (baseRev === 0) {
    const { data: ins, error: e2 } = await db()
      .from('student_state')
      .upsert(
        { student_id: s.studentId, state, rev: 1, updated_at: now },
        { onConflict: 'student_id', ignoreDuplicates: true },
      )
      .select('rev');
    if (e2) throw e2;
    if (ins?.length) return ok({ rev: 1 });
  }

  const { data: cur, error: e3 } = await db()
    .from('student_state')
    .select('state, rev')
    .eq('student_id', s.studentId)
    .single();
  if (e3) throw e3;
  return NextResponse.json(
    { error: { code: 'stale', message: 'Máy khác vừa lưu bản mới hơn' }, state: cur.state, rev: cur.rev },
    { status: 409, headers: { 'Cache-Control': 'no-store' } },
  );
});
