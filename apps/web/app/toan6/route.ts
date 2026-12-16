import toan6App from '@/generated/toan6-app-html';

export const dynamic = 'force-static';

/**
 * Web Toán 6 (bài chẩn đoán HK1). Tách hẳn khỏi web Toán 7 và Toán 9: em đăng nhập bằng mã T6-… (cookie riêng
 * `t6sid`), trang chỉ gọi /api/t6/*. Không có nút hay link nào tới các web khác và ngược lại.
 */
export function GET() {
  return new Response(toan6App, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
