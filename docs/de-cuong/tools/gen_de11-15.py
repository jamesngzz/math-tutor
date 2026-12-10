# Sinh de-11-15.json + de-11-15.md. Mọi đáp án số được kiểm bằng biểu thức `chk` (phải = True).
import json, math, sys, collections
from fractions import Fraction as F

OUT = sys.argv[1]
ITEMS = []

def add(de, bai, y, diem, text, type_, answer, solution, steps, chk=None, how=None,
        figure=None, existing=None, new=None, doubts=None):
    if chk is not None:
        ok = eval(chk, {"F": F, "math": math, "abs": abs})
        assert ok is True, (de, bai, y, chk, ok)
        verified = {"python": True, "how": chk + (("  # " + how) if how else "")}
    else:
        verified = {"python": False, "how": how or "không có đáp án số"}
    ITEMS.append(dict(de=de, bai=bai, y=y, diem=diem, text=text, figure=figure, type=type_,
                      answer=answer, solution=solution, steps=steps, verified=verified,
                      existing=existing, new_format_needed=new, doubts=doubts))

def ex(*pairs):  # EXPR_STEPS
    return [{"op": a, "result": b} for a, b in pairs]
def eq(*pairs):  # EQ_STEPS
    return [{"op": a, "after": b} for a, b in pairs]

ABS = 'Bỏ dấu giá trị tuyệt đối (|A| = b ⇒ A = b hoặc A = −b)'
MIX = 'Đổi hỗn số ra phân số'
DIVISOR = 'Tìm số chia (a : x = b ⇒ x = a : b)'
TH = 'Tính hợp lí: đặt thừa số chung ra ngoài'
COLL_PERP = 'Thẳng hàng vì qua một điểm chỉ có một đường thẳng vuông góc với một đường thẳng cho trước'
COLL_EUC = 'Thẳng hàng vì qua một điểm ở ngoài một đường thẳng chỉ có một đường thẳng song song với đường thẳng đó (tiên đề Euclid)'
NEW_COLL = 'GEO_GUIDE cần bước mới "chứng minh ba điểm thẳng hàng": Hộp đồ nghề 14 mục không có mục này; đề xuất kind "tool1" với danh sách cách thẳng hàng riêng (tiên đề Euclid / duy nhất một đường vuông góc / hai góc kề bù có tổng 180°).'

H1 = 'Bài 1. (1,5 điểm) Tính giá trị của các biểu thức sau (tính hợp lí nếu có thể): '
H2 = 'Bài 2. (1,0 điểm) Tìm x , biết: '
SRC = {'gt': 'Giả thiết (đề cho)', 'td': 'Trung điểm', 'pg': 'Tia phân giác', 'dd': 'Hai góc đối đỉnh',
       'chung': 'Cạnh chung hoặc góc chung', 'can': 'Tam giác cân', 'truoc': 'Câu trước đã chứng minh',
       'tgbn': 'Hai tam giác bằng nhau', 'ss': 'Hai đường thẳng song song', 'hinh': 'Nhìn hình thấy bằng nhau'}
def st(t, kind, q, sol, h1='', h2='', **kw):
    d = {"t": t, "kind": kind, "q": q}; d.update(kw); d.update(h1=h1, h2=h2, sol=sol); return d
def facts(*rows):  # rows: (cặp, [mã nguồn])
    return [[f, [SRC[s] for s in ss]] for f, ss in rows]

# ===================================================== ĐỀ 11
de = 11
add(de, 1, 'a', 1.5, H1 + 'a) 6/5 − 1/5 : 3/10', 'EXPR_STEPS', '8/15',
    '6/5 − 1/5 : 3/10 = 6/5 − 1/5 · 10/3 = 6/5 − 2/3 = 18/15 − 10/15 = 8/15.',
    ex(('Chia trước: 1/5 : 3/10', '2/3'), ('Trừ: 6/5 − 2/3', '8/15')),
    chk='F(6,5)-F(1,5)/F(3,10)==F(8,15)')
add(de, 1, 'b', 1.5, H1 + 'b) 1/7 · 1/3 + 1/7 · 1/2 − 1/7', 'EXPR_STEPS', '−1/42',
    '1/7·1/3 + 1/7·1/2 − 1/7 = 1/7·(1/3 + 1/2 − 1) = 1/7·(−1/6) = −1/42.',
    ex((TH + ' 1/7 (viết −1/7 = 1/7·(−1)); gõ biểu thức trong ngoặc', '1/3 + 1/2 − 1'),
       ('Tính trong ngoặc: 1/3 + 1/2 − 1', '−1/6'), ('Nhân: 1/7 · (−1/6)', '−1/42')),
    chk='F(1,7)*F(1,3)+F(1,7)*F(1,2)-F(1,7)==F(-1,42)',
    new='Bước "đặt thừa số chung" cần ô gõ biểu thức trong ngoặc (hoặc chọn thừa số chung 1/7 bằng ô số rồi gõ giá trị trong ngoặc −1/6) – nếu web chưa có bước này.')
add(de, 1, 'c', 1.5, H1 + 'c) 0,4 · √0,25 − (√0,5)²', 'EXPR_STEPS', '−0,3 (= −3/10)',
    '0,4·√0,25 − (√0,5)² = 0,4·0,5 − 0,5 = 0,2 − 0,5 = −0,3.',
    ex(('√0,25', '0,5'), ('(√0,5)²', '0,5'), ('0,4 · 0,5', '0,2'), ('0,2 − 0,5', '−0,3')),
    chk='F(4,10)*F(1,2)-F(1,2)==F(-3,10)', how='√0,25=0,5 vì 0,5²=0,25')
add(de, 2, 'a', 1.0, H2 + 'a) 1 2/3 · x − 1/4 = 5/6', 'EQ_STEPS', 'x = 13/20',
    '5/3·x − 1/4 = 5/6 ⇒ 5/3·x = 5/6 + 1/4 = 13/12 ⇒ x = 13/12 : 5/3 = 13/20.',
    eq((MIX, '5/3 · x − 1/4 = 5/6'), ('Chuyển một số hạng sang vế phải', '5/3 · x = 13/12'),
       ('Chia hai vế cho một số (5/3)', 'x = 13/20')),
    chk='F(5,3)*F(13,20)-F(1,4)==F(5,6)', how='thay x=13/20 vào vế trái',
    new='Thao tác "' + MIX + '" (hoặc cho phép gõ hỗn số và tự đổi).')
add(de, 2, 'b', 1.0, H2 + 'b) (5x + 1/5)² = 4/25', 'EQ_STEPS', 'x = 1/25; x = −3/25',
    '5x + 1/5 = 2/5 hoặc 5x + 1/5 = −2/5. TH1: 5x = 1/5 ⇒ x = 1/25. TH2: 5x = −3/5 ⇒ x = −3/25.',
    eq(('Lấy căn hai vế', '5x + 1/5 = 2/5 hoặc 5x + 1/5 = −2/5'), ('Chuyển một số hạng sang vế phải', '5x = 1/5 hoặc 5x = −3/5'),
       ('Chia hai vế cho một số (5)', 'x = 1/25 hoặc x = −3/25')),
    chk='all((5*x+F(1,5))**2==F(4,25) for x in [F(1,25),F(-3,25)])')
add(de, 3, None, 0.5, 'Bài 3. (0,5 điểm) Quãng đường từ nhà Minh đến trường là 1,5 km. Số bước chân mà bạn Minh cần bước ít nhất để đi hết quãng đường đó là bao nhiêu? Biết 1 m = 3,28 feet và trung bình chiều dài mỗi bước chân của bạn Minh là 2,2 feet.',
    'WORD_NUM', '2237 bước',
    '1,5 km = 1500 m = 1500·3,28 = 4920 feet. 4920 : 2,2 ≈ 2236,36. Vì số bước là số tự nhiên và phải đi hết quãng đường nên cần ít nhất 2237 bước.',
    [{"q": '1,5 km = ? m', "ans": '1500'}, {"q": 'Đổi ra feet', "ans": '4920'},
     {"q": '4920 : 2,2 ≈ ? (làm tròn đến hàng phần trăm)', "ans": '2236,36'},
     {"q": 'Số bước ít nhất', "ans": '2237'}],
    chk='1500*F(328,100)==4920 and math.ceil(F(4920)/F(22,10))==2237', how='4920/2,2 = 24600/11 ≈ 2236,36',
    doubts='Nếu làm tròn thông thường thì ra 2236 bước; đúng nghĩa "ít nhất để đi hết" là làm tròn lên 2237. Cần giáo viên chốt (có thể chấp nhận cả hai ở bước 4 hoặc chỉ 2237).')

D11 = 'Bài 4. (2,5 điểm) Cho tam giác ABC vuông tại A (AB < AC). Vẽ AH ⊥ BC (H ∈ BC). Lấy điểm D thuộc tia đối của tia HA sao cho HD = HA. '
FIG11 = {"desc": '△ABC vuông tại A, AB < AC. H là chân đường vuông góc từ A xuống BC. D đối xứng với A qua H (A, H, D thẳng hàng, H nằm giữa). Qua D kẻ DM // AB, M ∈ BC (H là trung điểm BM). N là chân đường vuông góc từ C xuống đường thẳng AM (N nằm trên tia AM, phía ngoài đoạn AM, và N nằm trên đoạn CD).',
         "coords": {"A": [0, 0], "B": [3, 0], "C": [0, 4], "H": [1.92, 1.44], "D": [3.84, 2.88], "M": [0.84, 2.88], "N": [1.0752, 3.6864]},
         "segments": ['AB', 'AC', 'BC', 'AD', 'BD', 'DM', 'AN', 'CN', 'ND'],
         "right_angles": ['∠BAC', '∠AHB (AD ⊥ BC tại H)', '∠CNA (CN ⊥ AM)'],
         "collinear": ['B,H,M,C', 'A,H,D', 'A,M,N', 'C,N,D (điều phải chứng minh ở câu c)'],
         "parallel": ['DM // AB'],
         "GT": '△ABC vuông tại A, AB < AC; AH ⊥ BC (H ∈ BC); D ∈ tia đối của tia HA, HD = HA; DM // AB (M ∈ BC); CN ⊥ AM (N ∈ AM)',
         "KL": 'a) △BAH = △BDH; BC là tia phân giác của ∠ABD. b) AD là đường trung trực của BM. c) C, N, D thẳng hàng.',
         "model_lines": [['B', 'H', 'M', 'C'], ['A', 'H', 'D'], ['A', 'M', 'N'], ['C', 'N', 'D'], ['A', 'B'], ['A', 'C'], ['B', 'D'], ['D', 'M']],
         "check": 'Toạ độ kiểm bằng Python (Fraction): H=(48/25,36/25), D=2H, M=(21/25,72/25): HB = HM = (−27/25, 36/25); tích chéo (N−C)×(D−C)=0 nên C, N, D thẳng hàng.'}
add(de, 4, 'a', 2.5, D11 + 'a) Chứng minh rằng △BAH = △BDH và tia BC là tia phân giác của ∠ABD.', 'GEO_GUIDE',
    '△BAH = △BDH (c.g.c); ∠ABH = ∠DBH nên BC là tia phân giác của ∠ABD.',
    'Xét △BAH và △BDH: BH chung; ∠BHA = ∠BHD = 90° (AD ⊥ BC); HA = HD (gt) ⇒ △BAH = △BDH (c.g.c) ⇒ ∠ABH = ∠DBH (hai góc tương ứng). Mà tia BH nằm giữa BA, BD nên BH, tức BC, là tia phân giác của ∠ABD.',
    [st('tamgiac', 'tri', 'Viết hai tam giác cần chứng minh bằng nhau, đúng thứ tự đỉnh tương ứng.', '△BAH = △BDH (B ↔ B, A ↔ D, H ↔ H).', map=[{"B": "B", "A": "D", "H": "H"}], h1='Đề đã cho tên hai tam giác.', h2='A ứng với D.'),
     st('rap', 'facts', 'Để △BAH = △BDH, đã có những cặp nào bằng nhau, lấy từ đâu? Rồi chọn trường hợp.', 'BH chung; ∠BHA = ∠BHD = 90° (giả thiết AH ⊥ BC); HA = HD (giả thiết) ⇒ c.g.c.',
        need=facts(('HA=HD', ['gt']), ('BH=BH', ['chung']), ('BHA=BHD', ['gt'])), forbid=['BA=BD', 'ABH=DBH'], kase='c.g.c',
        h1='Cạnh nào nằm trong cả hai tam giác? Góc ở đỉnh H bằng bao nhiêu?', h2='Hai cạnh kề đỉnh H và góc vuông xen giữa.'),
     st('ten', 'angles', 'Muốn BC là tia phân giác của ∠ABD, cần hai góc nào bằng nhau?', '∠ABH = ∠DBH (cũng là ∠ABC = ∠DBC).', accept=[['ABH', 'DBH']], h1='Hai góc cùng đỉnh B, chung cạnh BC.', h2='Một góc có cạnh BA, góc kia có cạnh BD.'),
     st('nguoc', 'tool1', 'Dùng cách nào để có ∠ABH = ∠DBH?', 'Hai tam giác bằng nhau (vừa chứng minh) ⇒ hai góc tương ứng.', need=['Hai tam giác bằng nhau']),
     st('xuoi', 'order', 'Sắp lời giải theo thứ tự viết vào vở.', 'a,b,c → d → e → f',
        lines=[['a', 'BH là cạnh chung', []], ['b', '∠BHA = ∠BHD = 90° (AD ⊥ BC)', []], ['c', 'HA = HD (giả thiết)', []],
               ['d', '△BAH = △BDH (c.g.c)', ['a', 'b', 'c']], ['e', '∠ABH = ∠DBH (hai góc tương ứng)', ['d']], ['f', 'BC là tia phân giác của ∠ABD', ['e']]])],
    figure=FIG11, how='bài chứng minh; hình kiểm bằng toạ độ (xem figure.check)', new='Bước rap cần nhận dòng "cạnh chung" (vd BH = BH hoặc gõ BH + nguồn "Cạnh chung"): factKey trong guide.js hiện trả null khi hai vế trùng nhau.')
add(de, 4, 'b', 2.5, D11 + 'b) Qua D vẽ đường thẳng song song với AB, cắt BC tại M. Chứng minh rằng AD là đường trung trực của đoạn thẳng BM.', 'GEO_GUIDE',
    'AD ⊥ BM tại H và HB = HM ⇒ AD là đường trung trực của BM.',
    'Xét △HAB và △HDM: ∠AHB = ∠DHM (đối đỉnh); HA = HD (gt); ∠HAB = ∠HDM (so le trong, AB // DM) ⇒ △HAB = △HDM (g.c.g) ⇒ HB = HM. Lại có AD ⊥ BM tại H ⇒ AD là đường trung trực của BM.',
    [st('nguoc', 'tool1', 'AD đã vuông góc với BM tại H. Còn cần H là gì của đoạn BM?', 'H là trung điểm của BM (HB = HM).', need=['Trung điểm'], h1='Định nghĩa đường trung trực có hai ý.', h2='Vuông góc tại ... của đoạn thẳng.'),
     st('nguoc', 'tool1', 'Dùng cách nào để có HB = HM?', 'Chứng minh hai tam giác chứa HB, HM bằng nhau.', need=['Hai tam giác bằng nhau']),
     st('tamgiac', 'tri', 'Viết hai tam giác cần chứng minh bằng nhau (HB ứng với HM).', '△HAB = △HDM (H ↔ H, A ↔ D, B ↔ M).', map=[{"H": "H", "A": "D", "B": "M"}], h1='Một tam giác có cạnh HB, tam giác kia có cạnh HM, đều có đỉnh H.'),
     st('ten', 'angles', 'AB // DM. Viết một cặp góc so le trong tạo bởi đường AD cắt AB và DM.', '∠HAB và ∠HDM (tức ∠DAB và ∠ADM).', accept=[['HAB', 'HDM']]),
     st('rap', 'facts', 'Ráp dữ kiện cho △HAB = △HDM và chọn trường hợp.', 'HA = HD (gt); ∠AHB = ∠DHM (đối đỉnh); ∠HAB = ∠HDM (so le trong, AB // DM) ⇒ g.c.g.',
        need=facts(('HA=HD', ['gt']), ('AHB=DHM', ['dd', 'gt']), ('HAB=HDM', ['ss'])), forbid=['HB=HM', 'AB=DM'], kase='g.c.g'),
     st('xuoi', 'order', 'Sắp lời giải.', 'a,b,c → d → e; f → g',
        lines=[['a', 'HA = HD (giả thiết)', []], ['b', '∠AHB = ∠DHM (hai góc đối đỉnh)', []], ['c', '∠HAB = ∠HDM (so le trong, AB // DM)', []],
               ['d', '△HAB = △HDM (g.c.g)', ['a', 'b', 'c']], ['e', 'HB = HM (hai cạnh tương ứng)', ['d']], ['f', 'AD ⊥ BM tại H (giả thiết)', []],
               ['g', 'AD là đường trung trực của BM', ['e', 'f']]])],
    figure='xem Đề 11 Bài 4a', how='bài chứng minh; toạ độ: HB = HM')
add(de, 4, 'c', 2.5, D11 + 'c) Vẽ đường thẳng CN vuông góc với đường thẳng AM (N ∈ AM). Chứng minh ba điểm C, N, D thẳng hàng.', 'GEO_GUIDE',
    'CD ⊥ AM; mà CN ⊥ AM ⇒ C, N, D thẳng hàng.',
    '△HAB = △HAM (c.g.c: AH chung, ∠AHB = ∠AHM = 90°, HB = HM) ⇒ ∠BAH = ∠MAH. △HAC = △HDC (c.g.c: HC chung, ∠AHC = ∠DHC = 90°, HA = HD) ⇒ ∠CAH = ∠CDH. Gọi K là giao điểm của DC và AM. Trong △AKD: ∠KAD + ∠KDA = ∠MAH + ∠CDH = ∠BAH + ∠CAH = ∠BAC = 90° ⇒ ∠AKD = 90° ⇒ DC ⊥ AM. Qua C chỉ có một đường thẳng vuông góc với AM, mà CN ⊥ AM, CD ⊥ AM ⇒ C, N, D thẳng hàng.',
    [st('nho', 'NEW:coll', 'Muốn chứng minh C, N, D thẳng hàng, em chứng minh điều gì?', 'Chứng minh CD ⊥ AM, rồi dùng: qua C chỉ có một đường thẳng vuông góc với AM.', options=[COLL_PERP, COLL_EUC, 'Hai góc kề bù có tổng 180°'], need=[COLL_PERP]),
     st('nho', 'tools', 'Muốn chứng minh CD ⊥ AM (gọi K là giao điểm của CD và AM), em dùng cách nào?', 'Tính ∠AKD trong △AKD bằng tổng ba góc.', need=['Tổng ba góc trong tam giác'], okx=['Hai góc kề bù']),
     st('nguoc', 'tool1', 'Dùng cách nào để có ∠MAH = ∠BAH?', '△HAB = △HAM (c.g.c) hoặc AD là trung trực của BM ⇒ AB = AM ⇒ △ABM cân.', need=['Hai tam giác bằng nhau'], okx=['Tam giác cân', 'Đường trung trực']),
     st('nguoc', 'tool1', 'Dùng cách nào để có ∠CDH = ∠CAH?', '△HAC = △HDC (c.g.c).', need=['Hai tam giác bằng nhau'], okx=['Đường trung trực']),
     st('tinh', 'num', '∠MAH + ∠CDH = ∠BAH + ∠CAH = ∠BAC. Vậy ∠AKD = ? độ', '∠AKD = 180° − 90° = 90°.', ans=90, unit='°'),
     st('xuoi', 'order', 'Sắp lời giải.', 'a → b; c → d; b,d → e → f → g',
        lines=[['a', '△HAB = △HAM (c.g.c)', []], ['b', '∠BAH = ∠MAH', ['a']], ['c', '△HAC = △HDC (c.g.c)', []], ['d', '∠CAH = ∠CDH', ['c']],
               ['e', '∠KAD + ∠KDA = ∠BAH + ∠CAH = 90°', ['b', 'd']], ['f', '∠AKD = 90° nên CD ⊥ AM', ['e']], ['g', 'CN ⊥ AM nên C, N, D thẳng hàng', ['f']]])],
    figure='xem Đề 11 Bài 4a (thêm điểm K = giao của CD và AM, trùng N)', how='toạ độ: (N−C)×(D−C)=0',
    new=NEW_COLL + ' Cần thêm thao tác "Gọi K là giao điểm" (điểm phụ) vào mô hình hình.',
    doubts='Cách thường gặp dùng tính chất ba đường cao (D là trực tâm △ACM), phần này học ở HK2; ở đây dùng cách cộng góc chỉ cần kiến thức HKI. Giáo viên chọn một cách.')

FIG11_5 = {"chart": 'line', "title": 'Tốc độ tăng GDP 9 tháng của Việt Nam so với cùng kì năm trước các năm 2013 – 2022',
           "x_label": 'Năm', "y_label": 'Tốc độ tăng GDP (%)', "y_axis": '0 – 10, vạch 1,00',
           "series": [{"name": 'Tốc độ tăng GDP', "points": [[2013, 5.26], [2014, 6.11], [2015, 6.85], [2016, 6.40], [2017, 6.49], [2018, 7.35], [2019, 7.30], [2020, 2.19], [2021, 1.57], [2022, 8.83]]}]}
T5 = 'Bài 5. (1,0 điểm) Biểu đồ đoạn thẳng sau đây cho biết tốc độ tăng GDP 9 tháng của Việt Nam so với cùng kì năm trước các năm 2013-2022. '
add(de, 5, 'a', 1.0, T5 + 'a) Lập bảng thống kê biểu diễn tốc độ tăng GDP 9 tháng của Việt Nam so với cùng kì năm trước trong 5 năm từ năm 2018 đến năm 2022.', 'STAT_TABLE',
    {"header": ['Năm', 'Tốc độ tăng GDP (%)'], "rows": [[2018, '7,35'], [2019, '7,30'], [2020, '2,19'], [2021, '1,57'], [2022, '8,83']]},
    'Đọc trên biểu đồ các điểm ứng với năm 2018–2022.',
    [{"q": 'Tên tiêu chí (cột 1, cột 2)', "ans": 'Năm; Tốc độ tăng GDP (%)', "kind": 'chọn từ danh sách'},
     {"q": 'Gõ 5 giá trị theo năm 2018 → 2022', "ans": ['7,35', '7,30', '2,19', '1,57', '8,83']}],
    figure=FIG11_5, how='đọc biểu đồ (ảnh phóng to)', new='Biểu đồ đoạn thẳng (web hiện chỉ có biểu đồ quạt tròn genPie).')
add(de, 5, 'b', 1.0, T5 + 'b) Hai năm nào có tốc độ tăng GDP 9 tháng của Việt Nam so với cùng kì năm trước thấp nhất? Giải thích.', 'STAT_MCQ',
    {"years": [2020, 2021], "values": ['2,19%', '1,57%']},
    'Năm 2020 (2,19%) và năm 2021 (1,57%) vì đây là hai giá trị nhỏ nhất trên biểu đồ (các năm khác đều trên 5%).',
    [{"q": 'Chọn hai năm (chọn nhiều trong 10 năm 2013–2022)', "ans": [2020, 2021]},
     {"q": 'Giải thích: gõ tốc độ tăng của hai năm đó (%)', "ans": ['2,19', '1,57'], "kind": 'STAT_NUM'}],
    figure='xem Đề 11 Bài 5a', chk='sorted([5.26,6.11,6.85,6.40,6.49,7.35,7.30,2.19,1.57,8.83])[:2]==[1.57,2.19]',
    new='Biểu đồ đoạn thẳng; câu chọn nhiều năm trên trục hoành.',
    doubts='"Giải thích" trong đáp án thường kèm lí do thực tế (đại dịch COVID-19). Không đưa vào máy chấm vì đề không cho thông tin này.')
add(de, 6, None, 0.5, 'Bài 6. (0,5 điểm) Tìm giá trị nhỏ nhất của biểu thức A = |x + 1011| + |x + 1012|.', 'ADV',
    'GTNN của A là 1, khi −1012 ≤ x ≤ −1011.',
    'A = |−x − 1011| + |x + 1012| ≥ |−x − 1011 + x + 1012| = 1. Dấu "=" xảy ra khi (−x − 1011)(x + 1012) ≥ 0 ⇔ −1012 ≤ x ≤ −1011. Vậy GTNN của A là 1.',
    [{"q": '|x + 1011| = |? |, viết lại để cộng hai biểu thức trong trị tuyệt đối mất x', "ans": '−x − 1011', "kind": 'ô biểu thức'},
     {"q": '(−x − 1011) + (x + 1012) = ?', "ans": '1'},
     {"q": 'Giá trị nhỏ nhất của A', "ans": '1'},
     {"q": 'A nhỏ nhất khi x nằm trong đoạn nào? Gõ hai đầu mút', "ans": ['−1012', '−1011']}],
    chk='min(abs(F(k,100)+1011)+abs(F(k,100)+1012) for k in range(-110000,-90000))==1',
    how='quét x bước 0,01 trên [−1100; −900]; tại x = −1011,5 thì A = 1',
    new='Ô nhập đoạn giá trị "a ≤ x ≤ b" (chưa có). Bước 1 cần ô gõ biểu thức chứa x.')

# ===================================================== ĐỀ 12
de = 12
H1b = 'Bài 1. (1,0 điểm) Tính giá trị của các biểu thức sau (tính hợp lí nếu có thể): '
add(de, 1, 'a', 1.0, H1b + 'a) 7/4 − 3/4 : (−1)/3', 'EXPR_STEPS', '4',
    '7/4 − 3/4 : (−1/3) = 7/4 − 3/4·(−3) = 7/4 + 9/4 = 16/4 = 4.',
    ex(('Chia trước: 3/4 : (−1/3)', '−9/4'), ('7/4 − (−9/4)', '4')), chk='F(7,4)-F(3,4)/F(-1,3)==4')
add(de, 1, 'b', 1.0, H1b + 'b) (−3)/11 : 5/3 + 8/33 · √(9/25)', 'EXPR_STEPS', '−1/55',
    '(−3)/11 : 5/3 + 8/33·√(9/25) = (−3)/11·3/5 + 8/33·3/5 = 3/5·((−9)/33 + 8/33) = 3/5·(−1/33) = −1/55.',
    ex(('√(9/25)', '3/5'), ('(−3)/11 : 5/3', '−9/55'), ('8/33 · 3/5', '8/55'), ('−9/55 + 8/55', '−1/55')),
    chk='F(-3,11)/F(5,3)+F(8,33)*F(3,5)==F(-1,55)')
add(de, 2, 'a', 1.0, H2 + 'a) x + (−2)/3 = 1/3', 'EQ_STEPS', 'x = 1',
    'x = 1/3 − (−2/3) = 1/3 + 2/3 = 1.', eq(('Chuyển một số hạng sang vế phải', 'x = 1')), chk='1+F(-2,3)==F(1,3)')
add(de, 2, 'b', 1.0, H2 + 'b) |2x − 1| + 2 = 5', 'EQ_STEPS', 'x = 2; x = −1',
    '|2x − 1| = 3 ⇒ 2x − 1 = 3 hoặc 2x − 1 = −3 ⇒ 2x = 4 hoặc 2x = −2 ⇒ x = 2 hoặc x = −1.',
    eq(('Chuyển một số hạng sang vế phải', '|2x − 1| = 3'), (ABS, '2x − 1 = 3 hoặc 2x − 1 = −3'),
       ('Chuyển một số hạng sang vế phải', '2x = 4 hoặc 2x = −2'), ('Chia hai vế cho một số (2)', 'x = 2 hoặc x = −1')),
    chk='all(abs(2*x-1)+2==5 for x in [2,-1])', new='Thao tác "' + ABS + '".')
B3 = 'Bài 3. (1,0 điểm) Chỉ số khối cơ thể thường được biết đến với tên viết tắt BMI theo tên tiếng Anh Body Mass Index, là một tỉ số cho phép đánh giá thể trạng của một người là gầy, bình thường hay béo. Chỉ số khối cơ thể của một người được tính theo công thức sau: BMI = m/h², trong đó m là khối lượng cơ thể tính theo ki-lô-gam, h là chiều cao tính theo mét. Kết quả cân nặng và chiều cao của bạn Phương lớp 7A (độ tuổi 13) lần lượt là 46,5 kg và 1,51 m. '
add(de, 3, 'a', 1.0, B3 + 'a) Tính chỉ số BMI của bạn Phương (làm tròn kết quả với độ chính xác d = 0,005).', 'WORD_NUM', '20,39',
    'BMI = 46,5 : 1,51² = 46,5 : 2,2801 ≈ 20,3938… ≈ 20,39 (d = 0,005 nên làm tròn đến hàng phần trăm).',
    [{"q": 'h² = 1,51² = ?', "ans": '2,2801'}, {"q": 'BMI = 46,5 : 2,2801 ≈ ? (làm tròn với d = 0,005)', "ans": '20,39'}],
    chk='F(151,100)**2==F(22801,10000) and round(46.5/1.51**2,2)==20.39', how='46,5/2,2801 = 20,39384…')
add(de, 3, 'b', 1.0, B3 + 'b) Người ta đánh giá thể trạng của học sinh lớp 7 (độ tuổi 13) theo BMI như sau: • BMI < 15,2 : Thiếu cân; • 15,2 ≤ BMI < 22,7 : Sức khỏe dinh dưỡng tốt; • 22,7 ≤ BMI < 27,2 : Nguy cơ béo phì; • 27,2 ≤ BMI : Béo phì. Nhận xét thể trạng (thiếu cân, sức khỏe dinh dưỡng tốt, nguy cơ béo phì, béo phì) của bạn Phương.', 'WORD_NUM',
    'Sức khỏe dinh dưỡng tốt', 'Vì 15,2 ≤ 20,39 < 22,7 nên bạn Phương có sức khỏe dinh dưỡng tốt.',
    [{"q": 'Chọn thể trạng (4 lựa chọn đúng như đề: Thiếu cân / Sức khỏe dinh dưỡng tốt / Nguy cơ béo phì / Béo phì)', "ans": 'Sức khỏe dinh dưỡng tốt', "kind": 'mcq'}],
    chk='15.2<=20.39<22.7', new='Bước trắc nghiệm trong bài thực tế (dùng lại dạng mcq có sẵn).')
D12 = 'Bài 4. (2,5 điểm) Cho tam giác ABC có AB = AC. Lấy điểm K nằm trong tam giác sao cho KB = KC. '
FIG12 = {"desc": '△ABC cân tại A (AB = AC), K nằm trong tam giác trên đường cao từ A (KB = KC). P là chân đường vuông góc từ K xuống AB, Q là chân đường vuông góc từ K xuống AC. Nối AK, PQ (PQ // BC).',
         "coords": {"A": [0, 4], "B": [-3, 0], "C": [3, 0], "K": [0, 1.5], "P": [-1.2, 2.4], "Q": [1.2, 2.4]},
         "segments": ['AB', 'AC', 'BC', 'AK', 'KB', 'KC', 'KP', 'KQ', 'PQ'],
         "right_angles": ['∠KPA (KP ⊥ AB)', '∠KQA (KQ ⊥ AC)'],
         "collinear": ['A,P,B', 'A,Q,C'],
         "GT": '△ABC, AB = AC; K nằm trong tam giác, KB = KC; KP ⊥ AB (P ∈ AB), KQ ⊥ AC (Q ∈ AC)',
         "KL": 'a) △ABK = △ACK. b) AK là đường trung trực của PQ. c) PQ // BC.',
         "model_lines": [['A', 'P', 'B'], ['A', 'Q', 'C'], ['B', 'C'], ['A', 'K'], ['K', 'B'], ['K', 'C'], ['K', 'P'], ['K', 'Q'], ['P', 'Q']],
         "check": 'Toạ độ kiểm bằng Python: P=(−1,2; 2,4), Q=(1,2; 2,4) cùng tung độ ⇒ PQ // BC; AK là trục đối xứng.'}
add(de, 4, 'a', 2.5, D12 + 'a) Chứng minh △ABK = △ACK.', 'GEO_GUIDE', '△ABK = △ACK (c.c.c)',
    'Xét △ABK và △ACK: AB = AC (gt); KB = KC (gt); AK chung ⇒ △ABK = △ACK (c.c.c).',
    [st('tamgiac', 'tri', 'Viết hai tam giác, đúng thứ tự đỉnh tương ứng.', '△ABK = △ACK (A ↔ A, B ↔ C, K ↔ K).', map=[{"A": "A", "B": "C", "K": "K"}]),
     st('rap', 'facts', 'Ráp dữ kiện và chọn trường hợp.', 'AB = AC (gt), KB = KC (gt), AK chung ⇒ c.c.c.',
        need=facts(('AB=AC', ['gt']), ('KB=KC', ['gt']), ('AK=AK', ['chung'])), forbid=['BAK=CAK'], kase='c.c.c'),
     st('xuoi', 'order', 'Sắp lời giải.', 'a,b,c → d',
        lines=[['a', 'AB = AC (giả thiết)', []], ['b', 'KB = KC (giả thiết)', []], ['c', 'AK là cạnh chung', []], ['d', '△ABK = △ACK (c.c.c)', ['a', 'b', 'c']]])],
    figure=FIG12, how='bài chứng minh', new='Bước rap cần nhận dòng "cạnh chung" (vd BH = BH hoặc gõ BH + nguồn "Cạnh chung"): factKey trong guide.js hiện trả null khi hai vế trùng nhau.')
add(de, 4, 'b', 2.5, D12 + 'b) Kẻ KP vuông góc với AB (P ∈ AB), KQ vuông góc với AC (Q ∈ AC). Chứng minh AK là đường trung trực của đoạn thẳng PQ.', 'GEO_GUIDE',
    'AP = AQ và KP = KQ ⇒ AK là đường trung trực của PQ.',
    'Từ câu a: ∠PAK = ∠QAK. Xét △APK vuông tại P và △AQK vuông tại Q: AK chung (cạnh huyền); ∠PAK = ∠QAK ⇒ △APK = △AQK (cạnh huyền – góc nhọn) ⇒ AP = AQ, KP = KQ. Vậy A và K cùng cách đều P, Q nên AK là đường trung trực của PQ.',
    [st('nho', 'tools', 'Muốn chứng minh AK là đường trung trực của PQ, em dùng cách nào?', 'Hai điểm A, K cùng cách đều P và Q (tính chất đường trung trực).', need=['Đường trung trực'], okx=['Trung điểm', 'Hai tam giác bằng nhau']),
     st('nguoc', 'tool1', 'Dùng cách nào để có AP = AQ và KP = KQ?', '△APK = △AQK.', need=['Hai tam giác bằng nhau']),
     st('tamgiac', 'tri', 'Viết hai tam giác cần chứng minh bằng nhau.', '△APK = △AQK (A ↔ A, P ↔ Q, K ↔ K).', map=[{"A": "A", "P": "Q", "K": "K"}]),
     st('rap', 'facts', 'Ráp dữ kiện và chọn trường hợp.', 'AK chung; ∠PAK = ∠QAK (câu a); ∠APK = ∠AQK = 90° (gt) ⇒ cạnh huyền – góc nhọn.',
        need=facts(('AK=AK', ['chung']), ('PAK=QAK', ['truoc', 'tgbn']), ('APK=AQK', ['gt'])), forbid=['AP=AQ', 'KP=KQ'], kase='Cạnh huyền – góc nhọn',
        h1='Hai tam giác vuông. Câu a cho biết hai góc nào ở đỉnh A bằng nhau?'),
     st('xuoi', 'order', 'Sắp lời giải.', 'a → b; b,c,d → e → f → g',
        lines=[['a', '△ABK = △ACK (câu a)', []], ['b', '∠PAK = ∠QAK (hai góc tương ứng)', ['a']], ['c', 'AK là cạnh chung', []], ['d', '∠APK = ∠AQK = 90°', []],
               ['e', '△APK = △AQK (cạnh huyền – góc nhọn)', ['b', 'c', 'd']], ['f', 'AP = AQ, KP = KQ', ['e']], ['g', 'AK là đường trung trực của PQ', ['f']]])],
    figure='xem Đề 12 Bài 4a', how='bài chứng minh', new='Bước rap cần nhận dòng "cạnh chung" (vd BH = BH hoặc gõ BH + nguồn "Cạnh chung"): factKey trong guide.js hiện trả null khi hai vế trùng nhau.')
add(de, 4, 'c', 2.5, D12 + 'c) Chứng minh PQ // BC.', 'GEO_GUIDE', 'PQ ⊥ AK và BC ⊥ AK ⇒ PQ // BC.',
    'AB = AC, KB = KC nên A, K cùng thuộc đường trung trực của BC ⇒ AK ⊥ BC. Theo câu b, AK ⊥ PQ. Vậy PQ // BC (cùng vuông góc với AK).',
    [st('nho', 'tools', 'Muốn chứng minh PQ // BC, em có thể dùng những cách nào?', 'Góc đồng vị, góc so le trong, cùng vuông góc với một đường thẳng thứ ba…', need=['Góc đồng vị', 'Cùng vuông góc với một đường thẳng thứ ba'], okx=['Góc so le trong', 'Góc trong cùng phía', 'Cùng song song với một đường thẳng thứ ba']),
     st('loc', 'filter', 'Với bài này, cách nào nên thử trước?', 'Câu b đã có AK ⊥ PQ → thử "cùng vuông góc với AK".', rows=[['Cùng vuông góc với một đường thẳng thứ ba', 'Thử'], ['Cùng song song với một đường thẳng thứ ba', 'Loại']]),
     st('nguoc', 'tool1', 'Vì sao AK ⊥ BC?', 'A và K cùng cách đều B, C ⇒ AK là đường trung trực của BC.', need=['Đường trung trực'], okx=['Hai tam giác bằng nhau', 'Tam giác cân']),
     st('xuoi', 'order', 'Sắp lời giải.', 'a,b → c; d; c,d → e',
        lines=[['a', 'AB = AC, KB = KC (giả thiết)', []], ['b', 'A, K thuộc đường trung trực của BC', ['a']], ['c', 'AK ⊥ BC', ['b']], ['d', 'AK ⊥ PQ (câu b)', []], ['e', 'PQ // BC (cùng vuông góc với AK)', ['c', 'd']]])],
    figure='xem Đề 12 Bài 4a', how='toạ độ: P, Q cùng tung độ 2,4')
FIG12_5 = {"chart": 'pie', "title": 'Tỉ lệ phần trăm loại thức uống yêu thích của học sinh khối lớp 7',
           "slices": [['Nước chanh', 13], ['Nước cam', 15], ['Nước suối', '? (= 32)'], ['Trà sữa', 40]], "note": 'Hình gốc ghi "? %" cho Nước suối.'}
T5 = 'Bài 5. (1,0 điểm) Tỉ lệ phần trăm loại thức uống yêu thích của học sinh khối lớp 7 được biểu diễn trên biểu đồ sau: '
add(de, 5, 'a', 1.0, T5 + 'a) Số học sinh yêu thích nước suối chiếm bao nhiêu phần trăm? Lập bảng thống kê biểu diễn tỉ lệ phần trăm loại thức uống yêu thích của học sinh khối lớp 7.', 'STAT_TABLE',
    {"nuoc_suoi": '32%', "header": ['Loại thức uống', 'Tỉ lệ (%)'], "rows": [['Nước chanh', 13], ['Nước cam', 15], ['Nước suối', 32], ['Trà sữa', 40]]},
    'Nước suối: 100% − 13% − 15% − 40% = 32%. Lập bảng 4 loại với tỉ lệ 13; 15; 32; 40.',
    [{"q": 'Nước suối chiếm bao nhiêu %?', "ans": '32', "kind": 'STAT_NUM'},
     {"q": 'Bảng: tên tiêu chí + 4 giá trị', "ans": 'Loại thức uống | Nước chanh, Nước cam, Nước suối, Trà sữa ; Tỉ lệ (%) | 13, 15, 32, 40'}],
    figure=FIG12_5, chk='100-13-15-40==32')
add(de, 5, 'b', 1.0, T5 + 'b) Dựa vào biểu đồ trên và bảng thống kê lập được ở câu a, hãy cho biết trong buổi liên hoan cuối năm khối lớp 7 nên mua những loại nước uống nào và mua loại nào nhiều nhất? Giải thích.', 'STAT_MCQ',
    'Mua cả 4 loại (nước chanh, nước cam, nước suối, trà sữa); mua trà sữa nhiều nhất vì chiếm tỉ lệ cao nhất 40%.',
    'Cả 4 loại đều có học sinh thích nên mua cả 4 loại; trà sữa có tỉ lệ lớn nhất (40%) nên mua nhiều nhất.',
    [{"q": 'Nên mua những loại nào? (chọn nhiều)', "ans": ['Nước chanh', 'Nước cam', 'Nước suối', 'Trà sữa']},
     {"q": 'Mua loại nào nhiều nhất?', "ans": 'Trà sữa'}, {"q": 'Loại đó chiếm bao nhiêu %?', "ans": '40', "kind": 'STAT_NUM'}],
    figure='xem Đề 12 Bài 5a', chk='max([13,15,32,40])==40',
    doubts='Câu "nên mua những loại nào" là câu mở; đáp án phổ biến là cả 4 loại. Giáo viên xác nhận.')
add(de, 6, None, 0.5, 'Bài 6. (0,5 điểm) Tìm giá trị nhỏ nhất của biểu thức A = 2022√(x² + 1) + 2023.', 'ADV', 'GTNN của A là 4045, khi x = 0.',
    'x² ≥ 0 ⇒ x² + 1 ≥ 1 ⇒ √(x² + 1) ≥ 1 ⇒ A ≥ 2022·1 + 2023 = 4045. Dấu "=" khi x = 0. Vậy GTNN của A là 4045.',
    [{"q": 'Giá trị nhỏ nhất của x² + 1', "ans": '1'}, {"q": 'Giá trị nhỏ nhất của √(x² + 1)', "ans": '1'},
     {"q": 'Giá trị nhỏ nhất của A', "ans": '4045'}, {"q": 'A nhỏ nhất khi x = ?', "ans": '0'}],
    chk='2022*1+2023==4045 and min(2022*math.sqrt((k/10)**2+1)+2023 for k in range(-100,101))==4045.0')

# ===================================================== ĐỀ 13
de = 13
add(de, 1, 'a', 1.5, H1 + 'a) 2/5 + 3/5 · 10/7', 'EXPR_STEPS', '44/35',
    '2/5 + 3/5·10/7 = 2/5 + 6/7 = 14/35 + 30/35 = 44/35.', ex(('Nhân trước: 3/5 · 10/7', '6/7'), ('2/5 + 6/7', '44/35')),
    chk='F(2,5)+F(3,5)*F(10,7)==F(44,35)')
add(de, 1, 'b', 1.5, H1 + 'b) 3/4 · 37 1/2 − 3/4 · 13 1/2', 'EXPR_STEPS', '18',
    '3/4·37 1/2 − 3/4·13 1/2 = 3/4·(37 1/2 − 13 1/2) = 3/4·24 = 18.',
    ex((TH + ' 3/4; gõ biểu thức trong ngoặc', '37 1/2 − 13 1/2'), ('37 1/2 − 13 1/2', '24'), ('3/4 · 24', '18')),
    chk='F(3,4)*F(75,2)-F(3,4)*F(27,2)==18', new='Ô nhập hỗn số (nếu chưa có) và bước "đặt thừa số chung".')
add(de, 1, 'c', 1.5, H1 + 'c) 6 : (−1/2) + √25 − (−2023)⁰', 'EXPR_STEPS', '−8',
    '6 : (−1/2) + √25 − (−2023)⁰ = −12 + 5 − 1 = −8.',
    ex(('6 : (−1/2)', '−12'), ('√25', '5'), ('(−2023)⁰', '1'), ('−12 + 5 − 1', '−8')), chk='6/F(-1,2)+5-1==-8')
add(de, 2, 'a', 1.0, H2 + 'a) 8/5 − 3/5 : x = 0,4', 'EQ_STEPS', 'x = 1/2',
    '3/5 : x = 8/5 − 0,4 = 8/5 − 2/5 = 6/5 ⇒ x = 3/5 : 6/5 = 1/2.',
    eq(('Chuyển một số hạng sang vế phải (8/5)', '−3/5 : x = −6/5'), ('Đổi dấu hai vế', '3/5 : x = 6/5'), (DIVISOR, 'x = 1/2')),
    chk='F(8,5)-F(3,5)/F(1,2)==F(4,10)', new='Thao tác "' + DIVISOR + '" (x nằm ở số chia).')
add(de, 2, 'b', 1.0, H2 + 'b) 4/5 − |x − 1/2| = 3/4', 'EQ_STEPS', 'x = 11/20; x = 9/20',
    '|x − 1/2| = 4/5 − 3/4 = 1/20 ⇒ x − 1/2 = 1/20 hoặc x − 1/2 = −1/20 ⇒ x = 11/20 hoặc x = 9/20.',
    eq(('Chuyển một số hạng sang vế phải (4/5)', '−|x − 1/2| = −1/20'), ('Đổi dấu hai vế', '|x − 1/2| = 1/20'), (ABS, 'x − 1/2 = 1/20 hoặc x − 1/2 = −1/20'),
       ('Chuyển một số hạng sang vế phải', 'x = 11/20 hoặc x = 9/20')),
    chk='all(F(4,5)-abs(x-F(1,2))==F(3,4) for x in [F(11,20),F(9,20)])', new='Thao tác "' + ABS + '".')
add(de, 3, None, 0.5, 'Bài 3. (0,5 điểm) Một người mua một món hàng phải trả tổng cộng 825000 đồng, kể cả thuế giá trị gia tăng (VAT) với mức 10%. Nếu như thuế VAT được giảm còn 8% thì người đó cần phải trả tổng cộng bao nhiêu tiền?',
    'WORD_NUM', '810000 đồng',
    'Giá chưa thuế: 825000 : (100% + 10%) = 825000 : 1,1 = 750000 (đồng). Khi VAT 8%: 750000·108% = 810000 (đồng).',
    [{"q": 'Giá món hàng chưa có thuế (đồng)', "ans": '750000'}, {"q": 'Số tiền phải trả khi VAT 8% (đồng)', "ans": '810000'}],
    chk='F(825000)/F(110,100)==750000 and 750000*F(108,100)==810000')
D13 = 'Bài 4. (2,5 điểm) Cho tam giác ABC. Gọi I là trung điểm của AB. Trên tia đối của tia IC, lấy điểm M sao cho IM = IC. '
FIG13 = {"desc": '△ABC bất kì. I là trung điểm AB; M đối xứng với C qua I (C, I, M thẳng hàng, I nằm giữa). E là trung điểm AC; N đối xứng với B qua E. M, A, N thẳng hàng, A là trung điểm MN, MN // BC.',
         "coords": {"A": [1, 4], "B": [0, 0], "C": [5, 0], "I": [0.5, 2], "M": [-4, 4], "E": [3, 2], "N": [6, 4]},
         "segments": ['AB', 'AC', 'BC', 'CM', 'BN', 'AM', 'AN'],
         "collinear": ['A,I,B', 'C,I,M', 'A,E,C', 'B,E,N', 'M,A,N (điều phải chứng minh ở câu c)'],
         "GT": '△ABC; I là trung điểm AB; M ∈ tia đối của tia IC, IM = IC; E là trung điểm AC; N ∈ tia đối của tia EB, EN = EB',
         "KL": 'a) △AIM = △BIC. b) AN // BC. c) A là trung điểm của MN.',
         "model_lines": [['A', 'I', 'B'], ['C', 'I', 'M'], ['A', 'E', 'C'], ['B', 'E', 'N'], ['B', 'C'], ['M', 'A', 'N']],
         "check": 'Toạ độ kiểm bằng Python: M = 2I − C = (−4; 4), N = 2E − B = (6; 4); trung điểm MN = (1; 4) = A.'}
add(de, 4, 'a', 2.5, D13 + 'a) Chứng minh rằng △AIM = △BIC.', 'GEO_GUIDE', '△AIM = △BIC (c.g.c)',
    'Xét △AIM và △BIC: IA = IB (I là trung điểm AB); ∠AIM = ∠BIC (đối đỉnh); IM = IC (gt) ⇒ △AIM = △BIC (c.g.c).',
    [st('tamgiac', 'tri', 'Viết hai tam giác, đúng thứ tự đỉnh tương ứng.', '△AIM = △BIC (A ↔ B, I ↔ I, M ↔ C).', map=[{"A": "B", "I": "I", "M": "C"}]),
     st('rap', 'facts', 'Ráp dữ kiện và chọn trường hợp.', 'IA = IB (trung điểm), ∠AIM = ∠BIC (đối đỉnh), IM = IC (gt) ⇒ c.g.c.',
        need=facts(('IA=IB', ['td']), ('AIM=BIC', ['dd']), ('IM=IC', ['gt'])), forbid=['AM=BC'], kase='c.g.c'),
     st('xuoi', 'order', 'Sắp lời giải.', 'a,b,c → d',
        lines=[['a', 'IA = IB (I là trung điểm AB)', []], ['b', '∠AIM = ∠BIC (hai góc đối đỉnh)', []], ['c', 'IM = IC (giả thiết)', []], ['d', '△AIM = △BIC (c.g.c)', ['a', 'b', 'c']]])],
    figure=FIG13, how='bài chứng minh')
add(de, 4, 'b', 2.5, D13 + 'b) Gọi E là trung điểm của AC. Trên tia đối của tia EB lấy điểm N sao cho EN = EB. Chứng minh AN // BC.', 'GEO_GUIDE',
    '△AEN = △CEB (c.g.c) ⇒ ∠EAN = ∠ECB (so le trong) ⇒ AN // BC.',
    'Xét △AEN và △CEB: EA = EC (E là trung điểm AC); ∠AEN = ∠CEB (đối đỉnh); EN = EB (gt) ⇒ △AEN = △CEB (c.g.c) ⇒ ∠EAN = ∠ECB (hai góc tương ứng). Hai góc này ở vị trí so le trong ⇒ AN // BC.',
    [st('nho', 'tools', 'Muốn chứng minh AN // BC, em có thể dùng những cách nào?', 'Góc so le trong, góc đồng vị, cùng vuông góc với đường thứ ba.', need=['Góc so le trong', 'Góc đồng vị', 'Cùng vuông góc với một đường thẳng thứ ba'], okx=['Góc trong cùng phía', 'Cùng song song với một đường thẳng thứ ba']),
     st('loc', 'filter', 'Mỗi cách đáng thử hay nên loại?', 'Đề không có vuông góc → loại.', rows=[['Góc so le trong', 'Thử'], ['Góc đồng vị', 'Thử'], ['Cùng vuông góc với một đường thẳng thứ ba', 'Loại']]),
     st('ten', 'angles', 'Viết một cặp góc so le trong của AN và BC.', '∠NAC và ∠ACB (cát tuyến AC) hoặc ∠ANB và ∠NBC (cát tuyến BN).', accept=[['NAE', 'ECB'], ['ANE', 'EBC']]),
     st('nguoc', 'tool1', 'Dùng cách nào để có ∠EAN = ∠ECB?', 'Hai tam giác bằng nhau.', need=['Hai tam giác bằng nhau']),
     st('tamgiac', 'tri', 'Viết hai tam giác (∠EAN ứng với ∠ECB).', '△AEN = △CEB (A ↔ C, E ↔ E, N ↔ B).', map=[{"A": "C", "E": "E", "N": "B"}]),
     st('rap', 'facts', 'Ráp dữ kiện và chọn trường hợp.', 'EA = EC (trung điểm), ∠AEN = ∠CEB (đối đỉnh), EN = EB (gt) ⇒ c.g.c.',
        need=facts(('EA=EC', ['td']), ('AEN=CEB', ['dd']), ('EN=EB', ['gt'])), forbid=['AN=CB', 'EAN=ECB'], kase='c.g.c'),
     st('xuoi', 'order', 'Sắp lời giải.', 'a,b,c → d → e → f',
        lines=[['a', 'EA = EC (E là trung điểm AC)', []], ['b', '∠AEN = ∠CEB (đối đỉnh)', []], ['c', 'EN = EB (giả thiết)', []], ['d', '△AEN = △CEB (c.g.c)', ['a', 'b', 'c']],
               ['e', '∠EAN = ∠ECB (hai góc tương ứng)', ['d']], ['f', 'AN // BC (hai góc so le trong bằng nhau)', ['e']]])],
    figure='xem Đề 13 Bài 4a (thêm E, N)', how='bài chứng minh; toạ độ: AN nằm ngang như BC')
add(de, 4, 'c', 2.5, D13 + 'c) Chứng minh rằng A là trung điểm của đoạn MN.', 'GEO_GUIDE',
    'AM = AN (= BC) và M, A, N thẳng hàng ⇒ A là trung điểm MN.',
    'Từ câu a: AM = BC và ∠IAM = ∠IBC, hai góc so le trong ⇒ AM // BC. Từ câu b: AN = BC (hai cạnh tương ứng) và AN // BC. Qua A chỉ có một đường thẳng song song với BC (tiên đề Euclid) ⇒ M, A, N thẳng hàng. Lại có AM = AN (= BC) ⇒ A là trung điểm MN.',
    [st('nguoc', 'tool1', 'Dùng cách nào để có AM = AN?', 'Cùng bằng BC.', need=['Cùng bằng một góc (hoặc đoạn) thứ ba']),
     st('rap', 'facts', 'Viết hai cặp đoạn bằng nhau với đoạn thứ ba, và lấy từ đâu.', 'AM = BC (△AIM = △BIC, câu a); AN = BC (△AEN = △CEB, câu b).',
        need=facts(('AM=BC', ['truoc', 'tgbn']), ('AN=BC', ['truoc', 'tgbn'])), forbid=[], kase=None, note='Không cần chọn trường hợp (ẩn phần chọn trường hợp).'),
     st('ten', 'angles', 'Để có AM // BC: viết cặp góc so le trong bằng nhau có từ câu a.', '∠IAM và ∠IBC (tức ∠BAM và ∠ABC).', accept=[['IAM', 'IBC']]),
     st('nho', 'NEW:coll', 'AM // BC và AN // BC. Vì sao M, A, N thẳng hàng?', COLL_EUC, options=[COLL_PERP, COLL_EUC, 'Hai góc kề bù có tổng 180°'], need=[COLL_EUC]),
     st('xuoi', 'order', 'Sắp lời giải.', 'a → b; c → d; b,d → e; a,c → f; e,f → g',
        lines=[['a', '△AIM = △BIC (câu a) nên AM = BC, ∠IAM = ∠IBC', []], ['b', 'AM // BC (so le trong)', ['a']], ['c', '△AEN = △CEB (câu b) nên AN = BC', []], ['d', 'AN // BC (câu b)', []],
               ['e', 'M, A, N thẳng hàng (tiên đề Euclid)', ['b', 'd']], ['f', 'AM = AN (= BC)', ['a', 'c']], ['g', 'A là trung điểm của MN', ['e', 'f']]])],
    figure='xem Đề 13 Bài 4a', how='toạ độ: trung điểm MN = A', new=NEW_COLL + ' Bước rap không có "trường hợp" (kase=null) cần cho phép ẩn ô chọn trường hợp.')
FIG13_5 = {"chart": 'line', "title": 'Số lượng học sinh nam và nữ ở trường THCS A giai đoạn 2016 - 2021',
           "x_label": 'Năm', "y_label": 'Số học sinh', "y_axis": '400 – 1000, vạch 100',
           "series": [{"name": 'Học sinh nữ', "style": 'xanh dương, chấm tròn', "points": [[2016, 800], [2017, 700], [2018, 700], [2019, 650], [2020, 500], [2021, 480]]},
                      {"name": 'Học sinh nam', "style": 'cam, hình thoi', "points": [[2016, 700], [2017, 760], [2018, 800], [2019, 805], [2020, 900], [2021, 950]]}],
           "note": 'Đã phóng to ảnh: chú giải ghi đường xanh (chấm tròn) = Học sinh nữ, đường cam (thoi) = Học sinh nam.'}
T5 = 'Bài 5. (1,0 điểm) Quan sát biểu đồ đoạn thẳng sau: Số lượng học sinh nam và nữ ở trường THCS A '
add(de, 5, 'a', 1.0, T5 + 'a) Trong giai đoạn 2016-2021, năm nào trường THCS A có số học sinh nữ cao hơn số học sinh nam?', 'STAT_MCQ', '2016',
    'Chỉ năm 2016: nữ 800 > nam 700. Các năm còn lại số học sinh nữ ít hơn nam.',
    [{"q": 'Chọn (các) năm (chọn nhiều trong 2016–2021)', "ans": [2016]}],
    figure=FIG13_5, chk='[y for y,n,m in zip(range(2016,2022),[800,700,700,650,500,480],[700,760,800,805,900,950]) if n>m]==[2016]',
    new='Biểu đồ đoạn thẳng hai đường.',
    doubts='Dễ đọc nhầm màu: theo chú giải trong ảnh (đã phóng to), nữ là đường xanh ⇒ chỉ năm 2016. Nếu đảo màu sẽ ra 2017–2021. Giáo viên xác nhận với bản in.')
add(de, 5, 'b', 1.0, T5 + 'b) Xác định xu thế tăng, giảm số học sinh nam và nữ của trường THCS A đó trong giai đoạn 2016-2021.', 'STAT_MCQ',
    {"Học sinh nam": 'Tăng', "Học sinh nữ": 'Giảm'},
    'Số học sinh nam có xu thế tăng (700 → 950); số học sinh nữ có xu thế giảm (800 → 480).',
    [{"q": 'Mỗi dòng chọn Tăng / Giảm / Không đổi', "rows": [['Học sinh nam', 'Tăng'], ['Học sinh nữ', 'Giảm']], "kind": 'filter-like'}],
    figure='xem Đề 13 Bài 5a', chk='950>700 and 480<800', new='Biểu đồ đoạn thẳng; bước chọn xu thế theo từng dòng.')
add(de, 6, None, 0.5, 'Bài 6. (0,5 điểm) Tìm x ∈ Z để M = (2023 − x)/(2022 − x) có giá trị lớn nhất. Tìm giá trị lớn nhất đó.', 'ADV', 'x = 2021; GTLN của M là 2.',
    'M = (2022 − x + 1)/(2022 − x) = 1 + 1/(2022 − x). Nếu x > 2022 thì 1/(2022 − x) < 0 nên M < 1. Nếu x < 2022 thì 2022 − x là số nguyên dương, 1/(2022 − x) lớn nhất khi 2022 − x = 1 ⇔ x = 2021. Khi đó M = 2.',
    [{"q": 'M = 1 + ?/(2022 − x). Gõ tử số', "ans": '1'}, {"q": 'M lớn nhất khi 2022 − x bằng số nguyên dương nhỏ nhất là', "ans": '1'},
     {"q": 'x = ?', "ans": '2021'}, {"q": 'Giá trị lớn nhất của M', "ans": '2'}],
    chk='max((F(2023-x,2022-x),x) for x in range(-5000,5000) if x!=2022)==(2,2021)', how='quét x nguyên từ −5000 đến 4999')

# ===================================================== ĐỀ 14
de = 14
add(de, 1, 'a', 1.5, H1 + 'a) 12 : (−6)/5 + 1/5', 'EXPR_STEPS', '−49/5',
    '12 : (−6/5) + 1/5 = 12·(−5/6) + 1/5 = −10 + 1/5 = −49/5.', ex(('Chia trước: 12 : (−6/5)', '−10'), ('−10 + 1/5', '−49/5')),
    chk='12/F(-6,5)+F(1,5)==F(-49,5)')
add(de, 1, 'b', 1.5, H1 + 'b) 25 · (−4/5) − 35 · (−4/5)', 'EXPR_STEPS', '8',
    '25·(−4/5) − 35·(−4/5) = (−4/5)·(25 − 35) = (−4/5)·(−10) = 8.',
    ex((TH + ' (−4/5); gõ biểu thức trong ngoặc', '25 − 35'), ('25 − 35', '−10'), ('(−4/5) · (−10)', '8')), chk='25*F(-4,5)-35*F(-4,5)==8', new='Bước "đặt thừa số chung".')
add(de, 1, 'c', 1.5, H1 + 'c) 5 : (−5/2)² + 2/15 · √(9/4)', 'EXPR_STEPS', '1',
    '5 : (−5/2)² + 2/15·√(9/4) = 5 : 25/4 + 2/15·3/2 = 4/5 + 1/5 = 1.',
    ex(('(−5/2)²', '25/4'), ('5 : 25/4', '4/5'), ('√(9/4)', '3/2'), ('2/15 · 3/2', '1/5'), ('4/5 + 1/5', '1')), chk='5/F(-5,2)**2+F(2,15)*F(3,2)==1')
add(de, 2, 'a', 1.0, H2 + 'a) 0,5 − x = (−5)/14', 'EQ_STEPS', 'x = 6/7',
    'x = 0,5 − (−5/14) = 7/14 + 5/14 = 12/14 = 6/7.',
    eq(('Chuyển một số hạng sang vế phải (0,5)', '−x = −6/7'), ('Đổi dấu hai vế', 'x = 6/7')), chk='F(1,2)-F(6,7)==F(-5,14)')
add(de, 2, 'b', 1.0, H2 + 'b) |3x − 1/2| + 21/25 = 1', 'EQ_STEPS', 'x = 11/50; x = 17/150',
    '|3x − 1/2| = 1 − 21/25 = 4/25 ⇒ 3x − 1/2 = 4/25 hoặc 3x − 1/2 = −4/25 ⇒ 3x = 33/50 hoặc 3x = 17/50 ⇒ x = 11/50 hoặc x = 17/150.',
    eq(('Chuyển một số hạng sang vế phải', '|3x − 1/2| = 4/25'), (ABS, '3x − 1/2 = 4/25 hoặc 3x − 1/2 = −4/25'),
       ('Chuyển một số hạng sang vế phải', '3x = 33/50 hoặc 3x = 17/50'), ('Chia hai vế cho một số (3)', 'x = 11/50 hoặc x = 17/150')),
    chk='all(abs(3*x-F(1,2))+F(21,25)==1 for x in [F(11,50),F(17,150)])', new='Thao tác "' + ABS + '".')
add(de, 3, None, 0.5, 'Bài 3. (0,5 điểm) Pound hay cân Anh, viết tắt là lb, là một đơn vị đo khối lượng truyền thống của Anh, Mỹ và một số quốc gia khác. Hiện nay giá trị được quốc tế công nhận là mỗi pound bằng 0,45359237 kg. Hỏi một người cân nặng 45 kg thì bằng bao nhiêu pound với độ chính xác d = 0,05 ?',
    'WORD_NUM', '≈ 99,2 lb', '45 : 0,45359237 ≈ 99,208… ≈ 99,2 (lb) (d = 0,05 nên làm tròn đến hàng phần mười).',
    [{"q": '45 : 0,45359237 ≈ ? (gõ 3 chữ số thập phân)', "ans": '99,208'}, {"q": 'Làm tròn với độ chính xác d = 0,05', "ans": '99,2'}],
    chk='round(45/0.45359237,3)==99.208 and round(45/0.45359237,1)==99.2')
D14 = 'Bài 4. (2,5 điểm) Cho tam giác ABC, lấy M là trung điểm của cạnh BC. Trên tia đối của tia MA lấy điểm D sao cho MA = MD. '
FIG14 = {"desc": '△ABC nhọn, M là trung điểm BC; D đối xứng với A qua M. H, K là chân đường vuông góc từ A, D xuống BC (H nằm giữa B và M, K nằm giữa M và C). I là trung điểm AC; E đối xứng với B qua I. D, C, E thẳng hàng, C là trung điểm DE.',
         "coords": {"A": [1, 4], "B": [0, 0], "C": [6, 0], "M": [3, 0], "D": [5, -4], "H": [1, 0], "K": [5, 0], "I": [3.5, 2], "E": [7, 4]},
         "segments": ['AB', 'AC', 'BC', 'AD', 'CD', 'AH', 'DK', 'BE', 'CE'],
         "right_angles": ['∠AHB (AH ⊥ BC)', '∠DKC (DK ⊥ BC)'],
         "collinear": ['B,H,M,K,C', 'A,M,D', 'A,I,C', 'B,I,E', 'D,C,E (điều phải chứng minh ở câu c)'],
         "GT": '△ABC; M là trung điểm BC; D ∈ tia đối của tia MA, MD = MA; AH ⊥ BC, DK ⊥ BC (H, K ∈ BC); I là trung điểm AC và của BE',
         "KL": 'a) △AMB = △DMC. b) BK = CH. c) C là trung điểm của DE.',
         "model_lines": [['B', 'H', 'M', 'K', 'C'], ['A', 'M', 'D'], ['A', 'H'], ['D', 'K'], ['A', 'B'], ['A', 'I', 'C'], ['B', 'I', 'E'], ['D', 'C', 'E']],
         "check": 'Toạ độ kiểm bằng Python: BK = 5 = CH; trung điểm DE = (6; 0) = C.',
         "note": 'geo.js đã có FIG_PE (hình △ABC, M, D) – cần bổ sung H, K, I, E.'}
add(de, 4, 'a', 2.5, D14 + 'a) Chứng minh △AMB = △DMC;', 'GEO_GUIDE', '△AMB = △DMC (c.g.c)',
    'Xét △AMB và △DMC: MA = MD (gt); ∠AMB = ∠DMC (đối đỉnh); MB = MC (M là trung điểm BC) ⇒ △AMB = △DMC (c.g.c).',
    [{"note": 'Đã có PE1 (câu chọn nhiều: MA = MD, MB = MC, ∠AMB = ∠DMC). Nếu muốn đồng bộ dạng bài dẫn, dùng các bước dưới.'},
     st('tamgiac', 'tri', 'Viết hai tam giác, đúng thứ tự đỉnh.', '△AMB = △DMC (A ↔ D, M ↔ M, B ↔ C).', map=[{"A": "D", "M": "M", "B": "C"}]),
     st('rap', 'facts', 'Ráp dữ kiện và chọn trường hợp.', 'MA = MD (gt), ∠AMB = ∠DMC (đối đỉnh), MB = MC (trung điểm) ⇒ c.g.c.',
        need=facts(('MA=MD', ['gt']), ('AMB=DMC', ['dd']), ('MB=MC', ['td'])), forbid=['AB=DC'], kase='c.g.c')],
    figure=FIG14, existing='PE1', how='bài chứng minh')
add(de, 4, 'b', 2.5, D14 + 'b) Kẻ AH ⊥ BC, DK ⊥ BC (H, K thuộc BC). Chứng minh BK = CH;', 'GEO_GUIDE', 'MH = MK ⇒ BK = BM + MK = CM + MH = CH.',
    'Xét △AHM vuông tại H và △DKM vuông tại K: AM = DM (gt); ∠AMH = ∠DMK (đối đỉnh) ⇒ △AHM = △DKM (cạnh huyền – góc nhọn) ⇒ MH = MK. Mà MB = MC nên BK = BM + MK = CM + MH = CH.',
    [st('ten', 'NEW:segsum', 'Viết BK và CH thành tổng hai đoạn có chung điểm M.', 'BK = BM + MK; CH = CM + MH.', ans=['BK=BM+MK', 'CH=CM+MH']),
     st('nguoc', 'tool1', 'BM = CM rồi. Còn cần MK = MH. Dùng cách nào?', 'Hai tam giác bằng nhau.', need=['Hai tam giác bằng nhau']),
     st('tamgiac', 'tri', 'Viết hai tam giác (MH ứng với MK).', '△AHM = △DKM (A ↔ D, H ↔ K, M ↔ M).', map=[{"A": "D", "H": "K", "M": "M"}]),
     st('rap', 'facts', 'Ráp dữ kiện và chọn trường hợp.', 'AM = DM (gt); ∠AMH = ∠DMK (đối đỉnh); ∠AHM = ∠DKM = 90° (gt) ⇒ cạnh huyền – góc nhọn.',
        need=facts(('AM=DM', ['gt']), ('AMH=DMK', ['dd']), ('AHM=DKM', ['gt'])), forbid=['MH=MK', 'AH=DK'], kase='Cạnh huyền – góc nhọn'),
     st('xuoi', 'order', 'Sắp lời giải.', 'a,b,c → d → e; e,f → g',
        lines=[['a', 'AM = DM (giả thiết)', []], ['b', '∠AMH = ∠DMK (đối đỉnh)', []], ['c', '∠AHM = ∠DKM = 90°', []], ['d', '△AHM = △DKM (cạnh huyền – góc nhọn)', ['a', 'b', 'c']],
               ['e', 'MH = MK (hai cạnh tương ứng)', ['d']], ['f', 'MB = MC (M là trung điểm BC)', []], ['g', 'BK = BM + MK = CM + MH = CH', ['e', 'f']]])],
    figure='xem Đề 14 Bài 4a', how='toạ độ: BK = CH = 5',
    new='Bước gõ "đoạn = tổng hai đoạn" (cộng đoạn thẳng) chưa có trong guide.js.',
    doubts='Lời giải giả sử H nằm giữa B và M (△ABC có ∠B, ∠C nhọn). Cách khác: △ABH = △DCK (cạnh huyền – góc nhọn, dùng AB = DC, AB // CD) ⇒ BH = CK ⇒ BK = CH.')
add(de, 4, 'c', 2.5, D14 + 'c) Gọi I là trung điểm của AC, vẽ điểm E sao cho I là trung điểm của BE. Chứng minh C là trung điểm của DE.', 'GEO_GUIDE',
    'CD = CE (= AB) và D, C, E thẳng hàng ⇒ C là trung điểm DE.',
    'Xét △AIB và △CIE: IA = IC, ∠AIB = ∠CIE (đối đỉnh), IB = IE ⇒ △AIB = △CIE (c.g.c) ⇒ AB = CE, ∠IAB = ∠ICE ⇒ CE // AB (so le trong). Từ câu a: AB = DC, ∠MAB = ∠MDC ⇒ CD // AB (so le trong). Qua C chỉ có một đường thẳng song song với AB ⇒ D, C, E thẳng hàng. Lại có CD = CE (= AB) ⇒ C là trung điểm DE.',
    [st('nguoc', 'tool1', 'Dùng cách nào để có CD = CE?', 'Cùng bằng AB.', need=['Cùng bằng một góc (hoặc đoạn) thứ ba']),
     st('tamgiac', 'tri', 'Viết hai tam giác để có CE = AB.', '△AIB = △CIE (A ↔ C, I ↔ I, B ↔ E).', map=[{"A": "C", "I": "I", "B": "E"}]),
     st('rap', 'facts', 'Ráp dữ kiện cho △AIB = △CIE.', 'IA = IC (trung điểm), ∠AIB = ∠CIE (đối đỉnh), IB = IE (trung điểm) ⇒ c.g.c.',
        need=facts(('IA=IC', ['td']), ('AIB=CIE', ['dd']), ('IB=IE', ['td'])), forbid=['AB=CE'], kase='c.g.c'),
     st('ten', 'angles', 'Để có CE // AB: viết cặp góc so le trong bằng nhau.', '∠IAB và ∠ICE.', accept=[['IAB', 'ICE']]),
     st('nho', 'NEW:coll', 'CD // AB và CE // AB. Vì sao D, C, E thẳng hàng?', COLL_EUC, options=[COLL_PERP, COLL_EUC, 'Hai góc kề bù có tổng 180°'], need=[COLL_EUC]),
     st('xuoi', 'order', 'Sắp lời giải.', 'a → b → c; d → e; c,e → f; b,d → g; f,g → h',
        lines=[['a', 'IA = IC, ∠AIB = ∠CIE, IB = IE', []], ['b', '△AIB = △CIE (c.g.c) nên AB = CE, ∠IAB = ∠ICE', ['a']], ['c', 'CE // AB (so le trong)', ['b']],
               ['d', '△AMB = △DMC (câu a) nên AB = DC, ∠MAB = ∠MDC', []], ['e', 'CD // AB (so le trong)', ['d']], ['f', 'D, C, E thẳng hàng (tiên đề Euclid)', ['c', 'e']],
               ['g', 'CD = CE (= AB)', ['b', 'd']], ['h', 'C là trung điểm của DE', ['f', 'g']]])],
    figure='xem Đề 14 Bài 4a', existing='PE2 (chỉ phần AB // CD)', how='toạ độ: trung điểm DE = C',
    new=NEW_COLL)
FIG14_5 = {"chart": 'line', "title": 'Lượng mưa trung bình theo tháng của thành phố A', "x_label": 'Tháng', "y_label": 'Lượng mưa (mm)', "y_axis": '0 – 400, vạch 50',
           "series": [{"name": 'Lượng mưa', "points": [[1, 0], [2, 30], [3, 50], [4, 160], [5, 340], [6, 230], [7, 360], [8, 200], [9, 105], [10, 10], [11, 25], [12, 25]]}]}
add(de, 5, None, 1.0, 'Bài 5. (1,0 điểm) Quan sát biểu đồ đoạn thẳng sau: Biết thành phố A có hai mùa là mùa mưa và mùa khô. Quy ước tháng có lượng mưa trung bình từ 100 mm trở lên thuộc mùa mưa. Em hãy cho biết thành phố A có mùa mưa và mùa khô vào các tháng nào trong năm.', 'STAT_MCQ',
    {"mùa mưa": [4, 5, 6, 7, 8, 9], "mùa khô": [1, 2, 3, 10, 11, 12]},
    'Các tháng có lượng mưa ≥ 100 mm: 4 (160), 5 (340), 6 (230), 7 (360), 8 (200), 9 (105) ⇒ mùa mưa từ tháng 4 đến tháng 9; mùa khô gồm tháng 1, 2, 3, 10, 11, 12.',
    [{"q": 'Mỗi tháng 1–12 chọn "Mùa mưa" hoặc "Mùa khô"', "ans": 'Mưa: 4,5,6,7,8,9; Khô: 1,2,3,10,11,12', "kind": 'filter-like 12 dòng'}],
    figure=FIG14_5, chk='[m for m,v in enumerate([0,30,50,160,340,230,360,200,105,10,25,25],1) if v>=100]==[4,5,6,7,8,9]',
    new='Biểu đồ đoạn thẳng; bước phân loại 12 tháng.')
add(de, 6, None, 0.5, 'Bài 6. (0,5 điểm) Một công ty phát triển kĩ thuật có một số thông báo rất hấp dẫn: Cần thuê một nhóm kĩ thuật viên hoàn thành một dự án trong vòng 17 ngày, công việc rất khó khăn nhưng tiền công cho dự án rất thú vị. Nhóm kĩ thuật viên được nhận làm dự án sẽ lựa chọn một trong hai phương án trả tiền công như sau: • Phương án 1: Nhận một lần và nhận tiền công trước với mức tiền 170 triệu đồng; • Phương án 2: Ngày đầu tiên nhận 3 đồng, ngày sau nhận gấp 3 lần ngày trước đó. Em hãy giúp nhóm kỹ thuật viên lựa chọn phương án để nhận được nhiều tiền công hơn và giải thích tại sao chọn phương án đó.',
    'WORD_NUM', 'Chọn phương án 2 (tổng 193 710 243 đồng > 170 000 000 đồng).',
    'Phương án 2: S = 3 + 3² + … + 3¹⁷. 3S = 3² + … + 3¹⁸ ⇒ 3S − S = 3¹⁸ − 3 ⇒ S = (3¹⁸ − 3)/2 = 193 710 243 (đồng) > 170 000 000 đồng. Chọn phương án 2.',
    [{"q": 'Tiền nhận ngày thứ 17 (đồng)', "ans": '129140163'}, {"q": 'Tổng tiền công phương án 2 (đồng)', "ans": '193710243'},
     {"q": 'Chọn phương án', "ans": 'Phương án 2', "kind": 'mcq'}],
    chk='3**17==129140163 and sum(3**k for k in range(1,18))==(3**18-3)//2==193710243', how='cộng trực tiếp 17 số hạng')

# ===================================================== ĐỀ 15
de = 15
H1c = 'Bài 1. (1,5 điểm) Thực hiện phép tính (tính hợp lí nếu có thể): '
add(de, 1, 'a', 1.5, H1c + 'a) 3/4 + 1/4 · (−12)/20', 'EXPR_STEPS', '3/5',
    '3/4 + 1/4·(−12/20) = 3/4 − 3/20 = 15/20 − 3/20 = 12/20 = 3/5.', ex(('Nhân trước: 1/4 · (−12/20)', '−3/20'), ('3/4 − 3/20', '3/5')),
    chk='F(3,4)+F(1,4)*F(-12,20)==F(3,5)')
add(de, 1, 'b', 1.5, H1c + 'b) 5 6/7 · (−5/6 + 1/7) + 41/7 · (−1/6 + 6/7)', 'EXPR_STEPS', '0',
    '5 6/7 = 41/7. Biểu thức = 41/7·(−5/6 + 1/7 − 1/6 + 6/7) = 41/7·[(−5/6 − 1/6) + (1/7 + 6/7)] = 41/7·(−1 + 1) = 41/7·0 = 0.',
    ex(('5 6/7 = ?', '41/7'), (TH + ' 41/7; tính tổng trong ngoặc (−5/6 + 1/7) + (−1/6 + 6/7)', '0'), ('41/7 · 0', '0')),
    chk='F(41,7)*(F(-5,6)+F(1,7))+F(41,7)*(F(-1,6)+F(6,7))==0', new='Ô nhập hỗn số và bước "đặt thừa số chung".',
    doubts='Đề in "в)" (chữ Kirin) thay cho "b)".')
add(de, 1, 'c', 1.5, H1c + 'c) 2² · √16 − (√7)²', 'EXPR_STEPS', '9',
    '2²·√16 − (√7)² = 4·4 − 7 = 9.', ex(('2²', '4'), ('√16', '4'), ('(√7)²', '7'), ('4 · 4 − 7', '9')), chk='2**2*4-7==9')
add(de, 2, 'a', 1.0, 'Bài 2. (1,0 điểm) Tìm x, biết: a) (−2)/15 − x = (−3)/10', 'EQ_STEPS', 'x = 1/6',
    '−x = −3/10 + 2/15 = −9/30 + 4/30 = −1/6 ⇒ x = 1/6.',
    eq(('Chuyển một số hạng sang vế phải (−2/15)', '−x = −1/6'), ('Đổi dấu hai vế', 'x = 1/6')), chk='F(-2,15)-F(1,6)==F(-3,10)')
add(de, 2, 'b', 1.0, 'Bài 2. (1,0 điểm) Tìm x, biết: b) (x + 0,2)² − 0,09 = 0', 'EQ_STEPS', 'x = 0,1; x = −0,5',
    '(x + 0,2)² = 0,09 ⇒ x + 0,2 = 0,3 hoặc x + 0,2 = −0,3 ⇒ x = 0,1 hoặc x = −0,5.',
    eq(('Chuyển một số hạng sang vế phải', '(x + 0,2)² = 0,09'), ('Lấy căn hai vế', 'x + 0,2 = 0,3 hoặc x + 0,2 = −0,3'),
       ('Chuyển một số hạng sang vế phải', 'x = 0,1 hoặc x = −0,5')),
    chk='all((x+F(2,10))**2-F(9,100)==0 for x in [F(1,10),F(-1,2)])')
add(de, 3, None, 0.5, 'Bài 3. (0,5 điểm) Một nền nhà hình chữ nhật có chiều dài 12 m và chiều rộng 5 m . Người ta dự định lát các viên gạch hình vuông có cạnh 30 cm . Coi các mạch ghép là không đáng kể, người ta cần mua ít nhất bao nhiêu viên gạch biết khi đến cửa hàng bán gạch lát thì cửa hàng nói rằng chỉ bán theo viên?',
    'WORD_NUM', '667 viên',
    'Diện tích nền: 12·5 = 60 (m²). Diện tích một viên: 0,3·0,3 = 0,09 (m²). 60 : 0,09 ≈ 666,67. Gạch bán theo viên nên cần mua ít nhất 667 viên.',
    [{"q": 'Diện tích nền nhà (m²)', "ans": '60'}, {"q": 'Diện tích một viên gạch (m²)', "ans": '0,09'},
     {"q": '60 : 0,09 ≈ ? (làm tròn đến hàng phần trăm)', "ans": '666,67'}, {"q": 'Số viên gạch ít nhất', "ans": '667'}],
    chk='12*5==60 and F(3,10)**2==F(9,100) and math.ceil(F(60)/F(9,100))==667',
    doubts='Nếu tính theo hàng gạch (12 m : 0,3 = 40 viên; 5 m : 0,3 ≈ 16,67 ⇒ 17 hàng, cắt gạch không tận dụng) thì ra 680 viên. Cách tính theo diện tích (đề nói "coi mạch ghép không đáng kể") ra 667. Giáo viên chốt.')
FIG15_5 = {"chart": 'line', "title": 'Tỉ trọng lao động tham gia vào các ngành trong nền kinh tế 6 tháng đầu năm 2015-2019',
           "x_label": 'Năm', "y_label": 'Tỉ trọng (%)', "y_axis": '20,0% – 50,0%, vạch 5,0%',
           "series": [{"name": 'Nông, lâm nghiệp và thủy sản', "style": 'xanh dương, hình thoi', "points": [[2015, 44.8], [2016, 42.2], [2017, 40.5], [2018, 38.4], [2019, 35.3]]},
                      {"name": 'Công nghiệp và xây dựng', "style": 'cam, hình vuông', "points": [[2015, 21.8], [2016, 24.5], [2017, 25.5], [2018, 26.6], [2019, 28.9]]},
                      {"name": 'Dịch vụ', "style": 'xám, tam giác', "points": [[2015, 33.3], [2016, 33.3], [2017, 34.0], [2018, 35.0], [2019, 35.8]]}],
           "note": 'Biểu đồ in ở trang 11 cạnh Bài 3, thuộc Bài 5. Tổng ba ngành mỗi năm = 100% (2015: 99,9% do làm tròn).'}
T5 = 'Bài 5. (1,0 điểm) Cho biểu đồ dưới đây: Tỉ trọng lao động tham gia vào các ngành trong nền kinh tế 6 tháng đầu năm 2015-2019. Quan sát biểu đồ trên và trả lời các câu hỏi sau: '
add(de, 5, 'a', 1.0, T5 + 'a) Vào năm 2017 , ngành nào có tỉ trọng lao động thấp nhất trong cả ba ngành?', 'STAT_MCQ', 'Công nghiệp và xây dựng (25,5%)',
    'Năm 2017: Nông, lâm nghiệp và thủy sản 40,5%; Công nghiệp và xây dựng 25,5%; Dịch vụ 34,0% ⇒ thấp nhất là Công nghiệp và xây dựng.',
    [{"q": 'Chọn ngành (3 lựa chọn là tên 3 ngành)', "ans": 'Công nghiệp và xây dựng'}, {"q": 'Tỉ trọng của ngành đó năm 2017 (%)', "ans": '25,5', "kind": 'STAT_NUM'}],
    figure=FIG15_5, chk='min([(40.5,"NLTS"),(25.5,"CNXD"),(34.0,"DV")])[1]=="CNXD"', new='Biểu đồ đoạn thẳng ba đường.')
add(de, 5, 'b', 1.0, T5 + 'b) Phân tích xu thế về tỉ trọng lao động tham gia vào mỗi ngành trong 6 tháng đầu năm giai đoạn 2015-2019.', 'STAT_MCQ',
    {"Nông, lâm nghiệp và thủy sản": 'Giảm', "Công nghiệp và xây dựng": 'Tăng', "Dịch vụ": 'Tăng'},
    'Nông, lâm nghiệp và thủy sản giảm (44,8% → 35,3%); Công nghiệp và xây dựng tăng (21,8% → 28,9%); Dịch vụ tăng (33,3% → 35,8%, 2015–2016 không đổi).',
    [{"q": 'Mỗi ngành chọn Tăng / Giảm / Không đổi', "rows": [['Nông, lâm nghiệp và thủy sản', 'Giảm'], ['Công nghiệp và xây dựng', 'Tăng'], ['Dịch vụ', 'Tăng']], "kind": 'filter-like'}],
    figure='xem Đề 15 Bài 5a', chk='35.3<44.8 and 28.9>21.8 and 35.8>33.3',
    new='Biểu đồ đoạn thẳng; bước chọn xu thế theo từng dòng.',
    doubts='Dịch vụ 2015–2016 giữ nguyên 33,3% rồi tăng; xu thế chung là tăng.')
add(de, 6, None, 0.5, 'Bài 6. (0,5 điểm) Một công ty phát triển kĩ thuật cần thuê một nhóm kĩ thuật viên hoàn thành một dự án trong vòng 24 ngày. Nhóm kĩ thuật viên được nhận làm dự án sẽ được trả tiền công như sau: ngày đầu tiên nhận 4 triệu đồng, ngày sau tăng thêm 5% tiền công ngày trước đó. Tính số tiền công mà nhóm kĩ thuật đó nhận được sau khi hoàn thành dự án.',
    'WORD_NUM', '≈ 178 007 995 đồng (≈ 178,01 triệu đồng)',
    'Tiền công ngày thứ n: 4·1,05ⁿ⁻¹ (triệu đồng). Tổng 24 ngày: S = 4·(1 + 1,05 + … + 1,05²³). 1,05·S − S = 4·(1,05²⁴ − 1) ⇒ S = 4·(1,05²⁴ − 1) : 0,05 ≈ 178,008 triệu đồng ≈ 178 007 995 đồng.',
    [{"q": 'Tiền công ngày thứ 2 (triệu đồng)', "ans": '4,2'}, {"q": 'Tiền công ngày thứ 3 (triệu đồng)', "ans": '4,41'},
     {"q": 'Tổng tiền công 24 ngày (đồng, làm tròn đến đồng)', "ans": '178007995', "tolerance": 'chấp nhận 178 007 995 – 178 007 996 hoặc 178,01 triệu'}],
    chk='int(sum(4_000_000*F(105,100)**k for k in range(24)))==178007995 and 4*F(105,100)==F(42,10)', how='tổng chính xác = 178 007 995,497… đồng',
    doubts='Đề không nói làm tròn; tổng chính xác 178 007 995,497… đồng. Lớp 7 chưa học công thức cấp số nhân: có thể cho dùng máy tính cộng dồn. Có thể xếp ADV.')

# ===================================================== ghi file
with open(OUT + '.json', 'w', encoding='utf-8') as f:
    json.dump(ITEMS, f, ensure_ascii=False, indent=1)

def fmt(v):
    return v if isinstance(v, str) else json.dumps(v, ensure_ascii=False)
L = ['# 15 đề ôn HKI Toán 7 — Đề 11 đến Đề 15 (nội dung cho web luyện tập)', '',
     'Nguồn: `15 ĐỀ ÔN HKI LỚP 7c.pdf`, trang 8–12. File máy đọc: `de-11-15.json` (cùng nội dung).',
     'Điểm (`diem`) ghi theo cả bài vì đề không chia điểm từng ý. Mọi đáp án số đã kiểm bằng Python (`fractions.Fraction`); biểu thức kiểm ghi ở dòng "Kiểm".', '',
     '## Tóm tắt', '', '| Đề | Số ý |', '|---|---|']
c = collections.Counter(i['de'] for i in ITEMS)
for d in sorted(c): L.append(f'| {d} | {c[d]} |')
L.append(f'| **Tổng** | **{len(ITEMS)}** |')
L += ['', '| Dạng (`type`) | Số ý |', '|---|---|']
for t, n in collections.Counter(i['type'] for i in ITEMS).most_common(): L.append(f'| {t} | {n} |')
newi = [i for i in ITEMS if i['new_format_needed']]
L += ['', f'- Số ý kiểm bằng Python: **{sum(1 for i in ITEMS if i["verified"]["python"])}/{len(ITEMS)}** (13 ý còn lại: 12 ý chứng minh hình – kiểm hình vẽ bằng toạ độ Python, ghi ở figure.check; 1 ý lập bảng 11.5a – chỉ đọc biểu đồ).',
      f'- Số ý cần dạng web mới: **{len(newi)}**: ' + ', '.join(f'{i["de"]}.{i["bai"]}{i["y"] or ""}' for i in newi),
      '- Đề 15 **không có Bài 4 (bài hình)**: đề nhảy từ Bài 3 sang Bài 5.',
      '- Đề 14 Bài 4a đã có trong web (`existing: PE1`); PE2 (AB // CD) chỉ dùng được làm một bước của câu c. Lưu ý: geo.js ghi câu b là "AB // CD", còn PDF câu b là "BK = CH".', '',
      '### Chỗ không chắc / cần giáo viên chốt', '']
for i in ITEMS:
    if i['doubts']: L.append(f'- **Đề {i["de"]} Bài {i["bai"]}{(" " + i["y"]) if i["y"] else ""}:** {i["doubts"]}')
L.append('- Không có chỗ ảnh mờ không đọc được (đã phóng to các biểu đồ Đề 11, 13, 14); không có `[không chắc: ...]` về chữ của đề.')
L += ['', '### Dạng web mới cần làm', '',
      '1. **Biểu đồ đoạn thẳng** (vẽ SVG 1–3 đường): 11.5a, 11.5b, 13.5a, 13.5b, 14.5, 15.5a, 15.5b.',
      '2. **Thao tác tìm x "Bỏ dấu giá trị tuyệt đối"**: 12.2b, 13.2b, 14.2b.',
      '3. **Thao tác tìm x "Tìm số chia" (x ở số chia)**: 13.2a.',
      '4. **Thao tác "Đổi hỗn số ra phân số"** / ô nhập hỗn số: 11.2a, 13.1b, 15.1b.',
      '5. **Bước "đặt thừa số chung" trong EXPR_STEPS**: 11.1b, 13.1b, 14.1b, 15.1b.',
      '6. **Bước chứng minh ba điểm thẳng hàng** (ngoài Hộp đồ nghề 14 mục): 11.4c, 13.4c, 14.4c; 11.4c cần thêm điểm phụ K.',
      '7. **Bước cộng đoạn thẳng (BK = BM + MK)**: 14.4b.',
      '8. **Ô nhập đoạn giá trị a ≤ x ≤ b** (GTNN đạt tại một đoạn): 11.6.',
      '9. **Chọn xu thế Tăng/Giảm theo từng dòng; phân loại 12 tháng**: 13.5b, 15.5b, 14.5.',
      '10. **Dòng "cạnh chung" trong bước rap** (factKey chưa nhận X = X): 11.4a, 12.4a, 12.4b.',
      '11. **Bước trắc nghiệm trong bài thực tế** (dùng lại mcq có sẵn): 12.3b.',
      '']
for d in sorted(c):
    L += [f'## ĐỀ {d}', '']
    for i in [x for x in ITEMS if x['de'] == d]:
        L += [f'### Bài {i["bai"]}{(" – ý " + i["y"]) if i["y"] else ""}  ·  `{i["type"]}`  ·  {i["diem"]} điểm (cả bài)', '',
              f'**Đề:** {i["text"]}', '', f'**Đáp án:** {fmt(i["answer"])}', '', f'**Lời giải:** {i["solution"]}', '']
        if isinstance(i['figure'], dict):
            fg = i['figure']
            L.append('**Hình / biểu đồ:**')
            for k, v in fg.items(): L.append(f'- {k}: {fmt(v)}')
            L.append('')
        elif i['figure']:
            L += [f'**Hình:** {i["figure"]}', '']
        L.append('**Các bước máy chấm:**')
        for n, s in enumerate(i['steps'], 1):
            if 'op' in s and 'result' in s: L.append(f'{n}. {s["op"]} → `{s["result"]}`')
            elif 'op' in s: L.append(f'{n}. [{s["op"]}] → `{s["after"]}`')
            elif 't' in s:
                extra = {k: v for k, v in s.items() if k not in ('t', 'kind', 'q', 'h1', 'h2', 'sol')}
                L.append(f'{n}. **{s["t"]}** ({s["kind"]}): {s["q"]} → *{s["sol"]}*' + (f'  \n   `{fmt(extra)}`' if extra else ''))
            else: L.append(f'{n}. ' + '; '.join(f'{k}: {fmt(v)}' for k, v in s.items()))
        L.append('')
        L.append(f'**Kiểm:** {"Python ✓ " if i["verified"]["python"] else ""}`{i["verified"]["how"]}`')
        if i['existing']: L.append(f'**Đã có trong web:** {i["existing"]}')
        if i['new_format_needed']: L.append(f'**Cần dạng mới:** {i["new_format_needed"]}')
        if i['doubts']: L.append(f'**Chưa chắc:** {i["doubts"]}')
        L.append('')
with open(OUT + '.md', 'w', encoding='utf-8') as f:
    f.write('\n'.join(L))
print(len(ITEMS), collections.Counter(i['type'] for i in ITEMS), sum(1 for i in ITEMS if i['verified']['python']), len(newi))
