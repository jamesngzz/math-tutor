import toan8App from '@/generated/toan8-app-html';

export const dynamic = 'force-static';

/**
 * Web Toán 8 (bài chẩn đoán dò gốc HK1). Tách hẳn khỏi web lớp khác: em đăng nhập bằng mã T8-… (cookie riêng
 * `t8sid`), trang chỉ gọi /api/t8/*. Không có nút hay link nào tới các web khác và ngược lại.
 */
export function GET() {
  return new Response(toan8App, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
