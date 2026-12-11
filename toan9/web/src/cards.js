// Thẻ lý thuyết ngắn cho từng dạng (bản nháp theo SGK Kết nối tri thức tập 1, chờ chị duyệt).
// Hiện trước câu đầu tiên của một dạng, và khi em bấm "Em không hiểu". Ví dụ trong thẻ không trùng câu luyện.
export const CARDS = {
  P3: {
    t: 'Giải hệ bằng phương pháp cộng đại số',
    b: [
      'Làm cho hệ số của một ẩn ở hai phương trình bằng nhau (hoặc đối nhau).',
      'Trừ (hoặc cộng) từng vế để mất ẩn đó. <b>Trừ số âm là cộng</b>: 5 − (−3) = 8.',
      'Thay ẩn vừa tìm vào một phương trình để tìm ẩn còn lại.',
    ],
    vd: 'x + y = 5 và x − y = 1 ⇒ cộng từng vế: 2x = 6, x = 3, y = 2.',
  },
  P4: {
    t: 'Giải bài toán bằng cách lập hệ phương trình',
    b: [
      'Đặt ẩn <b>kèm đơn vị và điều kiện</b> (số người, số sản phẩm: nguyên dương; khối lượng, tiền: dương).',
      'Mỗi dữ kiện của đề cho một phương trình. Phần trăm: tăng p% thì bằng (100 + p)% giá trị cũ.',
      'Giải hệ, đối chiếu điều kiện, kết luận trả lời đúng câu hỏi của đề.',
    ],
    vd: 'Tiền lãi 6%/năm của x triệu đồng là 0,06x triệu đồng.',
  },
  P1T: {
    t: 'Phương trình tích',
    b: [
      '(ax + b)(cx + d) = 0 khi ax + b = 0 hoặc cx + d = 0.',
      'Giải từng phương trình bậc nhất: ax + b = 0 ⇔ x = −b/a. <b>Nhớ chia cho hệ số a.</b>',
    ],
    vd: '(2x − 3)(x + 1) = 0 ⇔ x = 3/2 hoặc x = −1.',
  },
  P1: {
    t: 'Phương trình chứa ẩn ở mẫu',
    b: [
      'Bước 1: tìm điều kiện xác định (mọi mẫu khác 0).',
      'Bước 2: quy đồng, khử mẫu, giải phương trình vừa nhận được.',
      'Bước 3: <b>đối chiếu điều kiện</b>, loại giá trị làm mẫu bằng 0, rồi kết luận.',
    ],
    vd: 'x/(x − 2) = 2/(x − 2): khử mẫu được x = 2, nhưng x ≠ 2 nên phương trình vô nghiệm.',
  },
  P5: {
    t: 'Tính chất của bất đẳng thức',
    b: [
      'Cộng cùng một số vào hai vế: giữ chiều.',
      'Nhân hai vế với số dương: giữ chiều. <b>Nhân với số âm: đổi chiều.</b>',
    ],
    vd: 'a < b ⇒ −2a > −2b ⇒ −2a + 1 > −2b + 1.',
  },
  P2: {
    t: 'Bất phương trình bậc nhất một ẩn',
    b: [
      'Chuyển vế thì đổi dấu hạng tử.',
      'Chia hai vế cho số âm thì <b>đổi chiều</b> bất phương trình.',
      'Kết luận dạng x < a, x ≤ a, x > a hoặc x ≥ a.',
    ],
    vd: '3 − 2x > 7 ⇔ −2x > 4 ⇔ x < −2.',
  },
  P2W: {
    t: 'Bất phương trình trong bài toán thực tế',
    b: [
      'Đặt ẩn, lập bất phương trình từ điều kiện "không quá", "ít nhất", "tối đa".',
      'Giải ra x ≤ a (hoặc x ≥ a). Nếu ẩn là số tự nhiên: "nhiều nhất" lấy phần nguyên của a, "ít nhất" lấy số tự nhiên nhỏ nhất không nhỏ hơn a.',
    ],
    vd: '5x ≤ 23 ⇔ x ≤ 4,6 ⇒ nhiều nhất 4.',
  },
  C1: {
    t: 'Căn bậc hai và hằng đẳng thức √(A²) = |A|',
    b: [
      'Căn bậc hai số học √a (a ≥ 0) là số <b>không âm</b> có bình phương bằng a: √25 = 5, không phải ±5.',
      '√(A²) = |A|: nếu A âm thì kết quả là −A.',
    ],
    vd: '√((3 − 7)²) = |−4| = 4.',
  },
  C2: {
    t: 'Điều kiện xác định',
    b: [
      '√A xác định khi A ≥ 0.',
      'Phân thức xác định khi mẫu ≠ 0. Mẫu √x − m = 0 khi x = m², nên điều kiện là x ≠ m² (bình phương lên!).',
    ],
    vd: '1/(√x − 5) xác định khi x ≥ 0 và x ≠ 25.',
  },
  C8: {
    t: 'Khai căn tích, thương',
    b: [
      '√(A·B) = √A·√B và √(A/B) = √A/√B (A ≥ 0, B > 0).',
      '<b>Không có</b> quy tắc √(A + B) = √A + √B: phải tính tổng trước.',
    ],
    vd: '√(9 + 16) = √25 = 5, không phải 3 + 4.',
  },
  C3: {
    t: 'Đưa thừa số ra ngoài dấu căn',
    b: ['√(a²b) = |a|√b (b ≥ 0).', 'Tách số dưới căn thành (số chính phương lớn nhất) × (phần còn lại).'],
    vd: '√72 = √(36·2) = 6√2.',
  },
  C4: {
    t: 'Trục căn thức ở mẫu',
    b: [
      'Nhân cả tử và mẫu với <b>biểu thức liên hợp</b> của mẫu: √a − √b ↔ √a + √b.',
      '(√a − √b)(√a + √b) = a − b.',
    ],
    vd: '1/(√5 − √2) = (√5 + √2)/(5 − 2) = (√5 + √2)/3.',
  },
  C6: {
    t: 'Căn bậc ba',
    b: ['∛a là số x sao cho x³ = a. <b>Số âm vẫn có căn bậc ba</b>, và là số âm.'],
    vd: '∛(−27) = −3 vì (−3)³ = −27.',
  },
  C5: {
    t: 'Rút gọn biểu thức chứa căn',
    b: [
      'Phân tích các mẫu: x − a² = (√x − a)(√x + a).',
      'Quy đồng với mẫu chung. Trước phân thức có dấu trừ thì <b>đổi dấu cả tử</b>.',
      'Thu gọn tử, phân tích thành nhân tử, rút gọn nhân tử chung.',
    ],
    vd: '1/(√x − 1) + 1/(√x + 1) = 2√x/(x − 1).',
  },
  C7: {
    t: 'Câu hỏi phụ sau khi rút gọn',
    b: [
      'Tìm x để P = a: đưa về √x = số, nhớ √x ≥ 0 và <b>đối chiếu điều kiện</b>.',
      'Tìm x nguyên để P = k/(√x − c) nguyên: √x − c là ước của k (cả ước âm), rồi kiểm tra √x ≥ 0.',
      'Giá trị lớn nhất, nhỏ nhất: viết P = số + phân số, xét mẫu lớn nhất hoặc nhỏ nhất.',
    ],
    vd: 'P = 2/(√x + 1) lớn nhất bằng 2 khi x = 0.',
  },
  H1: {
    t: 'Tỉ số lượng giác của góc nhọn',
    b: [
      'Với góc α: sin = đối/huyền, cos = kề/huyền, tan = đối/kề, cot = kề/đối.',
      '<b>Cạnh đối, cạnh kề lấy theo đúng góc đang xét.</b>',
      'Hai góc phụ nhau: sin góc này bằng cos góc kia.',
    ],
    vd: 'Tam giác vuông tại A: sin B = AC/BC, sin C = AB/BC.',
  },
  H2: {
    t: 'Giải tam giác vuông',
    b: [
      'Cạnh góc vuông = cạnh huyền × sin góc đối = cạnh huyền × cos góc kề.',
      'Cạnh góc vuông = cạnh góc vuông kia × tan góc đối.',
      'Tìm góc: dùng máy tính (SHIFT sin, cos, tan), làm tròn theo yêu cầu.',
    ],
    vd: 'BC = 10, góc B = 30° ⇒ AC = 10·sin 30° = 5.',
  },
  H3: {
    t: 'Bài thực tế dùng tỉ số lượng giác',
    b: [
      'Vẽ hình, tìm tam giác vuông, đánh dấu góc đã biết (góc nâng, góc với mặt đất).',
      'Xác định cạnh đã biết và cạnh cần tìm là đối, kề hay huyền với góc đó, rồi chọn tỉ số.',
      'Có chiều cao tới mắt người quan sát thì <b>cộng thêm</b>. Làm tròn và ghi đơn vị theo yêu cầu.',
    ],
    vd: 'Đứng cách cây 10 m, góc nâng 40°: chiều cao từ tầm mắt = 10·tan 40° ≈ 8,39 m.',
  },
  D3: {
    t: 'Vị trí của đường thẳng và đường tròn',
    b: [
      'So sánh khoảng cách d từ tâm tới đường thẳng với bán kính R.',
      'd < R: cắt nhau (2 điểm chung); d = R: tiếp xúc (1); d > R: không giao nhau (0).',
      'Tiếp tuyến vuông góc với bán kính tại tiếp điểm.',
    ],
    vd: 'R = 5, d = 5 ⇒ tiếp xúc.',
  },
  D6: {
    t: 'Vị trí của hai đường tròn',
    b: [
      "So sánh OO' với R + r và R − r (R ≥ r).",
      "R − r < OO' < R + r: cắt nhau (2). OO' = R + r hoặc R − r: tiếp xúc (1).",
      "OO' > R + r: ở ngoài nhau (0). <b>OO' < R − r: đựng nhau (0).</b>",
    ],
    vd: "R = 7, r = 2, OO' = 3 < 5 ⇒ đựng nhau, 0 điểm chung.",
  },
  D4: {
    t: 'Góc ở tâm, số đo cung',
    b: ['Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó.', 'Số đo cung lớn = 360° − số đo cung nhỏ.'],
    vd: 'Góc AOB = 80° ⇒ cung nhỏ AB = 80°, cung lớn AB = 280°.',
  },
  D5: {
    t: 'Độ dài cung, diện tích hình quạt',
    b: [
      'Độ dài cung n°: l = πRn/180.',
      'Diện tích hình quạt n°: S = πR²n/360 = lR/2.',
      'Hình vành khuyên: π(R² − r²).',
    ],
    vd: 'R = 6, n = 60°: l = 2π, S = 6π.',
  },
  D5W: {
    t: 'Bài thực tế với hình tròn',
    b: [
      'Đọc kĩ đề cho bán kính hay đường kính (bán kính = đường kính : 2).',
      'Cả hình tròn ứng với 360°. Chia đều thành n phần thì mỗi phần ứng với 360°/n.',
    ],
    vd: 'Khăn rủ xuống 0,2 m quanh bàn bán kính 0,6 m ⇒ bán kính khăn 0,8 m.',
  },
  HT: {
    t: 'Hai tiếp tuyến cắt nhau',
    b: [
      'AB, AC là tiếp tuyến ⇒ AB ⊥ OB, AC ⊥ OC.',
      'AB = AC, AO là phân giác góc BAC và góc BOC.',
      'AO là đường trung trực của BC: AO ⊥ BC tại H, H là trung điểm BC.',
    ],
    vd: 'OB = 3, OA = 5 ⇒ AB = 4 (Pythagore).',
  },
};
