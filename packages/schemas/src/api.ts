import { z } from 'zod';

export const StudentCode = z
  .string()
  .regex(/^[A-Za-z0-9_-]{2,20}$/, 'Mã chỉ gồm chữ không dấu, số, - và _, 2–20 ký tự');

export const StatePut = z.object({
  state: z.record(z.string(), z.unknown()),
});

export const CreateStudent = z.object({ code: StudentCode });
export const PatchStudent = z.object({ active: z.boolean() });

/** Mã phần bài về nhà như legacy (&bt=EQ,GUIDE). */
export const HW_SETS = ['KC', 'EQ', 'TK', 'HINH', 'GUIDE'] as const;

export type ApiError = { error: { code: string; message: string } };
