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
const PORT = Number(process.env.PORT || 4719);
fs.mkdirSync(HIST, { recursive: true });

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
};

function send(res, code, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/api/comments' && req.method === 'GET') {
    return send(res, 200, fs.existsSync(FILE) ? fs.readFileSync(FILE) : '{}', TYPES['.json']);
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
        if (fs.existsSync(FILE)) {
          fs.copyFileSync(FILE, path.join(HIST, `comments-${Date.now()}.json`));
          const old = fs.readdirSync(HIST).sort();
          for (const f of old.slice(0, Math.max(0, old.length - 200))) fs.unlinkSync(path.join(HIST, f));
        }
        fs.writeFileSync(FILE + '.tmp', txt);
        fs.renameSync(FILE + '.tmp', FILE);
        send(res, 200, JSON.stringify({ ok: true, savedAt: j.savedAt }), TYPES['.json']);
      } catch (e) {
        send(res, 400, JSON.stringify({ ok: false, error: String(e.message || e) }), TYPES['.json']);
      }
    });
    return;
  }
  // tệp tĩnh trong toan9/ (trang duyệt ở /review/)
  let p = decodeURIComponent(url.pathname);
  if (p === '/') p = '/review/index.html';
  const f = path.resolve(ROOT, '.' + p);
  if (!f.startsWith(ROOT + path.sep) || f.startsWith(DATA)) return send(res, 403, 'forbidden');
  fs.readFile(f, (err, buf) => {
    if (err) return send(res, 404, 'not found');
    send(res, 200, buf, TYPES[path.extname(f)] || 'application/octet-stream');
  });
});
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Bảng duyệt Toán 9: http://127.0.0.1:${PORT}`);
  console.log(`Chỉnh sửa và comment lưu vào: ${FILE}`);
});
