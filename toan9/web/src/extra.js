// Các mảnh kiến thức bổ sung cho bài chẩn đoán Toán 9 (chưa có trong toan9/generators):
// C4 trục căn, C8 khai căn tích/thương, P5 bất đẳng thức, H1 tỉ số lượng giác,
// D3 đường thẳng và đường tròn, D4 góc ở tâm, D5 độ dài cung, D6 hai đường tròn.
// Cùng khuôn với gen9.js: { id, kind, q, ans, errs: [[sai, mã, ghi chú]], hint, sol, v }.
import { F, fr, sq, mn, ri, pick, same, gcd } from '../../generators/core.js';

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
  ].filter(([, b]) => b !== 1);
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
    // Không viết sẵn biểu thức liên hợp trong đề (14/12): viết sẵn thì lộ cách làm, không đo được lỗi CONJ
    q: `Trục căn thức ở mẫu của phân thức ${fr(k, den)}. Sau khi rút gọn, kết quả có dạng m(${sq('a')} + ${sq('b')}) hoặc m(${sq('a')} − ${sq('b')}) với a, b là số tự nhiên. Tìm giá trị của m.`,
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
  const t = pick(rng, ['sum', 'mul', 'div', 'frac']);
  if (t === 'frac') {
    // √(A/B) với A = m·p², B = m·q²: phải rút gọn trong căn rồi khai căn cả tử lẫn mẫu (khác √A/√B)
    const m = pick(rng, [2, 3, 5, 6, 7]);
    const p = pick(rng, [1, 2, 3, 4, 5]),
      q = pick(
        rng,
        [2, 3, 4, 5, 6, 7].filter((z) => z !== p && gcd(z, p) === 1),
      );
    const A = m * p * p,
      B = m * q * q;
    return clean({
      id: 'C8',
      kind: 'num',
      q: `${sq(fr(A, B))} = ?`,
      ans: new F(p, q),
      errs: [
        [
          new F(p * p, q * q),
          'NOSQ',
          `Rút gọn trong căn được ${p * p}/${q * q}, còn phải khai căn cả tử và mẫu`,
        ],
        [new F(p, q * q), 'HALF', 'Khai căn một phân số thì khai căn cả tử lẫn mẫu'],
        [new F(p * p, q), 'HALF', 'Khai căn một phân số thì khai căn cả tử lẫn mẫu'],
      ],
      hint: 'Rút gọn phân số trong căn trước, rồi dùng √(A/B) = √A/√B.',
      sol: `${sq(fr(A, B))} = ${sq(fr(p * p, q * q))} = ${fr(p, q)}`,
      v: { t, A, B },
    });
  }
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
// 7/22 đề Hà Nội 2026–2027 có, luôn trong bối cảnh thực tế (bánh chia phần, quạt giấy, logo hình quạt).
function genD4(rng) {
  const t = pick(rng, ['banh', 'quat', 'cung']);
  if (t === 'banh') {
    const n = pick(rng, [4, 5, 6, 8, 9, 10, 12, 15, 18, 20]);
    return clean({
      id: 'D4',
      kind: 'num',
      q: `Một chiếc bánh hình tròn được cắt thành ${n} miếng bằng nhau (mỗi miếng là một hình quạt có đỉnh ở tâm bánh). Mỗi miếng bánh ứng với cung có số đo bằng bao nhiêu độ?`,
      ans: new F(360, n),
      errs: [
        [new F(180, n), 'HALF', 'Cả đường tròn là 360°, chia đều cho các miếng'],
        [new F(100, n), 'D100', 'Cả đường tròn là 360° chứ không phải 100'],
      ],
      hint: 'Cả đường tròn có số đo 360°.',
      sol: `Mỗi miếng ứng với góc ở tâm 360° : ${n} = ${new F(360, n).txt()}°, nên cung có số đo ${new F(360, n).txt()}°.`,
      v: { t, n },
    });
  }
  const a = pick(
    rng,
    t === 'quat'
      ? [100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160]
      : [35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 95, 100, 110, 120, 130, 140, 150],
  );
  const q =
    t === 'quat'
      ? `Một chiếc quạt giấy khi mở ra có dạng hình quạt tròn, góc ở tâm bằng ${a}°. Phần còn lại của hình tròn (không có giấy) ứng với cung có số đo bằng bao nhiêu độ?`
      : `Trên đường tròn (O) lấy hai điểm A, B sao cho góc AOB = ${a}°. Số đo cung lớn AB bằng bao nhiêu độ?`;
  return clean({
    id: 'D4',
    kind: 'num',
    q,
    ans: new F(360 - a),
    errs: [
      [new F(a), 'ARC', 'Cung nhỏ bằng góc ở tâm; cung lớn bằng 360° trừ cung nhỏ'],
      [new F(180 - a), 'HALF', 'Cả đường tròn là 360°, không phải 180°'],
    ],
    hint: 'Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó; cả đường tròn là 360°.',
    sol: `Cung nhỏ ${a}°, phần còn lại là 360° − ${a}° = ${360 - a}°.`,
    v: { t, a },
  });
}

// ---------- D5 · Độ dài cung, diện tích hình quạt, hình vành khuyên ----------
// ~10/22 đề Hà Nội 2026–2027 có: quạt giấy, khăn trải bàn, bánh, logo; thường cho π ≈ 3,14 và yêu cầu làm tròn.
// Chỉ chọn số liệu mà tính bằng π ≈ 3,14 hay bằng phím π của máy tính đều làm tròn ra cùng một số (không bắt lỗi oan).
const PI = 3.14;
const RD = ['hàng đơn vị', 'hàng phần mười'];
const roundF = (x, d) => F.of(Math.round(x * 10 ** d) / 10 ** d);
function genD5(rng) {
  for (let tries = 0; tries < 200; tries++) {
    const t = pick(rng, ['arc', 'sec', 'ring', 'quat2']);
    const d = pick(rng, [0, 1]);
    let q, f, wrong, unit, sol;
    if (t === 'arc') {
      const n = pick(rng, [100, 110, 120, 135, 140, 150, 160]),
        R = pick(rng, [15, 18, 20, 22, 24, 25]);
      f = (pi) => (pi * R * n) / 180;
      wrong = [
        [(PI * R * R * n) / 360, 'AREA', 'Độ dài cung là πRn/180; πR²n/360 là diện tích hình quạt'],
        [(PI * R * n) / 360, 'D360', 'Độ dài cung n° là πRn/180 (2πR · n/360)'],
      ];
      unit = 'cm';
      q = `Một chiếc quạt giấy khi mở ra có dạng hình quạt tròn, góc ở tâm ${n}°, nan quạt dài ${R} cm. Tính độ dài đường viền cong của quạt (lấy π ≈ 3,14, làm tròn kết quả đến ${RD[d]}, đơn vị cm).`;
      sol = `l = πRn/180 ≈ 3,14 · ${R} · ${n}/180`;
    } else if (t === 'sec') {
      const n = pick(rng, [30, 40, 45, 60, 72, 90]),
        R = pick(rng, [12, 14, 15, 16, 18, 20]);
      f = (pi) => (pi * R * R * n) / 360;
      wrong = [
        [(PI * R * n) / 180, 'ARC', 'Diện tích hình quạt là πR²n/360; πRn/180 là độ dài cung'],
        [(PI * R * R * n) / 180, 'D180', 'Diện tích hình quạt n° là πR² · n/360'],
      ];
      unit = 'cm²';
      q = `Một miếng bánh có mặt trên là hình quạt tròn bán kính ${R} cm, góc ở tâm ${n}°. Tính diện tích mặt trên của miếng bánh (lấy π ≈ 3,14, làm tròn kết quả đến ${RD[d]}, đơn vị cm²).`;
      sol = `S = πR²n/360 ≈ 3,14 · ${R}² · ${n}/360`;
    } else if (t === 'ring') {
      const r = pick(rng, [40, 45, 50, 55, 60]),
        R = r + pick(rng, [10, 15, 20, 25]);
      f = (pi) => pi * (R * R - r * r);
      wrong = [
        [PI * (R - r) * (R - r), 'RING', 'Diện tích hình vành khuyên là π(R² − r²), không phải π(R − r)²'],
        [PI * R * R, 'NOSUB', 'Phải trừ đi phần mặt bàn: π(R² − r²)'],
      ];
      unit = 'cm²';
      q = `Một chiếc khăn trải bàn hình tròn bán kính ${R} cm được trải lên mặt bàn hình tròn bán kính ${r} cm sao cho tâm khăn trùng tâm bàn. Tính diện tích phần khăn rủ xuống ngoài mép bàn (lấy π ≈ 3,14, làm tròn kết quả đến ${RD[d]}, đơn vị cm²).`;
      sol = `Phần khăn rủ xuống là hình vành khuyên: S = π(R² − r²) ≈ 3,14 · (${R}² − ${r}²)`;
    } else {
      const n = pick(rng, [120, 135, 140, 145, 150]),
        R = pick(rng, [20, 22, 24, 25]),
        r = pick(rng, [8, 10, 12]);
      f = (pi) => (pi * (R * R - r * r) * n) / 360;
      wrong = [
        [
          (PI * R * R * n) / 360,
          'NOSUB',
          'Phần giấy là hình quạt lớn trừ hình quạt nhỏ (phần cán quạt không có giấy)',
        ],
        [(PI * (R - r) * (R - r) * n) / 360, 'RING', 'Hiệu hai hình quạt là π(R² − r²)n/360'],
      ];
      unit = 'cm²';
      q = `Một chiếc quạt giấy khi mở ra có dạng hình quạt tròn bán kính ${R} cm, góc ở tâm ${n}°. Phần gần trục quạt là hình quạt bán kính ${r} cm (cùng tâm, cùng góc) không dán giấy. Tính diện tích phần giấy của quạt (lấy π ≈ 3,14, làm tròn kết quả đến ${RD[d]}, đơn vị cm²).`;
      sol = `S = π(R² − r²)n/360 ≈ 3,14 · (${R}² − ${r}²) · ${n}/360`;
    }
    const ans = roundF(f(PI), d);
    if (!roundF(f(Math.PI), d).eq(ans)) continue; // π ≈ 3,14 và phím π cho cùng đáp số
    const exact = f(PI);
    return clean({
      id: 'D5',
      kind: 'num',
      dec: true,
      q,
      ans,
      errs: [
        ...wrong.map(([w, c, n]) => [roundF(w, d), c, n]),
        ...(Math.abs(exact - ans.val()) > 1e-9
          ? [[F.of(+exact.toFixed(4)), 'ROUND', `Làm tròn kết quả đến ${RD[d]} theo yêu cầu`]]
          : []),
      ],
      hint: 'Độ dài cung: πRn/180. Diện tích hình quạt: πR²n/360. Hình vành khuyên: π(R² − r²).',
      sol: `${sol} ≈ ${String(ans.val()).replace('.', ',')} (${unit}).`,
      v: { t, d },
    });
  }
  return genD4(rng);
}

// ---------- C2D · Điều kiện xác định: em ghi ĐỦ các điều kiện ----------
// Chị góp ý 14/12: câu cũ ("ngoài x ≥ 0, x còn phải khác số nào") nhắc sẵn điều kiện căn, nên không đo được lỗi hay
// gặp nhất: quên một trong các điều kiện (nhớ mẫu ≠ 0 mà quên căn, hoặc quên √x ở mẫu thì phải x > 0).
const C2D_NUM = ['1', '2', '3', sq('x'), `${sq('x')} + 1`, `2${sq('x')}`, `x + 2`];
const cnd = (s, a) => ({ s, a: F.of(a) });
const C2D = {
  id: 'C2D',
  name: 'Điều kiện xác định (đủ các điều kiện)',
  main: 'NOSQ',
  kind: 'cond',
  gen(rng = Math.random, o = {}) {
    const d = o && typeof o.disc === 'boolean' ? o.disc : rng() < 0.7;
    const form = d ? pick(rng, ['one', 'sum', 'sqrtden']) : 'easy';
    let k = 1,
      m;
    if (form === 'easy') m = 1;
    else
      do {
        k = pick(rng, [1, 1, 1, 2, 3]);
        m = ri(rng, 2, 9);
      } while (gcd(k, m) !== 1 || m === k);
    const r = new F(m, k),
      bad = r.sqr();
    const den = `${k === 1 ? '' : k}${sq('x')} − ${m}`;
    const main = fr(pick(rng, C2D_NUM), den);
    let expr,
      p = null,
      root = cnd('≥', 0);
    if (form === 'sum') {
      p = ri(rng, 1, 5);
      expr = `${main} + ${fr(pick(rng, ['1', '2', sq('x')]), `${sq('x')} + ${p}`)}`;
    } else if (form === 'sqrtden') {
      expr = `${fr(pick(rng, ['1', '2', '3']), sq('x'))} − ${main}`;
      root = cnd('>', 0);
    } else expr = main;
    const ans = [root, cnd('≠', bad)];
    const errs = [
      [[cnd('≠', bad)], 'NOROOT', 'Thiếu điều kiện để căn bậc hai có nghĩa'],
      [[root], 'NODEN', `Thiếu điều kiện mẫu khác 0 (x ≠ ${bad.txt()})`],
      ...(r.eq(bad)
        ? []
        : [
            [
              [root, cnd('≠', r)],
              'NOSQ',
              `Mẫu bằng 0 khi √x = ${r.txt()}, tức là x = ${bad.txt()}: nhớ bình phương`,
            ],
          ]),
      ...(form === 'sqrtden'
        ? [[[cnd('≥', 0), cnd('≠', bad)], 'STRICT', '√x nằm ở mẫu thì phải khác 0: x > 0']]
        : []),
      ...(p
        ? [
            [
              [root, cnd('≠', bad), cnd('≠', p * p)],
              'POS',
              `√x + ${p} > 0 với mọi x ≥ 0, không cần loại x = ${p * p}`,
            ],
          ]
        : []),
    ];
    return {
      id: 'C2D',
      kind: 'cond',
      q: `Tìm điều kiện xác định của biểu thức A = ${expr}.`,
      ans,
      errs,
      hint: 'Biểu thức dưới dấu căn không âm; mọi mẫu khác 0.',
      sol:
        (form === 'sqrtden' ? `√x ở mẫu nên x > 0. ` : 'Căn bậc hai có nghĩa khi x ≥ 0. ') +
        `${den} ≠ 0 ⇔ ${sq('x')} ≠ ${r.txt()} ⇔ x ≠ ${bad.txt()}.` +
        (p ? ` Mẫu ${sq('x')} + ${p} luôn dương.` : '') +
        ` Vậy ĐKXĐ: ${form === 'sqrtden' ? 'x > 0' : 'x ≥ 0'}, x ≠ ${bad.txt()}.`,
      v: { form, k, m, p },
    };
  },
  disc: (it) => it.v.form !== 'easy',
};

// ---------- P2M · Bất phương trình có mẫu số (Câu II.1, ~11/22 đề) ----------
const FLIPS = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
const lcm = (a, b) => (a * b) / gcd(a, b);
const hop = (o) => o.replace('<', '&lt;').replace('>', '&gt;');
const linS = (a, b) => {
  const t = a === 0 ? '' : a === 1 ? 'x' : a === -1 ? '−x' : `${mn(a)}x`;
  const c = b === 0 ? '' : t ? (b > 0 ? ` + ${b}` : ` − ${-b}`) : mn(b);
  return t + c || '0';
};
const P2M = {
  id: 'P2M',
  name: 'Bất phương trình có mẫu số',
  main: 'MINUS',
  kind: 'ineq',
  gen(rng = Math.random) {
    for (;;) {
      const m = pick(rng, [2, 3, 4, 5, 6]),
        n = pick(
          rng,
          [2, 3, 4, 6].filter((z) => z !== m),
        );
      const L = lcm(m, n);
      const p1 = pick(rng, [1, 2, 3, -1]),
        p2 = pick(rng, [1, 2, 3, -1]),
        q1 = ri(rng, -6, 6),
        q2 = pick(rng, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
      const A = (L / m) * p1 - (L / n) * p2;
      if (A === 0) continue;
      const c = ri(rng, -3, 3),
        op = pick(rng, ['<', '>', '≤', '≥']);
      const B = (L / m) * q1 - (L / n) * q2;
      const t = new F(c * L - B, A),
        dir = A < 0 ? FLIPS[op] : op;
      const tL = new F(c - B, A),
        tM = new F(c * L - ((L / m) * q1 + (L / n) * q2), A);
      if (t.d > 6) continue;
      const it = {
        id: 'P2M',
        kind: 'ineq',
        q: `Giải bất phương trình: ${fr(linS(p1, q1), m)} − ${fr(linS(p2, q2), n)} ${hop(op)} ${mn(c)}.`,
        ans: { s: dir, a: t },
        errs: [
          [
            { s: dir, a: tL },
            'LCD',
            `Nhân cả hai vế với mẫu chung ${L}: vế phải ${mn(c)} cũng phải nhân với ${L}`,
          ],
          [{ s: dir, a: tM }, 'MINUS', 'Trước phân thức có dấu trừ: bỏ ngoặc phải đổi dấu cả tử'],
          ...(A < 0
            ? [[{ s: op, a: t }, 'FLIP', 'Chia hai vế cho số âm thì phải đổi chiều bất phương trình']]
            : []),
        ].filter(([w]) => !(w.s === dir && w.a.eq(t))),
        hint: `Quy đồng mẫu chung ${L}, khử mẫu, rồi chuyển vế.`,
        sol: `Nhân hai vế với ${L}: ${L / m}(${linS(p1, q1)}) − ${L / n}(${linS(p2, q2)}) ${hop(op)} ${mn(c * L)} ⇔ ${linS(A, 0)} ${hop(op)} ${mn(c * L - B)} ⇔ x ${hop(dir)} ${t.txt().replace('-', '−')}${A < 0 ? ' (chia cho số âm nên đổi chiều)' : ''}.`,
        v: { m, n, p1, p2, q1, q2, c, op, A },
      };
      return it;
    }
  },
  disc: (it) => it.errs.some((e) => e[1] === 'MINUS'),
};

// ---------- P3S · Giải hệ có hệ số thập phân, phân số (đi cặp với P3) ----------
// Học thích ứng: P3 (hệ số nguyên) đo thuần thao tác giải hệ; P3S cùng thao tác nhưng hệ số thập phân/phân số
// (giống bài lập hệ có %, giờ lẻ trong đề Hà Nội). Đúng P3 mà sai P3S: lỗi nằm ở tính toán với số, không ở giải hệ.
const coefS = (c, v, first) => {
  // c: F; viết kiểu vở: 0,2x  ·  3/2 y  ·  −x
  const neg = c.n < 0,
    a = new F(Math.abs(c.n), c.d);
  const body =
    a.n === 1 && a.d === 1
      ? v
      : a.d === 1
        ? `${a.n}${v}`
        : [2, 4, 5, 10, 20, 25, 50, 100].includes(a.d)
          ? `${String(a.n / a.d).replace('.', ',')}${v}`
          : `${fr(a.n, a.d)}${v}`;
  return first ? (neg ? '−' : '') + body : ` ${neg ? '−' : '+'} ${body}`;
};
const numS = (c) =>
  c.d === 1
    ? mn(c.n)
    : [2, 4, 5, 10, 20, 25, 50, 100].includes(c.d)
      ? mn(String(c.n / c.d).replace('.', ','))
      : (c.n < 0 ? '−' : '') + fr(Math.abs(c.n), c.d);
const P3S = {
  id: 'P3S',
  name: 'Giải hệ có hệ số thập phân, phân số',
  main: 'ARITH',
  kind: 'parts',
  gen(rng = Math.random) {
    for (;;) {
      const x0 = ri(rng, -4, 6),
        y0 = ri(rng, -4, 6);
      const a1 = pick(rng, [1, 2, 3, 4, 5]),
        b1 = pick(rng, [1, 2, 3, -1, -2]),
        a2 = pick(rng, [1, 2, 3, -1]),
        b2 = pick(rng, [1, 2, 3, 4, -2]);
      if (a1 * b2 - a2 * b1 === 0) continue;
      const c1 = a1 * x0 + b1 * y0,
        c2 = a2 * x0 + b2 * y0;
      // phương trình 1 chia 10 (thập phân), phương trình 2 chia 2 hoặc 3 (phân số)
      const k2 = pick(rng, [2, 3]);
      const e1 = [new F(a1, 10), new F(b1, 10), new F(c1, 10)],
        e2 = [new F(a2, k2), new F(b2, k2), new F(c2, k2)];
      if (e2.every((z) => z.d === 1) || e1.every((z) => z.d === 1)) continue;
      const show = (e) => `${coefS(e[0], 'x', true)}${coefS(e[1], 'y', false)} = ${numS(e[2])}`;
      const sys = `<span class="he"><span class="ngoac">{</span><span class="pt"><span>${show(e1)}</span><span>${show(e2)}</span></span></span>`;
      return {
        id: 'P3S',
        kind: 'parts',
        q: `Giải hệ phương trình: ${sys}`,
        parts: [
          { ask: 'x', kind: 'num', ans: new F(x0), errs: [] },
          { ask: 'y', kind: 'num', ans: new F(y0), errs: [] },
        ],
        hint: 'Nhân hai vế của mỗi phương trình với một số để được hệ số nguyên, rồi giải như thường.',
        sol: `Nhân phương trình thứ nhất với 10, phương trình thứ hai với ${k2}: ${a1}x ${b1 < 0 ? '−' : '+'} ${Math.abs(b1)}y = ${c1}; ${a2}x ${b2 < 0 ? '−' : '+'} ${Math.abs(b2)}y = ${c2}. Nghiệm (x; y) = (${mn(x0)}; ${mn(y0)}).`,
        v: { x0, y0, a1, b1, a2, b2, k2 },
      };
    }
  },
  disc: () => true,
};

const mk = (id, name, main, kind, g) => ({
  id,
  name,
  main,
  kind,
  gen: want(g, main),
  disc: (it) => disc(it, main),
});
export const EXTRA = {
  C2D,
  P2M,
  P3S,
  C4: mk('C4', 'Trục căn thức ở mẫu', 'CONJ', 'num', genC4),
  C8: mk('C8', 'Khai căn với phép nhân, phép chia', 'ADD', 'num', genC8),
  P5: mk('P5', 'Bất đẳng thức và tính chất', 'FLIP', 'choice', genP5),
  H1: mk('H1', 'Tỉ số lượng giác của góc nhọn', 'ANG', 'num', genH1),
  D3: mk('D3', 'Đường thẳng và đường tròn', 'DR', 'num', genD3),
  // D4, D5: mỗi dạng bối cảnh có mã lỗi riêng, không lọc theo "câu dễ nhầm" (lọc thì chỉ còn một dạng)
  D4: { ...mk('D4', 'Góc ở tâm, số đo cung', 'ARC', 'num', genD4), gen: (rng) => genD4(rng) },
  D5: {
    ...mk('D5', 'Độ dài cung, hình quạt, hình vành khuyên', 'AREA', 'num', genD5),
    gen: (rng) => genD5(rng),
  },
  D6: mk('D6', 'Hai đường tròn', 'RR', 'num', genD6),
};
