// Đề luyện Toán 6 (toan6/bank/de/D*.json, soạn từ đề cuối HK1 thật của trường Hà Nội) → toan6/web/src/de6data.js.
//   node toan6/bank/de/build.mjs
// Web chỉ nhận trường cần để hiện và chấm; nguồn, lời giải chi tiết, kiểu hỏng… giữ trong *.json cho bảng duyệt.
// Chuẩn hoá tên trường giữa các file (mỗi đề do một người soạn):
//  - lời dẫn đầu đề: loi_dan_dau_de | dau_de (web hiện lời dẫn chung, không lấy chữ riêng từng đề);
//  - khoá ý: mo_sau_khi_khoa | mo_sau | hien_sau_khi_nop → không cần: trên web mọi ý của một câu hiện LẦN LƯỢT, ý đã
//    nộp thì khoá (ý tìm lỗi trình bày chứa đáp số các ý trước nên luôn đứng sau và chỉ mở khi các ý trước đã có kết
//    quả, kể cả khi em bấm "Để sau" — xem de6.js);
//  - câu Đúng/Sai chùm (vi_tri DS…, mọi ý chọn "Đúng"/"Sai"): chấm như đề gốc theo số ý đúng (0,1 / 0,2 / 0,3 / 0,5).
// Câu bị chị đánh dấu "bỏ" trên bảng duyệt (toan6/review/data/comments.json, khoá "de:<id>", trạng thái drop) không vào web.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, '../../web/src/de6data.js');
const FILES = fs
  .readdirSync(HERE)
  .filter((f) => /^D\d+\.json$/.test(f))
  .sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));

let drop = new Set();
const CM = path.resolve(HERE, '../../review/data/comments.json');
if (fs.existsSync(CM)) {
  const j = JSON.parse(fs.readFileSync(CM, 'utf8'));
  drop = new Set(
    Object.entries(j.items || {})
      .filter(([k, v]) => v && v.status === 'drop' && k.startsWith('de:'))
      .map(([k]) => k.slice(3)),
  );
}

const DS_SCORE = [0, 0.1, 0.2, 0.3, 0.5];
const Y = (y) => {
  const base = {
    lab: y.nhan ?? '',
    goc: y.y_goc ?? '',
    // câu hỏi có sẵn nhãn "a) …" / "b) …" thì bỏ: web tự hiện nhãn ý, nếu không thành "a) a) …"
    ask: String(y.hoi ?? '').replace(/^\s*[a-z]\d?\)\s*/, ''),
    kind: y.kieu,
    diem: +y.diem || 0,
    skill: y.manh,
    dang: y.dang || '',
  };
  if (y.kieu === 'tb')
    return {
      ...base,
      lines: y.dong,
      loai: +y.loai || 0,
      loc: y.loc || [],
    };
  return {
    ...base,
    ans: y.dap_an,
    acc: y.chap_nhan || [],
    errs: (y.dap_an_sai || []).map((d) => [d.dap_an, d.ma, d.lo_hong]),
    ...(y.phuong_an ? { choices: y.phuong_an } : {}),
    ...(y.dong ? { items: y.dong } : {}),
    ...(y.nhan_o ? { labels: y.nhan_o } : {}),
    ...(y.don_vi ? { unit: y.don_vi } : {}),
    ...(y.cham ? { cham: String(y.cham).split(':')[0].replace(/^tap-hop$/, 'tap') } : {}),
    ...(y.chon_mot_lan ? { oneTry: true } : {}),
    sol: Array.isArray(y.loi_giai) ? y.loi_giai : y.loi_giai ? [String(y.loi_giai)] : [],
  };
};

const DE = [];
let nY = 0;
for (const f of FILES) {
  const d = JSON.parse(fs.readFileSync(path.join(HERE, f), 'utf8'));
  const g = d.de_goc || {};
  const caus = [];
  for (const c of d.cau) {
    if (drop.has(c.id)) continue;
    const ys = (c.y || []).map(Y);
    // ý tìm lỗi trình bày luôn đứng sau các ý khác của câu (nó hiện lời giải có đáp số của các ý đó)
    ys.sort((a, b) => (a.kind === 'tb') - (b.kind === 'tb'));
    const isDS =
      /^DS/.test(c.vi_tri) &&
      ys.length === 4 &&
      ys.every((y) => y.kind === 'choice' && /^(Đúng|Sai)$/.test(String(y.ans)));
    caus.push({
      id: c.id,
      vt: c.vi_tri,
      title: c.tieu_de || c.vi_tri,
      diem: +c.diem || ys.reduce((s, y) => s + y.diem, 0),
      de: c.de_bai || '',
      fig: c.hinh || null,
      ...(c.bang ? { bang: c.bang } : {}),
      ...(isDS ? { ds: DS_SCORE } : {}),
      ys,
    });
    nY += ys.length;
  }
  DE.push({
    ma: d.ma_de,
    truong: (g.ten || '').replace(/^Đề (cuối |kiểm tra )?(HK1|học kì I|học kỳ I)[^,]*,\s*/i, ''),
    nam: g.nam_hoc || '',
    phut: +g.thoi_gian || 90,
    khung: d.khung || '',
    caus,
    // phần không thiết kế được cho máy (nhắc founder): chỉ hiện số điểm, không hiện câu
    ngoai: (d.chua_thiet_ke || []).reduce((s, z) => s + (+z.diem || 0), 0),
  });
}
const TB = JSON.parse(fs.readFileSync(path.resolve(HERE, '../chandoan/tb.json'), 'utf8')).quy_uoc.loai;
const out = `// SINH TỰ ĐỘNG từ toan6/bank/de/*.json bởi toan6/bank/de/build.mjs. Không sửa tay.
export const DE6 = ${JSON.stringify(DE)};
export const DE6_LOAI = ${JSON.stringify(TB)};
`;
fs.writeFileSync(OUT, out);
console.log(`de6data.js: ${DE.length} đề, ${nY} ý${drop.size ? `, bỏ ${drop.size} câu theo bảng duyệt` : ''}`);
