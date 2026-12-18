import { baseKind, computeTracking, isSummaryLog, vnDay, type RawEvent } from './tracking';

type Obj = Record<string, unknown>;
export const object = (v: unknown): Obj =>
  v !== null && typeof v === 'object' && !Array.isArray(v) ? (v as Obj) : {};
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const text = (v: unknown): string => (typeof v === 'string' ? v : '');
const number = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, v) : 0);
export const gradeOf = (code: string) => Number(/^T([689])-/.exec(code.toUpperCase())?.[1] ?? 7);
export const testCode = (code: string) => /^(TEST|E2E)|(?:^|[-_])(?:TEST|99)(?:[-_]|$)/i.test(code);
export const percent = (right: number, n: number) => (n ? Math.round((1000 * right) / n) / 10 : null);
export type DashboardStudent = { id: string; code: string; class_id: string | null; active: boolean };
export type DashboardEvent = RawEvent & { studentId: string; id: number };
export type DashboardSnapshot = { student_id: string; state: unknown; updated_at: string };

/** Counts each question/step once per session and mode. Summary rows and blocked steps are not answers.
 * `first` on the newer clients is first-attempt CORRECT, while legacy `f` means this IS a first attempt. */
export function answerStats(events: RawEvent[]) {
  const questions = new Map<string, { right: boolean; skill: string; at: number }>();
  let attempts = 0;
  for (const e of [...events].sort((a, b) => a.t - b.t)) {
    const p = e.p;
    if (baseKind(e.kind) !== 'log' || isSummaryLog(p) || p.blocked === true) continue;
    attempts++;
    const id = text(p.id);
    if (!id || (typeof p.try === 'number' && p.try > 1) || p.f === false) continue;
    const mode = text(p.src) || text(p.m) || text(p.p) || 'unknown';
    const key = JSON.stringify([e.sid, mode, id, p.y ?? null]);
    if (questions.has(key)) continue;
    const skill =
      text(p.node) ||
      text(p.skill) ||
      text(p.sk) ||
      text(p.k) ||
      text(p.d) ||
      text(p.part) ||
      text(p.p) ||
      'Chưa gắn mảng';
    questions.set(key, {
      right: typeof p.first === 'boolean' ? p.first : p.ok === true && p.skip !== true,
      skill,
      at: e.t,
    });
  }
  const bySkill = new Map<string, { id: string; n: number; right: number; last: number }>();
  for (const q of questions.values()) {
    const s = bySkill.get(q.skill) ?? { id: q.skill, n: 0, right: 0, last: 0 };
    s.n++;
    s.right += Number(q.right);
    s.last = Math.max(s.last, q.at);
    bySkill.set(q.skill, s);
  }
  const right = [...questions.values()].filter((q) => q.right).length;
  return {
    attempts,
    n: questions.size,
    right,
    accuracy: percent(right, questions.size),
    skills: [...bySkill.values()].map((s) => ({ ...s, accuracy: percent(s.right, s.n) })),
  };
}

export function knowledgeOf(raw: unknown, grade: number) {
  const s = object(raw),
    learn = object(object(s.learn).sk),
    diag = object(s.diag),
    d8 = object(s.d8);
  const mastered: string[] = [],
    pending: string[] = [],
    low: string[] = [];
  for (const [id, value] of Object.entries(learn)) {
    const v = object(value);
    if (v.mast || v.mastered) mastered.push(id);
    else if (v.pend || v.pending) pending.push(id);
    else if (number(v.n) >= 3 && typeof v.p === 'number' && v.p < 0.55) low.push(id);
  }
  const needs = new Set<string>(),
    uncertain = new Set<string>(),
    passed = new Set<string>();
  if (grade === 8) {
    const nodes = object(object(d8.A).node);
    for (const [id, value] of Object.entries(nodes)) {
      const st = object(value).st;
      if (st === 'hong') needs.add(id);
      else if (st === 'chua-chac') uncertain.add(id);
      else if (st === 'qua') passed.add(id);
    }
  } else if (grade === 6) {
    for (const u of list(diag.plan)
      .map(object)
      .filter((u) => u.t === 'kc' && !u.att && u.st)) {
      const id = text(u.k);
      if (!id) continue;
      const retry = list(diag.plan)
        .map(object)
        .find((v) => v.t === 'kc' && v.k === id && v.att);
      if (u.st === 'ok') passed.add(id);
      else if (u.st === 'no' && retry?.st === 'no') needs.add(id);
      else if (u.st === 'no' && retry?.st === 'ok') uncertain.add(id);
    }
  } else if (grade === 9 || grade === 7) {
    const rows =
      grade === 9
        ? list(diag.logs)
            .map(object)
            .filter((v) => v.p === 'kc' && !v.skip)
        : list(s.logs)
            .map(object)
            .filter((v) => v.m === 'diag' && !['EQ', 'TK', 'HINH', 'GUIDE', 'DE'].includes(text(v.d)));
    const key = grade === 9 ? 'k' : 'd';
    for (const id of new Set(rows.map((v) => text(v[key])).filter(Boolean))) {
      const qs = rows.filter((v) => v[key] === id);
      if (qs[0]?.ok) passed.add(id);
      else if (qs.length >= 2 && qs[1]?.ok) uncertain.add(id);
      else if (qs.length >= 2) needs.add(id);
    }
  }
  // A diagnosed gap remains historical evidence; a newer mastery result removes it from current needs.
  mastered.forEach((id) => {
    needs.delete(id);
    uncertain.delete(id);
  });
  return {
    mastered,
    pending,
    low,
    needs: [...needs],
    uncertain: [...uncertain],
    passed: [...passed],
    diagnosticDone: grade === 8 ? d8.done === true : diag.done === true,
    diagnosticPosition: grade === 8 ? list(object(d8.A).log).length : number(diag.pos ?? diag.u),
    stateKnown: Object.keys(s).length > 0,
  };
}

export function buildMathDashboard(
  students: DashboardStudent[],
  snapshots: DashboardSnapshot[],
  rows: DashboardEvent[],
  now: number,
  days: number,
) {
  const today = vnDay(now),
    todayStart = Date.parse(today + 'T00:00:00+07:00');
  const since = todayStart - (days - 1) * 86400_000;
  const snaps = new Map(snapshots.map((s) => [s.student_id, s]));
  const byStudent = new Map<string, DashboardEvent[]>();
  for (const e of rows) {
    if (!Number.isFinite(e.t) || e.t > now + 60_000 || e.kind.startsWith('admin_')) continue;
    const group = byStudent.get(e.studentId) ?? [];
    group.push(e);
    byStudent.set(e.studentId, group);
  }
  const result = students.map((student) => {
    const ev = (byStudent.get(student.id) ?? []).sort((a, b) => a.t - b.t);
    const current = ev.filter((e) => e.t >= since && e.t <= now),
      previous = ev.filter((e) => e.t >= since - days * 86400_000 && e.t < since);
    const stat = answerStats(current),
      before = answerStats(previous),
      tracking = computeTracking(current);
    const sn = snaps.get(student.id),
      grade = gradeOf(student.code),
      knowledge = knowledgeOf(sn?.state, grade);
    const last = ev.length ? ev[ev.length - 1]!.t : null;
    const weak = stat.skills
      .filter((s) => s.n >= 3 && s.accuracy !== null && s.accuracy < 70)
      .sort((a, b) => a.accuracy! - b.accuracy!);
    const stuck = current.filter((e) =>
      ['stuck', 'learn_idk', 'idk', 'learn_idle'].includes(baseKind(e.kind)),
    ).length;
    const reasons = [] as string[];
    if (stuck) reasons.push(`${stuck} lần báo khó / chưa hiểu`);
    if (knowledge.needs.length) reasons.push(`${knowledge.needs.length} mảng cần ôn theo bài dò`);
    if (weak.length) reasons.push(`${weak.length} mảng đúng lần đầu dưới 70% (từ 3 câu)`);
    if (student.active && (last === null || now - last > 3 * 86400_000))
      reasons.push(last === null ? 'Chưa có hoạt động trong dữ liệu đã tải' : 'Hơn 3 ngày chưa có hoạt động');
    return {
      ...student,
      grade,
      test: testCode(student.code),
      lastAt: last,
      recent: student.active && last !== null && now - last <= 180_000,
      updatedAt: sn?.updated_at ?? null,
      ...stat,
      previous: { n: before.n, right: before.right, accuracy: before.accuracy },
      delta: stat.n >= 5 && before.n >= 5 ? Math.round((stat.accuracy! - before.accuracy!) * 10) / 10 : null,
      activeMs: tracking.totals.activeMs,
      sessions: tracking.totals.sessions,
      tabLeaves: tracking.totals.tabLeaves,
      daily: Array.from({ length: days }, (_, i) => {
        const day = vnDay(since + i * 86400_000),
          a = answerStats(current.filter((e) => vnDay(e.t) === day));
        return { day, n: a.n, right: a.right, accuracy: a.accuracy };
      }),
      knowledge,
      weak,
      reasons,
      priority: reasons.length,
    };
  });
  const feed = rows
    .filter(
      (e) =>
        ['log', 'diag_done', 'stuck', 'mastered', 'idk', 'learn_idk'].includes(baseKind(e.kind)) &&
        e.t >= since &&
        e.t <= now,
    )
    .sort((a, b) => b.id - a.id)
    .slice(0, 200)
    .map((e) => ({
      id: e.id,
      studentId: e.studentId,
      kind: e.kind,
      at: e.t,
      skill: text(e.p.node) || text(e.p.skill) || text(e.p.sk) || text(e.p.k) || text(e.p.d),
      correct: e.p.ok === true,
    }));
  return {
    generatedAt: new Date(now).toISOString(),
    today,
    days,
    since: new Date(since).toISOString(),
    students: result,
    feed,
  };
}
