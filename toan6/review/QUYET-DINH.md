# Toán 6 HK1 · quyết định của founder (tổng hợp 16/12/2026)

File comment gốc (`toan6/review/data/comments.json`) không đưa lên git. File này ghi lại các quyết định để team sau dùng.
Không có dữ liệu học sinh.

## 1. Phạm vi và nguyên tắc
| Quyết định | Ngày | Ghi chú |
|---|---|---|
| Làm **cấu trúc kiến thức + bài chẩn đoán trước**; chưa làm ngân hàng tự luyện | 15/12 | Ngân hàng tự luyện phụ thuộc cấu trúc đề dự đoán (đề HK1 2026–2027 chưa thi) |
| **Không để máy sinh câu**: tìm câu đề thật, thiết kế lại cho làm trên máy (khác trên giấy) | 15/12 | Mỗi câu có `ban_giay` / `tren_may` |
| Bài chẩn đoán **đo kiến thức** (mỗi câu một mảnh), không luyện dạng câu của đề | 16/12 | Không dùng câu Đúng/Sai, trả lời ngắn kiểu đề mới |
| Giữ các dạng **chỉ có trong đề cương 2026–2027** (BCNN chu kì, lãi/lỗ, hình đối xứng trên lưới), gắn nhãn "dạng mới đề cương" | 16/12 | Chưa trường nào thi HK1 năm nay; đối chiếu lại sau ~05/01/2027 |
| **Không dùng máy tính cầm tay**: ghi ở đầu bài; giữ câu như đề thật | 16/12 | Khác lớp 9 (lớp 9 cho dùng, chỉ đo "ra đúng kết quả") |
| Mặc định sách **Kết nối tri thức**, **có** đo đối xứng | 15/12 | Founder chưa chốt bộ sách/trường; phạm vi đối xứng lệch giữa trường và bộ sách |
| Bài nâng cao 0,5 điểm: chỉ để tự luyện | 15/12 | |
| Web **bản gọn, đủ core** (đăng nhập, chẩn đoán, kết quả, đồng bộ) ở **đường dẫn riêng `/toan6`** | 16/12 | Deploy `b016492` |
| Game "Đội hình trong mơ" dùng lại lớp 7, **không lẫn dữ liệu** | 16/12 | Deploy `bf3bc55` |

## 2. Comment trên bảng duyệt và cách đã xử lý
| Vị trí | Founder viết | Đã làm |
|---|---|---|
| Z6-03, N4-03 | `<sup>` hiện thô, có thể là lỗi hiển thị | Lỗi hiển thị: thêm `rich()` (giữ số mũ, thoát thẻ khác) cho phương án, cả web lớp 9 |
| N5 | "Tìm x có nên làm giống lớp 7 đi từng bước để xem em sai chính xác ở đâu" | Mỗi câu tách 2–4 bước, mỗi bước gỡ một lớp phép tính, mỗi bước gắn lỗi hay gặp |
| C5 | Plan ahead lỗi gõ: "2,3,6,9" hay "6; 9 ; 2; 3" vẫn đúng | `ans.js` nhận danh sách bằng dấu phẩy/khoảng trắng, không theo thứ tự; "2,5" vẫn là thập phân |
| Z9 | Phần gõ chữ để chọn, chỉ cho gõ số; cần dạng câu riêng kiểm tra trình bày | Mọi ý gõ chữ → chọn (cả bài). Đo trình bày: **chưa chốt** (Phần 3 tìm lỗi hay tự luận làm vào vở) |
| H1 câu 1 | Đường chéo lục giác đều: lớp 6 không có kiến thức | Bỏ; thay câu "chọn hình là lục giác đều ghép từ tam giác đều" (KNTT Bài 18) — cần founder duyệt lại |
| H1 câu 2 | Hình rối, chữ đè | Renderer hỗ trợ `cac_hinh` (mỗi hình một ô, tên ở dưới), số đo ghi ngắn |
| H3 câu 2 | Khó hiểu, cognitive load; muốn đo vẽ hình thì tự luận | Bỏ khỏi chẩn đoán; đề xuất vẽ hình → tự luận làm vào vở |
| D2 | Tên Q trùng tâm, rối | Tên điểm giữa hình đặt lệch lên trên-phải; P, Q, R xếp thành tam giác |
| D3 | Tên hình đè vào hình | Chuyển `cac_hinh` |
| TB:1 | Hay sai thiếu đơn vị khi gọi ẩn, diversify | Loại 1 = "Gọi ẩn thiếu đơn vị hoặc điều kiện, hoặc không gọi ẩn"; 3 biến thể khác nhau; ranh giới với loại 5 (sai đơn vị ở kết quả) ghi trong `quy_uoc` |
| Các vị trí còn lại | Ổn | — |

## 3. Quyết định kỹ thuật do agent tạm chọn, chờ founder xác nhận
1. **Câu hỏi lại không tính** vào "6 câu → 1 lượt quay" (lớp 7 có tính) — để lượt quay không lộ việc em vừa sai (D-001).
2. Mảnh **D3 chỉ có 1 câu** → sai là ghi "hổng", không có câu hỏi lại.
3. Phần 2: 5/7 ý chọn chỉ chọn một lần, 2 ý còn lại được xem lại một lần (lớp 9: mọi ý chọn một lần).
4. Ô số lớp 6 chỉ có nút "Không có giá trị nào" (bỏ "Không xác định").
5. Z5-02: phương án đổi chỗ số hạng kèm dấu được tính đúng.

## 3b. Vòng giải mù 16/12 chiều (`toan6/review/GIAI-MU-2026-12-16.md`)
| Mục | Founder chốt (16/12) |
|---|---|
| TB1-01, TB1-03 (lỗi dòng gọi ẩn có thể quá nhẹ) | Giữ nguyên |
| Z6-03 (lũy thừa cơ số âm, chỉ 1 đề thật) | Giữ nguyên |
| B4-06 (đếm cọc rào khép kín, chỉ 1 đề thật) | Chuyển sang tự luyện, bỏ khỏi bài chẩn đoán |
| Các lỗi thiết kế còn lại (phương án đoán được, lặp, chữ mơ hồ) | Sửa theo quy trình giải mù, chị duyệt lại trên bảng |

## 3c. Luyện đề, tự luyện (16/12)
- Không máy tính cầm tay. Mọi câu tự luận đưa về làm được trên web (học cách lớp 7, 9); **không** làm kiểu "làm vào vở". Ý không thiết kế được cho máy thì để lại và nhắc founder (`chua_thiet_ke` trong `toan6/bank/de/*.json`).
- Có thưởng lượt quay khi làm đề (D-001: theo số ý làm nghiêm túc).
- **Có tự luyện theo dạng**: luyện những dạng em sai trong bài chẩn đoán. Đi theo cấu trúc: mảnh → dạng chuẩn (`toan6/research/dang.json`) → câu đề thật khớp dạng.

## 3d. Đề luyện sau giải mù (16/12, `toan6/review/GIAI-MU-DE-2026-12-16.md`)
| Mục | Founder chốt |
|---|---|
| D3-TN4 khung đèn (hiểu 2 cách, hình chóp cụt) | Bỏ (chuyển vào `chua_thiet_ke`) |
| Lỗi "gọi ẩn thiếu đơn vị" trong lời giải tìm lỗi | Giữ là lỗi (biểu điểm trừ 0,25) |
| Đổi số liệu so với đề thật để mỗi lỗi ra một đáp số riêng (D1-TL4, D3-TL2.1b, 2.2a, D4-Bài 4) | Đồng ý |
| Câu Đúng/Sai chùm (D1 Câu 5) | Giữ như đề thật |
| Bài nâng cao 0,5đ trong đề luyện | Giữ |
| Màn kết quả đề hiện điểm đúng ngay /10 cạnh kết quả theo mảnh | Có |

## 3e. Ai duyệt (16/12, 17h)
- Founder **chỉ duyệt lớp 8**. Lớp 6 (đề luyện + bài chẩn đoán vòng 4) do tech team **tự kiểm**: giải mù, đối chiếu tiêu chí founder đã dùng ở các vòng trước (mục 2, 3b, 3d và `toan9/review/THIET-KE-LAI-CHAN-DOAN.md`), soát từng hình. Kết quả tự kiểm ghi ở `toan6/review/TU-KIEM-2026-12-16.md`.

## 3f. Tech team tự chốt khi tự kiểm (16/12 tối, founder giao lớp 6)
| Mục | Chốt | Vì sao |
|---|---|---|
| Đề luyện trùng câu chẩn đoán (13 cặp, `TU-KIEM-2026-12-16.md` mục 1.3) | **Đổi số ở đề luyện** (`quan_he: doi-so`), giữ nguyên câu chẩn đoán | Câu chẩn đoán founder đã duyệt; em làm chẩn đoán trước, đã xem lời giải, sang đề gặp lại đúng số là đo trí nhớ (H6). Đề luyện giữ cấu trúc và lời văn đề thật, chỉ đổi số. |
| Z5-04 (tải đọc quá cao) | Bỏ khỏi chẩn đoán (`chi_tu_luyen`), Z5 còn 3 câu | Cùng kiểu comment founder H3 câu 2 (cognitive load) |
| Hàm vẽ hình đặt nhãn đè nét | Sửa renderer chung (`f2a312f`) | 14 hình cùng nguyên nhân |

## 4. Việc còn mở
- **Các câu sửa ở vòng 2–3 chưa qua giải mù lần nữa** (chỉ được agent soạn tự giải lại bằng script). Trước khi dùng rộng: chạy `scripts/bank-blind-export.mjs` → agent giải mù → `scripts/bank-blind-compare.mjs`.
- Đối chiếu cấu trúc đề sau khi có đề HK1 2026–2027 (~05/01/2027).
- Chốt bộ sách/trường của các em để bật/tắt khối đối xứng.
- Ngân hàng tự luyện, luyện đề (xem bảng "còn thiếu" trong `docs/PLAYBOOK-WEB-LOP-MOI.md` mục G8).
