# ================= ĐỀ 7 =================
add(7,1,'a',0.5,'Tính giá trị biểu thức (tính hợp lí nếu có thể): (−5)/9 + (−7)/11 + 14/9 − 3/11','EXPR_STEPS','1/11',
 '= [(−5)/9 + 14/9] + [(−7)/11 − 3/11] = 9/9 + (−10)/11 = 1 − 10/11 = 1/11.',
 X(('Nhóm các phân số cùng mẫu 9: (−5)/9 + 14/9','1'),('Nhóm cùng mẫu 11: (−7)/11 − 3/11','−10/11'),('Cộng: 1 + (−10/11)','1/11')),
 V('F(-5,9)+F(-7,11)+F(14,9)-F(3,11) == F(1,11)'))
add(7,1,'b',0.5,'Tính: √(4/25) + 2 · (1/3)²','EXPR_STEPS','28/45',
 '= 2/5 + 2 · 1/9 = 2/5 + 2/9 = 18/45 + 10/45 = 28/45.',
 X(('√(4/25)','2/5'),('(1/3)²','1/9'),('Nhân: 2 · 1/9','2/9'),('Cộng: 2/5 + 2/9','28/45')),
 V('F(2,5)+2*F(1,3)**2 == F(28,45)'))
add(7,1,'c',0.5,'Tính: 3/4 : (√25/8 · 4 + 3/2) − |−5/4|','EXPR_STEPS','−17/16',
 '= 3/4 : (5/8 · 4 + 3/2) − 5/4 = 3/4 : (5/2 + 3/2) − 5/4 = 3/4 : 4 − 5/4 = 3/16 − 20/16 = −17/16.',
 X(('√25','5'),('Trong ngoặc, nhân trước: 5/8 · 4','5/2'),('Trong ngoặc: 5/2 + 3/2','4'),('|−5/4|','5/4'),('Chia: 3/4 : 4','3/16'),('Trừ: 3/16 − 5/4','−17/16')),
 V('F(3,4)/(F(5,8)*4+F(3,2))-F(5,4) == F(-17,16)'),doubts=['[không chắc: √25/8 đọc là (√25)/8, tức căn chỉ phủ 25 — theo ảnh thì đúng vậy]'])
add(7,2,'a',0.5,'Tìm x, biết: 3/2 x + 2 1/4 = 8','EQ_STEPS','x = 23/6',
 '3/2 x = 8 − 9/4 = 23/4 ⇒ x = 23/4 : 3/2 = 23/6.',
 E(('[mới] Đổi hỗn số 2 1/4 (hoặc để nguyên, ô nhập nhận hỗn số)','3/2 x + 9/4 = 8'),('Chuyển một số hạng sang vế phải','3/2 x = 23/4'),('Chia hai vế cho một số (3/2)','x = 23/6')),
 V('x=F(23,6): F(3,2)*x+F(9,4) == 8'))
add(7,2,'b',0.5,'Tìm x, biết: 2/5 x + (3/4)² = x − 1/5','EQ_STEPS','x = 61/48',
 '2/5 x + 9/16 = x − 1/5 ⇒ 9/16 + 1/5 = x − 2/5 x ⇒ 61/80 = 3/5 x ⇒ x = 61/80 : 3/5 = 61/48.',
 E(('[mới] Tính gọn vế trái: (3/4)²','2/5 x + 9/16 = x − 1/5'),('[mới] Chuyển các hạng tử chứa x về một vế, số về vế kia','9/16 + 1/5 = x − 2/5 x'),('[mới] Thu gọn hai vế','61/80 = 3/5 x'),('Chia hai vế cho một số (3/5)','x = 61/48')),
 V('x=F(61,48): F(2,5)*x+F(9,16) == x-F(1,5) (cả hai = 257/240)'),
 nf=[NEW_RG,'Thao tác mới "Chuyển hạng tử chứa x sang một vế" (x có ở cả hai vế) + "Thu gọn"'])
add(7,2,'c',0.5,'Tìm x, biết: 3 · (x − 1/8)² − √(81/4) = (−45)/64','EQ_STEPS','x = 5/4; x = −1',
 '√(81/4) = 9/2. 3(x − 1/8)² = −45/64 + 9/2 = 243/64 ⇒ (x − 1/8)² = 81/64 ⇒ x − 1/8 = 9/8 hoặc x − 1/8 = −9/8 ⇒ x = 5/4 hoặc x = −1.',
 E(('[mới] Tính gọn: √(81/4)','3(x − 1/8)² − 9/2 = −45/64'),('Chuyển một số hạng sang vế phải','3(x − 1/8)² = 243/64'),('Chia hai vế cho một số (3)','(x − 1/8)² = 81/64'),('Lấy căn hai vế','x − 1/8 = 9/8 hoặc x − 1/8 = −9/8'),('Chuyển một số hạng sang vế phải','x = 5/4; x = −1')),
 V('x∈{5/4,−1}: 3*(x-F(1,8))**2-F(9,2) == F(-45,64)'),nf=[NEW_RG])
FIG73={"mo_ta":"Hai đường thẳng nằm ngang x (trên) và y (dưới) song song. Đường thẳng z chéo, đi lên sang phải, cắt x tại A, cắt y tại B. Tại A: góc A1 = 60° ở phía dưới x, bên trái z (giữa tia A về phía x-trái và tia AB). Tại B: góc B1 ở phía dưới y, bên trái z (giữa tia y-trái và tia z đi xuống); góc B2 (hai cung) ở phía dưới y, bên phải z, ghi 120°.",
 "toa_do":{"A":[3,3],"B":[1.27,0],"x_trai":[-2,3],"x_phai":[6,3],"y_trai":[-2,0],"y_phai":[6,0],"z_tren":[4,4.73],"z_duoi":[0.4,-1.5]}}
add(7,3,'',1.0,'Cho đường thẳng z cắt hai lượt tại hai điểm A và B như hình vẽ. Biết hai đường thẳng x, y song song với nhau. [không chắc: đề không ghi câu hỏi; ngầm hiểu: tính số đo ∠B1, ∠B2]','GEO_NUM','∠B1 = 60°; ∠B2 = 120°',
 'Vì x // y nên ∠B1 = ∠A1 = 60° (hai góc đồng vị). ∠B1 + ∠B2 = 180° (hai góc kề bù) ⇒ ∠B2 = 180° − 60° = 120°.',
 [{"t":"nguoc","q":"∠A1 và ∠B1 là cặp góc gì? (chọn 1 mục Hộp đồ nghề)","need":[TB[1]]},{"t":"tinh","q":"∠B1 = ? (độ)","ans":60},{"t":"nguoc","q":"∠B1 và ∠B2 là cặp góc gì?","need":[TB[6]]},{"t":"tinh","q":"∠B2 = ? (độ)","ans":120}],
 V('180-60 == 120'),figure=FIG73,
 doubts=['[không chắc: đề thiếu câu hỏi ("cắt hai lượt" có lẽ là "cắt hai đường thẳng x, y lần lượt"); hình đã ghi sẵn 120° ở góc B2 nên có thể đề gốc chỉ hỏi ∠B1, hoặc hỏi giải thích. Cần giáo viên chốt câu hỏi]'])
FIG74={"mo_ta":"△ABC cân tại A, AD là tia phân giác góc A (D ∈ BC, D là trung điểm BC). E là chân vuông góc từ D xuống AB, F là chân vuông góc từ D xuống AC. Nối EF.",
 "toa_do":{"A":[0,4],"B":[-2,0],"C":[2,0],"D":[0,0],"E":[-1.6,0.8],"F":[1.6,0.8]},"thang_hang":[["A","E","B"],["A","F","C"],["B","D","C"]],"vuong_goc":["DE ⊥ AB tại E","DF ⊥ AC tại F"],
 "model_lines":[["A","E","B"],["A","F","C"],["B","D","C"],["A","D"],["D","E"],["D","F"],["E","F"]]}
T74='Cho △ABC cân tại A. Gọi AD là tia phân giác của ∠BAC (D ∈ BC). Kẻ DE ⊥ AB tại E, DF ⊥ AC tại F.'
add(7,4,'a',0.75,T74+' a) Chứng minh △ABD = △ACD.','GEO_GUIDE','△ABD = △ACD (c.g.c)',
 'Xét △ABD và △ACD có: AB = AC (△ABC cân tại A); ∠BAD = ∠CAD (AD là tia phân giác); AD chung ⇒ △ABD = △ACD (c.g.c).',
 [{"t":"tamgiac","dap_an":"△ABD = △ACD (A↔A, B↔C, D↔D)"},
  {"t":"rap","need":[["AB = AC","Tam giác cân"],["∠BAD = ∠CAD","Tia phân giác"],["AD = AD","Cạnh chung hoặc góc chung"]],"forbid":["BD = CD","∠ABD = ∠ACD","∠ADB = ∠ADC"],"kase":"c.g.c"},
  {"t":"xuoi","lines":[["a","AB = AC (△ABC cân tại A)",[]],["b","∠BAD = ∠CAD (AD là tia phân giác)",[]],["c","AD chung",[]],["d","△ABD = △ACD (c.g.c)",["a","b","c"]]]}],
 NV('Chứng minh hình'),figure=FIG74)
add(7,4,'b',0.75,T74+' b) Chứng minh DE = DF.','GEO_GUIDE','DE = DF',
 'Xét △AED và △AFD (vuông tại E, F) có: AD chung (cạnh huyền); ∠EAD = ∠FAD (AD là tia phân giác) ⇒ △AED = △AFD (cạnh huyền – góc nhọn) ⇒ DE = DF (hai cạnh tương ứng).',
 [{"t":"nho","need":[TB[7]]},{"t":"tamgiac","dap_an":"△AED = △AFD (A↔A, E↔F, D↔D)","chap_nhan_them":"△BED = △CFD (BD = CD từ câu a, ∠B = ∠C) cũng đúng"},
  {"t":"rap","need":[["AD = AD","Cạnh chung hoặc góc chung"],["∠EAD = ∠FAD","Tia phân giác"],["∠AED = ∠AFD = 90°","Giả thiết (đề cho)"]],"forbid":["DE = DF","AE = AF"],"kase":"Cạnh huyền – góc nhọn"},
  {"t":"xuoi","lines":[["a","∠AED = ∠AFD = 90° (gt)",[]],["b","AD chung",[]],["c","∠EAD = ∠FAD (AD là tia phân giác)",[]],["d","△AED = △AFD (cạnh huyền – góc nhọn)",["a","b","c"]],["e","DE = DF (hai cạnh tương ứng)",["d"]]]}],
 NV('Chứng minh hình; toạ độ: DE = DF = 1.789'),figure=FIG74)
add(7,4,'c',0.5,T74+' c) Chứng minh EF // BC.','GEO_GUIDE','EF // BC',
 'Từ △AED = △AFD (câu b) ⇒ AE = AF ⇒ △AEF cân tại A ⇒ ∠AEF = (180° − ∠A) : 2. △ABC cân tại A ⇒ ∠ABC = (180° − ∠A) : 2. ⇒ ∠AEF = ∠ABC, hai góc đồng vị ⇒ EF // BC.',
 [{"t":"nho","need":[TB[1],TB[0]],"okx":[TB[3]]},{"t":"ten","accept":[["AEF","ABC"],["AFE","ACB"]]},
  {"t":"nguoc","q":"Dùng cách nào để có ∠AEF = ∠ABC?","need":[TB[8]]},
  {"t":"rap","q":"AE = AF lấy từ đâu?","need":[["AE = AF","Hai tam giác bằng nhau"]]},
  {"t":"xuoi","lines":[["a","△AED = △AFD (câu b) ⇒ AE = AF",[]],["b","△AEF cân tại A ⇒ ∠AEF = (180° − ∠A) : 2",["a"]],["c","△ABC cân tại A ⇒ ∠ABC = (180° − ∠A) : 2",[]],["d","∠AEF = ∠ABC",["b","c"]],["e","EF // BC (hai góc đồng vị bằng nhau)",["d"]]]}],
 NV('Chứng minh hình; toạ độ: E, F cùng tung độ 0.8'),figure=FIG74)
PIE7={"loai":"biểu đồ quạt tròn","tieu_de":"Tỉ lệ phần trăm các vị kem bán được trong một ngày tại cửa hàng A","phan":[["Kem vani",45],["Kem cốm",25],["Kem sầu riêng",20],["Kem socola",10]]}
add(7,5,'a',0.5,'Cho biểu đồ sau: Hãy cho biết: a) Biểu đồ trên cho biết thông tin gì?','STAT_MCQ','Tỉ lệ phần trăm các vị kem bán được trong một ngày tại cửa hàng A',
 'Biểu đồ cho biết tỉ lệ phần trăm số kem bán được của từng vị (vani, cốm, sầu riêng, socola) trong một ngày tại cửa hàng A.',
 [{"q":"Biểu đồ trên cho biết thông tin gì?","options":["Tỉ lệ phần trăm các vị kem bán được trong một ngày tại cửa hàng A (đúng)","Số que kem mỗi vị bán được trong một tháng","Giá tiền của từng vị kem tại cửa hàng A","Tỉ lệ khách hàng thích từng vị kem ở các cửa hàng"]}],
 NV('Đọc biểu đồ'),figure=PIE7,doubts=['[không chắc: số % trên quạt in rất nhỏ (45%, 25%, 20%, 10%); đã kiểm tổng = 100%]'])
add(7,5,'b',0.5,'b) Trong một ngày, loại kem nào bán được nhiều nhất, loại kem nào được bán ít nhất?','STAT_MCQ','Nhiều nhất: kem vani (45%); ít nhất: kem socola (10%)',
 'So sánh các tỉ lệ: 45% > 25% > 20% > 10%. Kem vani bán nhiều nhất, kem socola bán ít nhất.',
 [{"q":"Loại kem bán được nhiều nhất","options":["Kem vani","Kem cốm","Kem sầu riêng","Kem socola"],"ans":"Kem vani"},{"q":"Loại kem bán được ít nhất","options":["Kem vani","Kem cốm","Kem sầu riêng","Kem socola"],"ans":"Kem socola"}],
 V('max/min của [45,25,20,10]; sum == 100'),figure=PIE7)
add(7,6,'',1.0,'Một siêu thị điện máy, nhân dịp sinh nhật siêu thị, đã giảm giá 8% cho tất cả các mặt hàng. Một chiếc tủ lạnh có giá niêm yết là 15000000 đồng. Nếu khách hàng thanh toán một lần bằng hình thức chuyển khoản thì sẽ được giảm giá thêm. Bác Thu đã chuyển khoản một lần để mua chiếc tủ lạnh trên với giá 13500000 đồng. Hỏi người mua hàng được giảm giá thêm bao nhiêu phần trăm so với giá niêm yết của sản phẩm khi thanh toán bằng hình thức trên?','WORD_NUM','2%',
 'Giá sau khi giảm 8%: 15 000 000 · (100% − 8%) = 13 800 000 (đồng). Số tiền được giảm thêm: 13 800 000 − 13 500 000 = 300 000 (đồng). Tỉ lệ giảm thêm so với giá niêm yết: 300 000 : 15 000 000 · 100% = 2%.',
 [{"q":"Giá tủ lạnh sau khi giảm 8% (đồng)","ans":"13800000"},{"q":"Số tiền được giảm thêm (đồng)","ans":"300000"},{"q":"Giảm thêm bao nhiêu % so với giá niêm yết","ans":"2"}],
 V('(15000000*F(92,100)-13500000)/15000000*100 == 2'),
 doubts=['Cách hiểu khác: giảm thêm 8% + x% đều tính trên giá niêm yết (đáp án vẫn 2%). Nếu hiểu "giảm thêm x% trên giá đã giảm" thì x = 300000/13800000 ≈ 2,17% — đề ghi rõ "so với giá niêm yết" nên chốt 2%'])
