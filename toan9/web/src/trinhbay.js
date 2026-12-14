// Phần 3 · Tìm lỗi trình bày. Em đọc lời giải của một bạn, quyết định đủ điểm hay bị trừ;
// nếu bị trừ thì bấm vào dòng có lỗi (hoặc khe nếu thiếu hẳn một dòng) và chọn loại lỗi.
// loc: các vị trí chấp nhận, 'L2' = dòng thứ 3, 'G3' = khe sau dòng thứ 3 (G0 = trước dòng đầu).
//
// Thiết kế lại 14/12 (chị góp ý + biểu điểm thật của THCS Trưng Vương, khảo sát 12/2026):
//  - MỖI LỜI GIẢI CHỈ CÓ ĐÚNG MỘT LỖI; mọi chỗ khác trình bày chuẩn (có ĐK, đối chiếu, ≈, đơn vị, kết luận, đủ các
//    bước giải hệ). Trước đây có lời giải 2 lỗi cùng lúc, em chỉ đúng một lỗi vẫn bị tính sai.
//  - Loại lỗi tách theo VIỆC EM LÀM THIẾU, mỗi loại khớp một dòng biểu điểm. Trước đây "thiếu điều kiện" và "chưa
//    đối chiếu điều kiện" gộp một loại, chị và em đều nhầm.
//  - Mỗi bài chẩn đoán lấy một lời giải cho mỗi loại lỗi (không bao giờ hai câu cùng loại) + một lời giải đủ điểm.
import { F, fr, sq, ri, pick, mkRng } from '../../generators/core.js';

export const TBLIST = [
  'Thiếu điều kiện (điều kiện xác định, điều kiện của ẩn)',
  'Không đối chiếu với điều kiện',
  'Thiếu kết luận, hoặc kết luận chưa trả lời câu hỏi',
  'Thiếu đơn vị, thiếu dấu ≈, hoặc làm tròn sai yêu cầu',
  'Thiếu lý do, hoặc dùng điều chưa được chứng minh',
  'Tính toán hoặc biến đổi sai',
];
const dec = (x) => String(x).replace('.', ',');
const sx = sq('x');
const mn = (x) => String(x).replace('-', '−');
const rad = (g) => (g * Math.PI) / 180;
const he = (a, b) =>
  `<span class="he"><span class="ngoac">{</span><span class="pt"><span>${a}</span><span>${b}</span></span></span>`;

// bài lập hệ dùng chung: x + y = S, ax + by = T (giải bằng cộng đại số, viết đủ các bước)
function heBai(rng) {
  let x, y;
  do {
    x = ri(rng, 25, 45);
    y = ri(rng, 25, 45);
  } while (x === y);
  const a = pick(rng, [2, 3, 4]),
    b = pick(
      rng,
      [3, 4, 5, 6].filter((z) => z > a),
    );
  const S = x + y,
    T = a * x + b * y;
  const ctx = pick(rng, [
    {
      de: `Hai lớp 9A và 9B có tổng cộng ${S} học sinh. Mỗi bạn lớp 9A góp ${a} quyển sách, mỗi bạn lớp 9B góp ${b} quyển; cả hai lớp góp được ${T} quyển. Tính số học sinh của mỗi lớp.`,
      gx: 'số học sinh lớp 9A',
      gy: 'lớp 9B',
      dk: '(x, y ∈ ℕ*)',
      ans: (u, v) => `Vậy lớp 9A có ${u} học sinh, lớp 9B có ${v} học sinh.`,
      bare: (u, v) => `Vậy x = ${u}, y = ${v}.`,
    },
    {
      de: `Một rạp bán được ${S} vé gồm vé thường giá ${a}0 nghìn đồng và vé VIP giá ${b}0 nghìn đồng, thu được ${T}0 nghìn đồng. Tính số vé mỗi loại đã bán.`,
      gx: 'số vé thường',
      gy: 'số vé VIP',
      dk: '(x, y ∈ ℕ*)',
      ans: (u, v) => `Vậy rạp bán được ${u} vé thường và ${v} vé VIP.`,
      bare: (u, v) => `Vậy x = ${u}, y = ${v}.`,
    },
  ]);
  const T2 = ctx.de.includes('nghìn') ? `${a}0x + ${b}0y = ${T}0` : `${a}x + ${b}y = ${T}`;
  return { x, y, a, b, S, T, T2, ctx };
}
const heLines = (h, { dk = true, y0 = h.y, x0 = h.x, slip = null } = {}) => [
  `Gọi ${h.ctx.gx} là x, ${h.ctx.gy} là y${dk ? ' ' + h.ctx.dk : ''}.`,
  `Theo đề bài ta có hệ phương trình: ${he(`x + y = ${h.S}`, h.T2)}`,
  `Từ phương trình thứ nhất: x = ${h.S} − y. Thay vào phương trình thứ hai: ${h.a}(${h.S} − y) + ${h.b}y = ${h.T} ⇔ ${h.b - h.a}y = ${slip ?? h.T - h.a * h.S} ⇔ y = ${y0}.`,
  `Suy ra x = ${h.S} − ${y0} = ${x0}.`,
];

const T = {
  // ---------- 0 · Thiếu điều kiện ----------
  dk_an(rng) {
    const h = heBai(rng);
    return {
      de: h.ctx.de,
      lines: [
        ...heLines(h, { dk: false }),
        `Ta thấy x = ${h.x}, y = ${h.y} là các số tự nhiên khác 0.`,
        h.ctx.ans(h.x, h.y),
      ],
      bad: true,
      loc: ['L0', 'G1'],
      type: 0,
      sol: `Khi gọi ẩn phải nêu điều kiện của ẩn: "x, y ∈ ℕ*" (số học sinh, số vé là số tự nhiên khác 0).`,
    };
  },
  dk_pt(rng) {
    const a = pick(rng, [1, 2, 3, 4]),
      b = pick(
        rng,
        [1, 2, 3, 5].filter((z) => z !== a),
      );
    const x = b + 2 * a;
    return {
      de: `Giải phương trình ${fr(`x + ${b}`, `x − ${a}`)} = 2.`,
      lines: [
        `Khử mẫu: x + ${b} = 2(x − ${a})`,
        `⇔ x + ${b} = 2x − ${2 * a} ⇔ x = ${x}.`,
        `Ta thấy x = ${x} ≠ ${a}, thoả mãn.`,
        `Vậy phương trình có nghiệm x = ${x}.`,
      ],
      bad: true,
      loc: ['G0'],
      type: 0,
      sol: `Phải nêu điều kiện xác định trước khi khử mẫu: "ĐKXĐ: x ≠ ${a}".`,
    };
  },
  // ---------- 1 · Không đối chiếu với điều kiện ----------
  dc_thay(rng) {
    const c = ri(rng, 2, 5),
      t = pick(
        rng,
        [4, 6, 7, 8, 9].filter((z) => z !== c),
      );
    const v = new F(t + 1, t - c);
    const raw = `${fr(t + 1, t - c)}`;
    return {
      de: `Cho A = ${fr(`${sx} + 1`, `${sx} − ${c}`)} với x ≥ 0, x ≠ ${c * c}. Tính giá trị của A khi x = ${t * t}.`,
      lines: [
        `Thay x = ${t * t} vào A ta được:`,
        `A = ${fr(`${sq(t * t)} + 1`, `${sq(t * t)} − ${c}`)} = ${raw}${v.d !== t - c || v.n !== t + 1 ? ' = ' + (v.d === 1 ? v.n : fr(v.n, v.d)) : ''}.`,
        `Vậy A = ${v.d === 1 ? v.n : fr(v.n, v.d)} khi x = ${t * t}.`,
      ],
      bad: true,
      loc: ['L0', 'G0'],
      type: 1,
      sol: `Trước khi thay phải nói x = ${t * t} thoả mãn điều kiện xác định: "Thay x = ${t * t} (thoả mãn ĐKXĐ) vào A". Biểu điểm có 0,25 điểm riêng cho việc này.`,
    };
  },
  dc_pt(rng) {
    const a = pick(rng, [2, 3, 4, 5]),
      k = pick(rng, [2, 3]);
    return {
      de: `Giải phương trình ${fr('x', `x − ${a}`)} = ${fr(a, `x − ${a}`)} + ${k}.`,
      lines: [
        `ĐKXĐ: x ≠ ${a}.`,
        `Quy đồng và khử mẫu: x = ${a} + ${k}(x − ${a})`,
        `⇔ x = ${k}x − ${k * a - a} ⇔ ${k - 1 === 1 ? '' : k - 1}x = ${k * a - a} ⇔ x = ${a}.`,
        `Vậy phương trình có nghiệm x = ${a}.`,
      ],
      bad: true,
      loc: ['L3', 'G3'],
      type: 1,
      sol: `x = ${a} không thoả mãn ĐKXĐ (x ≠ ${a}) nên phải loại. Phương trình vô nghiệm.`,
    };
  },
  dc_c1(rng) {
    // Câu I.3 kiểu đề thật: P = (√x + a)/(√x + b) với điều kiện chung x ≥ 0, x ≠ c² (của cả bài); P = m cho √x = c bị loại
    const c = pick(rng, [2, 3, 4, 5]),
      b = pick(
        rng,
        [1, 2, 3].filter((z) => z !== c),
      ),
      m = pick(rng, [2, 3]);
    const a = m * (c + b) - c;
    return {
      de: `Cho P = ${fr(`${sx} + ${a}`, `${sx} + ${b}`)} với x ≥ 0, x ≠ ${c * c}. Tìm x để P = ${m}.`,
      lines: [
        `P = ${m} ⇔ ${sx} + ${a} = ${m}(${sx} + ${b})`,
        `⇔ ${sx} + ${a} = ${m}${sx} + ${m * b} ⇔ ${m - 1 === 1 ? '' : m - 1}${sx} = ${a - m * b} ⇔ ${sx} = ${c} ⇔ x = ${c * c}.`,
        `Vậy x = ${c * c}.`,
      ],
      bad: true,
      loc: ['L2', 'G2'],
      type: 1,
      sol: `x = ${c * c} không thoả mãn điều kiện x ≠ ${c * c} nên phải loại: không có giá trị nào của x để P = ${m}.`,
    };
  },
  // ---------- 2 · Thiếu kết luận / kết luận chưa trả lời câu hỏi ----------
  kl(rng) {
    const a = pick(rng, [1, 2, 3]),
      b = pick(
        rng,
        [1, 2, 3, 4].filter((z) => z !== a),
      );
    const x = b + 2 * a;
    return {
      de: `Giải phương trình ${fr(`x + ${b}`, `x − ${a}`)} = 2.`,
      lines: [
        `ĐKXĐ: x ≠ ${a}.`,
        `Khử mẫu: x + ${b} = 2(x − ${a})`,
        `⇔ x + ${b} = 2x − ${2 * a} ⇔ x = ${x} (thoả mãn ĐKXĐ).`,
      ],
      bad: true,
      loc: ['G3'],
      type: 2,
      sol: `Thiếu câu kết luận: "Vậy phương trình có nghiệm x = ${x}".`,
    };
  },
  kl2(rng) {
    const h = heBai(rng);
    return {
      de: h.ctx.de,
      lines: [...heLines(h), `Ta thấy x = ${h.x}, y = ${h.y} thoả mãn điều kiện.`, h.ctx.bare(h.x, h.y)],
      bad: true,
      loc: ['L5'],
      type: 2,
      sol: `Kết luận phải trả lời câu hỏi của bài toán, không dừng ở x, y: "${h.ctx.ans(h.x, h.y)}"`,
    };
  },
  // ---------- 3 · Thiếu đơn vị, thiếu dấu ≈, làm tròn sai ----------
  dv_goi(rng) {
    const d = pick(rng, [15, 20, 25, 30]),
      al = pick(rng, [32, 35, 38, 40, 42]);
    const h = d * Math.tan(rad(al));
    return {
      de: `Một người đứng cách chân tháp ${d} m, nhìn thấy đỉnh tháp với góc nâng ${al}° (bỏ qua chiều cao của người). Tính chiều cao của tháp (làm tròn kết quả đến hàng phần mười).`,
      lines: [
        `Gọi chiều cao của tháp là h (h > 0).`,
        `Tam giác tạo bởi đỉnh tháp, chân tháp và chỗ người đứng vuông tại chân tháp nên tan ${al}° = ${fr('h', d)}.`,
        `⇒ h = ${d} · tan ${al}° ≈ ${dec(h.toFixed(1))} (m).`,
        `Vậy tháp cao khoảng ${dec(h.toFixed(1))} m.`,
      ],
      bad: true,
      loc: ['L0'],
      type: 3,
      sol: 'Khi gọi đại lượng phải ghi đơn vị: "Gọi chiều cao của tháp là h (m), h > 0".',
    };
  },
  dv_xx(rng) {
    const L = pick(rng, [4, 4.5, 5, 6]),
      al = pick(rng, [62, 65, 68, 70, 72]);
    const h = L * Math.sin(rad(al));
    return {
      de: `Một chiếc thang dài ${dec(L)} m dựa vào tường, góc tạo bởi thang và mặt đất là ${al}°. Tính độ cao của đầu thang so với mặt đất (làm tròn kết quả đến hàng phần mười).`,
      lines: [
        `Gọi độ cao của đầu thang là h (m), h > 0.`,
        `Thang, tường và mặt đất tạo thành tam giác vuông nên sin ${al}° = ${fr('h', dec(L))}.`,
        `⇒ h = ${dec(L)} · sin ${al}° = ${dec(h.toFixed(1))} (m).`,
        `Vậy đầu thang cao khoảng ${dec(h.toFixed(1))} m so với mặt đất.`,
      ],
      bad: true,
      loc: ['L2'],
      type: 3,
      sol: `Kết quả đã làm tròn phải dùng dấu ≈: h ≈ ${dec(h.toFixed(1))} (m). Biểu điểm trừ 0,25 điểm khi không dùng dấu xấp xỉ.`,
    };
  },
  dv_tron(rng) {
    const s = pick(rng, [10, 12, 15, 18]),
      al = pick(rng, [33, 37, 41, 47, 53]);
    const h = s * Math.tan(rad(al));
    if (Number(h.toFixed(1)) === Math.round(h)) return T.dv_tron(rng); // làm tròn hai kiểu ra cùng số thì không thấy lỗi
    return {
      de: `Bóng của một cột cờ trên mặt đất dài ${s} m khi tia nắng tạo với mặt đất góc ${al}°. Tính chiều cao của cột cờ (làm tròn kết quả đến hàng phần mười).`,
      lines: [
        `Gọi chiều cao của cột cờ là h (m), h > 0.`,
        `Cột cờ, bóng và tia nắng tạo thành tam giác vuông nên tan ${al}° = ${fr('h', s)}.`,
        `⇒ h = ${s} · tan ${al}° ≈ ${Math.round(h)} (m).`,
        `Vậy cột cờ cao khoảng ${Math.round(h)} m.`,
      ],
      bad: true,
      loc: ['L2'],
      type: 3,
      sol: `Đề yêu cầu làm tròn đến hàng phần mười: h ≈ ${dec(h.toFixed(1))} (m).`,
    };
  },
  // ---------- 4 · Thiếu lý do, dùng điều chưa chứng minh (bài hình có hình vẽ) ----------
  ly_tt(rng) {
    const which = pick(rng, ['B', 'C']);
    const o = which === 'B' ? 'C' : 'B';
    return {
      de: 'Từ điểm A nằm ngoài đường tròn (O) kẻ hai tiếp tuyến AB, AC (B, C là các tiếp điểm). Chứng minh bốn điểm A, B, O, C cùng thuộc một đường tròn.',
      fig: { t: 'tan2' },
      lines: [
        `Ta có góc A${which}O = 90°.`,
        `Góc A${o}O = 90° (vì A${o} là tiếp tuyến của (O) tại ${o}).`,
        'Gọi I là trung điểm của AO. Tam giác ABO vuông tại B nên IA = IB = IO (đường trung tuyến ứng với cạnh huyền).',
        'Tương tự, tam giác ACO vuông tại C nên IA = IC = IO.',
        'Vậy bốn điểm A, B, O, C cùng thuộc đường tròn tâm I, đường kính AO.',
      ],
      bad: true,
      loc: ['L0'],
      type: 4,
      sol: `Dòng đầu thiếu lý do: góc A${which}O = 90° vì A${which} là tiếp tuyến của (O) tại ${which}.`,
    };
  },
  ly_cao(rng) {
    // hai đường cao: dùng ME = MD "nhìn hình" mà chưa chứng minh
    const sw = rng() < 0.5;
    const [P, Q] = sw ? ['D', 'E'] : ['E', 'D'];
    const [PP, QQ] = sw ? ['BD ⊥ AC', 'CE ⊥ AB'] : ['CE ⊥ AB', 'BD ⊥ AC'];
    const [tP] = sw ? ['BDC vuông tại D'] : ['BEC vuông tại E'];
    return {
      de: 'Cho tam giác ABC có ba góc nhọn, hai đường cao BD và CE. Chứng minh bốn điểm B, C, D, E cùng thuộc một đường tròn.',
      fig: { t: 'alt2' },
      lines: [
        'Gọi M là trung điểm của BC.',
        `Vì ${PP} nên tam giác ${tP}, suy ra M${P} = MB = MC (đường trung tuyến ứng với cạnh huyền).`,
        `Mà M${Q} = M${P} nên M${Q} = MB = MC.`,
        'Vậy bốn điểm B, C, D, E cùng thuộc đường tròn tâm M, đường kính BC.',
      ],
      bad: true,
      loc: ['L2'],
      type: 4,
      sol: `M${Q} = M${P} chưa được chứng minh (chỉ "nhìn hình" thấy bằng nhau). Phải lập luận: vì ${QQ} nên tam giác B${Q}C vuông tại ${Q}, suy ra M${Q} = MB = MC.`,
    };
  },
  ly_tt2() {
    return {
      de: 'Từ điểm A nằm ngoài đường tròn (O) kẻ hai tiếp tuyến AB, AC (B, C là các tiếp điểm). Chứng minh OA vuông góc với BC.',
      fig: { t: 'tan2' },
      lines: [
        'Ta có AB = AC.',
        'Lại có OB = OC (cùng bằng bán kính).',
        'Suy ra OA là đường trung trực của đoạn thẳng BC (hai điểm A, O cùng cách đều B và C).',
        'Vậy OA ⊥ BC.',
      ],
      bad: true,
      loc: ['L0'],
      type: 4,
      sol: 'Dòng đầu thiếu lý do: AB = AC theo tính chất hai tiếp tuyến cắt nhau.',
    };
  },
  // ---------- 5 · Tính toán hoặc biến đổi sai ----------
  bd(rng) {
    const a = pick(rng, [2, 3, 4]),
      c = pick(rng, [5, 7]),
      r = c + a * pick(rng, [2, 3]);
    const v = (r - c) / a;
    return {
      de: `Giải bất phương trình ${c} − ${a}x ≥ ${r}.`,
      lines: [
        `${c} − ${a}x ≥ ${r}`,
        `⇔ −${a}x ≥ ${r - c}`,
        `⇔ x ≥ −${v}`,
        `Vậy nghiệm của bất phương trình là x ≥ −${v}.`,
      ],
      bad: true,
      loc: ['L2'],
      type: 5,
      sol: `Chia hai vế cho −${a} < 0 phải đổi chiều: x ≤ −${v}.`,
    };
  },
  tt_he(rng) {
    // lỗi tính toán thật khi giải hệ (không phải lỗi dấu của bất phương trình)
    const h = heBai(rng);
    const d = h.b - h.a,
      good = h.T - h.a * h.S;
    const slip = good + d * pick(rng, [-2, -1, 1, 2]) * 1; // tính sai T − aS
    const y1 = slip / d,
      x1 = h.S - y1;
    if (x1 <= 0 || y1 <= 0) return T.tt_he(rng);
    return {
      de: h.ctx.de,
      lines: [
        ...heLines(h, { slip, y0: y1, x0: x1 }),
        `Ta thấy x = ${x1}, y = ${y1} thoả mãn điều kiện.`,
        h.ctx.ans(x1, y1),
      ],
      bad: true,
      loc: ['L2'],
      type: 5,
      sol: `Tính sai: ${h.T} − ${h.a} · ${h.S} = ${good}, không phải ${slip}. Đúng ra y = ${h.y}, x = ${h.x}.`,
    };
  },
  tt_pt(rng) {
    // nhân phân phối sai: k(x − a) = kx − a
    const k = pick(rng, [2, 3, 4]),
      a = pick(rng, [1, 2, 3, 5]),
      m = pick(
        rng,
        [1, 2, 3].filter((z) => z !== k),
      );
    // k(x − a) = m·x + c, chọn c để nghiệm đúng nguyên
    const xt = ri(rng, 2, 9),
      c = k * (xt - a) - m * xt;
    const wrong = new F(c + a, k - m);
    return {
      de: `Giải phương trình ${k}(x − ${a}) = ${m === 1 ? '' : m}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}.`,
      lines: [
        `${k}(x − ${a}) = ${m === 1 ? '' : m}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`,
        `⇔ ${k}x − ${a} = ${m === 1 ? '' : m}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`,
        `⇔ ${k - m === 1 ? '' : k - m}x = ${mn(c + a)} ⇔ x = ${wrong.d === 1 ? mn(wrong.n) : fr(mn(wrong.n), wrong.d)}.`,
        `Vậy phương trình có nghiệm x = ${wrong.d === 1 ? mn(wrong.n) : fr(mn(wrong.n), wrong.d)}.`,
      ],
      bad: true,
      loc: ['L1'],
      type: 5,
      sol: `Nhân phân phối sai: ${k}(x − ${a}) = ${k}x − ${k * a}, không phải ${k}x − ${a}. Đúng ra x = ${xt}.`,
    };
  },
  // ---------- lời giải đủ điểm ----------
  du(rng) {
    const a = pick(rng, [2, 3, 4]),
      c = pick(rng, [5, 7]),
      r = c + a * pick(rng, [2, 3]);
    const v = (r - c) / a;
    return {
      de: `Giải bất phương trình ${c} − ${a}x ≥ ${r}.`,
      lines: [
        `${c} − ${a}x ≥ ${r}`,
        `⇔ −${a}x ≥ ${r - c}`,
        `⇔ x ≤ −${v} (chia hai vế cho −${a} < 0 nên đổi chiều).`,
        `Vậy nghiệm của bất phương trình là x ≤ −${v}.`,
      ],
      bad: false,
      sol: 'Lời giải đầy đủ: có lý do đổi chiều và có kết luận.',
    };
  },
  du2(rng) {
    const h = heBai(rng);
    return {
      de: h.ctx.de,
      lines: [...heLines(h), `Ta thấy x = ${h.x}, y = ${h.y} thoả mãn điều kiện.`, h.ctx.ans(h.x, h.y)],
      bad: false,
      sol: 'Lời giải đầy đủ: gọi ẩn có điều kiện, lập hệ, giải đủ các bước, đối chiếu điều kiện và kết luận trả lời câu hỏi.',
    };
  },
};
export const TB_KINDS = Object.keys(T);
export const TB_BAD = TB_KINDS.filter((k) => !k.startsWith('du'));
// loại lỗi (chỉ số trong TBLIST) của từng kiểu: dùng để mỗi bài chẩn đoán lấy mỗi loại một câu
export const TB_CAT = Object.fromEntries(TB_BAD.map((k) => [k, T[k](mkRng(1)).type]));
export const trinhBay = (rng, k) => ({ k, ...T[k](rng) });
