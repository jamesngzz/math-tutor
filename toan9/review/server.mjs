// Bảng duyệt bài chẩn đoán Toán 9 (chạy trên máy, không deploy).
//   node toan9/review/server.mjs        → mở http://127.0.0.1:4719
// Trang gọi thẳng các bộ sinh câu của web (toan9/generators, toan9/web/src), nên câu hiện ra giống hệt câu em làm.
// Sửa chữ, comment, trạng thái được lưu vào toan9/review/data/comments.json (mỗi lần lưu giữ thêm một bản cũ
// trong data/history/, tối đa 200 bản). Thư mục data/ không commit.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..'); // toan9/
const DATA = path.join(HERE, 'data');
const FILE = path.join(DATA, 'comments.json');
const HIST = path.join(DATA, 'history');
// Lớp 6 (16/12): trang /t6/ (toan6/review), câu ở /t6bank/ (toan6/bank/chandoan), tài liệu ở /t6res/;
// comment lưu riêng ở toan6/review/data/comments.json (gọi /api/comments?k=6).
const REPO = path.resolve(ROOT, '..');
const T6 = {
  '/t6/': path.join(REPO, 'toan6/review'),
  '/t6bank/': path.join(REPO, 'toan6/bank/chandoan'),
  '/t6res/': path.join(REPO, 'toan6/research'),
  // đề luyện lớp 6 (16/12): trang /t6/de.html, đề ở /t6de/, bộ chấm của web lớp 6 ở /t6web/
  '/t6de/': path.join(REPO, 'toan6/bank/de'),
  '/t6web/': path.join(REPO, 'toan6/web'),
  // lớp 8 (16/12): trang /t8/, câu ở /t8bank/, tài liệu /t8res/, bộ chấm /t8web/
  '/t8/': path.join(REPO, 'toan8/review'),
  '/t8bank/': path.join(REPO, 'toan8/bank/chandoan'),
  '/t8res/': path.join(REPO, 'toan8/research'),
  '/t8web/': path.join(REPO, 'toan8/web'),
};
const store = (k) => {
  const d =
    k === '6'
      ? path.join(REPO, 'toan6/review/data')
      : k === '6de'
        ? path.join(REPO, 'toan6/review/data/de')
        : k === '8'
          ? path.join(REPO, 'toan8/review/data')
          : DATA;
  fs.mkdirSync(path.join(d, 'history'), { recursive: true });
  return { file: path.join(d, 'comments.json'), hist: path.join(d, 'history') };
};
const PORT = Number(process.env.PORT || 4719);
fs.mkdirSync(HIST, { recursive: true });

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.md': 'text/plain; charset=utf-8',
};

function send(res, code, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const { file: CF, hist: CH } = store(url.searchParams.get('k'));
  if (url.pathname === '/api/comments' && req.method === 'GET') {
    return send(res, 200, fs.existsSync(CF) ? fs.readFileSync(CF) : '{}', TYPES['.json']);
  }
  if (url.pathname === '/api/comments' && req.method === 'POST') {
    let body = '';
    req.on('data', (c) => {
      body += c;
      if (body.length > 5e6) req.destroy();
    });
    req.on('end', () => {
      try {
        const j = JSON.parse(body);
        j.savedAt = new Date().toISOString();
        const txt = JSON.stringify(j, null, 2);
        if (fs.existsSync(CF)) {
          fs.copyFileSync(CF, path.join(CH, `comments-${Date.now()}.json`));
          const old = fs.readdirSync(CH).sort();
          for (const f of old.slice(0, Math.max(0, old.length - 200))) fs.unlinkSync(path.join(CH, f));
        }
        fs.writeFileSync(CF + '.tmp', txt);
        fs.renameSync(CF + '.tmp', CF);
        send(res, 200, JSON.stringify({ ok: true, savedAt: j.savedAt }), TYPES['.json']);
      } catch (e) {
        send(res, 400, JSON.stringify({ ok: false, error: String(e.message || e) }), TYPES['.json']);
      }
    });
    return;
  }
  // tệp tĩnh trong toan9/ (trang duyệt ở /review/)
  let p = decodeURIComponent(url.pathname);
  if (p === '/t6' || p === '/t6/') p = '/t6/index.html';
  if (p === '/t8' || p === '/t8/') p = '/t8/index.html';
  const pre = Object.keys(T6).find((k) => p.startsWith(k));
  if (pre) {
    const base = T6[pre];
    const f6 = path.resolve(base, '.' + p.slice(pre.length - 1));
    if (!f6.startsWith(base + path.sep) || f6.includes(path.sep + 'data' + path.sep))
      return send(res, 403, 'forbidden');
    return fs.readFile(f6, (err, buf) =>
      err
        ? send(res, 404, 'not found')
        : send(res, 200, buf, TYPES[path.extname(f6)] || 'text/plain; charset=utf-8'),
    );
  }
  if (p === '/') p = '/review/index.html';
  // module lớp 6 import ngược ra toan9 (../../../toan9/web/src/…): đường dẫn tới server thành /toan9/…
  if (p.startsWith('/toan9/')) p = p.slice('/toan9'.length);
  const f = path.resolve(ROOT, '.' + p);
  if (!f.startsWith(ROOT + path.sep) || f.startsWith(DATA)) return send(res, 403, 'forbidden');
  fs.readFile(f, (err, buf) => {
    if (err) return send(res, 404, 'not found');
    send(res, 200, buf, TYPES[path.extname(f)] || 'application/octet-stream');
  });
});
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Bảng duyệt Toán 9: http://127.0.0.1:${PORT}`);
  console.log(`Bảng duyệt Toán 6: http://127.0.0.1:${PORT}/t6/`);
  console.log(`Bảng duyệt đề luyện Toán 6: http://127.0.0.1:${PORT}/t6/de.html`);
  console.log(`Bảng duyệt chẩn đoán Toán 8: http://127.0.0.1:${PORT}/t8/`);
  console.log(`Chỉnh sửa và comment lưu vào: ${FILE} (lớp 6: toan6/review/data/comments.json)`);
});
