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
const blind = (c) => {
  const b = { id: c.id, vi_tri: c.vi_tri, de_bai: c.de_bai, hinh: blindFig(c.hinh) };
  if (c.dong) b.dong = c.dong; // Phần 3: lời giải của bạn học sinh (không kèm dòng sai, loại lỗi)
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
fs.mkdirSync(outDir, { recursive: true });
for (const [name, fs_] of Object.entries(groups)) {
  const out = [];
  for (const f of fs_) {
    const p = path.join(bankDir, f + '.json');
    if (!fs.existsSync(p)) {
      console.error('Không có', p);
      process.exit(1);
    }
    out.push(...JSON.parse(fs.readFileSync(p, 'utf8')).cau.map(blind));
  }
  fs.writeFileSync(path.join(outDir, name + '.json'), JSON.stringify(out, null, 1));
  console.log(`${name}.json: ${out.length} câu`);
}
console.log(
  'Giao cho agent giải mù: mỗi file → ghi <tên>.ans.json dạng [{id, y:[{nhan, dap_so, cach_giai_ngan}], van_de:[…]}].',
);
