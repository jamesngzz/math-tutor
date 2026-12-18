// Gộp legacy/toan7/src thành trang học sinh cho Next.js, giống build.py nhưng:
//  - thay sync.js (P0.5, RPC + token trong URL) bằng apps/web/legacy-adapters/sync-p1.js (API + cookie);
//  - tách localStorage theo mã em (2 em dùng chung máy không lẫn dữ liệu).
// Không sửa gì trong legacy/. Kết quả: apps/web/generated/*.ts (không commit, sinh lại khi build).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = (f) => fs.readFileSync(path.join(root, 'legacy/toan7/src', f), 'utf8');
const adapter = (f) => fs.readFileSync(path.join(root, 'apps/web/legacy-adapters', f), 'utf8');

// Mã bản build ghi vào mọi sự kiện (events.app_version): giờ build (UTC) + commit nếu có.
// Trước 14/12 là hằng số cố định nên không biết sự kiện thuộc bản web nào.
function buildVersion() {
  const ts = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12);
  let sha = process.env.VERCEL_GIT_COMMIT_SHA || '';
  if (!sha) {
    try {
      sha = execSync('git rev-parse HEAD', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] })
        .toString()
        .trim();
    } catch {
      sha = '';
    }
  }
  return `toan7-${ts}${sha ? '-' + sha.slice(0, 7) : ''}`;
}
const APPV = process.env.APP_VERSION || buildVersion();

function mustReplace(s, from, to, label) {
  if (!s.includes(from))
    throw new Error(`build-legacy: không tìm thấy "${label}" trong legacy, kiểm tra lại`);
  return s.replace(from, () => to);
}

let html = src('src.html');
for (const [tag, file] of [
  ['TKBLOCK', 'tk_v1.js'],
  ['HINHBLOCK', 'hinh_v1.js'],
  ['GEOBLOCK', 'geo.js'],
  ['GUIDEBLOCK', 'guide.js'],
  ['GAMEBLOCK', 'game.js'],
]) {
  html = mustReplace(html, `/*${tag}*/`, src(file), tag);
}
html = mustReplace(
  html,
  '/*SYNCBLOCK*/',
  `const __APPV__=${JSON.stringify(APPV)};\n` +
    adapter('merge-state.js') +
    '\n' +
    adapter('sync-p1.js') +
    '\n' +
    adapter('de-items.js') +
    '\n' +
    adapter('de.js') +
    '\n' +
    adapter('dang.js') +
    '\n' +
    adapter('learn.js'),
  'SYNCBLOCK',
);
html = mustReplace(
  html,
  "const KEY=DEMO?'toan7-hk1-demo':'toan7-hk1-v2';",
  "const KEY=DEMO?'toan7-hk1-demo':'toan7-hk1-v2:'+((window.__STU&&window.__STU.code)||'');",
  'KEY',
);
// Founder (07/12): trang học sinh KHÔNG có lối vào khu "chị". Khu chị chỉ ở URL /chi (đăng nhập).
// Bản legacy có nút "Chị xem" ngay trang chính, trong đó có +1 lượt quay, làm lại chẩn đoán, xoá dữ liệu:
// bỏ nút, và vô hiệu hàm teacher() để không còn đường nào gọi tới.
html = mustReplace(html, '<button class="btn" id="tch">Chị xem</button>', '', 'nút Chị xem');
html = mustReplace(html, "$('tch').onclick=teacher;", '', 'gắn nút Chị xem');
html = mustReplace(html, 'function teacher(){', 'function teacher(){return home();', 'function teacher');
// Nút Đăng xuất ở thanh trên cùng (em đổi tài khoản / dùng máy chung). Xử lý ở sync-p1.js (logoutNow).
html = mustReplace(
  html,
  '<span class="sdot off" id="sdot" title="Chỉ lưu trên máy này"></span></div>',
  '<span class="sdot off" id="sdot" title="Chỉ lưu trên máy này"></span><button id="logout" type="button" style="font:inherit;font-size:13px;color:#fff;background:transparent;border:1px solid rgba(255,255,255,.6);border-radius:8px;padding:3px 10px;cursor:pointer">Đăng xuất</button></div>',
  'header sdot',
);
// Làm đề (đề cương 15 đề): nút ở trang chính, xử lý ở legacy-adapters/de.js
html = mustReplace(
  html,
  '<button class="btn" id="send">Gửi kết quả cho chị</button>',
  '<button class="btn gold" id="lamde">Làm đề ôn thi</button><button class="btn gold" id="lamdang">Luyện theo dạng</button><button class="btn" id="send">Gửi kết quả cho chị</button>',
  'nút Gửi kết quả',
);
html = mustReplace(
  html,
  "$('send').onclick=sendView;",
  "$('send').onclick=sendView;$('lamde').onclick=deMenu;$('lamdang').onclick=dangMenu;",
  'gắn nút Gửi kết quả',
);
// Founder (10/12): sửa nhãn nguồn bài dẫn D2. Câu "chứng minh AM ⊥ BC" là Đề 3 – Bài 4b (PDF đề cương),
// không phải Đề 2 – Bài 4b (Đề 2 Bài 4b là "AD = AE"). Phần a (△ABM = △ACM) là Đề 2 – Bài 4a.
html = mustReplace(
  html,
  "D2:{name:'Đề 2 – Bài 4b: chứng minh AM ⊥ BC'",
  "D2:{name:'Đề 3 – Bài 4b: chứng minh AM ⊥ BC'",
  'nhãn bài dẫn D2',
);
html = mustReplace(
  html,
  'const CTX_A0=`<b>Đề 2 – Bài 4:</b>',
  'const CTX_A0=`<b>Đề 2 – Bài 4a, Đề 3 – Bài 4b:</b>',
  'nhãn CTX_A0',
);
// Founder (10/12): bộ giải tìm x có thêm 2 thao tác mới cho đề cương (lớp {t:'abs'} "Bỏ dấu giá trị
// tuyệt đối", lớp {t:'exp'} "Đưa hai vế về cùng cơ số"; logic ở legacy-adapters/de.js). Ba chỗ dưới chọn chữ và
// thao tác đúng theo lớp ngoài cùng; trước đây lớp nào lạ cũng bị coi là "lấy căn".
const LAYER_TXT =
  "o.t==='neg'?'Đổi dấu hai vế':o.t==='abs'?'Bỏ dấu giá trị tuyệt đối':o.t==='exp'?'Đưa hai vế về cùng cơ số':'Lấy căn hai vế';";
html = mustReplace(
  html,
  "const right=o.t==='add'?'Chuyển số hạng sang vế phải':o.t==='mul'?`Chia hai vế cho ${fh(o.k,'dec')}`:o.t==='neg'?'Đổi dấu hai vế':'Lấy căn hai vế';",
  "const right=o.t==='add'?'Chuyển số hạng sang vế phải':o.t==='mul'?`Chia hai vế cho ${fh(o.k,'dec')}`:" +
    LAYER_TXT,
  'bước đúng (right)',
);
html = mustReplace(
  html,
  "writeResult(o.t==='add'?'move':o.t==='mul'?'div':o.t==='neg'?'neg':'sqrt',tm)",
  "writeResult(o.t==='add'?'move':o.t==='mul'?'div':o.t==='neg'?'neg':o.t==='abs'?'abs':o.t==='exp'?'base':'sqrt',tm)",
  'làm bước đúng',
);
html = mustReplace(
  html,
  "?`Chia hai vế cho ${fh(o.k,'dec')}`:o.t==='neg'?'Đổi dấu hai vế':'Lấy căn hai vế';\n",
  "?`Chia hai vế cho ${fh(o.k,'dec')}`:" + LAYER_TXT + '\n',
  'chữ bước (how)',
);
// Founder (10/12): tự luyện thích ứng (legacy-adapters/learn.js) thay luật "đúng ngay 3 câu liên tiếp" = thạo.
html = mustReplace(
  html,
  'Thạo một phần (đúng ngay 3 câu liên tiếp): +2 lượt.',
  'Thạo một phần (đúng ngay nhiều câu mới, kể cả câu dễ nhầm, và hôm sau vẫn đúng): +2 lượt. Câu không lặp lại.',
  'luật thạo ở trang chính',
);
// Founder (10/12): "Em không hiểu" khi chưa làm chỉ cho gợi ý + thẻ bài học, chưa cho lời giải (giống web Anh 6).
// Câu đó không còn tính là đúng ngay; nếu em thử mà vẫn sai thì lời giải hiện như cũ. Chỉ ở tự luyện.
html = mustReplace(
  html,
  "log({m:mode,d:it.d,id:it.id,q:strip(it.q),a:kp.raw(),ok:false,f:false,e:['?'],ms:Date.now()-t0});showSol({})};",
  "log({m:mode,d:it.d,id:it.id,q:strip(it.q),a:kp.raw(),ok:false,f:false,e:['?'],ms:Date.now()-t0});if(mode==='prac'&&typeof window.__idk==='function'){$('fb').innerHTML=fbHTML('hint',window.__idk(it));return}showSol({})};",
  'nút Em không hiểu',
);
// Chỗ để máy chủ chèn mã em (window.__STU) trước mọi script của trang.
html = mustReplace(html, '<head>', '<head>\n<!--STU-->', '<head>');

const out = path.join(root, 'apps/web/generated');
fs.mkdirSync(out, { recursive: true });
const write = (name, s) =>
  fs.writeFileSync(
    path.join(out, name),
    `// Sinh tự động bởi scripts/build-legacy.mjs. Không sửa tay.\nexport default ${JSON.stringify(s)};\n`,
  );
write('student-html.ts', html);
write('chi-html.ts', adapter('chi.html'));
write('theo-doi-html.ts', adapter('theo-doi.html'));
write('tong-hop-html.ts', adapter('tong-hop.html'));
console.log(`build-legacy: student ${(html.length / 1024).toFixed(0)} KB, ${APPV} → apps/web/generated/`);
