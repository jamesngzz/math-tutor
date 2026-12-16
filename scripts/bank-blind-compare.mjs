// So đáp số của agent giải mù với đáp án trong ngân hàng câu, THEO GIÁ TRỊ (giai đoạn G3,
// docs/PLAYBOOK-WEB-LOP-MOI.md). Lệch do cách ghi (2,5 / 5/2; "a; d" / ["a","d"]) không tính là lệch.
//   node scripts/bank-blind-compare.mjs <thư-mục-bank> <thư-mục-blind>
// Đọc mọi <tên>.ans.json trong thư mục blind; tra câu theo id trong mọi *.json của thư mục bank.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { parseAns, numVal } = await import(path.join(ROOT, 'toan9/web/src/ans.js'));
// lớp 8: ý gõ biểu thức so bằng khai triển chính xác (toan8/web/src/poly8.js)
const { parseAlg, expand } = await import(path.join(ROOT, 'toan8/web/src/poly8.js'));
const algEq = (a, b) => {
  try {
    const p = expand(parseAlg(a)),
      q = expand(parseAlg(b));
    return !!(p && q && p.eq(q));
  } catch {
    return false;
  }
};

const [bankDir, blindDir] = process.argv.slice(2);
if (!bankDir || !blindDir) {
  console.error('Dùng: node scripts/bank-blind-compare.mjs <thư-mục-bank> <thư-mục-blind>');
  process.exit(1);
}
const bank = {};
for (const f of fs.readdirSync(bankDir).filter((f) => f.endsWith('.json') && !/schema/.test(f)))
  for (const c of JSON.parse(fs.readFileSync(path.join(bankDir, f), 'utf8')).cau || []) bank[c.id] = c;

const list = (v) =>
  (Array.isArray(v) ? v : String(v ?? '').split(/;|\|/))
    .map((z) => String(z).trim().toLowerCase().replace(/\s+/g, ' '))
    .filter(Boolean)
    .sort()
    .join('|');
const value = (s) => {
  const t = Array.isArray(s) ? s.join('; ') : String(s ?? '');
  const a = parseAns(t);
  if (a && a.t === 'nums')
    return a.v
      .map((x) => x.val())
      .sort((p, q) => p - q)
      .join(';');
  if (a && a.t === 'real') return String(+a.v.toFixed(9));
  if (a && a.t === 'pair') return a.v.map((x) => x.val()).join(',');
  const n = numVal(t);
  return n ? String(+n.val().toFixed(9)) : null;
};
const same = (a, b) => list(a) === list(b) || (value(a) != null && value(a) === value(b));

// Agent giải mù hay ghi CHỮ của phương án thay cho mã (a, b…) và ghi nhãn ô ("Lốc sữa: 2 | Quyển vở: 3").
// Đổi về mã/giá trị trước khi so, để không báo lệch giả.
const plain = (s) =>
  String(s ?? '')
    .replace(/<sup>(.*?)<\/sup>/g, '^$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
const normBlind = (y, ans) => {
  if (Array.isArray(ans)) ans = ans.join(';');
  let s = String(ans ?? '');
  const pa = y.phuong_an;
  if (pa) {
    const entries = Array.isArray(pa) ? pa.map((t, i) => [String(i), t]) : Object.entries(pa);
    const toKey = (tok) => {
      const p = plain(tok);
      // phương án dạng mảng: người giải mù hay ghi chữ cái A/B/C/D theo thứ tự hiện
      const li = Array.isArray(pa) && /^[a-h]$/.test(p) ? p.charCodeAt(0) - 97 : -1;
      const hit =
        entries.find(([k, t]) => plain(t) === p || plain(k) === p) ||
        (li >= 0 && li < pa.length ? entries[li] : null);
      // phương án dạng mảng: mã là chính chữ phương án
      return hit ? (Array.isArray(pa) ? hit[1] : hit[0]) : tok.trim();
    };
    // trả mảng (không nối bằng ';'): chữ phương án có thể chứa sẵn dấu ';' ("7; 8; 6,5")
    return s.split(/;|\|/).map(toKey);
  }
  if (y.kieu === 'two') return s.replace(/[^|;]*?:\s*/g, '').replace(/\|/g, ';');
  return s;
};
// Phần 3 (tb): mù ghi "du-diem" hoặc "dong <n>"/"khe sau dong <n>" (dòng đếm từ 1) + "loai <k>".
// Bank: loai 0 = đủ điểm; loc = các vị trí chấp nhận ('L2' = dòng thứ 3, 'G3' = khe sau dòng thứ 3).
const tbBlind = (s) => {
  const t = String(s ?? '').toLowerCase();
  if (/du[- ]?diem|đủ điểm/.test(t)) return { du: true };
  const k = (t.match(/lo[aạ]i\s*(\d+)/) || [])[1];
  const g = t.match(/khe\s*sau\s*d[oò]ng\s*(\d+)/);
  const d = t.match(/d[oò]ng\s*(\d+)/);
  return { pos: g ? `G${+g[1]}` : d ? `L${+d[1] - 1}` : null, loai: k == null ? null : +k };
};
const tbNoLoai = [];
const tbSame = (c, s) => {
  const b = tbBlind(s);
  if (+c.loai === 0) return !!b.du;
  // mù không ghi mã loại (file xuất cũ không có bảng loại lỗi): chỉ so vị trí, đếm riêng
  if (!b.du && b.loai == null && (c.loc || []).includes(b.pos)) tbNoLoai.push(c.id);
  return !b.du && (c.loc || []).includes(b.pos) && (b.loai == null || b.loai === +c.loai);
};

let n = 0;
const diff = [];
const missing = [];
for (const f of fs.readdirSync(blindDir).filter((f) => f.endsWith('.ans.json'))) {
  for (const r of JSON.parse(fs.readFileSync(path.join(blindDir, f), 'utf8'))) {
    const c = bank[r.id];
    if (!c) {
      missing.push(r.id);
      continue;
    }
    if (c.vi_tri && String(c.vi_tri).startsWith('TB:')) {
      const by = (r.y || [])[0] || {};
      n++;
      if (!tbSame(c, by.dap_so))
        diff.push(
          `${r.id} [tb] bank: loai ${c.loai} loc ${JSON.stringify(c.loc)} ‖ mù: ${JSON.stringify(by.dap_so)}`,
        );
      continue;
    }
    (r.y || []).forEach((by, i) => {
      const y = (c.y || []).find((z) => String(z.nhan ?? '') === String(by.nhan ?? '')) || (c.y || [])[i];
      if (!y) return;
      n++;
      if (y.kieu === 'tb') {
        // ý tìm lỗi nằm trong một câu nhiều ý (đề luyện): so như Phần 3
        if (!tbSame(y, by.dap_so))
          diff.push(
            `${r.id}/${y.nhan ?? ''} [tb] bank: loai ${y.loai} loc ${JSON.stringify(y.loc)} ‖ mù: ${JSON.stringify(by.dap_so)}`,
          );
        return;
      }
      if (y.kieu === 'alg') {
        const raw = String(by.dap_so ?? '').replace(/^[^=]*=\s*/, '');
        if (![y.dap_an, ...(y.chap_nhan || [])].some((acc) => algEq(acc, raw)))
          diff.push(
            `${r.id}/${y.nhan ?? ''} [alg] bank: ${JSON.stringify(y.dap_an)} ‖ mù: ${JSON.stringify(by.dap_so)}`,
          );
        return;
      }
      const nb = normBlind(y, by.dap_so);
      const ok = [y.dap_an, ...(y.chap_nhan || [])].some((acc) => same(acc, by.dap_so) || same(acc, nb));
      if (!ok)
        diff.push(
          `${r.id}/${y.nhan ?? ''} [${y.kieu}] bank: ${JSON.stringify(y.dap_an)} ‖ mù: ${JSON.stringify(by.dap_so)}`,
        );
    });
  }
}
console.log(
  `${n} ý so được · ${diff.length} lệch${missing.length ? ` · ${missing.length} id không có trong bank` : ''}`,
);
if (diff.length) console.log(diff.join('\n'));
if (tbNoLoai.length)
  console.log(
    `Phần 3: ${tbNoLoai.length} câu khớp vị trí, mù không ghi mã loại (chưa so loại):`,
    tbNoLoai.join(', '),
  );
if (missing.length) console.log('Không có trong bank:', missing.join(', '));
console.log(
  'Lệch còn lại: đọc từng dòng — có thể là cách ghi lạ (chưa có trong chap_nhan) hoặc đáp án sai thật.',
);
process.exit(0);
