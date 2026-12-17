// Tự luyện theo dạng Toán 6 (toan6/bank/tuluyen/*.json, mỗi câu từ một câu đề thật Hà Nội) → toan6/web/src/luyen6data.js.
//   node toan6/bank/tuluyen/build.mjs
// Web chỉ nhận trường cần để hiện và chấm (cùng dạng ý với luyện đề: toY6 của bank6.js); nguồn, kiểu hỏng, kiểm tra
// giữ trong *.json. Dạng lấy tên và mảnh từ toan6/research/dang.json; dạng chưa có câu thì không hiện trên web.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const R = path.resolve(HERE, '../..');
const OUT = path.join(R, 'web/src/luyen6data.js');
const DANG = JSON.parse(fs.readFileSync(path.join(R, 'research/dang.json'), 'utf8')).dang;
const MANH = JSON.parse(fs.readFileSync(path.join(R, 'research/manh.json'), 'utf8')).manh;

const sol = (x) => (Array.isArray(x) ? x : x ? [String(x)] : []);
export const Y = (y, extra = {}) => ({
  lab: y.nhan ?? '',
  ask: String(y.hoi ?? '').replace(/^\s*[a-z]\d?\)\s*/, ''),
  kind: y.kieu,
  skill: y.manh || extra.manh,
  ans: y.dap_an,
  acc: y.chap_nhan || [],
  errs: (y.dap_an_sai || []).map((d) => [d.dap_an, d.ma, d.lo_hong]),
  ...(y.phuong_an ? { choices: y.phuong_an } : {}),
  ...(y.dong ? { items: y.dong } : {}),
  ...(y.nhan_o ? { labels: y.nhan_o } : {}),
  ...(y.don_vi ? { unit: y.don_vi } : {}),
  ...(y.cham ? { cham: String(y.cham).split(':')[0].replace(/^tap-hop$/, 'tap') } : {}),
  ...(y.goi_y ? { hint: y.goi_y } : {}),
  sol: sol(y.loi_giai),
});

const FILES = fs
  .readdirSync(HERE)
  .filter((f) => /^[a-z]\w*\.json$/.test(f))
  .sort();
const items = [];
const bad = [];
for (const f of FILES) {
  let j;
  try {
    j = JSON.parse(fs.readFileSync(path.join(HERE, f), 'utf8'));
  } catch (e) {
    bad.push(`${f}: không đọc được (${e.message})`);
    continue;
  }
  for (const c of j.cau || []) {
    if (!c.dang || !Array.isArray(c.y) || !c.y.length) {
      bad.push(`${c.id}: thiếu dạng hoặc ý`);
      continue;
    }
    items.push({
      id: c.id,
      dang: c.dang,
      manh: c.manh || c.y[0].manh,
      de: c.de_bai || '',
      ...(c.hinh ? { hinh: c.hinh } : {}),
      ...(c.bang ? { bang: c.bang } : {}),
      ys: c.y.map((y) => Y(y, c)),
      disc: !!c.de_nham,
      steps: (c.buoc || []).map((b) => Y(b, c)),
    });
  }
}
const have = new Set(items.map((x) => x.dang));
const dang = DANG.filter((d) => have.has(d.ma)).map((d) => ({
  id: d.ma,
  manh: d.manh,
  name: d.ten,
  nc: !!d.nang_cao,
}));
const known = new Set(DANG.map((d) => d.ma));
for (const x of items) if (!known.has(x.dang)) bad.push(`${x.id}: dạng ${x.dang} không có trong dang.json`);
const manh = Object.fromEntries(MANH.map((m) => [m.ma, m.ten]));

fs.writeFileSync(
  OUT,
  `// SINH TỰ ĐỘNG bởi toan6/bank/tuluyen/build.mjs — đừng sửa tay.\n` +
    `export const DANG6 = ${JSON.stringify(dang)};\n` +
    `export const MANH6 = ${JSON.stringify(manh)};\n` +
    `export const TL6 = ${JSON.stringify(items)};\n`,
);
console.log(`${items.length} câu · ${dang.length}/${DANG.length} dạng có câu · ${FILES.join(', ')}`);
if (bad.length) console.log('Cảnh báo:\n  ' + bad.join('\n  '));
