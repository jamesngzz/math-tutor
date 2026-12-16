// ================= Bài hình dẫn từng bước Toán 9 (D-017, bản tuyến tính) =================
// Port engine của legacy/toan7/src/guide.js sang module ES. Mỗi bài là chuỗi bước như lời chị dẫn.
// Hướng làm: chọn từ Hộp đồ nghề cố định TOOLBOX9 (giống nhau cho mọi bài, không nhắc bài).
// Tên góc, tên tam giác, cặp bằng nhau, tỉ lệ thức: em tự gõ, máy chấm bằng mô hình hình (các dãy điểm thẳng hàng).
// D-014: sai lần đầu chỉ bảo "xem lại"; sau đó lên dần mức gợi ý h1 → h2 → đáp án (mức 0–3 là số đo).
import { TOOLBOX9 as TB9, SOURCES9 as SRC9, CASE9 as CS9, GUIDES9 as GD9 } from './guide9data.js';
import { BANK } from './bankdata.js';

// Bundler chỉ hiểu `export const`: xuất lại dưới tên cũ.
export const TOOLBOX9 = TB9;
export const SOURCES9 = SRC9;
export const CASE9 = CS9;
export const GUIDES9 = GD9;
export const STEPT9 = {
  nho: 'Nhớ hướng chứng minh',
  loc: 'Lọc hướng theo đề',
  ten: 'Gọi tên góc, cạnh trên hình',
  nguoc: 'Truy ngược một bậc',
  tamgiac: 'Chọn hai tam giác, đỉnh tương ứng',
  rap: 'Ráp dữ kiện từ đề',
  tinh: 'Tính ra kết luận',
  xuoi: 'Trình bày xuôi',
};
export const LVL9 = ['Tự làm', 'Cần gợi ý hướng nhìn', 'Cần gợi ý cụ thể', 'Phải xem đáp án'];
export const GUIDE9_IDS = Object.keys(GUIDES9);

const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ---------- mô hình hình ----------
// M = { lines: [['A','F','B'], ...] } (điểm theo đúng thứ tự trên đường thẳng)
const nm = (s) =>
  String(s || '')
    .toUpperCase()
    .replace(/GÓC|∠|△|TAM GIÁC|\s/g, '')
    .replace(/[^A-Z]/g, '');
const pts = (M) => new Set(M.lines.flat());
function rayKey(M, V, P) {
  for (let i = 0; i < M.lines.length; i++) {
    const L = M.lines[i],
      a = L.indexOf(V),
      b = L.indexOf(P);
    if (a >= 0 && b >= 0 && a !== b) return i + (b > a ? '+' : '-');
  }
  return null;
}
// Mọi cách gọi tên của cùng một góc cho cùng một khoá (∠FAC = ∠BAE khi A, F, B thẳng hàng và A, E, C thẳng hàng).
export function angKey(M, s) {
  s = nm(s);
  if (s.length !== 3) return null;
  const [P, V, Q] = s;
  const r1 = rayKey(M, V, P),
    r2 = rayKey(M, V, Q);
  if (!r1 || !r2 || r1 === r2) return null;
  if (r1.slice(0, -1) === r2.slice(0, -1)) return null; // hai tia đối nhau: góc bẹt
  return V + ':' + [r1, r2].sort().join('|');
}
export function segKey(M, s) {
  s = nm(s);
  if (s.length !== 2 || s[0] === s[1]) return null;
  const P = pts(M);
  if (!P.has(s[0]) || !P.has(s[1])) return null;
  return 'S:' + [...s].sort().join('');
}
const elKey = (M, s) => {
  const t = nm(s);
  return t.length === 2 ? segKey(M, t) : t.length === 3 ? angKey(M, t) : null;
};
const isNum = (s) => /^\s*\d+([.,]\d+)?\s*°?\s*$/.test(s);
// Một dòng dữ kiện → khoá. "∠AFC = ∠AEB", "∠AFC = 90°", "∠AFC = ∠AEB = 90°", "∠BAC chung", "∠A chung", "DA = DM".
// Trả về chuỗi khoá, hoặc { vtx } (góc một chữ "∠A chung"), hoặc null nếu không đọc được.
export function factKey(M, s) {
  s = String(s || '');
  const chung = /chung/i.test(s);
  const parts = s
    .replace(/chung/gi, '')
    .split('=')
    .map((x) => x.trim())
    .filter((x) => x);
  if (!parts.length) return null;
  if (chung && parts.length === 1) {
    const t = nm(parts[0]);
    if (t.length === 1 && pts(M).has(t)) return { vtx: t };
    const k = elKey(M, t);
    return k ? k + '=' + k : null;
  }
  const nums = parts.filter(isNum),
    els = parts.filter((x) => !isNum(x)).map((x) => elKey(M, x));
  if (els.some((k) => !k) || nums.length > 1) return null;
  if (nums.length) {
    const v = parseFloat(nums[0].replace(',', '.'));
    if (els.some((k) => k.startsWith('S:'))) return null;
    if (els.length === 1) return els[0] + '=#' + v;
    if (els.length === 2) return [...els].sort().join('=');
    return null;
  }
  if (els.length !== 2) return null;
  if (els[0].startsWith('S:') !== els[1].startsWith('S:')) return null;
  return [...els].sort().join('=');
}
const collinear = (M, t) => M.lines.some((L) => [...t].every((x) => L.includes(x)));
// Đẳng thức tích hoặc tỉ lệ thức → khoá "hai tích bằng nhau". AF/AE = AC/AB ≡ AF · AB = AE · AC.
export function prodKey(M, s) {
  const t = String(s || '')
    .toUpperCase()
    .replace(/\s/g, '')
    .replace(/\^2/g, '²')
    .replace(/[·.*×]/g, '·')
    .replace(/:/g, '/');
  const sides = t.split('=');
  if (sides.length !== 2 || sides.some((x) => !x)) return null;
  const rd = (x) => {
    if (x.includes('/')) {
      const q = x.split('/');
      if (q.length !== 2) return null;
      const a = rd(q[0]),
        b = rd(q[1]);
      return a && b && !a.ratio && !b.ratio ? { ratio: true, num: a.f, den: b.f } : null;
    }
    const f = [];
    for (const p of x.split('·')) {
      const sq = p.endsWith('²');
      const k = segKey(M, sq ? p.slice(0, -1) : p);
      if (!k) return null;
      f.push(k);
      if (sq) f.push(k);
    }
    return { ratio: false, f };
  };
  const L = rd(sides[0]),
    R = rd(sides[1]);
  if (!L || !R || L.ratio !== R.ratio) return null;
  let a, b;
  if (L.ratio) {
    a = [...L.num, ...R.den];
    b = [...L.den, ...R.num];
  } else {
    a = L.f;
    b = R.f;
  }
  if (a.length !== b.length) return null;
  return { ratio: L.ratio, key: [a.sort().join('·'), b.sort().join('·')].sort().join('=') };
}
function parseNum(s) {
  const t = String(s || '')
    .replace(/°|cm|độ/gi, '')
    .replace(/\s/g, '')
    .replace(',', '.');
  if (/^-?\d+(\.\d+)?$/.test(t)) return +t;
  const m = t.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  return m && +m[2] ? +m[1] / +m[2] : null;
}
const model = (G) => ({ lines: G.lines });

// ---------- chấm một bước ----------
// r: câu trả lời của em (dạng theo kind). Trả { ok, err:[mã], msg } hoặc null khi chưa đủ để chấm.
// Mã: K (viết/gọi tên chưa đúng), L (hướng/lựa chọn sai), S (lí do sai), V (dùng điều chưa có), C (tính sai).
export function judgeStep9(M, st, r) {
  const K = st.kind;
  if (K === 'tools') {
    const miss = st.need.filter((i) => !r.includes(i)),
      bad = r.filter((i) => !st.need.includes(i) && !(st.okx || []).includes(i));
    return {
      ok: !miss.length && !bad.length,
      err: miss.length || bad.length ? ['L'] : [],
      msg:
        (miss.length ? 'Còn thiếu cách. ' : '') +
        (bad.length ? 'Có cách không dùng được cho kết luận này.' : ''),
    };
  }
  if (K === 'tool1') {
    const ok = st.need.includes(r);
    return { ok, err: ok ? [] : ['L'], msg: '' };
  }
  if (K === 'filter') {
    const ok = st.rows.every((x, i) => r[i] === x[1]);
    return { ok, err: ok ? [] : ['L'], msg: '' };
  }
  if (K === 'num') {
    const v = parseNum(r);
    if (v == null) return null;
    const ok = Math.abs(v - st.ans) <= (st.tol ?? 1e-9);
    return { ok, err: ok ? [] : ['C'], msg: '' };
  }
  if (K === 'angles') {
    const k = r.map((x) => angKey(M, x));
    if (k.some((x) => !x))
      return {
        ok: false,
        err: ['K'],
        msg: 'Có tên góc không đọc được trên hình (góc viết 3 chữ, đỉnh ở giữa).',
      };
    const ok = st.accept.some((acc) => {
      const A = acc.map((x) => angKey(M, x)).sort();
      return [...k].sort().join() === A.join();
    });
    return { ok, err: ok ? [] : ['K'], msg: '' };
  }
  if (K === 'seg') {
    const k = r.map((x) => segKey(M, x));
    if (k.some((x) => !x))
      return { ok: false, err: ['K'], msg: 'Tên đoạn viết 2 chữ cái là hai điểm trên hình.' };
    const ok = st.accept.some(
      (acc) =>
        [...k].sort().join() ===
        acc
          .map((x) => segKey(M, x))
          .sort()
          .join(),
    );
    return { ok, err: ok ? [] : ['K'], msg: '' };
  }
  if (K === 'tri1') {
    const t = nm(r);
    if (t.length !== 3 || new Set(t).size !== 3 || [...t].some((c) => !pts(M).has(c)))
      return { ok: false, err: ['K'], msg: 'Tên tam giác viết đúng 3 chữ cái là ba điểm trên hình.' };
    if (collinear(M, t))
      return { ok: false, err: ['K'], msg: 'Ba điểm này thẳng hàng, không phải tam giác.' };
    const ok = st.accept.some((a) => [...a].sort().join('') === [...t].sort().join(''));
    return { ok, err: ok ? [] : ['L'], msg: '' };
  }
  if (K === 'tri') {
    const t = r.map(nm);
    if (t.some((x) => x.length !== 3 || new Set(x).size !== 3))
      return { ok: false, err: ['K'], msg: 'Mỗi tam giác viết đúng 3 chữ cái.' };
    if (t.some((x) => collinear(M, x)))
      return { ok: false, err: ['K'], msg: 'Có 3 điểm thẳng hàng, không phải tam giác.' };
    const mp = {},
      inv = {};
    [...t[0]].forEach((c, i) => ((mp[c] = t[1][i]), (inv[t[1][i]] = c)));
    const fits = (m) =>
      Object.keys(m).every((k) => mp[k] === m[k]) || Object.keys(m).every((k) => inv[k] === m[k]);
    if (st.map.some(fits)) return { ok: true, err: [], msg: '' };
    for (const [m, msg] of st.nope || []) if (fits(m)) return { ok: false, err: ['V'], msg };
    const srt = (x) => [...x].sort().join('');
    const setOk = st.map.some((m) => {
      const L = srt(Object.keys(m).join('')),
        R = srt(Object.values(m).join(''));
      return (srt(t[0]) === L && srt(t[1]) === R) || (srt(t[0]) === R && srt(t[1]) === L);
    });
    return setOk
      ? { ok: false, err: ['K'], msg: 'Đúng hai tam giác, nhưng thứ tự đỉnh chưa tương ứng.' }
      : { ok: false, err: ['L'], msg: '' };
  }
  if (K === 'prod') {
    const p = prodKey(M, r);
    if (!p)
      return {
        ok: false,
        err: ['K'],
        msg:
          st.mode === 'ratio'
            ? 'Viết dạng AB/CD = EF/GH, mỗi đoạn 2 chữ cái.'
            : 'Viết dạng AB · CD = EF · GH (hoặc AB² = CD · EF).',
      };
    if (st.mode === 'ratio' && !p.ratio)
      return { ok: false, err: ['K'], msg: 'Bước này cần tỉ lệ thức (hai tỉ số bằng nhau).' };
    const ok = st.accept.some((a) => prodKey(M, a).key === p.key);
    return { ok, err: ok ? [] : ['K'], msg: '' };
  }
  if (K === 'facts') {
    const rows = r.rows.filter((x) => String(x.f).trim());
    if (!rows.length) return null;
    // need: [[f, s]], f là chuỗi hoặc mảng phương án; một phương án là chuỗi (một dòng) hoặc mảng (đủ các dòng)
    const need = st.need.map(([f, s]) => ({
      alts: (Array.isArray(f) ? f : [f]).map((a) => (Array.isArray(a) ? a : [a]).map((x) => factKey(M, x))),
      s,
    }));
    const forb = (st.forbid || []).map((f) => factKey(M, f)),
      ext = (st.extra || []).map((f) => factKey(M, f));
    const err = new Set(),
      msgs = [],
      got = new Set();
    for (const x of rows) {
      let k = factKey(M, x.f);
      if (k && typeof k === 'object') {
        const v = k.vtx;
        k = need
          .flatMap((n) => n.alts.flat())
          .find((z) => z.startsWith(v + ':') && z.split('=')[0] === z.split('=')[1]);
        if (!k) {
          err.add('S');
          msgs.push(`"${esc(x.f)}" chưa có căn cứ.`);
          continue;
        }
      }
      if (!k) {
        err.add('K');
        msgs.push(`"${esc(x.f)}" chưa viết đúng dạng (ví dụ ∠ABC = ∠DEF, ∠ABC = 90° hoặc AB = CD).`);
        continue;
      }
      if (forb.includes(k)) {
        err.add('V');
        msgs.push(`"${esc(x.f)}" là điều suy ra sau, chưa có.`);
        continue;
      }
      const n = need.find((z) => z.alts.some((a) => a.includes(k)));
      if (n) {
        if (x.s == null || !n.s.includes(x.s)) {
          err.add('S');
          msgs.push(`"${esc(x.f)}": lí do chưa đúng.`);
        } else got.add(k);
        continue;
      }
      if (ext.includes(k)) continue;
      err.add('S');
      msgs.push(`"${esc(x.f)}" chưa có căn cứ.`);
    }
    const done = need.filter((n) => n.alts.some((a) => a.every((k) => got.has(k)))).length;
    if (done < need.length) {
      if (!err.size) msgs.push('Còn thiếu dữ kiện.');
      err.add('L');
    }
    if (st.kase != null && r.kase !== st.kase) {
      err.add('K');
      msgs.push('Trường hợp chưa đúng.');
    }
    return { ok: !err.size, err: [...err], msg: msgs.slice(0, 3).join(' ') };
  }
  if (K === 'order') {
    if (r.length !== st.lines.length) return null;
    const pos = {};
    r.forEach((id, i) => (pos[id] = i));
    const ok = st.lines.every(([id, , deps]) => deps.every((d) => pos[d] < pos[id]));
    return { ok, err: ok ? [] : ['L'], msg: ok ? '' : 'Có dòng dùng điều chưa có ở các dòng phía trên.' };
  }
  return null;
}

// Đáp án mẫu của một bước, đúng dạng em nhập (dùng cho test và cho người soạn kiểm bài).
export function sample9(st) {
  const K = st.kind;
  if (K === 'tools') return [...st.need];
  if (K === 'tool1') return st.need[0];
  if (K === 'filter') return st.rows.map((x) => x[1]);
  if (K === 'num') return String(st.ans);
  if (K === 'angles' || K === 'seg') return [...st.accept[0]];
  if (K === 'tri1') return st.accept[0];
  if (K === 'tri') {
    const m = st.map[0];
    return [Object.keys(m).join(''), Object.values(m).join('')];
  }
  if (K === 'prod') return st.accept[0];
  if (K === 'facts')
    return {
      rows: st.need.flatMap(([f, s]) => {
        const a = Array.isArray(f) ? f[0] : f;
        return (Array.isArray(a) ? a : [a]).map((x) => ({
          f: x.includes('°') ? '∠' + x : '∠' + x.replace('= ', '= ∠'),
          s: s[0],
        }));
      }),
      kase: st.kase ?? null,
    };
  if (K === 'order') return st.lines.map((l) => l[0]);
  return null;
}

// Hình và đề của một bài (lấy từ ngân hàng Câu IV).
export function guideFig9(id) {
  const G = GUIDES9[id];
  const it = (BANK['BAI:CAU4'] || []).find((x) => x.id === G.src);
  if (!it) return { de: '', hinh: null };
  const hinh = G.them ? { ...it.fig, net_dut: [...(it.fig.net_dut || []), ...G.them] } : it.fig;
  return { de: String(it.de).split(/<br>\s*<i>Phần chứng minh/)[0], hinh };
}

const CSS = `<style>
.g9-sel{font:inherit;padding:8px 10px;border:1.5px solid #b8c6be;border-radius:10px;background:#fff;max-width:100%;min-height:40px}
.g9-fr{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:6px 0}
.g9-ord{margin:8px 0;padding-left:22px}
.g9-sym{font-size:20px;font-weight:600}
.g9-grid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:24px;align-items:start}
.g9-main,.g9-side{min-width:0}.g9-side{position:sticky;top:88px}
.g9-ctx .fig{max-width:100%;margin:10px auto}
.card.stp.g9-cur{border:1px solid var(--line);border-top:4px solid var(--g);border-radius:var(--r-l);background:#fff;padding:22px 26px;margin:0 0 16px}
.g9-sh{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
.g9-n{font-weight:800;color:var(--g)}
.g9-prog{height:6px;background:var(--line2);border-radius:6px;overflow:hidden;margin:8px 0 12px}
.g9-prog i{display:block;height:100%;background:linear-gradient(90deg,var(--g),#22a35a)}
.g9-main>.stp.ok{background:#fff;border:1px solid var(--line);border-left:4px solid #2f9e64;border-radius:var(--r);margin:0 0 10px;padding:10px 14px}
@media (max-width:980px){.g9-grid{grid-template-columns:minmax(0,1fr)}.g9-side{position:static;order:-1}}
</style>`;

// ---------- chạy một bài ----------
// root: phần tử chứa. opts: { ev(name, data), onDone({id, lv, fx}), fig(hinh) → svg, state, save(state|null), title, onExit }
// state: tiến độ đã lưu ({ id, i, lv, fx }); bài làm tiếp từ bước i nếu state.id === id. save(null) khi xong.
export function runGuide9(root, id, opts = {}) {
  const G = GUIDES9[id];
  if (!G) throw new Error('Không có bài dẫn ' + id);
  const M = model(G);
  const ev = opts.ev || (() => {});
  const save = opts.save || (() => {});
  const fig = opts.fig || (() => '');
  const { de, hinh } = guideFig9(id);
  const st0 = opts.state;
  const run =
    st0 && st0.id === id && Number.isInteger(st0.i)
      ? { id, i: st0.i, lv: [...(st0.lv || [])], fx: [...(st0.fx || [])] }
      : { id, i: 0, lv: [], fx: [] };
  ev('guide_start', { gid: id, at_step: run.i });
  save({ ...run });
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => root.querySelectorAll(s);
  const ctx = `<div class="qq de">${de}</div>${hinh ? fig(hinh) : ''}${G.truoc ? `<p class="small mut">${esc(G.truoc)}</p>` : ''}<div class="ask"><b>Chứng minh:</b> ${esc(G.ask)}</div>`;
  const nbook = () =>
    G.steps[run.i] && G.steps[run.i].t === 'xuoi'
      ? ''
      : G.steps
          .slice(0, run.i)
          .map(
            (s, i) =>
              `<div class="stp ok"><span class="small mut">${esc(STEPT9[s.t])}</span> ${
                run.lv[i]
                  ? `<span class="small warn">${LVL9[run.lv[i]]}</span>`
                  : run.fx[i]
                    ? '<span class="small mut">Tự sửa sau khi xem lại</span>'
                    : ''
              }<div class="sol">${s.sol}</div></div>`,
          )
          .join('');

  const step = () => {
    if (run.i >= G.steps.length) {
      save(null);
      ev('guide_done', { gid: id, lv: run.lv, fx: run.fx });
      return opts.onDone && opts.onDone({ id, lv: run.lv.slice(), fx: run.fx.slice() });
    }
    const st = G.steps[run.i];
    const K = st.kind;
    let lv = 0,
      tries = 0;
    let resp =
      K === 'tools' || K === 'order'
        ? []
        : K === 'filter'
          ? st.rows.map(() => null)
          : K === 'facts'
            ? { rows: [{ f: '', s: null }], kase: null }
            : null;
    const t0 = Date.now();
    const nIn = K === 'angles' || K === 'seg' ? st.accept[0].length : K === 'tri' ? 2 : 1;
    const box = (i, ml, sym) =>
      `${sym ? `<span class="g9-sym">${sym}</span>` : ''}<input type="text" class="inp box" data-g="${i}" maxlength="${ml}" autocomplete="off" autocapitalize="characters" aria-label="Ô ${i + 1}">`;
    let ans = '';
    if (K === 'tools' || K === 'tool1')
      ans = `<p class="small mut">Hộp đồ nghề (giống nhau ở mọi bài)${K === 'tools' ? ' · chọn được nhiều ô' : ' · chọn 1 ô'}</p><div class="opts">${TOOLBOX9.map((t, i) => `<button type="button" class="opt" data-i="${i}">${esc(t)}</button>`).join('')}</div>`;
    if (K === 'filter')
      ans = st.rows
        .map(
          (r, i) =>
            `<div class="g9-fr"><b>${esc(r[0])}</b>${['Thử', 'Loại'].map((c) => `<button type="button" class="opt" data-r="${i}" data-c="${c}">${c}</button>`).join('')}</div>`,
        )
        .join('');
    if (K === 'angles')
      ans = `<div class="row">${Array.from({ length: nIn }, (_, i) => box(i, 6, '∠')).join('<span>và</span>')}</div><p class="small mut">Gõ 3 chữ cái, đỉnh của góc ở giữa. Ví dụ: ABC.</p>`;
    if (K === 'seg')
      ans = `<div class="row">${Array.from({ length: nIn }, (_, i) => box(i, 4, '')).join('<span>và</span>')}</div><p class="small mut">Gõ tên đoạn bằng 2 chữ cái. Ví dụ: AB.</p>`;
    if (K === 'tri1') ans = `<div class="row">${box(0, 6, '△')}</div>`;
    if (K === 'tri')
      ans = `<div class="row">${box(0, 6, '△')}<span class="g9-sym">${st.rel || '∽'}</span>${box(1, 6, '△')}</div>`;
    if (K === 'num')
      ans = `<div class="row"><input type="text" class="inp" data-g="0" autocomplete="off"> ${esc(st.unit || '')}</div>`;
    if (K === 'prod')
      ans = `<div class="row"><input type="text" class="inp wide" data-g="0" autocomplete="off" autocapitalize="characters"><button type="button" class="btn sm" data-key="·">·</button><button type="button" class="btn sm" data-key="/">/</button><button type="button" class="btn sm" data-key="²">²</button></div>`;
    if (K === 'facts')
      ans = `<div id="g9rows"></div><button type="button" class="btn sm" id="g9add">+ thêm dòng</button><p class="small mut">Mỗi dòng một điều, ví dụ: ∠ABC = ∠DEF, ∠ABC = 90°, ∠ABC chung, hoặc AB = CD. Bấm nút ∠ để thêm kí hiệu góc.</p>${
        st.kase != null
          ? `<p class="small"><b>Trường hợp đồng dạng:</b></p><div class="opts">${CASE9.map((c, i) => `<button type="button" class="opt" data-k="${i}">${c}</button>`).join('')}</div>`
          : ''
      }`;
    if (K === 'order') {
      const ids = st.lines.map((l) => l[0]);
      const sh = ids.map((x, i) => ids[(i * 5 + 3) % ids.length]); // xáo cố định, không cần ngẫu nhiên
      const order = new Set(sh).size === ids.length ? sh : [...ids].reverse();
      ans = `<ol class="g9-ord" id="g9out"></ol><div class="opts">${order.map((o) => `<button type="button" class="opt" data-o="${o}">${esc(st.lines.find((l) => l[0] === o)[1])}</button>`).join('')}</div><button type="button" class="btn sm" id="g9clr">Xếp lại</button>`;
    }
    root.innerHTML = `${CSS}<div class="g9-grid"><div class="g9-main">${nbook()}<div class="card stp cur g9-cur"><div class="g9-sh"><span class="g9-n">Bước ${run.i + 1}/${G.steps.length}</span><span class="small mut">${esc(STEPT9[st.t])}</span></div><div class="g9-prog" aria-hidden="true"><i style="width:${Math.round((run.i / G.steps.length) * 100)}%"></i></div><div class="qq">${st.q}</div>${ans}<div id="g9fb" aria-live="polite"></div><div class="row" id="g9acts"><button type="button" class="btn pri" id="g9chk">Kiểm tra</button><button type="button" class="btn" id="g9hn">Gợi ý</button>${opts.onExit ? '<button type="button" class="btn ghost" id="g9out2">Thoát (lưu tiến độ)</button>' : ''}</div></div></div><aside class="g9-side"><div class="card g9-ctx"><div class="eyebrow">${esc(opts.title || 'Đề bài và hình')}</div>${ctx}</div></aside></div>`;
    const fb = (cls, h) => ($('#g9fb').innerHTML = `<div class="${cls}">${h}</div>`);
    if (opts.onExit) $('#g9out2').onclick = () => opts.onExit({ ...run });
    $$('.opt[data-i]').forEach(
      (b) =>
        (b.onclick = () => {
          const i = +b.dataset.i;
          if (K === 'tools') {
            const k = resp.indexOf(i);
            if (k >= 0) resp.splice(k, 1);
            else resp.push(i);
            b.classList.toggle('on', k < 0);
          } else {
            resp = i;
            $$('.opt[data-i]').forEach((x) => x.classList.toggle('on', x === b));
          }
        }),
    );
    $$('[data-r]').forEach(
      (b) =>
        (b.onclick = () => {
          const r = +b.dataset.r;
          resp[r] = b.dataset.c;
          $$(`[data-r="${r}"]`).forEach((x) => x.classList.toggle('on', x === b));
        }),
    );
    const insert = (el, ch) => {
      const p = el.selectionStart ?? el.value.length;
      el.value = el.value.slice(0, p) + ch + el.value.slice(p);
      el.focus();
      el.setSelectionRange(p + ch.length, p + ch.length);
      el.dispatchEvent(new CustomEvent('input'));
    };
    $$('[data-key]').forEach((b) => (b.onclick = () => insert($('[data-g="0"]'), b.dataset.key)));
    if (K === 'facts') {
      const draw = () => {
        $('#g9rows').innerHTML = resp.rows
          .map(
            (x, i) =>
              `<div class="g9-fr"><button type="button" class="btn sm" data-ang="${i}">∠</button><input type="text" class="inp wide" data-f="${i}" value="${esc(x.f)}" autocomplete="off" autocapitalize="characters" aria-label="Dòng ${i + 1}"><select class="g9-sel" data-s="${i}" aria-label="Lấy từ đâu"><option value="">Lấy từ đâu?</option>${SOURCES9.map((s, j) => `<option value="${j}"${x.s === j ? ' selected' : ''}>${esc(s)}</option>`).join('')}</select></div>`,
          )
          .join('');
        $$('[data-f]').forEach((el) => (el.oninput = () => (resp.rows[+el.dataset.f].f = el.value)));
        $$('[data-s]').forEach(
          (el) => (el.onchange = () => (resp.rows[+el.dataset.s].s = el.value === '' ? null : +el.value)),
        );
        $$('[data-ang]').forEach((b) => (b.onclick = () => insert($(`[data-f="${b.dataset.ang}"]`), '∠')));
      };
      draw();
      $('#g9add').onclick = () => {
        if (resp.rows.length < 6) {
          resp.rows.push({ f: '', s: null });
          draw();
        }
      };
      $$('[data-k]').forEach(
        (b) =>
          (b.onclick = () => {
            resp.kase = +b.dataset.k;
            $$('[data-k]').forEach((x) => x.classList.toggle('on', x === b));
          }),
      );
    }
    if (K === 'order') {
      const drawO = () => {
        $('#g9out').innerHTML = resp.length
          ? resp.map((o) => `<li>${esc(st.lines.find((l) => l[0] === o)[1])}</li>`).join('')
          : '<span class="small mut">Bấm các dòng bên dưới theo thứ tự.</span>';
        $$('[data-o]').forEach((b) => (b.disabled = resp.includes(b.dataset.o)));
      };
      $$('[data-o]').forEach(
        (b) =>
          (b.onclick = () => {
            resp.push(b.dataset.o);
            drawO();
          }),
      );
      $('#g9clr').onclick = () => {
        resp = [];
        drawO();
      };
      drawO();
    }
    const gv = () => {
      const ins = [...$$('[data-g]')].map((x) => x.value);
      if (K === 'angles' || K === 'seg' || K === 'tri') return ins;
      if (K === 'tri1' || K === 'num' || K === 'prod') return ins[0];
      return resp;
    };
    const finish = () => {
      run.lv[run.i] = lv;
      run.fx[run.i] = lv === 0 && tries > 1;
      run.i++;
      save({ ...run });
      step();
    };
    const next = (label) => {
      $('#g9acts').innerHTML = `<button type="button" class="btn pri" id="g9nx">${label}</button>`;
      $('#g9nx').onclick = finish;
    };
    const reveal = () => {
      lv = 3;
      fb('sol', '<b>Đáp án bước này:</b> ' + st.sol);
      next('Đi tiếp');
    };
    const logStep = (a, res) =>
      ev('guide_step', {
        gid: id,
        step: run.i + 1,
        st: st.t,
        kind: K,
        a: typeof a === 'string' ? a : JSON.stringify(a),
        ok: !!(res && res.ok),
        e: res ? res.err : ['H'],
        lv,
        tries,
        ms: Date.now() - t0,
      });
    $('#g9hn').onclick = () => {
      lv = Math.min(lv + 1, 3);
      logStep('(bấm gợi ý)', null);
      if (lv >= 3) reveal();
      else fb('hint', lv === 1 ? '<b>Gợi ý:</b> ' + st.h1 : '<b>Gợi ý thêm:</b> ' + st.h2);
    };
    $('#g9chk').onclick = () => {
      const r = gv();
      if (
        (Array.isArray(r) && (K === 'angles' || K === 'seg' || K === 'tri') && r.some((x) => !nm(x))) ||
        ((K === 'tri1' || K === 'prod' || K === 'num') && !String(r).trim())
      )
        return fb('hint', 'Em điền cho đủ các ô.');
      if (
        (K === 'tools' && !r.length) ||
        (K === 'tool1' && r == null) ||
        (K === 'filter' && r.some((x) => x == null))
      )
        return fb('hint', 'Hãy chọn đủ đáp án.');
      if (K === 'facts' && st.kase != null && r.kase == null)
        return fb('hint', 'Em chọn trường hợp đồng dạng.');
      const res = judgeStep9(M, st, r);
      if (!res) return fb('hint', K === 'order' ? 'Em xếp hết các dòng.' : 'Em điền cho đủ.');
      tries++;
      logStep(r, res);
      if (res.ok) {
        fb('okb', '<b>Đúng rồi.</b> ' + st.sol);
        return next('Bước tiếp');
      }
      // sai lần 1 khi chưa xin gợi ý: chỉ bảo xem lại (D-014); sửa được vẫn tính là tự làm (0*)
      if (tries === 1 && lv === 0) return fb('nob', '<b>Chưa đúng, em xem lại.</b> ' + (res.msg || ''));
      lv = Math.min(lv + 1, 3);
      if (lv >= 3) return reveal();
      fb('hint', (res.msg ? res.msg + ' ' : '') + '<b>Gợi ý:</b> ' + (lv === 1 ? st.h1 : st.h2));
    };
  };
  step();
  return run;
}
