// Gộp web Toán 6 thành một trang HTML chạy độc lập (không cần thư viện ngoài): dist/toan6.html (/toan6).
// Module của web Toán 9 được import lại bằng đường dẫn tương đối (không sửa hành vi của Toán 9). Hai module của
// Toán 9 chỉ diag.js import mà web Toán 6 không dùng (ngân hàng câu lớp 9, máy sinh lời giải lớp 9) được thay bằng
// module rỗng, để trang lớp 6 không mang theo câu hỏi lớp 9.
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const T9 = path.resolve(here, '../../toan9/web/src');
const STUB = new Set([path.join(T9, 'bank.js'), path.join(T9, 'trinhbay.js')]);
const ENTRY = path.join(here, 'src/main6.js');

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
    js += `const ${id} = {};\n`;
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
  fs.readFileSync(path.join(here, 'src/style6.css'), 'utf8');
const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bài chẩn đoán · Toán 6</title>
<meta name="claude:search" content="Bài chẩn đoán Toán 6 học kỳ I (sách Kết nối tri thức) cho học sinh đăng nhập bằng mã: câu kiến thức từng mảnh, bốn bài kiểu đề Hà Nội, câu tìm lỗi trình bày; cuối bài có báo cáo mảnh nào chắc, mảnh nào hổng.">
<style>${css}</style></head>
<body><main id="app"></main><script>{${js}}</script></body></html>`;
fs.mkdirSync(path.join(here, 'dist'), { recursive: true });
fs.writeFileSync(path.join(here, 'dist/toan6.html'), html);
console.log('dist/toan6.html', Math.round(html.length / 1024), 'KB', '·', order.length, 'module');
