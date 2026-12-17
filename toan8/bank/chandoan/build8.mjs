// Bài chẩn đoán dò gốc Toán 8 (ngân hàng toan8/bank/chandoan, cây do_thi.json) → toan8/web/src/data8.js.
//   node toan8/bank/chandoan/build8.mjs
// Web chỉ nhận trường cần để hiện và chấm; nguồn, kiểu hỏng, kiểm tra… giữ trong *.json cho bảng duyệt.
// Câu bị chị đánh dấu "bỏ" trên bảng duyệt (toan8/review/data/comments.json, trạng thái drop) không vào web.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const R = path.resolve(HERE, '../..');
const OUT = path.join(R, 'web/src/data8.js');
const G = JSON.parse(fs.readFileSync(path.join(HERE, 'do_thi.json'), 'utf8'));
const MANH = JSON.parse(fs.readFileSync(path.join(R, 'research/manh.json'), 'utf8')).manh;
let drop = new Set();
const CM = path.join(R, 'review/data/comments.json');
if (fs.existsSync(CM)) {
  const j = JSON.parse(fs.readFileSync(CM, 'utf8'));
  drop = new Set(
    Object.entries(j.items || {})
      .filter(([, v]) => v && v.status === 'drop')
      .map(([k]) => k),
  );
}
const FILES = fs.readdirSync(HERE).filter((f) => /^(kc_\w+|nen_\w+|bai|tb)\.json$/.test(f));
const KEEP_Y = ['nhan', 'hoi', 'kieu', 'dap_an', 'chap_nhan', 'phuong_an', 'dong', 'nhan_o', 'nhan_hai', 'don_vi', 'cham', 'goc', 'manh', 'lam_tron'];
const items = [];
let TBL = {};
for (const f of FILES) {
  const j = JSON.parse(fs.readFileSync(path.join(HERE, f), 'utf8'));
  if (f === 'tb.json') TBL = (j.quy_uoc && j.quy_uoc.loai) || {};
  for (const c of j.cau || []) {
    if (c.chi_tu_luyen || drop.has(c.id)) continue;
    const it = {
      id: c.id,
      vi_tri: c.vi_tri,
      muc: c.muc || 1,
      phut: c.phut || 1,
      de: c.de_bai || '',
      ...(c.hinh && typeof c.hinh === 'object' ? { hinh: c.hinh } : {}),
      ...(c.bieu_do ? { bieu_do: c.bieu_do } : {}),
      ...(c.bang ? { bang: c.bang } : {}),
    };
    if (c.y)
      it.y = c.y.map((y) => {
        const o = Object.fromEntries(KEEP_Y.filter((k) => y[k] !== undefined).map((k) => [k, y[k]]));
        o.sai = (y.dap_an_sai || []).map((d) => [d.dap_an, d.ma, d.lo_hong]);
        return o;
      });
    else {
      // câu tìm lỗi trình bày (Phần cuối)
      it.tb = { dong: c.dong, loai: c.loai || 0, dong_loi: c.dong_loi ?? null, thieu: !!c.thieu_dong, manh: c.manh };
    }
    items.push(it);
  }
}
const ten = Object.fromEntries(MANH.map((m) => [m.ma, m.ten]));
fs.writeFileSync(
  OUT,
  `// SINH TỰ ĐỘNG bởi toan8/bank/chandoan/build8.mjs — đừng sửa tay.\n` +
    `export const G8 = ${JSON.stringify(G)};\n` +
    `export const BANK8 = ${JSON.stringify(items)};\n` +
    `export const TBL8 = ${JSON.stringify(TBL)};\n` +
    `export const MANH8 = ${JSON.stringify(ten)};\n`,
);
console.log(`data8.js: ${items.length} câu · ${G.manh.length} mảnh · ${(G.nen || []).length} nền`);
