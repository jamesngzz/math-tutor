// Các dạng để tự luyện Toán 9 HK1 (Kết nối tri thức tập 1, phạm vi ở toan9/PHAM-VI-HK1.md).
// Mỗi dạng: { id, name, ch, gen(rng, { disc }) → câu }. Câu ở một khuôn chung để giao diện và máy chấm dùng chung:
//   { q, fig?, kind: 'ans' | 'expr' | 'two' | 'round' | 'choice', key/errs (ans), fn/forb/errFns (expr),
//     labels/key/errs (two), dig/exact/alt/unit (round), choices/ans/errs (choice), disc, hint, sol }
// disc = câu "dễ nhầm": làm theo quy tắc sai hay gặp sẽ ra đáp án sai.
// Dạng bài và bối cảnh lấy theo đề tham khảo, đề khảo sát HK1 Hà Nội 2026–2027 (xem toan9/bank/REFERENCES.md).
import { F, fr, sq, ri, pick } from '../../generators/core.js';
import { PIECES } from '../../generators/gen9.js';
import { EXTRA } from './extra.js';
import { keyOf, gradeAns } from './ans.js';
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
    if (it.kind === 'choice')
      return {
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
    const { key, errs } = keyOf(it);
    const extra = id === 'C6' ? [[{ t: 'UNDEF' }, 'CBNEG', 'Số âm vẫn có căn bậc ba']] : [];
    return { q, kind: 'ans', key, errs: [...errs, ...extra], disc, hint: it.hint, sol: it.sol, fig: it.fig };
  };
}

// ---------- C5 · Rút gọn biểu thức chứa căn ----------
function genC5(rng) {
  const B = cau1(rng);
  const y = B.ys[1];
  const { b, s } = B.v;
  const Bexpr = B.de.match(/B = (.*) với/)[1];
  return {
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
  };
}

// ---------- C7 · Câu hỏi phụ sau khi rút gọn ----------
function genC7(rng, o = {}) {
  const t = o.disc === false ? pick(rng, ['eq', 'max']) : pick(rng, ['eq', 'int', 'int', 'max']);
  if (t === 'eq') {
    const B = cau1(rng);
    const y = B.ys[2];
    const { b, s } = B.v;
    return {
      q: `Cho B = ${fr(`${sx}${sg(s)}`, `${sx} + ${b}`)} với x ≥ 0, x ≠ ${b * b}. ${y.ask}`,
      kind: 'ans',
      key: y.key,
      errs: y.errs,
      disc: y.key.v.length === 0,
      hint: 'Đưa về dạng √x = số, rồi nhớ: √x không âm và x phải thoả mãn điều kiện.',
      sol: y.key.v.length
        ? `Giải ra √x = ${Math.sqrt(y.key.v[0].val())} nên x = ${y.key.v[0].txt()} (thoả mãn điều kiện).`
        : 'Giá trị tìm được không thoả mãn (√x âm hoặc x vi phạm điều kiện), nên không có x nào.',
    };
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
    return {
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
    };
  }
  // GTLN của M = (√x + a)/(√x + c) với a > c: M = 1 + (a − c)/(√x + c) lớn nhất khi x = 0
  const c = ri(rng, 1, 5),
    a = c + ri(rng, 1, 6);
  const v = new F(a, c);
  return {
    q: `Cho M = ${fr(`${sx} + ${a}`, `${sx} + ${c}`)} với x ≥ 0. Tìm giá trị lớn nhất của M và giá trị của x khi đó.`,
    kind: 'two',
    labels: [
      ['Giá trị lớn nhất của M', ''],
      ['đạt được khi x =', ''],
    ],
    key: [v, N(0)],
    errs: [
      [[N(1), N(0)], 'LIMIT', 'M = 1 + (a − c)/(√x + c) > 1 với mọi x, nhưng giá trị lớn nhất đạt tại x = 0'],
    ],
    disc: false,
    hint: `Viết M = 1 + ${fr(a - c, `${sx} + ${c}`)}. Phân số này lớn nhất khi mẫu nhỏ nhất.`,
    sol: `M = 1 + ${fr(a - c, `${sx} + ${c}`)} ≤ 1 + ${fr(a - c, c)} = ${vtx(v)}, dấu bằng khi x = 0.`,
  };
}

// ---------- P1 · Phương trình chứa ẩn ở mẫu (giải cả bài) ----------
function genP1(rng, o = {}) {
  const it = PIECES.P1.gen(rng, { disc: o.disc ?? rng() < 0.6 });
  const { key, errs } = keyOf(it);
  return {
    q: it.q,
    kind: 'ans',
    key,
    errs,
    disc: PIECES.P1.disc ? PIECES.P1.disc(it) : !!o.disc,
    hint: 'Tìm điều kiện xác định trước, khử mẫu, giải, rồi đối chiếu điều kiện.',
    sol: it.sol,
  };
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
    const y = B.ys[0];
    return {
      q: B.de,
      kind: 'two',
      labels: y.labels,
      key: y.key,
      errs: y.errs,
      disc: true,
      hint: 'Đặt hai ẩn là hai đại lượng đề hỏi, kèm điều kiện. Lập hai phương trình từ hai dữ kiện.',
      sol: `Đáp số: ${y.labels[0][0]} ${y.key[0].txt()} ${y.labels[0][1]}, ${y.labels[1][0]} ${y.key[1].txt()} ${y.labels[1][1]}.`,
    };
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
    return {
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
    };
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
    return {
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
    };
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
  return {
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
  };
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
    return {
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
    };
  }
  const open = pick(rng, [10, 12, 15]),
    per = pick(rng, [11, 13, 15, 16]),
    budget = 10 * ri(rng, 10, 25);
  const n = Math.floor((budget - open) / per);
  if ((budget - open) % per === 0) return genP2W(rng);
  return {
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
  };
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
    return {
      q: `Tam giác ABC vuông tại A có BC = ${BC} cm, góc B = ${B}°. Tính ${want} (làm tròn kết quả đến ${dig === 1 ? 'hàng phần mười' : 'hàng phần trăm'}).`,
      fig: { t: 'rt', AB: want === 'AB' ? '?' : '', AC: want === 'AC' ? '?' : '', BC: `${BC} cm`, ang: 'B' },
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
    };
  }
  const AB = pick(rng, [3, 4, 5, 6, 7, 8]),
    AC = pick(
      rng,
      [5, 6, 9, 10, 11].filter((z) => z !== AB),
    );
  const exact = (Math.atan(AC / AB) * 180) / Math.PI;
  return {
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
  };
}

// ---------- H3 · Bài thực tế (tỉ số lượng giác) ----------
function genH3(rng) {
  const B = cau3(rng);
  const y = B.ys[0];
  return {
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
  };
}

// ---------- HT · Tính toán với hai tiếp tuyến cắt nhau ----------
function genHT(rng) {
  const t = pick(rng, ['AB', 'BC', 'ang', 'r60']);
  if (t === 'r60') {
    const R = pick(rng, [2, 3, 4, 5, 6]);
    return {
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
    };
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
    return {
      q: `${head} Tính AB (cm).`,
      fig: { t: 'tan2' },
      kind: 'ans',
      key: { t: 'num', v: N(ab) },
      errs: [[{ t: 'num', v: N(d - r) }, 'PY', 'Tam giác ABO vuông tại B: AB² = OA² − OB²']],
      disc: true,
      hint: 'AB ⊥ OB (tiếp tuyến vuông góc với bán kính). Dùng định lí Pythagore.',
      sol: `AB = √(${d}² − ${r}²) = ${ab} cm.`,
    };
  if (t === 'BC') {
    const bh = new F(ab * r, d);
    return {
      q: `${head} Tính BC (cm).`,
      fig: { t: 'tan2' },
      kind: 'ans',
      key: { t: 'num', v: bh.mul(2) },
      errs: [[{ t: 'num', v: bh }, 'HALF', 'H là trung điểm của BC nên BC = 2BH']],
      disc: true,
      hint: 'AO ⊥ BC tại H và H là trung điểm BC. Tính BH trong tam giác vuông ABO.',
      sol: `BH = AB · OB / OA = ${ab}·${r}/${d} = ${bh.txt()}, BC = ${bh.mul(2).txt()} cm.`,
    };
  }
  const ang = (Math.acos(r / d) * 180) / Math.PI;
  return {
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
  };
}

// ---------- D5W · Bài thực tế với hình tròn, hình quạt ----------
function genD5W(rng) {
  const t = pick(rng, ['pizza', 'quat', 'khan']);
  if (t === 'pizza') {
    const n = pick(rng, [6, 8, 10, 12]);
    return {
      q: `Một chiếc bánh pizza hình tròn được cắt thành ${n} miếng hình quạt bằng nhau. Mỗi miếng ứng với cung có số đo bao nhiêu độ?`,
      kind: 'ans',
      key: { t: 'num', v: new F(360, n) },
      errs: [[{ t: 'num', v: new F(180, n) }, 'HALF', 'Cả đường tròn là 360°']],
      disc: false,
      hint: 'Cả hình tròn ứng với cung 360°.',
      sol: `360° : ${n} = ${new F(360, n).txt()}°.`,
    };
  }
  if (t === 'quat') {
    const R = pick(rng, [10, 12, 15, 20]),
      n = pick(rng, [60, 90, 120, 150]);
    const exact = (Math.PI * R * R * n) / 360;
    return {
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
    };
  }
  const d = pick(rng, [1.2, 1.4, 1.6]),
    w = pick(rng, [0.2, 0.25, 0.3]);
  const R = d / 2 + w;
  const exact = Math.PI * R * R;
  return {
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
  };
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
  H2: 'HT',
};
