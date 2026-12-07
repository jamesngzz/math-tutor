# Đưa web Toán 7 lên mạng, lưu dữ liệu thời gian thực (bản 2, 07/12/2026)

## Kiến trúc
```
Máy em (trình duyệt)                 Vercel (web tĩnh)              Supabase (Postgres + Auth)
index.html  ──mở link riêng ?t=──▶   index.html, chi.html   
  │ mỗi lần bấm Kiểm tra, quay thẻ, tạm dừng... → hàng chờ trên máy
  └── 2 giây sau gửi ─────────────────────────────────────────▶  hàm log_events (kiểm tra token)
                                                                  → bảng events (mỗi sự kiện 1 dòng)
      15 giây/lần, khi đóng trang ────────────────────────────▶  hàm save_state → bảng snapshots
chi.html (chị đăng nhập email) ◀── đọc 10 giây/lần ─────────── bảng students, events, v_answers, v_activity
```
- Mất mạng thì sự kiện nằm chờ trên máy em, có mạng lại thì tự gửi. Mỗi sự kiện có mã riêng nên gửi lại cũng không bị lưu trùng.
- Web của em chỉ gọi được 3 hàm, phải kèm token của em. Không đọc được dữ liệu của ai, kể cả của chính mình.
- Chị đăng nhập ở `chi.html`. Chỉ email có trong bảng `teachers` mới đọc được dữ liệu.

## Thư mục
- `web/index.html`: web cho em. `web/chi.html`: trang chị xem. `web/dung-thu.html`: bản chơi thử, không gửi dữ liệu.
- `supabase/schema.sql`: tạo bảng, hàm, quyền. Chạy lại nhiều lần cũng không sao.
- `src/`: mã nguồn từng phần. `python3 build.py` gộp lại; nếu có `config.json` ({"SUPA_URL":"…","SUPA_KEY":"…"}) thì tự điền vào cả hai trang.

## Các bước (khoảng 40 phút, làm một lần)
### Bước 1. Supabase (15 phút)
1. supabase.com → đăng nhập → New project. Region: Southeast Asia (Singapore). Lưu mật khẩu database ở chỗ an toàn.
2. SQL Editor → New query → dán `supabase/schema.sql`. Sửa dòng `EMAIL_CUA_CHI@example.com` thành email chị → Run.
3. Authentication → Users → Add user → Create new user: email đó + mật khẩu, tích "Auto Confirm User".
4. Project Settings → API (hoặc Data API): copy **Project URL** và khoá **anon / publishable**. Không dùng khoá `service_role` trong web.

### Bước 2. Điền cấu hình (5 phút)
Trong `web/index.html` và `web/chi.html`, tìm dòng `const CONFIG={SUPA_URL:'',SUPA_KEY:''};` và điền URL, khoá anon vào giữa hai dấu nháy.
(Hoặc gửi URL và khoá anon cho Claude để điền và đóng gói lại. Khoá anon được phép công khai; không gửi mật khẩu.)

### Bước 3. Đưa lên Vercel (10 phút)
- Cách nhanh: cài Node, chạy `npx vercel` trong thư mục `web/`, đăng nhập, chọn mặc định, rồi `npx vercel --prod`.
- Cách không cần lệnh: tạo repo GitHub chứa thư mục `web/` → vercel.com → Add New → Project → Import repo → Framework: Other → Deploy.
- Hoặc Netlify Drop: kéo thư mục `web/` vào app.netlify.com/drop.
Kết quả: `https://<tên>.vercel.app/` (web em) và `https://<tên>.vercel.app/chi.html` (trang chị).

### Bước 4. Kiểm tra trước khi gửi em (10 phút)
1. Mở `/chi.html`, đăng nhập. Tạo học sinh thử `TEST`, copy link của em.
2. Mở link đó trong cửa sổ ẩn danh, làm 3 câu, bấm Tạm dừng, quay 1 thẻ.
3. Quay lại `chi.html`: trong khoảng 15 giây, cột "Đang diễn ra" phải hiện "mở web", "trả lời", "tạm dừng"; tab "Từng câu" có 3 dòng. Chấm cạnh tên trên web em màu xanh nghĩa là đã lưu lên máy chủ.
4. Mở cùng link ở trình duyệt khác: phải thấy tên và tiến độ cũ (lấy lại từ máy chủ).
5. Tắt học sinh thử: SQL Editor → `update students set active=false where code='TEST';`

### Bước 5. Gửi em
Chọn T7-01 trong `chi.html` → copy link (tích bài về nhà nếu cần) → gửi Zalo. Không đăng link công khai: ai có link là làm được bằng tên em.

## Vận hành
- **Gói miễn phí của Supabase:** 500 MB database (đủ hàng triệu sự kiện), không có backup tự động, và **project tạm dừng nếu 7 ngày không có hoạt động** (vào dashboard bấm Resume để chạy lại, dữ liệu còn nguyên). Nghỉ Tết dài thì nhớ mở web một lần mỗi tuần, hoặc lên gói Pro (25 USD/tháng, có backup hằng ngày).
- **Backup:** mỗi tuần, ở chi.html tải CSV từng em, hoặc Table Editor → events → Export CSV.
- **Lộ link:** `update students set active=false where code='T7-01';` rồi tạo mã mới cho em (ví dụ `T7-01b`) trong chi.html và gửi link mới.
- **Thêm em:** tạo trong chi.html. Mỗi em một mã, không dùng tên thật.
- **Đổi danh sách quà, mục tiêu 85:** sửa `src/game.js` (GAME.GIFTS, GAME.GOAL), chạy `build.py`, đưa lại `web/` lên Vercel.

## Vì sao Supabase + Vercel, không phải Railway
- Supabase có sẵn Postgres, đăng nhập, quyền theo dòng (RLS) và API, nên không phải viết máy chủ riêng; miễn phí ở quy mô này.
- Railway hợp khi cần chạy một máy chủ Node/Python riêng (ví dụ chấm bằng AI phía máy chủ). Khi đó vẫn giữ Supabase làm database, Railway chỉ chạy phần API thêm.

## Bước sau thi (P1, T-015)
Chuyển giao diện sang Next.js trên Vercel, **giữ nguyên database này**:
1. Port engine (phân số, giải từng bước, chấm hình, trò chơi) sang TypeScript, có unit test.
2. Thêm `teacher_id` vào `students` để nhiều giáo viên dùng chung mà không thấy học sinh của nhau.
3. Trang chị dùng Supabase Realtime thay cho đọc 10 giây/lần; thêm báo cáo tuần cho phụ huynh.
4. Nội dung câu hỏi, quà, thẻ cầu thủ chuyển vào database để sửa trên trang chị.
