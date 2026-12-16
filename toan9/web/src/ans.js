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
  // dấu chấm phân cách hàng nghìn kiểu Việt Nam: 1.840 = 1840, 12.500.000 = 12500000 (dấu phẩy mới là thập phân)
  if (/^[-+]?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '');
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
// trả về { t: 'nums', v: [F] } | { t: 'ineq', s, a } | { t: 'pair', v: [F, F] } | { t: 'cond', v: [{ s, a }] }
//        | { t: NONE } | { t: UNDEF } | null
export function parseAns(raw, btn) {
  if (btn === NONE || btn === UNDEF) return { t: btn };
  // danh sách số em gõ bằng dấu phẩy (16/12, chị comment): "2,3,6,9" hoặc "2, 3" là danh sách; "2,5" vẫn là số thập phân.
  // Không đụng tới điều kiện "x ≥ 0, x ≠ 4" (đã có chữ x) và cặp "(a; b)".
  const r0 = String(raw || '');
  if (!/[x;(]/i.test(r0) && ((r0.match(/,/g) || []).length >= 2 || /\d\s*,\s+\d/.test(r0)))
    raw = r0.replace(/,/g, ';');
  let s = String(raw || '')
    .trim()
    .replace(/[−–]/g, '-')
    .replace(/<=|=</g, '≤')
    .replace(/>=|=>/g, '≥')
    .replace(/\s+/g, '');
  if (!s) return null;
  // em gõ chữ thay cho bấm nút
  if (/^(vônghiệm|ptvônghiệm|khôngcó(giátrịnào|nghiệm)?|không(có)?xácđịnh)$/i.test(s))
    return { t: /xácđịnh/i.test(s) ? UNDEF : NONE };
  // đơn vị em gõ kèm đáp số (56°, 6cm, 12,5m²): bỏ đi, chỉ chấm số
  s = s.replace(/(°|độ|(?:k|d|c|m)?m[²³23]?|lít|giờ|phút|ngày)$/i, '');
  s = s.replace(/!=|<>|=\/=/g, '≠').replace(/khác/gi, '≠');
  s = s.replace(/^S=/i, '').replace(/^\{|\}$/g, '');
  // danh sách điều kiện (câu điều kiện xác định): "x ≥ 0; x ≠ 25", "x > 0, x ≠ 9", "x≥0 và x≠4"
  // bất đẳng thức kép "0 ≤ x < 121/4" là hai điều kiện "x ≥ 0" và "x < 121/4"
  const cs = s
    .split(/;|,(?=x)|và/i)
    .filter(Boolean)
    .flatMap((z) => {
      const d = z.match(/^([^<>≤≥x]+)([<>≤≥])x([<>≤≥])(.+)$/i);
      return d ? [`${d[1]}${d[2]}x`, `x${d[3]}${d[4]}`] : [z];
    });
  if (cs.length > 1 || /≠/.test(s)) {
    const v = cs.map((z) => {
      const m1 = z.match(/^x([<>≤≥≠])(.+)$/i);
      if (m1) {
        const a = parseNum(m1[2]);
        return a ? { s: m1[1], a } : null;
      }
      const m2 = z.match(/^(.+)([<>≤≥])x$/i);
      if (m2) {
        const a = parseNum(m2[1]);
        return a ? { s: FLIP[m2[2]], a } : null;
      }
      return null;
    });
    if (v.every(Boolean)) return { t: 'cond', v };
    if (/≠/.test(s)) return null;
  }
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
  m = s.match(/^x=(.+?)[;,]y=(.+)$/i) || s.match(/^y=(.+?)[;,]x=(.+)$/i); // "x=0,05;y=1/30": dấu phẩy thập phân không phải dấu tách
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
  return v.length && v.every(Boolean) ? { t: 'nums', v, raw: String(raw).trim() } : null;
}

// Danh sách điều kiện về dạng chuẩn: bỏ trùng; "x ≥ a" và "x ≠ a" cùng lúc là "x > a"; sắp xếp để so sánh.
export function normCond(v) {
  const L = [];
  for (const c of v) if (!L.some((z) => z.s === c.s && z.a.eq(c.a))) L.push(c);
  for (const c of L.filter((z) => z.s === '≥')) {
    const i = L.findIndex((z) => z.s === '≠' && z.a.eq(c.a));
    if (i >= 0) {
      L.splice(i, 1);
      c.s = '>';
    }
  }
  return L.map((c) => `${c.s}${c.a.txt()}`).sort();
}
const asCond = (a) => (a.t === 'cond' ? a.v : a.t === 'ineq' ? [{ s: a.s, a: a.a }] : null);
const condEq = (k, a) => {
  const x = asCond(a);
  return !!x && normCond(k).join('|') === normCond(x).join('|');
};
// Chấm câu điều kiện xác định theo phần chênh lệch (một câu có thể sai nhiều chỗ: ghi hết các mã)
function condErrs(key, a) {
  const x = asCond(a);
  if (!x) return null;
  const K = normCond(key.v),
    A = normCond(x);
  const e = [],
    notes = [];
  const kIneq = K.find((z) => /^[<>≤≥]/.test(z)),
    aIneq = A.find((z) => /^[<>≤≥]/.test(z));
  if (kIneq && !aIneq) {
    e.push('NOROOT');
    notes.push('Thiếu điều kiện để căn bậc hai có nghĩa');
  } else if (kIneq && aIneq && kIneq !== aIneq) {
    e.push(kIneq[0] === '>' && aIneq[0] === '≥' ? 'STRICT' : 'ROOT');
    notes.push(
      kIneq[0] === '>' && aIneq[0] === '≥'
        ? '√x nằm ở mẫu thì phải khác 0: x > 0, không phải x ≥ 0'
        : 'Điều kiện để căn bậc hai có nghĩa chưa đúng',
    );
  }
  const kNe = K.filter((z) => z[0] === '≠'),
    aNe = A.filter((z) => z[0] === '≠');
  const miss = kNe.filter((z) => !aNe.includes(z)),
    extra = aNe.filter((z) => !kNe.includes(z));
  for (const m of miss) {
    const val = m.slice(1);
    const want = parseNum(val);
    const sq = extra.find((z) => {
      const r = parseNum(z.slice(1));
      return r && want && r.sqr().eq(want);
    });
    if (sq) {
      e.push('NOSQ');
      notes.push(`Mẫu bằng 0 khi √x = ${sq.slice(1)}, tức là x = ${val}: nhớ bình phương`);
      extra.splice(extra.indexOf(sq), 1);
    } else {
      e.push('NODEN');
      notes.push(`Thiếu điều kiện mẫu khác 0 (x ≠ ${val})`);
    }
  }
  if (extra.length) {
    e.push('POS');
    notes.push('Có điều kiện thừa: mẫu dạng √x + p luôn dương nên không cần loại giá trị nào');
  }
  return e.length ? { ok: false, e, note: notes.join('. ') } : null;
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
  if (key.t === 'cond') return condEq(key.v, a);
  return false;
};

// Chấm: { ok, e: [mã], note }. errs: [[đáp án sai ở dạng chuẩn, mã, ghi chú]].
export function gradeAns(key, a, errs = []) {
  if (sameAns(key, a)) return { ok: true, e: [] };
  // "2,3" khi đáp án là tập số nguyên: em gõ danh sách bằng dấu phẩy, không phải số thập phân 2,3
  if (
    key.t === 'set' &&
    a &&
    a.t === 'nums' &&
    a.v.length === 1 &&
    key.v.every((z) => z.d === 1) &&
    /^-?\d+,\d+$/.test(String(a.raw || ''))
  ) {
    const b = parseAns(String(a.raw).replace(',', ';'));
    if (sameAns(key, b)) return { ok: true, e: [] };
  }
  for (const [w, code, note] of errs) if (sameAns(w, a)) return { ok: false, e: [code], note };
  if (key.t === 'cond') {
    // em chỉ gõ số bị loại (thói quen "x khác số nào"): coi như ghi x ≠ … và thiếu điều kiện căn
    const b = a.t === 'nums' ? { t: 'cond', v: a.v.map((z) => ({ s: '≠', a: z })) } : a;
    if (sameAns(key, b)) return { ok: true, e: [] };
    return condErrs(key, b) || { ok: false, e: ['X'] };
  }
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
    return {
      key: { t: 'num', v: it.ans, dec: !!it.dec },
      errs: it.errs.map(([w, c, n]) => [{ t: 'num', v: w, dec: !!it.dec }, c, n]),
    };
  if (it.kind === 'set')
    return { key: { t: 'set', v: it.ans }, errs: it.errs.map(([w, c, n]) => [{ t: 'set', v: w }, c, n]) };
  if (it.kind === 'ineq')
    return {
      key: { t: 'ineq', s: it.ans.s, a: it.ans.a },
      errs: it.errs.map(([w, c, n]) => [{ t: 'ineq', s: w.s, a: w.a }, c, n]),
    };
  if (it.kind === 'cond')
    return { key: { t: 'cond', v: it.ans }, errs: it.errs.map(([w, c, n]) => [{ t: 'cond', v: w }, c, n]) };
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

const mnDec = (x) => String(+x.toFixed(4)).replace('.', ',').replace('-', '−');
export const showAns = (a) => {
  if (!a) return '';
  const f = (z) => z.txt().replace('-', '−');
  if (a.t === NONE) return 'không có / vô nghiệm';
  if (a.t === UNDEF) return 'không xác định';
  // đáp số đã làm tròn (bài thực tế): hiện dạng thập phân như em gõ (56,5), không hiện 113/2
  if (a.t === 'num') return a.dec && a.v.d !== 1 ? mnDec(a.v.val()) : f(a.v);
  if (a.t === 'nums' || a.t === 'set') return a.v.map(f).join('; ') || 'không có';
  if (a.t === 'ineq') return `x ${a.s} ${f(a.a)}`;
  if (a.t === 'pair') return `(${f(a.v[0])}; ${f(a.v[1])})`;
  if (a.t === 'real') return a.raw || a.txt || String(+a.v.toFixed(4));
  if (a.t === 'cond') return a.v.map((c) => `x ${c.s} ${f(c.a)}`).join('; ');
  return String(a);
};

// Đáp số một số cho ô "Đáp số" (bài thực tế): bỏ đơn vị em gõ kèm (18,2 m, 22°), nhận cả dạng căn (2√13).
// Trả về phân số F, hoặc { val(), txt(), real: true } với số vô tỉ, hoặc null nếu không đọc được.
// Sửa 15/12: trước đây bank.js xoá mọi ký tự không phải số khỏi đáp án được chấp nhận, nên "2√13" thành 213 và em
// gõ 213 được chấm đúng; còn em gõ đúng "2√13" thì bị báo sai định dạng.
export function numVal(raw) {
  const s = String(raw ?? '')
    .trim()
    .trim();
  // bỏ đơn vị/chữ đứng sau con số (m, cm², °, hộp, thùng, nghìn đồng, km/h…); giữ nguyên nếu là "căn …"
  const cut = /căn|sqrt/i.test(s) ? s : s.replace(/\s*[A-Za-zÀ-ỹĐđ°²³][A-Za-zÀ-ỹĐđ°²³\s/.]*$/u, '').trim();
  if (!cut) return null;
  const f = parseNum(cut);
  if (f) return f;
  if (/√|căn|sqrt/i.test(cut)) {
    const a = parseAns(cut);
    if (a && a.t === 'real') return { val: () => a.v, txt: () => cut, real: true };
  }
  return null;
}
