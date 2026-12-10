// Bài chẩn đoán Toán 9 HK1 (MVP): Phần 1 kiến thức từng mảnh, Phần 2 bài kiểu đề Hà Nội chấm từng bước,
// Phần 3 trình bày. Lưu tiến độ trong trình duyệt; cuối bài có báo cáo và mã kết quả gửi chị.
import { F, mkRng, same, setEq, mn } from '../../generators/core.js';
import { PIECES, SIGNS } from '../../generators/gen9.js';
import { EXTRA } from './extra.js';
import { cau1, cau2a, cau2b, cau3, cau4, trinhBay, TBLIST } from './bai.js';

const V = 't9-diag-2026-12-10';
const KEY = 't9diag';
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
  P4: 'Lập hệ phương trình từ bài toán',
  P5: 'Bất đẳng thức, tính chất',
  H1: 'Tỉ số lượng giác',
  H2: 'Hệ thức cạnh, góc; tính toán trong hình',
  H3: 'Bài thực tế, làm tròn',
  D2: 'Bốn điểm cùng thuộc đường tròn',
  D3: 'Tiếp tuyến, đường thẳng và đường tròn',
  D4: 'Góc ở tâm, số đo cung',
  D5: 'Độ dài cung, hình quạt',
  D6: 'Hai đường tròn',
};
const BAI = { CAU1: cau1, CAU2A: cau2a, CAU2B: cau2b, CAU3: cau3, CAU4: cau4 };
const $ = (id) => document.getElementById(id);
const app = () => $('app');
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ---------- lưu ----------
let S = null;
let CUR = null; // câu đang hiện (cho kiểm thử tự động)
const load = () => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    return s && s.v === V ? s : null;
  } catch {
    return null;
  }
};
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch {
    // trình duyệt chặn lưu: vẫn làm bài được, chỉ không nhớ tiến độ
  }
};

// ---------- thời gian làm bài thật (bỏ lúc rời tab hoặc ngồi im quá 90 giây) ----------
let lastAct = Date.now();
['keydown', 'pointerdown'].forEach((t) => document.addEventListener(t, () => tick(), true));
function tick() {
  const now = Date.now();
  if (S && document.visibilityState === 'visible') S.active = (S.active || 0) + Math.min(now - lastAct, 90e3);
  lastAct = now;
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') lastAct = Date.now();
  else tick();
});

// ---------- nhập số ----------
function parseNum(s) {
  s = String(s).trim().replace(/−/g, '-').replace(/\s+/g, '');
  if (!s) return null;
  const one = (z) => {
    if (!/^-?\d+([.,]\d+)?$/.test(z)) return null;
    return F.of(parseFloat(z.replace(',', '.')));
  };
  if (s.includes('/')) {
    const [a, b] = s.split('/');
    const A = one(a),
      B = one(b);
    if (!A || !B || B.n === 0) return null;
    return A.div(B);
  }
  return one(s);
}
const parseSet = (s) => {
  const parts = String(s)
    .split(';')
    .map((z) => z.trim())
    .filter(Boolean);
  const out = parts.map(parseNum);
  return out.some((z) => !z) ? null : out;
};
const show = (a) =>
  a instanceof F
    ? mn(a.txt()).replace('.', ',')
    : Array.isArray(a)
      ? a.length
        ? '{' + a.map(show).join('; ') + '}'
        : 'không có'
      : String(a);

// ---------- kế hoạch bài ----------
function newPlan(seed) {
  const rng = mkRng(seed);
  const plan = KC_PLAN.map((k) => ({ t: 'kc', k, att: 0, seed: Math.floor(rng() * 1e9) }));
  ['CAU1', 'CAU2A', 'CAU2B', 'CAU3', 'CAU4'].forEach((k) =>
    plan.push({ t: 'bai', k, seed: Math.floor(rng() * 1e9) }),
  );
  const tb = ['dk', 'kl', 'dv', 'ly', 'an']
    .sort(() => rng() - 0.5)
    .slice(0, 3)
    .concat(['du'])
    .sort(() => rng() - 0.5);
  tb.forEach((k) => plan.push({ t: 'tb', k, seed: Math.floor(rng() * 1e9) }));
  return plan;
}
const PART = { kc: 'Phần 1 · Kiến thức', bai: 'Phần 2 · Bài kiểu đề', tb: 'Phần 3 · Trình bày' };

// ---------- màn hình đầu ----------
function home() {
  S = load();
  const has = S && S.plan && !S.done;
  app().innerHTML = `<h1>Bài chẩn đoán Toán 9 · Học kỳ I</h1>
  <div class="card"><p>Bài này giúp chị biết em đang chắc phần nào, hổng phần nào trước bài kiểm tra cuối kỳ I (Kết nối tri thức, tập 1).</p>
  <ul><li><b>Phần 1 · Kiến thức</b>: mỗi mảnh một câu ngắn. Làm sai thì máy hỏi thêm một câu để chắc chắn.</li>
  <li><b>Phần 2 · Bài kiểu đề</b>: 5 bài giống đề Hà Nội, làm từng bước như khi trình bày trên giấy. Mỗi bước có điểm như hướng dẫn chấm.</li>
  <li><b>Phần 3 · Trình bày</b>: đọc lời giải của bạn khác và tìm chỗ bị trừ điểm.</li></ul>
  <p class="small mut">Khoảng 40 phút. Cần giấy nháp và máy tính cầm tay. Phần nào em chưa học thì bấm "Em chưa học phần này", đừng đoán.</p></div>
  ${has ? `<div class="row"><button class="btn pri" id="go">Làm tiếp (${S.pos}/${S.plan.length})</button><button class="btn" id="new">Làm lại từ đầu</button></div>` : S && S.done ? `<div class="row"><button class="btn pri" id="res">Xem kết quả</button><button class="btn" id="new">Làm bài mới</button></div>` : `<label class="small">Tên hoặc mã của em: <input id="nm" class="inp" maxlength="20" autocomplete="off"></label><div class="row"><button class="btn pri" id="new">Bắt đầu</button></div>`}`;
  if ($('go')) $('go').onclick = () => step();
  if ($('res')) $('res').onclick = result;
  let sure = false;
  $('new').onclick = () => {
    if (S && S.plan && !sure) {
      sure = true;
      $('new').textContent = 'Bấm lần nữa để xoá bài cũ và làm lại';
      return;
    }
    const seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
    S = {
      v: V,
      name: ($('nm') && $('nm').value.trim()) || (S && S.name) || '',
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

// ---------- chạy từng đơn vị ----------
function step() {
  tick();
  if (S.pos >= S.plan.length) {
    S.done = true;
    S.t1 = Date.now();
    save();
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
function log(o) {
  S.logs.push({ ...o, t: Date.now() });
  save();
}

// ---------- ô trả lời ----------
function inputHTML(kind, o = {}) {
  if (kind === 'num')
    return `<input class="inp" id="i0" inputmode="text" autocomplete="off" placeholder="ví dụ: −3, 2/5, 1,5">`;
  if (kind === 'set')
    return `<input class="inp wide" id="i0" autocomplete="off" placeholder="các số cách nhau bởi dấu ;"> <button class="btn sm tog" id="none" type="button">${esc(o.none || 'Không có')}</button>`;
  if (kind === 'choice' || kind === 'sign')
    return `<div class="opts">${o.choices.map((c, i) => `<button class="opt" type="button" data-i="${i}">${esc(c)}</button>`).join('')}</div>`;
  if (kind === 'pair')
    return `<div class="opts">${o.pts.map((p) => `<button class="opt pt" type="button" data-p="${p}">${p}</button>`).join('')}</div>`;
  if (kind === 'round') return `<input class="inp" id="i0" autocomplete="off" placeholder="ví dụ: 12,4">`;
  return '';
}
// gắn sự kiện chọn và trả về hàm đọc câu trả lời
function wire(root, kind, o = {}) {
  let pick = null,
    pts = [],
    none = false;
  root.querySelectorAll('.opt:not(.pt)').forEach((b) => {
    b.onclick = () => {
      root.querySelectorAll('.opt').forEach((z) => z.classList.remove('on'));
      b.classList.add('on');
      pick = o.choices[+b.dataset.i];
    };
  });
  root.querySelectorAll('.opt.pt').forEach((b) => {
    b.onclick = () => {
      const p = b.dataset.p;
      if (pts.includes(p)) pts = pts.filter((z) => z !== p);
      else {
        if (pts.length === 2) pts.shift();
        pts.push(p);
      }
      root.querySelectorAll('.opt.pt').forEach((z) => z.classList.toggle('on', pts.includes(z.dataset.p)));
    };
  });
  const nb = root.querySelector('#none');
  if (nb)
    nb.onclick = () => {
      none = !none;
      nb.classList.toggle('on', none);
      const i = root.querySelector('#i0');
      i.disabled = none;
      if (none) i.value = '';
    };
  return () => {
    if (kind === 'num') return parseNum(root.querySelector('#i0').value);
    if (kind === 'round') {
      const v = root.querySelector('#i0').value.trim();
      const f = parseNum(v);
      return f ? { val: f.val(), raw: v } : null;
    }
    if (kind === 'set') return none ? [] : parseSet(root.querySelector('#i0').value);
    if (kind === 'choice' || kind === 'sign') return pick;
    if (kind === 'pair') return pts.length === 2 ? pts.slice().sort().join('') : null;
    if (kind === 'nums' || kind === 'eqn') {
      const ins = [...root.querySelectorAll('input.box')];
      const vals = ins.map((i) => parseNum(i.value));
      return vals.some((z) => !z) ? null : vals;
    }
    return null;
  };
}
const tplHTML = (ask, single) => {
  let i = 0;
  return ask.replace(/▢/g, () =>
    single
      ? i++
        ? '▢'
        : `<input class="inp" id="i0" autocomplete="off">`
      : `<input class="inp box" data-b="${i++}" autocomplete="off">`,
  );
};

// chấm một câu/bước: { ok, e: [mã], note }
function grade(kind, ans, a, errs = [], o = {}) {
  if (a == null) return null;
  if (kind === 'round') {
    const d = o.dig ?? 0;
    const R = (x) => Math.round(x * 10 ** d) / 10 ** d;
    if (Math.abs(a.val - R(ans)) < 1e-9) return { ok: true, e: [] };
    for (const [w, code] of o.alt || [])
      if (Math.abs(a.val - R(w)) < 1e-9 || Math.abs(a.val - w) < 10 ** -d)
        return {
          ok: false,
          e: [code],
          note:
            code === 'H0'
              ? 'Nhớ cộng chiều cao từ mặt đất tới mắt người quan sát'
              : 'Chọn sai tỉ số lượng giác (đối, kề, huyền)',
        };
    if (Math.abs(a.val - ans) < 10 ** -d)
      return {
        ok: false,
        e: ['ROUND'],
        note: `Làm tròn đến ${d ? d + ' chữ số sau dấu phẩy' : 'hàng đơn vị'}`,
      };
    return { ok: false, e: ['X'] };
  }
  if (kind === 'eqn') {
    const [A, B, C] = ans,
      [p, q, r] = a;
    const prop =
      p.mul(B).eq(q.mul(A)) && p.mul(C).eq(r.mul(A)) && q.mul(C).eq(r.mul(B)) && !(p.n === 0 && q.n === 0);
    return prop ? { ok: true, e: [] } : { ok: false, e: ['X'] };
  }
  const eq = (x, y) =>
    kind === 'nums'
      ? x.length === y.length && x.every((z, i) => z.eq(y[i]))
      : kind === 'set'
        ? setEq(x, y)
        : same(x, y);
  if (eq(a, ans)) return { ok: true, e: [] };
  for (const [w, code, note] of errs) if (eq(a, w)) return { ok: false, e: [code], note };
  return { ok: false, e: ['X'] };
}

// ---------- Phần 1: kiến thức ----------
function kcUnit(u, head) {
  const P = ALL[u.k];
  const rng = mkRng(u.seed + u.att * 7919);
  const it = P.gen(rng, { disc: true });
  const kind = it.kind === 'set' ? 'set' : it.kind;
  let body;
  if (kind === 'parts')
    body = it.parts
      .map(
        (p, j) =>
          `<div class="part" data-j="${j}"><div class="ask">${p.ask}</div>${inputHTML(p.kind, { choices: p.choices || SIGNS })}</div>`,
      )
      .join('');
  else body = `<div class="ans">${inputHTML(kind, { choices: it.choices, none: 'Vô nghiệm' })}</div>`;
  app().innerHTML = `${head}<div class="card q"><div class="small mut">${esc(NAME[u.k] || P.name)}${u.att ? ' · câu hỏi thêm' : ''}</div><div class="qq">${it.q}</div>${it.fig ? fig(it.fig) : ''}${body}<div id="msg" class="small"></div>
  <div class="row"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Em chưa học phần này</button></div></div>`;
  const t0 = Date.now();
  CUR = { t: 'kc', kind, it };
  let read;
  if (kind === 'parts') {
    const rs = [...app().querySelectorAll('.part')].map((el, j) =>
      wire(el, it.parts[j].kind === 'sign' ? 'sign' : 'num', { choices: it.parts[j].choices || SIGNS }),
    );
    read = () => rs.map((r) => r());
  } else read = wire(app(), kind, { choices: it.choices });
  $('skip').onclick = () => {
    log({
      p: 'kc',
      k: u.k,
      att: u.att,
      q: strip(it.q),
      skip: true,
      ok: false,
      e: ['SKIP'],
      ms: Date.now() - t0,
    });
    next();
  };
  $('chk').onclick = () => {
    const a = read();
    let g;
    if (kind === 'parts') {
      if (a.some((z) => z == null)) return ($('msg').textContent = 'Em trả lời đủ các ô nhé.');
      const gs = it.parts.map((p, j) => grade(p.kind === 'sign' ? 'choice' : 'num', p.ans, a[j], p.errs));
      g = {
        ok: gs.every((z) => z.ok),
        e: gs.flatMap((z) => z.e),
        note: gs
          .map((z) => z.note)
          .filter(Boolean)
          .join(' '),
      };
    } else {
      g = grade(kind, it.ans, a, it.errs);
      if (!g)
        return ($('msg').textContent =
          kind === 'choice'
            ? 'Em chọn một đáp án nhé.'
            : 'Em nhập số theo dạng: −3, 2/5 hoặc 1,5. Nhiều số thì cách nhau bởi dấu ;');
    }
    log({
      p: 'kc',
      k: u.k,
      att: u.att,
      q: strip(it.q),
      a: Array.isArray(a) ? a.map(show) : show(a),
      ans: kind === 'parts' ? it.parts.map((p) => show(p.ans)) : show(it.ans),
      ok: g.ok,
      e: g.e,
      note: g.note,
      disc: true,
      ms: Date.now() - t0,
    });
    // sai câu đầu: hỏi thêm một câu cùng mảnh để chắc chắn
    if (!g.ok && u.att === 0) S.plan.splice(S.pos + 1, 0, { t: 'kc', k: u.k, att: 1, seed: u.seed });
    next();
  };
}
const strip = (h) =>
  String(h)
    .replace(/<sup>2<\/sup>/g, '²')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// ---------- Phần 2: bài kiểu đề, từng bước, có điểm ----------
function baiUnit(u, head) {
  const B = BAI[u.k](mkRng(u.seed));
  let j = 0;
  const done = [];
  const render = () => {
    const past = done
      .map(
        (d) =>
          `<div class="stp ${d.ok ? 'ok' : d.skip ? 'sk' : 'no'}"><div class="ask">${d.ask.replace(/▢/g, '…')}</div><div class="small">${d.skip ? 'Em bỏ qua.' : d.ok ? '✓ Đúng' : '✗ Chưa đúng' + (d.note ? ': ' + d.note : '')}</div><div class="small sol">${d.sol}</div></div>`,
      )
      .join('');
    const s = B.steps[j];
    const cur = s
      ? `<div class="stp cur"><div class="ask">${s.kind === 'nums' || s.kind === 'eqn' ? tplHTML(s.ask) : (s.kind === 'num' || s.kind === 'round') && s.ask.includes('▢') ? tplHTML(s.ask, true) : s.ask}</div>${s.kind === 'nums' || s.kind === 'eqn' || ((s.kind === 'num' || s.kind === 'round') && s.ask.includes('▢')) ? '' : inputHTML(s.kind, s)}<div id="msg" class="small"></div><div class="row"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Em chưa làm được bước này</button></div></div>`
      : `<div class="row"><button class="btn pri" id="nx">Sang bài tiếp</button></div>`;
    app().innerHTML = `${head}<div class="card q"><div class="small mut">${B.title}</div><div class="qq de">${B.de}</div>${B.fig ? fig(B.fig) : ''}${past}${cur}</div>`;
    if (!s) {
      $('nx').onclick = next;
      return;
    }
    const read = wire(app().querySelector('.stp.cur'), s.kind, s);
    const t0 = Date.now();
    CUR = { t: 'bai', kind: s.kind, it: s };
    const fin = (a, g, skip) => {
      log({
        p: 'bai',
        k: u.k,
        j,
        y: s.y,
        skill: s.skill,
        tb: !!s.tb,
        diem: s.diem,
        q: strip(s.ask),
        a: a == null ? null : Array.isArray(a) ? a.map(show) : a.raw ? a.raw : show(a),
        ans:
          s.kind === 'round' ? +s.ans.toFixed(s.dig) : Array.isArray(s.ans) ? s.ans.map(show) : show(s.ans),
        ok: !!(g && g.ok),
        e: g ? g.e : ['SKIP'],
        skip: !!skip,
        ms: Date.now() - t0,
      });
      done.push({ ask: s.ask, ok: !!(g && g.ok), skip, note: g && g.note, sol: s.sol });
      j++;
      render();
    };
    $('skip').onclick = () => fin(null, null, true);
    $('chk').onclick = () => {
      const a = read();
      const g = grade(s.kind, s.ans, a, s.errs, s);
      if (!g)
        return ($('msg').textContent =
          s.kind === 'choice' || s.kind === 'pair'
            ? 'Em chọn đáp án nhé.'
            : 'Em nhập số theo dạng: −3, 2/5 hoặc 1,5 (nhiều số thì cách nhau bởi dấu ;).');
      fin(a, g);
    };
  };
  render();
}

// ---------- Phần 3: trình bày ----------
function tbUnit(u, head) {
  const it = trinhBay(mkRng(u.seed), u.k);
  app().innerHTML = `${head}<div class="card q"><div class="small mut">Lời giải của một bạn. Nếu chấm theo hướng dẫn chấm, lời giải này bị trừ điểm vì:</div><div class="qq">${it.q}</div>${inputHTML('choice', { choices: TBLIST })}<div id="msg" class="small"></div><div class="row"><button class="btn pri" id="chk">Trả lời</button></div></div>`;
  const read = wire(app(), 'choice', { choices: TBLIST });
  const t0 = Date.now();
  CUR = { t: 'tb', kind: 'choice', it };
  $('chk').onclick = () => {
    const a = read();
    if (!a) return ($('msg').textContent = 'Em chọn một đáp án nhé.');
    log({
      p: 'tb',
      k: u.k,
      a,
      ans: it.ans,
      ok: a === it.ans,
      e: a === it.ans ? [] : ['TB'],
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
    const st = !l.length ? 'unk' : l[0].skip ? 'unk' : l[0].ok ? 'ok' : l[1] && l[1].ok ? 'self' : 'help';
    const by = {};
    l.filter((z) => !z.ok && !z.skip && z.note).forEach((z) =>
      (z.e || []).forEach((c) => (by[c] = by[c] || z.note.replace(/\s*\(sai từ bước[^)]*\)/, ''))),
    );
    kc[k] = { st, errs: [...new Set(Object.values(by))] };
  });
  const bai = {};
  Object.keys(BAI).forEach((k) => {
    const l = L.filter((z) => z.p === 'bai' && z.k === k);
    const sum = (f) => l.filter(f).reduce((s, z) => s + z.diem, 0);
    bai[k] = {
      got: sum((z) => z.ok),
      max: sum(() => true),
      tbLost: sum((z) => z.tb && !z.ok),
      calcLost: sum((z) => !z.tb && !z.ok),
      skip: l.filter((z) => z.skip).length,
      n: l.length,
    };
  });
  const skill = {};
  L.filter((z) => z.p === 'bai').forEach((z) => {
    const s = (skill[z.skill] = skill[z.skill] || { ok: 0, n: 0 });
    s.n++;
    if (z.ok) s.ok++;
  });
  const tb = L.filter((z) => z.p === 'tb');
  return { kc, bai, skill, tb: { ok: tb.filter((z) => z.ok).length, n: tb.length } };
}
const ST = {
  ok: ['Đúng ngay', 'ok'],
  self: ['Chưa chắc (sai 1, đúng 1)', 'mid'],
  help: ['Hổng (sai cả 2)', 'no'],
  unk: ['Chưa học / bỏ qua', 'unk'],
};
const pt = (x) => String(+x.toFixed(2)).replace('.', ',');
function result() {
  const R = summary();
  const mins = Math.round((S.active || 0) / 60000);
  const order = KC_PLAN.slice().sort(
    (a, b) =>
      ({ help: 0, self: 1, unk: 2, ok: 3 })[R.kc[a].st] - { help: 0, self: 1, unk: 2, ok: 3 }[R.kc[b].st],
  );
  const tot = Object.values(R.bai).reduce(
    (s, b) => ({ got: s.got + b.got, max: s.max + b.max, tb: s.tb + b.tbLost, calc: s.calc + b.calcLost }),
    { got: 0, max: 0, tb: 0, calc: 0 },
  );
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
  <p>Phần 2 (bài kiểu đề): <b>${pt(tot.got)} / ${pt(tot.max)} điểm</b> các bước đã chấm. Mất <b>${pt(tot.calc)}</b> điểm vì kiến thức, tính toán và <b>${pt(tot.tb)}</b> điểm vì trình bày (điều kiện, lý do, kết luận, làm tròn).</p></div>
  <div class="card"><b>Phần 1 · Kiến thức từng mảnh</b><p class="small mut">Mỗi mảnh một câu dễ nhầm; sai thì hỏi thêm một câu.</p>
  ${order
    .map((k) => {
      const r = R.kc[k];
      return `<div class="skill"><span class="dot ${ST[r.st][1]}"></span><div><b>${esc(NAME[k])}</b> · ${ST[r.st][0]}${r.errs.length ? `<div class="small mut">${r.errs.join('<br>')}</div>` : ''}</div></div>`;
    })
    .join('')}</div>
  <div class="card"><b>Phần 2 · Bài kiểu đề (điểm theo bước)</b><table class="t"><tr><th>Bài</th><th>Điểm</th><th>Mất vì kiến thức</th><th>Mất vì trình bày</th></tr>
  ${Object.entries(R.bai)
    .map(
      ([k, b]) =>
        `<tr><td>${{ CAU1: 'Câu 1 · Biểu thức chứa căn', CAU2A: 'Câu 2.1 · PT chứa ẩn ở mẫu', CAU2B: 'Câu 2.2 · Lập hệ phương trình', CAU3: 'Câu 3 · Hình thực tế', CAU4: 'Câu 4 · Hình phẳng' }[k]}</td><td>${pt(b.got)}/${pt(b.max)}</td><td>${pt(b.calcLost)}</td><td>${pt(b.tbLost)}</td></tr>`,
    )
    .join('')}</table>
  <p class="small"><b>Theo kỹ năng:</b> ${Object.entries(R.skill)
    .map(([k, s]) => `${esc(NAME[k] || k)} ${s.ok}/${s.n}`)
    .join(' · ')}</p></div>
  <div class="card"><b>Phần 3 · Nhận ra lỗi trình bày</b><p class="small">Đúng ${R.tb.ok}/${R.tb.n}.</p></div>
  <div class="card"><b>Gửi kết quả cho chị</b><p class="small mut">Bấm "Sao chép" rồi dán vào tin nhắn cho chị.</p><textarea id="code" class="code" readonly>${code}</textarea>
  <div class="row"><button class="btn pri" id="cp">Sao chép</button><button class="btn ghost" id="h">Về đầu</button></div></div>`;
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
  $('h').onclick = home;
}

// ---------- hình vẽ ----------
function fig(f) {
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
      `${L(...A, ...B)}${L(...A, ...C)}${L(...B, ...C)}${right(70, 170, 12, -12)}${T(58, 182, 'A')}${T(58, 40, 'B')}${T(312, 182, 'C')}${T(52, 110, f.AB, 'end')}${T(185, 192, f.AC)}${T(195, 98, f.AB === f.AC ? '' : '')}`,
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
  parseNum,
  grade,
  summary,
};
home();
