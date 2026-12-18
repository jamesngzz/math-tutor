// Web ôn thi HK1 Toán 9 ở /toan9 (tách hẳn khỏi web Toán 7: cookie riêng, API /api/t9/*, mã em T9-…).
// Khuôn giống Toán 7: đăng nhập → trang chính → bài chẩn đoán → tự luyện theo dạng → luyện đề. Chưa có trò chơi.
import { mkRng } from '../../generators/core.js';
import {
  diagMount,
  diagProgress,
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
  ICON,
  watchFocusAndPaste,
  deviceInfo,
} from './diag.js';
import { SKILLS, SKILL, CHUONG, DIAG_MAP } from './skills.js';
import { CARDS } from './cards.js';
import { newSkill, update, stopCheck, locked, need, vnDay, P0, STOP } from './engine.js';
import { makeDe, deItems, DE9_N } from './de9.js';
import { showAns, parseNum as numOf } from './ans.js';
import { mergeT9 } from './merge9.js';
import { runSteps } from './steps9.js';
import { runGuide9, GUIDES9, GUIDE9_IDS, guideFig9 } from './guide9.js';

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
// Gộp VÀO CHÍNH object S (giữ nguyên các object con): màn đang làm câu/đề giữ tham chiếu tới learn, sk[id], de[n];
// nếu thay bằng object mới thì phần ghi sau khi gộp rơi vào object cũ và mất (lỗi soát 15/12).
const keepInto = (old, neu) => {
  if (
    !old ||
    !neu ||
    typeof old !== 'object' ||
    typeof neu !== 'object' ||
    Array.isArray(old) ||
    Array.isArray(neu)
  )
    return neu;
  if (old === neu) return old;
  for (const k of Object.keys(old)) if (!(k in neu)) delete old[k];
  for (const [k, v] of Object.entries(neu)) old[k] = keepInto(old[k], v);
  return old;
};
function mergeIn(srv) {
  const mine = (S.nlogs || 0) - BASE_N;
  S = keepInto(S, mergeT9({ ...S }, srv));
  S.nlogs = Math.max(S.nlogs || 0, ((srv && srv.nlogs) || 0) + Math.max(0, mine));
  BASE_N = (srv && srv.nlogs) || 0;
}
// Bản sao trên trình duyệt (giống Toán 7 giữ trạng thái ở localStorage): mất mạng rồi đóng trang, hoặc hết phiên giữa
// chừng, lần vào sau gộp bản này với bản máy chủ, không mất phần chưa gửi.
const LK = () => 't9s:' + ((S && S.code) || '');
function backup(pending) {
  if (!S || !S.code) return;
  try {
    localStorage.setItem(LK(), JSON.stringify({ pending, base: BASE_N, s: S }));
  } catch {
    // bộ nhớ đầy: vẫn chạy, chỉ không có bản dự phòng
  }
}
function save() {
  backup(true);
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
      const body = JSON.stringify({ state: S, baseRev: REV });
      // keepalive chỉ khi vừa giới hạn 64KB của trình duyệt; lớn hơn thì gửi thường (bản dự phòng localStorage lo phần còn lại)
      const r = await api('state', { method: 'PUT', keepalive: !!keep && body.length < 60000, body });
      if (r.status === 200) {
        REV = r.body.rev;
        BASE_N = S.nlogs || 0;
        if (!dirty) backup(false);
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
        // hết phiên (ví dụ chị vừa tạo link mới): bản trên máy này đã giữ ở localStorage, đăng nhập lại là gộp lên
        syncState('err');
        backup(true);
        return login('Phiên đăng nhập đã hết. Em đăng nhập lại nhé, phần vừa làm vẫn còn trên máy này.');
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
    _c: S ? S.code : null,
    t: Date.now(),
    cid: `${SID}-${Date.now().toString(36)}-${cidN++}`,
    sid: SID,
    v: APP_V,
  });
  qsave();
}
let flushing = false;
async function flush(keep) {
  if (!Q.length || !S || (flushing && !keep)) return;
  // keepalive: trình duyệt giới hạn 64KB cho mọi yêu cầu đang chờ, nên gửi ít (Toán 7: 30 sự kiện)
  // chỉ gửi sự kiện của em đang đăng nhập (máy dùng chung: không gửi sự kiện của em trước dưới phiên em sau)
  const mine = Q.filter((e) => !e._c || e._c === S.code);
  if (!mine.length) return;
  const batch = mine.slice(0, keep ? 30 : 200);
  flushing = true;
  try {
    const r = await fetch('/api/t9/events', {
      method: 'POST',
      credentials: 'same-origin',
      keepalive: !!keep,
      headers: { 'content-type': 'application/json', 'x-app-version': APP_V },
      // eslint-disable-next-line @typescript-eslint/no-unused-vars -- _c chỉ để lọc trong máy, không gửi
      body: JSON.stringify({ events: batch.map(({ _c, ...e }) => e) }),
    });
    if (r.ok) {
      const result = await r.json().catch(() => null);
      // Backend mới ACK từng cid (kể cả bản trùng). Event bị parser từ chối phải ở lại hàng chờ,
      // không được xoá cả batch như trước. Nhánh rejected=0 giữ tương thích lúc deploy cuốn chiếu.
      const acknowledged = Array.isArray(result?.acknowledged)
        ? new Set(result.acknowledged)
        : result?.rejected === 0
          ? new Set(batch.map((e) => e.cid))
          : new Set();
      // sự kiện bị từ chối vĩnh viễn (dropped) cũng xoá khỏi hàng chờ: gửi lại vẫn bị từ chối
      for (const c of Array.isArray(result?.dropped) ? result.dropped : []) acknowledged.add(c);
      Q = Q.filter((e) => !acknowledged.has(e.cid));
      qsave();
    }
  } catch {
    // thử lại lần sau
  } finally {
    flushing = false;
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
      lastAct = Date.now(); // cuộn chuột cũng là đang hoạt động (soát 15/12: trước đây bật/tắt "ngồi im" liên tục)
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
watchFocusAndPaste(() => !!S, ev);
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
  let local = null;
  try {
    local = JSON.parse(localStorage.getItem(LK()) || 'null');
  } catch {
    local = null;
  }
  if (local && local.pending && local.s && local.s.code === S.code) {
    // còn phần chưa gửi từ lần trước (mất mạng, hết phiên): gộp với bản máy chủ rồi gửi lên
    const srv = S;
    S = local.s;
    BASE_N = local.base || 0;
    mergeIn(srv);
    ev('restore_local', { nlogs: S.nlogs });
    save();
  } else if (!r.body.state) save();
  else backup(false);
  ev('open', { ...deviceInfo(), rev: REV });
  home();
}
function login(msg = '') {
  S = null;
  chrome(false);
  app().dataset.w = '';
  app().innerHTML = `<div class="auth"><div class="side"><div class="sin">${BRAND}
  <h2>Ôn đúng phần em còn hổng trước bài kiểm tra cuối học kỳ I.</h2>
  <ol><li><span class="tile">${ICON('diag', 20)}</span><span><b>Bài chẩn đoán</b><span class="small">Khoảng 40 phút, biết em chắc dạng nào, hổng dạng nào.</span></span></li>
  <li><span class="tile">${ICON('luyen', 20)}</span><span><b>Tự luyện theo dạng</b><span class="small">${SKILLS.length} dạng của học kỳ I, mỗi câu là câu mới.</span></span></li>
  <li><span class="tile">${ICON('de', 20)}</span><span><b>Luyện đề kiểu Hà Nội</b><span class="small">${DE9_N} đề theo khung đề chung của Sở.</span></span></li></ol></div></div>
  <div class="form"><div class="fin"><div class="eyebrow">Đăng nhập</div><h1>Ôn thi học kỳ I · Toán 9</h1><p class="mut">Em đăng nhập bằng mã và mật khẩu chị gửi.</p>
  <form id="lf" novalidate><label class="fld">Mã của em<input class="inp" id="lc" autocomplete="username" placeholder="T9-…" maxlength="20" autocapitalize="characters" spellcheck="false"></label>
  <label class="fld">Mật khẩu<input class="inp" id="lp" type="password" autocomplete="current-password" maxlength="64"></label>
  <div id="msg" class="small" role="alert">${esc(msg)}</div><div class="row"><button class="btn pri lg full" type="submit">Vào học</button></div></form></div></div></div>`;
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
const hhmm = (t) => new Date(t).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
let SAVED_AT = 0;
function paintSaved() {
  const el = $('fsave');
  if (el) el.textContent = SAVED_AT ? `Đã lưu lúc ${hhmm(SAVED_AT)}` : '';
}
window.addEventListener('t9sync', (e) => {
  const st = e.detail && e.detail.st;
  if (!SYNC[st]) return;
  SYNC_ST = st;
  if (st === 'ok') SAVED_AT = Date.now();
  paintSync();
  paintSaved();
});
// Tab điều hướng: trên laptop nằm ở thanh trên; dưới 980px thành thanh tab dưới đáy (cùng một phần tử, CSS đổi chỗ).
const TABS = [
  ['home', 'home', 'Trang chủ'],
  ['diag', 'diag', 'Chẩn đoán'],
  ['luyen', 'luyen', 'Tự luyện'],
  ['de', 'de', 'Luyện đề'],
];
let NAV = 'home';
function setNav(k) {
  NAV = k;
  document.querySelectorAll('[data-nav]').forEach((b) => {
    const on = b.dataset.nav === k;
    b.classList.toggle('on', on);
    if (on) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
}
function chrome(on, nav) {
  let h = $('hdr');
  let f = $('ftr');
  document.body.classList.toggle('in-app', !!on);
  document.body.classList.toggle('is-auth', !on);
  if (!on) {
    if (h) h.hidden = true;
    if (f) f.hidden = true;
    return;
  }
  if (!h) {
    h = document.createElement('header');
    h.id = 'hdr';
    h.className = 'hdr';
    document.body.insertBefore(h, app());
  }
  if (!f) {
    f = document.createElement('footer');
    f.id = 'ftr';
    f.className = 'ftr';
    f.innerHTML = `<div class="in"><span>Toán 9 · Ôn thi học kỳ I · sách Kết nối tri thức</span><span id="fsave"></span></div>`;
    app().insertAdjacentElement('afterend', f);
  }
  h.hidden = false;
  f.hidden = false;
  if (h.dataset.code !== S.code) {
    h.dataset.code = S.code;
    h.innerHTML = `<div class="in">${BRAND}<nav class="tabs" aria-label="Mục chính">${TABS.map(([k, ic, t]) => `<button class="tab" type="button" id="tab-${k}" data-nav="${k}">${ICON(ic, 20)}<span>${t}</span></button>`).join('')}</nav><span class="hright"><span class="who"><span class="lbl">Em: </span><b>${esc(S.code)}</b></span><span class="sync" id="sync" role="status"><span class="sdot"></span><span class="lbl"></span></span><button class="btn sm hbtn" id="lo" aria-label="Đăng xuất" title="Đăng xuất">${ICON('out', 16)}<span class="lbl">Đăng xuất</span></button></span></div>`;
    $('lo').onclick = logout;
    const GO = { home, diag, luyen: practiceHome, de: deMenu };
    h.querySelectorAll('[data-nav]').forEach((b) => (b.onclick = () => GO[b.dataset.nav]()));
  }
  if (nav) setNav(nav);
  else setNav(NAV);
  paintSync();
  paintSaved();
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
// 'Chương I · Phương trình…' → 'Phương trình…' và 'Chương I'
const chName = (name) => String(name).replace(/^[^·]*·\s*/, '');
const chNo = (name) => String(name).replace(/\s*·.*$/, '');
// đầu trang: (nút quay lại) + mục nhỏ + tiêu đề, căn cùng một hàng
const phead = (ey, title, back, right = '') =>
  `<div class="phead">${back ? `<button class="iconbtn" type="button" id="${back[0]}" aria-label="${back[1]}" title="${back[1]}">${ICON('back')}</button>` : ''}<div class="pt"><div class="eyebrow">${ey}</div><h1>${title}</h1></div><span class="sp"></span>${right}</div>`;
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
  leaveItem();
  CUR = null;
  chrome(true, 'home');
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
          ? `Em đã làm ${diagProgress(d).done}/${diagProgress(d).total} câu, tiến độ đã lưu.`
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
      return `<li><span class="tile sm" aria-hidden="true">${ICON('ch' + ch, 18)}</span><div class="chx"><div class="lab"><span>${esc(chName(name))}</span><span class="mut">${m}/${ks.length}</span></div><div class="bar thin"><i style="width:${pct(m, ks.length)}%"></i></div></div></li>`;
    })
    .join('');
  const sug = dDone ? weakList(3) : [];
  // em mới (chưa làm gì): không phô dãy số 0, nói rõ ba bước
  const fresh = !d && !S.nlogs && !des;
  const road = `<ol class="road">${['Chẩn đoán', 'Tự luyện', 'Luyện đề']
    .map(
      (t, i) =>
        `<li class="${(dDone ? (w ? 1 : 2) : 0) === i ? 'on' : i < (dDone ? (w ? 1 : 2) : 0) ? 'past' : ''}"><span>${i + 1}</span>${t}</li>`,
    )
    .join('')}</ol>`;
  const stepIc = (ic, done) =>
    `<span class="ic" aria-hidden="true">${done ? ICON('check', 18) : ICON(ic, 18)}</span>`;
  app().innerHTML = `<section class="welcome"><div><div class="eyebrow">Toán 9 · Ôn học kỳ I</div><h1>Chào em ${esc(S.code)}</h1>
   <p class="lead">${dDone ? 'Hôm nay mình luyện tiếp phần em còn hổng nhé.' : fresh ? 'Ba bước để ôn đúng phần em còn hổng. Mình bắt đầu bằng bài chẩn đoán nhé.' : 'Mình bắt đầu bằng bài chẩn đoán để biết em cần ôn phần nào nhé.'}</p>
   ${fresh ? road : `<div class="pills"><span class="pill"><b>${c.m}/${N}</b> dạng thạo</span><span class="pill"><b>${c.p}</b> dạng gần thạo</span><span class="pill"><b>${des}/${DE9_N}</b> đề đã xong</span></div>`}</div>
   <div class="cta"><div class="ey">${nx.ey}</div><button class="btn gold lg full" id="next">${nx.t} ${ICON('next')}</button><p class="small">${nx.s}</p></div></section>
  <div class="dash"><div>
   <section class="card stepc${dDone ? ' done' : ' next'}" aria-labelledby="h-s1">${stepIc('diag', dDone)}
    <div class="ttl"><div><div class="eyebrow">Bước 1</div><h2 id="h-s1">Bài chẩn đoán</h2></div><span class="pill ${dDone ? 'ok' : dGoing ? 'mid' : ''}">${dDone ? 'Đã xong' : dGoing ? 'Đang làm' : 'Chưa làm'}</span><span class="sp"></span><button class="btn sm" id="dg">${dDone ? 'Xem kết quả' : dGoing ? 'Làm tiếp' : 'Bắt đầu'}</button></div>
    <p class="small mut">Làm một lần, khoảng 40 phút, để biết em chắc dạng nào, hổng dạng nào.</p>
    ${meter('Tiến độ', dDone ? 'Xong' : dGoing ? `${diagProgress(d).done}/${diagProgress(d).total} câu` : 'Chưa bắt đầu', dDone ? 100 : dGoing ? pct(diagProgress(d).done, diagProgress(d).total) : 0)}</section>
   <section class="card stepc${dDone && w ? ' next' : ''}" aria-labelledby="h-s2">${stepIc('luyen', false)}
    <div class="ttl"><div><div class="eyebrow">Bước 2</div><h2 id="h-s2">Tự luyện theo dạng</h2></div><span class="sp"></span><button class="btn sm" id="lu">Vào tự luyện</button></div>
    <p class="small mut">${N} dạng của học kỳ I. Mỗi câu là câu mới; máy theo dõi độ chắc từng dạng.</p>
    ${fresh ? '' : meter(`Dạng đã thạo · gần thạo ${c.p} · đang luyện ${c.w}`, `${c.m}/${N}`, pct(c.m, N))}
    ${dDone ? '' : '<p class="notice">Nên làm bài chẩn đoán trước: máy sẽ biết em bắt đầu từ dạng nào. Em vẫn vào tự luyện được.</p>'}</section>
   <section class="card stepc" aria-labelledby="h-s3">${stepIc('de', false)}
    <div class="ttl"><div><div class="eyebrow">Bước 3</div><h2 id="h-s3">Luyện đề kiểu Hà Nội</h2></div><span class="sp"></span><button class="btn sm" id="de">Vào luyện đề</button></div>
    <p class="small mut">${DE9_N} đề theo khung đề chung của Sở (5 câu, 90 phút). Web chấm các ý có đáp số.</p>
    ${fresh ? '' : meter('Đề đã xong', `${des}/${DE9_N}`, pct(des, DE9_N), true)}</section>
  </div><div>
   ${
     sug.length
       ? `<section class="card" aria-labelledby="h-sg"><h3 id="h-sg">${ICON('target')}Nên luyện tiếp</h3><p class="small mut">Theo bài chẩn đoán và các câu em đã làm.</p><div class="sugl">${sug.map((k) => `<button class="skrow" data-s="${k.id}"><span class="dot ${ST_DOT(learnS().sk[k.id], Date.now())}" aria-hidden="true"></span><span class="tx"><span class="nm">${esc(k.name)}</span><span class="st">${ST_TXT(learnS().sk[k.id], Date.now())}</span></span>${ICON('next', 18)}</button>`).join('')}</div></section>`
       : `<section class="card" aria-labelledby="h-why"><h3 id="h-why">${ICON('bulb')}Vì sao làm chẩn đoán trước?</h3><p class="small">Bài chẩn đoán cho máy biết em đã chắc dạng nào. Khi em vào tự luyện, máy gợi ý đúng dạng em còn hổng, em không mất thời gian luyện lại phần đã chắc.</p></section>`
   }
   <section class="card" aria-labelledby="h-ch"><h3 id="h-ch">${ICON('list')}Dạng đã thạo theo chương</h3><ul class="chl">${chs}</ul></section>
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
  leaveItem();
  chrome(true, 'diag');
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
// Câu tự luyện đang dở mà em đã sai: rời màn thì ghi kết quả (chưa đúng ngay) trước khi chuyển
let LEAVE = null;
function leaveItem() {
  const f = LEAVE;
  LEAVE = null;
  if (f) f();
}
// ---------- bài hình dẫn từng bước (D-017, Hộp đồ nghề lớp 9) ----------
const g9Done = (id) => (S.g9done || []).filter((r) => r.id === id).length;
// tên bài: 'AF · AB = AE · AC' → 'Chứng minh AF · AB = AE · AC'; 'Bốn điểm…' → 'Chứng minh bốn điểm…'
const gName = (n) => 'Chứng minh ' + (/^[A-ZĐÀ-Ỹ][a-zà-ỹ]/.test(n) ? n[0].toLowerCase() + n.slice(1) : n);
function guideList() {
  const byFig = {};
  GUIDE9_IDS.forEach((id) => (byFig[GUIDES9[id].src] = byFig[GUIDES9[id].src] || []).push(id));
  const run = (id) => S.g9run && S.g9run.id === id;
  const row = (id) =>
    `<button class="skrow grow${g9Done(id) ? ' ok' : ''}" data-g="${id}"><span class="dot ${g9Done(id) ? 'ok' : run(id) ? 'mid' : 'unk'}" aria-hidden="true"></span><span class="tx"><span class="nm">${esc(gName(GUIDES9[id].name))}</span><span class="st">${g9Done(id) ? 'Đã làm' : run(id) ? 'Đang làm dở' : 'Chưa làm'}</span></span>${ICON('next', 18)}</button>`;
  const groups = Object.entries(byFig)
    .map(([, ids], gi) => {
      const { de, hinh } = guideFig9(ids[0]);
      const t = strip(de);
      return `<div class="figgrp"><div class="thumb" aria-hidden="true">${hinh ? fig(hinh) : ''}</div><div class="fgx"><div class="eyebrow">Hình ${gi + 1}</div><p class="small mut fde">${esc(t.length > 120 ? t.slice(0, 118) + '…' : t)}</p><div class="glist">${ids.map(row).join('')}</div></div></div>`;
    })
    .join('');
  return `<section class="card chcard" id="g9list"><div class="chhead"><span class="tile" aria-hidden="true">${ICON('ch5', 22)}</span><div><div class="eyebrow">Câu IV · phần chứng minh</div><h2>Bài hình dẫn từng bước</h2></div><span class="sp"></span><span class="small mut">xong ${GUIDE9_IDS.filter(g9Done).length}/${GUIDE9_IDS.length}</span></div><p class="small mut">Chị dẫn em đi từng bước: chọn hướng chứng minh trong Hộp đồ nghề, tự gõ tên góc, tam giác, các cặp bằng nhau, rồi trình bày.</p><div class="figlist">${groups}</div></section>`;
}
function guideOpen(id) {
  CUR = { t: 'guide', id };
  width(true);
  setNav('luyen');
  app().innerHTML = `${phead('Tự luyện · Bài hình dẫn từng bước', esc(gName(GUIDES9[id].name)), ['gback', 'Về danh sách dạng'])}<div id="g9"></div>`;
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
// Ba dạng đề Hà Nội không ra (chị chốt 14/12): vẫn luyện được, gắn nhãn nhỏ
const RARE = { C6: 1, D6: 1, P5: 1 };
function practiceHome() {
  leaveItem();
  CUR = null;
  const L = learnS();
  chrome(true, 'luyen');
  width(false);
  const dDone = !!(S.diag && S.diag.done);
  const noDiag = dDone
    ? ''
    : `<div class="card flat notice sugbox"><span class="ntx">${ICON('alert')}<span>Em chưa làm bài chẩn đoán. Nên làm trước (khoảng 40 phút) để máy biết em bắt đầu từ dạng nào.</span></span><button class="btn sm" id="dg2">Làm bài chẩn đoán</button></div>`;
  if (!L.intro) {
    width(true);
    const chList = Object.entries(CHUONG)
      .map(
        ([ch, name]) =>
          `<li><span class="tile sm" aria-hidden="true">${ICON('ch' + ch, 18)}</span><span><b>${esc(chNo(name))}</b><span class="small mut">${esc(chName(name))} · ${SKILLS.filter((k) => String(k.ch) === ch).length} dạng</span></span></li>`,
      )
      .join('');
    app().innerHTML = `${phead('Bước 2 · Tự luyện', 'Tự luyện theo dạng')}
    <div class="work"><div class="wmain">${noDiag}<section class="card onb"><h2>Luật tự luyện</h2><p class="small mut">Đọc một lần trước khi bắt đầu. Lúc nào cũng mở lại được ở trang danh sách dạng.</p>
    <ol class="feat">${RULES_HTML}</ol>
    <div class="cta-box"><div class="row"><button class="btn pri lg" id="go">Bắt đầu tự luyện ${ICON('next')}</button></div></div></section></div>
    <aside class="wside"><section class="card side"><h3>Em sẽ luyện</h3><p class="small mut">${SKILLS.length} dạng của học kỳ I, chia theo 5 chương.</p><ul class="facts">${chList}</ul></section></aside></div>`;
    $('go').onclick = () => {
      L.intro = true;
      save();
      const id = AFTER_INTRO;
      AFTER_INTRO = null;
      if (id) practice(id);
      else practiceHome();
    };
    if ($('dg2')) $('dg2').onclick = diag;
    $('go').focus();
    return;
  }
  const now = Date.now();
  const w = weakest();
  const c = counts();
  const sugIds = dDone ? weakList(3).map((k) => k.id) : [];
  const groups = Object.entries(CHUONG)
    .map(([ch, name]) => {
      const ks = SKILLS.filter((k) => String(k.ch) === ch);
      const m = ks.filter((k) => L.sk[k.id] && L.sk[k.id].mast).length;
      return `<section class="card chcard"><div class="chhead"><span class="tile" aria-hidden="true">${ICON('ch' + ch, 22)}</span><div><div class="eyebrow">${esc(chNo(name))}</div><h2>${esc(chName(name))}</h2></div><span class="sp"></span><span class="chm"><span class="small mut">thạo ${m}/${ks.length}</span><span class="bar thin" aria-hidden="true"><i style="width:${pct(m, ks.length)}%"></i></span></span></div><div class="skgrid">${ks
        .map((k) => {
          const s = L.sk[k.id];
          const cls = s && (s.mast || s.pend) ? ' ok' : w && w.id === k.id ? ' sug' : '';
          const tags = [
            s && s.n ? `<span class="tag">Đã làm ${s.n} câu</span>` : '',
            !(s && (s.mast || s.pend)) && sugIds.includes(k.id)
              ? '<span class="tag gold">Nên luyện</span>'
              : '',
            RARE[k.id] ? '<span class="tag rare">ít gặp trong đề HN</span>' : '',
          ].join('');
          return `<button class="skrow${cls}" data-k="${k.id}" ${locked(s, now) ? 'disabled' : ''}><span class="dot ${ST_DOT(s, now)}" aria-hidden="true"></span><span class="tx"><span class="nm">${esc(k.name)}</span><span class="st">${ST_TXT(s, now)}</span>${s && s.n ? `<span class="bar thin" aria-hidden="true"><i style="width:${Math.round(s.p * 100)}%"></i></span>` : ''}${tags ? `<span class="tags">${tags}</span>` : ''}</span></button>`;
        })
        .join('')}</div></section>`;
    })
    .join('');
  const stat = (n, t, cls) => `<div class="stat ${cls}"><b>${n}</b><span>${t}</span></div>`;
  app().innerHTML = `${phead('Bước 2 · Tự luyện', 'Tự luyện theo dạng')}
  <div class="work"><div class="wmain">${noDiag}${groups}${guideList()}</div>
  <aside class="wside">
  ${w ? `<section class="card side hero"><div class="eyebrow">${ICON('target', 16)} Gợi ý cho em</div><b class="sgn">${esc(w.name)}</b><div class="small mut">${ST_TXT(L.sk[w.id], now)}</div><button class="btn pri full" id="sug">Luyện dạng này ${ICON('next')}</button></section>` : ''}
  <section class="card side"><h3>Tiến độ ${SKILLS.length} dạng</h3><div class="stats">${stat(c.m, 'thạo', 'ok')}${stat(c.p, 'gần thạo', 'ok')}${stat(c.w, 'đang luyện', 'mid')}${stat(SKILLS.length - c.m - c.p - c.w, 'chưa luyện', '')}</div>
  <div class="legend" aria-hidden="true"><span><i class="dot ok"></i>chắc</span><span><i class="dot mid"></i>khá</span><span><i class="dot no"></i>còn yếu</span><span><i class="dot unk"></i>chưa luyện</span></div></section>
  <details class="card side rules"><summary>${ICON('book', 18)}Luật tự luyện</summary><ol class="feat sm">${RULES_HTML}</ol></details>
  </aside></div>`;
  if ($('sug')) $('sug').onclick = () => practice(w.id);
  if ($('dg2')) $('dg2').onclick = diag;
  app()
    .querySelectorAll('.skrow')
    .forEach((b) => (b.onclick = () => (b.dataset.g ? guideOpen(b.dataset.g) : practice(b.dataset.k))));
}
const RULES = [
  ['fresh', 'Không lặp câu', 'Mỗi câu là câu em chưa gặp.'],
  [
    'gauge',
    'Độ chắc từng dạng',
    'Máy theo dõi <b>độ chắc</b> từng dạng dựa trên cách em làm. Đúng ngay câu mới thì tăng; phải xem lại mới đúng thì chưa tính là nắm.',
  ],
  [
    'trophy',
    'Thạo là thạo thật',
    '<b>Thạo</b> khi em đúng ngay nhiều câu mới, đúng cả những câu dễ nhầm, và <b>hôm sau</b> vẫn làm đúng.',
  ],
  [
    'alert',
    'Rối thì dừng lại',
    'Dạng nào em đang rối, máy sẽ dừng lại cho em xem lại bài, hoặc báo chị giảng.',
  ],
];
const RULES_HTML = RULES.map(
  ([ic, t, d]) =>
    `<li><span class="tile" aria-hidden="true">${ICON(ic, 22)}</span><div><b>${t}</b><p class="small mut">${d}</p></div></li>`,
).join('');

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
    app().innerHTML = `<div class="solo"><section class="card state"><span class="badge" aria-hidden="true">${ICON('clock', 28)}</span><div class="eyebrow">Tự luyện · điểm nghỉ</div><h1>Em học được 20 phút rồi</h1>${up.length ? `<p>Hôm nay em đã tiến lên:</p><ul class="ups">${up.map((o) => `<li>${esc(SKILL[o.k].name)}: ${Math.round(o.p0 * 100)}% → <b>${Math.round(o.p * 100)}%</b></li>`).join('')}</ul>` : '<p>Em đã làm đều tay. Nghỉ một chút rồi làm tiếp nhé.</p>'}<div class="row"><button class="btn pri" id="h">Nghỉ thôi</button><button class="btn" id="m">Làm tiếp</button></div></section></div>`;
    $('h').onclick = home;
    $('m').onclick = () => practice(id);
    return;
  }
  if (!L.cards[id] && CARDS[id]) {
    L.cards[id] = Date.now();
    save();
    ev('card', { sk: id, at: 'start' });
    width(true);
    app().innerHTML = `${qHead(id)}<div class="work"><div class="wmain"><section class="card onb"><h2>${ICON('book', 22)}Trước khi luyện, em đọc nhanh thẻ này</h2>${cardHTML(id)}<div class="cta-box"><div class="row"><button class="btn pri lg" id="go">Em đọc xong, bắt đầu luyện ${ICON('next')}</button></div></div></section></div><aside class="wside">${barHTML(skS(id))}</aside></div>`;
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
const qHead = (id) => {
  setNav('luyen');
  return phead(`Tự luyện · ${esc(chNo(CHUONG[SKILL[id].ch] || ''))}`, esc(SKILL[id].name), [
    'back',
    'Về danh sách dạng',
  ]);
};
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
  const rec = (s.recent || []).slice(-3).reverse();
  app().innerHTML = `${qHead(id)}<div class="work"><div class="wmain">
  <div class="card q"><div class="qq">${q.q}</div>${q.fig ? fig(q.fig) : ''}<div class="anslab" id="al">Câu trả lời của em</div><div class="cur" role="group" aria-labelledby="al">${inputFor(q)}</div><div id="fb" class="fb" aria-live="polite"></div>
  <div class="row acts" id="acts"><button class="btn pri" id="chk">Trả lời</button></div></div></div>
  <aside class="wside">${barHTML(s)}
  <section class="card side" id="helpc"><h3>${ICON('bulb')}Bí bài?</h3><p class="small mut">Xem gợi ý và thẻ lý thuyết. Câu này sẽ không tính là đúng ngay.</p><button class="btn sm" id="idk">Em không hiểu</button><div id="hintbox"></div></section>
  ${rec.length ? `<section class="card side"><h3>${ICON('list')}Vài câu gần đây</h3><ul class="recent">${rec.map((r) => `<li><span class="dot sm ${r.first ? 'ok' : r.ok ? 'mid' : 'no'}" aria-hidden="true"></span><span class="rq">${esc(r.q)}</span><span class="small mut">${r.first ? 'đúng ngay' : r.ok ? 'đúng sau xem lại' : 'chưa đúng'}</span></li>`).join('')}</ul></section>` : ''}
  </aside></div>`;
  const fi = app().querySelector('.cur input');
  if (fi) fi.focus();
  const root = app().querySelector('.cur');
  const read = reader(q, root);
  $('back').onclick = practiceHome;
  $('idk').onclick = () => {
    idk = true;
    ev('idk', { sk: id });
    $('idk').disabled = true;
    $('hintbox').innerHTML =
      `<div class="hint"><b>Gợi ý:</b> ${q.hint || 'Đọc lại đề, làm từng bước ra nháp.'}</div>${cardHTML(id)}<p class="small mut">Em thử làm nhé. Câu này sẽ không tính là đúng ngay.</p>`;
    if (window.matchMedia && window.matchMedia('(max-width: 980px)').matches)
      $('hintbox').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  const finish = (g, a, tEnd) => {
    LEAVE = null;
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
      `<button class="btn pri" id="nx">Câu tiếp ${ICON('next')}</button><button class="btn ghost" id="back2">Danh sách dạng</button>`;
    root.querySelectorAll('input, button').forEach((z) => (z.disabled = true));
    if ($('idk')) $('idk').disabled = true;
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
      ev('retry', { sk: id, e: g.e, a: a == null ? null : shownA(q, a) });
      // em rời câu (về danh sách, bấm tab) sau khi đã sai: vẫn ghi là chưa đúng ngay, không né được (lỗi soát 15/12)
      LEAVE = () => finish({ ...g, left: true }, a);
      $('fb').innerHTML = '<div class="hint warn">Chưa đúng. Em xem lại nhé.</div>';
      return;
    }
    // Sai lần 2: dẫn em đi từng bước nhỏ (em tự gõ kết quả từng bước), xong mới hiện lời giải (giống Toán 7)
    if (q.steps && q.steps.length) {
      const tEnd = Date.now();
      LEAVE = () => finish({ ...g, left: true }, a, tEnd);
      root.querySelectorAll('input, button').forEach((z) => (z.disabled = true));
      if ($('idk')) $('idk').disabled = true;
      $('acts').innerHTML = '';
      $('fb').innerHTML =
        // không hiện lời nhắc theo lỗi ở đây: lời nhắc thường chính là đáp án Bước 1 (soát 15/12); hiện cùng lời giải ở cuối
        `<div class="nob"><b>Chưa đúng.</b></div><div id="stp"></div>`;
      return runSteps($('stp'), q, {
        ev: (t, d) => ev(t, { sk: id, ...d }),
        onDone: (r) => {
          $('fb').insertAdjacentHTML(
            'beforeend',
            `<div class="okb">${g.note ? esc(g.note) + '.<br>' : ''}<b>Lời giải:</b> ${q.sol || ''}</div>`,
          );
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
  setNav('luyen');
  app().innerHTML = `<div class="solo"><section class="card state win"><span class="badge" aria-hidden="true">${ICON('trophy', 30)}</span><div class="eyebrow">Tự luyện · ${esc(SKILL[id].name)}</div><h1>${h}</h1><p>${p}</p>${barHTML(skS(id))}<div class="row"><button class="btn pri" id="m">Luyện dạng khác</button><button class="btn" id="h">Về trang chính</button></div></section></div>`;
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
    app().innerHTML = `<div class="solo"><section class="card state"><span class="badge" aria-hidden="true">${ICON('book', 28)}</span><div class="eyebrow">Tự luyện · ${esc(SKILL[id].name)}</div><h1>Dạng này chị sẽ giảng cho em</h1><p>Có những dạng cần chị giảng trực tiếp mới dễ hiểu. Đây không phải lỗi của em. Chị đã được báo và sẽ giảng <b>${esc(SKILL[id].name)}</b> cho em.</p><p>Hôm nay mình tạm để dạng này lại, em sang dạng khác nhé.</p><div class="row"><button class="btn pri" id="m">Sang dạng khác</button><button class="btn" id="h">Về trang chính</button></div></section></div>`;
    $('m').onclick = practiceHome;
    $('h').onclick = home;
    return;
  }
  width(true);
  app().innerHTML = `<div class="solo wide"><section class="card state left"><span class="badge" aria-hidden="true">${ICON('alert', 28)}</span><div class="eyebrow">Tự luyện · ${esc(SKILL[id].name)}</div><h1>Dạng này em đang rối</h1><p>Mình xem lại mấy câu vừa làm nhé.</p><table class="t"><tr><th>Câu</th><th>Em trả lời</th><th><span class="sr">Kết quả</span></th></tr>${rows}</table>${cardHTML(id)}<div class="row"><button class="btn pri" id="m" disabled>Làm tiếp (${STOP.WAIT_S})</button><button class="btn" id="h">Về trang chính</button></div></section></div>`;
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
// chủ đề từng câu của đề (tên ngắn của dạng)
const SHORT = {
  C1: 'Tính giá trị',
  C5: 'Rút gọn',
  C7: 'Câu hỏi phụ',
  P1T: 'Phương trình tích',
  P1: 'Phương trình chứa ẩn ở mẫu',
  P2: 'Bất phương trình',
  P4: 'Lập hệ phương trình',
  P3: 'Hệ phương trình',
  D5: 'Độ dài cung, hình quạt',
  D5W: 'Thực tế với hình tròn',
  H1: 'Tỉ số lượng giác',
  H2: 'Giải tam giác vuông',
  H3: 'Thực tế lượng giác',
  D3: 'Đường thẳng và đường tròn',
  HT: 'Hai tiếp tuyến',
};
const topics = (c) =>
  [...new Set(c.ys.map((y) => SHORT[y.skill] || (SKILL[y.skill] || {}).name || ''))].filter(Boolean);
const KHUNG = [
  ['I', '2,0', 'Biểu thức chứa căn'],
  ['II', '2,5', 'Phương trình, bất phương trình, lập hệ'],
  ['III', '2,0', 'Tỉ số lượng giác, bài thực tế'],
  ['IV', '3,0', 'Hình học (phần tính chấm trên web)'],
  ['V', '0,5', 'Câu nâng cao, làm vào vở'],
];
function deMenu() {
  leaveItem();
  CUR = null;
  chrome(true, 'de');
  width(false);
  ev('view', { s: 'de_menu' });
  const tiles = [];
  let nd = 0;
  const pt = (x) => String(+x.toFixed(2)).replace('.', ',');
  for (let n = 1; n <= DE9_N; n++) {
    const D = (S.de || {})[n];
    const De = makeDe(n);
    const items = deItems(De);
    const done = D ? Object.keys(D.res).length : 0;
    const okf = D ? Object.values(D.res).filter((r) => r.first).length : 0;
    if (D && D.done) nd++;
    const st = D && D.done ? 'done' : done ? 'going' : '';
    const tot = items.reduce((a, it) => a + it.diem, 0);
    const got = items.reduce((a, it) => a + (D && D.res[it.id] && D.res[it.id].first ? it.diem : 0), 0);
    tiles.push(
      `<button class="detile ${st}" data-n="${n}"><span class="dtop"><span class="tile sm" aria-hidden="true">${ICON('de', 18)}</span><span class="nm">Đề ${n}</span><span class="sp"></span><span class="pill ${st === 'done' ? 'ok' : st ? 'mid' : ''}">${st === 'done' ? 'Đã xong' : st ? 'Đang làm' : 'Chưa làm'}</span></span>
      <span class="dtopics">${De.caus.map((c) => `<span><b>${c.id}</b>${esc(topics(c).join(' · '))}</span>`).join('')}</span>
      <span class="dmeta small mut">${ICON('clock', 15)}90 phút<span class="sep">·</span>${items.length} ý chấm trên web</span>
      <span class="bar thin" aria-hidden="true"><i style="width:${D && D.done ? 100 : pct(done, items.length)}%"></i></span><span class="small ${st ? '' : 'mut'}">${D && D.done ? `Đúng ngay ${okf}/${items.length} ý · <b>${pt(got)}/${pt(tot)} điểm</b>` : done ? `Đã làm ${done}/${items.length} ý` : 'Chưa bắt đầu'}</span></button>`,
    );
  }
  app().innerHTML = `${phead('Bước 3 · Luyện đề', 'Luyện đề kiểu Hà Nội')}
  <div class="work"><div class="wmain"><div class="degrid">${tiles.join('')}</div></div>
  <aside class="wside"><section class="card side hero"><h3>${ICON('de')}Khung đề Hà Nội</h3><p class="small mut">Mỗi đề theo khung đề kiểm tra chung học kỳ I của Hà Nội: tự luận 5 câu, 90 phút, 10 điểm.</p>
  <ul class="khung">${KHUNG.map(([c, d, t]) => `<li><b>Câu ${c}</b><span>${t}</span><span class="mut">${d}đ</span></li>`).join('')}</ul>
  <p class="small mut">Trên web chấm các ý có đáp số (khoảng 7,5 điểm). Phần chứng minh hình và Câu V em làm vào vở.</p>${meter('Đề đã xong', `${nd}/${DE9_N}`, pct(nd, DE9_N), true)}</section></aside></div>`;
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
    // còn ý "Để sau" thì đề chưa xong (soát 15/12: trước đây bấm "Để sau" hết mọi ý thì đề thành "Đã xong")
    const skipped = items.some((x) => D.res[x.id] && D.res[x.id].skip);
    if (!D.done && !skipped) {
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
  setNav('de');
  const cauList = De.caus
    .map(
      (c) =>
        `<li class="${c.id === it.cau ? 'on' : ''}"><b>Câu ${c.id}</b><span class="mini">${items
          .filter((x) => x.cau === c.id)
          .map(
            (x) =>
              `<i class="${x.id === it.id ? 'c' : D.res[x.id] ? (D.res[x.id].skip ? 's' : 'd') : ''}">${x.lab}</i>`,
          )
          .join('')}</span></li>`,
    )
    .join('');
  app().innerHTML = `${phead(`Luyện đề · Đề ${n}`, esc(cau.title), ['out', 'Thoát đề (đã lưu các ý đã làm)'])}
  <div class="work"><div class="wmain"><div class="card q">${cau.de ? `<div class="qq de">${cau.de}</div>` : ''}${cau.fig ? fig(cau.fig) : ''}<div class="ask"><b>${it.cau}.${it.lab})</b> ${it.ask || ''}</div>${it.fig && !cau.fig ? fig(it.fig) : ''}<div class="anslab" id="al">Câu trả lời của em</div><div class="cur" role="group" aria-labelledby="al">${inputFor(it)}</div><div id="fb" class="fb" aria-live="polite"></div>
  <div class="row acts" id="acts"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Để sau</button></div></div></div>
  <aside class="wside"><section class="card side"><div class="meter" style="margin:0"><div class="lab"><span>Ý ${pos + 1}/${items.length}</span><span class="small mut">đã trả lời ${Object.values(D.res).filter((r) => !r.skip).length} · để sau ${Object.values(D.res).filter((r) => r.skip).length}</span></div><div class="ydots" role="img" aria-label="Đang ở ý ${pos + 1} trên ${items.length} ý">${dots}</div></div>
  <ul class="caul">${cauList}</ul></section>
  <section class="card side"><h3>${ICON('note')}Làm vào vở</h3><p class="small mut">${esc(De.caus[3].paper)}</p></section></aside></div>`;
  const root = app().querySelector('.cur');
  const fi = root.querySelector('input');
  if (fi) fi.focus();
  const read = reader(it, root);
  $('out').onclick = deMenu;
  const rest = () => (queue ? queue.slice(1) : null);
  $('skip').onclick = () => {
    // làm lại ý đã có kết quả mà bấm "Để sau": giữ kết quả cũ, không xoá
    const old = D.res[it.id];
    if (!old || old.skip) D.res[it.id] = { skip: true, t: Date.now() };
    save();
    deRun(n, rest());
  };
  const done = (g, a) => {
    // "Đúng ngay" chỉ tính lần làm đầu tiên: làm lại ý chưa đúng ngay thì giữ kết quả lần đầu (soát 15/12: trước đây
    // ghi đè nên điểm "Đúng ngay" bị thổi phồng)
    const prev = D.res[it.id] && !D.res[it.id].skip ? D.res[it.id] : null;
    D.res[it.id] = {
      ok: g.ok,
      first: prev ? !!prev.first : g.ok && tries === 1,
      ...(prev ? { redo: true } : {}),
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
      `<button class="btn pri" id="nx">Ý tiếp ${ICON('next')}</button><button class="btn ghost" id="out2">Thoát đề</button>`;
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
  setNav('de');
  app().innerHTML = `${phead(`Luyện đề · Đề ${n}`, `Đề ${n} · kết quả`, ['m', 'Về danh sách đề'])}
  <div class="work"><div class="wmain"><div class="card">${De.caus
    .map(
      (c) =>
        `<h2 class="cauh">${esc(c.title)}</h2><table class="t">${c.ys
          .map((y) => {
            const it = items.find((x) => x.cau === c.id && x.lab === y.lab);
            return `<tr><td>${c.id}.${y.lab}) ${esc(strip(y.ask || '').slice(0, 120))}</td><td>${st(D.res[it.id])}</td></tr>`;
          })
          .join('')}</table>`,
    )
    .join('')}</div></div>
  <aside class="wside"><section class="card side hero"><span class="badge" aria-hidden="true">${ICON('trophy', 26)}</span><p>Đúng ngay <b>${pt(got)} / ${pt(tot)} điểm</b> của các ý chấm trên web.</p>${meter('Điểm đúng ngay', `${pt(got)}/${pt(tot)}`, pct(got, tot))}<p class="small mut">${esc(De.caus[3].paper)}</p>
  <div class="col">${wrong.length ? '<button class="btn pri full" id="redo">Làm lại các ý chưa đúng ngay</button>' : ''}<button class="btn full" id="h">Về trang chính</button></div></section></aside></div>`;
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
