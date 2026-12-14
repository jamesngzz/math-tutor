import type { LegacyEvent } from './events';

/** Dòng ghi vào bảng attempts (khớp migration 20261207120000_core.sql). */
export type AttemptRow = {
  cid: string;
  mode: string | null;
  part: string | null;
  item_key: string | null;
  item_ref: { kind: 'legacy'; id: string | null };
  step: string | null;
  prompt_snapshot: string | null;
  response_text: string | null;
  correct: boolean | null;
  first_try: boolean | null;
  error_codes: string[];
  hint_level: number | null;
  self_code: string | null;
  active_ms: number | null;
  tab_switches: number | null;
  client_correct: boolean | null;
  graded_by: 'client';
  ts_client: string | null;
};

const str = (v: unknown, max = 4000): string | null => (v == null ? null : String(v).slice(0, max));
const int = (v: unknown): number | null => {
  const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN;
  return Number.isFinite(n) ? Math.round(n) : null;
};
const bool = (v: unknown): boolean | null => (typeof v === 'boolean' ? v : null);

/**
 * Legacy ghi mỗi lần bấm "Kiểm tra" thành event kind='log' với
 * `{ t, tab, m, d, id, q, a, ok, f, e, ms, n?, dp?, st?, lv?, self? }` (TECH_PLAN §1.2).
 * Chưa có engine TS nên lấy kết quả chấm của trình duyệt (graded_by='client').
 */
export function attemptFromLog(e: LegacyEvent, tsClient: string | null): AttemptRow | null {
  if (e.k !== 'log') return null;
  const p = e as Record<string, unknown>;
  const errs = Array.isArray(p.e) ? p.e.map((x) => String(x).slice(0, 20)).slice(0, 20) : [];
  const ok = bool(p.ok);
  return {
    cid: e.cid,
    mode: str(p.m, 20),
    part: str(p.d, 20),
    item_key: str(p.id, 80),
    item_ref: { kind: 'legacy', id: str(p.id, 80) },
    step: str(p.st, 40),
    prompt_snapshot: str(p.q),
    response_text: str(p.a),
    correct: ok,
    first_try: bool(p.f),
    error_codes: errs,
    hint_level: int(p.lv),
    self_code: str(p.self, 40),
    // act (từ 14/12) = thời gian làm câu thật sự: bỏ lúc ẩn tab và khoảng ngồi im > 20 giây.
    // Bản cũ chỉ có ms của legacy (tính cả lúc ngồi im; bước bài dẫn còn cộng dồn từ đầu bài).
    active_ms: int(p.act) ?? int(p.ms),
    tab_switches: int(p.tab),
    client_correct: ok,
    graded_by: 'client',
    ts_client: tsClient,
  };
}
