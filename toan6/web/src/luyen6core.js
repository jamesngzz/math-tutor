// Tự luyện theo dạng Toán 6: phần thuần (không DOM). luyen6.js là giao diện.
// - Độ chắc từng dạng dùng lại engine BKT của web Toán 9 (toan9/web/src/engine.js): đúng ngay câu mới thì tăng, câu dễ
//   nhầm nặng ký hơn, "gần thạo" rồi "thạo" khi hôm sau vẫn đúng, điểm dừng khi rối.
// - Câu là câu soạn sẵn từ đề thật Hà Nội (luyen6data.js, không sinh câu bằng thuật toán): mỗi dạng ~5 câu, em không
//   gặp lại câu đã làm; hết câu mới thì dạng tạm khoá và báo chị.
// - Gợi ý dạng nên luyện lấy từ bài chẩn đoán (mảnh hổng / chưa chắc / chưa học) và luyện đề (ý sai theo dạng).
// - Một câu có thể nhiều ý: "đúng ngay" = mọi ý đúng ngay lần đầu, không bấm "Em không hiểu".
import { newSkill, update, stopCheck, locked, need, P0 } from '../../../toan9/web/src/engine.js';
import { toY6, gradeY6 } from './bank6.js';
import { DANG6, MANH6, TL6 } from './luyen6data.js';
import { DE6, deItems6 } from './de6core.js';

export { DANG6, MANH6, locked, need, P0 };
export const DANG = Object.fromEntries(DANG6.map((d) => [d.id, d]));
export const ITEMS = TL6.reduce((o, x) => ((o[x.dang] = o[x.dang] || []).push(x), o), {});
export const KHOI6 = [
  ['N', 'Số tự nhiên'],
  ['C', 'Chia hết, ước và bội'],
  ['Z', 'Số nguyên'],
  ['H', 'Hình phẳng'],
  ['D', 'Hình có tính đối xứng'],
  ['T', 'Bài toán thực tế'],
];

/** Một ý trong luyen6data → ý dùng để hiện và chấm (cùng bộ chấm bài chẩn đoán, luyện đề). */
export const tlY = (y) => ({ ...toY6(y), sol: y.sol || [], hint: y.hint || '' });
export const gradeTl = (y, a) => gradeY6(y, a);

export const learnOf = (S) => {
  const L = (S.learn = S.learn && typeof S.learn === 'object' ? S.learn : {});
  L.sk = L.sk || {};
  L.seen = L.seen || {};
  L.cards = L.cards || {};
  return L;
};
export const skOf = (S, id) => {
  const L = learnOf(S);
  return (L.sk[id] = L.sk[id] || newSkill(seedP(S, id)));
};

// ---- gợi ý từ bài chẩn đoán và luyện đề ----
// trạng thái mảnh ở bài chẩn đoán: ok | self | help | unk (summary6 của diag6.js); chưa làm → undefined
export function diagManh(sum) {
  const out = {};
  for (const [k, r] of Object.entries((sum && sum.kc) || {})) out[k] = r.st;
  for (const ys of Object.values((sum && sum.bai) || {}))
    for (const y of Object.values(ys))
      if (y.skill && (y.st === 'no' || y.st === 'skip') && out[y.skill] !== 'help')
        out[y.skill] = out[y.skill] === 'unk' ? 'unk' : 'self';
  return out;
}
// mảnh em sai ở luyện đề (S.de[mã].res[id ý]); tên dạng ở đề luyện viết tự do nên gom theo mảnh của ý
export function deWrongManh(S) {
  const out = {};
  for (const D of DE6) {
    const res = (S.de && S.de[D.ma] && S.de[D.ma].res) || {};
    for (const it of deItems6(D)) {
      const r = res[it.id];
      if (r && !r.skip && !(r.first && r.ok) && it.y.skill) out[it.y.skill] = (out[it.y.skill] || 0) + 1;
    }
  }
  return out;
}
let SUM = null; // tóm tắt bài chẩn đoán, giao diện đặt vào trước khi dùng (setDiag)
export const setDiag = (sum) => (SUM = sum);
export function seedP(S, id) {
  const d = DANG[id];
  if (!d) return P0.none;
  const st = diagManh(SUM)[d.manh];
  return st ? (P0[st] ?? P0.none) : P0.none;
}
/** Mức ưu tiên luyện (nhỏ = nên luyện trước): 0 hổng ở chẩn đoán, 1 chưa chắc / sai ở luyện đề, 2 chưa học, 9 khác. */
export function prio(S, id) {
  const d = DANG[id];
  const st = diagManh(SUM)[d.manh];
  if (st === 'help') return 0;
  if (st === 'self' || deWrongManh(S)[d.manh]) return 1;
  if (st === 'unk') return 2;
  return 9;
}

// ---- trạng thái một dạng ----
export const fresh = (S, id) => (ITEMS[id] || []).filter((x) => !learnOf(S).seen[x.id]);
export const done = (s) => !!(s && (s.mast || s.pend));
/** Dạng có thể luyện lúc này: chưa thạo/gần thạo, không bị khoá hôm nay, còn câu mới. */
export const open = (S, id, now = Date.now()) => {
  const s = learnOf(S).sk[id];
  return !done(s) && !locked(s, now) && fresh(S, id).length > 0;
};
/** Danh sách nên luyện: dạng đang mở, ưu tiên theo chẩn đoán/luyện đề rồi độ chắc thấp. */
export function suggest(S, n = 3, now = Date.now()) {
  return DANG6.filter((d) => open(S, d.id, now) && prio(S, d.id) < 9)
    .sort((a, b) => prio(S, a.id) - prio(S, b.id) || pOf(S, a.id) - pOf(S, b.id))
    .slice(0, n);
}
export const pOf = (S, id) => {
  const s = learnOf(S).sk[id];
  return s ? s.p : seedP(S, id);
};

/** Chọn câu tiếp: câu chưa gặp; khi đã đúng ngay ≥ 1 câu thì ưu tiên câu dễ nhầm (để xác nhận đã thạo). */
export function pickItem(S, id, rnd = Math.random) {
  const f = fresh(S, id);
  if (!f.length) return null;
  const s = learnOf(S).sk[id];
  const wantDisc = s && s.okf >= 1 && !s.okDisc;
  const pool = wantDisc && f.some((x) => x.disc) ? f.filter((x) => x.disc) : f;
  return pool[Math.floor(rnd() * pool.length)];
}

/**
 * Ghi kết quả một câu: r = { first, ok, ms, now }. Trả { ev: 'pending'|'mastered'|'confirm_fail'|null, stop:
 * 'lvl1'|'lvl2'|'het'|null, delta }. 'het' = hết câu mới của dạng mà chưa thạo → khoá dạng hôm nay, báo chị.
 */
export function recordItem(S, id, item, r) {
  const L = learnOf(S);
  const s = skOf(S, id);
  L.seen[item.id] = 1;
  const p0 = s.p;
  const kind = item.ys.some((y) => y.kind === 'choice') && item.ys.length === 1 ? 'choice' : 'ans';
  const ev = update(s, { first: r.first, ok: r.ok, disc: item.disc, kind, ms: r.ms, now: r.now });
  let stop = stopCheck(s, { first: r.first, ms: r.ms, now: r.now });
  if (!stop && !done(s) && !fresh(S, id).length) {
    stop = 'het';
  }
  const d = Math.round((s.p - p0) * 100);
  s.delta = d
    ? `${d > 0 ? '+' : ''}${d}% ${r.first ? (item.disc ? '(đúng ngay câu dễ nhầm)' : '(đúng ngay)') : '(chưa đúng ngay)'}`
    : '';
  return { ev, stop, p0, p: s.p };
}

export function counts(S) {
  const L = learnOf(S);
  let m = 0,
    p = 0,
    w = 0;
  for (const d of DANG6) {
    const s = L.sk[d.id];
    if (!s) continue;
    if (s.mast) m++;
    else if (s.pend) p++;
    else if (s.n) w++;
  }
  return { m, p, w, all: DANG6.length };
}
