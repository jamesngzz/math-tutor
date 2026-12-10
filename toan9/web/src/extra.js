// Các mảnh kiến thức bổ sung cho bài chẩn đoán Toán 9 (chưa có trong toan9/generators):
// C4 trục căn, C8 khai căn tích/thương, P5 bất đẳng thức, H1 tỉ số lượng giác,
// D3 đường thẳng và đường tròn, D4 góc ở tâm, D5 độ dài cung, D6 hai đường tròn.
// Cùng khuôn với gen9.js: { id, kind, q, ans, errs: [[sai, mã, ghi chú]], hint, sol, v }.
import { F, fr, sq, mn, ri, pick, same } from '../../generators/core.js';

const clean = (it) => {
  // bỏ đáp án sai trùng đáp án đúng hoặc trùng nhau
  const seen = [];
  it.errs = it.errs.filter(([w]) => {
    if (w == null || same(w, it.ans) || seen.some((s) => same(s, w))) return false;
    seen.push(w);
    return true;
  });
  return it;
};
const disc = (it, main) => it.errs.some((e) => e[1] === main);
const want =
  (gen, main) =>
  (rng, o = {}) => {
    for (let i = 0; i < 200; i++) {
      const it = gen(rng);
      if (o.disc === undefined || disc(it, main) === o.disc) return it;
    }
    return gen(rng);
  };

// ---------- C4 · Trục căn thức ở mẫu ----------
// k/(√a − √b) = m(√a + √b) với m = k/(a − b). Hỏi m.
function genC4(rng) {
  const pairs = [
    [7, 3],
    [5, 3],
    [6, 2],
    [7, 5],
    [11, 3],
    [10, 6],
    [5, 1],
    [6, 3],
    [7, 2],
    [10, 2],
    [11, 7],
    [13, 5],
  ];
  const [a, b] = pick(rng, pairs);
  const minus = rng() < 0.75; // mẫu √a − √b (dễ nhầm) hay √a + √b
  const k = pick(rng, [1, 2, 3, 4, 6, 8, 12]);
  const sb = b === 1 ? '1' : sq(b);
  const den = minus ? `${sq(a)} − ${sb}` : `${sq(a)} + ${sb}`;
  const conj = minus ? `${sq(a)} + ${sb}` : `${sq(a)} − ${sb}`;
  const ans = new F(k, a - b);
  const it = {
    id: 'C4',
    kind: 'num',
    q: `Trục căn thức ở mẫu: ${fr(k, den)} = m(${conj}). Tìm m.`,
    ans,
    errs: [
      [
        new F(k, a + b),
        'CONJ',
        'Nhân cả tử và mẫu với biểu thức liên hợp; mẫu thành a − b, không phải a + b',
      ],
      [
        new F(k, 1),
        'NODEN',
        'Sau khi nhân với biểu thức liên hợp, mẫu là (√a)² − (√b)² = a − b, không biến mất',
      ],
      [new F(k, b - a), 'SIGNDEN', 'Mẫu là (√a)² − (√b)² = a − b, giữ đúng thứ tự'],
    ],
    hint: 'Nhân cả tử và mẫu với biểu thức liên hợp của mẫu.',
    sol: `Nhân cả tử và mẫu với ${conj}: mẫu thành ${a} − ${b} = ${a - b}, nên m = ${fr(k, a - b)}${ans.d === 1 ? ' = ' + ans.n : ''}.`,
    v: { a, b, k, minus },
  };
  if (!minus) {
    // k/(√a + √b) = m(√a − √b), m = k/(a − b) vẫn đúng
    it.errs = [
      [new F(k, a + b), 'CONJ', 'Mẫu sau khi trục căn là a − b'],
      [new F(k, b - a), 'SIGNDEN', 'Mẫu là (√a)² − (√b)² = a − b'],
    ];
  }
  return clean(it);
}

// ---------- C8 · Khai căn với phép nhân, phép chia ----------
function genC8(rng) {
  const t = pick(rng, ['sum', 'sum', 'mul', 'div']);
  if (t === 'sum') {
    // √(a² + b²) với bộ ba Pythagore: quy tắc sai √a² + √b² = a + b
    const [a, b, c] = pick(rng, [
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [8, 15, 17],
      [9, 12, 15],
      [12, 16, 20],
      [7, 24, 25],
    ]);
    return clean({
      id: 'C8',
      kind: 'num',
      q: `${sq(`${a * a} + ${b * b}`)} = ?`,
      ans: new F(c),
      errs: [
        [
          new F(a + b),
          'ADD',
          `√(A + B) không bằng √A + √B: phải cộng trước (${a * a} + ${b * b} = ${c * c}) rồi mới khai căn`,
        ],
      ],
      hint: 'Tính biểu thức dưới dấu căn trước.',
      sol: `${sq(`${a * a} + ${b * b}`)} = ${sq(c * c)} = ${c}`,
      v: { t, a, b, c },
    });
  }
  if (t === 'mul') {
    const m = pick(rng, [2, 3, 5, 6, 7]);
    const p = pick(rng, [2, 3, 4, 5]),
      q = pick(
        rng,
        [1, 2, 3, 4, 5].filter((z) => z !== p),
      );
    const A = m * p * p,
      B = m * q * q;
    return clean({
      id: 'C8',
      kind: 'num',
      q: `${sq(A)} · ${sq(B)} = ?`,
      ans: new F(m * p * q),
      errs: [
        [new F(A * B), 'NOSQ', 'Nhân hai căn: √A · √B = √(A·B), còn phải khai căn kết quả'],
        [new F(A + B), 'ADD', 'Nhân hai căn thì nhân các số trong căn, không cộng'],
      ],
      hint: '√A · √B = √(A · B) với A, B ≥ 0.',
      sol: `${sq(A)} · ${sq(B)} = ${sq(A * B)} = ${m * p * q}`,
      v: { t, A, B },
    });
  }
  const m = pick(rng, [2, 3, 5, 6]);
  const p = pick(rng, [3, 4, 5, 6]);
  const A = m * p * p,
    B = m;
  return clean({
    id: 'C8',
    kind: 'num',
    q: `${fr(sq(A), sq(B))} = ?`,
    ans: new F(p),
    errs: [
      [new F(p * p), 'NOSQ', 'Chia hai căn: √A : √B = √(A : B), còn phải khai căn kết quả'],
      [new F(A - B), 'ADD', 'Chia hai căn thì chia các số trong căn'],
    ],
    hint: '√A : √B = √(A : B) với A ≥ 0, B > 0.',
    sol: `${fr(sq(A), sq(B))} = ${sq(`${A} : ${B}`)} = ${sq(p * p)} = ${p}`,
    v: { t, A, B },
  });
}

// ---------- P5 · Bất đẳng thức và tính chất ----------
// Cho a < b. So sánh ka + c và kb + c. Danh sách lựa chọn cố định.
export const CMP = ['<', '>', '=', 'Không so sánh được'];
function genP5(rng) {
  const rel = pick(rng, ['<', '>']);
  const k = pick(rng, [-5, -4, -3, -2, -1, 2, 3, 4, 5]);
  const c = ri(rng, -9, 9);
  const flip = (s) => (s === '<' ? '>' : '<');
  const ans = k < 0 ? flip(rel) : rel;
  const ex = (v) => {
    const kk = k === 1 ? '' : k === -1 ? '−' : mn(k);
    return `${kk}${v}${c ? (c > 0 ? ' + ' + c : ' − ' + -c) : ''}`;
  };
  return clean({
    id: 'P5',
    kind: 'choice',
    choices: CMP,
    q: `Cho a ${rel} b. So sánh ${ex('a')} và ${ex('b')}: ${ex('a')} ▢ ${ex('b')}.`,
    ans,
    errs: [[rel === ans ? flip(ans) : rel, 'FLIP', 'Nhân hai vế với số âm thì phải đổi chiều bất đẳng thức']],
    hint: 'Nhân hai vế với cùng một số rồi cộng cùng một số vào hai vế.',
    sol: `Nhân hai vế của a ${rel} b với ${mn(k)} (${k < 0 ? 'số âm nên đổi chiều' : 'số dương nên giữ chiều'}), rồi cộng ${mn(c)} vào hai vế: ${ex('a')} ${ans} ${ex('b')}.`,
    v: { rel, k, c },
  });
}

// ---------- H1 · Tỉ số lượng giác của góc nhọn ----------
export const RATIOS = ['sin', 'cos', 'tan', 'cot'];
const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [6, 8, 10],
  [8, 15, 17],
  [7, 24, 25],
  [9, 12, 15],
];
function genH1(rng) {
  const [p, q, h] = pick(rng, TRIPLES);
  const sw = rng() < 0.5;
  const AB = sw ? p : q,
    AC = sw ? q : p,
    BC = h;
  const ang = pick(rng, ['B', 'C']);
  const r = pick(rng, RATIOS);
  // góc B: đối AC, kề AB. góc C: đối AB, kề AC.
  const opp = ang === 'B' ? AC : AB,
    adj = ang === 'B' ? AB : AC;
  const val = { sin: new F(opp, BC), cos: new F(adj, BC), tan: new F(opp, adj), cot: new F(adj, opp) };
  const other = { sin: new F(adj, BC), cos: new F(opp, BC), tan: new F(adj, opp), cot: new F(opp, adj) }; // dùng góc kia
  return clean({
    id: 'H1',
    kind: 'num',
    q: `Tam giác ABC vuông tại A có AB = ${AB}, AC = ${AC}, BC = ${BC}. Tính ${r} ${ang}.`,
    fig: { t: 'rt', AB, AC, ang },
    ans: val[r],
    errs: [
      [
        other[r],
        'ANG',
        `Nhầm cạnh đối với cạnh kề (hoặc lấy theo góc kia): với góc ${ang}, cạnh đối là ${ang === 'B' ? 'AC' : 'AB'}. sin = đối/huyền, cos = kề/huyền, tan = đối/kề, cot = kề/đối`,
      ],
      [
        new F(BC, r === 'sin' ? opp : adj),
        'INV',
        'Tỉ số lượng giác của góc nhọn: cạnh huyền luôn ở mẫu (với sin, cos)',
      ],
    ],
    hint: `Xác định cạnh đối, cạnh kề của góc ${ang} trước.`,
    sol: `Với góc ${ang}: cạnh đối là ${ang === 'B' ? 'AC' : 'AB'} = ${opp}, cạnh kề là ${ang === 'B' ? 'AB' : 'AC'} = ${adj}, cạnh huyền BC = ${BC}. ${r} ${ang} = ${val[r].txt()}.`,
    v: { AB, AC, BC, ang, r },
  });
}

// ---------- D3 · Đường thẳng và đường tròn; D6 · hai đường tròn ----------
function genD3(rng) {
  const R = ri(rng, 3, 12);
  const cas = pick(rng, ['lt', 'eq', 'gt']);
  const d = cas === 'lt' ? ri(rng, 1, R - 1) : cas === 'eq' ? R : ri(rng, R + 1, R + 6);
  const ans = new F(cas === 'lt' ? 2 : cas === 'eq' ? 1 : 0);
  return clean({
    id: 'D3',
    kind: 'num',
    q: `Cho đường tròn (O; ${R} cm) và đường thẳng a. Khoảng cách từ O đến a là ${d} cm. Đường thẳng a và đường tròn (O) có bao nhiêu điểm chung?`,
    ans,
    errs: [
      [
        new F(cas === 'lt' ? 0 : cas === 'gt' ? 2 : 2),
        'DR',
        'd < R thì cắt nhau (2 điểm chung), d = R thì tiếp xúc (1), d > R thì không giao nhau (0)',
      ],
    ],
    hint: 'So sánh khoảng cách d từ tâm đến đường thẳng với bán kính R.',
    sol: `d = ${d}, R = ${R}: d ${d < R ? '<' : d === R ? '=' : '>'} R nên có ${ans.n} điểm chung.`,
    v: { R, d },
  });
}
function genD6(rng) {
  const R = ri(rng, 5, 12),
    r = ri(rng, 2, R - 2);
  const cas = pick(rng, ['in', 'in', 'cut', 'cut', 'tin', 'tout', 'out']);
  const d =
    cas === 'in'
      ? ri(rng, 1, R - r - 1)
      : cas === 'tin'
        ? R - r
        : cas === 'cut'
          ? ri(rng, R - r + 1, R + r - 1)
          : cas === 'tout'
            ? R + r
            : ri(rng, R + r + 1, R + r + 6);
  if (d <= 0) return genD6(rng);
  const n = cas === 'cut' ? 2 : cas === 'tin' || cas === 'tout' ? 1 : 0;
  // quy tắc sai chính: chỉ so d với R + r (quên trường hợp đựng nhau)
  const naive = d < R + r ? 2 : d === R + r ? 1 : 0;
  return clean({
    id: 'D6',
    kind: 'num',
    q: `Cho hai đường tròn (O; ${R} cm) và (O'; ${r} cm) với OO' = ${d} cm. Hai đường tròn có bao nhiêu điểm chung?`,
    ans: new F(n),
    errs: [
      [
        new F(naive),
        'RR',
        `So OO' với cả R + r = ${R + r} và R − r = ${R - r}: OO' < R − r thì đường tròn nhỏ nằm trong đường tròn lớn`,
      ],
    ],
    hint: `So sánh OO' với R + r và R − r.`,
    sol: `R + r = ${R + r}, R − r = ${R - r}, OO' = ${d}. ${cas === 'in' ? "OO' < R − r: đựng nhau, 0 điểm chung" : cas === 'tin' ? "OO' = R − r: tiếp xúc trong, 1 điểm chung" : cas === 'cut' ? "R − r < OO' < R + r: cắt nhau, 2 điểm chung" : cas === 'tout' ? "OO' = R + r: tiếp xúc ngoài, 1 điểm chung" : "OO' > R + r: ở ngoài nhau, 0 điểm chung"}.`,
    v: { R, r, d },
  });
}

// ---------- D4 · Góc ở tâm, số đo cung ----------
function genD4(rng) {
  const a = pick(rng, [40, 50, 60, 70, 80, 100, 110, 120, 130, 140]);
  const big = rng() < 0.7;
  return clean({
    id: 'D4',
    kind: 'num',
    q: `Trên đường tròn (O) lấy hai điểm A, B sao cho góc AOB = ${a}°. Số đo cung ${big ? 'lớn' : 'nhỏ'} AB bằng bao nhiêu độ?`,
    ans: new F(big ? 360 - a : a),
    errs: [
      [new F(big ? a : 360 - a), 'ARC', 'Cung nhỏ bằng góc ở tâm; cung lớn bằng 360° trừ cung nhỏ'],
      [
        new F(big ? 180 - a : a / 2),
        'HALF',
        'Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó (không chia đôi)',
      ],
    ],
    hint: 'Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó.',
    sol: `Cung nhỏ AB = ${a}°, cung lớn AB = 360° − ${a}° = ${360 - a}°.`,
    v: { a, big },
  });
}

// ---------- D5 · Độ dài cung tròn, diện tích hình quạt ----------
function genD5(rng) {
  const t = pick(rng, ['arc', 'arc', 'sec']);
  const n = pick(rng, [30, 45, 60, 90, 120, 135, 150]);
  const R = pick(rng, [2, 3, 4, 6, 8, 9, 10, 12]);
  if (t === 'arc') {
    const ans = new F(R * n, 180);
    return clean({
      id: 'D5',
      kind: 'num',
      q: `Tính độ dài cung tròn ${n}° của đường tròn bán kính ${R} cm. Viết kết quả dưới dạng k·π (cm), nhập k.`,
      ans,
      errs: [
        [new F(R * R * n, 360), 'AREA', 'Độ dài cung là πRn/180; πR²n/360 là diện tích hình quạt'],
        [new F(R * n, 360), 'D360', 'Độ dài cả đường tròn là 2πR, nên cung n° dài 2πR · n/360 = πRn/180'],
      ],
      hint: 'Độ dài cung n° của đường tròn bán kính R là l = πRn/180.',
      sol: `l = π · ${R} · ${n}/180 = ${ans.txt()}π (cm).`,
      v: { t, n, R },
    });
  }
  const ans = new F(R * R * n, 360);
  return clean({
    id: 'D5',
    kind: 'num',
    q: `Tính diện tích hình quạt tròn bán kính ${R} cm, ứng với cung ${n}°. Viết kết quả dưới dạng k·π (cm²), nhập k.`,
    ans,
    errs: [
      [new F(R * n, 180), 'ARC', 'Diện tích hình quạt là πR²n/360; πRn/180 là độ dài cung'],
      [new F(R * R * n, 180), 'D180', 'Diện tích cả hình tròn là πR², nên hình quạt n° là πR² · n/360'],
    ],
    hint: 'Diện tích hình quạt tròn: S = πR²n/360.',
    sol: `S = π · ${R}² · ${n}/360 = ${ans.txt()}π (cm²).`,
    v: { t, n, R },
  });
}

const mk = (id, name, main, kind, g) => ({
  id,
  name,
  main,
  kind,
  gen: want(g, main),
  disc: (it) => disc(it, main),
});
export const EXTRA = {
  C4: mk('C4', 'Trục căn thức ở mẫu', 'CONJ', 'num', genC4),
  C8: mk('C8', 'Khai căn với phép nhân, phép chia', 'ADD', 'num', genC8),
  P5: mk('P5', 'Bất đẳng thức và tính chất', 'FLIP', 'choice', genP5),
  H1: mk('H1', 'Tỉ số lượng giác của góc nhọn', 'ANG', 'num', genH1),
  D3: mk('D3', 'Đường thẳng và đường tròn', 'DR', 'num', genD3),
  D4: mk('D4', 'Góc ở tâm, số đo cung', 'ARC', 'num', genD4),
  D5: mk('D5', 'Độ dài cung, diện tích hình quạt', 'AREA', 'num', genD5),
  D6: mk('D6', 'Hai đường tròn', 'RR', 'num', genD6),
};
