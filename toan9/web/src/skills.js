// Các dạng để tự luyện Toán 9 HK1 (Kết nối tri thức tập 1, phạm vi ở toan9/PHAM-VI-HK1.md).
// Mỗi dạng: { id, name, ch, gen(rng, { disc }) → câu }. Câu ở một khuôn chung để giao diện và máy chấm dùng chung:
//   { q, fig?, kind: 'ans' | 'expr' | 'two' | 'round' | 'choice', key/errs (ans), fn/forb/errFns (expr),
//     labels/key/errs (two), dig/exact/alt/unit (round), choices/ans/errs (choice), disc, hint, sol }
// disc = câu "dễ nhầm": làm theo quy tắc sai hay gặp sẽ ra đáp án sai.
// steps = các bước dẫn sau khi em sai lần 2 (steps9.js chạy): [{ ask, kind, …khuôn chấm của gradeY, hint, show, pre?, unit? }].
//   kind: 'ans' (key/errs/keys?) | 'num' (acc/errs) | 'expr' (fn/forb/errFns) | 'choice' (choices/ans) | 'two' | 'round'.
//   show = kết quả đúng của bước, viết đúng như em gõ (hiện khi em sai bước đó hai lần). Bước cuối chấm y như câu hỏi.
// Dạng bài và bối cảnh lấy theo đề tham khảo, đề khảo sát HK1 Hà Nội 2026–2027 (xem toan9/bank/REFERENCES.md).
import { F, fr, sq, ri, pick, lin, mn, fh, isDec } from '../../generators/core.js';
import { PIECES } from '../../generators/gen9.js';
import { EXTRA } from './extra.js';
import { keyOf, gradeAns, showAns, parseNum } from './ans.js';
import { cau1, cau2b, cau3 } from './bai.js';

const N = (z) => new F(z);
const sx = sq('x');
const sg = (c, s = '') => (c === 0 ? '' : c > 0 ? ` + ${c}${s}` : ` − ${-c}${s}`);
const dec = (x) => String(x).replace('.', ',');
const vtx = (f) => (f.d === 1 ? String(f.n).replace('-', '−') : fr(String(f.n).replace('-', '−'), f.d));

// ---------- bọc các máy sinh câu sẵn có (gen9.js, extra.js) vào khuôn chung ----------
function wrap(P, id) {
  return (rng, o = {}) => {
    const it = P.gen(rng, o);
    const q = String(it.q).replace(/<br>\s*Nghiệm của bất phương trình có dạng x ▢ a\./, '');
    const disc = P.disc ? P.disc(it) : !!o.disc;
    let out;
    if (it.kind === 'choice')
      out = {
        q,
        kind: 'choice',
        choices: it.choices,
        ans: it.ans,
        errs: it.errs,
        disc,
        hint: it.hint,
        sol: it.sol,
        fig: it.fig,
      };
    else {
      const { key, errs } = keyOf(it);
      const extra = id === 'C6' ? [[{ t: 'UNDEF' }, 'CBNEG', 'Số âm vẫn có căn bậc ba']] : [];
      out = { q, kind: 'ans', key, errs: [...errs, ...extra], disc, hint: it.hint, sol: it.sol, fig: it.fig };
    }
    out.steps = STEPS[id] ? STEPS[id](it, out) : null;
    return out;
  };
}

// ---------- bước dẫn sau khi sai (giống "tìm x từng bước" của Toán 7) ----------
// Mỗi bước là một bước trung gian thật của lời giải; số trung gian tính từ chính dữ liệu câu vừa sinh.
const ft = (f) => f.txt().replace('-', '−');
const fs = (f) => (f.d !== 1 && isDec(f) ? mn(String(f.val()).replace('.', ',')) : ft(f)); // 0,46875 chứ không làm tròn
const Hs = (s) => s.replace('<', '&lt;').replace('>', '&gt;');
const SIDES = ['Cạnh đối', 'Cạnh kề', 'Cạnh huyền'];
const KEEP = ['Giữ nguyên chiều', 'Đổi chiều'];
const FORMS = ['πRn/180', 'πR²n/360', 'π(R² − r²)', 'π(R² − r²)n/360'];
const withSteps = (o, f) => ((o.steps = f(o)), o);
const sNum = (ask, v, hint, o = {}) => {
  const f = F.of(v);
  const errs = (o.errs || []).map(([w, c, n]) => [F.of(w), c, n]).filter(([w]) => !w.eq(f));
  return { ask, kind: 'num', acc: [f], errs, hint, show: fs(f), pre: o.pre, unit: o.unit };
};
const sAns = (ask, key, show, hint, o = {}) => ({
  ask,
  kind: 'ans',
  key,
  errs: o.errs || [],
  ...(o.keys ? { keys: o.keys } : {}),
  hint,
  show,
  pre: o.pre,
});
const sCh = (ask, choices, ans, hint) => ({ ask, kind: 'choice', choices, ans, errs: [], hint, show: ans });
// bước trung gian dạng biểu thức: không bắt "chưa rút gọn" (maxSqrt/maxDiv rộng)
const sExpr = (ask, fn, show, hint, o = {}) => ({
  ask,
  kind: 'expr',
  fn,
  forb: o.forb || [],
  maxSqrt: 9,
  maxDiv: 9,
  errFns: o.errFns || [],
  hint,
  show,
});
const rnd = (x, d) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('.', ',');
const sRound = (ask, exact, dig, hint, o = {}) => ({
  ask,
  kind: 'round',
  dig,
  exact,
  alt: o.alt || [],
  unit: o.unit,
  approx: true,
  hint,
  show: rnd(exact, dig),
});
const setK = (xs) => ({ t: 'set', v: xs.map((z) => F.of(z)) });
const setS = (xs) => (xs.length ? xs.map((z) => fs(F.of(z))).join('; ') : 'không có');
// Bước cuối: chính câu hỏi (cùng đáp án, cùng cách chấm), để em tự ra đáp số.
function fin(q, ask, hint, show) {
  const st = { ask, hint, kind: q.kind };
  if (q.kind === 'ans') Object.assign(st, { key: q.key, errs: q.errs, show: show ?? showAns(q.key) });
  else if (q.kind === 'expr')
    Object.assign(st, {
      fn: q.fn,
      forb: q.forb,
      maxSqrt: q.maxSqrt,
      maxDiv: q.maxDiv,
      errFns: q.errFns,
      show,
    });
  else if (q.kind === 'choice')
    Object.assign(st, { choices: q.choices, ans: q.ans, errs: q.errs, show: q.ans });
  else if (q.kind === 'two')
    Object.assign(st, { labels: q.labels, key: q.key, errs: q.errs, show: show ?? q.key.map(fs).join('; ') });
  else
    Object.assign(st, {
      dig: q.dig,
      exact: q.exact,
      alt: q.alt,
      unit: q.unit,
      approx: true,
      show: rnd(q.exact, q.dig),
    });
  return st;
}
const HSIDE =
  'Cạnh đối nằm đối diện góc; cạnh kề là cạnh góc vuông đi qua đỉnh của góc; cạnh huyền đối diện góc vuông.';

// Bước cho các dạng bọc từ gen9.js / extra.js: (item gốc có v, câu đã bọc) → mảng bước
const STEPS = {
  P3(it, q) {
    const { u, a1, a2, c1, c2, eq } = it.v;
    const w = u === 'x' ? 'y' : 'x';
    const [x0, y0] = q.key.v;
    const w0 = u === 'x' ? y0 : x0,
      u0 = u === 'x' ? x0 : y0;
    const k = a1 - a2,
      m = c1 - c2;
    const pr = (p, r) => ({ t: 'pair', v: [F.of(p), F.of(r)] });
    const ws = (p, r) => p - Math.abs(r);
    const bk = ws(a1, a2),
      bm = ws(c1, c2);
    const errs =
      (bk === k && bm === m) || (bk === -k && bm === -m)
        ? []
        : [[pr(bk, bm), 'SUBNEG', 'Trừ một số âm là cộng số đối của nó: a − (−b) = a + b']];
    const pe = ([A, B, C]) =>
      `${lin([
        [A, 'x'],
        [B, 'y'],
      ])} = ${mn(C)}`;
    return [
      sAns(
        `Hệ số của ${u} ở hai phương trình bằng nhau. Trừ từng vế phương trình thứ nhất cho phương trình thứ hai để khử ${u}, em được phương trình dạng k${w} = m. Em gõ cặp (k; m).`,
        pr(k, m),
        `(${mn(k)}; ${mn(m)})`,
        `Trừ hệ số của ${w} cho nhau, trừ vế phải cho nhau. Trừ một số âm là cộng số đối của nó.`,
        { errs, keys: [pr(k, m), pr(-k, -m)] },
      ),
      sNum(`Giải ${lin([[k, w]])} = ${mn(m)}: ${w} = ?`, w0, `Chia hai vế cho hệ số của ${w}.`, {
        pre: `${w} = `,
      }),
      sNum(
        `Thay ${w} = ${ft(w0)} vào phương trình thứ nhất ${pe(eq[0])}, tìm ${u}.`,
        u0,
        'Thay số, chuyển số hạng đã biết sang vế phải (đổi dấu), rồi chia cho hệ số.',
        { pre: `${u} = ` },
      ),
      fin(q, 'Nghiệm của hệ (x; y) là:', 'Ghép hai giá trị vừa tìm: x đứng trước, y đứng sau.'),
    ];
  },
  P1T(it, q) {
    const one = ([a, b], i) =>
      sNum(
        `Thừa số thứ ${i ? 'hai' : 'nhất'} bằng 0: ${lin([
          [a, 'x'],
          [b, ''],
        ])} = 0 ⇔ x = ?`,
        new F(-b, a),
        'Chuyển số hạng tự do sang vế phải (đổi dấu), rồi chia hai vế cho hệ số của x.',
        {
          pre: 'x = ',
          errs: [
            [new F(-b), 'COEF', 'Còn phải chia cho hệ số của x'],
            [new F(b, a), 'SIGN', 'Chuyển vế một số hạng thì phải đổi dấu số hạng đó'],
          ],
        },
      );
    return [...it.v.fac.map(one), fin(q, 'Tập nghiệm của phương trình là:', 'Gộp hai giá trị vừa tìm.')];
  },
  P5(it, q) {
    const { rel, k, c } = it.v;
    const kk = k === -1 ? '−' : mn(k);
    const ex = (v) => `${kk}${v}${c ? (c > 0 ? ' + ' + c : ' − ' + -c) : ''}`;
    const r1 = k < 0 ? (rel === '<' ? '>' : '<') : rel;
    return [
      sCh(
        `Nhân hai vế của a ${Hs(rel)} b với ${mn(k)}. Chiều của bất đẳng thức thế nào?`,
        KEEP,
        k < 0 ? KEEP[1] : KEEP[0],
        'Nhân hai vế với số dương thì giữ chiều, với số âm thì đổi chiều.',
      ),
      ...(c
        ? [sCh(`So sánh ${kk}a và ${kk}b: ${kk}a ▢ ${kk}b.`, q.choices, r1, 'Dùng kết quả của bước trước.')]
        : []),
      fin(
        q,
        c ? `Cộng ${mn(c)} vào hai vế: ${ex('a')} ▢ ${ex('b')}.` : `Vậy ${ex('a')} ▢ ${ex('b')}.`,
        'Cộng cùng một số vào hai vế thì giữ chiều bất đẳng thức.',
      ),
    ];
  },
  P2(it, q) {
    const { t, a, l0, r0, op } = it.v;
    return [
      ...(t === 'a(x-p)'
        ? [
            sExpr(
              'Phá ngoặc ở vế trái. Vế trái bằng?',
              (x) => a * x + l0,
              lin([
                [a, 'x'],
                [l0, ''],
              ]),
              'Nhân số đứng trước ngoặc với từng số hạng trong ngoặc, chú ý dấu.',
            ),
          ]
        : []),
      sNum(
        `Chuyển số hạng không chứa x sang vế phải: ${lin([[a, 'x']])} ${Hs(op)} ?`,
        r0 - l0,
        'Chuyển một số hạng sang vế kia thì đổi dấu số hạng đó.',
        { errs: [[r0 + l0, 'SIGN', 'Chuyển vế một số hạng thì phải đổi dấu số hạng đó']] },
      ),
      ...(a !== 1
        ? [
            sCh(
              `Chia hai vế cho ${mn(a)}. Chiều của bất phương trình thế nào?`,
              KEEP,
              a < 0 ? KEEP[1] : KEEP[0],
              'Chia hai vế cho số âm thì đổi chiều, cho số dương thì giữ chiều.',
            ),
          ]
        : []),
      fin(q, 'Nghiệm của bất phương trình là:', 'Viết nghiệm dạng x ▢ số, chiều theo bước trước.'),
    ];
  },
  C1(it, q) {
    const v = it.v;
    const A =
      v.t === 'diff'
        ? new F(v.a - v.b)
        : v.t === 'num'
          ? new F(v.n, v.m)
          : v.t === 'val'
            ? new F(v.x)
            : new F(v.x - v.c);
    return [
      sNum(
        `${sq('A<sup>2</sup>')} = |A|. Ở câu này, số A (phần được bình phương) bằng bao nhiêu?`,
        A,
        'Nhìn biểu thức được bình phương trong căn; có x thì thay giá trị của x vào rồi tính.',
      ),
      fin(q, 'Vậy kết quả |A| bằng bao nhiêu?', 'Giá trị tuyệt đối của một số luôn không âm.'),
    ];
  },
  C2(it, q) {
    const { k, m, p } = it.v;
    const den = `${k === 1 ? '' : k}${sq('x')} − ${m}`;
    return [
      ...(p
        ? [
            sCh(
              `Mẫu ${sq('x')} + ${p} có thể bằng 0 không?`,
              ['Có thể bằng 0', 'Luôn khác 0'],
              'Luôn khác 0',
              '√x không âm, cộng thêm một số dương.',
            ),
          ]
        : []),
      sNum(
        `Mẫu ${den} bằng 0 khi √x bằng bao nhiêu?`,
        new F(m, k),
        'Cho mẫu bằng 0, chuyển vế rồi chia cho hệ số của √x.',
        { pre: '√x = ', errs: [[new F(m), 'K', 'Còn phải chia cho hệ số của √x']] },
      ),
      fin(
        q,
        'Vậy ngoài x ≥ 0, x còn phải khác số nào?',
        'Từ √x = một số không âm, bình phương hai vế để tìm x.',
      ),
    ];
  },
  C8(it, q) {
    const v = it.v;
    const last = (r) => fin(q, `Vậy ${sq(r)} = ?`, 'Tìm số không âm mà bình phương lên bằng số trong căn.');
    if (v.t === 'sum')
      return [
        sNum(
          `Tính số dưới dấu căn trước: ${v.a * v.a} + ${v.b * v.b} = ?`,
          v.c * v.c,
          'Cộng hai số trong căn.',
        ),
        last(v.c * v.c),
      ];
    if (v.t === 'mul')
      return [
        sNum(
          `${sq('A')} · ${sq('B')} = ${sq('A · B')}. Tính ${v.A} · ${v.B} = ?`,
          v.A * v.B,
          'Nhân hai số trong căn.',
        ),
        last(v.A * v.B),
      ];
    if (v.t === 'div')
      return [
        sNum(
          `${sq('A')} : ${sq('B')} = ${sq('A : B')}. Tính ${v.A} : ${v.B} = ?`,
          v.A / v.B,
          'Chia hai số trong căn.',
        ),
        last(v.A / v.B),
      ];
    const f = new F(v.A, v.B);
    return [
      sNum(`Rút gọn phân số trong căn: ${fr(v.A, v.B)} = ?`, f, 'Chia cả tử và mẫu cho ước chung lớn nhất.'),
      fin(q, `Vậy ${sq(fr(f.n, f.d))} = ?`, 'Khai căn cả tử và mẫu.'),
    ];
  },
  C3(it, q) {
    const { n, k, m, form } = it.v;
    let p = 2;
    while (k % p) p++; // ước nguyên tố nhỏ nhất của k
    return [
      sNum(
        `Số chính phương lớn nhất là ước của ${n} là số nào?`,
        k * k,
        `Thử chia ${n} cho các số chính phương 4, 9, 16, 25, 36, … và lấy số lớn nhất chia hết.`,
        { errs: p !== k ? [[p * p, 'PART', 'Vẫn còn số chính phương lớn hơn là ước']] : [] },
      ),
      sNum(`${n} = ${k * k} · ?`, m, `Lấy ${n} chia cho số chính phương vừa tìm.`),
      fin(q, form === 'k' ? 'Vậy k = ?' : 'Vậy a = ?', 'Khai căn số chính phương rồi đưa ra ngoài dấu căn.'),
    ];
  },
  C4(it, q) {
    const { a, b, k, minus } = it.v;
    const P = `√${a} + √${b}`,
      M = `√${a} − √${b}`;
    const conj = minus ? P : M;
    return [
      sCh(
        'Để trục căn thức ở mẫu, em nhân cả tử và mẫu với biểu thức nào?',
        [P, M],
        conj,
        'Biểu thức liên hợp: giữ nguyên hai số hạng, đổi dấu ở giữa.',
      ),
      sNum(
        `Mẫu sau khi nhân: (${minus ? M : P})(${conj}) = ?`,
        a - b,
        'Dùng hằng đẳng thức (A − B)(A + B) = A² − B².',
        {
          errs: [
            [a + b, 'CONJ', 'Mẫu là (√a)² − (√b)² = a − b'],
            [b - a, 'SIGNDEN', 'Giữ đúng thứ tự: a − b'],
          ],
        },
      ),
      fin(q, `Tử là ${k}(${conj}). Rút gọn: m = ?`, 'm là tử số chia cho mẫu vừa tìm, rút gọn phân số.'),
    ];
  },
  C6(it, q) {
    const { t, n, m } = it.v;
    const R = new F(n, m),
      r = q.key.v;
    return [
      sCh(
        'Kết quả mang dấu gì?',
        ['Dương', 'Âm'],
        r.n < 0 ? 'Âm' : 'Dương',
        'Lập phương của số âm là số âm, của số dương là số dương.',
      ),
      ...(r.n < 0
        ? [
            sNum(
              `Bỏ dấu trừ: căn bậc ba của ${fh(R.abs(), t === 'dec' ? 'dec' : '')} bằng bao nhiêu?`,
              r.abs(),
              'Tìm số mà lập phương lên bằng số đó.',
            ),
          ]
        : []),
      fin(q, 'Vậy kết quả là:', 'Tìm số mà lập phương lên bằng số trong căn, giữ đúng dấu.'),
    ];
  },
  H1(it, q) {
    const { AB, AC, ang, r } = it.v;
    const opp = ang === 'B' ? AC : AB,
      adj = ang === 'B' ? AB : AC;
    return [
      sNum(`Cạnh đối của góc ${ang} dài bao nhiêu?`, opp, HSIDE, {
        errs: [[adj, 'ANG', 'Đây là cạnh kề']],
      }),
      sNum(`Cạnh kề của góc ${ang} (cạnh góc vuông) dài bao nhiêu?`, adj, HSIDE, {
        errs: [[opp, 'ANG', 'Đây là cạnh đối']],
      }),
      fin(q, `Vậy ${r} ${ang} = ?`, 'sin = đối/huyền, cos = kề/huyền, tan = đối/kề, cot = kề/đối.'),
    ];
  },
  D3(it, q) {
    const { R, d } = it.v;
    return [
      sCh(
        `So sánh khoảng cách d = ${d} cm từ O đến a với bán kính R = ${R} cm: d ▢ R.`,
        ['<', '=', '>'],
        d < R ? '<' : d === R ? '=' : '>',
        'So sánh hai số đo.',
      ),
      fin(
        q,
        'Vậy đường thẳng a và đường tròn (O) có bao nhiêu điểm chung?',
        'd < R: cắt nhau; d = R: tiếp xúc; d > R: không giao nhau.',
      ),
    ];
  },
  D6(it, q) {
    const { R, r } = it.v;
    return [
      sNum('R + r = ?', R + r, 'Cộng hai bán kính.', { unit: 'cm' }),
      sNum('R − r = ?', R - r, 'Lấy bán kính lớn trừ bán kính nhỏ.', { unit: 'cm' }),
      fin(
        q,
        "So sánh OO' với hai số vừa tính. Hai đường tròn có bao nhiêu điểm chung?",
        "OO' < R − r: đựng nhau; OO' = R − r: tiếp xúc trong; nằm giữa: cắt nhau; OO' = R + r: tiếp xúc ngoài; OO' > R + r: ở ngoài nhau.",
      ),
    ];
  },
  D4(it, q) {
    const v = it.v;
    if (v.t === 'banh')
      return [
        sNum('Cả đường tròn có số đo bao nhiêu độ?', 360, 'Một vòng tròn đầy đủ.', { unit: '°' }),
        fin(q, 'Vậy mỗi miếng bánh ứng với cung bao nhiêu độ?', `Chia đều cho ${v.n} miếng.`),
      ];
    return [
      sNum(
        v.t === 'quat' ? 'Phần có giấy ứng với cung bao nhiêu độ?' : 'Cung nhỏ AB có số đo bao nhiêu độ?',
        v.a,
        'Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó.',
        { unit: '°' },
      ),
      fin(
        q,
        v.t === 'quat'
          ? 'Vậy phần còn lại ứng với cung bao nhiêu độ?'
          : 'Vậy cung lớn AB có số đo bao nhiêu độ?',
        'Cả đường tròn là 360°.',
      ),
    ];
  },
  D5(it, q) {
    if (it.id === 'D4') return STEPS.D4(it, q); // genD5 hết lượt thử thì trả câu D4
    const t = it.v.t;
    const num = (re) => Number((q.q.match(re) || [])[1]);
    const st = [
      sCh(
        'Phần cần tính dùng công thức nào?',
        FORMS,
        FORMS[{ arc: 0, sec: 1, ring: 2, quat2: 3 }[t]],
        'Độ dài đường cong là độ dài cung; diện tích một phần mặt là diện tích hình quạt; phần nằm giữa hai đường tròn là hình lớn trừ hình nhỏ.',
      ),
    ];
    if (t === 'ring' || t === 'quat2') {
      const R =
        t === 'ring' ? num(/khăn trải bàn hình tròn bán kính (\d+) cm/) : num(/bán kính (\d+) cm, góc/);
      const r =
        t === 'ring' ? num(/mặt bàn hình tròn bán kính (\d+) cm/) : num(/hình quạt bán kính (\d+) cm/);
      st.push(sNum('R² − r² = ?', R * R - r * r, 'Bình phương từng bán kính rồi trừ.'));
    }
    st.push(
      fin(
        q,
        'Thay số (π ≈ 3,14), tính và làm tròn theo yêu cầu. Kết quả là:',
        'Làm tròn đúng hàng đề yêu cầu.',
      ),
    );
    return st;
  },
};

// ---------- C5 · Rút gọn biểu thức chứa căn ----------
function genC5(rng) {
  const B = cau1(rng);
  const y = B.ys[1];
  const { b, s, m, p, q } = B.v;
  const Bexpr = B.de.match(/B = (.*) với/)[1];
  const r = Math.sqrt;
  return withSteps(
    {
      q: `Rút gọn biểu thức B = ${Bexpr} với x ≥ 0, x ≠ ${b * b}.`,
      kind: 'expr',
      fn: y.fn,
      forb: y.forb,
      maxSqrt: 2,
      maxDiv: 1,
      errFns: y.errFns,
      disc: B.v.q !== 0,
      hint: `Mẫu thức chung là x − ${b * b} = (√x − ${b})(√x + ${b}). Quy đồng, thu gọn tử rồi phân tích tử thành nhân tử.`,
      sol: `Quy đồng với mẫu chung (√x − ${b})(√x + ${b}), thu gọn tử được (√x − ${b})(√x${sg(s)}), rút gọn: B = ${fr(`${sx}${sg(s)}`, `${sx} + ${b}`)}.`,
    },
    (o) => [
      sExpr(
        'Mẫu thức chung của ba phân thức là?',
        (x) => x - b * b,
        `x − ${b * b}`,
        'Phân tích mẫu có x thành nhân tử: x − a² = (√x − a)(√x + a), rồi so với hai mẫu còn lại.',
      ),
      // tử sau khi quy đồng: √x(√x + b) + m(√x − b) − (p√x + q) = x + (s − b)√x − bs
      sExpr(
        'Quy đồng rồi thu gọn tử (chưa rút gọn phân thức). Tử bằng?',
        (x) => x + (s - b) * r(x) - b * s,
        `x${sg(s - b, '√x')}${sg(-b * s)}`,
        'Nhân tử của mỗi phân thức với nhân tử mẫu còn thiếu. Trước phân thức có dấu trừ thì đổi dấu cả tử.',
        {
          forb: [b * b],
          errFns: [
            [
              (x) => x + (b + m + p) * r(x) + (-m * b + q),
              'MINUS',
              'Trước phân thức có dấu trừ: đổi dấu cả tử khi bỏ ngoặc',
            ],
            [(x) => x + (s - b) * r(x) + (-b - q), 'DIST', 'Nhân phân phối thiếu một số hạng khi quy đồng'],
          ],
        },
      ),
      fin(
        o,
        'Phân tích tử thành nhân tử rồi rút gọn. B = ?',
        'Tử có một nhân tử chung với mẫu.',
        s === 0 ? `√x/(√x + ${b})` : `(√x${sg(s)})/(√x + ${b})`,
      ),
    ],
  );
}

const strip0 = (h) => String(h).replace(/<[^>]+>/g, ' ');
// ---------- C7 · Câu hỏi phụ sau khi rút gọn ----------
function genC7(rng, o = {}) {
  const t = o.disc === false ? pick(rng, ['eq', 'max']) : pick(rng, ['eq', 'int', 'int', 'max']);
  if (t === 'eq') {
    const B = cau1(rng);
    const y = B.ys[2];
    const { b, s, c } = B.v;
    // Ý c của Câu 1 có bốn kiểu hỏi (B = v, số tự nhiên nhỏ nhất để B > v, x nguyên để B nguyên, GTLN/GTNN).
    // Sửa 14/12: trước đây điều kiện chỉ ghi x ≠ b² (đáp án còn loại cả c², điều kiện của A em không thấy) và
    // lời giải luôn viết theo kiểu "B = v" nên có lúc ghi "không có x nào" trong khi câu có đáp số.
    const cond = `x ≥ 0, x ≠ ${b * b}${c && c * c !== b * b ? `, x ≠ ${c * c}` : ''}`;
    const isEq = /=/.test(strip0(y.ask)) && !/nhỏ nhất|lớn nhất|nguyên/.test(y.ask);
    const empty = (y.key.t === 'set' && !y.key.v.length) || y.key.t === 'NONE';
    const sol = empty
      ? 'Giá trị tìm được không thoả mãn (√x âm hoặc x vi phạm điều kiện), nên không có x nào.'
      : isEq && y.key.t === 'set' && y.key.v.length === 1
        ? `Giải ra √x = ${String(+Math.sqrt(y.key.v[0].val()).toFixed(4)).replace('.', ',')} nên x = ${y.key.v[0].txt()} (thoả mãn điều kiện).`
        : `Đáp án: ${showAns(y.key)} (đã đối chiếu điều kiện ${cond}).`;
    return withSteps(
      {
        q: `Cho B = ${fr(`${sx}${sg(s)}`, `${sx} + ${b}`)} với ${cond}. ${y.ask}`,
        kind: 'ans',
        key: y.key,
        errs: y.errs,
        disc: !isEq || empty,
        hint: 'Đưa về dạng √x = số, rồi nhớ: √x không âm và x phải thoả mãn điều kiện.',
        sol,
      },
      (o) => c7Steps(o, y, B.v),
    );
  }
  if (t === 'int') {
    // P = k/(√x − c): x nguyên để P nguyên. √x − c là ước của k và √x = c + d ≥ 0.
    const c = ri(rng, 1, 4),
      k = pick(
        rng,
        [2, 3, 4, 5, 6].filter((z) => z !== c),
      );
    const ds = [];
    for (let d = -k; d <= k; d++) if (d && k % d === 0) ds.push(d);
    const good = ds.filter((d) => c + d >= 0 && c + d !== c).map((d) => (c + d) ** 2);
    const all = ds.map((d) => (c + d) ** 2);
    const S = [...new Set(good)].sort((a, b) => a - b).map(N);
    const allS = [...new Set(all)].sort((a, b) => a - b).map(N);
    const posOnly = ds.filter((d) => d > 0).map((d) => N((c + d) ** 2));
    const ts = ds.map((d) => c + d).filter((z) => z >= 0);
    return withSteps(
      {
        q: `Cho P = ${fr(k, `${sx} − ${c}`)} với x ≥ 0, x ≠ ${c * c}. Tìm các giá trị nguyên của x để P nhận giá trị nguyên.`,
        kind: 'ans',
        key: { t: 'set', v: S },
        errs: [
          [{ t: 'set', v: posOnly }, 'POSDIV', `Ước của ${k} gồm cả ước âm`],
          ...(allS.length !== S.length
            ? [[{ t: 'set', v: allS }, 'SQNEG', '√x không âm: loại các trường hợp √x âm']]
            : []),
        ],
        disc: true,
        hint: `P nguyên khi √x − ${c} là ước của ${k} (kể cả ước âm), rồi kiểm tra √x ≥ 0.`,
        sol: `√x − ${c} ∈ Ư(${k}) = {${ds.map((d) => String(d).replace('-', '−')).join('; ')}}. Giữ các trường hợp √x ≥ 0: x ∈ {${S.map((f) => f.txt()).join('; ')}}.`,
      },
      (o) => [
        sAns(
          `P nguyên khi √x − ${c} là ước của ${k}. Các ước của ${k} là?`,
          setK(ds),
          setS(ds),
          'Ước của một số gồm cả số âm: nếu d là ước thì −d cũng là ước.',
        ),
        sAns(
          `√x − ${c} = d với d là một ước ở trên, nên √x = ${c} + d. Các giá trị của √x (chỉ giữ giá trị không âm) là?`,
          setK(ts),
          setS(ts),
          'Cộng ' + c + ' vào từng ước; √x luôn không âm.',
        ),
        fin(o, 'Vậy các giá trị nguyên của x là?', 'Bình phương từng giá trị của √x.'),
      ],
    );
  }
  // GTLN của M = (√x + a)/(√x + c) với a > c: M = 1 + (a − c)/(√x + c) lớn nhất khi x = 0
  const c = ri(rng, 1, 5),
    a = c + ri(rng, 1, 6);
  const v = new F(a, c);
  return withSteps(
    {
      q: `Cho M =${fr(`${sx} + ${a}`, `${sx} + ${c}`)} với x ≥ 0. Tìm giá trị lớn nhất của M và giá trị của x khi đó.`,
      kind: 'two',
      labels: [
        ['Giá trị lớn nhất của M', ''],
        ['đạt được khi x =', ''],
      ],
      key: [v, N(0)],
      errs: [
        [
          [N(1), N(0)],
          'LIMIT',
          'M = 1 + (a − c)/(√x + c) > 1 với mọi x, nhưng giá trị lớn nhất đạt tại x = 0',
        ],
      ],
      disc: false,
      hint: `Viết M = 1 + ${fr(a - c, `${sx} + ${c}`)}. Phân số này lớn nhất khi mẫu nhỏ nhất.`,
      sol: `M = 1 + ${fr(a - c, `${sx} + ${c}`)} ≤ 1 + ${fr(a - c, c)} = ${vtx(v)}, dấu bằng khi x = 0.`,
    },
    (o) => [
      sNum(
        `Tách M = 1 + ${fr('k', `${sx} + ${c}`)}. k = ?`,
        a - c,
        `Viết tử √x + ${a} thành (√x + ${c}) cộng một số.`,
      ),
      sNum('Phân số đó lớn nhất khi mẫu nhỏ nhất. Mẫu nhỏ nhất khi x = ?', 0, '√x luôn không âm.', {
        pre: 'x = ',
      }),
      fin(o, 'Giá trị lớn nhất của M và giá trị của x khi đó:', 'Thay x vừa tìm vào M.'),
    ],
  );
}
// Câu hỏi phụ lấy từ Câu 1 (cau1c): bốn kiểu hỏi, B = (√x + s)/(√x + b) = 1 + (s − b)/(√x + b)
function c7Steps(o, y, { b, s, t }) {
  const k = s - b;
  const tach = sNum(
    `Tách B = 1 + ${fr('k', `${sx} + ${b}`)}. k = ?`,
    k,
    `Viết tử √x${sg(s)} thành (√x + ${b}) cộng một số.`,
  );
  if (/^Tìm x để B =/.test(y.ask))
    return [
      sNum(
        'Nhân hai vế với mẫu (mẫu luôn dương), chuyển vế, giải ra √x = ?',
        t,
        'Đưa các số hạng chứa √x về một vế, số về vế kia.',
        { pre: '√x = ' },
      ),
      fin(
        o,
        'Đối chiếu: √x không âm và x phải thoả mãn điều kiện. Các giá trị của x là?',
        'Bình phương để tìm x, rồi đối chiếu điều kiện.',
      ),
    ];
  if (/nhỏ nhất để B/.test(y.ask)) {
    const raw = y.ask.match(/B (?:&gt;|&lt;) (.*)\.$/)[1];
    const v = parseNum(
      raw
        .replace(/<span class="n">(\d+)<\/span><span class="d">(\d+)<\/span>/, '$1/$2')
        .replace(/<[^>]+>/g, ''),
    );
    // (√x + s)/(√x + b) so với v, nhân với √x + b > 0: (1 − v)√x so với vb − s; cả hai trường hợp đều ra √x > T
    const T = v.mul(b).sub(s).div(new F(1).sub(v));
    return [
      sNum(
        'Nhân hai vế với mẫu (mẫu luôn dương), chuyển vế, đưa về dạng √x > a. a = ?',
        T,
        'Chia cho số âm thì đổi chiều.',
        { pre: '√x > ' },
      ),
      sNum('Bình phương hai vế (hai vế không âm): x > ?', T.sqr(), 'Bình phương cả tử và mẫu.', {
        pre: 'x > ',
      }),
      fin(
        o,
        'Số tự nhiên x nhỏ nhất thoả mãn (nhớ đối chiếu điều kiện) là?',
        'Lấy số tự nhiên đầu tiên lớn hơn số vừa tìm, bỏ các giá trị bị loại.',
      ),
    ];
  }
  if (/giá trị nguyên/.test(y.ask)) {
    const ts = [];
    for (let z = 0; z <= 60; z++) if (k % (z + b) === 0) ts.push(z);
    return [
      tach,
      sAns(
        `B nguyên khi √x + ${b} là ước của ${mn(k)}. Với √x là số nguyên không âm, các giá trị của √x là?`,
        setK(ts),
        setS(ts),
        `√x + ${b} ≥ ${b}: chỉ giữ các ước dương không nhỏ hơn ${b}.`,
      ),
      fin(
        o,
        'Bình phương rồi đối chiếu điều kiện. Các giá trị nguyên của x là?',
        'Loại các giá trị làm mẫu bằng 0.',
      ),
    ];
  }
  const max = s > b;
  return [
    tach,
    sNum(
      `B đạt giá trị ${max ? 'lớn' : 'nhỏ'} nhất khi x = ?`,
      0,
      `Phân số ${fr(mn(k), `${sx} + ${b}`)} thay đổi thế nào khi x tăng?`,
      {
        pre: 'x = ',
      },
    ),
    fin(o, `Giá trị ${max ? 'lớn' : 'nhỏ'} nhất của B là?`, 'Thay x vừa tìm vào B.'),
  ];
}

// ---------- P1 · Phương trình chứa ẩn ở mẫu (giải cả bài) ----------
function genP1(rng, o = {}) {
  const it = PIECES.P1.gen(rng, { disc: o.disc ?? rng() < 0.6 });
  const { key, errs } = keyOf(it);
  const { forb, cl } = it.v;
  // phương trình sau khi khử mẫu: cl[0] + cl[1]·x + cl[2]·x² = 0 (cl[2] = 0, hoặc cl[0] = 0 và cl[2] = 1)
  const roots = cl[2] ? [0, -cl[1]].sort((p, r) => p - r) : [new F(-cl[0], cl[1])];
  return withSteps(
    {
      q: it.q,
      kind: 'ans',
      key,
      errs,
      disc: PIECES.P1.disc ? PIECES.P1.disc(it) : !!o.disc,
      hint: 'Tìm điều kiện xác định trước, khử mẫu, giải, rồi đối chiếu điều kiện.',
      sol: it.sol,
    },
    (q) => [
      sAns(
        'Điều kiện xác định: x phải khác những số nào?',
        { t: 'cond', v: forb.map((f) => ({ s: '≠', a: new F(f) })) },
        forb.map((f) => `x ≠ ${mn(f)}`).join('; '),
        'Mỗi mẫu phải khác 0. Tìm x làm từng mẫu bằng 0 (mẫu x² − a² = (x − a)(x + a)).',
      ),
      sAns(
        'Quy đồng, khử mẫu rồi giải phương trình nhận được (chưa đối chiếu điều kiện). Nghiệm là?',
        setK(roots),
        setS(roots),
        'Nhân hai vế với mẫu chung, phá ngoặc, thu gọn. Có x chung thì đặt nhân tử chung.',
      ),
      fin(q, 'Đối chiếu điều kiện xác định. Tập nghiệm của phương trình là?', 'Loại giá trị làm mẫu bằng 0.'),
    ],
  );
}

// ---------- P4 · Giải bài toán bằng cách lập hệ phương trình ----------
function solve2(a1, b1, c1, a2, b2, c2) {
  const D = a1 * b2 - a2 * b1;
  return D ? [new F(c1 * b2 - c2 * b1, D), new F(a1 * c2 - a2 * c1, D)] : null;
}
function genP4(rng) {
  const t = pick(rng, ['base', 'nangsuat', 'tietkiem', 'giamgia']);
  if (t === 'base') {
    const B = cau2b(rng);
    const y = B.ys.find((z) => z.kind === 'two'); // 14/12: Câu 2.2 có thêm ý chọn hệ (a) trước ý đáp số (b)
    const y0 = B.ys.find((z) => z.kind === 'choice');
    return withSteps(
      {
        q: B.de,
        kind: 'two',
        labels: y.labels,
        key: y.key,
        errs: y.errs,
        disc: true,
        hint: 'Đặt hai ẩn là hai đại lượng đề hỏi, kèm điều kiện. Lập hai phương trình từ hai dữ kiện.',
        sol: `Đáp số: ${y.labels[0][0]} ${y.key[0].txt()} ${y.labels[0][1]}, ${y.labels[1][0]} ${y.key[1].txt()} ${y.labels[1][1]}.`,
      },
      (o) => p4Steps(o, y0.ask, y0.choices, y0.ans, y.key[0]),
    );
  }
  if (t === 'nangsuat') {
    // tháng đầu hai tổ làm N sản phẩm; tháng sau tổ I vượt p%, tổ II vượt q%, tổng M
    const x = 20 * ri(rng, 10, 30),
      y = 20 * ri(rng, 10, 30);
    const p = pick(rng, [10, 15, 20, 25]),
      q = pick(
        rng,
        [5, 10, 12, 15, 20].filter((z) => z !== p),
      );
    const N0 = x + y,
      M = x + y + (x * p) / 100 + (y * q) / 100;
    const sw = solve2(1, 1, N0, q / 100, p / 100, M - N0);
    const R = dec(+(M - N0).toFixed(2));
    const ok = `x + y = ${N0} và ${pcd(p)}x + ${pcd(q)}y = ${R}`;
    return withSteps(
      {
        q: `Tháng thứ nhất hai tổ sản xuất được ${N0} sản phẩm. Sang tháng thứ hai, tổ I vượt mức ${p}%, tổ II vượt mức ${q}% so với tháng thứ nhất, nên cả hai tổ sản xuất được ${dec(M)} sản phẩm. Hỏi tháng thứ nhất mỗi tổ sản xuất được bao nhiêu sản phẩm?`,
        kind: 'two',
        labels: [
          ['Tổ I', 'sản phẩm'],
          ['Tổ II', 'sản phẩm'],
        ],
        key: [N(x), N(y)],
        errs: [
          [[N(y), N(x)], 'SWAP', 'Kiểm tra lại: đại lượng nào là của tổ I'],
          ...(sw ? [[sw, 'EQ', 'Gán nhầm phần trăm vượt mức của hai tổ']] : []),
        ],
        disc: true,
        hint: `Gọi số sản phẩm tháng thứ nhất của tổ I, tổ II là x, y. Phần vượt mức của tổ I là ${p}%·x.`,
        sol: `x + y = ${N0} và ${p}%x + ${q}%y = ${dec(M - N0)} ⇒ x = ${x}, y = ${y}.`,
      },
      (o) =>
        p4Steps(
          o,
          'Gọi số sản phẩm tháng thứ nhất của tổ I, tổ II lần lượt là x, y (sản phẩm). Hệ phương trình lập được là:',
          rot(
            [
              ok,
              `x + y = ${N0} và ${pcd(q)}x + ${pcd(p)}y = ${R}`,
              `x + y = ${N0} và ${pcd(100 + p)}x + ${pcd(100 + q)}y = ${R}`,
            ],
            x + y,
          ),
          ok,
          x,
        ),
    );
  }
  if (t === 'tietkiem') {
    const x = 50 * ri(rng, 2, 10),
      y = 50 * ri(rng, 2, 10);
    const p = pick(rng, [5, 6, 7, 8]),
      q = pick(
        rng,
        [5, 6, 7, 8].filter((z) => z !== p),
      );
    const L = (x * p + y * q) / 100;
    const sw = solve2(1, 1, x + y, q, p, L * 100);
    const ok = `x + y = ${x + y} và ${pcd(p)}x + ${pcd(q)}y = ${dec(L)}`;
    return withSteps(
      {
        q: `Bác An gửi tổng cộng ${x + y} triệu đồng vào hai ngân hàng A và B, kì hạn một năm. Lãi suất của ngân hàng A là ${p}%/năm, của ngân hàng B là ${q}%/năm. Sau một năm, tổng số tiền lãi bác nhận được là ${dec(L)} triệu đồng. Hỏi bác đã gửi vào mỗi ngân hàng bao nhiêu tiền?`,
        kind: 'two',
        labels: [
          ['Ngân hàng A', 'triệu đồng'],
          ['Ngân hàng B', 'triệu đồng'],
        ],
        key: [N(x), N(y)],
        errs: [
          [[N(y), N(x)], 'SWAP', 'Kiểm tra lại: đại lượng nào là ngân hàng A'],
          ...(sw ? [[sw, 'EQ', 'Gán nhầm lãi suất của hai ngân hàng']] : []),
        ],
        disc: true,
        hint: 'Gọi số tiền gửi vào ngân hàng A, B là x, y (triệu đồng). Tiền lãi ở A là p%·x.',
        sol: `x + y = ${x + y} và ${p}%x + ${q}%y = ${dec(L)} ⇒ x = ${x}, y = ${y}.`,
      },
      (o) =>
        p4Steps(
          o,
          'Gọi số tiền gửi vào ngân hàng A, B lần lượt là x, y (triệu đồng). Hệ phương trình lập được là:',
          rot(
            [
              ok,
              `x + y = ${x + y} và ${pcd(q)}x + ${pcd(p)}y = ${dec(L)}`,
              `x + y = ${x + y} và ${p}x + ${q}y = ${dec(L)}`,
            ],
            x + y,
          ),
          ok,
          x,
        ),
    );
  }
  // giảm giá: tổng giá niêm yết N; mặt hàng 1 giảm p%, mặt hàng 2 giảm q%, trả M
  const x = 10 * ri(rng, 20, 90),
    y = 10 * ri(rng, 20, 90);
  const p = pick(rng, [10, 20, 30]),
    q = pick(
      rng,
      [10, 15, 20, 25].filter((z) => z !== p),
    );
  const M = (x * (100 - p) + y * (100 - q)) / 100;
  const sw = solve2(1, 1, x + y, 100 - q, 100 - p, M * 100);
  const ok = `x + y = ${x + y} và ${pcd(100 - p)}x + ${pcd(100 - q)}y = ${dec(M)}`;
  return withSteps(
    {
      q: `Tổng giá niêm yết của một chiếc quạt và một chiếc nồi cơm điện là ${x + y} nghìn đồng. Nhân dịp khuyến mãi, quạt được giảm ${p}%, nồi cơm điện được giảm ${q}% nên tổng số tiền phải trả là ${dec(M)} nghìn đồng. Tính giá niêm yết của mỗi món.`,
      kind: 'two',
      labels: [
        ['Quạt', 'nghìn đồng'],
        ['Nồi cơm điện', 'nghìn đồng'],
      ],
      key: [N(x), N(y)],
      errs: [
        [[N(y), N(x)], 'SWAP', 'Kiểm tra lại: đại lượng nào là quạt'],
        ...(sw ? [[sw, 'EQ', 'Gán nhầm phần trăm giảm giá của hai món']] : []),
      ],
      disc: true,
      hint: `Giá sau khi giảm ${p}% là (100% − ${p}%) giá niêm yết.`,
      sol: `x + y = ${x + y} và ${100 - p}%x + ${100 - q}%y = ${dec(M)} ⇒ x = ${x}, y = ${y}.`,
    },
    (o) =>
      p4Steps(
        o,
        'Gọi giá niêm yết của quạt, nồi cơm điện lần lượt là x, y (nghìn đồng). Hệ phương trình lập được là:',
        rot(
          [
            ok,
            `x + y = ${x + y} và ${pcd(100 - q)}x + ${pcd(100 - p)}y = ${dec(M)}`,
            `x + y = ${x + y} và ${pcd(p)}x + ${pcd(q)}y = ${dec(M)}`,
          ],
          x + y,
        ),
        ok,
        x,
      ),
  );
}
// Lập hệ (chọn) → giải ra x → trả lời. Thứ tự lựa chọn xoay theo dữ liệu câu (không gọi thêm rng).
const pcd = (p) => dec(p / 100);
const rot = (L, n) => L.slice(n % L.length).concat(L.slice(0, n % L.length));
function p4Steps(o, ask, choices, ans, x) {
  return [
    sCh(ask, choices, ans, 'Mỗi dữ kiện của đề cho một phương trình. Phần trăm viết thành số thập phân.'),
    sNum('Giải hệ vừa chọn: x = ?', x, 'Dùng phương pháp thế hoặc cộng đại số.', { pre: 'x = ' }),
    fin(o, 'Trả lời câu hỏi của bài toán:', 'x, y chính là hai đại lượng đề hỏi; kiểm tra điều kiện của ẩn.'),
  ];
}

// ---------- P2W · Bất phương trình trong bài toán thực tế ----------
function genP2W(rng) {
  const t = pick(rng, ['mua', 'cuoc']);
  if (t === 'mua') {
    const money = 10 * ri(rng, 15, 40),
      fix = pick(rng, [12, 15, 18, 25]),
      unit = pick(rng, [7, 8, 9, 12, 13]);
    const n = Math.floor((money - fix) / unit);
    if ((money - fix) % unit === 0) return genP2W(rng);
    return withSteps(
      {
        q: `Bạn Lan có ${money} nghìn đồng. Bạn mua một chiếc bút giá ${fix} nghìn đồng, số tiền còn lại dùng để mua vở, mỗi quyển giá ${unit} nghìn đồng. Hỏi bạn Lan mua được nhiều nhất bao nhiêu quyển vở?`,
        kind: 'ans',
        key: { t: 'num', v: N(n) },
        errs: [
          [
            { t: 'num', v: N(n + 1) },
            'CEIL',
            'Số quyển vở phải là số tự nhiên thoả mãn bất phương trình: lấy phần nguyên, không làm tròn lên',
          ],
        ],
        disc: true,
        hint: `Gọi số quyển vở là x (x ∈ ℕ). Lập bất phương trình ${fix} + ${unit}x ≤ ${money}.`,
        sol: `${fix} + ${unit}x ≤ ${money} ⇔ x ≤ ${fr(money - fix, unit)} ≈ ${dec(((money - fix) / unit).toFixed(2))}. x là số tự nhiên nên nhiều nhất ${n} quyển.`,
      },
      (o) =>
        p2wSteps(
          o,
          fix,
          unit,
          money,
          'Gọi số quyển vở là x. Tổng số tiền Lan phải trả (bút và x quyển vở) theo x là?',
          'x là số tự nhiên. Vậy Lan mua được nhiều nhất bao nhiêu quyển vở?',
        ),
    );
  }
  const open = pick(rng, [10, 12, 15]),
    per = pick(rng, [11, 13, 15, 16]),
    budget = 10 * ri(rng, 10, 25);
  const n = Math.floor((budget - open) / per);
  if ((budget - open) % per === 0) return genP2W(rng);
  return withSteps(
    {
      q: `Một hãng taxi tính giá mở cửa ${open} nghìn đồng, mỗi ki-lô-mét tiếp theo ${per} nghìn đồng. Với ${budget} nghìn đồng, hành khách đi được tối đa bao nhiêu ki-lô-mét tiếp theo (là số nguyên)?`,
      kind: 'ans',
      key: { t: 'num', v: N(n) },
      errs: [
        [{ t: 'num', v: N(n + 1) }, 'CEIL', 'Lấy phần nguyên của nghiệm, không làm tròn lên'],
        [{ t: 'num', v: N(Math.floor(budget / per)) }, 'OPEN', 'Quên trừ giá mở cửa'],
      ],
      disc: true,
      hint: `Gọi số ki-lô-mét là x. Lập bất phương trình ${open} + ${per}x ≤ ${budget}.`,
      sol: `${open} + ${per}x ≤ ${budget} ⇔ x ≤ ${fr(budget - open, per)}, nên tối đa ${n} km.`,
    },
    (o) =>
      p2wSteps(
        o,
        open,
        per,
        budget,
        'Gọi số ki-lô-mét tiếp theo là x. Tổng số tiền đi taxi theo x là?',
        'x là số nguyên. Vậy hành khách đi được tối đa bao nhiêu ki-lô-mét tiếp theo?',
      ),
  );
}
// Lập biểu thức tổng tiền → giải bất phương trình → lấy số nguyên lớn nhất
function p2wSteps(o, fix, unit, money, ask1, ask3) {
  const t = new F(money - fix, unit);
  return [
    sExpr(
      ask1,
      (x) => fix + unit * x,
      `${fix} + ${unit}x`,
      'Phần cố định cộng phần tính theo x (đơn giá nhân x).',
    ),
    sAns(
      `Tổng số tiền không được vượt quá ${money} nghìn đồng. Giải bất phương trình đó, nghiệm là?`,
      { t: 'ineq', s: '≤', a: t },
      `x ≤ ${ft(t)}`,
      'Chuyển vế phần cố định, rồi chia hai vế cho đơn giá.',
    ),
    fin(o, ask3, 'Lấy số nguyên lớn nhất không vượt quá nghiệm.'),
  ];
}

// ---------- H2 · Giải tam giác vuông ----------
const rad = (g) => (g * Math.PI) / 180;
function genH2(rng) {
  const t = pick(rng, ['side', 'side', 'angle']);
  const dig = pick(rng, [1, 2]);
  if (t === 'side') {
    const BC = pick(rng, [5, 6, 8, 10, 12, 15]),
      B = pick(rng, [25, 32, 35, 40, 50, 55, 62]);
    const want = pick(rng, ['AC', 'AB']);
    const exact = want === 'AC' ? BC * Math.sin(rad(B)) : BC * Math.cos(rad(B));
    const alt = want === 'AC' ? BC * Math.cos(rad(B)) : BC * Math.sin(rad(B));
    return withSteps(
      {
        q: `Tam giác ABC vuông tại A có BC = ${BC} cm, góc B = ${B}°. Tính ${want} (làm tròn kết quả đến ${dig === 1 ? 'hàng phần mười' : 'hàng phần trăm'}).`,
        fig: {
          t: 'rt',
          AB: want === 'AB' ? '?' : '',
          AC: want === 'AC' ? '?' : '',
          BC: `${BC} cm`,
          ang: 'B',
        },
        kind: 'round',
        dig,
        exact,
        alt: [
          [alt, 'RATIO'],
          [BC * Math.tan(rad(B)), 'RATIO'],
        ],
        unit: 'cm',
        disc: true,
        hint: `Với góc B: AC là cạnh đối, AB là cạnh kề, BC là cạnh huyền.`,
        sol: `${want} = BC · ${want === 'AC' ? 'sin' : 'cos'} B = ${BC} · ${want === 'AC' ? 'sin' : 'cos'} ${B}° ≈ ${dec(exact.toFixed(dig))} cm.`,
      },
      (o) => [
        sCh(`Với góc B, cạnh ${want} là cạnh gì?`, SIDES, want === 'AC' ? SIDES[0] : SIDES[1], HSIDE),
        sCh('Với góc B, cạnh BC là cạnh gì?', SIDES, SIDES[2], HSIDE),
        fin(
          o,
          `Chọn tỉ số lượng giác của góc B liên hệ hai cạnh đó, rồi tính ${want}:`,
          'sin = đối/huyền, cos = kề/huyền.',
        ),
      ],
    );
  }
  const AB = pick(rng, [3, 4, 5, 6, 7, 8]),
    AC = pick(
      rng,
      [5, 6, 9, 10, 11].filter((z) => z !== AB),
    );
  const exact = (Math.atan(AC / AB) * 180) / Math.PI;
  return withSteps(
    {
      q: `Tam giác ABC vuông tại A có AB = ${AB} cm, AC = ${AC} cm. Tính số đo góc B (làm tròn kết quả đến độ).`,
      fig: { t: 'rt', AB, AC, ang: 'B' },
      kind: 'round',
      dig: 0,
      exact,
      alt: [[90 - exact, 'ANG']],
      unit: '°',
      disc: true,
      hint: 'tan B = cạnh đối / cạnh kề của góc B.',
      sol: `tan B = AC/AB = ${AC}/${AB} nên góc B ≈ ${Math.round(exact)}°.`,
    },
    (o) => [
      sCh('Với góc B, cạnh AC là cạnh gì?', SIDES, SIDES[0], HSIDE),
      sNum('Với góc B, AB là cạnh kề. Vậy tan B = ? (gõ phân số)', new F(AC, AB), 'tan = đối/kề.'),
      fin(o, 'Dùng máy tính tìm góc B (làm tròn đến độ):', 'Bấm SHIFT tan rồi nhập tỉ số vừa tìm.'),
    ],
  );
}

// ---------- H3 · Bài thực tế (tỉ số lượng giác) ----------
function genH3(rng) {
  const B = cau3(rng);
  const y = B.ys[0];
  return withSteps(
    {
      q: B.de,
      fig: B.fig,
      kind: 'round',
      dig: y.dig,
      exact: y.exact,
      alt: y.alt,
      unit: y.unit,
      disc: y.alt.some((z) => z[1] === 'H0'),
      hint: 'Vẽ tam giác vuông, đánh dấu góc, xác định cạnh đã biết và cạnh cần tìm là cạnh đối, kề hay huyền.',
      sol: `Đáp số ≈ ${dec(y.exact.toFixed(y.dig))} ${y.unit}.`,
    },
    (o) => h3Steps(o, B),
  );
}
// Bài thực tế: xác định vai trò hai cạnh với góc đã cho (đối / kề / huyền) → (tính phần trung gian) → đáp số.
// Số liệu lấy từ hình (B.fig) và B.v của cau3.
function h3Steps(o, B) {
  const f = B.fig,
    t = B.v.t,
    dig = B.ys[0].dig;
  const at = (al) => `Xét tam giác vuông trong bài, với góc ${al}: `;
  const role = (pre, what, ans) => sCh(`${pre}${what} là cạnh gì?`, SIDES, ans, HSIDE);
  const last = (ask) =>
    fin(
      o,
      ask || 'Chọn tỉ số lượng giác liên hệ hai cạnh đó, tính và làm tròn theo yêu cầu:',
      'sin = đối/huyền, cos = kề/huyền, tan = đối/kề.',
    );
  if (t === 'truot' || t === 'goc') {
    const pre = 'Gọi α là góc cần tìm. Với góc α, ';
    const [h, L] = t === 'truot' ? [B.v.h, B.v.L] : [B.v.h, B.v.s];
    return [
      role(pre, t === 'truot' ? 'độ cao đầu máng' : 'cột cờ', SIDES[0]),
      role(pre, t === 'truot' ? 'máng trượt' : 'bóng cột cờ', t === 'truot' ? SIDES[2] : SIDES[1]),
      sNum(
        `${t === 'truot' ? 'sin' : 'tan'} α = ? (gõ phân số hoặc số thập phân)`,
        F.of(h).div(F.of(L)),
        t === 'truot' ? 'sin = đối/huyền.' : 'tan = đối/kề.',
      ),
      last('Dùng máy tính tìm α (làm tròn đến độ):'),
    ];
  }
  const pre =
    t === 'ha' ? `Góc ở chỗ thuyền bằng góc hạ ${f.al}° (so le trong). Với góc này, ` : at(`${f.al}°`);
  if (t === 'thap') {
    const st = [
      role(pre, f.H0 ? 'phần cây phía trên tầm mắt' : 'chiều cao của cây', SIDES[0]),
      role(pre, `khoảng cách ${f.d} m từ người đến cây`, SIDES[1]),
    ];
    if (!f.H0) return [...st, last()];
    return [
      ...st,
      sRound(
        `Phần cây phía trên tầm mắt ≈ ? (làm tròn như đề yêu cầu)`,
        f.d * Math.tan(rad(f.al)),
        dig,
        'tan = đối/kề, nên cạnh đối = cạnh kề · tan.',
        { unit: 'm' },
      ),
      last(`Cộng chiều cao từ mặt đất đến mắt (${dec(f.H0)} m). Chiều cao của cây ≈ ?`),
    ];
  }
  if (t === 'thang' || t === 'thangchan')
    return [
      role(
        pre,
        f.up ? 'độ cao của đầu thang' : 'khoảng cách từ chân thang đến chân tường',
        f.up ? SIDES[0] : SIDES[1],
      ),
      role(pre, 'chiếc thang', SIDES[2]),
      last(),
    ];
  if (t === 'dieu')
    return [role(pre, 'độ cao của con diều', SIDES[0]), role(pre, 'dây diều', SIDES[2]), last()];
  if (t === 'bong')
    return [role(pre, 'chiều cao cần tìm', SIDES[0]), role(pre, 'cái bóng', SIDES[1]), last()];
  // ha: từ đỉnh đài nhìn xuống thuyền
  return [
    role(pre, 'chiều cao của đài', SIDES[0]),
    role(pre, 'khoảng cách từ thuyền đến chân đài', SIDES[1]),
    last(),
  ];
}

// ---------- HT · Tính toán với hai tiếp tuyến cắt nhau ----------
function genHT(rng) {
  const t = pick(rng, ['AB', 'BC', 'ang', 'r60']);
  if (t === 'r60') {
    const R = pick(rng, [2, 3, 4, 5, 6]);
    return withSteps(
      {
        q: `Từ điểm A nằm ngoài đường tròn (O; ${R} cm) kẻ hai tiếp tuyến AB, AC (B, C là tiếp điểm) sao cho góc BAC = 60°. Tính độ dài BC (cm). Có thể gõ đáp số dạng căn, ví dụ 2√3.`,
        fig: { t: 'tan2' },
        kind: 'ans',
        key: { t: 'real', v: R * Math.sqrt(3) },
        errs: [
          [{ t: 'real', v: R }, 'R', 'Góc BOC = 120° chứ không phải 60°'],
          [{ t: 'num', v: N(R) }, 'R', 'Góc BOC = 120°'],
        ],
        disc: true,
        hint: 'AO là phân giác góc BAC nên góc BAO = 30°, góc BOA = 60°. BH = OB · sin 60°.',
        sol: `Góc AOB = 60°, BH = ${R} · sin 60° = ${fr(`${R}√3`, 2)}, BC = 2BH = ${R}√3 cm.`,
      },
      (o) => [
        sNum('Góc AOB bằng bao nhiêu độ?', 60, 'AO là tia phân giác của góc BAC; tam giác ABO vuông tại B.', {
          unit: '°',
        }),
        sAns(
          'Gọi H là giao điểm của AO và BC. Tính BH (có thể gõ dạng căn).',
          { t: 'real', v: (R * Math.sqrt(3)) / 2 },
          `${R}√3/2`,
          'Tam giác BHO vuông tại H: BH = OB · sin AOB.',
        ),
        fin(o, 'H là trung điểm của BC. Vậy BC = ?', 'BC = 2BH.', `${R}√3`),
      ],
    );
  }
  const [r, ab, d] = pick(rng, [
    [3, 4, 5],
    [5, 12, 13],
    [6, 8, 10],
    [8, 15, 17],
    [9, 12, 15],
    [12, 16, 20],
  ]);
  const head = `Từ điểm A nằm ngoài đường tròn (O; R), kẻ hai tiếp tuyến AB, AC (B, C là các tiếp điểm), AO cắt BC tại H. Cho R = ${r} cm, OA = ${d} cm.`;
  if (t === 'AB')
    return withSteps(
      {
        q: `${head} Tính AB (cm).`,
        fig: { t: 'tan2' },
        kind: 'ans',
        key: { t: 'num', v: N(ab) },
        errs: [[{ t: 'num', v: N(d - r) }, 'PY', 'Tam giác ABO vuông tại B: AB² = OA² − OB²']],
        disc: true,
        hint: 'AB ⊥ OB (tiếp tuyến vuông góc với bán kính). Dùng định lí Pythagore.',
        sol: `AB = √(${d}² − ${r}²) = ${ab} cm.`,
      },
      (o) => [
        sNum(
          'Tam giác ABO vuông tại B (tiếp tuyến vuông góc với bán kính). AB² = ?',
          d * d - r * r,
          'Định lí Pythagore: AB² = OA² − OB².',
          { errs: [[d * d + r * r, 'PY', 'OA là cạnh huyền: AB² = OA² − OB²']] },
        ),
        fin(o, 'Vậy AB = ?', 'Khai căn bậc hai.'),
      ],
    );
  if (t === 'BC') {
    const bh = new F(ab * r, d);
    return withSteps(
      {
        q: `${head} Tính BC (cm).`,
        fig: { t: 'tan2' },
        kind: 'ans',
        key: { t: 'num', v: bh.mul(2) },
        errs: [[{ t: 'num', v: bh }, 'HALF', 'H là trung điểm của BC nên BC = 2BH']],
        disc: true,
        hint: 'AO ⊥ BC tại H và H là trung điểm BC. Tính BH trong tam giác vuông ABO.',
        sol: `BH = AB · OB / OA = ${ab}·${r}/${d} = ${bh.txt()}, BC = ${bh.mul(2).txt()} cm.`,
      },
      (o) => [
        sNum('Tam giác ABO vuông tại B. Tính AB = ?', ab, 'Định lí Pythagore: AB² = OA² − OB².', {
          unit: 'cm',
        }),
        sNum(
          'BH là đường cao của tam giác vuông ABO. BH = ?',
          bh,
          'Trong tam giác vuông: cạnh huyền · đường cao = tích hai cạnh góc vuông.',
          { unit: 'cm' },
        ),
        fin(o, 'H là trung điểm của BC. Vậy BC = ?', 'BC = 2BH.'),
      ],
    );
  }
  const ang = (Math.acos(r / d) * 180) / Math.PI;
  return withSteps(
    {
      q: `${head} Tính số đo góc AOB (làm tròn kết quả đến độ).`,
      fig: { t: 'tan2' },
      kind: 'round',
      dig: 0,
      exact: ang,
      alt: [[90 - ang, 'RATIO']],
      unit: '°',
      disc: true,
      hint: 'cos AOB = OB / OA.',
      sol: `cos AOB = ${r}/${d} nên góc AOB ≈ ${Math.round(ang)}°.`,
    },
    (o) => [
      sNum(
        'Tam giác ABO vuông tại B. cos AOB = ? (gõ phân số)',
        new F(r, d),
        'cos = kề/huyền; với góc AOB, cạnh kề là OB.',
      ),
      fin(o, 'Dùng máy tính tìm góc AOB (làm tròn đến độ):', 'Bấm SHIFT cos rồi nhập tỉ số vừa tìm.'),
    ],
  );
}

// ---------- D5W · Bài thực tế với hình tròn, hình quạt ----------
function genD5W(rng) {
  const t = pick(rng, ['pizza', 'quat', 'khan']);
  if (t === 'pizza') {
    const n = pick(rng, [6, 8, 10, 12]);
    return withSteps(
      {
        q: `Một chiếc bánh pizza hình tròn được cắt thành ${n} miếng hình quạt bằng nhau. Mỗi miếng ứng với cung có số đo bao nhiêu độ?`,
        kind: 'ans',
        key: { t: 'num', v: new F(360, n) },
        errs: [[{ t: 'num', v: new F(180, n) }, 'HALF', 'Cả đường tròn là 360°']],
        disc: false,
        hint: 'Cả hình tròn ứng với cung 360°.',
        sol: `360° : ${n} = ${new F(360, n).txt()}°.`,
      },
      (o) => [
        sNum('Cả hình tròn ứng với cung bao nhiêu độ?', 360, 'Một vòng tròn đầy đủ.', { unit: '°' }),
        fin(o, 'Vậy mỗi miếng ứng với cung bao nhiêu độ?', `Chia đều cho ${n} miếng.`),
      ],
    );
  }
  if (t === 'quat') {
    const R = pick(rng, [10, 12, 15, 20]),
      n = pick(rng, [60, 90, 120, 150]);
    const exact = (Math.PI * R * R * n) / 360;
    return withSteps(
      {
        q: `Một chiếc quạt giấy khi mở ra có dạng hình quạt tròn bán kính ${R} cm, số đo cung ${n}°. Tính diện tích phần giấy của quạt (làm tròn kết quả đến hàng đơn vị, lấy π ≈ 3,14 hoặc dùng máy tính).`,
        kind: 'round',
        dig: 0,
        exact,
        alt: [
          [(Math.PI * R * n) / 180, 'ARC'],
          [Math.PI * R * R, 'FULL'],
        ],
        unit: 'cm²',
        disc: true,
        hint: 'Diện tích hình quạt tròn: S = πR²n/360.',
        sol: `S = π · ${R}² · ${n}/360 ≈ ${Math.round(exact)} cm².`,
      },
      (o) => [
        sCh(
          'Diện tích phần giấy (hình quạt tròn) tính bằng công thức nào?',
          FORMS,
          FORMS[1],
          'Diện tích hình quạt là một phần diện tích hình tròn πR², ứng với n/360.',
        ),
        fin(o, 'Thay số, tính và làm tròn đến hàng đơn vị:', `R = ${R}, n = ${n}.`),
      ],
    );
  }
  const d = pick(rng, [1.2, 1.4, 1.6]),
    w = pick(rng, [0.2, 0.25, 0.3]);
  const R = d / 2 + w;
  const exact = Math.PI * R * R;
  return withSteps(
    {
      q: `Một chiếc bàn tròn có đường kính ${dec(d)} m. Người ta cần một chiếc khăn trải bàn hình tròn rủ xuống quanh mép bàn ${dec(w)} m. Tính diện tích chiếc khăn (làm tròn kết quả đến hàng phần trăm, đơn vị m²).`,
      kind: 'round',
      dig: 2,
      exact,
      alt: [
        [Math.PI * (d / 2) ** 2, 'R'],
        [Math.PI * (d + w) ** 2, 'R'],
        [Math.PI * (d / 2 + w / 2) ** 2, 'R'],
      ],
      unit: 'm²',
      disc: true,
      hint: 'Bán kính khăn = bán kính bàn + phần rủ xuống.',
      sol: `R = ${dec(d / 2)} + ${dec(w)} = ${dec(+R.toFixed(2))} m, S = πR² ≈ ${dec(exact.toFixed(2))} m².`,
    },
    (o) => [
      sNum(
        'Bán kính chiếc khăn bằng bao nhiêu mét?',
        +R.toFixed(2),
        'Bán kính bàn (nửa đường kính) cộng phần rủ xuống.',
        {
          unit: 'm',
        },
      ),
      fin(
        o,
        'Diện tích chiếc khăn S = πR² ≈ ? (làm tròn đến hàng phần trăm)',
        'Bình phương bán kính rồi nhân với π.',
      ),
    ],
  );
}

// ---------- danh sách dạng, theo chương của SGK ----------
// Bỏ các "đáp án sai" tình cờ trùng đáp án đúng (khi đó quy tắc sai không phân biệt được ở câu này).
function clean(q) {
  if (q.kind === 'ans') {
    const asA = (w) => (w.t === 'num' ? { t: 'nums', v: [w.v] } : w.t === 'set' ? { t: 'nums', v: w.v } : w);
    q.errs = (q.errs || []).filter(
      ([w]) =>
        !(w.t === 'set' && !w.v.length && q.key.t === 'set' && !q.key.v.length) &&
        !gradeAns(q.key, asA(w)).ok,
    );
  }
  if (q.kind === 'two') q.errs = (q.errs || []).filter(([w]) => !(w[0].eq(q.key[0]) && w[1].eq(q.key[1])));
  return q;
}
const S = (id, name, ch, gen) => ({ id, name, ch, gen: (rng, o) => clean(gen(rng, o)) });
export const CHUONG = {
  1: 'Chương I · Phương trình và hệ hai phương trình bậc nhất hai ẩn',
  2: 'Chương II · Phương trình và bất phương trình bậc nhất một ẩn',
  3: 'Chương III · Căn bậc hai và căn bậc ba',
  4: 'Chương IV · Hệ thức lượng trong tam giác vuông',
  5: 'Chương V · Đường tròn',
};
export const SKILLS = [
  S('P3', 'Giải hệ hai phương trình', 1, wrap(PIECES.P3, 'P3')),
  S('P4', 'Giải bài toán bằng cách lập hệ phương trình', 1, genP4),
  S('P1T', 'Phương trình tích', 2, wrap(PIECES.P1T, 'P1T')),
  S('P1', 'Phương trình chứa ẩn ở mẫu', 2, genP1),
  S('P5', 'Bất đẳng thức và tính chất', 2, wrap(EXTRA.P5, 'P5')),
  S('P2', 'Bất phương trình bậc nhất một ẩn', 2, wrap(PIECES.P2, 'P2')),
  S('P2W', 'Bất phương trình trong bài toán thực tế', 2, genP2W),
  S('C1', 'Căn bậc hai, √(A²) = |A|', 3, wrap(PIECES.C1, 'C1')),
  S('C2', 'Điều kiện xác định', 3, wrap(PIECES.C2, 'C2')),
  S('C8', 'Khai căn tích, thương', 3, wrap(EXTRA.C8, 'C8')),
  S('C3', 'Đưa thừa số ra ngoài dấu căn', 3, wrap(PIECES.C3, 'C3')),
  S('C4', 'Trục căn thức ở mẫu', 3, wrap(EXTRA.C4, 'C4')),
  S('C6', 'Căn bậc ba', 3, wrap(PIECES.C6, 'C6')),
  S('C5', 'Rút gọn biểu thức chứa căn', 3, genC5),
  S('C7', 'Câu hỏi phụ sau khi rút gọn', 3, genC7),
  S('H1', 'Tỉ số lượng giác của góc nhọn', 4, wrap(EXTRA.H1, 'H1')),
  S('H2', 'Giải tam giác vuông', 4, genH2),
  S('H3', 'Bài thực tế dùng tỉ số lượng giác', 4, genH3),
  S('D3', 'Đường thẳng và đường tròn', 5, wrap(EXTRA.D3, 'D3')),
  S('D6', 'Hai đường tròn', 5, wrap(EXTRA.D6, 'D6')),
  S('D4', 'Góc ở tâm, số đo cung', 5, wrap(EXTRA.D4, 'D4')),
  S('D5', 'Độ dài cung, diện tích hình quạt', 5, wrap(EXTRA.D5, 'D5')),
  S('D5W', 'Bài thực tế với hình tròn', 5, genD5W),
  S('HT', 'Hai tiếp tuyến cắt nhau: tính độ dài, góc', 5, genHT),
];
export const SKILL = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
// Dạng trong bài chẩn đoán → dạng tự luyện (để lấy độ chắc ban đầu)
export const DIAG_MAP = {
  C1: 'C1',
  C2: 'C2',
  C2D: 'C2', // 14/12: câu điều kiện xác định mới (ghi đủ điều kiện) nuôi mảnh C2 của tự luyện
  P2M: 'P2', // bất phương trình có mẫu số
  P2T: 'P2W', // bất phương trình lời văn (15/12: trước nối nhầm sang P2)
  P3S: 'P3', // hệ hệ số thập phân/phân số
  C3: 'C3',
  C8: 'C8',
  C4: 'C4',
  C6: 'C6',
  P5: 'P5',
  P2: 'P2',
  P1T: 'P1T',
  P3: 'P3',
  H1: 'H1',
  D3: 'D3',
  D4: 'D4',
  D5: 'D5',
  D6: 'D6',
  C5: 'C5',
  C7: 'C7',
  P1: 'P1',
  P4: 'P4',
  H3: 'H3',
  H2: 'H2', // tính toán trong hình → Giải tam giác vuông (15/12: trước nối nhầm sang HT hai tiếp tuyến)
};
