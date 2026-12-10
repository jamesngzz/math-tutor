// Bài kiểu đề Hà Nội HK1 (5 câu), tách thành từng bước chấm được trên web.
// Mỗi bước: { ask, kind, ans, errs: [[sai, mã, ghi chú]], diem, tb, skill, sol, ... }
//   kind 'num'    : một số (F)
//   kind 'nums'   : nhiều ô số trong một khuôn cố định (tpl có ▢), ans: [F]
//   kind 'set'    : tập nghiệm, có nút cố định "Không có giá trị nào"/"Vô nghiệm"; ans: [F] (rỗng = không có)
//   kind 'choice' : chọn trong danh sách CỐ ĐỊNH (giống nhau ở mọi câu cùng loại), ans: chuỗi
//   kind 'eqn'    : hệ số a, b, c của ax + by = c, chấp nhận nhân cả phương trình với một số khác 0
//   kind 'round'  : số thập phân đã làm tròn theo yêu cầu (dig chữ số sau dấu phẩy)
//   kind 'pair'   : chọn hai điểm trên hình (đoạn thẳng), ans: 'AO' (không phân biệt thứ tự)
// tb: bước này là điểm trình bày (điều kiện, đối chiếu, kết luận, lý do, làm tròn).
import { F, fr, sq, mn, ri, pick } from '../../generators/core.js';
import { PIECES } from '../../generators/gen9.js';

export const YESNO = ['Có', 'Không'];
export const SIDES = ['Cạnh đối', 'Cạnh kề', 'Cạnh huyền'];
export const RAT = ['sin α', 'cos α', 'tan α', 'cot α'];
export const DKAN = ['x, y là số thực bất kì', 'x > 0 và y > 0', 'x, y là số nguyên dương'];
// Hộp đồ nghề hình: cố định, giống nhau ở mọi bước hỏi lý do (không có góc nội tiếp: thuộc HK2).
export const TOOLBOX = [
  'Tiếp tuyến vuông góc với bán kính tại tiếp điểm',
  'Hai tiếp tuyến cắt nhau tại một điểm thì điểm đó cách đều hai tiếp điểm',
  'Đường thẳng vuông góc với bán kính tại một điểm trên đường tròn là tiếp tuyến',
  'Các điểm cách đều một điểm cho trước thì cùng thuộc đường tròn tâm là điểm đó',
  'Trong tam giác vuông, trung điểm cạnh huyền cách đều ba đỉnh',
  'Điểm cách đều hai đầu mút của đoạn thẳng thì thuộc đường trung trực của đoạn thẳng đó',
  'Đường kính vuông góc với một dây thì đi qua trung điểm của dây đó',
  'Định lí Pythagore',
  'Tỉ số lượng giác của góc nhọn',
];
// Lỗi trình bày: danh sách cố định cho mọi câu "lời giải thiếu gì".
export const TBLIST = [
  'Thiếu điều kiện (xác định, của ẩn) hoặc chưa đối chiếu điều kiện',
  'Thiếu câu kết luận',
  'Thiếu đơn vị hoặc chưa làm tròn theo yêu cầu',
  'Thiếu lý do cho một bước (vì sao)',
  'Lời giải đã đầy đủ',
];

const sx = sq('x');
const sgnTerm = (c, s = '') => (c === 0 ? '' : c > 0 ? ` + ${c}${s}` : ` − ${-c}${s}`);
const frac = (n, d) => fr(n, d);

// ================= CÂU 1 · biểu thức chứa căn (3 ý) =================
export function cau1(rng, o = {}) {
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
  // A = (√x + a)/(√x − c)
  const c = pick(
    rng,
    [1, 2, 3, 4, 5].filter((z) => z !== b),
  );
  const a = ri(rng, 1, 6);
  const A = frac(`${sx} + ${a}`, `${sx} − ${c}`);
  const B = `${frac(sx, `${sx} − ${b}`)} + ${frac(m, `${sx} + ${b}`)} − ${frac(`${p === 1 ? '' : p}${sx}${sgnTerm(q)}`, `x − ${b * b}`)}`;
  // ý 1
  const bad1 = o.disc ?? rng() < 0.4;
  const t1 = bad1
    ? c
    : pick(
        rng,
        [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((z) => z !== c && z !== b),
      );
  const x0 = t1 * t1;
  const A0 = new F(t1 + a, t1 - c);
  // ý 3: B = v
  const kind3 = pick(rng, bad1 ? ['ok', 'ok', 'eqb', 'neg'] : ['eqb', 'neg', 'ok']);
  const t =
    kind3 === 'eqb'
      ? b
      : kind3 === 'neg'
        ? -pick(
            rng,
            [1, 2, 3].filter((z) => z !== b && z !== s),
          )
        : pick(
            rng,
            [0, 1, 2, 3, 4, 5, 6].filter((z) => z !== b),
          );
  const vv = new F(s + t, t + b);
  const xs = t < 0 || t === b ? [] : [new F(t * t)];
  const c1 = s - b,
    c0 = -b * s;
  const steps = [
    {
      y: '1',
      ask: `Ý 1. Tính giá trị của A khi x = ${x0}.<br>Bước 1: x = ${x0} có thoả mãn điều kiện xác định của A không?`,
      kind: 'choice',
      choices: YESNO,
      ans: bad1 ? 'Không' : 'Có',
      errs: [[bad1 ? 'Có' : 'Không', 'DKXD', `A xác định khi x ≥ 0 và x ≠ ${c * c}`]],
      diem: 0.25,
      tb: true,
      skill: 'C2',
      sol: bad1
        ? `x = ${x0} làm mẫu √x − ${c} = 0, nên A không xác định tại x = ${x0}.`
        : `x = ${x0} ≥ 0 và x ≠ ${c * c}: thoả mãn điều kiện.`,
    },
    bad1
      ? null
      : {
          y: '1',
          ask: `Bước 2: A = ?`,
          kind: 'num',
          ans: A0,
          errs: [
            [new F(-t1 + a, -t1 - c), 'SQ', `√${x0} = ${t1}, không phải −${t1}`],
            [new F(x0 + a, x0 - c), 'NOSQRT', `Thay x = ${x0} thì √x = ${t1}`],
          ],
          diem: 0.25,
          skill: 'C1',
          sol: `√${x0} = ${t1} nên A = ${frac(`${t1} + ${a}`, `${t1} − ${c}`)} = ${A0.txt()}.`,
        },
    {
      y: '2',
      ask: `Ý 2. Rút gọn B.<br>Bước 1: điều kiện xác định của B là x ≥ ▢ và x ≠ ▢.`,
      kind: 'nums',
      ans: [new F(0), new F(b * b)],
      errs: [
        [[new F(0), new F(b)], 'NOSQ', `Mẫu √x − ${b} = 0 khi √x = ${b}, tức là x = ${b * b}`],
        [[new F(1), new F(b * b)], 'GT0', 'Căn bậc hai xác định khi biểu thức dưới căn không âm: x ≥ 0'],
      ],
      diem: 0.25,
      tb: true,
      skill: 'C2',
      sol: `x ≥ 0, x ≠ ${b * b}.`,
    },
    {
      y: '2',
      ask: `Bước 2: quy đồng mẫu thức chung x − ${b * b} = (√x − ${b})(√x + ${b}), rồi thu gọn tử thức. Tử thức là x + ▢√x + ▢.`,
      kind: 'nums',
      ans: [new F(c1), new F(c0)],
      errs: [
        [
          [new F(b + m + p), new F(-m * b + q)],
          'MINUS',
          'Trước phân thức có dấu trừ: đổi dấu cả tử (p√x + q) khi bỏ ngoặc',
        ],
        [
          [new F(c1), new F(-b - q)],
          'DIST',
          `${m}(√x − ${b}) = ${m}√x − ${m * b}: nhân ${m} với cả hai số hạng`,
        ],
      ],
      diem: 0.25,
      skill: 'C5',
      sol: `√x(√x + ${b}) + ${m}(√x − ${b}) − (${p}√x${sgnTerm(q)}) = x${sgnTerm(c1, '√x')}${sgnTerm(c0)}.`,
    },
    {
      y: '2',
      ask: `Bước 3: phân tích tử thức thành nhân tử rồi rút gọn. B = (√x + ▢) / (√x + ▢).`,
      kind: 'nums',
      ans: [new F(s), new F(b)],
      errs: [
        [
          [new F(s), new F(-b)],
          'CANCEL',
          `Tử có nhân tử (√x − ${b}), rút gọn với (√x − ${b}) ở mẫu; còn lại √x + ${b}`,
        ],
        [
          [new F(-b), new F(b)],
          'CANCEL',
          `Tử thức = (√x − ${b})(√x + ${s}): rút gọn nhân tử chung (√x − ${b})`,
        ],
      ],
      diem: 0.25,
      skill: 'C5',
      sol: `x${sgnTerm(c1, '√x')}${sgnTerm(c0)} = (√x − ${b})(√x + ${s}), nên B = ${frac(`${sx}${sgnTerm(s)}`, `${sx} + ${b}`)}.`,
    },
    {
      y: '3',
      ask: `Ý 3. Tìm x để B = ${vv.d === 1 ? vv.n : frac(vv.n, vv.d)}.<br>Bước 1: từ ${frac(`${sx}${sgnTerm(s)}`, `${sx} + ${b}`)} = ${vv.d === 1 ? vv.n : frac(vv.n, vv.d)}, tính được √x = ▢.`,
      kind: 'num',
      ans: new F(t),
      errs: [[new F(-t), 'SIGN', 'Chuyển vế thì đổi dấu']],
      diem: 0.25,
      skill: 'C7',
      sol: `${vv.d}(√x${sgnTerm(s)}) = ${vv.n}(√x + ${b}) ⇔ √x = ${t}.`,
    },
    {
      y: '3',
      ask: `Bước 2: đối chiếu điều kiện và kết luận. Giá trị x cần tìm là:`,
      kind: 'set',
      none: 'Không có giá trị x nào',
      ans: xs,
      errs: [
        [
          [new F(t * t)],
          t < 0 ? 'SQNEG' : 'DKXD',
          t < 0
            ? '√x không âm nên √x = ' + mn(t) + ' không có x nào thoả mãn'
            : `x = ${b * b} không thoả mãn điều kiện x ≠ ${b * b}`,
        ],
      ],
      diem: 0.25,
      tb: true,
      skill: 'C7',
      sol:
        t < 0
          ? `√x = ${mn(t)} < 0: không có x thoả mãn.`
          : t === b
            ? `√x = ${b} ⇔ x = ${b * b}, không thoả mãn ĐKXĐ (x ≠ ${b * b}). Vậy không có x nào.`
            : `√x = ${t} ⇔ x = ${t * t} (thoả mãn ĐKXĐ). Vậy x = ${t * t}.`,
    },
  ].filter(Boolean);
  return {
    id: 'CAU1',
    title: 'Câu 1 · Biểu thức chứa căn',
    de: `Cho hai biểu thức A = ${A} và B = ${B} với x ≥ 0, x ≠ ${c * c}, x ≠ ${b * b}.`,
    steps,
    v: { a, c, b, m, s, p, q, t1, t },
  };
}

// ================= CÂU 2 ý 1 · phương trình chứa ẩn ở mẫu =================
export function cau2a(rng, o = {}) {
  const it = PIECES.P1.gen(rng, { disc: o.disc ?? true });
  const forb = it.v.forb.map((z) => new F(z));
  return {
    id: 'CAU2A',
    title: 'Câu 2 · Ý 1 · Phương trình chứa ẩn ở mẫu',
    de: it.q,
    steps: [
      {
        ask: 'Bước 1: điều kiện xác định. Nhập các giá trị x phải khác, cách nhau bởi dấu chấm phẩy (ví dụ: 2; −3).',
        kind: 'set',
        ans: forb,
        errs: [],
        diem: 0.25,
        tb: true,
        skill: 'P1',
        sol: `ĐKXĐ: x ≠ ${forb.map((f) => mn(f.txt())).join(' và x ≠ ')}.`,
      },
      {
        ask: 'Bước 2: giải, đối chiếu điều kiện và kết luận. Tập nghiệm của phương trình là:',
        kind: 'set',
        none: 'Phương trình vô nghiệm',
        ans: it.ans,
        errs: it.errs,
        diem: 0.5,
        skill: 'P1',
        sol: it.sol,
      },
    ],
    v: it.v,
  };
}

// ================= CÂU 2 ý 2 · bài toán lập hệ phương trình =================
export function cau2b(rng) {
  const t = pick(rng, ['hs', 'qua']);
  let de, x, y, e1, e2, dk, unitx, unity, l1, l2;
  if (t === 'hs') {
    x = ri(rng, 30, 45);
    y = ri(rng, 30, 45);
    const a = ri(rng, 2, 5),
      bb = pick(
        rng,
        [2, 3, 4, 5, 6].filter((z) => z !== a),
      );
    const N = x + y,
      M = a * x + bb * y;
    de = `Hai lớp 9A và 9B có tổng cộng ${N} học sinh. Trong đợt quyên góp sách, mỗi bạn lớp 9A góp ${a} quyển, mỗi bạn lớp 9B góp ${bb} quyển, cả hai lớp góp được ${M} quyển. Tính số học sinh của mỗi lớp.<br><i>Gọi số học sinh lớp 9A là x, lớp 9B là y.</i>`;
    e1 = [1, 1, N];
    e2 = [a, bb, M];
    l1 = 'tổng số học sinh';
    l2 = 'tổng số sách';
    dk = DKAN[2];
    unitx = 'học sinh';
    unity = 'học sinh';
  } else {
    x = ri(rng, 2, 9);
    y = ri(rng, 2, 9);
    const pa = pick(rng, [25, 30, 35, 40, 45]),
      pb = pick(
        rng,
        [20, 50, 55, 60, 65].filter((z) => z !== pa),
      );
    de = `Mẹ mua ${x + y} kg táo và cam hết ${pa * x + pb * y} nghìn đồng. Giá 1 kg táo là ${pa} nghìn đồng, giá 1 kg cam là ${pb} nghìn đồng. Hỏi mẹ mua bao nhiêu ki-lô-gam mỗi loại?<br><i>Gọi số ki-lô-gam táo là x, cam là y.</i>`;
    e1 = [1, 1, x + y];
    e2 = [pa, pb, pa * x + pb * y];
    l1 = 'tổng khối lượng';
    l2 = 'tổng số tiền';
    dk = DKAN[1];
    unitx = 'kg';
    unity = 'kg';
  }
  const F3 = (e) => e.map((z) => new F(z));
  return {
    id: 'CAU2B',
    title: 'Câu 2 · Ý 2 · Giải bài toán bằng cách lập hệ phương trình',
    de,
    steps: [
      {
        ask: 'Bước 1: điều kiện của ẩn là:',
        kind: 'choice',
        choices: DKAN,
        ans: dk,
        errs: [],
        diem: 0.25,
        tb: true,
        skill: 'P4',
        sol: `Điều kiện: ${dk}.`,
      },
      {
        ask: `Bước 2: phương trình biểu thị ${l1}: ▢x + ▢y = ▢`,
        kind: 'eqn',
        ans: F3(e1),
        errs: [],
        diem: 0.25,
        skill: 'P4',
        sol: `${e1[0] === 1 ? '' : e1[0]}x + ${e1[1] === 1 ? '' : e1[1]}y = ${e1[2]}`,
      },
      {
        ask: `Bước 3: phương trình biểu thị ${l2}: ▢x + ▢y = ▢`,
        kind: 'eqn',
        ans: F3(e2),
        errs: [],
        diem: 0.25,
        skill: 'P4',
        sol: `${e2[0]}x + ${e2[1]}y = ${e2[2]}`,
      },
      {
        ask: 'Bước 4: giải hệ. x = ▢, y = ▢',
        kind: 'nums',
        ans: [new F(x), new F(y)],
        errs: [[[new F(y), new F(x)], 'SWAP', 'Kiểm tra lại: x là ẩn thứ nhất']],
        diem: 0.5,
        skill: 'P3',
        sol: `x = ${x}, y = ${y}.`,
      },
      {
        ask: 'Bước 5: lời giải trên đã có câu kết luận đủ ý chưa? Chọn câu kết luận đúng cách trình bày:',
        kind: 'choice',
        choices: [
          `Vậy x = ${x}, y = ${y}.`,
          `Vậy ${t === 'hs' ? 'lớp 9A có' : 'mẹ mua'} ${x} ${unitx}${t === 'hs' ? ', lớp 9B có' : ' táo và'} ${y} ${unity}${t === 'hs' ? '' : ' cam'}.`,
          `Vậy (x; y) = (${x}; ${y}).`,
        ],
        ans: `Vậy ${t === 'hs' ? 'lớp 9A có' : 'mẹ mua'} ${x} ${unitx}${t === 'hs' ? ', lớp 9B có' : ' táo và'} ${y} ${unity}${t === 'hs' ? '' : ' cam'}.`,
        errs: [],
        diem: 0.25,
        tb: true,
        skill: 'P4',
        sol: 'Kết luận phải trả lời đúng câu hỏi của đề, có đơn vị (và đã đối chiếu điều kiện).',
      },
    ],
    v: { t, x, y },
  };
}

// ================= CÂU 3 · hình học thực tế (tỉ số lượng giác) =================
const r1 = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
const rad = (g) => (g * Math.PI) / 180;
const DIG = ['hàng đơn vị', 'hàng phần mười', 'hàng phần trăm'];
export function cau3(rng) {
  const t = pick(rng, ['thap', 'thang', 'thangchan', 'dieu', 'goc']);
  const dig = pick(rng, [1, 1, 2]);
  let de,
    find,
    known,
    ratio,
    exact,
    alt,
    fig,
    unit = 'm',
    H0 = 0;
  if (t === 'thap') {
    const d = pick(rng, [12, 15, 18, 20, 25, 30]),
      al = pick(rng, [32, 35, 38, 40, 42, 50, 55]);
    H0 = pick(rng, [0, 1.5, 1.6]);
    de = `Một người đứng cách chân một cái cây ${d} m, nhìn thấy ngọn cây với góc nâng α = ${al}°${H0 ? `. Mắt người đó cách mặt đất ${String(H0).replace('.', ',')} m` : ''}. Tính chiều cao của cây (làm tròn đến ${DIG[dig]}).`;
    find = 0;
    known = 1;
    ratio = 'tan α';
    exact = d * Math.tan(rad(al)) + H0;
    alt = [
      [d * Math.sin(rad(al)) + H0, 'RATIO'],
      [d / Math.tan(rad(al)) + H0, 'RATIO'],
      [d * Math.tan(rad(al)), 'H0'],
    ];
    fig = { t: 'tree', d, al, H0 };
  } else if (t === 'thang' || t === 'thangchan') {
    const L = pick(rng, [3, 3.5, 4, 4.5, 5, 6]),
      al = pick(rng, [60, 62, 65, 68, 70, 72, 75]);
    const up = t === 'thang';
    de = `Một chiếc thang dài ${String(L).replace('.', ',')} m dựa vào tường, góc tạo bởi thang và mặt đất là α = ${al}°. Tính ${up ? 'độ cao của đầu thang so với mặt đất' : 'khoảng cách từ chân thang đến chân tường'} (làm tròn đến ${DIG[dig]}).`;
    find = up ? 0 : 1;
    known = 2;
    ratio = up ? 'sin α' : 'cos α';
    exact = up ? L * Math.sin(rad(al)) : L * Math.cos(rad(al));
    alt = [
      [up ? L * Math.cos(rad(al)) : L * Math.sin(rad(al)), 'RATIO'],
      [up ? L * Math.tan(rad(al)) : L / Math.tan(rad(al)), 'RATIO'],
    ];
    fig = { t: 'ladder', L, al, up };
  } else if (t === 'dieu') {
    const L = pick(rng, [20, 25, 30, 40, 50]),
      al = pick(rng, [30, 35, 40, 45, 50]);
    de = `Bạn Nam thả diều, dây diều dài ${L} m (coi như căng thẳng) và tạo với mặt đất góc α = ${al}°. Tính độ cao của con diều so với mặt đất (làm tròn đến ${DIG[dig]}).`;
    find = 0;
    known = 2;
    ratio = 'sin α';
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
    de = `Một cột cờ cao ${h} m có bóng trên mặt đất dài ${s} m. Tính góc α tạo bởi tia nắng mặt trời và mặt đất (làm tròn đến độ).`;
    find = null;
    known = null;
    ratio = 'tan α';
    exact = (Math.atan(h / s) * 180) / Math.PI;
    alt = [[(Math.atan(s / h) * 180) / Math.PI, 'RATIO']];
    unit = '°';
    fig = { t: 'flag', h, s };
    return {
      id: 'CAU3',
      title: 'Câu 3 · Hình học thực tế',
      de,
      fig,
      steps: [
        {
          ask: 'Bước 1: chiều cao cột cờ là cạnh gì đối với góc α?',
          kind: 'choice',
          choices: SIDES,
          ans: SIDES[0],
          errs: [],
          diem: 0.25,
          skill: 'H1',
          sol: 'Cột cờ đối diện góc α: cạnh đối. Bóng là cạnh kề.',
        },
        {
          ask: 'Bước 2: dùng tỉ số nào?',
          kind: 'choice',
          choices: RAT,
          ans: 'tan α',
          errs: [],
          diem: 0.25,
          skill: 'H1',
          sol: `tan α = cạnh đối / cạnh kề = ${h}/${s}.`,
        },
        {
          ask: 'Bước 3: α ≈ ▢ ° (làm tròn đến độ).',
          kind: 'round',
          dig: 0,
          ans: exact,
          alt,
          diem: 0.5,
          skill: 'H2',
          sol: `tan α = ${h}/${s} nên α ≈ ${Math.round(exact)}°.`,
        },
      ],
      v: { t, h, s },
    };
  }
  const val = r1(exact, dig);
  return {
    id: 'CAU3',
    title: 'Câu 3 · Hình học thực tế',
    de,
    fig,
    steps: [
      {
        ask: 'Bước 1: đại lượng cần tìm là cạnh gì đối với góc α (trong tam giác vuông trên hình)?',
        kind: 'choice',
        choices: SIDES,
        ans: SIDES[find],
        errs: [],
        diem: 0.25,
        skill: 'H1',
        sol: `Là ${SIDES[find].toLowerCase()}.`,
      },
      {
        ask: 'Bước 2: độ dài đã biết là cạnh gì đối với góc α?',
        kind: 'choice',
        choices: SIDES,
        ans: SIDES[known],
        errs: [],
        diem: 0,
        skill: 'H1',
        sol: `Là ${SIDES[known].toLowerCase()}.`,
      },
      {
        ask: 'Bước 3: dùng tỉ số lượng giác nào?',
        kind: 'choice',
        choices: RAT,
        ans: ratio,
        errs: [],
        diem: 0.25,
        skill: 'H2',
        sol: `Dùng ${ratio}.`,
      },
      {
        ask: `Bước 4: kết quả ≈ ▢ ${unit} (làm tròn đến ${DIG[dig]}).`,
        kind: 'round',
        dig,
        ans: exact,
        alt,
        diem: 0.5,
        skill: 'H3',
        sol: `Kết quả ≈ ${String(val).replace('.', ',')} ${unit}${H0 ? ` (đã cộng thêm ${String(H0).replace('.', ',')} m chiều cao tới mắt)` : ''}.`,
      },
    ],
    v: { t, dig },
  };
}

// ================= CÂU 4 · hình học phẳng: hai tiếp tuyến =================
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
    title: 'Câu 4 · Hình học phẳng',
    de: `Từ điểm A nằm ngoài đường tròn (O; R), kẻ hai tiếp tuyến AB, AC với đường tròn (B, C là các tiếp điểm). Gọi H là giao điểm của AO và BC.<br>a) Chứng minh bốn điểm A, B, O, C cùng thuộc một đường tròn.<br>b) Cho R = ${r} cm, OA = ${d} cm. Tính AB, BC và số đo góc AOB.`,
    fig: { t: 'tan2' },
    steps: [
      {
        ask: 'a) Bước 1: vì sao góc ABO = 90°?',
        kind: 'choice',
        choices: TOOLBOX,
        ans: TOOLBOX[0],
        errs: [
          [
            TOOLBOX[2],
            'CONV',
            'Đây là dấu hiệu để CHỨNG MINH một đường là tiếp tuyến; ở đây AB đã là tiếp tuyến, ta dùng tính chất',
          ],
        ],
        diem: 0.25,
        tb: true,
        skill: 'D3',
        sol: 'AB là tiếp tuyến tại B nên AB ⊥ OB (tiếp tuyến vuông góc với bán kính tại tiếp điểm).',
      },
      {
        ask: 'a) Bước 2: tam giác ABO và ACO vuông tại B và C, có chung cạnh huyền là đoạn nào? Chọn hai điểm.',
        kind: 'pair',
        pts: ['A', 'B', 'C', 'O', 'H'],
        ans: 'AO',
        errs: [],
        diem: 0.25,
        skill: 'D2',
        sol: 'Cạnh huyền chung là AO.',
      },
      {
        ask: 'a) Bước 3: vì sao A, B, O, C cùng thuộc đường tròn đường kính AO?',
        kind: 'choice',
        choices: TOOLBOX,
        ans: TOOLBOX[4],
        errs: [
          [
            TOOLBOX[3],
            'CENTER',
            'Đúng là các điểm cách đều tâm, nhưng phải chỉ ra vì sao chúng cách đều trung điểm AO: trung điểm cạnh huyền',
          ],
        ],
        diem: 0.25,
        tb: true,
        skill: 'D2',
        sol: 'Gọi I là trung điểm AO. Trong các tam giác vuông ABO, ACO, trung điểm cạnh huyền cách đều ba đỉnh nên IA = IB = IO = IC. Vậy A, B, O, C cùng thuộc đường tròn tâm I, đường kính AO.',
      },
      {
        ask: 'b) Bước 1: AB = ▢ cm',
        kind: 'num',
        ans: new F(ab),
        errs: [[new F(d - r), 'PY', 'Dùng định lí Pythagore: AB² = OA² − OB²']],
        diem: 0.25,
        skill: 'H2',
        sol: `AB = √(OA² − OB²) = √(${d * d} − ${r * r}) = ${ab} cm.`,
      },
      {
        ask: 'b) Bước 2: vì sao OA vuông góc với BC?',
        kind: 'choice',
        choices: TOOLBOX,
        ans: TOOLBOX[5],
        errs: [
          [
            TOOLBOX[1],
            'HALFR',
            'AB = AC mới cho A cách đều B, C; cần thêm OB = OC để có cả đường thẳng AO là trung trực',
          ],
        ],
        diem: 0.25,
        tb: true,
        skill: 'D3',
        sol: 'AB = AC (tính chất hai tiếp tuyến cắt nhau) và OB = OC = R, nên A và O cùng nằm trên đường trung trực của BC. Vậy AO ⊥ BC tại H và H là trung điểm BC.',
      },
      {
        ask: 'b) Bước 3: BC = ▢ cm (có thể nhập phân số hoặc số thập phân)',
        kind: 'num',
        ans: bh.mul(2),
        errs: [[bh, 'HALF', 'H là trung điểm BC nên BC = 2BH']],
        diem: 0.25,
        skill: 'H2',
        sol: `BH · OA = AB · OB (cùng bằng hai lần diện tích tam giác ABO) nên BH = ${ab}·${r}/${d} = ${bh.txt()}; BC = 2BH = ${bh.mul(2).txt()} cm.`,
      },
      {
        ask: 'b) Bước 4: góc AOB ≈ ▢ ° (làm tròn đến độ)',
        kind: 'round',
        dig: 0,
        ans: ang,
        alt: [[90 - ang, 'RATIO']],
        diem: 0.25,
        skill: 'H2',
        sol: `cos AOB = OB/OA = ${r}/${d}, nên góc AOB ≈ ${Math.round(ang)}°.`,
      },
    ],
    v: { r, ab, d },
  };
}

// ================= Trình bày: lời giải thiếu gì? =================
export function trinhBay(rng, kind) {
  const k = kind || pick(rng, ['dk', 'kl', 'dv', 'ly', 'du', 'an']);
  if (k === 'dk') {
    const c = ri(rng, 2, 5),
      t = pick(
        rng,
        [4, 6, 7, 8].filter((z) => z !== c),
      );
    return {
      k,
      q: `Đề: Cho A = ${frac(`${sx} + 1`, `${sx} − ${c}`)} với x ≥ 0, x ≠ ${c * c}. Tính A khi x = ${t * t}.<br><div class="sol">Thay x = ${t * t} vào A ta có A = ${frac(`${sq(t * t)} + 1`, `${sq(t * t)} − ${c}`)} = ${frac(t + 1, t - c)}.<br>Vậy A = ${new F(t + 1, t - c).txt()} khi x = ${t * t}.</div>`,
      ans: TBLIST[0],
      sol: `Phải ghi x = ${t * t} thoả mãn điều kiện xác định trước khi thay (thường 0,25 điểm).`,
    };
  }
  if (k === 'kl') {
    return {
      k,
      q: `Đề: Giải phương trình ${frac('x', 'x − 2')} = ${frac(2, 'x − 2')} + 3.<br><div class="sol">ĐKXĐ: x ≠ 2.<br>Khử mẫu: x = 2 + 3(x − 2) ⇔ x = 3x − 4 ⇔ x = 2.<br>x = 2 không thoả mãn ĐKXĐ.</div>`,
      ans: TBLIST[1],
      sol: 'Thiếu câu kết luận "Vậy phương trình vô nghiệm".',
    };
  }
  if (k === 'dv') {
    const d = pick(rng, [15, 20, 25]),
      al = pick(rng, [35, 40]);
    const h = d * Math.tan(rad(al));
    return {
      k,
      q: `Đề: Một người đứng cách chân tháp ${d} m nhìn đỉnh tháp với góc nâng ${al}°. Tính chiều cao tháp (làm tròn đến hàng phần mười).<br><div class="sol">Tam giác vuông có cạnh kề ${d} m, góc ${al}°.<br>Chiều cao tháp: h = ${d} · tan ${al}° = ${String(h.toFixed(5)).replace('.', ',')}.<br>Vậy tháp cao ${String(h.toFixed(5)).replace('.', ',')}.</div>`,
      ans: TBLIST[2],
      sol: `Phải làm tròn theo yêu cầu và có đơn vị: h ≈ ${String(h.toFixed(1)).replace('.', ',')} m.`,
    };
  }
  if (k === 'ly') {
    return {
      k,
      q: `Đề: Từ A ngoài (O) kẻ tiếp tuyến AB, AC (B, C là tiếp điểm). Chứng minh A, B, O, C cùng thuộc một đường tròn.<br><div class="sol">Ta có góc ABO = 90°, góc ACO = 90°.<br>Gọi I là trung điểm AO. Tam giác ABO vuông tại B nên IB = IA = IO. Tương tự IC = IA = IO.<br>Vậy A, B, O, C cùng thuộc đường tròn tâm I, đường kính AO.</div>`,
      ans: TBLIST[3],
      sol: 'Thiếu lý do vì sao góc ABO = 90° (vì AB là tiếp tuyến của (O) tại B).',
    };
  }
  if (k === 'an') {
    return {
      k,
      q: `Đề: Hai lớp có tổng 80 học sinh… (bài toán lập hệ).<br><div class="sol">Gọi số học sinh lớp 9A là x, lớp 9B là y.<br>Theo đề ta có hệ: x + y = 80 và 3x + 4y = 285.<br>Giải hệ được x = 35, y = 45.<br>Vậy lớp 9A có 35 học sinh, lớp 9B có 45 học sinh.</div>`,
      ans: TBLIST[0],
      sol: 'Thiếu điều kiện của ẩn (x, y nguyên dương) và chưa đối chiếu nghiệm với điều kiện.',
    };
  }
  return {
    k: 'du',
    q: `Đề: Giải bất phương trình 5 − 2x ≥ 11.<br><div class="sol">5 − 2x ≥ 11 ⇔ −2x ≥ 6 ⇔ x ≤ −3 (chia hai vế cho −2 < 0 nên đổi chiều).<br>Vậy nghiệm của bất phương trình là x ≤ −3.</div>`,
    ans: TBLIST[4],
    sol: 'Lời giải đầy đủ: có lý do đổi chiều và có kết luận.',
  };
}
