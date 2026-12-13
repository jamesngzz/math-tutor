// ================= Luyện theo dạng (câu của 15 đề, chia theo dạng) =================
// Founder 13/12: Tự luyện chỉ có các mảnh của bài kiểm tra; câu của 15 đề nằm riêng trong "Làm đề".
// Ở đây gom đúng các câu đó theo dạng để em luyện từng dạng sẽ ra trong đề thi.
// Dùng lại câu và bộ chạy câu của de.js (deSetsGet, deRun). Không lặp câu: câu đã làm ở "Làm đề" (hoặc ở đề
// khác chép lại câu này) thì coi là đã làm. Câu web chấm được đưa lên trước, câu "làm vào vở" để sau.
// Log ghi m:'dang'. Tiến độ: S.dang.res[id] (đồng bộ máy chủ qua snapshot).
const DANG = [
  { k: 'TINH', name: 'Thực hiện phép tính, tính nhanh' },
  { k: 'TIMX', name: 'Tìm x từng bước' },
  { k: 'TIMX_VO', name: 'Tìm x dạng khác (làm vào vở)' },
  { k: 'BD_QUAT', name: 'Biểu đồ quạt, bảng thống kê' },
  { k: 'BD_DOAN', name: 'Biểu đồ đoạn thẳng' },
  { k: 'THUCTE', name: 'Toán thực tế (phần trăm, giảm giá, đổi đơn vị…)' },
  { k: 'HINH', name: 'Hình học' },
  { k: 'NC', name: 'Câu nâng cao' },
];
function dangOf(it, setKey) {
  if (setKey === 'nc') return 'NC';
  const b = +String(it.bai || '').replace(/\D.*/, '') || 0;
  const txt = String(it.stem || '') + ' ' + String(it.q || '');
  if (it.line) return 'BD_DOAN';
  if (it.pie || it.k === 'table' || it.k === 'tbl' || it.tk || (b === 3 && /biểu đồ|thống kê/i.test(txt))) return 'BD_QUAT';
  if (it.k === 'eq') return 'TIMX';
  if (it.k === 'geo' || b === 4) return 'HINH';
  if (b === 1 || /giá trị của biểu thức/i.test(txt)) return 'TINH';
  if (b === 2) return 'TIMX_VO';
  return 'THUCTE';
}
let DANG_C = null;
function dangItems() {
  if (DANG_C) return DANG_C;
  const sets = deSetsGet(), out = {};
  DANG.forEach((d) => (out[d.k] = []));
  const keys = Object.keys(sets).sort((a, b) => (a === 'nc') - (b === 'nc') || +a - +b);
  for (const sk of keys) for (const it of sets[sk].items) out[dangOf(it, sk)].push(Object.assign({ deKey: sk, deTitle: sets[sk].title }, it));
  // câu web chấm được trước, câu làm vào vở sau (giữ thứ tự đề trong mỗi nhóm)
  for (const k in out) out[k] = out[k].filter((x) => x.k !== 'paper').concat(out[k].filter((x) => x.k === 'paper'));
  return (DANG_C = out);
}
function dangState() { return S.dang || (S.dang = { res: {}, queue: null }) }
// đã làm ở đâu đó (luyện theo dạng, hoặc làm đề) → kết quả
function dangDone(it) {
  const st = dangState();
  if (st.res[it.id]) return st.res[it.id];
  for (const D of Object.values(S.de || {})) { const r = D && D.res && (D.res[it.id] || (it.same && D.res[it.same])); if (r) return r }
  return null;
}
function dangMenu() {
  setProg(null); CURDIAG = false; CURPRAC = false; ev('view', { s: 'dang_menu' });
  const all = dangItems();
  const rows = DANG.filter((d) => all[d.k].length).map((d) => {
    const its = all[d.k], done = its.filter(dangDone), ok = done.filter((it) => (dangDone(it) || {}).first).length, web = its.filter((x) => x.k !== 'paper').length;
    return `<button class="tile opt" data-dang="${d.k}" style="text-align:left"><b>${esc(d.name)}</b><br><span class="small">${its.length} câu${web < its.length ? ` (${its.length - web} làm vào vở)` : ''} · đã làm ${done.length}${done.length ? ` · đúng ngay ${ok}` : ''}</span></button>`;
  });
  app.innerHTML = `<h1>Luyện theo dạng đề thi</h1><div class="card"><p>Câu lấy từ 15 đề ôn thi của lớp, gom theo từng dạng. Mỗi câu chỉ làm một lần: câu em đã làm ở phần "Làm đề" sẽ không hỏi lại.</p><p class="small mut">Câu tính và câu tìm x: chưa đúng ngay thì máy dẫn em làm từng bước. Câu "làm vào vở": em làm ra vở rồi xem lời giải để tự chấm.</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px">${rows.join('')}</div></div><button class="btn" id="h">Về trang chính</button>`;
  $('h').onclick = home;
  app.querySelectorAll('[data-dang]').forEach((b) => (b.onclick = () => dangStart(b.dataset.dang)));
}
function dangStart(k, redo) {
  const st = dangState(), its = dangItems()[k];
  st.queue = redo ? its.filter((it) => { const r = dangDone(it); return r && !r.first && !r.paper }).map((it) => it.id) : null;
  st.cur = k; save(); ev('dang_start', { dang: k, redo: !!redo }); dangStep(k);
}
function dangStep(k) {
  const st = dangState(), its = dangItems()[k], name = (DANG.find((d) => d.k === k) || {}).name || k;
  let it;
  if (st.queue) { while (st.queue.length && !its.find((x) => x.id === st.queue[0])) st.queue.shift(); it = st.queue.length ? its.find((x) => x.id === st.queue[0]) : null }
  else it = its.find((x) => !dangDone(x));
  if (!it) { st.queue = null; save(); return dangResult(k) }
  const left = st.queue ? st.queue.length : its.filter((x) => !dangDone(x)).length;
  const title = `${name} · ${it.deTitle} · Bài ${it.bai}${it.y ? ' ' + it.y : ''} · còn ${left} câu`;
  setProg(1 - left / its.length); CURPRAC = false;
  deRun(it, title, (r) => {
    st.res[it.id] = Object.assign({ t: Date.now(), dang: k, redo: !!st.queue }, r);
    if (st.queue) st.queue.shift();
    save(); ev('dang_item', { dang: k, id: it.id, ok: !!r.ok, first: !!r.first, paper: !!r.paper, self: r.self || null });
    dangStep(k);
  }, 'dang');
}
function dangResult(k) {
  setProg(null); const its = dangItems()[k], name = (DANG.find((d) => d.k === k) || {}).name || k; ev('view', { s: 'dang_result', dang: k });
  const st = (r) => !r ? '<span class="mut">chưa làm</span>' : r.paper ? `<span>Làm vào vở · ${r.self === 'dung' ? 'em tự chấm đúng' : r.self === 'mot_phan' ? 'đúng một phần' : r.self === 'chua' ? 'chưa làm được' : 'bỏ qua'}</span>` : r.first ? '<span class="ok">Đúng ngay</span>' : r.steps ? '<span class="no">Phải làm từng bước</span>' : r.ok ? '<span>Đúng sau gợi ý</span>' : '<span class="no">Chưa đúng</span>';
  const wrong = its.filter((it) => { const r = dangDone(it); return r && !r.first && !r.paper }).length;
  const okf = its.filter((it) => (dangDone(it) || {}).first).length;
  app.innerHTML = `<h1>${esc(name)}</h1><div class="card"><p><b>Đúng ngay ${okf}/${its.filter((x) => x.k !== 'paper').length} câu chấm trên web.</b> ${wrong ? `Còn ${wrong} câu nên làm lại.` : ''}</p><table class="log">${its.map((it) => `<tr><td>${esc(it.deTitle)} · Bài ${esc(String(it.bai))}${it.y ? ' ' + esc(it.y) : ''}</td><td>${deLabel(it)}</td><td>${st(dangDone(it))}</td></tr>`).join('')}</table></div>
 <div class="row">${wrong ? '<button class="btn pri" id="redo">Làm lại các câu chưa đúng ngay</button>' : ''}<button class="btn" id="m">Chọn dạng khác</button><button class="btn" id="h">Về trang chính</button></div>`;
  $('h').onclick = home; $('m').onclick = dangMenu; const r = $('redo'); if (r) r.onclick = () => dangStart(k, true);
}
