import json,collections,sys
d='/tmp/de610s/'
g={}
for f in ['build1.py','build2.py','build3.py','build4.py','build5.py']:
    exec(open(d+f,encoding='utf-8').read(),g)
I=g['I']
out='/Users/admin/data teencare/toán/toan7-p1-claude-code/docs/de-cuong/'
json.dump(I,open(out+'de-06-10.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(I))
C=collections.Counter
L=[]
L.append('# Đề cương ôn HKI Toán 7 — Đề 6 đến Đề 10 (nội dung cho web luyện tập)\n')
L.append('Nguồn: `15 ĐỀ ÔN HKI LỚP 7c.pdf`, trang 4–8. File máy đọc: `de-06-10.json` (cùng nội dung). Điểm từng ý là điểm cả bài chia đều (đề chỉ ghi điểm cả bài).\n')
L.append('## Tóm tắt\n')
L.append('| Đề | Số ý |\n|---|---|')
for k,v in sorted(C(i['de'] for i in I).items()): L.append(f'| Đề {k} | {v} |')
L.append(f'| **Tổng** | **{len(I)}** |\n')
L.append('| Dạng (`type`) | Số ý |\n|---|---|')
for k,v in C(i['type'] for i in I).most_common(): L.append(f'| {k} | {v} |')
nv=sum(1 for i in I if i['verified']['python'])
nf=[i for i in I if i['new_format_needed']]
L.append(f'\n- Số ý đã kiểm bằng Python: **{nv}/{len(I)}** (các ý chứng minh hình còn lại: kiểm số bằng toạ độ hình mẫu khi có ghi).')
L.append(f'- Số ý cần dạng/thao tác web mới: **{len(nf)}**\n')
grp=collections.OrderedDict()
for i in nf:
    for n in i['new_format_needed']: grp.setdefault(n,[]).append(f"Đ{i['de']}-B{i['bai']}{i['y']}")
L.append('### Dạng / thao tác web mới cần làm\n')
for n,ids in grp.items(): L.append(f'- {n} — ở: {", ".join(ids)}')
L.append('\n### Chỗ chưa chắc ([không chắc] và ghi chú cần giáo viên chốt)\n')
for i in I:
    for dd in (i['doubts'] or []): L.append(f"- Đ{i['de']}-B{i['bai']}{i['y']}: {dd}")
def fmt_steps(i):
    s=i['steps'];o=[]
    for n,st in enumerate(s,1):
        if 'lam' in st: o.append(f"{n}. {st['lam']} → **{st['ket_qua']}**")
        elif 'thao_tac' in st: o.append(f"{n}. *{st['thao_tac']}* → **{st['sau_buoc']}**")
        else:
            t=st.get('t');parts=[]
            if t: parts.append(f'[{t}]')
            if 'q' in st: parts.append(st['q'])
            for key in ('ten','need','okx','accept','rows','dap_an','chap_nhan_them','forbid','kase','options','ans','ghi_chu','tam_thay'):
                if key in st and key!='q': parts.append(f'{key}: {json.dumps(st[key],ensure_ascii=False)}')
            if 'lines' in st: parts.append('dòng (id, nội dung, phải đứng sau): '+'; '.join(f"{a}) {b} ⟵ {','.join(c) or '—'}" for a,b,c in st['lines']))
            o.append(f"{n}. "+' · '.join(parts))
    return '\n'.join(o)
cur=None;curb=None
for i in I:
    if i['de']!=cur: cur=i['de'];curb=None;L.append(f"\n---\n\n## ĐỀ {cur}\n")
    if i['bai']!=curb: curb=i['bai'];L.append(f"\n### Bài {curb}\n")
    L.append(f"#### Ý {i['y'] or '(cả bài)'} — {i['diem']} đ — `{i['type']}`" + (f" — có sẵn: {i['existing']}" if i['existing'] else ''))
    L.append(f"\n**Đề:** {i['text']}\n")
    if i['figure']:
        f=i['figure'];L.append('**Hình/biểu đồ:** '+(f.get('mo_ta') or f.get('loai',''))+('' if 'mo_ta' in f else ''))
        L.append('```json\n'+json.dumps(f,ensure_ascii=False)+'\n```')
    L.append(f"**Đáp án:** {i['answer']}\n")
    L.append(f"**Lời giải:** {i['solution']}\n")
    L.append('**Các bước máy chấm:**\n'+fmt_steps(i)+'\n')
    v=i['verified'];L.append(f"**Kiểm:** {'Python ✔' if v['python'] else 'không phải phép tính số'} — {v['how']}\n")
    if i['new_format_needed']: L.append('**Cần dạng mới:** '+'; '.join(i['new_format_needed'])+'\n')
    if i['doubts']: L.append('**Chưa chắc / ghi chú:** '+' '.join(i['doubts'])+'\n')
open(out+'de-06-10.md','w',encoding='utf-8').write('\n'.join(L))
print(nv,len(nf))
