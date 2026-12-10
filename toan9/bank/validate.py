"""Kiểm khuôn ngân hàng đề Toán 9.

Chạy:  python3 toan9/bank/validate.py                 # mọi toan9/bank/de-*.json và sample/*.json
       python3 toan9/bank/validate.py de-03.json ...  # chỉ các file nêu tên

Kiểm từng ý theo schema.json (dùng thư viện jsonschema nếu có, không thì tự kiểm đúng các luật trong schema),
rồi kiểm thêm những gì schema không nói được:
  - tổng điểm các bước = điểm của ý; điểm là bội của 0,25
  - mã mảnh hợp lệ; Câu 5 có nhom NANG_CAO
  - (de, cau, y) không trùng; số đề trong file khớp tên file
  - chỗ ghi "[không chắc" phải có mặt trong doubts
  - verified: chưa chạy verify là cảnh báo, máy kiểm sai (ok = false) là lỗi
  - cấu trúc đề HK1 Hà Nội (Câu 1: 3 ý, Câu 2: 2 ý, Câu 3: 2 ý, Câu 4: 3 ý, Câu 5: 1 ý; tổng 10 điểm): lệch là cảnh báo
Thoát mã 1 nếu có lỗi. Cảnh báo không làm hỏng, nhưng phải được giải thích trong doubts hoặc .md.
"""

import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

BANK = Path(__file__).resolve().parent
SCHEMA = json.loads((BANK / 'schema.json').read_text(encoding='utf-8'))
CAU_TRUC = {1: 3, 2: 2, 3: 2, 4: 3, 5: 1}
MAY_KIEM = {'NUM', 'EXPR', 'EXPR_STEPS', 'COND', 'INEQ', 'SYS', 'WORD_SYS', 'TRIG_REAL', 'GEO_NUM', 'ADV'}
EPS = 1e-9


# ------------------------------------------------------------ kiểm schema
def _validator():
    try:
        import jsonschema
    except ImportError:
        return None, 'tự kiểm (không có thư viện jsonschema)'
    return jsonschema.Draft202012Validator(SCHEMA), 'jsonschema (Draft 2020-12)'


def _type_ok(val, t):
    if isinstance(t, list):
        return any(_type_ok(val, u) for u in t)
    return {
        'object': isinstance(val, dict),
        'array': isinstance(val, list),
        'string': isinstance(val, str),
        'integer': isinstance(val, int) and not isinstance(val, bool),
        'number': isinstance(val, (int, float)) and not isinstance(val, bool),
        'boolean': isinstance(val, bool),
        'null': val is None,
    }[t]


def tu_kiem(val, sch, path='$'):
    """Bộ kiểm dự phòng: đúng các từ khoá mà schema.json dùng."""
    errs = []
    if 'type' in sch and not _type_ok(val, sch['type']):
        return [f'{path}: phải có kiểu {sch["type"]}, đang là {type(val).__name__}']
    if 'const' in sch and val != sch['const']:
        errs.append(f'{path}: phải bằng {sch["const"]!r}')
    if 'enum' in sch and val not in sch['enum']:
        errs.append(f'{path}: {val!r} không thuộc {sch["enum"]}')
    if isinstance(val, str):
        if len(val) < sch.get('minLength', 0):
            errs.append(f'{path}: chuỗi rỗng')
        if 'pattern' in sch and not re.search(sch['pattern'], val):
            errs.append(f'{path}: {val!r} không khớp {sch["pattern"]}')
    if isinstance(val, (int, float)) and not isinstance(val, bool):
        if 'minimum' in sch and val < sch['minimum']:
            errs.append(f'{path}: nhỏ hơn {sch["minimum"]}')
        if 'maximum' in sch and val > sch['maximum']:
            errs.append(f'{path}: lớn hơn {sch["maximum"]}')
        if 'multipleOf' in sch and abs(val / sch['multipleOf'] - round(val / sch['multipleOf'])) > EPS:
            errs.append(f'{path}: không là bội của {sch["multipleOf"]}')
    if isinstance(val, list):
        if len(val) < sch.get('minItems', 0):
            errs.append(f'{path}: cần ít nhất {sch["minItems"]} phần tử')
        if sch.get('uniqueItems') and len(set(map(json.dumps, val))) != len(val):
            errs.append(f'{path}: có phần tử trùng')
        if 'items' in sch:
            for i, v in enumerate(val):
                errs += tu_kiem(v, sch['items'], f'{path}[{i}]')
    if isinstance(val, dict):
        for k in sch.get('required', []):
            if k not in val:
                errs.append(f'{path}: thiếu trường "{k}"')
        props = sch.get('properties', {})
        for k, v in val.items():
            if k in props:
                errs += tu_kiem(v, props[k], f'{path}.{k}')
            elif sch.get('additionalProperties') is False:
                errs.append(f'{path}: trường lạ "{k}" (schema không cho thêm trường)')
    for sub in sch.get('allOf', []):
        if 'if' in sub and not tu_kiem(val, sub['if'], path):
            errs += tu_kiem(val, sub.get('then', {}), path)
    return errs


# ------------------------------------------------------------ kiểm thêm
def nhan(x):
    return f'Đề {x.get("de")} – Câu {x.get("cau")}{(" " + x["y"]) if x.get("y") else ""}'


def chua_khong_chac(x):
    s = json.dumps({k: v for k, v in x.items() if k != 'doubts'}, ensure_ascii=False)
    return '[không chắc' in s


def kiem_them(x):
    loi, canh = [], []
    d = x.get('diem')
    steps = x.get('steps') or []
    if isinstance(d, (int, float)):
        sd = [s.get('diem') for s in steps if isinstance(s, dict)]
        if any(v is None for v in sd):
            loi.append('ý có điểm nhưng có bước chưa ghi điểm')
        elif abs(sum(sd) - d) > EPS:
            loi.append(f'tổng điểm các bước = {sum(sd):g} ≠ điểm của ý = {d:g}')
    elif d is None and not x.get('doubts'):
        loi.append('diem = null nhưng doubts trống (phải ghi "đề không ghi điểm")')
    if x.get('cau') == 5 and x.get('nhom') != 'NANG_CAO':
        loi.append('Câu 5 phải có nhom = "NANG_CAO"')
    if x.get('nhom') == 'NANG_CAO' and x.get('cau') != 5:
        canh.append('nhom NANG_CAO ở câu khác Câu 5: kiểm lại')
    if x.get('type') == 'ADV' and x.get('cau') != 5:
        canh.append('type ADV ở câu khác Câu 5: kiểm lại')
    if chua_khong_chac(x) and not x.get('doubts'):
        loi.append('có "[không chắc: …]" trong ý nhưng doubts trống')
    if any(not isinstance(s.get('ans'), str) for s in steps if isinstance(s, dict)):
        loi.append('steps[].ans phải là chuỗi')
    v = x.get('verified')
    if v is None:
        canh.append('chưa chạy verify.py')
    elif v.get('ok') is False:
        loi.append('verify báo SAI: ' + v.get('detail', v.get('how', '')))
    elif v.get('ok') is None and x.get('type') in MAY_KIEM:
        canh.append('type máy kiểm được nhưng verify chưa kiểm: ' + v.get('detail', v.get('how', '')))
    if x.get('type') in MAY_KIEM - {'EXPR', 'EXPR_STEPS', 'ADV'} and not x.get('expr_goc'):
        canh.append('nên có expr_goc để máy kiểm đáp án')
    if not x.get('rubric'):
        canh.append('rubric trống')
    return loi, canh


def kiem_de(items):
    """Cấu trúc một đề: số ý mỗi câu và tổng điểm."""
    canh = []
    theo_de = defaultdict(list)
    for x in items:
        if isinstance(x, dict):
            theo_de[x.get('de')].append(x)
    for de, xs in sorted(theo_de.items(), key=lambda kv: str(kv[0])):
        dem = Counter(x.get('cau') for x in xs)
        lech = [f'Câu {c}: {dem.get(c, 0)} ý (chuẩn {n})' for c, n in CAU_TRUC.items() if dem.get(c, 0) != n]
        if lech:
            canh.append(f'Đề {de}: cấu trúc khác chuẩn 5 câu / 11 ý — ' + '; '.join(lech))
        if all(isinstance(x.get('diem'), (int, float)) for x in xs):
            tong = sum(x['diem'] for x in xs)
            if abs(tong - 10) > EPS:
                canh.append(f'Đề {de}: tổng điểm {tong:g} ≠ 10')
        else:
            canh.append(f'Đề {de}: có ý chưa có điểm, không cộng được tổng')
    return canh


def files_mac_dinh():
    return sorted(BANK.glob('de-*.json')) + sorted((BANK / 'sample').glob('*.json'))


def main(argv):
    files = [Path(a) if Path(a).exists() else BANK / a for a in argv] or files_mac_dinh()
    v, cach = _validator()
    print(f'Kiểm khuôn bằng: {cach}')
    tong_loi = tong_canh = tong_y = 0
    for f in files:
        print(f'\n== {f.relative_to(BANK) if f.is_relative_to(BANK) else f}')
        try:
            items = json.loads(f.read_text(encoding='utf-8'))
        except Exception as e:  # noqa: BLE001 — báo mọi lỗi đọc file
            print(f'  LỖI  không đọc được JSON: {e}')
            tong_loi += 1
            continue
        if not isinstance(items, list):
            print('  LỖI  file phải là một mảng các ý')
            tong_loi += 1
            continue
        so_file = re.match(r'de-(\d+)', f.name)
        seen = Counter()
        lech_ten = set()
        for i, x in enumerate(items):
            if v:
                loi = [f'{"/".join(map(str, e.path)) or "$"}: {e.message}' for e in
                       sorted(v.iter_errors(x), key=lambda e: list(map(str, e.path)))]
            else:
                loi = tu_kiem(x, SCHEMA)
            canh = []
            if isinstance(x, dict):
                l2, canh = kiem_them(x)
                loi += l2
                seen[(x.get('de'), x.get('cau'), x.get('y'))] += 1
                if so_file and x.get('de') != int(so_file.group(1)):
                    lech_ten.add(x.get('de'))
            ten = nhan(x) if isinstance(x, dict) else f'phần tử {i}'
            for e in loi:
                print(f'  LỖI  {ten}: {e}')
            for e in canh:
                print(f'  cảnh báo  {ten}: {e}')
            tong_loi += len(loi)
            tong_canh += len(canh)
            tong_y += 1
        if lech_ten:
            print(f'  LỖI  de = {sorted(lech_ten, key=str)} không khớp số đề trong tên file {f.name}')
            tong_loi += 1
        for k, n in seen.items():
            if n > 1:
                print(f'  LỖI  Đề {k[0]} – Câu {k[1]} {k[2] or ""}: trùng {n} lần')
                tong_loi += 1
        for c in kiem_de(items):
            print(f'  cảnh báo  {c}')
            tong_canh += 1
        mang = Counter(m for x in items if isinstance(x, dict) for m in x.get('manh') or [])
        print(f'  {len(items)} ý · tổng điểm {sum(x.get("diem") or 0 for x in items if isinstance(x, dict)):g}'
              f' · mảnh: {", ".join(f"{k}×{n}" for k, n in sorted(mang.items()))}')
    print(f'\nTổng: {len(files)} file, {tong_y} ý, {tong_loi} lỗi, {tong_canh} cảnh báo.')
    return 1 if tong_loi else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
