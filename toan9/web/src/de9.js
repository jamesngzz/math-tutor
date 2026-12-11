// Đề luyện theo khung đề kiểm tra chung HK1 Hà Nội (tự luận 5 câu, 90 phút, 10 điểm).
// Mỗi đề sinh từ một hạt giống cố định nên "Đề 3" lúc nào cũng là cùng một đề.
// Trên web chấm các ý có đáp số (khoảng 7,5/10 điểm). Phần chứng minh hình (Câu IV) và Câu V
// đang ở danh sách việc cần làm (chị chốt 11/12): web ghi rõ để em làm vào vở, chưa chấm.
import { F, fr, sq, mkRng, pick } from '../../generators/core.js';
import { cau1, cau4 } from './bai.js';
import { SKILL } from './skills.js';

export const DE9_N = 10;
const sx = sq('x');
const sg = (c) => (c === 0 ? '' : c > 0 ? ` + ${c}` : ` − ${-c}`);
const vtx = (f) => (f.d === 1 ? String(f.n).replace('-', '−') : fr(String(f.n).replace('-', '−'), f.d));

// Câu I: A, B chung một đề; ý 3 hỏi tiếp về B đã rút gọn (tìm x để B = v, hoặc giá trị lớn nhất/nhỏ nhất).
function cauI(rng) {
  const B = cau1(rng);
  const [ya, yb, yc] = B.ys;
  const { b, s } = B.v;
  let y3;
  if (rng() < 0.5)
    y3 = { ...yc, skill: 'C7', diem: 0.75, sol: 'Đưa về √x = số, kiểm tra √x ≥ 0 và đối chiếu điều kiện.' };
  else {
    // B = 1 + (s − b)/(√x + b): s > b thì lớn nhất tại x = 0; s < b thì nhỏ nhất tại x = 0
    const max = s > b;
    const v = new F(s, b);
    y3 = {
      ask: `Tìm giá trị ${max ? 'lớn nhất' : 'nhỏ nhất'} của B và giá trị của x khi đó.`,
      kind: 'two',
      labels: [
        [`Giá trị ${max ? 'lớn nhất' : 'nhỏ nhất'} của B`, ''],
        ['đạt được khi x =', ''],
      ],
      key: [v, new F(0)],
      errs: [[[new F(1), new F(0)], 'LIMIT', 'B = 1 + (s − b)/(√x + b): xét x = 0']],
      diem: 0.75,
      need: 'b',
      skill: 'C7',
      sol: `B = 1 ${s > b ? '+' : '−'} ${fr(Math.abs(s - b), `${sx} + ${b}`)}; ${max ? 'lớn nhất' : 'nhỏ nhất'} bằng ${vtx(v)} khi x = 0.`,
    };
  }
  return {
    id: 'I',
    title: 'Câu I (2,0 điểm)',
    de: B.de,
    ys: [
      {
        ...ya,
        lab: '1',
        ask: ya.ask,
        diem: 0.5,
        sol:
          ya.key.t === 'UNDEF'
            ? 'Giá trị x này không thoả mãn điều kiện xác định, nên A không xác định.'
            : `A = ${ya.key.v.txt()}.`,
      },
      { ...yb, lab: '2', diem: 0.75, sol: `B = ${fr(`${sx}${sg(s)}`, `${sx} + ${b}`)}.` },
      { ...y3, lab: '3', need: '2' },
    ],
  };
}

const fromSkill = (id, rng, lab, diem, o = {}) => {
  const q = SKILL[id].gen(rng, o);
  return { lab, skill: id, diem, ...q, ask: q.q };
};

export function makeDe(n) {
  const rng = mkRng(9000 + n * 7919);
  const I = cauI(rng);
  const II = {
    id: 'II',
    title: 'Câu II (2,5 điểm)',
    de: '',
    ys: [
      fromSkill(pick(rng, ['P1', 'P1', 'P1T']), rng, '1a', 0.5, { disc: rng() < 0.6 }),
      fromSkill('P2', rng, '1b', 0.5),
      fromSkill('P4', rng, '2', 1.5),
    ],
  };
  const III = {
    id: 'III',
    title: 'Câu III (2,0 điểm)',
    de: '',
    ys: [fromSkill(pick(rng, ['H2', 'D5W', 'D5']), rng, '1', 1), fromSkill('H3', rng, '2', 1)],
  };
  const C4 = cau4(rng);
  const IV = {
    id: 'IV',
    title: 'Câu IV (3,0 điểm) · phần tính',
    de: C4.de,
    fig: C4.fig,
    paper:
      'Các ý chứng minh của Câu IV (bốn điểm cùng thuộc một đường tròn, hệ thức, thẳng hàng… khoảng 2 điểm) và Câu V (0,5 điểm): em làm vào vở. Web chưa chấm phần này.',
    ys: [
      { ...C4.ys[0], lab: 'a', diem: 0.5, sol: `AB = √(OA² − OB²) = ${C4.v.ab} cm.` },
      {
        ...C4.ys[rng() < 0.5 ? 1 : 2],
        lab: 'b',
        diem: 0.5,
        sol: 'BC = 2BH, với BH là đường cao của tam giác vuông ABO; góc AOB tính từ cos AOB = OB/OA.',
      },
    ],
  };
  return { n, title: `Đề ${n}`, caus: [I, II, III, IV] };
}

export const deItems = (D) =>
  D.caus.flatMap((c) => c.ys.map((y) => ({ ...y, cau: c.id, id: `${c.id}.${y.lab}` })));
