// Gói bảng duyệt tĩnh (đầu ra của make.mjs) thành MỘT file HTML tải về mở offline (founder 17/12: "làm HTML tôi
// tải về được"). Dữ liệu câu và mã nhúng thẳng vào file; nhận xét lưu trong trình duyệt (localStorage) và có nút
// "Tải nhận xét" (file .json gửi lại cho tech team) / "Nạp nhận xét" (mở lại trên máy khác).
//   node scripts/review-static/single.mjs <thư-mục-make> <file-ra.html> [nhận-xét-có-sẵn.json khoá]
import fs from 'node:fs';
import path from 'node:path';

const [DIR, OUT, SEED, SEEDKEY] = process.argv.slice(2);
if (!DIR || !OUT) {
  console.error('Dùng: node scripts/review-static/single.mjs <thư-mục-make> <file-ra.html>');
  process.exit(1);
}
const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
const D = {};
const walk = (d) => {
  for (const f of fs.readdirSync(path.join(DIR, d))) {
    const p = path.join(d, f);
    if (fs.statSync(path.join(DIR, p)).isDirectory()) walk(p);
    else if (f.endsWith('.json'))
      D[p.split(path.sep).join('/')] = JSON.parse(fs.readFileSync(path.join(DIR, p), 'utf8'));
  }
};
walk('data');
const views = [...html.matchAll(/data-v="(\w+)"/g)]
  .map((m) => m[1])
  .filter((v) => fs.existsSync(path.join(DIR, v + '.js')));
const B = Object.fromEntries(views.map((v) => [v, fs.readFileSync(path.join(DIR, v + '.js'), 'utf8')]));
const safe = (o) => JSON.stringify(o).replace(/<\//g, '<\\/').replace(/<!--/g, '<\\!--');

const seed = SEED ? fs.readFileSync(SEED, 'utf8') : '';
const pre = `<script>
${seed ? `try { if (!localStorage.getItem(${JSON.stringify('t' + SEEDKEY + 'review')})) localStorage.setItem(${JSON.stringify('t' + SEEDKEY + 'review')}, ${safe(seed)}); } catch (e) {}` : ''}
window.__D = ${safe(D)};
window.__B = ${safe(B)};
(function () {
  const of = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function (u, o) {
    const k = String(u).replace(/^\\.\\//, '');
    if (Object.prototype.hasOwnProperty.call(window.__D, k))
      return Promise.resolve(new Response(JSON.stringify(window.__D[k]), { headers: { 'content-type': 'application/json' } }));
    return of ? of(u, o) : Promise.reject(new Error('offline'));
  };
})();
</script>`;

const tools = `<button id="exp" title="Tải toàn bộ nhận xét thành file .json để gửi lại">Tải nhận xét</button><button id="imp" title="Nạp file nhận xét đã tải trước đó">Nạp nhận xét</button><input id="impf" type="file" accept=".json,application/json" hidden>`;
const post = `<script>{
  const key = () => 't' + (window.T_KEY || '9') + 'review';
  document.getElementById('exp').onclick = () => {
    const raw = localStorage.getItem(key()) || '{}';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
    a.download = 'nhan-xet-duyet-toan' + (window.T_KEY || '') + '-' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + '.json';
    a.click();
  };
  const f = document.getElementById('impf');
  document.getElementById('imp').onclick = () => f.click();
  f.onchange = async () => {
    const t = await f.files[0].text();
    try { JSON.parse(t); } catch { alert('File không đúng định dạng nhận xét'); return; }
    if (localStorage.getItem(key()) && !confirm('Thay nhận xét đang có trong trình duyệt này bằng file vừa chọn?')) return;
    localStorage.setItem(key(), t);
    location.reload();
  };
  const st = document.getElementById('dbst');
  if (st) st.textContent = 'Nhận xét tự lưu trong trình duyệt này · xong thì bấm "Tải nhận xét" và gửi file';
}</script>`;

let out = html
  .replace(/<head>/i, '<head>' + pre)
  .replace(
    "const s = document.createElement('script'); s.type = 'module'; s.src = V + '.js'; document.body.appendChild(s);",
    "const s = document.createElement('script'); s.type = 'module'; s.textContent = window.__B[V]; document.body.appendChild(s);",
  )
  .replace('<span class="sp"></span>', '<span class="sp"></span>' + tools)
  .replace(/<\/body>/i, post + '</body>');
if (!out.includes('window.__B[V]')) throw new Error('không thay được chỗ nạp mã bảng duyệt');
// shim của trang artifact: không có db thì báo "chỉ giữ trong trình duyệt" — trong bản tải về đó là cách lưu chính
out = out.replace(
  'Chưa nối được nơi lưu: nhận xét chỉ giữ trong trình duyệt này',
  'Nhận xét tự lưu trong trình duyệt này · xong thì bấm "Tải nhận xét" và gửi file',
);
fs.writeFileSync(OUT, out);
console.log(
  OUT,
  (fs.statSync(OUT).size / 1024).toFixed(0) + ' KB',
  '· dữ liệu',
  Object.keys(D).length,
  'file · bảng',
  views.join(','),
);
