/**
 * Chống ghi lùi trạng thái Toán 6 (giống lib/t9-progress.ts): bản mới không được ít câu đã làm hơn,
 * không được làm mất cờ "đã xong" của bài chẩn đoán. Trò chơi "Đội hình trong mơ" (S.game, giống lớp 7 ở
 * lib/progress.ts): số lượt đã nhận không giảm, số cầu thủ trong bộ sưu tập không giảm.
 * Luyện đề (S.de[mã đề], 16/12): đề đã xong không được thành chưa xong; số ý đã có kết quả của mỗi đề không giảm.
 * Tự luyện (S.learn, 17/12): số câu đã gặp không giảm; dạng đã thạo không thành chưa thạo.
 */
type T6State = {
  nlogs?: number;
  diag?: { done?: boolean };
  game?: { got?: unknown; coll?: unknown };
  de?: Record<string, { done?: unknown; res?: Record<string, unknown> } | undefined>;
  learn?: { seen?: Record<string, unknown>; sk?: Record<string, { mast?: unknown } | undefined> };
};
const num = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) ? x : 0);
const len = (x: unknown) => (Array.isArray(x) ? x.length : 0);

export function t6Regressions(next: unknown, cur: unknown): string[] {
  const n = (next ?? {}) as T6State,
    c = (cur ?? {}) as T6State;
  const out: string[] = [];
  if (num(n.nlogs) < num(c.nlogs)) out.push('nlogs');
  if (c.diag?.done && !n.diag?.done) out.push('diag');
  if (num(n.game?.got) < num(c.game?.got)) out.push('game.got');
  if (len(n.game?.coll) < len(c.game?.coll)) out.push('game.coll');
  const keys = (x: unknown) => (x && typeof x === 'object' ? Object.keys(x).length : 0);
  for (const [ma, d] of Object.entries(c.de ?? {})) {
    const nd = n.de?.[ma];
    if (d?.done && !nd?.done) out.push(`de.${ma}`);
    else if (keys(nd?.res) < keys(d?.res)) out.push(`de.${ma}.res`);
  }
  if (keys(n.learn?.seen) < keys(c.learn?.seen)) out.push('learn.seen');
  for (const [id, s] of Object.entries(c.learn?.sk ?? {}))
    if (s?.mast && !n.learn?.sk?.[id]?.mast) out.push(`learn.sk.${id}`);
  return out;
}
