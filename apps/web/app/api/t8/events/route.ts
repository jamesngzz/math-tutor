import type { NextRequest } from 'next/server';
import { clientTs, EventBatch, parseEvents, droppedCids } from '@toan7/schemas';
import { db } from '@/lib/db';
import { ok, rateLimit, readJson, requireStudent, route } from '@/lib/http';

export const dynamic = 'force-dynamic';

/**
 * Sự kiện của web Toán 8 (cùng bảng events với Toán 7, phân biệt bằng mã em T8- và tên sự kiện t8_*).
 * Idempotent theo (em, cid). Không ghi vào bảng attempts (khuôn câu khác Toán 7).
 */
export const POST = route(async (req: NextRequest) => {
  const s = await requireStudent(req, 't8');
  await rateLimit(`ev:${s.studentId}`, 30);
  const body = await readJson(req, EventBatch);
  const { ok: events, rejected } = parseEvents(body.events, 't8_');
  const now = Date.now();
  const appVersion = req.headers.get('x-app-version')?.slice(0, 60) ?? null;
  const rows = events.map((e) => {
    const { k, t, cid, sid, v, ...rest } = e;
    return {
      student_id: s.studentId,
      session_id: s.sessionId,
      cid,
      client_sid: sid ?? null,
      kind: k.startsWith('t8_') ? k : `t8_${k}`,
      ts_client: clientTs(t, now),
      app_version: v ?? appVersion,
      payload: { t, ...rest },
    };
  });
  let accepted = 0;
  if (rows.length) {
    const { data, error } = await db()
      .from('events')
      .upsert(rows, { onConflict: 'student_id,cid', ignoreDuplicates: true })
      .select('cid');
    if (error) throw error;
    accepted = data?.length ?? 0;
    await db()
      .from('sessions')
      .update({ last_seen_at: new Date(now).toISOString(), app_version: appVersion })
      .eq('id', s.sessionId);
  }
  return ok({
    accepted,
    duplicates: rows.length - accepted,
    rejected,
    acknowledged: events.map((e) => e.cid),
    dropped: droppedCids(body.events, events),
  });
});
