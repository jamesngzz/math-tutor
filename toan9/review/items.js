// Bảng duyệt vòng 3 (14/12): duyệt ngân hàng câu soạn sẵn toan9/bank/chandoan/*.json (không còn sinh câu bằng thay số).
// Một "vị trí" (slot) = một chỗ trong bài chẩn đoán; mỗi vị trí có nhiều câu soạn sẵn, mỗi em gặp một câu.
// Mỗi câu hiện: đề (sửa chữ được), hình, từng ý (đáp án, cách gõ được chấp nhận, đáp án sai + lỗ hổng, lời giải),
// câu gốc trong đề Hà Nội (trích nguyên văn), đã đổi gì, kiểu hỏng đã chặn, và kết quả máy chấm thử.
import { NAME, BAINAME, gradeY, fig } from '../web/src/diag.js';
import { toY } from '../web/src/bank.js';
import { TBLIST } from '../web/src/trinhbay.js';
import { parseAns, parseNum } from '../web/src/ans.js';

const FILES = ['kc_can', 'kc_pt', 'kc_hinh', 'cau1', 'cau21', 'cau22', 'cau3', 'cau4', 'tb'];
const RAW = {};
await Promise.all(
  FILES.map(async (f) => {
    const r = await fetch(`/bank/chandoan/${f}.json`, { cache: 'no-store' });
    RAW[f] = await r.json();
  }),
);
const ITEMS = {};
const BY = {};
for (const f of FILES)
  for (const c of RAW[f].cau) {
    c._file = f;
    ITEMS[c.id] = c;
    (BY[c.vi_tri] = BY[c.vi_tri] || []).push(c.id);
  }
export const SOURCES = Object.fromEntries(FILES.map((f) => [f, RAW[f].nguon_da_doc || []]));

const KC = ['C1', 'C2D', 'C3', 'C8', 'C4', 'P2M', 'P1T', 'P3', 'P3S', 'H1', 'D3', 'D4', 'D5'];
const BAIK = ['CAU1', 'CAU2A', 'CAU2C', 'CAU2B', 'CAU3', 'CAU4'];
const TBK = ['1', '2', '3', '4', '5', '6', '0'];
export const SLOTS = [
  ...KC.map((k) => ({ id: 'KC:' + k, part: 'kc', k, title: NAME[k] || k })),
  ...BAIK.map((k) => ({ id: 'BAI:' + k, part: 'bai', k, title: BAINAME[k] || k })),
  ...TBK.map((k) => ({
    id: 'TB:' + k,
    part: 'tb',
    k,
    title: k === '0' ? 'Lời giải đủ điểm' : `${k}. ${TBLIST[+k - 1]}`,
  })),
]
  .map((s) => ({ ...s, ids: BY[s.id] || [] }))
  .filter((s) => s.ids.length);
export const PARTS = {
  kc: 'Phần 1 · Kiến thức',
  bai: 'Phần 2 · Bài kiểu đề',
  tb: 'Phần 3 · Tìm lỗi trình bày',
};
export const seedFor = () => 0;
export const variety = (slot) => slot.ids.length;

const Yraw = (y) => ({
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
const readAs = (y, s) =>
  y.kind === 'ans'
    ? parseAns(s, /^NONE$/.test(s) ? 'NONE' : /^UNDEF$/.test(s) ? 'UNDEF' : null)
    : y.kind === 'two'
      ? String(s)
          .replace(/^\(|\)$/g, '')
          .split(';')
          .map((z) => parseNum(z.replace(/^[a-z]\s*=\s*/i, '')))
      : y.kind === 'num'
        ? parseNum(String(s).replace(/[^\d,./−-]/g, ''))
        : s;
const KIND = {
  ans: 'ô trả lời chung',
  expr: 'gõ biểu thức rút gọn',
  choice: 'chọn một phương án (một lần)',
  two: 'hai ô số',
  round: 'số đã làm tròn',
  int: 'số nguyên',
};
const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Một câu trong ngân hàng → dữ liệu để vẽ trên bảng duyệt
export function build(slot, id) {
  const c = ITEMS[id];
  const checks = [];
  const C = {
    err: (m) => checks.push({ lvl: 'err', m }),
    warn: (m) => checks.push({ lvl: 'warn', m }),
    info: (m) => checks.push({ lvl: 'info', m }),
  };
  const out = {
    seed: id,
    item: c,
    fields: [{ path: 'de', label: 'Đề', html: c.de_bai || '' }],
    answer: '',
    errs: [],
    figHtml: '',
    ys: [],
    lines: null,
    checks,
    text: id,
  };
  try {
    if (c.hinh && typeof c.hinh === 'object' && c.hinh.diem) out.figHtml = fig(c.hinh);
    else if (c.hinh) C.warn('Hình mới có lời mô tả, chưa có toạ độ để vẽ');
  } catch (e) {
    C.err('Vẽ hình lỗi: ' + e.message);
  }
  if (!c.nguon) C.info('Không có câu gốc trong đề Hà Nội (giữ theo chị chốt 14/12)');
  if (slot.part === 'tb') {
    out.lines = c.dong.map((l, j) => ({
      path: `dong[${j}]`,
      html: l,
      bad: c.loai > 0 && !c.thieu_dong && c.dong_loi === j + 1,
    }));
    out.gapBad = c.loai > 0 && c.thieu_dong ? [c.dong_loi ?? 0] : [];
    out.answer = c.loai > 0 ? `Loại ${c.loai}: ${TBLIST[c.loai - 1]}` : 'Đủ điểm (không có lỗi)';
    out.fields.push({ path: 'sua', label: 'Dòng đúng phải là', html: c.sua || '' });
    out.fields.push({ path: 'vi_sao', label: 'Vì sao', html: c.vi_sao || '' });
    if (c.bieu_diem)
      out.fields.push({
        path: 'bieu_diem',
        label: 'Biểu điểm thật',
        html: esc(Array.isArray(c.bieu_diem) ? c.bieu_diem.join(' · ') : c.bieu_diem),
      });
    return out;
  }
  (c.y || []).forEach((raw, i) => {
    const yr = Yraw(raw);
    const Y = {
      lab: yr.lab,
      skill: yr.skill,
      kind: KIND[yr.kind] || yr.kind,
      fields: [],
      answer: String(yr.ans) + (yr.unit ? ' ' + yr.unit : ''),
      acc: yr.acc,
      round: yr.round,
      errs: yr.errs.map(([w, code, note], j) => ({ ans: w, code, note, path: `y[${i}].dap_an_sai[${j}]` })),
      sol: raw.loi_giai || [],
      choices: yr.choices,
    };
    Y.fields.push({ path: `y[${i}].hoi`, label: `Ý ${yr.lab || ''}`.trim(), html: yr.ask || '' });
    out.ys.push(Y);
    const YC = (m, l = 'err') => checks.push({ lvl: l, m: `Ý ${yr.lab || '(duy nhất)'}: ${m}` });
    let y;
    try {
      y = toY(yr);
    } catch (e) {
      return YC('Không đổi được sang dạng chấm: ' + e.message);
    }
    for (const s of [yr.ans, ...yr.acc]) {
      const g = gradeY(y, readAs(y, s));
      if (!g) YC(`Gõ "${s}" thì máy không đọc được`);
      else if (!g.ok) YC(`Gõ đáp án "${s}" vẫn bị chấm sai (mã ${g.e})`);
    }
    for (const [w, code] of yr.errs) {
      const g = gradeY(y, readAs(y, w));
      if (!g) YC(`Đáp án sai "${w}" (${code}) không gõ ra được`, 'warn');
      else if (g.ok) YC(`Đáp án sai "${w}" (${code}) lại được chấm ĐÚNG`);
      else if (g.e[0] !== code) YC(`Gõ "${w}" ghi mã ${g.e[0]}, không phải ${code}`, 'warn');
    }
  });
  return out;
}
