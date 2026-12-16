/**
 * Chống ghi lùi trạng thái Toán 6 (giống lib/t9-progress.ts): bản mới không được ít câu đã làm hơn,
 * không được làm mất cờ "đã xong" của bài chẩn đoán.
 */
type T6State = { nlogs?: number; diag?: { done?: boolean } };
const num = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) ? x : 0);

export function t6Regressions(next: unknown, cur: unknown): string[] {
  const n = (next ?? {}) as T6State,
    c = (cur ?? {}) as T6State;
  const out: string[] = [];
  if (num(n.nlogs) < num(c.nlogs)) out.push('nlogs');
  if (c.diag?.done && !n.diag?.done) out.push('diag');
  return out;
}
