// Ngân hàng câu chẩn đoán (soạn sẵn từ đề Hà Nội thật) → toan9/web/src/bankdata.js cho web.
//   node toan9/bank/chandoan/build.mjs
// Web chỉ nhận những trường cần để hiện và chấm. Nguồn, lời giải, kiểu hỏng… giữ trong *.json, bảng duyệt đọc thẳng.
// Câu bị chị đánh dấu "bỏ" trên bảng duyệt (toan9/review/data/comments.json, trạng thái drop) không vào web.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, '../../web/src/bankdata.js');
const FILES = ['kc_can', 'kc_pt', 'kc_hinh', 'cau1', 'cau21', 'cau22', 'cau3', 'cau4', 'tb'];

let drop = new Set();
const CM = path.resolve(HERE, '../../review/data/comments.json');
if (fs.existsSync(CM)) {
  const j = JSON.parse(fs.readFileSync(CM, 'utf8'));
  drop = new Set(
    Object.entries(j.items || {})
      .filter(([, v]) => v.status === 'drop')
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
  choices: y.phuong_an,
  labels: y.nhan_o || y.nhan_hai,
  unit: y.don_vi || '',
  round: y.lam_tron || '',
  skill: y.manh,
});
const bank = {};
let n = 0;
for (const f of FILES) {
  const d = JSON.parse(fs.readFileSync(path.join(HERE, f + '.json'), 'utf8'));
  for (const c of d.cau) {
    if (drop.has(c.id)) continue;
    const it =
      f === 'tb'
        ? {
            id: c.id,
            de: c.de_bai,
            fig: c.hinh || null,
            lines: c.dong,
            loai: c.loai,
            loc: c.loc || [],
          }
        : {
            id: c.id,
            dang: c.dang,
            de: c.de_bai,
            fig: c.hinh || null,
            pair: c.cap_voi || null,
            ys: c.y.map(Y),
          };
    (bank[c.vi_tri] = bank[c.vi_tri] || []).push(it);
    n++;
  }
}
const js = `// SINH TỰ ĐỘNG từ toan9/bank/chandoan/*.json bằng toan9/bank/chandoan/build.mjs. Đừng sửa tay.
export const BANK = ${JSON.stringify(bank)};
`;
fs.writeFileSync(OUT, js);
console.log(
  `bankdata.js: ${n} câu, ${Object.keys(bank).length} vị trí${drop.size ? `, bỏ ${drop.size} câu chị đánh dấu bỏ` : ''}`,
);
