# Toán 8 HK1 · quyết định của founder

File comment gốc (`toan8/review/data/comments.json`) không đưa lên git. Không có dữ liệu học sinh.

## G0 · Chốt phạm vi (16/12/2026)
| Quyết định | Ngày | Ghi chú |
|---|---|---|
| **Được dùng máy tính cầm tay** | 16/12 | Khác lớp 6. Câu nào máy tính làm hộ thì đổi cách hỏi (hỏi biểu thức, bước) hoặc ghi rõ "chỉ đo ra đúng kết quả" |
| Có **bài chẩn đoán độc lập** (như `/toan9/chan-doan`) để nối sang **tự luyện theo dạng lỗ hổng** của em | 16/12 | |
| **Làm bài chẩn đoán trước**, kiểm cấu trúc kiến thức gốc đủ và đúng, rồi mới làm ngân hàng câu diện rộng (tự luyện) | 16/12 | |
| Mã em, tài khoản: **để sau** | 16/12 | Mặc định `T8-…` |
| **Thứ tự cứng:** founder duyệt xong bài chẩn đoán lớp 8 rồi mới làm đề luyện, tự luyện, ngân hàng câu diện rộng | 16/12 17h | Founder chỉ duyệt lớp 8; lớp 6 tech tự kiểm |
| Bộ sách: **Kết nối tri thức** | 16/12 | Phạm vi HK1: đa thức, hằng đẳng thức, phân tích nhân tử, tứ giác, Thalès, đường trung bình, phân giác, dữ liệu. Phân thức ở HK2 (Chương VI, tập 2) → không đưa vào chẩn đoán HK1 (đề xuất, chờ xác nhận) |
| Chấm phân tích nhân tử "chưa triệt để" (ví dụ (2x + 2)(x − 1) cho 2x² − 2) | — | Đề xuất: không tính đúng, báo "chưa phân tích triệt để". Chờ founder |
| Câu hỏi không xưng hô, viết như đề thi; giao diện xưng chị/em | (luật chung) | |
| Bài chẩn đoán đo kiến thức (mỗi câu một mảnh), không luyện dạng đề | 16/12 (luật chung, chốt ở lớp 6) | |

## Bài chẩn đoán lớp 8 · dò gốc thích ứng (16/12 21h)
Founder: bài hiện tại quá giống bài kiểm tra trên lớp; em hổng gốc chỉ "không làm được", không biết hổng ở đâu. **Mục tiêu là dò gốc.**
| Quyết định | Ghi chú |
|---|---|
| Dò **chỉ trong lớp 8** | Không hỏi nền lớp 6–7 |
| **Từ gốc lên**: hỏi mảnh gốc trước, một mảnh chỉ được hỏi khi các mảnh tiên quyết đã qua; sai thì dừng nhánh (mảnh phía trên ghi "chưa đo vì gốc hổng") | Theo `tien_quyet` trong `toan8/research/manh.json` |
| Câu ở mỗi mảnh là câu **một thao tác, mức cơ bản**; câu dạng đề chỉ hỏi khi đã qua đủ mảnh cấu thành | |
| Phần tìm lỗi trình bày: **giữ, đặt ở cuối**, chỉ hỏi loại lỗi thuộc nhánh em đã qua | |
| Tối đa **30 phút** | |

## Dò xuống nền lớp 7 + gỡ "triệt tiêu" ở em mất gốc (16/12 22h04, founder: "ok làm xong nhớ test lại với kịch bản")

Mô phỏng 7 kiểu em (toan8/web/sim-adapt.mjs) cho thấy em mất gốc làm 11 câu, đúng 1–2, bài chỉ báo "hổng D1, T2, T3, L1" và 17/22 mảnh không đo được. Founder đồng ý cả 5 hướng sửa (đổi quyết định "chỉ trong lớp 8" ở mục trên):
1. **Tầng nền (lớp 7)** dưới mảnh gốc, chỉ mở khi em hổng mảnh lớp 8 dùng nó; mỗi câu đúng một thao tác: lũy thừa cùng cơ số, nhân chia số âm/phân số, bỏ ngoặc có dấu trừ, gộp hạng tử đồng dạng, nhân một số với một tổng, bình phương một số/đơn thức; góc so le/đồng vị/kề bù, tổng ba góc tam giác, tỉ lệ thức.
2. **Câu đầu mỗi mảnh là câu dễ nhất, một thao tác**; câu ghép (D1-01, P4-07, P32-05…) xuống mức 2.
3. **Nới chặn**: mảnh chỉ cần mảnh lớp 8 nó thật sự dùng (H2, P1 không cần cả nhánh D3/D4).
4. **Câu trắc nghiệm một lựa chọn ở mức 1: đúng cả hai câu mới "qua"**; báo cáo gom mã lỗi của đáp án sai.
5. **Thêm mảnh** T1 (tổng góc tứ giác), S23 (đọc biểu đồ, xử lí số liệu một bước), D2 (đa thức: thu gọn, bậc, giá trị); bỏ TB:5 (trùng D3 với TB:4); bỏ bài TL1 khi em qua cả ba mảnh cấu thành ngay câu đầu.
