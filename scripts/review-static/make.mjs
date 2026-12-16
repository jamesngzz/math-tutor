// Dựng bảng duyệt thành trang tĩnh (artifact claude.ai) để founder duyệt không cần chạy server:
//   node toan6/web/build.mjs && node scripts/review-static/make.mjs <thư-mục-ra> [6|8]   (cần esbuild)
// Lớp 6: đề luyện + bài chẩn đoán + trang "làm thử" (đúng file web học sinh, máy chủ giả trong trình duyệt).
// Lớp 8 (founder chỉ duyệt lớp 8, 16/12): bài chẩn đoán lớp 8.
// Dùng lại review.js + items*.js; comment lưu vào db của trang (document review/t<k>, cùng JSON với
// toan*/review/data/comments.json của bảng duyệt chạy trên máy).
import fs from 'node:fs';
import path from 'node:path';
import * as esbuild from 'esbuild';
const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const OUT = process.argv[2] || '/tmp/review-static';
const LOP = process.argv[3] || '6';
const BOARDS = {
  6: [
    { v: 'de', t: 'Đề luyện (4 đề)', items: 'toan6/review/items6de.js', key: '6de' },
    { v: 'cd', t: 'Bài chẩn đoán', items: 'toan6/review/items6.js', key: '6' },
    { v: 'thu', t: 'Làm thử như học sinh' },
  ],
  8: [{ v: 'cd8', t: 'Bài chẩn đoán Toán 8', items: 'toan8/review/items8.js', key: '8' }],
}[LOP];
fs.rmSync(OUT, { recursive: true, force: true });
const copyDir = (from, to, re) => {
  if (!fs.existsSync(R + '/' + from)) return;
  fs.mkdirSync(`${OUT}/data/${to}`, { recursive: true });
  for (const f of fs.readdirSync(R + '/' + from).filter((f) => re.test(f)))
    fs.copyFileSync(`${R}/${from}/${f}`, `${OUT}/data/${to}/${f}`);
};
if (LOP === '6') {
  copyDir('toan6/bank/de', 't6de', /^D\d+\.json$/);
  copyDir('toan6/bank/chandoan', 't6bank', /^(kc_\w+|bai|tb)\.json$/);
  copyDir('toan6/research', 't6res', /^manh\.json$/);
} else {
  copyDir('toan8/bank/chandoan', 't8bank', /^(kc_\w+|bai|tb)\.json$/);
  copyDir('toan8/research', 't8res', /^manh\.json$/);
}

const rv = fs.readFileSync(R + '/toan9/review/review.js', 'utf8');
const SRC = OUT + '-src';
fs.mkdirSync(SRC, { recursive: true });
const alias = {
  name: 'alias',
  setup(b) {
    b.onResolve({ filter: /^\/(web|t6web|t8web)\// }, (a) => ({
      path: a.path.startsWith('/web/')
        ? R + '/toan9' + a.path
        : a.path.startsWith('/t6web/')
          ? R + '/toan6/web/' + a.path.slice('/t6web/'.length)
          : R + '/toan8/web/' + a.path.slice('/t8web/'.length),
    }));
  },
};
for (const b of BOARDS.filter((z) => z.items)) {
  const body = rv.replace(
    "const { SLOTS, PARTS, build } = await import(window.T_ITEMS || './items.js');",
    `import * as __M from ${JSON.stringify(R + '/' + b.items)};\nconst { SLOTS, PARTS, build } = __M;`,
  );
  if (body === rv) throw new Error('không thay được dòng import của review.js');
  fs.writeFileSync(`${SRC}/review-${b.v}.js`, body);
  await esbuild.build({
    entryPoints: [`${SRC}/review-${b.v}.js`],
    bundle: true,
    format: 'esm',
    target: 'es2022',
    outfile: `${OUT}/${b.v}.js`,
    plugins: [alias],
    logLevel: 'warning',
  });
}

const css =
  fs.readFileSync(R + '/toan9/web/src/style.css', 'utf8') +
  '\n' +
  fs.readFileSync(R + '/toan9/review/review.css', 'utf8');
const SHIM = fs.readFileSync(R + '/scripts/review-static/shim.js', 'utf8');
const markup = fs
  .readFileSync(R + '/toan6/review/index.html', 'utf8')
  .match(/<div id="rv">[\s\S]*<div id="modal" hidden>[\s\S]*?<\/textarea>\s*<\/div>\s*<\/div>/)[0]
  .replace(/Toán 6/g, 'Toán ' + LOP);
const KEYS = Object.fromEntries(BOARDS.filter((b) => b.key).map((b) => [b.v, b.key]));
const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Duyệt câu hỏi Toán ${LOP}</title>
<meta name="claude:search" content="Bảng duyệt câu hỏi ôn thi Toán ${LOP}: từng câu bài chẩn đoán với đáp án, đáp án sai, lời giải và câu gốc trong đề thật. Người duyệt bấm Ổn, Cần sửa hoặc Bỏ câu và viết nhận xét.">
<style>${css}
#top{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 16px;background:#0c2a1b;color:#fff;position:sticky;top:0;z-index:50}
#top b{margin-right:8px}#top button{min-height:40px;padding:6px 14px;border-radius:10px;border:1px solid #ffffff55;background:transparent;color:#fff;font:inherit;cursor:pointer}
#top button.on{background:#f2a900;color:#0c2a1b;border-color:#f2a900;font-weight:700}#top .sp{flex:1}#top #dbst{font-size:13px;opacity:.85}
#thu{width:100%;height:calc(100vh - 62px);border:0;display:block;background:#fff}
</style>
<script>${SHIM}</script></head>
<body><div id="top"><b>Duyệt Toán ${LOP}</b>${BOARDS.map((b) => `<button data-v="${b.v}">${b.t}</button>`).join('')}<span class="sp"></span><span id="dbst"></span></div>
<div id="board">${markup}</div>
<script>{
  const ALL = ${JSON.stringify(BOARDS.map((b) => b.v))}, KEYS = ${JSON.stringify(KEYS)};
  const V = ALL.includes(location.hash.slice(1)) ? location.hash.slice(1) : ALL[0];
  document.querySelectorAll('#top [data-v]').forEach((b) => {
    b.classList.toggle('on', b.dataset.v === V);
    b.onclick = () => { if (b.dataset.v !== V) { location.hash = b.dataset.v; location.reload(); } };
  });
  if (V === 'thu') document.getElementById('board').innerHTML = '<iframe id="thu" src="thu.html" title="Web như học sinh thấy"></iframe>';
  else { window.T_KEY = KEYS[V]; const s = document.createElement('script'); s.type = 'module'; s.src = V + '.js'; document.body.appendChild(s); }
}</script></body></html>`;
fs.writeFileSync(OUT + '/index.html', html);
if (BOARDS.some((b) => b.v === 'thu')) {
  // trang làm thử: đúng file web học sinh, máy chủ giả trong trình duyệt (lưu localStorage của người xem)
  const T6 = fs.readFileSync(R + '/toan6/web/dist/toan6.html', 'utf8');
  const THU = fs.readFileSync(R + '/scripts/review-static/thu-shim.js', 'utf8');
  fs.writeFileSync(OUT + '/thu.html', T6.replace(/<head>/i, `<head><script>${THU}</script>`));
}
fs.rmSync(SRC, { recursive: true, force: true });
for (const f of fs.readdirSync(OUT))
  console.log(
    f,
    fs.statSync(OUT + '/' + f).isFile() ? (fs.statSync(OUT + '/' + f).size / 1024).toFixed(0) + ' KB' : '',
  );
