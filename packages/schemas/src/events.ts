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

/** Kiểm từng sự kiện riêng: sự kiện hỏng bị bỏ, sự kiện tốt vẫn được nhận. */
export function parseEvents(raw: unknown[]): { ok: LegacyEvent[]; rejected: number } {
  const ok: LegacyEvent[] = [];
  let rejected = 0;
  for (const r of raw) {
    const p = LegacyEvent.safeParse(r);
    if (p.success) ok.push(p.data);
    else rejected++;
  }
  return { ok, rejected };
}

/** Giữ ts_client nếu hợp lý, nếu lệch quá xa thì bỏ (vẫn còn ts_server). */
export function clientTs(t: number, now: number): string | null {
  return Math.abs(now - t) <= MAX_CLIENT_SKEW_MS ? new Date(t).toISOString() : null;
}
