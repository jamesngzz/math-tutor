import { NextResponse, type NextRequest } from 'next/server';
import { StatePut } from '@toan7/schemas';
import { db } from '@/lib/db';
import { ok, rateLimit, readJson, requireStudent, route } from '@/lib/http';
import { regressions } from '@/lib/progress';

export const dynamic = 'force-dynamic';

const stale = (state: unknown, rev: number, message: string) =>
  NextResponse.json(
    { error: { code: 'stale', message }, state, rev },
    { status: 409, headers: { 'Cache-Control': 'no-store' } },
  );

/**
 * Lưu trạng thái gộp (tiến độ, mastery, trò chơi, lượt quay...). Chống mất dữ liệu khi em dùng nhiều máy:
 *  1. bắt buộc baseRev (bản máy chủ mà máy này đã có); lệch → 409 kèm bản mới;
 *  2. từ chối bản làm LÙI tiến độ (ít lượt nhận hơn, mất cầu thủ, mất cờ xong bài kiểm tra, ít câu hơn) → 409;
 *  3. trigger DB tự lưu lịch sử (student_state_history) để khôi phục được.
 */
export const PUT = route(async (req: NextRequest) => {
  const s = await requireStudent(req);
  await rateLimit(`st:${s.studentId}`, 30);
  const { state, baseRev } = await readJson(req, StatePut);
  const now = new Date().toISOString();

  const { data: cur, error: e0 } = await db()
    .from('student_state')
    .select('state, rev')
    .eq('student_id', s.studentId)
    .maybeSingle();
  if (e0) throw e0;

  if (baseRev === undefined) {
    // Tab đang chạy code cũ (không có baseRev): không cho ghi nữa (08/12 một máy cũ đã ghi đè trạng thái của em).
    return stale(cur?.state ?? null, cur?.rev ?? 0, 'Trang đã cũ, em tải lại trang nhé');
  }

  if (cur) {
    const back = regressions(state, cur.state as never);
    if (back.length) {
      await db()
        .from('events')
        .insert({
          student_id: s.studentId,
          session_id: s.sessionId,
          cid: `srv-reject-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          kind: 'state_rejected',
          payload: { why: back, baseRev, rev: cur.rev },
        });
      return stale(cur.state, cur.rev, 'Máy chủ có tiến độ mới hơn');
    }
    if (cur.rev !== baseRev) return stale(cur.state, cur.rev, 'Máy khác vừa lưu bản mới hơn');
    const { data: upd, error } = await db()
      .from('student_state')
      .update({ state, rev: baseRev + 1, updated_at: now })
      .eq('student_id', s.studentId)
      .eq('rev', baseRev)
      .select('rev')
      .maybeSingle();
    if (error) throw error;
    if (upd) return ok({ rev: upd.rev });
  } else {
    const { data: ins, error } = await db()
      .from('student_state')
      .upsert(
        { student_id: s.studentId, state, rev: 1, updated_at: now },
        { onConflict: 'student_id', ignoreDuplicates: true },
      )
      .select('rev');
    if (error) throw error;
    if (ins?.length) return ok({ rev: 1 });
  }
  const { data: again, error: e3 } = await db()
    .from('student_state')
    .select('state, rev')
    .eq('student_id', s.studentId)
    .single();
  if (e3) throw e3;
  return stale(again.state, again.rev, 'Máy khác vừa lưu bản mới hơn');
});
