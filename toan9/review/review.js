// Giao diện bảng duyệt. Dữ liệu chị nhập: { slots: { [slotId]: { status, comment, edits: { 'mãCâu|path': {...} } } },
//   items: { [mãCâu]: { status, comment } } }. Vòng 3 (14/12): mỗi vị trí là các câu soạn sẵn trong ngân hàng.
// Bảng dùng chung cho nhiều lớp: trang đặt window.T_ITEMS (module câu) và window.T_KEY (nơi lưu comment).
const __items = await import(window.T_ITEMS || './items.js');
const { SLOTS, PARTS, build } = __items;
// mô tả vị trí: module câu có thể tự viết (lớp 8 dò gốc: câu mức 1 hỏi trước, sai mới hỏi câu thứ hai)
const slotNote = __items.slotNote || null;
const TK = window.T_KEY || '';
const CAPI = '/api/comments' + (TK ? '?k=' + TK : '');
const LSK = 't' + (TK || '9') + 'review';

const $ = (id) => document.getElementById(id);
// như rich() của web: giữ số mũ/chỉ số khi hiện phương án, đáp án
const rich = (s) => esc(s).replace(/&lt;(\/?)(sup|sub|b|i)&gt;/g, '<$1$2>');
const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ST = { '': 'Chưa xem', ok: 'Ổn', fix: 'Cần sửa', drop: 'Bỏ câu' };

let D = { v: 1, off: 0, slots: {}, items: {} };
let cur = 0,
  editing = false,
  filter = 'all';
const cache = new Map(); // slotId → { vars, issues, variety }

// ---------- lưu ----------
let saveT = null;
function save() {
  try {
    localStorage.setItem(LSK, JSON.stringify(D));
  } catch {
    /* trình duyệt chặn bộ nhớ: vẫn lưu vào file */
  }
  clearTimeout(saveT);
  $('saved').textContent = 'Đang lưu…';
  saveT = setTimeout(async () => {
    try {
      const r = await fetch(CAPI, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(D),
      });
      const j = await r.json();
      $('saved').textContent = j.ok
        ? 'Đã lưu ' + new Date(j.savedAt).toLocaleTimeString('vi-VN')
        : 'Lỗi lưu: ' + j.error;
    } catch {
      $('saved').textContent = 'Chưa lưu được vào file (đã giữ trong trình duyệt)';
    }
  }, 500);
}
const SD = (id) => D.slots[id] || (D.slots[id] = { status: '', comment: '', edits: {} });
const ID = (id) => (D.items = D.items || {})[id] || (D.items[id] = { status: '', comment: '' });

// ---------- dữ liệu câu ----------
function data(slot) {
  const k = slot.id;
  if (!cache.has(k)) {
    const vars = slot.ids.map((id) => build(slot, id));
    const issues = { err: 0, warn: 0 };
    for (const v of vars) for (const c of v.checks) if (c.lvl !== 'info') issues[c.lvl]++;
    cache.set(k, { vars, issues, variety: vars.length });
  }
  return cache.get(k);
}

// ---------- so khác từng chữ ----------
function wordDiff(a, b) {
  const A = a.split(/(\s+)/).filter(Boolean),
    B = b.split(/(\s+)/).filter(Boolean);
  const n = A.length,
    m = B.length,
    L = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0,
    j = 0,
    out = '';
  while (i < n && j < m) {
    if (A[i] === B[j]) {
      out += esc(A[i]);
      i++;
      j++;
    } else if (L[i + 1][j] >= L[i][j + 1]) out += `<del>${esc(A[i++])}</del>`;
    else out += `<ins>${esc(B[j++])}</ins>`;
  }
  while (i < n) out += `<del>${esc(A[i++])}</del>`;
  while (j < m) out += `<ins>${esc(B[j++])}</ins>`;
  return out;
}
// Chữ thuần của một ô để so khác từng chữ: giữ số mũ (x<sup>2</sup> → x²), phân số (a/b), căn (√…).
const SUP = {
  0: '⁰',
  1: '¹',
  2: '²',
  3: '³',
  4: '⁴',
  5: '⁵',
  6: '⁶',
  7: '⁷',
  8: '⁸',
  9: '⁹',
  '-': '⁻',
  '−': '⁻',
};
const wrap = (t) => (/^[^\s()+−-]+$/.test(t) ? t : `(${t})`);
function plain(el) {
  const c = el.cloneNode(true);
  c.querySelectorAll('sup').forEach((s) =>
    s.replaceWith([...s.textContent].map((ch) => SUP[ch] ?? ch).join('')),
  );
  c.querySelectorAll('.sq').forEach((q) => {
    const r = q.querySelector('.rad');
    if (r) q.replaceWith('√' + wrap(r.textContent));
  });
  c.querySelectorAll('.fr').forEach((f) => {
    const n = f.querySelector('.n'),
      d = f.querySelector('.d');
    if (n && d) f.replaceWith(`${wrap(n.textContent)}/${wrap(d.textContent)}`);
  });
  return c.textContent
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\s*\n\s*/g, '\n')
    .trim();
}

// ---------- vẽ ----------
// một ô sửa được (không nhãn) + dòng so khác nếu chị đã sửa
function fieldInner(slot, seed, f) {
  const e = SD(slot.id).edits[`${seed}|${f.path}`];
  return `<div><div class="fld${e ? ' ed' : ''}" data-seed="${seed}" data-path="${esc(f.path)}" data-label="${esc(f.label)}">${e ? e.afterHtml : f.html}</div>${e ? diffHTML(e, seed, f.path) : ''}</div>`;
}
const fieldHTML = (slot, seed, f) =>
  `<div class="fl"><div class="lb">${esc(f.label)}</div>${fieldInner(slot, seed, f)}</div>`;
const diffHTML = (e, seed, path) =>
  `<div class="diff"><button class="undo" data-undo="${seed}|${esc(path)}">hoàn tác</button>${wordDiff(e.before, e.after)}</div>`;

function errsTable(slot, seed, errs) {
  if (!errs.length) return '';
  return `<table class="errs"><tr><th>Em trả lời sai thế này</th><th>Mã lỗi</th><th>Lỗ hổng (vì sao ra đáp án này)</th></tr>${errs
    .map((r) => {
      const nf = r.path
        ? fieldInner(slot, seed, { path: r.path, label: 'Lời nhắc', html: rich(r.note || '') })
        : rich(r.note || ''); // lỗ hổng có thể có số mũ <sup> (lớp 8)
      return `<tr><td>${rich(r.ans)}</td><td class="code">${esc(r.code)}</td><td>${nf}</td></tr>`;
    })
    .join('')}</table>`;
}
function checksHTML(v) {
  if (!v.checks.length)
    return '<div class="chk"><div class="okk">Máy không dò thấy vấn đề ở biến thể này.</div></div>';
  return `<div class="chk">${v.checks.map((c) => `<div class="${c.lvl === 'err' ? 'err' : c.lvl === 'warn' ? 'warn' : 'okk'}">${c.lvl === 'err' ? 'Lỗi: ' : c.lvl === 'warn' ? 'Cần xem: ' : ''}${esc(c.m)}</div>`).join('')}</div>`;
}
const QH = {
  'giu-nguyen': 'giữ gần nguyên văn',
  'doi-so': 'đổi số, giữ dạng',
  'phat-trien': 'phát triển (đổi bối cảnh/cách hỏi)',
};
const list = (a) => (Array.isArray(a) ? a : a ? [a] : []);
function srcHTML(c) {
  const n = c.nguon;
  let h = '<div class="src">';
  // lớp 6: câu gốc làm trên giấy hỏi gì, trên máy đã đổi gì
  if (c.ban_giay) h += `<div><b>Trên giấy:</b> ${esc(c.ban_giay)}</div>`;
  if (c.tren_may) h += `<div><b>Trên máy:</b> ${esc(c.tren_may)}</div>`;
  if (!n) h += `<div><b>Không có câu gốc</b> trong đề Hà Nội.</div>`;
  else {
    const tin = /nguyen/.test(n.do_tin_cay || '') ? 'đọc nguyên văn' : 'dựng lại từ lời giải';
    h += `<div><b>Câu gốc:</b> ${esc([n.de, n.nam_hoc, n.cau && 'câu ' + n.cau].filter(Boolean).join(' · '))} <span class="tag">${tin}</span>${n.url ? ` <a href="${esc(n.url)}" target="_blank" rel="noopener">mở đề</a>` : ''}</div>`;
    if (n.nguyen_van) h += `<blockquote>${rich(n.nguyen_van)}</blockquote>`;
  }
  if (c.quan_he || c.da_doi)
    h += `<div><b>Quan hệ:</b> ${rich(QH[c.quan_he] || c.quan_he || '')}${c.da_doi ? ' · ' + rich(c.da_doi) : ''}</div>`;
  const kh = list(c.kieu_hong);
  if (kh.length)
    h += `<details><summary>Kiểu hỏng đã chặn (${kh.length})</summary><ul>${kh.map((z) => `<li>${esc(typeof z === 'string' ? z : JSON.stringify(z))}</li>`).join('')}</ul></details>`;
  if (c.kiem_tra)
    h += `<details><summary>Đã kiểm thế nào</summary><div class="small">${esc(typeof c.kiem_tra === 'string' ? c.kiem_tra : JSON.stringify(c.kiem_tra))}</div></details>`;
  return h + '</div>';
}
function varHTML(slot, v) {
  const c = v.item,
    it = ID(c.id);
  let h = `<div class="var${it.status ? ' st-' + it.status : ''}" id="v-${esc(c.id)}"><div class="vh"><h3>${esc(c.id)} <span class="sid">${esc(c.dang || '')}${c.phut ? ' · ~' + c.phut + ' phút' : ''}</span></h3>
  <div class="st ist">${Object.entries(ST)
    .map(
      ([k, t]) =>
        `<button data-ist="${esc(c.id)}|${k}" class="${(it.status || '') === k ? 'on ' + (k || 'none') : ''}">${t}</button>`,
    )
    .join('')}</div></div>`;
  h += v.fields
    .filter((f) => f.path === 'de')
    .map((f) => fieldHTML(slot, v.seed, f))
    .join('');
  if (v.figHtml) h += `<div class="fl"><div class="lb">Hình</div><div class="fig">${v.figHtml}</div></div>`;
  if (v.lines)
    h += `<div class="fl"><div class="lb">Lời giải của bạn</div><div class="lines">${v.lines
      .map(
        (l, j) =>
          `${(v.gapBad || []).includes(j) ? '<div class="ln2 bad"><div class="no">khe</div><div><i>thiếu một dòng ở đây</i></div></div>' : ''}<div class="ln2${l.bad ? ' bad' : ''}"><div class="no">dòng ${j + 1}</div>${fieldInner(slot, v.seed, { path: l.path, label: `Dòng ${j + 1}`, html: l.html })}</div>`,
      )
      .join(
        '',
      )}${(v.gapBad || []).includes(v.lines.length) ? '<div class="ln2 bad"><div class="no">khe</div><div><i>thiếu một dòng ở cuối</i></div></div>' : ''}</div></div>`;
  if (v.lines) {
    h += `<div class="fl"><div class="lb">Đáp án</div><div><span class="ans">${esc(v.answer)}</span></div></div>`;
    h += v.fields
      .filter((f) => f.path !== 'de')
      .map((f) => fieldHTML(slot, v.seed, f))
      .join('');
  }
  for (const y of v.ys) {
    h += `<div class="yb">${y.fields.map((f) => fieldHTML(slot, v.seed, f)).join('')}`;
    if (y.choices)
      h += `<div class="fl"><div class="lb">Phương án</div><ol class="small">${y.choices.map((z) => `<li>${rich(z)}</li>`).join('')}</ol></div>`;
    h += `<div class="fl"><div class="lb">Đáp án</div><div><span class="ans">${rich(y.answer)}</span> <span class="small mut">· ${esc(y.kind)}${y.round ? ' · làm tròn ' + esc(y.round) : ''} · mảnh ${esc(y.skill || '')}</span>${y.acc.length ? `<div class="small mut">Cũng chấp nhận: ${y.acc.map(rich).join(' · ')}</div>` : ''}</div></div>`;
    if (y.errs.length)
      h += `<div class="fl"><div class="lb">Sai thường gặp</div><div>${errsTable(slot, v.seed, y.errs)}</div></div>`;
    if (y.sol.length)
      h += `<div class="fl"><div class="lb">Lời giải</div><ol class="small sol">${y.sol.map((z) => `<li>${rich(z)}</li>`).join('')}</ol></div>`;
    h += '</div>';
  }
  h += srcHTML(c);
  h += `<div class="cbox"><textarea data-icmt="${esc(c.id)}" placeholder="Comment cho câu ${esc(c.id)}…">${esc(it.comment)}</textarea></div>`;
  h += checksHTML(v) + '</div>';
  return h;
}

function visible() {
  return SLOTS.map((s, i) => ({ s, i })).filter(({ s }) => {
    const sd = D.slots[s.id] || {};
    if (filter === 'all') return true;
    if (filter === 'issue') return data(s).issues.err + data(s).issues.warn > 0;
    if (filter === 'todo') return !sd.status;
    if (filter === 'fix')
      return (
        sd.status === 'fix' ||
        sd.status === 'drop' ||
        !!sd.comment ||
        Object.keys(sd.edits || {}).length ||
        s.ids.some((id) => (D.items || {})[id]?.status || (D.items || {})[id]?.comment)
      );
    return true;
  });
}
function renderSide() {
  const n = SLOTS.length,
    done = SLOTS.filter((s) => (D.slots[s.id] || {}).status).length;
  const all = SLOTS.flatMap((s) => s.ids),
    seen = all.filter((id) => (D.items || {})[id]?.status).length;
  $('prog').innerHTML = `Đã duyệt <b>${seen}/${all.length}</b> câu · <b>${done}/${n}</b> vị trí`;
  const F = { all: 'Tất cả', issue: 'Máy dò thấy vấn đề', todo: 'Chưa xem', fix: 'Có sửa / comment' };
  $('filters').innerHTML = Object.entries(F)
    .map(([k, t]) => `<button data-f="${k}" class="${filter === k ? 'on' : ''}">${t}</button>`)
    .join('');
  let h = '',
    last = '';
  for (const { s, i } of visible()) {
    if (s.part !== last) {
      h += `<div class="grp">${PARTS[s.part]}</div>`;
      last = s.part;
    }
    const sd = D.slots[s.id] || {},
      is = data(s).issues,
      ne = Object.keys(sd.edits || {}).length;
    h += `<button class="it${i === cur ? ' cur' : ''}" data-i="${i}"><span class="dot ${sd.status || ''}"></span><span class="nm">${esc(s.title)}</span><span class="small mut">${s.ids.filter((id) => (D.items || {})[id]?.status).length}/${s.ids.length}</span>${is.err ? `<span class="iss">${is.err} lỗi</span>` : is.warn ? `<span class="iss w">${is.warn} cần xem</span>` : ''}${sd.comment || ne ? `<span class="cm">✎${ne || ''}</span>` : ''}</button>`;
  }
  $('list').innerHTML = h || '<div class="small mut">Không có câu nào khớp bộ lọc.</div>';
  $('list').querySelector('.it.cur')?.scrollIntoView({ block: 'nearest' });
}
function render() {
  if (!SLOTS.length) {
    $('slot').innerHTML =
      '<div class="cbox"><b>Chưa có câu nào.</b> Các nhóm đang soạn; câu nào xong sẽ hiện ở đây. Tải lại trang để xem.</div>';
    $('prog').textContent = '';
    return;
  }
  const slot = SLOTS[cur],
    sd = SD(slot.id),
    d = data(slot);
  $('pos').textContent = `${cur + 1}/${SLOTS.length}`;
  $('slot').innerHTML =
    `<div class="shead"><h2>${esc(slot.title)}</h2><span class="sid">${esc(slot.id)} · ${PARTS[slot.part]}</span>
   <div class="st">${Object.entries(ST)
     .map(
       ([k, t]) =>
         `<button data-st="${k}" class="${(sd.status || '') === k ? 'on ' + (k || 'none') : ''}">${t}</button>`,
     )
     .join('')}</div></div>
   <div class="small mut">${slotNote ? slotNote(slot, d.vars.length) : `${d.vars.length} câu soạn sẵn (mỗi em gặp một câu; sai ở Phần 1 thì được hỏi thêm một câu khác dạng).`} Trạng thái ở thanh trên là cho cả vị trí; mỗi câu có nút riêng (phím 1/2/3 áp cho câu đang ở giữa màn hình).</div>
   <div class="cbox"><div class="small mut">Comment chung cho vị trí này (độ phủ, thiếu dạng nào…). Sửa chữ: bật "✎ Sửa chữ" rồi gõ thẳng vào đề, ý hỏi, dòng lời giải, lỗ hổng.</div><textarea id="cmt" placeholder="Ví dụ: thiếu dạng …">${esc(sd.comment)}</textarea></div>
   <div class="jump small">${d.vars.map((v) => `<a href="#v-${esc(v.item.id)}" class="${ID(v.item.id).status || ''}">${esc(v.item.id)}</a>`).join(' ')}</div>
   ${d.vars.map((v) => varHTML(slot, v)).join('')}`;
  setEditing(editing);
  renderSide();
}

function setEditing(on) {
  editing = on;
  document.body.classList.toggle('editing', on);
  $('edit').classList.toggle('on', on);
  $('edit').textContent = '✎ Sửa chữ: ' + (on ? 'bật' : 'tắt');
  document.querySelectorAll('.fld').forEach((el) => {
    el.contentEditable = on ? 'true' : 'false';
    if (!el.dataset.orig) {
      const slot = SLOTS[cur];
      const e = SD(slot.id).edits[`${el.dataset.seed}|${el.dataset.path}`];
      el.dataset.orig = e ? e.before : plain(el);
      el.dataset.origHtml = e ? e.beforeHtml : el.innerHTML;
    }
  });
}
function commitField(el) {
  const slot = SLOTS[cur],
    sd = SD(slot.id),
    key = `${el.dataset.seed}|${el.dataset.path}`;
  const after = plain(el),
    before = el.dataset.orig;
  if (after === before) delete sd.edits[key];
  else {
    sd.edits[key] = {
      seed: el.dataset.seed,
      path: el.dataset.path,
      label: el.dataset.label,
      before,
      after,
      beforeHtml: el.dataset.origHtml,
      afterHtml: el.innerHTML,
      at: new Date().toISOString(),
    };
    if (!sd.status) sd.status = 'fix';
  }
  save();
  // cập nhật dòng so khác ngay dưới ô
  const box = el.parentElement;
  box.querySelector('.diff')?.remove();
  el.classList.toggle('ed', !!sd.edits[key]);
  if (sd.edits[key])
    box.insertAdjacentHTML('beforeend', diffHTML(sd.edits[key], el.dataset.seed, el.dataset.path));
  renderSide();
  const st = document.querySelector('.st');
  if (st)
    st.querySelectorAll('button').forEach(
      (b) => (b.className = (sd.status || '') === b.dataset.st ? 'on ' + (b.dataset.st || 'none') : ''),
    );
}

function setStatus(k) {
  SD(SLOTS[cur].id).status = k;
  save();
  render();
}
// câu đang nằm giữa màn hình (phím 1/2/3/0 áp cho câu này)
function midItem() {
  const vs = [...document.querySelectorAll('.var')];
  const y = window.innerHeight / 2;
  return vs.find((el) => {
    const r = el.getBoundingClientRect();
    return r.top <= y && r.bottom >= y;
  });
}
function setItem(id, k) {
  ID(id).status = k;
  save();
  const el = document.getElementById('v-' + id);
  if (el) {
    el.className = 'var' + (k ? ' st-' + k : '');
    el.querySelectorAll('.ist button').forEach(
      (b) => (b.className = b.dataset.ist === `${id}|${k}` ? 'on ' + (k || 'none') : ''),
    );
  }
  document.querySelectorAll(`.jump a[href="#v-${id}"]`).forEach((a) => (a.className = k));
  renderSide();
}
const keyStatus = (k) => {
  const m = midItem();
  if (m) setItem(m.id.slice(2), k);
  else setStatus(k);
};
function go(d) {
  const vis = visible().map((x) => x.i);
  const p = vis.indexOf(cur);
  const nx = p < 0 ? vis[0] : vis[Math.min(vis.length - 1, Math.max(0, p + d))];
  if (nx != null) {
    cur = nx;
    render();
    window.scrollTo(0, 0);
  }
}

function summary() {
  const L = [`# Duyệt bài chẩn đoán Toán 9 · ${new Date().toLocaleString('vi-VN')}`, ''];
  for (const s of SLOTS) {
    const sd = D.slots[s.id] || { edits: {} };
    const its = s.ids.filter((id) => {
      const x = (D.items || {})[id];
      return x && ((x.status && x.status !== 'ok') || x.comment);
    });
    const eds = Object.values(sd.edits || {});
    if (!sd.comment && !eds.length && !its.length && (!sd.status || sd.status === 'ok')) continue;
    L.push(`## ${s.title} (${s.id})${sd.status ? ' · ' + ST[sd.status] : ''}`);
    if (sd.comment) L.push('', 'Comment chung: ' + sd.comment);
    for (const id of its) {
      const x = D.items[id];
      L.push('', `- **${id}** · ${ST[x.status || '']}${x.comment ? ': ' + x.comment : ''}`);
    }
    for (const e of eds)
      L.push('', `- ${e.seed} · ${e.label || e.path}:`, `  - cũ: ${e.before}`, `  - mới: ${e.after}`);
    L.push('');
  }
  const ok = SLOTS.filter((s) => (D.slots[s.id] || {}).status === 'ok').map((s) => s.title);
  if (ok.length) L.push(`## Ổn, không sửa (${ok.length})`, ok.join(' · '), '');
  return L.join('\n');
}

// ---------- sự kiện ----------
document.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.i != null) {
    cur = +t.dataset.i;
    render();
    window.scrollTo(0, 0);
  } else if (t.dataset.f) {
    filter = t.dataset.f;
    renderSide();
  } else if (t.dataset.st != null) setStatus(t.dataset.st);
  else if (t.dataset.ist) {
    const [id, k] = t.dataset.ist.split('|');
    setItem(id, k);
  } else if (t.dataset.undo) {
    const sd = SD(SLOTS[cur].id);
    delete sd.edits[t.dataset.undo];
    save();
    render();
  }
});
document.addEventListener('focusout', (e) => {
  if (e.target.classList?.contains('fld') && editing) commitField(e.target);
  if (e.target.id === 'cmt') {
    const sd = SD(SLOTS[cur].id);
    if (sd.comment !== e.target.value) {
      sd.comment = e.target.value;
      if (sd.comment && !sd.status) sd.status = 'fix';
      save();
      renderSide();
    }
  }
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'cmt') {
    SD(SLOTS[cur].id).comment = e.target.value;
    save();
  }
  if (e.target.dataset?.icmt) {
    const x = ID(e.target.dataset.icmt);
    x.comment = e.target.value;
    if (x.comment && !x.status) x.status = 'fix';
    save();
  }
});
document.addEventListener('keydown', (e) => {
  const typing = e.target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
  if (e.key === 'Escape' && typing) return e.target.blur();
  if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'j' || e.key === 'ArrowDown') {
    e.preventDefault();
    go(1);
  } else if (e.key === 'k' || e.key === 'ArrowUp') {
    e.preventDefault();
    go(-1);
  } else if (e.key === '1') keyStatus('ok');
  else if (e.key === '2') keyStatus('fix');
  else if (e.key === '3') keyStatus('drop');
  else if (e.key === '0') keyStatus('');
  else if (e.key === 'e') setEditing(!editing);
  else if (e.key === 'c') {
    e.preventDefault();
    $('cmt')?.focus();
  }
});
$('edit').onclick = () => setEditing(!editing);

$('sum').onclick = () => {
  $('md').value = summary();
  $('modal').hidden = false;
};
$('close').onclick = () => ($('modal').hidden = true);
$('copy').onclick = () => navigator.clipboard.writeText($('md').value);
$('dl').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([$('md').value], { type: 'text/markdown' }));
  a.download = `duyet-chan-doan-toan9-${new Date().toISOString().slice(0, 10)}.md`;
  a.click();
};

// ---------- khởi động: lấy bản đã lưu trong file (nếu có), không thì bản trong trình duyệt ----------
(async () => {
  try {
    const j = await (await fetch(CAPI)).json();
    if (j && j.slots) D = j;
    else {
      const l = JSON.parse(localStorage.getItem(LSK) || 'null');
      if (l && l.slots) D = l;
    }
  } catch {
    /* chưa có bản lưu */
  }
  D.slots = D.slots || {};
  D.items = D.items || {};
  render();
})();
// cho kiểm thử tự động
window.__review = { SLOTS, data: (i) => data(SLOTS[i]), state: () => D };
