# Khuôn hình vẽ chung (trường `hinh`)

Web vẽ SVG từ đúng các trường dưới đây. **Chỉ những gì nằm trong `nhan`, `goc[].text` và tên điểm mới hiện ra cho em.**
`mo_ta` không hiện cho em (chỉ hiện ở bảng duyệt). Toạ độ không hiện ra.

```json
{
  "mo_ta": "lời mô tả cho người duyệt",
  "diem": { "A": [0, 0], "B": [4, 3] },          // toạ độ thật, trục y hướng lên, đúng tỉ lệ
  "an_ten": ["K"],                                   // điểm dùng để vẽ nhưng không ghi tên (tuỳ chọn)
  "doan": [["A", "B"]],                              // đoạn liền
  "net_dut": [["A", "H"]],                           // đoạn nét đứt (tuỳ chọn)
  "duong_tron": [{ "tam": "O", "r": 5 }],            // hoặc { "tam": "O", "qua": "A" }
  "cung": [{ "tam": "O", "r": 5, "tu": 30, "den": 150 }],   // độ, ngược chiều kim đồng hồ, tô quạt nếu "to": true
  "nhan": [{ "giua": ["A", "B"], "text": "25 m" }, { "diem": "A", "text": "1,5 m" }],
  "goc": [{ "dinh": "M", "tu": "K", "den": "T", "text": "34°" }],    // text rỗng = chỉ vẽ cung góc
  "vuong": [{ "dinh": "H", "tu": "A", "den": "C" }]
}
```

Luật:
- Nhãn chỉ ghi **dữ kiện đề đã cho**. Không ghi số đo/độ dài là đáp số, không ghi gợi ý cách làm.
- Hình bài chứng minh (Phần 3 loại 5): không đánh dấu điều cần chứng minh (không kí hiệu bằng nhau/vuông góc khi đề chưa cho).
- Toạ độ đúng tỉ lệ nhưng không cần để em đo được đáp số (hình minh hoạ, không phải để đo).
