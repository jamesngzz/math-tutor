import type { NextRequest } from 'next/server';
import { attemptFromLog, clientTs, EventBatch, parseEvents, droppedCids } from '@toan7/schemas';
import { db } from '@/lib/db';
import { ok, rateLimit, readJson, requireStudent, route } from '@/lib/http';

export const dynamic = 'force-dynamic';

/**
 * Nhận ≤ 200 sự kiện thô. Idempotent theo (em, cid): gửi lại khi mất mạng không bị ghi 2 lần.
 * Sự kiện 'log' (mỗi lần bấm Kiểm tra) đồng thời được chuẩn hoá vào bảng attempts.
 */
export const POST = route(async (req: NextRequest) => {
  const s = await requireStudent(req);
  await rateLimit(`ev:${s.studentId}`, 30);
  const body = await readJson(req, EventBatch);
  const { ok: events, rejected } = parseEvents(body.events);
  const now = Date.now();
  const appVersion = req.headers.get('x-app-version')?.slice(0, 60) ?? null;

  const rows = events.map((e) => {
    const { k, t, cid, sid, v, ...rest } = e;
    return {
      student_id: s.studentId,
      session_id: s.sessionId,
      cid,
      client_sid: sid ?? null,
      kind: k,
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

    const attempts = events
      .map((e) => attemptFromLog(e, clientTs(e.t, now)))
      .filter((a): a is NonNullable<typeof a> => a !== null)
      .map((a) => ({ ...a, student_id: s.studentId, session_id: s.sessionId }));
    if (attempts.length) {
      const { error: e2 } = await db()
        .from('attempts')
        .upsert(attempts, { onConflict: 'student_id,cid', ignoreDuplicates: true });
      if (e2) throw e2;
    }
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
