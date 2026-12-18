// Web Toán 6 ở /toan6 (bản gọn, chị chốt 16/12): đăng nhập bằng mã T6-… → trang chủ → bài chẩn đoán → kết quả.
// Tách hẳn khỏi web Toán 7 và Toán 9: cookie riêng t6sid, chỉ gọi /api/t6/*, sự kiện tiền tố t6_.
// Phần đồng bộ (lưu an toàn lên máy chủ) chép nguyên từ web Toán 9 (toan9/web/src/main.js), chỉ đổi tên API, khoá
// localStorage, kênh giữa các tab và tiền tố sự kiện: gộp khi 409, bản dự phòng localStorage, keepalive khi rời trang,
// tín hiệu "đang học", hàng chờ sự kiện theo mã em. Gộp hai bản trạng thái: merge6.js (mergeT9 cho phần chẩn đoán +
// nlogs, mergeGame cho trò chơi "Đội hình trong mơ" ở S.game, port từ lớp 7: game6.js).
import { ICON, esc, watchFocusAndPaste, deviceInfo } from '../../../toan9/web/src/diag.js';
import { diag6Mount, diagProgress, PARTS6, summary6 } from './diag6.js';
import { mergeT6 } from './merge6.js';
import { de6Mount } from './de6.js';
import { luyen6Mount, luyen6Leave } from './luyen6.js';
import {
  gameOf,
  diagUnit,
  diagFinished,
  diagLeft,
  deUnit,
  deFinished,
  luUnit,
  applyGrants,
  homeCard,
  squadView,
  spinOverlay,
  rewardModal,
  rulesView,
  teamRating,
  GAME6,
} from './game6.js';

const APP_V = 't6-app-2026-12-16';
const $ = (id) => document.getElementById(id);
const app = () => $('app');
let S = null; // trạng thái lưu trên máy chủ: { v, code, created, nlogs, diag }
let REV = 0;
const SID = Math.random().toString(36).slice(2, 10);

// ---------- máy chủ (chép từ web Toán 9) ----------
// ---------- máy chủ ----------
async function api(path, opt = {}) {
  const r = await fetch('/api/t6/' + path, {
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
// Trạng thái lưu (chấm ở thanh trên lắng nghe sự kiện 't6sync'): ok | saving | offline | err
let syncSt = 'ok';
function syncState(st) {
  if (st === syncSt) return;
  syncSt = st;
  window.dispatchEvent(new CustomEvent('t6sync', { detail: { st } }));
}
// Các tab cùng máy báo nhau khi vừa lưu, để tab kia gộp bản mới (không đè nhau)
const BC = typeof BroadcastChannel === 'function' ? new BroadcastChannel('t6state') : null;
// mã các lần chị thưởng đã nằm trong bản trạng thái máy chủ nhận (chỉ báo "đã nhận" những lần này)
const PUSHED_GRANTS = new Set();
let saveT = null,
  saving = false,
  again = false,
  dirty = false;
// số câu đã làm lúc trạng thái máy này khớp máy chủ lần cuối: khi gộp, số câu = bên máy chủ + phần máy này làm thêm
// (lấy số lớn hơn thì hai máy cùng làm thêm 1 câu chỉ ra 1, lệch so với thật)
let BASE_N = 0;
// Gộp VÀO CHÍNH object S (giữ nguyên các object con): màn bài chẩn đoán giữ tham chiếu tới S.diag;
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
  S = keepInto(S, mergeT6({ ...S }, srv));
  S.nlogs = Math.max(S.nlogs || 0, ((srv && srv.nlogs) || 0) + Math.max(0, mine));
  BASE_N = (srv && srv.nlogs) || 0;
  srvGrants(srv);
}
// các lần chị thưởng đã có trong bản máy chủ: báo "đã nhận" được
const srvGrants = (st) => ((st && st.game && st.game.grantIds) || []).forEach((id) => PUSHED_GRANTS.add(id));
// Bản sao trên trình duyệt (giống Toán 7 giữ trạng thái ở localStorage): mất mạng rồi đóng trang, hoặc hết phiên giữa
// chừng, lần vào sau gộp bản này với bản máy chủ, không mất phần chưa gửi.
const LK = () => 't6s:' + ((S && S.code) || '');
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
      const gids = (S.game && S.game.grantIds) || [];
      // keepalive chỉ khi vừa giới hạn 64KB của trình duyệt; lớn hơn thì gửi thường (bản dự phòng localStorage lo phần còn lại)
      const r = await api('state', { method: 'PUT', keepalive: !!keep && body.length < 60000, body });
      if (r.status === 200) {
        REV = r.body.rev;
        BASE_N = S.nlogs || 0;
        gids.forEach((id) => PUSHED_GRANTS.add(id));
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
    x.diag ? [x.diag.pos || 0, !!x.diag.done, (x.diag.logs || []).length] : null,
    x.game
      ? [
          x.game.got || 0,
          x.game.used || 0,
          (x.game.coll || []).length,
          JSON.stringify(x.game.xi || {}),
          !!x.game.gift,
        ]
      : null,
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
// Vẽ lại màn hiện tại sau khi gộp, chỉ khi đang ở trang chủ (nhận ra bằng nút #cta); đang làm bài thì không vẽ lại
// (không làm mất câu đang làm).
function rerender() {
  const A = app();
  if (!A || A.querySelector('.q, .cur, #chk') || document.querySelector('.ovl')) return;
  if ($('cta')) home();
  else if ($('pitch')) squad();
}
// sự kiện: xếp hàng trong trình duyệt, gửi theo lô, không mất khi mất mạng
const QK = 't6q';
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
    k: 't6_' + k,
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
    const r = await fetch('/api/t6/events', {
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
let lastAct = Date.now();

// ---------- đăng nhập ----------
async function boot() {
  app().innerHTML = '<p class="mut">Đang tải…</p>';
  const r = await api('me').catch(() => ({ status: 0 }));
  if (r.status !== 200)
    return login(r.status === 0 ? 'Không kết nối được, em kiểm tra mạng rồi tải lại trang nhé.' : '');
  REV = r.body.rev;
  srvGrants(r.body.state);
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
  gameOf(S);
  ev('open', { ...deviceInfo(), rev: REV });
  home();
  pullGrants();
}
function login(msg = '') {
  S = null;
  chrome(false);
  app().dataset.w = '';
  app().innerHTML = `<div class="auth"><div class="side"><div class="sin">${BRAND}
  <h2>Biết em đang chắc phần nào, hổng phần nào trước bài kiểm tra cuối học kỳ I.</h2>
  <ol>${PARTS6.map(([ic, t, d]) => `<li><span class="tile">${ICON(ic, 20)}</span><span><b>${t}</b><span class="small">${d}</span></span></li>`).join('')}</ol></div></div>
  <div class="form"><div class="fin"><div class="eyebrow">Đăng nhập</div><h1>Bài chẩn đoán · Toán 6</h1><p class="mut">Em đăng nhập bằng mã và mật khẩu chị gửi.</p>
  <form id="lf" novalidate><label class="fld">Mã của em<input class="inp" id="lc" autocomplete="username" placeholder="T6-…" maxlength="20" autocapitalize="characters" spellcheck="false"></label>
  <label class="fld">Mật khẩu<input class="inp" id="lp" type="password" autocomplete="current-password" maxlength="64"></label>
  <div id="msg" class="small" role="alert">${esc(msg)}</div><div class="row"><button class="btn pri lg full" type="submit">Vào làm bài</button></div></form></div></div></div>`;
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

// ---------- khung trang: thanh trên cùng, chấm đồng bộ ----------
const BRAND = `<span class="brand"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect width="26" height="26" rx="7" fill="#f2a900"/><path d="M4.5 14h3l3 6.5 5-15h6" fill="none" stroke="#0c2a1b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Toán 6<span class="full"> · Ôn thi học kỳ I</span></span></span>`;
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
window.addEventListener('t6sync', (e) => {
  const st = e.detail && e.detail.st;
  if (!SYNC[st]) return;
  SYNC_ST = st;
  if (st === 'ok') SAVED_AT = Date.now();
  paintSync();
  paintSaved();
});
// Tab điều hướng: trên laptop nằm ở thanh trên; dưới 980px thành thanh tab dưới đáy (CSS của web Toán 9).
const TABS = [
  ['home', 'home', 'Trang chủ'],
  ['diag', 'diag', 'Chẩn đoán'],
  ['luyen', 'luyen', 'Tự luyện'],
  ['de', 'de', 'Luyện đề'],
  ['squad', 'trophy', 'Đội hình'],
];
function setNav(k) {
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
    f.innerHTML = `<div class="in"><span>Toán 6 · Ôn thi học kỳ I · sách Kết nối tri thức</span><span id="fsave"></span></div>`;
    app().insertAdjacentElement('afterend', f);
  }
  h.hidden = false;
  f.hidden = false;
  if (h.dataset.code !== S.code) {
    h.dataset.code = S.code;
    h.innerHTML = `<div class="in">${BRAND}<nav class="tabs" aria-label="Mục chính">${TABS.map(([k, ic, t]) => `<button class="tab" type="button" id="tab-${k}" data-nav="${k}">${ICON(ic, 20)}<span>${t}</span></button>`).join('')}</nav><span class="hright"><span class="who"><span class="lbl">Em: </span><b>${esc(S.code)}</b></span><span class="sync" id="sync" role="status"><span class="sdot"></span><span class="lbl"></span></span><button class="btn sm hbtn" id="lo" aria-label="Đăng xuất" title="Đăng xuất">${ICON('out', 16)}<span class="lbl">Đăng xuất</span></button></span></div>`;
    $('lo').onclick = logout;
    const GO = { home, diag: () => diag('intro'), luyen: () => luyen(), de: () => de(), squad };
    h.querySelectorAll('[data-nav]').forEach(
      (b) =>
        (b.onclick = () => {
          luyen6Leave(); // rời câu tự luyện sau khi đã sai: vẫn ghi là chưa đúng ngay
          GO[b.dataset.nav]();
        }),
    );
  }
  setNav(nav);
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

// ---------- trang chủ: một nút chính + ba phần của bài ----------
function home() {
  chrome(true, 'home');
  app().dataset.w = '';
  window.scrollTo(0, 0);
  ev('view', { s: 'home' });
  const d = S.diag;
  const done = !!(d && d.done),
    going = !!(d && d.plan && !d.done);
  const P = going ? diagProgress(d) : null;
  const cta = done
    ? ['Xem kết quả', 'Em đã làm xong bài chẩn đoán. Chị sẽ xem kết quả cùng em.', 'result']
    : going
      ? [`Làm tiếp (${P.done}/${P.total})`, 'Tiến độ đã lưu, em làm tiếp từ câu đang dở.', 'go']
      : ['Làm bài chẩn đoán', 'Khoảng 40 phút. Cần giấy nháp, không dùng máy tính cầm tay.', 'intro'];
  app().innerHTML = `<section class="welcome"><div><div class="eyebrow">Toán 6 · Học kỳ I</div><h1>Chào em ${esc(S.code)}</h1>
   <p class="lead">${done ? 'Em đã làm xong bài chẩn đoán. Cảm ơn em!' : 'Bài chẩn đoán giúp chị biết em đang chắc phần nào, hổng phần nào trước bài kiểm tra cuối học kỳ I.'}</p></div>
   <div class="cta"><div class="ey">Bài chẩn đoán</div><button class="btn gold lg full" id="cta">${cta[0]} ${ICON('next')}</button><p class="small">${cta[1]}</p></div></section>
  <section class="card" aria-labelledby="h-parts"><h2 id="h-parts">Bài gồm ba phần</h2><ol class="feat">${PARTS6.map(([ic, t, dd], i) => `<li><span class="tile" aria-hidden="true">${ICON(ic, 22)}</span><div><div class="eyebrow">Phần ${i + 1}</div><b>${t}</b><p class="small mut">${dd}</p></div></li>`).join('')}</ol>
  <p class="notice">${ICON('alert', 18)} <b>Không dùng máy tính cầm tay.</b> Chưa học phần nào thì bấm "Em chưa học phần này", đừng đoán.</p></section>`;
  // trò chơi: thẻ "Đội hình trong mơ" cạnh phần giới thiệu bài (dưới 980px xếp 1 cột)
  const parts = app().querySelector('section.card');
  const wrap = document.createElement('div');
  wrap.className = 'g6dash';
  parts.replaceWith(wrap);
  wrap.appendChild(parts);
  wrap.insertAdjacentHTML('beforeend', homeCard(G()));
  const nde = Object.values(S.de || {}).filter((x) => x && x.done).length;
  wrap.insertAdjacentHTML(
    'beforeend',
    `<section class="card" aria-labelledby="h-de"><h2 id="h-de">${ICON('de', 20)} Luyện đề cuối học kỳ I</h2><p class="small mut">Đề kiểm tra thật của các trường Hà Nội, chia thành từng ý để em làm trên máy.${nde ? ` Em đã xong <b>${nde}</b> đề.` : ''}</p><button class="btn" id="gde">Vào luyện đề ${ICON('next')}</button></section>`,
  );
  const lc = luyenCounts();
  wrap.insertAdjacentHTML(
    'beforeend',
    `<section class="card" aria-labelledby="h-lu"><h2 id="h-lu">${ICON('luyen', 20)} Tự luyện theo dạng</h2><p class="small mut">Luyện từng dạng bài, ưu tiên những dạng em còn hổng ở bài chẩn đoán. Mỗi câu là câu mới.${lc.n ? ` Em đã luyện <b>${lc.n}</b> dạng, thạo <b>${lc.m}</b>.` : ''}</p><button class="btn" id="glu">Vào tự luyện ${ICON('next')}</button></section>`,
  );
  $('glu').onclick = () => luyen();
  $('gde').onclick = () => de();
  $('cta').onclick = () => diag(cta[2]);
  $('gspin').onclick = () => spinOverlay(GH, home);
  $('gsquad').onclick = squad;
}

// ---------- trò chơi "Đội hình trong mơ" (game6.js) ----------
const G = () => gameOf(S);
const GH = {
  g: G,
  save: () => save(),
  ev: (k, o) => ev(k, o), // t6_spin, t6_pick, t6_skip, t6_place, t6_gift, t6_wish (cùng tên lớp 7, thêm t6_)
  toast: (m) => toast(m),
  app,
  home: () => home(),
  squad: () => squad(),
};
function squad() {
  chrome(true, 'squad');
  window.scrollTo(0, 0);
  if (!G().introSeen) return rulesView(GH);
  squadView(GH);
}
// nhận lượt: ghi sự kiện, báo nhẹ (toast). Không bao giờ kèm thông tin đúng/sai.
function gotSpin(n, why) {
  if (!n) return;
  ev('award', { n, why });
  save();
  toast(`+${n} lượt quay · ${why}`);
}
// Chị thưởng lượt quay ở /chi (bảng spin_grants): trang em tự nhận mỗi phút. Chỉ báo "đã nhận" (ack) khi bản trạng
// thái có mã lần thưởng đó đã lưu lên máy chủ; chưa lưu được thì lần sau nhận lại, g.grantIds chặn cộng 2 lần.
let grBusy = false;
async function pullGrants() {
  if (!S || grBusy) return;
  grBusy = true;
  try {
    const r = await api('grants');
    const gs = (r.status === 200 && r.body && r.body.grants) || [];
    if (!gs.length) return;
    const n = applyGrants(G(), gs);
    if (n) {
      ev('award', { n, why: 'Chị thưởng', grants: gs.map((x) => x.id) });
      toast(`+${n} lượt quay · Chị thưởng: ${gs.map((x) => x.reason).join(', ')}`);
      clearTimeout(saveT);
      saveT = null;
      dirty = true;
      await push();
      rerender();
    }
    const ids = gs.map((x) => x.id).filter((id) => PUSHED_GRANTS.has(id));
    if (ids.length) await api('grants/ack', { method: 'POST', body: JSON.stringify({ ids }) });
  } catch {
    // thử lại lần sau
  } finally {
    grBusy = false;
  }
}
setInterval(pullGrants, 60e3);
document.addEventListener('visibilitychange', () => {
  if (S && document.visibilityState === 'visible') pullGrants();
});

// ---------- bài chẩn đoán ----------
function diag(mode) {
  chrome(true, 'diag');
  ev('view', { s: 'diag' });
  diag6Mount(
    {
      load: () => S.diag || null,
      save: (D) => {
        S.diag = D;
        save();
      },
      code: S.code,
      exit: home,
      onStart: () => ev('diag_start', {}),
      onRetry: (o) => ev('retry', o),
      onLog: (o) => log({ src: 'diag', ...o }),
      // trò chơi: câu làm nghiêm túc (≥ 4 giây làm thật) được tính, đủ 6 câu +1 lượt; không phụ thuộc đúng/sai
      onUnit: (o) => {
        const n = diagUnit(G(), o);
        save();
        if (n) {
          ev('award', { n, why: GAME6.DIAG_PER + ' câu bài chẩn đoán' });
          rewardModal(GH);
        }
      },
      onDone: (R) => {
        ev('diag_done', { kc: Object.fromEntries(Object.entries(R.kc).map(([k, r]) => [k, r.st])) });
        gotSpin(diagFinished(G()), 'Làm xong bài chẩn đoán');
        save();
      },
    },
    mode,
  );
}

// ---------- luyện đề (de6.js) ----------
function de(ma) {
  chrome(true, 'de');
  de6Mount(
    {
      load: () => (S.de = S.de && typeof S.de === 'object' ? S.de : {}),
      save: () => save(),
      exit: home,
      ev: (k, o) => ev(k, o),
      log: (o) => log(o), // o.src = 'de'
      // trò chơi: ý làm nghiêm túc lần đầu (≥ 4 giây làm thật), đủ 6 ý +1 lượt; không phụ thuộc đúng/sai (D-001)
      onItem: (o) => {
        const n = deUnit(G(), o);
        save();
        if (n) {
          ev('award', { n, why: '6 ý luyện đề' });
          rewardModal(GH);
        }
      },
      onDone: (ma2, sc) => {
        ev('de_done', { de: ma2, got: sc.got, tot: sc.tot });
        gotSpin(deFinished(G(), ma2), 'Làm xong một đề');
        save();
      },
    },
    ma,
  );
}

// ---------- tự luyện theo dạng (luyen6.js) ----------
function luyenCounts() {
  const sk = (S.learn && S.learn.sk) || {};
  const v = Object.values(sk);
  return { n: v.filter((x) => x && x.n).length, m: v.filter((x) => x && x.mast).length };
}
function luyen(id) {
  chrome(true, 'luyen');
  luyen6Mount(
    {
      S: () => S,
      save: () => save(),
      exit: home,
      ev: (k, o) => ev(k, o), // t6_learn, t6_stuck, t6_pending, t6_mastered, t6_idk, t6_retry, t6_step
      log: (o) => log(o), // o.src = 'prac'
      diag: () => (S.diag && S.diag.done ? summary6(S.diag) : null),
      goDiag: () => diag('intro'),
      // trò chơi: câu làm nghiêm túc (≥ 4 giây), đủ 6 câu +1 lượt; không phụ thuộc đúng/sai (D-001)
      onItem: (o) => {
        const n = luUnit(G(), o);
        save();
        if (n) {
          ev('award', { n, why: GAME6.DIAG_PER + ' câu tự luyện' });
          rewardModal(GH);
        }
      },
    },
    id,
  );
}

window.__t6app = {
  get S() {
    return S;
  },
  home,
  squad,
  de,
  luyen,
  pullGrants,
  team: () => teamRating(G()),
  left: () => diagLeft(G()),
};
boot();
