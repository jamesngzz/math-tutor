// So đáp số của agent giải mù với đáp án trong ngân hàng câu, THEO GIÁ TRỊ (giai đoạn G3,
// docs/PLAYBOOK-WEB-LOP-MOI.md). Lệch do cách ghi (2,5 / 5/2; "a; d" / ["a","d"]) không tính là lệch.
//   node scripts/bank-blind-compare.mjs <thư-mục-bank> <thư-mục-blind>
// Đọc mọi <tên>.ans.json trong thư mục blind; tra câu theo id trong mọi *.json của thư mục bank.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { parseAns, numVal } = await import(path.join(ROOT, 'toan9/web/src/ans.js'));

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
    (r.y || []).forEach((by, i) => {
      const y = (c.y || []).find((z) => String(z.nhan ?? '') === String(by.nhan ?? '')) || (c.y || [])[i];
      if (!y) return;
      n++;
      const ok = [y.dap_an, ...(y.chap_nhan || [])].some((acc) => same(acc, by.dap_so));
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
if (missing.length) console.log('Không có trong bank:', missing.join(', '));
console.log(
  'Lệch còn lại: đọc từng dòng — có thể là cách ghi lạ (chưa có trong chap_nhan) hoặc đáp án sai thật.',
);
process.exit(0);
