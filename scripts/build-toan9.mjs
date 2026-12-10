// Gộp bài chẩn đoán Toán 9 (toan9/web) thành apps/web/generated/toan9-diag-html.ts.
// Trang Toán 9 tách hẳn khỏi web Toán 7: không link qua lại, không gọi /api, không đọc phiên đăng nhập,
// lưu tiến độ ở khoá localStorage riêng ('t9diag').
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
execFileSync(process.execPath, [path.join(root, 'toan9/web/build.mjs')], { stdio: 'inherit' });
const html = fs.readFileSync(path.join(root, 'toan9/web/dist/chan-doan-toan9.html'), 'utf8');
if (/href=["']\/(?!\/)|fetch\(|\/api\//.test(html))
  throw new Error('build-toan9: trang Toán 9 không được link hay gọi tới web Toán 7');
const out = path.join(root, 'apps/web/generated');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(
  path.join(out, 'toan9-diag-html.ts'),
  `// Sinh tự động bởi scripts/build-toan9.mjs. Không sửa tay.\nexport default ${JSON.stringify(html)};\n`,
);
console.log(`build-toan9: ${(html.length / 1024).toFixed(0)} KB → apps/web/generated/toan9-diag-html.ts`);
