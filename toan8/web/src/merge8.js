// Gộp hai bản trạng thái Toán 8 (máy này và máy chủ, khi 409 hoặc khi quay lại tab). Hàm thuần.
// Bài chẩn đoán S.d8 đi theo một đường (mỗi câu sau phụ thuộc câu trước) nên không trộn hai bản: lấy bản đã xong,
// không thì bản đã làm nhiều câu hơn; hoà thì giữ bản a (máy đang dùng). nlogs lấy số lớn hơn.
import { mergeGame } from '../../../toan6/web/src/game6.js';

const n = (d) => (d && d.A && Array.isArray(d.A.log) ? d.A.log.length : 0);
export function mergeT8(a, b) {
  if (!b) return a;
  if (!a) return b;
  const m = { ...b, ...a };
  const da = a.d8,
    db = b.d8;
  if (da || db)
    m.d8 = !db ? da : !da ? db : da.done !== db.done ? (da.done ? da : db) : n(db) > n(da) ? db : da;
  const game = mergeGame(a.game, b.game);
  if (game) m.game = game;
  m.nlogs = Math.max(a.nlogs || 0, b.nlogs || 0);
  return m;
}
