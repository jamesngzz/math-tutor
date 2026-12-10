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
  const k3 = pick(rng, ['ok', 'eqb', 'neg']);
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
      {
        lab: 'c',
        ask: `Tìm x để B = ${vs}.`,
        kind: 'ans',
        key: keyC,
        errs: errC,
        diem: 0.5,
        need: 'b',
        skill: 'C7',
      },
    ],
    v: { a, c, b, m, s, p, q, t1, t },
  };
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

// ================= CÂU 2 ý 2 · bài toán lập hệ phương trình =================
export function cau2b(rng) {
  if (rng() < 0.5) {
    const x = ri(rng, 30, 45),
      y = ri(rng, 30, 45);
    const a = ri(rng, 2, 5),
      b = pick(
        rng,
        [2, 3, 4, 5, 6].filter((z) => z !== a),
      );
    // lỗi hay gặp: gán nhầm số sách mỗi lớp (đổi a, b)
    const sw = solve(1, 1, x + y, b, a, a * x + b * y);
    return {
      id: 'CAU2B',
      title: 'Câu 2 · ý 2',
      de: `Hai lớp 9A và 9B có tổng cộng ${x + y} học sinh. Trong đợt quyên góp sách, mỗi bạn lớp 9A góp ${a} quyển, mỗi bạn lớp 9B góp ${b} quyển; cả hai lớp góp được ${a * x + b * y} quyển. Tính số học sinh của mỗi lớp.`,
      ys: [
        {
          lab: '',
          ask: '',
          kind: 'two',
          labels: [
            ['Lớp 9A', 'học sinh'],
            ['Lớp 9B', 'học sinh'],
          ],
          key: [N(x), N(y)],
          errs: [
            [[N(y), N(x)], 'SWAP', 'Kiểm tra lại: đại lượng nào là của lớp 9A'],
            ...(sw ? [[sw, 'EQ', 'Lập phương trình sai: số sách mỗi bạn của từng lớp']] : []),
          ],
          diem: 1.5,
          skill: 'P4',
        },
      ],
      v: { x, y, a, b },
    };
  }
  const x = ri(rng, 2, 9),
    y = ri(rng, 2, 9);
  const pa = pick(rng, [25, 30, 35, 40, 45]),
    pb = pick(
      rng,
      [20, 50, 55, 60, 65].filter((z) => z !== pa),
    );
  const sw = solve(1, 1, x + y, pb, pa, pa * x + pb * y);
  return {
    id: 'CAU2B',
    title: 'Câu 2 · ý 2',
    de: `Mẹ mua ${x + y} kg táo và cam hết ${pa * x + pb * y} nghìn đồng. Giá 1 kg táo là ${pa} nghìn đồng, giá 1 kg cam là ${pb} nghìn đồng. Hỏi mẹ mua bao nhiêu ki-lô-gam mỗi loại?`,
    ys: [
      {
        lab: '',
        ask: '',
        kind: 'two',
        labels: [
          ['Táo', 'kg'],
          ['Cam', 'kg'],
        ],
        key: [N(x), N(y)],
        errs: [
          [[N(y), N(x)], 'SWAP', 'Kiểm tra lại: đại lượng nào là táo'],
          ...(sw ? [[sw, 'EQ', 'Lập phương trình sai: giá của từng loại']] : []),
        ],
        diem: 1.5,
        skill: 'P4',
      },
    ],
    v: { x, y, pa, pb },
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
  const t = pick(rng, ['thap', 'thap', 'thang', 'thangchan', 'dieu', 'goc']);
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
export function cau4(rng) {
  const [r, ab, d] = pick(rng, [
    [3, 4, 5],
    [5, 12, 13],
    [6, 8, 10],
    [8, 15, 17],
    [9, 12, 15],
    [12, 16, 20],
  ]);
  const bh = new F(ab * r, d);
  const ang = (Math.acos(r / d) * 180) / Math.PI;
  return {
    id: 'CAU4',
    title: 'Câu 4 · phần tính',
    de: `Từ điểm A nằm ngoài đường tròn (O; R), kẻ hai tiếp tuyến AB, AC với đường tròn (B, C là các tiếp điểm). Gọi H là giao điểm của AO và BC. Cho R = ${r} cm, OA = ${d} cm.`,
    fig: { t: 'tan2' },
    ys: [
      {
        lab: 'a',
        ask: 'Tính độ dài AB (cm).',
        kind: 'ans',
        key: { t: 'num', v: N(ab) },
        errs: [[{ t: 'num', v: N(d - r) }, 'PY', 'Dùng định lí Pythagore trong tam giác vuông']],
        diem: 0.5,
        skill: 'D3',
      },
      {
        lab: 'b',
        ask: 'Tính độ dài BC (cm).',
        kind: 'ans',
        key: { t: 'num', v: bh.mul(2) },
        errs: [[{ t: 'num', v: bh }, 'HALF', 'H là trung điểm của BC']],
        diem: 0.75,
        skill: 'H2',
      },
      {
        lab: 'c',
        ask: 'Tính số đo góc AOB (làm tròn kết quả đến độ).',
        kind: 'round',
        dig: 0,
        exact: ang,
        alt: [[90 - ang, 'RATIO']],
        unit: '°',
        diem: 0.5,
        skill: 'H2',
      },
    ],
    v: { r, ab, d },
  };
}
