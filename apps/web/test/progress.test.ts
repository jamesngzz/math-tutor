import { describe, expect, it } from 'vitest';
import { regressions } from '@/lib/progress';

const st = (got: number, coll: number, done: boolean, u: number, nlogs: number) => ({
  game: { got, coll: Array.from({ length: coll }, (_, i) => 'p' + i) },
  diag: { done, u },
  nlogs,
});

describe('regressions', () => {
  it('bản trống của máy cũ (sự cố 08/12) bị từ chối', () => {
    expect(regressions(st(0, 0, false, 0, 0), st(10, 1, true, 49, 160))).toEqual([
      'lượt nhận 10→0',
      'cầu thủ 1→0',
      'mất cờ đã xong bài kiểm tra',
      'số câu đã làm 160→0',
    ]);
  });
  it('học tiếp bình thường thì không bị chặn (quay thẻ làm giảm spins nhưng got giữ nguyên)', () => {
    expect(regressions(st(10, 2, true, 49, 170), st(10, 1, true, 49, 160))).toEqual([]);
    expect(regressions(st(3, 0, false, 12, 30), st(2, 0, false, 11, 28))).toEqual([]);
  });
  it('máy chủ chưa có gì thì không chặn', () => {
    expect(regressions(st(0, 0, false, 0, 0), null)).toEqual([]);
  });
});
