// Trang /toan9/chan-doan: bài chẩn đoán chạy độc lập, không đăng nhập, lưu trong trình duyệt.
import { diagMount } from './diag.js';

const KEY = 't9diag';
const V = 't9-diag-2026-12-10b';
diagMount({
  load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      return s && s.v === V ? s : null;
    } catch {
      return null;
    }
  },
  save(S) {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch {
      // trình duyệt chặn lưu: vẫn làm bài được, chỉ không nhớ tiến độ
    }
  },
});
