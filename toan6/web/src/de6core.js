// Luyện đề Toán 6: phần thuần (không DOM) — chuyển ý, chấm, tính điểm, tổng hợp theo mảnh. de6.js là phần giao diện.
// Chấm dùng lại bank6.js (cùng bộ chấm bài chẩn đoán: ans/choice/multi/order/pick/two); ý tìm lỗi trình bày (tb) chấm
// như Phần 3 bài chẩn đoán: đúng = nhận ra đủ điểm/bị trừ + đúng chỗ + đúng loại lỗi.
import { toY6, gradeY6 } from './bank6.js';
import { DE6, DE6_LOAI } from './de6data.js';

export { DE6 };
export const TBLIST_DE = Object.keys(DE6_LOAI)
  .filter((k) => k !== '0')
  .sort((a, b) => a - b)
  .map((k) => DE6_LOAI[k]);

/** Một ý trong de6data → ý dùng để hiện và chấm (giữ diem, goc, dang). */
export function deY(y) {
  if (y.kind === 'tb')
    return {
      lab: y.lab,
      goc: y.goc,
      ask: y.ask,
      kind: 'tb',
      diem: y.diem,
      skill: y.skill,
      dang: y.dang,
      lines: y.lines,
      bad: y.loai > 0,
      type: y.loai > 0 ? y.loai - 1 : null,
      loc: y.loc,
    };
  return { ...toY6(y), goc: y.goc, diem: y.diem, dang: y.dang, sol: y.sol || [] };
}

/** a của ý tìm lỗi: { bad: bool, loc: 'L2' | 'G3' | null, type: số thứ tự loại (0..5) | null }. */
export function gradeDeY(y, a) {
  if (y.kind !== 'tb') return gradeY6(y, a);
  if (!a || typeof a.bad !== 'boolean') return null;
  if (a.bad && (!a.loc || a.type == null)) return null;
  const okV = a.bad === y.bad;
  const okL = !y.bad || (a.bad && y.loc.includes(a.loc));
  const okT = !y.bad || (a.bad && a.type === y.type);
  const ok = okV && okL && okT;
  const e = ok
    ? []
    : [!okV ? (y.bad ? 'TB_KHONG_THAY' : 'TB_THAY_NHAM') : !okL ? 'TB_SAI_CHO' : 'TB_SAI_LOAI'];
  return { ok, e };
}

/** Đáp án đúng ở dạng em nhập (cho kiểm thử). */
export function deSolution(y) {
  if (y.kind === 'tb')
    return y.bad ? { bad: true, loc: y.loc[0], type: y.type } : { bad: false, loc: null, type: null };
  if (y.kind === 'ans') return y.ans === 'NONE' ? { btn: 'NONE' } : { raw: y.ans };
  return y.ans;
}

/** Danh sách ý theo thứ tự làm của một đề: [{ id: 'D1-TL2/a', cau, y }]. */
export function deItems6(D) {
  return D.caus.flatMap((c) => c.ys.map((y0) => ({ id: `${c.id}/${y0.lab}`, cau: c, y: deY(y0) })));
}
export const deById = (ma) => DE6.find((d) => d.ma === ma) || null;

/**
 * Ý tìm lỗi trình bày (và mọi ý đứng sau nó trong cùng câu) chỉ mở khi các ý trước trong câu đã có kết quả thật
 * (không phải "Để sau"): lời giải của bạn có sẵn đáp số các ý đó.
 */
export function locked(it, res) {
  if (it.y.kind !== 'tb') return false;
  const ys = it.cau.ys;
  const i = ys.findIndex((y) => y.lab === it.y.lab);
  return ys.slice(0, i).some((y) => {
    const r = res[`${it.cau.id}/${y.lab}`];
    return !r || r.skip;
  });
}

/**
 * Điểm "đúng ngay" (lần làm đầu tiên của mỗi ý). Câu Đúng/Sai chùm chấm theo số ý đúng như đề gốc.
 * Trả về { got, tot } trên thang các ý chấm trên web (tot = 10 khi đề không có phần để lại).
 */
export function deScore(D, res) {
  let got = 0,
    tot = 0;
  for (const c of D.caus) {
    if (c.ds) {
      const n = c.ys.filter((y) => {
        const r = res[`${c.id}/${y.lab}`];
        return r && r.first;
      }).length;
      got += c.ds[n] || 0;
      tot += c.ds[c.ys.length] || 0;
      continue;
    }
    for (const y of c.ys) {
      const r = res[`${c.id}/${y.lab}`];
      tot += y.diem;
      if (r && r.first) got += y.diem;
    }
  }
  const r2 = (x) => Math.round(x * 100) / 100;
  return { got: r2(got), tot: r2(tot) };
}

/**
 * Tổng hợp theo mảnh: mỗi mảnh { n, first, ok, no, skip, todo, dang: Set }. st: 'ok' (mọi ý đúng ngay) | 'mid'
 * (có ý đúng sau khi xem lại, không ý nào sai) | 'no' (có ý sai) | 'unk' (chưa làm hết / để sau).
 */
export function deByManh(D, res) {
  const M = {};
  for (const it of deItems6(D)) {
    const k = it.y.skill || '?';
    const m = (M[k] = M[k] || { n: 0, first: 0, ok: 0, no: 0, skip: 0, todo: 0, dang: new Set() });
    m.n++;
    if (it.y.dang) m.dang.add(it.y.dang);
    const r = res[it.id];
    if (!r) m.todo++;
    else if (r.skip) m.skip++;
    else if (r.first) m.first++;
    else if (r.ok) m.ok++;
    else m.no++;
  }
  for (const m of Object.values(M))
    m.st = m.no ? 'no' : m.todo || m.skip ? (m.first + m.ok ? 'mid' : 'unk') : m.ok ? 'mid' : 'ok';
  return M;
}

/** Ghi kết quả một ý. "Đúng ngay" chỉ tính lần làm đầu: làm lại ý sai không thổi phồng điểm (bài học lớp 9, 15/12). */
export function record(res, id, g, tries, a, now = Date.now()) {
  const prev = res[id] && !res[id].skip ? res[id] : null;
  res[id] = {
    ok: g.ok,
    first: prev ? !!prev.first : g.ok && tries === 1,
    ...(prev ? { redo: true } : {}),
    a,
    e: g.e,
    t: now,
  };
  return res[id];
}
/** "Để sau": giữ kết quả cũ nếu có (làm lại ý đã có kết quả mà bấm Để sau thì không xoá). */
export function skip(res, id, now = Date.now()) {
  const old = res[id];
  if (!old || old.skip) res[id] = { skip: true, t: now };
  return res[id];
}
/** Đề xong khi mọi ý có kết quả thật (ý "Để sau" chưa tính là xong). */
export const deComplete = (D, res) => deItems6(D).every((it) => res[it.id] && !res[it.id].skip);
