"""Kiểm đáp án ngân hàng đề Toán 9 bằng sympy và ghi kết quả vào trường "verified".

Chạy:  python3 toan9/bank/verify.py                  # mọi toan9/bank/de-*.json và sample/*.json, ghi lại file
       python3 toan9/bank/verify.py de-03.json       # chỉ file nêu tên
       python3 toan9/bank/verify.py --dry-run ...    # chỉ in, không ghi file
       python3 toan9/bank/verify.py --self-test      # tự thử bộ kiểm trên vài ví dụ đúng/sai cài sẵn
Cần: pip install --break-system-packages sympy

Cách kiểm theo type (quy ước ghi answer / expr_goc: xem AGENT_PROMPT.md):
  EXPR, EXPR_STEPS  so answer với expr_goc tại 5 giá trị của biến thoả dieu_kien (tính đúng, không làm tròn).
                    Với EXPR_STEPS còn so ans của bước cuối với answer (chỉ ghi chú, không đánh trượt).
  NUM               expr_goc là biểu thức số → tính ra, so với answer;
                    expr_goc là phương trình ("lhs = rhs") → giải trên miền dieu_kien, so tập nghiệm với answer
                    và thay từng nghiệm vào phương trình.
  INEQ, COND        expr_goc là điều kiện/bất phương trình → giải trên miền dieu_kien, so tập nghiệm với answer
                    (giải không được thì thay thử dày đặc). COND mà expr_goc là biểu thức (không có dấu so sánh)
                    nghĩa là "tìm x nguyên để biểu thức nhận giá trị nguyên": dò mọi số nguyên trong miền.
  SYS, WORD_SYS     thay nghiệm vào từng phương trình của hệ, kiểm hệ có đúng một nghiệm đó,
                    nghiệm thoả dieu_kien (bài lập hệ: đối chiếu điều kiện của ẩn).
  TRIG_REAL, GEO_NUM  tính expr_goc, so với answer; answer làm tròn thì chấp nhận làm tròn thường/lên/xuống
                    đúng số chữ số của answer. answer chứa chữ (ví dụ R) thì so như EXPR.
  ADV               answer "GTNN = v khi x = a": thay điểm rơi, rồi tìm GTNN/GTLN thật trên miền (sympy, hoặc
                    thử nhiều điểm nếu nhiều biến) để chắc không có giá trị nhỏ/lớn hơn.
  GEO_GUIDE         không kiểm bằng máy (bài chứng minh): ok = null, giáo viên duyệt.
Thoát mã 1 nếu có ý bị máy kiểm SAI.
"""

import datetime
import json
import math
import random
import re
import sys
from pathlib import Path

import sympy as sp
from sympy.parsing.sympy_parser import (convert_xor, implicit_multiplication_application, parse_expr,
                                        rationalize, standard_transformations)

BANK = Path(__file__).resolve().parent
TRANS = standard_transformations + (implicit_multiplication_application, convert_xor, rationalize)
LOCAL = {c: sp.Symbol(c) for c in 'EINOQS'}  # tên điểm/hình hay gặp, đừng để sympy hiểu là hằng số
KHONG_PHAI_CHU_VN = set('√−–≥≤≠·×²³π°≈∈∉∅ℝℤℕ ')
X_THU = [4, 1, 16, 25, 2, sp.Rational(1, 4), 36, 3, 49, sp.Rational(9, 4), 7, 100, 5, sp.Rational(1, 9), 64,
         81, 10, 121, 11, 13, 0, -1, -2, sp.Rational(-1, 2), -3, sp.Rational(1, 2), -5, sp.Rational(5, 2)]


class KhongDoc(ValueError):
    """Không đọc được chuỗi thành biểu thức/điều kiện."""


# ------------------------------------------------------------ đọc chuỗi
def chuan(s):
    s = str(s).replace(' ', ' ').replace('−', '-').replace('–', '-')
    s = s.replace('≥', '>=').replace('≤', '<=').replace('≠', '!=').replace('·', '*').replace('×', '*')
    s = s.replace('²', '**2').replace('³', '**3').replace('π', 'pi')
    s = re.sub(r'√\s*\(', 'sqrt(', s)
    s = re.sub(r'√\s*(\d+(?:[.,]\d+)?|[a-zA-Z]\w*)', r'sqrt(\1)', s)
    s = re.sub(r'(?<=\d),(?=\d)', '.', s)  # dấu phẩy thập phân
    return s.strip()


def bo_ghi_chu(s):
    """Bỏ phần trong ngoặc là lời (có chữ tiếng Việt hoặc dấu ':'): '300 (tổ I: 300 sản phẩm)' → '300'."""
    def la_loi(m):
        t = m.group(0)
        return ':' in t or any(ord(c) > 127 and c not in KHONG_PHAI_CHU_VN for c in t)
    prev = None
    while prev != s:
        prev = s
        s = re.sub(r'\([^()]*\)', lambda m: '' if la_loi(m) else m.group(0), s)
    return s.strip()


def bt(s):
    """Chuỗi → biểu thức sympy."""
    t = chuan(s)
    t = re.sub(r'(\d+(?:\.\d+)?)\s*°', r'(\1*pi/180)', t)
    t = t.replace(':', '/')
    try:
        return parse_expr(t, local_dict=dict(LOCAL), transformations=TRANS, evaluate=True)
    except Exception as e:  # noqa: BLE001 — parse_expr ném đủ loại lỗi
        raise KhongDoc(f'không đọc được biểu thức "{s}": {type(e).__name__}') from e


OPS = {'<=': sp.Le, '>=': sp.Ge, '!=': sp.Ne, '==': sp.Eq, '=': sp.Eq, '<': sp.Lt, '>': sp.Gt}
RE_OP = re.compile(r'(<=|>=|!=|==|<|>|=)')


def tach(s, seps=(';',)):
    """Tách ở cấp ngoài cùng (không tách trong ngoặc)."""
    out, cur, sau = [], '', 0
    i = 0
    while i < len(s):
        c = s[i]
        sau += c in '([{'
        sau -= c in ')]}'
        hit = next((p for p in seps if sau == 0 and s.startswith(p, i)), None)
        if hit:
            out.append(cur)
            cur = ''
            i += len(hit)
            continue
        cur += c
        i += 1
    out.append(cur)
    return [t.strip() for t in out if t.strip()]


def quan_he(s):
    """'0 < x <= 9' → [0 < x, x <= 9]; 'x + y = 800' → [Eq(x + y, 800)]. Chuỗi không có dấu so sánh → []."""
    t = chuan(s)
    if re.match(r'^\s*(Eq|Ne|Lt|Le|Gt|Ge)\(', t):
        r = bt(t)
        return [r]
    parts = RE_OP.split(t)
    if len(parts) == 1:
        return []
    exprs, ops = parts[0::2], parts[1::2]
    if any(not p.strip() for p in exprs):
        raise KhongDoc(f'không đọc được điều kiện "{s}"')
    vals = [bt(p) for p in exprs]
    return [OPS[o](vals[i], vals[i + 1], evaluate=False) for i, o in enumerate(ops)]


def he(s):
    """expr_goc dạng danh sách: '[Eq(..), Eq(..)]' hoặc 'a = b; c = d' → list quan hệ."""
    t = chuan(s)
    if t.startswith('['):
        return list(bt(t))
    out = []
    for p in tach(t, (';',)):
        out += quan_he(p)
    return out


RE_NGUYEN = re.compile(r'((?:[a-zA-Z]\s*,\s*)*[a-zA-Z])\s*(?:là\s*(?:các\s*)?số\s*)?'
                       r'(nguyên dương|nguyên âm|nguyên|tự nhiên|∈\s*ℕ\*|∈\s*N\*|∈\s*ℕ|∈\s*N|∈\s*ℤ|∈\s*Z)')


class DieuKien:
    """dieu_kien: các quan hệ + biến nguyên."""

    def __init__(self, s):
        self.raw = s or ''
        self.rels, self.nguyen = [], set()
        t = self.raw
        for m in RE_NGUYEN.finditer(t):
            names = [n.strip() for n in m.group(1).split(',')]
            kieu = m.group(2)
            for n in names:
                v = sp.Symbol(n)
                self.nguyen.add(v)
                if kieu in ('nguyên dương',) or '*' in kieu:
                    self.rels.append(sp.Gt(v, 0))
                elif kieu in ('tự nhiên',) or kieu.replace(' ', '') in ('∈ℕ', '∈N'):
                    self.rels.append(sp.Ge(v, 0))
                elif kieu == 'nguyên âm':
                    self.rels.append(sp.Lt(v, 0))
        t = RE_NGUYEN.sub('', t)
        for p in tach(chuan(t), (';', ', ', ' và ')):
            if p.strip(' ,'):
                self.rels += quan_he(p.strip(' ,'))
        self.syms = set().union(*[r.free_symbols for r in self.rels]) | self.nguyen

    def thoa(self, subs):
        for v in self.nguyen:
            if v in subs and not sp.sympify(subs[v]).is_integer:
                return False
        for r in self.rels:
            if not r.free_symbols <= set(subs):
                continue
            val = r.subs(subs)
            if val not in (sp.true, True):
                if val in (sp.false, False):
                    return False
                try:
                    if not bool(val.simplify()):
                        return False
                except TypeError:
                    return False
        return True

    def mien(self, v):
        """Miền thực của biến v theo các quan hệ chỉ chứa v."""
        D = sp.S.Reals
        for r in self.rels:
            if r.free_symbols == {v}:
                D = D.intersect(sp.solveset(r, v, sp.S.Reals))
        return D


def so(s):
    """'3,7 m' → (Rational(37,10), 1); '5/2' → (5/2, None); '2sqrt(3)' → (2*sqrt(3), None). Không phải số → None."""
    t = bo_ghi_chu(str(s)).replace('≈', '').strip()
    t = re.sub(r'^[A-Za-z]\w*\s*=\s*', '', t)
    if re.fullmatch(r'[−-]?\d{1,3}( \d{3})+(,\d+)?\s*\D*', t):  # 56 325 000
        t = re.sub(r'(?<=\d) (?=\d{3})', '', t)
    m = re.fullmatch(r'([−-]?\d+)(?:,(\d+))?\s*(?:[^\d\s(+*/^=<>][^\d=<>]*)?', t.strip())
    if m:  # số thập phân/nguyên kèm đơn vị
        dec = m.group(2)
        val = sp.Rational(m.group(1).replace('−', '-') + ('.' + dec if dec else ''))
        return val, (len(dec) if dec else 0)
    t = re.sub(r'\s*(°|%|cm²|m²|cm|dm|km|m|đồng|người|sản phẩm)\s*$', '', t)
    try:
        e = bt(t)
    except KhongDoc:
        return None
    if e.free_symbols or not e.is_number:
        return None
    return sp.nsimplify(e) if e.has(sp.Float) else e, None


def cac_so(s):
    """'x = 2; x = −3' / '2 hoặc −3' → [2, −3]; 'vô nghiệm' → []."""
    t = bo_ghi_chu(str(s))
    if re.search(r'vô nghiệm|không có|∅', t, re.I):
        return []
    out = []
    for p in tach(t, (';', ' hoặc ')):
        v = so(p)
        if v is None:
            raise KhongDoc(f'không đọc được số "{p}" trong đáp án')
        out.append(v)
    return out


def gan(s):
    """'x = 300; y = 500 (tổ I: …)' → {x: 300, y: 500}; 'a = b = 1/2' → {a: 1/2, b: 1/2}."""
    out = {}
    for p in tach(bo_ghi_chu(str(s)), (';', ', ', ' và ')):
        parts = [q.strip() for q in chuan(p).split('=')]
        if len(parts) < 2:
            continue
        val = bt(parts[-1])
        for n in parts[:-1]:
            if not re.fullmatch(r'[A-Za-z]\w*', n):
                raise KhongDoc(f'không đọc được "{p}"')
            out[sp.Symbol(n)] = val
    return out


def tap_dap_an(s, v):
    """Đáp án dạng tập nghiệm của một biến → sympy Set."""
    t = bo_ghi_chu(str(s)).strip().rstrip('.')
    if re.search(r'vô nghiệm|không có|∅', t, re.I):
        return sp.S.EmptySet
    if re.search(r'mọi|∈\s*ℝ|∈\s*R\b', t):
        return sp.S.Reals
    m = re.search(r'\{(.*)\}', t)
    if m:
        body = m.group(1)
        items = tach(body, (';',)) if ';' in body else tach(body, (', ',))
        return sp.FiniteSet(*[bt(chuan(i)) for i in items])
    if re.fullmatch(r'(\s*[A-Za-z]\w*\s*=\s*[^;<>!]+;?)+', chuan(t).replace('hoặc', ';')):
        vals = cac_so(t)
        return sp.FiniteSet(*[a for a, _ in vals])
    U = sp.S.EmptySet
    for nhanh in tach(t, (' hoặc ',)):
        S = sp.S.Reals
        for p in tach(chuan(nhanh), (';', ', ', ' và ')):
            for r in quan_he(p):
                if r.free_symbols - {v}:
                    raise KhongDoc(f'đáp án có biến lạ: "{p}"')
                S = S.intersect(sp.solveset(r, v, sp.S.Reals))
        U = U.union(S)
    return U


# ------------------------------------------------------------ so sánh
def bang(a, b):
    try:
        d = sp.simplify(a - b)
        if d == 0:
            return True
        n = sp.N(a - b, 30)
        return n.is_number and abs(n) < sp.Float('1e-20')
    except (TypeError, ValueError):
        return False


def huu_han(e):
    return e.is_finite is not False and not e.has(sp.zoo, sp.nan, sp.oo, -sp.oo) and e.is_real is not False


def lam_tron_khop(val, ans, dec):
    """ans (dec chữ số thập phân) có phải là val làm tròn thường/lên/xuống không."""
    q = sp.N(val, 40) * 10 ** dec
    cands = {int(sp.floor(q)), int(sp.ceiling(q)), int(sp.floor(q + sp.Rational(1, 2)))}
    return ans * 10 ** dec in cands


def diem_thu(syms, dk, can=5, them=()):
    """Chọn tối đa `can` bộ giá trị thoả dk và làm mọi biểu thức trong `them` xác định."""
    syms = sorted(syms, key=str)
    out = []
    for i in range(len(X_THU) * 2):
        subs = {s: X_THU[(i + 3 * k) % len(X_THU)] for k, s in enumerate(syms)}
        if i >= len(X_THU):
            subs = {s: X_THU[(i * (k + 2)) % len(X_THU)] for k, s in enumerate(syms)}
        if subs in out or not dk.thoa(subs):
            continue
        if all(huu_han(sp.simplify(e.subs(subs))) for e in them):
            out.append(subs)
        if len(out) >= can:
            break
    return out


def bo_ten(s):
    """'B = 3/(sqrt(x)+3)' → '3/(sqrt(x)+3)'."""
    t = str(s)
    m = re.match(r'^\s*[A-Za-z]\w*\s*=\s*(.+)$', t)
    return m.group(1) if m and '=' not in m.group(1) else t


def so_bieu_thuc(goc, dap, dk):
    syms = goc.free_symbols | dap.free_symbols
    pts = diem_thu(syms, dk, 5, (goc, dap))
    if len(pts) < 5:
        return False, f'chỉ tìm được {len(pts)} điểm thoả điều kiện để thử (cần 5)'
    for p in pts:
        if not bang(goc.subs(p), dap.subs(p)):
            return False, f'lệch tại {fmt(p)}: gốc = {sp.nsimplify(goc.subs(p))}, đáp án = {sp.nsimplify(dap.subs(p))}'
    return True, 'khớp tại 5 điểm ' + '; '.join(fmt(p) for p in pts)


def fmt(p):
    return ', '.join(f'{k}={v}' for k, v in p.items())


# ------------------------------------------------------------ kiểm theo type
def k_expr(x, dk):
    goc = bt(x['expr_goc'])
    dap = bt(bo_ten(x['answer']))
    ok, detail = so_bieu_thuc(goc, dap, dk)
    if ok and x['type'] == 'EXPR_STEPS' and x.get('steps'):
        try:
            cuoi = bt(bo_ten(x['steps'][-1]['ans']))
            ok2, _ = so_bieu_thuc(cuoi, dap, dk)
            detail += '; bước cuối ' + ('khớp đáp án' if ok2 else 'KHÁC đáp án (xem lại bước cuối)')
        except KhongDoc:
            detail += '; bước cuối không phải biểu thức, bỏ qua'
    return ok, 'sympy: so answer với expr_goc tại 5 giá trị thoả dieu_kien', detail


def k_so_mot(val, ans_s, cho_lam_tron):
    a = so(ans_s)
    if a is None:
        raise KhongDoc(f'không đọc được số "{ans_s}"')
    ans, dec = a
    if bang(val, ans):
        return True, f'{sp.nsimplify(val) if not val.has(sp.Float) else val} = {ans}'
    if dec is not None and cho_lam_tron and lam_tron_khop(val, ans, dec):
        return True, f'giá trị đúng ≈ {sp.N(val, 8)}, đáp án {ans_s.strip()} là làm tròn đúng {dec} chữ số thập phân'
    return False, f'giá trị đúng = {sp.N(val, 10)}, đáp án ghi {ans_s.strip()}'


def k_num(x, dk):
    goc_s = x.get('expr_goc')
    if not goc_s:
        return None, 'không kiểm: thiếu expr_goc', 'thêm expr_goc để máy kiểm'
    rels = he(goc_s)
    lam_tron = 'làm tròn' in x['text'].lower() or '≈' in x['answer'] or x['type'] in ('TRIG_REAL',)
    if not rels:
        parts = tach(chuan(goc_s), (';',))
        anss = tach(bo_ghi_chu(x['answer']), (';',))
        if len(parts) != len(anss):
            return False, 'sympy: tính expr_goc, so với answer', f'expr_goc có {len(parts)} giá trị, answer có {len(anss)}'
        out = []
        for p, a in zip(parts, anss):
            val = sp.simplify(bt(p))
            if val.free_symbols:
                dap = bt(bo_ten(a))
                ok, d = so_bieu_thuc(val, dap, dk)
            else:
                ok, d = k_so_mot(val, a, lam_tron)
            if not ok:
                return False, 'sympy: tính expr_goc, so với answer', d
            out.append(d)
        return True, 'sympy: tính expr_goc, so với answer', '; '.join(out)
    syms = set().union(*[r.free_symbols for r in rels])
    if len(syms) != 1:
        return k_sys(x, dk)
    v = syms.pop()
    D = dk.mien(v)
    S = D
    for r in rels:
        S = S.intersect(sp.solveset(r, v, D))
    want = sp.FiniteSet(*[a for a, _ in cac_so(x['answer'])])
    for a in want:
        for r in rels:
            if not dk.thoa({v: a}):
                return False, 'sympy: giải phương trình + thay nghiệm', f'{v} = {a} không thoả điều kiện {dk.raw}'
            val = r.subs(v, a)
            if not (val is sp.true or bang(r.lhs.subs(v, a), r.rhs.subs(v, a))):
                return False, 'sympy: giải phương trình + thay nghiệm', f'thay {v} = {a} vào {r} không đúng'
    if dk.nguyen:
        S = sp.FiniteSet(*[s for s in S if s.is_integer]) if S.is_FiniteSet else S
    if not S.is_FiniteSet:
        return None, 'sympy: thay nghiệm', f'đã thay đúng; sympy không liệt kê được tập nghiệm ({S})'
    if sp.simplify(S.symmetric_difference(want)) != sp.S.EmptySet and set(map(sp.nsimplify, S)) != set(want):
        return False, 'sympy: giải phương trình + thay nghiệm', f'tập nghiệm đúng {S}, đáp án ghi {want}'
    return True, 'sympy: giải phương trình + thay nghiệm', f'tập nghiệm {S if S else "∅"}; thay từng nghiệm đều đúng'


def k_sys(x, dk):
    how = 'sympy: thay nghiệm vào hệ + giải hệ'
    if not x.get('expr_goc'):
        return None, 'không kiểm: thiếu expr_goc', 'thêm expr_goc (các phương trình của hệ, ngăn cách bằng ";")'
    rels = he(x['expr_goc'])
    vars_ = sorted(set().union(*[r.free_symbols for r in rels]), key=str)
    sol = gan(x['answer'])
    thieu = [v for v in vars_ if v not in sol]
    if thieu:
        return False, how, f'answer thiếu giá trị của {", ".join(map(str, thieu))} (ghi dạng "x = …; y = …")'
    for r in rels:
        if not bang(r.lhs.subs(sol), r.rhs.subs(sol)):
            return False, how, f'thay {fmt(sol)} vào {r} không đúng'
    eqs = [sp.Eq(r.lhs, r.rhs) for r in rels if isinstance(r, sp.Equality)]
    sols = sp.solve(eqs, vars_, dict=True)
    if len(sols) != 1 or any(not bang(sols[0].get(v, v), sol[v]) for v in vars_):
        return False, how, f'hệ có nghiệm {sols}, đáp án ghi {fmt(sol)}'
    if not dk.thoa(sol):
        return False, how, f'nghiệm {fmt(sol)} không thoả điều kiện "{dk.raw}"'
    return True, how, f'nghiệm duy nhất {fmt(sol)}' + (f', thoả điều kiện {dk.raw}' if dk.raw else '')


def k_cond(x, dk):
    if not x.get('expr_goc'):
        return None, 'không kiểm: thiếu expr_goc', 'thêm expr_goc (điều kiện/bất phương trình)'
    rels = he(x['expr_goc'])
    if not rels:
        return k_nguyen(x, dk)
    syms = set().union(*[r.free_symbols for r in rels]) | dk.syms
    if len(syms) != 1:
        return None, 'không kiểm: nhiều biến', f'biến {syms}'
    v = syms.pop()
    want = tap_dap_an(x['answer'], v)
    if v in dk.nguyen:
        return k_dem_nguyen(rels, v, dk, want)
    D = dk.mien(v)
    how = 'sympy: giải trên miền dieu_kien, so tập nghiệm với answer'
    try:
        S = D
        for r in rels:
            S = S.intersect(sp.solveset(r, v, D))
        if S.has(sp.ConditionSet):
            raise NotImplementedError
        if sp.simplify(S.symmetric_difference(want)) == sp.S.EmptySet or S == want:
            return True, how, f'tập nghiệm {S}'
        return False, how, f'tập nghiệm đúng {S}, đáp án ghi {want}'
    except (NotImplementedError, TypeError, ValueError):
        return k_thu_day(rels, v, dk, want)


def k_thu_day(rels, v, dk, want):
    how = 'sympy: thay thử dày đặc (không giải được dạng đóng)'
    pts = set()
    for k in range(-400, 4001):
        pts.add(sp.Rational(k, 4))
    for b in want.boundary if want != sp.S.EmptySet else []:
        if b.is_finite:
            for d in (0, sp.Rational(1, 1000), -sp.Rational(1, 1000)):
                pts.add(b + d)
    sai = []
    for p in sorted(pts):
        if not dk.thoa({v: p}):
            continue
        dung = all(bool(r.subs(v, p).simplify()) for r in rels)
        if dung != bool(want.contains(p)):
            sai.append(p)
            if len(sai) > 3:
                break
    if sai:
        return False, how, f'lệch tại {v} = {", ".join(map(str, sai))}'
    return True, how, 'khớp tại mọi điểm thử trong [-100; 1000] bước 0,25 và quanh mút'


def k_dem_nguyen(rels, v, dk, want):
    how = 'sympy: dò mọi số nguyên trong [-1000; 10000] thoả dieu_kien'
    dung = set()
    for n in range(-1000, 10001):
        n = sp.Integer(n)
        if dk.thoa({v: n}) and all(bool(r.subs(v, n).simplify()) for r in rels):
            dung.add(n)
    if not want.is_FiniteSet or set(want) != dung:
        return False, how, f'số nguyên thoả: {sorted(dung)[:20]}, đáp án ghi {want}'
    return True, how, f'đúng tập {sorted(dung)}'


def k_nguyen(x, dk):
    """COND, expr_goc là biểu thức: tìm x nguyên để biểu thức nguyên."""
    e = bt(x['expr_goc'])
    syms = e.free_symbols
    if len(syms) != 1:
        return None, 'không kiểm: nhiều biến', str(syms)
    v = syms.pop()
    want = tap_dap_an(x['answer'], v)
    f = sp.lambdify(v, e, 'math')
    dung = set()
    for n in range(-1000, 10001):
        try:
            g = f(n)
        except (ValueError, ZeroDivisionError, OverflowError):
            continue
        if isinstance(g, complex) or not math.isfinite(g) or abs(g - round(g)) > 1e-7:
            continue
        n = sp.Integer(n)
        if dk.thoa({v: n}):
            val = sp.simplify(e.subs(v, n))
            if val.is_integer:
                dung.add(n)
    how = 'sympy: dò mọi số nguyên trong [-1000; 10000] thoả dieu_kien, giữ số làm biểu thức nguyên'
    if not want.is_FiniteSet or set(want) != dung:
        return False, how, f'số nguyên thoả: {sorted(dung)}, đáp án ghi {want}'
    return True, how, f'đúng tập {sorted(dung)}'


RE_CUC_TRI = re.compile(r'(GTNN|GTLN|min|max)\b[^=]*?(?:=|là)\s*(.+?)\s*(?:,\s*)?(?:đạt được\s+)?(?:khi|tại)\s+(.+)$', re.I)


def k_adv(x, dk):
    m = RE_CUC_TRI.search(bo_ghi_chu(x['answer']))
    if not m or not x.get('expr_goc'):
        return None, 'không kiểm bằng máy', ('answer không theo dạng "GTNN = v khi x = a"' if not m
                                            else 'thiếu expr_goc') + ' — giáo viên duyệt'
    nho = m.group(1).lower() in ('gtnn', 'min')
    v_ans = so(m.group(2))
    if v_ans is None:
        raise KhongDoc(f'không đọc được giá trị "{m.group(2)}"')
    v_ans = v_ans[0]
    roi = gan(m.group(3))
    f = bt(x['expr_goc'])
    syms = sorted(f.free_symbols | dk.syms, key=str)
    how = 'sympy: thay điểm rơi + tìm cực trị trên miền'
    if set(syms) - set(roi):
        return False, how, f'điểm rơi thiếu {set(syms) - set(roi)}'
    if not dk.thoa(roi):
        return False, how, f'điểm rơi {fmt(roi)} không thoả điều kiện {dk.raw}'
    if not bang(f.subs(roi), v_ans):
        return False, how, f'tại {fmt(roi)} biểu thức = {sp.simplify(f.subs(roi))}, không phải {v_ans}'
    if len(syms) == 1:
        v = syms[0]
        try:
            thuc = (sp.minimum if nho else sp.maximum)(f, v, dk.mien(v))
            if bang(thuc, v_ans):
                return True, how, f'{"GTNN" if nho else "GTLN"} trên miền = {thuc}, đạt tại {fmt(roi)}'
            return False, how, f'{"GTNN" if nho else "GTLN"} thật trên miền = {thuc}, đáp án ghi {v_ans}'
        except (NotImplementedError, ValueError, TypeError):
            pass
    # nhiều biến (hoặc sympy chịu): thử nhiều điểm thoả điều kiện
    eqs = [r for r in dk.rels if isinstance(r, sp.Equality)]
    tu_do, rang = list(syms), {}
    if eqs:
        bien_rang = sorted(eqs[0].free_symbols, key=str)[-1]
        nghiem = sp.solve(sp.Eq(eqs[0].lhs, eqs[0].rhs), bien_rang)
        if len(eqs) > 1 or len(nghiem) != 1:
            return None, how, 'điểm rơi đúng; ràng buộc phức tạp, chưa thử được cực trị — giáo viên duyệt'
        rang[bien_rang] = nghiem[0]
        tu_do.remove(bien_rang)
    rnd = random.Random(0)
    fl = sp.lambdify(syms, f, 'math')
    rang_f = {k: sp.lambdify(tu_do, e, 'math') for k, e in rang.items()}
    dk_f = [(sp.lambdify(syms, r.lhs - r.rhs, 'math'), type(r)) for r in dk.rels if not isinstance(r, sp.Equality)]
    tot = {sp.StrictGreaterThan: lambda d: d > 0, sp.GreaterThan: lambda d: d >= -1e-12,
           sp.StrictLessThan: lambda d: d < 0, sp.LessThan: lambda d: d <= 1e-12, sp.Unequality: lambda d: d != 0}
    so_diem = 0
    for _ in range(20000):
        p = {s: rnd.randint(-4000, 4000) / 400 for s in tu_do}
        try:
            for k, g in rang_f.items():
                p[k] = g(*[p[s] for s in tu_do])
            vals = [p[s] for s in syms]
            if any(not tot[t](g(*vals)) for g, t in dk_f):
                continue
            if any(abs(p[s] - round(p[s])) > 1e-12 for s in dk.nguyen if s in p):
                continue
            g = fl(*vals)
        except (ValueError, ZeroDivisionError, OverflowError, TypeError):
            continue
        so_diem += 1
        if (g < float(v_ans) - 1e-9) if nho else (g > float(v_ans) + 1e-9):
            p = {k: round(v, 4) for k, v in p.items()}
            return False, how, f'tại {fmt(p)} biểu thức ≈ {g:.6g}, {"nhỏ" if nho else "lớn"} hơn {v_ans}'
    if so_diem < 200:
        return None, how, f'điểm rơi đúng; chỉ thử được {so_diem} điểm thoả điều kiện — giáo viên duyệt'
    return True, 'sympy: thay điểm rơi + thử ' + str(so_diem) + ' điểm ngẫu nhiên thoả điều kiện', \
        f'đạt {v_ans} tại {fmt(roi)}, không điểm thử nào {"nhỏ" if nho else "lớn"} hơn'


def kiem(x):
    """→ (ok, how, detail)."""
    t = x['type']
    if t == 'GEO_GUIDE':
        return None, 'không kiểm bằng máy (bài chứng minh) — giáo viên duyệt', ''
    dk = DieuKien(x.get('dieu_kien'))
    if t in ('EXPR', 'EXPR_STEPS'):
        return k_expr(x, dk)
    if re.match(r'\s*(GTNN|GTLN)', str(x['answer'])) or t == 'ADV':
        return k_adv(x, dk)
    if t in ('NUM', 'TRIG_REAL', 'GEO_NUM'):
        return k_num(x, dk)
    if t in ('SYS', 'WORD_SYS'):
        return k_sys(x, dk)
    if t in ('INEQ', 'COND'):
        return k_cond(x, dk)
    return None, f'không kiểm: type lạ {t}', ''


def chay(x):
    try:
        ok, how, detail = kiem(x)
    except KhongDoc as e:
        ok, how, detail = False, 'sympy: không đọc được', str(e) + ' (sửa answer/expr_goc/dieu_kien theo quy ước)'
    except Exception as e:  # noqa: BLE001 — mọi lỗi khác cũng phải hiện ra, không được im
        ok, how, detail = False, 'sympy: lỗi khi kiểm', f'{type(e).__name__}: {e}'
    return ok, how, detail


def ghi(x, ok, how, detail):
    old = x.get('verified')
    if ok is None and x['type'] == 'GEO_GUIDE' and old and not str(old.get('how', '')).startswith(
            ('sympy', 'không kiểm')):
        return False  # giữ ghi chú kiểm tay của người chép (ví dụ kiểm bằng toạ độ)
    new = {'how': how, 'ok': ok, 'detail': detail, 'ngay': datetime.date.today().isoformat()}
    if old and {k: v for k, v in old.items() if k != 'ngay'} == {k: v for k, v in new.items() if k != 'ngay'}:
        return False
    x['verified'] = new
    return True


# ------------------------------------------------------------ tự thử
def self_test():
    def y(**kw):
        base = {'type': 'NUM', 'text': '', 'answer': '', 'expr_goc': None, 'dieu_kien': None, 'steps': []}
        base.update(kw)
        return base
    cases = [
        (y(type='EXPR', expr_goc='sqrt(x)/(sqrt(x)+3)+2*sqrt(x)/(sqrt(x)-3)-(3x+9)/(x-9)',
           answer='3/(√x+3)', dieu_kien='x ≥ 0, x ≠ 9'), True),
        (y(type='EXPR', expr_goc='sqrt(x)/(sqrt(x)+3)+2*sqrt(x)/(sqrt(x)-3)-(3x+9)/(x-9)',
           answer='3/(√x−3)', dieu_kien='x ≥ 0, x ≠ 9'), False),
        (y(expr_goc='(x-2)(2x+3) = 0', answer='x = 2; x = −3/2'), True),
        (y(expr_goc='(x-2)(2x+3) = 0', answer='x = 2'), False),
        (y(expr_goc='x/(x-1) + 1/(x+1) = 2/(x**2-1)', answer='x = −1/1 hoặc x = 1', dieu_kien='x ≠ 1, x ≠ −1'),
         False),
        (y(expr_goc='x/(x-1) + 1/(x+1) = 2/(x**2-1)', answer='vô nghiệm', dieu_kien='x ≠ 1, x ≠ −1'), False),
        (y(expr_goc='(sqrt(16)+2)/(sqrt(16)-3)', answer='6'), True),
        (y(type='SYS', expr_goc='2x + y = 5; x - y = 1', answer='x = 2; y = 1'), True),
        (y(type='SYS', expr_goc='2x + y = 5; x - y = 1', answer='x = 1; y = 3'), False),
        (y(type='INEQ', expr_goc='(2x-1)/3 - (x+1)/2 >= 1', answer='x ≥ 11'), True),
        (y(type='INEQ', expr_goc='(2x-1)/3 - (x+1)/2 >= 1', answer='x > 11'), False),
        (y(type='COND', expr_goc='3/(sqrt(x)+3) > 1/2', answer='0 ≤ x < 9', dieu_kien='x ≥ 0, x ≠ 9'), True),
        (y(type='COND', expr_goc='(sqrt(x)+5)/(sqrt(x)+1)', answer='x ∈ {0; 1; 9}', dieu_kien='x ≥ 0, x nguyên'),
         True),
        (y(type='COND', expr_goc='(sqrt(x)+5)/(sqrt(x)+1)', answer='x ∈ {0; 9}', dieu_kien='x ≥ 0, x nguyên'),
         False),
        (y(type='TRIG_REAL', expr_goc='(38/10)/sin(65°)', answer='4,2 m', text='làm tròn đến dm'), True),
        (y(type='TRIG_REAL', expr_goc='(38/10)/sin(65°)', answer='4,3 m', text='làm tròn đến dm'), False),
        (y(type='ADV', expr_goc='x + 1/x', answer='GTNN = 5/2 khi x = 2', dieu_kien='x ≥ 2'), True),
        (y(type='ADV', expr_goc='x + 1/x', answer='GTNN = 2 khi x = 1', dieu_kien='x ≥ 2'), False),
        (y(type='ADV', expr_goc='a**2 + b**2', answer='GTNN = 1/2 khi a = b = 1/2', dieu_kien='a + b = 1'), True),
        (y(type='ADV', expr_goc='a**2 + b**2', answer='GTNN = 1/4 khi a = b = 1/2', dieu_kien='a + b = 1'), False),
    ]
    # điểm rơi thay đúng nhưng không phải GTNN: máy phải tìm ra điểm nhỏ hơn
    cases.append((y(type='ADV', expr_goc='a**2 + b**2', answer='GTNN = 1 khi a = 1, b = 0', dieu_kien='a + b = 1'),
                  False))
    # phương trình chứa ẩn ở mẫu: x(x+1)+(x-1)=2 ⇔ x²+2x-3=0 ⇔ x=1 (loại) hoặc x=-3 → đáp án đúng là x = −3
    cases.append((y(expr_goc='x/(x-1) + 1/(x+1) = 2/(x**2-1)', answer='x = −3', dieu_kien='x ≠ 1, x ≠ −1'), True))
    hong = 0
    for c, mong in cases:
        ok, how, d = chay(c)
        dat = (ok is True) == mong
        hong += not dat
        print(f'{"ĐẠT " if dat else "HỎNG"} mong {"đúng" if mong else "sai "} · máy: {ok} · {c["answer"]} · {d}')
    print(f'\n{len(cases) - hong}/{len(cases)} ca đạt')
    return 1 if hong else 0


# ------------------------------------------------------------ chạy
def main(argv):
    if '--self-test' in argv:
        return self_test()
    dry = '--dry-run' in argv
    args = [a for a in argv if not a.startswith('--')]
    files = [Path(a) if Path(a).exists() else BANK / a for a in args] or \
        sorted(BANK.glob('de-*.json')) + sorted((BANK / 'sample').glob('*.json'))
    dem = {True: 0, False: 0, None: 0}
    for f in files:
        items = json.loads(f.read_text(encoding='utf-8'))
        doi = False
        print(f'\n== {f.name}')
        for x in items:
            ok, how, detail = chay(x)
            dem[ok] += 1
            nhan = f'Đề {x["de"]} – Câu {x["cau"]}{(" " + x["y"]) if x.get("y") else ""} [{x["type"]}]'
            tag = {True: 'ĐÚNG ', False: 'SAI  ', None: 'tay  '}[ok]
            print(f'  {tag} {nhan}: {how}' + (f' — {detail}' if detail else ''))
            doi |= ghi(x, ok, how, detail)
        if doi and not dry:
            f.write_text(json.dumps(items, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
            print(f'  → đã ghi verified vào {f.name}')
    print(f'\nTổng: {dem[True]} đúng, {dem[False]} SAI, {dem[None]} cần người duyệt (không kiểm bằng máy).')
    return 1 if dem[False] else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
