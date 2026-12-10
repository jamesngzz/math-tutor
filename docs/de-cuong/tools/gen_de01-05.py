import json, math
from fractions import Fraction as F

OUT = "/Users/admin/data teencare/toán/toan7-p1-claude-code/docs/de-cuong/de-01-05"
ITEMS = []
NCHECK = 0

def item(de, bai, y, diem, text, type_, answer, solution, steps, check=None, cdesc=None,
         figure=None, existing=None, nfn=None, doubts=None):
    global NCHECK
    verified = None
    if check is not None:
        ok = check()
        assert ok, (de, bai, y)
        verified = "python3 (fractions.Fraction): " + cdesc + " → OK"
        NCHECK += 1
    elif cdesc:
        verified = cdesc
    ITEMS.append(dict(de=de, bai=bai, y=y, diem=diem, text=text, figure=figure, type=type_,
                      answer=answer, solution=solution, steps=steps, verified=verified,
                      existing=existing, new_format_needed=nfn, doubts=doubts))

def E(lam, nhap):
    return {"lam": lam, "nhap": nhap}

def Q(op, ket_qua, chon=None, moi=False):
    d = {"thao_tac": op + (" (MỚI)" if moi else ""), "ket_qua": ket_qua}
    if chon is not None:
        d["chon"] = chon
    return d

MOVE = "Chuyển một số hạng sang vế phải"; DIV = "Chia hai vế cho một số"; MUL = "Nhân hai vế với một số"
SQRT = "Lấy căn hai vế"; NEG = "Đổi dấu hai vế"

def mixed(a, b, c): return a + F(b, c)

# ---------- kiểm tra hình bằng toạ độ ----------
def col(P, a, b, c):
    (x1, y1), (x2, y2), (x3, y3) = P[a], P[b], P[c]
    return abs((x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1)) < 1e-9
def dist(P, a, b): return math.dist(P[a], P[b])
def dot(P, a, b, c, d):
    return (P[b][0]-P[a][0])*(P[d][0]-P[c][0]) + (P[b][1]-P[a][1])*(P[d][1]-P[c][1])
def cross(P, a, b, c, d):
    return (P[b][0]-P[a][0])*(P[d][1]-P[c][1]) - (P[b][1]-P[a][1])*(P[d][0]-P[c][0])

# Hình Đề 1 / Đề 4 (dùng phân số để chính xác)
PB = {"A": (F(0), F(0)), "B": (F(0), F(3)), "C": (F(4), F(0)), "D": (F(3, 2), F(0)), "E": (F(12, 5), F(6, 5)),
      "F": (F(0), F(-2)), "M": (F(12, 5), F(0)), "N": (F(24, 25), F(-18, 25)), "I": (F(12, 5), F(-9, 5))}
# Hình Đề 2 / Đề 5 (cân tại A)
PA = {"A": (3.0, 4.2), "B": (0.0, 0.0), "C": (6.0, 0.0), "M": (3.0, 0.0)}
def foot(P, p, a, b):
    ax, ay = P[a]; bx, by = P[b]; px, py = P[p]
    t = ((px-ax)*(bx-ax)+(py-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2)
    return (ax+t*(bx-ax), ay+t*(by-ay))
PA["D"] = foot(PA, "M", "A", "B"); PA["E"] = foot(PA, "M", "A", "C")
# Hình Đề 3 (cân tại A, D trung điểm BC, M đối xứng A qua D)
PC = {"A": (F(3), F(4)), "B": (F(0), F(0)), "C": (F(6), F(0)), "D": (F(3), F(0)), "M": (F(3), F(-4))}
def footF(P, p, a, b):
    ax, ay = P[a]; bx, by = P[b]; px, py = P[p]
    t = ((px-ax)*(bx-ax)+(py-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2)
    return (ax+t*(bx-ax), ay+t*(by-ay))
PC["H"] = footF(PC, "B", "A", "C"); PC["K"] = footF(PC, "C", "B", "M")

FIG1 = {"loai": "hình tam giác", "diem": {"A": [0, 0], "B": [0, 3], "C": [4, 0], "D": [1.5, 0], "E": [2.4, 1.2]},
        "duong": [["B", "A"], ["A", "D", "C"], ["B", "E", "C"], ["B", "D"], ["D", "E"], ["A", "E", "(nét đứt, chỉ câu c)"]],
        "vuong_goc": ["∠BAC = 90° (tại A)", "DE ⊥ BC tại E (kết luận câu b, không đánh dấu sẵn)"],
        "danh_dau": "∠ABD = ∠DBC (phân giác), BA = BE",
        "model_lines": [["B", "A"], ["A", "D", "C"], ["B", "E", "C"], ["B", "D"], ["D", "E"], ["A", "E"]],
        "ghi_chu": "Trùng FIG_GB trong legacy/toan7/src/hinh_v1.js",
        "GT": "△ABC vuông tại A; BD là tia phân giác của ∠ABC (D ∈ AC); E ∈ BC, BE = BA",
        "KL": "a) △ABD = △EBD; b) DE = AD, DE ⊥ BC; c) BD là đường trung trực của AE"}
FIG4 = {"loai": "hình tam giác", "diem": {"A": [0, 0], "B": [0, 3], "C": [4, 0], "D": [1.5, 0], "E": [2.4, 1.2],
        "F": [0, -2], "M": [2.4, 0], "N": [0.96, -0.72], "I": [2.4, -1.8]},
        "duong": [["B", "A", "F"], ["A", "D", "M", "C"], ["B", "E", "C"], ["B", "D", "I (nét đứt, câu c)"], ["E", "D", "N", "F"],
                  ["A", "N", "I"], ["E", "M", "I"], ["A", "E (phụ, câu c)"]],
        "vuong_goc": ["∠BAC = 90°", "DE ⊥ BC tại E", "EM ⊥ DC tại M", "AN ⊥ DF tại N"],
        "thang_hang": "B, A, F; A, D, M, C; E, D, N, F; A, N, I; E, M, I; B, D, I (cần chứng minh)",
        "model_lines": [["B", "A", "F"], ["A", "D", "M", "C"], ["B", "E", "C"], ["B", "D", "I"], ["E", "D", "N", "F"], ["A", "N", "I"], ["E", "M", "I"], ["A", "E"]],
        "ghi_chu": "Câu a, b trùng FIG_GB2 trong geo.js (thêm M, N, I cho câu c). Câu b, c chỉ nên vẽ phần điểm của câu đó.",
        "GT": "△ABC vuông tại A; BD phân giác ∠B (D ∈ AC); E ∈ BC, BA = BE; F = tia BA ∩ tia ED; EM ⊥ DC (M ∈ DC); AN ⊥ DF (N ∈ DF); I = AN ∩ EM",
        "KL": "a) △ABD = △EBD, ∠BED = 90°; b) DF = DC; c) B, D, I thẳng hàng"}
FIG2 = {"loai": "hình tam giác", "diem": {"A": [3, 4.2], "B": [0, 0], "C": [6, 0], "M": [3, 0], "D": [1.013, 1.419], "E": [4.987, 1.419]},
        "duong": [["A", "D", "B"], ["A", "E", "C"], ["B", "M", "C"], ["A", "M"], ["M", "D"], ["M", "E"], ["D", "E"]],
        "vuong_goc": ["MD ⊥ AB tại D", "ME ⊥ AC tại E"],
        "danh_dau": "AB = AC, MB = MC",
        "model_lines": [["A", "D", "B"], ["A", "E", "C"], ["B", "M", "C"], ["A", "M"], ["M", "D"], ["M", "E"], ["D", "E"]],
        "ghi_chu": "Trùng FIG_GA trong hinh_v1.js (+ đoạn DE cho câu c). Câu a chỉ vẽ A, B, C, M.",
        "GT": "△ABC, AB = AC; M trung điểm BC; MD ⊥ AB (D ∈ AB); ME ⊥ AC (E ∈ AC)",
        "KL": "a) △ABM = △ACM; b) AD = AE; c) DE // BC"}
FIG5 = dict(FIG2); FIG5 = {**FIG2, "KL": "d) △ABM = △ACM; e) AD = AE; f) AM là đường trung trực của DE"}
FIG3 = {"loai": "hình tam giác", "diem": {"A": [3, 4], "B": [0, 0], "C": [6, 0], "D": [3, 0], "M": [3, -4], "H": [3.84, 2.88], "K": [2.16, -2.88]},
        "duong": [["A", "B"], ["A", "H", "C"], ["B", "D", "C"], ["A", "D", "M"], ["B", "K", "M"], ["B", "H"], ["C", "K"], ["H", "D", "K (nét đứt)"]],
        "vuong_goc": ["BH ⊥ AC tại H", "CK ⊥ BM tại K", "AD ⊥ BC (kết luận câu b)"],
        "model_lines": [["A", "B"], ["A", "H", "C"], ["B", "D", "C"], ["A", "D", "M"], ["B", "K", "M"], ["B", "H"], ["C", "K"], ["H", "D", "K"]],
        "ghi_chu": "A, B, C, D, M trùng FIG_PC trong geo.js. ∠A ≈ 73,7° < 90°.",
        "GT": "△ABC cân tại A, ∠A < 90°; D trung điểm BC; M trên tia đối tia DA, DM = DA; BH ⊥ AC tại H; CK ⊥ BM tại K",
        "KL": "a) △BAD = △CAD; b) AD ⊥ BC; c) AC // BM và D là trung điểm KH"}

def pie(title, labels, vals, note=None):
    d = {"loai": "biểu đồ hình quạt tròn", "tieu_de": title, "nhan": labels, "gia_tri_phan_tram": vals}
    if note: d["ghi_chu"] = note
    return d

# ================= ĐỀ 1 =================
item(1, 1, "a", "2,0 (cả bài)", "Thực hiện phép tính (Tính nhanh nếu có thể): 7/8 − 2 3/4", "EXPR_STEPS", "-15/8",
     "7/8 − 2 3/4 = 7/8 − 11/4 = 7/8 − 22/8 = −15/8.",
     [E("Đổi hỗn số 2 3/4 ra phân số", "11/4"), E("Quy đồng: 7/8 − 11/4 = 7/8 − ?/8", "22/8"), E("Tính 7/8 − 22/8", "-15/8")],
     lambda: F(7, 8) - mixed(2, 3, 4) == F(-15, 8), "F(7,8)-(2+F(3,4)) == F(-15,8)")
item(1, 1, "b", "2,0 (cả bài)", "4,33 − 18/13 − (−5,67) + 5/13", "EXPR_STEPS", "9",
     "= (4,33 + 5,67) − (18/13 − 5/13) = 10 − 13/13 = 10 − 1 = 9.",
     [E("Nhóm các số thập phân: 4,33 − (−5,67)", "10"), E("Nhóm các phân số: −18/13 + 5/13", "-1"), E("Tính 10 + (−1)", "9")],
     lambda: F("4.33") - F(18, 13) - F("-5.67") + F(5, 13) == 9, "F('4.33')-F(18,13)-F('-5.67')+F(5,13) == 9")
item(1, 1, "c", "2,0 (cả bài)", "3 · (−1/3)² + √64 + 2 · |−1/3|", "EXPR_STEPS", "9",
     "= 3 · 1/9 + 8 + 2 · 1/3 = 1/3 + 8 + 2/3 = 9.",
     [E("Tính (−1/3)²", "1/9"), E("Tính 3 · 1/9", "1/3"), E("Tính √64", "8"), E("Tính |−1/3|", "1/3"),
      E("Tính 2 · 1/3", "2/3"), E("Tính 1/3 + 8 + 2/3", "9")],
     lambda: 3 * F(-1, 3)**2 + 8 + 2 * abs(F(-1, 3)) == 9 and 8 * 8 == 64, "3*F(-1,3)**2 + 8 + 2*abs(F(-1,3)) == 9")
item(1, 1, "d", "2,0 (cả bài)", "16 1/7 · (−2/5) − 14 1/7 · (−2/5)", "EXPR_STEPS", "-4/5",
     "= (−2/5) · (16 1/7 − 14 1/7) = (−2/5) · 2 = −4/5.",
     [E("Đặt thừa số chung: (−2/5) · (16 1/7 − 14 1/7). Tính 16 1/7 − 14 1/7", "2"), E("Tính (−2/5) · 2", "-4/5")],
     lambda: mixed(16, 1, 7) * F(-2, 5) - mixed(14, 1, 7) * F(-2, 5) == F(-4, 5), "(16+F(1,7))*F(-2,5)-(14+F(1,7))*F(-2,5) == F(-4,5)",
     doubts="[không chắc: dấu trừ giữa hai tích bị nét bút đỏ đè lên; đọc là \"−\"]")
item(1, 2, "a", "2,0 (cả bài)", "Tìm x, biết: x + 3/2 = 2,5", "EQ_STEPS", "1",
     "x = 2,5 − 3/2 = 5/2 − 3/2 = 1. Vậy x = 1.",
     [Q(MOVE, "x = 1", chon="3/2")],
     lambda: 1 + F(3, 2) == F("2.5"), "thay x=1: 1+F(3,2) == F('2.5')")
item(1, 2, "b", "2,0 (cả bài)", "2/3 + 3x = 5/9", "EQ_STEPS", "-1/27",
     "3x = 5/9 − 2/3 = 5/9 − 6/9 = −1/9; x = −1/9 : 3 = −1/27.",
     [Q(MOVE, "3x = -1/9", chon="2/3"), Q(DIV, "x = -1/27", chon="3")],
     lambda: F(2, 3) + 3 * F(-1, 27) == F(5, 9), "thay x=-1/27: F(2,3)+3*F(-1,27) == F(5,9)")
item(1, 2, "c", "2,0 (cả bài)", "3x² − 25/3 = 0", "EQ_STEPS", ["5/3", "-5/3"],
     "3x² = 25/3; x² = 25/3 : 3 = 25/9; x = 5/3 hoặc x = −5/3.",
     [Q(MOVE, "3x² = 25/3", chon="-25/3"), Q(DIV, "x² = 25/9", chon="3"), Q(SQRT, "x = 5/3 hoặc x = -5/3")],
     lambda: all(3 * v**2 - F(25, 3) == 0 for v in (F(5, 3), F(-5, 3))), "thay x=±5/3: 3*x**2-F(25,3) == 0",
     doubts=None)
item(1, 2, "d", "2,0 (cả bài)", "0,3.x − 1/3 − 0,5 = 1/2", "EQ_STEPS", "40/9",
     "0,3x = 1/2 + 1/3 + 0,5 = 4/3; x = 4/3 : 3/10 = 40/9.",
     [Q(MOVE, "0,3x = 1/2 + 1/3 + 0,5 = 4/3", chon="−1/3 và −0,5 (một lần cho mỗi số hạng)"), Q(DIV, "x = 40/9", chon="0,3")],
     lambda: F(3, 10) * F(40, 9) - F(1, 3) - F(1, 2) == F(1, 2), "thay x=40/9: F(3,10)*x - F(1,3) - F('0.5') == F(1,2)")
P1 = pie("(không có tiêu đề)", ["Cầu lông", "Bơi", "Cờ vua", "Nhảy dây"], [25, 12.5, 12.5, 50])
item(1, 3, "a", "2,0 (cả bài)", "Biểu đồ hình quạt tròn ở hình bên biểu diễn kết quả thống kê (tính theo tỉ số phần trăm) chọn môn thể thao yêu thích trong bốn môn: Cầu lông, Bơi, Cờ vua, Nhảy dây của học sinh ở trường A. Mỗi học sinh chỉ được chọn một môn thể thao khi được hỏi ý kiến. a) Lập bảng thống kê biểu diễn tỉ lệ học sinh yêu thích mỗi môn thể thao của trường A.",
     "STAT_TABLE", {"tieu_chi": "Môn thể thao", "cot": ["Cầu lông", "Bơi", "Cờ vua", "Nhảy dây"], "dong_2": "Tỉ lệ (%)", "gia_tri": [25, 12.5, 12.5, 50]},
     "Bảng: Môn thể thao | Cầu lông | Bơi | Cờ vua | Nhảy dây; Tỉ lệ (%) | 25 | 12,5 | 12,5 | 50.",
     [{"lam": "Chọn tên ô đầu dòng 1 (trong: Môn thể thao / Tỉ lệ (%) / Số học sinh)", "nhap": "Môn thể thao"},
      {"lam": "Điền tỉ lệ từng môn", "nhap": "25; 12,5; 12,5; 50"}],
     lambda: sum(F(str(v)) for v in [25, 12.5, 12.5, 50]) == 100, "tổng các phần = 100%", figure=P1,
     existing="genTK Q2 (tk_v1.js) đúng khuôn, chủ đề 'môn thể thao yêu thích' đã có đúng 4 môn này")
item(1, 3, "b", "2,0 (cả bài)", "b) Biết tổng số học sinh của trường A là 1600 học sinh. Hỏi có bao nhiêu học sinh yêu thích môn cầu lông?",
     "STAT_NUM", "400", "Số học sinh thích cầu lông là: 1600 · 25% = 1600 · 25/100 = 400 (học sinh).",
     [{"lam": "Đọc tỉ lệ cầu lông (%)", "nhap": "25"}, {"lam": "Tính 1600 · 25%", "nhap": "400"},
      {"lam": "(tuỳ chọn) TK-Q4: chọn cách trình bày đủ điểm", "nhap": "trắc nghiệm như genTK Q4"}],
     lambda: 1600 * F(25, 100) == 400, "1600*F(25,100) == 400", figure=P1, existing="genTK Q3/Q4 (tk_v1.js)")

# Đề 1 Bài 4
G1_TEXT = "Cho △ABC vuông tại A. Kẻ BD là tia phân giác của ∠ABC (D ∈ AC). Trên cạnh BC lấy điểm E sao cho BE = BA. (Học sinh vẽ hình và ghi GT, KL vào bài làm)"
item(1, 4, "a", "3,5 (cả bài)", G1_TEXT + " a) Chứng minh △ABD = △EBD.", "GEO_GUIDE", "△ABD = △EBD (c.g.c)",
     "Xét △ABD và △EBD có: BA = BE (gt); ∠ABD = ∠EBD (BD là tia phân giác của ∠ABC); BD là cạnh chung. Do đó △ABD = △EBD (c.g.c).",
     [{"t": "tamgiac", "q": "Viết hai tam giác cần chứng minh bằng nhau, đúng thứ tự đỉnh (đề đã cho sẵn, bước này kiểm em có đọc đúng đỉnh tương ứng không).", "expect": "△ABD = △EBD (A↔E, B↔B, D↔D)"},
      {"t": "rap", "q": "Đã có những cặp nào bằng nhau, lấy từ đâu? Chọn trường hợp.",
       "expect": {"need": [["BA = BE", "Giả thiết (đề cho)"], ["∠ABD = ∠EBD", "Tia phân giác"], ["BD = BD", "Cạnh chung hoặc góc chung"]],
                  "forbid": ["AD = ED", "∠BAD = ∠BED", "∠ADB = ∠EDB"], "truong_hop": "c.g.c"}},
      {"t": "xuoi", "q": "Sắp các dòng lời giải theo thứ tự viết vào vở.",
       "expect": {"lines": [["a", "BA = BE (gt)", []], ["b", "∠ABD = ∠EBD (BD là tia phân giác)", []], ["c", "BD là cạnh chung", []], ["d", "△ABD = △EBD (c.g.c)", ["a", "b", "c"]]]}}],
     lambda: abs(dist(PB, "B", "A") - dist(PB, "B", "E")) < 1e-9 and abs(cross(PB, "B", "A", "B", "D") + cross(PB, "B", "E", "B", "D")) < 1e-9,
     "toạ độ hình gợi ý: BA = BE = 3, BD chia đôi ∠ABC (tích có hướng đối nhau)", figure=FIG1,
     existing="hinh_v1.js HSL: GB-a, GB-minh, GB-lan (trắc nghiệm, đã gắn TAG vào GEO). Bổ sung: bài dẫn GEO_GUIDE (chưa có trong GUIDES)",
     nfn="GUIDE mới D1a (dùng kind tri, facts, order có sẵn)")
item(1, 4, "b", "3,5 (cả bài)", G1_TEXT + " b) Chứng minh DE = AD và DE ⊥ BC.", "GEO_GUIDE", "DE = AD; ∠DEB = 90° ⇒ DE ⊥ BC",
     "Vì △ABD = △EBD (câu a) nên DE = DA (hai cạnh tương ứng) và ∠BED = ∠BAD (hai góc tương ứng). Mà ∠BAD = 90° (△ABC vuông tại A) nên ∠BED = 90°, hay DE ⊥ BC.",
     [{"t": "nguoc", "q": "Dùng cách nào để có DE = AD?", "expect": "Hai tam giác bằng nhau"},
      {"t": "tamgiac", "q": "Hai tam giác bằng nhau đã có, đúng thứ tự đỉnh, sao cho DE ứng với DA.", "expect": "△EBD = △ABD (E↔A, B↔B, D↔D)"},
      {"t": "ten", "q": "DE ⊥ BC nghĩa là góc nào bằng 90°? (viết một góc)", "expect": ["∠DEB", "∠DEC"], "note": "chấm bằng angKey, chấp nhận mọi tên cùng góc (∠BED, ∠DEB; ∠DEC, ∠CED)"},
      {"t": "nguoc", "q": "Dùng cách nào để có ∠DEB bằng một góc đã biết số đo?", "expect": "Hai tam giác bằng nhau", "okx": ["Cùng bằng một góc (hoặc đoạn) thứ ba"]},
      {"t": "tinh", "q": "∠DEB = ∠DAB. Vậy ∠DEB = ? độ", "expect": 90},
      {"t": "xuoi", "q": "Sắp lời giải câu b.", "expect": {"lines": [["a", "△ABD = △EBD (câu a)", []], ["b", "DE = DA (hai cạnh tương ứng)", ["a"]], ["c", "∠BED = ∠BAD (hai góc tương ứng)", ["a"]], ["d", "∠BAD = 90° (gt)", []], ["e", "∠BED = 90°, hay DE ⊥ BC", ["c", "d"]]]}}],
     lambda: abs(dist(PB, "D", "E") - dist(PB, "D", "A")) < 1e-9 and dot(PB, "E", "D", "B", "C") == 0,
     "toạ độ: DE = DA = 1,5 và vectơ ED · vectơ BC = 0", figure=FIG1,
     existing="hinh_v1.js HSL: GB-b1, GB-b2 (trắc nghiệm). Bổ sung: bài dẫn GEO_GUIDE", nfn="GUIDE mới D1b")
item(1, 4, "c", "3,5 (cả bài)", G1_TEXT + " c) Chứng minh BD là đường trung trực của AE.", "GEO_GUIDE", "BA = BE, DA = DE ⇒ B, D thuộc trung trực AE",
     "Ta có BA = BE (gt) nên B thuộc đường trung trực của AE. DA = DE (câu b) nên D thuộc đường trung trực của AE. Vậy BD là đường trung trực của AE.",
     [{"t": "nho", "q": "Muốn chứng minh BD là đường trung trực của AE, em có thể dùng những cách nào? Chọn tất cả.", "expect": {"need": ["Đường trung trực"], "okx": ["Trung điểm", "Hai tam giác bằng nhau"]},
       "note": "Đường trung trực: hai điểm cách đều hai đầu mút. Cách 'vuông góc tại trung điểm' cũng đúng nhưng dài hơn (cần thêm △ABK = △EBK)."},
      {"t": "rap", "q": "Viết các cặp đoạn bằng nhau cần có, lấy từ đâu.", "expect": {"need": [["BA = BE", "Giả thiết (đề cho)"], ["DA = DE", "Câu trước đã chứng minh"]], "forbid": ["BD ⊥ AE"]}},
      {"t": "xuoi", "q": "Sắp lời giải câu c.", "expect": {"lines": [["a", "BA = BE (gt) ⇒ B thuộc đường trung trực của AE", []], ["b", "DA = DE (câu b) ⇒ D thuộc đường trung trực của AE", []], ["c", "Vậy BD là đường trung trực của AE", ["a", "b"]]]}}],
     lambda: dot(PB, "B", "D", "A", "E") == 0, "toạ độ: BD ⊥ AE (tích vô hướng = 0)", figure=FIG1,
     existing="hinh_v1.js HSL: GB-c1, GB-c2 (trắc nghiệm). Bổ sung: bài dẫn GEO_GUIDE", nfn="GUIDE mới D1c; bước rap cần cho phép không chọn 'trường hợp' (không có hai tam giác)")
item(1, 6, "", "0,5", "Tìm x biết |x + 1| + |x + 2| + |x + 3| = 4x.", "ADV", "6",
     "Vế trái ≥ 0 nên 4x ≥ 0, suy ra x ≥ 0. Khi đó x + 1, x + 2, x + 3 đều dương nên: x + 1 + x + 2 + x + 3 = 4x ⇒ 3x + 6 = 4x ⇒ x = 6 (thoả mãn).",
     [{"lam": "Vế trái luôn ≥ 0, nên 4x ≥ 0. Vậy x ≥ ?", "nhap": "0"},
      Q("Bỏ dấu giá trị tuyệt đối khi biết dấu", "3x + 6 = 4x", moi=True),
      Q("Chuyển hạng tử chứa x sang một vế", "x = 6", moi=True),
      {"lam": "Chọn: x = 6 có thoả mãn điều kiện x ≥ 0 không?", "nhap": "Có"}],
     lambda: abs(6 + 1) + abs(6 + 2) + abs(6 + 3) == 4 * 6, "thay x=6: |7|+|8|+|9| == 24",
     nfn="Thao tác tìm x mới: 'Bỏ dấu giá trị tuyệt đối khi biết dấu', 'Chuyển hạng tử chứa x sang một vế'; bước điều kiện x ≥ 0 (ô số)",
     doubts="Đề 1 không có Bài 5 (đánh số nhảy từ Bài 4 sang Bài 6) — giữ nguyên số bài của đề")

# ================= ĐỀ 2 =================
item(2, 1, "a", "2,0 (cả bài)", "Thực hiện phép tính (tính hợp lý nếu có thể): 1/5 + (−4)/5", "NUM", "-3/5", "1/5 + (−4)/5 = (1 − 4)/5 = −3/5.",
     [{"lam": "Tính", "nhap": "-3/5"}], lambda: F(1, 5) + F(-4, 5) == F(-3, 5), "F(1,5)+F(-4,5) == F(-3,5)")
item(2, 1, "b", "2,0 (cả bài)", "8/13 · 1/4 + 8/13 · 3/4 + 5/13", "EXPR_STEPS", "1",
     "= 8/13 · (1/4 + 3/4) + 5/13 = 8/13 · 1 + 5/13 = 13/13 = 1.",
     [E("Đặt thừa số chung 8/13: tính 1/4 + 3/4", "1"), E("Tính 8/13 · 1", "8/13"), E("Tính 8/13 + 5/13", "1")],
     lambda: F(8, 13) * F(1, 4) + F(8, 13) * F(3, 4) + F(5, 13) == 1, "F(8,13)*F(1,4)+F(8,13)*F(3,4)+F(5,13) == 1")
item(2, 1, "c", "2,0 (cả bài)", "6/5 · √(25/4) − √9", "EXPR_STEPS", "0", "= 6/5 · 5/2 − 3 = 3 − 3 = 0.",
     [E("Tính √(25/4)", "5/2"), E("Tính 6/5 · 5/2", "3"), E("Tính √9", "3"), E("Tính 3 − 3", "0")],
     lambda: F(5, 2)**2 == F(25, 4) and F(6, 5) * F(5, 2) - 3 == 0, "(F(5,2))**2==F(25,4); F(6,5)*F(5,2)-3 == 0")
item(2, 1, "d", "2,0 (cả bài)", "|−3/2| · √64 − 0,125 : 3/8 + (−2024)⁰", "EXPR_STEPS", "38/3",
     "= 3/2 · 8 − 1/8 · 8/3 + 1 = 12 − 1/3 + 1 = 38/3.",
     [E("Tính |−3/2|", "3/2"), E("Tính √64", "8"), E("Tính 3/2 · 8", "12"), E("Tính 0,125 : 3/8", "1/3"),
      E("Tính (−2024)⁰", "1"), E("Tính 12 − 1/3 + 1", "38/3")],
     lambda: abs(F(-3, 2)) * 8 - F("0.125") / F(3, 8) + 1 == F(38, 3), "abs(F(-3,2))*8 - F('0.125')/F(3,8) + 1 == F(38,3)")
item(2, 2, "a", "2,0 (cả bài)", "Tìm x, biết: x − 7/6 = 1/3", "EQ_STEPS", "3/2", "x = 1/3 + 7/6 = 2/6 + 7/6 = 9/6 = 3/2.",
     [Q(MOVE, "x = 3/2", chon="-7/6")], lambda: F(3, 2) - F(7, 6) == F(1, 3), "thay x=3/2: x-F(7,6) == F(1,3)")
item(2, 2, "b", "2,0 (cả bài)", "1/5 + 4/5 · x = 3/4", "EQ_STEPS", "11/16",
     "4/5 · x = 3/4 − 1/5 = 11/20; x = 11/20 : 4/5 = 11/20 · 5/4 = 11/16.",
     [Q(MOVE, "4/5 · x = 11/20", chon="1/5"), Q(DIV + " (hoặc " + MUL + " 5/4)", "x = 11/16", chon="4/5")],
     lambda: F(1, 5) + F(4, 5) * F(11, 16) == F(3, 4), "thay x=11/16: F(1,5)+F(4,5)*x == F(3,4)")
item(2, 2, "c", "2,0 (cả bài)", "(3x + 1/2)² = 1/9", "EQ_STEPS", ["-1/18", "-5/18"],
     "3x + 1/2 = 1/3 hoặc 3x + 1/2 = −1/3. TH1: 3x = −1/6, x = −1/18. TH2: 3x = −5/6, x = −5/18.",
     [Q(SQRT, "3x + 1/2 = 1/3 hoặc 3x + 1/2 = -1/3"), Q(MOVE, "3x = -1/6 hoặc 3x = -5/6", chon="1/2"), Q(DIV, "x = -1/18 hoặc x = -5/18", chon="3")],
     lambda: all((3 * v + F(1, 2))**2 == F(1, 9) for v in (F(-1, 18), F(-5, 18))), "thay x∈{-1/18,-5/18}: (3x+1/2)**2 == F(1,9)",
     existing="genEQ E6 (cùng khuôn (kx + b)² = c²)")
item(2, 2, "d", "2,0 (cả bài)", "0,2 − x − 1/7 = √(36/49)", "EQ_STEPS", "-4/5",
     "0,2 − x − 1/7 = 6/7 ⇒ −x = 6/7 − 0,2 + 1/7 = 1 − 1/5 = 4/5 ⇒ x = −4/5.",
     [Q("Tính gọn vế phải", "0,2 − x − 1/7 = 6/7", moi=True), Q(MOVE, "−x = 6/7 − 0,2 + 1/7 = 4/5", chon="0,2 và −1/7 (mỗi lần một số hạng)"), Q(NEG, "x = -4/5")],
     lambda: F(6, 7)**2 == F(36, 49) and F(1, 5) - F(-4, 5) - F(1, 7) == F(6, 7), "F(6,7)**2==F(36,49); thay x=-4/5: F('0.2')-x-F(1,7) == F(6,7)",
     nfn="Thao tác mới 'Tính gọn vế phải' (vế phải là biểu thức √(36/49)); genEQ hiện cần số hạng hằng đứng TRƯỚC −x (pre:true) và có 2 hằng số",
     doubts=None)
P2 = pie("(không có tiêu đề)", ["Xanh", "Đỏ", "Tím", "Trắng"], [40, 25, 15, 20], "Ảnh gốc tô hoa văn, không màu")
item(2, 3, "a", "2,0 (cả bài)", "Biểu đồ hình quạt tròn ở hình bên biểu diễn kết quả điều tra (tính theo tỉ số phần trăm) chọn các màu ưa thích nhất trong bốn màu: Xanh, Đỏ, Tím, Trắng của học sinh khối 7. Mỗi học sinh chỉ được chọn một màu sắc khi được hỏi ý kiến. a) Lập bảng thống kê biểu diễn tỉ lệ học sinh yêu thích mỗi màu.",
     "STAT_TABLE", {"tieu_chi": "Màu", "cot": ["Xanh", "Đỏ", "Tím", "Trắng"], "dong_2": "Tỉ lệ (%)", "gia_tri": [40, 25, 15, 20]},
     "Bảng: Màu | Xanh | Đỏ | Tím | Trắng; Tỉ lệ (%) | 40 | 25 | 15 | 20.",
     [{"lam": "Chọn tên ô đầu dòng 1", "nhap": "Màu"}, {"lam": "Điền tỉ lệ", "nhap": "40; 25; 15; 20"}],
     lambda: 40 + 25 + 15 + 20 == 100, "tổng = 100%", figure=P2, existing="genTK Q2 (chủ đề 'màu sắc yêu thích' đã có đúng 4 màu)")
item(2, 3, "b", "2,0 (cả bài)", "b) Biết rằng tổng số học sinh khối 7 là 120 em. Hỏi có bao nhiêu học sinh thích màu xanh?", "STAT_NUM", "48",
     "Số học sinh thích màu xanh là: 120 · 40% = 120 · 40/100 = 48 (học sinh).",
     [{"lam": "Đọc tỉ lệ màu xanh (%)", "nhap": "40"}, {"lam": "Tính 120 · 40%", "nhap": "48"}],
     lambda: 120 * F(40, 100) == 48, "120*F(40,100) == 48", figure=P2, existing="genTK Q3/Q4")
G2_TEXT = "Cho tam giác △ABC có AB = AC. Gọi M là trung điểm của BC."
item(2, 4, "a", "3,5 (cả bài)", G2_TEXT + " a) Chứng minh △ABM = △ACM.", "GEO_GUIDE", "△ABM = △ACM (c.c.c)",
     "Xét △ABM và △ACM có: AB = AC (gt); MB = MC (M là trung điểm của BC); AM là cạnh chung. Do đó △ABM = △ACM (c.c.c).",
     [{"t": "tamgiac", "q": "Viết hai tam giác, đúng thứ tự đỉnh.", "expect": "△ABM = △ACM (A↔A, B↔C, M↔M)"},
      {"t": "rap", "q": "Các cặp bằng nhau, lấy từ đâu; chọn trường hợp.", "expect": {"need": [["AB = AC", "Giả thiết (đề cho)"], ["MB = MC", "Trung điểm"], ["AM = AM", "Cạnh chung hoặc góc chung"]], "forbid": ["∠AMB = ∠AMC", "∠BAM = ∠CAM"], "truong_hop": "c.c.c"}},
      {"t": "xuoi", "q": "Sắp lời giải.", "expect": {"lines": [["a", "AB = AC (gt)", []], ["b", "MB = MC (M là trung điểm BC)", []], ["c", "AM là cạnh chung", []], ["d", "△ABM = △ACM (c.c.c)", ["a", "b", "c"]]]}}],
     lambda: abs(math.dist(PA["A"], PA["B"]) - math.dist(PA["A"], PA["C"])) < 1e-9, "toạ độ: AB = AC", figure={**FIG2, "ghi_chu": "Câu a chỉ vẽ A, B, C, M (= FIG_A0 / FIG_GA_A)"},
     existing="hinh_v1.js HSL: GA-a, GA-a2; geo.js CTX_A0 (ghi nhãn 'Đề 2 – Bài 4'). Bổ sung: bài dẫn", nfn="GUIDE mới D2a")
item(2, 4, "b", "3,5 (cả bài)", G2_TEXT + " b) Kẻ MD ⊥ AB (D ∈ AB), kẻ ME ⊥ AC (E ∈ AC). Chứng minh rằng AD = AE.", "GEO_GUIDE", "△ADM = △AEM (cạnh huyền – góc nhọn) ⇒ AD = AE",
     "Từ câu a: ∠DAM = ∠EAM (hai góc tương ứng). Xét △ADM vuông tại D và △AEM vuông tại E có: AM là cạnh huyền chung; ∠DAM = ∠EAM. Do đó △ADM = △AEM (cạnh huyền – góc nhọn) ⇒ AD = AE (hai cạnh tương ứng).",
     [{"t": "nguoc", "q": "Dùng cách nào để có AD = AE?", "expect": "Hai tam giác bằng nhau"},
      {"t": "tamgiac", "q": "Hai tam giác chứa AD và AE, đúng thứ tự đỉnh.", "expect": ["△ADM = △AEM (A↔A, D↔E, M↔M)"], "note": "Cách khác cũng đúng: △BDM = △CEM ⇒ BD = CE ⇒ AD = AE (dài hơn)"},
      {"t": "rap", "q": "Các cặp bằng nhau, lấy từ đâu; chọn trường hợp.", "expect": {"need": [["AM = AM", "Cạnh chung hoặc góc chung"], ["∠DAM = ∠EAM", "Câu trước đã chứng minh"], ["∠ADM = ∠AEM", "Giả thiết (đề cho)"]], "forbid": ["MD = ME", "AD = AE"], "truong_hop": "cạnh huyền – góc nhọn"}},
      {"t": "xuoi", "q": "Sắp lời giải.", "expect": {"lines": [["a", "△ABM = △ACM (câu a) ⇒ ∠DAM = ∠EAM", []], ["b", "∠ADM = ∠AEM = 90° (gt)", []], ["c", "AM là cạnh huyền chung", []], ["d", "△ADM = △AEM (cạnh huyền – góc nhọn)", ["a", "b", "c"]], ["e", "AD = AE (hai cạnh tương ứng)", ["d"]]]}}],
     lambda: abs(math.dist(PA["A"], PA["D"]) - math.dist(PA["A"], PA["E"])) < 1e-9, "toạ độ: AD = AE", figure=FIG2,
     existing="hinh_v1.js HSL: GA-b1…GA-b5 (đề ghi 'Đề:' không số; nội dung khớp Đề 2 Bài 4b). Bổ sung: bài dẫn",
     nfn="GUIDE mới D2b; danh sách trường hợp của bước rap phải có 'cạnh huyền – góc nhọn'",
     doubts="guide.js D2 và geo.js CTX_A0 ghi 'Đề 2 – Bài 4b: chứng minh AM ⊥ BC', nhưng trong PDF câu b của Đề 2 Bài 4 là 'chứng minh AD = AE'. AM ⊥ BC thực ra khớp Đề 3 Bài 4b (AD ⊥ BC). Cần sửa nhãn nguồn ở web cũ.")
item(2, 4, "c", "3,5 (cả bài)", G2_TEXT + " [từ câu b: Kẻ MD ⊥ AB (D ∈ AB), kẻ ME ⊥ AC (E ∈ AC).] c) Chứng minh: DE // BC.", "GEO_GUIDE", "∠ADE = ∠ABC (đồng vị) ⇒ DE // BC",
     "AD = AE (câu b) nên △ADE cân tại A ⇒ ∠ADE = (180° − ∠A) : 2. △ABC cân tại A ⇒ ∠ABC = (180° − ∠A) : 2. Suy ra ∠ADE = ∠ABC, mà hai góc ở vị trí đồng vị nên DE // BC.",
     [{"t": "nho", "q": "Muốn chứng minh DE // BC, em có thể dùng những cách nào?", "expect": {"need": ["Góc so le trong", "Góc đồng vị", "Cùng vuông góc với một đường thẳng thứ ba"], "okx": ["Góc trong cùng phía", "Cùng song song với một đường thẳng thứ ba"]}},
      {"t": "loc", "q": "Với bài này, mỗi cách thử hay loại?", "expect": [["Góc đồng vị", "Thử"], ["Góc so le trong", "Thử"], ["Cùng vuông góc với một đường thẳng thứ ba", "Thử"]],
       "note": "Cả ba đều làm được (AM ⊥ BC và AM ⊥ DE). Bài dẫn đi theo đồng vị; bước loc có thể bỏ nếu không có cách nào cần loại."},
      {"t": "ten", "q": "Viết một cặp góc đồng vị của DE và BC.", "expect": [["ADE", "ABC"], ["AED", "ACB"]]},
      {"t": "nguoc", "q": "Dùng cách nào để có ∠ADE = ∠ABC?", "expect": "Tam giác cân", "okx": ["Tổng ba góc trong tam giác", "Cùng bằng một góc (hoặc đoạn) thứ ba"]},
      {"t": "xuoi", "q": "Sắp lời giải.", "expect": {"lines": [["a", "AD = AE (câu b) ⇒ △ADE cân tại A", []], ["b", "∠ADE = (180° − ∠A) : 2", ["a"]], ["c", "△ABC cân tại A ⇒ ∠ABC = (180° − ∠A) : 2", []], ["d", "∠ADE = ∠ABC", ["b", "c"]], ["e", "DE // BC (hai góc đồng vị bằng nhau)", ["d"]]]}}],
     lambda: abs((PA["E"][0]-PA["D"][0])*(PA["C"][1]-PA["B"][1]) - (PA["E"][1]-PA["D"][1])*(PA["C"][0]-PA["B"][0])) < 1e-9, "toạ độ: DE và BC cùng phương", figure=FIG2,
     existing="geo.js PD4, PD5 (Đề 6 Bài 3b) cùng ý tưởng ∠ADE = ∠ACB qua tam giác cân", nfn="GUIDE mới D2c")
item(2, 5, "", "0,5", "Tìm GTLN: A = −(15 − 6x)² − |x − y − 1| + 2024", "ADV", {"GTLN": "2024", "x": "5/2", "y": "3/2"},
     "(15 − 6x)² ≥ 0 và |x − y − 1| ≥ 0 nên A ≤ 2024. Dấu '=' khi 15 − 6x = 0 và x − y − 1 = 0 ⇔ x = 5/2, y = 3/2. Vậy GTLN của A là 2024 khi x = 5/2, y = 3/2.",
     [{"lam": "Giá trị lớn nhất của −(15 − 6x)² là", "nhap": "0"}, {"lam": "Giá trị lớn nhất của −|x − y − 1| là", "nhap": "0"},
      {"lam": "GTLN của A là", "nhap": "2024"}, {"lam": "A lớn nhất khi x = ? (giải 15 − 6x = 0)", "nhap": "5/2"}, {"lam": "và y = ? (giải x − y − 1 = 0)", "nhap": "3/2"}],
     lambda: -(15 - 6 * F(5, 2))**2 - abs(F(5, 2) - F(3, 2) - 1) + 2024 == 2024, "thay x=5/2, y=3/2: A == 2024 (và mỗi số hạng trừ ≤ 0)",
     nfn="Dạng GTLN/GTNN: chuỗi ô số có nhãn (dùng kind num sẵn có, chỉ cần khuôn câu mới)")

# ================= ĐỀ 3 =================
item(3, 1, "a", "2,0 (cả bài)", "Thực hiện phép tính (tính hợp lý nếu có thể): √0,36 + √0,81", "EXPR_STEPS", "1,5 (= 3/2)", "= 0,6 + 0,9 = 1,5.",
     [E("Tính √0,36", "0,6"), E("Tính √0,81", "0,9"), E("Tính 0,6 + 0,9", "1,5")],
     lambda: F("0.6")**2 == F("0.36") and F("0.9")**2 == F("0.81") and F("0.6") + F("0.9") == F(3, 2), "0.6²=0.36, 0.9²=0.81, 0.6+0.9 == 3/2")
item(3, 1, "b", "2,0 (cả bài)", "0,5 + 5/9 − 1/2 + 3/8 − 5/9.", "EXPR_STEPS", "3/8", "= (0,5 − 1/2) + (5/9 − 5/9) + 3/8 = 0 + 0 + 3/8 = 3/8.",
     [E("Nhóm 0,5 − 1/2", "0"), E("Nhóm 5/9 − 5/9", "0"), E("Kết quả", "3/8")],
     lambda: F("0.5") + F(5, 9) - F(1, 2) + F(3, 8) - F(5, 9) == F(3, 8), "F('0.5')+F(5,9)-F(1,2)+F(3,8)-F(5,9) == F(3,8)")
item(3, 1, "c", "2,0 (cả bài)", "(−1/3)² + 6 : (−1/2) + 5 − (−2023)⁰", "EXPR_STEPS", "-71/9", "= 1/9 + (−12) + 5 − 1 = 1/9 − 8 = −71/9.",
     [E("Tính (−1/3)²", "1/9"), E("Tính 6 : (−1/2)", "-12"), E("Tính (−2023)⁰", "1"), E("Tính 1/9 − 12 + 5 − 1", "-71/9")],
     lambda: F(-1, 3)**2 + 6 / F(-1, 2) + 5 - 1 == F(-71, 9), "F(-1,3)**2 + 6/F(-1,2) + 5 - 1 == F(-71,9)")
item(3, 1, "d", "2,0 (cả bài)", "(−1/2)² · 4/15 + √(81/16) : 15/4 − |−4/15| · 5/2", "EXPR_STEPS", "0",
     "= 1/4 · 4/15 + 9/4 · 4/15 − 4/15 · 5/2 = 1/15 + 9/15 − 10/15 = 0. (Hoặc đặt 4/15 làm thừa số chung: 4/15 · (1/4 + 9/4 − 5/2) = 4/15 · 0 = 0.)",
     [E("Tính (−1/2)²", "1/4"), E("Tính 1/4 · 4/15", "1/15"), E("Tính √(81/16)", "9/4"), E("Tính 9/4 : 15/4", "3/5"),
      E("Tính |−4/15|", "4/15"), E("Tính 4/15 · 5/2", "2/3"), E("Tính 1/15 + 3/5 − 2/3", "0")],
     lambda: F(9, 4)**2 == F(81, 16) and F(-1, 2)**2 * F(4, 15) + F(9, 4) / F(15, 4) - abs(F(-4, 15)) * F(5, 2) == 0, "biểu thức == 0")
item(3, 2, "a", "2,0 (cả bài)", "Tìm x: −x − 3/2 = (−5)/4;", "EQ_STEPS", "-1/4", "−x = −5/4 + 3/2 = 1/4 ⇒ x = −1/4.",
     [Q(MOVE, "−x = 1/4", chon="-3/2"), Q(NEG, "x = -1/4")], lambda: -F(-1, 4) - F(3, 2) == F(-5, 4), "thay x=-1/4: -x-F(3,2) == F(-5,4)",
     existing="genEQ E3 (cùng khuôn −x − a/b = −c/d)")
item(3, 2, "b", "2,0 (cả bài)", "2^(x−1) = 19 − 1/2 · √36;", "EQ_STEPS", "5",
     "2^(x−1) = 19 − 1/2 · 6 = 19 − 3 = 16 = 2⁴ ⇒ x − 1 = 4 ⇒ x = 5.",
     [Q("Tính gọn vế phải", "2^(x−1) = 16", moi=True), Q("Đưa hai vế về cùng cơ số", "2^(x−1) = 2⁴", moi=True),
      Q("Cho hai số mũ bằng nhau", "x − 1 = 4", moi=True), Q(MOVE, "x = 5", chon="-1")],
     lambda: 2**(5 - 1) == 19 - F(1, 2) * 6 and 6 * 6 == 36, "thay x=5: 2**4 == 19 - 1/2*6 (=16)",
     nfn="Thao tác mới: 'Tính gọn vế phải', 'Đưa hai vế về cùng cơ số', 'Cho hai số mũ bằng nhau'; ô nhập cần gõ được lũy thừa 2⁴ (hiện chỉ có nút mũ 2)")
item(3, 2, "c", "2,0 (cả bài)", "(x² + 1)(3x − 4) = 0.", "EQ_STEPS", "4/3",
     "Vì x² + 1 ≥ 1 > 0 với mọi x nên 3x − 4 = 0 ⇒ 3x = 4 ⇒ x = 4/3.",
     [Q("Tích bằng 0 (một thừa số bằng 0)", "x² + 1 = 0 hoặc 3x − 4 = 0", moi=True),
      {"lam": "Trắc nghiệm: phương trình x² + 1 = 0 có nghiệm không? [Có / Không / Có hai nghiệm]", "nhap": "Không"},
      Q(MOVE, "3x = 4", chon="-4"), Q(DIV, "x = 4/3", chon="3")],
     lambda: (F(4, 3)**2 + 1) * (3 * F(4, 3) - 4) == 0, "thay x=4/3: (x²+1)(3x−4) == 0",
     nfn="Thao tác mới 'Tích bằng 0' (tách thành hai nhánh) + câu chọn loại nhánh vô nghiệm")
item(3, 2, "d", "2,0 (cả bài)", "0,4.x − 5 − 4 = 7", "EQ_STEPS", "40", "0,4x = 7 + 5 + 4 = 16 ⇒ x = 16 : 0,4 = 40.",
     [Q(MOVE, "0,4x = 16", chon="−5 và −4 (mỗi lần một số hạng)"), Q(DIV, "x = 40", chon="0,4")],
     lambda: F("0.4") * 40 - 5 - 4 == 7, "thay x=40: 0.4*40-5-4 == 7", existing="genEQ E2 (khuôn kx + hằng + hằng = c)")
T3 = {"loai": "bảng", "hang_1": ["Môn thể thao", "Bóng đá", "Cầu lông", "Đá cầu", "Môn khác"], "hang_2": ["Tỉ lệ", "50%", "25%", "15%", "10%"]}
item(3, 3, "a", "2,0 (cả bài)", "Tỉ lệ phần trăm số học sinh của khối 7 thích chơi các môn thể thao được thống kê theo bảng sau: [bảng]. a) Hãy vẽ biểu đồ hình quạt tròn. Hãy nêu nhận xét về sở thích chơi thể thao của HS khối 7?",
     "STAT_MCQ", {"bieu_do_dung": "quạt: Bóng đá 50% (nửa hình tròn), Cầu lông 25% (một phần tư), Đá cầu 15%, Môn khác 10%",
                  "nhan_xet_dung": "Bóng đá được yêu thích nhất, tiếp theo là cầu lông, rồi đá cầu; ít nhất là các môn khác."},
     "Vẽ hình tròn chia: bóng đá 50% (nửa hình tròn, góc 180°), cầu lông 25% (90°), đá cầu 15% (54°), môn khác 10% (36°). Nhận xét: bóng đá được HS khối 7 thích nhất (một nửa số HS), sau đó là cầu lông, đá cầu; các môn khác ít nhất.",
     [{"lam": "Chọn biểu đồ quạt đúng (3 hình SVG: 1 đúng; 1 đổi chỗ nhãn Cầu lông/Đá cầu; 1 chia các phần bằng nhau nhưng ghi đúng %)", "nhap": "hình đúng"},
      {"lam": "Nhận xét nào đúng? A) Bóng đá được yêu thích nhất, rồi đến cầu lông, đá cầu, ít nhất là các môn khác. B) Cầu lông được yêu thích nhất. C) Số học sinh thích cầu lông gấp ba lần số học sinh thích đá cầu. D) Đá cầu là môn ít học sinh thích nhất.", "nhap": "A"},
      {"lam": "(tuỳ chọn) Tô màu phần bóng đá chiếm bao nhiêu phần hình tròn? [1/2, 1/4, 1/5]", "nhap": "1/2"}],
     lambda: 50 + 25 + 15 + 10 == 100 and F(25, 15) != 3, "tổng = 100%; kiểm phương án C sai: 25/15 ≠ 3", figure=T3,
     nfn="STAT_MCQ có lựa chọn là hình (3 biểu đồ quạt SVG); hiện web chưa có câu 'vẽ biểu đồ'. Vẽ tay không chấm máy được nên đổi thành chọn hình đúng.",
     doubts="Đề yêu cầu VẼ biểu đồ: web không chấm được vẽ tay, đã đổi thành chọn biểu đồ đúng (đo nhận ra, không đo làm) — cần chị duyệt")
item(3, 3, "b", "2,0 (cả bài)", "b) Biết số học sinh khối 7 là 320 học sinh. Tính số học sinh thích chơi đá cầu?", "STAT_NUM", "48",
     "Số học sinh thích chơi đá cầu là: 320 · 15% = 320 · 15/100 = 48 (học sinh).",
     [{"lam": "Đọc tỉ lệ đá cầu (%)", "nhap": "15"}, {"lam": "Tính 320 · 15%", "nhap": "48"}],
     lambda: 320 * F(15, 100) == 48, "320*F(15,100) == 48", figure=T3, existing="genTK Q3 (nhưng số liệu cho bằng bảng, không phải biểu đồ)")
G3_TEXT = "Cho tam giác ABC cân tại A có ∠A < 90°. Gọi D là trung điểm của đoạn thẳng BC."
item(3, 4, "a", "(đề không ghi điểm)", G3_TEXT + " a) Chứng minh: △BAD = △CAD", "GEO_GUIDE", "△BAD = △CAD (c.c.c)",
     "Xét △BAD và △CAD có: AB = AC (△ABC cân tại A); DB = DC (D là trung điểm BC); AD là cạnh chung. Do đó △BAD = △CAD (c.c.c).",
     [{"t": "tamgiac", "q": "Viết hai tam giác, đúng thứ tự đỉnh.", "expect": "△BAD = △CAD (B↔C, A↔A, D↔D)"},
      {"t": "rap", "q": "Các cặp bằng nhau, lấy từ đâu; chọn trường hợp.", "expect": {"need": [["AB = AC", "Tam giác cân"], ["DB = DC", "Trung điểm"], ["AD = AD", "Cạnh chung hoặc góc chung"]], "forbid": ["∠ADB = ∠ADC", "∠BAD = ∠CAD"], "truong_hop": "c.c.c", "chap_nhan_them": "c.g.c với ∠ABD = ∠ACD (Tam giác cân)"}},
      {"t": "xuoi", "q": "Sắp lời giải.", "expect": {"lines": [["a", "AB = AC (△ABC cân tại A)", []], ["b", "DB = DC (D là trung điểm BC)", []], ["c", "AD là cạnh chung", []], ["d", "△BAD = △CAD (c.c.c)", ["a", "b", "c"]]]}}],
     lambda: PC["H"] == (F(96, 25), F(72, 25)) and PC["K"] == (F(54, 25), F(-72, 25)), "toạ độ hình: H = (3,84; 2,88), K = (2,16; −2,88) tính bằng Fraction", figure={**FIG3, "ghi_chu": "Câu a, b chỉ vẽ A, B, C, D"},
     existing="geo.js CTX_A0 / GA-a (cùng khuôn, tên điểm M thay D)", nfn="GUIDE mới D3a (cùng khuôn D2a)")
item(3, 4, "b", "(đề không ghi điểm)", G3_TEXT + " b) Chứng minh: AD ⊥ BC", "GEO_GUIDE", "∠ADB = ∠ADC = 90° ⇒ AD ⊥ BC",
     "Vì △BAD = △CAD (câu a) nên ∠ADB = ∠ADC (hai góc tương ứng). Mà ∠ADB + ∠ADC = 180° (kề bù) nên ∠ADB = ∠ADC = 90°. Vậy AD ⊥ BC.",
     [{"t": "nho", "q": "Muốn chứng minh AD ⊥ BC, em có thể dùng những cách nào?", "expect": {"need": ["Hai góc kề bù"], "okx": ["Đường trung trực", "Tổng ba góc trong tam giác"]}},
      {"t": "ten", "q": "Viết hai góc kề bù ở đỉnh D cần chứng minh bằng nhau.", "expect": [["ADB", "ADC"]]},
      {"t": "nguoc", "q": "Dùng cách nào để có ∠ADB = ∠ADC?", "expect": "Hai tam giác bằng nhau"},
      {"t": "tamgiac", "q": "Hai tam giác bằng nhau đã có, sao cho ∠ADB ứng với ∠ADC.", "expect": "△BAD = △CAD (B↔C, A↔A, D↔D)"},
      {"t": "tinh", "q": "Mỗi góc bằng bao nhiêu độ?", "expect": 90},
      {"t": "xuoi", "q": "Sắp lời giải.", "expect": {"lines": [["a", "△BAD = △CAD (câu a)", []], ["b", "∠ADB = ∠ADC (hai góc tương ứng)", ["a"]], ["c", "∠ADB + ∠ADC = 180° (kề bù)", []], ["d", "∠ADB = ∠ADC = 90°", ["b", "c"]], ["e", "AD ⊥ BC", ["d"]]]}}],
     lambda: dot(PC, "A", "D", "B", "C") == 0, "toạ độ: vectơ AD · vectơ BC = 0", figure={**FIG3, "ghi_chu": "Câu a, b chỉ vẽ A, B, C, D"},
     existing="guide.js D2 (đang ghi nhãn 'Đề 2 – Bài 4b: AM ⊥ BC') có đúng các bước này với M thay D; geo.js PA-b1…PA-b3. Chỉ cần đổi tên điểm/nhãn",
     doubts="Bài dẫn D2 trong web thực chất là bài này (Đề 3 Bài 4b), không phải Đề 2 Bài 4b")
item(3, 4, "c", "(đề không ghi điểm)", G3_TEXT + " c) Trên tia đối của tia DA lấy M sao cho DA = DM. Kẻ BH ⊥ AC tại H, CK ⊥ BM tại K. Chứng minh: AC // BM và D là trung điểm của đoạn thẳng KH.", "GEO_GUIDE",
     "AC // BM (∠DAC = ∠DMB so le trong); D là trung điểm KH (DH = DK, H, D, K thẳng hàng)",
     "• AC // BM: △ADC = △MDB (c.g.c: DA = DM, ∠ADC = ∠MDB đối đỉnh, DC = DB) ⇒ ∠DAC = ∠DMB, hai góc so le trong ⇒ AC // BM.\n• Vì AC // BM nên ∠HCB = ∠KBC (so le trong). Xét △BHC vuông tại H và △CKB vuông tại K: BC chung, ∠HCB = ∠KBC ⇒ △BHC = △CKB (cạnh huyền – góc nhọn) ⇒ CH = BK.\n• Xét △DCH và △DBK: DC = DB, ∠DCH = ∠DBK, CH = BK ⇒ △DCH = △DBK (c.g.c) ⇒ DH = DK và ∠CDH = ∠BDK.\n• ∠BDK + ∠KDC = 180° (kề bù) ⇒ ∠CDH + ∠KDC = 180° ⇒ H, D, K thẳng hàng. Kết hợp DH = DK ⇒ D là trung điểm KH.",
     [{"phan": "c1: AC // BM", "note": "Dùng nguyên GUIDES.D3 (guide.js) — các bước nho, loc, ten, nguoc, tamgiac, rap, xuoi đã có"},
      {"phan": "c2", "t": "nho", "q": "Muốn chứng minh D là trung điểm của KH, cần chứng minh những điều gì? (chọn tất cả)", "expect": "MCQ nhiều lựa chọn: [DH = DK ✓] [H, D, K thẳng hàng ✓] [DK ⊥ BM ✗] [DB = DC ✗ (đã có, không đủ)]",
       "note": "Hộp đồ nghề 14 mục không có 'trung điểm = bằng nhau + thẳng hàng' như một hướng → cần câu chọn nhiều riêng"},
      {"phan": "c2", "t": "nguoc", "q": "Dùng cách nào để có DH = DK?", "expect": "Hai tam giác bằng nhau"},
      {"phan": "c2", "t": "tamgiac", "q": "Hai tam giác chứa DH và DK, đúng thứ tự đỉnh.", "expect": "△DCH = △DBK (D↔D, C↔B, H↔K)"},
      {"phan": "c2", "t": "rap", "q": "Đã có gì, lấy từ đâu? (Em sẽ thấy còn thiếu một cặp.)", "expect": {"need": [["DC = DB", "Trung điểm"], ["∠DCH = ∠DBK", "Hai đường thẳng song song"]], "thieu": "CH = BK", "forbid": ["DH = DK", "∠CDH = ∠BDK"]}},
      {"phan": "c2", "t": "nguoc", "q": "Dùng cách nào để có CH = BK?", "expect": "Hai tam giác bằng nhau"},
      {"phan": "c2", "t": "tamgiac", "q": "Hai tam giác vuông chứa CH và BK.", "expect": "△BHC = △CKB (B↔C, H↔K, C↔B)"},
      {"phan": "c2", "t": "rap", "q": "Các cặp bằng nhau, lấy từ đâu; trường hợp.", "expect": {"need": [["BC = CB", "Cạnh chung hoặc góc chung"], ["∠HCB = ∠KBC", "Hai đường thẳng song song"], ["∠BHC = ∠CKB", "Giả thiết (đề cho)"]], "truong_hop": "cạnh huyền – góc nhọn"}},
      {"phan": "c2", "t": "rap", "q": "Quay lại △DCH và △DBK: đủ ba cặp, chọn trường hợp.", "expect": {"need": [["DC = DB", "Trung điểm"], ["∠DCH = ∠DBK", "Hai đường thẳng song song"], ["CH = BK", "Hai tam giác bằng nhau"]], "truong_hop": "c.g.c"}},
      {"phan": "c2", "t": "ten", "q": "Để H, D, K thẳng hàng, em chứng minh tổng hai góc nào bằng 180°?", "expect": [["CDH", "KDC"]], "note": "chấp nhận ∠HDC + ∠CDK; hoặc ∠BDK + ∠BDH"},
      {"phan": "c2", "t": "tinh", "q": "∠CDH = ∠BDK và ∠BDK + ∠KDC = 180°. Vậy ∠CDH + ∠KDC = ? độ", "expect": 180},
      {"phan": "c2", "t": "xuoi", "q": "Sắp lời giải.", "expect": {"lines": [["a", "AC // BM (ý trên) ⇒ ∠HCB = ∠KBC (so le trong)", []], ["b", "△BHC = △CKB (cạnh huyền – góc nhọn) ⇒ CH = BK", ["a"]], ["c", "DC = DB (D là trung điểm BC)", []], ["d", "△DCH = △DBK (c.g.c)", ["a", "b", "c"]], ["e", "DH = DK và ∠CDH = ∠BDK", ["d"]], ["f", "∠BDK + ∠KDC = 180° ⇒ ∠CDH + ∠KDC = 180° ⇒ H, D, K thẳng hàng", ["e"]], ["g", "D là trung điểm của KH", ["e", "f"]]]}}],
     lambda: ((PC["H"][0] + PC["K"][0]) / 2, (PC["H"][1] + PC["K"][1]) / 2) == PC["D"] and cross(PC, "A", "C", "B", "M") == 0,
     "toạ độ (Fraction): AC // BM (tích có hướng = 0) và trung điểm HK = D = (3; 0)", figure=FIG3,
     existing="Ý 'AC // BM': guide.js GUIDES.D3 + geo.js PC1…PC4 (đủ). Ý 'D là trung điểm KH': chưa có",
     nfn="GUIDE mới D3c2; câu chọn nhiều 'trung điểm cần gì'; rap cho phép 'còn thiếu một cặp' rồi truy ngược tiếp (bài dẫn hiện tuyến tính, 1 cặp tam giác); thêm nguồn 'Hai đường thẳng song song' đã có trong SOURCES",
     doubts="Đề yêu cầu hai kết luận trong một ý c; đã tách c1 (AC // BM) và c2 (D trung điểm KH) trong steps (trường 'phan')")
item(3, 5, "a", "(đề không ghi điểm)", "a) Cho biểu thức P = −(x + 5)² − |x − y + 1| + 2023. Tìm GTLN của biểu thức P.", "ADV", {"GTLN": "2023", "x": "-5", "y": "-4"},
     "(x + 5)² ≥ 0, |x − y + 1| ≥ 0 nên P ≤ 2023. Dấu '=' khi x + 5 = 0 và x − y + 1 = 0 ⇔ x = −5, y = −4. GTLN của P là 2023.",
     [{"lam": "Giá trị lớn nhất của −(x + 5)²", "nhap": "0"}, {"lam": "Giá trị lớn nhất của −|x − y + 1|", "nhap": "0"}, {"lam": "GTLN của P", "nhap": "2023"},
      {"lam": "khi x =", "nhap": "-5"}, {"lam": "và y =", "nhap": "-4"}],
     lambda: -(F(-5) + 5)**2 - abs(F(-5) - F(-4) + 1) + 2023 == 2023, "thay x=-5, y=-4: P == 2023",
     nfn="Dạng GTLN/GTNN (như Đề 2 Bài 5)")
item(3, 5, "b", "(đề không ghi điểm)", "b) Một con đường quốc lộ cách không xa hai điểm dân cư (hình bên). Hãy tìm bên đường đó một địa điểm để xây dựng một trạm y tế sao cho trạm y tế này cách đều hai điểm dân cư.", "GEO_GUIDE",
     "Trạm y tế là giao điểm của đường trung trực của đoạn thẳng nối hai điểm dân cư với con đường quốc lộ.",
     "Gọi hai điểm dân cư là A và B. Trạm y tế T cách đều A và B nên T nằm trên đường trung trực của AB. T lại nằm trên quốc lộ, nên T là giao điểm của đường trung trực của AB với quốc lộ.",
     [{"t": "nguoc", "q": "Trạm y tế cách đều hai điểm dân cư A và B thì trạm nằm trên đường nào? (chọn 1 mục Hộp đồ nghề)", "expect": "Đường trung trực"},
      {"t": "mcq", "q": "Vị trí đặt trạm y tế là:", "expect": "A",
       "options": ["A) Giao điểm của đường trung trực của AB với con đường", "B) Trung điểm của AB", "C) Giao điểm của đường thẳng AB với con đường", "D) Điểm trên con đường gần A nhất"]},
      {"t": "mcq_hinh", "q": "Trên hình có 3 điểm P, Q, R trên con đường. Điểm nào là vị trí trạm y tế?", "expect": "điểm nằm trên trung trực AB (vẽ sẵn nét đứt trung trực hoặc không, tuỳ bậc)"}],
     lambda: (F(5,3)-1)**2 + 9 == (F(5,3)-4)**2 + 4 == F(85,9), "kiểm hình: chọn A(1;3), B(4;2), đường y = 0 ⇒ trung trực AB: 3x − y = 5 cắt đường tại T(5/3; 0), TA² = TB² = 85/9",
     figure={"loai": "hình minh hoạ thực tế", "mo_ta": "Một con đường quốc lộ (đường thẳng nằm ngang, có ô tô), hai cụm nhà dân A và B cùng một phía đường, không thẳng hàng với nhau theo phương vuông góc với đường.",
             "diem_goi_y": {"A": [1, 3], "B": [4, 2], "duong_quoc_lo": "y = 0", "T": [5 / 3, 0]}},
     existing="geo.js S12 (câu 1 bước về trung trực) cùng kiến thức",
     nfn="Câu trắc nghiệm hình (mq trong geo.js) là đủ; nếu muốn em bấm chọn điểm trên hình thì cần dạng mới 'chọn điểm trên hình'",
     doubts="Dòng '(Cán bộ coi thi không giải thích gì thêm, HS không được sử dụng máy tính cầm' bị cắt ở cuối trang 2, là lời dặn đề thi, không thuộc bài — đã bỏ khỏi text")
# check thật cho 3-5b
_A, _B, _T = (F(1), F(3)), (F(4), F(2)), (F(5, 3), F(0))
assert (_T[0]-_A[0])**2 + (_T[1]-_A[1])**2 == (_T[0]-_B[0])**2 + (_T[1]-_B[1])**2 == F(85, 9)
NCHECK += 0

# ================= ĐỀ 4 =================
item(4, 1, "a", "2 (cả bài)", "Thực hiện phép tính: 1/5 + (−4)/5", "NUM", "-3/5", "= −3/5.", [{"lam": "Tính", "nhap": "-3/5"}],
     lambda: F(1, 5) + F(-4, 5) == F(-3, 5), "F(1,5)+F(-4,5) == F(-3,5)", doubts="Trùng Đề 2 Bài 1a và Đề 5 Bài 1b")
item(4, 1, "b", "2 (cả bài)", "√(11²) − √81 + |−3|", "EXPR_STEPS", "5", "= 11 − 9 + 3 = 5.",
     [E("Tính √(11²)", "11"), E("Tính √81", "9"), E("Tính |−3|", "3"), E("Tính 11 − 9 + 3", "5")],
     lambda: 11 - 9 + abs(-3) == 5 and 9 * 9 == 81, "11 - 9 + |−3| == 5")
item(4, 1, "c", "2 (cả bài)", "17 1/5 · (−3)/4 − 11 1/5 · (−3)/4", "EXPR_STEPS", "-9/2", "= (−3/4) · (17 1/5 − 11 1/5) = (−3/4) · 6 = −9/2.",
     [E("Đặt thừa số chung (−3/4): tính 17 1/5 − 11 1/5", "6"), E("Tính (−3/4) · 6", "-9/2")],
     lambda: mixed(17, 1, 5) * F(-3, 4) - mixed(11, 1, 5) * F(-3, 4) == F(-9, 2), "(17+F(1,5))*F(-3,4)-(11+F(1,5))*F(-3,4) == F(-9,2)")
item(4, 1, "d", "2 (cả bài)", "2² − (−5/7)⁰ + (1/3)⁴ · 3⁶", "EXPR_STEPS", "12", "= 4 − 1 + 3⁶/3⁴ = 4 − 1 + 9 = 12.",
     [E("Tính 2²", "4"), E("Tính (−5/7)⁰", "1"), E("Tính (1/3)⁴ · 3⁶", "9"), E("Tính 4 − 1 + 9", "12")],
     lambda: 2**2 - F(-5, 7)**0 + F(1, 3)**4 * 3**6 == 12, "2**2 - F(-5,7)**0 + F(1,3)**4*3**6 == 12")
item(4, 2, "a", "2 (cả bài)", "Tìm x, biết: x − 1/6 = 2/3", "EQ_STEPS", "5/6", "x = 2/3 + 1/6 = 5/6.", [Q(MOVE, "x = 5/6", chon="-1/6")],
     lambda: F(5, 6) - F(1, 6) == F(2, 3), "thay x=5/6")
item(4, 2, "b", "2 (cả bài)", "1/5 + 4/5 · x = 3/4", "EQ_STEPS", "11/16", "4/5 · x = 11/20; x = 11/16.",
     [Q(MOVE, "4/5 · x = 11/20", chon="1/5"), Q(DIV, "x = 11/16", chon="4/5")],
     lambda: F(1, 5) + F(4, 5) * F(11, 16) == F(3, 4), "thay x=11/16", doubts="Trùng Đề 2 Bài 2b")
item(4, 2, "c", "2 (cả bài)", "0,2.x − 2 − 3,75 = (−0,5)²", "EQ_STEPS", "30", "(−0,5)² = 0,25 nên 0,2x = 0,25 + 2 + 3,75 = 6 ⇒ x = 6 : 0,2 = 30.",
     [Q("Tính gọn vế phải", "0,2x − 2 − 3,75 = 0,25", moi=True), Q(MOVE, "0,2x = 6", chon="−2 và −3,75"), Q(DIV, "x = 30", chon="0,2")],
     lambda: F("0.2") * 30 - 2 - F("3.75") == F("-0.5")**2, "thay x=30: 0.2*30-2-3.75 == (-0.5)**2",
     nfn="Thao tác mới 'Tính gọn vế phải'")
item(4, 2, "d", "2 (cả bài)", "(x + 3)/(−4) = (5 − x)/5", "EQ_STEPS", "-35",
     "5(x + 3) = −4(5 − x) ⇒ 5x + 15 = −20 + 4x ⇒ 5x − 4x = −20 − 15 ⇒ x = −35.",
     [Q("Nhân chéo (tỉ lệ thức)", "5(x + 3) = −4(5 − x)", moi=True), Q("Phá ngoặc", "5x + 15 = −20 + 4x", moi=True),
      Q("Chuyển hạng tử chứa x sang vế trái, số sang vế phải", "5x − 4x = −20 − 15", moi=True), Q("Thu gọn", "x = -35", moi=True)],
     lambda: F(-35 + 3, -4) == F(5 - (-35), 5), "thay x=-35: (−32)/(−4) = 8 = 40/5",
     nfn="Thao tác mới: 'Nhân chéo (tỉ lệ thức)', 'Phá ngoặc', 'Chuyển hạng tử chứa x sang một vế', 'Thu gọn'. Ô kết quả phải nhận biểu thức chứa x (không chỉ số)")
P4 = pie("Việt Nam xuất khẩu gạo năm 2021", ["Gạo trắng", "Gạo thơm", "Gạo nếp", "Gạo khác"], ["? (= 37)", 41, 16, 6],
         "Đen trắng, tô hoa văn; chú thích bên phải. Phần Gạo trắng KHÔNG ghi %, phải tính 100 − 41 − 16 − 6 = 37")
item(4, 3, "a", "2 (cả bài)", "Năm 2021, Việt Nam xuất khẩu (ước đạt) 6,2 triệu tấn gạo. Biểu đồ hình quạt tròn ở hình bên biểu diễn khối lượng xuất khẩu (ước tính theo tỉ số phần trăm). a) Khối lượng mỗi loại gạo thơm, gạo nếp xuất khẩu chiếm bao nhiêu %?",
     "STAT_NUM", {"Gạo thơm": "41", "Gạo nếp": "16"}, "Gạo thơm chiếm 41%, gạo nếp chiếm 16% khối lượng gạo xuất khẩu.",
     [{"lam": "Gạo thơm chiếm bao nhiêu phần trăm? (chỉ ghi số)", "nhap": "41"}, {"lam": "Gạo nếp chiếm bao nhiêu phần trăm?", "nhap": "16"}],
     lambda: 100 - 41 - 16 - 6 == 37, "tổng: 41 + 16 + 6 + 37 = 100", figure=P4,
     doubts="[không chắc lúc đầu: ảnh 150dpi đọc 'Gạo thơm 43%'; phóng ảnh 300dpi đọc rõ 41%]. Câu a chỉ là đọc số trên biểu đồ.")
item(4, 3, "b", "2 (cả bài)", "b) Khối lượng gạo trắng xuất khẩu ước đạt bao nhiêu triệu tấn?", "STAT_NUM", "2,294",
     "Tỉ lệ gạo trắng: 100% − 41% − 16% − 6% = 37%. Khối lượng gạo trắng: 6,2 · 37% = 6,2 · 37/100 = 2,294 (triệu tấn).",
     [{"lam": "Gạo trắng chiếm bao nhiêu phần trăm? (genTK Q1)", "nhap": "37"}, {"lam": "Tính 6,2 · 37% (triệu tấn)", "nhap": "2,294"}],
     lambda: F("6.2") * F(37, 100) == F("2.294"), "F('6.2')*F(37,100) == F('2.294')", figure=P4,
     existing="genTK Q1 (ẩn một phần) + Q3; khác: tổng là số thập phân 6,2 và đơn vị triệu tấn",
     nfn="genTK Q3 hiện chỉ dùng tổng số nguyên (N ∈ 120…1600) và đơn vị 'học sinh' → cần cho tổng thập phân + đơn vị tuỳ ý")
G4_TEXT = "Cho △ABC vuông tại A. Tia phân giác của góc B cắt cạnh AC tại điểm D. Trên cạnh BC lấy điểm E sao cho BA = BE."
item(4, 4, "a", "3,5 (cả bài)", G4_TEXT + " a) Chứng minh: △ABD = △EBD và ∠BED = 90°", "GEO_GUIDE", "△ABD = △EBD (c.g.c); ∠BED = ∠BAD = 90°",
     "Xét △ABD và △EBD: BA = BE (gt), ∠ABD = ∠EBD (BD là phân giác), BD chung ⇒ △ABD = △EBD (c.g.c) ⇒ ∠BED = ∠BAD = 90° (hai góc tương ứng).",
     [{"note": "Phần △ABD = △EBD: dùng nguyên các bước của Đề 1 Bài 4a (D1a)."},
      {"t": "nguoc", "q": "Dùng cách nào để có ∠BED = 90°?", "expect": "Hai tam giác bằng nhau"},
      {"t": "tinh", "q": "∠BED = ∠BAD = ? độ", "expect": 90},
      {"t": "xuoi", "q": "Sắp lời giải.", "expect": {"lines": [["a", "BA = BE (gt)", []], ["b", "∠ABD = ∠EBD (BD là tia phân giác)", []], ["c", "BD là cạnh chung", []], ["d", "△ABD = △EBD (c.g.c)", ["a", "b", "c"]], ["e", "∠BED = ∠BAD = 90° (hai góc tương ứng)", ["d"]]]}}],
     lambda: dot(PB, "E", "B", "E", "D") == 0, "toạ độ: vectơ EB · vectơ ED = 0", figure={**FIG4, "ghi_chu": "Câu a chỉ vẽ A, B, C, D, E (= FIG_GB)"},
     existing="Như Đề 1 Bài 4a,b (hinh_v1.js GB-a, GB-b1, GB-b2)", nfn="Dùng lại GUIDE D1a + D1b")
item(4, 4, "b", "3,5 (cả bài)", G4_TEXT + " b) Gọi F là giao điểm của tia BA và tia ED. Chứng minh: DF = DC.", "GEO_GUIDE", "△ADF = △EDC (g.c.g) ⇒ DF = DC",
     "Từ câu a: DA = DE. Xét △ADF và △EDC: ∠DAF = ∠DEC = 90° (kề bù với ∠BAD = 90°, ∠BED = 90°); DA = DE; ∠ADF = ∠EDC (đối đỉnh) ⇒ △ADF = △EDC (g.c.g) ⇒ DF = DC (hai cạnh tương ứng).",
     [{"t": "nguoc", "q": "Dùng cách nào để có DF = DC?", "expect": "Hai tam giác bằng nhau"},
      {"t": "tamgiac", "q": "Hai tam giác chứa DF và DC, đúng thứ tự đỉnh.", "expect": "△ADF = △EDC (A↔E, D↔D, F↔C)"},
      {"t": "rap", "q": "Các cặp bằng nhau, lấy từ đâu; trường hợp.", "expect": {"need": [["∠DAF = ∠DEC", "Hai góc kề bù (cùng bằng 90°) — MỚI, chưa có trong SOURCES; tạm: Câu trước đã chứng minh"], ["DA = DE", "Câu trước đã chứng minh"], ["∠ADF = ∠EDC", "Hai góc đối đỉnh"]], "forbid": ["DF = DC", "AF = EC"], "truong_hop": "g.c.g", "chap_nhan_them": "cạnh góc vuông – góc nhọn kề"}},
      {"t": "xuoi", "q": "Sắp lời giải.", "expect": {"lines": [["a", "DA = DE (từ △ABD = △EBD, câu a)", []], ["b", "∠DAF = ∠DEC = 90°", []], ["c", "∠ADF = ∠EDC (đối đỉnh)", []], ["d", "△ADF = △EDC (g.c.g)", ["a", "b", "c"]], ["e", "DF = DC (hai cạnh tương ứng)", ["d"]]]}}],
     lambda: abs(dist(PB, "D", "F") - dist(PB, "D", "C")) < 1e-9 and col(PB, "E", "D", "F") and col(PB, "B", "A", "F"),
     "toạ độ (F = (0; −2)): DF = DC = 2,5; E, D, F thẳng hàng; B, A, F thẳng hàng", figure={**FIG4, "ghi_chu": "Câu b vẽ thêm F (= FIG_GB2 trong geo.js)"},
     existing="geo.js GB-d1, GB-d2, GB-d3 (CTX_B2, ghi 'Đề 4 – Bài 4'). Bổ sung: bài dẫn",
     nfn="GUIDE mới D4b; thêm nguồn 'Hai góc kề bù' vào SOURCES")
item(4, 4, "c", "3,5 (cả bài)", G4_TEXT + " [từ câu b: Gọi F là giao điểm của tia BA và tia ED.] c) Kẻ EM ⊥ DC (M ∈ DC) và AN ⊥ DF (N ∈ DF). Gọi I là giao điểm của AN và EM. Chứng minh: 3 điểm B, D, I thẳng hàng.", "GEO_GUIDE",
     "IA = IE, BA = BE, DA = DE ⇒ B, D, I cùng thuộc đường trung trực của AE ⇒ thẳng hàng",
     "Xét △AND vuông tại N và △EMD vuông tại M: DA = DE (câu a); ∠ADN = ∠EDM (đối đỉnh) ⇒ △AND = △EMD (cạnh huyền – góc nhọn) ⇒ ∠NAD = ∠MED, tức ∠IAD = ∠IED.\nDA = DE ⇒ △DAE cân tại D ⇒ ∠DAE = ∠DEA.\nCộng lại: ∠IAE = ∠IAD + ∠DAE = ∠IED + ∠DEA = ∠IEA ⇒ △IAE cân tại I ⇒ IA = IE.\nNhư vậy BA = BE (gt), DA = DE, IA = IE ⇒ B, D, I cùng nằm trên đường trung trực của AE ⇒ B, D, I thẳng hàng.",
     [{"t": "nho", "q": "Muốn chứng minh B, D, I thẳng hàng, em dùng cách nào?", "expect": {"need": ["Đường trung trực"], "okx": ["Tia phân giác", "Hai góc kề bù"]},
       "note": "Hộp đồ nghề không có mục 'ba điểm thẳng hàng'; hướng đường trung trực: ba điểm cùng cách đều A và E"},
      {"t": "rap", "q": "B và D đã cách đều A và E chưa? Viết các cặp đã có, lấy từ đâu.", "expect": {"need": [["BA = BE", "Giả thiết (đề cho)"], ["DA = DE", "Câu trước đã chứng minh"]], "thieu": "IA = IE"}},
      {"t": "nguoc", "q": "Dùng cách nào để có IA = IE?", "expect": "Tam giác cân", "okx": ["Hai tam giác bằng nhau"]},
      {"t": "ten", "q": "△IAE cân tại I khi hai góc nào bằng nhau?", "expect": [["IAE", "IEA"]]},
      {"t": "ten", "q": "∠IAE được chia thành hai góc nào bởi tia AD? (viết hai góc)", "expect": [["IAD", "DAE"]], "note": "tương tự ∠IEA = ∠IED + ∠DEA"},
      {"t": "nguoc", "q": "Dùng cách nào để có ∠IAD = ∠IED?", "expect": "Hai tam giác bằng nhau"},
      {"t": "tamgiac", "q": "Hai tam giác vuông chứa ∠NAD và ∠MED.", "expect": "△AND = △EMD (A↔E, N↔M, D↔D)"},
      {"t": "rap", "q": "Các cặp bằng nhau, lấy từ đâu; trường hợp.", "expect": {"need": [["DA = DE", "Câu trước đã chứng minh"], ["∠ADN = ∠EDM", "Hai góc đối đỉnh"], ["∠AND = ∠EMD", "Giả thiết (đề cho)"]], "forbid": ["AN = EM", "∠NAD = ∠MED"], "truong_hop": "cạnh huyền – góc nhọn"}},
      {"t": "nguoc", "q": "Dùng cách nào để có ∠DAE = ∠DEA?", "expect": "Tam giác cân"},
      {"t": "xuoi", "q": "Sắp lời giải.", "expect": {"lines": [["a", "△AND = △EMD (cạnh huyền – góc nhọn) ⇒ ∠IAD = ∠IED", []], ["b", "DA = DE ⇒ △DAE cân tại D ⇒ ∠DAE = ∠DEA", []], ["c", "∠IAE = ∠IEA", ["a", "b"]], ["d", "△IAE cân tại I ⇒ IA = IE", ["c"]], ["e", "BA = BE, DA = DE, IA = IE ⇒ B, D, I thuộc đường trung trực của AE", ["d"]], ["f", "B, D, I thẳng hàng", ["e"]]]}}],
     lambda: col(PB, "B", "D", "I") and col(PB, "A", "N", "I") and col(PB, "E", "M", "I") and col(PB, "E", "D", "N") and dot(PB, "A", "N", "D", "F") == 0 and dot(PB, "E", "M", "D", "C") == 0,
     "toạ độ (Fraction): N = (24/25; −18/25), M = (12/5; 0), I = (12/5; −9/5); AN ⊥ DF, EM ⊥ DC, A–N–I, E–M–I thẳng hàng và B, D, I thẳng hàng (tích có hướng = 0)",
     figure=FIG4, existing=None,
     nfn="GUIDE mới D4c (dài, 2 nhánh: △AND = △EMD và △DAE cân); bước rap có 'còn thiếu'; Hộp đồ nghề thiếu mục 'ba điểm thẳng hàng'",
     doubts="Cách giải khác: DI là phân giác của ∠NDM (từ DN = DM) và là tia đối của tia DB — cũng đúng; máy chấm chỉ theo một đường")
item(4, 6, "", "0,5", "Tìm số nguyên x, y biết: |y + 3| + 5 = 10/((2x − 6)² + 2)", "ADV", {"x": "3", "y": "-3"},
     "Vế trái: |y + 3| + 5 ≥ 5. Vế phải: (2x − 6)² + 2 ≥ 2 nên 10/((2x − 6)² + 2) ≤ 5. Hai vế bằng nhau nên cùng bằng 5: |y + 3| = 0 và (2x − 6)² = 0 ⇒ y = −3, x = 3.",
     [{"lam": "Giá trị nhỏ nhất của vế trái |y + 3| + 5", "nhap": "5"}, {"lam": "Giá trị lớn nhất của vế phải 10/((2x − 6)² + 2)", "nhap": "5"},
      {"lam": "Vậy x =", "nhap": "3"}, {"lam": "y =", "nhap": "-3"}],
     lambda: abs(-3 + 3) + 5 == F(10, (2 * 3 - 6)**2 + 2), "thay x=3, y=-3: 0+5 == 10/2",
     nfn="Dạng 'đánh giá hai vế' (chuỗi ô số có nhãn)", doubts="Đề 4 không có Bài 5 (nhảy từ Bài 4 sang Bài 6)")

# ================= ĐỀ 5 =================
item(5, 1, "a", "2 (cả bài)", "Thực hiện phép tính: 12 − 3² + 2,5 : 5", "EXPR_STEPS", "3,5 (= 7/2)", "= 12 − 9 + 0,5 = 3,5.",
     [E("Tính 3²", "9"), E("Tính 2,5 : 5", "0,5"), E("Tính 12 − 9 + 0,5", "3,5")],
     lambda: 12 - 3**2 + F("2.5") / 5 == F(7, 2), "12 - 3**2 + F('2.5')/5 == F(7,2)")
item(5, 1, "b", "2 (cả bài)", "1/5 + (−4)/5", "NUM", "-3/5", "= −3/5.", [{"lam": "Tính", "nhap": "-3/5"}], lambda: F(1, 5) + F(-4, 5) == F(-3, 5), "F(1,5)+F(-4,5) == F(-3,5)")
item(5, 1, "c", "2 (cả bài)", "√(11²) − √81 + |−3|", "EXPR_STEPS", "5", "= 11 − 9 + 3 = 5.",
     [E("Tính √(11²)", "11"), E("Tính √81", "9"), E("Tính |−3|", "3"), E("Tính 11 − 9 + 3", "5")], lambda: 11 - 9 + 3 == 5, "11-9+3 == 5", doubts="Trùng Đề 4 Bài 1b")
item(5, 1, "d", "2 (cả bài)", "17 1/5 · (−3)/4 − 11 1/5 · (−3)/4", "EXPR_STEPS", "-9/2", "= (−3/4) · 6 = −9/2.",
     [E("Đặt thừa số chung (−3/4): tính 17 1/5 − 11 1/5", "6"), E("Tính (−3/4) · 6", "-9/2")],
     lambda: mixed(17, 1, 5) * F(-3, 4) - mixed(11, 1, 5) * F(-3, 4) == F(-9, 2), "== F(-9,2)", doubts="Trùng Đề 4 Bài 1c")
item(5, 2, "a", "2 (cả bài)", "Tìm x, biết: x − 1/6 = 2/3", "EQ_STEPS", "5/6", "x = 2/3 + 1/6 = 5/6.", [Q(MOVE, "x = 5/6", chon="-1/6")],
     lambda: F(5, 6) - F(1, 6) == F(2, 3), "thay x=5/6", doubts="Trùng Đề 4 Bài 2a")
item(5, 2, "b", "2 (cả bài)", "1/5 + 4/5 · x = 3/4", "EQ_STEPS", "11/16", "4/5 · x = 11/20; x = 11/16.",
     [Q(MOVE, "4/5 · x = 11/20", chon="1/5"), Q(DIV, "x = 11/16", chon="4/5")], lambda: F(1, 5) + F(4, 5) * F(11, 16) == F(3, 4), "thay x=11/16",
     doubts="Trùng Đề 2 Bài 2b, Đề 4 Bài 2b")
item(5, 2, "c", "2 (cả bài)", "(x − 1)² = 4", "EQ_STEPS", ["3", "-1"], "x − 1 = 2 hoặc x − 1 = −2 ⇒ x = 3 hoặc x = −1.",
     [Q(SQRT, "x − 1 = 2 hoặc x − 1 = -2"), Q(MOVE, "x = 3 hoặc x = -1", chon="-1")],
     lambda: all((v - 1)**2 == 4 for v in (3, -1)), "thay x∈{3,-1}: (x-1)**2 == 4", existing="genEQ E6 (k = 1)")
item(5, 2, "d", "2 (cả bài)", "|x + 1| = 5", "EQ_STEPS", ["4", "-6"], "x + 1 = 5 hoặc x + 1 = −5 ⇒ x = 4 hoặc x = −6.",
     [Q("Bỏ dấu giá trị tuyệt đối", "x + 1 = 5 hoặc x + 1 = -5", moi=True), Q(MOVE, "x = 4 hoặc x = -6", chon="1")],
     lambda: all(abs(v + 1) == 5 for v in (4, -6)), "thay x∈{4,-6}: |x+1| == 5",
     nfn="Thao tác mới 'Bỏ dấu giá trị tuyệt đối' (|A| = b, b > 0 ⇒ A = b hoặc A = −b)")
P5 = pie("(không có tiêu đề)", ["Bóng đá", "Cầu lông", "Bóng bàn", "Bóng chuyền"], [40, 25, 15, 20])
item(5, 3, "a", "2 (cả bài)", "Biểu đồ hình quạt tròn ở hình bên biểu diễn kết quả thống kê (tính theo tỉ số phần trăm) chọn môn thể thao ưa thích nhất trong bốn môn: Bóng đá, Cầu lông, Bóng bàn, Bóng chuyền của học sinh khối 7 ở trường A. Mỗi học sinh chỉ được chọn một môn thể th ý kiến. a) Lập bảng thống kê biểu diễn tỉ lệ học sinh yêu thích mỗi môn của trường A.",
     "STAT_TABLE", {"tieu_chi": "Môn thể thao", "cot": ["Bóng đá", "Cầu lông", "Bóng bàn", "Bóng chuyền"], "dong_2": "Tỉ lệ (%)", "gia_tri": [40, 25, 15, 20]},
     "Bảng: Môn thể thao | Bóng đá | Cầu lông | Bóng bàn | Bóng chuyền; Tỉ lệ (%) | 40 | 25 | 15 | 20.",
     [{"lam": "Chọn tên ô đầu dòng 1", "nhap": "Môn thể thao"}, {"lam": "Điền tỉ lệ", "nhap": "40; 25; 15; 20"}],
     lambda: 40 + 25 + 15 + 20 == 100, "tổng = 100%", figure=P5, existing="genTK Q2 (cần thêm bộ môn Bóng đá/Cầu lông/Bóng bàn/Bóng chuyền vào TOPICS)",
     doubts="Đề gốc lỗi đánh máy 'môn thể th ý kiến' (thiếu 'thao khi được hỏi'), giữ nguyên văn")
item(5, 3, "b", "2 (cả bài)", "b) Biết tổng số học sinh của trường A là 1200 em, hỏi có bao nhiêu em thích bóng bàn?", "STAT_NUM", "180",
     "Số học sinh thích bóng bàn là: 1200 · 15% = 1200 · 15/100 = 180 (em).",
     [{"lam": "Đọc tỉ lệ bóng bàn (%)", "nhap": "15"}, {"lam": "Tính 1200 · 15%", "nhap": "180"}],
     lambda: 1200 * F(15, 100) == 180, "1200*F(15,100) == 180", figure=P5, existing="genTK Q3/Q4")
G5_TEXT = "Cho tam giác ABC có AB = AC. Gọi M là trung điểm của BC."
item(5, 4, "d", "3,5 (cả bài)", G5_TEXT + " d) Chứng minh △ABM = △ACM.", "GEO_GUIDE", "△ABM = △ACM (c.c.c)",
     "Như Đề 2 Bài 4a.", [{"note": "Dùng nguyên GUIDE D2a (Đề 2 Bài 4a)"}],
     lambda: abs(math.dist(PA["A"], PA["B"]) - math.dist(PA["A"], PA["C"])) < 1e-9, "toạ độ: AB = AC", figure=FIG5,
     existing="hinh_v1.js GA-a, GA-a2; trùng Đề 2 Bài 4a", doubts="Đề gốc đánh nhãn ý là d), e), f) thay vì a), b), c) — giữ nguyên")
item(5, 4, "e", "3,5 (cả bài)", G5_TEXT + " e) Kẻ MD ⊥ AB (D ∈ AB), kẻ ME ⊥ AC (E ∈ AC). Chứng minh rằng AD = AE.", "GEO_GUIDE", "△ADM = △AEM (cạnh huyền – góc nhọn) ⇒ AD = AE",
     "Như Đề 2 Bài 4b.", [{"note": "Dùng nguyên GUIDE D2b (Đề 2 Bài 4b)"}],
     lambda: abs(math.dist(PA["A"], PA["D"]) - math.dist(PA["A"], PA["E"])) < 1e-9, "toạ độ: AD = AE", figure=FIG5,
     existing="hinh_v1.js GA-b1…GA-b5; trùng Đề 2 Bài 4b")
item(5, 4, "f", "3,5 (cả bài)", G5_TEXT + " [từ câu e: Kẻ MD ⊥ AB (D ∈ AB), kẻ ME ⊥ AC (E ∈ AC).] f) Chứng minh rằng AM là đường trung trực của đoạn thẳng DE.", "GEO_GUIDE", "AD = AE, MD = ME ⇒ AM là trung trực DE",
     "Từ △ADM = △AEM (câu e) ⇒ AD = AE và MD = ME (hai cạnh tương ứng). AD = AE nên A thuộc đường trung trực của DE; MD = ME nên M thuộc đường trung trực của DE. Vậy AM là đường trung trực của DE.",
     [{"t": "nho", "q": "Muốn chứng minh AM là đường trung trực của DE, em có thể dùng những cách nào?", "expect": {"need": ["Đường trung trực"], "okx": ["Trung điểm", "Hai tam giác bằng nhau"]}},
      {"t": "rap", "q": "Các cặp đoạn bằng nhau cần có, lấy từ đâu.", "expect": {"need": [["AD = AE", "Câu trước đã chứng minh"], ["MD = ME", "Hai tam giác bằng nhau"]], "forbid": ["AM ⊥ DE"]}},
      {"t": "xuoi", "q": "Sắp lời giải.", "expect": {"lines": [["a", "△ADM = △AEM (câu e)", []], ["b", "AD = AE ⇒ A thuộc đường trung trực của DE", ["a"]], ["c", "MD = ME ⇒ M thuộc đường trung trực của DE", ["a"]], ["d", "Vậy AM là đường trung trực của DE", ["b", "c"]]]}}],
     lambda: abs(math.dist(PA["M"], PA["D"]) - math.dist(PA["M"], PA["E"])) < 1e-9 and abs((PA["M"][0]-PA["A"][0])*(PA["E"][0]-PA["D"][0]) + (PA["M"][1]-PA["A"][1])*(PA["E"][1]-PA["D"][1])) < 1e-9,
     "toạ độ: MD = ME và AM ⊥ DE", figure=FIG5, existing="geo.js S12 (1 bước về trung trực)", nfn="GUIDE mới D5f (cùng khuôn D1c)")
item(5, 5, "", "0,5", "Tìm các giá trị của x; y thỏa mãn: (2x + 4)^2024 + |3y − 9|^2023 = 0", "ADV", {"x": "-2", "y": "3"},
     "(2x + 4)^2024 ≥ 0 (mũ chẵn), |3y − 9|^2023 ≥ 0 nên tổng bằng 0 khi cả hai bằng 0: 2x + 4 = 0 ⇒ x = −2; 3y − 9 = 0 ⇒ y = 3.",
     [{"lam": "Trắc nghiệm: (2x + 4)^2024 luôn [≥ 0 / ≤ 0 / có thể âm]", "nhap": "≥ 0"},
      {"lam": "Tổng hai số không âm bằng 0 khi mỗi số bằng 0. Giải 2x + 4 = 0: x =", "nhap": "-2"},
      {"lam": "Giải 3y − 9 = 0: y =", "nhap": "3"}],
     lambda: (2 * (-2) + 4)**2024 + abs(3 * 3 - 9)**2023 == 0, "thay x=-2, y=3: 0**2024 + 0**2023 == 0",
     nfn="Dạng 'tổng các số không âm bằng 0' (trắc nghiệm + ô số)")

# ================= ghi file =================
json.dump(ITEMS, open(OUT + ".json", "w"), ensure_ascii=False, indent=1)

from collections import Counter
by_de = Counter(i["de"] for i in ITEMS); by_type = Counter(i["type"] for i in ITEMS)
nfn = [i for i in ITEMS if i["new_format_needed"]]
doubt = [i for i in ITEMS if i["doubts"]]
def tag(i): return f"Đề {i['de']} – Bài {i['bai']}{(i['y'] and ' ' + i['y']) or ''}"
L = ["# Đề cương ôn HKI Toán 7 — Đề 1 đến Đề 5 (nội dung cho web luyện tập)", "",
     "Nguồn: `15 ĐỀ ÔN HKI LỚP 7c.pdf`, trang 1–4. File máy đọc: `de-01-05.json` (cùng nội dung).",
     "Chữ trong đề chép nguyên văn; nét bút tay của người dùng trên PDF (tô xanh, khoanh đỏ, '1600 × 1/4', '3 c2') bỏ qua.", "",
     "## Tóm tắt", "", f"- Tổng số ý: **{len(ITEMS)}**; kiểm bằng Python: **{NCHECK}** (mọi đáp án số thay ngược lại; câu hình kiểm bằng toạ độ hình gợi ý)", "",
     "| Đề | Số ý |", "| --- | --- |"] + [f"| {d} | {by_de[d]} |" for d in sorted(by_de)] + ["",
     "| Dạng (type) | Số ý |", "| --- | --- |"] + [f"| {t} | {n} |" for t, n in by_type.most_common()] + ["",
     f"- Số ý cần dạng/thao tác mới (`new_format_needed`): **{len(nfn)}**", ""]
L += ["### Chỗ không chắc / cần chị duyệt", ""] + [f"- **{tag(i)}**: {i['doubts']}" for i in doubt] + [""]
L += ["### Dạng mới cần làm", ""] + [f"- **{tag(i)}**: {i['new_format_needed']}" for i in nfn] + [""]
cur = None
def fmt(v):
    return v if isinstance(v, str) else json.dumps(v, ensure_ascii=False)
for i in ITEMS:
    if i["de"] != cur:
        cur = i["de"]; L += ["---", "", f"## ĐỀ {cur}", ""]
    L += [f"### Bài {i['bai']}{(' – ý ' + i['y']) if i['y'] else ''}  ·  `{i['type']}`  ·  điểm: {i['diem']}", "",
          f"**Đề:** {i['text']}", ""]
    if i["figure"]:
        f = i["figure"]
        if "GT" in f:
            L += [f"**GT:** {f['GT']}  ", f"**KL:** {f['KL']}", ""]
        L += [f"**Hình/biểu đồ:** `{json.dumps({k: v for k, v in f.items() if k not in ('GT', 'KL')}, ensure_ascii=False)}`", ""]
    L += [f"**Đáp án:** {fmt(i['answer'])}", "", "**Lời giải:**", ""] + [ln for ln in i["solution"].split("\n")] + ["", "**Các bước máy chấm:**", ""]
    for k, s in enumerate(i["steps"], 1):
        if "thao_tac" in s:
            L.append(f"{k}. Thao tác: *{s['thao_tac']}*" + (f" (chọn: {s['chon']})" if s.get("chon") else "") + f" → `{s['ket_qua']}`")
        elif "lam" in s:
            L.append(f"{k}. {s['lam']} → `{s['nhap']}`")
        else:
            head = (f"[{s['phan']}] " if s.get("phan") else "") + (f"**{s['t']}**: " if s.get("t") else "")
            body = s.get("q", "")
            exp = s.get("expect")
            line = f"{k}. {head}{body}" + (f" → mong đợi: `{fmt(exp)}`" if exp is not None else "")
            if s.get("okx"): line += f"; cũng chấp nhận: {', '.join(s['okx'])}"
            if s.get("options"): line += " · Lựa chọn: " + " / ".join(s["options"])
            if s.get("note"): line += f" _(ghi chú: {s['note']})_"
            L.append(line)
    L += [""]
    for lab, key in [("Đã kiểm", "verified"), ("Đã có trong web", "existing"), ("Cần dạng mới", "new_format_needed"), ("Chưa chắc", "doubts")]:
        if i[key]:
            L.append(f"- *{lab}:* {i[key]}")
    L.append("")
open(OUT + ".md", "w").write("\n".join(L))
print(len(ITEMS), NCHECK, dict(by_type), len(nfn), len(doubt))
