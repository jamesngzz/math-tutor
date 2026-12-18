import { describe, expect, it } from 'vitest';
import {
  answerStats,
  buildMathDashboard,
  gradeOf,
  knowledgeOf,
  testCode,
  type DashboardEvent,
  type DashboardStudent,
} from '@/lib/math-dashboard';

const NOW = Date.parse('2026-12-17T10:00:00+07:00');
const event = (
  id: number,
  studentId: string,
  p: Record<string, unknown> = {},
  kind = 'log',
  t = NOW - 60_000,
): DashboardEvent => ({ id, studentId, kind, t, sid: 's1', p: { id: 'q' + id, ok: true, ...p } });
const students: DashboardStudent[] = [6, 7, 8, 9].map((g) => ({
  id: 's' + g,
  code: 'T' + g + '-01',
  class_id: null,
  active: true,
}));

describe('math dashboard', () => {
  it('covers all grades and identifies test codes without hiding real students', () => {
    expect(students.map((s) => gradeOf(s.code))).toEqual([6, 7, 8, 9]);
    expect(gradeOf('KHOA')).toBe(7);
    expect(testCode('T6-99')).toBe(true);
    expect(testCode('TEST-6')).toBe(true);
    expect(testCode('T9-01')).toBe(false);
  });
  it('counts first answers, not retries, summary lines or blocked steps', () => {
    const a = answerStats([
      event(1, 's7', { id: 'one', f: true, ok: false }),
      event(2, 's7', { id: 'one', f: false, ok: true }),
      event(3, 's7', { id: 'summary', a: 'kết thúc' }),
      event(4, 's7', { blocked: true }),
      event(5, 's7', { id: 'two', first: false, ok: true }, 't6_log'),
      event(6, 's7', { id: 'three', try: 1, ok: true }, 't9_log'),
      event(7, 's7', { id: 'three', try: 2, ok: true }, 't9_log'),
    ]);
    expect(a).toMatchObject({ n: 3, right: 1, accuracy: 33.3, attempts: 5 });
  });
  it('keeps separate parts of one question and separate sessions', () => {
    const a = answerStats([
      event(1, 's8', { id: 'same', y: 0 }, 't8_log'),
      event(2, 's8', { id: 'same', y: 1 }, 't8_log'),
      { ...event(3, 's8', { id: 'same', y: 0 }, 't8_log'), sid: 's2' },
    ]);
    expect(a.n).toBe(3);
  });
  it('uses null rather than 0% for missing evidence', () => {
    const data = buildMathDashboard(students, [], [], NOW, 7);
    expect(data.students).toHaveLength(4);
    expect(data.students.every((s) => s.accuracy === null && s.delta === null && !s.recent)).toBe(true);
  });
  it('weights accuracy by question counts and does not count a summary twice', () => {
    const rows = [
      event(1, 's6', { ok: false }, 't6_log'),
      event(2, 's6', {}, 't6_log'),
      event(3, 's7'),
      event(4, 's7', { a: 'kết thúc' }),
    ];
    const d = buildMathDashboard(students, [], rows, NOW, 7);
    expect(d.students[0]).toMatchObject({ n: 2, right: 1, accuracy: 50 });
    expect(d.students[1]).toMatchObject({ n: 1, right: 1, accuracy: 100 });
    expect(d.students.reduce((a, s) => a + s.n, 0)).toBe(3);
  });
  it('uses Vietnam calendar days and requires enough evidence for a trend', () => {
    const midnight = Date.parse('2026-12-17T00:00:00+07:00');
    const rows = Array.from({ length: 5 }, (_, i) =>
      event(i, 's6', { ok: true }, 't6_log', midnight + 1000 + i),
    );
    rows.push(
      ...Array.from({ length: 5 }, (_, i) =>
        event(i + 10, 's6', { ok: false }, 't6_log', midnight - 1000 - i),
      ),
    );
    const s = buildMathDashboard(students, [], rows, NOW, 1).students[0]!;
    expect(s.n).toBe(5);
    expect(s.previous.n).toBe(5);
    expect(s.delta).toBe(100);
    expect(s.daily[0]?.day).toBe('2026-12-17');
  });
  it('flags a weak skill only after 3 questions and ignores future/admin activity', () => {
    const rows = [
      event(1, 's9', { sk: 'A', ok: false }, 't9_log'),
      event(2, 's9', { sk: 'A', ok: false }, 't9_log'),
      event(3, 's9', { sk: 'A' }, 't9_log'),
      event(4, 's9', { sk: 'B', ok: false }, 't9_log'),
      event(5, 's9', {}, 'admin_spins'),
      event(6, 's9', {}, 't9_log', NOW + 86400_000),
    ];
    const s = buildMathDashboard(students, [], rows, NOW, 7).students[3]!;
    expect(s.weak.map((x) => x.id)).toEqual(['A']);
    expect(s.n).toBe(4);
    expect(s.recent).toBe(true);
  });
  it('normalizes distinct grade 7, 6 and 8 knowledge formats', () => {
    expect(
      knowledgeOf(
        {
          learn: { sk: { A: { mastered: 123 }, B: { pending: '2026-12-16' } } },
          diag: { done: true },
          logs: [
            { m: 'diag', d: 'RT_INT', ok: false },
            { m: 'diag', d: 'RT_INT', ok: false },
          ],
        },
        7,
      ),
    ).toMatchObject({ mastered: ['A'], pending: ['B'], needs: ['RT_INT'], diagnosticDone: true });
    expect(
      knowledgeOf(
        {
          diag: {
            done: true,
            plan: [
              { t: 'kc', k: 'N1', st: 'no' },
              { t: 'kc', k: 'N1', att: 1, st: 'ok' },
            ],
          },
        },
        6,
      ).uncertain,
    ).toEqual(['N1']);
    expect(
      knowledgeOf({ d8: { A: { node: { D1: { st: 'hong' }, D2: { st: 'chan' }, D3: { st: 'qua' } } } } }, 8),
    ).toMatchObject({ needs: ['D1'], passed: ['D3'], mastered: [] });
  });
  it('does not return raw responses or snapshots in the feed', () => {
    const d = buildMathDashboard(
      students,
      [{ student_id: 's6', updated_at: '2026-12-17', state: { private: 'do not expose' } }],
      [event(1, 's6', { a: 'private answer', token: 'private-token', sk: 'N1' }, 't6_log')],
      NOW,
      7,
    );
    const rendered = JSON.stringify(d);
    expect(rendered).not.toContain('private answer');
    expect(rendered).not.toContain('private-token');
    expect(rendered).not.toContain('do not expose');
  });
});
