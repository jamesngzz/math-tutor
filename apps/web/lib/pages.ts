const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Trang báo ngắn (không có dữ liệu em), cùng tông màu sân cỏ với legacy. */
export function notice(title: string, body: string, status = 200): Response {
  const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} · Toán 7</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(160deg,#0b2617,#124d2c);font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;color:#14261d}.c{background:#fff;border-radius:16px;padding:28px 32px;max-width:440px;margin:16px;border-bottom:4px solid #f2a900}h1{font-size:20px;margin:0 0 8px}p{margin:0;color:#5d6d66}</style></head>
<body><div class="c"><h1>${esc(title)}</h1><p>${esc(body)}</p></div></body></html>`;
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
