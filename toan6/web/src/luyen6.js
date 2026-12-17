// Tự luyện theo dạng Toán 6 (tab "Tự luyện" ở /toan6, founder chốt 16/12: luyện đúng những dạng em sai trong bài
// chẩn đoán). Luồng giống tự luyện web Toán 9 (toan9/web/src/main.js practiceHome/practice/runItem), các luật giữ:
//  - mỗi câu là câu em chưa gặp (câu soạn từ đề thật Hà Nội, luyen6data.js); câu nhiều ý thì các ý hiện lần lượt;
//  - sai lần đầu chỉ báo "xem lại" (D-014); sai lần hai ở ý cuối thì dẫn từng bước nhỏ (em tự gõ), xong mới có lời giải;
//  - "Em không hiểu": hiện gợi ý, câu không tính là đúng ngay; rời câu sau khi đã sai vẫn ghi là chưa đúng ngay;
//  - độ chắc / gần thạo / thạo / điểm dừng: engine BKT của web Toán 9 (luyen6core.js);
//  - lượt quay theo số câu làm nghiêm túc (≥ 4 giây), không theo đúng/sai (D-001).
import { ICON, esc, strip, rich, fig } from '../../../toan9/web/src/diag.js';
import { yInputHTML6, yReader6, yShown6, yMsg6 } from './diag6.js';
import {
  DANG6,
  DANG,
  MANH6,
  ITEMS,
  KHOI6,
  tlY,
  gradeTl,
  learnOf,
  skOf,
  setDiag,
  prio,
  suggest,
  pOf,
  pickItem,
  recordItem,
  counts,
  fresh,
  done,
  locked,
  need,
} from './luyen6core.js';

const $ = (id) => document.getElementById(id);
const app = () => $('app');
const narrow = (n) => {
  app().dataset.w = n ? 'n' : '';
  if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
};
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const phead = (ey, title, back) =>
  `<div class="phead">${back ? `<button class="iconbtn" type="button" id="${back[0]}" aria-label="${back[1]}" title="${back[1]}">${ICON('back')}</button>` : ''}<div class="pt"><div class="eyebrow">${ey}</div><h1>${title}</h1></div><span class="sp"></span></div>`;

// host: { S(), save(), exit(), ev(k, o), log(o), onItem({ ms }), diag(): tóm tắt bài chẩn đoán | null, goDiag() }
let H = null;
let LEAVE = null; // em rời câu sau khi đã sai: vẫn ghi là chưa đúng ngay
let CUR = null;
const S = () => H.S();
const leave = () => {
  if (LEAVE) {
    const f = LEAVE;
    LEAVE = null;
    f();
  }
};

export function luyen6Mount(host, id) {
  H = host;
  setDiag(H.diag());
  leave();
  if (id && DANG[id]) return practice(id);
  return luyenHome();
}
export const luyen6Leave = leave;

const khoiOf = (d) => d.manh[0];
const ST_DOT = (s, now) =>
  !s || !s.n ? 'unk' : s.mast || s.pend ? 'ok' : locked(s, now) ? 'no' : s.p >= 0.6 ? 'mid' : 'no';
function ST_TXT(id, now) {
  const s = learnOf(S()).sk[id];
  if (s && s.mast) return 'Thạo';
  if (s && s.pend) return 'Gần thạo · ngày mai hỏi lại 1 câu';
  if (s && locked(s, now)) return 'Tạm dừng hôm nay · chị sẽ giảng';
  if (!fresh(S(), id).length) return 'Đã làm hết câu của dạng này';
  if (!s || !s.n) return 'Chưa luyện';
  return `Độ chắc ${Math.round(s.p * 100)}%`;
}
const RULES = [
  ['fresh', 'Không lặp câu', 'Mỗi câu là câu em chưa gặp, lấy từ đề kiểm tra thật của các trường Hà Nội.'],
  [
    'gauge',
    'Độ chắc từng dạng',
    'Máy theo dõi <b>độ chắc</b> từng dạng. Đúng ngay câu mới thì tăng; phải xem lại mới đúng thì chưa tính là nắm.',
  ],
  [
    'trophy',
    'Thạo là thạo thật',
    '<b>Thạo</b> khi em đúng ngay nhiều câu mới, đúng cả câu dễ nhầm, và <b>hôm sau</b> vẫn làm đúng.',
  ],
  ['alert', 'Rối thì dừng lại', 'Dạng nào em đang rối, máy dừng lại cho em xem lại bài, hoặc báo chị giảng.'],
];
const RULES_HTML = RULES.map(
  ([ic, t, d]) =>
    `<li><span class="tile" aria-hidden="true">${ICON(ic, 22)}</span><div><b>${t}</b><p class="small mut">${d}</p></div></li>`,
).join('');

// ---------- danh sách dạng ----------
function luyenHome() {
  leave();
  CUR = null;
  const L = learnOf(S());
  narrow(false);
  H.ev('view', { s: 'luyen' });
  const dDone = !!H.diag();
  const noDiag = dDone
    ? ''
    : `<div class="card flat notice sugbox"><span class="ntx">${ICON('alert')}<span>Em chưa làm xong bài chẩn đoán. Nên làm trước để máy biết em cần luyện dạng nào.</span></span><button class="btn sm" id="dg2">Làm bài chẩn đoán</button></div>`;
  if (!L.intro) {
    narrow(true);
    app().innerHTML = `${phead('Tự luyện', 'Tự luyện theo dạng')}
    <div class="work"><div class="wmain">${noDiag}<section class="card onb"><h2>Luật tự luyện</h2><p class="small mut">Đọc một lần trước khi bắt đầu. Lúc nào cũng mở lại được ở trang danh sách dạng.</p>
    <ol class="feat">${RULES_HTML}</ol>
    <div class="cta-box"><div class="row"><button class="btn pri lg" id="go">Bắt đầu tự luyện ${ICON('next')}</button></div></div></section></div>
    <aside class="wside"><section class="card side"><h3>Em sẽ luyện</h3><p class="small mut">${DANG6.length} dạng của học kỳ I. Không dùng máy tính cầm tay.</p><ul class="facts">${KHOI6.filter(
      ([k]) => DANG6.some((d) => khoiOf(d) === k),
    )
      .map(
        ([k, t]) =>
          `<li><span><b>${esc(t)}</b><span class="small mut">${DANG6.filter((d) => khoiOf(d) === k).length} dạng</span></span></li>`,
      )
      .join('')}</ul></section></aside></div>`;
    $('go').onclick = () => {
      L.intro = true;
      H.save();
      luyenHome();
    };
    if ($('dg2')) $('dg2').onclick = () => H.goDiag();
    $('go').focus();
    return;
  }
  const now = Date.now();
  const sug = suggest(S(), 3, now);
  const sugIds = new Set(suggest(S(), 99, now).map((d) => d.id));
  const w = sug[0];
  const c = counts(S());
  const groups = KHOI6.map(([k, t]) => {
    const ds = DANG6.filter((d) => khoiOf(d) === k);
    if (!ds.length) return '';
    const m = ds.filter((d) => done(L.sk[d.id])).length;
    // trong khối: dạng nên luyện lên trước, rồi theo thứ tự mảnh
    const sorted = ds.slice().sort((a, b) => (sugIds.has(b.id) ? 1 : 0) - (sugIds.has(a.id) ? 1 : 0));
    return `<section class="card chcard"><div class="chhead"><div><div class="eyebrow">${esc(t)}</div><h2>${ds.length} dạng</h2></div><span class="sp"></span><span class="chm"><span class="small mut">thạo ${m}/${ds.length}</span><span class="bar thin" aria-hidden="true"><i style="width:${pct(m, ds.length)}%"></i></span></span></div><div class="skgrid">${sorted
      .map((d) => {
        const s = L.sk[d.id];
        const out = !fresh(S(), d.id).length && !done(s);
        const cls = done(s) ? ' ok' : w && w.id === d.id ? ' sug' : '';
        const tags = [
          s && s.n ? `<span class="tag">Đã làm ${s.n} câu</span>` : '',
          sugIds.has(d.id)
            ? `<span class="tag gold">${prio(S(), d.id) === 0 ? 'Nên luyện · hổng ở bài chẩn đoán' : 'Nên luyện'}</span>`
            : '',
          d.nc ? '<span class="tag rare">nâng cao</span>' : '',
        ].join('');
        return `<button class="skrow${cls}" data-k="${d.id}" ${locked(s, now) || out ? 'disabled' : ''}><span class="dot ${ST_DOT(s, now)}" aria-hidden="true"></span><span class="tx"><span class="nm">${esc(d.name)}</span><span class="st">${esc(MANH6[d.manh] ? d.manh + ' · ' : '')}${ST_TXT(d.id, now)}</span>${s && s.n ? `<span class="bar thin" aria-hidden="true"><i style="width:${Math.round(s.p * 100)}%"></i></span>` : ''}${tags ? `<span class="tags">${tags}</span>` : ''}</span></button>`;
      })
      .join('')}</div></section>`;
  }).join('');
  const stat = (n, t, cls) => `<div class="stat ${cls}"><b>${n}</b><span>${t}</span></div>`;
  app().innerHTML = `${phead('Tự luyện', 'Tự luyện theo dạng')}
  <div class="work"><div class="wmain">${noDiag}${groups}</div>
  <aside class="wside">
  ${
    w
      ? `<section class="card side hero"><div class="eyebrow">${ICON('target', 16)} Gợi ý cho em</div><b class="sgn">${esc(w.name)}</b><div class="small mut">${ST_TXT(w.id, now)}</div><button class="btn pri full" id="sug">Luyện dạng này ${ICON('next')}</button>${
          sug.length > 1
            ? `<p class="small mut" style="margin-top:8px">Sau đó: ${sug
                .slice(1)
                .map((d) => esc(d.name))
                .join('; ')}</p>`
            : ''
        }</section>`
      : ''
  }
  <section class="card side"><h3>Tiến độ ${c.all} dạng</h3><div class="stats">${stat(c.m, 'thạo', 'ok')}${stat(c.p, 'gần thạo', 'ok')}${stat(c.w, 'đang luyện', 'mid')}${stat(c.all - c.m - c.p - c.w, 'chưa luyện', '')}</div>
  <div class="legend" aria-hidden="true"><span><i class="dot ok"></i>chắc</span><span><i class="dot mid"></i>khá</span><span><i class="dot no"></i>còn yếu</span><span><i class="dot unk"></i>chưa luyện</span></div></section>
  <details class="card side rules"><summary>${ICON('book', 18)}Luật tự luyện</summary><ol class="feat sm">${RULES_HTML}</ol></details>
  </aside></div>`;
  if ($('sug')) $('sug').onclick = () => practice(w.id);
  if ($('dg2')) $('dg2').onclick = () => H.goDiag();
  app()
    .querySelectorAll('.skrow')
    .forEach((b) => (b.onclick = () => practice(b.dataset.k)));
}

// ---------- làm một câu ----------
function practice(id) {
  leave();
  const s = skOf(S(), id);
  if (locked(s, Date.now())) return luyenHome();
  const item = pickItem(S(), id);
  if (!item) return stopScreen(id, 'het');
  runItem(id, item);
}
function barHTML(id) {
  const s = skOf(S(), id);
  const p = Math.round(s.p * 100);
  return `<div class="lbar"><div class="meter" style="margin:0"><div class="lab"><span>Độ chắc dạng này${s.mast ? ' · Thạo' : s.pend ? ' · Gần thạo' : ` · còn khoảng ${need(s)} câu đúng ngay`}</span><b>${p}%</b></div><div class="bar" role="progressbar" aria-label="Độ chắc dạng này" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><i style="width:${p}%"></i></div></div>${s.delta ? `<div class="small mut" style="margin-top:4px">Câu vừa rồi: ${esc(s.delta)}</div>` : ''}<div class="small mut" style="margin-top:4px">Còn ${fresh(S(), id).length} câu mới của dạng này.</div></div>`;
}
const qHead = (id) =>
  phead(`Tự luyện · ${esc(DANG[id].manh)}`, esc(DANG[id].name), ['back', 'Về danh sách dạng']);
const bangHTML = (b) =>
  b
    ? `<table class="t"><tr>${b.cot.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>${b.dong.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</table>`
    : '';
const solHTML = (y) => {
  const lines = (y.sol || []).map((l) => `<div>${rich(l)}</div>`).join('');
  return `<b>Lời giải:</b>${lines || ' ' + rich(String(y.ans))}`;
};

function runItem(id, item) {
  const s = skOf(S(), id);
  const ys = item.ys.map(tlY);
  const t0 = Date.now();
  let idk = false,
    allFirst = true,
    allOk = true,
    yi = 0;
  const errs = [],
    shownAll = [];
  CUR = { id, item, ys };
  narrow(true);
  const rec = (s.recent || []).slice(-3).reverse();
  const hint0 = (item.steps[0] && item.steps[0].hint) || ys.find((y) => y.hint)?.hint || '';
  app().innerHTML = `${qHead(id)}<div class="work"><div class="wmain">
  <div class="card q">${item.de ? `<div class="qq">${item.de}</div>` : ''}${bangHTML(item.bang)}${item.hinh ? fig(item.hinh) : ''}<div id="ys"></div>
  <div class="row acts" id="acts"></div></div></div>
  <aside class="wside">${barHTML(id)}
  <section class="card side" id="helpc"><h3>${ICON('bulb')}Bí bài?</h3><p class="small mut">Xem gợi ý. Câu này sẽ không tính là đúng ngay.</p><button class="btn sm" id="idk">Em không hiểu</button><div id="hintbox"></div></section>
  ${rec.length ? `<section class="card side"><h3>${ICON('list')}Vài câu gần đây</h3><ul class="recent">${rec.map((r) => `<li><span class="dot sm ${r.first ? 'ok' : r.ok ? 'mid' : 'no'}" aria-hidden="true"></span><span class="rq">${esc(r.q)}</span><span class="small mut">${r.first ? 'đúng ngay' : r.ok ? 'đúng sau xem lại' : 'chưa đúng'}</span></li>`).join('')}</ul></section>` : ''}
  </aside></div>`;
  $('back').onclick = luyenHome;
  $('idk').onclick = () => {
    idk = true;
    H.ev('idk', { sk: id, id: item.id });
    $('idk').disabled = true;
    $('hintbox').innerHTML =
      `<div class="hint"><b>Gợi ý:</b> ${hint0 ? rich(hint0) : 'Đọc lại đề, làm từng bước ra nháp.'}</div><p class="small mut">Em thử làm nhé. Câu này sẽ không tính là đúng ngay.</p>`;
  };
  const card = app().querySelector('.card.q');
  // ghi kết quả câu (cũng dùng khi em rời câu sau khi đã sai: không động tới màn hình)
  const recordAll = () => {
    LEAVE = null;
    const ms = Date.now() - t0;
    const first = allFirst && allOk && !idk;
    const r = recordItem(S(), id, item, { first, ok: allOk, ms, now: Date.now() });
    s.recent = (s.recent || [])
      .concat([{ q: strip(item.de || ys[0].ask).slice(0, 160), a: shownAll.join(' | '), ok: allOk, first }])
      .slice(-4);
    H.log({
      src: 'prac',
      sk: id,
      dang: id,
      id: item.id,
      q: strip(item.de || ys[0].ask).slice(0, 300),
      a: shownAll.join(' | '),
      ok: allOk,
      first,
      idk,
      disc: item.disc,
      e: errs,
      ms,
    });
    H.ev('learn', { sk: id, p0: +r.p0.toFixed(3), p: +r.p.toFixed(3), first, ok: allOk, disc: item.disc });
    if (r.ev) H.ev(r.ev, { sk: id });
    if (r.stop && r.stop !== 'het')
      H.ev('stuck', { sk: id, lvl: r.stop === 'lvl2' ? 2 : 1, p: +r.p.toFixed(3), items: s.recent });
    if (r.stop === 'het') H.ev('stuck', { sk: id, lvl: 3, why: 'het-cau', p: +r.p.toFixed(3) });
    H.save();
    H.onItem({ ms });
    return r;
  };
  const finishItem = () => {
    const r = recordAll();
    $('acts').innerHTML =
      `<button class="btn pri" id="nx">Câu tiếp ${ICON('next')}</button><button class="btn ghost" id="back2">Danh sách dạng</button>`;
    if ($('idk')) $('idk').disabled = true;
    $('back2').onclick = luyenHome;
    $('nx').focus();
    $('nx').onclick = () => {
      if (r.ev === 'mastered')
        return milestone(
          id,
          'Thạo rồi!',
          `Hôm qua em đã gần thạo <b>${esc(DANG[id].name)}</b>, hôm nay vẫn làm đúng câu mới. Em đã <b>thạo</b> dạng này.`,
        );
      if (r.ev === 'pending')
        return milestone(
          id,
          'Gần thạo!',
          `Em đã đúng ngay nhiều câu mới dạng <b>${esc(DANG[id].name)}</b>, kể cả câu dễ nhầm. <b>Ngày mai</b> máy hỏi lại 1 câu mới; đúng ngay là em thạo dạng này.`,
        );
      if (r.stop) return stopScreen(id, r.stop);
      practice(id);
    };
  };
  const nextY = () => {
    if (yi >= ys.length) return finishItem();
    const y = ys[yi];
    const box = $('ys');
    box.insertAdjacentHTML(
      'beforeend',
      `<div class="stp cur yc"><div class="ask">${y.lab ? `<b>${esc(y.lab)})</b> ` : ''}${y.ask}</div>${yInputHTML6(y)}<div class="fb" aria-live="polite"></div></div>`,
    );
    const root = box.lastElementChild;
    const fb = root.querySelector('.fb');
    const read = yReader6(card, root, y, item.hinh);
    $('acts').innerHTML = '<button class="btn pri" id="chk">Trả lời</button>';
    let tries = 0;
    const close = (g, a) => {
      root.classList.remove('cur');
      root.querySelectorAll('input, button').forEach((z) => (z.disabled = true));
      shownAll.push(a == null ? '' : yShown6(y, a));
      if (!g.ok) allOk = false;
      if (!(g.ok && tries === 1)) allFirst = false;
      errs.push(...(g.e || []));
      yi++;
    };
    const go = () => {
      const a = read();
      const g = gradeTl(y, a);
      if (!g) return (fb.innerHTML = `<div class="hint warn">${esc(yMsg6(y))}</div>`);
      if (g.again) return (fb.innerHTML = `<div class="hint warn">${esc(g.again)}</div>`);
      tries++;
      if (g.ok) {
        fb.innerHTML = `<div class="okb">✓ Đúng${tries > 1 ? ' (sau khi xem lại)' : ''}.</div>`;
        close(g, a);
        return nextY();
      }
      if (tries === 1) {
        H.ev('retry', { sk: id, id: item.id, e: g.e });
        allFirst = false;
        LEAVE = () => {
          allOk = false;
          recordAll();
        };
        fb.innerHTML = '<div class="hint warn">Chưa đúng. Em xem lại nhé.</div>';
        return;
      }
      // sai lần 2: ý cuối có bước nhỏ thì dẫn từng bước (em tự gõ), xong mới hiện lời giải
      close(g, a);
      const last = yi >= ys.length;
      if (last && item.steps.length) {
        $('acts').innerHTML = '';
        fb.innerHTML = '<div class="nob"><b>Chưa đúng.</b></div><div class="stpbox"></div>';
        return runSteps6(fb.querySelector('.stpbox'), item, card, {
          ev: (t, d) => H.ev(t, { sk: id, ...d }),
          onDone: () => {
            fb.insertAdjacentHTML(
              'beforeend',
              `<div class="okb">${g.note ? esc(String(g.note).replace(/\.\s*$/, '')) + '.<br>' : ''}${solHTML(y)}</div>`,
            );
            nextY();
          },
        });
      }
      fb.innerHTML = `<div class="nob"><b>Chưa đúng.</b>${g.note ? ' ' + esc(String(g.note).replace(/\.\s*$/, '')) + '.' : ''}<br>${solHTML(y)}</div>`;
      $('acts').innerHTML =
        `<button class="btn pri" id="ny">${last ? 'Xong câu này' : 'Sang ý tiếp'} ${ICON('next')}</button>`;
      $('ny').onclick = nextY;
      $('ny').focus();
    };
    $('chk').onclick = go;
    root.querySelectorAll('input').forEach(
      (i) =>
        (i.onkeydown = (e) => {
          if (e.key === 'Enter') go();
        }),
    );
    const fi = root.querySelector('input');
    if (fi) fi.focus();
  };
  nextY();
}

// Dẫn từng bước (như steps9.js của lớp 9, dùng ô nhập và bộ chấm lớp 6): đúng → bước sau; sai lần 1 → gợi ý (D-014);
// sai lần 2 → hiện kết quả bước đó rồi đi tiếp. Bước cuối là chính câu hỏi.
export function runSteps6(root, item, card, { ev = () => {}, onDone = () => {} } = {}) {
  const ST = item.steps.map(tlY);
  root.innerHTML = `<div class="small mut">Mình làm lại từng bước nhỏ nhé. Mỗi bước em làm ra nháp rồi gõ kết quả.</div><div class="stps"></div>`;
  const list = root.querySelector('.stps');
  const step = (i) => {
    if (i >= ST.length) return onDone();
    const st = ST[i];
    let tries = 0,
      fin = false;
    list.insertAdjacentHTML(
      'beforeend',
      `<div class="stp cur"><div class="ask"><b>Bước ${i + 1}/${ST.length}.</b> ${st.ask}</div><div class="sin">${yInputHTML6(st)}</div><div class="small sfb"></div><div class="row sact"><button class="btn pri" type="button">Trả lời</button></div></div>`,
    );
    const el = list.lastElementChild;
    const box = el.querySelector('.sin'),
      fb = el.querySelector('.sfb'),
      act = el.querySelector('.sact');
    const read = yReader6(card, box, st, item.hinh);
    const close = (ok) => {
      fin = true;
      box.querySelectorAll('input, button').forEach((z) => (z.disabled = true));
      el.classList.remove('cur');
      el.classList.add(ok ? 'ok' : 'no');
      ev('step', { i, n: ST.length, ok, tries });
    };
    const go = () => {
      if (fin) return;
      const g = gradeTl(st, read());
      if (!g) return (fb.innerHTML = `<span class="warn">${esc(yMsg6(st))}</span>`);
      if (g.again) return (fb.innerHTML = `<span class="warn">${esc(g.again)}</span>`);
      tries++;
      if (g.ok) {
        fb.innerHTML = '<span class="okb">✓ Đúng.</span>';
        act.remove();
        close(true);
        return step(i + 1);
      }
      if (tries === 1) {
        fb.innerHTML = `<div class="hint"><b>Chưa đúng, em xem lại nhé.</b>${st.hint ? ' Gợi ý: ' + rich(st.hint) : ''}</div>`;
        return;
      }
      fb.innerHTML = `<div class="nob"><b>Chưa đúng.</b> Kết quả bước này: <b>${rich(String(Array.isArray(st.ans) ? st.ans.join('; ') : st.ans))}</b></div>`;
      close(false);
      act.innerHTML = `<button class="btn pri" type="button">${i + 1 < ST.length ? 'Sang bước tiếp' : 'Xem lời giải'}</button>`;
      act.querySelector('button').onclick = () => {
        act.remove();
        step(i + 1);
      };
    };
    act.querySelector('button').onclick = go;
    box.querySelectorAll('input').forEach(
      (z) =>
        (z.onkeydown = (e) => {
          if (e.key === 'Enter') go();
        }),
    );
    const first = box.querySelector('input');
    if (first && first.focus) first.focus();
  };
  step(0);
}

function milestone(id, h, p) {
  narrow(true);
  app().innerHTML = `<div class="solo"><section class="card state win"><span class="badge" aria-hidden="true">${ICON('trophy', 30)}</span><div class="eyebrow">Tự luyện · ${esc(DANG[id].name)}</div><h1>${h}</h1><p>${p}</p>${barHTML(id)}<div class="row"><button class="btn pri" id="m">Luyện dạng khác</button><button class="btn" id="h">Về trang chính</button></div></section></div>`;
  $('m').onclick = luyenHome;
  $('h').onclick = () => H.exit();
}
function stopScreen(id, lvl) {
  const s = skOf(S(), id);
  narrow(true);
  const nm = esc(DANG[id].name);
  if (lvl === 'lvl2' || lvl === 'het') {
    const why =
      lvl === 'het'
        ? `Em đã làm hết các câu soạn sẵn của dạng <b>${nm}</b> mà chưa thạo. Chị đã được báo và sẽ giảng thêm cho em.`
        : `Có những dạng cần chị giảng trực tiếp mới dễ hiểu. Đây không phải lỗi của em. Chị đã được báo và sẽ giảng <b>${nm}</b> cho em.`;
    app().innerHTML = `<div class="solo"><section class="card state"><span class="badge" aria-hidden="true">${ICON('book', 28)}</span><div class="eyebrow">Tự luyện · ${nm}</div><h1>Dạng này chị sẽ giảng cho em</h1><p>${why}</p><p>Hôm nay mình tạm để dạng này lại, em sang dạng khác nhé.</p><div class="row"><button class="btn pri" id="m">Sang dạng khác</button><button class="btn" id="h">Về trang chính</button></div></section></div>`;
  } else {
    const rows = (s.recent || [])
      .slice(-3)
      .map(
        (r) =>
          `<tr><td>${esc(r.q)}</td><td>${esc(r.a)}</td><td>${r.first ? 'đúng ngay' : r.ok ? 'đúng sau xem lại' : 'chưa đúng'}</td></tr>`,
      )
      .join('');
    app().innerHTML = `<div class="solo"><section class="card state"><span class="badge" aria-hidden="true">${ICON('alert', 28)}</span><div class="eyebrow">Tự luyện · ${nm}</div><h1>Mình dừng lại xem lại một chút</h1><p>Mấy câu vừa rồi em chưa đúng ngay. Em xem lại các câu đó và lời giải, rồi làm tiếp nhé.</p>${rows ? `<table class="t"><tr><th>Câu</th><th>Em trả lời</th><th>Kết quả</th></tr>${rows}</table>` : ''}<div class="row"><button class="btn pri" id="c">Làm tiếp dạng này</button><button class="btn" id="m">Sang dạng khác</button></div></section></div>`;
    $('c').onclick = () => practice(id);
  }
  $('m').onclick = luyenHome;
  if ($('h')) $('h').onclick = () => H.exit();
}

// cho kiểm thử tự động
if (typeof window !== 'undefined')
  window.__t6luyen = {
    get cur() {
      return CUR;
    },
    home: () => luyenHome(),
    practice: (id) => practice(id),
    pOf: (id) => pOf(S(), id),
    items: ITEMS,
  };
