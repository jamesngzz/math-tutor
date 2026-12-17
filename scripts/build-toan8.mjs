// Gộp web Toán 8 (toan6/web) thành apps/web/generated/toan8-app-html.ts (trang /toan8, đăng nhập bằng mã T8-…).
// Sinh lại ngân hàng câu từ toan6/bank/chandoan/*.json trước. Web Toán 8 tách hẳn khỏi web Toán 7 và Toán 9:
// không link qua lại, chỉ gọi /api/t8/*, cookie riêng.
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
execFileSync(process.execPath, [path.join(root, 'toan8/bank/chandoan/build8.mjs')], { stdio: 'inherit' });
execFileSync(process.execPath, [path.join(root, 'toan8/web/build.mjs')], { stdio: 'inherit' });
const html = fs.readFileSync(path.join(root, 'toan8/web/dist/toan8.html'), 'utf8');
if (/href=["']\/(?!\/)/.test(html)) throw new Error('build-toan8: trang có link về trang khác');
const apis = html.match(/\/api\/[a-z0-9_/-]*/gi) || [];
const bad = apis.filter((a) => !a.startsWith('/api/t8/'));
if (bad.length) throw new Error(`build-toan8: trang gọi API ngoài /api/t8/: ${[...new Set(bad)].join(', ')}`);
const out = path.join(root, 'apps/web/generated');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(
  path.join(out, 'toan8-app-html.ts'),
  `// Sinh tự động bởi scripts/build-toan8.mjs. Không sửa tay.\nexport default ${JSON.stringify(html)};\n`,
);
console.log(
  `build-toan8: toan8.html ${(html.length / 1024).toFixed(0)} KB → apps/web/generated/toan8-app-html.ts`,
);
