// Bảng duyệt bài chẩn đoán Toán 8 (16/12): đọc toan8/bank/chandoan/*.json, dùng chung giao diện review.js.
// Như bảng lớp 6 (toan6/review/items6.js); thêm kiểu ý 'alg' (gõ biểu thức nhiều biến) chấm thử bằng bộ chấm lớp 8
// toan8/web/src/poly8.js (thu gọn / phân tích nhân tử triệt để). Các kiểu ý khác chấm bằng bộ chấm của web lớp 6.
import { fig } from '/web/src/diag.js';
import { toY6, gradeY6, wrongInputs, NONE } from '/t6web/src/bank6.js';
import { gradeAlg } from '/t8web/src/poly8.js';

const FILES = ['kc_dt', 'kc_nt', 'kc_hinh', 'bai', 'tb'];
const RAW = {};
await Promise.all(
  FILES.map(async (f) => {
    try {
      const r = await fetch(`/t8bank/${f}.json`, { cache: 'no-store' });
      if (r.ok) RAW[f] = await r.json();
    } catch {
      // nhóm chưa soạn xong: bỏ qua
    }
  }),
);
let MANH = {};
try {
  const m = await (await fetch('/t8res/manh.json', { cache: 'no-store' })).json();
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
  if (v.startsWith('KC:')) return `${k} · ${MANH[k.replace(/-\d+$/, '')] || ''}`.trim();
  if (v.startsWith('TB:')) return k === '0' ? 'Lời giải đủ điểm' : `${k}. ${TBL[k] || 'Loại lỗi ' + k}`;
  const first = ITEMS[BY[v][0]];
  const VT = (RAW.bai && RAW.bai.quy_uoc && RAW.bai.quy_uoc.vi_tri) || {};
  const nm = (first && first.ten_hien) || (typeof VT[k] === 'string' ? VT[k] : VT[k] && VT[k].ten) || '';
  return `${k}${nm ? ' · ' + nm : first && first.dang ? ' · ' + first.dang : ''}`;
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
  alg: 'gõ biểu thức',
  round: 'số đã làm tròn',
  int: 'số nguyên',
};
const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// biểu thức máy chấm viết bằng ^ (x^2y): hiện thành số mũ cho dễ đọc
const sup = (s) =>
  String(s).replace(/\^(\d+|\([^)]*\))/g, (_, e) => `<sup>${e.replace(/^\(|\)$/g, '')}</sup>`);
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
const accIn = (y) =>
  y.kind === 'ans'
    ? [y.ans, ...y.acc].map((s) => (s === 'NONE' ? { btn: NONE } : { raw: s }))
    : y.kind === 'two'
      ? y.acc
      : [y.ans];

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
      answer: sup(txt(yr.ans)) + (yr.unit ? ' ' + yr.unit : ''),
      acc: yr.acc.map(txt).map(sup),
      round: yr.round,
      errs: yr.errs.map(([w, code, note], j) => ({
        ans: sup(txt(w)),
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
    if (yr.kind === 'alg') {
      // gõ biểu thức: chấm thử bằng bộ chấm lớp 8 (khai triển chính xác)
      if (raw.cham)
        out.ys[out.ys.length - 1].kind += ` · chấm: ${raw.cham}${raw.goc ? ' · gốc ' + raw.goc : ''}`;
      const ya = { ans: raw.dap_an, cham: raw.cham || 'bang', goc: raw.goc, errs: yr.errs };
      const g8 = (s) => {
        try {
          return gradeAlg(ya, s);
        } catch (e) {
          return { err: e.message };
        }
      };
      for (const s of [yr.ans, ...yr.acc]) {
        const g = g8(s);
        if (!g) YC(`Gõ "${s}" thì máy không đọc được`);
        else if (g.err) YC(g.err);
        else if (!g.ok) YC(`Gõ đáp án "${s}" vẫn bị chấm sai (mã ${g.e})`);
      }
      for (const [w, code] of yr.errs) {
        const g = g8(w);
        if (!g) YC(`Đáp án sai "${w}" (${code}) máy không đọc được`, 'warn');
        else if (g.ok) YC(`Đáp án sai "${w}" (${code}) lại được chấm ĐÚNG`);
        else if (g.e && g.e[0] !== code) YC(`Gõ "${w}" ra mã ${g.e[0]}, không phải ${code}`, 'warn');
      }
      return;
    }
    let y;
    try {
      y = toY6({
        ...yr,
        ...(raw.dong && !raw.phuong_an ? { items: raw.dong } : {}),
        ...(raw.cham
          ? {
              cham: String(raw.cham)
                .split(':')[0]
                .replace(/^tap-hop$/, 'tap'),
            }
          : {}),
      });
    } catch (e) {
      return YC('Không đổi được sang dạng chấm: ' + e.message);
    }
    for (const a of accIn(y)) {
      let g = null;
      try {
        g = gradeY6(y, a);
      } catch {
        g = null;
      }
      if (!g) YC(`Gõ ${JSON.stringify(a)} thì máy không đọc được`);
      else if (!g.ok) YC(`Gõ đáp án ${JSON.stringify(a)} vẫn bị chấm sai (mã ${g.e})`);
    }
    for (const [a, code, again] of wrongInputs(y)) {
      if (again) continue;
      const g = gradeY6(y, a);
      if (!g) YC(`Đáp án sai (${code}) không gõ ra được`, 'warn');
      else if (g.ok) YC(`Đáp án sai (${code}) lại được chấm ĐÚNG`);
      else if (g.e[0] !== code) YC(`Đáp án sai ra mã ${g.e[0]}, không phải ${code}`, 'warn');
    }
  });
  return out;
}
