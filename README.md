# Ôn luyện Toán 7 · gói chuyển sang Claude Code

## Có gì trong gói
| File | Để làm gì |
| --- | --- |
| `CLAUDE.md` | Luật làm việc cho Claude Code (đặt ở gốc repo) |
| `docs/CONTEXT.md` | Bối cảnh sản phẩm: học sinh, nguyên tắc câu hỏi, bài hình dẫn, trò chơi, dữ liệu cần ghi, quan hệ với web Anh 6 |
| `docs/TECH_PLAN.md` | Đặc tả production: kiến trúc, engine, database, API, danh mục sự kiện, chuyển dữ liệu, kiểm thử, vận hành, 8 mốc |
| `docs/PROMPTS.md` | Câu lệnh dán vào Claude Code cho từng mốc |
| `legacy/toan7/index.html` | Bản đang chạy (đối chiếu từng chi tiết) |
| `legacy/toan7/src/` | Mã nguồn từng phần + `build.py` |
| `legacy/toan7/chi.html`, `dung-thu.html` | Trang chị xem, bản chơi thử |
| `legacy/toan7/supabase/schema.sql`, `DEPLOY-P05.md` | Database và cách triển khai hiện tại |
| `legacy/toan7/tests/make-golden.mjs`, `golden-legacy.json` | Dữ liệu đối chiếu sinh từ bản đang chạy (cùng seed → cùng câu hỏi, cùng kết quả chấm) |

## Chị chuẩn bị trước (khoảng 15 phút)
1. Repo GitHub private riêng cho Toán (D-023: không chung với Anh 6).
2. Quyền cho Claude Code:
   - push lên repo;
   - Supabase: project riêng cho Toán; chạy `supabase login` rồi đưa project ref để `supabase link`. Mọi thao tác database đi bằng CLI, không dùng SQL Editor;
   - Vercel: import repo.
3. Chốt 3 việc ở §12 của TECH_PLAN: tên miền, Supabase Pro, cách giới hạn số lần gửi dữ liệu.

## Bắt đầu
Mở Claude Code ở gốc repo → dán "Phiên 0" trong `docs/PROMPTS.md`. Phiên 0 chỉ đọc và lập kế hoạch, chưa viết code: chị đọc báo cáo của nó trước khi cho làm M0.
