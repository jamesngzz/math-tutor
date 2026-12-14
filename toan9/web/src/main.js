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

const APP_V = 't9-app-2026-12-11';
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
let saveT = null,
  saving = false,
  again = false;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(push, 700);
}
async function push() {
  if (saving) return (again = true);
  saving = true;
  try {
    const r = await api('state', { method: 'PUT', body: JSON.stringify({ state: S, baseRev: REV }) });
    if (r.status === 200) REV = r.body.rev;
    else if (r.status === 409 && r.body) {
      // máy khác vừa lưu bản mới hơn: lấy bản của máy chủ (không ghi đè tiến độ)
      S = r.body.state || S;
      REV = r.body.rev;
      toast('Máy khác vừa lưu tiến độ mới hơn, trang đã cập nhật theo.');
    } else if (r.status === 401) return login();
  } catch {
    // mất mạng: lần lưu sau sẽ gửi lại cả trạng thái
  } finally {
    saving = false;
    if (again) {
      again = false;
      save();
    }
  }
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
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    flush(true);
    if (S) push();
  }
});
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
  S.code = r.body.code;
  if (!r.body.state) save();
  ev('open', { rev: REV });
  home();
}
function login(msg = '') {
  S = null;
  app().innerHTML = `<h1>Ôn thi học kỳ I · Toán 9</h1><div class="card"><p>Em đăng nhập bằng mã và mật khẩu chị gửi.</p>
  <form id="lf"><label class="small">Mã của em<br><input class="inp" id="lc" autocomplete="username" placeholder="T9-…" maxlength="20"></label><br><br>
  <label class="small">Mật khẩu<br><input class="inp" id="lp" type="password" autocomplete="current-password" maxlength="64"></label>
  <div id="msg" class="small">${esc(msg)}</div><div class="row"><button class="btn pri" type="submit">Vào học</button></div></form></div>`;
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
function home() {
  CUR = null;
  ev('view', { s: 'home' });
  const d = S.diag;
  const c = counts();
  const des = Object.values(S.de || {}).filter((x) => x.done).length;
  const w = weakest();
  app().innerHTML = `<div class="top"><h1>Chào em ${esc(S.code)}</h1><button class="btn ghost sm" id="lo">Đăng xuất</button></div>
  <div class="dash">
   <div class="card tile"><b>1 · Bài chẩn đoán</b><p class="small">${d && d.done ? 'Đã xong. Xem lại kết quả để biết dạng nào cần luyện.' : d && d.plan ? `Đang làm ${d.pos}/${d.plan.length}.` : 'Làm một lần, khoảng 40 phút, để biết em chắc dạng nào, hổng dạng nào.'}</p><button class="btn ${d && d.done ? '' : 'pri'}" id="dg">${d && d.done ? 'Xem kết quả' : d && d.plan ? 'Làm tiếp' : 'Bắt đầu'}</button></div>
   <div class="card tile"><b>2 · Tự luyện theo dạng</b><p class="small">${SKILLS.length} dạng của học kỳ I. Thạo ${c.m} · gần thạo ${c.p} · đang luyện ${c.w}.${w && d && d.done ? `<br>Nên luyện tiếp: <b>${esc(w.name)}</b>.` : ''}</p><button class="btn ${d && d.done ? 'pri' : ''}" id="lu">Vào tự luyện</button></div>
   <div class="card tile"><b>3 · Luyện đề kiểu Hà Nội</b><p class="small">${DE9_N} đề theo khung đề chung của Sở (5 câu, 90 phút). Đã xong ${des}/${DE9_N} đề.</p><button class="btn" id="de">Vào luyện đề</button></div>
  </div>`;
  $('lo').onclick = logout;
  $('dg').onclick = diag;
  $('lu').onclick = practiceHome;
  $('de').onclick = deMenu;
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
function practiceHome() {
  CUR = null;
  const L = learnS();
  if (!L.intro) {
    app().innerHTML = `<h1>Tự luyện theo dạng</h1><div class="card"><ul>
    <li><b>Không lặp câu:</b> mỗi câu là câu em chưa gặp.</li>
    <li>Máy theo dõi <b>độ chắc</b> từng dạng dựa trên cách em làm. Đúng ngay câu mới thì tăng; phải xem lại mới đúng thì chưa tính là nắm.</li>
    <li><b>Thạo</b> khi em đúng ngay nhiều câu mới, đúng cả những câu dễ nhầm, và <b>hôm sau</b> vẫn làm đúng.</li>
    <li>Dạng nào em đang rối, máy sẽ dừng lại cho em xem lại bài, hoặc báo chị giảng.</li></ul></div><button class="btn pri" id="go">Bắt đầu</button>`;
    $('go').onclick = () => {
      L.intro = true;
      save();
      practiceHome();
    };
    return;
  }
  const now = Date.now();
  const w = weakest();
  const groups = Object.entries(CHUONG)
    .map(
      ([ch, name]) =>
        `<p class="ch"><b>${esc(name)}</b></p>${SKILLS.filter((k) => String(k.ch) === ch)
          .map((k) => {
            const s = L.sk[k.id];
            return `<button class="skrow" data-k="${k.id}" ${locked(s, now) ? 'disabled' : ''}><span class="dot ${ST_DOT(s, now)}"></span><span><b>${esc(k.name)}</b><br><span class="small mut">${ST_TXT(s, now)}</span></span></button>`;
          })
          .join('')}`,
    )
    .join('');
  app().innerHTML = `<h1>Tự luyện theo dạng</h1>${w ? `<div class="card hero"><p>Gợi ý: luyện <b>${esc(w.name)}</b>.</p><button class="btn pri" id="sug">Luyện dạng này</button></div>` : ''}<div class="card">${groups}</div><button class="btn" id="h">Về trang chính</button>`;
  if ($('sug')) $('sug').onclick = () => practice(w.id);
  $('h').onclick = home;
  app()
    .querySelectorAll('.skrow')
    .forEach((b) => (b.onclick = () => practice(b.dataset.k)));
}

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
    app().innerHTML = `<h1>Em học được 20 phút rồi</h1><div class="card">${up.length ? `<p>Hôm nay em đã tiến lên:</p><ul>${up.map((o) => `<li>${esc(SKILL[o.k].name)}: ${Math.round(o.p0 * 100)}% → <b>${Math.round(o.p * 100)}%</b></li>`).join('')}</ul>` : '<p>Em đã làm đều tay. Nghỉ một chút rồi làm tiếp nhé.</p>'}</div><div class="row"><button class="btn pri" id="h">Nghỉ thôi</button><button class="btn" id="m">Làm tiếp</button></div>`;
    $('h').onclick = home;
    $('m').onclick = () => practice(id);
    return;
  }
  if (!L.cards[id] && CARDS[id]) {
    L.cards[id] = Date.now();
    save();
    ev('card', { sk: id, at: 'start' });
    app().innerHTML = `<div class="top"><span class="sect">Tự luyện · ${esc(SKILL[id].name)}</span></div><div class="card">${cardHTML(id)}</div><div class="row"><button class="btn pri" id="go">Em đọc xong, bắt đầu luyện</button></div>`;
    $('go').onclick = () => practice(id);
    return;
  }
  const q = pickItem(id);
  if (L.day && !(id in (L.day.p0 || (L.day.p0 = {})))) L.day.p0[id] = s.p;
  runItem(id, q);
}
function barHTML(s) {
  return `<div class="lbar"><div class="small">Độ chắc <b>${Math.round(s.p * 100)}%</b>${s.mast ? ' · Thạo' : s.pend ? ' · Gần thạo' : ` · còn khoảng ${need(s)} câu đúng ngay`}</div><div class="bar"><i style="width:${Math.round(s.p * 100)}%"></i></div>${s.delta ? `<div class="small mut">${s.delta}</div>` : ''}</div>`;
}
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
  app().innerHTML = `<div class="top"><span class="sect">Tự luyện · ${esc(SKILL[id].name)}</span><button class="btn ghost sm" id="back">Danh sách dạng</button></div>${barHTML(s)}
  <div class="card q"><div class="qq">${q.q}</div>${q.fig ? fig(q.fig) : ''}<div class="cur">${inputFor(q)}</div><div id="fb" class="small"></div>
  <div class="row" id="acts"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="idk">Em không hiểu</button></div></div>`;
  const root = app().querySelector('.cur');
  const read = reader(q, root);
  $('back').onclick = practiceHome;
  $('idk').onclick = () => {
    idk = true;
    ev('idk', { sk: id });
    $('fb').innerHTML =
      `<div class="hint"><b>Gợi ý:</b> ${q.hint || 'Đọc lại đề, làm từng bước ra nháp.'}</div>${cardHTML(id)}<p class="small mut">Em thử làm nhé. Câu này sẽ không tính là đúng ngay.</p>`;
  };
  const finish = (g, a) => {
    const ms = Date.now() - t0;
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
    $('back2').onclick = practiceHome;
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
        `<span class="warn">${q.kind === 'expr' ? 'Em gõ biểu thức theo x, ví dụ (2√x − 1)/(√x + 3).' : q.kind === 'ans' ? FMT : q.kind === 'choice' ? 'Em chọn một đáp án nhé.' : 'Em nhập số, ví dụ 12 hoặc 12,5.'}</span>`);
    tries++;
    if (g.ok) {
      $('fb').innerHTML =
        `<div class="okb">✓ Đúng${tries > 1 ? ' (sau khi xem lại)' : ''}. ${q.sol || ''}</div>`;
      return after(finish(g, a));
    }
    if (tries === 1) {
      ev('retry', { sk: id, e: g.e });
      $('fb').innerHTML = '<span class="warn">Chưa đúng. Em xem lại nhé.</span>';
      return;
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
  app().innerHTML = `<h1>${h}</h1><div class="card"><p>${p}</p></div><div class="row"><button class="btn pri" id="m">Luyện dạng khác</button><button class="btn" id="h">Về trang chính</button></div>`;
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
    app().innerHTML = `<h1>Dạng này chị sẽ giảng cho em</h1><div class="card"><p>Có những dạng cần chị giảng trực tiếp mới dễ hiểu. Đây không phải lỗi của em. Chị đã được báo và sẽ giảng <b>${esc(SKILL[id].name)}</b> cho em.</p><p>Hôm nay mình tạm để dạng này lại, em sang dạng khác nhé.</p></div><div class="row"><button class="btn pri" id="m">Sang dạng khác</button><button class="btn" id="h">Về trang chính</button></div>`;
    $('m').onclick = practiceHome;
    $('h').onclick = home;
    return;
  }
  app().innerHTML = `<h1>Dạng này em đang rối</h1><div class="card"><p>Mình xem lại mấy câu vừa làm nhé.</p><table class="t"><tr><th>Câu</th><th>Em trả lời</th><th></th></tr>${rows}</table></div><div class="card">${cardHTML(id)}</div><div class="row"><button class="btn pri" id="m" disabled>Làm tiếp (${STOP.WAIT_S})</button><button class="btn" id="h">Về trang chính</button></div>`;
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
  ev('view', { s: 'de_menu' });
  const tiles = [];
  for (let n = 1; n <= DE9_N; n++) {
    const D = (S.de || {})[n];
    const items = deItems(makeDe(n));
    const done = D ? Object.keys(D.res).length : 0;
    const okf = D ? Object.values(D.res).filter((r) => r.first).length : 0;
    tiles.push(
      `<button class="tile opt" data-n="${n}"><b>Đề ${n}</b><br><span class="small">${D && D.done ? `Đã xong · đúng ngay ${okf}/${items.length} ý` : done ? `Đang làm ${done}/${items.length} ý` : `${items.length} ý chấm trên web`}</span></button>`,
    );
  }
  app().innerHTML = `<h1>Luyện đề kiểu Hà Nội</h1><div class="card"><p>Mỗi đề theo khung đề kiểm tra chung học kỳ I của Hà Nội: Câu I biểu thức chứa căn, Câu II phương trình, bất phương trình và bài toán lập hệ, Câu III tỉ số lượng giác và bài thực tế, Câu IV hình học.</p><p class="small mut">Trên web chấm các ý có đáp số (khoảng 7,5 điểm). Phần chứng minh hình và Câu V em làm vào vở.</p><div class="dash">${tiles.join('')}</div></div><button class="btn" id="h">Về trang chính</button>`;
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
  app().innerHTML = `<div class="top"><span class="sect">Đề ${n} · ${esc(cau.title)}</span><span class="small mut">${pos + 1}/${items.length}</span></div><div class="bar"><i style="width:${Math.round((pos / items.length) * 100)}%"></i></div>
  <div class="card q">${cau.de ? `<div class="qq de">${cau.de}</div>` : ''}${cau.fig ? fig(cau.fig) : ''}<div class="ask"><b>${it.cau}.${it.lab})</b> ${it.ask || ''}</div>${it.fig && !cau.fig ? fig(it.fig) : ''}<div class="cur">${inputFor(it)}</div><div id="fb" class="small"></div>
  <div class="row" id="acts"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Để sau</button><button class="btn ghost" id="out">Thoát đề</button></div></div>`;
  const root = app().querySelector('.cur');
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
    $('nx').onclick = () => deRun(n, rest());
    $('out2').onclick = deMenu;
  };
  const go = () => {
    const a = read();
    const g = gradeQ(it, a);
    if (!g)
      return ($('fb').innerHTML =
        `<span class="warn">${it.kind === 'expr' ? 'Em gõ biểu thức theo x, ví dụ (2√x − 1)/(√x + 3).' : it.kind === 'ans' ? FMT : 'Em nhập số, ví dụ 12 hoặc 12,5.'}</span>`);
    tries++;
    if (g.ok) {
      $('fb').innerHTML = `<div class="okb">✓ Đúng${tries > 1 ? ' (sau khi xem lại)' : ''}.</div>`;
      return done(g, a);
    }
    if (tries === 1) {
      $('fb').innerHTML = '<span class="warn">Chưa đúng. Em xem lại nhé.</span>';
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
  app().innerHTML = `<h1>Đề ${n} · kết quả</h1><div class="card hero"><p>Đúng ngay <b>${pt(got)} / ${pt(tot)} điểm</b> của các ý chấm trên web.</p><p class="small">${esc(De.caus[3].paper)}</p></div>
  <div class="card">${De.caus
    .map(
      (c) =>
        `<p class="ch"><b>${esc(c.title)}</b></p><table class="t">${c.ys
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
