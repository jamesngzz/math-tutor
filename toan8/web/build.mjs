// Gộp web Toán 8 thành một trang HTML chạy độc lập: dist/toan8.html (/toan8). Cách gộp chép từ toan6/web/build.mjs.
// Dùng lại module của web Toán 9 (khung, hình, ô chọn) và Toán 6 (ô nhập, bộ chấm) bằng đường dẫn tương đối; các module
// chứa NGÂN HÀNG CÂU của lớp 9 và lớp 6 được thay bằng module rỗng (trang lớp 8 không mang câu lớp khác).
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const T9 = path.resolve(here, '../../toan9/web/src');
const T6 = path.resolve(here, '../../toan6/web/src');
// module rỗng: giữ tên export để module dùng nó vẫn chạy
const STUB = new Map([
  [path.join(T9, 'bank.js'), '{}'],
  [path.join(T9, 'trinhbay.js'), '{}'],
  [path.join(T6, 'bank6data.js'), '{ BANK6: {}, SLOTS6: [], LOAI6: {}, MANH6: {} }'],
]);
const ENTRY = path.join(here, 'src/main8.js');

// thứ tự module: phụ thuộc trước
const order = [];
const names = new Map();
function visit(file) {
  if (names.has(file)) return;
  names.set(file, '__m' + names.size);
  if (!STUB.has(file)) {
    const src = fs.readFileSync(file, 'utf8');
    for (const m of src.matchAll(/^import\s*\{[^}]+\}\s*from\s*'([^']+)';?/gm))
      visit(path.resolve(path.dirname(file), m[1]));
  }
  order.push(file);
}
visit(ENTRY);
let js = '';
for (const file of order) {
  const id = names.get(file);
  if (STUB.has(file)) {
    js += `const ${id} = ${STUB.get(file)};\n`;
    continue;
  }
  let src = fs.readFileSync(file, 'utf8');
  const exp = [];
  src = src.replace(/^import\s*\{([^}]+)\}\s*from\s*'([^']+)';?/gm, (_, list, from) => {
    const dep = names.get(path.resolve(path.dirname(file), from));
    return `const {${list.replace(/\s+as\s+/g, ': ')}} = ${dep};`;
  });
  src = src.replace(/^export\s+\{([^}]+)\};?/gm, (_, list) => {
    list
      .split(',')
      .map((z) => z.trim())
      .filter(Boolean)
      .forEach((z) => exp.push(z));
    return '';
  });
  src = src.replace(/^export\s+(const|let|function|class)\s+([A-Za-z_$][\w$]*)/gm, (_, kw, nm) => {
    exp.push(nm);
    return `${kw} ${nm}`;
  });
  if (/^\s*(import|export)\b/m.test(src)) throw new Error('import/export chưa xử lý trong ' + file);
  js += `const ${id} = (() => {\n${src}\nreturn { ${exp.join(', ')} };\n})();\n`;
}
const css =
  fs.readFileSync(path.join(T9, 'style.css'), 'utf8') +
  '\n' +
  fs.readFileSync(path.join(T6, 'style6.css'), 'utf8') +
  '\n' +
  fs.readFileSync(path.join(here, 'src/style8.css'), 'utf8');
const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bài chẩn đoán · Toán 8</title>
<meta name="claude:search" content="Bài chẩn đoán dò gốc Toán 8 học kỳ I (sách Kết nối tri thức) cho học sinh đăng nhập bằng mã: đi từ phần cơ bản lên, mỗi phần 1–2 câu ngắn, dò xuống kiến thức nền lớp 7 khi cần; cuối bài có báo cáo phần nào chắc, phần nào cần ôn.">
<style>${css}</style></head>
<body><main id="app"></main><script>{${js}}</script></body></html>`;
fs.mkdirSync(path.join(here, 'dist'), { recursive: true });
fs.writeFileSync(path.join(here, 'dist/toan8.html'), html);
console.log('dist/toan8.html', Math.round(html.length / 1024), 'KB', '·', order.length, 'module');
