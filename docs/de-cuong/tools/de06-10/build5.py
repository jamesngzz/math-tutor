# ================= ĐỀ 10 =================
add(10,1,'a',0.5,'Thực hiện phép tính (tính nhanh nếu có thể): 1/4 − 3/8 : ((−3)/5)','EXPR_STEPS','7/8',
 '= 1/4 − 3/8 · (−5/3) = 1/4 + 5/8 = 2/8 + 5/8 = 7/8.',X(('Chia trước: 3/8 : (−3/5)','−5/8'),('Trừ: 1/4 − (−5/8)','7/8')),V('F(1,4)-F(3,8)/F(-3,5) == F(7,8)'))
add(10,1,'b',0.5,'Tính: 2/(−5) + (−3)/10 + 1/5 + 1/2','EXPR_STEPS','0',
 '= −2/5 + 1/5 + (−3/10 + 5/10) = −1/5 + 1/5 = 0.',X(('Viết 2/(−5)','−2/5'),('Nhóm: −2/5 + 1/5','−1/5'),('Nhóm: −3/10 + 1/2','1/5'),('Cộng: −1/5 + 1/5','0')),V('F(2,-5)+F(-3,10)+F(1,5)+F(1,2) == 0'))
add(10,1,'c',0.5,'Tính: (−25,2) : [1 1/5 · 3 − 1/15 + 8/9 · 0,75]','EXPR_STEPS','−6',
 '1 1/5 · 3 = 6/5 · 3 = 18/5; 8/9 · 0,75 = 8/9 · 3/4 = 2/3. Ngoặc: 18/5 − 1/15 + 2/3 = 54/15 − 1/15 + 10/15 = 63/15 = 21/5. (−25,2) : 21/5 = −126/5 · 5/21 = −6.',
 X(('1 1/5 · 3','18/5'),('8/9 · 0,75','2/3'),('Trong ngoặc: 18/5 − 1/15 + 2/3','21/5'),('(−25,2) : 21/5','−6')),V('F("-25.2")/(F(6,5)*3-F(1,15)+F(8,9)*F(3,4)) == -6'))
add(10,1,'d',0.5,'Tính: (−3/2)² · 4 + √(1 5/4) : 2 1/2 − |(−3)/4|','EXPR_STEPS','177/20',
 '1 5/4 = 9/4 ⇒ √(9/4) = 3/2. = 9/4 · 4 + 3/2 : 5/2 − 3/4 = 9 + 3/5 − 3/4 = 180/20 + 12/20 − 15/20 = 177/20.',
 X(('(−3/2)²','9/4'),('Nhân: 9/4 · 4','9'),('√(1 5/4) = √(9/4)','3/2'),('Chia: 3/2 : 2 1/2','3/5'),('|−3/4|','3/4'),('Cộng trừ: 9 + 3/5 − 3/4','177/20')),
 V('F(9,4)*4+F(3,2)/F(5,2)-F(3,4) == F(177,20)'),doubts=['[không chắc: dấu căn chỉ phủ "1 5/4" (theo ảnh); hỗn số "1 5/4" có phần phân số lớn hơn 1, hiểu = 1 + 5/4 = 9/4]'])
add(10,2,'a',0.5,'Tìm x, biết: 2 · [(2/5 − x) + 3x] = −16/5','EQ_STEPS','x = −1',
 '(2/5 − x) + 3x = −16/5 : 2 = −8/5 ⇒ 2/5 + 2x = −8/5 ⇒ 2x = −8/5 − 2/5 = −2 ⇒ x = −1.',
 E(('Chia hai vế cho một số (2)','(2/5 − x) + 3x = −8/5'),('[mới] Phá ngoặc, thu gọn các hạng tử chứa x','2/5 + 2x = −8/5'),('Chuyển một số hạng sang vế phải','2x = −2'),('Chia hai vế cho một số (2)','x = −1')),
 V('x=-1: 2*((F(2,5)-x)+3*x) == F(-16,5)'),nf=['Thao tác mới "Phá ngoặc / thu gọn các hạng tử chứa x"'])
add(10,2,'b',0.5,'Tìm x, biết: |x − 1/2| · √(4 9/4) − 2 1/4 = (−1/2)²','EQ_STEPS','x = 3/2; x = −1/2',
 '√(4 9/4) = √(25/4) = 5/2; (−1/2)² = 1/4. |x − 1/2| · 5/2 − 9/4 = 1/4 ⇒ |x − 1/2| · 5/2 = 5/2 ⇒ |x − 1/2| = 1 ⇒ x − 1/2 = 1 hoặc x − 1/2 = −1 ⇒ x = 3/2 hoặc x = −1/2.',
 E(('[mới] Tính gọn: √(4 9/4) và (−1/2)²','|x − 1/2| · 5/2 − 9/4 = 1/4'),('Chuyển một số hạng sang vế phải','|x − 1/2| · 5/2 = 5/2'),('Chia hai vế cho một số (5/2)','|x − 1/2| = 1'),('[mới] Bỏ dấu giá trị tuyệt đối','x − 1/2 = 1 hoặc x − 1/2 = −1'),('Chuyển một số hạng sang vế phải','x = 3/2; x = −1/2')),
 V('x∈{3/2,−1/2}: abs(x-F(1,2))*F(5,2)-F(9,4) == F(1,4)'),nf=[NEW_RG,'Thao tác mới "Bỏ dấu giá trị tuyệt đối" (|A| = k, k > 0 ⇒ A = k hoặc A = −k)'],
 doubts=['[không chắc: "√(4 9/4)" hiểu là căn của hỗn số 4 9/4 = 25/4]'])
add(10,3,'',1.0,'Có ba kho thóc. Sau khi chuyển đi 1/5 số thóc ở kho I, 1/6 số thóc ở kho II và 1/11 số thóc ở kho III thì tổng số thóc ở cả ba kho còn lại là 600 tấn và biết số thóc ở cả ba kho khi đó là như nhau. Tìm tổng số thóc của cả ba kho lúc ban đầu.','WORD_NUM','710 tấn',
 'Lúc sau mỗi kho còn 600 : 3 = 200 (tấn). Kho I còn 1 − 1/5 = 4/5 số thóc ⇒ ban đầu 200 : 4/5 = 250 (tấn). Kho II còn 5/6 ⇒ 200 : 5/6 = 240 (tấn). Kho III còn 10/11 ⇒ 200 : 10/11 = 220 (tấn). Tổng ban đầu: 250 + 240 + 220 = 710 (tấn).',
 [{"q":"Số thóc mỗi kho lúc sau (tấn)","ans":"200"},{"q":"Kho I còn lại bao nhiêu phần số thóc ban đầu?","ans":"4/5"},{"q":"Kho I lúc đầu","ans":"250"},{"q":"Kho II lúc đầu","ans":"240"},{"q":"Kho III lúc đầu","ans":"220"},{"q":"Tổng ba kho lúc đầu","ans":"710"}],
 V('250*F(4,5)==240*F(5,6)==220*F(10,11)==200; 250+240+220 == 710'))
FIG104={"mo_ta":"Hai tia song song nằm ngang: Ax (trên, A ở bên trái, tia sang phải) và By (dưới, B ở bên trái, tia sang phải). Điểm M nằm giữa hai đường, bên phải A và B. ∠xAM = 50° (tại A, giữa Ax và AM). ∠yBM = 30° (tại B, giữa By và BM). Đường thẳng tt' qua M song song với Ax (t bên trái, t' bên phải).",
 "toa_do":{"A":[0,3],"B":[0,0],"M":[1.696,0.979],"x":[5,3],"y":[5,0],"t":[-0.5,0.979],"t'":[5,0.979]}}
add(10,4,'',1.0,'Cho hình vẽ dưới đây. Biết hai đường thẳng Ax và By song song với nhau. Tính số đo của góc AMB.','GEO_NUM','∠AMB = 80°',
 'Qua M kẻ đường thẳng tt\' // Ax (như hình). Vì tt\' // Ax nên ∠AMt = ∠xAM = 50° (so le trong). Vì Ax // By và tt\' // Ax nên tt\' // By ⇒ ∠tMB = ∠MBy = 30° (so le trong). ∠AMB = ∠AMt + ∠tMB = 50° + 30° = 80°.',
 [{"t":"nguoc","q":"∠AMt và ∠xAM là cặp góc gì?","need":[TB[0]]},{"t":"tinh","q":"∠AMt = ? (độ)","ans":50},{"t":"nguoc","q":"Vì sao tt' // By?","need":[TB[4]]},{"t":"tinh","q":"∠tMB = ? (độ)","ans":30},{"t":"tinh","q":"∠AMB = ? (độ)","ans":80}],
 V('50+30 == 80; dựng toạ độ M = A + r(cos(−50°), sin(−50°)) = B + s(cos30°, sin30°) ⇒ góc AMB đo được 80.000°'),figure=FIG104)
FIG105={"mo_ta":"△ABC vuông cân tại A, M là trung điểm BC (AM ⊥ BC). D thuộc đoạn BM. BH ⊥ AD tại H, CK ⊥ AD tại K. Trên đường thẳng AD thứ tự là A, K, D, H. I = AM ∩ CK. Nối DI, KM, HM.",
 "toa_do":{"A":[0,4],"B":[-4,0],"C":[4,0],"M":[0,0],"D":[-1.5,0],"H":[-1.808,-0.822],"K":[-0.822,1.808],"I":[0,1.5]},"thang_hang":[["B","D","M","C"],["A","K","D","H"],["A","I","M"],["C","I","K"]],"vuong_goc":["BH ⊥ AD tại H","CK ⊥ AD tại K","AM ⊥ BC tại M","AB ⊥ AC"],
 "model_lines":[["B","D","M","C"],["A","K","D","H"],["A","I","M"],["C","I","K"],["A","B"],["A","C"],["B","H"],["K","M"],["H","M"],["D","I"]]}
T105='Cho tam giác △ABC vuông cân tại A. Gọi M là trung điểm của cạnh BC. Lấy một điểm D bất kì thuộc cạnh BC. Qua B và C, kẻ hai đường vuông góc với cạnh AD, lần lượt cắt AD tại H và K. Gọi I là giao điểm của AM và CK. Chứng minh rằng:'
NEWPHU='Mục mới cho Hộp đồ nghề/nguồn: "Cùng phụ với một góc" (hai góc cùng phụ với một góc thì bằng nhau) — hiện 14 mục cố định chưa có'
add(10,5,'a',0.75,T105+' a) BH = AK;','GEO_GUIDE','BH = AK',
 'Xét △BHA (vuông tại H) và △AKC (vuông tại K): AB = CA (△ABC vuông cân tại A); ∠ABH = ∠CAK (cùng phụ với ∠BAH, vì ∠ABH + ∠BAH = 90° và ∠CAK + ∠BAH = ∠BAC = 90°) ⇒ △BHA = △AKC (cạnh huyền – góc nhọn) ⇒ BH = AK (hai cạnh tương ứng).',
 [{"t":"nho","need":[TB[7]]},{"t":"tamgiac","dap_an":"△BHA = △AKC (B↔A, H↔K, A↔C)"},
  {"t":"nguoc","q":"Vì sao ∠ABH = ∠CAK?","need":["[mới] Cùng phụ với một góc"],"tam_thay":TB[12],"ghi_chu":"Nếu chưa thêm mục mới: chấp nhận 'Tổng ba góc trong tam giác' (∠ABH = 90° − ∠BAH) + tinh"},
  {"t":"rap","need":[["AB = CA","Tam giác cân"],["∠ABH = ∠CAK","[mới] Cùng phụ với một góc"],["∠BHA = ∠AKC = 90°","Giả thiết (đề cho)"]],"forbid":["BH = AK","AH = CK"],"kase":"Cạnh huyền – góc nhọn"},
  {"t":"xuoi","lines":[["a","∠BHA = ∠AKC = 90° (gt)",[]],["b","AB = AC (△ABC vuông cân tại A)",[]],["c","∠ABH + ∠BAH = 90°; ∠CAK + ∠BAH = 90°",[]],["d","∠ABH = ∠CAK (cùng phụ ∠BAH)",["c"]],["e","△BHA = △AKC (cạnh huyền – góc nhọn)",["a","b","d"]],["f","BH = AK (cạnh tương ứng)",["e"]]]}],
 V('Toạ độ: BH = AK = 2.3411'),figure=FIG105,nf=[NEWPHU])
add(10,5,'b',0.75,T105+' b) DI ⊥ AC;','ADV','DI ⊥ AC',
 '△ABC vuông cân tại A, M là trung điểm BC ⇒ AM ⊥ BC, hay AM ⊥ DC. Trong △ADC: AM ⊥ DC (AM là đường cao), CK ⊥ AD (CK là đường cao), AM cắt CK tại I ⇒ I là trực tâm của △ADC ⇒ DI là đường cao thứ ba ⇒ DI ⊥ AC.',
 [{"t":"chon","q":"Trong △ADC, AM và CK là những đường gì?","options":["Đường cao","Đường trung tuyến","Đường phân giác","Đường trung trực"],"ans":"Đường cao"},
  {"t":"chon","q":"I là giao điểm của hai đường cao của △ADC nên DI là gì của △ADC?","options":["Đường cao","Đường trung tuyến","Đường phân giác"],"ans":"Đường cao"},
  {"t":"xuoi","lines":[["a","AM ⊥ BC (△ABC cân tại A, M trung điểm BC) ⇒ AM ⊥ DC",[]],["b","CK ⊥ AD (gt)",[]],["c","I là trực tâm △ADC",["a","b"]],["d","DI ⊥ AC",["c"]]]}],
 V('Toạ độ: vectơ DI · vectơ AC = 0'),figure=FIG105,
 nf=['Cần mục mới "Ba đường cao đồng quy (trực tâm)" — không có trong Hộp đồ nghề 14 mục'],
 doubts=['[không chắc: lời giải dùng tính chất ba đường cao đồng quy — thuộc chương "Quan hệ giữa các yếu tố trong tam giác" (HK II lớp 7), có thể học sinh chưa học. Chưa tìm được cách chứng minh thuần HK I gọn; tách bước được nếu thêm mục "trực tâm"]'])
add(10,5,'c',0.5,T105+' c) KM là đường phân giác của HKC.','GEO_GUIDE','KM là tia phân giác của ∠HKC',
 'AM = BM = CM (△ABM vuông cân tại M vì ∠MAB = ∠MBA = 45°). ∠HBM = ∠KAM (cùng phụ với ∠BDH = ∠ADM, hai góc đối đỉnh). Xét △BHM và △AKM: BH = AK (câu a), ∠HBM = ∠KAM, BM = AM ⇒ △BHM = △AKM (c.g.c) ⇒ MH = MK và ∠BMH = ∠AMK ⇒ ∠HMK = ∠HMA + ∠AMK = ∠HMA + ∠BMH = ∠BMA = 90° ⇒ △HMK vuông cân tại M ⇒ ∠MKH = 45°. Mà ∠HKC = 90° ⇒ ∠MKC = 90° − 45° = 45° = ∠MKH ⇒ KM là tia phân giác của ∠HKC.',
 [{"t":"nho","need":[TB[9]],"q":"Muốn KM là phân giác ∠HKC (∠HKC = 90°) cần chứng minh ∠MKH bằng bao nhiêu độ?"},
  {"t":"tinh","q":"∠MKH cần bằng ? (độ)","ans":45},
  {"t":"tamgiac","dap_an":"△BHM = △AKM (B↔A, H↔K, M↔M)"},
  {"t":"rap","need":[["BH = AK","Câu trước đã chứng minh"],["∠HBM = ∠KAM","[mới] Cùng phụ với một góc"],["BM = AM","Tam giác cân"]],"forbid":["MH = MK","∠BMH = ∠AMK"],"kase":"c.g.c"},
  {"t":"tinh","q":"∠HMK = ∠BMA = ? (độ)","ans":90},
  {"t":"xuoi","lines":[["a","BM = AM (△ABM vuông cân tại M)",[]],["b","∠HBM = ∠KAM (cùng phụ hai góc đối đỉnh ở D)",[]],["c","△BHM = △AKM (c.g.c)",["a","b"]],["d","MH = MK; ∠BMH = ∠AMK",["c"]],["e","∠HMK = ∠BMA = 90° ⇒ △HMK vuông cân tại M ⇒ ∠MKH = 45°",["d"]],["f","∠MKC = 90° − 45° = 45° ⇒ KM là phân giác ∠HKC",["e"]]]}],
 V('Toạ độ: ∠HKM = 45.000°, ∠MKC = 44.998°'),figure=FIG105,nf=[NEWPHU],
 doubts=['Bài nhiều bước (bậc 3), tách được nhưng dài; "BM = AM" cần lập luận △ABM vuông cân (hoặc trung tuyến ứng với cạnh huyền — HK II)'])
LINE10={"loai":"biểu đồ đoạn thẳng (1 đường)","tieu_de":"Lượt khách đến khu vui chơi trong một năm","truc_ngang":"Tháng","truc_dung":"Lượt khách (nghìn người), 0–30, vạch 5",
 "diem":[[1,7.0],[2,11.0],[3,18.0],[4,21.3],[5,23.7],[6,28.0],[7,26.0],[8,23.3],[9,20.0],[10,18.5],[11,17.0],[12,16.4]]}
add(10,6,'a',0.5,'Một khu vui chơi lập bảng thống kê lượt khách đến tham quan trong một năm (đơn vị: nghìn người) theo từng tháng như dưới đây. Lượt khách đến khu vui chơi trong một năm. a) Hãy tính xem có bao nhiêu lượt khách đến khu vui chơi đấy trong một năm?','STAT_NUM','230,2 nghìn lượt khách (230 200 lượt)',
 'Tổng: 7,0 + 11,0 + 18,0 + 21,3 + 23,7 + 28,0 + 26,0 + 23,3 + 20,0 + 18,5 + 17,0 + 16,4 = 230,2 (nghìn người).',
 [{"q":"Đọc số lượt khách tháng 6 (nghìn người) (bước đọc biểu đồ, tuỳ chọn)","ans":"28"},{"q":"Tổng lượt khách cả năm (nghìn người)","ans":"230,2"}],
 V('sum(Fraction(...)) của 12 giá trị == 1151/5 = 230,2'),figure=LINE10,nf=['Biểu đồ đoạn thẳng SVG'],
 doubts=['[không chắc: đề nói "bảng thống kê" nhưng thực tế là biểu đồ đoạn thẳng]'])
add(10,6,'b',0.5,'b) Để trong năm sau, khu vui chơi đấy có lượt khách đến thăm quan tăng 20% thì phải đạt được số lượt khách (nghìn người) là bao nhiêu?','WORD_NUM','276,24 nghìn người',
 '230,2 · (100% + 20%) = 230,2 · 1,2 = 276,24 (nghìn người).',
 [{"q":"Số lượt khách năm sau (nghìn người)","ans":"276,24"}],V('F("230.2")*F(6,5) == F(6906,25) = 276,24'),figure=LINE10)
