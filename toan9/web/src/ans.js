// Ô trả lời chung cho mọi câu số (luật A10: giao diện không lộ đáp án có mấy số, có dạng gì).
// Em gõ: một số, nhiều số cách nhau bởi ";", một bất đẳng thức (x > −7), hoặc một cặp (x; y),
// hoặc bấm một trong hai nút cố định có ở mọi câu: "Vô nghiệm / không có giá trị nào", "Không xác định".
import { F, setEq } from '../../generators/core.js';
import { parseExpr } from './expr.js';

export const NONE = 'NONE';
export const UNDEF = 'UNDEF';

export function parseNum(s) {
  s = String(s).trim().replace(/[−–]/g, '-').replace(/\s+/g, '');
  if (!s) return null;
  const one = (z) => {
    if (!/^[-+]?\d+([.,]\d+)?$/.test(z)) return null;
    return F.of(parseFloat(z.replace(',', '.')));
  };
  if (s.includes('/')) {
    const [a, b, c] = s.split('/');
    if (c !== undefined) return null;
    const A = one(a),
      B = one(b);
    if (!A || !B || B.n === 0) return null;
    return A.div(B);
  }
  return one(s);
}

const FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
// trả về { t: 'nums', v: [F] } | { t: 'ineq', s, a } | { t: 'pair', v: [F, F] } | { t: NONE } | { t: UNDEF } | null
export function parseAns(raw, btn) {
  if (btn === NONE || btn === UNDEF) return { t: btn };
  let s = String(raw || '')
    .trim()
    .replace(/[−–]/g, '-')
    .replace(/<=|=</g, '≤')
    .replace(/>=|=>/g, '≥')
    .replace(/\s+/g, '');
  if (!s) return null;
  s = s.replace(/^S=/i, '').replace(/^\{|\}$/g, '');
  // bất đẳng thức: x > a hoặc a < x
  let m = s.match(/^x([<>≤≥])(.+)$/i);
  if (m) {
    const a = parseNum(m[2]);
    return a ? { t: 'ineq', s: m[1], a } : null;
  }
  m = s.match(/^(.+)([<>≤≥])x$/i);
  if (m) {
    const a = parseNum(m[1]);
    return a ? { t: 'ineq', s: FLIP[m[2]], a } : null;
  }
  // cặp: (a; b) hoặc x=a;y=b
  m = s.match(/^\(([^;]+);([^;]+)\)$/);
  if (m) {
    const a = parseNum(m[1]),
      b = parseNum(m[2]);
    return a && b ? { t: 'pair', v: [a, b] } : null;
  }
  m = s.match(/^x=([^;,]+)[;,]y=(.+)$/i) || s.match(/^y=([^;,]+)[;,]x=(.+)$/i);
  if (m) {
    const a = parseNum(m[1]),
      b = parseNum(m[2]);
    if (!a || !b) return null;
    return { t: 'pair', v: /^y/i.test(s) ? [b, a] : [a, b] };
  }
  // số có căn (đáp số dạng a√b): đọc như biểu thức không có x, so sánh bằng giá trị
  if (s.includes('√') || /căn|can|sqrt/i.test(s)) {
    const P = parseExpr(s.replace(/^x=/i, ''));
    if (!P || P.nX) return null;
    const v = P.f(0);
    return Number.isFinite(v) ? { t: 'real', v, raw: s } : null;
  }
  // một hoặc nhiều số; nhận cả "x = 3" và "x = 3 hoặc x = −1"
  const parts = s
    .replace(/hoặc/gi, ';')
    .split(';')
    .map((z) => z.replace(/^x=/i, ''))
    .filter(Boolean);
  const v = parts.map(parseNum);
  return v.length && v.every(Boolean) ? { t: 'nums', v } : null;
}

// Đáp án đúng của một câu ở dạng chuẩn: { t: 'num', v: F } | { t: 'set', v: [F] } | { t: 'ineq', s, a } | { t: 'pair', v } | { t: NONE } | { t: UNDEF }
const sameAns = (key, a) => {
  if (!a) return false;
  if (key.t === NONE || key.t === UNDEF) return a.t === key.t;
  if (key.t === 'num')
    return (
      (a.t === 'nums' && a.v.length === 1 && a.v[0].eq(key.v)) ||
      (a.t === 'real' && Math.abs(a.v - key.v.val()) < 1e-9)
    );
  // đáp số vô tỉ (ví dụ R√3): key.v là số thực; em gõ 4√3 hay √48 đều được, gõ số thập phân gần đúng thì không
  if (key.t === 'real') return a.t === 'real' && Math.abs(a.v - key.v) < 1e-9 * Math.max(1, Math.abs(key.v));
  if (key.t === 'set') return (a.t === 'nums' && setEq(a.v, key.v)) || (a.t === NONE && key.v.length === 0);
  if (key.t === 'ineq') return a.t === 'ineq' && a.s === key.s && a.a.eq(key.a);
  if (key.t === 'pair') return a.t === 'pair' && a.v[0].eq(key.v[0]) && a.v[1].eq(key.v[1]);
  return false;
};

// Chấm: { ok, e: [mã], note }. errs: [[đáp án sai ở dạng chuẩn, mã, ghi chú]].
export function gradeAns(key, a, errs = []) {
  if (sameAns(key, a)) return { ok: true, e: [] };
  for (const [w, code, note] of errs) if (sameAns(w, a)) return { ok: false, e: [code], note };
  // lỗi chung: căn bậc hai cho hai giá trị ±
  if (
    key.t === 'num' &&
    a.t === 'nums' &&
    a.v.length === 2 &&
    a.v.some((z) => z.eq(key.v)) &&
    a.v.some((z) => z.eq(key.v.neg())) &&
    key.v.n !== 0
  )
    return { ok: false, e: ['PM'], note: 'Căn bậc hai số học chỉ có một giá trị, không âm' };
  if (
    key.t === 'set' &&
    a.t === 'nums' &&
    a.v.length > key.v.length &&
    key.v.every((k) => a.v.some((z) => z.eq(k)))
  )
    return { ok: false, e: ['EXTRA'], note: 'Có giá trị không thoả mãn điều kiện: nhớ đối chiếu điều kiện' };
  if (a.t === 'ineq' && key.t === 'ineq' && a.a.eq(key.a))
    return { ok: false, e: ['SIGNREL'], note: 'Đúng số nhưng sai chiều hoặc sai dấu bằng' };
  return { ok: false, e: [a.t === UNDEF ? 'UNDEF' : a.t === NONE ? 'NONE' : 'X'] };
}

// Đổi câu do toan9/generators sinh ra sang dạng chuẩn ở trên.
export function keyOf(it) {
  if (it.kind === 'num')
    return { key: { t: 'num', v: it.ans }, errs: it.errs.map(([w, c, n]) => [{ t: 'num', v: w }, c, n]) };
  if (it.kind === 'set')
    return { key: { t: 'set', v: it.ans }, errs: it.errs.map(([w, c, n]) => [{ t: 'set', v: w }, c, n]) };
  if (it.kind === 'parts' && it.parts.length === 2 && it.parts[1].kind === 'sign') {
    // bất phương trình: phần số a và phần dấu
    const [pa, ps] = it.parts;
    const key = { t: 'ineq', s: ps.ans, a: pa.ans };
    const errs = [
      ...pa.errs.map(([w, c, n]) => [{ t: 'ineq', s: ps.ans, a: w }, c, n]),
      ...ps.errs.map(([w, c, n]) => [{ t: 'ineq', s: w, a: pa.ans }, c, n]),
    ];
    return { key, errs };
  }
  if (it.kind === 'parts' && it.parts.length === 2) {
    const [px, py] = it.parts;
    const key = { t: 'pair', v: [px.ans, py.ans] };
    const errs = [
      ...px.errs.map(([w, c, n]) => [{ t: 'pair', v: [w, py.ans] }, c, n]),
      ...py.errs.map(([w, c, n]) => [{ t: 'pair', v: [px.ans, w] }, c, n]),
    ];
    return { key, errs };
  }
  return null;
}

export const showAns = (a) => {
  if (!a) return '';
  const f = (z) => z.txt().replace('-', '−');
  if (a.t === NONE) return 'không có / vô nghiệm';
  if (a.t === UNDEF) return 'không xác định';
  if (a.t === 'num') return f(a.v);
  if (a.t === 'nums' || a.t === 'set') return a.v.map(f).join('; ') || 'không có';
  if (a.t === 'ineq') return `x ${a.s} ${f(a.a)}`;
  if (a.t === 'pair') return `(${f(a.v[0])}; ${f(a.v[1])})`;
  if (a.t === 'real') return a.raw || a.txt || String(+a.v.toFixed(4));
  return String(a);
};
