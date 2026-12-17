// Trò chơi "Đội hình trong mơ" cho web Toán 6, port từ web Toán 7 (legacy/toan7/src/game.js + src.html: award,
// spinOverlay, squad, miniPitch, rewardModal, giftOverlay, luật chơi). Không sửa file nào của lớp 7.
// Trạng thái nằm trong state lớp 6 (S.game), lưu cùng trạng thái lớp 6 qua /api/t6/state; không dùng khoá
// localStorage nào của lớp 7.
// Luật thưởng (luật lớp 7 áp vào bài chẩn đoán lớp 6, D-001): mỗi 6 câu làm nghiêm túc (≥ 4 giây làm thật, không
// tính lúc rời tab / tạm dừng) +1 lượt; làm xong bài +1 lượt; chị thưởng ở /chi. KHÔNG thưởng theo đúng/sai: hàm
// diagUnit không nhận kết quả chấm. Câu hỏi lại (sai câu đầu ở Phần 1) không tính, vì nó không làm tăng số câu hiển
// thị; nếu tính thì lượt quay đến sớm hơn và lộ ra em vừa sai.
// Phần đầu file là logic thuần (không DOM, kiểm thử bằng node), phần sau là giao diện.
import { TIER, PLAYERS, PBY, GROUP, GROUPN, SLOTS, avatar, cardHTML, giftIcon } from './game6data.js';

export const GAME6 = {
  GOAL: 90,
  DIAG_PER: 6,
  MIN_MS: 4000,
  ODDS: [
    ['B', 0.5],
    ['S', 0.32],
    ['G', 0.16],
    ['L', 0.02],
  ],
  GIFTS: [
    'Bộ quần áo bóng đá đội em thích',
    'Quả bóng đá',
    'Găng tay thủ môn',
    'Tất và bọc ống đồng',
    'Băng đội trưởng',
    'Bình nước thể thao',
  ],
};
export { TIER, PLAYERS, PBY, SLOTS };

const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const arr = (x) => (Array.isArray(x) ? x : []);
const obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});

// ---------- trạng thái ----------
export const G0 = () => ({
  wish: '',
  spins: 0,
  got: 0,
  used: 0,
  coll: [],
  xi: {},
  pending: null,
  gift: null,
  introSeen: false,
  diagCnt: 0,
  diagDone: 0,
  deCnt: 0,
  luCnt: 0,
  deDone: {},
  hist: [],
  grantIds: [],
});
/** Lấy S.game (tạo nếu chưa có, điền các trường thiếu khi trạng thái cũ chưa có trò chơi). */
export function gameOf(S) {
  if (!S.game || typeof S.game !== 'object' || Array.isArray(S.game)) S.game = G0();
  const g = S.game;
  for (const [k, v] of Object.entries(G0())) if (g[k] === undefined) g[k] = v; // sửa tại chỗ: giữ tham chiếu
  return g;
}

export function teamRating(g) {
  const ps = SLOTS.map((s) => PBY[obj(g.xi)[s[0]]]).filter(Boolean);
  if (!ps.length) return { n: 0, r: 0, bonus: 0 };
  const avg = ps.reduce((a, p) => a + p.ovr, 0) / ps.length;
  const nat = {};
  ps.forEach((p) => (nat[p.nat] = (nat[p.nat] || 0) + 1));
  const bonus = Math.min(2, Object.values(nat).filter((c) => c >= 3).length);
  return { n: ps.length, r: Math.round(avg) + bonus, bonus };
}
export const goalReached = (g) => {
  const tr = teamRating(g);
  return tr.n === 11 && tr.r >= GAME6.GOAL;
};
export function missingText(g) {
  const miss = {};
  SLOTS.forEach((s) => {
    if (!obj(g.xi)[s[0]]) miss[s[1]] = (miss[s[1]] || 0) + 1;
  });
  return Object.entries(miss)
    .map(([k, n]) => `${n} ${GROUPN[k]}`)
    .join(', ');
}

// ---------- thưởng lượt quay ----------
export function award(g, n, why, now = Date.now()) {
  if (!(n > 0)) return 0;
  g.spins = (g.spins || 0) + n;
  g.got = (g.got || 0) + n;
  g.hist = arr(g.hist);
  g.hist.push({ t: now, n, why });
  return n;
}
/**
 * Một câu bài chẩn đoán vừa xong. ms = thời gian làm thật của câu (không tính lúc rời tab, tạm dừng);
 * retry = câu hỏi lại cùng mảnh (không tính). Không có tham số đúng/sai: thưởng không phụ thuộc kết quả (D-001).
 * Trả về số lượt vừa trao (0 hoặc 1).
 */
export function diagUnit(g, { ms, retry } = {}, now = Date.now()) {
  if (retry || !(ms >= GAME6.MIN_MS)) return 0;
  g.diagCnt = (g.diagCnt || 0) + 1;
  return g.diagCnt % GAME6.DIAG_PER === 0 ? award(g, 1, `${GAME6.DIAG_PER} câu bài chẩn đoán`, now) : 0;
}
/** Còn bao nhiêu câu nữa thì có lượt tiếp theo. */
export const diagLeft = (g) => GAME6.DIAG_PER - ((g.diagCnt || 0) % GAME6.DIAG_PER);
/** Làm xong bài chẩn đoán: +1 lượt, chỉ một lần. */
export function diagFinished(g, now = Date.now()) {
  if (g.diagDone) return 0;
  g.diagDone = now;
  return award(g, 1, 'Làm xong bài chẩn đoán', now);
}
/**
 * Luyện đề (de6.js): cùng luật với bài chẩn đoán (chị chốt 16/12 có thưởng lượt quay khi làm đề, D-001): một ý làm
 * nghiêm túc (≥ 4 giây làm thật) lần đầu được tính, đủ 6 ý +1 lượt; làm lại ý đã có kết quả không tính; không phụ
 * thuộc đúng/sai. Đếm riêng với bài chẩn đoán (deCnt).
 */
export function deUnit(g, { ms, redo } = {}, now = Date.now()) {
  if (redo || !(ms >= GAME6.MIN_MS)) return 0;
  g.deCnt = (g.deCnt || 0) + 1;
  return g.deCnt % GAME6.DIAG_PER === 0 ? award(g, 1, `${GAME6.DIAG_PER} ý luyện đề`, now) : 0;
}
/** Tự luyện: câu làm nghiêm túc (≥ 4 giây) được tính, đủ 6 câu +1 lượt; không phụ thuộc đúng/sai (D-001). */
export function luUnit(g, { ms } = {}, now = Date.now()) {
  if (!(ms >= GAME6.MIN_MS)) return 0;
  g.luCnt = (g.luCnt || 0) + 1;
  return g.luCnt % GAME6.DIAG_PER === 0 ? award(g, 1, `${GAME6.DIAG_PER} câu tự luyện`, now) : 0;
}
/** Làm xong một đề (mọi ý có kết quả): +1 lượt, mỗi đề một lần. */
export function deFinished(g, ma, now = Date.now()) {
  g.deDone = obj(g.deDone);
  if (g.deDone[ma]) return 0;
  g.deDone[ma] = now;
  return award(g, 1, 'Làm xong ' + ma, now);
}
/** Chị thưởng (bảng spin_grants): mỗi lần thưởng chỉ cộng một lần, nhớ mã trong g.grantIds (đồng bộ lên máy chủ). */
export function applyGrants(g, grants, now = Date.now()) {
  g.grantIds = arr(g.grantIds);
  let total = 0;
  for (const x of arr(grants))
    if (x && x.id && !g.grantIds.includes(x.id)) {
      total += award(g, x.n, 'Chị thưởng: ' + x.reason, now);
      g.grantIds.push(x.id);
    }
  return total;
}

// ---------- quay thẻ, xếp đội ----------
export function drawCard(exclude, rnd = Math.random) {
  const r = rnd();
  let acc = 0,
    tier = 'B';
  for (const [t, p] of GAME6.ODDS) {
    acc += p;
    if (r < acc) {
      tier = t;
      break;
    }
  }
  let pool = PLAYERS.filter((p) => p.tier === tier && !exclude.includes(p.name));
  if (!pool.length) pool = PLAYERS.filter((p) => !exclude.includes(p.name));
  if (!pool.length) pool = PLAYERS;
  return pool[Math.floor(rnd() * pool.length)].name;
}
/** Mở một lượt quay (3 thẻ chưa có trong bộ sưu tập). Lượt đang mở dở thì trả lại đúng 3 thẻ đó (không quay lại). */
export function startSpin(g, rnd = Math.random) {
  if (g.pending) return g.pending;
  if ((g.spins || 0) <= 0) return null;
  g.spins--;
  g.used = (g.used || 0) + 1;
  const ex = [...arr(g.coll)];
  const a = [];
  for (let i = 0; i < 3; i++) a.push(drawCard([...ex, ...a], rnd));
  g.pending = a;
  return a;
}
export function autoPlace(g, name) {
  const p = PBY[name];
  g.xi = obj(g.xi);
  if (!p || Object.values(g.xi).includes(name)) return null;
  const s = SLOTS.find((s) => s[1] === GROUP[p.pos] && !g.xi[s[0]]);
  if (s) {
    g.xi[s[0]] = name;
    return s[0];
  }
  return null;
}
export function pickCard(g, i) {
  const name = g.pending && g.pending[i];
  if (!name) return null;
  g.pending = null;
  g.coll = arr(g.coll);
  if (!g.coll.includes(name)) g.coll.push(name);
  return { name, slot: autoPlace(g, name) };
}
export function skipSpin(g) {
  const c = g.pending;
  g.pending = null;
  return c;
}
/** Xếp cầu thủ vào vị trí. Trả '' nếu được, câu báo lỗi nếu sai nhóm vị trí. */
export function placeCard(g, name, slot) {
  const p = PBY[name];
  const s = SLOTS.find((x) => x[0] === slot);
  if (!p || !s || !arr(g.coll).includes(name)) return 'Không xếp được cầu thủ này.';
  if (GROUP[p.pos] !== s[1])
    return `${p.name} là ${GROUPN[GROUP[p.pos]]}, không đứng vị trí ${GROUPN[s[1]]} được.`;
  g.xi = obj(g.xi);
  const from = Object.keys(g.xi).find((k) => g.xi[k] === name);
  const cur = g.xi[slot];
  if (from) {
    if (cur && GROUP[PBY[cur].pos] === SLOTS.find((x) => x[0] === from)[1]) g.xi[from] = cur;
    else delete g.xi[from];
  }
  g.xi[slot] = name;
  return '';
}
export function toBench(g, name) {
  const k = Object.keys(obj(g.xi)).find((k) => g.xi[k] === name);
  if (k) delete g.xi[k];
  return !!k;
}
/** Chọn quà khi đội đạt chuẩn (chỉ khi đủ 11 người và chỉ số ≥ GOAL, chỉ một lần). */
export function chooseGift(g, choice, now = Date.now()) {
  if (g.gift || !goalReached(g)) return null;
  const name = choice === 'w' ? g.wish : GAME6.GIFTS[+choice];
  if (!name) return null;
  g.gift = { name, t: now };
  return g.gift;
}

// ---------- gộp hai bản (giống mergeGame của lớp 7, apps/web/legacy-adapters/merge-state.js) ----------
// Không bao giờ làm mất thứ em đã đạt ở bất kỳ bên nào: hợp lịch sử nhận lượt, hợp bộ sưu tập cầu thủ, đội hình
// giữ bên a (máy đang dùng) và điền ô trống từ bên b. a = bản ưu tiên khi hoà. Hàm thuần.
export function mergeGame(ga, gb) {
  if (!ga) return gb || null;
  if (!gb) return ga;
  const unionBy = (xs, ys, key) => {
    const seen = new Set(),
      out = [];
    for (const x of arr(xs).concat(arr(ys))) {
      if (x == null) continue;
      const k = key(x);
      if (!seen.has(k)) {
        seen.add(k);
        out.push(x);
      }
    }
    return out;
  };
  const uniq = (xs, ys) => unionBy(xs, ys, (x) => (typeof x === 'object' ? JSON.stringify(x) : String(x)));
  const hk = (h) => h.t + '|' + h.n + '|' + h.why;
  const inA = new Set(arr(ga.hist).map(hk));
  const extra = arr(gb.hist).filter((h) => h && !inA.has(hk(h)));
  const hist = unionBy(ga.hist, gb.hist, hk).sort((x, y) => x.t - y.t);
  const got = Math.max(ga.got || 0, gb.got || 0, (ga.got || 0) + extra.reduce((s, h) => s + (h.n || 0), 0));
  const used = Math.max(ga.used || 0, gb.used || 0);
  const coll = uniq(ga.coll, gb.coll);
  const xi = Object.assign({}, obj(ga.xi));
  const onPitch = new Set(Object.values(xi));
  for (const [slot, name] of Object.entries(obj(gb.xi)))
    if (!xi[slot] && !onPitch.has(name)) {
      xi[slot] = name;
      onPitch.add(name);
    }
  return Object.assign({}, gb, ga, {
    got,
    used,
    // lượt còn = nhận − đã quay (đúng luật thì luôn khớp); bản lệch luật thì cộng phần nhận thêm vào bên a
    spins:
      (ga.spins || 0) === (ga.got || 0) - (ga.used || 0) && (gb.spins || 0) === (gb.got || 0) - (gb.used || 0)
        ? Math.max(0, got - used)
        : (ga.spins || 0) + extra.reduce((s, h) => s + (h.n || 0), 0),
    hist,
    coll,
    xi,
    pending: ga.pending || gb.pending || null,
    gift: ga.gift || gb.gift || null,
    wish: ga.wish || gb.wish || '',
    introSeen: !!(ga.introSeen || gb.introSeen),
    diagCnt: Math.max(ga.diagCnt || 0, gb.diagCnt || 0),
    diagDone: ga.diagDone || gb.diagDone || 0,
    deCnt: Math.max(ga.deCnt || 0, gb.deCnt || 0),
    luCnt: Math.max(ga.luCnt || 0, gb.luCnt || 0),
    deDone: Object.assign({}, obj(gb.deDone), obj(ga.deDone)),
    grantIds: uniq(ga.grantIds, gb.grantIds),
  });
}

// =====================================================================================================
// Giao diện. host = { g(): S.game, save(), ev(k, o), toast(msg), app(): phần tử #app, home(), squad() }
// =====================================================================================================
const NOTE = 'Hình cầu thủ là tranh minh hoạ, không phải ảnh thật. Chỉ số do trò chơi tự đặt.';

export function miniPitch(g) {
  return `<div class="mpitch" aria-label="Sân nhỏ: đội hình của em">${SLOTS.map(([id, grp, x, y]) => {
    const p = PBY[obj(g.xi)[id]];
    return `<span style="left:${x}%;top:${y}%" class="${p ? 't' + p.tier : 'e'}" title="${p ? esc(p.name) : GROUPN[grp]}">${p ? avatar(p, 30) : ''}</span>`;
  }).join('')}</div>`;
}

/** Thẻ "Đội hình trong mơ" ở trang chủ. */
export function homeCard(g) {
  const tr = teamRating(g);
  return `<section class="card teamc" aria-labelledby="h-team"><div class="ct"><h2 id="h-team">Đội hình trong mơ</h2><span class="small mut">${tr.n}/11 · chỉ số <b>${tr.r || '–'}</b>/${GAME6.GOAL}</span></div>
  ${miniPitch(g)}
  <div class="row"><span class="spins">Lượt quay: <b id="gspins">${g.spins || 0}</b></span><button class="btn gold" id="gspin"${g.spins || g.pending ? '' : ' disabled'}>Quay thẻ</button><button class="btn" id="gsquad">Mở đội hình</button></div>
  <p class="small mut">${g.gift ? `Quà em đã chọn: <b>${esc(g.gift.name)}</b>.` : `Mỗi ${GAME6.DIAG_PER} câu làm nghiêm túc +1 lượt, làm xong bài +1 lượt. Đội đủ 11 người, chỉ số ${GAME6.GOAL}: em chọn 1 món quà thật.`} Tranh minh hoạ.</p></section>`;
}

function overlay(html) {
  const ov = document.createElement('div');
  ov.className = 'ovl';
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-modal', 'true');
  ov.innerHTML = `<div class="ovc">${html}</div>`;
  document.body.appendChild(ov);
  return ov;
}

/** Thông báo nhận lượt giữa bài: chỉ nói số câu đã làm, không nói gì về đúng/sai. */
export function rewardModal(host, next = () => {}) {
  const g = host.g();
  const ov = overlay(
    `<h2>Em nhận 1 lượt quay!</h2><p>Em đã làm nghiêm túc thêm ${GAME6.DIAG_PER} câu. Em đang có <b>${g.spins}</b> lượt. Quay ngay để thêm cầu thủ vào đội, hoặc để dành sau.</p><div class="row" style="justify-content:center"><button class="btn pri" id="qn">Quay ngay</button><button class="btn" id="ds">Để sau, làm tiếp</button></div>`,
  );
  ov.querySelector('#qn').onclick = () => {
    ov.remove();
    spinOverlay(host, next);
  };
  ov.querySelector('#ds').onclick = () => {
    ov.remove();
    next();
  };
  ov.querySelector('#ds').focus();
}

export function spinOverlay(host, onClose) {
  const g = host.g();
  if (!g.pending) {
    if (!startSpin(g)) {
      host.toast('Em chưa có lượt quay. Làm bài để nhận thêm nhé.');
      return onClose && onClose();
    }
    host.save();
    host.ev('spin', { cards: g.pending });
  }
  const ov = overlay(
    `<h2>Lượt quay</h2><p class="small">Chọn 1 cầu thủ cho đội của em, hoặc bỏ qua lượt này.</p><div class="spin">${g.pending.map((n, i) => `<div class="flip" style="animation-delay:${i * 0.25}s">${cardHTML(PBY[n])}<button class="btn pri" data-pick="${i}">Chọn</button></div>`).join('')}</div><p class="small mut">${NOTE}</p><div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="skip">Bỏ qua lượt này</button></div>`,
  );
  const close = () => {
    ov.remove();
    if (onClose) onClose();
  };
  ov.querySelectorAll('[data-pick]').forEach(
    (b) =>
      (b.onclick = () => {
        const r = pickCard(g, +b.dataset.pick);
        if (!r) return close();
        host.save();
        host.ev('pick', { name: r.name, slot: r.slot });
        const p = PBY[r.name];
        ov.querySelector('.ovc').innerHTML =
          `<h2>Đã chọn ${esc(p.name)}</h2><div class="spin one">${cardHTML(p)}</div><p class="small">${r.slot ? 'Đã xếp vào vị trí trống trong đội hình.' : 'Cầu thủ đang ở ghế dự bị. Mở đội hình để kéo vào sân.'}</p><div class="row" style="justify-content:center"><button class="btn pri" id="ok2">Tiếp tục</button>${g.spins > 0 ? `<button class="btn" id="again">Quay tiếp (${g.spins})</button>` : ''}</div>`;
        ov.querySelector('#ok2').onclick = () => {
          close();
          checkGoal(host);
        };
        const ag = ov.querySelector('#again');
        if (ag)
          ag.onclick = () => {
            ov.remove();
            spinOverlay(host, onClose);
          };
      }),
  );
  ov.querySelector('#skip').onclick = () => {
    host.ev('skip', { cards: skipSpin(g) });
    host.save();
    close();
  };
}

function checkGoal(host) {
  const g = host.g();
  if (goalReached(g) && !g.gift) giftOverlay(host);
}
function giftOverlay(host) {
  const g = host.g();
  const ov = overlay(
    `<h2>Đội hình đạt chuẩn!</h2><p>Đội của em đủ 11 người và chỉ số đạt ${GAME6.GOAL}. Em chọn 1 món quà, chị sẽ trao trên lớp.</p><div class="opts">${GAME6.GIFTS.map((x, i) => `<button class="opt" data-g="${i}">${esc(x)}</button>`).join('')}${g.wish ? `<button class="opt" data-g="w">Quà em ghi: ${esc(g.wish)}</button>` : ''}</div>`,
  );
  ov.querySelectorAll('[data-g]').forEach(
    (b) =>
      (b.onclick = () => {
        const gift = chooseGift(g, b.dataset.g);
        if (!gift) return ov.remove();
        host.save();
        host.ev('gift', gift);
        ov.querySelector('.ovc').innerHTML =
          `<h2>Tuyệt vời!</h2><p>Em đã chọn: <b>${esc(gift.name)}</b>. Chị sẽ trao trên lớp.</p><button class="btn pri" id="ok3">Đóng</button>`;
        ov.querySelector('#ok3').onclick = () => {
          ov.remove();
          host.squad();
        };
      }),
  );
}

function wishBox(g) {
  return `<section class="card gifts"><h3>Phần thưởng khi đội đạt chuẩn</h3><p class="small mut">Đủ 11 cầu thủ và chỉ số ${GAME6.GOAL}: em chọn 1 món, chị trao trên lớp.</p><ul class="giftl">${GAME6.GIFTS.map((x) => `<li>${giftIcon(x)}<span>${esc(x)}</span></li>`).join('')}</ul><label class="small" for="wish"><b>Em muốn quà khác?</b> Ghi vào đây:</label><div class="row"><input class="inp" type="text" id="wish" maxlength="80" value="${esc(g.wish || '')}" placeholder="Ví dụ: áo đấu có tên cầu thủ em thích" style="flex:1;width:auto"><button class="btn" id="wsave">Lưu</button></div><p class="small mut" id="wmsg">${g.wish ? 'Chị đã nhận mong muốn của em.' : ''}</p>${g.gift ? `<p>Quà em đã chọn: <b>${esc(g.gift.name)}</b></p>` : ''}</section>`;
}

/** Màn đội hình: sân 4-3-3, ghế dự bị, chỉ số đội, quà. Kéo thả, hoặc bấm thẻ rồi bấm vị trí sáng màu. */
export function squadView(host) {
  const g = host.g();
  const A = host.app();
  let sel = null;
  host.ev('view', { s: 'squad' });
  const place = (name, slot) => {
    const err = placeCard(g, name, slot);
    if (err) return host.toast(err);
    host.save();
    host.ev('place', { name, slot });
    checkGoal(host);
  };
  const draw = () => {
    const tr = teamRating(g);
    const bench = arr(g.coll).filter((n) => !Object.values(obj(g.xi)).includes(n));
    A.dataset.w = '';
    A.innerHTML = `<div class="sqhead"><div><div class="eyebrow">Trò chơi</div><h1>Đội hình của em</h1><p class="small mut">Sơ đồ 4-3-3 · ${tr.n < 11 ? 'Còn thiếu: ' + missingText(g) : 'Đã đủ 11 người'}</p></div>
    <div class="rating"><span class="small">Chỉ số đội</span><b id="trate">${tr.r || '–'}</b><span class="small">mục tiêu ${GAME6.GOAL}${tr.bonus ? ` · có +${tr.bonus} cùng quốc gia` : ''}</span></div>
    <div class="row"><button class="btn gold" id="sp"${g.spins || g.pending ? '' : ' disabled'}>Quay thẻ · ${g.spins || 0} lượt</button><button class="btn" id="rule">Luật chơi</button></div></div>
    <div class="sqgrid"><div class="pitch" id="pitch">${SLOTS.map(([id, grp, x, y]) => {
      const p = PBY[obj(g.xi)[id]];
      return `<div class="slot${p ? '' : ' empty'}${sel && GROUP[PBY[sel].pos] === grp ? ' can' : ''}" data-slot="${id}" style="left:${x}%;top:${y}%">${p ? cardHTML(p, { mini: true, attrs: `data-card="${esc(p.name)}" data-from="${id}"` }) : `<span>${GROUPN[grp]}</span>`}</div>`;
    }).join('')}</div>
    <div><section class="card benchc"><h3>Ghế dự bị</h3><p class="small mut">Kéo thẻ vào sân, hoặc bấm thẻ rồi bấm vị trí sáng màu. Kéo cầu thủ trên sân về đây để cho ngồi dự bị.</p><div class="benchl" id="bench" data-bench="1">${bench.map((n) => cardHTML(PBY[n], { mini: true, attrs: `data-card="${esc(n)}"` })).join('') || '<span class="small mut">Chưa có ai.</span>'}</div></section>${wishBox(g)}<p class="small mut">${NOTE}</p></div></div>`;
    const ws = A.querySelector('#wsave');
    ws.onclick = () => {
      const v = A.querySelector('#wish').value.trim().slice(0, 80);
      g.wish = v;
      host.save();
      host.ev('wish', { text: v });
      A.querySelector('#wmsg').textContent = v ? 'Đã lưu. Chị sẽ xem mong muốn của em.' : 'Đã xoá.';
    };
    A.querySelector('#rule').onclick = () => rulesView(host);
    A.querySelector('#sp').onclick = () => spinOverlay(host, draw);
    A.querySelectorAll('[data-card]').forEach((el) => dragable(el));
    A.querySelectorAll('[data-slot]').forEach((el) =>
      el.addEventListener('click', () => {
        if (sel) {
          place(sel, el.dataset.slot);
          sel = null;
          draw();
        }
      }),
    );
  };
  function dragable(el) {
    let gh = null,
      sx = 0,
      sy = 0,
      moved = false;
    const name = el.dataset.card;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      sx = e.clientX;
      sy = e.clientY;
      moved = false;
      if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
      const target = (ev2) => {
        const t = document.elementFromPoint(ev2.clientX, ev2.clientY);
        return t && t.closest ? t : null;
      };
      const mv = (e2) => {
        if (!moved && Math.hypot(e2.clientX - sx, e2.clientY - sy) < 8) return;
        if (!moved) {
          moved = true;
          gh = el.cloneNode(true);
          gh.classList.add('dragghost'); // không dùng tên 'ghost': trùng .btn.ghost, làm mọi nút phụ trôi và không bấm được (lỗi 16/12)
          document.body.appendChild(gh);
        }
        gh.style.left = e2.clientX + 'px';
        gh.style.top = e2.clientY + 'px';
        A.querySelectorAll('.slot').forEach((s) => s.classList.remove('over'));
        const t = target(e2);
        const sl = t && t.closest('[data-slot]');
        if (sl) sl.classList.add('over');
      };
      const up = (e2) => {
        el.removeEventListener('pointermove', mv);
        el.removeEventListener('pointerup', up);
        el.removeEventListener('pointercancel', up);
        if (gh) {
          gh.remove();
          gh = null;
        }
        if (!moved) {
          const slotEl = el.closest('[data-slot]');
          if (sel && sel !== name && slotEl) {
            place(sel, slotEl.dataset.slot);
            sel = null;
            return draw();
          }
          sel = sel === name ? null : name;
          draw();
          if (sel)
            A.querySelectorAll('[data-card]').forEach(
              (c) => c.dataset.card === name && c.classList.add('sel'),
            );
          return;
        }
        const t = target(e2);
        const sl = t && t.closest('[data-slot]');
        const bn = t && t.closest('[data-bench]');
        if (sl) place(name, sl.dataset.slot);
        else if (bn && toBench(g, name)) host.save();
        sel = null;
        draw();
      };
      el.addEventListener('pointermove', mv);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
    });
  }
  draw();
}

/** Luật chơi (2 trang như lớp 7, bảng cách nhận lượt chỉ còn phần áp dụng cho bài chẩn đoán lớp 6). */
export function rulesView(host, start = 0) {
  const A = host.app();
  const g = host.g();
  const pages = [
    `<h1>Trò chơi: Đội hình trong mơ</h1><section class="card"><p>Em xây một đội bóng 11 người theo sơ đồ 4-3-3.</p><ul class="rules"><li><b>Lượt quay:</b> mỗi lượt mở 3 thẻ cầu thủ. Em chọn 1 người cho đội, hoặc bỏ qua lượt đó.</li><li><b>Đội hình:</b> kéo thẻ vào đúng vị trí trên sân (thủ môn, hậu vệ, tiền vệ, tiền đạo). Có cầu thủ tốt hơn thì thay vào.</li><li><b>Chỉ số đội</b> là trung bình chỉ số 11 người, cộng thêm khi có 3 cầu thủ cùng quốc gia.</li><li><b>Phần thưởng thật:</b> đội đủ 11 người và chỉ số đạt <b>${GAME6.GOAL}</b> thì em được chọn 1 món quà bóng đá, chị trao trên lớp: ${GAME6.GIFTS.map((x) => x.toLowerCase()).join(', ')}, hoặc quà khác em ghi vào ô mong muốn.</li></ul><div class="fan">${['Nguyễn Quang Hải', 'Lamine Yamal', 'Van Dijk'].map((n) => cardHTML(PBY[n])).join('')}</div><p class="small mut">Hình cầu thủ là tranh minh hoạ, không phải ảnh thật.</p></section>`,
    `<h1>Cách nhận lượt quay</h1><section class="card"><table class="rw"><tr><td>Bài chẩn đoán: mỗi ${GAME6.DIAG_PER} câu làm nghiêm túc</td><td><b>+1</b></td></tr><tr><td>Làm xong bài chẩn đoán</td><td><b>+1</b></td></tr><tr><td>Chị thưởng trên lớp</td><td><b>+</b></td></tr></table><p class="small mut">Câu làm quá nhanh (dưới 4 giây) không được tính. Lượt quay không phụ thuộc em làm đúng hay sai.</p></section>`,
  ];
  let i = start;
  const draw = () => {
    A.dataset.w = 'n';
    A.innerHTML =
      pages[i] +
      `<div class="row"><button class="btn pri" id="nx">${i < pages.length - 1 ? 'Tiếp' : 'Về đội hình'}</button>${i > 0 ? '<button class="btn" id="pv">Quay lại</button>' : ''}<span class="small mut" style="margin-left:auto">${i + 1}/${pages.length}</span></div>`;
    A.querySelector('#nx').onclick = () => {
      if (i < pages.length - 1) {
        i++;
        draw();
      } else {
        if (!g.introSeen) {
          g.introSeen = true;
          host.save();
          host.ev('intro_done', {});
        }
        host.squad();
      }
    };
    const pv = A.querySelector('#pv');
    if (pv)
      pv.onclick = () => {
        i--;
        draw();
      };
  };
  draw();
}
