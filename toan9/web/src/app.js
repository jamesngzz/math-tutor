// Trang /toan9/chan-doan: bài chẩn đoán chạy độc lập, không đăng nhập, lưu trong trình duyệt.
import { diagMount } from './diag.js';

// Khung trang đơn giản: thanh trên chỉ có tên web (không tab, không link), chân trang gọn.
const hdr = document.createElement('header');
hdr.className = 'hdr';
hdr.innerHTML = `<div class="in"><span class="brand"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect width="26" height="26" rx="7" fill="#f2a900"/><path d="M4.5 14h3l3 6.5 5-15h6" fill="none" stroke="#0c2a1b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Toán 9<span class="full"> · Bài chẩn đoán học kỳ I</span></span></span><span class="who">Bài làm lưu trên máy này</span></div>`;
document.body.insertBefore(hdr, document.getElementById('app'));
const ftr = document.createElement('footer');
ftr.className = 'ftr';
ftr.innerHTML = '<div class="in"><span>Toán 9 · Bài chẩn đoán học kỳ I · sách Kết nối tri thức</span></div>';
document.getElementById('app').insertAdjacentElement('afterend', ftr);

const KEY = 't9diag';
// Không lọc theo phiên bản ở đây: diag.js tự xử lý (bài dở của bản cũ thì làm bài mới, bài đã xong vẫn xem lại được).
// Lỗi 15/12: trước đây so với một mã phiên bản cũ ('…12-10b') trong khi diag.js lưu '…12-14b', nên tải lại trang là mất bài.
diagMount({
  load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      return s && s.plan ? s : null;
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
