import 'server-only';
import { randomUUID } from 'node:crypto';
import { db } from './db';

/** Ghi thao tác của giáo viên vào events (kind admin_*), để xem lại được ai làm gì lúc nào. */
export async function adminEvent(
  studentId: string,
  kind: `admin_${string}`,
  teacherId: string,
  extra: object = {},
) {
  await db()
    .from('events')
    .insert({
      student_id: studentId,
      cid: `admin-${randomUUID()}`,
      kind,
      payload: { by: teacherId, ...extra },
    });
}
