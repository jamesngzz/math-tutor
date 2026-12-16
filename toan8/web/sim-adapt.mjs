// Mô phỏng bài dò gốc lớp 8 (adapt8.js + ngân hàng thật) với nhiều kiểu học sinh, từ mất gốc nặng tới vững.
//   node toan8/web/sim-adapt.mjs [số lượt mỗi kiểu, mặc định 400]
// Giả định: biết mảnh → đúng 92% (lỡ tay 8%); không biết → bỏ qua với xác suất `bo` của kiểu em, còn lại đoán:
// chọn một trong n phương án trúng 1/n; chọn nhiều 6%; sắp xếp 3%; gõ 2%. Bài/câu trình bày cần biết mọi mảnh `can`.
import fs from 'node:fs';
import { next, record, report, newState } from './src/adapt8.js';

const DIR = new URL('../bank/chandoan/', import.meta.url);
const G = JSON.parse(fs.readFileSync(new URL('do_thi.json', DIR), 'utf8'));
const FILES = fs.readdirSync(DIR).filter((f) => /^(kc_\w+|nen_\w+|bai|tb)\.json$/.test(f));
const BANK = FILES.flatMap((f) => JSON.parse(fs.readFileSync(new URL(f, DIR), 'utf8')).cau).filter(
  (c) => !c.chi_tu_luyen,
);
const L8 = G.manh.map((m) => m.ma);
const NEN = (G.nen || []).map((m) => m.ma);
const gY = (y) => {
  const n = (y.phuong_an || []).length;
  return y.kieu === 'choice' && n ? 1 / n : y.kieu === 'multi' ? 0.06 : y.kieu === 'order' ? 0.03 : 0.02;
};
const guess = (c) => (c.y ? c.y.reduce((p, y) => p * gY(y), 1) : 0.05);
const need = (q) =>
  q.kind === 'manh' || q.kind === 'nen'
    ? [q.key]
    : (G.bai.find((b) => b.vi_tri === q.key) || G.trinh_bay.find((t) => t.vi_tri === q.key)).can;
let seed = 11;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;

export function run(know, bo) {
  const S = newState();
  let right = 0;
  for (let i = 0; i < 400; i++) {
    const q = next(G, BANK, S);
    if (!q) break;
    const k = need(q).every((x) => know.has(x));
    const ok = k ? rnd() > 0.08 : rnd() < bo ? false : rnd() < guess(q.item);
    right += ok;
    record(G, S, q, { ok });
  }
  return { R: report(G, S), right, n: S.log.length, nen: S.log.filter((e) => e.kind === 'nen').length };
}

const all = (...x) => new Set(x.flat());
const minus = (arr, ...h) => arr.filter((k) => !h.includes(k));
const HINH_NEN = ['N_GOC', 'N_TG', 'N_TLT'];
export const KIEU = [
  ['0. Rất mất gốc (hổng cả lớp 7)', all(), 0.7],
  [
    '1. Mất gốc nặng: lớp 8 không biết; lớp 7 chỉ còn gộp hạng tử, tổng góc tam giác',
    all('N_GOP', 'N_TG'),
    0.6,
  ],
  [
    '2. Mất gốc đại số (hổng lũy thừa, số âm); hình cơ bản được',
    all(['T1', 'T2', 'T3', 'L1', 'S1', 'S23'], HINH_NEN, 'N_GOP', 'N_NGOAC', 'N_PP', 'N_BP'),
    0.5,
  ],
  [
    '3. Yếu: đơn thức/đa thức được, HĐT trở lên hổng (vì bình phương đơn thức); hình chỉ tính chất',
    all(['D1', 'D2', 'D3', 'D4', 'D5', 'P1', 'T1', 'T2', 'T3', 'L1', 'S1', 'S23'], minus(NEN, 'N_BP')),
    0.4,
  ],
  [
    '4. Trung bình yếu: hổng HĐT bậc 3, nhóm, hình vuông, đường TB, chia đa thức',
    all(minus(L8, 'H3', 'H4', 'P3', 'T7', 'L3', 'D5'), NEN),
    0.3,
  ],
  ['5. Trung bình: hổng 2 chỗ giữa cây (H1, T4)', all(minus(L8, 'H1', 'T4'), NEN), 0.2],
  ['6. Khá: hổng 1 mảnh ngọn (P3)', all(minus(L8, 'P3'), NEN), 0.2],
  ['7. Vững', all(L8, NEN), 0],
];

if (import.meta.url === `file://${process.argv[1]}`) {
  const N = +process.argv[2] || 400;
  const rows = [];
  for (const [name, know, bo] of KIEU) {
    const hole8 = L8.filter((k) => !know.has(k));
    const holeN = NEN.filter((k) => !know.has(k));
    const a = {
      n: 0,
      nen: 0,
      right: 0,
      ph: 0,
      ok8: 0,
      sai8: 0,
      lot8: 0,
      chan: 0,
      hg: 0,
      okN: 0,
      saiN: 0,
      doN: 0,
    };
    let sample;
    for (let i = 0; i < N; i++) {
      const { R, right, n, nen } = run(know, bo);
      a.n += n;
      a.nen += nen;
      a.right += right;
      a.ph += R.phut;
      a.ok8 += hole8.filter((h) => R.goc_hong.includes(h)).length;
      a.sai8 += R.goc_hong.filter((h) => know.has(h)).length;
      a.lot8 += hole8.filter((h) => R.qua.includes(h) || R.chua_chac.includes(h)).length;
      a.chan += R.chan.length;
      a.hg += R.het_gio.length;
      a.okN += holeN.filter((h) => R.nen_hong.includes(h)).length;
      a.saiN += R.nen_hong.filter((h) => know.has(h)).length;
      a.doN += R.nen_hong.length + R.nen_qua.length;
      if (!i) sample = R;
    }
    const f = (x) => +(x / N).toFixed(1);
    rows.push({
      name,
      so_cau: f(a.n),
      cau_nen: f(a.nen),
      phut: f(a.ph),
      dung: `${f(a.right)} (${Math.round((100 * a.right) / a.n)}%)`,
      hong8_that: hole8.length,
      bat_dung: f(a.ok8),
      bao_nham: f(a.sai8),
      lot: f(a.lot8),
      chan: f(a.chan),
      het_gio: f(a.hg),
      nen_do: f(a.doN),
      nen_bat_dung: f(a.okN),
      nen_bao_nham: f(a.saiN),
      mau: sample,
    });
    console.log(`\n${name}`);
    console.log(
      `  ${f(a.n)} câu (nền lớp 7: ${f(a.nen)}), ${f(a.ph)} phút, làm đúng ${f(a.right)} câu (${Math.round((100 * a.right) / a.n)}%)`,
    );
    console.log(
      `  lớp 8: hổng thật ${hole8.length}/${L8.length} · báo đúng ${f(a.ok8)} · báo nhầm ${f(a.sai8)} · lọt ${f(a.lot8)} · chặn ${f(a.chan)} · hết giờ ${f(a.hg)}`,
    );
    console.log(
      `  nền lớp 7: đã dò ${f(a.doN)} · hổng thật ${holeN.length} · báo đúng ${f(a.okN)} · báo nhầm ${f(a.saiN)}`,
    );
    console.log(
      `  mẫu → hổng: ${sample.goc_hong.join(' ') || '—'} | nền hổng: ${sample.nen_hong.join(' ') || '—'} | nền vững: ${sample.nen_qua.join(' ') || '—'} | chặn: ${sample.chan.join(' ') || '—'}`,
    );
  }
  if (process.env.SIM_JSON) fs.writeFileSync(process.env.SIM_JSON, JSON.stringify(rows, null, 1));
}
