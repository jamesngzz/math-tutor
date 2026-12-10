# ================= ĐỀ 8 =================
add(8,1,'a',0.5,'Tính giá trị biểu thức (tính hợp lí nếu có thể): (−3)/4 + 2/3 : 5/4','EXPR_STEPS','−13/60',
 '= −3/4 + 2/3 · 4/5 = −3/4 + 8/15 = −45/60 + 32/60 = −13/60.',
 X(('Chia trước: 2/3 : 5/4','8/15'),('Cộng: −3/4 + 8/15','−13/60')),V('F(-3,4)+F(2,3)/F(5,4) == F(-13,60)'))
add(8,1,'b',0.5,'Tính: ((−1)/8 + 4/7 − 5/3) − (2/7 + 4/3 − 3/8)','EXPR_STEPS','−69/28',
 'Bỏ ngoặc: = −1/8 + 4/7 − 5/3 − 2/7 − 4/3 + 3/8 = (−1/8 + 3/8) + (4/7 − 2/7) − (5/3 + 4/3) = 1/4 + 2/7 − 3 = 7/28 + 8/28 − 84/28 = −69/28.',
 X(('Bỏ ngoặc (đổi dấu các số trong ngoặc sau)','−1/8 + 4/7 − 5/3 − 2/7 − 4/3 + 3/8'),('Nhóm mẫu 8: −1/8 + 3/8','1/4'),('Nhóm mẫu 7: 4/7 − 2/7','2/7'),('Nhóm mẫu 3: −5/3 − 4/3','−3'),('Cộng: 1/4 + 2/7 − 3','−69/28')),
 V('(F(-1,8)+F(4,7)-F(5,3))-(F(2,7)+F(4,3)-F(3,8)) == F(-69,28)'))
add(8,1,'c',0.5,'Tính: ((−5)/4)² · 3/5 + √(9/16) : 2/9 − 2,25','EXPR_STEPS','33/16',
 '= 25/16 · 3/5 + 3/4 · 9/2 − 9/4 = 15/16 + 27/8 − 9/4 = 15/16 + 54/16 − 36/16 = 33/16.',
 X(('((−5)/4)²','25/16'),('√(9/16)','3/4'),('Nhân: 25/16 · 3/5','15/16'),('Chia: 3/4 : 2/9','27/8'),('2,25 viết thành phân số','9/4'),('Cộng trừ: 15/16 + 27/8 − 9/4','33/16')),
 V('F(25,16)*F(3,5)+F(3,4)/F(2,9)-F(9,4) == F(33,16)'))
add(8,2,'a',0.5,'Tìm x, biết: −1 2/5 x = 3/5 − 8/3','EQ_STEPS','x = 31/21',
 '−7/5 x = 9/15 − 40/15 = −31/15 ⇒ x = −31/15 : (−7/5) = 31/21.',
 E(('[mới] Tính gọn vế phải','−7/5 x = −31/15'),('Chia hai vế cho một số (−7/5)','x = 31/21')),
 V('x=F(31,21): -F(7,5)*x == F(3,5)-F(8,3)'),nf=[NEW_RG],doubts=['Lưu ý: −1 2/5 là −(1 2/5) = −7/5 (lỗi hay gặp: −1 + 2/5)'])
add(8,2,'b',0.5,'Tìm x, biết: (√(64/25) + x)² − 1 2/3 = −7/12','EQ_STEPS','x = −8/5 + √39/6; x = −8/5 − √39/6 (≈ −0,559 và ≈ −2,641)',
 '(8/5 + x)² = −7/12 + 5/3 = 13/12 ⇒ 8/5 + x = √(13/12) hoặc 8/5 + x = −√(13/12) ⇒ x = −8/5 + √(13/12) hoặc x = −8/5 − √(13/12) (√(13/12) = √39/6).',
 E(('[mới] Tính gọn: √(64/25)','(8/5 + x)² − 5/3 = −7/12'),('Chuyển một số hạng sang vế phải','(8/5 + x)² = 13/12'),('Lấy căn hai vế','8/5 + x = √(13/12) hoặc 8/5 + x = −√(13/12)'),('Chuyển một số hạng sang vế phải','x = −8/5 ± √(13/12)')),
 V('F(5,3)-F(7,12) == F(13,12) (không chính phương); thay số thực x=-1.6±sqrt(13/12) vào vế trái được -0.58333 = -7/12'),nf=[NEW_RG,'Ô nhập/chấm đáp án vô tỉ dạng a + √b (máy chấm cần so sánh biểu thức căn, không chỉ phân số)'],
 doubts=['[không chắc: vế phải 13/12 không phải số chính phương ⇒ nghiệm vô tỉ, khác hẳn các câu khác — rất có thể đề gõ sai (ví dụ −1 2/3 hoặc −7/12 sai số). Đề nghị giáo viên kiểm/sửa trước khi đưa lên web]'])
add(8,2,'c',0.5,'Tìm x, biết: 2 · 5^(x+1) + 4 · 5^(x+2) = 22 · 5³','EQ_STEPS','x = 2',
 '2 · 5^(x+1) + 4 · 5 · 5^(x+1) = 22 · 5³ ⇒ 5^(x+1) · (2 + 20) = 22 · 5³ ⇒ 5^(x+1) = 5³ ⇒ x + 1 = 3 ⇒ x = 2.',
 E(('[mới] Đặt nhân tử chung 5^(x+1) (viết 5^(x+2) = 5 · 5^(x+1))','5^(x+1) · 22 = 22 · 5³'),('Chia hai vế cho một số (22)','5^(x+1) = 5³'),('[mới] Cùng cơ số thì số mũ bằng nhau','x + 1 = 3'),('Chuyển một số hạng sang vế phải','x = 2')),
 V('x=2: 2*5**3+4*5**4 == 22*5**3 (2750)'),nf=['Thao tác mới "Đặt nhân tử chung (lũy thừa)"','Thao tác mới "Cùng cơ số ⇒ số mũ bằng nhau"; ô nhập số mũ chứa x'])
FIG83={"mo_ta":"△ABC có AB < AC. M là trung điểm BC. Tia Ax đi qua M. E, F là chân đường vuông góc từ B và C xuống Ax. Thứ tự trên tia Ax: A, E, M, F (E nằm giữa A và M, F nằm ngoài đoạn AM). Nối CE, BF.",
 "toa_do":{"A":[0,4],"B":[-1,0],"C":[4,0],"M":[1.5,0],"E":[1.192,0.822],"F":[1.808,-0.822]},"thang_hang":[["A","E","M","F"],["B","M","C"]],"vuong_goc":["BE ⊥ Ax tại E","CF ⊥ Ax tại F"],
 "model_lines":[["A","E","M","F"],["B","M","C"],["A","B"],["A","C"],["B","E"],["C","F"],["C","E"],["B","F"]]}
T83='Cho tam giác ABC có AB < AC. Tia Ax đi qua điểm M của BC. Kẻ BE và CF vuông góc với Ax (E, F ∈ Ax).'
D83='[không chắc: đề in "điểm M của BC", gần như chắc là "trung điểm M của BC" — câu b, c đều cần MB = MC]'
add(8,3,'a',0.75,T83+' a) Chứng minh BE // CF.','GEO_GUIDE','BE // CF',
 'BE ⊥ Ax, CF ⊥ Ax (gt) ⇒ BE // CF (cùng vuông góc với Ax).',
 [{"t":"nho","need":[TB[3]],"okx":[TB[0],TB[1],TB[2]]},{"t":"loc","rows":[[TB[3],"Thử"],[TB[0],"Loại"]]},{"t":"ten","q":"Đường thẳng thứ ba là đường nào?","accept":[["Ax"],["AM"],["EF"]]},
  {"t":"xuoi","lines":[["a","BE ⊥ Ax (gt)",[]],["b","CF ⊥ Ax (gt)",[]],["c","BE // CF (cùng vuông góc với Ax)",["a","b"]]]}],
 NV('Chứng minh hình'),figure=FIG83,doubts=[D83],nf=['Bước ten chấp nhận tên đường thẳng (Ax/AM/EF), không phải tên góc — cần kiểu chấm "tên đường thẳng"'])
add(8,3,'b',0.75,T83+' b) So sánh BE và FC; CE và BF.','GEO_GUIDE','BE = CF; CE = BF',
 'Xét △BEM và △CFM (vuông tại E, F): BM = CM (M là trung điểm BC); ∠BME = ∠CMF (đối đỉnh) ⇒ △BEM = △CFM (cạnh huyền – góc nhọn) ⇒ BE = CF, EM = FM. Xét △BMF và △CME: BM = CM; ∠BMF = ∠CME (đối đỉnh); MF = ME ⇒ △BMF = △CME (c.g.c) ⇒ BF = CE.',
 [{"t":"so_sanh","q":"BE ? CF và CE ? BF (chọn <, =, >)","ans":["=","="]},
  {"t":"tamgiac","dap_an":"△BEM = △CFM (B↔C, E↔F, M↔M)"},
  {"t":"rap","need":[["BM = CM","Trung điểm"],["∠BME = ∠CMF","Hai góc đối đỉnh"],["∠BEM = ∠CFM = 90°","Giả thiết (đề cho)"]],"forbid":["BE = CF","EM = FM"],"kase":"Cạnh huyền – góc nhọn"},
  {"t":"tamgiac","dap_an":"△BMF = △CME (B↔C, M↔M, F↔E)"},
  {"t":"rap","need":[["BM = CM","Trung điểm"],["∠BMF = ∠CME","Hai góc đối đỉnh"],["MF = ME","Hai tam giác bằng nhau"]],"forbid":["BF = CE"],"kase":"c.g.c"},
  {"t":"xuoi","lines":[["a","BM = CM (M là trung điểm BC)",[]],["b","∠BME = ∠CMF (đối đỉnh)",[]],["c","△BEM = △CFM (cạnh huyền – góc nhọn)",["a","b"]],["d","BE = CF; EM = FM (cạnh tương ứng)",["c"]],["e","∠BMF = ∠CME (đối đỉnh)",[]],["f","△BMF = △CME (c.g.c)",["a","d","e"]],["g","BF = CE (cạnh tương ứng)",["f"]]]}],
 NV('Toạ độ (Python): BE = CF = 2.3411; CE = BF = 2.9258'),figure=FIG83,doubts=[D83],nf=['Bước "so_sanh" chọn <, =, > (chưa có trong GUIDES)'])
add(8,3,'c',0.75,T83+' c) Giả sử BE = CE. Chứng minh △BEM = △CEM.','GEO_GUIDE','△BEM = △CEM (c.c.c)',
 'Xét △BEM và △CEM có: BE = CE (giả sử); BM = CM (M là trung điểm BC); EM chung ⇒ △BEM = △CEM (c.c.c).',
 [{"t":"tamgiac","dap_an":"△BEM = △CEM (B↔C, E↔E, M↔M)"},
  {"t":"rap","need":[["BE = CE","Giả thiết (đề cho)"],["BM = CM","Trung điểm"],["EM = EM","Cạnh chung hoặc góc chung"]],"kase":"c.c.c"},
  {"t":"xuoi","lines":[["a","BE = CE (giả sử)",[]],["b","BM = CM (M là trung điểm BC)",[]],["c","EM chung",[]],["d","△BEM = △CEM (c.c.c)",["a","b","c"]]]}],
 NV('Chứng minh hình'),figure=FIG83,doubts=[D83,'[không chắc: với AB < AC thì BE = CE không thể xảy ra (xem ý d); câu này chỉ là "giả sử", vẫn làm được theo khuôn c.c.c]'])
add(8,3,'d',0.75,T83+' d) Tìm điều kiện về tam giác ABC để có BE = CE.','ADV','△ABC cân tại A (khi đó E ≡ M); với giả thiết AB < AC thì không có tam giác nào thỏa',
 'Nếu BE = CE thì △BEM = △CEM (câu c) ⇒ ∠BME = ∠CME, mà hai góc kề bù ⇒ ∠BME = 90° ⇒ AM ⊥ BC. Khi đó △ABM = △ACM (c.g.c: BM = CM, ∠AMB = ∠AMC = 90°, AM chung) ⇒ AB = AC, tức △ABC cân tại A (lúc này E, F trùng M). Điều này trái với AB < AC, nên với đề đã cho không có tam giác nào thỏa.',
 [{"t":"nguoc","q":"Từ △BEM = △CEM, hai góc ∠BME, ∠CME là cặp góc gì?","need":[TB[6]]},{"t":"tinh","q":"∠BME = ? (độ)","ans":90},
  {"t":"chon","q":"Khi AM ⊥ BC (M trung điểm BC) thì △ABC là tam giác gì?","options":["Tam giác cân tại A","Tam giác vuông tại A","Tam giác đều","Tam giác vuông tại B"],"ans":"Tam giác cân tại A"}],
 NV('Lập luận; toạ độ: với AB < AC, CE ≠ BE (2.93 ≠ 2.34)'),figure=FIG83,doubts=[D83,'[không chắc: kết luận "cân tại A" mâu thuẫn AB < AC; đáp án thường thấy ghi "△ABC cân tại A". Cần giáo viên chốt cách chấm; tạm tách được 3 bước như trên]'],
 nf=['Bước "chon" (trắc nghiệm kết luận loại tam giác) trong bài dẫn'])
LINE8={"loai":"biểu đồ đoạn thẳng (2 đường)","tieu_de":"Tuổi thọ trung bình của nam và nữ ở Việt Nam từ năm 1989 đến năm 2019","truc_ngang":"Năm","truc_dung":"Tuổi thọ trung bình, 60–80, vạch 5",
 "duong":{"Nam":[[1989,63],[1999,66.5],[2009,70.2],[2019,71]],"Nữ":[[1989,67.5],[1999,70.1],[2009,75.6],[2019,76.3]]}}
add(8,4,'a',0.5,'Cho biểu đồ sau: Tuổi thọ trung bình của nam và nữ ở Việt Nam từ năm 1989 đến năm 2019. a) Biểu đồ trên cho biết thông tin gi?','STAT_MCQ','Tuổi thọ trung bình của nam và nữ ở Việt Nam các năm 1989, 1999, 2009, 2019',
 'Biểu đồ cho biết tuổi thọ trung bình của nam và của nữ ở Việt Nam trong các năm 1989, 1999, 2009, 2019.',
 [{"q":"Biểu đồ trên cho biết thông tin gì?","options":["Tuổi thọ trung bình của nam và nữ ở Việt Nam các năm 1989, 1999, 2009, 2019 (đúng)","Số dân nam và nữ của Việt Nam từ 1989 đến 2019","Độ tuổi kết hôn trung bình của nam và nữ","Tuổi thọ trung bình của người Việt Nam trong từng năm từ 1989 đến 2019"]}],
 NV('Đọc biểu đồ'),figure=LINE8,nf=['Biểu đồ đoạn thẳng 2 đường (có chú giải) SVG'])
add(8,4,'b',0.5,'b) Em hãy cho biết xu hướng tăng, giảm về tuổi thọ trung bình của nam và nữ trong giai đoạn từ năm 1989 đên năm 2019 .','STAT_MCQ','Tuổi thọ trung bình của cả nam và nữ đều tăng liên tục; tuổi thọ của nữ luôn cao hơn nam',
 'Nam: 63 → 66,5 → 70,2 → 71 (tăng). Nữ: 67,5 → 70,1 → 75,6 → 76,3 (tăng). Cả hai đều có xu hướng tăng; nữ luôn cao hơn nam.',
 [{"q":"Nhận xét nào đúng về xu hướng?","options":["Cả nam và nữ đều tăng liên tục, nữ luôn cao hơn nam (đúng)","Nam tăng, nữ giảm","Cả hai tăng đến năm 2009 rồi giảm","Cả hai đều tăng, nam luôn cao hơn nữ"]},
  {"q":"(tuỳ chọn, STAT_NUM) Từ 1989 đến 2019 tuổi thọ của nữ tăng thêm bao nhiêu năm?","ans":"8,8"}],
 V('nam=[63,66.5,70.2,71], nu=[67.5,70.1,75.6,76.3] đều tăng ngặt; nu[i]>nam[i]; 76.3-67.5=8.8'),figure=LINE8,nf=['Biểu đồ đoạn thẳng 2 đường SVG'])
add(8,5,'',1.0,'Bác Minh là chủ cửa một cửa hàng điện thoại, bác Minh đã nhập 50 chiếc điện thoại với 8 triệu đồng mỗi chiếc. Đợt thứ nhất, bác đã bán 30 chiếc đầu tiên với giá 9,8 triệu đồng/chiếc. Đợt thứ hai, bác đã bán 10 chiếc điện thoại tiếp theo bác bán với giá 9,5 triệu/chiếc. Hỏi bác Minh phải bán mỗi chiếc điện thoại còn lại với giá bao nhiêu để lợi nhuận đạt tỉ lệ 20% ?','WORD_NUM','9,1 triệu đồng/chiếc',
 'Tiền vốn: 50 · 8 = 400 (triệu đồng). Để lãi 20% thì tổng tiền bán phải là 400 · 120% = 480 (triệu đồng). Hai đợt đầu thu: 30 · 9,8 + 10 · 9,5 = 294 + 95 = 389 (triệu đồng). Còn lại 50 − 30 − 10 = 10 chiếc phải thu 480 − 389 = 91 (triệu đồng). Giá mỗi chiếc: 91 : 10 = 9,1 (triệu đồng).',
 [{"q":"Tổng tiền vốn (triệu đồng)","ans":"400"},{"q":"Tổng tiền cần thu để lãi 20%","ans":"480"},{"q":"Tiền thu được ở hai đợt đầu","ans":"389"},{"q":"Số chiếc còn lại","ans":"10"},{"q":"Giá bán mỗi chiếc còn lại (triệu đồng)","ans":"9,1"}],
 V('(480-30*9.8-10*9.5)/10 == 9.1; lợi nhuận (294+95+91-400)/400 == 1/5'),doubts=['Hiểu "tỉ lệ lợi nhuận 20%" là lãi 20% trên vốn (cách hiểu lớp 7 thông dụng)'])
