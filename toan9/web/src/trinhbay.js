// Phần 3 · Tìm lỗi trình bày. Em đọc lời giải của một bạn, quyết định đủ điểm hay bị trừ;
// nếu bị trừ thì bấm vào dòng có lỗi (hoặc khe nếu thiếu hẳn một dòng) và chọn loại lỗi.
// Danh sách loại lỗi cố định, giống nhau ở mọi câu. Có câu lời giải đầy đủ để em không chọn bừa "bị trừ".
// loc: các vị trí chấp nhận, 'L2' = dòng thứ 3, 'G3' = khe sau dòng thứ 3 (G0 = trước dòng đầu).
import { F, fr, sq, ri, pick } from '../../generators/core.js';

export const TBLIST = [
  'Thiếu điều kiện, hoặc chưa đối chiếu điều kiện',
  'Thiếu kết luận, hoặc kết luận chưa trả lời câu hỏi',
  'Thiếu đơn vị, hoặc chưa làm tròn theo yêu cầu',
  'Thiếu lý do (vì sao) cho một bước',
  'Biến đổi hoặc tính sai',
];
const dec = (x) => String(x).replace('.', ',');
const sx = sq('x');

const T = {
  dk1(rng) {
    const c = ri(rng, 2, 5),
      t = pick(
        rng,
        [4, 6, 7, 8].filter((z) => z !== c),
      );
    const v = new F(t + 1, t - c);
    return {
      de: `Cho A = ${fr(`${sx} + 1`, `${sx} − ${c}`)} với x ≥ 0, x ≠ ${c * c}. Tính giá trị của A khi x = ${t * t}.`,
      lines: [
        `Thay x = ${t * t} vào A ta được:`,
        `A = ${fr(`${sq(t * t)} + 1`, `${sq(t * t)} − ${c}`)} = ${fr(t + 1, t - c)}${v.d === 1 ? ' = ' + v.n : ''}.`,
        `Vậy A = ${v.txt()} khi x = ${t * t}.`,
      ],
      bad: true,
      loc: ['L0', 'G0'],
      type: 0,
      sol: `Phải ghi x = ${t * t} thoả mãn điều kiện xác định trước khi thay vào A.`,
    };
  },
  dk2(rng) {
    const a = pick(rng, [2, 3, 4]),
      k = pick(rng, [2, 3]);
    // x/(x − a) = a/(x − a) + k  ⇒ x = a + k(x − a) ⇒ (1 − k)x = a − ka ⇒ x = a (bị loại)
    return {
      de: `Giải phương trình ${fr('x', `x − ${a}`)} = ${fr(a, `x − ${a}`)} + ${k}.`,
      lines: [
        `ĐKXĐ: x ≠ ${a}.`,
        `Quy đồng và khử mẫu: x = ${a} + ${k}(x − ${a})`,
        `⇔ x = ${k}x − ${k * a - a} ⇔ x = ${a}.`,
        `Vậy phương trình có nghiệm x = ${a}.`,
      ],
      bad: true,
      loc: ['L3', 'G3'],
      type: 0,
      sol: `x = ${a} không thoả mãn ĐKXĐ, phải loại. Phương trình vô nghiệm.`,
    };
  },
  kl(rng) {
    const a = pick(rng, [1, 2, 3]),
      k = 2;
    // (x + b)/(x − a) = 2 ⇒ x + b = 2x − 2a ⇒ x = b + 2a
    const b = pick(
      rng,
      [1, 2, 3, 4].filter((z) => z !== a),
    );
    const x = b + 2 * a;
    return {
      de: `Giải phương trình ${fr(`x + ${b}`, `x − ${a}`)} = ${k}.`,
      lines: [
        `ĐKXĐ: x ≠ ${a}.`,
        `Khử mẫu: x + ${b} = ${k}(x − ${a})`,
        `⇔ x + ${b} = ${k}x − ${k * a} ⇔ x = ${x} (thoả mãn ĐKXĐ).`,
      ],
      bad: true,
      loc: ['G3'],
      type: 1,
      sol: `Thiếu câu kết luận: "Vậy phương trình có nghiệm x = ${x}".`,
    };
  },
  dv(rng) {
    const d = pick(rng, [15, 20, 25]),
      al = pick(rng, [35, 40]);
    const h = d * Math.tan((al * Math.PI) / 180);
    return {
      de: `Một người đứng cách chân tháp ${d} m, nhìn thấy đỉnh tháp với góc nâng ${al}°. Tính chiều cao của tháp (làm tròn kết quả đến hàng phần mười).`,
      lines: [
        `Gọi chiều cao của tháp là h (m).`,
        `Trong tam giác vuông, tan ${al}° = ${fr('h', d)} (tỉ số lượng giác của góc nhọn).`,
        `⇒ h = ${d} · tan ${al}° = ${dec(h.toFixed(5))}.`,
        `Vậy tháp cao ${dec(h.toFixed(5))}.`,
      ],
      bad: true,
      loc: ['L3', 'L2'],
      type: 2,
      sol: `Phải làm tròn theo yêu cầu và ghi đơn vị: h ≈ ${dec(h.toFixed(1))} m.`,
    };
  },
  ly() {
    return {
      de: 'Từ điểm A nằm ngoài (O) kẻ hai tiếp tuyến AB, AC (B, C là tiếp điểm). Chứng minh bốn điểm A, B, O, C cùng thuộc một đường tròn.',
      lines: [
        'Ta có góc ABO = 90°.',
        'Tương tự, góc ACO = 90° (vì AC là tiếp tuyến của (O) tại C).',
        'Gọi I là trung điểm của AO. Tam giác ABO vuông tại B nên IA = IB = IO (trung điểm cạnh huyền).',
        'Tương tự, IA = IC = IO.',
        'Vậy bốn điểm A, B, O, C cùng thuộc đường tròn tâm I, đường kính AO.',
      ],
      bad: true,
      loc: ['L0'],
      type: 3,
      sol: 'Dòng đầu thiếu lý do: góc ABO = 90° vì AB là tiếp tuyến của (O) tại B.',
    };
  },
  an(rng) {
    const x = ri(rng, 30, 40),
      y = ri(rng, 30, 40);
    return {
      de: `Hai lớp 9A và 9B có tổng ${x + y} học sinh. Mỗi bạn lớp 9A góp 3 quyển sách, mỗi bạn lớp 9B góp 4 quyển, cả hai lớp góp ${3 * x + 4 * y} quyển. Tính số học sinh mỗi lớp.`,
      lines: [
        `Gọi số học sinh lớp 9A là x, lớp 9B là y.`,
        `Theo đề bài ta có hệ: x + y = ${x + y} và 3x + 4y = ${3 * x + 4 * y}.`,
        `Giải hệ được x = ${x}, y = ${y}.`,
        `Vậy lớp 9A có ${x} học sinh, lớp 9B có ${y} học sinh.`,
      ],
      bad: true,
      loc: ['L0', 'G1', 'L2'],
      type: 0,
      sol: 'Thiếu điều kiện của ẩn (x, y nguyên dương) và chưa đối chiếu nghiệm với điều kiện.',
    };
  },
  kl2(rng) {
    const x = ri(rng, 3, 9),
      y = ri(rng, 3, 9);
    return {
      de: `Mẹ mua ${x + y} kg táo và cam hết ${30 * x + 50 * y} nghìn đồng. Giá 1 kg táo là 30 nghìn đồng, 1 kg cam là 50 nghìn đồng. Hỏi mẹ mua bao nhiêu ki-lô-gam mỗi loại?`,
      lines: [
        `Gọi số ki-lô-gam táo là x, cam là y (x > 0, y > 0).`,
        `Theo đề bài ta có hệ: x + y = ${x + y} và 30x + 50y = ${30 * x + 50 * y}.`,
        `Giải hệ được x = ${x}, y = ${y} (thoả mãn điều kiện).`,
        `Vậy x = ${x}, y = ${y}.`,
      ],
      bad: true,
      loc: ['L3'],
      type: 1,
      sol: `Kết luận phải trả lời câu hỏi: "Vậy mẹ mua ${x} kg táo và ${y} kg cam".`,
    };
  },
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
      type: 4,
      sol: `Chia hai vế cho −${a} < 0 phải đổi chiều: x ≤ −${v}.`,
    };
  },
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
    const a = pick(rng, [1, 2, 3]),
      b = pick(
        rng,
        [1, 2, 4].filter((z) => z !== a),
      );
    const x = b + 2 * a;
    return {
      de: `Giải phương trình ${fr(`x + ${b}`, `x − ${a}`)} = 2.`,
      lines: [
        `ĐKXĐ: x ≠ ${a}.`,
        `Khử mẫu: x + ${b} = 2(x − ${a})`,
        `⇔ x + ${b} = 2x − ${2 * a} ⇔ x = ${x} (thoả mãn ĐKXĐ).`,
        `Vậy phương trình có nghiệm x = ${x}.`,
      ],
      bad: false,
      sol: 'Lời giải đầy đủ: có điều kiện, đối chiếu và kết luận.',
    };
  },
};
export const TB_KINDS = Object.keys(T);
export const TB_BAD = TB_KINDS.filter((k) => !k.startsWith('du'));
export const trinhBay = (rng, k) => ({ k, ...T[k](rng) });
