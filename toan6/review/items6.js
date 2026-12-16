// Bảng duyệt bài chẩn đoán Toán 6 (16/12): đọc toan6/bank/chandoan/*.json, dùng chung giao diện review.js của lớp 9.
// Mỗi câu hiện: đề, hình, từng ý (đáp án, cách gõ chấp nhận, đáp án sai + lỗ hổng, lời giải), câu gốc trên giấy,
// đã đổi gì cho máy, kiểu hỏng đã chặn. Ý gõ số / chọn một được máy chấm thử; ý chọn nhiều / sắp xếp / bấm trên hình
// chưa có máy chấm (web lớp 6 chưa dựng) nên chỉ hiện đáp án.
import { gradeY, fig } from '/web/src/diag.js';
import { toY } from '/web/src/bank.js';
import { parseAns, parseNum, numVal } from '/web/src/ans.js';

const FILES = ['kc_so', 'kc_nguyen', 'kc_hinh', 'bai', 'tb'];
const RAW = {};
await Promise.all(
  FILES.map(async (f) => {
    try {
      const r = await fetch(`/t6bank/${f}.json`, { cache: 'no-store' });
      if (r.ok) RAW[f] = await r.json();
    } catch {
      // nhóm chưa soạn xong: bỏ qua
    }
  }),
);
let MANH = {};
try {
  const m = await (await fetch('/t6res/manh.json', { cache: 'no-store' })).json();
  MANH = Object.fromEntries((m.manh || []).map((z) => [z.ma, z.ten]));
} catch {
  MANH = {};
}
const ITEMS = {};
const ORDER = [];
const BY = {};
for (const f of FILES)
  for (const c of (RAW[f] && RAW[f].cau) || []) {
    ITEMS[c.id] = c;
    if (!BY[c.vi_tri]) {
      BY[c.vi_tri] = [];
      ORDER.push(c.vi_tri);
    }
    BY[c.vi_tri].push(c.id);
  }
const TBL = (RAW.tb && RAW.tb.quy_uoc && RAW.tb.quy_uoc.loai) || {};
const partOf = (v) => (v.startsWith('KC:') ? 'kc' : v.startsWith('BAI:') ? 'bai' : 'tb');
const titleOf = (v) => {
  const k = v.split(':')[1];
  if (v.startsWith('KC:')) return `${k} · ${MANH[k] || ''}`.trim();
  if (v.startsWith('TB:')) return k === '0' ? 'Lời giải đủ điểm' : `${k}. ${TBL[k] || 'Loại lỗi ' + k}`;
  const first = ITEMS[BY[v][0]];
  return `${k}${first && first.dang ? ' · ' + first.dang : ''}`;
};
const RANK = { kc: 0, bai: 1, tb: 2 };
export const SLOTS = ORDER.map((v) => ({ id: v, part: partOf(v), k: v, title: titleOf(v), ids: BY[v] })).sort(
  (a, b) => RANK[a.part] - RANK[b.part],
);
export const PARTS = {
  kc: 'Phần 1 · Kiến thức',
  bai: 'Phần 2 · Bài kiểu đề',
  tb: 'Phần 3 · Tìm lỗi trình bày',
};
export const seedFor = () => 0;
export const variety = (slot) => slot.ids.length;

const KIND = {
  ans: 'ô trả lời chung',
  choice: 'chọn một phương án',
  multi: 'chọn nhiều phương án',
  two: 'hai ô số',
  order: 'sắp xếp các bước',
  pick: 'bấm chọn trên hình',
  round: 'số đã làm tròn',
  int: 'số nguyên',
};
const GRADED = new Set(['ans', 'choice', 'two', 'round', 'int']);
const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const txt = (v) =>
  Array.isArray(v) ? v.join(' · ') : typeof v === 'object' && v ? JSON.stringify(v) : String(v ?? '');
const Yraw = (y) => ({
  lab: y.nhan ?? '',
  ask: y.hoi ?? '',
  kind: y.kieu,
  ans: y.dap_an,
  acc: y.chap_nhan || [],
  errs: (y.dap_an_sai || []).map((d) => [d.dap_an, d.ma, d.lo_hong]),
  choices: y.phuong_an || y.dong,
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
        ? numVal(s)
        : s;

export function build(slot, id) {
  const c = ITEMS[id];
  const checks = [];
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
    if (c.hinh && typeof c.hinh === 'object' && (c.hinh.diem || Array.isArray(c.hinh.cac_hinh)))
      out.figHtml = fig(c.hinh);
    else if (c.hinh) checks.push({ lvl: 'warn', m: 'Hình mới có lời mô tả, chưa có toạ độ để vẽ' });
  } catch (e) {
    checks.push({ lvl: 'err', m: 'Vẽ hình lỗi: ' + e.message });
  }
  if (!c.nguon) checks.push({ lvl: 'info', m: 'Không có câu gốc trong đề Hà Nội' });
  if (slot.part === 'tb') {
    out.lines = (c.dong || []).map((l, j) => ({
      path: `dong[${j}]`,
      html: l,
      bad: c.loai > 0 && !c.thieu_dong && c.dong_loi === j + 1,
    }));
    out.gapBad = c.loai > 0 && c.thieu_dong ? [c.dong_loi ?? 0] : [];
    out.answer = c.loai > 0 ? `Loại ${c.loai}: ${TBL[c.loai] || ''}` : 'Đủ điểm (không có lỗi)';
    out.fields.push({ path: 'sua', label: 'Dòng đúng phải là', html: c.sua || '' });
    out.fields.push({ path: 'vi_sao', label: 'Vì sao', html: c.vi_sao || '' });
    if (c.bieu_diem)
      out.fields.push({ path: 'bieu_diem', label: 'Biểu điểm thật', html: esc(txt(c.bieu_diem)) });
    return out;
  }
  (c.y || []).forEach((raw, i) => {
    const yr = Yraw(raw);
    out.ys.push({
      lab: yr.lab,
      skill: yr.skill,
      kind: KIND[yr.kind] || yr.kind,
      fields: [{ path: `y[${i}].hoi`, label: `Ý ${yr.lab || ''}`.trim(), html: yr.ask || '' }],
      answer: txt(yr.ans) + (yr.unit ? ' ' + yr.unit : ''),
      acc: yr.acc.map(txt),
      round: yr.round,
      errs: yr.errs.map(([w, code, note], j) => ({
        ans: txt(w),
        code,
        note,
        path: `y[${i}].dap_an_sai[${j}]`,
      })),
      sol: raw.loi_giai || [],
      // phương án của kiểu sắp xếp / bấm trên hình có thể là object: đổi về danh sách chữ để hiện
      choices: !yr.choices
        ? null
        : Array.isArray(yr.choices)
          ? yr.choices.map(txt)
          : Object.entries(yr.choices).map(([k, v]) => `${k}: ${txt(v)}`),
    });
    const YC = (m, l = 'err') => checks.push({ lvl: l, m: `Ý ${yr.lab || '(duy nhất)'}: ${m}` });
    if (!GRADED.has(yr.kind))
      return YC(`kiểu "${KIND[yr.kind] || yr.kind}": web lớp 6 chưa có máy chấm, chỉ hiện đáp án`, 'info');
    let y;
    try {
      y = toY(yr);
    } catch (e) {
      return YC('Không đổi được sang dạng chấm: ' + e.message);
    }
    if (y.kind === 'ans' && !y.key)
      return YC(`đáp án "${txt(yr.ans)}" chưa đọc được bằng ô trả lời của lớp 9 (cần kiểu chấm mới)`, 'warn');
    const tryG = (a) => {
      try {
        return gradeY(y, a);
      } catch {
        return null;
      }
    };
    for (const s of [yr.ans, ...yr.acc]) {
      const g = tryG(readAs(y, s));
      if (!g) YC(`Gõ "${s}" thì máy không đọc được`);
      else if (!g.ok) YC(`Gõ đáp án "${s}" vẫn bị chấm sai (mã ${g.e})`);
    }
    for (const [w, code] of yr.errs) {
      const g = tryG(readAs(y, w));
      if (!g) YC(`Đáp án sai "${w}" (${code}) không gõ ra được`, 'warn');
      else if (g.ok) YC(`Đáp án sai "${w}" (${code}) lại được chấm ĐÚNG`);
      else if (g.e[0] !== code) YC(`Gõ "${w}" ghi mã ${g.e[0]}, không phải ${code}`, 'warn');
    }
  });
  return out;
}
