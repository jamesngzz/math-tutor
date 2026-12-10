"""Chuyển ngân hàng câu đề cương (.json) thành dữ liệu cho chế độ "Làm đề" trên web.

Chạy ở gốc repo:  python3 docs/de-cuong/tools/build_web_items.py
Ghi ra apps/web/legacy-adapters/de-items.js (có commit; scripts/build-legacy.mjs gộp vào trang em).

Mỗi ý thành một (hoặc vài) câu web:
  eq     tìm x từng bước bằng bộ giải có sẵn (chọn thao tác + gõ kết quả). Phương trình được phân tích
         thành các "lớp" quanh x; script tự giải ngược và đối chiếu với đáp án trong .json, lệch là không dùng.
  num    gõ đáp án cuối; chưa đúng ngay thì máy dẫn từng bước (các bước có đáp án là số).
  mcq    chọn một đáp án (câu thống kê có sẵn lựa chọn).
  table  lập bảng thống kê 4 nhóm từ biểu đồ quạt.
  geo    câu hình trắc nghiệm có sẵn trong geo.js (đúng mã ghi ở trường "existing").
  paper  dạng web chưa có: em làm vào vở, xem lời giải, tự đánh giá. Không tính vào "đúng ngay".
Bỏ các ý có bo_khoi_web. Các ý nhom = NANG_CAO đi vào bộ "Nâng cao" riêng, không nằm trong đề.
Đề 1 vẫn soạn tay trong de.js (đã chạy từ 09/12), script không ghi đè.
"""

import json
import re
import sys
from fractions import Fraction as F
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SRC = ROOT / 'docs/de-cuong'
OUT = ROOT / 'apps/web/legacy-adapters/de-items.js'
CONTENT_V = '2026-12-10'
GEO_SRC = [ROOT / 'legacy/toan7/src/geo.js', ROOT / 'legacy/toan7/src/hinh_v1.js']

# ---------------------------------------------------------------- số
NUM_RE = re.compile(r'(?<![\d,])(\d+)\s+(\d+)/(\d+)|\(([−-]\d+(?:,\d+)?)\)/(\d+)|([−-]?\d+(?:,\d+)?)(?:/(\d+))?')


def norm(s):
    return str(s).replace('−', '-').replace('–', '-').replace(' ', ' ')


def num(s):
    """Một số viết kiểu vở: 3/2, −5/4, (−5)/4, 2 1/4, 0,4, 56 325 000. Trả Fraction hoặc None."""
    s = norm(s).strip().rstrip('.;')
    s = re.sub(r'\s*\(=[^)]*\)', '', s).replace('≈', '').strip()
    s = re.sub(r'^(x|[a-zA-Z]+\s*)=\s*', '', s)
    s = re.sub(r'\s*(tấn|đồng|học sinh|bước|viên|kg|m|cm|km|°|độ|%|người|lượt|chiếc|em|nghìn người|triệu đồng)\s*$', '', s)
    if re.fullmatch(r'-?\d{1,3}( \d{3})+', s):
        s = s.replace(' ', '')
    m = re.fullmatch(r'(-?)(\d+) (\d+)/(\d+)', s)
    if m:
        v = int(m.group(2)) + F(int(m.group(3)), int(m.group(4)))
        return -v if m.group(1) else v
    m = re.fullmatch(r'\((-?\d+(?:,\d+)?)\)/(\d+)', s)
    if m:
        return F(m.group(1).replace(',', '.')) / int(m.group(2))
    m = re.fullmatch(r'(-?\d+(?:,\d+)?)(?:/(-?\d+))?', s)
    if m:
        v = F(m.group(1).replace(',', '.'))
        return v / int(m.group(2)) if m.group(2) else v
    # số kèm đơn vị dài: "41,5 đô la", "9,1 triệu đồng/chiếc"
    m = re.fullmatch(r'(-?\d+(?:,\d+)?)\s+[^\d=;]+', s)
    if m:
        return F(m.group(1).replace(',', '.'))
    return None


def nums(s):
    """Đáp án có thể nhiều giá trị: 'x = 1/25; x = −3/25' hoặc ['3', '-1']."""
    if isinstance(s, list):
        vals = [num(v) for v in s]
    else:
        parts = re.split(r';| hoặc ', norm(s))
        vals = [num(p) for p in parts]
    return vals if vals and all(v is not None for v in vals) else None


def ftxt(f):
    f = F(f)
    return str(f.numerator) if f.denominator == 1 else f'{f.numerator}/{f.denominator}'


def is_dec(tok):
    return ',' in tok


# ---------------------------------------------------------------- phương trình → lớp quanh x
class P:
    """Phân tích vế trái dạng tổng các hạng tử; mỗi hạng tử là hằng số, hoặc hệ số · (khối chứa x), hoặc (khối)²."""

    def __init__(self, s):
        s = norm(s)
        s = re.sub(r'(\d),(\d)', r'\1#\2', s)  # dấu phẩy thập phân
        toks = re.findall(r'\d+#\d+|\d+ \d+/\d+|\d+/\d+|\d+|x|[()+\-·.*²^√|]|\S', s)
        self.t = [t.replace('#', ',') for t in toks]
        self.i = 0
        self.pre = []  # các số cần "tính gọn" trước: (chữ, giá trị)

    def peek(self):
        return self.t[self.i] if self.i < len(self.t) else None

    def take(self, v=None):
        t = self.peek()
        if v is not None and t != v:
            raise ValueError(f'cần {v}, gặp {t}')
        self.i += 1
        return t

    def number(self):
        t = self.take()
        if t == '√':
            j = self.i
            if self.peek() == '(':
                self.take()
                e = self.expr()
                self.take(')')
            else:
                e = ('c',) + self.number()
            if e[0] != 'c' or e[1] < 0:
                raise ValueError('căn của biểu thức chứa x')
            v = e[1]
            r = F(round(v.numerator ** .5), round(v.denominator ** .5))
            if r * r != v:
                raise ValueError('căn không tròn')
            self.pre.append(('√' + ''.join(self.t[j:self.i]), r))
            return (r, False)
        if t == '(':
            neg = self.peek() == '-'
            if neg:
                self.take()
            v = self.number()
            self.take(')')
            v = (-v[0], v[1]) if neg else v
            if self.peek() == '/':
                self.take()
                d = self.number()
                v = (v[0] / d[0], v[1])
            return v
        v = num(t)
        if v is None:
            raise ValueError(f'không đọc được số {t}')
        if self.peek() == '/' and '/' not in t:
            self.take()
            d = self.number()
            v = v / d[0]
        return (v, is_dec(t))

    def atom(self):
        """Trả ('c', giá trị, thập phân?) hoặc ('x', các lớp)."""
        t = self.peek()
        if t == 'x':
            self.take()
            return ('x', [])
        if t == '|':
            self.take()
            e = self.expr()
            self.take('|')
            if e[0] == 'c':
                return ('c', abs(e[1]), False)
            return ('x', e[1] + [{'t': 'abs'}])
        if t == '(':
            save = self.i
            self.take()
            if self.peek() == '-' and self.t[self.i + 1] not in ('x',) and self.t[self.i + 2] == ')':
                self.i = save
                v, d = self.number()
                return ('c', v, d)
            e = self.expr()
            self.take(')')
            if self.peek() == '²':
                self.take()
                if e[0] == 'c':
                    self.pre.append((''.join(self.t[save:self.i]), e[1] ** 2))
                    return ('c', e[1] ** 2, False)
                return ('x', e[1] + [{'t': 'pow'}])
            return e
        j = self.i
        v, d = self.number()
        if self.peek() == '^':
            self.take()
            self.take('(')
            e = self.expr()
            self.take(')')
            if e[0] == 'c' or v.denominator != 1 or v < 2:
                raise ValueError('lũy thừa không hỗ trợ')
            return ('x', e[1] + [{'t': 'exp', 'b': int(v)}])
        if self.peek() == '²':
            self.take()
            self.pre.append((''.join(self.t[j:self.i]), v * v))
            return ('c', v * v, False)
        return ('c', v, d)

    def term(self):
        sign = 1
        while self.peek() in ('+', '-'):
            if self.take() == '-':
                sign = -sign
        a = self.atom()
        dot = False
        while self.peek() in ('·', '.', '*', 'x', '('):
            if self.peek() in ('·', '.', '*'):
                self.take()
                dot = True
            b = self.atom()
            if a[0] == 'c' and b[0] == 'x':
                a = ('x', b[1] + [{'t': 'mul', 'k': a[1], 'dot': dot or a[2]}])
            elif a[0] == 'x' and b[0] == 'c':
                a = ('x', a[1] + [{'t': 'mul', 'k': b[1], 'dot': True}])
            elif a[0] == 'c' and b[0] == 'c':
                a = ('c', a[1] * b[1], False)
            else:
                raise ValueError('x nhân x')
        if a[0] == 'c':
            return ('c', sign * a[1], a[2])
        return ('x', a[1] + ([{'t': 'neg'}] if sign < 0 else []))

    def expr(self):
        terms = [self.term()]
        while self.peek() in ('+', '-'):
            terms.append(self.term())
        xs = [t for t in terms if t[0] == 'x']
        cs = [t for t in terms if t[0] == 'c']
        if not xs:
            return ('c', sum(t[1] for t in cs), False)
        if len(xs) > 1:
            raise ValueError('x xuất hiện nhiều lần')
        layers = list(xs[0][1])
        if cs:
            pre = terms.index(xs[0]) > 0
            layer = {'t': 'add', 'c': [t[1] for t in cs], 'decs': [t[2] for t in cs]}
            if pre and len(cs) == 1:
                layer['pre'] = True
            # chưa có cách hiển thị "a − x": để dòng đầu tiên chép đúng đề (lshow), các dòng sau máy tự viết
            layers.append(layer)
        return ('x', layers)


def undo(layer, V):
    t = layer['t']
    if t == 'add':
        return [v - sum(layer['c']) for v in V]
    if t == 'mul':
        return [v / layer['k'] for v in V]
    if t == 'neg':
        return [-v for v in V]
    if t == 'abs':
        return [w for v in V for w in ([v, -v] if v > 0 else [v] if v == 0 else [])]
    if t == 'exp':
        out = []
        for v in V:
            n, p = 0, 1
            while p < v and n < 40:
                p *= layer['b']
                n += 1
            if p != v:
                return None
            out.append(F(n))
        return out
    out = []
    for v in V:
        if v < 0:
            continue
        r = F(int(round(float(v.numerator) ** .5)), int(round(float(v.denominator) ** .5)))
        if r * r != v:
            return None
        out.append(r)
        if r != 0:
            out.append(-r)
    return out


def eq_text(text):
    s = norm(text)
    s = re.sub(r'^.*(?:biết|Tìm x)\s*:?\s*', '', s, count=1)
    s = re.sub(r'^[a-d]\)\s*', '', s)
    return s.strip().rstrip('.;').strip()


def parse_eq(text, answer):
    s = eq_text(text)
    if '=' not in s or s.count('=') != 1 or any(c in s for c in '[]:³'):
        return None
    lhs, rhs = [p.strip() for p in s.split('=')]
    try:
        p = P(lhs)
        kind, layers = p.expr()
        if p.peek() is not None or kind != 'x' or not layers:
            return None
        q = P(rhs)
        rk = q.expr()
        if q.peek() is not None or rk[0] != 'c':
            return None
        if p.i != len(p.t):
            return None
    except (ValueError, IndexError, ZeroDivisionError):
        return None
    V = [rk[1]]
    for layer in reversed(layers):
        V = undo(layer, V)
        if V is None:
            return None
    want = nums(answer)
    if not want or sorted(V) != sorted(want):
        return None
    js_layers = []
    for layer in layers:
        o = {'t': layer['t']}
        if layer['t'] == 'add':
            o['c'] = [ftxt(c) for c in layer['c']]
            if any(layer['decs']):
                o['decs'] = layer['decs']
            if layer.get('pre'):
                o['pre'] = True
        if layer['t'] == 'exp':
            o['b'] = layer['b']
        if layer['t'] == 'mul':
            o['k'] = ftxt(layer['k'])
            if layer.get('dot'):
                o['dot'] = True
        js_layers.append(o)
    raw = re.sub(r'^.*(?:biết|Tìm x)\s*:?\s*', '', str(text), count=1)
    raw = re.sub(r'^[a-d]\)\s*', '', raw).strip().rstrip('.;').strip()
    rl, rr = [t.strip() for t in raw.split('=')]
    pre = [{'q': txt, 'ans': ftxt(v)} for txt, v in p.pre]
    rtoks = [t for t in q.t]
    if len(rtoks) > 1 and not re.fullmatch(r'\(?[−-]?[\d,]+\)?(/\d+)?', norm(rr).replace(' ', '')):
        pre.append({'q': rr, 'ans': ftxt(rk[1])})  # vế phải là cả một biểu thức: tính gọn cả vế
    elif q.pre:
        pre += [{'q': txt, 'ans': ftxt(v)} for txt, v in q.pre]
    out = {'L': js_layers, 'R': [ftxt(rk[1])], 'lshow': rl, 'rshow': rr}
    if pre:
        out['pre'] = pre
    return out


# ---------------------------------------------------------------- hình, biểu đồ
def geo_ids():
    ids = set()
    for f in GEO_SRC:
        ids |= set(re.findall(r"(?:mq\(|id:)'([A-Za-z0-9-]+)'", f.read_text(encoding='utf-8')))
    return ids


def pie(fig):
    if not isinstance(fig, dict):
        return None
    if fig.get('nhan') and fig.get('gia_tri_phan_tram'):
        cats, vals = fig['nhan'], fig['gia_tri_phan_tram']
    elif fig.get('phan'):
        cats, vals = [a for a, _ in fig['phan']], [b for _, b in fig['phan']]
    elif fig.get('slices'):
        cats, vals = [a for a, _ in fig['slices']], [b for _, b in fig['slices']]
    else:
        return None
    if 'quạt' not in str(fig.get('loai', '')) + str(fig.get('chart', '')) and fig.get('chart') != 'pie':
        if not fig.get('phan') and not fig.get('nhan'):
            return None
    hide = -1
    out = []
    for i, v in enumerate(vals):
        if isinstance(v, str):
            m = re.search(r'=\s*([\d,]+)', v)
            if not m:
                return None
            hide = i
            v = float(m.group(1).replace(',', '.'))
        out.append(v)
    if abs(sum(out) - 100) > 0.6:
        return None
    return {'c': cats, 'v': out, 'h': hide, 't': fig.get('tieu_de') or fig.get('title') or ''}



# ---------------------------------------------------------------- biểu đồ đoạn thẳng
ALL = {}  # (đề, bài, ý) → ý, để tìm hình "xem Đề 11 Bài 5a"


def line_fig(x):
    fig = x.get('figure')
    if isinstance(fig, str):
        m = re.search(r'Đề (\d+) Bài (\d+)\s*([a-z]?)', fig)
        if not m:
            return None
        ref = ALL.get((int(m.group(1)), m.group(2), m.group(3)))
        fig = ref.get('figure') if ref else None
    if not isinstance(fig, dict):
        return None
    if 'đoạn thẳng' not in str(fig.get('loai', '')) and fig.get('chart') != 'line':
        return None
    if fig.get('diem'):
        series = [{'n': '', 'p': fig['diem']}]
    elif fig.get('duong'):
        series = [{'n': k, 'p': v} for k, v in fig['duong'].items()]
    else:
        series = [{'n': sr.get('name', ''), 'p': sr['points']} for sr in fig.get('series', [])]
    axis = fig.get('truc_dung') or fig.get('y_axis') or ''
    m = re.search(r'([\d,]+)\s*%?\s*[–-]\s*([\d,]+)\s*%?,\s*vạch\s*([\d,]+)', axis)
    if not m or not series:
        return None
    lo, hi, st = (float(g.replace(',', '.')) for g in m.groups())
    yl = fig.get('y_label') or axis.split(',')[0]
    if re.match(r'^[\d,]', yl.strip()):
        yl = ''
    xl = re.sub(r'\s*\[.*?\]', '', str(fig.get('truc_ngang') or fig.get('x_label') or ''))
    if 'thực chất là tháng' in str(fig.get('truc_ngang', '')):
        xl = 'Tháng'
    return {'t': fig.get('tieu_de') or fig.get('title') or '', 'xl': xl, 'yl': yl, 'lo': lo, 'hi': hi, 'st': st, 's': series}


def as_line(x, iid):
    fig = line_fig(x)
    xs = [pt[0] for pt in fig['s'][0]['p']]
    names = [sr['n'] for sr in fig['s']]
    out = []
    a = x['answer']
    if isinstance(a, dict) and x['type'] == 'STAT_TABLE' and a.get('header') and a.get('rows'):
        out.append({'k': 'tbl', 'id': iid, 'q': clean_q(x['text']), 'heads': a['header'],
                    'cats': [str(r[0]) for r in a['rows']], 'vals': [ftxt(num(str(r[1]))) for r in a['rows']]})
    elif isinstance(a, dict) and any(isinstance(v, list) for v in a.values()) and not x.get('steps', [{}])[0].get('rows'):
        # mỗi tháng chọn một nhóm (mùa mưa / mùa khô)
        groups = list(a.keys())
        rows = []
        for v in xs:
            g = [k for k in groups if v in a[k]]
            if len(g) != 1:
                return None
            rows.append([f'{fig["xl"] or ""} {v}'.strip(), g[0].capitalize()])
        out.append({'k': 'pick', 'id': iid, 'q': clean_q(x['text']), 'rows': rows, 'choices': [g.capitalize() for g in groups]})
    else:
        for n, st in enumerate(x.get('steps') or [], 1):
            sid = f'{iid}-{n}'
            q = re.sub(r'\s*\([^)]*tuỳ chọn[^)]*\)\s*', ' ', str(st.get('q') or '')).strip()
            ans = st.get('ans')
            if st.get('options'):
                opts = [{'t': o.replace('(đúng)', '').strip(), 'ok': '(đúng)' in o} for o in st['options']]
                if sum(o['ok'] for o in opts) != 1:
                    return None
                out.append({'k': 'mcq', 'id': sid, 'q': q, 'opts': opts})
            elif st.get('rows'):
                out.append({'k': 'pick', 'id': sid, 'q': q.replace('Mỗi dòng chọn', 'Mỗi dòng chọn:').strip(),
                            'rows': [[r[0], r[1]] for r in st['rows']], 'choices': ['Tăng', 'Giảm', 'Không đổi']})
            elif isinstance(ans, list) and st.get('kind') != 'STAT_NUM' and all(v in xs for v in ans):
                out.append({'k': 'multi', 'id': sid, 'q': re.sub(r'\s*\(chọn nhiều[^)]*\)', '', q),
                            'opts': [{'t': str(v), 'ok': v in ans} for v in xs]})
            elif isinstance(ans, str) and ans in names:
                out.append({'k': 'mcq', 'id': sid, 'q': re.sub(r'\s*\([^)]*lựa chọn[^)]*\)', '', q),
                            'opts': [{'t': nm, 'ok': nm == ans} for nm in names]})
            else:
                v = nums(ans if isinstance(ans, list) else str(ans))
                if not v:
                    return None
                out.append({'k': 'num', 'id': sid, 'q': q if '?' in q else q + ' = ?',
                            'ans': ftxt(v[0]) if len(v) == 1 else [ftxt(t) for t in v]})
    for o in out:
        o['line'] = fig
        o['stem'] = clean_q(x['text'])
        o.setdefault('sol', x.get('solution') or '')
    return out or None

# ---------------------------------------------------------------- câu web
def clean_q(text):
    s = re.sub(r'^Bài \d+\.\s*\([^)]*điểm\)\s*', '', str(text).strip())
    return s


def num_steps(x):
    out = []
    for st in x.get('steps') or []:
        if not isinstance(st, dict):
            continue
        q = st.get('lam') or st.get('op') or st.get('q')
        a = st.get('nhap') or st.get('ket_qua') or st.get('result') or st.get('ans')
        if q is None or a is None or isinstance(a, (list, dict)) or st.get('options'):
            return None
        v = nums(str(a))
        if not v or len(v) != 1:
            return None
        q = str(q).strip()
        if '?' not in q:
            q = q.rstrip(':.') + ' = ?'
        out.append({'q': q, 'ans': ftxt(v[0])})
    if len(out) == 1:
        return []
    return out


def as_num(x, iid, ctx=None):
    v = nums(x['answer']) if not isinstance(x['answer'], (dict,)) else None
    if not v:
        return None
    steps = num_steps(x)
    it = {'k': 'num', 'id': iid, 'q': clean_q(x['text']), 'ans': [ftxt(a) for a in v] if len(v) > 1 else ftxt(v[0]),
          'sol': x.get('solution') or ''}
    if steps:
        it['steps'] = steps
    if ctx:
        it['pie'] = ctx
    return it


def as_mcq_steps(x, iid, ctx):
    out = []
    for n, st in enumerate(x.get('steps') or [], 1):
        if not isinstance(st, dict) or st.get('rows'):
            return None
        q = st.get('q') or st.get('lam')
        if st.get('options'):
            opts = []
            for o in st['options']:
                ok = '(đúng)' in o
                opts.append({'t': o.replace('(đúng)', '').strip(), 'ok': ok})
            if st.get('ans') is not None and not any(o['ok'] for o in opts):
                for o in opts:
                    o['ok'] = o['t'] == st['ans']
            if sum(o['ok'] for o in opts) != 1:
                return None
            out.append({'k': 'mcq', 'id': f'{iid}-{n}', 'q': q, 'opts': opts, 'sol': x.get('solution') or ''})
        else:
            a = st.get('ans') if st.get('ans') is not None else st.get('nhap')
            v = nums(str(a)) if a is not None and not isinstance(a, (list, dict)) else None
            if not v:
                return None
            out.append({'k': 'num', 'id': f'{iid}-{n}', 'q': q, 'ans': ftxt(v[0]) if len(v) == 1 else [ftxt(t) for t in v],
                        'sol': x.get('solution') or ''})
    for o in out:
        if ctx:
            o['pie'] = ctx
        o['stem'] = clean_q(x['text'])
    return out or None


def as_table(x, iid, ctx):
    a = x['answer']
    if not isinstance(a, dict):
        return None
    if a.get('cot') and a.get('gia_tri'):
        head, cats, vals = a.get('tieu_chi'), a['cot'], a['gia_tri']
    elif a.get('header') and a.get('rows'):
        head, cats, vals = a['header'][0], [r[0] for r in a['rows']], [r[1] for r in a['rows']]
    else:
        return None
    if len(cats) != 4 or not head or not ctx:
        return None
    out = []
    for n, st in enumerate(x.get('steps') or [], 1):
        a2 = st.get('ans') if isinstance(st, dict) else None
        if st.get('kind') == 'STAT_NUM' and nums(str(a2)):
            out.append({'k': 'num', 'id': f'{iid}-{n}', 'q': st['q'], 'ans': ftxt(nums(str(a2))[0]), 'pie': ctx,
                        'stem': clean_q(x['text']), 'sol': x.get('solution') or ''})
    out.append({'k': 'table', 'id': iid, 'q': clean_q(x['text']), 'head': head, 'cats': cats, 'vals': vals, 'pie': ctx,
                'sol': x.get('solution') or ''})
    return out


def as_geo(x, iid, ok_ids):
    ex = str(x.get('existing') or '')
    found = []
    for m in re.finditer(r'\b([A-Z]{1,3}-?[a-z]?\d*[a-z]?\d*)(?:\s*…\s*([A-Z]{1,3}-?[a-z]?\d+))?', ex):
        a, b = m.group(1), m.group(2)
        if b:
            pa, na = re.match(r'(.*?)(\d+)$', a).groups()
            pb, nb = re.match(r'(.*?)(\d+)$', b).groups()
            if pa == pb:
                found += [f'{pa}{i}' for i in range(int(na), int(nb) + 1)]
                continue
        found.append(a)
    ids = [i for i in dict.fromkeys(found) if i in ok_ids]
    return [{'k': 'geo', 'id': i} for i in ids] or None


def paper(x, iid, why):
    return {'k': 'paper', 'id': iid, 'q': clean_q(x['text']), 'sol': x.get('solution') or str(x.get('answer')), 'why': why}


def convert(x, ok_ids):
    yy = x['y'] or ''
    iid = f"DE{x['de']}-{x['bai']}{yy}".replace('(', '_').replace(')', '')
    base = {'bai': str(x['bai']), 'y': yy}
    ctx = pie(x.get('figure'))
    e = parse_eq(x['text'], x['answer']) if x['type'] == 'EQ_STEPS' else None
    if e:
        res = [dict({'k': 'eq', 'id': iid}, **e)]
    elif x.get('new_format_needed') and line_fig(x) is None:
        res = [paper(x, iid, 'Dạng này web chưa làm được: em làm vào vở.')]
    elif line_fig(x) is not None:
        res = as_line(x, iid) or [paper(x, iid, 'Câu này em làm vào vở.')]
    else:
        t = x['type']
        res = None
        if t == 'EQ_STEPS':
            e = parse_eq(x['text'], x['answer'])
            if e:
                res = [dict({'k': 'eq', 'id': iid}, **e)]
            else:
                it = as_num(x, iid)
                res = [it] if it else None
        elif t in ('NUM', 'EXPR_STEPS', 'WORD_NUM', 'ADV', 'GEO_NUM'):
            it = as_num(x, iid)
            res = [it] if it and t != 'GEO_NUM' else None
        elif t == 'STAT_NUM':
            if isinstance(x['answer'], dict):
                res = as_mcq_steps(x, iid, ctx)
            else:
                it = as_num(x, iid, ctx)
                res = [it] if it else None
        elif t == 'STAT_MCQ':
            res = as_mcq_steps(x, iid, ctx)
        elif t == 'STAT_TABLE':
            res = as_table(x, iid, ctx)
        elif t == 'GEO_GUIDE':
            res = as_geo(x, iid, ok_ids)
        if not res:
            why = 'Bài hình: em vẽ hình, viết lời giải vào vở.' if t.startswith('GEO') else 'Câu này em làm vào vở.'
            res = [paper(x, iid, why)]
    for r in res:
        for k, v in base.items():
            r.setdefault(k, v)
    return res


def main():
    ok_ids = geo_ids()
    items = []
    for f in ['de-01-05', 'de-06-10', 'de-11-15']:
        items += json.loads((SRC / f'{f}.json').read_text(encoding='utf-8'))
    for x in items:
        ALL[(x['de'], str(x['bai']), x['y'] or '')] = x
    sets, nc, stat = {}, [], {'eq': 0, 'num': 0, 'mcq': 0, 'table': 0, 'geo': 0, 'paper': 0}
    y_count = {'web': 0, 'paper': 0}
    for x in items:
        if x.get('bo_khoi_web'):
            continue
        if x['de'] == 1 and x.get('nhom') != 'NANG_CAO':
            continue
        conv = convert(x, ok_ids)
        y_count['paper' if conv[0]['k'] == 'paper' else 'web'] += 1
        for c in conv:
            stat[c['k']] = stat.get(c['k'], 0) + 1
            c['de'] = x['de']
        if x.get('nhom') == 'NANG_CAO':
            nc += conv
        else:
            sets.setdefault(x['de'], []).extend(conv)
    # Câu trùng nguyên văn giữa các đề (Đề 4, 5 chép lại Đề 2…): em làm một lần, đề sau lấy lại kết quả.
    first = {}
    for n in sorted(sets):
        for it in sets[n]:
            if it['k'] == 'geo':
                continue
            key = re.sub(r'\s+|^.*?(biết|tính|Tính)\s*:?|[a-d]\)', '', norm(it.get('stem', '') + str(it.get('q') or (it.get('lshow', '') + '=' + it.get('rshow', ''))))).lower()
            if not key:
                continue
            if key in first:
                it['same'] = first[key]
            else:
                first[key] = it['id']
    data = {n: {'title': f'Đề {n}', 'items': its} for n, its in sorted(sets.items())}
    print('câu trùng (làm một lần):', sum(1 for v in sets.values() for it in v if it.get('same')))
    js = ('// Sinh tự động bởi docs/de-cuong/tools/build_web_items.py từ docs/de-cuong/*.json. Không sửa tay.\n'
          f"const DE_CONTENT_V='{CONTENT_V}';\n"
          f'const DE_GEN={json.dumps(data, ensure_ascii=False)};\n'
          f'const DE_NC_GEN={json.dumps(nc, ensure_ascii=False)};\n')
    OUT.write_text(js, encoding='utf-8')
    print(f'ý (Đề 2–15 + nâng cao): web chấm được {y_count["web"]}, làm vào vở {y_count["paper"]}')
    print('câu web theo dạng:', stat)
    print('nâng cao:', len(nc), 'câu')


if __name__ == '__main__':
    sys.exit(main())
