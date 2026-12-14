// Gộp các module thành trang HTML chạy độc lập (không cần thư viện ngoài):
//   dist/chan-doan-toan9.html : bài chẩn đoán độc lập ở /toan9/chan-doan
//   dist/toan9.html           : web ôn thi Toán 9 ở /toan9 (đăng nhập, chẩn đoán, tự luyện, luyện đề)
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const M = {
  core: '../generators/core.js',
  gen9: '../generators/gen9.js',
  extra: 'src/extra.js',
  expr: 'src/expr.js',
  ans: 'src/ans.js',
  bai: 'src/bai.js',
  trinhbay: 'src/trinhbay.js',
  bankdata: 'src/bankdata.js',
  bank: 'src/bank.js',
  diag: 'src/diag.js',
  steps9: 'src/steps9.js',
  guide9data: 'src/guide9data.js',
  guide9: 'src/guide9.js',
  skills: 'src/skills.js',
  cards: 'src/cards.js',
  engine: 'src/engine.js',
  de9: 'src/de9.js',
  merge9: 'src/merge9.js',
  app: 'src/app.js',
  main: 'src/main.js',
};
const byFile = Object.fromEntries(Object.entries(M).map(([n, r]) => [path.basename(r), n]));
const ENTRIES = {
  'chan-doan-toan9.html': {
    title: 'Bài chẩn đoán Toán 9 HK1',
    search:
      'Bài kiểm tra chẩn đoán Toán 9 học kỳ I (sách Kết nối tri thức) cho học sinh tự làm trên web. Gồm câu kiến thức từng mảnh, năm bài kiểu đề Hà Nội chỉ hỏi kết quả cuối, và câu tìm lỗi trình bày; cuối bài có báo cáo mảnh nào chắc, mảnh nào hổng.',
    mods: ['core', 'expr', 'ans', 'trinhbay', 'bankdata', 'bank', 'diag', 'app'],
  },
  'toan9.html': {
    title: 'Ôn thi học kỳ I · Toán 9',
    search:
      'Web ôn thi học kỳ I Toán 9 (Kết nối tri thức) theo khung đề Hà Nội: đăng nhập bằng mã, bài chẩn đoán, tự luyện theo dạng có độ chắc và điểm dừng, luyện đề 5 câu có chấm từng ý.',
    mods: [
      'core',
      'gen9',
      'extra',
      'expr',
      'ans',
      'bai',
      'trinhbay',
      'bankdata',
      'bank',
      'diag',
      'steps9',
      'guide9data',
      'guide9',
      'skills',
      'cards',
      'engine',
      'de9',
      'merge9',
      'main',
    ],
  },
};
function bundle(mods) {
  let js = '';
  for (const name of mods) {
    let src = fs.readFileSync(path.join(here, M[name]), 'utf8');
    const names = [];
    src = src.replace(/^import\s*\{([^}]+)\}\s*from\s*'([^']+)';?/gm, (_, list, from) => {
      const dep = byFile[path.basename(from)];
      if (!mods.includes(dep)) throw new Error(`${name} cần ${dep}`);
      return `const {${list.replace(/\s+as\s+/g, ': ')}} = __m_${dep};`;
    });
    src = src.replace(/^export\s+(const|let|function|class)\s+([A-Za-z_$][\w$]*)/gm, (_, kw, id) => {
      names.push(id);
      return `${kw} ${id}`;
    });
    if (/^\s*(import|export)\b/m.test(src)) throw new Error('import/export chưa xử lý trong ' + M[name]);
    js += `const __m_${name} = (() => {\n${src}\nreturn { ${names.join(', ')} };\n})();\n`;
  }
  return js;
}
const css = fs.readFileSync(path.join(here, 'src/style.css'), 'utf8');
fs.mkdirSync(path.join(here, 'dist'), { recursive: true });
for (const [file, e] of Object.entries(ENTRIES)) {
  const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e.title}</title>
<meta name="claude:search" content="${e.search}">
<style>${css}</style></head>
<body><main id="app"></main><script>{${bundle(e.mods)}}</script></body></html>`;
  fs.writeFileSync(path.join(here, 'dist', file), html);
  console.log(`dist/${file}`, Math.round(html.length / 1024), 'KB');
}
