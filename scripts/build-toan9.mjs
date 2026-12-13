// Gộp web Toán 9 (toan9/web) thành các module trong apps/web/generated/:
//   toan9-diag-html.ts : bài chẩn đoán độc lập ở /toan9/chan-doan (không đăng nhập)
//   toan9-app-html.ts  : web ôn thi ở /toan9 (đăng nhập bằng mã T9-…, chỉ gọi /api/t9/*)
// Web Toán 9 tách hẳn khỏi web Toán 7: không link qua lại, không gọi API của Toán 7, cookie riêng.
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
execFileSync(process.execPath, [path.join(root, 'toan9/web/build.mjs')], { stdio: 'inherit' });
const out = path.join(root, 'apps/web/generated');
fs.mkdirSync(out, { recursive: true });
for (const [file, mod] of [
  ['chan-doan-toan9.html', 'toan9-diag-html.ts'],
  ['toan9.html', 'toan9-app-html.ts'],
]) {
  const html = fs.readFileSync(path.join(root, 'toan9/web/dist', file), 'utf8');
  // không có link về trang Toán 7, không gọi API nào ngoài /api/t9/
  if (/href=["']\/(?!\/)/.test(html)) throw new Error(`build-toan9: ${file} có link về trang khác`);
  const apis = html.match(/\/api\/[a-z0-9_/-]*/gi) || [];
  const bad = apis.filter((a) => !a.startsWith('/api/t9/'));
  if (bad.length)
    throw new Error(`build-toan9: ${file} gọi API ngoài /api/t9/: ${[...new Set(bad)].join(', ')}`);
  if (file.startsWith('chan-doan') && apis.length)
    throw new Error('build-toan9: trang chẩn đoán độc lập không được gọi API');
  fs.writeFileSync(
    path.join(out, mod),
    `// Sinh tự động bởi scripts/build-toan9.mjs. Không sửa tay.\nexport default ${JSON.stringify(html)};\n`,
  );
  console.log(`build-toan9: ${file} ${(html.length / 1024).toFixed(0)} KB → apps/web/generated/${mod}`);
}
