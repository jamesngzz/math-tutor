// Bài chẩn đoán Toán 9 HK1 (bản 2, theo góp ý của chị 10/12):
// - Đề đưa nguyên, mỗi ý chỉ hỏi kết quả cuối. Không chia bước, không nhắc điều kiện, không hiện tên mảnh.
// - Một ô trả lời chung cho mọi câu (ans.js): không lộ đáp án có mấy số hay dạng gì.
// - Phần 2: sai lần 1 → "xem lại" (D-014); sai lần 2 → ghi lại, sang ý sau. Không đưa đáp án để đi tiếp.
// - Phần 3: tìm lỗi trình bày trong lời giải của bạn (bấm dòng hoặc khe, chọn loại lỗi cố định).
// - 14/12 (bản 3): câu lấy từ ngân hàng soạn sẵn toan9/bank/chandoan (mỗi câu từ một câu đề Hà Nội thật, có
//   danh sách kiểu hỏng), không còn sinh câu bằng thay số. Bộ sinh cũ (bai.js, trinhbay.js) chỉ còn cho tự luyện.
import { mkRng } from '../../generators/core.js';
import { TBLIST } from './trinhbay.js';
import { parseAns, parseNum, numVal, gradeAns, showAns, NONE, UNDEF } from './ans.js';
import { parseExpr, sameFn } from './expr.js';
import { pickPlan, retryId, kcItem, baiItem, tbItem } from './bank.js';

const V = 't9-diag-2026-12-14b'; // 14/12 bản 3: ngân hàng câu soạn sẵn (toan9/bank/chandoan)
// Bỏ C6 căn bậc ba, D6 hai đường tròn, P5 tính chất BĐT: không đề Hà Nội 2026–2027 nào có (chị chốt 14/12).
// P3S đi cặp với P3: cùng thao tác giải hệ nhưng hệ số thập phân/phân số, để tách lỗi tính toán khỏi lỗi giải hệ.
export const KC_PLAN = ['C1', 'C2D', 'C3', 'C8', 'C4', 'P2M', 'P1T', 'P3', 'P3S', 'H1', 'D3', 'D4', 'D5'];
export const NAME = {
  C1: '√(A²) = |A|',
  C2: 'Điều kiện xác định',
  C2D: 'Điều kiện xác định (đủ các điều kiện)',
  P2M: 'Bất phương trình có mẫu số',
  P3S: 'Giải hệ có hệ số thập phân, phân số',
  P2T: 'Bất phương trình lời văn (thực tế)',
  C3: 'Đưa thừa số ra ngoài dấu căn',
  C4: 'Trục căn thức ở mẫu',
  C5: 'Quy đồng, rút gọn biểu thức chứa căn',
  C6: 'Căn bậc ba',
  C7: 'Tìm x từ biểu thức đã rút gọn',
  C8: 'Khai căn tích, thương',
  P1: 'Phương trình chứa ẩn ở mẫu',
  P1T: 'Phương trình tích',
  P2: 'Bất phương trình bậc nhất',
  P3: 'Giải hệ hai phương trình',
  P4: 'Bài toán lập hệ phương trình',
  P5: 'Bất đẳng thức, tính chất',
  H1: 'Tỉ số lượng giác',
  H2: 'Tính toán trong hình (Pythagore, lượng giác)',
  H3: 'Bài thực tế, làm tròn',
  D3: 'Tiếp tuyến, đường thẳng và đường tròn',
  D4: 'Góc ở tâm, số đo cung',
  D5: 'Độ dài cung, hình quạt',
  D6: 'Hai đường tròn',
};
export const BAI = { CAU1: 1, CAU2A: 1, CAU2C: 1, CAU2B: 1, CAU3: 1, CAU4: 1 }; // thứ tự bài ở Phần 2
export const BAINAME = {
  CAU1: 'Câu 1 · Biểu thức chứa căn',
  CAU2A: 'Câu 2.1 · Phương trình chứa ẩn ở mẫu',
  CAU2C: 'Câu 2.1 · Bất phương trình lời văn',
  CAU2B: 'Câu 2.2 · Lập hệ phương trình',
  CAU3: 'Câu 3 · Hình thực tế',
  CAU4: 'Câu 4 · Phần tính',
};
// Bộ icon SVG dùng chung (nét, theo currentColor) cho cả web /toan9 và trang chẩn đoán độc lập.
const P = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  diag: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9z"/><path d="M9 13l2 2 4-4"/>',
  luyen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
  de: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  note: '<path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h.01M15.5 18h.01"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  fresh: '<path d="M4 7h12l-3-3M20 17H8l3 3"/>',
  gauge: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/>',
  trophy:
    '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 21h6M10 17h4"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.01"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  out: '<path d="M14 4h5v16h-5"/><path d="M10 8l-4 4 4 4M6 12h10"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5v.5M12 17v.01"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  ch1: '<path d="M9 4C7 4 7 5.5 7 7v2c0 1.5-1 3-2 3 1 0 2 1.5 2 3v2c0 1.5 0 3 2 3"/><path d="M12 9h7M12 15h7"/>',
  ch2: '<path d="M10 5l-6 5 6 5"/><path d="M4 19h7"/><path d="M14 8h6M14 13h6"/>',
  ch3: '<path d="M3 13h3l3 7 5-16h7"/>',
  ch4: '<path d="M5 19V5l14 14z"/><path d="M5 15h4v4"/>',
  ch5: '<circle cx="12" cy="12" r="8"/><path d="M12 12l6-4"/><path d="M12 12h.01"/>',
};
export const ICON = (name, size = 20) =>
  `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;

const $ = (id) => document.getElementById(id);
const app = () => $('app');
// màn làm câu hẹp cho dễ đọc, màn kết quả rộng (main[data-w])
const narrow = (n) => {
  app().dataset.w = n ? 'n' : '';
  if (typeof window.scrollTo === 'function') window.scrollTo(0, 0); // mỗi màn mới cuộn về đầu trang
};
// Nút "Tạm dừng" ở đầu mỗi câu: bài đã lưu sau mỗi câu (S), chỉ lưu thêm thời gian làm bài rồi về trang chính / về đầu.
document.addEventListener('click', (e) => {
  if (!H || !S || !e.target || !e.target.closest || !e.target.closest('#pause')) return;
  tick();
  save();
  if (H.exit) H.exit();
  else home();
});
// Bấm tab điều hướng của web /toan9 khi đang làm bài: lưu thời gian làm bài (bài đã lưu sau mỗi câu) trước khi
// rời màn. Chạy ở pha capture để còn thấy màn bài chẩn đoán trước khi tab vẽ màn mới.
document.addEventListener(
  'click',
  (e) => {
    if (!H || !S || !e.target || !e.target.closest || !e.target.closest('[data-nav]')) return;
    if (!document.querySelector('#app .dhead')) return;
    tick();
    save();
  },
  true,
);
export const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const strip = (h) =>
  String(h)
    .replace(/<sup>2<\/sup>/g, '²')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

let S = null;
let CUR = null; // câu đang hiện (cho kiểm thử tự động)
// Nơi chứa bài (host): trang /toan9/chan-doan lưu trong trình duyệt; web /toan9 lưu lên máy chủ.
// host = { load(), save(S), code?, restart?, exit?, onLog?(o), onDone?(summary), synced?, practice?(keys) }
// practice(keys): nút "Luyện ngay phần yếu" ở màn kết quả; keys là mã mảnh (NAME/skill của ý), yếu nhất trước.
let H = null;
const load = () => H.load();
const save = () => H.save(S);
export function diagMount(host) {
  H = host;
  home();
}

// thời gian làm bài thật (bỏ lúc rời tab hoặc ngồi im quá 90 giây)
let lastAct = Date.now();
function tick() {
  const now = Date.now();
  if (S && document.visibilityState === 'visible') S.active = (S.active || 0) + Math.min(now - lastAct, 90e3);
  lastAct = now;
}
['keydown', 'pointerdown'].forEach((t) => document.addEventListener(t, tick, true));
document.addEventListener('visibilitychange', () =>
  document.visibilityState === 'visible' ? (lastAct = Date.now()) : tick(),
);

// ---------- kế hoạch ----------
// Tiến độ không tính câu hỏi lại: sai ở Phần 1 thì máy chèn thêm một câu, nếu tổng số câu tăng (1/26 → 1/27)
// em đoán được mình vừa sai (D-001: trong bài không báo đúng sai). Câu hỏi lại dùng chung số thứ tự với câu đầu.
// dùng chung với trang chủ (main.js): không đếm câu hỏi lại
export const diagProgress = (D) => {
  const plan = (D && D.plan) || [];
  const pos = (D && D.pos) || 0;
  return { done: plan.slice(0, pos).filter((u) => !u.att).length, total: plan.filter((u) => !u.att).length };
};
const prg = () => diagProgress(S);
function newPlan(seed) {
  const rng = mkRng(seed);
  const s = () => Math.floor(rng() * 1e9);
  const P = pickPlan(rng, KC_PLAN, Object.keys(BAI));
  const plan = KC_PLAN.filter((k) => P.kc[k]).map((k) => ({ t: 'kc', k, id: P.kc[k], att: 0, seed: s() }));
  Object.keys(BAI).forEach((k) => P.bai[k] && plan.push({ t: 'bai', k, id: P.bai[k], seed: s() }));
  // Phần 3: mỗi loại lỗi một lời giải (không bao giờ hai lời giải cùng loại), cộng một lời giải đủ điểm
  P.tb.forEach((id) => plan.push({ t: 'tb', k: id.replace(/-\d+$/, ''), id, seed: s() }));
  return plan;
}
let SIDE = '';
// khung màn làm bài: đầu bài, câu bên trái, bảng ba phần bên phải (không có gì về đúng/sai)
const frame = (head, card) => `${head}<div class="work"><div class="wmain">${card}</div>${SIDE}</div>`;
const PART = { kc: 'Phần 1 · Kiến thức', bai: 'Phần 2 · Bài kiểu đề', tb: 'Phần 3 · Tìm lỗi trình bày' };

function home() {
  S = load();
  if (S && S.plan && !S.done && (S.v !== V || S.plan.some((u) => !u.id))) S = null; // bài đang làm dở của phiên bản cũ: làm bài mới
  const has = S && S.plan && !S.done;
  narrow(true);
  const P = has ? prg() : { done: 0, total: 1 };
  const pg = has ? Math.round((P.done / P.total) * 100) : 0;
  const btns = has
    ? `<button class="btn pri lg" id="go">Làm tiếp (${P.done}/${P.total}) ${ICON('next')}</button>${H.restart === false ? '' : '<button class="btn" id="new">Làm lại từ đầu</button>'}`
    : S && S.done
      ? `<button class="btn pri lg" id="res">Xem kết quả ${ICON('next')}</button>${H.restart === false ? '' : '<button class="btn" id="new">Làm bài mới</button>'}`
      : `<button class="btn pri lg" id="new">Bắt đầu ${ICON('next')}</button>`;
  const part = (n, ic, t, d) =>
    `<li><span class="tile" aria-hidden="true">${ICON(ic, 22)}</span><div><div class="eyebrow">Phần ${n}</div><b>${t}</b><p class="small mut">${d}</p></div></li>`;
  app().innerHTML = `<div class="phead"><div><div class="eyebrow">${H.exit ? 'Bước 1 · Chẩn đoán' : 'Toán 9 · Học kỳ I'}</div><h1>Bài chẩn đoán Toán 9 · Học kỳ I</h1></div></div>
  <div class="work"><div class="wmain"><section class="card onb">
  <p class="lead">Bài này giúp chị biết em đang chắc phần nào, hổng phần nào trước bài kiểm tra cuối kỳ I.</p>
  <ol class="feat">${part(1, 'book', 'Kiến thức', 'Các câu ngắn.')}${part(2, 'note', 'Bài kiểu đề', '5 bài giống đề Hà Nội. Em làm ra nháp rồi nhập kết quả từng ý. Sai thì được xem lại một lần.')}${part(3, 'search', 'Tìm lỗi trình bày', 'Đọc lời giải của một bạn, xem có bị trừ điểm không và vì sao.')}</ol>
  <div class="cta-box">${has ? `<div class="meter"><div class="lab"><span>Em đã làm</span><b>${P.done}/${P.total} câu</b></div><div class="bar" role="progressbar" aria-label="Tiến độ bài chẩn đoán" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pg}"><i style="width:${pg}%"></i></div></div>` : ''}
  ${!has && !(S && S.done) && !H.code ? '<label class="fld">Mã của em<input id="nm" class="inp" maxlength="20" autocomplete="off" placeholder="T9-…"></label>' : ''}
  <div class="row">${btns}</div></div></section></div>
  <aside class="wside"><section class="card side"><h3>Trước khi làm</h3><ul class="facts">
  <li>${ICON('clock')}<span><b>Khoảng 40 phút</b><span class="small mut">Làm một lần, ở chỗ yên tĩnh.</span></span></li>
  <li>${ICON('calc')}<span><b>Giấy nháp và máy tính cầm tay</b><span class="small mut">Em làm ra nháp rồi nhập kết quả.</span></span></li>
  <li>${ICON('help')}<span><b>Chưa học thì đừng đoán</b><span class="small mut">Bấm "Em chưa học phần này".</span></span></li>
  <li>${ICON('pause')}<span><b>Tạm dừng được</b><span class="small mut">Mệt thì bấm Tạm dừng: bài đã lưu, lúc khác làm tiếp.</span></span></li></ul></section></aside></div>`;
  if ($('out')) $('out').onclick = H.exit;
  if ($('go')) $('go').onclick = step;
  if ($('res')) $('res').onclick = result;
  let sure = false;
  if ($('new'))
    $('new').onclick = () => {
      if (S && S.plan && !sure) {
        sure = true;
        $('new').textContent = 'Bấm lần nữa để xoá bài cũ và làm lại';
        return;
      }
      const seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
      S = {
        v: V,
        name: H.code || ($('nm') && $('nm').value.trim()) || (S && S.name) || '',
        seed,
        plan: newPlan(seed),
        pos: 0,
        logs: [],
        t0: Date.now(),
        active: 0,
      };
      lastAct = Date.now();
      save();
      step();
    };
}

function step() {
  tick();
  if (S.pos >= S.plan.length) {
    S.done = true;
    S.t1 = Date.now();
    save();
    if (H.onDone) H.onDone(summary());
    return result();
  }
  const u = S.plan[S.pos];
  const P = prg();
  const cur = S.plan[S.pos];
  const no = P.done + (cur && cur.att ? 0 : 1);
  const prog = Math.round((P.done / P.total) * 100);
  const pi = ['kc', 'bai', 'tb'].indexOf(u.t);
  const PIC = ['book', 'note', 'search'];
  const parts = Object.values(PART)
    .map(
      (t, i) =>
        `<li class="${i === pi ? 'on' : i < pi ? 'past' : ''}"><span class="tile sm" aria-hidden="true">${ICON(i < pi ? 'check' : PIC[i], 18)}</span><span>${t}</span></li>`,
    )
    .join('');
  narrow(true);
  const head = `<div class="dhead"><div class="top"><div><div class="eyebrow">Bài chẩn đoán</div><div class="tt">${PART[u.t]}</div></div><span class="sp"></span><span class="count">Câu ${no}/${P.total}</span><button class="btn sm" id="pause" type="button" aria-label="Tạm dừng: bài đã lưu, lúc khác làm tiếp">${ICON('pause', 16)}Tạm dừng</button></div><div class="bar" role="progressbar" aria-label="Tiến độ bài chẩn đoán" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${prog}"><i style="width:${prog}%"></i></div></div>`;
  SIDE = `<aside class="wside"><section class="card side"><h3>Ba phần của bài</h3><ol class="dparts">${parts}</ol></section>
  <section class="card side"><h3>Nhớ nhé</h3><ul class="facts"><li>${ICON('note')}<span class="small">Làm ra giấy nháp rồi nhập kết quả cuối.</span></li><li>${ICON('help')}<span class="small">Chưa học hoặc chưa làm được thì bấm nút bỏ qua, đừng đoán.</span></li><li>${ICON('shield')}<span class="small">Bài tự lưu sau mỗi câu. Mệt thì bấm Tạm dừng.</span></li></ul></section></aside>`;
  if (u.t === 'kc') return kcUnit(u, head);
  if (u.t === 'bai') return baiUnit(u, head);
  return tbUnit(u, head);
}
const next = () => {
  S.pos++;
  save();
  step();
};
const log = (o) => {
  S.logs.push({ ...o, t: Date.now() });
  save();
  if (H.onLog) H.onLog(o);
};

// ---------- ô trả lời chung ----------
export const ANS_HELP =
  'Có thể gõ: một số (−3, 2/5, 1,5, 4√3) · nhiều số cách nhau bởi dấu ; · một bất đẳng thức (x > 2) · các điều kiện cách nhau bởi dấu ; (x ≥ 0; x ≠ 4) · một cặp số (1; 2).';
// Thanh nút có ở MỌI ô trả lời (giống nhau ở mọi câu nên không lộ dạng đáp án): em gõ được ≥ ≤ ≠ √ dù bàn phím không có.
export const KEYS = ['≥', '≤', '>', '<', '≠', '√', ';', '−', '/'];
export const keysHTML = () =>
  `<div class="fix keys" role="group" aria-label="Ký hiệu">${KEYS.map((k) => `<button class="btn sm key" type="button" data-k="${k}">${k}</button>`).join('')}</div>`;
export function wireKeys(root, inp, after) {
  root.querySelectorAll('.key').forEach((b) => {
    b.onclick = () => {
      if (inp.disabled) return;
      const k = b.dataset.k;
      const st = inp.selectionStart ?? inp.value.length;
      inp.value = inp.value.slice(0, st) + k + inp.value.slice(inp.selectionEnd ?? st);
      inp.focus();
      inp.selectionStart = inp.selectionEnd = st + k.length;
      if (after) after();
    };
  });
}
// Gọn và GIỐNG NHAU ở mọi câu (A10): ô nhập + nút "?" (cách gõ, mở/đóng), một hàng ký hiệu, hai chip.
export const ansHTML = () =>
  `<div class="ansbox"><div class="arow"><input class="inp wide" id="i0" autocomplete="off" placeholder="Đáp án của em"><button class="btn sm ahelpb" type="button" aria-expanded="false" aria-label="Cách gõ đáp án" title="Cách gõ đáp án">?</button></div><div class="atools">${keysHTML()}<div class="fix chips"><button class="chip tog" type="button" data-b="${NONE}">Vô nghiệm / không có giá trị nào</button><button class="chip tog" type="button" data-b="${UNDEF}">Không xác định</button></div></div><div class="ahelp small" hidden>${ANS_HELP}</div></div>`;
export function wireAns(root) {
  let btn = null;
  const inp = root.querySelector('#i0');
  wireKeys(root, inp);
  root.querySelectorAll('.ahelpb').forEach((b) => {
    b.onclick = () => {
      const h = b.closest('.ansbox').querySelector('.ahelp');
      h.hidden = !h.hidden;
      b.setAttribute('aria-expanded', String(!h.hidden));
      b.classList.toggle('on', !h.hidden);
    };
  });
  root.querySelectorAll('.tog').forEach((b) => {
    b.onclick = () => {
      btn = btn === b.dataset.b ? null : b.dataset.b;
      root.querySelectorAll('.tog').forEach((z) => z.classList.toggle('on', z.dataset.b === btn));
      inp.disabled = !!btn;
      if (btn) inp.value = '';
    };
  });
  return () => parseAns(inp.value, btn);
}
// Chữ của phương án: thoát mọi thẻ HTML, chỉ giữ lại số mũ/chỉ số và in đậm/nghiêng (lớp 6: 2<sup>5</sup>).
// Lỗi 16/12: trước đây "(−2)<sup>3</sup>" hiện nguyên chữ "<sup>" cho em.
export const rich = (s) => esc(s).replace(/&lt;(\/?)(sup|sub|b|i)&gt;/g, '<$1$2>');
export const choiceHTML = (choices) =>
  `<div class="opts">${choices.map((c, i) => `<button class="opt" type="button" data-i="${i}">${rich(c)}</button>`).join('')}</div>`;
export function wireChoice(root, choices) {
  let pick = null;
  root.querySelectorAll('.opt').forEach((b) => {
    b.onclick = () => {
      root.querySelectorAll('.opt').forEach((z) => z.classList.remove('on'));
      b.classList.add('on');
      pick = choices[+b.dataset.i];
    };
  });
  return () => pick;
}
export const FMT = 'Em chưa nhập, hoặc nhập chưa đúng dạng. ' + ANS_HELP;

// ---------- ô nhập của một ý (Phần 1 và Phần 2 dùng chung) ----------
export function yInputHTML(y) {
  if (y.kind === 'ans') return ansHTML();
  if (y.kind === 'expr') return exprHTML();
  if (y.kind === 'choice') return choiceHTML(y.choices);
  if (y.kind === 'two')
    return `<div class="two">${y.labels.map(([l, un], i) => `<label>${esc(l)}: <input class="inp" id="t${i}" autocomplete="off"> ${esc(un)}</label>`).join('')}</div>`;
  // 'num' (đáp số thực tế, làm tròn hoặc số nguyên)
  return `<div class="two"><label>Đáp số${y.approx ? ' ≈' : ':'} <input class="inp" id="i0" autocomplete="off"> ${esc(y.unit || '')}</label></div>`;
}
export function yReader(root, y) {
  if (y.kind === 'ans') return wireAns(root);
  if (y.kind === 'expr') return wireExpr(root);
  if (y.kind === 'choice') return wireChoice(root, y.choices);
  if (y.kind === 'two') return () => y.labels.map((_, i) => parseNum(root.querySelector('#t' + i).value));
  return () => numVal(root.querySelector('#i0').value);
}
export const yShown = (y, a) =>
  y.kind === 'ans'
    ? showAns(a)
    : y.kind === 'two'
      ? a.map((z) => z.txt()).join('; ')
      : y.kind === 'num'
        ? a.txt()
        : y.kind === 'choice'
          ? strip(a)
          : String(a);
const yMsg = (y) =>
  y.kind === 'expr'
    ? 'Em gõ biểu thức theo x, ví dụ (2√x − 1)/(√x + 3).'
    : y.kind === 'ans'
      ? FMT
      : y.kind === 'choice'
        ? 'Em chọn một đáp án nhé.'
        : 'Em nhập số, ví dụ 12 hoặc 12,5.';

// ---------- Phần 1: kiến thức ----------
function kcUnit(u, head) {
  // Câu hỏi lại (att 1) là một câu khác trong ngân hàng, ưu tiên khác dạng với câu vừa sai.
  const id = u.att > 0 ? retryId(u.k, u.first || u.id, u.seed) : u.id;
  const it = kcItem(id);
  const y = it.ys[0];
  app().innerHTML = frame(
    head,
    `<div class="card q"><div class="qq">${it.q}${y.ask ? '<br>' + y.ask : ''}</div>${it.fig ? fig(it.fig) : ''}<div class="anslab">Câu trả lời của em</div>${yInputHTML(y)}<div id="msg" class="small" aria-live="polite"></div>
  <div class="row acts"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Em chưa học phần này</button></div></div>`,
  );
  const card = app().querySelector('.card');
  const read = yReader(card, y);
  CUR = { t: 'kc', k: u.k, id, y };
  const t0 = Date.now();
  const q = strip(it.q + ' ' + (y.ask || ''));
  $('skip').onclick = () => {
    log({ p: 'kc', k: u.k, id, att: u.att, q, skip: true, ok: false, e: ['SKIP'], ms: Date.now() - t0 });
    next();
  };
  const go = () => {
    const a = read();
    const g = gradeY(y, a);
    if (!g) return ($('msg').textContent = yMsg(y));
    log({
      p: 'kc',
      k: u.k,
      id,
      att: u.att,
      q,
      a: yShown(y, a),
      ok: g.ok,
      e: g.e,
      note: g.note,
      ms: Date.now() - t0,
    });
    // sai câu đầu: hỏi thêm một câu cùng mảnh để chắc chắn (không báo đúng sai trong phần này)
    if (!g.ok && u.att === 0)
      S.plan.splice(S.pos + 1, 0, { t: 'kc', k: u.k, id: u.id, first: u.id, att: 1, seed: u.seed });
    next();
  };
  $('chk').onclick = go;
  card.querySelectorAll('input').forEach(
    (i) =>
      (i.onkeydown = (e) => {
        if (e.key === 'Enter') go(); // không trả về false: handler on… trả false là huỷ phím
      }),
  );
}

// ---------- Phần 2: bài kiểu đề, mỗi ý hỏi kết quả cuối ----------
export const PTS = [0.04, 0.36, 0.81, 2, 2.25, 5, 7.29, 11, 12.25, 20.25, 30, 42.25];
export function exprHTML() {
  return `<div class="ansbox"><div class="arow"><input class="inp wide mono" id="i0" autocomplete="off" placeholder="ví dụ: (2√x − 1)/(√x + 3)"></div><div class="fix keys">${['√x', '(', ')', '/', '−'].map((k) => `<button class="btn sm key" type="button" data-k="${k}">${k}</button>`).join('')}</div><div class="small mut">Kết quả em đã rút gọn: <span id="pv" class="pv"></span></div></div>`;
}
export function wireExpr(root) {
  const inp = root.querySelector('#i0'),
    pv = root.querySelector('#pv');
  const upd = () => (pv.textContent = inp.value.replace(/-/g, '−').replace(/sqrt|căn|can/gi, '√') || '…');
  root.querySelectorAll('.key').forEach((b) => {
    b.onclick = () => {
      const k = b.dataset.k;
      const s = inp.selectionStart ?? inp.value.length;
      inp.value = inp.value.slice(0, s) + k + inp.value.slice(inp.selectionEnd ?? s);
      inp.focus();
      inp.selectionStart = inp.selectionEnd = s + k.length;
      upd();
    };
  });
  inp.oninput = upd;
  upd();
  return () => inp.value.replace(/^\s*[A-Za-z]\s*=/, '');
}
export function gradeY(y, a) {
  if (y.kind === 'ans') {
    if (!a) return null;
    const g = gradeAns(y.key, a, y.errs);
    // cách ghi khác được chấp nhận (ví dụ làm tròn trung gian hợp lý, chị chốt 14/12)
    if (!g.ok && (y.keys || []).slice(1).some((k) => gradeAns(k, a, []).ok)) return { ok: true, e: [] };
    return g;
  }
  if (y.kind === 'num') {
    // đáp số thực tế: khớp một trong các giá trị được chấp nhận; lỗi hay gặp trong errs
    if (!a) return null;
    const eq = (p, q) => Math.abs(p.val() - q.val()) < 1e-9;
    if (y.acc.some((k) => eq(a, k))) return { ok: true, e: [] };
    for (const [w, c, n] of y.errs) if (eq(a, w)) return { ok: false, e: [c], note: n };
    if (y.int && (a.real || a.d !== 1))
      return { ok: false, e: ['NOINT'], note: 'Đáp số thực tế phải là số nguyên' };
    return { ok: false, e: ['X'] };
  }
  if (y.kind === 'choice') {
    if (!a) return null;
    if (a === y.ans) return { ok: true, e: [] };
    const w = (y.errs || []).find((z) => z[0] === a);
    return { ok: false, e: [w ? w[1] : 'X'], note: w ? w[2] : undefined };
  }
  if (y.kind === 'int') {
    // đáp số thực tế phải là số nguyên (số hộp, số câu, số người…): so khớp đúng, lỗi hay gặp trong errs
    if (!a) return null;
    if (a.eq(y.key)) return { ok: true, e: [] };
    for (const [w, c, n] of y.errs || []) if (a.eq(w)) return { ok: false, e: [c], note: n };
    return {
      ok: false,
      e: [a.d !== 1 ? 'NOINT' : 'X'],
      note: a.d !== 1 ? 'Đáp số thực tế phải là số nguyên' : undefined,
    };
  }
  if (y.kind === 'two') {
    if (!a || a.some((z) => !z)) return null;
    if ((y.keys || [y.key]).some((k) => a[0].eq(k[0]) && a[1].eq(k[1]))) return { ok: true, e: [] };
    for (const [w, c, n] of y.errs) if (a[0].eq(w[0]) && a[1].eq(w[1])) return { ok: false, e: [c], note: n };
    return { ok: false, e: ['X'] };
  }
  if (y.kind === 'round') {
    if (!a) return null;
    const v = a.val(),
      d = y.dig,
      R = (x) => Math.round(x * 10 ** d) / 10 ** d;
    if (Math.abs(v - R(y.exact)) < 1e-9) return { ok: true, e: [] };
    for (const [w, c] of y.alt)
      if (Math.abs(v - R(w)) < 1e-9 || Math.abs(v - w) < 10 ** -d)
        return {
          ok: false,
          e: [c],
          note: c === 'H0' ? 'Quên cộng chiều cao từ mặt đất tới mắt' : 'Chọn sai tỉ số lượng giác',
        };
    if (Math.abs(v - y.exact) < 10 ** -d)
      return { ok: false, e: ['ROUND'], note: 'Làm tròn chưa đúng yêu cầu' };
    return { ok: false, e: ['X'] };
  }
  if (y.kind === 'expr') {
    const P = parseExpr(a);
    if (!P) return null;
    const pts = PTS.filter((x) => !y.forb.includes(x));
    if (sameFn(P.f, y.fn, pts)) {
      if (P.nSqrt > y.maxSqrt || P.nDiv > y.maxDiv)
        return { ok: false, e: ['NOTSIMP'], note: 'Biểu thức đúng nhưng chưa rút gọn hết' };
      return { ok: true, e: [] };
    }
    for (const [fn, c, n] of y.errFns) if (sameFn(P.f, fn, pts)) return { ok: false, e: [c], note: n };
    return { ok: false, e: ['X'] };
  }
  return null;
}
function baiUnit(u, head) {
  const B = baiItem(u.id, BAINAME[u.k]);
  // Kết quả từng ý lưu ngay vào kế hoạch (u.res): tạm dừng / tải lại giữa bài thì làm tiếp từ ý đang dở,
  // không làm lại (và ghi trùng) các ý đã trả lời.
  const res = (u.res = u.res || {}); // lab → 'ok' | 'ok2' | 'no' | 'skip' | 'blocked'
  const done = [];
  let j0 = 0;
  while (B.ys[j0] && res[B.ys[j0].lab] !== undefined) done.push({ y: B.ys[j0], st: res[B.ys[j0++].lab] });
  let j = j0,
    tries = 0;
  const render = () => {
    // ý cần ý trước đúng mà ý trước chưa đúng: không hỏi, như khi làm trên giấy
    while (B.ys[j] && B.ys[j].need && !/^ok/.test(res[B.ys[j].need] || '')) {
      const y = B.ys[j];
      res[y.lab] = 'blocked';
      log({
        p: 'bai',
        k: u.k,
        y: y.lab,
        skill: y.skill,
        diem: y.diem,
        blocked: true,
        ok: false,
        e: ['BLOCKED'],
      });
      done.push({ y, st: 'blocked' });
      j++;
    }
    const y = B.ys[j];
    const lab = (z) => (z.lab ? `<b>${z.lab})</b> ` : '');
    const ST = {
      // D-001 (chị chốt 16/12): ý đã làm không báo đúng/sai, mọi ý đều hiện như nhau
      ok: 'Đã ghi lại.',
      ok2: 'Đã ghi lại.',
      no: 'Đã ghi lại.',
      skip: 'Em bỏ qua.',
      blocked: 'Chưa làm được ý trước nên không làm ý này.',
    };
    const past = done
      .map(
        (d) =>
          `<div class="stp sk"><div class="ask">${lab(d.y)}${d.y.ask}</div><div class="small">${ST[d.st]}</div></div>`,
      )
      .join('');
    let cur = `<div class="row"><button class="btn pri" id="nx">Sang bài tiếp</button></div>`;
    if (y) {
      const inp = yInputHTML(y);
      cur = `<div class="stp cur">${y.ask || y.lab ? `<div class="ask">${lab(y)}${y.ask}</div>` : ''}${inp}<div id="msg" class="small" aria-live="polite"></div><div class="row"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Em chưa làm được ý này</button></div></div>`;
    }
    app().innerHTML = frame(
      head,
      `<div class="card q"><div class="eyebrow mut">${B.title}</div><div class="qq de">${B.de}</div>${B.fig ? fig(B.fig) : ''}${past}${cur}</div>`,
    );
    if (!y) return ($('nx').onclick = next);
    const root = app().querySelector('.stp.cur');
    const read = yReader(root, y);
    CUR = { t: 'bai', k: u.k, id: B.id, y, v: B.v };
    const t0 = Date.now();
    const fin = (st) => {
      res[y.lab] = st;
      done.push({ y, st });
      save();
      j++;
      tries = 0;
      render();
    };
    $('skip').onclick = () => {
      log({
        p: 'bai',
        k: u.k,
        y: y.lab,
        skill: y.skill,
        diem: y.diem,
        skip: true,
        ok: false,
        e: ['SKIP'],
        ms: Date.now() - t0,
      });
      fin('skip');
    };
    const go = () => {
      const a = read();
      const g = gradeY(y, a);
      if (!g) return ($('msg').textContent = yMsg(y));
      tries++;
      const shown = yShown(y, a);
      log({
        p: 'bai',
        k: u.k,
        id: B.id,
        y: y.lab,
        skill: y.skill,
        diem: y.diem,
        try: tries,
        a: shown,
        ok: g.ok,
        e: g.e,
        note: g.note,
        ms: Date.now() - t0,
      });
      if (g.ok) return fin(tries === 1 ? 'ok' : 'ok2');
      // ý chọn đáp án (bước lập hệ): chỉ một lần, vì được chọn lại thì loại dần cũng ra đúng
      if (tries === 1 && !y.oneTry) {
        $('msg').innerHTML = '<div class="hint warn">Chưa đúng. Em xem lại nhé.</div>';
        return;
      }
      fin('no');
    };
    $('chk').onclick = go;
    root.querySelectorAll('input').forEach(
      (i) =>
        (i.onkeydown = (e) => {
          if (e.key === 'Enter') go(); // không trả về false: handler on… trả false là huỷ phím, em không gõ được
        }),
    );
  };
  render();
}

// ---------- Phần 3: tìm lỗi trình bày ----------
function tbUnit(u, head) {
  const it = tbItem(u.id);
  const rows = [];
  it.lines.forEach((l, i) => {
    rows.push(`<button class="gap" type="button" data-p="G${i}">+ thiếu một dòng ở đây</button>`);
    rows.push(`<button class="ln" type="button" data-p="L${i}">${l}</button>`);
  });
  rows.push(`<button class="gap" type="button" data-p="G${it.lines.length}">+ thiếu một dòng ở đây</button>`);
  app().innerHTML = frame(
    head,
    `<div class="card q"><div class="eyebrow mut">Đề bài</div><div class="qq de">${it.de}</div>${it.fig ? fig(it.fig) : ''}<div class="small mut">Lời giải của một bạn</div><div class="paper">${rows.join('')}</div>
  <div class="ask">1) Nếu chấm theo hướng dẫn chấm, lời giải này:</div>${choiceHTML(['Đủ điểm', 'Bị trừ điểm'])}
  <div id="more" hidden><div class="ask">2) Bấm vào <b>dòng</b> bị trừ điểm, hoặc vào khe <b>+</b> nếu thiếu hẳn một dòng.</div><div class="small" id="locmsg">Chưa chọn chỗ.</div><div class="ask">3) Lỗi đó thuộc loại nào?</div><div id="types">${choiceHTML(TBLIST)}</div></div>
  <div id="msg" class="small" aria-live="polite"></div><div class="row acts"><button class="btn pri" id="chk">Trả lời</button></div></div>`,
  );
  const card = app().querySelector('.card');
  const v1 = wireChoice(card.querySelector('.opts'), ['Đủ điểm', 'Bị trừ điểm']);
  const typ = wireChoice($('types'), TBLIST);
  let loc = null;
  card
    .querySelectorAll('.opts')[0]
    .querySelectorAll('.opt')
    .forEach((b) => b.addEventListener('click', () => ($('more').hidden = v1() !== 'Bị trừ điểm')));
  card.querySelectorAll('.paper button').forEach((b) => {
    b.onclick = () => {
      loc = b.dataset.p;
      card.querySelectorAll('.paper button').forEach((z) => z.classList.toggle('on', z === b));
      $('locmsg').textContent =
        loc[0] === 'G' ? 'Em chọn: thiếu một dòng ở khe này.' : `Em chọn: dòng ${+loc.slice(1) + 1}.`;
    };
  });
  CUR = { t: 'tb', it };
  const t0 = Date.now();
  $('chk').onclick = () => {
    const v = v1();
    if (!v) return ($('msg').textContent = 'Em chọn "Đủ điểm" hoặc "Bị trừ điểm" nhé.');
    const bad = v === 'Bị trừ điểm';
    const ty = typ();
    if (bad && (!loc || !ty)) return ($('msg').textContent = 'Em chọn chỗ bị trừ điểm và loại lỗi nhé.');
    const okV = bad === it.bad;
    const okL = !it.bad || (bad && it.loc.includes(loc));
    const okT = !it.bad || (bad && ty === TBLIST[it.type]);
    log({
      p: 'tb',
      k: u.k,
      id: it.id,
      a: { bad, loc, type: ty },
      ans: { bad: it.bad, loc: it.loc, type: it.bad ? TBLIST[it.type] : null },
      okV,
      okL,
      okT,
      ok: okV && okL && okT,
      e: okV && okL && okT ? [] : ['TB'],
      ms: Date.now() - t0,
    });
    next();
  };
}

// ---------- báo cáo ----------
function summary() {
  const L = S.logs;
  const kc = {};
  KC_PLAN.forEach((k) => {
    const l = L.filter((z) => z.p === 'kc' && z.k === k);
    const st = !l.length || l[0].skip ? 'unk' : l[0].ok ? 'ok' : l[1] && l[1].ok ? 'self' : 'help';
    const by = {};
    l.filter((z) => !z.ok && !z.skip && z.note).forEach((z) =>
      (z.e || []).forEach((c) => (by[c] = by[c] || z.note)),
    );
    kc[k] = {
      st,
      errs: [...new Set(Object.values(by))],
      ans: l.filter((z) => !z.ok && !z.skip).map((z) => z.a),
    };
  });
  const bai = {};
  Object.keys(BAI).forEach((k) => {
    const l = L.filter((z) => z.p === 'bai' && z.k === k);
    const ys = {};
    l.forEach((z) => {
      const y = (ys[z.y || '-'] = ys[z.y || '-'] || { diem: z.diem, skill: z.skill, tries: [], st: null });
      if (z.blocked) y.st = 'blocked';
      else if (z.skip) y.st = 'skip';
      else {
        y.tries.push(z);
        y.st = z.ok ? (z.try === 1 ? 'ok' : 'ok2') : z.try >= 2 ? 'no' : y.st || 'no';
      }
    });
    bai[k] = ys;
  });
  const tb = L.filter((z) => z.p === 'tb');
  return { kc, bai, tb };
}
const KST = {
  ok: ['Đúng ngay', 'ok'],
  self: ['Chưa chắc (sai 1, đúng 1)', 'mid'],
  help: ['Hổng (sai cả 2)', 'no'],
  unk: ['Chưa học / bỏ qua', 'unk'],
};
const YST = {
  ok: ['Đúng ngay', 'ok'],
  ok2: ['Đúng sau khi xem lại', 'mid'],
  no: ['Sai', 'no'],
  skip: ['Chưa làm được', 'unk'],
  blocked: ['Không làm (ý trước sai)', 'unk'],
};
const pt = (x) => String(+x.toFixed(2)).replace('.', ',');
function result() {
  const R = summary();
  const mins = Math.round((S.active || 0) / 60000);
  const order = KC_PLAN.slice().sort(
    (a, b) =>
      ({ help: 0, self: 1, unk: 2, ok: 3 })[R.kc[a].st] - { help: 0, self: 1, unk: 2, ok: 3 }[R.kc[b].st],
  );
  let got = 0,
    max = 0;
  Object.values(R.bai).forEach((ys) =>
    Object.values(ys).forEach((y) => ((max += y.diem || 0), (got += /^ok/.test(y.st) ? y.diem : 0))),
  );
  const tbOk = R.tb.filter((z) => z.ok).length;
  const code = btoa(
    unescape(
      encodeURIComponent(
        JSON.stringify({
          v: V,
          name: S.name,
          seed: S.seed,
          t0: S.t0,
          t1: S.t1,
          active: S.active,
          logs: S.logs,
        }),
      ),
    ),
  );
  // mảnh cần luyện, yếu nhất trước: Phần 1 hổng → chưa chắc, rồi các ý Phần 2 chưa đúng ngay
  const weak = [
    ...order.filter((k) => R.kc[k].st === 'help' || R.kc[k].st === 'self'),
    ...Object.values(R.bai).flatMap((ys) =>
      Object.values(ys)
        .filter((y) => y.skill && y.st !== 'ok' && y.st !== 'blocked')
        .map((y) => y.skill),
    ),
  ];
  const nst = (st) => KC_PLAN.filter((k) => R.kc[k].st === st).length;
  narrow(false);
  app().innerHTML = `<div class="phead"><div><div class="eyebrow">Bài chẩn đoán Toán 9 · Học kỳ I</div><h1>Kết quả bài chẩn đoán</h1></div><span class="sp"></span>${H.exit ? '' : `<button class="btn" id="h">${ICON('back', 18)}Về đầu</button>`}</div>
  <section class="welcome res"><div><p>${S.name ? esc(S.name) + ' · ' : ''}thời gian làm bài thật: <b>${mins} phút</b>.</p>
  <p>Phần 2 (bài kiểu đề): đúng <b>${pt(got)} / ${pt(max)} ý</b>. Phần 3: nhận ra đúng lỗi trình bày <b>${tbOk}/${R.tb.length}</b> lời giải.</p>
  <div class="pills" style="margin-top:12px"><span class="pill">Phần 1: <b>${nst('ok')}</b> đúng ngay</span><span class="pill"><b>${nst('self')}</b> chưa chắc</span><span class="pill"><b>${nst('help')}</b> hổng</span><span class="pill"><b>${nst('unk')}</b> chưa học</span></div></div>
  ${H.practice ? `<div class="cta"><button class="btn gold lg full" id="weak">${weak.length ? 'Luyện ngay phần yếu' : 'Vào tự luyện'}</button><p class="small">${weak.length ? 'Máy đã ghi độ chắc ban đầu cho từng dạng theo bài này, và gợi ý dạng em nên luyện trước.' : 'Máy đã ghi độ chắc ban đầu cho từng dạng theo bài này.'}</p></div>` : ''}</section>
  <div class="rgrid"><div>
  <div class="card"><h2>Phần 1 · Kiến thức</h2><div class="legend" style="margin-bottom:6px"><span><i class="dot ok"></i>đúng ngay</span><span><i class="dot mid"></i>chưa chắc</span><span><i class="dot no"></i>hổng</span><span><i class="dot unk"></i>chưa học</span></div>
  ${order
    .map((k) => {
      const r = R.kc[k];
      return `<div class="skill"><span class="dot ${KST[r.st][1]}"></span><div><b>${esc(NAME[k])}</b> · ${KST[r.st][0]}${r.ans.length ? `<div class="small mut">Em đã trả lời: ${r.ans.map(esc).join(' · ')}</div>` : ''}${r.errs.length ? `<div class="small mut">${r.errs.join('<br>')}</div>` : ''}</div></div>`;
    })
    .join('')}</div></div><div>
  <div class="card"><h2>Phần 2 · Bài kiểu đề</h2>${Object.entries(R.bai)
    .map(
      ([k, ys]) =>
        `<div class="skill"><div><b>${BAINAME[k]}</b>${Object.entries(ys)
          .map(
            ([lab, y]) =>
              `<div class="small"><span class="dot sm ${YST[y.st || 'skip'][1]}"></span>${lab !== '-' ? 'Ý ' + lab + ': ' : ''}${YST[y.st || 'skip'][0]}${y.tries.length && !/^ok/.test(y.st) ? ` · em trả lời: ${y.tries.map((z) => esc(z.a)).join(' rồi ')}${y.tries.some((z) => z.note) ? ' (' + esc(y.tries.find((z) => z.note).note) + ')' : ''}` : ''}</div>`,
          )
          .join('')}</div></div>`,
    )
    .join('')}</div>
  <div class="card"><h2>Phần 3 · Tìm lỗi trình bày</h2>${R.tb.map((z) => `<div class="small"><span class="dot sm ${z.ok ? 'ok' : z.okV ? 'mid' : 'no'}"></span>${z.ans.bad ? esc(z.ans.type) : 'Lời giải đủ điểm'}: ${z.ok ? 'em nhận ra đúng' : !z.okV ? (z.ans.bad ? 'em cho là đủ điểm' : 'em cho là bị trừ điểm') : !z.okL ? 'em thấy bị trừ nhưng chỉ sai chỗ' : 'em chỉ đúng chỗ nhưng sai loại lỗi'}</div>`).join('')}</div>
  ${
    H.synced
      ? ''
      : `<div class="card"><h2>Gửi kết quả cho chị</h2><p class="small mut">Bấm "Sao chép" rồi dán vào tin nhắn cho chị.</p><textarea id="code" class="code" readonly aria-label="Mã kết quả để gửi chị">${code}</textarea>
  <div class="row"><button class="btn pri" id="cp">Sao chép</button></div></div>`
  }
  </div></div>`;
  if ($('weak')) $('weak').onclick = () => H.practice(weak);
  if ($('cp'))
    $('cp').onclick = () => {
      $('code').select();
      const ok = () => ($('cp').textContent = 'Đã sao chép');
      try {
        navigator.clipboard.writeText(code).then(ok, () => {
          document.execCommand('copy');
          ok();
        });
      } catch {
        document.execCommand('copy');
        ok();
      }
    };
  if ($('h')) $('h').onclick = home;
}

// ---------- hình vẽ ----------
// Hình của ngân hàng câu (khuôn toan9/bank/chandoan/HINH.md): toạ độ thật → SVG. Chỉ hiện tên điểm và nhãn đề cho.
export function figPts(h) {
  const P = h.diem || {};
  const ks = Object.keys(P);
  if (!ks.length) return '';
  const xs = [],
    ys = [];
  const add = (x, y) => (xs.push(x), ys.push(y));
  ks.forEach((k) => add(...P[k]));
  const cen = (c) => (c.tam && P[c.tam]) || [0, 0];
  const rad = (c) =>
    c.r ?? (c.qua && P[c.qua] ? Math.hypot(P[c.qua][0] - cen(c)[0], P[c.qua][1] - cen(c)[1]) : 0);
  (h.duong_tron || []).forEach((c) => {
    const [x, y] = cen(c),
      r = rad(c);
    add(x - r, y - r);
    add(x + r, y + r);
  });
  // cung: chỉ bao phần cung thật sự vẽ (không cả đường tròn), để hình quạt không thừa khoảng trống
  (h.cung || []).forEach((c) => {
    const [x, y] = cen(c),
      r = rad(c),
      span = (((c.den - c.tu) % 360) + 360) % 360 || 360;
    for (let t = 0; t <= 24; t++) {
      const a = ((c.tu + (span * t) / 24) * Math.PI) / 180;
      add(x + r * Math.cos(a), y + r * Math.sin(a));
    }
    add(x, y);
  });
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys);
  const W = 380,
    H = 240,
    pad = 28;
  const sc = Math.min((W - 2 * pad) / (x1 - x0 || 1), (H - 2 * pad) / (y1 - y0 || 1));
  const ox = (W - sc * (x1 - x0)) / 2,
    oy = (H - sc * (y1 - y0)) / 2;
  const X = (x) => ox + (x - x0) * sc,
    Y = (y) => H - oy - (y - y0) * sc;
  const pt = (k) => [X(P[k][0]), Y(P[k][1])];
  const ln = (a, b, c = '') =>
    P[a] && P[b]
      ? `<line x1="${pt(a)[0]}" y1="${pt(a)[1]}" x2="${pt(b)[0]}" y2="${pt(b)[1]}" class="${c}"/>`
      : '';
  let g = '';
  (h.duong_tron || []).forEach((c) => {
    const [x, y] = cen(c);
    g += `<circle cx="${X(x)}" cy="${Y(y)}" r="${rad(c) * sc}" class="thin" fill="none"/>`;
  });
  (h.cung || []).forEach((c) => {
    const [x, y] = cen(c),
      r = rad(c) * sc;
    const q = (a) => [X(x) + r * Math.cos((a * Math.PI) / 180), Y(y) - r * Math.sin((a * Math.PI) / 180)];
    const [ax, ay] = q(c.tu),
      [bx, by] = q(c.den);
    const big = (((c.den - c.tu) % 360) + 360) % 360 > 180 ? 1 : 0;
    g += c.to
      ? `<path d="M${X(x)} ${Y(y)} L${ax} ${ay} A${r} ${r} 0 ${big} 0 ${bx} ${by} Z" class="fill"/>`
      : `<path d="M${ax} ${ay} A${r} ${r} 0 ${big} 0 ${bx} ${by}" class="thin" fill="none"/>`;
  });
  (h.doan || []).forEach(([a, b]) => (g += ln(a, b)));
  (h.net_dut || []).forEach(([a, b]) => (g += ln(a, b, 'dash')));
  const unit = (a, b) => {
    const [ax, ay] = pt(a),
      [bx, by] = pt(b);
    const d = Math.hypot(bx - ax, by - ay) || 1;
    return [(bx - ax) / d, (by - ay) / d];
  };
  (h.vuong || []).forEach((v) => {
    const o = typeof v === 'string' ? null : v;
    if (!o || !P[o.dinh] || !P[o.tu] || !P[o.den]) return;
    const [x, y] = pt(o.dinh),
      u = unit(o.dinh, o.tu),
      w = unit(o.dinh, o.den),
      s = 10;
    g += `<path d="M${x + u[0] * s} ${y + u[1] * s} L${x + (u[0] + w[0]) * s} ${y + (u[1] + w[1]) * s} L${x + w[0] * s} ${y + w[1] * s}" class="thin" fill="none"/>`;
  });
  (h.goc || []).forEach((o) => {
    if (!P[o.dinh] || !P[o.tu] || !P[o.den]) return;
    const [x, y] = pt(o.dinh),
      u = unit(o.dinh, o.tu),
      w = unit(o.dinh, o.den),
      r = 22;
    const cross = u[0] * w[1] - u[1] * w[0];
    g += `<path d="M${x + u[0] * r} ${y + u[1] * r} A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${x + w[0] * r} ${y + w[1] * r}" class="thin" fill="none"/>`;
    if (o.text) {
      const m = [u[0] + w[0], u[1] + w[1]],
        d = Math.hypot(...m) || 1;
      g += `<text x="${x + (m[0] / d) * (r + 14)}" y="${y + (m[1] / d) * (r + 14) + 4}" text-anchor="middle" class="lab">${esc(o.text)}</text>`;
    }
  });
  const cx = X((x0 + x1) / 2),
    cy = Y((y0 + y1) / 2);
  const hide = new Set(h.an_ten || []);
  let bx0 = 0,
    bx1 = W; // bề ngang thật của hình kể cả chữ nhãn (nới viewBox khi chữ vượt khung)
  // lớp 6 (16/12): điểm phụ của đường bấm chọn (u_…, v_…) không hiện tên; lưới ô vuông; đường/điểm bấm chọn có nhãn
  (h.chon || []).forEach((c) => (c.duong || []).forEach((k) => hide.add(k)));
  if (h.luoi && h.luoi.tu && h.luoi.den) {
    const [gx0, gy0] = h.luoi.tu,
      [gx1, gy1] = h.luoi.den,
      st = h.luoi.buoc || 1;
    let gl = '';
    for (let x = gx0; x <= gx1 + 1e-9; x += st)
      gl += `<line x1="${X(x)}" y1="${Y(gy0)}" x2="${X(x)}" y2="${Y(gy1)}" class="grid"/>`;
    for (let y = gy0; y <= gy1 + 1e-9; y += st)
      gl += `<line x1="${X(gx0)}" y1="${Y(y)}" x2="${X(gx1)}" y2="${Y(y)}" class="grid"/>`;
    g = gl + g;
  }
  (h.chon || []).forEach((c) => {
    if (c.duong && P[c.duong[0]] && P[c.duong[1]]) {
      g += ln(c.duong[0], c.duong[1], 'pickl');
      const at = P[c.nhan_tai || c.duong[1]] ? pt(c.nhan_tai || c.duong[1]) : pt(c.duong[1]);
      g += `<text x="${at[0] + 8}" y="${at[1] - 6}" class="pickt">${esc(c.id)}</text>`;
    } else if (c.diem && P[c.diem]) {
      const [x, y] = pt(c.diem);
      g += `<circle cx="${x}" cy="${y}" r="5" class="pickp"/>`;
    }
  });
  // tên điểm: đặt về phía không có đoạn thẳng nào đi ra từ điểm đó (tránh đè lên hình và nhãn góc)
  const segs = [...(h.doan || []), ...(h.net_dut || [])];
  ks.filter((k) => !hide.has(k)).forEach((k) => {
    const [x, y] = pt(k);
    let sx = 0,
      sy = 0;
    segs.forEach(([a, b]) => {
      const o = a === k ? b : b === k ? a : null;
      if (o && P[o]) {
        const u = unit(k, o);
        sx += u[0];
        sy += u[1];
      }
    });
    (h.goc || []).forEach((o) => {
      if (o.dinh === k && P[o.tu] && P[o.den]) {
        const u = unit(k, o.tu),
          w = unit(k, o.den);
        sx += 2 * (u[0] + w[0]);
        sy += 2 * (u[1] + w[1]);
      }
    });
    let dx = -sx,
      dy = -sy;
    // điểm ở giao các đường (tâm hình chữ nhật, giao hai đường chéo): các hướng triệt tiêu nhau → chọn trong 8 hướng
    // hướng xa mọi đoạn đi ra nhất (trước 16/12 đặt chéo lên trên-phải, đúng hướng đường chéo nên tên đè lên nét)
    const dirs = [];
    segs.forEach(([a, b]) => {
      const o = a === k ? b : b === k ? a : null;
      if (o && P[o]) dirs.push(unit(k, o));
    });
    if (Math.hypot(dx, dy) < 0.3 && dirs.length >= 2) {
      let best = null,
        bd = -2;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8,
          c = [Math.cos(a), Math.sin(a)];
        const m = Math.min(...dirs.map((u) => 1 - (u[0] * c[0] + u[1] * c[1])));
        if (m > bd + 1e-9) {
          bd = m;
          best = c;
        }
      }
      [dx, dy] = best;
    }
    if (Math.hypot(dx, dy) < 0.3) {
      dx = x - cx;
      dy = y - cy;
      // điểm nằm ngay giữa hình (ví dụ tâm), không có đoạn nào đi ra: đặt tên chéo lên trên-phải, không đè lên điểm.
      // Phép kiểm < 8 (pixel) chỉ dùng ở nhánh này: dx, dy ở trên là tổng vector đơn vị (gần như luôn < 8), đặt ngoài
      // nhánh thì mọi tên điểm đều bị đẩy lên trên-phải (lỗi 16/12, agent soạn đề D2 phát hiện).
      if (Math.hypot(dx, dy) < 8) {
        dx = 1;
        dy = -1;
      }
    }
    const d = Math.hypot(dx, dy) || 1;
    g += `<text x="${x + (dx / d) * 13}" y="${y + (dy / d) * 13 + 4}" text-anchor="middle">${esc(k)}</text>`;
  });
  (h.nhan || []).forEach((n) => {
    let x, y;
    if (n.giua && P[n.giua[0]] && P[n.giua[1]]) {
      const [ax, ay] = pt(n.giua[0]),
        [bx, by] = pt(n.giua[1]);
      const mx = (ax + bx) / 2,
        my = (ay + by) / 2;
      let nx = -(by - ay),
        ny = bx - ax;
      const d = Math.hypot(nx, ny) || 1;
      if ((mx - cx) * nx + (my - cy) * ny < 0) {
        nx = -nx;
        ny = -ny;
      }
      const off = Math.hypot(bx - ax, by - ay) < 40 ? 26 : 14; // đoạn ngắn: đặt nhãn xa hơn cho khỏi đè tên điểm
      const ux = nx / d,
        uy = ny / d;
      // 16/12: nhãn căn giữa tại điểm lệch 14 px thì với cạnh đứng nửa chữ đè lên nét ("|0 m"). Lệch ngang là chủ
      // yếu → neo đầu chữ (start/end) cách cạnh 8 px; lệch dọc → căn giữa, chữ nằm hẳn trên hoặc dưới cạnh.
      if (Math.abs(ux) > 0.6) {
        const tx = mx + ux * 8,
          tw = String(n.text).length * 8.2;
        // chữ neo ra ngoài có thể vượt khung: nới khung (viewBox) theo bề ngang ước của chữ (16/12: "4 m" bị cắt "4 r")
        if (ux > 0) bx1 = Math.max(bx1, tx + tw + 4);
        else bx0 = Math.min(bx0, tx - tw - 4);
        g += `<text x="${tx}" y="${my + uy * 8 + 4}" text-anchor="${ux > 0 ? 'start' : 'end'}" class="lab">${esc(n.text)}</text>`;
        return;
      }
      x = mx + ux * off;
      y = my + uy * off + (uy < 0 ? 0 : 8);
    } else if (n.diem && P[n.diem]) {
      [x, y] = pt(n.diem);
      // điểm ẩn tên = nhãn của một vùng ("Trồng hoa"): đặt chữ đúng giữa điểm (trước 16/12 dời lên 14 px nên chạm
      // nét phía trên); điểm có tên hiện: nhãn lên trên điểm như cũ
      y += hide.has(n.diem) ? 4 : -14;
    } else return;
    const hw = (String(n.text).length * 8.2) / 2 + 4;
    bx0 = Math.min(bx0, x - hw);
    bx1 = Math.max(bx1, x + hw);
    g += `<text x="${x}" y="${y}" text-anchor="middle" class="lab">${esc(n.text)}</text>`;
  });
  return `<svg class="fig" viewBox="${bx0} 0 ${bx1 - bx0} ${H}" role="img">${g}</svg>`;
}

export function fig(f) {
  if (!f || typeof f === 'string') return ''; // mô tả bằng chữ: chưa vẽ được, không hiện cho em
  // nhiều hình nhỏ để chọn (Hình 1, Hình 2…): mỗi hình một ô riêng, tỉ lệ riêng, tên ở dưới (lớp 6, 16/12)
  if (Array.isArray(f.cac_hinh))
    return `<div class="figrow">${f.cac_hinh.map((h) => `<figure class="figcell">${figPts(h)}<figcaption>${esc(h.ten || '')}</figcaption></figure>`).join('')}</div>`;
  if (f.diem) return figPts(f);
  const W = 360,
    H = 200;
  const svg = (inner) => `<svg class="fig" viewBox="0 0 ${W} ${H}" role="img">${inner}</svg>`;
  const T = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const L = (x1, y1, x2, y2, c = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
  const right = (x, y, dx, dy) =>
    `<path d="M${x + dx} ${y} L${x + dx} ${y + dy} L${x} ${y + dy}" class="thin"/>`;
  const arc = (x, y, r, a0, a1) => {
    const p = (a) => [x + r * Math.cos((a * Math.PI) / 180), y - r * Math.sin((a * Math.PI) / 180)];
    const [x0, y0] = p(a0),
      [x1, y1] = p(a1);
    return `<path d="M${x0} ${y0} A${r} ${r} 0 0 0 ${x1} ${y1}" class="thin"/>`;
  };
  if (f.t === 'rt') {
    // A vuông góc ở dưới trái, B trên, C phải
    const A = [70, 170],
      B = [70, 40],
      C = [300, 170];
    return svg(
      `${L(...A, ...B)}${L(...A, ...C)}${L(...B, ...C)}${right(70, 170, 12, -12)}${T(58, 182, 'A')}${T(58, 40, 'B')}${T(312, 182, 'C')}${T(52, 110, f.AB ?? '', 'end')}${T(185, 192, f.AC ?? '')}${T(198, 96, f.BC ?? '', 'start')}`,
    );
  }
  if (f.t === 'tree' || f.t === 'flag') {
    const gx0 = 30,
      gy = 170,
      tx = 300;
    const eye = f.H0 ? 30 : 0;
    const top = 40;
    const ox = f.t === 'flag' ? 60 : 60;
    const ey = gy - eye;
    return svg(
      `${L(gx0, gy, 340, gy)}${L(tx, gy, tx, top, 'thick')}${L(ox, ey, tx, top, 'dash')}${eye ? L(ox, gy, ox, ey, 'thick') + L(ox, ey, tx, ey, 'thin') + T(ox - 6, gy - eye / 2 + 4, String(f.H0).replace('.', ',') + ' m', 'end') : ''}${right(tx, eye ? ey : gy, -12, -12)}${arc(ox, ey, 26, 0, Math.atan((ey - top) / (tx - ox)) * (180 / Math.PI))}${T(ox + 36, ey - 6, 'α', 'start')}${T((ox + tx) / 2, gy + 18, f.t === 'flag' ? 'bóng ' + f.s + ' m' : f.d + ' m')}${T(tx + 8, (top + gy) / 2, f.t === 'flag' ? (f.h === '?' ? '?' : f.h + ' m') : '?', 'start')}`,
    );
  }
  if (f.t === 'depress') {
    // đài quan sát bên trái, thuyền bên phải; góc hạ đo từ phương nằm ngang ở đỉnh đài
    const bx = 60,
      gy = 170,
      ty = 45,
      sx = 310;
    return svg(
      `${L(30, gy, 340, gy, 'thin')}${L(bx, gy, bx, ty, 'thick')}${L(bx, ty, 330, ty, 'dash')}${L(bx, ty, sx, gy - 6)}${right(bx, gy, 12, -12)}<path d="M${sx - 16} ${gy - 6} L${sx + 16} ${gy - 6} L${sx + 10} ${gy + 2} L${sx - 10} ${gy + 2} Z" class="thin"/>${arc(bx, ty, 40, -26, 0)}${T(bx + 46, ty + 16, 'α', 'start')}${T(bx - 8, (ty + gy) / 2, f.h + ' m', 'end')}${T((bx + sx) / 2, gy + 18, '?')}`,
    );
  }
  if (f.t === 'rtalt') {
    const A = [90, 40],
      B = [40, 170],
      C = [320, 170];
    const t =
      ((A[0] - B[0]) * (C[0] - B[0]) + (A[1] - B[1]) * (C[1] - B[1])) /
      ((C[0] - B[0]) ** 2 + (C[1] - B[1]) ** 2);
    const Hh = [B[0] + t * (C[0] - B[0]), B[1] + t * (C[1] - B[1])];
    return svg(
      `${L(...A, ...B)}${L(...A, ...C)}${L(...B, ...C)}${L(...A, ...Hh, 'thin')}${right(Hh[0], Hh[1], 10, -10)}${T(A[0], A[1] - 8, 'A')}${T(B[0] - 10, B[1] + 6, 'B')}${T(C[0] + 10, C[1] + 6, 'C')}${T(Hh[0], Hh[1] + 16, 'H')}`,
    );
  }
  if (f.t === 'semi') {
    const O = [180, 165],
      R = 130,
      A = [O[0] - R, O[1]],
      B = [O[0] + R, O[1]];
    const th = (125 * Math.PI) / 180,
      C = [O[0] + R * Math.cos(th), O[1] - R * Math.sin(th)],
      Hh = [C[0], O[1]];
    return svg(
      `<path d="M${A[0]} ${A[1]} A${R} ${R} 0 0 1 ${B[0]} ${B[1]}" class="thin"/>${L(...A, ...B)}${L(...A, ...C)}${L(...B, ...C)}${L(...C, ...Hh, 'thin')}${right(Hh[0], Hh[1], 10, -10)}${T(A[0] - 10, A[1] + 6, 'A')}${T(B[0] + 10, B[1] + 6, 'B')}${T(C[0] - 4, C[1] - 8, 'C')}${T(Hh[0], Hh[1] + 16, 'H')}${T(O[0], O[1] + 16, 'O')}<circle cx="${O[0]}" cy="${O[1]}" r="2.5"/>`,
    );
  }
  if (f.t === 'alt2') {
    const A = [150, 30],
      B = [40, 175],
      C = [320, 175];
    const foot = (P, U, V) => {
      const t =
        ((P[0] - U[0]) * (V[0] - U[0]) + (P[1] - U[1]) * (V[1] - U[1])) /
        ((V[0] - U[0]) ** 2 + (V[1] - U[1]) ** 2);
      return [U[0] + t * (V[0] - U[0]), U[1] + t * (V[1] - U[1])];
    };
    const D = foot(B, A, C),
      E = foot(C, A, B);
    return svg(
      `${L(...A, ...B)}${L(...A, ...C)}${L(...B, ...C)}${L(...B, ...D, 'thin')}${L(...C, ...E, 'thin')}${T(A[0], A[1] - 8, 'A')}${T(B[0] - 10, B[1] + 6, 'B')}${T(C[0] + 10, C[1] + 6, 'C')}${T(D[0] + 10, D[1] - 2, 'D')}${T(E[0] - 12, E[1] - 2, 'E')}`,
    );
  }
  if (f.t === 'ladder') {
    const wx = 300,
      gy = 175,
      fx = 170,
      ty = 35;
    return svg(
      f.slide
        ? `${L(40, gy, 330, gy)}${L(wx, gy, wx, ty, 'thick')}${L(fx, gy, wx, ty, 'thick')}${right(wx, gy, -12, -12)}${arc(fx, gy, 26, 0, 47)}${T(fx + 32, gy - 8, '?', 'start')}${T(220, 95, String(f.L).replace('.', ',') + ' m', 'end')}${T(wx + 8, 110, String(f.h).replace('.', ',') + ' m', 'start')}`
        : `${L(40, gy, 330, gy)}${L(wx, gy, wx, 20, 'thick')}${L(fx, gy, wx, ty, 'thick')}${right(wx, gy, -12, -12)}${arc(fx, gy, 26, 0, 47)}${T(fx + 32, gy - 8, 'α', 'start')}${T(220, 95, String(f.L).replace('.', ',') + ' m', 'end')}${T(f.up ? wx + 8 : (fx + wx) / 2, f.up ? 110 : gy + 18, '?', f.up ? 'start' : 'middle')}`,
    );
  }
  if (f.t === 'kite') {
    const hx = 60,
      gy = 175,
      kx = 290,
      ky = 40;
    return svg(
      `${L(30, gy, 340, gy)}${L(hx, gy, kx, ky, 'thick')}${L(kx, ky, kx, gy, 'dash')}${right(kx, gy, -12, -12)}<path d="M${kx} ${ky - 14} L${kx + 12} ${ky} L${kx} ${ky + 14} L${kx - 12} ${ky} Z" class="thin"/>${arc(hx, gy, 28, 0, 30)}${T(hx + 34, gy - 8, 'α', 'start')}${T(160, 100, f.L + ' m', 'end')}${T(kx + 8, 115, '?', 'start')}`,
    );
  }
  if (f.t === 'tan2') {
    const O = [120, 100],
      R = 62,
      A = [320, 100];
    const d = A[0] - O[0],
      th = Math.acos(R / d);
    const Bp = [O[0] + R * Math.cos(th), O[1] - R * Math.sin(th)],
      Cp = [O[0] + R * Math.cos(th), O[1] + R * Math.sin(th)],
      Hp = [O[0] + (R * R) / d, O[1]];
    return svg(
      `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" class="thin"/>${L(...A, ...Bp)}${L(...A, ...Cp)}${L(...O, ...A)}${L(...O, ...Bp, 'thin')}${L(...O, ...Cp, 'thin')}${L(...Bp, ...Cp, 'thin')}${T(O[0] - 10, O[1] + 4, 'O')}${T(A[0] + 10, A[1] + 4, 'A')}${T(Bp[0], Bp[1] - 8, 'B')}${T(Cp[0], Cp[1] + 16, 'C')}${T(Hp[0] + 10, Hp[1] - 6, 'H')}<circle cx="${O[0]}" cy="${O[1]}" r="2.5"/>`,
    );
  }
  return '';
}

window.__t9 = {
  get S() {
    return S;
  },
  get cur() {
    return CUR;
  },
  summary,
};

/**
 * Theo dõi chuyển sang ứng dụng khác (blur/focus khi tab vẫn mở) và dán (paste) vào ô nhập liệu.
 * Đợi 80ms sau blur rồi mới ghi để phân biệt chuyển tab (visibilitychange: hidden) với chuyển sang app khác.
 */
export function watchFocusAndPaste(hasUser, emit) {
  let blurAt = 0;
  let blurTimer = null;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && blurTimer) {
      clearTimeout(blurTimer);
      blurTimer = null;
      blurAt = 0;
    }
  });
  window.addEventListener('blur', () => {
    if (!hasUser() || document.hidden || blurTimer) return;
    const at = Date.now();
    blurTimer = setTimeout(() => {
      blurTimer = null;
      if (hasUser() && !document.hidden) {
        blurAt = at;
        emit('blur', {});
      }
    }, 80);
  });
  window.addEventListener('focus', () => {
    if (blurTimer) {
      clearTimeout(blurTimer);
      blurTimer = null;
    }
    if (blurAt && hasUser()) emit('focus', { away: Date.now() - blurAt });
    blurAt = 0;
  });
  document.addEventListener(
    'paste',
    (e) => {
      const t = e.target;
      if (!hasUser() || !t || t.tagName !== 'INPUT') return;
      emit('paste', { len: ((e.clipboardData && e.clipboardData.getData('text')) || '').length });
    },
    true,
  );
}

export const deviceInfo = () => ({
  ua: navigator.userAgent.slice(0, 160),
  w: window.screen?.width,
  h: window.screen?.height,
  vw: window.innerWidth,
  vh: window.innerHeight,
  lang: navigator.language,
});
