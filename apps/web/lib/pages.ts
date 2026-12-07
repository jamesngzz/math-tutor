const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const head = (title: string) =>
  `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} · Toán 7</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(160deg,#0b2617,#124d2c);font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;color:#14261d}.c{background:#fff;border-radius:16px;padding:28px 32px;max-width:440px;width:100%;margin:16px;border-bottom:4px solid #f2a900;box-sizing:border-box}h1{font-size:20px;margin:0 0 8px}p{margin:0;color:#5d6d66}label{display:block;font-weight:600;margin:14px 0 4px}input{font:inherit;width:100%;box-sizing:border-box;padding:10px 12px;border:1.5px solid #d6e1d9;border-radius:10px}input:focus{outline:2px solid #13753f;border-color:#13753f}button{font:inherit;font-weight:700;margin-top:18px;width:100%;padding:11px;border:0;border-radius:10px;background:#13753f;color:#fff;cursor:pointer}button:disabled{opacity:.6}.err{color:#d64533;margin-top:10px;min-height:1.6em}</style></head>`;

/** Trang báo ngắn (không có dữ liệu em), cùng tông màu sân cỏ với legacy. */
export function notice(title: string, body: string, status = 200): Response {
  const html = `${head(title)}
<body><div class="c"><h1>${esc(title)}</h1><p>${esc(body)}</p></div></body></html>`;
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

/** Em đăng nhập: mã + mật khẩu chị đưa. Giữ ?bt= (bài về nhà) sau khi vào. */
export function loginPage(status = 200): Response {
  const html = `${head('Đăng nhập')}
<body><form class="c" id="f"><h1>Toán 7 · Ôn học kỳ I</h1><p>Em nhập mã và mật khẩu chị đưa nhé.</p>
<label for="code">Mã của em</label><input id="code" name="code" autocomplete="username" autocapitalize="characters" placeholder="Ví dụ T7-01" required>
<label for="pw">Mật khẩu</label><input id="pw" name="password" type="password" autocomplete="current-password" inputmode="numeric" required>
<button id="go">Vào học</button><p class="err" id="err" role="alert"></p></form>
<script>
const f=document.getElementById('f'),err=document.getElementById('err'),go=document.getElementById('go');
document.getElementById('code').focus();
f.onsubmit=async e=>{e.preventDefault();go.disabled=true;err.textContent='';
 try{const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:f.code.value.trim(),password:f.password.value})});
  if(r.ok){location.replace('/'+location.search);return}
  let m='Chưa vào được, thử lại nhé';try{m=(await r.json()).error.message}catch(_){}
  if(r.status===400)m='Mã hoặc mật khẩu chưa đúng';err.textContent=m}
 catch(_){err.textContent='Mất mạng rồi, kiểm tra wifi nhé'}finally{go.disabled=false}};
</script></body></html>`;
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
