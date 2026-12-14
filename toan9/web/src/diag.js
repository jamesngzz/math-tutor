// Bài chẩn đoán Toán 9 HK1 (bản 2, theo góp ý của chị 10/12):
// - Đề đưa nguyên, mỗi ý chỉ hỏi kết quả cuối. Không chia bước, không nhắc điều kiện, không hiện tên mảnh.
// - Một ô trả lời chung cho mọi câu (ans.js): không lộ đáp án có mấy số hay dạng gì.
// - Phần 2: sai lần 1 → "xem lại" (D-014); sai lần 2 → ghi lại, sang ý sau. Không đưa đáp án để đi tiếp.
// - Phần 3: tìm lỗi trình bày trong lời giải của bạn (bấm dòng hoặc khe, chọn loại lỗi cố định).
import { mkRng } from '../../generators/core.js';
import { PIECES } from '../../generators/gen9.js';
import { EXTRA } from './extra.js';
import { cau1, cau2a, cau2b, cau3, cau4 } from './bai.js';
import { trinhBay, TBLIST, TB_BAD } from './trinhbay.js';
import { parseAns, parseNum, gradeAns, keyOf, showAns, NONE, UNDEF } from './ans.js';
import { parseExpr, sameFn } from './expr.js';

const V = 't9-diag-2026-12-10b';
const ALL = { ...PIECES, ...EXTRA };
const KC_PLAN = ['C1', 'C2', 'C3', 'C8', 'C4', 'C6', 'P5', 'P2', 'P1T', 'P3', 'H1', 'D3', 'D4', 'D5', 'D6'];
const NAME = {
  C1: '√(A²) = |A|',
  C2: 'Điều kiện xác định',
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
const BAI = { CAU1: cau1, CAU2A: cau2a, CAU2B: cau2b, CAU3: cau3, CAU4: cau4 };
const BAINAME = {
  CAU1: 'Câu 1 · Biểu thức chứa căn',
  CAU2A: 'Câu 2.1 · Phương trình chứa ẩn ở mẫu',
  CAU2B: 'Câu 2.2 · Lập hệ phương trình',
  CAU3: 'Câu 3 · Hình thực tế',
  CAU4: 'Câu 4 · Phần tính',
};
const $ = (id) => document.getElementById(id);
const app = () => $('app');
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
// host = { load(), save(S), code?, restart?, exit?, onLog?(o), onDone?(summary), synced? }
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
function newPlan(seed) {
  const rng = mkRng(seed);
  const s = () => Math.floor(rng() * 1e9);
  const plan = KC_PLAN.map((k) => ({ t: 'kc', k, att: 0, seed: s() }));
  Object.keys(BAI).forEach((k) => plan.push({ t: 'bai', k, seed: s() }));
  const bad = TB_BAD.slice()
    .sort(() => rng() - 0.5)
    .slice(0, 6);
  const tb = bad.concat([rng() < 0.5 ? 'du' : 'du2']).sort(() => rng() - 0.5);
  tb.forEach((k) => plan.push({ t: 'tb', k, seed: s() }));
  return plan;
}
const PART = { kc: 'Phần 1 · Kiến thức', bai: 'Phần 2 · Bài kiểu đề', tb: 'Phần 3 · Tìm lỗi trình bày' };

function home() {
  S = load();
  const has = S && S.plan && !S.done;
  app().innerHTML = `<h1>Bài chẩn đoán Toán 9 · Học kỳ I</h1>
  <div class="card"><p>Bài này giúp chị biết em đang chắc phần nào, hổng phần nào trước bài kiểm tra cuối kỳ I.</p>
  <ul><li><b>Phần 1 · Kiến thức</b>: các câu ngắn.</li>
  <li><b>Phần 2 · Bài kiểu đề</b>: 5 bài giống đề Hà Nội. Em làm ra nháp rồi nhập kết quả từng ý. Sai thì được xem lại một lần.</li>
  <li><b>Phần 3 · Tìm lỗi trình bày</b>: đọc lời giải của một bạn, xem có bị trừ điểm không và vì sao.</li></ul>
  <p class="small mut">Khoảng 40 phút. Cần giấy nháp và máy tính cầm tay. Phần nào em chưa học thì bấm "Em chưa học phần này", đừng đoán.</p></div>
  ${has ? `<div class="row"><button class="btn pri" id="go">Làm tiếp (${S.pos}/${S.plan.length})</button>${H.restart === false ? '' : '<button class="btn" id="new">Làm lại từ đầu</button>'}</div>` : S && S.done ? `<div class="row"><button class="btn pri" id="res">Xem kết quả</button>${H.restart === false ? '' : '<button class="btn" id="new">Làm bài mới</button>'}</div>` : `${H.code ? '' : '<label class="small">Mã của em: <input id="nm" class="inp" maxlength="20" autocomplete="off"></label>'}<div class="row"><button class="btn pri" id="new">Bắt đầu</button></div>`}
  ${H.exit ? '<div class="row"><button class="btn ghost" id="out">Về trang chính</button></div>' : ''}`;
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
  const prog = Math.round((S.pos / S.plan.length) * 100);
  const head = `<div class="top"><span class="sect">${PART[u.t]}</span><span class="small mut">${S.pos + 1}/${S.plan.length}</span></div><div class="bar"><i style="width:${prog}%"></i></div>`;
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
  'Có thể gõ: một số (−3, 2/5, 1,5) · nhiều số cách nhau bởi dấu ; · một bất đẳng thức (x > 2) · một cặp số (1; 2).';
export const ansHTML = () =>
  `<div class="ansbox"><input class="inp wide" id="i0" autocomplete="off" placeholder="Đáp án của em"><div class="fix"><button class="btn sm tog" type="button" data-b="${NONE}">Vô nghiệm / không có giá trị nào</button><button class="btn sm tog" type="button" data-b="${UNDEF}">Không xác định</button></div><div class="small mut">${ANS_HELP}</div></div>`;
export function wireAns(root) {
  let btn = null;
  const inp = root.querySelector('#i0');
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
export const choiceHTML = (choices) =>
  `<div class="opts">${choices.map((c, i) => `<button class="opt" type="button" data-i="${i}">${esc(c)}</button>`).join('')}</div>`;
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

// ---------- Phần 1: kiến thức ----------
function kcUnit(u, head) {
  const P = ALL[u.k];
  const it = P.gen(mkRng(u.seed + u.att * 7919), { disc: true });
  const q = String(it.q).replace(/<br>\s*Nghiệm của bất phương trình có dạng x ▢ a\./, '');
  const isChoice = it.kind === 'choice';
  const kk = isChoice ? null : keyOf(it);
  app().innerHTML = `${head}<div class="card q"><div class="qq">${q}</div>${it.fig ? fig(it.fig) : ''}${isChoice ? choiceHTML(it.choices) : ansHTML()}<div id="msg" class="small"></div>
  <div class="row"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Em chưa học phần này</button></div></div>`;
  const read = isChoice ? wireChoice(app(), it.choices) : wireAns(app());
  CUR = { t: 'kc', k: u.k, kind: isChoice ? 'choice' : 'ans', it, key: kk && kk.key };
  const t0 = Date.now();
  $('skip').onclick = () => {
    log({
      p: 'kc',
      k: u.k,
      att: u.att,
      q: strip(q),
      skip: true,
      ok: false,
      e: ['SKIP'],
      ms: Date.now() - t0,
    });
    next();
  };
  const go = () => {
    const a = read();
    if (!a) return ($('msg').textContent = isChoice ? 'Em chọn một đáp án nhé.' : FMT);
    let g;
    if (isChoice) {
      g =
        a === it.ans
          ? { ok: true, e: [] }
          : {
              ok: false,
              e: [it.errs.find((z) => z[0] === a)?.[1] || 'X'],
              note: it.errs.find((z) => z[0] === a)?.[2],
            };
    } else {
      g = gradeAns(kk.key, a, kk.errs);
      if (!g.ok && a.t === UNDEF && u.k === 'C6')
        g = { ok: false, e: ['CBNEG'], note: 'Số âm vẫn có căn bậc ba' };
    }
    log({
      p: 'kc',
      k: u.k,
      att: u.att,
      q: strip(q),
      a: isChoice ? a : showAns(a),
      ans: isChoice ? it.ans : showAns(kk.key),
      ok: g.ok,
      e: g.e,
      note: g.note,
      ms: Date.now() - t0,
    });
    // sai câu đầu: hỏi thêm một câu cùng mảnh để chắc chắn (không báo đúng sai trong phần này)
    if (!g.ok && u.att === 0) S.plan.splice(S.pos + 1, 0, { t: 'kc', k: u.k, att: 1, seed: u.seed });
    next();
  };
  $('chk').onclick = go;
  const i0 = $('i0');
  if (i0)
    i0.onkeydown = (e) => {
      if (e.key === 'Enter') go(); // không trả về false: handler on… trả false là huỷ phím
    };
}

// ---------- Phần 2: bài kiểu đề, mỗi ý hỏi kết quả cuối ----------
export const PTS = [0.04, 0.36, 0.81, 2, 2.25, 5, 7.29, 11, 12.25, 20.25, 30, 42.25];
export function exprHTML() {
  return `<div class="ansbox"><input class="inp wide mono" id="i0" autocomplete="off" placeholder="ví dụ: (2√x − 1)/(√x + 3)"><div class="fix">${['√x', '(', ')', '/', '−'].map((k) => `<button class="btn sm key" type="button" data-k="${k}">${k}</button>`).join('')}</div><div class="small mut">Kết quả em đã rút gọn: <span id="pv" class="pv"></span></div></div>`;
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
  if (y.kind === 'ans') return a ? gradeAns(y.key, a, y.errs) : null;
  if (y.kind === 'two') {
    if (!a || a.some((z) => !z)) return null;
    if (a[0].eq(y.key[0]) && a[1].eq(y.key[1])) return { ok: true, e: [] };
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
  const B = BAI[u.k](mkRng(u.seed));
  const res = {}; // lab → 'ok' | 'ok2' | 'no' | 'skip' | 'blocked'
  const done = [];
  let j = 0,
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
      ok: '✓ Đúng',
      ok2: '✓ Đúng (sau khi xem lại)',
      no: 'Đã ghi lại.',
      skip: 'Em bỏ qua.',
      blocked: 'Chưa làm được ý trước nên không làm ý này.',
    };
    const past = done
      .map(
        (d) =>
          `<div class="stp ${/^ok/.test(d.st) ? 'ok' : 'sk'}"><div class="ask">${lab(d.y)}${d.y.ask}</div><div class="small">${ST[d.st]}</div></div>`,
      )
      .join('');
    let cur = `<div class="row"><button class="btn pri" id="nx">Sang bài tiếp</button></div>`;
    if (y) {
      const inp =
        y.kind === 'ans'
          ? ansHTML()
          : y.kind === 'expr'
            ? exprHTML()
            : y.kind === 'two'
              ? `<div class="two">${y.labels.map(([l, un], i) => `<label>${esc(l)}: <input class="inp" id="t${i}" autocomplete="off"> ${esc(un)}</label>`).join('')}</div>`
              : `<div class="two"><label>Đáp số ≈ <input class="inp" id="i0" autocomplete="off"> ${esc(y.unit)}</label></div>`;
      cur = `<div class="stp cur">${y.ask || y.lab ? `<div class="ask">${lab(y)}${y.ask}</div>` : ''}${inp}<div id="msg" class="small"></div><div class="row"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Em chưa làm được ý này</button></div></div>`;
    }
    app().innerHTML = `${head}<div class="card q"><div class="small mut">${B.title}</div><div class="qq de">${B.de}</div>${B.fig ? fig(B.fig) : ''}${past}${cur}</div>`;
    if (!y) return ($('nx').onclick = next);
    const root = app().querySelector('.stp.cur');
    const read =
      y.kind === 'ans'
        ? wireAns(root)
        : y.kind === 'expr'
          ? wireExpr(root)
          : y.kind === 'two'
            ? () => y.labels.map((_, i) => parseNum($('t' + i).value))
            : () => parseNum($('i0').value);
    CUR = { t: 'bai', k: u.k, y, v: B.v };
    const t0 = Date.now();
    const fin = (st) => {
      res[y.lab] = st;
      done.push({ y, st });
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
      if (!g)
        return ($('msg').textContent =
          y.kind === 'expr'
            ? 'Em gõ biểu thức theo x, ví dụ (2√x − 1)/(√x + 3).'
            : y.kind === 'ans'
              ? FMT
              : 'Em nhập số, ví dụ 12 hoặc 12,5.');
      tries++;
      const shown =
        y.kind === 'ans'
          ? showAns(a)
          : y.kind === 'two'
            ? a.map((z) => z.txt()).join('; ')
            : y.kind === 'round'
              ? a.txt()
              : String(a);
      log({
        p: 'bai',
        k: u.k,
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
      if (tries === 1) {
        $('msg').innerHTML = '<span class="warn">Chưa đúng. Em xem lại nhé.</span>';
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
  const it = trinhBay(mkRng(u.seed), u.k);
  const rows = [];
  it.lines.forEach((l, i) => {
    rows.push(`<button class="gap" type="button" data-p="G${i}">+ thiếu một dòng ở đây</button>`);
    rows.push(`<button class="ln" type="button" data-p="L${i}">${l}</button>`);
  });
  rows.push(`<button class="gap" type="button" data-p="G${it.lines.length}">+ thiếu một dòng ở đây</button>`);
  app().innerHTML = `${head}<div class="card q"><div class="small mut">Đề bài</div><div class="qq de">${it.de}</div><div class="small mut">Lời giải của một bạn</div><div class="paper">${rows.join('')}</div>
  <div class="ask">1) Nếu chấm theo hướng dẫn chấm, lời giải này:</div>${choiceHTML(['Đủ điểm', 'Bị trừ điểm'])}
  <div id="more" hidden><div class="ask">2) Bấm vào <b>dòng</b> bị trừ điểm, hoặc vào khe <b>+</b> nếu thiếu hẳn một dòng.</div><div class="small" id="locmsg">Chưa chọn chỗ.</div><div class="ask">3) Lỗi đó thuộc loại nào?</div><div id="types">${choiceHTML(TBLIST)}</div></div>
  <div id="msg" class="small"></div><div class="row"><button class="btn pri" id="chk">Trả lời</button></div></div>`;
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
  app().innerHTML = `<h1>Kết quả bài chẩn đoán</h1>
  <div class="card hero"><p>${S.name ? esc(S.name) + ' · ' : ''}thời gian làm bài thật: <b>${mins} phút</b>.</p>
  <p>Phần 2 (bài kiểu đề): đúng <b>${pt(got)} / ${pt(max)} điểm</b> của các ý đã có trên web. Phần 3: nhận ra đúng lỗi trình bày <b>${tbOk}/${R.tb.length}</b> lời giải.</p></div>
  <div class="card"><b>Phần 1 · Kiến thức</b>
  ${order
    .map((k) => {
      const r = R.kc[k];
      return `<div class="skill"><span class="dot ${KST[r.st][1]}"></span><div><b>${esc(NAME[k])}</b> · ${KST[r.st][0]}${r.ans.length ? `<div class="small mut">Em đã trả lời: ${r.ans.map(esc).join(' · ')}</div>` : ''}${r.errs.length ? `<div class="small mut">${r.errs.join('<br>')}</div>` : ''}</div></div>`;
    })
    .join('')}</div>
  <div class="card"><b>Phần 2 · Bài kiểu đề</b>${Object.entries(R.bai)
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
  <div class="card"><b>Phần 3 · Tìm lỗi trình bày</b>${R.tb.map((z) => `<div class="small"><span class="dot sm ${z.ok ? 'ok' : z.okV ? 'mid' : 'no'}"></span>${z.ans.bad ? esc(z.ans.type) : 'Lời giải đủ điểm'}: ${z.ok ? 'em nhận ra đúng' : !z.okV ? (z.ans.bad ? 'em cho là đủ điểm' : 'em cho là bị trừ điểm') : !z.okL ? 'em thấy bị trừ nhưng chỉ sai chỗ' : 'em chỉ đúng chỗ nhưng sai loại lỗi'}</div>`).join('')}</div>
  ${
    H.synced
      ? ''
      : `<div class="card"><b>Gửi kết quả cho chị</b><p class="small mut">Bấm "Sao chép" rồi dán vào tin nhắn cho chị.</p><textarea id="code" class="code" readonly>${code}</textarea>
  <div class="row"><button class="btn pri" id="cp">Sao chép</button></div></div>`
  }
  <div class="row"><button class="btn ghost" id="h">${H.exit ? 'Về trang chính' : 'Về đầu'}</button></div>`;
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
  $('h').onclick = H.exit || home;
}

// ---------- hình vẽ ----------
export function fig(f) {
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
      `${L(gx0, gy, 340, gy)}${L(tx, gy, tx, top, 'thick')}${L(ox, ey, tx, top, 'dash')}${eye ? L(ox, gy, ox, ey, 'thick') + L(ox, ey, tx, ey, 'thin') + T(ox - 6, gy - eye / 2 + 4, String(f.H0).replace('.', ',') + ' m', 'end') : ''}${right(tx, eye ? ey : gy, -12, -12)}${arc(ox, ey, 26, 0, Math.atan((ey - top) / (tx - ox)) * (180 / Math.PI))}${T(ox + 36, ey - 6, 'α', 'start')}${T((ox + tx) / 2, gy + 18, f.t === 'flag' ? 'bóng ' + f.s + ' m' : f.d + ' m')}${T(tx + 8, (top + gy) / 2, f.t === 'flag' ? f.h + ' m' : '?', 'start')}`,
    );
  }
  if (f.t === 'ladder') {
    const wx = 300,
      gy = 175,
      fx = 170,
      ty = 35;
    return svg(
      `${L(40, gy, 330, gy)}${L(wx, gy, wx, 20, 'thick')}${L(fx, gy, wx, ty, 'thick')}${right(wx, gy, -12, -12)}${arc(fx, gy, 26, 0, 47)}${T(fx + 32, gy - 8, 'α', 'start')}${T(220, 95, String(f.L).replace('.', ',') + ' m', 'end')}${T(f.up ? wx + 8 : (fx + wx) / 2, f.up ? 110 : gy + 18, '?', f.up ? 'start' : 'middle')}`,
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
