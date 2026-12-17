// Bảng duyệt bài chẩn đoán Toán 8 (16/12): đọc toan8/bank/chandoan/*.json, dùng chung giao diện review.js.
// Như bảng lớp 6 (toan6/review/items6.js); thêm kiểu ý 'alg' (gõ biểu thức nhiều biến) chấm thử bằng bộ chấm lớp 8
// toan8/web/src/poly8.js (thu gọn / phân tích nhân tử triệt để). Các kiểu ý khác chấm bằng bộ chấm của web lớp 6.
import { fig } from '/web/src/diag.js';
import { toY6, gradeY6, wrongInputs, NONE } from '/t6web/src/bank6.js';
import { gradeAlg } from '/t8web/src/poly8.js';
import { chartSVG, tableHTML } from '/t8web/src/chart8.js';

const FILES = ['nen_dt', 'nen_hinh', 'kc_dt', 'kc_nt', 'kc_hinh', 'bai', 'tb'];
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
// Cây dò gốc (do_thi.json, founder 16/12 21h): xếp mảnh theo tầng, từ gốc lên; ghi mảnh cần qua trước
let G = { manh: [], bai: [], trinh_bay: [] };
try {
  G = await (await fetch('/t8bank/do_thi.json', { cache: 'no-store' })).json();
} catch {
  // chưa có đồ thị
}
const GM = Object.fromEntries(G.manh.map((m) => [m.ma, m]));
const LAYER = {};
const lay = (k) =>
  LAYER[k] ?? (LAYER[k] = GM[k] && GM[k].can.length ? 1 + Math.max(...GM[k].can.map(lay)) : 0);
G.manh.forEach((m) => lay(m.ma));
const manhOfSlot = (v) => G.manh.find((m) => m.vi_tri.includes(v));
const nenOfSlot = (v) => (G.nen || []).find((m) => m.vi_tri.includes(v));
const usedBy = (n) => G.manh.filter((m) => (m.nen || []).includes(n)).map((m) => m.ma);
const canOf = (v) =>
  (manhOfSlot(v) || G.bai.find((b) => b.vi_tri === v) || G.trinh_bay.find((t) => t.vi_tri === v) || {}).can ||
  [];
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
const partOf = (v) => {
  if (v.startsWith('BAI:')) return G.bai.some((b) => b.vi_tri === v) ? 'bai' : 'khong';
  if (v.startsWith('TB:')) return 'tb';
  if (nenOfSlot(v)) return 'nen';
  const m = manhOfSlot(v);
  return m ? 'tang' + LAYER[m.ma] : 'kc';
};
const titleOf = (v) => {
  const k = v.split(':')[1];
  const nn = nenOfSlot(v);
  if (nn) return `${nn.ma} · ${nn.ten}`;
  if (v.startsWith('KC:')) {
    const b = k.replace(/-\d+$/, '');
    const sub = (G.vi_tri_ten || {})[v];
    return `${k} · ${(GM[b] && GM[b].ten) || MANH[b] || ''}${sub ? ' — ' + sub : ''}`.trim();
  }
  if (v.startsWith('TB:')) return k === '0' ? 'Lời giải đủ điểm' : `${k}. ${TBL[k] || 'Loại lỗi ' + k}`;
  const first = ITEMS[BY[v][0]];
  const VT = (RAW.bai && RAW.bai.quy_uoc && RAW.bai.quy_uoc.vi_tri) || {};
  const nm = (first && first.ten_hien) || (typeof VT[k] === 'string' ? VT[k] : VT[k] && VT[k].ten) || '';
  return `${k}${nm ? ' · ' + nm : first && first.dang ? ' · ' + first.dang : ''}`;
};
const needTxt = (v) => {
  const nn = nenOfSlot(v);
  if (nn) return ` (dò khi em hổng: ${usedBy(nn.ma).join(', ')})`;
  const c = canOf(v);
  return c.length ? ` (cần qua: ${c.join(', ')})` : v.startsWith('KC:') ? ' (gốc)' : '';
};
const rank = (p) =>
  p === 'nen' ? 300 : p.startsWith('tang') ? +p.slice(4) : p === 'kc' ? 50 : p === 'bai' ? 100 : 200;
// câu mức 1 (câu dò gốc) lên trước trong mỗi vị trí
for (const v of ORDER) BY[v].sort((a, b) => (ITEMS[a].muc || 1) - (ITEMS[b].muc || 1));
export const SLOTS = ORDER.map((v) => ({
  id: v,
  part: partOf(v),
  k: v,
  title: titleOf(v) + needTxt(v),
  ids: BY[v],
})).sort((a, b) => rank(a.part) - rank(b.part));
export const PARTS = {
  ...Object.fromEntries(
    [...new Set(Object.values(LAYER))]
      .sort((a, b) => a - b)
      .map((t) => [
        'tang' + t,
        t === 0 ? 'Tầng 0 · Mảnh gốc (hỏi trước)' : `Tầng ${t} · chỉ hỏi khi đã qua mảnh tầng dưới`,
      ]),
  ),
  kc: 'Mảnh chưa xếp vào cây',
  khong: 'Không dùng trong bài chẩn đoán (giữ để luyện đề / tự luyện)',
  nen: 'Nền lớp 7 · chỉ hỏi khi em hổng một mảnh lớp 8 dùng nó (dò xuống)',
  bai: 'Câu dạng đề · chỉ hỏi khi đã qua đủ mảnh cấu thành',
  tb: 'Tìm lỗi trình bày · ở cuối, nếu còn thời gian',
};
export const seedFor = () => 0;
export const slotNote = (slot, n) =>
  slot.part === 'nen'
    ? `${n} câu, mỗi câu một thao tác, em gõ đáp án. Chỉ mở khi em sai cả hai câu của một mảnh lớp 8 dùng nền này; cùng quy tắc hai câu. Báo cáo nói em vướng ở nền nào thay vì chỉ "hổng mảnh lớp 8".`
    : slot.part.startsWith('tang')
      ? `${n} câu. Em gặp câu mức 1 đầu tiên; đúng ngay là qua mảnh này. Sai hoặc bấm "chưa làm được" thì hỏi câu mức 1 thứ hai: đúng là "chưa chắc" (vẫn cho lên), sai là GỐC HỔNG và không hỏi các mảnh phía trên cần nó. Câu mức 2 dùng cho câu hỏi lại và tự luyện.`
      : slot.part === 'bai'
        ? `${n} bài. Chỉ hỏi khi em đã qua đủ các mảnh cấu thành; đo việc ghép các kỹ năng.`
        : `${n} lời giải. Ở cuối bài, tối đa 2 câu, chỉ loại lỗi thuộc nhánh em đã qua.`;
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
    if (c.bieu_do) out.figHtml += chartSVG(c.bieu_do) || '';
    if (c.bang) out.figHtml += tableHTML(c.bang);
    if (c.bieu_do && !chartSVG(c.bieu_do)) checks.push({ lvl: 'warn', m: 'Biểu đồ thiếu dữ liệu để vẽ' });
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
      kind: `${KIND[yr.kind] || yr.kind}${c.muc === 2 ? ' · mức 2 (câu hỏi lại, tự luyện)' : ' · mức 1 (câu dò gốc)'}`,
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
