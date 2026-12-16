// Dựng bảng duyệt Toán 6 thành trang tĩnh (artifact claude.ai) để founder duyệt không cần chạy server:
//   node toan6/web/build.mjs && node scripts/review-static/make.mjs <thư-mục-ra>   (cần esbuild: npx -p esbuild)
// Dùng lại review.js + items*.js; comment lưu vào db của trang (document review/t6, review/t6de, cùng JSON với
// toan*/review/data/comments.json). Trang "Làm thử" là đúng file web học sinh, máy chủ giả trong trình duyệt.
import fs from 'node:fs';
import path from 'node:path';
import * as esbuild from 'esbuild';
const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const OUT = process.argv[2] || '/tmp/review-static';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT + '/data/t6de', { recursive: true });
fs.mkdirSync(OUT + '/data/t6bank', { recursive: true });
fs.mkdirSync(OUT + '/data/t6res', { recursive: true });
for (const f of fs.readdirSync(R + '/toan6/bank/de').filter((f) => /^D\d+\.json$/.test(f)))
  fs.copyFileSync(`${R}/toan6/bank/de/${f}`, `${OUT}/data/t6de/${f}`);
for (const f of ['kc_so', 'kc_nguyen', 'kc_hinh', 'bai', 'tb'])
  fs.copyFileSync(`${R}/toan6/bank/chandoan/${f}.json`, `${OUT}/data/t6bank/${f}.json`);
fs.copyFileSync(`${R}/toan6/research/manh.json`, `${OUT}/data/t6res/manh.json`);

const rv = fs.readFileSync(R + '/toan9/review/review.js', 'utf8');
const SRC = OUT + '-src';
fs.mkdirSync(SRC, { recursive: true });
for (const [k, items] of [
  ['de', R + '/toan6/review/items6de.js'],
  ['cd', R + '/toan6/review/items6.js'],
]) {
  const body = rv.replace(
    "const { SLOTS, PARTS, build } = await import(window.T_ITEMS || './items.js');",
    `import * as __M from ${JSON.stringify(items)};\nconst { SLOTS, PARTS, build } = __M;`,
  );
  if (body === rv) throw new Error('không thay được dòng import của review.js');
  fs.writeFileSync(`${SRC}/review-${k}.js`, body);
}
const alias = {
  name: 'alias',
  setup(b) {
    b.onResolve({ filter: /^\/(web|t6web)\// }, (a) => ({
      path: a.path.startsWith('/web/')
        ? R + '/toan9' + a.path
        : R + '/toan6/web/' + a.path.slice('/t6web/'.length),
    }));
  },
};
for (const k of ['de', 'cd'])
  await esbuild.build({
    entryPoints: [`${SRC}/review-${k}.js`],
    bundle: true,
    format: 'esm',
    target: 'es2022',
    outfile: `${OUT}/${k}.js`,
    plugins: [alias],
    logLevel: 'warning',
  });

const css =
  fs.readFileSync(R + '/toan9/web/src/style.css', 'utf8') +
  '\n' +
  fs.readFileSync(R + '/toan9/review/review.css', 'utf8');
const SHIM = fs.readFileSync(R + '/scripts/review-static/shim.js', 'utf8');
const markup = fs
  .readFileSync(R + '/toan6/review/index.html', 'utf8')
  .match(/<div id="rv">[\s\S]*<div id="modal" hidden>[\s\S]*?<\/textarea>\s*<\/div>\s*<\/div>/)[0];
const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Duyệt câu hỏi Toán 6</title>
<meta name="claude:search" content="Bảng duyệt câu hỏi ôn thi Toán 6: từng câu đề luyện và bài chẩn đoán với đáp án, đáp án sai, lời giải và câu gốc. Người duyệt bấm Ổn, Cần sửa hoặc Bỏ câu và viết nhận xét. Có thêm trang làm thử như học sinh.">
<style>${css}
#top{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 16px;background:#0c2a1b;color:#fff;position:sticky;top:0;z-index:50}
#top b{margin-right:8px}#top button{min-height:40px;padding:6px 14px;border-radius:10px;border:1px solid #ffffff55;background:transparent;color:#fff;font:inherit;cursor:pointer}
#top button.on{background:#f2a900;color:#0c2a1b;border-color:#f2a900;font-weight:700}#top .sp{flex:1}#top #dbst{font-size:13px;opacity:.85}
#thu{width:100%;height:calc(100vh - 62px);border:0;display:block;background:#fff}
</style>
<script>${SHIM}</script></head>
<body><div id="top"><b>Duyệt Toán 6</b><button data-v="de">Đề luyện (4 đề)</button><button data-v="cd">Bài chẩn đoán</button><button data-v="thu">Làm thử như học sinh</button><span class="sp"></span><span id="dbst"></span></div>
<div id="board">${markup}</div>
<script>{
  const V = ['de','cd','thu'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'de';
  document.querySelectorAll('#top [data-v]').forEach((b) => {
    b.classList.toggle('on', b.dataset.v === V);
    b.onclick = () => { if (b.dataset.v !== V) { location.hash = b.dataset.v; location.reload(); } };
  });
  if (V === 'thu') document.getElementById('board').innerHTML = '<iframe id="thu" src="thu.html" title="Web Toán 6 như học sinh thấy"></iframe>';
  else { window.T_KEY = V === 'de' ? '6de' : '6'; const s = document.createElement('script'); s.type = 'module'; s.src = V + '.js'; document.body.appendChild(s); }
}</script></body></html>`;
fs.writeFileSync(OUT + '/index.html', html);
// trang làm thử: đúng file web học sinh, máy chủ giả trong trình duyệt (lưu localStorage của người xem)
const T6 = fs.readFileSync(R + '/toan6/web/dist/toan6.html', 'utf8');
const THU = fs.readFileSync(R + '/scripts/review-static/thu-shim.js', 'utf8');
fs.writeFileSync(OUT + '/thu.html', T6.replace(/<head>/i, `<head><script>${THU}</script>`));
for (const f of fs.readdirSync(OUT))
  console.log(
    f,
    fs.statSync(OUT + '/' + f).isFile() ? (fs.statSync(OUT + '/' + f).size / 1024).toFixed(0) + ' KB' : '',
  );
