// Bài chẩn đoán Toán 8: phần thuần (không DOM) — đổi ý trong data8.js sang dạng chấm, chấm từng ý, chấm câu tìm lỗi.
// - ý gõ biểu thức (alg): bộ chấm đa thức lớp 8 (poly8.gradeAlg: khai triển chính xác, kiểm dạng thu gọn / nhân tử);
// - các ý khác (ô số, chọn một, chọn nhiều, sắp xếp, hai ô): bộ chấm lớp 6 (bank6.toY6/gradeY6), thêm cho lớp 8:
//   số thập phân dấu phẩy (0,75), chọn một / sắp xếp có nhiều đáp án đúng (chap_nhan);
// - câu tìm lỗi trình bày: đúng = nhận ra đủ điểm/bị trừ + đúng chỗ + đúng loại lỗi.
import { gradeAlg } from './poly8.js';
import { toY6, gradeY6, NONE } from '../../../toan6/web/src/bank6.js';

export { NONE };
const Yraw = (y) => ({
  lab: y.nhan ?? '',
  ask: y.hoi ?? '',
  kind: y.kieu,
  ans: y.dap_an,
  acc: y.chap_nhan || [],
  errs: y.sai || [],
  choices: y.phuong_an,
  labels: y.nhan_o || y.nhan_hai,
  unit: y.don_vi || '',
  skill: y.manh,
  ...(y.dong && !y.phuong_an ? { items: y.dong } : {}),
  ...(y.cham
    ? {
        cham: String(y.cham)
          .split(':')[0]
          .replace(/^tap-hop$/, 'tap'),
      }
    : {}),
});

/** Một ý trong data8 → ý để hiện và chấm. */
export function y8(y) {
  if (y.kieu === 'alg')
    return {
      kind: 'alg',
      lab: y.nhan ?? '',
      ask: y.hoi ?? '',
      skill: y.manh,
      unit: y.don_vi || '',
      g: { ans: y.dap_an, cham: y.cham || 'bang', goc: y.goc, errs: y.sai || [] },
      ans: y.dap_an,
    };
  const r = Yraw(y);
  if (r.kind === 'order' && Array.isArray(r.items) && Array.isArray(r.items[0])) {
    // lớp 8: dòng sắp xếp là [khoá, chữ]; bộ chấm lớp 6 so theo chữ của dòng
    const T = Object.fromEntries(r.items);
    const seq = (w) =>
      (Array.isArray(w) ? w : String(w).split(';')).map((z) => T[String(z).trim()] ?? String(z).trim());
    r.items = r.items.map((it) => it[1]);
    r.ans = seq(r.ans);
    r.acc = r.acc.map(seq);
    r.errs = r.errs.map(([w, c, n]) => [seq(w), c, n]);
  }
  const o = toY6(r);
  o.acc8 = r.acc; // chọn một / sắp xếp: thêm các đáp án đúng khác
  o.dec = /\d[,.]\d/.test(String(y.dap_an));
  return o;
}

// số thập phân: "0,75" → "0.75" (chỉ khi đáp án có số thập phân; dấu phẩy có dấu cách theo sau vẫn là dấu tách)
const decFix = (s) => String(s).replace(/(\d),(\d)/g, '$1.$2');

/** a: ô số { raw, btn } · chọn một: khoá · chọn nhiều: [khoá] · sắp xếp: [mục] · hai ô: [s, s] · alg: chuỗi. */
export function gradeY8(y, a) {
  if (y.kind === 'alg') {
    if (typeof a !== 'string' || !a.trim()) return null;
    const g = gradeAlg(y.g, a);
    return g ? { ok: g.ok, e: g.ok ? [] : g.e || ['X'], note: g.note } : null;
  }
  if (y.kind === 'choice' && a != null && (y.acc8 || []).includes(a)) return { ok: true, e: [] };
  if (y.kind === 'order' && Array.isArray(a))
    for (const w of y.acc8 || [])
      if (Array.isArray(w) && w.length === a.length && w.every((z, i) => z === a[i]))
        return { ok: true, e: [] };
  if (y.kind === 'ans' && y.dec && a && a.raw != null) {
    const g = gradeY6(y, a);
    if (g && g.ok) return g;
    const g2 = gradeY6(
      {
        ...y,
        ans: decFix(y.ans),
        acc: y.acc.map(decFix),
        errs: y.errs.map(([w, c, n]) => [decFix(w), c, n]),
      },
      { raw: decFix(a.raw) },
    );
    return g2 && (g2.ok || !g || g.e[0] === 'X') ? g2 : g;
  }
  return gradeY6(y, a);
}

/** Câu tìm lỗi trình bày. a = { bad: bool, loc: 'L2' (dòng 3) | 'G2' (thiếu dòng trước dòng 3) | null, type: 1..5 }. */
export function gradeTb(tb, a) {
  if (!a || typeof a.bad !== 'boolean') return null;
  if (a.bad && (!a.loc || !a.type)) return null;
  const bad = tb.loai > 0;
  const loc = !bad ? null : tb.thieu ? 'G' + (tb.dong_loi ?? 0) : 'L' + ((tb.dong_loi ?? 1) - 1);
  const okV = a.bad === bad;
  const okL = !bad || a.loc === loc;
  const okT = !bad || a.type === tb.loai;
  const ok = okV && okL && okT;
  return {
    ok,
    e: ok ? [] : [!okV ? (bad ? 'TB_KHONG_THAY' : 'TB_THAY_NHAM') : !okL ? 'TB_SAI_CHO' : 'TB_SAI_LOAI'],
  };
}

/** Đáp án đúng ở dạng em nhập (cho kiểm thử). */
export function solution8(y) {
  if (y.kind === 'alg') return String(y.ans);
  if (y.kind === 'ans') return y.ans === 'NONE' ? { btn: NONE } : { raw: y.ans };
  return y.ans;
}
export function solutionTb(tb) {
  if (!(tb.loai > 0)) return { bad: false, loc: null, type: null };
  return {
    bad: true,
    loc: tb.thieu ? 'G' + (tb.dong_loi ?? 0) : 'L' + ((tb.dong_loi ?? 1) - 1),
    type: tb.loai,
  };
}
