// node --test toan8/web/test-poly.mjs : chấm biểu thức nhiều biến, thu gọn, phân tích nhân tử (lớp 8)
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseAlg, expand, gradeAlg, isCollected, isProduct } from './src/poly8.js';

const E = (s) => expand(parseAlg(s));
const same = (a, b) => assert.ok(E(a).eq(E(b)), `${a} ≠ ${b}`);

test('đọc nhiều cách gõ', () => {
  same('2xy', '2*x*y');
  same('3x^2y', '3·x²·y');
  same('2.x.y', '2xy'); // dấu chấm là nhân như sách
  same('x(x+1)', 'x^2 + x');
  same('(x+1)(x−1)', 'x² – 1');
  same('[x + (y - 1)]^2', 'x^2 + 2xy - 2x + y^2 - 2y + 1');
  same('1,5x', '3x/2');
  same('3x<sup>2</sup>y − x<sup>3</sup>', '3x^2y - x^3');
  same('(1/2)x', 'x/2');
  same('(6x^3y - 4x^2y^2) : 2x^2y', '3x - 2y'); // chia đa thức cho đơn thức
  assert.equal(parseAlg('1/2x'), null, '"1/2x" mơ hồ');
  same('8x^2y : 4xy', '2x'); // dấu : chia cho cả đơn thức
  assert.equal(parseAlg('2x +'), null);
  assert.equal(parseAlg('x,5'), null);
  assert.equal(E('(x+1)/(x-1)'), null, 'chia cho đa thức không phải đơn thức: không chấm');
});

test('hằng đẳng thức: khai triển chính xác', () => {
  same('(a+b)^3', 'a^3 + 3a^2b + 3ab^2 + b^3');
  same('(x-2y)^2', 'x^2 - 4xy + 4y^2');
  same('(x-y)(x^2+xy+y^2)', 'x^3 - y^3');
  assert.ok(!E('(a-b)^2').eq(E('a^2 - b^2')));
});

test('thu gọn: bằng mà chưa thu gọn thì báo CHUA_THU_GON; lỗi hay gặp ra đúng mã', () => {
  const y = {
    ans: 'x^2 - 4xy + 4y^2',
    cham: 'thu-gon',
    errs: [
      ['x^2 - 4y^2', 'HDT_BINH_PHUONG_HIEU_THIEU', '(a − b)² = a² − b²'],
      ['x^2 - 2xy + 4y^2', 'THIEU_HE_SO_2', 'quên 2ab'],
    ],
  };
  assert.deepEqual(gradeAlg(y, '4y² − 4xy + x²'), { ok: true, e: [] }); // đổi chỗ hạng tử vẫn đúng
  assert.equal(gradeAlg(y, '(x-2y)^2').e[0], 'CHUA_THU_GON');
  assert.equal(gradeAlg(y, 'x^2 - 2xy - 2xy + 4y^2').e[0], 'CHUA_THU_GON'); // còn hạng tử đồng dạng
  assert.equal(gradeAlg(y, 'x^2-4y^2').e[0], 'HDT_BINH_PHUONG_HIEU_THIEU');
  assert.equal(gradeAlg(y, 'x² − 2xy + 4y²').e[0], 'THIEU_HE_SO_2');
  assert.equal(gradeAlg(y, 'x^2 + 1').e[0], 'X');
  assert.equal(gradeAlg(y, 'x^2 +'), null);
  assert.ok(isCollected(parseAlg('3x^2y - 2xy + 5')));
  assert.ok(isCollected(parseAlg('(1/2)x^3 - x/2 + 1,5y')));
  // tích đơn thức chưa nhân, hai hệ số, biến lặp: CHƯA thu gọn (lỗi 16/12, agent soạn D1 phát hiện)
  assert.ok(!isCollected(parseAlg('(-4x^2y)(1/2)x^3y^2')));
  assert.ok(!isCollected(parseAlg('2·3x')));
  assert.ok(isCollected(parseAlg('−x²y + 4xy² − 5')));
  assert.ok(!isCollected(parseAlg('x·x^2')));
  const d1 = { ans: '-2x^5y^3', cham: 'thu-gon', errs: [] };
  assert.equal(gradeAlg(d1, '(-4x^2y)(1/2)x^3y^2').e[0], 'CHUA_THU_GON');
  assert.deepEqual(gradeAlg(d1, '-2x⁵y³'), { ok: true, e: [] }); // số mũ ⁵ gõ từ điện thoại
  assert.ok(!isCollected(parseAlg('3x(x+1)')));
});

test('phân tích nhân tử: là tích, bằng biểu thức gốc, triệt để; không nhận khai triển lại', () => {
  const y = {
    goc: '2x^2 - 2',
    ans: '2(x-1)(x+1)',
    cham: 'nhan-tu',
    errs: [['2(x-1)^2', 'NHAM_HDT', 'nhầm a² − b² với (a − b)²']],
  };
  for (const a of ['2(x-1)(x+1)', '2(x+1)(x-1)', '(x+1)·2·(x−1)', '-2(1-x)(x+1)'])
    assert.ok(gradeAlg(y, a) && (gradeAlg(y, a).ok || gradeAlg(y, a).e[0] === 'CHUA_TRIET_DE'), a);
  assert.deepEqual(gradeAlg(y, '2(x+1)(x-1)'), { ok: true, e: [] });
  assert.deepEqual(gradeAlg(y, '-2(1-x)(x+1)'), { ok: true, e: [] });
  assert.equal(gradeAlg(y, '2x^2 - 2').e[0], 'CHUA_PHAN_TICH'); // chép lại / khai triển lại
  assert.equal(gradeAlg(y, '2(x^2 - 1)').e[0], 'CHUA_TRIET_DE'); // còn x² − 1
  assert.equal(gradeAlg(y, '(2x+2)(x-1)').e[0], 'CHUA_TRIET_DE'); // 2x + 2 còn rút được 2
  assert.equal(gradeAlg(y, '2(x-1)^2').e[0], 'NHAM_HDT');
  assert.ok(isProduct(parseAlg('(x+1)^2')));
  assert.ok(!isProduct(parseAlg('x^2 + 2x + 1')));
});

test('phân tích có hai biến, nhóm hạng tử', () => {
  const y = { goc: 'x^2 - xy + 3x - 3y', ans: '(x - y)(x + 3)', cham: 'nhan-tu', errs: [] };
  assert.deepEqual(gradeAlg(y, '(x+3)(x-y)'), { ok: true, e: [] });
  assert.equal(gradeAlg(y, 'x(x-y) + 3(x-y)').e[0], 'CHUA_PHAN_TICH'); // mới nhóm, chưa đặt nhân tử chung
  const y2 = { goc: 'x^3 - 4x', ans: 'x(x-2)(x+2)', cham: 'nhan-tu', errs: [] };
  assert.equal(gradeAlg(y2, 'x(x^2-4)').e[0], 'CHUA_TRIET_DE');
  assert.deepEqual(gradeAlg(y2, 'x(x+2)(x-2)'), { ok: true, e: [] });
});

test('gõ có dấu cách, kí tự toàn chiều rộng, dấu nhân kiểu khác vẫn chấm đúng (founder 17/12)', () => {
  const y = { cham: 'nhan-tu', ans: '5(x - 1)(x + 2)', acc: [], errs: [] };
  for (const raw of [
    '5 (x - 1) (x+2)',
    '5 ( x − 1 )( x + 2 )',
    '5·(x−1)·(x+2)',
    '5*(x-1)*(x+2)',
    '(x+2) (x-1) 5',
    '５（x－1）（x＋2）',
    '5 (x\u00a0-1)(x+ 2) ',
  ])
    assert.equal(gradeAlg(y, raw).ok, true, raw);
});
