// Bài chẩn đoán Toán 6: chọn câu từ ngân hàng chị đã duyệt (toan6/bank/chandoan → bank6data.js) và chấm từng ý.
// Không dùng DOM (test chạy bằng node). Phần hiện câu ở diag6.js.
//
// Kiểu ý và cách chấm (BRIEF.md, quy_uoc_cham của kc_nguyen.json):
//  - ans    : ô trả lời chung. Khớp nguyên văn (sau khi chuẩn hoá cách gõ) với đáp án / chap_nhan / đáp án sai trước,
//             rồi mới đọc số: một số, nhiều số (tập, thứ tự tuỳ ý; 'theo-thu-tu' thì đúng thứ tự), lũy thừa (5^12).
//             Ở lớp 6 dấu phẩy luôn là dấu tách (không có số thập phân), dấu chấm là phép nhân (trừ 1.200.000).
//             'so-hang' (Z5, bỏ dấu ngoặc): chấm theo tập số hạng kèm dấu, thứ tự tuỳ ý (luat_cham).
//  - choice : chọn một. multi: chọn nhiều, chấm theo tập. pick: bấm chọn đường/điểm trên hình, chấm theo tập.
//  - order  : sắp xếp, chấm đúng nguyên thứ tự. two: hai ô, mỗi ô chấm như ô trả lời chung.
// Kết quả chấm: { ok, e: [mã], note } · null khi chưa đọc được (nhắc cách gõ) · { again: lời nhắc } khi em làm khác
// yêu cầu mà không phải lỗi kiến thức (Z5: tính ra số thay vì viết biểu thức) → nhắc lại yêu cầu, không ghi kết quả.
import { F } from '../../../toan9/generators/core.js';
import { parseAns, NONE } from '../../../toan9/web/src/ans.js';
import { BANK6, SLOTS6, LOAI6 } from './bank6data.js';

export { NONE };
export const KC_SLOTS = SLOTS6.filter((v) => v.startsWith('KC:')).map((v) => v.slice(3));
export const BAI_SLOTS = SLOTS6.filter((v) => v.startsWith('BAI:')).map((v) => v.slice(4));
export const TB_SLOTS = SLOTS6.filter((v) => v.startsWith('TB:')).map((v) => v.slice(3));
// Phần 3: các loại lỗi theo thứ tự 1..6 (loại 0 là lời giải đủ điểm, không nằm trong danh sách chọn)
export const TBLIST6 = Object.keys(LOAI6)
  .filter((k) => k !== '0')
  .sort((a, b) => a - b)
  .map((k) => LOAI6[k]);

export const byId6 = (id) => {
  for (const L of Object.values(BANK6)) for (const it of L) if (it.id === id) return it;
  return null;
};

// ---------- đọc chữ em gõ ----------
const SUP = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
};
// Chuẩn hoá để so nguyên văn: bỏ khoảng trắng, chữ thường, dấu trừ/nhân một kiểu, lũy thừa viết a^b.
export function norm(s) {
  return String(s ?? '')
    .replace(/<sup>\s*\(?([^<)]*)\)?\s*<\/sup>/gi, '^$1')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^' + [...m].map((c) => SUP[c]).join(''))
    .replace(/\^\s*\(([^)]*)\)/g, '^$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[−–—]/g, '-')
    .replace(/[·×∙]/g, '.')
    .replace(/\s+/g, '')
    .toLowerCase();
}
// Đơn vị em có thể gõ kèm đáp số: bỏ đi, chỉ chấm số (đơn vị không phải thứ bài chẩn đoán đo ở ô số).
const UNIT =
  /(m²|m2|cm²|cm2|dm²|dm2|km|dm|cm|mm|m|đồng|đ|viên|cọc|học sinh|hs|túi|giây|s|chiếc|cái|quyển|phần quà|phần|người|xe|hộp|đội|hàng|bạn|triệu đồng|triệu|nghìn đồng|°c|°|độ c|độ)$/i;
// Đọc danh sách số: "2; 5; 8", "{2; 5; 8}", "2, 5, 8", "x = 3 hoặc x = 4", "x ∈ {3; 4}", "(5; 3; 6)", "−5", "1.200.000".
export function readNums(raw) {
  let s = String(raw ?? '')
    .replace(/[−–—]/g, '-')
    .trim();
  if (!s) return null;
  for (let i = 0; i < 3; i++) s = s.replace(UNIT, '').trim();
  if (/<|\^|[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(s)) return null; // lũy thừa: không đọc thành số
  s = s
    .replace(/^[a-z]\s*(=|∈)\s*/i, '')
    .replace(/hoặc/gi, ';')
    .replace(/\b[a-z]\s*=\s*/gi, '')
    .trim();
  if (/^\{.*\}$/.test(s) || /^\(.*\)$/.test(s)) s = s.slice(1, -1);
  // lớp 6 không có số thập phân trong bài: dấu phẩy luôn là dấu tách (1.200.000 vẫn là số, parseNum đọc)
  s = s.replace(/,/g, ';');
  if (!s.trim()) return null;
  const a = parseAns(s);
  return a && a.t === 'nums' ? a.v : null;
}
const sameList = (a, b) => a.length === b.length && a.every((x, i) => x.eq(b[i]));
const sameSet = (a, b) => {
  const k = (L) => [...new Set(L.map((z) => `${z.n}/${z.d}`))].sort().join(',');
  return k(a) === k(b);
};
// Biểu thức sau khi bỏ dấu ngoặc → danh sách số hạng kèm dấu (luat_cham của Z5). null: chưa đọc được.
export function readTerms(raw) {
  let s = String(raw ?? '')
    .replace(/[−–—]/g, '-')
    .replace(/\s+/g, '');
  if (!s) return null;
  s = s.split('=')[0];
  s = s.replace(/\+\(-(\d+)\)/g, '-$1').replace(/^\(-(\d+)\)/, '-$1');
  s = s.replace(/\+-/g, '-').replace(/\+\+/g, '+');
  s = s.replace(/[,;]([+-])/g, '$1').replace(/[,;](\d)/g, '+$1');
  if (/[()[\]{}]/.test(s)) return { paren: true };
  if (!/^[+-]?\d+([+-]\d+)*$/.test(s)) return null;
  return s.match(/[+-]?\d+/g).map((t) => (/^[+-]/.test(t) ? t : '+' + t).replace(/^\+/, '+'));
}
const termKey = (L) =>
  L.map((t) => (t[0] === '-' ? t : '+' + t.replace(/^\+/, '')))
    .sort()
    .join('|');

// ---------- phương án ----------
// phuong_an là mảng chữ (khoá = chính chữ) hoặc object {a: '…'} (khoá = chữ cái)
export const optsOf = (c) =>
  !c ? [] : Array.isArray(c) ? c.map((t) => ({ k: t, t })) : Object.entries(c).map(([k, t]) => ({ k, t }));
// "Hình 1,Hình 3" · "A; D" · "AB = BC,Bốn góc A, B, C, D bằng nhau" (phương án có dấu phẩy): tách theo khoá có thật
function splitKeys(s, keys) {
  s = String(s).trim();
  const semi = s.split(';').map((z) => z.trim());
  if (semi.every((z) => keys.includes(z))) return semi;
  const ks = [...keys].sort((a, b) => b.length - a.length);
  const go = (r) => {
    if (!r) return [];
    for (const k of ks)
      if (r.startsWith(k)) {
        const rest = r.slice(k.length);
        if (!rest) return [k];
        if (rest[0] === ',') {
          const t = go(rest.slice(1).trimStart());
          if (t) return [k, ...t];
        }
      }
    return null;
  };
  return go(s);
}
// Đáp án sai của ý chọn nhiều → cách khớp: đúng một tập, "chọn x" (có chọn x), "bỏ x" (không chọn x),
// "bỏ b hoặc c" (thiếu một trong hai), "bỏ b và d" (thiếu cả hai).
function errMatcher(w, keys) {
  const s = String(w).trim();
  let m = s.match(/^chọn\s+(.+)$/i);
  if (m) {
    const L = m[1].split(/\s*(?:,|và)\s*/).filter((z) => keys.includes(z));
    if (L.length) return { kind: 'has', L, ex: { add: L } };
  }
  m = s.match(/^bỏ\s+(.+)$/i);
  if (m) {
    const any = /hoặc/.test(m[1]);
    const L = m[1].split(/\s*(?:,|và|hoặc)\s*/).filter((z) => keys.includes(z));
    if (L.length) return { kind: any ? 'missAny' : 'miss', L, ex: { drop: any ? [L[0]] : L } };
  }
  const set = splitKeys(s, keys);
  if (set) return { kind: 'set', L: set };
  return null;
}
const setEq = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

// ---------- một ý trong ngân hàng → ý dùng được để hiện và chấm ----------
export function toY6(y) {
  const base = { lab: y.lab, ask: y.ask, skill: y.skill, unit: y.unit || '', kind: y.kind, raw: y };
  if (y.kind === 'choice' || y.kind === 'multi' || y.kind === 'pick') {
    const opts = optsOf(y.choices);
    const keys = opts.map((o) => o.k);
    if (y.kind === 'choice')
      return { ...base, opts, ans: y.ans, oneTry: !!y.oneTry, errs: y.errs.map(([w, c, n]) => [w, c, n]) };
    const ans = (Array.isArray(y.ans) ? y.ans : splitKeys(y.ans, keys)) || [];
    return {
      ...base,
      opts,
      ans,
      errs: y.errs.map(([w, c, n]) => [errMatcher(w, keys), c, n, w]).filter((z) => z[0]),
    };
  }
  if (y.kind === 'order') {
    const items = y.items;
    const seq = (w) => (Array.isArray(w) ? w : String(w).split(';')).map((z) => String(z).trim());
    return { ...base, items, ans: seq(y.ans), errs: y.errs.map(([w, c, n]) => [seq(w), c, n]) };
  }
  if (y.kind === 'two') {
    // đáp án là mảng hai ô (mỗi ô có thể là một tập "0; 3; 6; 9"), hoặc chuỗi "100; −100"
    const arr = Array.isArray(y.ans);
    const two = (w) => {
      if (Array.isArray(w)) return w.map(String);
      const s = String(w);
      const p = !arr && s.split(';').length === 2 ? s.split(';') : s.split(',');
      return p.length === 2 ? p.map((z) => z.trim().replace(/^\(|\)$/g, '')) : null;
    };
    return {
      ...base,
      labels: y.labels || ['Nhóm thứ nhất', 'Nhóm thứ hai'],
      ans: two(y.ans),
      acc: [y.ans, ...y.acc].map(two).filter(Boolean),
      errs: y.errs.map(([w, c, n]) => [two(w), c, n]).filter((z) => z[0]),
    };
  }
  // ô trả lời chung
  return {
    ...base,
    kind: 'ans',
    cham: y.cham || (/\^|<sup>/.test(norm(y.ans)) || /<sup>/.test(y.ans) ? 'luy-thua' : ''),
    ans: String(y.ans),
    acc: y.acc.map(String),
    errs: y.errs.map(([w, c, n]) => [String(w), c, n]),
  };
}

// ---------- chấm ----------
const X = { ok: false, e: ['X'] };
// Ô số (dùng cho ý 'ans' và từng ô của 'two'). a = { raw, btn }
function gradeBox(y, a) {
  if (!a) return null;
  if (a.btn === NONE) {
    if (y.ans === 'NONE') return { ok: true, e: [] };
    const w = y.errs.find((z) => z[0] === 'NONE');
    return w ? { ok: false, e: [w[1]], note: w[2] } : X;
  }
  const n = norm(a.raw);
  if (!n) return null;
  if ([y.ans, ...y.acc].some((z) => norm(z) === n)) return { ok: true, e: [] };
  const w0 = y.errs.find((z) => z[0] !== 'NONE' && norm(z[0]) === n);
  if (w0) {
    if (y.cham === 'so-hang' && w0[1] === 'TINH_LUON') return { again: TINH };
    return { ok: false, e: [w0[1]], note: w0[2] };
  }
  if (y.cham === 'so-hang') {
    const t = readTerms(a.raw);
    if (!t) return null;
    if (t.paren) return { ok: false, e: ['CON_NGOAC'], note: 'Còn dấu ngoặc chưa bỏ' };
    if (t.length === 1) return { again: TINH };
    const k = termKey(t);
    if (k === termKey(readTerms(y.ans))) return { ok: true, e: [] };
    for (const [w, c, nt] of y.errs) {
      const tw = readTerms(w);
      if (tw && !tw.paren && termKey(tw) === k) return { ok: false, e: [c], note: nt };
    }
    return X;
  }
  if (y.cham === 'luy-thua') {
    // đáp án là lũy thừa: chỉ nhận đúng dạng lũy thừa đã khai báo; số hoặc lũy thừa khác thì sai
    if (/^-?\d+(\^\d+)?$/.test(n.replace(/^\(|\)$/g, ''))) return X;
    return readNums(a.raw) ? X : null;
  }
  const v = readNums(a.raw);
  if (!v) return null;
  const ord = y.cham === 'theo-thu-tu';
  const same = (key) => (ord ? sameList(v, key) : sameSet(v, key));
  for (const s of [y.ans, ...y.acc]) {
    const key = readNums(s);
    if (key && same(key)) return { ok: true, e: [] };
  }
  for (const [w, c, nt] of y.errs) {
    const key = w !== 'NONE' && readNums(w);
    if (key && same(key)) return { ok: false, e: [c], note: nt };
  }
  return X;
}
export const TINH =
  'Câu này yêu cầu viết biểu thức sau khi bỏ dấu ngoặc, chưa tính ra kết quả. Em viết lại nhé.';

// Mã lỗi "GHI_NHAN_…" (chị ghi trong ngân hàng): chỉ ghi nhận, không kết luận hổng mảnh (ví dụ Z5-02: chọn đúng cách
// bỏ ngoặc nhưng không nhận ra cách viết đổi chỗ số hạng) → chấm đúng, vẫn ghi mã để chị xem.
const NOTE_ONLY = /^GHI_NHAN/;
function gradeSet(y, sel) {
  if (!sel || !sel.length) return null;
  if (setEq(sel, y.ans)) return { ok: true, e: [] };
  const hit = [];
  for (const [m, c, n] of y.errs) {
    const yes =
      m.kind === 'set'
        ? setEq(sel, m.L)
        : m.kind === 'has'
          ? m.L.every((k) => sel.includes(k))
          : m.kind === 'miss'
            ? m.L.every((k) => !sel.includes(k))
            : m.L.some((k) => !sel.includes(k));
    if (yes) hit.push([m.kind === 'set' ? 0 : 1, c, n]);
  }
  hit.sort((a, b) => a[0] - b[0]);
  const e = [...new Set(hit.map((h) => h[1]))].filter((c) => c && c !== '—');
  if (e.length && e.every((c) => NOTE_ONLY.test(c))) return { ok: true, e, note: hit[0][2] };
  return {
    ok: false,
    e: e.filter((c) => !NOTE_ONLY.test(c)).length ? e.filter((c) => !NOTE_ONLY.test(c)) : ['X'],
    note: hit.length ? hit[0][2] : undefined,
  };
}
export function gradeY6(y, a) {
  if (y.kind === 'ans') return gradeBox(y, a);
  if (y.kind === 'choice') {
    if (a == null) return null;
    if (a === y.ans) return { ok: true, e: [] };
    const w = y.errs.find((z) => z[0] === a);
    return { ok: false, e: [w ? w[1] : 'X'], note: w ? w[2] : undefined };
  }
  if (y.kind === 'multi' || y.kind === 'pick') return gradeSet(y, a);
  if (y.kind === 'order') {
    if (!a || a.length !== y.ans.length) return null;
    if (a.every((z, i) => z === y.ans[i])) return { ok: true, e: [] };
    const w = y.errs.find(([s]) => s.length === a.length && s.every((z, i) => z === a[i]));
    return w ? { ok: false, e: [w[1]], note: w[2] } : X;
  }
  if (y.kind === 'two') {
    if (!a || a.length !== 2 || a.some((z) => !String(z || '').trim())) return null;
    const box = (i, key) => ({ ans: key[i], acc: [], errs: [], cham: '' });
    if (a.some((z, i) => gradeBox(box(i, y.ans), { raw: z }) === null)) return null;
    const eq = (key) => key.every((_, i) => gradeBox(box(i, key), { raw: a[i] }).ok);
    if (y.acc.some(eq)) return { ok: true, e: [] };
    const w = y.errs.find(([key]) => eq(key));
    return w ? { ok: false, e: [w[1]], note: w[2] } : X;
  }
  return null;
}

// Đáp án đúng ở dạng em nhập (cho kiểm thử tự động: test.mjs và hook window.__t6 của e2e)
export function solution(y) {
  if (y.kind === 'ans') return y.ans === 'NONE' ? { btn: NONE } : { raw: y.ans };
  if (y.kind === 'two') return y.ans;
  return y.ans;
}
// Mỗi đáp án sai ở dạng em nhập: [input, mã, cần nhắc lại yêu cầu?]
export function wrongInputs(y) {
  if (y.kind === 'ans')
    return y.errs.map(([w, c]) => [
      w === 'NONE' ? { btn: NONE } : { raw: w },
      c,
      y.cham === 'so-hang' && c === 'TINH_LUON',
    ]);
  if (y.kind === 'multi' || y.kind === 'pick')
    return y.errs
      .map(([m, c]) => {
        const sel =
          m.kind === 'set'
            ? m.L
            : m.ex.add
              ? [...new Set([...y.ans, ...m.ex.add])]
              : y.ans.filter((k) => !m.ex.drop.includes(k));
        return [sel, c, false];
      })
      .filter(([sel]) => sel.length); // "bỏ hết các phương án đúng" mà không chọn gì: em chưa chọn, máy nhắc chọn
  return y.errs.map(([w, c]) => [w, c, false]);
}

// ---------- kế hoạch bài ----------
// Phần 1: mỗi mảnh một câu (chọn ngẫu nhiên trong vị trí); Phần 2: mỗi bài một đề; Phần 3: mỗi loại lỗi một lời giải
// (không bao giờ hai lời giải cùng loại) + một lời giải đủ điểm, xáo thứ tự.
export function pickPlan6(rng) {
  const pick = (L) => L[Math.floor(rng() * L.length)];
  const kc = {};
  for (const k of KC_SLOTS) kc[k] = pick(BANK6['KC:' + k]).id;
  const bai = {};
  for (const k of BAI_SLOTS) bai[k] = pick(BANK6['BAI:' + k]).id;
  const tb = TB_SLOTS.map((t) => pick(BANK6['TB:' + t]).id);
  for (let i = tb.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [tb[i], tb[j]] = [tb[j], tb[i]];
  }
  return { kc, bai, tb };
}
// Câu hỏi lại khi em sai câu đầu ở Phần 1: câu khác cùng mảnh, ưu tiên khác dạng. Mảnh chỉ có một câu: không hỏi lại.
export function retryId6(k, firstId, seed) {
  const L = (BANK6['KC:' + k] || []).filter((z) => z.id !== firstId);
  if (!L.length) return null;
  const first = byId6(firstId);
  const other = L.filter((z) => !first || z.dang !== first.dang);
  const C = other.length ? other : L;
  return C[seed % C.length].id;
}
export function item6(id) {
  const it = byId6(id);
  if (!it) return null;
  if (it.lines)
    return {
      id,
      de: it.de,
      fig: it.fig,
      lines: it.lines,
      bad: it.loai > 0,
      type: it.loai > 0 ? it.loai - 1 : null,
      loc: it.loc,
    };
  return { id, de: it.de, fig: it.fig, dang: it.dang, ys: it.ys.map(toY6) };
}
export { F };
