/**
 * Chống ghi lùi trạng thái Toán 8 (giống lib/t6-progress.ts): bản mới không được ít câu đã làm hơn, bài chẩn đoán đã
 * xong không được thành chưa xong, số câu đã làm trong bài chẩn đoán (S.d8.A.log) không giảm.
 */
type T8State = {
  nlogs?: number;
  game?: { got?: unknown; used?: unknown; coll?: unknown };
  d8?: { done?: boolean; A?: { log?: unknown } };
};
const num = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) ? x : 0);
const len = (x: unknown) => (Array.isArray(x) ? x.length : 0);

export function t8Regressions(next: unknown, cur: unknown): string[] {
  const n = (next ?? {}) as T8State,
    c = (cur ?? {}) as T8State;
  const out: string[] = [];
  if (num(n.nlogs) < num(c.nlogs)) out.push('nlogs');
  if (c.d8?.done && !n.d8?.done) out.push('d8');
  else if (len(n.d8?.A?.log) < len(c.d8?.A?.log)) out.push('d8.log');
  if (num(n.game?.got) < num(c.game?.got)) out.push('game.got');
  if (num(n.game?.used) < num(c.game?.used)) out.push('game.used');
  if (len(n.game?.coll) < len(c.game?.coll)) out.push('game.coll');
  return out;
}
