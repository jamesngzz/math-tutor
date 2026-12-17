// Bài chẩn đoán Toán 6 HK1 (câu chị đã duyệt ở toan6/bank/chandoan). Theo đúng luật bài chẩn đoán lớp 9:
// - Phần 1: mỗi mảnh một câu (chọn ngẫu nhiên trong vị trí). Sai thì hỏi thêm một câu khác cùng mảnh; câu hỏi lại
//   không làm tăng tổng số câu hiển thị (D-001: trong bài không báo đúng sai, kể cả gián tiếp).
// - Phần 2: 4 bài kiểu đề, mỗi bài nhiều ý; sai lần đầu "xem lại" (D-014), ý đã làm chỉ hiện "Đã ghi lại.".
// - Phần 3: mỗi loại lỗi trình bày một lời giải + một lời giải đủ điểm.
// - Không dùng máy tính cầm tay (chị chốt). Tạm dừng / làm tiếp; host (main6.js) lưu lên máy chủ.
// Dùng lại của web Toán 9: icon, hình vẽ (fig: cac_hinh, luoi, chon), khung màn làm bài, CSS.
import { mkRng } from '../../../toan9/generators/core.js';
import {
  ICON,
  esc,
  strip,
  rich,
  fig,
  choiceHTML,
  wireChoice,
  diagProgress,
} from '../../../toan9/web/src/diag.js';
import {
  item6,
  pickPlan6,
  retryId6,
  gradeY6,
  solution,
  KC_SLOTS,
  BAI_SLOTS,
  TBLIST6,
  NONE,
} from './bank6.js';
import { MANH6 } from './bank6data.js';

export const V6 = 't6-diag-2026-12-16';
export { diagProgress };
const $ = (id) => document.getElementById(id);
const app = () => $('app');
const narrow = (n) => {
  app().dataset.w = n ? 'n' : '';
  if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
};

let S = null;
let H = null;
let CUR = null; // câu đang hiện (cho kiểm thử tự động)
const save = () => H.save(S);

// Nút "Tạm dừng" ở đầu mỗi câu: bài đã lưu sau mỗi câu, chỉ lưu thêm thời gian làm bài rồi về trang chủ.
document.addEventListener('click', (e) => {
  if (!H || !S || !e.target || !e.target.closest || !e.target.closest('#pause')) return;
  tick();
  save();
  U0 = null; // làm tiếp thì đếm lại thời gian câu này từ đầu (không tính lúc tạm dừng)
  H.exit();
});
// Bấm tab khi đang làm bài: lưu thời gian làm bài trước khi rời màn (pha capture, trước khi tab vẽ màn mới).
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
// Thời gian làm thật của từng câu (cho luật thưởng lượt quay ≥ 4 giây): từ lúc câu hiện tới lúc xong, trừ lúc rời tab.
// Tạm dừng thì về trang chủ; làm tiếp thì câu hiện lại và đếm lại từ đầu (không tính lúc tạm dừng).
let HID = 0,
  hidAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') hidAt = Date.now();
  else if (hidAt) {
    HID += Date.now() - hidAt;
    hidAt = 0;
  }
});
export const hidNow = () => HID + (hidAt ? Date.now() - hidAt : 0);
let U0 = null; // { pos, t, hid } của câu đang hiện

// host = { load(), save(D), code, exit(), onLog?(o), onDone?(summary), onStart?(), onUnit?({ ms, retry }) }
// mode: 'intro' (giới thiệu bài) | 'go' (làm tiếp ngay) | 'result'
export function diag6Mount(host, mode = 'intro') {
  H = host;
  U0 = null;
  S = H.load();
  if (S && S.plan && !S.done && S.v !== V6) S = null; // bài dở của phiên bản cũ: làm bài mới
  if (mode === 'result' && S && S.done) return result();
  if (mode === 'go' && S && S.plan && !S.done) return step();
  intro();
}

// ---------- kế hoạch ----------
function newPlan(seed) {
  const rng = mkRng(seed);
  const s = () => Math.floor(rng() * 1e9);
  const P = pickPlan6(rng);
  const plan = KC_SLOTS.map((k) => ({ t: 'kc', k, id: P.kc[k], att: 0, seed: s() }));
  BAI_SLOTS.forEach((k) => plan.push({ t: 'bai', k, id: P.bai[k], seed: s() }));
  P.tb.forEach((id) => plan.push({ t: 'tb', k: id.replace(/-\d+$/, ''), id, seed: s() }));
  return plan;
}
const prg = () => diagProgress(S);
const PART = { kc: 'Phần 1 · Kiến thức', bai: 'Phần 2 · Bài kiểu đề', tb: 'Phần 3 · Tìm lỗi trình bày' };
let SIDE = '';
const frame = (head, card) => `${head}<div class="work"><div class="wmain">${card}</div>${SIDE}</div>`;

// ---------- giới thiệu bài ----------
export const PARTS6 = [
  ['book', 'Kiến thức', 'Các câu ngắn về số tự nhiên, chia hết, số nguyên, hình và đối xứng.'],
  [
    'note',
    'Bài kiểu đề',
    '4 bài giống đề cuối học kỳ I của Hà Nội. Em làm ra nháp rồi nhập kết quả từng ý. Sai thì được xem lại một lần.',
  ],
  ['search', 'Tìm lỗi trình bày', 'Đọc lời giải của một bạn, xem có bị trừ điểm không và vì sao.'],
];
function intro() {
  const has = S && S.plan && !S.done;
  narrow(true);
  const P = has ? prg() : { done: 0, total: 1 };
  const pg = has ? Math.round((P.done / P.total) * 100) : 0;
  const btn = has
    ? `<button class="btn pri lg" id="go">Làm tiếp (${P.done}/${P.total}) ${ICON('next')}</button>`
    : S && S.done
      ? `<button class="btn pri lg" id="res">Xem kết quả ${ICON('next')}</button>`
      : `<button class="btn pri lg" id="new">Bắt đầu ${ICON('next')}</button>`;
  const part = ([ic, t, d], i) =>
    `<li><span class="tile" aria-hidden="true">${ICON(ic, 22)}</span><div><div class="eyebrow">Phần ${i + 1}</div><b>${t}</b><p class="small mut">${d}</p></div></li>`;
  app().innerHTML = `<div class="phead"><div><div class="eyebrow">Toán 6 · Học kỳ I</div><h1>Bài chẩn đoán Toán 6 · Học kỳ I</h1></div></div>
  <div class="work"><div class="wmain"><section class="card onb">
  <p class="lead">Bài này giúp chị biết em đang chắc phần nào, hổng phần nào trước bài kiểm tra cuối kỳ I.</p>
  <ol class="feat">${PARTS6.map(part).join('')}</ol>
  <p class="notice">${ICON('alert', 18)} <b>Không dùng máy tính cầm tay.</b> Em tính ra giấy nháp.</p>
  <div class="cta-box">${has ? `<div class="meter"><div class="lab"><span>Em đã làm</span><b>${P.done}/${P.total} câu</b></div><div class="bar" role="progressbar" aria-label="Tiến độ bài chẩn đoán" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pg}"><i style="width:${pg}%"></i></div></div>` : ''}
  <div class="row">${btn}</div></div></section></div>
  <aside class="wside"><section class="card side"><h3>Trước khi làm</h3><ul class="facts">
  <li>${ICON('clock')}<span><b>Khoảng 40 phút</b><span class="small mut">Làm một lần, ở chỗ yên tĩnh.</span></span></li>
  <li>${ICON('note')}<span><b>Giấy nháp, bút chì</b><span class="small mut">Không dùng máy tính cầm tay.</span></span></li>
  <li>${ICON('help')}<span><b>Chưa học thì đừng đoán</b><span class="small mut">Bấm "Em chưa học phần này".</span></span></li>
  <li>${ICON('pause')}<span><b>Tạm dừng được</b><span class="small mut">Mệt thì bấm Tạm dừng: bài đã lưu, lúc khác làm tiếp.</span></span></li></ul></section></aside></div>`;
  if ($('go')) $('go').onclick = step;
  if ($('res')) $('res').onclick = result;
  if ($('new'))
    $('new').onclick = () => {
      const seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
      S = { v: V6, seed, plan: newPlan(seed), pos: 0, logs: [], t0: Date.now(), active: 0 };
      lastAct = Date.now();
      save();
      if (H.onStart) H.onStart();
      step();
    };
}

function step() {
  tick();
  if (S.pos >= S.plan.length) {
    S.done = true;
    S.t1 = Date.now();
    save();
    if (H.onDone) H.onDone(summary6());
    return result();
  }
  const u = S.plan[S.pos];
  if (!U0 || U0.pos !== S.pos || U0.u !== u) U0 = { pos: S.pos, u, t: Date.now(), hid: hidNow() };
  const P = prg();
  const no = P.done + (u.att ? 0 : 1);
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
  <section class="card side"><h3>Nhớ nhé</h3><ul class="facts"><li>${ICON('note')}<span class="small">Làm ra giấy nháp rồi nhập kết quả. Không dùng máy tính cầm tay.</span></li><li>${ICON('help')}<span class="small">Chưa học hoặc chưa làm được thì bấm nút bỏ qua, đừng đoán.</span></li><li>${ICON('shield')}<span class="small">Bài tự lưu sau mỗi câu. Mệt thì bấm Tạm dừng.</span></li></ul></section></aside>`;
  if (u.t === 'kc') return kcUnit(u, head);
  if (u.t === 'bai') return baiUnit(u, head);
  return tbUnit(u, head);
}
// host.onUnit({ ms, retry }): một câu vừa xong (không kèm đúng/sai, D-001). retry = câu hỏi lại cùng mảnh.
const next = () => {
  const u = S.plan[S.pos];
  if (U0 && U0.u === u && H.onUnit) H.onUnit({ ms: Date.now() - U0.t - (hidNow() - U0.hid), retry: !!u.att });
  U0 = null;
  S.pos++;
  save();
  step();
};
const log = (o) => {
  S.logs.push({ ...o, t: Date.now() });
  save();
  if (H.onLog) H.onLog(o);
};

// ---------- ô nhập của một ý ----------
export const ANS_HELP6 =
  'Có thể gõ: một số (−3, 2/3) · nhiều số cách nhau bởi dấu ; hoặc dấu phẩy (2; 5; 8) · lũy thừa bằng dấu ^ (5^12) · biểu thức sau khi bỏ ngoặc (10 − 4 + 7). Không cần gõ đơn vị.';
const KEYS6 = ['−', ';', '^', '/'];
// Giống nhau ở MỌI ô trả lời (A10): ô nhập + "?" + một hàng ký hiệu + nút "Không có giá trị nào".
// Dùng chung cho luyện đề (de6.js): yInputHTML6, yReader6, yShown6, yMsg6.
const ansHTML6 = () =>
  `<div class="ansbox"><div class="arow"><input class="inp wide" id="i0" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Đáp án của em" aria-label="Đáp án của em"><button class="btn sm ahelpb" type="button" aria-expanded="false" aria-label="Cách gõ đáp án" title="Cách gõ đáp án">?</button></div><div class="atools"><div class="fix keys" role="group" aria-label="Ký hiệu">${KEYS6.map((k) => `<button class="btn sm key" type="button" data-k="${k}">${k}</button>`).join('')}</div><div class="fix chips"><button class="chip tog" type="button" data-b="${NONE}" aria-pressed="false">Không có giá trị nào</button></div></div><div class="ahelp small" hidden>${ANS_HELP6}</div></div>`;
function wireAns6(root) {
  let btn = null;
  const inp = root.querySelector('#i0');
  root.querySelectorAll('.key').forEach((b) => {
    b.onclick = () => {
      if (inp.disabled) return;
      const k = b.dataset.k;
      const st = inp.selectionStart ?? inp.value.length;
      inp.value = inp.value.slice(0, st) + k + inp.value.slice(inp.selectionEnd ?? st);
      inp.focus();
      inp.selectionStart = inp.selectionEnd = st + k.length;
    };
  });
  root.querySelector('.ahelpb').onclick = (e) => {
    const b = e.currentTarget;
    const h = root.querySelector('.ahelp');
    h.hidden = !h.hidden;
    b.setAttribute('aria-expanded', String(!h.hidden));
    b.classList.toggle('on', !h.hidden);
  };
  root.querySelectorAll('.tog').forEach((b) => {
    b.onclick = () => {
      btn = btn === b.dataset.b ? null : b.dataset.b;
      root.querySelectorAll('.tog').forEach((z) => {
        z.classList.toggle('on', z.dataset.b === btn);
        z.setAttribute('aria-pressed', String(z.dataset.b === btn));
      });
      inp.disabled = !!btn;
      if (btn) inp.value = '';
    };
  });
  return () => (btn ? { btn } : { raw: inp.value });
}
const optHTML = (y, multi) =>
  `<div class="opts${multi ? ' multi' : ''}" ${multi ? 'role="group"' : ''}>${y.opts.map((o, i) => `<button class="opt" type="button" data-i="${i}" data-k="${esc(o.k)}"${multi ? ' aria-pressed="false"' : ''}>${multi ? '<span class="cb" aria-hidden="true"></span>' : ''}<span>${rich(o.t)}</span></button>`).join('')}</div>`;
function wireOne(root, y) {
  let pick = null;
  root.querySelectorAll('.opt').forEach((b) => {
    b.onclick = () => {
      root.querySelectorAll('.opt').forEach((z) => z.classList.remove('on'));
      b.classList.add('on');
      pick = y.opts[+b.dataset.i].k;
    };
  });
  return () => pick;
}
function wireMulti(root, y) {
  const sel = new Set();
  root.querySelectorAll('.opt').forEach((b) => {
    b.onclick = () => {
      const k = y.opts[+b.dataset.i].k;
      if (sel.has(k)) sel.delete(k);
      else sel.add(k);
      b.classList.toggle('on', sel.has(k));
      b.setAttribute('aria-pressed', String(sel.has(k)));
    };
  });
  return () => y.opts.map((o) => o.k).filter((k) => sel.has(k));
}
// Bấm chọn trên hình: đường/điểm trong hinh.chon bấm được (bấm thì tô), kèm một hàng nút cùng tên để dùng bàn phím.
// Phương án không có trên hình ("Không có đường nào", "Hình không có tâm đối xứng") chọn riêng, bỏ các chọn khác.
const pickHTML = (y) =>
  `<div class="pkrow" role="group" aria-label="Chọn trên hình">${y.opts.map((o) => `<button class="btn pkb" type="button" data-id="${esc(o.k)}" aria-pressed="false">${esc(o.t)}</button>`).join('')}</div>`;
function wirePick(card, root, y, hinh) {
  const sel = new Set();
  const onFig = new Set(((hinh && hinh.chon) || []).map((c) => c.id));
  const svg = card.querySelector('svg.fig');
  if (svg && hinh && hinh.chon) {
    const NS = 'http://www.w3.org/2000/svg';
    const lines = [...svg.querySelectorAll('line.pickl')];
    hinh.chon
      .filter((c) => c.duong)
      .forEach((c, i) => {
        const l = lines[i];
        if (!l) return;
        l.dataset.id = c.id;
        const hit = document.createElementNS(NS, 'line');
        ['x1', 'y1', 'x2', 'y2'].forEach((a) => hit.setAttribute(a, l.getAttribute(a)));
        hit.setAttribute('class', 'pickhit');
        hit.dataset.id = c.id;
        l.after(hit);
      });
    const dots = [...svg.querySelectorAll('circle.pickp')];
    hinh.chon
      .filter((c) => c.diem)
      .forEach((c, i) => {
        const d = dots[i];
        if (!d) return;
        d.dataset.id = c.id;
        const hit = document.createElementNS(NS, 'circle');
        ['cx', 'cy'].forEach((a) => hit.setAttribute(a, d.getAttribute(a)));
        hit.setAttribute('r', '15');
        hit.setAttribute('class', 'pickhit');
        hit.dataset.id = c.id;
        d.after(hit);
      });
  }
  const paint = () => {
    card.querySelectorAll('[data-id]').forEach((el) => {
      const on = sel.has(el.dataset.id);
      el.classList.toggle('on', on);
      if (el.tagName === 'BUTTON') el.setAttribute('aria-pressed', String(on));
    });
  };
  const toggle = (id) => {
    if (sel.has(id)) sel.delete(id);
    else {
      if (!onFig.has(id)) sel.clear();
      else [...sel].filter((z) => !onFig.has(z)).forEach((z) => sel.delete(z));
      sel.add(id);
    }
    paint();
  };
  root.querySelectorAll('.pkb').forEach((b) => (b.onclick = () => toggle(b.dataset.id)));
  if (svg)
    svg.querySelectorAll('.pickhit').forEach((h) => h.addEventListener('click', () => toggle(h.dataset.id)));
  return () => y.opts.map((o) => o.k).filter((k) => sel.has(k));
}
// Sắp xếp: mỗi dòng có nút ↑ ↓ (dùng được bằng bàn phím), kéo thả được bằng chuột.
const orderHTML = (y) =>
  `<ol class="ord" aria-label="Thứ tự của em">${y.items.map((t, i) => `<li class="ordi" draggable="true" data-i="${i}"><span class="grip" aria-hidden="true">⋮⋮</span><span class="ot">${rich(t)}</span><span class="sp"></span><button class="btn sm up" type="button" aria-label="Đưa ${esc(strip(t))} lên">↑</button><button class="btn sm dn" type="button" aria-label="Đưa ${esc(strip(t))} xuống">↓</button></li>`).join('')}</ol>`;
function wireOrder(root, y) {
  const ol = root.querySelector('.ord');
  let drag = null;
  const items = () => [...ol.querySelectorAll('.ordi')];
  const move = (li, d, focusCls) => {
    const L = items();
    const i = L.indexOf(li);
    const j = i + d;
    if (j < 0 || j >= L.length) return;
    if (d < 0) ol.insertBefore(li, L[j]);
    else ol.insertBefore(L[j], li);
    if (focusCls) li.querySelector(focusCls).focus();
  };
  items().forEach((li) => {
    li.querySelector('.up').onclick = () => move(li, -1, '.up');
    li.querySelector('.dn').onclick = () => move(li, 1, '.dn');
    li.addEventListener('dragstart', (e) => {
      drag = li;
      li.classList.add('drag');
      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
    });
    li.addEventListener('dragend', () => {
      li.classList.remove('drag');
      drag = null;
    });
    li.addEventListener('dragover', (e) => {
      if (!drag || drag === li) return;
      e.preventDefault();
      const L = items();
      if (L.indexOf(drag) < L.indexOf(li)) li.after(drag);
      else ol.insertBefore(drag, li);
    });
    li.addEventListener('drop', (e) => e.preventDefault());
  });
  return () => items().map((li) => y.items[+li.dataset.i]);
}
const twoHTML = (y) =>
  `<div class="two">${y.labels.map((l, i) => `<label>${esc(l)} <input class="inp" id="t${i}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></label>`).join('')}</div><div class="small mut">${ANS_HELP6}</div>`;

export function yInputHTML6(y) {
  if (y.kind === 'ans') return ansHTML6();
  if (y.kind === 'choice') return optHTML(y, false);
  if (y.kind === 'multi') return `<div class="small mut">Chọn mọi phương án đúng.</div>${optHTML(y, true)}`;
  if (y.kind === 'pick') return pickHTML(y);
  if (y.kind === 'order') return orderHTML(y);
  return twoHTML(y);
}
export function yReader6(card, root, y, hinh) {
  if (y.kind === 'ans') return wireAns6(root);
  if (y.kind === 'choice') return wireOne(root, y);
  if (y.kind === 'multi') return wireMulti(root, y);
  if (y.kind === 'pick') return wirePick(card, root, y, hinh);
  if (y.kind === 'order') return wireOrder(root, y);
  return () => [0, 1].map((i) => root.querySelector('#t' + i).value);
}
export function blurActive6() {
  if (document.activeElement && typeof document.activeElement.blur === 'function')
    document.activeElement.blur();
}
export function focusInput6(root) {
  const fi = root && root.querySelector('input');
  if (fi) setTimeout(() => fi.isConnected && fi.focus(), 0);
}
export function wireEnter6(root, go) {
  if (!root) return;
  root.querySelectorAll('input').forEach(
    (i) =>
      (i.onkeydown = (e) => {
        if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) {
          e.preventDefault();
          go();
        }
      }),
  );
}

const optText = (y, k) => {
  const o = y.opts.find((z) => z.k === k);
  return o ? strip(o.t) : String(k);
};
const optRich = (y, k) => {
  const o = y.opts.find((z) => z.k === k);
  return rich(o ? o.t : String(k));
};
export const yShown6 = (y, a) =>
  y.kind === 'ans'
    ? a.btn
      ? 'Không có giá trị nào'
      : String(a.raw).trim()
    : y.kind === 'choice'
      ? optText(y, a)
      : y.kind === 'multi' || y.kind === 'pick'
        ? a.map((k) => optText(y, k)).join(' · ')
        : y.kind === 'order'
          ? a.map(strip).join(' → ')
          : a.map((z) => String(z).trim()).join('; ');
export const yMsg6 = (y) =>
  y.kind === 'ans' || y.kind === 'two'
    ? 'Em chưa nhập, hoặc nhập chưa đúng dạng. ' + ANS_HELP6
    : y.kind === 'choice'
      ? 'Em chọn một đáp án nhé.'
      : y.kind === 'order'
        ? 'Em sắp xếp lại các dòng nhé.'
        : 'Em chọn ít nhất một phương án nhé.';
const lab = (z) => (z.lab ? `<b>${esc(z.lab)})</b> ` : '');
const ST = {
  // D-001: ý đã làm không báo đúng/sai, mọi ý đều hiện như nhau
  ok: 'Đã ghi lại.',
  ok2: 'Đã ghi lại.',
  no: 'Đã ghi lại.',
  skip: 'Em bỏ qua.',
};
const curHook = (o) => (CUR = { ...o, sol: o.y ? solution(o.y) : undefined });

// ---------- Phần 1: kiến thức (một câu có thể có vài ý, làm lần lượt, mỗi ý một lần) ----------
function kcUnit(u, head) {
  const it = item6(u.id);
  const res = (u.res = u.res || {}); // số thứ tự ý → 'ok' | 'no'
  const t0 = Date.now();
  const q = strip(it.de);
  const finish = (st) => {
    u.st = st;
    if (st === 'no' && u.att === 0) {
      const rid = retryId6(u.k, u.id, u.seed);
      // sai câu đầu: hỏi thêm một câu khác cùng mảnh (không báo đúng sai, không tăng tổng số câu)
      if (rid) S.plan.splice(S.pos + 1, 0, { t: 'kc', k: u.k, id: rid, first: u.id, att: 1, seed: u.seed });
    }
    next();
  };
  const render = () => {
    blurActive6();
    let j = 0;
    while (it.ys[j] && res[j] !== undefined) j++;
    if (!it.ys[j]) return finish(Object.values(res).every((z) => z === 'ok') ? 'ok' : 'no');
    const y = it.ys[j];
    const many = it.ys.length > 1;
    const past = it.ys
      .slice(0, j)
      .map(
        (z) =>
          `<div class="stp sk"><div class="ask">${lab(z)}${z.ask}</div><div class="small">Đã ghi lại.</div></div>`,
      )
      .join('');
    app().innerHTML = frame(
      head,
      `<div class="card q"><div class="qq">${it.de}</div>${it.fig ? fig(it.fig) : ''}${past}<div class="stp cur yc">${y.ask || (many && y.lab) ? `<div class="ask">${lab(y)}${y.ask}</div>` : ''}${yInputHTML6(y)}<div id="msg" class="small" aria-live="polite"></div></div>
  <div class="row acts"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Em chưa học phần này</button></div></div>`,
    );
    const card = app().querySelector('.card');
    const root = card.querySelector('.yc');
    const read = yReader6(card, root, y, it.fig);
    curHook({ t: 'kc', k: u.k, id: u.id, j, y });
    $('skip').onclick = () => {
      log({
        p: 'kc',
        k: u.k,
        id: u.id,
        att: u.att,
        q,
        skip: true,
        ok: false,
        e: ['SKIP'],
        ms: Date.now() - t0,
      });
      finish('skip');
    };
    const go = () => {
      const a = read();
      const g = gradeY6(y, a);
      if (!g) return ($('msg').textContent = yMsg6(y));
      if (g.again) return ($('msg').textContent = g.again);
      log({
        p: 'kc',
        k: u.k,
        id: u.id,
        att: u.att,
        y: y.lab,
        skill: y.skill,
        q,
        a: yShown6(y, a),
        ok: g.ok,
        e: g.e,
        note: g.note,
        ms: Date.now() - t0,
      });
      res[j] = g.ok ? 'ok' : 'no';
      save();
      render();
    };
    $('chk').onclick = go;
    wireEnter6(root, go);
    focusInput6(root);
  };
  render();
}

// ---------- Phần 2: bài kiểu đề, mỗi ý hỏi kết quả cuối ----------
// Tên bài hiện cho em: trung tính, không nhắc cách làm (A10). Tên đầy đủ trong ngân hàng (BAINAME6) có "BC", "ƯCLN"
// nên không dùng ở đây.
const BAITITLE = {
  B1: 'Bài 1 · Thực hiện phép tính',
  B2: 'Bài 2 · Tìm x',
  B3: 'Bài 3 · Bài toán thực tế',
  B4: 'Bài 4 · Bài toán hình thực tế',
};
function baiUnit(u, head) {
  const B = item6(u.id);
  const title = BAITITLE[u.k] || u.k;
  const res = (u.res = u.res || {}); // lab → 'ok' | 'ok2' | 'no' | 'skip'
  let tries = 0;
  const render = () => {
    blurActive6();
    let j = 0;
    while (B.ys[j] && res[B.ys[j].lab] !== undefined) j++;
    const y = B.ys[j];
    const past = B.ys
      .slice(0, j)
      .map(
        (z) =>
          `<div class="stp sk"><div class="ask">${lab(z)}${z.ask}</div><div class="small">${ST[res[z.lab]]}</div></div>`,
      )
      .join('');
    let cur = `<div class="row"><button class="btn pri" id="nx">Sang bài tiếp</button></div>`;
    if (y)
      cur = `<div class="stp cur yc"><div class="ask">${lab(y)}${y.ask}</div>${yInputHTML6(y)}<div id="msg" class="small" aria-live="polite"></div><div class="row"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Em chưa làm được ý này</button></div></div>`;
    app().innerHTML = frame(
      head,
      `<div class="card q"><div class="eyebrow mut">${esc(title)}</div><div class="qq de">${B.de}</div>${B.fig ? fig(B.fig) : ''}${past}${cur}</div>`,
    );
    if (!y) {
      curHook({ t: 'bai', k: u.k, id: B.id, end: true });
      return ($('nx').onclick = next);
    }
    const card = app().querySelector('.card');
    const root = card.querySelector('.yc');
    const read = yReader6(card, root, y, B.fig);
    curHook({ t: 'bai', k: u.k, id: B.id, y });
    const t0 = Date.now();
    const fin = (st) => {
      res[y.lab] = st;
      save();
      tries = 0;
      render();
    };
    $('skip').onclick = () => {
      log({
        p: 'bai',
        k: u.k,
        id: B.id,
        y: y.lab,
        skill: y.skill,
        skip: true,
        ok: false,
        e: ['SKIP'],
        ms: Date.now() - t0,
      });
      fin('skip');
    };
    const go = () => {
      const a = read();
      const g = gradeY6(y, a);
      if (!g) return ($('msg').textContent = yMsg6(y));
      if (g.again) return ($('msg').textContent = g.again);
      tries++;
      log({
        p: 'bai',
        k: u.k,
        id: B.id,
        y: y.lab,
        skill: y.skill,
        try: tries,
        a: yShown6(y, a),
        ok: g.ok,
        e: g.e,
        note: g.note,
        ms: Date.now() - t0,
      });
      if (g.ok) return fin(tries === 1 ? 'ok' : 'ok2');
      // ý chọn một lần (chon_mot_lan): chọn lại thì loại dần cũng ra đúng, nên không cho xem lại
      if (tries === 1 && !y.oneTry) {
        if (H.onRetry) H.onRetry({ k: u.k, y: y.lab });
        $('msg').innerHTML = '<div class="hint warn">Chưa đúng. Em xem lại nhé.</div>';
        return;
      }
      fin('no');
    };
    $('chk').onclick = go;
    wireEnter6(root, go);
    focusInput6(root);
  };
  render();
}

// ---------- Phần 3: tìm lỗi trình bày ----------
function tbUnit(u, head) {
  blurActive6();
  const it = item6(u.id);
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
  <div id="more" hidden><div class="ask">2) Bấm vào <b>dòng</b> bị trừ điểm, hoặc vào khe <b>+</b> nếu thiếu hẳn một dòng.</div><div class="small" id="locmsg">Chưa chọn chỗ.</div><div class="ask">3) Lỗi đó thuộc loại nào?</div><div id="types">${choiceHTML(TBLIST6)}</div></div>
  <div id="msg" class="small" aria-live="polite"></div><div class="row acts"><button class="btn pri" id="chk">Trả lời</button></div></div>`,
  );
  const card = app().querySelector('.card');
  const first = card.querySelectorAll('.opts')[0];
  const v1 = wireChoice(first, ['Đủ điểm', 'Bị trừ điểm']);
  const typ = wireChoice($('types'), TBLIST6);
  let loc = null;
  first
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
  CUR = { t: 'tb', it, type: it.bad ? TBLIST6[it.type] : null };
  const t0 = Date.now();
  $('chk').onclick = () => {
    const v = v1();
    if (!v) return ($('msg').textContent = 'Em chọn "Đủ điểm" hoặc "Bị trừ điểm" nhé.');
    const bad = v === 'Bị trừ điểm';
    const ty = typ();
    if (bad && (!loc || !ty)) return ($('msg').textContent = 'Em chọn chỗ bị trừ điểm và loại lỗi nhé.');
    const okV = bad === it.bad;
    const okL = !it.bad || (bad && it.loc.includes(loc));
    const okT = !it.bad || (bad && ty === TBLIST6[it.type]);
    log({
      p: 'tb',
      k: u.k,
      id: it.id,
      a: { bad, loc, type: ty },
      ans: { bad: it.bad, loc: it.loc, type: it.bad ? TBLIST6[it.type] : null },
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
// Phần 1 mỗi mảnh: ok = đúng ngay · self = sai câu đầu, đúng câu hỏi lại · help = hổng · unk = chưa học / bỏ qua
export function summary6(D = S) {
  const plan = (D && D.plan) || [];
  const L = (D && D.logs) || [];
  const kc = {};
  KC_SLOTS.forEach((k) => {
    const us = plan.filter((u) => u.t === 'kc' && u.k === k);
    const a = us.find((u) => !u.att),
      b = us.find((u) => u.att);
    const st =
      !a || !a.st || a.st === 'skip' ? 'unk' : a.st === 'ok' ? 'ok' : b && b.st === 'ok' ? 'self' : 'help';
    const wrong = L.filter((z) => z.p === 'kc' && z.k === k && !z.ok && !z.skip);
    kc[k] = {
      st,
      errs: [...new Set(wrong.map((z) => z.note).filter(Boolean))],
      ans: wrong.map((z) => z.a),
    };
  });
  const bai = {};
  BAI_SLOTS.forEach((k) => {
    const ys = {};
    L.filter((z) => z.p === 'bai' && z.k === k).forEach((z) => {
      const y = (ys[z.y || '-'] = ys[z.y || '-'] || { skill: z.skill, tries: [], st: null });
      if (z.skip) y.st = 'skip';
      else {
        y.tries.push(z);
        y.st = z.ok ? (z.try === 1 ? 'ok' : 'ok2') : z.try >= 2 ? 'no' : 'no';
      }
    });
    bai[k] = ys;
  });
  const tb = L.filter((z) => z.p === 'tb');
  return { kc, bai, tb };
}
const KST = {
  ok: ['Chắc', 'ok'],
  self: ['Chưa chắc (sai câu đầu, đúng câu hỏi thêm)', 'mid'],
  help: ['Hổng', 'no'],
  unk: ['Chưa học / bỏ qua', 'unk'],
};
const YST = {
  ok: ['Đúng ngay', 'ok'],
  ok2: ['Đúng sau khi xem lại', 'mid'],
  no: ['Sai', 'no'],
  skip: ['Chưa làm được', 'unk'],
};
export const CUM6 = [
  ['Số tự nhiên & chia hết', /^[NC]\d/],
  ['Số nguyên', /^Z\d/],
  ['Hình & đối xứng', /^[HDT]\d/],
];
function rightY6HTML(y) {
  if (y.kind === 'ans') {
    const v = y.ans === 'NONE' ? 'Không có giá trị nào' : rich(String(y.ans));
    return `<b>${v}</b>${y.unit ? ' ' + esc(y.unit) : ''}`;
  }
  if (y.kind === 'choice') return `<b>${optRich(y, y.ans)}</b>`;
  if (y.kind === 'multi' || y.kind === 'pick')
    return `<b>${(Array.isArray(y.ans) ? y.ans : []).map((k) => optRich(y, k)).join('; ')}</b>`;
  if (y.kind === 'two') {
    const lbs = y.labels || [];
    const arr = Array.isArray(y.ans) ? y.ans : [];
    return arr.map((v, i) => `${lbs[i] ? esc(lbs[i]) + ' ' : ''}<b>${rich(String(v))}</b>`).join(' · ');
  }
  if (y.kind === 'order')
    return (Array.isArray(y.ans) ? y.ans : []).map((s, i) => `${i + 1}) ${rich(String(s))}`).join(' → ');
  return `<b>${rich(String(y.ans))}</b>`;
}
function tb6LocText(loc) {
  if (!loc) return '';
  if (loc === 'G0') return 'trước dòng 1';
  if (loc[0] === 'G') return `sau dòng ${loc.slice(1)}`;
  return `dòng ${+loc.slice(1) + 1}`;
}
function rightTb6HTML(it) {
  if (!it.bad) return '<b>Lời giải đủ điểm</b>';
  return `<b>Bị trừ điểm</b> (${esc((it.loc || []).map(tb6LocText).join(' hoặc '))}) · Lỗi: ${esc(TBLIST6[it.type] || '')}`;
}
function studentTb6HTML(a) {
  if (!a || typeof a !== 'object') return esc(String(a ?? ''));
  if (!a.bad) return 'Đủ điểm';
  const parts = ['Bị trừ điểm'];
  if (a.loc) parts.push(tb6LocText(a.loc));
  if (a.type) parts.push(a.type);
  return esc(parts.join(' · '));
}
function wrongReview6HTML(R) {
  const L = (S && S.logs) || [];
  const cards = [];
  const kcGroups = new Map();
  for (const z of L) {
    if (z.p !== 'kc') continue;
    const key = `${z.k}|${z.id}|${z.att || 0}`;
    if (!kcGroups.has(key)) kcGroups.set(key, { k: z.k, id: z.id, att: z.att || 0, logs: [] });
    kcGroups.get(key).logs.push(z);
  }
  for (const g of kcGroups.values()) {
    if (g.logs.every((z) => z.ok && !z.skip)) continue;
    const it = item6(g.id);
    if (!it) continue;
    const st = R.kc[g.k] && R.kc[g.k].st;
    const [cls, badge] =
      st === 'help'
        ? ['no', 'Hổng']
        : st === 'self'
          ? ['mid', g.att ? 'Chưa chắc (sai câu hỏi thêm)' : 'Chưa chắc']
          : st === 'unk'
            ? ['no', 'Chưa học / bỏ qua']
            : ['no', 'Cần xem lại'];
    const detail = it.ys
      .map((y, idx) => {
        const logY =
          (y.lab ? g.logs.find((z) => z.y === y.lab && !z.skip) : null) ||
          g.logs[idx] ||
          (g.logs[0] && g.logs[0].skip ? g.logs[0] : null);
        const ask =
          y.ask || (it.ys.length > 1 && y.lab) ? `<div class="r8ask">${lab(y)}${y.ask || ''}</div>` : '';
        const mine =
          logY && logY.skip
            ? '<div class="r8ans no"><b>Em làm:</b> Bấm "Em chưa học phần này"</div>'
            : logY
              ? `<div class="r8ans ${logY.ok ? 'ok' : 'no'}"><b>Em trả lời:</b> ${rich(String(logY.a ?? ''))}</div>`
              : '';
        return `<div class="r8y">${ask}${mine}<div class="r8ans ok"><b>Đáp án đúng:</b> ${rightY6HTML(y)}</div></div>`;
      })
      .join('');
    cards.push(`<article class="r8q">
      <div class="r8qhead"><span class="r8badge ${cls}">${badge}</span><b>Phần 1 · ${esc(MANH6[g.k] || g.k)}</b><span class="small mut">${esc(it.id)}</span></div>
      ${it.de ? `<div class="qq">${it.de}</div>` : ''}${it.fig ? fig(it.fig) : ''}${detail}
    </article>`);
  }
  for (const u of (S && S.plan) || []) {
    if (u.t !== 'bai') continue;
    const B = item6(u.id);
    if (!B) continue;
    const ysR = R.bai[u.k] || {};
    const badYs = B.ys.filter((y) => {
      const yr = ysR[y.lab || '-'];
      return yr && yr.st && yr.st !== 'ok';
    });
    if (!badYs.length) continue;
    const detail = badYs
      .map((y) => {
        const yr = ysR[y.lab || '-'];
        const cls = yr.st === 'ok2' ? 'mid' : 'no';
        const mine =
          yr.st === 'skip'
            ? '<div class="r8ans no"><b>Em làm:</b> Bấm "Em chưa làm được ý này"</div>'
            : `<div class="r8ans ${cls}"><b>Em trả lời:</b> ${yr.tries.map((z) => rich(String(z.a ?? ''))).join(' → ')}</div>`;
        return `<div class="r8y"><div class="r8ask">${lab(y)}${y.ask || ''} <span class="small mut">(${YST[yr.st][0]})</span></div>${mine}<div class="r8ans ok"><b>Đáp án đúng:</b> ${rightY6HTML(y)}</div></div>`;
      })
      .join('');
    cards.push(`<article class="r8q">
      <div class="r8qhead"><span class="r8badge ${badYs.some((y) => ysR[y.lab || '-'].st !== 'ok2') ? 'no' : 'mid'}">Phần 2 · Bài kiểu đề</span><b>${esc((BAITITLE[u.k] || u.k).split('·')[0].trim())}</b><span class="small mut">${esc(B.id)}</span></div>
      ${B.de ? `<div class="qq">${B.de}</div>` : ''}${B.fig ? fig(B.fig) : ''}${detail}
    </article>`);
  }
  for (const z of R.tb || []) {
    if (z.ok) continue;
    const it = item6(z.id);
    if (!it) continue;
    cards.push(`<article class="r8q">
      <div class="r8qhead"><span class="r8badge no">Phần 3 · Tìm lỗi trình bày</span><b>${esc(it.bad ? TBLIST6[it.type] : 'Lời giải đủ điểm')}</b><span class="small mut">${esc(it.id)}</span></div>
      ${it.de ? `<div class="qq">${it.de}</div>` : ''}${it.fig ? fig(it.fig) : ''}
      <ol class="r8lines">${it.lines.map((l) => `<li>${l}</li>`).join('')}</ol>
      <div class="r8ans no"><b>Em trả lời:</b> ${studentTb6HTML(z.a)}</div>
      <div class="r8ans ok"><b>Đáp án đúng:</b> ${rightTb6HTML(it)}</div>
    </article>`);
  }
  if (!cards.length) return '';
  return `<section class="card r8rev"><h2>Chi tiết câu làm sai hoặc chưa làm được (${cards.length} mục)</h2><p class="small mut">Chị và em xem lại từng câu chưa đúng ngay lần đầu cùng đáp án đúng bên dưới.</p>${cards.join('')}</section>`;
}

function result() {
  blurActive6();
  const R = summary6();
  const mins = Math.round((S.active || 0) / 60000);
  const nst = (st) => KC_SLOTS.filter((k) => R.kc[k].st === st).length;
  const RANK = { help: 0, self: 1, unk: 2, ok: 3 };
  const cum = ([name, re]) => {
    const ks = KC_SLOTS.filter((k) => re.test(k)).sort((a, b) => RANK[R.kc[a].st] - RANK[R.kc[b].st]);
    const kcRows = ks
      .map((k) => {
        const r = R.kc[k];
        return `<div class="skill"><span class="dot ${KST[r.st][1]}"></span><div><b>${esc(MANH6[k] || k)}</b> · ${KST[r.st][0]}${r.ans.length ? `<div class="small mut">Em đã trả lời: ${r.ans.map(esc).join(' · ')}</div>` : ''}${r.errs.length ? `<div class="small mut">${r.errs.map(esc).join('<br>')}</div>` : ''}</div></div>`;
      })
      .join('');
    const yRows = Object.entries(R.bai)
      .flatMap(([k, ys]) =>
        Object.entries(ys)
          .filter(([, y]) => re.test(y.skill || ''))
          .map(([l, y]) => {
            const s = YST[y.st || 'skip'];
            const bad = y.tries.length && !/^ok/.test(y.st);
            const note = y.tries.find((z) => z.note);
            return `<div class="small yrow"><span class="dot sm ${s[1]}"></span>${esc((BAITITLE[k] || k).split('·')[0].trim())}${l !== '-' ? ', ý ' + esc(l) : ''} · ${esc(MANH6[y.skill] || y.skill || '')}: ${s[0]}${bad ? ` · em trả lời: ${y.tries.map((z) => esc(z.a)).join(' rồi ')}${note ? ' (' + esc(note.note) + ')' : ''}` : ''}</div>`;
          }),
      )
      .join('');
    return `<div class="card"><h2>${esc(name)}</h2><h3 class="sub">Phần 1 · Kiến thức</h3>${kcRows || '<p class="small mut">Không có câu.</p>'}${yRows ? `<h3 class="sub">Phần 2 · Bài kiểu đề (theo ý)</h3>${yRows}` : ''}</div>`;
  };
  narrow(false);
  app().innerHTML = `<div class="phead"><div><div class="eyebrow">Bài chẩn đoán Toán 6 · Học kỳ I</div><h1>Kết quả bài chẩn đoán</h1></div></div>
  <section class="welcome res"><div><p>Thời gian làm bài thật: <b>${mins} phút</b>. Bài này để chị biết em cần ôn phần nào, không phải để chấm điểm.</p>
  <div class="pills" style="margin-top:12px"><span class="pill">Phần 1: <b>${nst('ok')}</b> chắc</span><span class="pill"><b>${nst('self')}</b> chưa chắc</span><span class="pill"><b>${nst('help')}</b> hổng</span><span class="pill"><b>${nst('unk')}</b> chưa học</span></div></div></section>
  <div class="legend" style="margin:10px 0"><span><i class="dot ok"></i>chắc / đúng ngay</span><span><i class="dot mid"></i>chưa chắc</span><span><i class="dot no"></i>hổng / sai</span><span><i class="dot unk"></i>chưa học</span></div>
  <div class="rgrid r3">${CUM6.map(cum).join('')}</div>
  <div class="card"><h2>Phần 3 · Tìm lỗi trình bày</h2>${R.tb.map((z) => `<div class="small yrow"><span class="dot sm ${z.ok ? 'ok' : z.okV ? 'mid' : 'no'}"></span>${z.ans.bad ? esc(z.ans.type) : 'Lời giải đủ điểm'}: ${z.ok ? 'em nhận ra đúng' : !z.okV ? (z.ans.bad ? 'em cho là đủ điểm' : 'em cho là bị trừ điểm') : !z.okL ? 'em thấy bị trừ nhưng chỉ sai chỗ' : 'em chỉ đúng chỗ nhưng sai loại lỗi'}</div>`).join('')}</div>
  ${wrongReview6HTML(R)}`;
}

window.__t6 = {
  get S() {
    return S;
  },
  get cur() {
    return CUR;
  },
  summary: () => summary6(),
};
