import { z } from 'zod';

/** Số sự kiện tối đa mỗi lần gửi (TECH_PLAN §5.1). */
export const MAX_EVENTS_PER_BATCH = 200;
/** Từ chối ts_client lệch quá 7 ngày so với máy chủ (§5.3). */
export const MAX_CLIENT_SKEW_MS = 7 * 24 * 3600 * 1000;

/**
 * Sự kiện đúng như legacy `ev()` tạo ra: `{ k, t, cid, sid, v, ...payload }`.
 * Các trường khác giữ nguyên trong payload để không mất dữ liệu.
 */
export const LegacyEvent = z.looseObject({
  k: z.string().regex(/^[a-z0-9_]{1,40}$/),
  t: z.number().finite().nonnegative(),
  cid: z.string().min(1).max(100),
  sid: z.string().max(100).optional(),
  v: z.string().max(60).optional(),
});
export type LegacyEvent = z.infer<typeof LegacyEvent>;

export const EventBatch = z.object({
  events: z.array(z.unknown()).min(1).max(MAX_EVENTS_PER_BATCH),
});

/**
 * Kiểm từng sự kiện riêng: sự kiện hỏng bị bỏ, sự kiện tốt vẫn được nhận.
 * Các trường mà view SQL ép kiểu phải đúng kiểu để một payload lỗi không làm hỏng cả trang chị.
 */
export function parseEvents(
  raw: unknown[],
  expectedPrefix?: 't6_' | 't8_' | 't9_',
): { ok: LegacyEvent[]; rejected: number } {
  const ok: LegacyEvent[] = [];
  let rejected = 0;
  for (const r of raw) {
    const p = LegacyEvent.safeParse(r);
    if (!p.success) {
      rejected++;
      continue;
    }
    const e = p.data;
    const isLog = ['log', 't6_log', 't8_log', 't9_log'].includes(e.k);
    const badTypedField =
      (isLog && 'ok' in e && typeof e.ok !== 'boolean') ||
      (isLog && 'ms' in e && (typeof e.ms !== 'number' || !Number.isFinite(e.ms) || e.ms < 0)) ||
      (isLog && 'act' in e && (typeof e.act !== 'number' || !Number.isFinite(e.act) || e.act < 0)) ||
      (['award', 't6_award'].includes(e.k) &&
        'n' in e &&
        (typeof e.n !== 'number' || !Number.isInteger(e.n) || e.n < 0));
    const wrongCoursePrefix = expectedPrefix && /^t[689]_/.test(e.k) && !e.k.startsWith(expectedPrefix);
    if (wrongCoursePrefix || badTypedField) {
      rejected++;
      continue;
    }
    ok.push(e);
  }
  return { ok, rejected };
}

/** Giữ ts_client nếu hợp lý, nếu lệch quá xa thì bỏ (vẫn còn ts_server). */
export function clientTs(t: number, now: number): string | null {
  return Math.abs(now - t) <= MAX_CLIENT_SKEW_MS ? new Date(t).toISOString() : null;
}

/**
 * cid của các sự kiện bị từ chối vĩnh viễn (sai khuôn, sai kiểu, sai lớp). Máy chủ trả về để trang em xoá
 * khỏi hàng chờ: gửi lại cũng bị từ chối y như vậy, giữ lại thì bị gửi lại mãi ở mỗi lần đồng bộ (18/12).
 */
export function droppedCids(raw: unknown[], ok: { cid: string }[]): string[] {
  const okSet = new Set(ok.map((e) => e.cid));
  const out: string[] = [];
  for (const r of raw) {
    const cid = r && typeof r === 'object' ? (r as { cid?: unknown }).cid : undefined;
    if (typeof cid === 'string' && cid && !okSet.has(cid)) out.push(cid);
  }
  return out;
}
