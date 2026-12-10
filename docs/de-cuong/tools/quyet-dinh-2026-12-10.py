"""Áp quyết định của chị (10/12/2026) vào ngân hàng câu hỏi đề cương.

Chạy ở thư mục docs/de-cuong:  python3 tools/quyet-dinh-2026-12-10.py
Script sửa trực tiếp các file .json và .md. Chạy lại lần hai không đổi gì thêm.
Từ nay file .json là bản gốc; các script gen_* cũ chỉ để tham khảo, chạy lại sẽ mất các sửa này.

Trường mới trong .json:
  nhom          "NANG_CAO" cho bài cuối của mỗi đề (câu nâng cao); null cho các ý còn lại.
                Câu nâng cao đưa vào một chủ đề riêng, không trộn vào luyện tập theo đề hay theo dạng.
  bo_khoi_web   lý do bỏ (chuỗi) nếu chị quyết bỏ ý này; null nếu giữ.
  chi_chot      ghi chú quyết định của chị; null nếu không có.
"""

import json
import re
from fractions import Fraction as F
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FILES = ['de-01-05', 'de-06-10', 'de-11-15']
NGAY = '10/12'


def bai_so(b):
    return int(re.match(r'\d+', str(b)).group())


def key(x):
    return (x['de'], str(x['bai']), x['y'] or '')


# ---------- kiểm đáp án mới trước khi ghi ----------
# Đề 8 Bài 2b, vế phải sửa thành 7/12: (8/5 + x)^2 = 7/12 + 5/3 = 9/4
v = F(7, 12) + F(5, 3)
assert v == F(9, 4)
for x in (F(-1, 10), F(-31, 10)):
    assert (F(8, 5) + x) ** 2 - F(5, 3) == F(7, 12)
# Đề 11 Bài 3: 1500 m · 3,28 : 2,2 = 2236,36… → phải đi 2237 bước mới hết
assert F(1500) * F(328, 100) / F(22, 10) > 2236
# Đề 15 Bài 3: 60 : 0,09 = 666,67 → 667 viên
assert 666 < F(60) / F(9, 100) < 667

TRUNG_DIEM = ('Tia Ax đi qua điểm M của BC', 'Tia Ax đi qua trung điểm M của BC')

# ---------- quyết định cho từng ý ----------
BO = {
    (7, '3', ''): 'Bỏ: đề không có câu hỏi.',
    (10, '5', 'b'): 'Bỏ: cần tính chất trực tâm, kiến thức học kỳ II.',
}
CHOT = {
    (8, '2', 'b'): 'Sửa vế phải thành 7/12 (đề gõ thừa dấu trừ) để nghiệm là số hữu tỉ.',
    (8, '3', 'a'): 'Sửa "điểm M" thành "trung điểm M".',
    (8, '3', 'b'): 'Sửa "điểm M" thành "trung điểm M".',
    (8, '3', 'c'): 'Sửa "điểm M" thành "trung điểm M". Ý c là "giả sử", làm theo khuôn c.c.c.',
    (8, '3', 'd'): 'Sửa "điểm M" thành "trung điểm M". Chấm đáp án "△ABC cân tại A" (đáp án quen thuộc của đề), bỏ phần nói mâu thuẫn với AB < AC.',
    (9, '5', ''): 'Giữ. Câu nâng cao: em tự nhân 50 000 000 với 1,015 tám lần, cái khó là nhân đúng. Không dùng máy tính.',
    (11, '3', ''): 'Chỉ chấm 2237. "Ít nhất để đi hết" thì làm tròn lên: 2236 bước chưa đi hết.',
    (15, '3', ''): 'Chỉ chấm 667. "Ít nhất" thì làm tròn lên, tính theo diện tích vì đề nói mạch ghép không đáng kể.',
    (4, '3', 'a'): 'Đúng là 41% (gạo thơm) và 16% (gạo nếp).',
    (3, '3', 'a'): 'Đồng ý đổi thành chọn biểu đồ đúng.',
    (2, '4', 'b'): 'Nhãn bài dẫn D2 trên web đã sửa thành "Đề 3 – Bài 4b" (scripts/build-legacy.mjs).',
    (3, '4', 'b'): 'Bài dẫn D2 trên web chính là ý này; nhãn đã sửa thành "Đề 3 – Bài 4b".',
}
LUAT_LAM_TRON = ('Luật chung (chị chốt 10/12): bài thực tế hỏi "ít nhất" để đủ/hết '
                 '(số bước, số viên gạch, số xe…) thì làm tròn LÊN; làm tròn thông thường là sai.')


def sua_item(x, nang_cao):
    k = key(x)
    x['text'] = x['text'].replace(*TRUNG_DIEM)
    if isinstance(x.get('figure'), dict) and x['figure'].get('mo_ta'):
        pass  # mô tả hình đã ghi "M là trung điểm BC"
    x['nhom'] = 'NANG_CAO' if nang_cao else None
    x['bo_khoi_web'] = BO.get(k)
    note = CHOT.get(k) or (BO.get(k))
    if k in {(11, '3', ''), (15, '3', '')}:
        note = note + ' ' + LUAT_LAM_TRON
    x['chi_chot'] = note
    if note or k in BO:
        x['doubts'] = None

    if k == (8, '2', 'b'):
        x['text'] = 'Tìm x, biết: (√(64/25) + x)² − 1 2/3 = 7/12'
        x['answer'] = 'x = −1/10; x = −31/10'
        x['solution'] = ('√(64/25) = 8/5. (8/5 + x)² = 7/12 + 5/3 = 7/12 + 20/12 = 27/12 = 9/4 '
                         '⇒ 8/5 + x = 3/2 hoặc 8/5 + x = −3/2 ⇒ x = −1/10 hoặc x = −31/10.')
        x['steps'] = [
            {'thao_tac': '[mới] Tính gọn: √(64/25)', 'sau_buoc': '(8/5 + x)² − 5/3 = 7/12'},
            {'thao_tac': 'Chuyển một số hạng sang vế phải', 'sau_buoc': '(8/5 + x)² = 9/4'},
            {'thao_tac': 'Lấy căn hai vế', 'sau_buoc': '8/5 + x = 3/2 hoặc 8/5 + x = −3/2'},
            {'thao_tac': 'Chuyển một số hạng sang vế phải', 'sau_buoc': 'x = −1/10 hoặc x = −31/10'},
        ]
        x['verified'] = {'python': True,
                         'how': 'F(7,12)+F(5,3) == F(9,4); thay x = -1/10 và x = -31/10 vào vế trái đều được 7/12'}
        x['new_format_needed'] = ['Thao tác mới "Tính gọn một vế" (tính căn trong một vế trước khi gỡ x)']

    if k == (8, '3', 'd'):
        x['answer'] = '△ABC cân tại A'
        x['solution'] = ('Nếu BE = CE thì △BEM = △CEM (câu c) ⇒ ∠BME = ∠CME, mà hai góc kề bù ⇒ ∠BME = 90° '
                         '⇒ AM ⊥ BC. Khi đó △ABM = △ACM (c.g.c: BM = CM, ∠AMB = ∠AMC = 90°, AM chung) '
                         '⇒ AB = AC. Vậy △ABC cân tại A.')
    return x


def ap_json():
    tat_ca = {}
    for f in FILES:
        tat_ca[f] = json.loads((ROOT / f'{f}.json').read_text(encoding='utf-8'))
    bai_cuoi = {}
    for items in tat_ca.values():
        for x in items:
            bai_cuoi[x['de']] = max(bai_cuoi.get(x['de'], 0), bai_so(x['bai']))
    for f, items in tat_ca.items():
        for x in items:
            sua_item(x, bai_so(x['bai']) == bai_cuoi[x['de']])
        (ROOT / f'{f}.json').write_text(json.dumps(items, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    return tat_ca, bai_cuoi


# ---------- .md ----------
# Ba file .md do ba script khác nhau sinh ra nên có hai kiểu tiêu đề ý và ba kiểu dòng "chưa chắc".
RE_DE = re.compile(r'## ĐỀ (\d+)')
RE_Y_A = re.compile(r'#### Ý (.+?) — ')                      # Đề 6–10: "### Bài 3" rồi "#### Ý a — …"
RE_BAI_A = re.compile(r'### Bài (\S+)\s*$')
RE_Y_B = re.compile(r'### Bài (\S+?)(?: – ý (\S+))?\s+·')   # Đề 1–5, 11–15: "### Bài 4 – ý a  ·  …"
RE_NGHI = re.compile(r'^(\*\*Chưa chắc[^*]*\*\*|- \*Chưa chắc:\*)')
RE_TOM_TAT = [re.compile(r'^- \*\*Đề (\d+) – Bài (\S+?)(?: (\S+))?\*\*:'),
              re.compile(r'^- \*\*Đề (\d+) Bài (\S+?)(?: (\S+))?:\*\*'),
              re.compile(r'^- Đ(\d+)-B(\d+)([a-z]?):')]
NHAN = (' — **ĐÃ BỎ (chị chốt 10/12)**', ' — **NÂNG CAO (chủ đề riêng)**')


def da_chot(x):
    return x is not None and x.get('doubts') is None and bool(x.get('chi_chot') or x.get('bo_khoi_web'))


def khoi_buoc_eq(steps):
    return [f'{i}. *{s["thao_tac"]}* → **{s["sau_buoc"]}**' for i, s in enumerate(steps, 1)]


def ap_md(tat_ca):
    for f, items in tat_ca.items():
        p = ROOT / f'{f}.md'
        lines = p.read_text(encoding='utf-8').replace(*TRUNG_DIEM).split('\n')
        by_key = {key(x): x for x in items}
        out, de, bai, cur, tom_tat = [], None, None, None, False
        i = 0
        while i < len(lines):
            ln = lines[i]
            if ln.startswith('### ') or ln.startswith('## '):
                tom_tat = ('chưa chắc' in ln.lower() or 'không chắc' in ln.lower()) and 'Bài' not in ln
            m = RE_DE.match(ln)
            if m:
                de, cur = int(m.group(1)), None
            y = None
            m = RE_BAI_A.match(ln)
            if m:
                bai, cur = m.group(1), None
            m = RE_Y_A.match(ln)
            if m:
                y = m.group(1)
            m = RE_Y_B.match(ln)
            if m and not RE_BAI_A.match(ln):
                bai, y = m.group(1), (m.group(2) or '')
            if y is not None:
                y = '' if y.startswith('(') else y
                cur = by_key.get((de, bai, y))
                for t in NHAN:
                    ln = ln.replace(t, '')
                if cur is not None and cur.get('bo_khoi_web'):
                    ln += NHAN[0]
                elif cur is not None and cur.get('nhom') == 'NANG_CAO':
                    ln += NHAN[1]
            # bảng tóm tắt chỗ chưa chắc: gỡ dòng đã chốt
            if tom_tat and cur is None:
                for r in RE_TOM_TAT:
                    m = r.match(ln)
                    if m and da_chot(by_key.get((int(m.group(1)), m.group(2), m.group(3) or ''))):
                        ln = None
                        break
            if ln is not None and cur is not None:
                k = key(cur)
                if ln.startswith('**Chị chốt'):
                    if out and out[-1] == '':
                        out.pop()
                    ln = None
                elif ln.startswith('**Đề:**'):
                    ln = '**Đề:** ' + cur['text']
                elif RE_NGHI.match(ln) and cur.get('doubts') is None:
                    ln = None
                elif k == (8, '2', 'b') and ln.startswith('**Kiểm:**'):
                    ln = '**Kiểm:** Python ✔ — ' + cur['verified']['how']
                elif k == (8, '2', 'b') and ln.startswith('**Cần dạng mới:**'):
                    ln = '**Cần dạng mới:** ' + '; '.join(cur['new_format_needed'])
                elif k in {(8, '2', 'b'), (8, '3', 'd')} and ln.startswith('**Đáp án:**'):
                    ln = '**Đáp án:** ' + str(cur['answer'])
                elif k in {(8, '2', 'b'), (8, '3', 'd')} and ln.startswith('**Lời giải:**'):
                    ln = '**Lời giải:** ' + cur['solution']
                elif k == (8, '2', 'b') and ln.startswith('**Các bước máy chấm:**'):
                    out.append(ln)
                    out.extend(khoi_buoc_eq(cur['steps']))
                    i += 1
                    while i < len(lines) and re.match(r'\d+\. ', lines[i]):
                        i += 1
                    continue
            if ln is not None:
                out.append(ln)
                if cur is not None and ln.startswith('**Đề:**') and cur.get('chi_chot'):
                    out += ['', f'**Chị chốt ({NGAY}):** ' + cur['chi_chot']]
            i += 1
        p.write_text('\n'.join(out), encoding='utf-8')


if __name__ == '__main__':
    tat_ca, bai_cuoi = ap_json()
    ap_md(tat_ca)
    n = sum(len(v) for v in tat_ca.values())
    nc = sum(1 for v in tat_ca.values() for x in v if x['nhom'] == 'NANG_CAO')
    bo = sum(1 for v in tat_ca.values() for x in v if x['bo_khoi_web'])
    print(f'{n} ý · nâng cao (chủ đề riêng): {nc} · bỏ khỏi web: {bo} · còn lại để luyện: {n - nc - bo}')
