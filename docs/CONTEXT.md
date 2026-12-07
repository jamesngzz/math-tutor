# CONTEXT · Bối cảnh sản phẩm cho Claude Code (Toán 7)

Tóm tắt từ project "j" của founder (07/12/2026). Nguồn đầy đủ là các doc trong project; file này đủ để bạn hiểu **vì sao** sản phẩm như hiện tại, để khi tách code không làm mất ý đồ.

## 1. Ai dùng, để làm gì
- **Founder:** chị gia sư, dạy kèm Toán và Anh lớp 6–9, nhóm nhỏ. Trên giao diện gọi là "chị". Học sinh là "em".
- **Người dùng đầu tiên:** học sinh lớp 7, mã T7-01. **Không bao giờ dùng tên thật.**
  - Mạnh đại số.
  - Yếu căn bậc hai (từng viết √64 = 32).
  - Gỡ phương trình sai thứ tự (3x² − 25/3 = 0 ⇒ 3x = √(25/3)).
  - Chưa biết lập bảng thống kê.
  - Hình: biết định lý, nhưng gãy ở bài nhiều bước, hay lập luận vòng.
  - Rất thích bóng đá.
- **Mục tiêu ngắn hạn:** thi học kỳ I (khoảng 2 tuần sau 07/12). Đề toàn tự luận: tính, tìm x, thống kê, hình tam giác bằng nhau.
- **Web gồm 3 phần:**
  - **Bài kiểm tra kiến thức:** tìm chính xác chỗ hổng, không tính điểm.
  - **Tự luyện** đúng chỗ hổng, cộng bài về nhà chị giao.
  - **Trò chơi** giữ động lực.

## 2. Nguyên tắc thiết kế câu hỏi (A10, D-013, đã chốt)
1. Một câu đo một thành phần kiến thức. Câu tính to bị bỏ, vì sai thì không biết sai ở đâu.
2. Đo bằng việc làm, không bằng nhận ra.
   - Lựa chọn không chứa chữ nhắc bài. Ví dụ cũ bị loại: một lựa chọn có chữ "xen giữa".
3. Giao diện không gợi ý cấu trúc đáp án.
   - Không hiện 2 ô khi đáp án có ±. Mọi câu có nút "+ thêm giá trị".
4. Bài nhiều bước chia thành "chọn thao tác + tự viết kết quả".
   - Tìm x: 5 nút thao tác giống nhau cho mọi bài.
   - Sai bước nào thì máy hiện bước đúng để đo tiếp bước sau.
5. Mỗi lỗi quy về một nguyên nhân (mã lỗi K, HALF, H1, H2, ORD, SIGN, DIV, PM…).
6. Ngôn ngữ như trong vở. Bỏ thuật ngữ tự đặt (ví dụ cũ: "bọc/gỡ").
7. Sai lần đầu chỉ bảo "xem lại" (D-014). Bài kiểm tra không báo đúng/sai, trừ các câu hình có lời giải.
8. Ô nhập: gõ số bằng bàn phím máy tính. Chỉ có 3 nút: phân số, căn, mũ 2. Phím "/" đổi sang phân số; mũi tên lên/xuống chuyển giữa tử và mẫu.

## 3. Bài kiểm tra (thứ tự cố định, `diagPlan`)
1. **Kiến thức tính, 15 mảnh:** căn, bình phương, giá trị tuyệt đối, lũy thừa 0, hỗn số, chia, trừ số âm, thứ tự phép tính, kx² so với (kx)²…
   - Sai thì hỏi thêm 1 câu để xác nhận.
   - Kết luận mỗi mảnh: Đúng ngay / Chưa chắc / Hổng.
2. **Tìm x từng bước, 6 dạng (E1–E6).** Tách lỗi chọn bước khỏi lỗi làm bước.
3. **Thống kê, 4 câu (Q1–Q4).**
4. **Hình:**
   - **22 câu lẻ** theo bản đồ 14 mảnh kiến thức (G1–G14) × 4 bậc độ sâu.
     - Bậc 0: nhận trường hợp trên hình.
     - Bậc 1: chứng minh thẳng.
     - Bậc 2–3: phải tự suy ra dữ kiện trung gian.
   - **2 bài dẫn từng bước** (D3, D2).
   - Báo cáo tách "hổng kiến thức" khỏi "biết nhưng vướng khi nhiều bước". Đây chính là giả thuyết founder muốn kiểm.
- Thời lượng khoảng 40 phút. Có đồng hồ (chỉ chạy khi đang làm) và nút Tạm dừng. Chia nhiều lần được.

## 4. Bài hình dẫn từng bước (D-017)
Mô phỏng lời thầy dẫn: nhớ hướng → lọc hướng theo đề → gọi tên góc trên hình → truy ngược một bậc → chọn hai tam giác (đúng thứ tự đỉnh) → ráp dữ kiện kèm "lấy từ đâu" → tính → sắp lời giải xuôi.
- **Hướng chứng minh:** chọn từ **Hộp đồ nghề cố định 14 mục**, giống nhau ở mọi bài. Danh sách không đổi theo bài nên không nhắc bài.
- **Tên góc, tam giác, cặp bằng nhau:** em tự gõ. Máy chấm bằng mô hình hình (các bộ điểm thẳng hàng), chấp nhận mọi cách gọi tên của cùng một góc.
- **Thang trợ giúp 0–3:** gợi ý hướng nhìn → gợi ý cụ thể → hiện đáp án. Mức trợ giúp chính là số đo. "0*" nghĩa là em sai rồi tự sửa được.
- **Không dùng API AI** để chấm chữ tự do (founder chốt).

## 5. Tự luyện và bài về nhà
- **Thạo:** đúng ngay 3 câu liên tiếp.
- **Cờ báo chị:** sai 2 câu liên tiếp, hoặc em bấm "Em không hiểu".
- **Bài về nhà:** giao bằng link `&bt=EQ,GUIDE`. Mã phần: KC, EQ, TK, HINH, GUIDE.

## 6. Trò chơi "Đội hình trong mơ" (D-018)
- **Lượt quay:** mở 3 thẻ cầu thủ, em chọn 1 hoặc bỏ qua, xếp vào sơ đồ 4-3-3.
- **Chỉ số đội:** trung bình 11 người, cộng tối đa +2 cho nhóm 3 cầu thủ cùng quốc gia.
- **Đạt ≥ 90:** em được chọn 1 quà bóng đá thật, hoặc món em tự ghi trong ô mong muốn.
- **Tỉ lệ ra thẻ:** Đồng 50 / Bạc 32 / Vàng 16 / Huyền thoại 2 (%). Cần khoảng 53 lượt để đạt 90.
- **Bảng thưởng:** `docs/TECH_PLAN.md` §6.4.
  - Bài kiểm tra chỉ thưởng theo số câu đã làm (D-001: chống đoán mò, chép bài).
  - Tự luyện tối đa 6 lượt/ngày.
- **Thẻ cầu thủ:** 150 cầu thủ, chỉ số tự đặt. Avatar là tranh minh hoạ vẽ bằng SVG. Không ảnh thật, không logo, không tên câu lạc bộ.
- **Điểm chạm nhắc em:**
  - nhắc khi định rời bài ("còn k câu nữa là có lượt quay");
  - bảng tin ở trang chính;
  - chuỗi 3 ngày liên tiếp có làm bài: +1 lượt;
  - tự luyện đúng thì hiện "Vào! Đúng rồi."

## 7. Hành trình và giao diện
- **Thứ tự màn:** chào → giới thiệu 4 trang (mục đích; luật làm bài: không máy tính cầm tay, không mở vở; luật chơi; cách nhận lượt) → trang chính dạng dashboard → làm bài (câu hỏi bên trái, bảng điện tử bên phải) → kết quả có nút "luyện ngay".
- **Laptop là thiết bị chính.** Chủ đề sân bóng: xanh cỏ, vàng, bảng điện tử.

## 8. Dữ liệu
- **Founder cần xem lại được toàn bộ quá trình làm bài**, không chỉ kết quả:
  - từng câu trả lời, đúng/sai, mã lỗi, thời gian (đã trừ lúc tạm dừng);
  - từng cú bấm, từng câu hiện ra lúc nào;
  - tạm dừng bao lâu, rời tab bao lâu, ngồi im bao lâu;
  - các thao tác trong trò chơi.
- Danh mục sự kiện hiện có: `legacy/toan7/src/sync.js` và mục 6 của `toan7-hanh-trinh-tro-choi-du-lieu.md`. P1 giữ và mở rộng (TECH_PLAN §7).
- **Dữ liệu trẻ em:** chỉ mã. Không gửi câu trả lời của em sang dịch vụ bên ngoài (Sentry…).

## 9. Web Anh 6: tách hẳn (D-023, 07/12/2026, thay D-021)
- Lớp Anh 6 (4 em, mã A6-01…04) có web riêng, gamification bằng **sao của lớp**, làm song song ở repo khác.
- Founder chốt: **Toán và Anh 6 dùng hai project Supabase khác nhau, hai repo khác nhau, không dùng chung bảng hay biến môi trường.** Lý do: hai bên chạy song song, tránh đụng migration và tránh phải chờ nhau.
- Hệ quả: P1 Toán thiết kế schema theo đúng TECH_PLAN §4, không cần cột `app`, không cần khớp bảng của Anh 6. Muốn xem tổng hợp hai môn thì làm sau, ở tầng báo cáo.
- Toàn bộ database làm bằng Supabase CLI (migration, test, push), không dùng SQL Editor.

## 10. Quyết định liên quan (mã trong `decisions.md` của project)
| Mã | Nội dung |
| --- | --- |
| D-001 | Không thi đua trong bài kiểm tra |
| D-011 | Web học sinh không chạy trên artifact |
| D-013 | Nguyên tắc câu hỏi A10 |
| D-014 | Sai lần đầu chỉ bảo "xem lại" |
| D-017 | Bài hình dẫn |
| D-018 | Trò chơi, mục tiêu 90 |
| D-019 | P0.5 dùng Supabase |
| ~~D-021~~ | ~~Database chung với Anh 6~~ (bị thay bởi D-023) |
| D-023 | Toán tách hẳn: repo riêng, project Supabase riêng, chỉ dùng CLI |
| D-022 | Kiến trúc P1 |
