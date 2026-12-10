// Gộp các module thành một file HTML chạy độc lập: toan9/web/dist/chan-doan-toan9.html
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const mods = [
  ['core', '../generators/core.js'],
  ['gen9', '../generators/gen9.js'],
  ['extra', 'src/extra.js'],
  ['ans', 'src/ans.js'],
  ['expr', 'src/expr.js'],
  ['bai', 'src/bai.js'],
  ['trinhbay', 'src/trinhbay.js'],
  ['app', 'src/app.js'],
];
const byFile = Object.fromEntries(mods.map(([n, r]) => [path.basename(r), n]));
let js = '';
for (const [name, rel] of mods) {
  let src = fs.readFileSync(path.join(here, rel), 'utf8');
  const names = [];
  src = src.replace(
    /^import\s*\{([^}]+)\}\s*from\s*'([^']+)';?/gm,
    (_, list, from) => `const {${list}} = __m_${byFile[path.basename(from)]};`,
  );
  src = src.replace(/^export\s+(const|let|function|class)\s+([A-Za-z_$][\w$]*)/gm, (_, kw, id) => {
    names.push(id);
    return `${kw} ${id}`;
  });
  if (/^\s*(import|export)\b/m.test(src)) throw new Error('import/export chưa xử lý trong ' + rel);
  js += `const __m_${name} = (() => {\n${src}\nreturn { ${names.join(', ')} };\n})();\n`;
}
const css = fs.readFileSync(path.join(here, 'src/style.css'), 'utf8');
const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bài chẩn đoán Toán 9 HK1</title>
<meta name="claude:search" content="Bài kiểm tra chẩn đoán Toán 9 học kỳ I (sách Kết nối tri thức) cho học sinh tự làm trên web. Gồm câu kiến thức từng mảnh, năm bài kiểu đề Hà Nội làm từng bước có điểm, và câu nhận ra lỗi trình bày; cuối bài có báo cáo mảnh nào chắc, mảnh nào hổng."><style>${css}</style></head>
<body><main id="app"></main><script>${js}</script></body></html>`;
fs.mkdirSync(path.join(here, 'dist'), { recursive: true });
fs.writeFileSync(path.join(here, 'dist/chan-doan-toan9.html'), html);
console.log('dist/chan-doan-toan9.html', Math.round(html.length / 1024), 'KB');
