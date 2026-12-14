// Bài kiểu đề Hà Nội HK1. Đề đưa nguyên như trên giấy; mỗi ý chỉ hỏi KẾT QUẢ CUỐI.
// Không chia bước sẵn, không nhắc điều kiện, không cho đáp án ý trước để làm ý sau.
// Mỗi ý: { lab, ask, kind, key, errs, diem, need? }
//   kind 'ans'   : ô trả lời chung (ans.js), key ở dạng chuẩn
//   kind 'expr'  : em gõ biểu thức theo x (rút gọn), chấm bằng thay số; errFns là các kết quả của lỗi hay gặp
//   kind 'two'   : hai đại lượng đề hỏi (nhãn lấy từ câu hỏi của đề), key: [F, F]
//   kind 'round' : một số đã làm tròn theo yêu cầu của đề
//   need         : chỉ hỏi khi ý có mã này đã làm đúng (như làm trên giấy: rút gọn sai thì ý sau cũng sai)
import { F, fr, sq, ri, pick } from '../../generators/core.js';
import { PIECES } from '../../generators/gen9.js';
import { UNDEF, keyOf } from './ans.js';

const sx = sq('x');
const sg = (c, s = '') => (c === 0 ? '' : c > 0 ? ` + ${c}${s}` : ` − ${-c}${s}`);
const N = (z) => new F(z);

// ================= CÂU 1 · biểu thức chứa căn =================
export function cau1(rng) {
  // B = √x/(√x − b) + m/(√x + b) − (p√x + q)/(x − b²) = (√x + s)/(√x + b)
  let b, m, s, p, q;
  for (;;) {
    b = ri(rng, 1, 5);
    m = ri(rng, 1, 3);
    s = ri(rng, 0, 6);
    p = 2 * b + m - s;
    q = b * (s - m);
    if (s !== b && p >= 1 && p !== m) break;
  }
  const c = pick(
    rng,
    [1, 2, 3, 4, 5].filter((z) => z !== b),
  );
  const a = ri(rng, 1, 6);
  const A = fr(`${sx} + ${a}`, `${sx} − ${c}`);
  const B = `${fr(sx, `${sx} − ${b}`)} + ${fr(m, `${sx} + ${b}`)} − ${fr(`${p === 1 ? '' : p}${sx}${sg(q)}`, `x − ${b * b}`)}`;
  // ý a: có khi x₀ vi phạm điều kiện (A không xác định)
  const bad1 = rng() < 0.4;
  const t1 = bad1
    ? c
    : pick(
        rng,
        [2, 3, 4, 5, 6, 7, 8, 9].filter((z) => z !== c && z !== b),
      );
  const x0 = t1 * t1;
  const keyA = bad1 ? { t: UNDEF } : { t: 'num', v: new F(t1 + a, t1 - c) };
  const errA = bad1
    ? []
    : [
        [{ t: 'num', v: new F(x0 + a, x0 - c) }, 'NOSQRT', `Thay x = ${x0} thì √x = ${t1}`],
        [{ t: 'num', v: new F(-t1 + a, -t1 - c) }, 'SQ', `√${x0} = ${t1}`],
      ];
  // ý c: B = v; có khi nghiệm bị loại (√x = b) hoặc √x âm
  const k3 = pick(rng, ['ok', 'ok', 'eqb', 'neg']); // 14/12: đề thật phần lớn có nghiệm; 1/2 câu kiểm đối chiếu điều kiện
  const t =
    k3 === 'eqb'
      ? b
      : k3 === 'neg'
        ? -pick(
            rng,
            [1, 2, 3].filter((z) => z !== b && z !== s),
          )
        : pick(
            rng,
            [0, 1, 2, 3, 4, 5, 6].filter((z) => z !== b),
          );
  const v = new F(s + t, t + b);
  const keyC = t < 0 || t === b ? { t: 'set', v: [] } : { t: 'set', v: [N(t * t)] };
  const errC =
    t < 0 || t === b
      ? [
          [
            { t: 'set', v: [N(t * t)] },
            t < 0 ? 'SQNEG' : 'DKXD',
            t < 0 ? '√x không âm' : `x = ${b * b} không thoả mãn điều kiện`,
          ],
        ]
      : [];
  const vs = v.d === 1 ? String(v.n).replace('-', '−') : fr(String(v.n).replace('-', '−'), v.d);
  const yC = cau1c(rng, { s, b, c, vs, keyC, errC });
  const fB = (x) => (Math.sqrt(x) + s) / (Math.sqrt(x) + b);
  const r = Math.sqrt;
  return {
    id: 'CAU1',
    title: 'Câu 1',
    de: `Cho hai biểu thức A = ${A} và B = ${B} với x ≥ 0, x ≠ ${c * c}, x ≠ ${b * b}.`,
    ys: [
      {
        lab: 'a',
        ask: `Tính giá trị của biểu thức A khi x = ${x0}.`,
        kind: 'ans',
        key: keyA,
        errs: errA,
        diem: 0.5,
        skill: 'C1',
      },
      {
        lab: 'b',
        ask: 'Rút gọn biểu thức B.',
        kind: 'expr',
        // đáp án dạng chữ (chỉ để hiện cho chị duyệt; chấm vẫn so giá trị hàm fn)
        show: s === 0 ? `√x/(√x + ${b})` : `(√x ${s < 0 ? '−' : '+'} ${Math.abs(s)})/(√x + ${b})`,
        fn: fB,
        forb: [b * b, c * c],
        maxSqrt: 2,
        maxDiv: 1,
        errFns: [
          [
            (x) => (x + (b + m + p) * r(x) + (-m * b + q)) / (x - b * b),
            'MINUS',
            'Trước phân thức có dấu trừ: đổi dấu cả tử khi bỏ ngoặc',
          ],
          [
            (x) => (x + (s - b) * r(x) + (-b - q)) / (x - b * b),
            'DIST',
            'Nhân phân phối thiếu một số hạng khi quy đồng',
          ],
          [(x) => (r(x) + s) / (r(x) - b), 'CANCEL', 'Rút gọn nhầm nhân tử chung'],
        ],
        diem: 1,
        skill: 'C5',
      },
      yC,
    ],
    v: { a, c, b, m, s, p, q, t1, t },
  };
}

// Câu 1 ý 3 (đề Hà Nội 2026–2027, 17 đề): tìm x để P = a (5) · P < a kèm x nguyên/tự nhiên nhỏ nhất (4) ·
// GTLN/GTNN (4) · x nguyên để P nguyên (3). Không đề nào hỏi "so sánh P với 1". B = (√x + s)/(√x + b), x ≥ 0, x ≠ b², c².
function cau1c(rng, { s, b, c, vs, keyC, errC }) {
  const form = pick(rng, ['eq', 'ineq', 'int', 'ext']);
  const Bv = (x) => (Math.sqrt(x) + s) / (Math.sqrt(x) + b);
  const okx = (x) => x !== b * b && x !== c * c;
  const base = { lab: 'c', kind: 'ans', diem: 0.5, need: 'b', skill: 'C7' };
  if (form === 'ineq') {
    // B tăng dần về 1 (s < b) hoặc giảm dần về 1 (s > b): hỏi số tự nhiên x nhỏ nhất để B vượt qua một ngưỡng
    const lo = Math.min(s / b, 1),
      hi = Math.max(s / b, 1);
    const cands = [
      new F(1, 2),
      new F(2, 3),
      new F(3, 4),
      new F(4, 5),
      new F(5, 4),
      new F(4, 3),
      new F(3, 2),
      new F(2, 1),
    ].filter((z) => z.val() > lo + 1e-9 && z.val() < hi - 1e-9);
    if (cands.length) {
      const v = pick(rng, cands),
        inc = s < b,
        rel = inc ? '>' : '<';
      const holds = (x) => (inc ? Bv(x) > v.val() + 1e-12 : Bv(x) < v.val() - 1e-12);
      let x = 0;
      while (x < 100000 && !(holds(x) && okx(x))) x++;
      let xr = 0;
      while (xr < 100000 && !holds(xr)) xr++; // bỏ quên điều kiện xác định
      const xs = v.d === 1 ? String(v.n) : fr(v.n, v.d);
      const errs = [];
      if (xr !== x)
        errs.push([{ t: 'num', v: N(xr) }, 'DKXD', `x = ${xr} không thoả mãn điều kiện xác định`]);
      let xe = 0; // không nghiêm ngặt (≥ thay vì >)
      while (xe < 100000 && !((inc ? Bv(xe) >= v.val() - 1e-12 : Bv(xe) <= v.val() + 1e-12) && okx(xe))) xe++;
      if (xe !== x)
        errs.push([{ t: 'num', v: N(xe) }, 'STRICTB', 'Dấu của bất đẳng thức là dấu nghiêm ngặt']);
      if (x < 100000)
        return {
          ...base,
          ask: `Tìm số tự nhiên x nhỏ nhất để B ${rel === '>' ? '&gt;' : '&lt;'} ${xs}.`,
          key: { t: 'num', v: N(x) },
          errs,
        };
    }
  }
  if (form === 'int') {
    // B = 1 + (s − b)/(√x + b): nguyên khi x = t² và t + b là ước của |s − b|
    const xs = [];
    for (let t = 0; t <= 60; t++) {
      const d = t + b;
      if ((s - b) % d === 0 && okx(t * t)) xs.push(t * t);
    }
    const tOnly = [];
    for (let t = 0; t <= 60; t++) if ((s - b) % (t + b) === 0 && okx(t * t)) tOnly.push(t);
    const withBad = [];
    for (let t = 0; t <= 60; t++) if ((s - b) % (t + b) === 0) withBad.push(t * t);
    const errs = [];
    if (withBad.length !== xs.length)
      errs.push([{ t: 'set', v: withBad.map(N) }, 'DKXD', 'Có giá trị không thoả mãn điều kiện xác định']);
    if (tOnly.some((t) => t > 1))
      errs.push([{ t: 'set', v: tOnly.map(N) }, 'NOSQ', 'Tìm được √x thì còn phải tính x = (√x)²']);
    return {
      ...base,
      ask: 'Tìm các giá trị nguyên của x để B nhận giá trị nguyên.',
      key: { t: 'set', v: xs.map(N) },
      errs,
    };
  }
  if (form === 'ext') {
    // s < b: B tăng, nhỏ nhất tại x = 0; s > b: B giảm, lớn nhất tại x = 0
    const max = s > b;
    return {
      ...base,
      ask: `Tìm giá trị ${max ? 'lớn nhất' : 'nhỏ nhất'} của biểu thức B.`,
      key: { t: 'num', v: new F(s, b) },
      errs: [[{ t: 'num', v: N(1) }, 'LIM', 'B tiến gần đến 1 khi x rất lớn nhưng không bao giờ bằng 1']],
    };
  }
  return { ...base, ask: `Tìm x để B = ${vs}.`, key: keyC, errs: errC };
}

// ================= CÂU 2 ý 1 · phương trình chứa ẩn ở mẫu =================
export function cau2a(rng) {
  const it = PIECES.P1.gen(rng, { disc: rng() < 0.7 });
  const { key, errs } = keyOf(it);
  return {
    id: 'CAU2A',
    title: 'Câu 2 · ý 1',
    de: it.q,
    ys: [{ lab: '', ask: '', kind: 'ans', key, errs, diem: 0.75, skill: 'P1' }],
    v: it.v,
  };
}

// ================= CÂU 2 ý 1 (dạng mới) · bất phương trình lời văn =================
// 10/22 đề Hà Nội 2026–2027 có: mua hàng với ngân sách, cước xe, thang máy, điểm thi, tiết kiệm. Đáp số là số nguyên
// theo nghĩa thực tế (làm tròn xuống hay lên tuỳ câu hỏi): lỗi hay gặp là không làm tròn hoặc làm tròn sai chiều.
const nd = (x) => String(x).replace('.', ',');
export function cau2c(rng) {
  const t = pick(rng, ['hop', 'taxi', 'thang', 'trac', 'tiet']);
  for (;;) {
    let de, key, errs, unit;
    if (t === 'hop') {
      const a = pick(rng, [35, 40, 45, 48, 55, 60, 65, 75]),
        pc = pick(rng, [10, 15, 20, 25]),
        B = pick(rng, [500, 600, 700, 800, 900, 1000]);
      const one = (a * (100 - pc)) / 100,
        q = B / one;
      if (Number.isInteger(q)) continue;
      key = Math.floor(q);
      errs = [
        [
          N(Math.ceil(q)),
          'CEIL',
          'Số tiền không được vượt ngân sách: lấy số nguyên lớn nhất không vượt quá kết quả',
        ],
        [N(Math.floor(B / a)), 'NODISC', `Mỗi hộp chỉ còn ${nd(one)} nghìn đồng sau khi giảm ${pc}%`],
      ];
      de = `Một cửa hàng bán hộp quà với giá niêm yết ${a} nghìn đồng/hộp và đang giảm giá ${pc}% cho mỗi hộp. Bạn Lan có ${B} nghìn đồng. Hỏi Lan mua được nhiều nhất bao nhiêu hộp quà?`;
      unit = 'hộp';
    } else if (t === 'taxi') {
      const a = pick(rng, [10, 12, 15]),
        b = pick(rng, [13, 14, 15, 16, 17, 18]),
        C = pick(rng, [150, 180, 200, 250, 300]);
      const q = 1 + (C - a) / b;
      if (Number.isInteger(q)) continue;
      key = Math.floor(q);
      errs = [
        [N(Math.ceil(q)), 'CEIL', 'Tổng tiền không được vượt quá số tiền đang có: lấy số nguyên lớn nhất'],
        [N(Math.floor((C - a) / b)), 'FIRSTKM', 'Đã tính riêng 1 km đầu tiên: số km = 1 + số km tiếp theo'],
        [N(Math.floor(C / b)), 'NOBASE', `Km đầu tiên giá ${a} nghìn đồng, khác các km sau`],
      ];
      de = `Giá cước một hãng taxi: ${a} nghìn đồng cho 1 km đầu tiên, từ km thứ hai trở đi là ${b} nghìn đồng/km. Bạn Minh có ${C} nghìn đồng. Hỏi Minh đi được tối đa bao nhiêu ki-lô-mét (số km là số nguyên)?`;
      unit = 'km';
    } else if (t === 'thang') {
      const W = pick(rng, [450, 500, 550, 600, 630, 800]),
        w0 = pick(rng, [25, 30, 40, 45]),
        m = pick(rng, [60, 65, 70, 75]);
      const q = (W - w0) / m;
      if (Number.isInteger(q)) continue;
      key = Math.floor(q);
      errs = [
        [N(Math.ceil(q)), 'CEIL', 'Không được vượt tải trọng: lấy số nguyên lớn nhất'],
        [N(Math.floor(W / m)), 'NOBASE', `Phải trừ ${w0} kg đồ đang có trong thang`],
      ];
      de = `Một thang máy chở được tối đa ${W} kg. Trong thang đang có một thùng hàng nặng ${w0} kg. Coi mỗi người nặng ${m} kg. Hỏi thang máy chở thêm được nhiều nhất bao nhiêu người?`;
      unit = 'người';
    } else if (t === 'trac') {
      const n = pick(rng, [20, 25, 30, 40]),
        a = pick(rng, [4, 5]),
        b = pick(rng, [1, 2]),
        T = pick(rng, [50, 60, 70, 80, 90, 100]);
      if (T >= a * n) continue;
      const q = (T + b * n) / (a + b);
      key = Math.floor(q) + 1; // phải lớn hơn T: số câu đúng nhỏ nhất lớn hơn q
      if (key > n) continue;
      errs = [
        ...(Number.isInteger(q)
          ? [[N(q), 'STRICT', `Cần nhiều hơn ${T} điểm, không phải bằng ${T}`]]
          : [
              [N(Math.floor(q)), 'FLOOR', 'Số câu đúng phải lớn hơn kết quả: lấy số nguyên nhỏ nhất lớn hơn'],
            ]),
        [N(Math.floor(T / a) + 1), 'NOMINUS', `Mỗi câu sai bị trừ ${b} điểm`],
      ];
      de = `Một bài kiểm tra có ${n} câu hỏi. Mỗi câu trả lời đúng được ${a} điểm, mỗi câu trả lời sai bị trừ ${b} điểm. Bạn An trả lời tất cả các câu và được hơn ${T} điểm. Hỏi An trả lời đúng ít nhất bao nhiêu câu?`;
      unit = 'câu';
    } else {
      const A0 = pick(rng, [200, 300, 400, 500]),
        b = pick(rng, [35, 40, 45, 60, 70]),
        C = pick(rng, [1200, 1500, 1800, 2000]);
      const q = (C - A0) / b;
      if (Number.isInteger(q)) continue;
      key = Math.ceil(q);
      errs = [
        [N(Math.floor(q)), 'FLOOR', 'Phải đủ tiền: lấy số nguyên nhỏ nhất không nhỏ hơn kết quả'],
        [N(Math.ceil(C / b)), 'NOBASE', `Bạn đã có sẵn ${A0} nghìn đồng`],
      ];
      de = `Bạn Hà đã có ${A0} nghìn đồng và muốn mua một chiếc xe đạp giá ${C} nghìn đồng. Mỗi tuần Hà để dành thêm được ${b} nghìn đồng. Hỏi sau ít nhất bao nhiêu tuần Hà có đủ tiền mua xe?`;
      unit = 'tuần';
    }
    errs = errs.filter(([w], i, arr) => !w.eq(N(key)) && arr.findIndex(([z]) => z.eq(w)) === i);
    return {
      id: 'CAU2C',
      title: 'Câu 2 · ý 1',
      de,
      ys: [
        { lab: '', ask: '', kind: 'int', pre: 'Đáp số:', unit, key: N(key), errs, diem: 0.75, skill: 'P2T' },
      ],
      v: { t, key },
    };
  }
}

// ================= CÂU 2 ý 2 · bài toán lập hệ phương trình =================
// Đề Hà Nội 2026–2027: làm chung công việc (7 đề), giá niêm yết + giảm % (5), chuyển động (3), vượt mức % (2),
// lãi suất (2), quyên góp/vé. Số liệu % viết dạng thập phân, thời gian có thể lẻ phút như đề thật.
// Ý a (chọn hệ, một lần) tách lỗi LẬP hệ khỏi lỗi GIẢI hệ ở ý b.
const pc = (p) => nd(p / 100);
function ctxQuyengop(rng) {
  let x, y;
  do {
    x = ri(rng, 30, 45);
    y = ri(rng, 30, 45);
  } while (x === y);
  const a = ri(rng, 2, 5),
    b = pick(
      rng,
      [2, 3, 4, 5, 6].filter((z) => z !== a),
    );
  const S = x + y,
    T = a * x + b * y;
  return {
    de: `Hai lớp 9A và 9B có tổng cộng ${S} học sinh. Trong đợt quyên góp sách, mỗi bạn lớp 9A góp ${a} quyển, mỗi bạn lớp 9B góp ${b} quyển; cả hai lớp góp được ${T} quyển. Tính số học sinh của mỗi lớp.`,
    vars: 'Gọi số học sinh lớp 9A là x, lớp 9B là y (x, y nguyên dương).',
    sys: `x + y = ${S} và ${a}x + ${b}y = ${T}`,
    wrong: [
      [
        `x + y = ${S} và ${b}x + ${a}y = ${T}`,
        'SWAPC',
        'Số sách mỗi bạn lớp 9A góp gắn với x (số học sinh lớp 9A)',
      ],
      [`x + y = ${T} và ${a}x + ${b}y = ${S}`, 'MIXUP', 'Tổng số học sinh là x + y; tổng số sách là ax + by'],
      [`${a}x + ${b}y = ${S} và x + y = ${T}`, 'MIXUP', 'Tổng số học sinh là x + y; tổng số sách là ax + by'],
    ],
    labels: [
      ['Lớp 9A', 'học sinh'],
      ['Lớp 9B', 'học sinh'],
    ],
    key: [x, y],
    alt: [[solve(1, 1, S, b, a, T), 'SWAPC', 'Lập phương trình sai: số sách mỗi bạn của từng lớp']],
  };
}
function ctxGiamgia(rng) {
  let x, y;
  do {
    x = 20 * ri(rng, 8, 25);
    y = 20 * ri(rng, 8, 25);
  } while (x === y);
  const p = pick(rng, [10, 15, 20, 25, 30]),
    q = pick(
      rng,
      [10, 15, 20, 25, 30].filter((z) => z !== p),
    );
  const S = x + y,
    T = ((100 - p) * x + (100 - q) * y) / 100;
  return {
    de: `Tổng giá niêm yết của một chiếc áo và một chiếc quần là ${S} nghìn đồng. Trong đợt khuyến mãi, áo được giảm ${p}%, quần được giảm ${q}% so với giá niêm yết, nên bạn Nam chỉ phải trả ${nd(T)} nghìn đồng cho cả hai. Tính giá niêm yết của mỗi món.`,
    vars: 'Gọi giá niêm yết của áo là x, của quần là y (nghìn đồng; 0 < x, y < ' + S + ').',
    sys: `x + y = ${S} và ${pc(100 - p)}x + ${pc(100 - q)}y = ${nd(T)}`,
    wrong: [
      [
        `x + y = ${S} và ${pc(p)}x + ${pc(q)}y = ${nd(T)}`,
        'PCT',
        `Giảm ${p}% thì phải trả ${100 - p}% giá niêm yết, tức là ${pc(100 - p)}x`,
      ],
      [
        `x + y = ${S} và ${pc(100 - q)}x + ${pc(100 - p)}y = ${nd(T)}`,
        'SWAPC',
        `Áo (x) được giảm ${p}%, quần (y) được giảm ${q}%`,
      ],
      [
        `x + y = ${S} và ${100 - p}x + ${100 - q}y = ${nd(T)}`,
        'PCT100',
        `${100 - p}% viết thành số là ${pc(100 - p)}`,
      ],
    ],
    labels: [
      ['Áo', 'nghìn đồng'],
      ['Quần', 'nghìn đồng'],
    ],
    key: [x, y],
    alt: [[solve(1, 1, S, p / 100, q / 100, T), 'PCT', 'Lập phương trình sai: giảm p% thì trả (100 − p)%']],
  };
}
const CHUNG = [
  [20, 30, 12],
  [15, 10, 6],
  [12, 24, 8],
  [30, 20, 12],
  [36, 18, 12],
  [24, 12, 8],
  [40, 10, 8],
  [18, 9, 6],
  [28, 21, 12],
  [45, 30, 18],
];
function ctxLamchung(rng) {
  for (;;) {
    const [x, y, T] = pick(rng, CHUNG);
    const p = ri(rng, 2, Math.max(2, Math.floor(x / 2)));
    const qn = y * (x - p);
    if (qn % x) continue;
    const q = qn / x;
    if (q <= 0 || q === p) continue;
    return {
      de: `Hai đội công nhân cùng làm một công việc thì hoàn thành trong ${T} ngày. Nếu đội thứ nhất làm một mình trong ${p} ngày rồi đội thứ hai làm tiếp một mình trong ${q} ngày thì xong công việc. Hỏi mỗi đội làm một mình thì sau bao nhiêu ngày hoàn thành công việc?`,
      vars:
        'Gọi số ngày đội thứ nhất, đội thứ hai làm một mình xong công việc lần lượt là x, y (x, y > ' +
        T +
        ').',
      sys: `1/x + 1/y = 1/${T} và ${p}/x + ${q}/y = 1`,
      wrong: [
        [
          `x + y = ${T} và ${p}x + ${q}y = 1`,
          'RATE',
          'Mỗi ngày đội làm một mình được 1/x công việc; cộng năng suất chứ không cộng số ngày',
        ],
        [
          `1/x + 1/y = 1/${T} và ${q}/x + ${p}/y = 1`,
          'SWAPC',
          `Đội thứ nhất (x) làm ${p} ngày, đội thứ hai (y) làm ${q} ngày`,
        ],
        [
          `1/x + 1/y = ${T} và ${p}/x + ${q}/y = 1`,
          'RATE',
          `Cả hai đội làm chung mỗi ngày được 1/${T} công việc`,
        ],
      ],
      labels: [
        ['Đội thứ nhất', 'ngày'],
        ['Đội thứ hai', 'ngày'],
      ],
      key: [x, y],
      alt: [],
    };
  }
}
function ctxXuoinguoc(rng) {
  for (;;) {
    const x = ri(rng, 15, 30),
      y = ri(rng, 2, 5);
    const t1m = pick(rng, [60, 72, 80, 90, 96, 100, 120]);
    const S = ((x + y) * t1m) / 60;
    if (!Number.isInteger(S)) continue;
    const t2m = (S * 60) / (x - y);
    if (!Number.isInteger(t2m) || t2m === t1m) continue;
    const hm = (m) =>
      m % 60 === 0 ? `${m / 60} giờ` : m < 60 ? `${m} phút` : `${Math.floor(m / 60)} giờ ${m % 60} phút`;
    const h = (m) => {
      const f = new F(m, 60);
      return f.d === 1 ? String(f.n) : `(${f.n}/${f.d})`;
    };
    return {
      de: `Một ca nô xuôi dòng một khúc sông dài ${S} km hết ${hm(t1m)} và ngược dòng khúc sông đó hết ${hm(t2m)}. Tính vận tốc riêng của ca nô và vận tốc của dòng nước (coi các vận tốc không đổi).`,
      vars: 'Gọi vận tốc riêng của ca nô là x, vận tốc dòng nước là y (km/h; x > y > 0).',
      sys: `${h(t1m)}(x + y) = ${S} và ${h(t2m)}(x − y) = ${S}`,
      wrong: [
        [
          `${h(t1m)}(x − y) = ${S} và ${h(t2m)}(x + y) = ${S}`,
          'DIR',
          'Xuôi dòng: vận tốc ca nô cộng vận tốc dòng nước; ngược dòng: trừ',
        ],
        [
          `${t1m}(x + y) = ${S} và ${t2m}(x − y) = ${S}`,
          'UNIT',
          'Vận tốc tính theo km/h thì thời gian phải đổi ra giờ',
        ],
        [
          `x + y = ${S} · ${h(t1m)} và x − y = ${S} · ${h(t2m)}`,
          'VT',
          'Quãng đường = vận tốc × thời gian, nên vận tốc = quãng đường : thời gian',
        ],
      ],
      labels: [
        ['Vận tốc riêng của ca nô', 'km/h'],
        ['Vận tốc dòng nước', 'km/h'],
      ],
      key: [x, y],
      alt: [],
    };
  }
}
function ctxVuotmuc(rng) {
  let x, y;
  do {
    x = 20 * ri(rng, 10, 30);
    y = 20 * ri(rng, 10, 30);
  } while (x === y);
  const p = pick(rng, [10, 15, 20]),
    q = pick(
      rng,
      [10, 12, 15, 25].filter((z) => z !== p),
    );
  const S = x + y,
    T = ((100 + p) * x + (100 + q) * y) / 100;
  if (!Number.isInteger(T)) return ctxVuotmuc(rng);
  return {
    de: `Theo kế hoạch, hai tổ sản xuất phải làm tổng cộng ${S} sản phẩm. Khi thực hiện, tổ I vượt mức ${p}%, tổ II vượt mức ${q}% so với kế hoạch của mỗi tổ, nên cả hai tổ làm được ${T} sản phẩm. Tính số sản phẩm mỗi tổ phải làm theo kế hoạch.`,
    vars: 'Gọi số sản phẩm tổ I, tổ II phải làm theo kế hoạch lần lượt là x, y (x, y nguyên dương).',
    sys: `x + y = ${S} và ${nd((100 + p) / 100)}x + ${nd((100 + q) / 100)}y = ${T}`,
    wrong: [
      [
        `x + y = ${S} và ${pc(p)}x + ${pc(q)}y = ${T}`,
        'PCT',
        `Vượt mức ${p}% thì làm được ${100 + p}% kế hoạch; hoặc phần vượt là ${T - S} sản phẩm`,
      ],
      [
        `x + y = ${S} và ${nd((100 + q) / 100)}x + ${nd((100 + p) / 100)}y = ${T}`,
        'SWAPC',
        `Tổ I (x) vượt ${p}%, tổ II (y) vượt ${q}%`,
      ],
      [
        `x + y = ${T} và ${nd((100 + p) / 100)}x + ${nd((100 + q) / 100)}y = ${S}`,
        'MIXUP',
        'Kế hoạch là x + y; thực tế là phần đã tăng',
      ],
    ],
    labels: [
      ['Tổ I', 'sản phẩm'],
      ['Tổ II', 'sản phẩm'],
    ],
    key: [x, y],
    alt: [
      [solve(1, 1, S, p / 100, q / 100, T), 'PCT', 'Lập phương trình sai: vượt p% thì làm được (100 + p)%'],
    ],
  };
}
function ctxLaisuat(rng) {
  let x, y;
  do {
    x = 50 * ri(rng, 2, 12);
    y = 50 * ri(rng, 2, 12);
  } while (x === y);
  const p = pick(rng, [5, 6, 7]),
    q = pick(
      rng,
      [4, 5, 6, 8].filter((z) => z !== p),
    );
  const S = x + y,
    I = (p * x + q * y) / 100;
  return {
    de: `Bác Hưng gửi tổng cộng ${S} triệu đồng vào hai ngân hàng: ngân hàng A với lãi suất ${p}%/năm, ngân hàng B với lãi suất ${q}%/năm. Sau một năm, tổng tiền lãi bác nhận được là ${nd(I)} triệu đồng. Hỏi bác đã gửi vào mỗi ngân hàng bao nhiêu tiền?`,
    vars: `Gọi số tiền gửi ngân hàng A, B lần lượt là x, y (triệu đồng; 0 < x, y < ${S}).`,
    sys: `x + y = ${S} và ${pc(p)}x + ${pc(q)}y = ${nd(I)}`,
    wrong: [
      [`x + y = ${S} và ${p}x + ${q}y = ${nd(I)}`, 'PCT100', `${p}% viết thành số là ${pc(p)}`],
      [
        `x + y = ${S} và ${nd((100 + p) / 100)}x + ${nd((100 + q) / 100)}y = ${nd(I)}`,
        'TOTAL',
        'Đề cho tiền lãi, không phải cả gốc lẫn lãi',
      ],
      [
        `x + y = ${S} và ${pc(q)}x + ${pc(p)}y = ${nd(I)}`,
        'SWAPC',
        `Ngân hàng A (x) lãi ${p}%, ngân hàng B (y) lãi ${q}%`,
      ],
    ],
    labels: [
      ['Ngân hàng A', 'triệu đồng'],
      ['Ngân hàng B', 'triệu đồng'],
    ],
    key: [x, y],
    alt: [
      [solve(1, 1, S, q / 100, p / 100, I), 'SWAPC', 'Lập phương trình sai: lãi suất của từng ngân hàng'],
    ],
  };
}
const CTX = {
  quyengop: ctxQuyengop,
  giamgia: ctxGiamgia,
  lamchung: ctxLamchung,
  xuoinguoc: ctxXuoinguoc,
  vuotmuc: ctxVuotmuc,
  laisuat: ctxLaisuat,
};
export function cau2b(rng) {
  const ctx = pick(rng, Object.keys(CTX));
  const C = CTX[ctx](rng);
  const choices = [C.sys, ...C.wrong.map((w) => w[0])].sort(() => rng() - 0.5);
  const key = C.key.map(N);
  const errs = [
    [[key[1], key[0]], 'SWAP', `Kiểm tra lại: đại lượng nào là ${C.labels[0][0].toLowerCase()}`],
    ...C.alt.filter(([w]) => w && w.every((z) => z.d === 1 && z.n > 0)).map(([w, c, n]) => [w, c, n]),
  ].filter(
    ([w], i, arr) =>
      !(w[0].eq(key[0]) && w[1].eq(key[1])) && arr.findIndex(([z]) => z[0].eq(w[0]) && z[1].eq(w[1])) === i,
  );
  return {
    id: 'CAU2B',
    title: 'Câu 2 · ý 2',
    de: C.de,
    ys: [
      {
        lab: 'a',
        ask: `${C.vars} Hệ phương trình lập được là:`,
        kind: 'choice',
        choices,
        ans: C.sys,
        errs: C.wrong,
        oneTry: true,
        diem: 0.5,
        skill: 'P4',
      },
      {
        lab: 'b',
        ask: 'Trả lời câu hỏi của bài toán.',
        kind: 'two',
        labels: C.labels,
        key,
        errs,
        diem: 1,
        skill: 'P4',
      },
    ],
    v: { ctx, key: C.key },
  };
}
function solve(a1, b1, c1, a2, b2, c2) {
  const D = a1 * b2 - a2 * b1;
  if (!D) return null;
  return [new F(c1 * b2 - c2 * b1, D), new F(a1 * c2 - a2 * c1, D)];
}

// ================= CÂU 3 · hình học thực tế =================
const rad = (g) => (g * Math.PI) / 180;
const DIG = ['hàng đơn vị', 'hàng phần mười', 'hàng phần trăm'];
const dec = (x) => String(x).replace('.', ',');
export function cau3(rng) {
  // Đề Hà Nội 2026–2027 (12 đề lượng giác): cây/tháp có tầm mắt, thang, diều, bóng cột cờ/hải đăng, góc hạ từ đài
  // quan sát xuống thuyền, cầu trượt. Câu 3 trước 14/12 chỉ có cây và thang (chị góp ý).
  const t = pick(rng, ['thap', 'thang', 'thangchan', 'dieu', 'goc', 'bong', 'ha', 'truot']);
  const dig = pick(rng, [1, 1, 2]);
  let de,
    exact,
    alt,
    fig,
    unit = 'm';
  if (t === 'thap') {
    const d = pick(rng, [12, 15, 18, 20, 25, 30]),
      al = pick(rng, [32, 35, 38, 40, 42, 50, 55]);
    const H0 = pick(rng, [0, 1.5, 1.6]);
    de = `Một người đứng cách chân một cái cây ${d} m, nhìn thấy ngọn cây với góc nâng ${al}°${H0 ? `. Mắt người đó cách mặt đất ${dec(H0)} m` : ''}. Tính chiều cao của cây (làm tròn kết quả đến ${DIG[dig]}).`;
    exact = d * Math.tan(rad(al)) + H0;
    alt = [
      [d * Math.sin(rad(al)) + H0, 'RATIO'],
      [d * Math.cos(rad(al)) + H0, 'RATIO'],
      [d / Math.tan(rad(al)) + H0, 'RATIO'],
      ...(H0 ? [[d * Math.tan(rad(al)), 'H0']] : []),
    ];
    fig = { t: 'tree', d, al, H0 };
  } else if (t === 'thang' || t === 'thangchan') {
    const L = pick(rng, [3, 3.5, 4, 4.5, 5, 6]),
      al = pick(rng, [60, 62, 65, 68, 70, 72, 75]);
    const up = t === 'thang';
    de = `Một chiếc thang dài ${dec(L)} m dựa vào tường, góc tạo bởi thang và mặt đất là ${al}°. Tính ${up ? 'độ cao của đầu thang so với mặt đất' : 'khoảng cách từ chân thang đến chân tường'} (làm tròn kết quả đến ${DIG[dig]}).`;
    exact = up ? L * Math.sin(rad(al)) : L * Math.cos(rad(al));
    alt = [
      [up ? L * Math.cos(rad(al)) : L * Math.sin(rad(al)), 'RATIO'],
      [up ? L * Math.tan(rad(al)) : L / Math.tan(rad(al)), 'RATIO'],
    ];
    fig = { t: 'ladder', L, al, up };
  } else if (t === 'dieu') {
    const L = pick(rng, [20, 25, 30, 40, 50]),
      al = pick(rng, [30, 35, 40, 50]);
    de = `Bạn Nam thả diều, dây diều dài ${L} m (coi như căng thẳng) và tạo với mặt đất góc ${al}°. Tính độ cao của con diều so với mặt đất (làm tròn kết quả đến ${DIG[dig]}).`;
    exact = L * Math.sin(rad(al));
    alt = [
      [L * Math.cos(rad(al)), 'RATIO'],
      [L * Math.tan(rad(al)), 'RATIO'],
    ];
    fig = { t: 'kite', L, al };
  } else if (t === 'bong') {
    const sh = pick(rng, [8, 10, 12, 15, 18, 20, 24]),
      al = pick(rng, [28, 32, 35, 40, 42, 48, 52, 56]);
    const what = pick(rng, ['cột cờ', 'ngọn hải đăng', 'toà nhà']);
    de = `Vào một buổi chiều, khi tia nắng mặt trời tạo với mặt đất một góc ${al}° thì bóng của một ${what} trên mặt đất dài ${sh} m. Tính chiều cao của ${what} (làm tròn kết quả đến ${DIG[dig]}).`;
    exact = sh * Math.tan(rad(al));
    alt = [
      [sh / Math.tan(rad(al)), 'RATIO'],
      [sh * Math.sin(rad(al)), 'RATIO'],
      [sh * Math.cos(rad(al)), 'RATIO'],
    ];
    fig = { t: 'flag', h: '?', s: sh, al };
  } else if (t === 'ha') {
    const h = pick(rng, [30, 35, 40, 45, 50, 60, 80]),
      al = pick(rng, [12, 15, 18, 20, 25, 28, 32]);
    de = `Từ đỉnh một đài quan sát cao ${h} m so với mặt nước biển, một người nhìn thấy một chiếc thuyền với góc hạ ${al}°. Tính khoảng cách từ thuyền đến chân đài quan sát (làm tròn kết quả đến ${DIG[dig]}).`;
    exact = h / Math.tan(rad(al));
    alt = [
      [h * Math.tan(rad(al)), 'RATIO'],
      [h / Math.sin(rad(al)), 'RATIO'],
      [h * Math.sin(rad(al)), 'RATIO'],
    ];
    fig = { t: 'depress', h, al };
  } else if (t === 'truot') {
    const L = pick(rng, [2.4, 2.5, 3, 3.2, 3.5, 4]),
      h = pick(rng, [1.2, 1.4, 1.5, 1.6, 1.8, 2]);
    if (h >= L) return cau3(rng);
    de = `Một máng trượt cho trẻ em dài ${dec(L)} m, đầu trên của máng cao ${dec(h)} m so với mặt đất. Tính góc tạo bởi máng trượt và mặt đất (làm tròn kết quả đến độ).`;
    exact = (Math.asin(h / L) * 180) / Math.PI;
    alt = [
      [(Math.acos(h / L) * 180) / Math.PI, 'RATIO'],
      [(Math.atan(h / L) * 180) / Math.PI, 'RATIO'],
    ];
    unit = '°';
    fig = { t: 'ladder', L, al: '?', up: false, slide: true, h };
    return {
      id: 'CAU3',
      title: 'Câu 3',
      de,
      fig,
      ys: [{ lab: '', ask: '', kind: 'round', dig: 0, exact, alt, unit, diem: 1, skill: 'H3' }],
      v: { t, L, h },
    };
  } else {
    const h = pick(rng, [6, 8, 9, 10, 12, 15]),
      s = pick(
        rng,
        [5, 7, 10, 11, 13, 14].filter((z) => z !== h),
      );
    de = `Một cột cờ cao ${h} m có bóng trên mặt đất dài ${s} m. Tính góc tạo bởi tia nắng mặt trời và mặt đất (làm tròn kết quả đến độ).`;
    exact = (Math.atan(h / s) * 180) / Math.PI;
    alt = [
      [(Math.atan(s / h) * 180) / Math.PI, 'RATIO'],
      [(Math.asin(Math.min(1, h / s)) * 180) / Math.PI, 'RATIO'],
    ];
    unit = '°';
    fig = { t: 'flag', h, s };
    return {
      id: 'CAU3',
      title: 'Câu 3',
      de,
      fig,
      ys: [{ lab: '', ask: '', kind: 'round', dig: 0, exact, alt, unit, diem: 1, skill: 'H3' }],
      v: { t, h, s },
    };
  }
  return {
    id: 'CAU3',
    title: 'Câu 3',
    de,
    fig,
    ys: [{ lab: '', ask: '', kind: 'round', dig, exact, alt, unit, diem: 1, skill: 'H3' }],
    v: { t, dig },
  };
}

// ================= CÂU 4 · phần tính (phần chứng minh tạm cất, chị chốt 10/12) =================
// Đề Hà Nội 2026–2027: hai/ba đường cao (7 đề), tam giác vuông + đường cao (7), hai tiếp tuyến (4), nửa đường tròn (2).
// Trước 14/12 chỉ có hai tiếp tuyến (chị: "3 hình giống y hệt nhau"). Mỗi họ: hai ý tính độ dài, một ý góc làm tròn.
const TRI = [
  [3, 4, 5],
  [5, 12, 13],
  [6, 8, 10],
  [8, 15, 17],
  [9, 12, 15],
  [12, 16, 20],
  [7, 24, 25],
  [20, 21, 29],
];
const deg = (x) => (x * 180) / Math.PI;
const yNum = (lab, ask, v, errs, diem, skill, sol) => ({
  lab,
  ask,
  kind: 'ans',
  key: { t: 'num', v },
  errs: errs.filter(([w]) => !w.v.eq(v)),
  diem,
  skill,
  sol,
});
const yDeg = (lab, ask, exact, alt, diem, skill, sol) => ({
  lab,
  ask,
  kind: 'round',
  dig: 0,
  exact,
  alt,
  unit: '°',
  diem,
  skill,
  sol,
});
export function cau4(rng) {
  const fam = pick(rng, ['tan2', 'rtalt', 'semi', 'alt2']);
  const [p, q, r] = pick(rng, TRI);
  const n = (x) => ({ t: 'num', v: x instanceof F ? x : N(x) });
  if (fam === 'rtalt') {
    // tam giác ABC vuông tại A, đường cao AH, AB = p, AC = q
    const ah = new F(p * q, r),
      bh = new F(p * p, r);
    return {
      id: 'CAU4',
      title: 'Câu 4 · phần tính',
      de: `Cho tam giác ABC vuông tại A, đường cao AH (H thuộc BC). Biết AB = ${p} cm, AC = ${q} cm.`,
      fig: { t: 'rtalt' },
      ys: [
        yNum(
          'a',
          'Tính độ dài BC (cm).',
          N(r),
          [[n(p + q), 'PY', 'Dùng định lí Pythagore: BC² = AB² + AC²']],
          0.5,
          'H2',
          `BC = √(AB² + AC²) = √(${p * p} + ${q * q}) = ${r} cm.`,
        ),
        yNum(
          'b',
          'Tính độ dài đường cao AH (cm).',
          ah,
          [
            [n(new F(r, 2)), 'MED', 'AH là đường cao, không phải trung tuyến: AH · BC = AB · AC'],
            [n(bh), 'PROJ', 'BH là hình chiếu của AB; đường cao AH = AB · AC/BC'],
          ],
          0.75,
          'H2',
          `AH · BC = AB · AC nên AH = ${p} · ${q}/${r} = ${ah.txt()} cm.`,
        ),
        yDeg(
          'c',
          'Tính số đo góc ABC (làm tròn kết quả đến độ).',
          deg(Math.atan(q / p)),
          [[deg(Math.atan(p / q)), 'RATIO']],
          0.5,
          'H1',
          `tan B = AC/AB = ${q}/${p}, nên góc B ≈ ${Math.round(deg(Math.atan(q / p)))}°.`,
        ),
      ],
      v: { fam, p, q, r },
    };
  }
  if (fam === 'semi') {
    // nửa đường tròn (O) đường kính AB, C trên nửa đường tròn: tam giác ACB vuông tại C (OC = OA = OB)
    const ch = new F(p * q, r);
    return {
      id: 'CAU4',
      title: 'Câu 4 · phần tính',
      de: `Cho nửa đường tròn tâm O đường kính AB = ${r} cm. Lấy điểm C trên nửa đường tròn sao cho AC = ${p} cm. Kẻ CH vuông góc với AB tại H.`,
      fig: { t: 'semi' },
      ys: [
        yNum(
          'a',
          'Tính độ dài BC (cm).',
          N(q),
          [
            [n(r - p), 'PY', 'Tam giác ACB vuông tại C (vì OC = OA = OB): dùng định lí Pythagore'],
            [n(new F(r, 2)), 'RAD', 'BC là dây, không phải bán kính'],
          ],
          0.5,
          'D3',
          `OC = OA = OB nên tam giác ACB vuông tại C; BC = √(AB² − AC²) = ${q} cm.`,
        ),
        yNum(
          'b',
          'Tính độ dài CH (cm).',
          ch,
          [[n(new F(r, 2)), 'RAD', 'CH là đường cao của tam giác vuông ACB: CH · AB = AC · BC']],
          0.75,
          'H2',
          `CH · AB = AC · BC nên CH = ${p} · ${q}/${r} = ${ch.txt()} cm.`,
        ),
        yDeg(
          'c',
          'Tính số đo góc CAB (làm tròn kết quả đến độ).',
          deg(Math.atan(q / p)),
          [[deg(Math.atan(p / q)), 'RATIO']],
          0.5,
          'H1',
          `tan A = BC/AC = ${q}/${p}, nên góc CAB ≈ ${Math.round(deg(Math.atan(q / p)))}°.`,
        ),
      ],
      v: { fam, p, q, r },
    };
  }
  if (fam === 'alt2') {
    // tam giác ABC nhọn, hai đường cao BD, CE: AD = AB cos A, AE = AC cos A (tam giác ADB, AEC vuông)
    // tỉ lệ AD : BD : AB theo một bộ ba Pythagore (cos A = a/c), AC = c·m, AE = a·m
    let k, m, ta, tb, tc;
    for (;;) {
      [ta, tb, tc] = pick(rng, [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
        [20, 21, 29],
      ]);
      k = pick(rng, [1, 2, 3]);
      m = pick(
        rng,
        [1, 2, 3].filter((z) => z !== k),
      );
      const cA = ta / tc,
        c2 = tc * tc;
      const b2 = c2 * k * k + c2 * m * m - 2 * c2 * k * m * cA;
      if (tc * k > 40 || tc * m > 40) continue;
      if (ta * k < tc * m && ta * m < tc * k && c2 * k * k < b2 + c2 * m * m && c2 * m * m < b2 + c2 * k * k)
        break;
    }
    const AB = tc * k,
      AD = ta * k,
      BD = tb * k,
      AC = tc * m,
      AE = ta * m;
    return {
      id: 'CAU4',
      title: 'Câu 4 · phần tính',
      de: `Cho tam giác ABC có ba góc nhọn, hai đường cao BD và CE (D thuộc AC, E thuộc AB). Biết AB = ${AB} cm, AD = ${AD} cm, AC = ${AC} cm.`,
      fig: { t: 'alt2' },
      ys: [
        yNum(
          'a',
          'Tính độ dài BD (cm).',
          N(BD),
          [[n(AB - AD), 'PY', 'Tam giác ADB vuông tại D: BD² = AB² − AD²']],
          0.5,
          'H2',
          `Tam giác ADB vuông tại D: BD = √(${AB}² − ${AD}²) = ${BD} cm.`,
        ),
        yNum(
          'b',
          'Tính độ dài AE (cm).',
          N(AE),
          [
            [n(new F(AB * AD, AC)), 'SIM', 'Tam giác ADB đồng dạng tam giác AEC: AD/AB = AE/AC'],
            [n(AD), 'SAME', 'AE khác AD vì AB ≠ AC'],
          ],
          0.75,
          'H2',
          `Tam giác ADB đồng dạng tam giác AEC (g.g) nên AE/AC = AD/AB, AE = ${AC} · ${AD}/${AB} = ${AE} cm.`,
        ),
        yDeg(
          'c',
          'Tính số đo góc BAC (làm tròn kết quả đến độ).',
          deg(Math.acos(ta / tc)),
          [[deg(Math.asin(ta / tc)), 'RATIO']],
          0.5,
          'H1',
          `cos A = AD/AB = ${AD}/${AB}, nên góc BAC ≈ ${Math.round(deg(Math.acos(ta / tc)))}°.`,
        ),
      ],
      v: { fam, AB, AD, AC },
    };
  }
  const [rr, ab, d] = [p, q, r];
  const bh = new F(ab * rr, d);
  const ang = deg(Math.acos(rr / d));
  return {
    id: 'CAU4',
    title: 'Câu 4 · phần tính',
    de: `Từ điểm A nằm ngoài đường tròn (O; R), kẻ hai tiếp tuyến AB, AC với đường tròn (B, C là các tiếp điểm). Gọi H là giao điểm của AO và BC. Cho R = ${rr} cm, OA = ${d} cm.`,
    fig: { t: 'tan2' },
    ys: [
      yNum(
        'a',
        'Tính độ dài AB (cm).',
        N(ab),
        [[n(d - rr), 'PY', 'Dùng định lí Pythagore trong tam giác vuông']],
        0.5,
        'D3',
        `AB ⊥ OB (tiếp tuyến) nên AB = √(OA² − OB²) = ${ab} cm.`,
      ),
      yNum(
        'b',
        'Tính độ dài BC (cm).',
        bh.mul(2),
        [[n(bh), 'HALF', 'H là trung điểm của BC']],
        0.75,
        'H2',
        `BH là đường cao của tam giác vuông ABO: BH = AB · OB/OA = ${bh.txt()} cm, BC = 2BH = ${bh.mul(2).txt()} cm.`,
      ),
      yDeg(
        'c',
        'Tính số đo góc AOB (làm tròn kết quả đến độ).',
        ang,
        [[90 - ang, 'RATIO']],
        0.5,
        'H2',
        `cos AOB = OB/OA = ${rr}/${d}, nên góc AOB ≈ ${Math.round(ang)}°.`,
      ),
    ],
    v: { fam, r: rr, ab, d },
  };
}
