import { describe, expect, it } from 'vitest';
import { toRaw, type EventRow } from '@/lib/events-read';

const row = (patch: Partial<EventRow> = {}): EventRow => ({
  id: 1,
  kind: 't8_log',
  client_sid: 's1',
  ts_client: '2026-12-17T05:00:00.000Z',
  ts_server: '2026-12-17T05:00:01.000Z',
  payload: { t: 1 },
  ...patch,
});

describe('toRaw', () => {
  it('dùng timestamp client đã được backend kiểm tra', () => {
    expect(toRaw(row()).t).toBe(Date.parse('2026-12-17T05:00:00.000Z'));
  });

  it('bỏ payload.t sai giờ khi backend đã loại ts_client', () => {
    expect(toRaw(row({ ts_client: null, payload: { t: 1 } })).t).toBe(Date.parse('2026-12-17T05:00:01.000Z'));
  });
});
