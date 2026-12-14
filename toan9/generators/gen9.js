// Máy sinh câu Toán 9 (ôn HK1 Hà Nội), phần đại số có đáp án là số.
// Khuôn giống KC của legacy/toan7: gen() trả { q (HTML), ans, errs: [[đáp án sai, mã lỗi, ghi chú]], hint, sol }.
// Thêm so với legacy:
//  - gen(rng, { disc }) nhận rng có seed (core.mkRng) và có thể xin đúng loại câu: disc = true là câu dễ nhầm.
//  - item.v: tham số của câu (để disc() và test kiểm độc lập, không phải đọc lại chuỗi HTML).
//  - item.kind: 'num' (một số, ans là F), 'set' (tập nghiệm, ans là mảng F), 'parts' (nhiều câu con, xem item.parts).
//  - Mỗi mảnh có `main`: mã của quy tắc sai chính. disc(item) đúng khi và chỉ khi quy tắc đó cho ra đáp án sai,
//    tức là khi errs (hoặc errs của một câu con) có mã `main`.
// errs luôn đã lọc: không có đáp án nào trùng đáp án đúng, không trùng nhau.
import { F, gcd, fr, sq, cb, ds, fh, mn, lin, ri, pick, same } from './core.js';

const want = (rng, o) => (o && typeof o.disc === 'boolean' ? o.disc : rng() < 0.5);
const okVal = (x) =>
  Array.isArray(x) ? x.every(okVal) : typeof x === 'string' || (x instanceof F && x.d !== 0);
// Bỏ đáp án sai không hợp lệ, trùng đáp án đúng, hoặc trùng nhau.
function clean(errs, ans) {
  const out = [];
  for (const e of errs) {
    if (!okVal(e[0]) || same(e[0], ans) || out.some((x) => same(x[0], e[0]))) continue;
    out.push(e);
  }
  return out;
}
const nz = (rng, a, b) => {
  let x;
  do x = ri(rng, a, b);
  while (x === 0);
  return x;
};
const spf = (k) => {
  for (let p = 2; p * p <= k; p++) if (k % p === 0) return p;
  return k;
};
const SQX = sq('x');

// ============ C1 · √(A²) = |A| với A là số ============
const C1 = {
  id: 'C1',
  name: 'Căn bậc hai của một bình phương: √(A²) = |A|',
  main: 'ABS',
  kind: 'num',
  gen(rng = Math.random, o = {}) {
    const d = want(rng, o);
    const t = pick(rng, ['diff', 'num', 'val', 'valc']);
    let A, q, sub, v;
    if (t === 'diff') {
      let a, b;
      do {
        a = ri(rng, 1, 15);
        b = ri(rng, 1, 15);
      } while (a === b || a < b !== d);
      A = new F(a - b);
      q = `${sq(`(${a} − ${b})<sup>2</sup>`)} = ?`;
      sub = `${a} − ${b}`;
      v = { t, a, b };
    } else if (t === 'num') {
      const f = pick(rng, ['int', 'frac', 'dec']);
      let n,
        m = 1;
      if (f === 'int') n = ri(rng, 2, 15);
      if (f === 'frac')
        do {
          n = ri(rng, 1, 9);
          m = ri(rng, 2, 9);
        } while (gcd(n, m) !== 1);
      if (f === 'dec') {
        n = ri(rng, 1, 19);
        if (n === 10) n = 11;
        m = 10;
      }
      A = new F(d ? -n : n, m);
      const s = f === 'dec' ? mn(ds(A.val())) : fh(A);
      q = `${sq(A.n < 0 || f !== 'int' ? `(${s})<sup>2</sup>` : `${s}<sup>2</sup>`)} = ?`;
      sub = s;
      v = { t, n: A.n, m: A.d, f };
    } else if (t === 'val') {
      const x = d ? -ri(rng, 1, 12) : ri(rng, 1, 12);
      A = new F(x);
      q = `Với x = ${mn(x)}, tính ${sq('x<sup>2</sup>')}.`;
      sub = mn(x);
      v = { t, x };
    } else {
      const c = ri(rng, 1, 9);
      let x;
      do x = ri(rng, -9, 15);
      while (x === c || x < c !== d);
      A = new F(x - c);
      q = `Với x = ${mn(x)}, tính ${sq(`(x − ${c})<sup>2</sup>`)}.`;
      sub = `${mn(x)} − ${c}`;
      v = { t, x, c };
    }
    const ans = A.abs(),
      show = (f) => fh(f, v.f === 'dec' ? 'dec' : '');
    const errs = clean(
      [
        [A, 'ABS', 'Căn bậc hai của A² là |A|, luôn không âm: bỏ căn và mũ 2 thì phải lấy giá trị tuyệt đối'],
        [A.sqr(), 'SQ', 'Căn bậc hai và bình phương triệt tiêu nhau, kết quả không còn mũ 2'],
      ],
      ans,
    );
    const mid = sub === show(A) ? '' : ` = |${show(A)}|`;
    return {
      id: 'C1',
      kind: 'num',
      q,
      ans,
      errs,
      hint: `${sq('A<sup>2</sup>')} = |A|: kết quả luôn không âm.`,
      sol: `${sq('A<sup>2</sup>')} = |A| nên kết quả là |${sub}|${mid} = ${show(ans)}`,
      v,
    };
  },
  disc(it) {
    const v = it.v;
    return v.t === 'diff' ? v.a < v.b : v.t === 'num' ? v.n < 0 : v.t === 'val' ? v.x < 0 : v.x < v.c;
  },
};

// ============ C2 · Điều kiện xác định, đáp án là số ============
const C2_NUM = ['1', '2', '3', SQX, `2${SQX}`, `${SQX} + 1`, `${SQX} + 2`, 'x', 'x + 1', `3${SQX}`];
const C2 = {
  id: 'C2',
  name: 'Điều kiện xác định của biểu thức chứa căn (mẫu k√x − m)',
  main: 'NOSQ',
  kind: 'num',
  gen(rng = Math.random, o = {}) {
    const d = want(rng, o);
    let k, m;
    if (d)
      do {
        k = pick(rng, [1, 1, 1, 1, 2, 3]);
        m = ri(rng, 1, 12);
      } while (m === k || gcd(k, m) !== 1);
    else k = m = ri(rng, 1, 4);
    const den = `${k === 1 ? '' : k}${SQX} − ${m}`,
      main = fr(pick(rng, C2_NUM), den);
    const form = pick(rng, ['one', 'sum']);
    let expr,
      p = null;
    if (form === 'one') expr = main;
    else {
      p = ri(rng, 1, 5);
      const other = fr(pick(rng, C2_NUM), `${SQX} + ${p}`),
        op = pick(rng, ['+', '−']);
      expr = rng() < 0.5 ? `${other} ${op} ${main}` : `${main} ${op} ${other}`;
    }
    const r = new F(m, k),
      ans = r.sqr();
    const errs = clean(
      [
        [r, 'NOSQ', `Mẫu bằng 0 khi √x = ${fh(r)}, tức là x = (${fh(r)})²: nhớ bình phương`],
        [new F(m * m), 'K', `Mẫu bằng 0 khi ${k}√x = ${m}: chia cho ${k} trước rồi mới bình phương`],
        [new F(m * m, k), 'K', 'Bình phương một phân số thì bình phương cả tử và mẫu'],
        ...(p
          ? [[new F(p * p), 'POS', `√x + ${p} > 0 với mọi x ≥ 0, nên mẫu này không bao giờ bằng 0`]]
          : []),
      ],
      ans,
    );
    return {
      id: 'C2',
      kind: 'num',
      q: `Cho biểu thức A = ${expr}. Ngoài điều kiện x ≥ 0, x còn phải khác số nào để A xác định?`,
      ans,
      errs,
      hint: 'Mẫu phải khác 0. Tìm x để mẫu bằng 0.',
      sol:
        `${den} = 0 ⇔ ${k === 1 ? '' : `${k}${SQX} = ${m} ⇔ `}${SQX} = ${fh(r)} ⇔ x = ${fh(ans)}.` +
        (p ? ` Mẫu ${SQX} + ${p} luôn dương.` : '') +
        ` Vậy x ≥ 0 và x ≠ ${fh(ans)}.`,
      v: { k, m, p },
    };
  },
  disc(it) {
    return it.v.m !== it.v.k; // √x = m/k thì x = (m/k)²; hai số bằng nhau chỉ khi m/k = 1
  },
};

// ============ C3 · Đưa thừa số ra ngoài dấu căn ============
const C3_M = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21, 22]; // không chia hết cho số chính phương nào > 1
const C3 = {
  id: 'C3',
  name: 'Đưa thừa số ra ngoài dấu căn',
  main: 'PART',
  kind: 'num',
  gen(rng = Math.random, o = {}) {
    const d = want(rng, o);
    let k, m;
    do {
      k = pick(rng, d ? [4, 6, 8, 9, 10] : [2, 3, 5, 7]);
      m = pick(rng, C3_M);
    } while (k * k * m > 1200); // 14/12: nới từ 600 lên 1200 và thêm m để bộ câu đủ lớn (chị thấy câu lặp)
    const n = k * k * m,
      form = pick(rng, ['k', 'min']);
    const q =
      form === 'k'
        ? `Đưa thừa số ra ngoài dấu căn: ${sq(n)} = k${sq(m)}. Tìm k.`
        : `Đưa thừa số ra ngoài dấu căn: viết ${sq(n)} dưới dạng a${sq('b')}, với a, b là số tự nhiên và b nhỏ nhất có thể. Tìm a.`;
    const p = spf(k),
      ans = new F(k);
    const errs = clean(
      [
        [
          new F(p),
          'PART',
          `Trong căn vẫn còn thừa số chính phương (${p * p} · ${(k * k * m) / (p * p)}): đưa tiếp ra ngoài`,
        ],
        [new F(k * k), 'NOSQ', `Thừa số đưa ra ngoài phải khai căn: √${k * k} = ${k}`],
        [new F(k * k, 2), 'HALF', 'Căn không phải chia đôi'],
      ],
      ans,
    );
    return {
      id: 'C3',
      kind: 'num',
      q,
      ans,
      errs,
      hint: `Tách ${n} thành tích của một số chính phương lớn nhất có thể với một số khác.`,
      sol: `${sq(n)} = ${sq(`${k * k} · ${m}`)} = ${sq(k * k)} · ${sq(m)} = ${k}${sq(m)}`,
      v: { n, k, m, form },
    };
  },
  disc(it) {
    return spf(it.v.k) !== it.v.k; // k là hợp số: số chính phương k² còn ước chính phương nhỏ hơn
  },
};

// ============ C6 · Căn bậc ba ============
const C6 = {
  id: 'C6',
  name: 'Căn bậc ba',
  main: 'CBNEG',
  kind: 'num',
  gen(rng = Math.random, o = {}) {
    const d = want(rng, o),
      s = d ? -1 : 1;
    const t = pick(rng, ['int', 'frac', 'dec']);
    let r, rad;
    if (t === 'int') {
      const a = ri(rng, 1, 10);
      r = new F(s * a);
      rad = mn(s * a ** 3);
    } else if (t === 'frac') {
      let a, b;
      do {
        a = ri(rng, 1, 5);
        b = ri(rng, 2, 6);
      } while (gcd(a, b) !== 1);
      r = new F(s * a, b);
      rad = (d ? '−' : '') + fr(a ** 3, b ** 3);
    } else {
      const k = ri(rng, 1, 9);
      r = new F(s * k, 10);
      rad = (d ? '−' : '') + ds(k ** 3 / 1000);
    }
    const R = r.mul(r).mul(r),
      show = (f) => fh(f, t === 'dec' ? 'dec' : '');
    const errs = clean(
      [
        [r.abs(), 'CBNEG', 'Số âm vẫn có căn bậc ba, và căn bậc ba của số âm là số âm'],
        [R.div(3), 'DIV3', 'Căn bậc ba không phải chia 3: tìm số mà lập phương lên bằng số trong căn'],
        ...(t === 'dec' ? [[r.div(10), 'DEC', 'Thử lại: lập phương kết quả phải ra đúng số trong căn']] : []),
      ],
      r,
    );
    return {
      id: 'C6',
      kind: 'num',
      q: `${cb(rad)} = ?`,
      ans: r,
      errs,
      hint: 'Tìm số mà lập phương lên bằng số trong căn.',
      sol: `${cb(rad)} = ${show(r)} vì ${r.n < 0 || r.d > 1 ? `(${show(r)})` : show(r)}<sup>3</sup> = ${rad}`,
      v: { t, n: R.n, m: R.d },
    };
  },
  disc(it) {
    return it.v.n < 0;
  },
};

// ============ P2 · Bất phương trình bậc nhất một ẩn ============
export const SIGNS = ['<', '≤', '>', '≥']; // danh sách cố định, giống nhau ở mọi câu
const FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
const STRICT = { '<': '≤', '≤': '<', '>': '≥', '≥': '>' };
const H = (s) => s.replace('<', '&lt;').replace('>', '&gt;');
const P2 = {
  id: 'P2',
  name: 'Bất phương trình bậc nhất một ẩn',
  main: 'FLIP',
  kind: 'parts',
  gen(rng = Math.random, o = {}) {
    const d = want(rng, o);
    const t = pick(rng, ['ax+b', 'b+ax', 'a(x-p)']);
    const a = (d ? -1 : 1) * ri(rng, 1, 9),
      op = pick(rng, SIGNS);
    let l0, left;
    if (t === 'a(x-p)') {
      const p = nz(rng, -6, 6);
      l0 = -a * p;
      left = `${a === 1 ? '' : a === -1 ? '−' : mn(a)}(${lin([
        [1, 'x'],
        [-p, ''],
      ])})`;
    } else {
      l0 = nz(rng, -12, 12);
      left =
        t === 'ax+b'
          ? lin([
              [a, 'x'],
              [l0, ''],
            ])
          : lin([
              [l0, ''],
              [a, 'x'],
            ]);
    }
    // Ngưỡng: phần lớn là số nguyên, đôi khi là phân số.
    const r0 = rng() < 0.7 ? a * ri(rng, -9, 9) + l0 : ri(rng, -15, 15);
    const tt = new F(r0 - l0, a),
      dir = a < 0 ? FLIP[op] : op;
    const ineq = `${left} ${H(op)} ${mn(r0)}`;
    const partA = {
      ask: 'Số a bằng bao nhiêu?',
      kind: 'num',
      ans: tt,
      errs: clean(
        [
          [new F(r0 + l0, a), 'SIGN', 'Chuyển vế một số hạng thì phải đổi dấu số hạng đó'],
          [new F(r0 - l0, Math.abs(a)), 'DIVNEG', 'Chia cho số âm thì kết quả đổi dấu'],
          [new F((r0 - l0) * a), 'DIV', 'Bỏ hệ số của x thì chia hai vế, không nhân'],
        ],
        tt,
      ),
    };
    const partS = {
      ask: 'Dấu ▢ là dấu nào?',
      kind: 'sign',
      choices: SIGNS,
      ans: dir,
      errs: clean(
        [
          [op, 'FLIP', 'Nhân hoặc chia hai vế cho một số âm thì phải đổi chiều bất phương trình'],
          [FLIP[op], 'FLIPX', 'Chỉ đổi chiều khi nhân hoặc chia hai vế cho số âm'],
          [STRICT[dir], 'STRICT', 'Dấu "<" vẫn là dấu "<" (không thêm, không bớt dấu bằng), "≤" vẫn là "≤"'],
        ],
        dir,
      ),
    };
    const steps = [ineq];
    if (t === 'a(x-p)')
      steps.push(
        `${lin([
          [a, 'x'],
          [l0, ''],
        ])} ${H(op)} ${mn(r0)}`,
      );
    if (a !== 1) steps.push(`${lin([[a, 'x']])} ${H(op)} ${mn(r0 - l0)}`);
    steps.push(`x ${H(dir)} ${fh(tt)}`);
    return {
      id: 'P2',
      kind: 'parts',
      q: `Giải bất phương trình: ${ineq}.<br>Nghiệm của bất phương trình có dạng x ▢ a.`,
      parts: [partA, partS],
      hint: 'Chuyển số hạng không chứa x sang vế phải rồi chia hai vế cho hệ số của x.',
      sol:
        steps.join(' ⇔ ') +
        (a < 0 ? ` (chia hai vế cho ${mn(a)} là số âm nên đổi chiều)` : '') +
        `. Vậy a = ${fh(tt)}, dấu ▢ là ${H(dir)}.`,
      v: { t, a, l0, r0, op }, // bất phương trình: a·x + l0 (op) r0
    };
  },
  disc(it) {
    return it.v.a < 0;
  },
};

// ============ P3 · Hệ hai phương trình bậc nhất hai ẩn ============
// Quy tắc sai: khi trừ từng vế, trừ một số âm mà không đổi dấu (p − (−q) thành p − q). Em có thể trừ theo hai
// thứ tự (PT1 − PT2 hoặc PT2 − PT1), nên tính cả hai. Câu dễ nhầm: cả hai thứ tự đều ra sai; câu thường: cả hai
// thứ tự đều ra đúng. Câu lưng chừng (một thứ tự đúng, một thứ tự sai) không sinh.
function p3Wrong(v) {
  const wsub = (p, q) => p - Math.abs(q);
  return [
    [v.a1, v.a2, v.c1, v.c2],
    [v.a2, v.a1, v.c2, v.c1],
  ].map(([p1, p2, q1, q2]) => (wsub(p1, p2) === 0 ? null : new F(wsub(q1, q2), wsub(p1, p2))));
}
const P3 = {
  id: 'P3',
  name: 'Hệ hai phương trình bậc nhất hai ẩn (cộng đại số)',
  main: 'SUBNEG',
  kind: 'parts',
  gen(rng = Math.random, o = {}) {
    const d = want(rng, o);
    for (;;) {
      const u = pick(rng, ['x', 'y']),
        w = u === 'x' ? 'y' : 'x'; // u: ẩn bị khử (cùng hệ số s ở hai phương trình), w: ẩn còn lại
      const s = d ? nz(rng, -5, 5) : ri(rng, 1, 5);
      const a1 = nz(rng, -6, 6),
        a2 = nz(rng, -6, 6);
      if (a1 === a2) continue;
      const w0 = ri(rng, -5, 5),
        u0 = ri(rng, -5, 5);
      if (w0 === 0 && u0 === 0) continue;
      const c1 = a1 * w0 + s * u0,
        c2 = a2 * w0 + s * u0;
      const v = { u, s, a1, a2, c1, c2 };
      const wr = p3Wrong(v),
        safe = wr.map((x) => !!x && x.eq(w0));
      if (d ? safe[0] || safe[1] : !(safe[0] && safe[1])) continue;
      const row = (a, c) => (u === 'y' ? [a, s, c] : [s, a, c]); // [hệ số x, hệ số y, vế phải]
      v.eq = [row(a1, c1), row(a2, c2)];
      const show = ([A, B, C]) =>
        `${lin([
          [A, 'x'],
          [B, 'y'],
        ])} = ${mn(C)}`;
      const x0 = u === 'x' ? u0 : w0,
        y0 = u === 'x' ? w0 : u0;
      const errX = [],
        errY = [];
      // Giao diện hỏi x trước. Em sai x thì máy hiện x đúng rồi mới hỏi y, nên lỗi của y tính từ x đúng.
      const note = 'Trừ một số âm là cộng số đối của nó: a − (−b) = a + b';
      for (const ww of wr) {
        if (!ww || ww.eq(w0)) continue;
        if (u === 'x') {
          // khử x: trừ hai phương trình ra y (sai), rồi thay y sai vào phương trình đầu ra x (sai)
          errY.push([ww, 'SUBNEG', note]);
          errX.push([
            new F(c1).sub(ww.mul(a1)).div(s),
            'SUBNEG',
            note + ' (sai từ bước trừ hai phương trình)',
          ]);
        } else errX.push([ww, 'SUBNEG', note]);
      }
      if (u === 'y')
        // khử y: x đã đúng, y tìm bằng cách thay x vào một phương trình: s·y = c − a·x; lỗi là trừ số âm sai
        for (const [a, c] of [
          [a1, c1],
          [a2, c2],
        ])
          if (a * w0 < 0)
            errY.push([
              new F(c + a * w0, s),
              'SUBST',
              'Thay x vào rồi chuyển vế: trừ một số âm là cộng số đối của nó',
            ]);
      const sys = `<span class="he"><span class="ngoac">{</span><span class="pt"><span>${show(v.eq[0])}</span><span>${show(v.eq[1])}</span></span></span>`;
      return {
        id: 'P3',
        kind: 'parts',
        q: `Giải hệ phương trình: ${sys}`,
        parts: [
          { ask: 'x = ?', kind: 'num', ans: new F(x0), errs: clean(errX, new F(x0)) },
          { ask: 'y = ?', kind: 'num', ans: new F(y0), errs: clean(errY, new F(y0)) },
        ],
        hint: `Hệ số của ${u} ở hai phương trình bằng nhau: trừ từng vế hai phương trình để khử ${u}.`,
        sol:
          `Trừ từng vế: (${show(v.eq[0])}) − (${show(v.eq[1])}) cho ${lin([[a1 - a2, w]])} = ${mn(c1 - c2)}` +
          `${a1 - a2 === 1 ? '' : `, nên ${w} = ${mn(w0)}`}. Thay ${w} = ${mn(w0)} vào phương trình thứ nhất: ` +
          `${lin([[s, u]])} = ${lin([
            [c1, ''],
            [-a1 * w0, ''],
          ])}, nên ${u} = ${mn(u0)}. Nghiệm của hệ: (x; y) = (${mn(x0)}; ${mn(y0)}).`,
        v,
      };
    }
  },
  disc(it) {
    const w0 = it.v.u === 'x' ? it.parts[1].ans : it.parts[0].ans;
    return p3Wrong(it.v).every((x) => !x || !x.eq(w0));
  },
};

// ============ P1 · Phương trình chứa ẩn ở mẫu (quy về bậc nhất) ============
// Ba khuôn, khử mẫu xong ra phương trình bậc nhất, hoặc x(ax + b) = 0 (đặt nhân tử chung, lớp 8):
//  L2: m/(x − a) + n/(x − b) = k/((x − a)(x − b))   khử mẫu: m(x − b) + n(x − a) = k         (bậc nhất)
//  L3: x/(x − a) + p = q/(x − a)                     khử mẫu: x + p(x − a) = q                 (bậc nhất)
//  X1: x/(x − a) + p/(x + a) = q/(x² − a²), q = −pa  khử mẫu: x(x + a) + p(x − a) = q ⇔ x(x + a + p) = 0
// Câu dễ nhầm: nghiệm của phương trình sau khử mẫu (hoặc một trong hai nghiệm của x(…) = 0) rơi vào giá trị bị
// loại. Ở L2, L3 khi đó phương trình vô nghiệm: ans = [] (tập rỗng).
// item.v.L, item.v.R: các phân số {n: đa thức tử, d: đa thức mẫu}, đa thức là mảng hệ số từ bậc 0.
// item.v.cl: phương trình sau khử mẫu, dạng c0 + c1·x + c2·x² = 0 (c2 = 0 hoặc c0 = 0).
const xm = (a) =>
  lin([
    [1, 'x'],
    [-a, ''],
  ]); // x − a
const px = (a) => (a === 0 ? 'x' : `(${xm(a)})`); // x − a trong một tích
const sg = (z) => (z < 0 ? '−' : '+');
const k1 = (z) => (Math.abs(z) === 1 ? '' : String(Math.abs(z))); // hệ số 1 trước ngoặc không viết
const P1 = {
  id: 'P1',
  name: 'Phương trình chứa ẩn ở mẫu (quy về phương trình bậc nhất)',
  main: 'DKXD',
  kind: 'set',
  gen(rng = Math.random, o = {}) {
    const d = want(rng, o);
    for (;;) {
      const t = pick(rng, ['L2', 'L3', 'X1']);
      let eq, L, R, forb, cl, cleared, roots;
      if (t === 'L2') {
        const a = ri(rng, -6, 6),
          b = ri(rng, -6, 6),
          m = nz(rng, -6, 6),
          n = nz(rng, -6, 6);
        if (a === b || m + n === 0) continue;
        forb = [a, b];
        const r = d ? pick(rng, forb) : ri(rng, -9, 9);
        if (!d && forb.includes(r)) continue;
        const k = (m + n) * r - m * b - n * a;
        if (k === 0) continue;
        eq =
          `${m < 0 ? '−' : ''}${fr(Math.abs(m), xm(a))} ${sg(n)} ${fr(Math.abs(n), xm(b))} = ` +
          `${k < 0 ? '−' : ''}${fr(Math.abs(k), px(a) + px(b))}`;
        L = [
          { n: [m], d: [-a, 1] },
          { n: [n], d: [-b, 1] },
        ];
        R = [{ n: [k], d: [a * b, -(a + b), 1] }];
        cl = [-m * b - n * a - k, m + n, 0];
        cleared = `${m < 0 ? '−' : ''}${k1(m)}${px(b)} ${sg(n)} ${k1(n)}${px(a)} = ${mn(k)} ⇔ ${lin([[m + n, 'x']])} = ${mn(k + m * b + n * a)}`;
        roots = [r];
      } else if (t === 'L3') {
        const a = nz(rng, -6, 6),
          p = nz(rng, -5, 5);
        if (p === -1) continue;
        forb = [a];
        const r = d ? a : ri(rng, -9, 9);
        if (!d && r === a) continue;
        const q = (1 + p) * r - p * a;
        if (q === 0) continue;
        eq = `${fr('x', xm(a))} ${sg(p)} ${Math.abs(p)} = ${q < 0 ? '−' : ''}${fr(Math.abs(q), xm(a))}`;
        L = [
          { n: [0, 1], d: [-a, 1] },
          { n: [p], d: [1] },
        ];
        R = [{ n: [q], d: [-a, 1] }];
        cl = [-p * a - q, 1 + p, 0];
        cleared = `x ${sg(p)} ${k1(p)}(${xm(a)}) = ${mn(q)} ⇔ ${lin([[1 + p, 'x']])} = ${mn(q + p * a)}`;
        roots = [r];
      } else {
        const a = ri(rng, 1, 6),
          p = d ? -2 * a : nz(rng, -12, 12);
        if (p === -a || (!d && p === -2 * a)) continue;
        forb = [a, -a];
        const q = -p * a;
        eq = `${fr('x', xm(a))} ${sg(p)} ${fr(Math.abs(p), `x + ${a}`)} = ${q < 0 ? '−' : ''}${fr(Math.abs(q), `x<sup>2</sup> − ${a * a}`)}`;
        L = [
          { n: [0, 1], d: [-a, 1] },
          { n: [p], d: [a, 1] },
        ];
        R = [{ n: [q], d: [-a * a, 0, 1] }];
        cl = [0, a + p, 1];
        cleared = `x(x + ${a}) ${sg(p)} ${k1(p)}(${xm(a)}) = ${mn(q)} ⇔ x<sup>2</sup> ${sg(a + p)} ${Math.abs(a + p) === 1 ? '' : Math.abs(a + p)}x = 0 ⇔ x(${xm(-(a + p))}) = 0`;
        roots = [0, -(a + p)].sort((x, y) => x - y);
      }
      const good = roots.filter((r) => !forb.includes(r)),
        bad = roots.filter((r) => forb.includes(r));
      const ans = good.map((r) => new F(r));
      const errs = clean(
        [[roots.map((r) => new F(r)), 'DKXD', `x = ${mn(bad[0])} làm mẫu bằng 0, phải loại`]],
        ans,
      );
      const solved =
        roots.length === 1 ? `x = ${mn(roots[0])}` : `x = ${mn(roots[0])} hoặc x = ${mn(roots[1])}`;
      return {
        id: 'P1',
        kind: 'set',
        q: `Giải phương trình: ${eq}`,
        ans,
        errs,
        hint: 'Tìm điều kiện xác định trước, rồi quy đồng và khử mẫu. Giải xong nhớ đối chiếu điều kiện.',
        sol:
          `ĐKXĐ: ${forb.map((f) => `x ≠ ${mn(f)}`).join(' và ')}. Khử mẫu: ${cleared} ⇔ ${solved}. ` +
          (bad.length
            ? `x = ${mn(bad[0])} không thoả ĐKXĐ, loại. `
            : roots.length > 1
              ? 'Cả hai giá trị đều thoả ĐKXĐ. '
              : 'Giá trị này thoả ĐKXĐ. ') +
          (good.length ? `Vậy S = {${good.map(mn).join('; ')}}.` : 'Vậy phương trình vô nghiệm.'),
        v: { t, forb, cl, L, R },
      };
    }
  },
  disc(it) {
    const [c0, c1, c2] = it.v.cl;
    return it.v.forb.some((f) => c0 + c1 * f + c2 * f * f === 0);
  },
};

// ============ P1T · Phương trình tích (ax + b)(cx + d) = 0, nhân tử cho sẵn ============
// Quy tắc sai chính `COEF`: giải ax + b = 0 mà quên chia cho hệ số a (ra x = −b). Câu thường: hai nhân tử đều có
// hệ số của x là 1, ví dụ (x − 3)(x + 5) = 0. Câu dễ nhầm: có nhân tử với hệ số khác 1, ví dụ (2x − 3)(x + 1) = 0.
const P1T = {
  id: 'P1T',
  name: 'Phương trình tích',
  main: 'COEF',
  kind: 'set',
  gen(rng = Math.random, o = {}) {
    const d = want(rng, o);
    for (;;) {
      const fac = [0, 1].map(() => [d ? pick(rng, [1, 2, 3, 4, 5, -1, -2, -3]) : 1, nz(rng, -9, 9)]);
      if (d && fac.every(([a]) => a === 1)) continue;
      const roots = fac.map(([a, b]) => new F(-b, a));
      if (roots[0].eq(roots[1])) continue;
      const ans = roots.slice().sort((x, y) => x.val() - y.val());
      const all = (f) => fac.map(f);
      const errs = clean(
        [
          [all(([, b]) => new F(-b)), 'COEF', 'Giải ax + b = 0 thì chia cho hệ số a: x = −b/a'],
          [all(([a, b]) => new F(b, a)), 'SIGN', 'Chuyển vế một số hạng thì phải đổi dấu số hạng đó'],
          [all(([a, b]) => new F(-a, b)), 'INV', 'Chia ngược: x = −b/a, không phải −a/b'],
        ],
        ans,
      );
      const show = ([a, b]) =>
        `(${lin([
          [a, 'x'],
          [b, ''],
        ])})`;
      return {
        id: 'P1T',
        kind: 'set',
        q: `Giải phương trình: ${show(fac[0])}${show(fac[1])} = 0`,
        ans,
        errs,
        hint: 'Tích bằng 0 khi một trong các thừa số bằng 0.',
        sol:
          `${show(fac[0])}${show(fac[1])} = 0 ⇔ ${lin([
            [fac[0][0], 'x'],
            [fac[0][1], ''],
          ])} = 0 hoặc ${lin([
            [fac[1][0], 'x'],
            [fac[1][1], ''],
          ])} = 0 ` +
          `⇔ x = ${fh(roots[0])} hoặc x = ${fh(roots[1])}. Vậy S = {${ans.map((r) => fh(r)).join('; ')}}.`,
        v: { fac },
      };
    }
  },
  disc(it) {
    return it.v.fac.some(([a]) => a !== 1);
  },
};

export const PIECES = { C1, C2, C3, C6, P1, P1T, P2, P3 };
export const ORDER = ['C1', 'C2', 'C3', 'C6', 'P2', 'P3', 'P1T', 'P1'];
