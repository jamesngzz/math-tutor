import toan9App from '@/generated/toan9-app-html';

export const dynamic = 'force-static';

/**
 * Web ôn thi HK1 Toán 9. Tách hẳn khỏi web Toán 7: em đăng nhập bằng mã T9-… (cookie riêng `t9sid`),
 * trang chỉ gọi /api/t9/*. Web Toán 7 không có nút hay link nào tới đây và ngược lại.
 */
export function GET() {
  return new Response(toan9App, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
