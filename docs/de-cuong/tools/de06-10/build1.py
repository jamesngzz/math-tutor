# -*- coding: utf-8 -*-
TB=['Góc so le trong','Góc đồng vị','Góc trong cùng phía','Cùng vuông góc với một đường thẳng thứ ba','Cùng song song với một đường thẳng thứ ba','Hai góc đối đỉnh','Hai góc kề bù','Hai tam giác bằng nhau','Tam giác cân','Tia phân giác','Trung điểm','Đường trung trực','Tổng ba góc trong tam giác','Cùng bằng một góc (hoặc đoạn) thứ ba']
I=[]
def add(de,bai,y,diem,text,typ,answer,solution,steps,verified,figure=None,existing=None,nf=None,doubts=None):
    I.append(dict(de=de,bai=bai,y=y,diem=diem,text=text,figure=figure,type=typ,answer=answer,solution=solution,steps=steps,verified=verified,existing=existing,new_format_needed=nf,doubts=doubts))
def V(how): return {"python":True,"how":how}
def NV(how): return {"python":False,"how":how}
def X(*pairs): return [{"lam":a,"ket_qua":b} for a,b in pairs]
def E(*pairs): return [{"thao_tac":a,"sau_buoc":b} for a,b in pairs]
NEW_RG='Thao tác mới "Tính gọn một vế" (tính lũy thừa/căn/số trong một vế trước khi gỡ x)'

# ================= ĐỀ 6 =================
add(6,1,'a',0.5,'Tính giá trị biểu thức (tính hợp lí nếu có thể): 1/4 + 2/5 · (−3)/2','EXPR_STEPS','−7/20',
 '1/4 + 2/5 · (−3)/2 = 1/4 + (−3)/5 = 5/20 − 12/20 = −7/20.',
 X(('Nhân trước: 2/5 · (−3)/2','−3/5'),('Quy đồng 1/4 và −3/5 (mẫu 20)','5/20 − 12/20'),('Cộng','−7/20')),
 V('Fraction(1,4)+Fraction(2,5)*Fraction(-3,2) == Fraction(-7,20)'))
add(6,1,'b',0.5,'Tính: |0,5| · √100 − √(1/4)','EXPR_STEPS','9/2',
 '|0,5| · √100 − √(1/4) = 0,5 · 10 − 1/2 = 5 − 1/2 = 9/2.',
 X(('|0,5|','1/2'),('√100','10'),('√(1/4)','1/2'),('Nhân: 1/2 · 10','5'),('Trừ: 5 − 1/2','9/2')),
 V('Fraction(1,2)*10-Fraction(1,2) == Fraction(9,2)'))
add(6,1,'c',0.5,'Tính: (2⁴ · √0,04 · 8) / (√0,01 · 4)','EXPR_STEPS','64',
 '(2⁴ · √0,04 · 8)/(√0,01 · 4) = (16 · 0,2 · 8)/(0,1 · 4) = 25,6 / 0,4 = 64.',
 X(('2⁴','16'),('√0,04','0,2'),('√0,01','0,1'),('Tử: 16 · 0,2 · 8','25,6'),('Mẫu: 0,1 · 4','0,4'),('Chia tử cho mẫu','64')),
 V('(16*Fraction(2,10)*8)/(Fraction(1,10)*4) == 64'))
add(6,2,'a',0.5,'Tìm x, biết: −x − 3/2 = (−5)/4','EQ_STEPS','x = −1/4',
 '−x = −5/4 + 3/2 = 1/4 ⇒ x = −1/4.',
 E(('Chuyển một số hạng sang vế phải (−3/2)','−x = 1/4'),('Đổi dấu hai vế','x = −1/4')),
 V('x=Fraction(-1,4): -x-Fraction(3,2) == Fraction(-5,4)'))
add(6,2,'b',0.5,'Tìm x, biết: 2^(x−1) = 19 − 1/2 · √36','EQ_STEPS','x = 5',
 'Vế phải: 19 − 1/2 · 6 = 19 − 3 = 16 = 2⁴. Vậy 2^(x−1) = 2⁴ ⇒ x − 1 = 4 ⇒ x = 5.',
 E(('[mới] Tính gọn vế phải','2^(x−1) = 16'),('[mới] Đưa hai vế về lũy thừa cùng cơ số','2^(x−1) = 2⁴'),('[mới] Cùng cơ số thì số mũ bằng nhau','x − 1 = 4'),('Chuyển một số hạng sang vế phải','x = 5')),
 V('x=5: 2**(x-1) == 19-Fraction(1,2)*6 (16 == 16)'),
 nf=[NEW_RG,'Thao tác mới "Đưa về lũy thừa cùng cơ số" + "Cùng cơ số ⇒ số mũ bằng nhau"; ô nhập cần gõ được số mũ chứa x (2^(x−1))'])
add(6,2,'c',0.5,'Tìm x, biết: (x² + 1)(3x − 4) = 0','EQ_STEPS','x = 4/3',
 'Vì x² ≥ 0 nên x² + 1 ≥ 1 > 0, do đó 3x − 4 = 0 ⇒ 3x = 4 ⇒ x = 4/3.',
 E(('[mới] Tích bằng 0 thì một thừa số bằng 0','x² + 1 = 0 hoặc 3x − 4 = 0'),('[mới] Xét nhánh x² + 1 = 0: chọn "vô nghiệm"','vô nghiệm (x² + 1 ≥ 1)'),('Nhánh 3x − 4 = 0: Chuyển một số hạng sang vế phải','3x = 4'),('Chia hai vế cho một số (3)','x = 4/3')),
 V('x=Fraction(4,3): (x*x+1)*(3*x-4) == 0; x²+1>0 với mọi x'),
 nf=['Thao tác mới "Tích bằng 0" (tách thành 2 nhánh, giải từng nhánh)','Nút/đáp án "vô nghiệm" cho một nhánh'])

FIG63={"mo_ta":"△ABC cân tại A, góc A nhọn. D là chân đường vuông góc từ B xuống AC, E là chân đường vuông góc từ C xuống AB. I = BD ∩ CE. Kí hiệu góc vuông tại D và E.",
 "toa_do":{"A":[0,4],"B":[-1.5,0],"C":[1.5,0],"D":[1.13,0.986],"E":[-1.13,0.986],"I":[0,0.5625]},
 "thang_hang":[["A","E","B"],["A","D","C"],["B","I","D"],["C","I","E"]],"vuong_goc":["BD ⊥ AC tại D","CE ⊥ AB tại E"],"doan_ve":["AB","AC","BC","BD","CE","DE","AI (câu d)"],
 "model_lines":[["A","E","B"],["A","D","C"],["B","C"],["B","I","D"],["C","I","E"],["D","E"],["A","I"]]}
T63='Cho tam giác ABC cân tại A (A < 90°). Kẻ BD vuông góc với AC tại D, kẻ CE vuông góc với AB tại E.'
add(6,3,'a',0.75,T63+' a) Chứng minh tam giác ADE cân.','GEO_GUIDE','△ADE cân tại A (AD = AE)',
 'Xét △ABD và △ACE có: ∠ADB = ∠AEC = 90° (gt); AB = AC (△ABC cân tại A); ∠A chung. ⇒ △ABD = △ACE (cạnh huyền – góc nhọn) ⇒ AD = AE (hai cạnh tương ứng) ⇒ △ADE cân tại A.',
 [{"t":"nho","q":"Muốn chứng minh △ADE cân tại A, cần chứng minh hai đoạn nào bằng nhau? Dùng cách nào?","ten":"AD = AE","need":[TB[7]]},
  {"t":"tamgiac","q":"Hai tam giác chứa AD và AE, đúng thứ tự đỉnh","dap_an":"△ABD = △ACE (A↔A, B↔C, D↔E)","chap_nhan_them":"△DBC = △ECB rồi CD = BE ⇒ AD = AE"},
  {"t":"rap","need":[["AB = AC","Tam giác cân"],["∠BAD = ∠CAE (∠A chung)","Cạnh chung hoặc góc chung"],["∠ADB = ∠AEC = 90°","Giả thiết (đề cho)"]],"forbid":["AD = AE","∠ABD = ∠ACE","BD = CE"],"kase":"Cạnh huyền – góc nhọn"},
  {"t":"xuoi","lines":[["a","∠ADB = ∠AEC = 90° (gt)",[]],["b","AB = AC (△ABC cân tại A)",[]],["c","∠A chung",[]],["d","△ABD = △ACE (cạnh huyền – góc nhọn)",["a","b","c"]],["e","AD = AE (hai cạnh tương ứng)",["d"]],["f","△ADE cân tại A",["e"]]]}],
 NV('Chứng minh hình; toạ độ hình mẫu cho AD = AE ≈ 3.10 (kiểm bằng Python)'),figure=FIG63,existing='PD1, PD2, PD3 (geo.js, dạng trắc nghiệm) — bổ sung bản bài dẫn GEO_GUIDE')
add(6,3,'b',0.75,T63+' b) Chứng minh DE // BC.','GEO_GUIDE','DE // BC',
 '△ADE cân tại A ⇒ ∠ADE = (180° − ∠A) : 2. △ABC cân tại A ⇒ ∠ACB = (180° − ∠A) : 2. ⇒ ∠ADE = ∠ACB, hai góc ở vị trí đồng vị ⇒ DE // BC.',
 [{"t":"nho","need":[TB[1],TB[0]],"okx":[TB[2]]},
  {"t":"loc","rows":[[TB[1],"Thử"],[TB[0],"Thử"],[TB[3],"Loại"]]},
  {"t":"ten","q":"Viết một cặp góc đồng vị của DE và BC (cát tuyến AC hoặc AB)","accept":[["ADE","ACB"],["AED","ABC"]]},
  {"t":"nguoc","q":"Dùng cách nào để có ∠ADE = ∠ACB?","need":[TB[8]],"ghi_chu":"cả △ADE và △ABC cân tại A, góc đáy = (180° − ∠A) : 2"},
  {"t":"xuoi","lines":[["a","△ADE cân tại A (câu a) ⇒ ∠ADE = (180° − ∠A) : 2",[]],["b","△ABC cân tại A ⇒ ∠ACB = (180° − ∠A) : 2",[]],["c","∠ADE = ∠ACB",["a","b"]],["d","DE // BC (hai góc đồng vị bằng nhau)",["c"]]]}],
 NV('Chứng minh hình; toạ độ: D, E cùng tung độ 0.986 ⇒ DE nằm ngang // BC'),figure=FIG63,existing='PD4, PD5 (geo.js, trắc nghiệm) — bổ sung bản GEO_GUIDE')
add(6,3,'c',0.75,T63+' c) Gọi I là giao điểm của BD và CE. Chứng minh IB = IC.','GEO_GUIDE','IB = IC',
 'Xét △EBC và △DCB có: ∠BEC = ∠CDB = 90° (gt); BC chung; ∠EBC = ∠DCB (△ABC cân tại A) ⇒ △EBC = △DCB (cạnh huyền – góc nhọn) ⇒ ∠ECB = ∠DBC (hai góc tương ứng) hay ∠ICB = ∠IBC ⇒ △IBC cân tại I ⇒ IB = IC.',
 [{"t":"nho","q":"Muốn có IB = IC em dùng cách nào?","need":[TB[8]],"okx":[TB[7]]},
  {"t":"ten","q":"Hai góc nào của △IBC cần bằng nhau?","accept":[["IBC","ICB"]]},
  {"t":"nguoc","q":"Dùng cách nào để có ∠IBC = ∠ICB?","need":[TB[7]]},
  {"t":"tamgiac","dap_an":"△EBC = △DCB (E↔D, B↔C, C↔B)","chap_nhan_them":"△ABD = △ACE ⇒ ∠ABD = ∠ACE, rồi lấy ∠ABC − ∠ABD = ∠ACB − ∠ACE"},
  {"t":"rap","need":[["BC = CB (cạnh chung)","Cạnh chung hoặc góc chung"],["∠EBC = ∠DCB","Tam giác cân"],["∠BEC = ∠CDB = 90°","Giả thiết (đề cho)"]],"forbid":["IB = IC","∠IBC = ∠ICB","BD = CE"],"kase":"Cạnh huyền – góc nhọn"},
  {"t":"xuoi","lines":[["a","∠BEC = ∠CDB = 90° (gt)",[]],["b","BC chung",[]],["c","∠EBC = ∠DCB (△ABC cân tại A)",[]],["d","△EBC = △DCB (cạnh huyền – góc nhọn)",["a","b","c"]],["e","∠ICB = ∠IBC (hai góc tương ứng)",["d"]],["f","△IBC cân tại I ⇒ IB = IC",["e"]]]}],
 NV('Chứng minh hình; toạ độ: I = (0; 0,5625) cách đều B, C'),figure=FIG63)
add(6,3,'d',0.75,T63+' d) Chứng minh AI ⊥ BC.','GEO_GUIDE','AI ⊥ BC',
 'AB = AC (gt) nên A thuộc đường trung trực của BC. IB = IC (câu c) nên I thuộc đường trung trực của BC. ⇒ AI là đường trung trực của BC ⇒ AI ⊥ BC. (Cách khác: △ABI = △ACI (c.c.c) ⇒ ∠BAI = ∠CAI; gọi H = AI ∩ BC, △ABH = △ACH (c.g.c) ⇒ ∠AHB = ∠AHC = 90°.)',
 [{"t":"nho","need":[TB[11]],"okx":[TB[6],TB[7]]},
  {"t":"loc","rows":[[TB[11],"Thử"],[TB[3],"Loại"]]},
  {"t":"ten","q":"Hai điểm nào cùng cách đều B và C? Gõ hai cặp đoạn bằng nhau.","accept":[["AB = AC"],["IB = IC"]]},
  {"t":"nguoc","q":"IB = IC lấy từ đâu?","need":["Câu trước đã chứng minh (nguồn)"]},
  {"t":"xuoi","lines":[["a","AB = AC (△ABC cân tại A) ⇒ A thuộc đường trung trực của BC",[]],["b","IB = IC (câu c) ⇒ I thuộc đường trung trực của BC",[]],["c","AI là đường trung trực của BC",["a","b"]],["d","AI ⊥ BC",["c"]]]}],
 NV('Chứng minh hình; toạ độ: A(0;4), I(0;0,5625) ⇒ AI thẳng đứng ⊥ BC nằm ngang'),figure=FIG63,
 nf=['Bước "nguoc" ở đây chọn nguồn (SOURCES: Câu trước đã chứng minh), không phải mục Hộp đồ nghề — cần cho phép bước nguoc chọn từ SOURCES, hoặc gộp vào bước rap'])

LINE6={"loai":"biểu đồ đoạn thẳng (1 đường)","tieu_de":"Doanh thu trong 12 tháng của cửa hàng A","truc_ngang":"Năm [không chắc: nhãn trục in là \"Năm\", thực chất là tháng 1–12]","truc_dung":"Doanh thu (triệu đồng), 0–90, vạch 10",
 "diem":[[1,52],[2,54],[3,56],[4,68],[5,50],[6,64],[7,60],[8,70],[9,62],[10,52],[11,70],[12,85]]}
add(6,4,'a',0.5,'Quan sát biểu đồ đoạn thẳng sau: a) Biểu đồ trên cho biết thông tin gi?','STAT_MCQ','Doanh thu từng tháng trong 12 tháng của cửa hàng A (đơn vị triệu đồng)',
 'Biểu đồ cho biết doanh thu (triệu đồng) của cửa hàng A trong từng tháng của 12 tháng.',
 [{"q":"Biểu đồ trên cho biết thông tin gì?","options":["Doanh thu từng tháng trong 12 tháng của cửa hàng A (đúng)","Số khách đến cửa hàng A trong từng tháng","Tổng doanh thu của 12 cửa hàng trong một năm","Lợi nhuận cửa hàng A thu được trong 12 năm"]}],
 NV('Đọc biểu đồ, không có phép tính'),figure=LINE6,nf=['Vẽ SVG biểu đồ đoạn thẳng (web hiện chỉ có biểu đồ quạt pieSVG)'],
 doubts=['[không chắc: đề in "thông tin gi" (thiếu dấu), trục ngang ghi "Năm" nhưng giá trị là tháng 1–12]'])
add(6,4,'b',0.5,'b) Tháng nào cửa hàng có doanh thu cao nhất? Tháng nào cửa hàng có doanh thu thấp nhất?','STAT_NUM','Cao nhất: tháng 12 (85 triệu đồng); thấp nhất: tháng 5 (50 triệu đồng)',
 'Điểm cao nhất của đường là tháng 12 (85 triệu đồng). Điểm thấp nhất là tháng 5 (50 triệu đồng).',
 [{"q":"Tháng có doanh thu cao nhất là tháng mấy?","ans":12},{"q":"Tháng có doanh thu thấp nhất là tháng mấy?","ans":5}],
 V('v=[52,54,56,68,50,64,60,70,62,52,70,85]; v.index(max(v))+1 == 12; v.index(min(v))+1 == 5'),figure=LINE6,nf=['Biểu đồ đoạn thẳng SVG'])
add(6,5,'',1.0,'Một cửa hàng pizza niêm yết giá tiền như sau: Bạn Peter muốn mua 2 cái bánh cỡ to, 3 cái bánh cỡ vừa và 2 cái bánh cỡ nhỏ. Bạn Peter được giảm giá 10% tổng số tiền của hóa đơn và bạn đưa cho người bán hàng 100 đô la. Hỏi người bán hàng phải trả lại cho Peter bao nhiêu tiền? (Bảng: Cỡ to 11,5; Cỡ vừa 9,5; Cỡ nhỏ 6,75 đôla)','WORD_NUM','41,5 đô la',
 'Tổng tiền: 2 · 11,5 + 3 · 9,5 + 2 · 6,75 = 23 + 28,5 + 13,5 = 65 (đô la). Sau khi giảm 10%: 65 · (100% − 10%) = 65 · 0,9 = 58,5 (đô la). Tiền trả lại: 100 − 58,5 = 41,5 (đô la).',
 [{"q":"Tổng tiền hóa đơn chưa giảm (đô la)","ans":"65"},{"q":"Số tiền phải trả sau khi giảm 10%","ans":"58,5"},{"q":"Người bán trả lại Peter","ans":"41,5"}],
 V('t=2*11.5+3*9.5+2*6.75=65; 100-t*Fraction(9,10) == Fraction(83,2) = 41,5'),
 figure={"loai":"bảng","cot":["Bánh pizza","Giá tiền (đôla)"],"dong":[["Cỡ to","11,5"],["Cỡ vừa","9,5"],["Cỡ nhỏ","6,75"]]})
