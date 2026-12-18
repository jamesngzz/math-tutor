// Web Toán 8 ở /toan8 (founder 17/12: dựng trang để học sinh làm bài chẩn đoán dò gốc): đăng nhập bằng mã T8-… →
// trang chủ → bài chẩn đoán (diag8.js) → kết quả. Tách hẳn khỏi web lớp khác: cookie riêng t8sid, chỉ gọi /api/t8/*,
// sự kiện tiền tố t8_. Phần đồng bộ chép nguyên từ web Toán 6 (vốn chép từ Toán 9), chỉ đổi tên.
// Phần đồng bộ (lưu an toàn lên máy chủ) chép nguyên từ web Toán 9 (toan9/web/src/main.js), chỉ đổi tên API, khoá
// localStorage, kênh giữa các tab và tiền tố sự kiện: gộp khi 409, bản dự phòng localStorage, keepalive khi rời trang,
// tín hiệu "đang học", hàng chờ sự kiện theo mã em. Gộp hai bản trạng thái: merge6.js (mergeT9 cho phần chẩn đoán +
// nlogs; bài chẩn đoán ở S.d8 gộp bằng merge8.js).
import { ICON, esc, watchFocusAndPaste, deviceInfo } from '../../../toan9/web/src/diag.js';
import { diag8Mount, diagStarted, V8 } from './diag8.js';
import { mergeT8 } from './merge8.js';
import {
  gameOf,
  diagUnit,
  diagFinished,
  applyGrants,
  homeCard,
  squadView,
  spinOverlay,
  rewardModal,
  rulesView,
  GAME6,
} from '../../../toan6/web/src/game6.js';

const APP_V = 't8-app-2026-12-17-football';
const $ = (id) => document.getElementById(id);
const app = () => $('app');
let S = null; // trạng thái lưu trên máy chủ: { v, code, created, nlogs, diag }
let REV = 0;
const SID = Math.random().toString(36).slice(2, 10);

// ---------- máy chủ (chép từ web Toán 9) ----------
// ---------- máy chủ ----------
async function api(path, opt = {}) {
  const r = await fetch('/api/t8/' + path, {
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
// Trạng thái lưu (chấm ở thanh trên lắng nghe sự kiện 't8sync'): ok | saving | offline | err
let syncSt = 'ok';
function syncState(st) {
  if (st === syncSt) return;
  syncSt = st;
  window.dispatchEvent(new CustomEvent('t8sync', { detail: { st } }));
}
// Các tab cùng máy báo nhau khi vừa lưu, để tab kia gộp bản mới (không đè nhau)
const BC = typeof BroadcastChannel === 'function' ? new BroadcastChannel('t8state') : null;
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
  S = keepInto(S, mergeT8({ ...S }, srv));
  S.nlogs = Math.max(S.nlogs || 0, ((srv && srv.nlogs) || 0) + Math.max(0, mine));
  BASE_N = (srv && srv.nlogs) || 0;
  markSavedGrants(srv);
}
const markSavedGrants = (state) => (state?.game?.grantIds || []).forEach((id) => PUSHED_GRANTS.add(id));
// Bản sao trên trình duyệt (giống Toán 7 giữ trạng thái ở localStorage): mất mạng rồi đóng trang, hoặc hết phiên giữa
// chừng, lần vào sau gộp bản này với bản máy chủ, không mất phần chưa gửi.
const LK = () => 't8s:' + ((S && S.code) || '');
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
      const gids = S.game?.grantIds || [];
      const body = JSON.stringify({ state: S, baseRev: REV });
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
  JSON.stringify([x.nlogs || 0, x.d8 ? [x.d8.A?.log?.length || 0, !!x.d8.done] : null, x.game]);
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
const QK = 't8q';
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
    k: 't8_' + k,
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
    const r = await fetch('/api/t8/events', {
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
  PUSHED_GRANTS.clear();
  markSavedGrants(r.body.state);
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
  const completed = S.d8;
  if (completed?.done) finishReward(completed);
  ev('open', { ...deviceInfo(), rev: REV });
  home();
  pullGrants();
}
function login(msg = '') {
  S = null;
  chrome(false);
  app().dataset.w = '';
  app().innerHTML = `<div class="auth"><div class="side"><div class="sin">${BRAND}
  <h2>Tìm đúng chỗ em cần ôn: bài đi từ phần cơ bản lên, mỗi phần chỉ 1–2 câu ngắn.</h2>
  <ol>${INTRO8.map(([ic, t, d]) => `<li><span class="tile">${ICON(ic, 20)}</span><span><b>${t}</b><span class="small">${d}</span></span></li>`).join('')}</ol></div></div>
  <div class="form"><div class="fin"><div class="eyebrow">Đăng nhập</div><h1>Bài chẩn đoán · Toán 8</h1><p class="mut">Em đăng nhập bằng mã và mật khẩu chị gửi.</p>
  <form id="lf" novalidate><label class="fld">Mã của em<input class="inp" id="lc" autocomplete="username" placeholder="T8-…" maxlength="20" autocapitalize="characters" spellcheck="false"></label>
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
const BRAND = `<span class="brand"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect width="26" height="26" rx="7" fill="#f2a900"/><path d="M4.5 14h3l3 6.5 5-15h6" fill="none" stroke="#0c2a1b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Toán 8<span class="full"> · Học kỳ I</span></span></span>`;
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
window.addEventListener('t8sync', (e) => {
  const st = e.detail && e.detail.st;
  if (!SYNC[st]) return;
  SYNC_ST = st;
  if (st === 'ok') SAVED_AT = Date.now();
  paintSync();
  paintSaved();
});
const INTRO8 = [
  [
    'target',
    'Từ gốc lên',
    'Phần nào em chắc thì đi tiếp lên phần khó hơn; chưa chắc thì máy hỏi phần nền bên dưới.',
  ],
  ['clock', 'Khoảng 20–30 phút', 'Mỗi em một số câu khác nhau. Được dùng máy tính cầm tay.'],
  ['alert', 'Không tính điểm', 'Không làm được thì bấm "Em chưa làm được", đừng đoán.'],
];
function chrome(on) {
  let h = $('hdr');
  document.body.classList.toggle('in-app', !!on);
  document.body.classList.toggle('is-auth', !on);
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
    h.innerHTML = `<div class="in">${BRAND}<span class="sp"></span><span class="hright"><span class="who"><span class="lbl">Em: </span><b>${esc(S.code)}</b></span><span class="sync" id="sync" role="status"><span class="sdot"></span><span class="lbl"></span></span><button class="btn sm hbtn" id="lo" aria-label="Đăng xuất" title="Đăng xuất">${ICON('out', 16)}<span class="lbl">Đăng xuất</span></button></span></div>`;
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

// ---------- trang chủ ----------
function home() {
  chrome(true);
  app().dataset.w = '';
  window.scrollTo(0, 0);
  ev('view', { s: 'home' });
  const d = S.d8 && S.d8.v === V8 ? S.d8 : null;
  const done = !!(d && d.done),
    going = diagStarted(d);
  const cta = done
    ? ['Xem kết quả', 'Em đã làm xong bài chẩn đoán. Chị sẽ xem kết quả cùng em.', 'result']
    : going
      ? ['Làm tiếp', 'Tiến độ đã lưu, em làm tiếp từ câu đang dở.', 'go']
      : ['Làm bài chẩn đoán', 'Khoảng 20–30 phút. Cần giấy nháp, được dùng máy tính cầm tay.', 'intro'];
  app().innerHTML = `<section class="welcome"><div><div class="eyebrow">Toán 8 · Học kỳ I · Kết nối tri thức</div><h1>Chào em ${esc(S.code)}</h1>
   <p class="lead">${done ? 'Em đã làm xong bài chẩn đoán. Cảm ơn em!' : 'Bài chẩn đoán giúp chị biết em đang chắc phần nào, cần ôn lại từ đâu — từ kiến thức nền lớp 7 tới các phần của học kỳ I lớp 8.'}</p></div>
   <div class="cta"><div class="ey">Bài chẩn đoán</div><button class="btn gold lg full" id="cta">${cta[0]} ${ICON('next')}</button><p class="small">${cta[1]}</p></div></section>
  <section class="card"><h2>Bài làm thế nào?</h2><ol class="feat">${INTRO8.map(([ic, t, dd]) => `<li><span class="tile" aria-hidden="true">${ICON(ic, 22)}</span><div><b>${t}</b><p class="small mut">${dd}</p></div></li>`).join('')}</ol></section>`;
  const intro = app().querySelector('section.card');
  const dashboard = document.createElement('div');
  dashboard.className = 'g6dash';
  intro.replaceWith(dashboard);
  dashboard.appendChild(intro);
  dashboard.insertAdjacentHTML('beforeend', homeCard(G()));
  $('gspin').onclick = () => spinOverlay(GH, home);
  $('gsquad').onclick = squad;
  $('cta').onclick = () => diag(cta[2]);
}

// Dùng nguyên trò "Đội hình trong mơ" đã dùng ở Toán 6, chuyển từ Toán 7.
const G = () => gameOf(S);
const GH = { g: G, save, ev, toast, app, home, squad };
function squad() {
  chrome(true);
  app().dataset.w = '';
  window.scrollTo(0, 0);
  if (!G().introSeen) return rulesView(GH);
  squadView(GH);
}
function finishReward(d) {
  // Bài đã xong trước khi có trò chơi vẫn nhận lượt hoàn thành một lần.
  const n = diagFinished(G(), d?.t1 || d?.t0 || S.created || Date.now());
  if (n) {
    ev('award', { n, why: 'Làm xong bài chẩn đoán' });
    save();
  }
}

// Chị thưởng lượt quay ở /chi (bảng spin_grants): trang em tự nhận mỗi phút. Chỉ báo "đã nhận" (ack) khi bản trạng
// thái có mã lần thưởng đó đã lưu lên máy chủ; chưa lưu được thì lần sau nhận lại, g.grantIds chặn cộng 2 lần.
let grBusy = false;
async function pullGrants() {
  if (!S || grBusy) return;
  grBusy = true;
  const code = S.code;
  try {
    const r = await api('grants');
    if (S?.code !== code) return;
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
    if (S?.code === code && ids.length)
      await api('grants/ack', { method: 'POST', body: JSON.stringify({ ids }) });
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
  chrome(true);
  ev('view', { s: 'diag' });
  diag8Mount(
    {
      load: () => S.d8 || null,
      save: (D) => {
        S.d8 = D;
        save();
      },
      exit: home,
      ev: (k, o) => ev(k, o),
      log: (o) => log(o), // o.src = 'diag8'
      onUnit: (ms) => {
        const n = diagUnit(G(), { ms });
        if (n) ev('award', { n, why: GAME6.DIAG_PER + ' câu bài chẩn đoán' });
        return n;
      },
      onReward: (next) => rewardModal(GH, next),
      onDone: (R) => {
        ev('diag_done', { hong: R.goc_hong, nen: R.nen_hong, chac: R.chua_chac, phut: R.phut, n: R.so_cau });
        finishReward(S.d8);
        save();
      },
    },
    mode,
  );
}

window.__t8app = {
  get S() {
    return S;
  },
  home,
};
boot();
