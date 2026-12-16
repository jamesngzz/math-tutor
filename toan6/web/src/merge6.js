// Gộp hai bản trạng thái Toán 6: phần bài chẩn đoán + nlogs dùng lại mergeT9 (web Toán 9), phần trò chơi dùng
// mergeGame (port từ mergeGame của lớp 7): hợp lịch sử nhận lượt, hợp bộ sưu tập cầu thủ, đội hình giữ bên a và
// điền ô trống từ bên b. a = bản ưu tiên khi hoà (máy đang dùng). Hàm thuần.
import { mergeT9 } from '../../../toan9/web/src/merge9.js';
import { mergeGame } from './game6.js';

export function mergeT6(a, b) {
  if (!b) return a;
  if (!a) return b;
  const m = mergeT9(a, b);
  const game = mergeGame(a.game, b.game);
  if (game) m.game = game;
  return m;
}
