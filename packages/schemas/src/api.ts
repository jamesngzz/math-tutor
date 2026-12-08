import { z } from 'zod';

export const StudentCode = z
  .string()
  .regex(/^[A-Za-z0-9_-]{2,20}$/, 'Mã chỉ gồm chữ không dấu, số, - và _, 2–20 ký tự');

/** baseRev = phiên bản máy chủ mà máy này đã đồng bộ tới. Lệch thì máy chủ từ chối (409) và gửi bản mới. */
export const StatePut = z.object({
  state: z.record(z.string(), z.unknown()),
  baseRev: z.number().int().nonnegative().optional(),
});

export const CreateStudent = z.object({ code: StudentCode });
export const PatchStudent = z.object({ active: z.boolean() });

/** Mã phần bài về nhà như legacy (&bt=EQ,GUIDE). */
export const HW_SETS = ['KC', 'EQ', 'TK', 'HINH', 'GUIDE'] as const;

export type ApiError = { error: { code: string; message: string } };

export const Login = z.object({
  code: StudentCode,
  password: z.string().min(1).max(64),
});

/** Để trống = máy sinh 6 số. */
export const SetPassword = z.object({
  password: z.string().min(4, 'Mật khẩu ít nhất 4 ký tự').max(64).optional(),
});

export const GrantSpins = z.object({
  n: z.number().int().min(1, 'Ít nhất 1 lượt').max(100, 'Tối đa 100 lượt mỗi lần'),
  reason: z.string().trim().min(1, 'Ghi lý do thưởng').max(120),
});

export const GrantAck = z.object({ ids: z.array(z.uuid()).min(1).max(50) });
