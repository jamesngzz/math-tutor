# ================= ĐỀ 9 =================
add(9,1,'a',0.5,'Thực hiện phép tính (tính hợp lí nếu có thể): 2/9 − 5/7 · 14/3','EXPR_STEPS','−28/9',
 '= 2/9 − 10/3 = 2/9 − 30/9 = −28/9.',X(('Nhân trước: 5/7 · 14/3','10/3'),('Trừ: 2/9 − 10/3','−28/9')),V('F(2,9)-F(5,7)*F(14,3) == F(-28,9)'))
add(9,1,'b',0.5,'Tính: 3/2 · 1/5 + 3/2 · 4/5 − 7/4 [đề in "3/2, 1/5 + 3/2, 4/5 − 7/4"]','EXPR_STEPS','−1/4',
 '= 3/2 · (1/5 + 4/5) − 7/4 = 3/2 · 1 − 7/4 = 6/4 − 7/4 = −1/4.',
 X(('Đặt thừa số chung 3/2: tính 1/5 + 4/5','1'),('Nhân: 3/2 · 1','3/2'),('Trừ: 3/2 − 7/4','−1/4')),V('F(3,2)*F(1,5)+F(3,2)*F(4,5)-F(7,4) == F(-1,4)'),
 doubts=['[không chắc: đề in dấu phẩy giữa 3/2 và 1/5, 3/2 và 4/5; hiểu là dấu nhân "·" (tính hợp lí bằng đặt thừa số chung)]'])
add(9,1,'c',0.5,'Tính: ((−4)/7)² : ((−2)/7)² + 6 · ((−1)/6) − √(4/25)','EXPR_STEPS','13/5',
 '= 16/49 : 4/49 + (−1) − 2/5 = 4 − 1 − 2/5 = 13/5.',
 X(('((−4)/7)²','16/49'),('((−2)/7)²','4/49'),('Chia: 16/49 : 4/49','4'),('Nhân: 6 · (−1/6)','−1'),('√(4/25)','2/5'),('Cộng trừ: 4 − 1 − 2/5','13/5')),V('F(16,49)/F(4,49)+6*F(-1,6)-F(2,5) == F(13,5)'))
add(9,1,'d',0.5,'Tính: √(1/25) · (−2)² − √(1/81) : ((−2)/3)³','EXPR_STEPS','47/40',
 '= 1/5 · 4 − 1/9 : (−8/27) = 4/5 + 1/9 · 27/8 = 4/5 + 3/8 = 32/40 + 15/40 = 47/40.',
 X(('√(1/25)','1/5'),('(−2)²','4'),('√(1/81)','1/9'),('((−2)/3)³','−8/27'),('Nhân: 1/5 · 4','4/5'),('Chia: 1/9 : (−8/27)','−3/8'),('Trừ: 4/5 − (−3/8)','47/40')),V('F(1,5)*4-F(1,9)/F(-2,3)**3 == F(47,40)'))
add(9,2,'a',0.5,'Tính giá trị của biểu thức: A = 2x³ − 1/2 x² − 3|x| với x = (−7)/4','EXPR_STEPS','A = −35/2',
 'x³ = −343/64; x² = 49/16; |x| = 7/4. A = 2 · (−343/64) − 1/2 · 49/16 − 3 · 7/4 = −343/32 − 49/32 − 168/32 = −560/32 = −35/2.',
 X(('x³ = (−7/4)³','−343/64'),('x² = (−7/4)²','49/16'),('|x|','7/4'),('2x³','−343/32'),('1/2 x²','49/32'),('3|x|','21/4'),('A = −343/32 − 49/32 − 21/4','−35/2')),
 V('x=F(-7,4): 2*x**3-F(1,2)*x**2-3*abs(x) == F(-35,2)'),nf=['Dạng "thay số vào biểu thức" — có thể dùng EXPR_STEPS, cần hiện giá trị x ở đầu'])
add(9,2,'b',0.5,'Tính giá trị của biểu thức: B = 2x² + 5|x| − √y với x = (−1)/2; y = 36/25','EXPR_STEPS','B = 9/5',
 'B = 2 · 1/4 + 5 · 1/2 − 6/5 = 1/2 + 5/2 − 6/5 = 3 − 6/5 = 9/5.',
 X(('x²','1/4'),('|x|','1/2'),('√y = √(36/25)','6/5'),('2x² + 5|x|','3'),('B = 3 − 6/5','9/5')),V('x=F(-1,2): 2*x**2+5*abs(x)-F(6,5) == F(9,5)'))
FIG93={"mo_ta":"Đường thẳng c chéo (đi lên sang phải) cắt đường thẳng a tại M và đường thẳng b tại N (M ở trên). a hơi dốc xuống sang phải, b nằm ngang. Tại M: góc M1 = 60° nằm phía trên a, bên phải c (giữa tia Mc hướng lên và tia M theo a sang phải). Tại N: góc N1 = 50° nằm phía trên b, bên phải c (giữa tia NM và tia N theo b sang phải). M1, N1 ở vị trí đồng vị.",
 "toa_do":{"M":[3.8,2.2],"N":[1.7,0],"a_trai":[0,2.7],"a_phai":[6.5,1.7],"b_trai":[0,0],"b_phai":[6.5,0],"c_tren":[5,3.6],"c_duoi":[0.6,-1.2]}}
add(9,3,'',1.0,'Cho hình vẽ, biết M1 = 60°; N1 = 50° thì hai đường thẳng a và b trong hình vẽ bên có song song với nhau không? Muốn a // b thì M1 hay N1 phải thay đổi như thế nào?','GEO_NUM','a không song song với b; muốn a // b thì ∠M1 = 50° (giảm 10°) hoặc ∠N1 = 60° (tăng 10°)',
 '∠M1 và ∠N1 ở vị trí đồng vị, mà ∠M1 = 60° ≠ ∠N1 = 50° nên a không song song với b. Muốn a // b thì cặp góc đồng vị phải bằng nhau: hoặc giữ N1, giảm M1 còn 50° (giảm 10°); hoặc giữ M1, tăng N1 lên 60° (tăng 10°).',
 [{"t":"nguoc","q":"∠M1 và ∠N1 là cặp góc gì?","need":[TB[1]]},{"t":"chon","q":"a và b có song song không?","options":["Có","Không"],"ans":"Không"},{"t":"tinh","q":"Giữ nguyên N1, thì M1 phải bằng bao nhiêu độ?","ans":50},{"t":"tinh","q":"Giữ nguyên M1, thì N1 phải bằng bao nhiêu độ?","ans":60}],
 V('60 != 50; 60-10 == 50; 50+10 == 60'),figure=FIG93,nf=['Bước chọn Có/Không trong GEO_NUM'])
FIG94={"mo_ta":"△ABC cân tại A với góc A khá nhọn (< 60°, để D nằm ngoài đoạn BC). Đường trung trực của AC cắt tia CB tại D (D nằm trên tia đối của tia BC). E thuộc tia đối của tia AD với AE = BD. F là trung điểm DE. Nối CE, CF.",
 "toa_do":{"A":[0,4],"B":[-1,0],"C":[1,0],"D":[-7.5,0],"E":[5.735,7.059],"F":[-0.883,3.529]},"thang_hang":[["D","B","C"],["D","F","A","E"]],"bang_nhau":["DA = DC = 8,5","AE = BD = 6,5","CD = CE = 8,5"],
 "model_lines":[["D","B","C"],["D","F","A","E"],["A","B"],["A","C"],["C","E"],["C","F"]]}
T94='Cho tam giác ABC cân tại A (A < 90°). Đường trung trực của cạnh AC cắt tia CB tại điểm D. Trên tia đối của tia AD lấy điểm E sao cho AE = BD.'
D94='[không chắc: chỉ khi ∠A < 60° thì D nằm ngoài đoạn BC (trên tia đối của BC) và ý b đúng; nếu 60° < ∠A < 90° thì D nằm giữa B và C, ý b sai. Đề không có hình. Hình mẫu chọn ∠A ≈ 28°]'
add(9,4,'a',0.75,T94+' a) Chứng minh tam giác ADC cân;','GEO_GUIDE','△ADC cân tại D',
 'D thuộc đường trung trực của AC ⇒ DA = DC ⇒ △ADC cân tại D.',
 [{"t":"nho","q":"Muốn △ADC cân cần hai cạnh nào bằng nhau?","ten":"DA = DC"},{"t":"nguoc","q":"DA = DC có được nhờ đâu?","need":[TB[11]]},
  {"t":"xuoi","lines":[["a","D thuộc đường trung trực của AC (gt)",[]],["b","DA = DC",["a"]],["c","△ADC cân tại D",["b"]]]}],
 V('Toạ độ: DA = DC = 8.5'),figure=FIG94,doubts=[D94])
add(9,4,'b',0.75,T94+' b) Chứng minh EAC = ABD; [ngầm hiểu ∠EAC = ∠ABD]','GEO_GUIDE','∠EAC = ∠ABD',
 '△ADC cân tại D (câu a) ⇒ ∠DAC = ∠DCA. △ABC cân tại A ⇒ ∠ABC = ∠ACB. Mà ∠DCA = ∠ACB (D thuộc tia CB) ⇒ ∠DAC = ∠ABC. ∠EAC = 180° − ∠DAC (kề bù); ∠ABD = 180° − ∠ABC (kề bù) ⇒ ∠EAC = ∠ABD.',
 [{"t":"nho","need":[TB[6],TB[13]]},{"t":"ten","q":"Góc kề bù với ∠EAC và góc kề bù với ∠ABD","accept":[["DAC"],["ABC"]]},
  {"t":"nguoc","q":"Dùng cách nào để có ∠DAC = ∠ABC?","need":[TB[13]],"ghi_chu":"cùng bằng ∠ACB (∠DCA)"},
  {"t":"rap","q":"Ráp: ∠DAC = ∠DCA lấy từ đâu; ∠ABC = ∠ACB lấy từ đâu","need":[["∠DAC = ∠DCA","Câu trước đã chứng minh (△ADC cân)"],["∠ABC = ∠ACB","Tam giác cân"]]},
  {"t":"xuoi","lines":[["a","∠DAC = ∠DCA (△ADC cân tại D)",[]],["b","∠ABC = ∠ACB (△ABC cân tại A)",[]],["c","∠DAC = ∠ABC",["a","b"]],["d","∠EAC = 180° − ∠DAC; ∠ABD = 180° − ∠ABC (kề bù)",[]],["e","∠EAC = ∠ABD",["c","d"]]]}],
 V('Toạ độ: ∠EAC = 104.039°, ∠ABD = 104.036° (sai số làm tròn toạ độ)'),figure=FIG94,
 doubts=[D94,'[không chắc: đề in "EAC = ABD" không có kí hiệu; hiểu là ∠EAC = ∠ABD (khớp với câu c cần △EAC = △DBA)]'])
add(9,4,'c',0.5,T94+' c) Lấy F là trung điểm của DE. Chứng minh CF là đường trung trực của DE.','GEO_GUIDE','CF là đường trung trực của DE',
 'Xét △EAC và △DBA: AE = BD (gt); ∠EAC = ∠DBA (câu b); AC = BA (△ABC cân) ⇒ △EAC = △DBA (c.g.c) ⇒ CE = AD. Mà AD = CD (câu a) ⇒ CE = CD ⇒ C thuộc đường trung trực của DE. F là trung điểm DE ⇒ F thuộc đường trung trực của DE. ⇒ CF là đường trung trực của DE.',
 [{"t":"nho","need":[TB[11]]},{"t":"ten","q":"Cần C cách đều hai điểm nào? Gõ cặp đoạn bằng nhau.","accept":[["CD = CE"]]},
  {"t":"nguoc","q":"Dùng cách nào để có CE = CD?","need":[TB[13]],"ghi_chu":"CE = AD (hai tam giác bằng nhau) và CD = AD (câu a)"},
  {"t":"tamgiac","dap_an":"△EAC = △DBA (E↔D, A↔B, C↔A)"},
  {"t":"rap","need":[["AE = BD","Giả thiết (đề cho)"],["∠EAC = ∠DBA","Câu trước đã chứng minh"],["AC = BA","Tam giác cân"]],"forbid":["CE = AD"],"kase":"c.g.c"},
  {"t":"xuoi","lines":[["a","△EAC = △DBA (c.g.c)",[]],["b","CE = AD (cạnh tương ứng)",["a"]],["c","AD = CD (câu a)",[]],["d","CE = CD ⇒ C thuộc đường trung trực của DE",["b","c"]],["e","FD = FE ⇒ F thuộc đường trung trực của DE",[]],["f","CF là đường trung trực của DE",["d","e"]]]}],
 V('Toạ độ: CD = 8.5, CE = 8.49998'),figure=FIG94,doubts=[D94])
PIE9={"loai":"biểu đồ quạt tròn","tieu_de":"Tỉ lệ phần trăm các thị trường xuất khẩu gạo của Việt Nam trong 8 tháng đầu năm 2022","phan":[["Philipin",46],["Trung Quốc",12],["Bờ Biển Ngà",9],["Khác",33]]}
DUP='Đề in nhầm số bài: có hai "Bài 4" (hình học và biểu đồ). Ở đây ghi bài "4(2)" cho bài biểu đồ.'
add(9,'4(2)','a',0.5,'Quan sát biểu đồ dưới đây và các trả lời câu hỏi sau: a) Biểu đồ trên cho biết thông tin gi?','STAT_MCQ','Tỉ lệ phần trăm các thị trường xuất khẩu gạo của Việt Nam trong 8 tháng đầu năm 2022',
 'Biểu đồ cho biết tỉ lệ phần trăm lượng gạo Việt Nam xuất khẩu sang từng thị trường (Philipin, Trung Quốc, Bờ Biển Ngà, khác) trong 8 tháng đầu năm 2022.',
 [{"q":"Biểu đồ trên cho biết thông tin gì?","options":["Tỉ lệ phần trăm các thị trường xuất khẩu gạo của Việt Nam trong 8 tháng đầu năm 2022 (đúng)","Lượng gạo Việt Nam nhập khẩu từ các nước năm 2022","Tỉ lệ phần trăm gạo Việt Nam xuất khẩu trong từng tháng của năm 2022","Số tấn gạo mỗi nước sản xuất được trong 8 tháng"]}],
 NV('Đọc biểu đồ'),figure=PIE9,doubts=[DUP])
add(9,'4(2)','b',0.5,'b) Trong 8 tháng đầu năm 2022, ti lệ phần trăm xuất khẩu gạo của Việt Nam ở thị trường nước nào là lớn nhất, thị trường nước nào nhỏ nhất?','STAT_MCQ','Lớn nhất: Philipin (46%); nhỏ nhất: Bờ Biển Ngà (9%)',
 'So sánh: 46% > 33% > 12% > 9%. "Khác" không phải một nước. Thị trường lớn nhất là Philipin, nhỏ nhất là Bờ Biển Ngà.',
 [{"q":"Thị trường lớn nhất","options":["Philipin","Trung Quốc","Bờ Biển Ngà","Khác"],"ans":"Philipin"},{"q":"Thị trường nước nhỏ nhất","options":["Philipin","Trung Quốc","Bờ Biển Ngà","Khác"],"ans":"Bờ Biển Ngà"}],
 V('[46,12,9,33] tổng 100; max Philipin, min Bờ Biển Ngà'),figure=PIE9,doubts=[DUP])
add(9,5,'',1.0,'Cô Liên gửi tiết kiệm 50000000 đồng theo kì hạn 3 tháng với lãi suất 1,5%/kì hạn. Biết từ khi gửi cô Liên không rút lãi (lãi nhập gốc). Tính số tiền cô Liên rút được sau 2 năm (làm tròn đến chữ số hàng nghìn).','WORD_NUM','56 325 000 đồng',
 '2 năm = 24 tháng = 8 kì hạn. Sau mỗi kì, số tiền được nhân với 101,5% = 1,015. Sau 8 kì: 50 000 000 · 1,015⁸ ≈ 56 324 629 (đồng) ≈ 56 325 000 đồng (làm tròn đến hàng nghìn).',
 [{"q":"Số kì hạn trong 2 năm","ans":"8"},{"q":"Số tiền sau kì thứ nhất (đồng)","ans":"50750000"},{"q":"Số tiền sau kì thứ hai (đồng)","ans":"51511250"},{"q":"Số tiền sau 2 năm, làm tròn đến hàng nghìn (đồng)","ans":"56325000"}],
 V('50000000*F(1015,1000)**8 = 56324629.33 → làm tròn hàng nghìn 56325000'),
 nf=['Câu có lũy thừa 1,015⁸ — không được dùng máy tính cầm tay (luật làm bài) thì rất khó tính tay; cần cho máy tính hoặc chia 8 bước nhân'],doubts=['Đề lớp 7 không cho dùng máy tính trong web (luật làm bài); cần quyết định có cho máy tính ở câu này'])
