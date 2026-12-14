// Dẫn từng bước sau khi em sai một câu tự luyện hai lần (giống "tìm x từng bước" của Toán 7).
// Mỗi bước em tự gõ kết quả trung gian: đúng → sang bước sau; sai lần 1 → gợi ý (D-014: không cho đáp án);
// sai lần 2 → hiện kết quả của bước đó rồi đi tiếp. Bước cuối là chính câu hỏi, nên đáp số chỉ lộ khi em đi hết bước.
// Dữ liệu bước nằm ở q.steps (skills.js). Ô nhập và cách chấm dùng lại của bài chẩn đoán (diag.js).
import { yInputHTML, yReader, gradeY, esc } from './diag.js';

const MSG = {
  expr: 'Em gõ biểu thức theo x, ví dụ (2√x − 1)/(√x + 3).',
  ans: 'Em chưa nhập, hoặc nhập chưa đúng dạng. Có thể gõ: một số (−3, 2/5, 1,5, 4√3), nhiều số cách nhau bởi dấu ;, một bất đẳng thức (x > 2), một cặp số (1; 2).',
  choice: 'Em chọn một đáp án nhé.',
};
// Kết quả của bước để hiện khi em sai hai lần (show viết như em gõ; pre/unit chỉ để đọc cho rõ)
export const stepShown = (st) => `${st.pre || ''}${st.show}${st.unit ? ' ' + st.unit : ''}`;

export function runSteps(root, q, { ev = () => {}, onDone = () => {} } = {}) {
  const S = q.steps || [];
  const res = [];
  root.innerHTML = `<div class="small mut">Mình làm lại từng bước nhỏ nhé. Mỗi bước em làm ra nháp rồi gõ kết quả.</div><div class="stps"></div>`;
  const list = root.querySelector('.stps');
  const step = (i) => {
    if (i >= S.length) return onDone({ steps: res });
    const st = S[i];
    let tries = 0,
      done = false;
    const es = [];
    list.insertAdjacentHTML(
      'beforeend',
      `<div class="stp cur"><div class="ask"><b>Bước ${i + 1}/${S.length}.</b> ${st.ask}</div><div class="sin">${yInputHTML(st)}</div><div class="small sfb"></div><div class="row sact"><button class="btn pri" type="button">Trả lời</button></div></div>`,
    );
    const el = list.lastElementChild;
    const box = el.querySelector('.sin'),
      fb = el.querySelector('.sfb'),
      act = el.querySelector('.sact');
    const read = yReader(box, st);
    const close = (ok) => {
      done = true;
      box.querySelectorAll('input, button').forEach((z) => (z.disabled = true));
      el.classList.remove('cur');
      el.classList.add(ok ? 'ok' : 'no');
      res.push({ ok, tries });
      ev('step', { i, n: S.length, ok, tries, e: es });
    };
    const go = () => {
      if (done) return;
      const a = read();
      const g = gradeY(st, a);
      if (!g) {
        fb.innerHTML = `<span class="warn">${MSG[st.kind] || 'Em nhập số, ví dụ 12 hoặc 12,5.'}</span>`;
        return;
      }
      tries++;
      if (g.ok) {
        fb.innerHTML = '<span class="okb">✓ Đúng.</span>';
        act.remove();
        close(true);
        return step(i + 1);
      }
      es.push(...g.e);
      if (tries === 1) {
        // D-014: lần sai đầu chỉ gợi ý, không cho kết quả
        fb.innerHTML = `<div class="hint"><b>Chưa đúng, em xem lại nhé.</b>${st.hint ? ' Gợi ý: ' + st.hint : ''}</div>`;
        return;
      }
      fb.innerHTML = `<div class="nob"><b>Chưa đúng.</b>${g.note ? ' ' + esc(g.note) + '.' : ''} Kết quả bước này: <b>${esc(stepShown(st))}</b></div>`;
      close(false);
      act.innerHTML = `<button class="btn pri" type="button">${i + 1 < S.length ? 'Sang bước tiếp' : 'Xem lời giải'}</button>`;
      act.querySelector('button').onclick = () => {
        act.remove();
        step(i + 1);
      };
    };
    act.querySelector('button').onclick = go;
    box.querySelectorAll('input').forEach(
      (z) =>
        (z.onkeydown = (e) => {
          if (e.key === 'Enter') go(); // không trả về false: trả false là huỷ phím
        }),
    );
    const first = box.querySelector('input');
    if (first && first.focus) first.focus();
  };
  step(0);
}
