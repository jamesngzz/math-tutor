import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { RawEvent } from './tracking';

export type EventRow = {
  id: number;
  kind: string;
  client_sid: string | null;
  ts_client: string | null;
  ts_server: string;
  payload: Record<string, unknown>;
};

/** Đọc toàn bộ sự kiện của một em (qua RLS), từng trang 1000 dòng vì PostgREST giới hạn số dòng mỗi lần. */
export async function readEvents(
  c: SupabaseClient,
  studentId: string,
  sinceIso: string | null,
  max = 50_000,
): Promise<EventRow[]> {
  const out: EventRow[] = [];
  for (let from = 0; from < max; from += 1000) {
    let q = c
      .from('events')
      .select('id, kind, client_sid, ts_client, ts_server, payload')
      .eq('student_id', studentId)
      .order('id', { ascending: true })
      .range(from, from + 999);
    if (sinceIso) q = q.gte('ts_server', sinceIso);
    const { data, error } = await q;
    if (error) throw error;
    out.push(...((data ?? []) as EventRow[]));
    if (!data || data.length < 1000) break;
  }
  return out;
}

/** Thời điểm sự kiện: t của máy em (trong payload) nếu có, không thì giờ máy chủ. */
export const toRaw = (r: EventRow): RawEvent => {
  const t = typeof r.payload?.t === 'number' ? r.payload.t : Date.parse(r.ts_client ?? r.ts_server);
  return { kind: r.kind, sid: r.client_sid, t, p: r.payload ?? {} };
};
