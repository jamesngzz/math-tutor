// Bảng duyệt ĐỀ LUYỆN Toán 6 (16/12): đọc toan6/bank/de/D*.json, dùng chung giao diện review.js của lớp 9.
// Mỗi vị trí = một câu của đề (Câu 1…, Bài 1…). Mỗi câu hiện: đề, bảng, hình, từng ý trên máy (điểm, mảnh, đáp án,
// cách gõ chấp nhận, đáp án sai + lỗ hổng, lời giải), câu gốc trên giấy, đã đổi gì cho máy, kiểu hỏng đã chặn.
// Máy chấm thử bằng ĐÚNG bộ chấm của web lớp 6 (toan6/web/src/bank6.js), kể cả ý tìm lỗi trình bày.
// Comment lưu ở toan6/review/data/de/comments.json (T_KEY = '6de'); câu chị đánh dấu "Bỏ câu" không vào web
// (toan6/bank/de/build.mjs đọc file này).
import { fig } from '/web/src/diag.js';
import { toY6, gradeY6, wrongInputs, NONE } from '/t6web/src/bank6.js';

const FILES = ['D1', 'D2', 'D3', 'D4']; // thêm đề mới thì thêm mã vào đây
const RAW = {};
await Promise.all(
  FILES.map(async (f) => {
    try {
      const r = await fetch(`/t6de/${f}.json`, { cache: 'no-store' });
      if (r.ok) RAW[f] = await r.json();
    } catch {
      // đề chưa có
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
let LOAI = {};
try {
  LOAI = (await (await fetch('/t6bank/tb.json', { cache: 'no-store' })).json()).quy_uoc.loai;
} catch {
  LOAI = {};
}

const ITEMS = {};
const SL = [];
for (const f of FILES) {
  const d = RAW[f];
  if (!d) continue;
  for (const c of d.cau || []) {
    ITEMS[c.id] = c;
    SL.push({ id: c.id, part: f, k: c.vi_tri, title: `${f} · ${c.tieu_de || c.vi_tri}`, ids: [c.id] });
  }
  // phần không thiết kế được cho máy: hiện để chị biết (không duyệt từng câu)
  for (const z of d.chua_thiet_ke || []) {
    const id = `${f}-CHUA-${z.vi_tri}`;
    ITEMS[id] = {
      id,
      vi_tri: z.vi_tri,
      de_bai: `<b>Chưa làm trên máy (${z.diem ?? '?'} điểm).</b> ${z.nguyen_van || ''}`,
      tren_may: `Lý do: ${z.ly_do || ''}. Đề xuất: ${z.de_xuat || ''}`,
      y: [],
    };
    SL.push({ id, part: f, k: z.vi_tri, title: `${f} · ${z.vi_tri} (chưa làm trên máy)`, ids: [id] });
  }
}
export const SLOTS = SL;
export const PARTS = Object.fromEntries(
  FILES.filter((f) => RAW[f]).map((f) => {
    const g = RAW[f].de_goc || {};
    return [f, `Đề ${f.slice(1)} · ${(g.ten || '').replace(/^Đề[^,]*,\s*/, '')} ${g.nam_hoc || ''}`];
  }),
);
export const seedFor = () => 0;
export const variety = () => 1;

const KIND = {
  ans: 'ô trả lời chung',
  choice: 'chọn một phương án',
  multi: 'chọn nhiều phương án',
  two: 'hai ô số',
  order: 'sắp xếp các bước',
  pick: 'bấm chọn trên hình',
  tb: 'tìm lỗi trình bày',
};
const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const txt = (v) =>
  Array.isArray(v) ? v.join(' · ') : typeof v === 'object' && v ? JSON.stringify(v) : String(v ?? '');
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
  ...(y.cham
    ? {
        cham: String(y.cham)
          .split(':')[0]
          .replace(/^tap-hop$/, 'tap'),
      }
    : {}),
  ...(y.chon_mot_lan ? { oneTry: true } : {}),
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
  if (c.bang)
    out.figHtml += `<table class="t"><tr>${c.bang.cot.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>${c.bang.dong.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</table>`;
  if (c.sua_vong) checks.push({ lvl: 'info', m: 'Đã sửa: ' + c.sua_vong });
  const sum = (c.y || []).reduce((s, y) => s + (+y.diem || 0), 0);
  if (c.y && c.y.length && Math.abs(sum - (+c.diem || 0)) > 1e-9)
    checks.push({ lvl: 'err', m: `Tổng điểm các ý ${sum} ≠ điểm câu ${c.diem}` });
  (c.y || []).forEach((raw, i) => {
    const head = `${raw.diem ?? '?'}đ · ${raw.manh || '?'} ${MANH[raw.manh] ? '(' + MANH[raw.manh] + ')' : ''}${raw.dang ? ' · dạng ' + raw.dang : ''}`;
    if (raw.kieu === 'tb') {
      out.ys.push({
        lab: raw.nhan,
        skill: raw.manh,
        kind: `${KIND.tb} · ${head}`,
        fields: [{ path: `y[${i}].hoi`, label: `Ý ${raw.nhan || ''}`.trim(), html: raw.hoi || '' }],
        answer:
          raw.loai > 0 ? `Loại ${raw.loai}: ${LOAI[raw.loai] || ''} · vị trí ${txt(raw.loc)}` : 'Đủ điểm',
        acc: [],
        errs: (raw.dap_an_sai || []).map((d, j) => ({
          ans: txt(d.dap_an),
          code: d.ma,
          note: d.lo_hong,
          path: `y[${i}].dap_an_sai[${j}]`,
        })),
        sol: [raw.sua ? 'Dòng đúng: ' + raw.sua : '', raw.vi_sao || ''].filter(Boolean),
        choices: (raw.dong || []).map((l, j) => `dòng ${j + 1}: ${l}`),
      });
      return;
    }
    const yr = Y(raw);
    out.ys.push({
      lab: yr.lab,
      skill: yr.skill,
      kind: `${KIND[yr.kind] || yr.kind} · ${head}`,
      fields: [{ path: `y[${i}].hoi`, label: `Ý ${yr.lab || ''}`.trim(), html: yr.ask || '' }],
      answer: txt(yr.ans) + (yr.unit ? ' ' + yr.unit : ''),
      acc: yr.acc.map(txt),
      errs: yr.errs.map(([w, code, note], j) => ({
        ans: txt(w),
        code,
        note,
        path: `y[${i}].dap_an_sai[${j}]`,
      })),
      sol: raw.loi_giai || [],
      choices: !yr.choices
        ? null
        : Array.isArray(yr.choices)
          ? yr.choices.map(txt)
          : Object.entries(yr.choices).map(([k, v]) => `${k}: ${txt(v)}`),
    });
    const YC = (m, l = 'err') => checks.push({ lvl: l, m: `Ý ${yr.lab || '(duy nhất)'}: ${m}` });
    let y;
    try {
      y = toY6(yr);
    } catch (e) {
      return YC('Không đổi được sang dạng chấm: ' + e.message);
    }
    for (const a of accIn(y)) {
      const g = gradeY6(y, a);
      if (!g) YC(`Gõ ${JSON.stringify(a)} thì máy không đọc được`);
      else if (!g.ok) YC(`Gõ đáp án ${JSON.stringify(a)} vẫn bị chấm sai (mã ${g.e})`);
    }
    for (const [a, code, again] of wrongInputs(y)) {
      const g = gradeY6(y, a);
      if (again) continue;
      if (!g) YC(`Đáp án sai (${code}) không gõ ra được`, 'warn');
      else if (g.ok) YC(`Đáp án sai (${code}) lại được chấm ĐÚNG`);
      else if (g.e[0] !== code) YC(`Đáp án sai ra mã ${g.e[0]}, không phải ${code}`, 'warn');
    }
  });
  return out;
}
