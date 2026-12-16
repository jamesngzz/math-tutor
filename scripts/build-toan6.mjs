// Gộp web Toán 6 (toan6/web) thành apps/web/generated/toan6-app-html.ts (trang /toan6, đăng nhập bằng mã T6-…).
// Sinh lại ngân hàng câu từ toan6/bank/chandoan/*.json trước. Web Toán 6 tách hẳn khỏi web Toán 7 và Toán 9:
// không link qua lại, chỉ gọi /api/t6/*, cookie riêng.
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
execFileSync(process.execPath, [path.join(root, 'toan6/bank/chandoan/build.mjs')], { stdio: 'inherit' });
execFileSync(process.execPath, [path.join(root, 'toan6/web/build.mjs')], { stdio: 'inherit' });
const html = fs.readFileSync(path.join(root, 'toan6/web/dist/toan6.html'), 'utf8');
if (/href=["']\/(?!\/)/.test(html)) throw new Error('build-toan6: trang có link về trang khác');
const apis = html.match(/\/api\/[a-z0-9_/-]*/gi) || [];
const bad = apis.filter((a) => !a.startsWith('/api/t6/'));
if (bad.length) throw new Error(`build-toan6: trang gọi API ngoài /api/t6/: ${[...new Set(bad)].join(', ')}`);
const out = path.join(root, 'apps/web/generated');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(
  path.join(out, 'toan6-app-html.ts'),
  `// Sinh tự động bởi scripts/build-toan6.mjs. Không sửa tay.\nexport default ${JSON.stringify(html)};\n`,
);
console.log(
  `build-toan6: toan6.html ${(html.length / 1024).toFixed(0)} KB → apps/web/generated/toan6-app-html.ts`,
);
