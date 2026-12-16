import { SESSION_COOKIE } from './session';

/**
 * Toán 9 và Toán 6 dùng chung database với Toán 7 (chị chốt 11/12, 16/12) nhưng tách hẳn về đăng nhập:
 * - học sinh lớp 9 có mã bắt đầu bằng "T9-", lớp 6 bằng "T6-" (chị tạo ở /chi như mọi mã khác);
 * - phiên lớp 9 nằm ở cookie riêng `t9sid` (chỉ /api/t9/* đọc), lớp 6 ở `t6sid` (chỉ /api/t6/* đọc);
 * - web Toán 7 không nhận mã T9-/T6-, web Toán 9 chỉ nhận T9-, web Toán 6 chỉ nhận T6-.
 * Nhờ vậy em lớp này không bao giờ thấy web lớp khác, dù cùng tên miền.
 */
export const T9_COOKIE = 't9sid';
export const T6_COOKIE = 't6sid';
export type Course = 't7' | 't9' | 't6';
export const isT9Code = (code: string) => /^T9-/i.test(code);
export const isT6Code = (code: string) => /^T6-/i.test(code);
export const courseOf = (code: string): Course => (isT9Code(code) ? 't9' : isT6Code(code) ? 't6' : 't7');
export const cookieOf = (c: Course) => (c === 't9' ? T9_COOKIE : c === 't6' ? T6_COOKIE : SESSION_COOKIE);
/** Trang của từng lớp (link riêng /s/<token> chuyển tới đây). */
export const homeOf = (c: Course) => (c === 't9' ? '/toan9' : c === 't6' ? '/toan6' : '/');
