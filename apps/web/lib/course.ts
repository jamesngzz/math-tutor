import { SESSION_COOKIE } from './session';

/**
 * Toán 9 dùng chung database với Toán 7 (chị chốt 11/12) nhưng tách hẳn về đăng nhập:
 * - học sinh lớp 9 có mã bắt đầu bằng "T9-" (chị tạo ở /chi như mọi mã khác);
 * - phiên lớp 9 nằm ở cookie riêng `t9sid`, chỉ các API /api/t9/* đọc cookie này;
 * - web Toán 7 không nhận mã T9-, web Toán 9 chỉ nhận mã T9-.
 * Nhờ vậy em lớp 7 không bao giờ thấy web lớp 9 và ngược lại, dù cùng tên miền.
 */
export const T9_COOKIE = 't9sid';
export type Course = 't7' | 't9';
export const isT9Code = (code: string) => /^T9-/i.test(code);
export const courseOf = (code: string): Course => (isT9Code(code) ? 't9' : 't7');
export const cookieOf = (c: Course) => (c === 't9' ? T9_COOKIE : SESSION_COOKIE);
