// Bài chẩn đoán dò gốc Toán 8 (trang /toan8, founder 16–17/12): hỏi TỪ GỐC LÊN theo cây kiến thức (adapt8.js), mỗi
// mảnh 1–2 câu ngắn; em sai cả hai câu của một mảnh thì dò xuống nền lớp 7; tối đa 30 phút; tìm lỗi trình bày ở cuối.
// Luật bài kiểm tra (D-001): không báo đúng/sai, không điểm; được bấm "Em chưa làm được" (không đoán bừa).
// Câu nhiều ý: các ý hiện lần lượt; câu tính là "đúng" khi mọi ý đúng. Kết quả cuối bài: mảnh chắc / chưa chắc / hổng,
// nền lớp 7 cần ôn — chị xem cùng em.
import { ICON, esc, strip, rich, fig, choiceHTML, wireChoice } from '../../../toan9/web/src/diag.js';
import {
  hidNow,
  yInputHTML6,
  yReader6,
  yShown6,
  yMsg6,
  blurActive6,
  focusInput6,
  wireEnter6,
} from '../../../toan6/web/src/diag6.js';
import { next, record, report, newState, ST } from './adapt8.js';
import { y8, gradeY8, gradeTb, solution8, solutionTb } from './core8.js';
import { chartSVG, tableHTML } from './chart8.js';
import { G8, BANK8, TBL8, MANH8 } from './data8.js';

export const V8 = 't8-diag-2026-12-17';
const $ = (id) => document.getElementById(id);
const app = () => $('app');
const narrow = (n) => {
  app().dataset.w = n ? 'n' : '';
  if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
};
const TBLIST = Object.keys(TBL8)
  .filter((k) => k !== '0')
  .sort((a, b) => a - b)
  .map((k) => TBL8[k]);
const nodeName = (k) => {
  const m = G8.manh.find((z) => z.ma === k) || (G8.nen || []).find((z) => z.ma === k);
  return (m && m.ten) || MANH8[k] || k;
};

let H = null; // host: { load(), save(D), exit(), ev(k, o), log(o), onDone(R) }
let D = null; // S.d8 = { v, A: trạng thái adapt8, q: câu đang làm { id, kind, key, yi, oks[] }, done, t0, R }
let CUR = null;

export const diagStarted = (d) => !!(d && d.A && d.A.log && d.A.log.length);
export function diag8Mount(host, mode = 'intro') {
  H = host;
  D = H.load();
  if (!D || D.v !== V8) D = { v: V8, A: newState(), q: null, done: false };
  if (D.done || mode === 'result') return result();
  if (mode === 'go') return run();
  return intro();
}

function intro() {
  narrow(true);
  CUR = null;
  const going = diagStarted(D);
  app().innerHTML = `<div class="phead"><div class="pt"><div class="eyebrow">Toán 8 · Học kỳ I</div><h1>Bài chẩn đoán</h1></div></div>
  <section class="card onb"><h2>Trước khi làm</h2><ol class="feat">
  <li><span class="tile" aria-hidden="true">${ICON('target', 22)}</span><div><b>Bài đi từ phần cơ bản lên</b><p class="small mut">Mỗi phần kiến thức em làm 1–2 câu ngắn. Phần nào em chắc thì đi tiếp lên phần khó hơn; phần nào chưa chắc thì máy hỏi phần nền bên dưới để biết em cần ôn từ đâu.</p></div></li>
  <li><span class="tile" aria-hidden="true">${ICON('clock', 22)}</span><div><b>Tối đa khoảng 30 phút</b><p class="small mut">Mỗi em có số câu khác nhau. Hết giờ máy tự dừng, phần đã làm vẫn được tính.</p></div></li>
  <li><span class="tile" aria-hidden="true">${ICON('alert', 22)}</span><div><b>Không tính điểm, không báo đúng sai</b><p class="small mut">Chưa học hoặc không làm được thì bấm <b>"Em chưa làm được"</b>, đừng đoán. Được dùng máy tính cầm tay và giấy nháp.</p></div></li>
  </ol><div class="cta-box"><div class="row"><button class="btn pri lg" id="go">${going ? 'Làm tiếp' : 'Bắt đầu'} ${ICON('next')}</button><button class="btn ghost" id="back">Về trang chủ</button></div></div></section>`;
  $('go').onclick = () => {
    if (!D.t0) {
      D.t0 = Date.now();
      H.ev('diag_start', {});
    }
    H.save(D);
    run();
  };
  $('back').onclick = () => H.exit();
  $('go').focus();
}

// ---------- làm bài ----------
const byId = (id) => BANK8.find((x) => x.id === id);
function run() {
  narrow(true);
  if (!D.q) {
    const q = next(G8, BANK8, D.A);
    if (!q) return finish();
    D.q = { id: q.item.id, kind: q.kind, key: q.key, yi: 0, oks: [], ans: [], t0: Date.now() };
    H.save(D);
  }
  const it = byId(D.q.id);
  if (!it) {
    D.q = null;
    return run();
  }
  show(it);
}
const progressTxt = () => {
  const min = Math.round(D.A.t || 0);
  return `Đã làm ${D.A.log.length} câu · khoảng ${min} phút`;
};
function figs(it) {
  let h = '';
  try {
    if (it.hinh) h += fig(it.hinh);
  } catch {
    /* hình lỗi: vẫn cho làm */
  }
  if (it.bieu_do) h += `<div class="fig8">${chartSVG(it.bieu_do)}</div>`;
  if (it.bang) h += tableHTML(it.bang);
  return h;
}
// lời nhắc cách gõ đã có chung dưới mọi ô (A10): bỏ câu nhắc riêng trong từng câu hỏi
const askOf = (t) =>
  String(t)
    .replace(/\s*Lũy thừa gõ bằng \^[^.]*\.?/g, '')
    .trim();
const ALG_HELP = 'Gõ lũy thừa bằng dấu ^ (ví dụ x^2). Có thể dùng các nút bên dưới.';
const ALG_KEYS = ['^', '(', ')', '−', '+', '·'];
const algHTML = () =>
  `<div class="ansrow"><input class="inp" id="a0" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Biểu thức của em"></div><div class="keys">${ALG_KEYS.map((k) => `<button class="key" type="button" data-k="${k}">${k}</button>`).join('')}</div><div class="small mut">${ALG_HELP}</div><div class="small apv" aria-live="polite"></div>`;
const supify = (s) =>
  esc(s)
    .replace(/\^\(([^)]*)\)/g, '<sup>$1</sup>')
    .replace(/\^(-?\d+)/g, '<sup>$1</sup>');
function wireAlg(root) {
  const inp = root.querySelector('#a0');
  const pv = root.querySelector('.apv');
  const paint = () => (pv.innerHTML = inp.value.trim() ? 'Em đang gõ: <b>' + supify(inp.value) + '</b>' : '');
  inp.addEventListener('input', paint);
  root.querySelectorAll('.key').forEach(
    (b) =>
      (b.onclick = () => {
        if (inp.disabled) return;
        const k = b.dataset.k;
        const st = inp.selectionStart ?? inp.value.length;
        inp.value = inp.value.slice(0, st) + k + inp.value.slice(inp.selectionEnd ?? st);
        inp.focus();
        inp.selectionStart = inp.selectionEnd = st + k.length;
        paint();
      }),
  );
  return () => inp.value;
}
function tbHTML(tb) {
  const rows = [];
  tb.dong.forEach((l, i) => {
    rows.push(`<button class="gap" type="button" data-p="G${i}">+ thiếu một dòng ở đây</button>`);
    rows.push(`<button class="ln" type="button" data-p="L${i}">${rich(l)}</button>`);
  });
  rows.push(`<button class="gap" type="button" data-p="G${tb.dong.length}">+ thiếu một dòng ở đây</button>`);
  return `<div class="ask">Một bạn trình bày lời giải như sau.</div><div class="paper">${rows.join('')}</div>
  <div class="ask">Nếu chấm theo hướng dẫn chấm, lời giải này:</div><div class="tbv">${choiceHTML(['Đủ điểm', 'Bị trừ điểm'])}</div>
  <div class="tbmore" hidden><div class="ask">Bấm vào <b>dòng</b> bị trừ điểm, hoặc vào khe <b>+</b> nếu thiếu hẳn một dòng.</div><div class="small tbloc">Chưa chọn chỗ.</div><div class="ask">Lỗi đó thuộc loại nào?</div><div class="tbt">${choiceHTML(TBLIST)}</div></div>`;
}
function tbReader(root) {
  const v1 = wireChoice(root.querySelector('.tbv'), ['Đủ điểm', 'Bị trừ điểm']);
  const typ = wireChoice(root.querySelector('.tbt'), TBLIST);
  let loc = null;
  root
    .querySelector('.tbv')
    .querySelectorAll('.opt')
    .forEach((b) =>
      b.addEventListener('click', () => (root.querySelector('.tbmore').hidden = v1() !== 'Bị trừ điểm')),
    );
  root.querySelectorAll('.paper button').forEach((b) => {
    b.onclick = () => {
      loc = b.dataset.p;
      root.querySelectorAll('.paper button').forEach((z) => z.classList.toggle('on', z === b));
      root.querySelector('.tbloc').textContent =
        loc[0] === 'G' ? 'Em chọn: thiếu một dòng ở khe này.' : `Em chọn: dòng ${+loc.slice(1) + 1}.`;
    };
  });
  return () => {
    const v = v1();
    if (!v) return null;
    const t = typ();
    return { bad: v === 'Bị trừ điểm', loc, type: t ? TBLIST.indexOf(t) + 1 : null };
  };
}

function show(it) {
  // Kết thúc IME / bỏ focus ô câu trước trước khi thay DOM, tránh chữ đang gõ dở (như "xy") rơi sang ô câu sau.
  blurActive6();
  const q = D.q;
  const isTb = !!it.tb;
  const ys = isTb ? [] : it.y.map(y8);
  const y = isTb ? null : ys[q.yi];
  const multi = ys.length > 1;
  const body = isTb
    ? tbHTML(it.tb)
    : `<div class="ask">${multi ? `<b>Ý ${q.yi + 1}/${ys.length}.</b> ` : ''}${y.ask ? rich(askOf(y.ask)) : ''}</div>${y.kind === 'alg' ? algHTML() : yInputHTML6(y)}${y.unit ? `<div class="small mut">Đơn vị: ${esc(y.unit)} (không cần gõ)</div>` : ''}`;
  app().innerHTML = `<div class="phead"><div class="pt"><div class="eyebrow">Bài chẩn đoán · Toán 8</div><h1>${isTb ? 'Tìm lỗi trình bày' : 'Câu ' + (D.A.log.length + 1)}</h1></div><span class="sp"></span><span class="small mut">${progressTxt()}</span></div>
  <div class="card q">${it.de ? `<div class="qq">${rich(it.de)}</div>` : ''}${figs(it)}
  <div class="stp cur yc">${body}<div id="fb" class="fb" aria-live="polite"></div></div>
  <div class="row acts"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="idk">Em chưa làm được</button><button class="btn ghost" id="out">Tạm dừng</button></div></div>`;
  const card = app().querySelector('.card.q');
  const root = card.querySelector('.yc');
  const read = isTb ? tbReader(root) : y.kind === 'alg' ? wireAlg(root) : yReader6(card, root, y, it.hinh);
  CUR = { id: it.id, kind: isTb ? 'tb' : y.kind, sol: isTb ? solutionTb(it.tb) : solution8(y) };
  focusInput6(root);
  const tY = Date.now();
  const hiddenAtStart = hidNow();
  const answer = (g, a, skip) => {
    const ms = Date.now() - tY;
    const shown = skip ? null : isTb ? a : y.kind === 'alg' ? String(a) : yShown6(y, a);
    H.log({
      src: 'diag8',
      id: it.id,
      node: q.key,
      kind: q.kind,
      y: isTb ? 'tb' : q.yi,
      a: shown,
      ok: !!(g && g.ok),
      skip: !!skip,
      e: g ? g.e : [],
      ms,
    });
    q.playMs = (q.playMs || 0) + Math.max(0, ms - (hidNow() - hiddenAtStart));
    q.oks.push(!!(g && g.ok) && !skip);
    q.ans = q.ans || [];
    q.ans.push({ y: isTb ? 'tb' : q.yi, a: shown, ok: !!(g && g.ok) && !skip, skip: !!skip });
    q.yi++;
    let reward = 0;
    if (skip || isTb || q.yi >= ys.length) {
      // xong câu: ghi vào cây (adapt8). Bỏ qua một ý = câu chưa làm được.
      const ok = !skip && q.oks.length === (isTb ? 1 : ys.length) && q.oks.every(Boolean);
      const ma = g && g.e && g.e[0] && !ok ? g.e[0] : undefined;
      record(
        G8,
        D.A,
        { kind: q.kind, key: q.key, item: it },
        { ok, ms: Math.min(Date.now() - q.t0, 5 * 60e3), ma, ans: q.ans },
      );
      D.q = null;
      reward = H.onUnit?.(q.playMs);
    }
    H.save(D);
    if (reward && H.onReward) H.onReward(run);
    else run();
  };
  const go = () => {
    const a = read();
    const g = isTb ? gradeTb(it.tb, a) : gradeY8(y, a);
    if (!g)
      return ($('fb').innerHTML = `<div class="hint warn">${
        isTb
          ? 'Em chọn "Đủ điểm" hoặc "Bị trừ điểm"; nếu bị trừ thì chọn chỗ và loại lỗi nhé.'
          : y.kind === 'alg'
            ? 'Máy chưa đọc được biểu thức. ' + ALG_HELP
            : esc(yMsg6(y))
      }</div>`);
    if (g.again) return ($('fb').innerHTML = `<div class="hint warn">${esc(g.again)}</div>`);
    answer(g, a, false);
  };
  $('chk').onclick = go;
  $('idk').onclick = () => answer(null, null, true);
  $('out').onclick = () => H.exit();
  wireEnter6(root, go);
}

function finish() {
  D.done = true;
  D.R = report(G8, D.A);
  D.t1 = Date.now();
  H.save(D);
  H.onDone(D.R);
  result();
}

// ---------- kết quả (em và chị cùng xem) ----------
function rightYHTML(y) {
  if (y.kieu === 'alg') return `<b>${supify(String(y.dap_an))}</b>`;
  if (y.kieu === 'ans') {
    const v = y.dap_an === 'NONE' ? 'Không có giá trị nào' : rich(String(y.dap_an));
    return `<b>${v}</b>${y.don_vi ? ' ' + esc(y.don_vi) : ''}`;
  }
  if (y.kieu === 'multi')
    return `<b>${(Array.isArray(y.dap_an) ? y.dap_an : []).map((x) => rich(String(x))).join('; ')}</b>`;
  if (y.kieu === 'two') {
    const lbs = y.nhan_o || y.nhan_hai || [];
    const arr = Array.isArray(y.dap_an) ? y.dap_an : [];
    return arr.map((v, i) => `${lbs[i] ? esc(lbs[i]) + ' ' : ''}<b>${rich(String(v))}</b>`).join(' · ');
  }
  if (y.kieu === 'order') {
    const T = Object.fromEntries(Array.isArray(y.dong) && Array.isArray(y.dong[0]) ? y.dong : []);
    const seq = (Array.isArray(y.dap_an) ? y.dap_an : String(y.dap_an).split(';')).map(
      (k) => T[String(k).trim()] ?? String(k).trim(),
    );
    return seq.map((s, i) => `${i + 1}) ${rich(s)}`).join(' → ');
  }
  return `<b>${rich(String(y.dap_an))}</b>`;
}
function tbLocText(loc) {
  if (!loc) return '';
  if (loc === 'G0') return 'trước dòng 1';
  if (loc[0] === 'G') return `sau dòng ${loc.slice(1)}`;
  return `dòng ${+loc.slice(1) + 1}`;
}
function rightTbHTML(tb) {
  if (!(tb.loai > 0)) return '<b>Lời giải đủ điểm</b>';
  const loc = tb.thieu ? 'G' + (tb.dong_loi ?? 0) : 'L' + ((tb.dong_loi ?? 1) - 1);
  return `<b>Bị trừ điểm</b> (${esc(tbLocText(loc))}) · Lỗi: ${esc(TBL8[String(tb.loai)] || '')}`;
}
function studentTbHTML(a) {
  if (!a || typeof a !== 'object') return esc(String(a ?? ''));
  if (!a.bad) return 'Đủ điểm';
  const parts = ['Bị trừ điểm'];
  if (a.loc) parts.push(tbLocText(a.loc));
  if (a.type) parts.push(TBL8[String(a.type)] || `loại ${a.type}`);
  return esc(parts.join(' · '));
}
function statusOfEntry(e) {
  if (e.kind === 'nen') {
    const st = D.A.node[e.key]?.st;
    return st === ST.HONG ? ['no', 'Nền lớp 7 cần ôn'] : ['mid', 'Nền lớp 7 chưa chắc'];
  }
  if (e.kind === 'bai') return ['no', 'Bài kiểu đề'];
  if (e.kind === 'tb') return ['no', 'Tìm lỗi trình bày'];
  const st = D.A.node[e.key]?.st;
  if (st === ST.HONG) return ['no', 'Cần ôn trước'];
  if (st === ST.CHUA_CHAC) return ['mid', 'Chưa chắc'];
  return ['no', 'Sai ở câu hỏi thêm'];
}
function wrongReviewHTML() {
  const wrong = (D.A.log || []).filter((e) => !e.ok);
  if (!wrong.length) return '';
  const cards = wrong
    .map((e) => {
      const it = byId(e.id);
      if (!it) return '';
      const [cls, badge] = statusOfEntry(e);
      const title =
        e.kind === 'bai'
          ? `${esc(e.key.replace(/^BAI:/, ''))} · Bài kiểu đề`
          : e.kind === 'tb'
            ? 'Tìm lỗi trình bày'
            : `${esc(e.key)} · ${esc(nodeName(e.key))}`;
      const saved = Array.isArray(e.ans) ? e.ans : null;
      let detail = '';
      if (it.tb) {
        const s = saved && saved[0];
        const mine = !s
          ? ''
          : s.skip
            ? '<div class="r8ans no"><b>Em làm:</b> Bấm "Em chưa làm được"</div>'
            : `<div class="r8ans no"><b>Em trả lời:</b> ${studentTbHTML(s.a)}</div>`;
        detail = `<ol class="r8lines">${it.tb.dong.map((l) => `<li>${rich(l)}</li>`).join('')}</ol>
          ${mine}<div class="r8ans ok"><b>Đáp án đúng:</b> ${rightTbHTML(it.tb)}</div>`;
      } else if (it.y) {
        detail = it.y
          .map((y, idx) => {
            const s = saved ? saved.find((z) => z.y === idx) : null;
            if (saved && !s) return '';
            const ask = y.hoi
              ? `<div class="r8ask">${it.y.length > 1 ? `<b>Ý ${idx + 1}.</b> ` : ''}${rich(askOf(y.hoi))}</div>`
              : '';
            const mine = !s
              ? ''
              : s.skip
                ? '<div class="r8ans no"><b>Em làm:</b> Bấm "Em chưa làm được"</div>'
                : `<div class="r8ans ${s.ok ? 'ok' : 'no'}"><b>Em trả lời:</b> ${y.kieu === 'alg' ? supify(String(s.a ?? '')) : rich(String(s.a ?? ''))}</div>`;
            const right = `<div class="r8ans ok"><b>Đáp án đúng:</b> ${rightYHTML(y)}</div>`;
            return `<div class="r8y">${ask}${mine}${right}</div>`;
          })
          .join('');
      }
      return `<article class="r8q">
        <div class="r8qhead"><span class="r8badge ${cls}">${badge}</span><b>${title}</b><span class="small mut">${esc(it.id)}</span></div>
        ${it.de ? `<div class="qq">${rich(it.de)}</div>` : ''}${figs(it)}${detail}
      </article>`;
    })
    .join('');
  return `<section class="card r8rev"><h2>Chi tiết câu làm sai hoặc chưa làm được (${wrong.length} câu)</h2><p class="small mut">Chị và em xem lại từng câu chưa đúng cùng đáp án đúng bên dưới.</p>${cards}</section>`;
}

function result() {
  narrow(false);
  CUR = null;
  const R = D.R || report(G8, D.A);
  const li = (ks, extra = () => '') =>
    ks.length
      ? `<ul class="r8">${ks.map((k) => `<li><b>${esc(k)}</b> · ${esc(nodeName(k))}${extra(k)}</li>`).join('')}</ul>`
      : '<p class="small mut">Không có.</p>';
  const block = (cls, t, d, ks, extra) =>
    `<section class="card r8c ${cls}"><h2>${t}</h2><p class="small mut">${d}</p>${li(ks, extra)}</section>`;
  const chanBy = (k) => {
    const n = D.A.node[k];
    return n && n.vi && n.vi.length
      ? ` <span class="small mut">(cần ôn trước: ${n.vi.join(', ')})</span>`
      : '';
  };
  app().innerHTML = `<section class="welcome res"><div><div class="eyebrow">Bài chẩn đoán · Toán 8</div><h1>Em đã làm xong</h1>
  <p class="lead">Em làm ${R.so_cau} câu trong khoảng ${Math.round(R.phut)} phút. Đây không phải điểm số: chị sẽ xem cùng em để biết nên ôn từ đâu.</p></div></section>
  <div class="r8grid">
  ${block('no', 'Cần ôn trước', 'Phần em chưa làm được cả hai câu. Ôn những phần này trước rồi mới lên phần khó hơn.', R.goc_hong)}
  ${R.nen_hong.length ? block('no', 'Kiến thức nền lớp 7 cần ôn lại', 'Máy hỏi thêm phần nền vì em chưa chắc phần lớp 8 dùng tới nó.', R.nen_hong) : ''}
  ${block('mid', 'Chưa chắc', 'Sai câu đầu nhưng làm đúng câu hỏi thêm. Luyện thêm một chút là chắc.', R.chua_chac)}
  ${block('ok', 'Em đã chắc', 'Làm đúng ngay.', R.qua)}
  ${R.chan.length ? block('unk', 'Chưa kiểm tra', 'Các phần này cần phần bên dưới chắc trước, nên máy chưa hỏi.', R.chan, chanBy) : ''}
  ${R.het_gio.length ? block('unk', 'Hết giờ, chưa hỏi tới', '', R.het_gio) : ''}
  </div>
  ${wrongReviewHTML()}
  <div class="row"><button class="btn pri" id="home">Về trang chủ</button></div>`;
  $('home').onclick = () => H.exit();
}

// cho kiểm thử tự động
if (typeof window !== 'undefined')
  window.__t8 = {
    get cur() {
      return CUR;
    },
    get D() {
      return D;
    },
    ST,
  };
export { strip };
