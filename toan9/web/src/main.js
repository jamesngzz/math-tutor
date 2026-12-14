// Web ôn thi HK1 Toán 9 ở /toan9 (tách hẳn khỏi web Toán 7: cookie riêng, API /api/t9/*, mã em T9-…).
// Khuôn giống Toán 7: đăng nhập → trang chính → bài chẩn đoán → tự luyện theo dạng → luyện đề. Chưa có trò chơi.
import { mkRng } from '../../generators/core.js';
import {
  diagMount,
  ansHTML,
  wireAns,
  choiceHTML,
  wireChoice,
  exprHTML,
  wireExpr,
  gradeY,
  fig,
  FMT,
  esc,
  strip,
} from './diag.js';
import { SKILLS, SKILL, CHUONG, DIAG_MAP } from './skills.js';
import { CARDS } from './cards.js';
import { newSkill, update, stopCheck, locked, need, vnDay, P0, STOP } from './engine.js';
import { makeDe, deItems, DE9_N } from './de9.js';
import { showAns, parseNum as numOf } from './ans.js';
import { mergeT9 } from './merge9.js';
import { runSteps } from './steps9.js';
import { runGuide9, GUIDES9, GUIDE9_IDS } from './guide9.js';

const APP_V = 't9-app-2026-12-14';
const $ = (id) => document.getElementById(id);
const app = () => $('app');
let S = null; // trạng thái lưu trên máy chủ
let REV = 0;
let CUR = null; // câu đang hiện (cho kiểm thử tự động)
const SID = Math.random().toString(36).slice(2, 10);

// ---------- máy chủ ----------
async function api(path, opt = {}) {
  const r = await fetch('/api/t9/' + path, {
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json', 'x-app-version': APP_V },
    ...opt,
  });
  let body = null;
  try {
    body = await r.json();
  } catch {
    body = null;
  }
  return { status: r.status, body };
}
// Trạng thái lưu (chấm ở thanh trên lắng nghe sự kiện 't9sync'): ok | saving | offline | err
let syncSt = 'ok';
function syncState(st) {
  if (st === syncSt) return;
  syncSt = st;
  window.dispatchEvent(new CustomEvent('t9sync', { detail: { st } }));
}
// Các tab cùng máy báo nhau khi vừa lưu, để tab kia gộp bản mới (không đè nhau)
const BC = typeof BroadcastChannel === 'function' ? new BroadcastChannel('t9state') : null;
let saveT = null,
  saving = false,
  again = false,
  dirty = false;
// số câu đã làm lúc trạng thái máy này khớp máy chủ lần cuối: khi gộp, số câu = bên máy chủ + phần máy này làm thêm
// (lấy số lớn hơn thì hai máy cùng làm thêm 1 câu chỉ ra 1, lệch so với thật)
let BASE_N = 0;
function mergeIn(srv) {
  const mine = (S.nlogs || 0) - BASE_N;
  S = mergeT9(S, srv);
  S.nlogs = Math.max(S.nlogs || 0, ((srv && srv.nlogs) || 0) + Math.max(0, mine));
  BASE_N = (srv && srv.nlogs) || 0;
}
function save() {
  dirty = true;
  syncState('saving');
  clearTimeout(saveT);
  saveT = setTimeout(push, 700);
}
// Gửi trạng thái. 409 (máy/tab khác vừa lưu, hoặc máy chủ thấy bản này làm lùi tiến độ): GỘP bản máy chủ với bản
// này rồi gửi lại, không lấy nguyên bản máy chủ (trước 14/12 làm vậy nên mất phần em vừa làm mà chưa gửi).
async function push(keep) {
  if (!S) return;
  if (saving && !keep) return (again = true);
  saving = true;
  dirty = false;
  try {
    let tries = 0;
    for (;;) {
      const r = await api('state', {
        method: 'PUT',
        keepalive: !!keep,
        body: JSON.stringify({ state: S, baseRev: REV }),
      });
      if (r.status === 200) {
        REV = r.body.rev;
        BASE_N = S.nlogs || 0;
        if (BC) BC.postMessage({ rev: REV });
        syncState(dirty ? 'saving' : 'ok');
        break;
      }
      if (r.status === 409 && r.body && tries++ < 3) {
        const before = S.nlogs;
        mergeIn(r.body.state);
        REV = r.body.rev;
        ev('merge', { rev: REV, why: r.body.error?.message || '', nlogs: [before, S.nlogs] });
        if (!keep) rerender();
        continue;
      }
      if (r.status === 401) {
        syncState('err');
        return login();
      }
      syncState(r.status === 0 ? 'offline' : 'err');
      dirty = true;
      break;
    }
  } catch {
    // mất mạng: lần lưu sau sẽ gửi lại cả trạng thái
    syncState('offline');
    dirty = true;
  } finally {
    saving = false;
    if (again) {
      again = false;
      save();
    }
  }
}
// Dấu vân tay tiến độ (không phụ thuộc thứ tự trường): để biết gộp xong có thêm gì mới không
const fp = (x) =>
  JSON.stringify([
    x.nlogs || 0,
    x.diag ? [x.diag.pos || 0, !!x.diag.done] : null,
    Object.keys((x.learn && x.learn.seen) || {}).length,
    Object.entries((x.learn && x.learn.sk) || {})
      .map(([k, v]) => `${k}:${v.n || 0}:${v.mast ? 1 : 0}`)
      .sort(),
    Object.entries(x.de || {})
      .map(([k, d]) => `${k}:${Object.keys(d.res || {}).length}:${d.done ? 1 : 0}`)
      .sort(),
  ]);
// Lấy bản máy chủ và gộp vào (khi quay lại tab, khi tab khác vừa lưu): không mất phần nào của hai bên
async function pull() {
  if (!S || saving) return;
  const r = await api('me').catch(() => ({ status: 0 }));
  if (r.status !== 200 || !r.body || r.body.rev === REV) return;
  const before = fp(S);
  mergeIn(r.body.state);
  S.code = r.body.code;
  REV = r.body.rev;
  if (fp(S) !== before) {
    toast('Đã cập nhật tiến độ em làm trên máy khác.');
    rerender();
    save(); // gửi bản đã gộp (có phần của tab này mà máy chủ chưa có)
  }
}
if (BC) BC.onmessage = (e) => e.data && e.data.rev !== REV && pull();
// Vẽ lại màn hiện tại sau khi gộp, chỉ khi đang ở trang chính hoặc danh sách dạng (nhận ra bằng nút #lu / ô
// [data-k]); đang làm câu, làm đề, làm chẩn đoán thì không vẽ lại (không làm mất câu đang làm).
function rerender() {
  const A = app();
  if (!A || A.querySelector('.q, .cur, #chk')) return;
  if ($('lu')) home();
  else if (A.querySelector('[data-k]')) practiceHome();
}
// sự kiện: xếp hàng trong trình duyệt, gửi theo lô, không mất khi mất mạng
const QK = 't9q';
let Q = [];
try {
  Q = JSON.parse(localStorage.getItem(QK) || '[]');
} catch {
  Q = [];
}
const qsave = () => {
  try {
    localStorage.setItem(QK, JSON.stringify(Q.slice(-2000)));
  } catch {
    // bộ nhớ đầy: vẫn gửi được phần đang có
  }
};
let cidN = 0;
function ev(k, o = {}) {
  // trường k, t, cid của dữ liệu (ví dụ mã mảnh trong bài chẩn đoán) không được đè lên tên sự kiện:
  // k đổi tên thành 'part', t thành 'at'
  const rest = { ...o };
  const part = rest.k,
    at = rest.t;
  ['k', 't', 'cid', 'sid', 'v'].forEach((f) => delete rest[f]);
  Q.push({
    ...rest,
    ...(part !== undefined ? { part } : {}),
    ...(at !== undefined ? { at } : {}),
    k: 't9_' + k,
    t: Date.now(),
    cid: `${SID}-${Date.now().toString(36)}-${cidN++}`,
    sid: SID,
    v: APP_V,
  });
  qsave();
}
async function flush(keep) {
  if (!Q.length || !S) return;
  const batch = Q.slice(0, 200);
  try {
    const r = await fetch('/api/t9/events', {
      method: 'POST',
      credentials: 'same-origin',
      keepalive: !!keep,
      headers: { 'content-type': 'application/json', 'x-app-version': APP_V },
      body: JSON.stringify({ events: batch }),
    });
    if (r.ok) {
      Q.splice(0, batch.length);
      qsave();
    }
  } catch {
    // thử lại lần sau
  }
}
setInterval(flush, 4000);
// Rời tab / đóng trang: gửi nốt trạng thái và sự kiện bằng keepalive (trang đóng vẫn gửi được)
let hidAt = 0;
document.addEventListener('visibilitychange', () => {
  if (!S) return;
  if (document.visibilityState === 'hidden') {
    hidAt = Date.now();
    ev('vis', { s: 'hidden' });
    flush(true);
    if (dirty || saveT) {
      clearTimeout(saveT);
      saveT = null;
      push(true);
    }
  } else {
    ev('vis', { s: 'visible', away: hidAt ? Date.now() - hidAt : 0 });
    lastAct = Date.now();
    pull();
  }
});
window.addEventListener('pagehide', () => {
  if (!S) return;
  ev('close', {});
  flush(true);
  if (dirty || saveT) push(true);
});
window.addEventListener('online', () => {
  flush();
  if (dirty) push();
});
window.addEventListener('offline', () => syncState('offline'));
// Ngồi im ≥ 60 giây, và tín hiệu "đang học" 30 giây/lần khi tab đang mở và em không ngồi im
// (giống Toán 7: đo thời gian học tích cực từ số tín hiệu, không từ lúc mở trang).
let idle = false;
['pointerdown', 'keydown', 'wheel'].forEach((k) =>
  document.addEventListener(
    k,
    () => {
      if (idle && S) ev('idle_end', { ms: Date.now() - lastAct });
      idle = false;
    },
    { passive: true, capture: true },
  ),
);
setInterval(() => {
  if (S && !idle && !document.hidden && Date.now() - lastAct > 60e3) {
    idle = true;
    ev('idle_start', { after: 60e3 });
  }
}, 5000);
setInterval(() => {
  if (S && !idle && !document.hidden && document.hasFocus()) ev('hb', {});
}, 30e3);
// mỗi lần em trả lời một câu (giống 'log' của Toán 7)
function log(o) {
  S.nlogs = (S.nlogs || 0) + 1;
  ev('log', o);
  save();
}
function toast(msg) {
  let t = $('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.hidden = false;
  setTimeout(() => (t.hidden = true), 4000);
}
// thời gian học thật trong ngày (bỏ lúc rời tab hoặc ngồi im)
let lastAct = Date.now();
['keydown', 'pointerdown'].forEach((t) => document.addEventListener(t, () => tick(), true));
function tick() {
  const now = Date.now();
  if (S && document.visibilityState === 'visible') {
    const L = learnS();
    const d = vnDay(now);
    if (!L.day || L.day.d !== d) L.day = { d, ms: 0, shown: false, p0: {} };
    L.day.ms += Math.min(now - lastAct, 90e3);
  }
  lastAct = now;
}

// ---------- đăng nhập ----------
async function boot() {
  app().innerHTML = '<p class="mut">Đang tải…</p>';
  const r = await api('me').catch(() => ({ status: 0 }));
  if (r.status !== 200)
    return login(r.status === 0 ? 'Không kết nối được, em kiểm tra mạng rồi tải lại trang nhé.' : '');
  REV = r.body.rev;
  S = r.body.state || { v: 1, code: r.body.code, created: Date.now(), nlogs: 0 };
  BASE_N = S.nlogs || 0;
  S.code = r.body.code;
  if (!r.body.state) save();
  ev('open', { rev: REV });
  home();
}
function login(msg = '') {
  S = null;
  chrome(false);
  app().dataset.w = '';
  app().innerHTML = `<div class="auth"><div class="side">${BRAND}
  <p>Ôn đúng phần em còn hổng trước bài kiểm tra cuối học kỳ I.</p>
  <ol><li><span class="ic">1</span><span><b>Bài chẩn đoán</b><br><span class="small">Khoảng 40 phút, biết em chắc dạng nào, hổng dạng nào.</span></span></li>
  <li><span class="ic">2</span><span><b>Tự luyện theo dạng</b><br><span class="small">${SKILLS.length} dạng của học kỳ I, mỗi câu là câu mới.</span></span></li>
  <li><span class="ic">3</span><span><b>Luyện đề kiểu Hà Nội</b><br><span class="small">${DE9_N} đề theo khung đề chung của Sở.</span></span></li></ol></div>
  <div class="form"><h1>Ôn thi học kỳ I · Toán 9</h1><p class="mut">Em đăng nhập bằng mã và mật khẩu chị gửi.</p>
  <form id="lf" novalidate><label class="fld">Mã của em<input class="inp" id="lc" autocomplete="username" placeholder="T9-…" maxlength="20" autocapitalize="characters" spellcheck="false"></label>
  <label class="fld">Mật khẩu<input class="inp" id="lp" type="password" autocomplete="current-password" maxlength="64"></label>
  <div id="msg" class="small" role="alert">${esc(msg)}</div><div class="row"><button class="btn pri lg full" type="submit">Vào học</button></div></form></div></div>`;
  $('lc').focus();
  $('lf').onsubmit = async (e) => {
    e.preventDefault();
    const code = $('lc').value.trim(),
      password = $('lp').value;
    if (!code || !password) return ($('msg').textContent = 'Em nhập đủ mã và mật khẩu nhé.');
    const r = await api('login', { method: 'POST', body: JSON.stringify({ code, password }) }).catch(() => ({
      status: 0,
    }));
    if (r.status === 200) return boot();
    $('msg').textContent =
      r.status === 0
        ? 'Không kết nối được.'
        : (r.body && r.body.error && r.body.error.message) || 'Chưa vào được, em thử lại nhé.';
  };
}
async function logout() {
  await push();
  await flush();
  await api('logout', { method: 'POST' }).catch(() => null);
  login();
}

// ---------- khung trang: thanh trên cùng, chấm đồng bộ, độ rộng ----------
const BRAND = `<span class="brand"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect width="26" height="26" rx="7" fill="#f2a900"/><path d="M4.5 14h3l3 6.5 5-15h6" fill="none" stroke="#0c2a1b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Toán 9<span class="full"> · Ôn học kỳ I</span></span></span>`;
const SYNC = { ok: 'Đã lưu', saving: 'Đang lưu…', offline: 'Mất mạng', err: 'Chưa lưu được' };
const SYNC_T = {
  ok: 'Tiến độ đã lưu lên máy chủ',
  saving: 'Đang lưu tiến độ lên máy chủ',
  offline: 'Mất mạng: tiến độ đang giữ trên máy này, có mạng lại sẽ tự gửi',
  err: 'Chưa lưu được lên máy chủ. Em đừng đóng trang, đợi ít phút rồi tải lại, hoặc báo chị',
};
let SYNC_ST = 'ok';
function paintSync() {
  const el = $('sync');
  if (!el) return;
  el.querySelector('.sdot').className = 'sdot ' + SYNC_ST;
  el.querySelector('.lbl').textContent = SYNC[SYNC_ST];
  el.title = SYNC_T[SYNC_ST];
  el.setAttribute('aria-label', SYNC_T[SYNC_ST]);
}
window.addEventListener('t9sync', (e) => {
  const st = e.detail && e.detail.st;
  if (!SYNC[st]) return;
  SYNC_ST = st;
  paintSync();
});
function chrome(on) {
  let h = $('hdr');
  if (!on) {
    if (h) h.hidden = true;
    return;
  }
  if (!h) {
    h = document.createElement('header');
    h.id = 'hdr';
    h.className = 'hdr';
    document.body.insertBefore(h, app());
  }
  h.hidden = false;
  if (h.dataset.code !== S.code) {
    h.dataset.code = S.code;
    h.innerHTML = `<div class="in">${BRAND}<span class="who"><span class="lbl">Em: </span><b>${esc(S.code)}</b></span><span class="sync" id="sync" role="status"><span class="sdot"></span><span class="lbl"></span></span><button class="btn sm hbtn" id="lo">Đăng xuất</button></div>`;
    $('lo').onclick = logout;
  }
  paintSync();
  if (!$('toast')) {
    const t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    t.setAttribute('role', 'status');
    t.setAttribute('aria-live', 'polite');
    t.hidden = true;
    document.body.appendChild(t);
  }
}
// màn làm câu hẹp cho dễ đọc; trang chính, danh sách rộng
// (mỗi màn mới cuộn về đầu trang)
const width = (narrow) => {
  app().dataset.w = narrow ? 'n' : '';
  window.scrollTo(0, 0);
};
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const meter = (lab, val, p, gold) =>
  `<div class="meter"><div class="lab"><span>${lab}</span><b>${val}</b></div><div class="bar${gold ? ' gold' : ''}" role="progressbar" aria-label="${lab}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><i style="width:${p}%"></i></div></div>`;

// ---------- trang chính ----------
const learnS = () => (S.learn = S.learn || { sk: {}, seen: {}, cards: {} });
const skS = (id) => {
  const L = learnS();
  return (L.sk[id] = L.sk[id] || newSkill());
};
function counts() {
  const L = learnS();
  let m = 0,
    p = 0,
    w = 0;
  SKILLS.forEach((k) => {
    const s = L.sk[k.id];
    if (!s) return;
    if (s.mast) m++;
    else if (s.pend) p++;
    else if (s.n) w++;
  });
  return { m, p, w };
}
function weakest() {
  const L = learnS();
  const now = Date.now();
  return SKILLS.filter(
    (k) => !(L.sk[k.id] && (L.sk[k.id].mast || L.sk[k.id].pend)) && !locked(L.sk[k.id], now),
  ).sort((a, b) => (L.sk[a.id] ? L.sk[a.id].p : P0.none) - (L.sk[b.id] ? L.sk[b.id].p : P0.none))[0];
}
// các dạng nên luyện, yếu nhất trước (bỏ dạng đã thạo, gần thạo, đang tạm dừng hôm nay)
function weakList(n) {
  const L = learnS();
  const now = Date.now();
  return SKILLS.filter(
    (k) => !(L.sk[k.id] && (L.sk[k.id].mast || L.sk[k.id].pend)) && !locked(L.sk[k.id], now),
  )
    .sort((a, b) => (L.sk[a.id] ? L.sk[a.id].p : P0.none) - (L.sk[b.id] ? L.sk[b.id].p : P0.none))
    .slice(0, n);
}
// vào luyện một dạng; lần đầu vào tự luyện thì đọc luật trước rồi mới vào dạng đó
let AFTER_INTRO = null;
function goPractice(id) {
  if (learnS().intro) return practice(id);
  AFTER_INTRO = id;
  practiceHome();
}
function home() {
  CUR = null;
  chrome(true);
  width(false);
  ev('view', { s: 'home' });
  const d = S.diag;
  const dDone = !!(d && d.done),
    dGoing = !!(d && d.plan && !d.done);
  const c = counts();
  const N = SKILLS.length;
  const des = Object.values(S.de || {}).filter((x) => x.done).length;
  const w = weakest();
  const nx = !dDone
    ? {
        ey: 'Việc tiếp theo · Bước 1',
        t: dGoing ? 'Làm tiếp bài chẩn đoán' : 'Làm bài chẩn đoán',
        s: dGoing
          ? `Em đã làm ${d.pos}/${d.plan.length} câu, tiến độ đã lưu.`
          : 'Khoảng 40 phút. Cần giấy nháp và máy tính cầm tay.',
        go: diag,
      }
    : w
      ? {
          ey: 'Việc tiếp theo · Bước 2',
          t: `Luyện: ${esc(w.name)}`,
          s: 'Dạng em nên luyện nhất lúc này, theo bài chẩn đoán và các câu em đã làm.',
          go: () => goPractice(w.id),
        }
      : {
          ey: 'Việc tiếp theo · Bước 3',
          t: 'Luyện đề kiểu Hà Nội',
          s: 'Các dạng đều đã thạo hoặc gần thạo. Làm đề để quen khung đề.',
          go: deMenu,
        };
  const chs = Object.entries(CHUONG)
    .map(([ch, name]) => {
      const ks = SKILLS.filter((k) => String(k.ch) === ch);
      const m = ks.filter((k) => learnS().sk[k.id] && learnS().sk[k.id].mast).length;
      return `<li><div class="lab"><span>${esc(name)}</span><span class="mut">${m}/${ks.length}</span></div><div class="bar thin"><i style="width:${pct(m, ks.length)}%"></i></div></li>`;
    })
    .join('');
  const sug = dDone ? weakList(3) : [];
  app().innerHTML = `<section class="welcome"><div><h1>Chào em ${esc(S.code)}</h1>
   <p class="lead">${dDone ? 'Hôm nay mình luyện tiếp phần em còn hổng nhé.' : 'Mình bắt đầu bằng bài chẩn đoán để biết em cần ôn phần nào nhé.'}</p>
   <div class="pills"><span class="pill"><b>${c.m}/${N}</b> dạng thạo</span><span class="pill"><b>${c.p}</b> dạng gần thạo</span><span class="pill"><b>${des}/${DE9_N}</b> đề đã xong</span></div></div>
   <div class="cta"><div class="ey">${nx.ey}</div><button class="btn gold lg full" id="next">${nx.t}</button><p class="small">${nx.s}</p></div></section>
  <div class="dash"><div>
   <section class="card stepc${dDone ? ' done' : ' next'}" aria-labelledby="h-s1"><span class="ic" aria-hidden="true">${dDone ? '✓' : '1'}</span>
    <div class="ttl"><h2 id="h-s1">Bài chẩn đoán</h2><span class="pill ${dDone ? 'ok' : dGoing ? 'mid' : ''}">${dDone ? 'Đã xong' : dGoing ? 'Đang làm' : 'Chưa làm'}</span><span class="sp"></span><button class="btn sm" id="dg">${dDone ? 'Xem kết quả' : dGoing ? 'Làm tiếp' : 'Bắt đầu'}</button></div>
    <p class="small mut">Làm một lần, khoảng 40 phút, để biết em chắc dạng nào, hổng dạng nào.</p>
    ${meter('Tiến độ', dDone ? 'Xong' : dGoing ? `${d.pos}/${d.plan.length} câu` : 'Chưa bắt đầu', dDone ? 100 : dGoing ? pct(d.pos, d.plan.length) : 0)}</section>
   <section class="card stepc${dDone && w ? ' next' : ''}" aria-labelledby="h-s2"><span class="ic" aria-hidden="true">2</span>
    <div class="ttl"><h2 id="h-s2">Tự luyện theo dạng</h2><span class="sp"></span><button class="btn sm" id="lu">Vào tự luyện</button></div>
    <p class="small mut">${N} dạng của học kỳ I. Mỗi câu là câu mới; máy theo dõi độ chắc từng dạng.</p>
    ${meter(`Dạng đã thạo · gần thạo ${c.p} · đang luyện ${c.w}`, `${c.m}/${N}`, pct(c.m, N))}
    ${dDone ? '' : '<p class="notice">Nên làm bài chẩn đoán trước: máy sẽ biết em bắt đầu từ dạng nào. Em vẫn vào tự luyện được.</p>'}</section>
   <section class="card stepc" aria-labelledby="h-s3"><span class="ic" aria-hidden="true">3</span>
    <div class="ttl"><h2 id="h-s3">Luyện đề kiểu Hà Nội</h2><span class="sp"></span><button class="btn sm" id="de">Vào luyện đề</button></div>
    <p class="small mut">${DE9_N} đề theo khung đề chung của Sở (5 câu, 90 phút). Web chấm các ý có đáp số.</p>
    ${meter('Đề đã xong', `${des}/${DE9_N}`, pct(des, DE9_N), true)}</section>
  </div><div>
   ${
     sug.length
       ? `<section class="card" aria-labelledby="h-sg"><h2 id="h-sg">Nên luyện tiếp</h2><p class="small mut">Theo bài chẩn đoán và các câu em đã làm.</p><div class="sugl">${sug.map((k) => `<button class="skrow" data-s="${k.id}"><span class="dot ${ST_DOT(learnS().sk[k.id], Date.now())}" aria-hidden="true"></span><span class="tx"><span class="nm">${esc(k.name)}</span><span class="st">${ST_TXT(learnS().sk[k.id], Date.now())}</span></span></button>`).join('')}</div></section>`
       : `<section class="card" aria-labelledby="h-why"><h2 id="h-why">Vì sao làm chẩn đoán trước?</h2><p class="small">Bài chẩn đoán cho máy biết em đã chắc dạng nào. Khi em vào tự luyện, máy gợi ý đúng dạng em còn hổng, em không mất thời gian luyện lại phần đã chắc.</p></section>`
   }
   <section class="card" aria-labelledby="h-ch"><h2 id="h-ch">Dạng đã thạo theo chương</h2><ul class="chl">${chs}</ul></section>
  </div></div>`;
  $('next').onclick = nx.go;
  $('dg').onclick = diag;
  $('lu').onclick = practiceHome;
  $('de').onclick = deMenu;
  app()
    .querySelectorAll('[data-s]')
    .forEach((b) => (b.onclick = () => goPractice(b.dataset.s)));
}

// ---------- bài chẩn đoán (chung với trang /toan9/chan-doan) ----------
function diag() {
  ev('view', { s: 'diag' });
  diagMount({
    load: () => S.diag || null,
    save: (D) => {
      S.diag = D;
      save();
    },
    code: S.code,
    restart: false,
    synced: true,
    exit: home,
    // nút "Luyện ngay phần yếu" ở màn kết quả: keys là mã mảnh chẩn đoán, yếu nhất trước → dạng tự luyện đầu tiên còn luyện được
    practice: (keys) => {
      const now = Date.now();
      const id = (keys || [])
        .map((k) => DIAG_MAP[k])
        .find(
          (x) => x && SKILL[x] && !(learnS().sk[x] && (learnS().sk[x].mast || locked(learnS().sk[x], now))),
        );
      if (id) goPractice(id);
      else practiceHome();
    },
    onLog: (o) => log({ src: 'diag', ...o }),
    onDone: (R) => {
      // độ chắc ban đầu của từng dạng lấy từ bài chẩn đoán
      Object.entries(R.kc).forEach(([k, r]) => {
        const id = DIAG_MAP[k];
        if (id && SKILL[id] && !(learnS().sk[id] && learnS().sk[id].n)) skS(id).p = P0[r.st] ?? P0.none;
      });
      Object.values(R.bai).forEach((ys) =>
        Object.values(ys).forEach((y) => {
          const id = DIAG_MAP[y.skill];
          if (id && SKILL[id] && !(learnS().sk[id] && learnS().sk[id].n))
            skS(id).p = /^ok/.test(y.st) ? (y.st === 'ok' ? 0.5 : 0.35) : 0.15;
        }),
      );
      ev('diag_done', { kc: Object.fromEntries(Object.entries(R.kc).map(([k, r]) => [k, r.st])) });
      save();
    },
  });
}

// ---------- tự luyện theo dạng ----------
const ST_TXT = (s, now) =>
  !s || !s.n
    ? 'Chưa luyện'
    : s.mast
      ? 'Thạo'
      : s.pend
        ? 'Gần thạo · ngày mai làm 1 câu nữa'
        : locked(s, now)
          ? 'Hôm nay tạm dừng, chị sẽ giảng'
          : `Độ chắc ${Math.round(s.p * 100)}% · còn khoảng ${need(s)} câu`;
const ST_DOT = (s, now) =>
  !s || !s.n ? 'unk' : s.mast ? 'ok' : s.pend ? 'ok' : locked(s, now) ? 'no' : s.p >= 0.6 ? 'mid' : 'no';
// ---------- bài hình dẫn từng bước (D-017, Hộp đồ nghề lớp 9) ----------
const g9Done = (id) => (S.g9done || []).filter((r) => r.id === id).length;
function guideList() {
  const byFig = {};
  GUIDE9_IDS.forEach((id) => (byFig[GUIDES9[id].src] = byFig[GUIDES9[id].src] || []).push(id));
  return `<section class="card chcard" id="g9list"><h2><span>Bài hình dẫn từng bước (chứng minh Câu IV)</span><span class="small mut">xong ${GUIDE9_IDS.filter(g9Done).length}/${GUIDE9_IDS.length}</span></h2><p class="small mut">Chị dẫn em đi từng bước: chọn hướng chứng minh trong Hộp đồ nghề, tự gõ tên góc, tam giác, các cặp bằng nhau, rồi trình bày.</p><div class="skgrid">${GUIDE9_IDS.map(
    (id) =>
      `<button class="skrow${g9Done(id) ? ' ok' : ''}" data-g="${id}"><span class="dot ${g9Done(id) ? 'ok' : S.g9run && S.g9run.id === id ? 'mid' : 'unk'}" aria-hidden="true"></span><span class="tx"><span class="nm">${esc(GUIDES9[id].name)}</span><span class="st">${g9Done(id) ? 'Đã làm' : S.g9run && S.g9run.id === id ? 'Đang làm dở' : 'Chưa làm'}</span></span></button>`,
  ).join('')}</div></section>`;
}
function guideOpen(id) {
  CUR = { t: 'guide', id };
  width(true);
  app().innerHTML = `<div class="pagehead"><div><div class="sect">Bài hình dẫn từng bước</div><h1>${esc(GUIDES9[id].name)}</h1></div><button class="btn ghost" id="gback">← Danh sách dạng</button></div><div id="g9"></div>`;
  $('gback').onclick = practiceHome;
  runGuide9($('g9'), id, {
    fig,
    ev,
    state: S.g9run,
    save: (st) => {
      S.g9run = st;
      save();
    },
    onExit: practiceHome,
    onDone: (r) => {
      S.g9done = (S.g9done || []).concat([{ ...r, t: Date.now() }]);
      S.g9run = null;
      save();
      practiceHome();
      const el = $('g9list');
      if (el) el.scrollIntoView();
    },
  });
}
function practiceHome() {
  CUR = null;
  const L = learnS();
  chrome(true);
  width(false);
  const dDone = !!(S.diag && S.diag.done);
  const head = `<div class="pagehead"><div><div class="sect">Bước 2</div><h1>Tự luyện theo dạng</h1></div><button class="btn ghost" id="h">← Về trang chính</button></div>`;
  const noDiag = dDone
    ? ''
    : `<div class="card flat notice sugbox"><span>Em chưa làm bài chẩn đoán. Nên làm trước (khoảng 40 phút) để máy biết em bắt đầu từ dạng nào.</span><button class="btn sm" id="dg2">Làm bài chẩn đoán</button></div>`;
  if (!L.intro) {
    width(true);
    app().innerHTML = `${head}${noDiag}<div class="card"><h2>Luật tự luyện</h2><ul class="rlist">${RULES}</ul></div><div class="row"><button class="btn pri lg" id="go">Bắt đầu</button></div>`;
    $('go').onclick = () => {
      L.intro = true;
      save();
      const id = AFTER_INTRO;
      AFTER_INTRO = null;
      if (id) practice(id);
      else practiceHome();
    };
    $('h').onclick = home;
    if ($('dg2')) $('dg2').onclick = diag;
    $('go').focus();
    return;
  }
  const now = Date.now();
  const w = weakest();
  const c = counts();
  const groups = Object.entries(CHUONG)
    .map(([ch, name]) => {
      const ks = SKILLS.filter((k) => String(k.ch) === ch);
      const m = ks.filter((k) => L.sk[k.id] && L.sk[k.id].mast).length;
      return `<section class="card chcard"><h2><span>${esc(name)}</span><span class="small mut">thạo ${m}/${ks.length}</span></h2><div class="skgrid">${ks
        .map((k) => {
          const s = L.sk[k.id];
          const cls = s && (s.mast || s.pend) ? ' ok' : w && w.id === k.id ? ' sug' : '';
          return `<button class="skrow${cls}" data-k="${k.id}" ${locked(s, now) ? 'disabled' : ''}><span class="dot ${ST_DOT(s, now)}" aria-hidden="true"></span><span class="tx"><span class="nm">${esc(k.name)}</span><span class="st">${ST_TXT(s, now)}</span>${s && s.n ? `<span class="bar thin" aria-hidden="true"><i style="width:${Math.round(s.p * 100)}%"></i></span>` : ''}</span></button>`;
        })
        .join('')}</div></section>`;
    })
    .join('');
  app().innerHTML = `${head}${noDiag}
  ${w ? `<div class="card hero sugbox"><div><div class="sect">Gợi ý</div><b>${esc(w.name)}</b><div class="small mut">${ST_TXT(L.sk[w.id], now)}</div></div><button class="btn pri" id="sug">Luyện dạng này</button></div>` : ''}
  <div class="row" style="margin:0 0 16px"><div class="pills"><span class="pill ok"><b>${c.m}</b> thạo</span><span class="pill ok"><b>${c.p}</b> gần thạo</span><span class="pill mid"><b>${c.w}</b> đang luyện</span><span class="pill"><b>${SKILLS.length - c.m - c.p - c.w}</b> chưa luyện</span></div><span class="sp"></span>
  <div class="legend" aria-hidden="true"><span><i class="dot ok"></i>chắc</span><span><i class="dot mid"></i>khá</span><span><i class="dot no"></i>còn yếu</span><span><i class="dot unk"></i>chưa luyện</span></div></div>
  <details class="rules"><summary>Luật tự luyện</summary><ul>${RULES}</ul></details>
  ${groups}${guideList()}`;
  if ($('sug')) $('sug').onclick = () => practice(w.id);
  if ($('dg2')) $('dg2').onclick = diag;
  $('h').onclick = home;
  app()
    .querySelectorAll('.skrow')
    .forEach((b) => (b.onclick = () => (b.dataset.g ? guideOpen(b.dataset.g) : practice(b.dataset.k))));
}
const RULES = `<li><b>Không lặp câu:</b> mỗi câu là câu em chưa gặp.</li>
    <li>Máy theo dõi <b>độ chắc</b> từng dạng dựa trên cách em làm. Đúng ngay câu mới thì tăng; phải xem lại mới đúng thì chưa tính là nắm.</li>
    <li><b>Thạo</b> khi em đúng ngay nhiều câu mới, đúng cả những câu dễ nhầm, và <b>hôm sau</b> vẫn làm đúng.</li>
    <li>Dạng nào em đang rối, máy sẽ dừng lại cho em xem lại bài, hoặc báo chị giảng.</li>`;

// chọn một câu chưa gặp của dạng; ưu tiên câu dễ nhầm
function pickItem(id) {
  const L = learnS();
  const rng = mkRng((Date.now() ^ (Math.random() * 1e9)) >>> 0);
  let q = null;
  for (let i = 0; i < 60; i++) {
    const want = rng() < 0.7;
    const c = SKILL[id].gen(rng, { disc: want });
    const sig = id + ':' + strip(c.q).slice(0, 200);
    if (!L.seen[sig]) {
      q = c;
      q.sig = sig;
      break;
    }
  }
  if (!q) {
    q = SKILL[id].gen(rng, {});
    q.sig = id + ':' + strip(q.q).slice(0, 200);
  }
  return q;
}
function cardHTML(id) {
  const c = CARDS[id];
  if (!c) return '';
  return `<div class="lcard"><b>${esc(c.t)}</b><ul>${c.b.map((x) => `<li>${x}</li>`).join('')}</ul>${c.vd ? `<p class="small"><b>Ví dụ:</b> ${c.vd}</p>` : ''}<p class="small mut">Thẻ lý thuyết · bản nháp chờ chị duyệt</p></div>`;
}
function practice(id) {
  const L = learnS();
  const s = skS(id);
  const now = Date.now();
  if (locked(s, now)) return practiceHome();
  tick();
  // nghỉ: học đủ 20 phút trong ngày thì cho xem tiến bộ hôm nay (một lần mỗi ngày)
  if (L.day && L.day.ms >= STOP.BREAK_MS && !L.day.shown) {
    L.day.shown = true;
    save();
    const up = Object.entries(L.day.p0 || {})
      .map(([k, p0]) => ({ k, p0, p: skS(k).p }))
      .filter((o) => o.p - o.p0 >= 0.05);
    width(true);
    app().innerHTML = `<div class="center"><h1>Em học được 20 phút rồi</h1><div class="card">${up.length ? `<p>Hôm nay em đã tiến lên:</p><ul>${up.map((o) => `<li>${esc(SKILL[o.k].name)}: ${Math.round(o.p0 * 100)}% → <b>${Math.round(o.p * 100)}%</b></li>`).join('')}</ul>` : '<p>Em đã làm đều tay. Nghỉ một chút rồi làm tiếp nhé.</p>'}</div><div class="row"><button class="btn pri" id="h">Nghỉ thôi</button><button class="btn" id="m">Làm tiếp</button></div></div>`;
    $('h').onclick = home;
    $('m').onclick = () => practice(id);
    return;
  }
  if (!L.cards[id] && CARDS[id]) {
    L.cards[id] = Date.now();
    save();
    ev('card', { sk: id, at: 'start' });
    width(true);
    app().innerHTML = `${qHead(id)}<div class="card"><h2>Trước khi luyện, em đọc nhanh thẻ này</h2>${cardHTML(id)}</div><div class="row"><button class="btn pri lg" id="go">Em đọc xong, bắt đầu luyện</button></div>`;
    $('back').onclick = practiceHome;
    $('go').onclick = () => practice(id);
    $('go').focus();
    return;
  }
  const q = pickItem(id);
  if (L.day && !(id in (L.day.p0 || (L.day.p0 = {})))) L.day.p0[id] = s.p;
  runItem(id, q);
}
function barHTML(s) {
  const p = Math.round(s.p * 100);
  return `<div class="lbar"><div class="meter" style="margin:0"><div class="lab"><span>Độ chắc dạng này${s.mast ? ' · Thạo' : s.pend ? ' · Gần thạo' : ` · còn khoảng ${need(s)} câu đúng ngay`}</span><b>${p}%</b></div><div class="bar" role="progressbar" aria-label="Độ chắc dạng này" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><i style="width:${p}%"></i></div></div>${s.delta ? `<div class="small mut" style="margin-top:4px">Câu vừa rồi: ${s.delta}</div>` : ''}</div>`;
}
// đầu màn tự luyện: chương, tên dạng, nút về danh sách
const qHead = (id) =>
  `<div class="qhead"><div><div class="sect">Tự luyện · ${esc((CHUONG[SKILL[id].ch] || '').replace(/ · .*/, ''))}</div><div class="tt">${esc(SKILL[id].name)}</div></div><button class="btn ghost sm" id="back">← Danh sách dạng</button></div>`;
function inputFor(q) {
  if (q.kind === 'ans') return ansHTML();
  if (q.kind === 'expr') return exprHTML();
  if (q.kind === 'choice') return choiceHTML(q.choices);
  if (q.kind === 'two')
    return `<div class="two">${q.labels.map(([l, un], i) => `<label>${esc(l)} <input class="inp" id="t${i}" autocomplete="off"> ${esc(un)}</label>`).join('')}</div>`;
  return `<div class="two"><label>Đáp số ≈ <input class="inp" id="i0" autocomplete="off"> ${esc(q.unit || '')}</label></div>`;
}
function reader(q, root) {
  if (q.kind === 'ans') return wireAns(root);
  if (q.kind === 'expr') return wireExpr(root);
  if (q.kind === 'choice') return wireChoice(root, q.choices);
  if (q.kind === 'two') return () => q.labels.map((_, i) => numOf($('t' + i).value));
  return () => numOf($('i0').value);
}
function gradeQ(q, a) {
  if (q.kind === 'choice') {
    if (!a) return null;
    if (a === q.ans) return { ok: true, e: [] };
    const er = (q.errs || []).find((z) => z[0] === a);
    return { ok: false, e: [er ? er[1] : 'X'], note: er && er[2] };
  }
  return gradeY(q, a);
}
const shownA = (q, a) =>
  q.kind === 'ans'
    ? showAns(a)
    : q.kind === 'two'
      ? a.map((z) => z.txt()).join('; ')
      : q.kind === 'round'
        ? a.txt()
        : String(a);
function runItem(id, q) {
  const L = learnS();
  const s = skS(id);
  const t0 = Date.now();
  let tries = 0,
    idk = false;
  CUR = { t: 'prac', id, q };
  width(true);
  app().innerHTML = `${qHead(id)}${barHTML(s)}
  <div class="card q"><div class="qq">${q.q}</div>${q.fig ? fig(q.fig) : ''}<div class="anslab" id="al">Câu trả lời của em</div><div class="cur" role="group" aria-labelledby="al">${inputFor(q)}</div><div id="fb" class="fb" aria-live="polite"></div>
  <div class="row" id="acts"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="idk">Em không hiểu</button></div></div>`;
  const fi = app().querySelector('.cur input');
  if (fi) fi.focus();
  const root = app().querySelector('.cur');
  const read = reader(q, root);
  $('back').onclick = practiceHome;
  $('idk').onclick = () => {
    idk = true;
    ev('idk', { sk: id });
    $('fb').innerHTML =
      `<div class="hint"><b>Gợi ý:</b> ${q.hint || 'Đọc lại đề, làm từng bước ra nháp.'}</div>${cardHTML(id)}<p class="small mut">Em thử làm nhé. Câu này sẽ không tính là đúng ngay.</p>`;
  };
  const finish = (g, a, tEnd) => {
    const ms = (tEnd || Date.now()) - t0; // thời gian tới lúc nộp lần cuối (không tính lúc đi các bước dẫn)
    const first = tries === 1 && g.ok && !idk;
    log({
      src: 'prac',
      sk: id,
      q: strip(q.q).slice(0, 300),
      a: a == null ? null : shownA(q, a),
      ok: g.ok,
      first,
      tries,
      idk,
      disc: !!q.disc,
      e: g.e,
      ms,
      ...(g.steps ? { steps: g.steps } : {}),
    });
    L.seen[q.sig] = 1;
    const p0 = s.p;
    const e = update(s, { first, ok: g.ok, disc: !!q.disc, kind: q.kind, ms, now: Date.now() });
    s.recent = (s.recent || [])
      .concat([{ q: strip(q.q).slice(0, 160), a: a == null ? '' : shownA(q, a), ok: g.ok, first }])
      .slice(-4);
    const d = Math.round((s.p - p0) * 100);
    s.delta = d
      ? `${d > 0 ? '+' : ''}${d}% ${first ? (q.disc ? '(đúng ngay câu dễ nhầm)' : '(đúng ngay)') : '(chưa đúng ngay)'}`
      : '';
    const stop = stopCheck(s, { first, ms, now: Date.now() });
    ev('learn', { sk: id, p0: +p0.toFixed(3), p: +s.p.toFixed(3), first, ok: g.ok, disc: !!q.disc });
    if (e) ev(e, { sk: id });
    if (stop) ev('stuck', { sk: id, lvl: stop === 'lvl2' ? 2 : 1, p: +s.p.toFixed(3), items: s.recent });
    save();
    return { e, stop };
  };
  const after = (res) => {
    $('acts').innerHTML =
      `<button class="btn pri" id="nx">Câu tiếp</button><button class="btn ghost" id="back2">Danh sách dạng</button>`;
    root.querySelectorAll('input, button').forEach((z) => (z.disabled = true));
    $('back2').onclick = practiceHome;
    $('nx').focus();
    $('nx').onclick = () => {
      if (res.e === 'mastered')
        return milestone(
          id,
          'Thạo rồi!',
          `Hôm qua em đã gần thạo <b>${esc(SKILL[id].name)}</b>, hôm nay vẫn làm đúng câu mới. Em đã <b>thạo</b> dạng này.`,
        );
      if (res.e === 'pending')
        return milestone(
          id,
          'Gần thạo!',
          `Em đã đúng ngay nhiều câu mới dạng <b>${esc(SKILL[id].name)}</b>, kể cả câu dễ nhầm. <b>Ngày mai</b> máy hỏi lại 1 câu mới; đúng ngay là em thạo dạng này.`,
        );
      if (res.stop) return stopScreen(id, res.stop);
      practice(id);
    };
  };
  const go = () => {
    const a = read();
    const g = gradeQ(q, a);
    if (!g)
      return ($('fb').innerHTML =
        `<div class="hint warn">${q.kind === 'expr' ? 'Em gõ biểu thức theo x, ví dụ (2√x − 1)/(√x + 3).' : q.kind === 'ans' ? FMT : q.kind === 'choice' ? 'Em chọn một đáp án nhé.' : 'Em nhập số, ví dụ 12 hoặc 12,5.'}</div>`);
    tries++;
    if (g.ok) {
      $('fb').innerHTML =
        `<div class="okb">✓ Đúng${tries > 1 ? ' (sau khi xem lại)' : ''}. ${q.sol || ''}</div>`;
      return after(finish(g, a));
    }
    if (tries === 1) {
      ev('retry', { sk: id, e: g.e });
      $('fb').innerHTML = '<div class="hint warn">Chưa đúng. Em xem lại nhé.</div>';
      return;
    }
    // Sai lần 2: dẫn em đi từng bước nhỏ (em tự gõ kết quả từng bước), xong mới hiện lời giải (giống Toán 7)
    if (q.steps && q.steps.length) {
      const tEnd = Date.now();
      root.querySelectorAll('input, button').forEach((z) => (z.disabled = true));
      $('acts').innerHTML = '';
      $('fb').innerHTML =
        `<div class="nob"><b>Chưa đúng.</b>${g.note ? ' ' + esc(g.note) + '.' : ''} Mình làm lại từng bước nhé.</div><div id="stp"></div>`;
      return runSteps($('stp'), q, {
        ev: (t, d) => ev(t, { sk: id, ...d }),
        onDone: (r) => {
          $('fb').insertAdjacentHTML('beforeend', `<div class="okb"><b>Lời giải:</b> ${q.sol || ''}</div>`);
          after(finish({ ...g, steps: r.steps }, a, tEnd));
          if ($('nx')) $('nx').focus();
        },
      });
    }
    $('fb').innerHTML =
      `<div class="nob"><b>Chưa đúng.</b>${g.note ? ' ' + esc(g.note) + '.' : ''}<br><b>Lời giải:</b> ${q.sol || ''}</div>`;
    after(finish(g, a));
  };
  $('chk').onclick = go;
  root.querySelectorAll('input').forEach(
    (i) =>
      (i.onkeydown = (e) => {
        if (e.key === 'Enter') go(); // không trả về false: handler on… trả false là huỷ phím, em không gõ được
      }),
  );
}
function milestone(id, h, p) {
  width(true);
  app().innerHTML = `<div class="center"><div class="sect">Tự luyện · ${esc(SKILL[id].name)}</div><h1>${h}</h1><div class="card hero"><p>${p}</p>${barHTML(skS(id))}</div><div class="row"><button class="btn pri" id="m">Luyện dạng khác</button><button class="btn" id="h">Về trang chính</button></div></div>`;
  $('m').onclick = practiceHome;
  $('h').onclick = home;
}
function stopScreen(id, lvl) {
  const s = skS(id);
  const rows = (s.recent || [])
    .slice(-3)
    .map(
      (r) =>
        `<tr><td>${esc(r.q)}</td><td>${esc(r.a)}</td><td>${r.first ? 'đúng ngay' : r.ok ? 'đúng sau xem lại' : 'chưa đúng'}</td></tr>`,
    )
    .join('');
  if (lvl === 'lvl2') {
    width(true);
    app().innerHTML = `<div class="center"><h1>Dạng này chị sẽ giảng cho em</h1><div class="card"><p>Có những dạng cần chị giảng trực tiếp mới dễ hiểu. Đây không phải lỗi của em. Chị đã được báo và sẽ giảng <b>${esc(SKILL[id].name)}</b> cho em.</p><p>Hôm nay mình tạm để dạng này lại, em sang dạng khác nhé.</p></div><div class="row"><button class="btn pri" id="m">Sang dạng khác</button><button class="btn" id="h">Về trang chính</button></div></div>`;
    $('m').onclick = practiceHome;
    $('h').onclick = home;
    return;
  }
  width(true);
  app().innerHTML = `<div class="sect">Tự luyện · ${esc(SKILL[id].name)}</div><h1>Dạng này em đang rối</h1><div class="card"><p>Mình xem lại mấy câu vừa làm nhé.</p><table class="t"><tr><th>Câu</th><th>Em trả lời</th><th><span class="sr">Kết quả</span></th></tr>${rows}</table></div><div class="card">${cardHTML(id)}</div><div class="row"><button class="btn pri" id="m" disabled>Làm tiếp (${STOP.WAIT_S})</button><button class="btn" id="h">Về trang chính</button></div>`;
  $('h').onclick = home;
  let n = STOP.WAIT_S;
  const b = $('m');
  const t = setInterval(() => {
    n--;
    if (!b.isConnected) return clearInterval(t);
    if (n <= 0) {
      clearInterval(t);
      b.disabled = false;
      b.textContent = 'Làm tiếp';
    } else b.textContent = `Làm tiếp (${n})`;
  }, 1000);
  b.onclick = () => practice(id);
}

// ---------- luyện đề ----------
const deS = (n) => {
  S.de = S.de || {};
  return (S.de[n] = S.de[n] || { res: {}, done: false });
};
function deMenu() {
  CUR = null;
  chrome(true);
  width(false);
  ev('view', { s: 'de_menu' });
  const tiles = [];
  let nd = 0;
  for (let n = 1; n <= DE9_N; n++) {
    const D = (S.de || {})[n];
    const items = deItems(makeDe(n));
    const done = D ? Object.keys(D.res).length : 0;
    const okf = D ? Object.values(D.res).filter((r) => r.first).length : 0;
    if (D && D.done) nd++;
    const st = D && D.done ? 'done' : done ? 'going' : '';
    tiles.push(
      `<button class="detile ${st}" data-n="${n}"><span class="nm">Đề ${n}</span><span class="pill ${st === 'done' ? 'ok' : st ? 'mid' : ''}">${st === 'done' ? 'Đã xong' : st ? 'Đang làm' : 'Chưa làm'}</span><span class="bar thin" aria-hidden="true"><i style="width:${D && D.done ? 100 : pct(done, items.length)}%"></i></span><span class="small mut">${D && D.done ? `Đúng ngay ${okf}/${items.length} ý` : done ? `Đã làm ${done}/${items.length} ý` : `${items.length} ý chấm trên web`}</span></button>`,
    );
  }
  app().innerHTML = `<div class="pagehead"><div><div class="sect">Bước 3</div><h1>Luyện đề kiểu Hà Nội</h1></div><button class="btn ghost" id="h">← Về trang chính</button></div>
  <div class="card hero"><p>Mỗi đề theo khung đề kiểm tra chung học kỳ I của Hà Nội: Câu I biểu thức chứa căn, Câu II phương trình, bất phương trình và bài toán lập hệ, Câu III tỉ số lượng giác và bài thực tế, Câu IV hình học.</p><p class="small mut">Trên web chấm các ý có đáp số (khoảng 7,5 điểm). Phần chứng minh hình và Câu V em làm vào vở.</p>${meter('Đề đã xong', `${nd}/${DE9_N}`, pct(nd, DE9_N), true)}</div>
  <div class="degrid">${tiles.join('')}</div>`;
  $('h').onclick = home;
  app()
    .querySelectorAll('[data-n]')
    .forEach((b) => (b.onclick = () => deRun(+b.dataset.n)));
}
function deRun(n, queue) {
  const De = makeDe(n);
  const D = deS(n);
  const items = deItems(De);
  const todo = queue || items.filter((it) => !D.res[it.id]).map((it) => it.id);
  if (!todo.length) {
    if (!D.done) {
      D.done = Date.now();
      ev('de_done', { de: n });
      save();
    }
    return deResult(n);
  }
  const it = items.find((x) => x.id === todo[0]);
  const cau = De.caus.find((c) => c.id === it.cau);
  const t0 = Date.now();
  let tries = 0;
  CUR = { t: 'de', n, id: it.id, q: it };
  const pos = items.findIndex((x) => x.id === it.id);
  width(true);
  const dots = items
    .map(
      (x) =>
        `<i class="${x.id === it.id ? 'c' : D.res[x.id] ? (D.res[x.id].skip ? 's' : 'd') : ''}" title="Ý ${x.cau}.${x.lab}"></i>`,
    )
    .join('');
  app().innerHTML = `<div class="qhead"><div><div class="sect">Luyện đề · Đề ${n}</div><div class="tt">${esc(cau.title)}</div></div><button class="btn ghost sm" id="out">Thoát đề</button></div>
  <div class="lbar"><div class="meter" style="margin:0"><div class="lab"><span>Ý ${pos + 1}/${items.length}</span><span class="small mut">đã trả lời ${Object.values(D.res).filter((r) => !r.skip).length} · để sau ${Object.values(D.res).filter((r) => r.skip).length}</span></div><div class="ydots" role="img" aria-label="Đang ở ý ${pos + 1} trên ${items.length} ý">${dots}</div></div></div>
  <div class="card q">${cau.de ? `<div class="qq de">${cau.de}</div>` : ''}${cau.fig ? fig(cau.fig) : ''}<div class="ask"><b>${it.cau}.${it.lab})</b> ${it.ask || ''}</div>${it.fig && !cau.fig ? fig(it.fig) : ''}<div class="anslab" id="al">Câu trả lời của em</div><div class="cur" role="group" aria-labelledby="al">${inputFor(it)}</div><div id="fb" class="fb" aria-live="polite"></div>
  <div class="row" id="acts"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Để sau</button></div></div>`;
  const root = app().querySelector('.cur');
  const fi = root.querySelector('input');
  if (fi) fi.focus();
  const read = reader(it, root);
  $('out').onclick = deMenu;
  const rest = () => (queue ? queue.slice(1) : null);
  $('skip').onclick = () => {
    D.res[it.id] = { skip: true, t: Date.now() };
    save();
    deRun(n, rest());
  };
  const done = (g, a) => {
    D.res[it.id] = {
      ok: g.ok,
      first: g.ok && tries === 1,
      a: a == null ? null : shownA(it, a),
      e: g.e,
      t: Date.now(),
    };
    log({
      src: 'de',
      de: n,
      id: it.id,
      sk: it.skill,
      q: strip(it.ask || '').slice(0, 300),
      a: D.res[it.id].a,
      ok: g.ok,
      first: D.res[it.id].first,
      tries,
      e: g.e,
      ms: Date.now() - t0,
    });
    save();
    $('acts').innerHTML =
      `<button class="btn pri" id="nx">Ý tiếp</button><button class="btn ghost" id="out2">Thoát đề</button>`;
    root.querySelectorAll('input, button').forEach((z) => (z.disabled = true));
    $('nx').onclick = () => deRun(n, rest());
    $('out2').onclick = deMenu;
    $('nx').focus();
  };
  const go = () => {
    const a = read();
    const g = gradeQ(it, a);
    if (!g)
      return ($('fb').innerHTML =
        `<div class="hint warn">${it.kind === 'expr' ? 'Em gõ biểu thức theo x, ví dụ (2√x − 1)/(√x + 3).' : it.kind === 'ans' ? FMT : 'Em nhập số, ví dụ 12 hoặc 12,5.'}</div>`);
    tries++;
    if (g.ok) {
      $('fb').innerHTML = `<div class="okb">✓ Đúng${tries > 1 ? ' (sau khi xem lại)' : ''}.</div>`;
      return done(g, a);
    }
    if (tries === 1) {
      $('fb').innerHTML = '<div class="hint warn">Chưa đúng. Em xem lại nhé.</div>';
      return;
    }
    $('fb').innerHTML =
      `<div class="nob"><b>Chưa đúng.</b>${g.note ? ' ' + esc(g.note) + '.' : ''}<br><b>Lời giải:</b> ${it.sol || ''}</div>`;
    done(g, a);
  };
  $('chk').onclick = go;
  root.querySelectorAll('input').forEach(
    (i) =>
      (i.onkeydown = (e) => {
        if (e.key === 'Enter') go(); // không trả về false: handler on… trả false là huỷ phím, em không gõ được
      }),
  );
}
function deResult(n) {
  CUR = null;
  const De = makeDe(n);
  const D = deS(n);
  const items = deItems(De);
  ev('view', { s: 'de_result', de: n });
  const tot = items.reduce((s, it) => s + it.diem, 0);
  const got = items.reduce((s, it) => s + (D.res[it.id] && D.res[it.id].first ? it.diem : 0), 0);
  const wrong = items.filter((it) => !(D.res[it.id] && D.res[it.id].first)).map((it) => it.id);
  const st = (r) =>
    !r
      ? 'chưa làm'
      : r.skip
        ? 'để sau'
        : r.first
          ? '<span class="ok">Đúng ngay</span>'
          : r.ok
            ? 'Đúng sau khi xem lại'
            : '<span class="no">Chưa đúng</span>';
  const pt = (x) => String(+x.toFixed(2)).replace('.', ',');
  width(true);
  app().innerHTML = `<div class="pagehead"><div><div class="sect">Luyện đề · Đề ${n}</div><h1>Đề ${n} · kết quả</h1></div></div><div class="card hero"><p>Đúng ngay <b>${pt(got)} / ${pt(tot)} điểm</b> của các ý chấm trên web.</p>${meter('Điểm đúng ngay', `${pt(got)}/${pt(tot)}`, pct(got, tot))}<p class="small">${esc(De.caus[3].paper)}</p></div>
  <div class="card">${De.caus
    .map(
      (c) =>
        `<h2 style="margin-top:12px">${esc(c.title)}</h2><table class="t">${c.ys
          .map((y) => {
            const it = items.find((x) => x.cau === c.id && x.lab === y.lab);
            return `<tr><td>${c.id}.${y.lab}) ${esc(strip(y.ask || '').slice(0, 120))}</td><td>${st(D.res[it.id])}</td></tr>`;
          })
          .join('')}</table>`,
    )
    .join('')}</div>
  <div class="row">${wrong.length ? '<button class="btn pri" id="redo">Làm lại các ý chưa đúng ngay</button>' : ''}<button class="btn" id="m">Chọn đề khác</button><button class="btn" id="h">Về trang chính</button></div>`;
  $('h').onclick = home;
  $('m').onclick = deMenu;
  if ($('redo'))
    $('redo').onclick = () => {
      ev('de_redo', { de: n, n: wrong.length });
      deRun(n, wrong.slice());
    };
}

window.__t9app = {
  get S() {
    return S;
  },
  get cur() {
    return CUR;
  },
  home,
  practice,
  deRun,
};
boot();
