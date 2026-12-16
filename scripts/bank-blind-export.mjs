// Tách đề bài của một ngân hàng câu chẩn đoán ra file KHÔNG kèm đáp án, để agent khác giải mù (giai đoạn G3,
// docs/PLAYBOOK-WEB-LOP-MOI.md).
//   node scripts/bank-blind-export.mjs <thư-mục-bank> <thư-mục-ra> [--group KC=kc_so,kc_nguyen --group BAI=bai]
// Mặc định: mỗi file *.json trong thư mục bank thành một file <tên>.json ở thư mục ra (trừ file có tên chứa "schema").
// Chỉ giữ: id, vi_tri, de_bai, hình (mô tả + toạ độ), các ý (nhãn, câu hỏi, kiểu, phương án, đơn vị, làm tròn),
// và các dòng lời giải ở Phần 3 (tb). Bỏ: đáp án, chấp nhận, đáp án sai, lời giải, nguồn, kiểu hỏng, kiểm tra.
import fs from 'node:fs';
import path from 'node:path';

const [bankDir, outDir, ...rest] = process.argv.slice(2);
if (!bankDir || !outDir) {
  console.error(
    'Dùng: node scripts/bank-blind-export.mjs <thư-mục-bank> <thư-mục-ra> [--group TÊN=file1,file2]',
  );
  process.exit(1);
}
const groups = {};
for (let i = 0; i < rest.length; i++)
  if (rest[i] === '--group') {
    const [name, files] = rest[++i].split('=');
    groups[name] = files.split(',');
  }
const files = fs
  .readdirSync(bankDir)
  .filter((f) => f.endsWith('.json') && !/schema/.test(f))
  .map((f) => f.replace(/\.json$/, ''));
if (!Object.keys(groups).length) for (const f of files) groups[f] = [f];

const blindFig = (h) => {
  if (!h) return null;
  if (typeof h === 'string') return h;
  const keep = ({ mo_ta, diem, doan, net_dut, duong_tron, cung, nhan, goc, vuong, chon, luoi, ten }) => ({
    mo_ta,
    diem,
    doan,
    net_dut,
    duong_tron,
    cung,
    nhan,
    goc,
    vuong,
    chon,
    luoi,
    ten,
  });
  return Array.isArray(h.cac_hinh) ? { cac_hinh: h.cac_hinh.map(keep) } : keep(h);
};
let LOAI = null; // bảng loại lỗi Phần 3 (quy_uoc.loai) của file đang xuất
const blind = (c) => {
  const b = { id: c.id, vi_tri: c.vi_tri, de_bai: c.de_bai, hinh: blindFig(c.hinh) };
  if (c.bang) b.bang = c.bang; // bảng số liệu của đề
  if (c.bieu_do) b.bieu_do = c.bieu_do; // biểu đồ (lớp 8 TL3): dữ liệu là đề, không phải đáp án
  if (c.dong) b.dong = c.dong; // Phần 3: lời giải của bạn học sinh (không kèm dòng sai, loại lỗi)
  // Không có bảng loại lỗi thì người giải mù không ghi được mã loại (vòng 16/12 bị thiếu bảng này).
  if ((c.dong || (c.y || []).some((y) => y.kieu === 'tb')) && LOAI) b.bang_loai_loi = LOAI;
  if (c.y)
    b.y = c.y.map((y) => ({
      nhan: y.nhan,
      hoi: y.hoi,
      kieu: y.kieu,
      phuong_an: y.phuong_an || y.dong,
      nhan_o: y.nhan_o,
      don_vi: y.don_vi,
      lam_tron: y.lam_tron,
    }));
  return b;
};
// Bảng loại lỗi dùng chung (lấy từ tb.json cùng thư mục, hoặc thư mục chandoan bên cạnh) cho file không tự có bảng.
const tbPath = [path.join(bankDir, 'tb.json'), path.join(bankDir, '..', 'chandoan', 'tb.json')].find((p) =>
  fs.existsSync(p),
);
const LOAI_TB = tbPath ? (JSON.parse(fs.readFileSync(tbPath, 'utf8')).quy_uoc || {}).loai || null : null;
fs.mkdirSync(outDir, { recursive: true });
for (const [name, fs_] of Object.entries(groups)) {
  const out = [];
  for (const f of fs_) {
    const p = path.join(bankDir, f + '.json');
    if (!fs.existsSync(p)) {
      console.error('Không có', p);
      process.exit(1);
    }
    const data = JSON.parse(fs.readFileSync(p, 'utf8'));
    LOAI = (data.quy_uoc && data.quy_uoc.loai) || LOAI_TB;
    out.push(...data.cau.map(blind));
  }
  fs.writeFileSync(path.join(outDir, name + '.json'), JSON.stringify(out, null, 1));
  console.log(`${name}.json: ${out.length} câu`);
}
console.log(
  'Giao cho agent giải mù: mỗi file → ghi <tên>.ans.json dạng [{id, y:[{nhan, dap_so, cach_giai_ngan}], van_de:[…]}].\n' +
    'Phần 3 (tìm lỗi): dap_so = "du-diem" | "dong <n> loai <k>" | "khe sau dong <n> loai <k>" (dòng đếm từ 1; khe trước dòng 1 = "khe sau dong 0"; k theo bang_loai_loi).',
);
