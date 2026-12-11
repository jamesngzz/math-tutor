/**
 * Chống ghi lùi trạng thái Toán 9 (bài học từ 08/12 của Toán 7: một máy cũ ghi đè làm mất tiến độ).
 * Trạng thái mới không được: ít câu đã làm hơn, mất cờ xong bài chẩn đoán, ít mảnh "thạo" hơn, ít đề đã xong hơn.
 */
type T9State = {
  nlogs?: number;
  diag?: { done?: boolean };
  learn?: { sk?: Record<string, { mast?: boolean }> };
  de?: Record<string, { done?: boolean }>;
};
const num = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) ? x : 0);
const countMast = (s: T9State) => Object.values(s.learn?.sk ?? {}).filter((k) => k && k.mast).length;
const countDe = (s: T9State) => Object.values(s.de ?? {}).filter((d) => d && d.done).length;

export function t9Regressions(next: unknown, cur: unknown): string[] {
  const n = (next ?? {}) as T9State,
    c = (cur ?? {}) as T9State;
  const out: string[] = [];
  if (num(n.nlogs) < num(c.nlogs)) out.push('nlogs');
  if (c.diag?.done && !n.diag?.done) out.push('diag');
  if (countMast(n) < countMast(c)) out.push('mast');
  if (countDe(n) < countDe(c)) out.push('de');
  return out;
}
