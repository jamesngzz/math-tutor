import toan9Html from '@/generated/toan9-diag-html';

export const dynamic = 'force-static';

/**
 * Bài chẩn đoán Toán 9 HK1 (MVP). Tách hẳn khỏi web Toán 7: không có nút hay link nào từ trang
 * Toán 7 tới đây và ngược lại; không cần đăng nhập, không gọi /api, không ghi vào database Toán 7.
 * Tiến độ lưu trong trình duyệt của em (khoá 't9diag'), kết quả em gửi chị bằng mã sao chép.
 */
export function GET() {
  return new Response(toan9Html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
