# Bài chẩn đoán Toán 6 HK1 (Hà Nội) · hướng dẫn chung cho người soạn

Mục tiêu đợt này: soạn **bài chẩn đoán** (chưa làm ngân hàng tự luyện) để chị Nam comment.
Mỗi câu **lấy từ một câu thật trong đề Hà Nội** rồi **thiết kế lại cho làm trên máy tính** (khác làm trên giấy).
KHÔNG dùng thuật toán thay số để tạo câu.

## Đọc trước
- `toan6/research/KIEN-THUC-HK1.md` + `manh.json`: 30 mảnh (N1–N5, C1–C7, Z1–Z9, H1–H5, D1–D3, T1), lỗi hay gặp, cách đo trên máy.
- `toan6/research/de.json`: 37 đề cuối HK1/giữa HK1/khảo sát Toán 6 Hà Nội, có trích nguyên văn từng câu (+ `DE-HK1-HANOI.md` nếu đã có: bảng đếm dạng, cấu trúc dự đoán).
- Bài học từ lớp 9: `toan9/review/THIET-KE-LAI-CHAN-DOAN.md` (6 kiểu hỏng H1–H6, nguyên tắc), `toan9/bank/chandoan/BRIEF.md` (định dạng JSON, cách ghi nguồn).
- `CLAUDE.md`: luật A10 (một câu đo một thành phần; giao diện không gợi ý cấu trúc đáp án; lựa chọn không chứa chữ nhắc bài), D-001, D-014, xưng hô chị/em, câu hỏi KHÔNG xưng hô (viết như đề thi).
- Chị đã chốt mặc định (có thể đổi khi comment): sách **Kết nối tri thức**; **có** đo đối xứng (D1, D2) trong chẩn đoán, D3 để tự luyện; bài nâng cao 0,5 điểm chỉ để tự luyện.

## Khung bài chẩn đoán (~40 phút)
- **Phần 1 · Kiến thức**: câu ngắn, mỗi câu một mảnh. Sai câu đầu thì hỏi thêm một câu cùng mảnh khác dạng (nên mỗi vị trí cần 3–4 câu khác nhau thật).
- **Phần 2 · Bài kiểu đề**: theo khung tự luận Hà Nội (tính hợp lí; tìm x; bài thực tế BC/ƯC; bài hình thực tế chu vi/diện tích/chi phí). Đề đưa nguyên, mỗi ý hỏi kết quả cuối; tách bước nếu cần để biết sai ở đâu.
- **Phần 3 · Tìm lỗi trình bày**: lời giải học sinh có đúng một lỗi (hoặc đủ điểm), em chọn dòng sai và loại lỗi.

## Thiết kế lại cho máy tính (BẮT BUỘC ghi cho mỗi câu)
Trên giấy em viết tự do; trên máy em chỉ gõ được kết quả hoặc chọn. Với mỗi câu ghi `ban_giay` (câu gốc làm trên giấy hỏi gì) và `tren_may` (đã đổi gì, vì sao). Các kiểu hỏng riêng của máy phải chặn:
- **Lộ dạng đáp án**: không cho ô theo số nghiệm; câu trắc nghiệm gốc 4 lựa chọn dễ đoán (25%) → đổi sang gõ đáp số khi được, hoặc thêm lựa chọn bẫy đúng lỗi hay gặp.
- **Bấm máy tính ra ngay**: câu "tính hợp lí" trên giấy chấm cách làm; trên máy chỉ có đáp số → máy tính cầm tay làm hộ. Đổi cách hỏi để đo cách làm (ví dụ: hỏi biểu thức sau bước nhóm/đặt thừa số chung, hỏi số hạng nào ghép với nhau, sắp xếp các bước), hoặc ghi rõ "câu này chỉ đo ra đúng kết quả".
- **Chấm oan do cách gõ**: số âm (−3 / -3), tập hợp ({1; 2; 3} / 1; 2; 3), lũy thừa (2^5 / 2⁵ / 32), đơn vị (m, m², đồng), dấu chấm nghìn (1.200.000). Ghi `chap_nhan` đủ.
- **Phần vẽ / trình bày** (H3, D3, T1, lập luận ƯCLN/BCNN): đổi sang chọn hình, bấm chọn trên hình (trục/tâm đối xứng, đỉnh), sắp xếp bước, tìm lỗi trình bày.

## Kiểu ý (`kieu`) dùng được
- `ans`: ô trả lời chung (một số, nhiều số cách nhau `;`, tập hợp, cặp) — như lớp 9.
- `choice`: chọn một (ghi `phuong_an`); `multi`: chọn nhiều (ghi `phuong_an`, `dap_an` là mảng).
- `two`: hai ô số có nhãn (`nhan_o`).
- `order`: sắp xếp các dòng/bước (`dong` là các mục, `dap_an` là thứ tự đúng; ghi các thứ tự cũng chấp nhận).
- `pick`: bấm chọn trên hình (`hinh` có các phần tử có nhãn; `phuong_an` là các nhãn bấm được; `dap_an` mảng nhãn đúng). Ví dụ chọn các đường là trục đối xứng.
- `tb` (Phần 3): `dong`, `dong_loi`, `loai` (bảng 6 loại lỗi như lớp 9, đổi cho lớp 6 nếu cần — ghi trong .md), `sua`, `vi_sao`.
Hình theo khuôn `toan9/bank/chandoan/HINH.md` (toạ độ, nhãn chỉ ghi dữ kiện đề cho, không lộ đáp án).

## Định dạng JSON
Giống `toan9/bank/chandoan/BRIEF.md` (`cau[]` với `id`, `vi_tri` dạng `KC:<mảnh>` / `BAI:<tên>` / `TB:<loại>`, `dang`, `nguon` (đề, năm học, câu, url, `nguyen_van`, `do_tin_cay`), `quan_he`, `da_doi`, `de_bai`, `hinh`, `y[]` (`nhan`, `hoi`, `kieu`, `dap_an`, `chap_nhan`, `phuong_an`, `loi_giai`, `dap_an_sai[{dap_an, ma, lo_hong}]`, `manh`), `kieu_hong`, `phut`, `kiem_tra`) **cộng thêm** `ban_giay`, `tren_may`.

## Kiểm tra trước khi nộp
- Tự giải lại từng ý độc lập bằng script trong /tmp (python/node), ghi vào `kiem_tra`.
- Đáp án sai mỗi cái ứng với đúng một lỗ hổng, không trùng đáp án đúng, không trùng nhau.
- Không sửa file ngoài phần của mình; không commit.
- Nộp `toan6/bank/chandoan/<nhom>.json` + `<nhom>.md` (vị trí đề xuất cho bài chẩn đoán, vì sao chọn mảnh này, nguồn đã đọc, đổi gì cho máy, vấn đề mở).
