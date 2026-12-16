# Ôn luyện Toán · web học sinh lớp 7, 9, 6 + trang chị

Production: `hoctoansieuvui.vercel.app` — Toán 7 ở `/`, Toán 9 ở `/toan9`, Toán 6 ở `/toan6`, trang chị ở `/chi`. Push lên `main` là Vercel tự deploy.

## Tech team mới bắt đầu từ đây
| Đọc | Để làm gì |
| --- | --- |
| `CLAUDE.md` | Luật sản phẩm và kỹ thuật (áp cho mọi lớp), mục "Nhiều lớp" |
| `docs/PLAYBOOK-WEB-LOP-MOI.md` | **Làm web cho một lớp mới**: quy trình 9 giai đoạn, dùng lại module nào, bài học, checklist, mẫu giao việc |
| `toan9/review/THIET-KE-LAI-CHAN-DOAN.md` | Cách thiết kế bài chẩn đoán từ đề thật, 6 kiểu hỏng của bài test |
| `toan6/research/`, `toan6/bank/chandoan/`, `toan6/review/QUYET-DINH.md` | Mẫu đầy đủ một lớp: nghiên cứu → ngân hàng câu → quyết định founder |
| `docs/DEPLOY.md`, `docs/BACKUP.md`, `docs/DATA.md` | Triển khai, sao lưu, dữ liệu |

Công cụ: `scripts/bank-blind-export.mjs` + `scripts/bank-blind-compare.mjs` (kiểm tra chéo bằng giải mù), `scripts/create-student.mjs` (tạo mã em bằng dòng lệnh), `node toan9/review/server.mjs` (bảng duyệt câu). Khoá và quyền Vercel/Supabase: xin founder, không có trong repo (`apps/web/.env.example` là mẫu).

---

# Lịch sử: gói chuyển Toán 7 sang Claude Code (07/12/2026)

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
