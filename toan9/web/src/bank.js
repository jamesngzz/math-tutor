// Bài chẩn đoán lấy câu từ ngân hàng soạn sẵn (toan9/bank/chandoan, 14/12/2026): mỗi câu xuất phát từ một câu đề
// Hà Nội thật, có danh sách kiểu hỏng. Không còn sinh câu bằng thay số. File này đổi câu trong ngân hàng
// sang dạng mà phần hiện và phần chấm của diag.js dùng.
import { BANK } from './bankdata.js';
import { parseAns, parseNum, NONE, UNDEF } from './ans.js';
import { parseExpr } from './expr.js';

export const byId = (id) => {
  for (const L of Object.values(BANK)) for (const it of L) if (it.id === id) return it;
  return null;
};

// Chuỗi đáp án (như em gõ) → đáp án dạng chuẩn của ans.js
export function toKey(s) {
  s = String(s ?? '').trim();
  if (/^NONE$|^vô nghiệm|^không có/i.test(s)) return { t: NONE };
  if (/^UNDEF$|^không xác định/i.test(s)) return { t: UNDEF };
  const a = parseAns(s);
  if (!a) return null;
  if (a.t === 'nums')
    return a.v.length === 1 ? { t: 'num', v: a.v[0], dec: /,\d/.test(s) } : { t: 'set', v: a.v };
  return a;
}
const nums2 = (s) => {
  const p = String(s)
    .replace(/^\(|\)$/g, '')
    .split(';')
    .map((z) => parseNum(z.replace(/^[a-z]\s*=\s*/i, '')));
  return p.length === 2 && p.every(Boolean) ? p : null;
};
const PTS = [0.04, 0.36, 0.81, 2, 2.25, 5, 7.29, 11, 12.25, 20.25, 30, 42.25];

// Một ý trong ngân hàng → ý dùng được trong diag.js (gradeY)
export function toY(y, extra = {}) {
  // raw: đáp án đúng như em gõ (cho kiểm thử tự động đọc qua window.__t9.cur)
  const base = { lab: y.lab, ask: y.ask, skill: y.skill, diem: 1, unit: y.unit, raw: y.ans, ...extra };
  if (y.kind === 'choice')
    return {
      ...base,
      kind: 'choice',
      choices: y.choices,
      ans: y.ans,
      errs: y.errs.map(([w, c, n]) => [w, c, n]),
      oneTry: true,
    };
  if (y.kind === 'expr') {
    const forms = [y.ans, ...y.acc].map((z) => parseExpr(z)).filter(Boolean);
    const P = forms[0];
    const forb = PTS.filter((x) => !Number.isFinite(P.f(x)));
    return {
      ...base,
      kind: 'expr',
      fn: P.f,
      forb,
      maxSqrt: Math.max(...forms.map((z) => z.nSqrt)),
      maxDiv: Math.max(...forms.map((z) => z.nDiv)),
      errFns: y.errs
        .map(([w, c, n]) => {
          const Q = parseExpr(w);
          return Q ? [Q.f, c, n] : null;
        })
        .filter(Boolean),
    };
  }
  if (y.kind === 'two') {
    const labels = (y.labels || ['Đại lượng thứ nhất', 'Đại lượng thứ hai']).map((l) => [l, '']);
    return {
      ...base,
      kind: 'two',
      labels,
      key: nums2(y.ans),
      keys: [y.ans, ...y.acc].map(nums2).filter(Boolean),
      errs: y.errs.map(([w, c, n]) => [nums2(w), c, n]).filter((z) => z[0]),
    };
  }
  if (y.kind === 'round' || y.kind === 'int') {
    const v = (s) => parseNum(String(s).replace(/[^\d,./−-]/g, ''));
    return {
      ...base,
      kind: 'num',
      int: y.kind === 'int',
      approx: y.kind === 'round',
      round: y.round,
      acc: [y.ans, ...y.acc].map(v).filter(Boolean),
      errs: y.errs.map(([w, c, n]) => [v(w), c, n]).filter((z) => z[0]),
    };
  }
  // 'ans': ô trả lời chung
  const keys = [y.ans, ...y.acc].map(toKey).filter(Boolean);
  return {
    ...base,
    kind: 'ans',
    key: keys[0],
    keys,
    errs: y.errs.map(([w, c, n]) => [toKey(w), c, n]).filter((z) => z[0]),
  };
}

// Chọn câu cho một bài: mỗi vị trí một câu; câu hỏi lại (khi em sai câu đầu ở Phần 1) khác câu đầu, ưu tiên khác dạng;
// câu hệ số thập phân/phân số (P3S) lấy đúng câu "anh em" của câu P3 đã chọn nếu có.
export function pickPlan(rng, kcKeys, baiKeys) {
  const pick = (L) => L[Math.floor(rng() * L.length)];
  const kc = {};
  for (const k of kcKeys) {
    const L = BANK['KC:' + k] || [];
    if (!L.length) continue;
    let it = pick(L);
    if (k === 'P3S' && kc.P3) {
      const sib = L.filter((z) => z.pair === kc.P3);
      if (sib.length) it = pick(sib);
    }
    kc[k] = it.id;
  }
  const bai = {};
  for (const k of baiKeys) if ((BANK['BAI:' + k] || []).length) bai[k] = pick(BANK['BAI:' + k]).id;
  const tb = [];
  for (const t of ['1', '2', '3', '4', '5', '6', '0'])
    if ((BANK['TB:' + t] || []).length) tb.push(pick(BANK['TB:' + t]).id);
  for (let i = tb.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [tb[i], tb[j]] = [tb[j], tb[i]];
  }
  return { kc, bai, tb };
}
export function retryId(k, firstId, seed) {
  const L = (BANK['KC:' + k] || []).filter((z) => z.id !== firstId);
  if (!L.length) return firstId;
  const first = byId(firstId);
  const other = L.filter((z) => !first || z.dang !== first.dang);
  const C = other.length ? other : L;
  return C[seed % C.length].id;
}

// Câu Phần 1 / bài Phần 2 / lời giải Phần 3 ở dạng diag.js dùng
export function kcItem(id) {
  const it = byId(id);
  return { id, q: it.de, fig: it.fig, ys: it.ys.map((y) => toY(y)) };
}
export function baiItem(id, title) {
  const it = byId(id);
  return { id, title, de: it.de, fig: it.fig, ys: it.ys.map((y) => toY(y)), v: id };
}
export function tbItem(id) {
  const it = byId(id);
  return {
    id,
    de: it.de,
    fig: it.fig,
    lines: it.lines,
    bad: it.loai > 0,
    type: it.loai > 0 ? it.loai - 1 : null,
    loc: it.loc,
  };
}
