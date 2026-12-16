// Ngân hàng câu chẩn đoán lớp 6 (chị đã duyệt) → toan6/web/src/bank6data.js cho web /toan6.
//   node toan6/bank/chandoan/build.mjs
// Web chỉ nhận những trường cần để hiện và chấm. Nguồn, lời giải, kiểu hỏng… giữ trong *.json, bảng duyệt đọc thẳng.
// Câu bị chị đánh dấu "bỏ" trên bảng duyệt (toan6/review/data/comments.json, trạng thái drop) không vào web.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, '../../web/src/bank6data.js');
const FILES = ['kc_so', 'kc_nguyen', 'kc_hinh', 'bai', 'tb'];

let drop = new Set();
const CM = path.resolve(HERE, '../../review/data/comments.json');
if (fs.existsSync(CM)) {
  const j = JSON.parse(fs.readFileSync(CM, 'utf8'));
  drop = new Set(
    Object.entries(j.items || {})
      .filter(([, v]) => v && v.status === 'drop')
      .map(([k]) => k),
  );
}

const Y = (y) => ({
  lab: y.nhan ?? '',
  ask: y.hoi ?? '',
  kind: y.kieu,
  ans: y.dap_an,
  acc: y.chap_nhan || [],
  errs: (y.dap_an_sai || []).map((d) => [d.dap_an, d.ma, d.lo_hong]),
  ...(y.phuong_an ? { choices: y.phuong_an } : {}),
  ...(y.dong ? { items: y.dong } : {}),
  ...(y.nhan_o ? { labels: y.nhan_o } : {}),
  ...(y.don_vi ? { unit: y.don_vi } : {}),
  ...(y.cham ? { cham: String(y.cham).split(':')[0] } : {}),
  ...(y.chon_mot_lan ? { oneTry: true } : {}),
  skill: y.manh,
});
const bank = {};
const order = [];
let n = 0,
  loai = {},
  baiName = {};
for (const f of FILES) {
  const d = JSON.parse(fs.readFileSync(path.join(HERE, f + '.json'), 'utf8'));
  if (f === 'tb') loai = d.quy_uoc.loai;
  if (f === 'bai') baiName = d.quy_uoc.vi_tri;
  for (const c of d.cau) {
    if (drop.has(c.id)) continue;
    if (c.chi_tu_luyen) continue; // câu founder chuyển sang tự luyện (vd B4-06): giữ trong json, không vào bài chẩn đoán
    const it =
      f === 'tb'
        ? { id: c.id, de: c.de_bai, fig: c.hinh || null, lines: c.dong, loai: c.loai, loc: c.loc || [] }
        : { id: c.id, dang: c.dang, de: c.de_bai, fig: c.hinh || null, ys: c.y.map(Y) };
    if (!bank[c.vi_tri]) {
      bank[c.vi_tri] = [];
      order.push(c.vi_tri);
    }
    bank[c.vi_tri].push(it);
    n++;
  }
}
const manh = JSON.parse(fs.readFileSync(path.resolve(HERE, '../../research/manh.json'), 'utf8')).manh;
const js = `// SINH TỰ ĐỘNG từ toan6/bank/chandoan/*.json bằng toan6/bank/chandoan/build.mjs. Đừng sửa tay.
export const BANK6 = ${JSON.stringify(bank)};
export const SLOTS6 = ${JSON.stringify(order)};
export const LOAI6 = ${JSON.stringify(loai)};
export const BAINAME6 = ${JSON.stringify(baiName)};
export const MANH6 = ${JSON.stringify(Object.fromEntries(manh.map((z) => [z.ma, z.ten])))};
`;
fs.writeFileSync(OUT, js);
console.log(
  `bank6data.js: ${n} câu, ${order.length} vị trí${drop.size ? `, bỏ ${drop.size} câu chị đánh dấu bỏ` : ''}`,
);
