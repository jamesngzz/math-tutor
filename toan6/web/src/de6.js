// Luyện đề Toán 6 (tab "Luyện đề" ở /toan6): làm đề cuối HK1 thật của trường Hà Nội, thiết kế lại cho làm trên máy
// (toan6/bank/de, chị chốt 16/12: mọi câu tự luận đưa về làm được trên web, không có phần "làm vào vở").
// Luồng giống luyện đề lớp 9 (toan9/web/src/main.js deMenu/deRun/deResult), các luật đã sửa ở lớp 9 giữ nguyên:
//  - sai lần đầu chỉ báo "xem lại" (D-014); sai lần hai mới hiện lời giải; ý "chọn một lần" không cho xem lại;
//  - "Để sau" không làm đề thành "xong"; làm lại ý sai không thổi phồng điểm "đúng ngay" (de6core.record);
//  - làm tiếp sau khi tải lại trang: kết quả từng ý lưu ở S.de[mã đề].res (host lưu lên máy chủ, gộp bằng mergeT9);
//  - ý tìm lỗi trình bày (lời giải có sẵn đáp số các ý trước) chỉ mở khi các ý trước trong câu đã có kết quả.
// Khác lớp 9: các ý của một câu hiện cùng lời dẫn, ý đã làm hiện ở trên (đã khoá); kết quả theo mảnh kiến thức.
import { ICON, esc, strip, rich, fig, choiceHTML, wireChoice } from '../../../toan9/web/src/diag.js';
import { yInputHTML6, yReader6, yShown6, yMsg6 } from './diag6.js';
import { MANH6 } from './bank6data.js';
import {
  DE6,
  deItems6,
  deById,
  gradeDeY,
  deSolution,
  deScore,
  deByManh,
  record,
  skip,
  locked,
  deComplete,
  TBLIST_DE,
} from './de6core.js';

const $ = (id) => document.getElementById(id);
const app = () => $('app');
const narrow = (n) => {
  app().dataset.w = n ? 'n' : '';
  if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
};
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const pt = (x) => String(+(+x).toFixed(2)).replace('.', ',');
const phead = (ey, title, back) =>
  `<div class="phead">${back ? `<button class="iconbtn" type="button" id="${back[0]}" aria-label="${back[1]}" title="${back[1]}">${ICON('back')}</button>` : ''}<div class="pt"><div class="eyebrow">${ey}</div><h1>${title}</h1></div><span class="sp"></span></div>`;
const meter = (lab, val, p) =>
  `<div class="meter"><div class="lab"><span>${lab}</span><b>${val}</b></div><div class="bar" role="progressbar" aria-label="${lab}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><i style="width:${p}%"></i></div></div>`;

let H = null; // host: { load(), save(), exit(), ev(k, o), log(o), onItem({ ms, redo }), onDone(ma, score) }
let CUR = null; // ý đang hiện (cho kiểm thử tự động)
const deS = (ma) => {
  const all = H.load();
  return (all[ma] = all[ma] || { res: {}, t0: Date.now() });
};
const nameOf = (D) => `Đề ${D.ma.replace(/^D/, '')}`;

// thời gian làm thật của một ý (không tính lúc rời tab), cho luật thưởng lượt quay ≥ 4 giây
let HID = 0,
  hidAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') hidAt = Date.now();
  else if (hidAt) {
    HID += Date.now() - hidAt;
    hidAt = 0;
  }
});
const hidNow = () => HID + (hidAt ? Date.now() - hidAt : 0);

export function de6Mount(host, ma) {
  H = host;
  if (ma && deById(ma)) return deRun(ma);
  deMenu();
}

// ---------- danh sách đề ----------
function deMenu() {
  CUR = null;
  narrow(false);
  H.ev('view', { s: 'de_menu' });
  let nd = 0;
  const tiles = DE6.map((D) => {
    const R = (H.load()[D.ma] || {}).res || {};
    const items = deItems6(D);
    const done = items.filter((it) => R[it.id] && !R[it.id].skip).length;
    const fin = !!(H.load()[D.ma] || {}).done;
    if (fin) nd++;
    const st = fin ? 'done' : Object.keys(R).length ? 'going' : '';
    const sc = deScore(D, R);
    return `<button class="detile ${st}" type="button" data-de="${esc(D.ma)}"><span class="dtop"><span class="tile sm" aria-hidden="true">${ICON('de', 18)}</span><span class="nm">${esc(nameOf(D))}</span><span class="sp"></span><span class="pill ${st === 'done' ? 'ok' : st ? 'mid' : ''}">${st === 'done' ? 'Đã xong' : st ? 'Đang làm' : 'Chưa làm'}</span></span>
    <span class="small">Đề gốc: ${esc(D.truong)} · ${esc(D.nam)}</span><span class="small mut">${esc(khungNgan(D))}</span>
    <span class="dmeta small mut">${ICON('clock', 15)}${D.phut} phút<span class="sep">·</span>${items.length} ý</span>
    <span class="bar thin" aria-hidden="true"><i style="width:${fin ? 100 : pct(done, items.length)}%"></i></span><span class="small ${st ? '' : 'mut'}">${fin ? `Đúng ngay <b>${pt(sc.got)}/10 điểm</b>` : done ? `Đã làm ${done}/${items.length} ý` : 'Chưa bắt đầu'}</span></button>`;
  }).join('');
  app().innerHTML = `${phead('Toán 6 · Học kỳ I', 'Luyện đề cuối học kỳ I')}
  <div class="work"><div class="wmain"><div class="degrid">${tiles}</div></div>
  <aside class="wside"><section class="card side hero"><h3>${ICON('de')}Đề thật của trường Hà Nội</h3><p class="small mut">Mỗi đề lấy từ một đề kiểm tra cuối học kỳ I thật, giữ đủ các câu. Bài tự luận được chia thành từng ý nhỏ để em nhập kết quả trên máy.</p>
  <ul class="facts"><li>${ICON('note')}<span class="small">Không dùng máy tính cầm tay. Làm ra giấy nháp rồi nhập kết quả.</span></li><li>${ICON('help')}<span class="small">Sai lần đầu em được xem lại. Ý nào chưa làm được thì bấm "Để sau".</span></li><li>${ICON('shield')}<span class="small">Làm đến đâu lưu đến đó, lúc khác làm tiếp.</span></li></ul>
  ${meter('Đề đã xong', `${nd}/${DE6.length}`, pct(nd, DE6.length))}</section></aside></div>`;
  app()
    .querySelectorAll('[data-de]')
    .forEach((b) => (b.onclick = () => deRun(b.dataset.de)));
}
const khungNgan = (D) => {
  const tn = D.caus.filter((c) => /^(TN|DS|TLN)/.test(c.vt)).reduce((s, c) => s + c.diem, 0);
  return `trắc nghiệm ${pt(tn)}đ · tự luận ${pt(10 - tn)}đ`;
};

// ---------- làm đề ----------
// queue: danh sách id ý cần làm lần này (làm lại các ý chưa đúng ngay / làm tiếp ý để sau); không có thì mọi ý chưa
// có kết quả, theo thứ tự đề.
function deRun(ma, queue) {
  const D = deById(ma);
  const DS = deS(ma);
  const R = DS.res;
  const items = deItems6(D);
  const pending = (queue || items.filter((it) => !R[it.id]).map((it) => it.id)).filter((id) => {
    const it = items.find((x) => x.id === id);
    return it && !locked(it, R);
  });
  if (!pending.length) {
    if (!DS.done && deComplete(D, R)) {
      DS.done = Date.now();
      H.save();
      H.onDone(ma, deScore(D, R));
    }
    return deResult(ma);
  }
  const it = items.find((x) => x.id === pending[0]);
  const rest = () => pending.slice(1);
  const c = it.cau;
  const y = it.y;
  const pos = items.indexOf(it);
  narrow(true);
  const tag = (r) =>
    !r
      ? ''
      : r.skip
        ? '<span class="pill">Để sau</span>'
        : r.first
          ? '<span class="pill ok">✓ Làm đúng</span>' // không ghi trơn "Đúng": cạnh câu Đúng/Sai dễ nhầm với câu trả lời
          : r.ok
            ? '<span class="pill mid">✓ Đúng sau khi xem lại</span>'
            : '<span class="pill no">✗ Chưa đúng</span>';
  const lab = (z) => (z.lab && c.ys.length > 1 ? `<b>${esc(z.lab)})</b> ` : '');
  // các ý trước của câu (đã làm, đã khoá): hiện câu hỏi + câu trả lời của em
  const past = c.ys
    .slice(
      0,
      c.ys.findIndex((z) => z.lab === y.lab),
    )
    .map((z) => {
      const r = R[`${c.id}/${z.lab}`];
      return `<div class="stp sk"><div class="ask">${lab(z)}${z.kind === 'tb' ? 'Tìm lỗi trong lời giải của một bạn' : z.ask}</div><div class="small">${tag(r)}${r && r.a && z.kind !== 'tb' ? ` Em trả lời: ${esc(r.a)}` : ''}</div></div>`;
    })
    .join('');
  const dots = items
    .map(
      (x) =>
        `<i class="${x === it ? 'c' : R[x.id] ? (R[x.id].skip ? 's' : 'd') : ''}" title="${esc(x.cau.title)} ý ${esc(x.y.lab)}"></i>`,
    )
    .join('');
  const cauList = D.caus
    .map(
      (z) =>
        `<li class="${z === c ? 'on' : ''}"><b>${esc(z.title.replace(/\s*\(.*$/, ''))}</b><span class="mini">${z.ys
          .map((w) => {
            const r = R[`${z.id}/${w.lab}`];
            return `<i class="${z === c && w.lab === y.lab ? 'c' : r ? (r.skip ? 's' : 'd') : ''}">${esc(w.lab || '•')}</i>`;
          })
          .join('')}</span></li>`,
    )
    .join('');
  const bang = c.bang
    ? `<table class="t"><tr>${c.bang.cot.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>${c.bang.dong.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</table>`
    : '';
  const body = y.kind === 'tb' ? tbHTML(y) : `<div class="ask">${lab(y)}${y.ask}</div>${yInputHTML6(y)}`;
  app().innerHTML = `${phead(`Luyện đề · ${esc(nameOf(D))}`, esc(c.title), ['out', 'Thoát đề (đã lưu các ý đã làm)'])}
  <div class="work"><div class="wmain"><div class="card q">${c.de ? `<div class="qq de">${c.de}</div>` : ''}${bang}${c.fig ? fig(c.fig) : ''}${past}
  <div class="stp cur yc">${body}<div id="fb" class="fb" aria-live="polite"></div></div>
  <div class="row acts" id="acts"><button class="btn pri" id="chk">Trả lời</button><button class="btn ghost" id="skip">Để sau</button></div></div></div>
  <aside class="wside"><section class="card side"><div class="meter" style="margin:0"><div class="lab"><span>Ý ${pos + 1}/${items.length}</span><span class="small mut">đã làm ${Object.values(R).filter((r) => !r.skip).length} · để sau ${Object.values(R).filter((r) => r.skip).length}</span></div><div class="ydots" role="img" aria-label="Đang ở ý ${pos + 1} trên ${items.length} ý">${dots}</div></div>
  <ul class="caul">${cauList}</ul></section>
  <section class="card side"><h3>${ICON('note')}Nhớ nhé</h3><p class="small mut">Không dùng máy tính cầm tay. Làm ra giấy nháp rồi nhập kết quả. Đơn vị đã ghi sẵn, không cần gõ.</p></section></aside></div>`;
  const card = app().querySelector('.card.q');
  const root = card.querySelector('.yc');
  const read = y.kind === 'tb' ? tbReader(root) : yReader6(card, root, y, c.fig);
  CUR = { de: ma, id: it.id, y, sol: deSolution(y) };
  const fi = root.querySelector('input');
  if (fi) fi.focus();
  const t0 = Date.now(),
    h0 = hidNow();
  let tries = 0;
  $('out').onclick = deMenu;
  $('skip').onclick = () => {
    skip(R, it.id);
    H.save();
    deRun(ma, rest());
  };
  const finish = (g, a) => {
    const redo = !!(R[it.id] && !R[it.id].skip);
    const shown = y.kind === 'tb' ? tbShown(a) : a == null ? null : yShown6(y, a);
    const rr = record(R, it.id, g, tries, shown);
    H.log({
      src: 'de',
      de: ma,
      id: it.id,
      sk: y.skill,
      dang: y.dang,
      q: strip(y.kind === 'tb' ? 'Tìm lỗi trình bày' : y.ask || '').slice(0, 300),
      a: shown,
      ok: g.ok,
      first: rr.first,
      tries,
      e: g.e,
      ms: Date.now() - t0,
    });
    H.save();
    // lượt quay: ý làm nghiêm túc lần đầu (không tính làm lại), không phụ thuộc đúng/sai (D-001)
    if (!redo) H.onItem({ ms: Date.now() - t0 - (hidNow() - h0), redo });
    $('acts').innerHTML =
      `<button class="btn pri" id="nx">Ý tiếp ${ICON('next')}</button><button class="btn ghost" id="out2">Thoát đề</button>`;
    root.querySelectorAll('input, button').forEach((z) => (z.disabled = true));
    $('nx').onclick = () => deRun(ma, queue ? rest() : null);
    $('out2').onclick = deMenu;
    $('nx').focus();
  };
  const go = () => {
    const a = read();
    const g = gradeDeY(y, a);
    if (!g)
      return ($('fb').innerHTML =
        `<div class="hint warn">${y.kind === 'tb' ? 'Em chọn "Đủ điểm" hoặc "Bị trừ điểm"; nếu bị trừ thì chọn chỗ và loại lỗi nhé.' : esc(yMsg6(y))}</div>`);
    if (g.again) return ($('fb').innerHTML = `<div class="hint warn">${esc(g.again)}</div>`);
    tries++;
    if (g.ok) {
      $('fb').innerHTML = `<div class="okb">✓ Đúng${tries > 1 ? ' (sau khi xem lại)' : ''}.</div>`;
      return finish(g, a);
    }
    if (tries === 1 && !y.oneTry && y.kind !== 'tb') {
      $('fb').innerHTML = '<div class="hint warn">Chưa đúng. Em xem lại nhé.</div>';
      return;
    }
    $('fb').innerHTML =
      `<div class="nob"><b>Chưa đúng.</b>${g.note ? ' ' + esc(String(g.note).replace(/\.\s*$/, '')) + '.' : ''}<br>${solHTML(y)}</div>`;
    finish(g, a);
  };
  $('chk').onclick = go;
  root.querySelectorAll('input').forEach(
    (i) =>
      (i.onkeydown = (e) => {
        if (e.key === 'Enter') go();
      }),
  );
}
const solHTML = (y) => {
  if (y.kind === 'tb')
    return y.bad
      ? `<b>Đáp án:</b> bị trừ điểm ở ${y.loc[0][0] === 'G' ? 'chỗ thiếu một dòng' : `dòng ${+y.loc[0].slice(1) + 1}`} · ${esc(TBLIST_DE[y.type])}.`
      : '<b>Đáp án:</b> lời giải đủ điểm.';
  const lines = (y.sol || []).map((l) => `<div>${rich(l)}</div>`).join('');
  return `<b>Lời giải:</b>${lines || ' ' + rich(String(y.ans))}`;
};

// ---------- ý tìm lỗi trình bày (như Phần 3 bài chẩn đoán) ----------
function tbHTML(y) {
  const rows = [];
  y.lines.forEach((l, i) => {
    rows.push(`<button class="gap" type="button" data-p="G${i}">+ thiếu một dòng ở đây</button>`);
    rows.push(`<button class="ln" type="button" data-p="L${i}">${l}</button>`);
  });
  rows.push(`<button class="gap" type="button" data-p="G${y.lines.length}">+ thiếu một dòng ở đây</button>`);
  return `<div class="ask">${y.lab ? `<b>${esc(y.lab)})</b> ` : ''}Một bạn trình bày lời giải như sau.</div><div class="paper">${rows.join('')}</div>
  <div class="ask">Nếu chấm theo hướng dẫn chấm, lời giải này:</div><div class="tbv">${choiceHTML(['Đủ điểm', 'Bị trừ điểm'])}</div>
  <div class="tbmore" hidden><div class="ask">Bấm vào <b>dòng</b> bị trừ điểm, hoặc vào khe <b>+</b> nếu thiếu hẳn một dòng.</div><div class="small tbloc">Chưa chọn chỗ.</div><div class="ask">Lỗi đó thuộc loại nào?</div><div class="tbt">${choiceHTML(TBLIST_DE)}</div></div>`;
}
function tbReader(root) {
  const v1 = wireChoice(root.querySelector('.tbv'), ['Đủ điểm', 'Bị trừ điểm']);
  const typ = wireChoice(root.querySelector('.tbt'), TBLIST_DE);
  let loc = null;
  root
    .querySelector('.tbv')
    .querySelectorAll('.opt')
    .forEach((b) =>
      b.addEventListener('click', () => (root.querySelector('.tbmore').hidden = v1() !== 'Bị trừ điểm')),
    );
  root.querySelectorAll('.paper button').forEach((b) => {
    b.onclick = () => {
      if (b.disabled) return;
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
    return { bad: v === 'Bị trừ điểm', loc, type: t ? TBLIST_DE.indexOf(t) : null };
  };
}
const tbShown = (a) =>
  !a
    ? null
    : !a.bad
      ? 'Đủ điểm'
      : `Bị trừ: ${a.loc && a.loc[0] === 'G' ? 'thiếu dòng' : `dòng ${a.loc ? +a.loc.slice(1) + 1 : '?'}`} · ${TBLIST_DE[a.type] || '?'}`;

// ---------- kết quả ----------
const MST = {
  ok: ['Chắc', 'ok'],
  mid: ['Chưa chắc', 'mid'],
  no: ['Cần ôn', 'no'],
  unk: ['Chưa làm', 'unk'],
};
function deResult(ma) {
  CUR = null;
  const D = deById(ma);
  const DS = deS(ma);
  const R = DS.res;
  const items = deItems6(D);
  H.ev('view', { s: 'de_result', de: ma });
  narrow(false);
  const sc = deScore(D, R);
  const M = deByManh(D, R);
  const RANK = { no: 0, mid: 1, unk: 2, ok: 3 };
  const mRows = Object.entries(M)
    .sort((a, b) => RANK[a[1].st] - RANK[b[1].st])
    .map(
      ([k, m]) =>
        `<div class="skill"><span class="dot ${MST[m.st][1]}"></span><div><b>${esc(MANH6[k] || k)}</b> · ${MST[m.st][0]}<div class="small mut">${m.first}/${m.n} ý đúng ngay${m.ok ? ` · ${m.ok} ý đúng sau khi xem lại` : ''}${m.no ? ` · ${m.no} ý chưa đúng` : ''}${m.skip + m.todo ? ` · ${m.skip + m.todo} ý chưa làm` : ''}</div></div></div>`,
    )
    .join('');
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
  const table = D.caus
    .map(
      (c) =>
        `<h3 class="cauh">${esc(c.title)}</h3><table class="t">${c.ys
          .map((y) => {
            const id = `${c.id}/${y.lab}`;
            return `<tr><td>${y.lab ? esc(y.lab) + ') ' : ''}${esc(strip(y.kind === 'tb' ? 'Tìm lỗi trong lời giải của một bạn' : y.ask || '').slice(0, 110))}</td><td>${st(R[id])}</td></tr>`;
          })
          .join('')}</table>`,
    )
    .join('');
  const wrong = items.filter((it) => R[it.id] && !R[it.id].skip && !R[it.id].first).map((it) => it.id);
  const later = items.filter((it) => !R[it.id] || R[it.id].skip).map((it) => it.id);
  // điểm và nút ở ĐẦU màn (trên điện thoại cột bên xuống cuối, em phải cuộn rất xa mới thấy)
  app().innerHTML = `${phead(`Luyện đề · ${esc(nameOf(D))}`, `${esc(nameOf(D))} · kết quả`, ['m', 'Về danh sách đề'])}
  <section class="welcome res"><div><p>Đúng ngay <b>${pt(sc.got)} / 10 điểm</b>. Điểm tính theo lần làm đầu của mỗi ý, như khi đi thi.${D.ngoai ? ` Đề gốc có ${pt(D.ngoai)} điểm chưa làm được trên máy, không tính vào đây.` : ''}</p>${meter('Điểm đúng ngay', `${pt(sc.got)}/10`, pct(sc.got, 10))}
  <div class="row">${later.length ? `<button class="btn pri" id="later">Làm tiếp ${later.length} ý chưa làm</button>` : ''}${wrong.length ? `<button class="btn ${later.length ? '' : 'pri'}" id="redo">Làm lại ${wrong.length} ý chưa đúng ngay</button>` : ''}<button class="btn" id="h">Về trang chủ</button></div></div></section>
  <div class="card"><h2>Theo phần kiến thức</h2><p class="small mut">Phần "Cần ôn" là phần em còn sai trong đề này.</p>${mRows}</div>
  <div class="card"><h2>Từng ý</h2>${table}</div>`;
  $('m').onclick = deMenu;
  $('h').onclick = H.exit;
  if ($('later')) $('later').onclick = () => deRun(ma, later);
  if ($('redo'))
    $('redo').onclick = () => {
      H.ev('de_redo', { de: ma, n: wrong.length });
      deRun(ma, wrong);
    };
}

window.__t6de = {
  get cur() {
    return CUR;
  },
  items: (ma) => deItems6(deById(ma)).map((it) => ({ id: it.id, kind: it.y.kind, sol: deSolution(it.y) })),
};
