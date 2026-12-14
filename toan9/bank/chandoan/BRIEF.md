# Ngân hàng câu chẩn đoán Toán 9 HK1 (Hà Nội) · hướng dẫn chung cho người soạn

Mục tiêu: thay **toàn bộ** câu đang do code sinh (thay số vào khung) bằng **câu soạn sẵn**, mỗi câu
xuất phát từ một câu thật trong đề Hà Nội rồi phát triển thêm, mỗi câu có danh sách kiểu hỏng (failure modes).
Không dùng thuật toán thay số để tạo câu. Bản nháp code sinh hiện tại (toan9/web/src/*.js) chỉ để tham khảo
cách chấm và các ý đã chốt, KHÔNG phải nguồn câu.

## Bối cảnh (đọc trước)
- `toan9/review/THIET-KE-LAI-CHAN-DOAN.md`: cấu trúc đề HN (Công văn 6950: 5 câu, 11 ý, 90 phút, tự luận),
  đếm dạng trên 22 đề, 6 kiểu hỏng H1–H6, comment của người duyệt (chị Nam) và các quyết định đã chốt.
- Đã chốt: bỏ căn bậc ba, hai đường tròn, tính chất BĐT, PT chứa căn khỏi chẩn đoán. Câu hỏi **không xưng hô**,
  viết như đề thi. Bài chẩn đoán ~40 phút, em làm trên web (gõ đáp số), phần chứng minh không chấm được.
- Người làm: học sinh lớp 9 Hà Nội, chương trình GDPT 2018 (SGK Kết nối tri thức / Cánh diều / CTST), thi cuối HK1 ngày 18/12/2026.

## Nguồn câu (bắt buộc)
- Tìm đề thật: đề kiểm tra cuối HK1, khảo sát tháng 11–12, giữa HK1 Toán 9 các trường/quận Hà Nội,
  ưu tiên 2026–2027, sau đó 2025–2026 và 2024–2025 (cùng chương trình mới). Nguồn: thcs.toanmath.com, mathvn.com,
  vietjack, loigiaihay, hoc247, vndoc, irukaedu, thuvienhoclieu, đề tham khảo của Sở/Phòng GD.
- Mỗi câu trong ngân hàng ghi `nguon`: trường/quận, năm học, loại đề, câu số, URL, **trích nguyên văn câu gốc**
  và `do_tin_cay`: "nguyen-van" (đọc được chữ đề) | "dung-lai" (chỉ có lời giải/ảnh, dựng lại ý) .
- Không bịa nguồn. Không tìm được câu gốc phù hợp thì ghi `nguon: null` và giải thích vì sao vẫn cần câu này.
- `quan_he` với câu gốc: "giu-nguyen" (dùng gần nguyên văn) | "doi-so" (đổi số liệu, giữ dạng) | "phat-trien"
  (đổi bối cảnh/cách hỏi để nhắm một kiểu hỏng cụ thể). Ghi rõ đã đổi gì và vì sao.

## Tư duy thiết kế: mỗi câu là một phép đo
Em làm sai thì máy kết luận "em hổng mảnh X". Với mỗi câu, trước khi viết:
1. Liệt kê các bước giải. Ở mỗi bước, học sinh lớp 9 thật hay sai thế nào (dựa trên lỗi hay gặp được giáo viên
   nêu trong lời giải/nhận xét đề, biểu điểm, kinh nghiệm dạy). Mỗi lỗi → kết quả em sẽ gõ ra.
2. Chống 6 kiểu hỏng:
   - H1 báo hổng oan: đề mơ hồ, có 2 cách hiểu, đáp số khó gõ, làm tròn không nói rõ.
   - H2 báo biết nhầm: đề lộ điều kiện/dạng đáp án/cách làm; đoán mò dễ đúng; đáp số "đẹp" đoán được.
   - H3 đổ lỗi sai mảnh: một câu đo nhiều kỹ năng mà không tách bước được.
   - H4 hổng độ phủ: dạng đề thi có mà ngân hàng không có.
   - H5 tốn thời gian: đo thứ không thi; tính toán dài vô ích.
   - H6 lặp: các câu cùng vị trí phải khác nhau thật (khác bối cảnh/cách hỏi/bẫy), không chỉ khác số.
3. Mỗi đáp án sai (distractor / mã lỗi) ứng với **đúng một** lỗ hổng, và **không trùng** đáp án đúng,
   không trùng nhau.
4. Số liệu: tính tay được trong thời gian hợp lý, đáp số không lộ (tránh đáp số luôn là số tròn đẹp nhất).

## Cách em nhập đáp án (đọc `toan9/web/src/ans.js`, `toan9/web/src/bai.js` để biết chính xác)
Ô trả lời chung, có thanh nút ≥ ≤ > < ≠ √ ; − /:
- một số: `3`, `-2`, `2,5`, `7/3`; nhiều số: `3; -1`; có căn: `2√3`, `3+√2`;
- bất đẳng thức: `x > -7`; điều kiện: `x ≥ 0; x ≠ 25`; cặp nghiệm hệ: `(2; -1)`;
- hai nút cố định: "Vô nghiệm / không có giá trị nào" (`NONE`), "Không xác định" (`UNDEF`);
- ý rút gọn biểu thức (`expr`): em gõ biểu thức theo x, chấm bằng thay số;
- `choice`: chọn một trong các phương án (chỉ cho chọn một lần); `round`: một số đã làm tròn theo đề; `int`: số nguyên.
Ghi `dap_an` đúng như em sẽ gõ, `chap_nhan` các cách gõ tương đương khác.

## Định dạng file (JSON, UTF-8)
```json
{
  "nhom": "…", "soan_ngay": "2026-12-14",
  "nguon_da_doc": [{"ten": "…", "url": "…", "do_tin_cay": "nguyen-van|dung-lai", "ghi_chu": "…"}],
  "cau": [
    {
      "id": "CAU2B-03",                 // vị trí + số thứ tự
      "vi_tri": "BAI:CAU2B",            // KC:<mảnh> | BAI:<câu> | TB:<loại>
      "dang": "lam-chung-cong-viec",    // dạng con, để chọn câu không lặp dạng
      "nguon": {"de": "…", "nam_hoc": "…", "cau": "II.2", "url": "…", "nguyen_van": "…", "do_tin_cay": "…"},
      "quan_he": "doi-so|giu-nguyen|phat-trien", "da_doi": "…",
      "de_bai": "…",                    // HTML nhẹ được: <sup>, <br>; dùng √, π, °, ≈
      "hinh": null,                     // hoặc mô tả hình đủ để vẽ SVG (toạ độ điểm, nhãn), hoặc chuỗi <svg>
      "y": [
        {
          "nhan": "a", "hoi": "…", "kieu": "ans|expr|choice|round|int|two",
          "dap_an": "…", "chap_nhan": ["…"], "phuong_an": ["…"],   // phuong_an chỉ cho choice
          "lam_tron": "đến hàng đơn vị", "don_vi": "m",
          "loi_giai": ["bước 1", "bước 2", "…"],
          "dap_an_sai": [{"dap_an": "…", "ma": "QUEN_DK", "lo_hong": "nhầm/hổng gì, ở bước nào"}],
          "manh": "P3"                  // mảnh kiến thức ý này đo
        }
      ],
      "kieu_hong": ["H2: … đã chặn bằng …", "…"],
      "phut": 3,
      "kiem_tra": "đã tự giải lại độc lập bằng cách khác / bằng script, kết quả …"
    }
  ]
}
```
Phần 3 (tìm lỗi trình bày) dùng thêm: `"loai": 1..6` (bảng 6 loại trong THIET-KE mục 4, hoặc 0 = lời giải đủ điểm),
`"dong": ["dòng 1", "…"]`, `"dong_loi": 3`, `"sua": "dòng đúng phải là …"`, `"vi_sao": "…"`. **Mỗi lời giải đúng một lỗi**,
mọi chỗ khác trình bày chuẩn theo biểu điểm Hà Nội.

## Kiểm tra trước khi nộp
- Tự giải lại từng ý **độc lập** (tốt nhất bằng `node -e` / python trong /tmp, không ghi script vào repo); ghi vào `kiem_tra`.
- Kiểm: đáp án sai không trùng đáp án đúng; không có hai cách hiểu; làm tròn ghi rõ; đơn vị rõ.
- Không sửa file nào ngoài file của nhóm mình trong `toan9/bank/`. Không commit.

## Nộp
- `toan9/bank/<nhom>.json` (đúng định dạng trên, `JSON.parse` được) và `toan9/bank/<nhom>.md`:
  nguồn đã đọc, dạng đề tìm thấy (đếm), các kiểu hỏng chính của từng vị trí, những gì chưa làm được và vì sao.
- Báo cáo cuối (ngắn): số câu mỗi vị trí, số câu có nguồn nguyên văn, vấn đề còn mở.
