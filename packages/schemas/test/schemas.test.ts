import { describe, expect, it } from 'vitest';
import { attemptFromLog, clientTs, droppedCids, parseEvents, StudentCode } from '../src';

const log = {
  k: 'log',
  t: 1765100000000,
  cid: 'abc-1',
  sid: 'abc',
  v: 'toan7-2026-12-07c',
  tab: 0,
  m: 'diag',
  d: 'KC',
  id: 'RT_INT',
  q: '√64 = ?',
  a: '32',
  ok: false,
  f: true,
  e: ['HALF'],
  ms: 7421,
};

describe('parseEvents', () => {
  it('nhận sự kiện legacy và giữ nguyên trường lạ', () => {
    const r = parseEvents([log, { k: 'open', t: 1, cid: 'x', ua: 'UA' }]);
    expect(r.rejected).toBe(0);
    expect(r.ok[1]).toMatchObject({ ua: 'UA' });
  });
  it('bỏ sự kiện hỏng nhưng vẫn nhận phần còn lại', () => {
    const r = parseEvents([log, { k: 'DROP TABLE', t: 1, cid: 'y' }, { t: 1 }, null]);
    expect(r.ok).toHaveLength(1);
    expect(r.rejected).toBe(3);
  });
  it('chặn sai tiền tố lớp và payload có kiểu sẽ làm hỏng view SQL', () => {
    const r = parseEvents(
      [
        { ...log, k: 't8_log', cid: 'good', ok: true, ms: 1200 },
        { k: 'vis', t: 1, cid: 'old-client' },
        { ...log, k: 't6_log', cid: 'wrong-course' },
        { ...log, k: 't8_log', cid: 'bad-ok', ok: 'true' },
        { ...log, k: 't8_log', cid: 'bad-ms', ms: '1200' },
      ],
      't8_',
    );
    expect(r.ok.map((e) => e.cid)).toEqual(['good', 'old-client']);
    expect(r.rejected).toBe(3);
  });
});

describe('droppedCids', () => {
  it('trả cid của sự kiện bị từ chối để trang em xoá khỏi hàng chờ, bỏ qua bản không có cid', () => {
    const raw = [{ cid: 'a' }, { cid: 'bad' }, { k: 'x' }, null, { cid: 'b' }];
    expect(droppedCids(raw, [{ cid: 'a' }, { cid: 'b' }])).toEqual(['bad']);
  });
});

describe('attemptFromLog', () => {
  it('chuyển event log thành attempt, chấm theo trình duyệt', () => {
    const a = attemptFromLog(parseEvents([log]).ok[0]!, '2025-12-07T00:00:00.000Z');
    expect(a).toMatchObject({
      cid: 'abc-1',
      mode: 'diag',
      part: 'KC',
      item_key: 'RT_INT',
      response_text: '32',
      correct: false,
      client_correct: false,
      first_try: true,
      error_codes: ['HALF'],
      active_ms: 7421,
      graded_by: 'client',
      item_ref: { kind: 'legacy', id: 'RT_INT' },
    });
  });
  it('active_ms lấy act (thời gian làm thật) khi có, không thì ms của legacy', () => {
    const a = attemptFromLog(parseEvents([{ ...log, act: 15000, ms: 532000 }]).ok[0]!, null);
    expect(a?.active_ms).toBe(15000);
  });
  it('bỏ qua event không phải log', () => {
    expect(attemptFromLog(parseEvents([{ k: 'open', t: 1, cid: 'o' }]).ok[0]!, null)).toBeNull();
  });
});

describe('clientTs', () => {
  it('bỏ thời điểm lệch quá 7 ngày', () => {
    const now = Date.UTC(2026, 11, 7);
    expect(clientTs(now - 1000, now)).not.toBeNull();
    expect(clientTs(now - 8 * 86400e3, now)).toBeNull();
  });
});

describe('StudentCode', () => {
  it('chỉ nhận mã, không nhận tên có dấu', () => {
    expect(StudentCode.safeParse('T7-01').success).toBe(true);
    expect(StudentCode.safeParse('Nguyễn An').success).toBe(false);
  });
});
