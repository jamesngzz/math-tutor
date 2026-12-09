/**
 * Chỉ số "tiến độ" của một bản trạng thái legacy: những thứ chỉ tăng, không bao giờ giảm khi em học bình thường.
 * Máy chủ dùng để từ chối bản làm lùi tiến độ (máy cũ ghi đè), trình duyệt dùng để chọn bản tốt hơn lúc chuyển đổi.
 */
type AnyState =
  | { game?: { got?: unknown; coll?: unknown }; diag?: { done?: unknown; u?: unknown }; nlogs?: unknown }
  | null
  | undefined;
const n = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

export function progressOf(s: AnyState) {
  return {
    got: n(s?.game?.got),
    coll: Array.isArray(s?.game?.coll) ? s!.game!.coll.length : 0,
    done: s?.diag?.done === true ? 1 : 0,
    u: n(s?.diag?.u),
    nlogs: n(s?.nlogs),
  };
}

/** Trả về tên các chỉ số bị giảm (rỗng = không lùi). */
export function regressions(incoming: AnyState, current: AnyState): string[] {
  const a = progressOf(incoming),
    b = progressOf(current);
  const out: string[] = [];
  if (a.got < b.got) out.push(`lượt nhận ${b.got}→${a.got}`);
  if (a.coll < b.coll) out.push(`cầu thủ ${b.coll}→${a.coll}`);
  if (a.done < b.done) out.push('mất cờ đã xong bài kiểm tra');
  if (!b.done && a.u < b.u) out.push(`tiến độ bài kiểm tra ${b.u}→${a.u}`);
  if (a.nlogs < b.nlogs) out.push(`số câu đã làm ${b.nlogs}→${a.nlogs}`);
  return out;
}
