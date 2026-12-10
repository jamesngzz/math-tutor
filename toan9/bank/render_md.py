"""Sinh file .md để giáo viên duyệt từ file .json của ngân hàng đề Toán 9 (cùng tên, cạnh file .json).

Chạy:  python3 toan9/bank/render_md.py                 # mọi toan9/bank/de-*.json và sample/*.json
       python3 toan9/bank/render_md.py de-03.json      # chỉ file nêu tên
File .json là bản gốc; .md luôn sinh lại từ .json, không sửa tay (sửa tay sẽ mất ở lần sinh sau).
Đầu .md: bảng tóm tắt, danh sách chỗ không chắc (doubts), danh sách ý máy không kiểm được hoặc kiểm sai.
"""

import json
import sys
from collections import Counter
from pathlib import Path

BANK = Path(__file__).resolve().parent


def d(v):
    return '—' if v is None else f'{v:g}'.replace('.', ',')


def nhan(x):
    return f'Câu {x["cau"]}' + (f' – ý {x["y"]}' if x.get('y') else '')


def trang_thai(x):
    v = x.get('verified')
    if not v:
        return 'chưa kiểm'
    return {True: 'máy ✔', False: '**máy SAI**', None: 'người duyệt'}[v.get('ok')]


def render(items, ten):
    de = sorted({x['de'] for x in items})
    nguon = sorted({x['nguon'] for x in items})
    out = [f'# Ngân hàng đề Toán 9 — {ten}', '',
           f'Nguồn: {"; ".join(nguon)}. File máy đọc: `{ten}.json` (bản gốc; file này sinh bằng `render_md.py`).', '',
           '## Tóm tắt', '',
           f'- Đề: {", ".join(map(str, de))} · số ý: **{len(items)}** · tổng điểm: **{d(sum(x["diem"] or 0 for x in items))}**',
           f'- Máy kiểm đúng: **{sum(1 for x in items if (x.get("verified") or {}).get("ok") is True)}**'
           f' · máy kiểm SAI: **{sum(1 for x in items if (x.get("verified") or {}).get("ok") is False)}**'
           f' · cần người duyệt: **{sum(1 for x in items if (x.get("verified") or {}).get("ok") is None)}**'
           f' · có chỗ không chắc: **{sum(1 for x in items if x.get("doubts"))}**', '',
           '| Đề | Ý | Điểm | Dạng | Mảnh | Kiểm | Không chắc |', '| --- | --- | --- | --- | --- | --- | --- |']
    for x in items:
        out.append(f'| {x["de"]} | {nhan(x)} | {d(x["diem"])} | {x["type"]} | {", ".join(x["manh"])} | '
                   f'{trang_thai(x)} | {len(x.get("doubts") or [])} |')
    dem = Counter(x['type'] for x in items)
    out += ['', 'Theo dạng: ' + ' · '.join(f'{k} {n}' for k, n in sorted(dem.items())), '']
    out += ['### Chỗ không chắc / cần chị duyệt', '']
    nghi = [(x, s) for x in items for s in (x.get('doubts') or [])]
    out += [f'- **Đề {x["de"]} – {nhan(x)}**: {s}' for x, s in nghi] or ['- (không có)']
    out += ['', '### Ý máy không kiểm được hoặc kiểm sai', '']
    can = [x for x in items if (x.get('verified') or {}).get('ok') is not True]
    out += [f'- **Đề {x["de"]} – {nhan(x)}** ({x["type"]}): {trang_thai(x)} — '
            f'{(x.get("verified") or {}).get("how", "chưa chạy verify.py")}' for x in can] or ['- (không có)']
    cur_de = None
    for x in items:
        if x['de'] != cur_de:
            cur_de = x['de']
            out += ['', f'## ĐỀ {cur_de}']
        tag = ' — **NÂNG CAO (chủ đề riêng)**' if x.get('nhom') == 'NANG_CAO' else ''
        out += ['', f'### {nhan(x)} · {d(x["diem"])} điểm · {x["type"]} · {", ".join(x["manh"])}{tag}', '',
                f'**Đề:** {x["text"]}', '']
        if x.get('figure'):
            out += [f'**Hình:** {x["figure"]["mo_ta"]}' + (f' (`{x["figure"]["anh"]}`)' if x['figure'].get('anh') else ''), '']
        out += [f'**Đáp án:** `{x["answer"]}`', '']
        if x.get('expr_goc'):
            out += [f'**Dạng máy (expr_goc):** `{x["expr_goc"]}`', '']
        if x.get('dieu_kien'):
            out += [f'**Điều kiện:** {x["dieu_kien"]}', '']
        out += ['**Các bước:**']
        out += [f'{i}. {s["q"]} → `{s["ans"]}` ({d(s["diem"])} đ)' for i, s in enumerate(x['steps'], 1)]
        if x.get('rubric'):
            out += ['', '**Hướng dẫn chấm:** ' + ' · '.join(x['rubric'])]
        if x.get('trap'):
            out += ['', '**Lỗi hay gặp:** ' + ' · '.join(x['trap'])]
        v = x.get('verified')
        out += ['', '**Kiểm:** ' + (f'{trang_thai(x)} — {v["how"]}' + (f' — {v["detail"]}' if v.get('detail') else '')
                                    if v else 'chưa chạy verify.py')]
        if x.get('doubts'):
            out += ['', '**Không chắc:** ' + ' · '.join(x['doubts'])]
    return '\n'.join(out) + '\n'


def main(argv):
    files = [Path(a) if Path(a).exists() else BANK / a for a in argv] or \
        sorted(BANK.glob('de-*.json')) + sorted((BANK / 'sample').glob('*.json'))
    for f in files:
        items = json.loads(f.read_text(encoding='utf-8'))
        f.with_suffix('.md').write_text(render(items, f.stem), encoding='utf-8')
        print(f'→ {f.with_suffix(".md")}')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
