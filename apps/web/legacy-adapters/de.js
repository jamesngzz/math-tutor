// ================= Làm đề: 15 đề ôn HKI (đề cương của lớp) =================
// Mỗi ý trong đề chuyển sang đúng các dạng câu web đã có (ô số, tìm x từng bước, bảng thống kê, câu hình).
// Bài tính / bài nâng cao: em làm thẳng ra đáp án trước; chưa đúng ngay thì máy dẫn từng bước
// (vừa đo "tự làm được", vừa thấy vướng ở bước nào). Log ghi m:'de', d:'DE' hoặc 'EQ'/'HINH'.
// Đề 1 soạn tay ở đây; Đề 2–15 và bộ Nâng cao sinh từ docs/de-cuong/*.json (de-items.js, build_web_items.py).
// Bài cuối mỗi đề (câu nâng cao) không nằm trong đề: chị chốt 10/12 gom vào bộ "Nâng cao" riêng.

const DE_N=15;
const deFr=(n,d)=>fr(n,d);
const deMix=(w,n,d)=>mixed(w,new F(n,d));
const deSq=x=>`<span class="sq">√<span class="rad">${x}</span></span>`;
const deP=s=>{const f=parse(String(s));if(!f)throw new Error('đáp án hỏng: '+s);return f};
const deEq=(id,bai,y,L,R,rshow)=>{let V=R.slice();for(let i=L.length-1;i>=0;i--)V=undo(L[i],V);return {k:'eq',id,bai,y,L,R,ans:V,rshow}};
const DE_TK1_INTRO='Biểu đồ hình quạt tròn ở hình bên biểu diễn kết quả thống kê (tính theo tỉ số phần trăm) chọn môn thể thao yêu thích trong bốn môn: Cầu lông, Bơi, Cờ vua, Nhảy dây của học sinh ở trường A. Mỗi học sinh chỉ được chọn một môn thể thao khi được hỏi ý kiến.';
const DE_TK1={t:'môn thể thao yêu thích',h:'Môn thể thao',c:['Cầu lông','Bơi','Cờ vua','Nhảy dây'],u:'học sinh'};
const DE_TK1_V=[25,12.5,12.5,50];

const DE1_6=
  {k:'num',id:'DE1-6',bai:6,y:'',q:'Tìm x biết |x + 1| + |x + 2| + |x + 3| = 4x.',ans:'6',
   hint:'Vế trái là tổng các giá trị tuyệt đối: nó luôn mang dấu gì? Từ đó suy ra x.',sol:'Vế trái ≥ 0 nên 4x ≥ 0, tức x ≥ 0. Khi đó x + 1, x + 2, x + 3 đều dương: (x + 1) + (x + 2) + (x + 3) = 4x ⇒ 3x + 6 = 4x ⇒ x = 6 (thoả mãn).',
   steps:[{q:'Vế trái |x + 1| + |x + 2| + |x + 3| luôn ≥ 0, nên 4x ≥ 0. Vậy x ≥ ?',ans:'0'},
    {k:'mcq',q:'Với x ≥ 0, bỏ dấu giá trị tuyệt đối thì phương trình trở thành:',opts:[{t:'3x + 6 = 4x',ok:1},{t:'3x − 6 = 4x',err:'K'},{t:'−3x − 6 = 4x',err:'K'},{t:'x + 6 = 4x',err:'K'}],hint:'Với x ≥ 0 thì x + 1, x + 2, x + 3 đều dương.',sol:'(x + 1) + (x + 2) + (x + 3) = 3x + 6.'},
    {q:'3x + 6 = 4x. Vậy x = ?',ans:'6'}]};
let DE_SETS_C=null;
const deSetsGet=()=>DE_SETS_C||(DE_SETS_C=deBuild());
function deBuild(){const sets={
 1:{title:'Đề 1',items:[
  {k:'num',id:'DE1-1a',bai:1,y:'a',q:`${deFr(7,8)} − ${deMix(2,3,4)} = ?`,ans:'-15/8',
   hint:'Đổi hỗn số ra phân số trước, rồi quy đồng mẫu.',sol:`${deMix(2,3,4)} = ${deFr(11,4)} = ${deFr(22,8)}. Vậy ${deFr(7,8)} − ${deFr(22,8)} = −${deFr(15,8)}.`,
   steps:[{q:`Viết hỗn số ${deMix(2,3,4)} thành phân số.`,ans:'11/4'},{q:`${deFr(11,4)} = <b>?</b> (viết với mẫu 8)`,ans:'22/8',eq:true},{q:`${deFr(7,8)} − ${deFr(22,8)} = ?`,ans:'-15/8'}]},
  {k:'num',id:'DE1-1b',bai:1,y:'b',q:`4,33 − ${deFr(18,13)} − (−5,67) + ${deFr(5,13)} = ?`,ans:'9',
   hint:'Tính hợp lý: nhóm các số thập phân với nhau, các phân số cùng mẫu với nhau.',sol:`= [4,33 − (−5,67)] + [−${deFr(18,13)} + ${deFr(5,13)}] = 10 + (−1) = 9.`,
   steps:[{q:'4,33 − (−5,67) = ?',ans:'10'},{q:`−${deFr(18,13)} + ${deFr(5,13)} = ?`,ans:'-1'},{q:'10 + (−1) = ?',ans:'9'}]},
  {k:'num',id:'DE1-1c',bai:1,y:'c',q:`3 · (−${deFr(1,3)})<sup>2</sup> + ${deSq(64)} + 2 · |−${deFr(1,3)}| = ?`,ans:'9',
   hint:'Lũy thừa, căn, giá trị tuyệt đối trước; rồi nhân; cộng sau cùng.',sol:`= 3 · ${deFr(1,9)} + 8 + 2 · ${deFr(1,3)} = ${deFr(1,3)} + 8 + ${deFr(2,3)} = 9.`,
   steps:[{q:`(−${deFr(1,3)})<sup>2</sup> = ?`,ans:'1/9'},{q:`3 · ${deFr(1,9)} = ?`,ans:'1/3'},{q:`${deSq(64)} = ?`,ans:'8'},{q:`|−${deFr(1,3)}| = ?`,ans:'1/3'},{q:`2 · ${deFr(1,3)} = ?`,ans:'2/3'},{q:`${deFr(1,3)} + 8 + ${deFr(2,3)} = ?`,ans:'9'}]},
  {k:'num',id:'DE1-1d',bai:1,y:'d',q:`${deMix(16,1,7)} · (−${deFr(2,5)}) − ${deMix(14,1,7)} · (−${deFr(2,5)}) = ?`,ans:'-4/5',
   hint:'Hai tích có chung một thừa số: tính nhanh được.',sol:`= (−${deFr(2,5)}) · (${deMix(16,1,7)} − ${deMix(14,1,7)}) = (−${deFr(2,5)}) · 2 = −${deFr(4,5)}.`,
   steps:[{q:`Hai tích có chung thừa số (−${deFr(2,5)}). Tính ${deMix(16,1,7)} − ${deMix(14,1,7)} = ?`,ans:'2'},{q:`(−${deFr(2,5)}) · 2 = ?`,ans:'-4/5'}]},
  deEq('DE1-2a',2,'a',[{t:'add',c:[new F(3,2)]}],[F.of(2.5)],'2,5'),
  deEq('DE1-2b',2,'b',[{t:'mul',k:new F(3)},{t:'add',c:[new F(2,3)],pre:true}],[new F(5,9)]),
  deEq('DE1-2c',2,'c',[{t:'pow'},{t:'mul',k:new F(3)},{t:'add',c:[new F(-25,3)]}],[new F(0)]),
  deEq('DE1-2d',2,'d',[{t:'mul',k:F.of(0.3),dot:true},{t:'add',c:[new F(-1,3),F.of(-0.5)],decs:[false,true]}],[new F(1,2)]),
  {k:'table',id:'DE1-3a',bai:3,y:'a',q:'a) Lập bảng thống kê biểu diễn tỉ lệ học sinh yêu thích mỗi môn thể thao của trường A: chọn tên ô đầu dòng 1 và điền tỉ lệ.'},
  {k:'num',id:'DE1-3b',bai:3,y:'b',tk:true,q:'b) Biết tổng số học sinh của trường A là 1600 học sinh. Hỏi có bao nhiêu học sinh yêu thích môn cầu lông?',ans:'400',
   errs:[['1600','K','Không phải ai cũng chọn cầu lông: nhân với 25%, không phải 100%'],['40000','K','% nghĩa là chia 100: 25% = 25/100']],
   hint:'Số lượng = Tổng số × tỉ lệ.',sol:`Số học sinh thích cầu lông là: 1600 · 25% = 1600 · ${deFr(25,100)} = 400 (học sinh).`},
  {k:'mcq',id:'DE1-3b-tb',bai:3,y:'b',tk:true,q:'Câu b viết vào vở thế nào thì được <b>đủ điểm</b>?',opts:[
   {t:`Số học sinh thích cầu lông là: 1600 · 25% = 1600 · ${deFr(25,100)} = 400 (học sinh). Vậy có 400 học sinh thích cầu lông.`,ok:1},
   {t:'1600 · 25% = 400',err:'P'},{t:'Số học sinh thích cầu lông là: 1600 · 25 = 40000 (học sinh).',err:'K'},{t:'Có 400 học sinh thích cầu lông.',err:'P'}],
   hint:'Bài tự luận cần: câu mở đầu, phép tính, đơn vị, câu kết luận.',sol:'Đủ điểm phải có: câu mở đầu → phép tính có đổi % → đơn vị trong ngoặc → câu "Vậy …".'},
  {k:'geo',id:'GB-a',bai:4,y:'a'},{k:'geo',id:'GB-minh',bai:4,y:'a'},{k:'geo',id:'GB-lan',bai:4,y:'a'},
  {k:'geo',id:'GB-b1',bai:4,y:'b'},{k:'geo',id:'GB-b2',bai:4,y:'b'},
  {k:'geo',id:'GB-c1',bai:4,y:'c'},{k:'geo',id:'GB-c2',bai:4,y:'c'},
 ]},
};
 Object.entries(DE_GEN).forEach(([n,v])=>{sets[n]={title:v.title,items:v.items.map(deGenItem)}});
 sets.nc={title:'Câu nâng cao',items:[DE1_6].concat(DE_NC_GEN.map(deGenItem))};
 return sets}
const deBaiTitle={1:'Thực hiện phép tính',2:'Tìm x',3:'Thống kê',4:'Hình học',5:'Bài 5',6:'Bài 6'};

// ---- câu sinh từ docs/de-cuong/*.json (de-items.js) → đúng khuôn câu của Đề 1 ----
// Chữ trong đề viết kiểu vở (7/6, (−5)/4, 2 1/4): hiện lại thành phân số như các câu khác.
function deTx(s){let t=esc(String(s??''));
 t=t.replace(/(^|[^\d,])(\d+) (\d+)\/(\d+)/g,(m,a,w,n,d)=>a+w+fr(n,d));
 t=t.replace(/\(([−-]\d+(?:,\d+)?)\)\/(\d+)/g,(m,n,d)=>'−'+fr(n.replace(/[−-]/,''),d));
 t=t.replace(/(\d+(?:,\d+)?)\/(\d+)/g,(m,n,d)=>fr(n,d));
 t=t.replace(/(\d+)\^\(([^)]*)\)/g,(m,b,e)=>`${b}<sup>${e}</sup>`);
 return t}
function dePie(p){if(!p)return '';if(p.c.length===4)return pieSVG({c:p.c},p.v,p.h);
 const S=200,cx=100,cy=100,r=92,fills=['#d9eceb','#9fc9c6','#5a9e9a','#ffffff','#c7dff0','#e9e3c9'];let a0=-90,o=`<svg viewBox="0 0 ${S} ${S}" width="230" height="230" role="img" aria-label="Biểu đồ hình quạt tròn">`;
 p.v.forEach((x,i)=>{const a1=a0+x*3.6,rad=t=>t*Math.PI/180,x0=cx+r*Math.cos(rad(a0)),y0=cy+r*Math.sin(rad(a0)),x1=cx+r*Math.cos(rad(a1)),y1=cy+r*Math.sin(rad(a1));
  o+=`<path d="M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${x>50?1:0} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${fills[i%fills.length]}" stroke="#1b2b3a" stroke-width="1.3"/>`;
  const am=rad((a0+a1)/2),tx=cx+r*.62*Math.cos(am),ty=cy+r*.62*Math.sin(am);
  o+=`<text x="${tx.toFixed(1)}" y="${(ty-2).toFixed(1)}" font-size="10" text-anchor="middle" fill="#1b2b3a" font-weight="600">${esc(p.c[i])}</text><text x="${tx.toFixed(1)}" y="${(ty+10).toFixed(1)}" font-size="10" text-anchor="middle" fill="#1b2b3a">${i===p.h?'?':ds(x)+'%'}</text>`;a0=a1});
 return o+'</svg>'}
function deCtx(x){const parts=[];if(x.stem&&x.stem!==x.q)parts.push(deTx(x.stem));if(x.pie)parts.push((x.pie.t?`<p class="small"><b>${esc(x.pie.t)}</b></p>`:'')+dePie(x.pie));if(x.line)parts.push(deLine(x.line));return parts.join('')}
function deGenItem(x){const it=Object.assign({},x,{bai:+String(x.bai).replace(/\D.*/,'')||x.bai});
 if(x.k==='num'){it.q=deTx(x.q);it.ctx=deCtx(x);it.sol=deTx(x.sol);it.hint=x.hint||'Đọc lại đề, làm cẩn thận từng phép tính.';if(x.steps)it.steps=x.steps.map(s=>({q:deTx(s.q),ans:s.ans}))}
 if(x.k==='mcq'){it.q=deTx(x.q);it.ctx=deCtx(x);it.sol=deTx(x.sol);it.opts=x.opts.map(o=>({t:esc(o.t),ok:o.ok?1:0,err:o.ok?undefined:'K'}))}
 if(x.k==='eq'){const lay=l=>{const o=Object.assign({},l);if(l.c)o.c=l.c.map(deP);if(l.k)o.k=deP(l.k);if(l.b)o.b=+l.b;return o};if(x.pre)it.pre=x.pre;it.L=x.L.map(lay);it.R=x.R.map(deP);let V=it.R.slice();for(let i=it.L.length-1;i>=0;i--)V=undo(it.L[i],V);it.ans=V;it.lshow=deTx(x.lshow);it.rshow=deTx(x.rshow)}
 if(['paper','table','pick','tbl','multi'].includes(x.k)){it.q=deTx(x.q);it.sol=deTx(x.sol);it.ctx=deCtx(x)}
 if(x.k==='multi')it.opts=x.opts.map(o=>({t:esc(o.t),ok:o.ok?1:0,err:o.ok?'L':undefined}));
 return it}

function deState(n){S.de=S.de||{};return S.de[n]||(S.de[n]={pos:0,res:{},queue:null,started:Date.now(),finished:null})}
const deWeb=it=>it.k!=='paper';
// Không lặp câu: câu đã làm ở đề khác (đề sau chép lại đề trước) hoặc câu hình đã làm trong bài kiểm tra
// thì lấy lại kết quả cũ, không hỏi lại.
function dePrev(it){
 if(it.same){for(const D of Object.values(S.de||{})){const r=D&&D.res&&D.res[it.same];if(r&&!r.paper)return Object.assign({},r,{prev:'đề trước'})}}
 if(it.k==='geo'){const l=(S.logs||[]).find(x=>x.id===it.id&&x.d==='HINH');if(l)return {ok:!!l.ok,first:!!(l.f&&l.ok),err:l.e||[],prev:'bài kiểm tra'}}
 return null}
const DE_ORDER=()=>{const s=deSetsGet();return Object.keys(s).filter(k=>k!=='nc').map(Number).sort((a,b)=>a-b)};
function deMenu(){setProg(null);CURDIAG=false;CURPRAC=false;ev('view',{s:'de_menu'});
 const sets=deSetsGet(),isNew=S.deSeen!==DE_CONTENT_V;
 const tile=(key,set)=>{const D=(S.de||{})[key];const web=set.items.filter(deWeb),N=web.length,P=set.items.length-N;
  const res=D?D.res:{},done=set.items.filter(it=>res[it.id]).length,okf=web.filter(it=>(res[it.id]||{}).first).length;
  const badge=!D&&isNew&&key!=1?' <span class="small" style="background:#f2a900;color:#1b2b3a;border-radius:6px;padding:0 6px;font-weight:700">Mới</span>':'';
  return `<button class="tile opt" data-de="${key}" style="text-align:left"><span><b>${esc(set.title)}</b>${badge}<br><span class="small">${D&&D.finished?`Đã xong · đúng ngay ${okf}/${N}`:done?`Đang làm ${done}/${set.items.length}`:`${N} câu trên web${P?` · ${P} làm vào vở`:''}`}</span></span></button>`};
 const rows=[];for(let n=1;n<=DE_N;n++){const set=sets[n];if(!set){rows.push(`<div class="tile" style="opacity:.55"><b>Đề ${n}</b><br><span class="small mut">Sắp có</span></div>`);continue}rows.push(tile(n,set))}
 app.innerHTML=`<h1>Làm đề ôn thi học kỳ I</h1><div class="card">${isNew?'<p><b>Mới:</b> đã có đủ 15 đề trong đề cương, và bộ <b>câu nâng cao</b> riêng. Bài em đã làm vẫn giữ nguyên.</p>':''}<p>15 đề trong đề cương của lớp. Mỗi câu làm trên web như bài kiểm tra: gõ số, tìm x từng bước, lập bảng, chọn đáp án.</p><p class="small mut">Bài tính: em làm thẳng ra đáp án. Chưa đúng ngay thì máy dẫn em làm từng bước. Câu nào web chưa làm được (phần lớn là bài hình) thì em làm vào vở, xem lời giải rồi tự chấm. Câu em đã làm ở đề trước thì không phải làm lại.</p><div class="dash" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${rows.join('')}</div>
 <p style="margin:14px 0 6px"><b>Câu nâng cao</b> <span class="small mut">(bài cuối mỗi đề, 0,5 điểm: làm riêng khi đã chắc các bài trên)</span></p><div class="dash" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${tile('nc',sets.nc)}</div></div><button class="btn" id="h">Về trang chính</button>`;
 if(isNew){S.deSeen=DE_CONTENT_V;save()}
 $('h').onclick=home;app.querySelectorAll('[data-de]').forEach(b=>b.onclick=()=>deOpen(b.dataset.de==='nc'?'nc':+b.dataset.de))}
function deOpen(n){const D=deState(n);
 if(D.finished&&!D.queue)return deResult(n);
 ev('de_start',{de:n,pos:D.pos,queue:D.queue?D.queue.length:0});deStep(n)}
function deStep(n){const set=deSetsGet()[n],D=deState(n),items=set.items;
 let it;if(D.queue){if(!D.queue.length){D.queue=null;save();return deResult(n)}it=items.find(x=>x.id===D.queue[0])}
 else{if(D.pos>=items.length){if(!D.finished){D.finished=Date.now();save();ev('de_done',{de:n});if(n!=='nc')award(2,'Xong '+set.title)}return deResult(n)}it=items[D.pos]}
 const adv=r=>{D.res[it.id]=Object.assign({t:Date.now(),retry:!!D.queue},r);if(D.queue)D.queue.shift();else D.pos++;save();deStep(n)};
 if(!D.queue){const p=dePrev(it);if(p){ev('de_skip_prev',{de:n,id:it.id,from:p.prev});return adv(p)}}
 const k=D.queue?`làm lại ${items.length-D.queue.length+1}`:`${D.pos+1}/${items.length}`;
 const title=`${set.title} · Bài ${it.bai}${it.y?' '+it.y:''} · ${n==='nc'?'Nâng cao':deBaiTitle[it.bai]||''} · ${k}`;
 setProg(D.queue?null:D.pos/items.length);
 deRun(it,title,adv)}
function deNumItem(x,id){const it={d:'DE',id,q:x.q,ctx:x.ctx,ans:Array.isArray(x.ans)?deP(x.ans[0]):deP(x.ans),hint:x.hint||'Đọc lại đề, làm cẩn thận từng phép tính.',sol:x.sol||('Đáp án: '+x.ans),errs:(x.errs||[]).map(e=>[deP(e[0]),e[1],e[2]])};
 if(Array.isArray(x.ans))it.sols=x.ans.map(deP);if(x.tk)it.ctx=DE_TK1_INTRO+pieSVG(DE_TK1,DE_TK1_V,-1);return it}
function deMcqItem(x,id){const it={d:'DE',id,kind:'mcq',q:x.q,opts:x.opts,hint:x.hint||'Đọc lại đề.',sol:x.sol||'',reveal:true,ctx:x.ctx||''};if(x.tk)it.ctx=DE_TK1_INTRO+pieSVG(DE_TK1,DE_TK1_V,-1);return it}
// Câu web chưa làm được: em làm vào vở, xem lời giải, tự đánh giá. Không ghi vào "log" (không phải chấm của máy).
function dePaper(it,title,cb){const t0=Date.now();
 shell(title,`${it.ctx?`<div class="ctx">${it.ctx}</div>`:''}<div class="q">${it.q}</div><p class="small mut">${esc(it.why||'Câu này em làm vào vở.')} Làm xong rồi bấm xem lời giải để tự chấm.</p><div id="fb"></div><div class="row" id="acts" style="margin-top:12px"><button class="btn pri" id="see">Em làm xong, xem lời giải</button><button class="btn" id="skip">Để sau</button><button class="btn" id="out">Về trang chính</button></div>`);
 $('out').onclick=home;$('skip').onclick=()=>{ev('paper',{id:it.id,self:'skip',ms:Date.now()-t0});cb({paper:true,self:'skip'})};
 $('see').onclick=()=>{ev('paper_sol',{id:it.id,ms:Date.now()-t0});
  $('fb').innerHTML=fbHTML('sol',`<b>Lời giải:</b> ${it.sol}<br><br><b>So với bài em làm:</b>`);
  $('acts').innerHTML=[['dung','Em làm đúng hết'],['mot_phan','Đúng một phần'],['chua','Em chưa làm được']].map(([k,t])=>`<button class="btn${k==='dung'?' pri':''}" data-self="${k}">${t}</button>`).join('');
  app.querySelectorAll('[data-self]').forEach(b=>b.onclick=()=>{ev('paper',{id:it.id,self:b.dataset.self,ms:Date.now()-t0});cb({paper:true,self:b.dataset.self})})}}
// Chế độ ghi log: 'de' (Làm đề) hoặc 'dang' (Luyện theo dạng, legacy-adapters/dang.js)
let DE_MODE='de';
function deRun(it,title,cb,mode){DE_MODE=mode||'de';const opts={title,mode:DE_MODE};
 if(it.k==='paper')return dePaper(it,title,cb);
 if(it.k==='pick')return dePick(it,title,cb);
 if(it.k==='tbl')return deTbl(it,title,cb);
 if(it.k==='multi')return askOther({d:'DE',id:it.id,kind:'multi',ctx:it.ctx,q:it.q,opts:it.opts,noShuffle:true,hint:'Đọc giá trị từng năm trên biểu đồ rồi so sánh.',sol:it.sol,reveal:true},Object.assign(opts,{done:cb}));
 if(it.k==='num')return askNum(deNumItem(it,it.id),Object.assign(opts,{done:r=>{if(r.first||!it.steps)return cb(r);deSteps(it,title,0,[],()=>cb(Object.assign({},r,{steps:true})))}}));
 if(it.k==='mcq')return askOther(deMcqItem(it,it.id),Object.assign(opts,{done:cb}));
 if(it.k==='eq'){const solve=pre=>{deFix(it.pre?Object.assign({},it,{lshow:null,rshow:null,ctxline:`<b>Đề:</b> ${it.lshow} = ${it.rshow}`}):it);
  return askSolve({d:'EQ',id:it.id,kind:'solve',L:it.L.slice(),R:it.R.slice(),ans:it.ans},Object.assign({},opts,{done:r=>{deFix(null);
   cb(pre&&pre.length?Object.assign({},r,{first:r.first&&pre.every(p=>p.first),pre:pre.map(p=>!!p.first)}):r)}}))};
  return it.pre?deEqPre(it,title,0,[],solve):solve(null)}
 if(it.k==='table'){if(it.cats){const heads=shuffle([it.head,'Tỉ lệ (%)','Số học sinh']);return askOther({d:'DE',id:it.id,kind:'table',ctx:it.ctx,q:it.q,heads,head:it.head,cats:it.cats,vals:it.vals,
   hint:'Dòng 1 ghi tên tiêu chí và tên các nhóm. Dòng 2 ghi "Tỉ lệ (%)" và số liệu.',sol:`<table><tr><th>${esc(it.head)}</th>${it.cats.map(c=>`<th>${esc(c)}</th>`).join('')}</tr><tr><td>Tỉ lệ (%)</td>${it.vals.map(v=>`<td>${ds(v)}</td>`).join('')}</tr></table>`},Object.assign(opts,{done:cb}))}
  return askOther({d:'DE',id:it.id,kind:'table',ctx:DE_TK1_INTRO+pieSVG(DE_TK1,DE_TK1_V,-1),q:it.q,heads:shuffle([DE_TK1.h,'Tỉ lệ (%)','Số học sinh']),head:DE_TK1.h,cats:DE_TK1.c,vals:DE_TK1_V,
  hint:'Dòng 1 ghi tên tiêu chí và tên các nhóm. Dòng 2 ghi "Tỉ lệ (%)" và số liệu.',sol:`<table><tr><th>${DE_TK1.h}</th>${DE_TK1.c.map(c=>`<th>${c}</th>`).join('')}</tr><tr><td>Tỉ lệ (%)</td>${DE_TK1_V.map(v=>`<td>${ds(v)}</td>`).join('')}</tr></table>`},Object.assign(opts,{done:cb}))}
 if(it.k==='geo'){const g=geoById(it.id);if(!g)return dePaper({id:it.id,q:'Câu hình này chưa có trên web.',sol:'',why:''},title,cb);return askOther(g,Object.assign(opts,{done:cb}))}}
// Dẫn từng bước sau khi em chưa đúng ngay
function deSteps(it,title,i,acc,fin){if(i>=it.steps.length)return fin(acc);const s=it.steps[i],sid=`${it.id}-b${i+1}`,t=`${title} · làm từng bước ${i+1}/${it.steps.length}`;
 const next=r=>{acc.push(r);deSteps(it,title,i+1,acc,fin)};const ctx=`${it.ctx||''}<b>Đề:</b> ${it.q}`;
 if(s.k==='mcq')return askOther(deMcqItem(Object.assign({ctx},s),sid),{title:t,mode:DE_MODE,done:next});
 askNum(deNumItem({ctx,q:s.q,ans:s.ans,hint:s.hint||'Làm lại phép tính của bước này.',sol:s.sol||('Kết quả bước này: '+s.ans)},sid),{title:t,mode:DE_MODE,done:next})}
// Dòng đầu của phương trình chép đúng như đề (máy tự viết 2,5 thành 5/2, "0,5 − x" thành "0,5 + −x")
let DE_FIX=null,DE_OBS=null;
function deFix(it){DE_FIX=it&&(it.rshow||it.lshow||it.ctxline)?it:null;if(DE_OBS){DE_OBS.disconnect();DE_OBS=null}if(!DE_FIX)return;
 const patch=()=>{const q=app.querySelector('.eqs');if(q&&DE_FIX.ctxline&&!app.querySelector('.deq')){const c=document.createElement('div');c.className='ctx deq';c.innerHTML=DE_FIX.ctxline+'<br><span class="small mut">Sau khi tính gọn:</span>';q.parentNode.insertBefore(c,q)}
  const d=app.querySelector('.eqs div');if(d&&!d.dataset.fx&&(DE_FIX.lshow||DE_FIX.rshow)){const i=d.innerHTML.lastIndexOf(' = ');if(i>0){d.innerHTML=(DE_FIX.lshow||d.innerHTML.slice(0,i))+' = '+(DE_FIX.rshow||d.innerHTML.slice(i+3));d.dataset.fx='1'}}};
 DE_OBS=new MutationObserver(patch);DE_OBS.observe(app,{childList:true,subtree:true});patch()}
// Nhãn dễ hiểu cho từng ý ở màn kết quả (không hiện mã nội bộ)
function deLabel(it){const cut=h=>{const t=String(h).replace(/<svg[\s\S]*?<\/svg>/g,'');return t.length>220?t.slice(0,220)+'…':t};
 if(it.k==='eq')return `Tìm x: ${it.lshow||showL(it.L)} = ${it.rshow||showV(it.R)}`;
 if(it.k==='table')return 'Lập bảng thống kê';
 if(it.k==='geo'){const g=geoById(it.id);return 'Hình: '+(g?cut(g.q):it.id)}
 if(it.id.endsWith('-tb'))return 'Trình bày câu b cho đủ điểm';
 return cut(String(it.q).replace(/^[a-d]\)\s*/,''))}
function deResult(n){setProg(null);CURPRAC=false;const set=deSetsGet()[n],D=deState(n),items=set.items;ev('view',{s:'de_result',de:n});
 const SELF={dung:'Làm vở · em tự chấm: đúng',mot_phan:'Làm vở · em tự chấm: đúng một phần',chua:'Làm vở · em tự chấm: chưa làm được',skip:'Làm vở · để sau'};
 const st=r=>!r?'<span class="mut">chưa làm</span>':r.paper?`<span class="mut">${SELF[r.self]||'Làm vở'}</span>`:(r.prev?`<span class="mut">đã làm ở ${r.prev}:</span> `:'')+(r.first?'<span class="ok">Đúng ngay</span>':r.steps?'<span class="no">Phải làm từng bước</span>':r.ok?'<span>Đúng sau gợi ý</span>':'<span class="no">Chưa đúng</span>');
 const byBai={};items.forEach(it=>{(byBai[it.bai]=byBai[it.bai]||[]).push(it)});
 const web=items.filter(deWeb);
 const wrong=web.filter(it=>{const r=D.res[it.id];return (!r||!r.first)&&!(r&&r.prev)}).map(it=>it.id);
 const okf=web.filter(it=>(D.res[it.id]||{}).first).length,np=items.length-web.length;
 app.innerHTML=`<h1>${esc(set.title)} · kết quả</h1><div class="card"><p><b>Đúng ngay ${okf}/${web.length} câu trên web.</b>${np?` ${np} câu làm vào vở.`:''} ${wrong.length?`Còn ${wrong.length} câu nên làm lại.`:'Em làm đúng ngay tất cả các câu trên web!'}</p>
 ${Object.entries(byBai).map(([b,its])=>`<p style="margin:12px 0 4px"><b>Bài ${b}${n==='nc'?'':' · '+(deBaiTitle[b]||'')}</b></p><table class="log">${its.map(it=>`<tr><td>${it.y&&it.k!=='geo'?it.y+')':''} ${deLabel(it)}</td><td>${st(D.res[it.id])}</td></tr>`).join('')}</table>`).join('')}</div>
 <div class="row">${wrong.length?'<button class="btn pri" id="redo">Làm lại các câu chưa đúng ngay</button>':''}<button class="btn" id="m">Chọn đề khác</button><button class="btn" id="h">Về trang chính</button></div>`;
 $('h').onclick=home;$('m').onclick=deMenu;const r=$('redo');if(r)r.onclick=()=>{D.queue=wrong.slice();save();ev('de_redo',{de:n,n:wrong.length});deStep(n)}}
// Nút "Làm đề ôn thi" ở trang chính: báo có đề mới cho tới khi em mở danh sách đề.
(function(){const mark=()=>{try{const b=document.getElementById('lamde');if(!b||b.dataset.nw||!S)return;b.dataset.nw='1';
 if(S.deSeen!==DE_CONTENT_V)b.innerHTML='Làm đề ôn thi <span style="background:#fff;color:#1b2b3a;border-radius:6px;padding:0 6px;font-size:12px;margin-left:4px">Mới: đủ 15 đề</span>'}catch(e){}};
 const go=()=>{const a=document.getElementById('app');if(!a)return setTimeout(go,200);new MutationObserver(mark).observe(a,{childList:true,subtree:true});mark()};go()})();


// Biểu đồ đoạn thẳng (1 hoặc nhiều đường) vẽ lại từ số liệu trong đề cương.
function deLine(g){if(!g)return '';const W=520,H=300,L=56,R=16,T=18,B=46,pw=W-L-R,ph=H-T-B;
 const xs=g.s[0].p.map(p=>p[0]),n=xs.length,X=i=>L+(n===1?pw/2:i*pw/(n-1)),Y=v=>T+ph-(v-g.lo)/(g.hi-g.lo)*ph;
 const cols=['#13753f','#d9822b','#2f6fb3','#8a4fb3'],marks=['circle','diamond','square','tri'];
 let o=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:560px" role="img" aria-label="Biểu đồ đoạn thẳng"><g font-size="11" fill="#1b2b3a">`;
 for(let v=g.lo;v<=g.hi+1e-9;v+=g.st){const y=Y(v);o+=`<line x1="${L}" y1="${y}" x2="${W-R}" y2="${y}" stroke="#d6e1d9"/><text x="${L-6}" y="${y+4}" text-anchor="end">${ds(+v.toFixed(2))}</text>`}
 xs.forEach((x,i)=>{o+=`<text x="${X(i)}" y="${H-B+16}" text-anchor="middle">${esc(x)}</text>`});
 o+=`<line x1="${L}" y1="${T}" x2="${L}" y2="${T+ph}" stroke="#1b2b3a"/><line x1="${L}" y1="${T+ph}" x2="${W-R}" y2="${T+ph}" stroke="#1b2b3a"/>`;
 if(g.xl)o+=`<text x="${W-R}" y="${H-6}" text-anchor="end" font-weight="600">${esc(g.xl)}</text>`;if(g.yl)o+=`<text x="${L}" y="${T-6}" font-weight="600">${esc(g.yl)}</text>`;
 g.s.forEach((s,k)=>{const c=cols[k%cols.length];o+=`<polyline fill="none" stroke="${c}" stroke-width="2" points="${s.p.map((p,i)=>`${X(i)},${Y(p[1])}`).join(' ')}"/>`;
  s.p.forEach((p,i)=>{const x=X(i),y=Y(p[1]);o+=marks[k%4]==='diamond'?`<path d="M${x},${y-5}L${x+5},${y}L${x},${y+5}L${x-5},${y}Z" fill="${c}"/>`:marks[k%4]==='square'?`<rect x="${x-4}" y="${y-4}" width="8" height="8" fill="${c}"/>`:`<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`;
   o+=`<text x="${x}" y="${y-8}" text-anchor="middle" font-size="10">${ds(p[1])}</text>`})});
 o+='</g></svg>';
 if(g.s.length>1||g.s[0].n)o+=`<p class="small">${g.s.map((s,k)=>`<span style="display:inline-block;width:12px;height:3px;background:${cols[k%cols.length]};vertical-align:middle;margin:0 4px 0 10px"></span>${esc(s.n)}`).join('')}</p>`;
 return (g.t?`<p class="small"><b>${esc(g.t)}</b></p>`:'')+o}
// Mỗi dòng chọn một ô (Tăng / Giảm / Không đổi; Mùa mưa / Mùa khô)
function dePick(it,title,cb){const resp=it.rows.map(()=>null);const t0=Date.now();let tries=0,first=null;
 shell(title,`<div class="ctx">${it.ctx||''}</div><div class="q">${it.q}</div>${it.rows.map((r,i)=>`<div class="thm"><b>${esc(r[0])}</b><div class="ch">${it.choices.map(c=>`<button class="opt" aria-pressed="false" data-r="${i}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>`).join('')}<div id="fb"></div><div class="row" id="acts" style="margin-top:12px"><button class="btn pri" id="chk">Kiểm tra</button><button class="btn" id="out">Về trang chính</button></div>`);
 $('out').onclick=home;app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=+b.dataset.r;resp[r]=b.dataset.c;app.querySelectorAll(`[data-r="${r}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('chk').onclick=()=>{if(resp.some(x=>x==null)){$('fb').innerHTML=fbHTML('hint','Hãy chọn đủ các dòng.');return}tries++;const bad=it.rows.filter((r,i)=>resp[i]!==r[1]).length;const res={ok:!bad,err:bad?['K']:[]};if(!first)first=res;
  log({m:'de',d:'DE',id:it.id,q:strip(it.q),a:JSON.stringify(resp),ok:res.ok,f:tries===1,e:res.err,ms:Date.now()-t0});const fin=()=>cb({ok:first.ok,first:tries===1&&first.ok,err:first.err});
  if(res.ok){$('fb').innerHTML=fbHTML('ok','<b>Vào! Đúng rồi.</b>');$('acts').innerHTML='<button class="btn pri" id="nx">Câu tiếp</button>';$('nx').onclick=fin;return}
  if(tries===1){$('fb').innerHTML=fbHTML('hint',`<b>Chưa đúng ${bad} dòng.</b> Gợi ý: nhìn đường đi lên hay đi xuống từ đầu đến cuối giai đoạn.`);return}
  $('fb').innerHTML=fbHTML('sol','<b>Đáp án:</b> '+it.rows.map(r=>`${esc(r[0])}: <b>${esc(r[1])}</b>`).join('; '));$('acts').innerHTML='<button class="btn pri" id="nx">Câu tiếp</button>';$('nx').onclick=fin}}
// Lập bảng số liệu đọc từ biểu đồ đoạn thẳng: chọn tên tiêu chí của dòng 1, gõ các giá trị dòng 2.
function deTbl(it,title,cb){const heads=shuffle(it.heads.concat(['Tỉ lệ (%)']).filter((v,i,a)=>a.indexOf(v)===i));let head=null;const t0=Date.now();let tries=0,first=null;
 shell(title,`<div class="ctx">${it.ctx||''}</div><div class="q">${it.q}</div><div class="scroll"><table><tr><th><div class="opts">${heads.map(h=>`<button class="opt" style="min-height:40px;padding:4px 8px;font-size:14px" aria-pressed="false" data-h="${esc(h)}">${esc(h)}</button>`).join('')}</div></th>${it.cats.map(c=>`<th>${esc(c)}</th>`).join('')}</tr><tr><td>${esc(it.heads[1])}</td>${it.cats.map((c,i)=>`<td><input type="text" inputmode="decimal" data-v="${i}" autocomplete="off" style="width:64px"></td>`).join('')}</tr></table></div><div id="fb"></div><div class="row" id="acts" style="margin-top:12px"><button class="btn pri" id="chk">Kiểm tra</button><button class="btn" id="out">Về trang chính</button></div>`);
 $('out').onclick=home;app.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{head=b.dataset.h;app.querySelectorAll('[data-h]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('chk').onclick=()=>{const vals=[...app.querySelectorAll('[data-v]')].map(x=>parse(x.value));if(!head||vals.some(v=>!v)){$('fb').innerHTML=fbHTML('hint','Chọn tên ô đầu và điền đủ các ô.');return}
  tries++;const err=[];if(head!==it.heads[0])err.push('P');if(!vals.every((v,i)=>v.eq(deP(it.vals[i]))))err.push('A');const res={ok:!err.length,err};if(!first)first=res;
  log({m:'de',d:'DE',id:it.id,q:strip(it.q),a:JSON.stringify({head,vals:vals.map(v=>v.txt())}),ok:res.ok,f:tries===1,e:err,ms:Date.now()-t0});const fin=()=>cb({ok:first.ok,first:tries===1&&first.ok,err:first.err});
  if(res.ok){$('fb').innerHTML=fbHTML('ok','<b>Vào! Đúng rồi.</b>');$('acts').innerHTML='<button class="btn pri" id="nx">Câu tiếp</button>';$('nx').onclick=fin;return}
  if(tries===1){$('fb').innerHTML=fbHTML('hint','<b>Chưa đúng.</b> Gợi ý: ô đầu dòng 1 là tên tiêu chí (cột ngang của biểu đồ); dòng 2 đọc giá trị ở từng điểm.');return}
  $('fb').innerHTML=fbHTML('sol',`<table><tr><th>${esc(it.heads[0])}</th>${it.cats.map(c=>`<th>${esc(c)}</th>`).join('')}</tr><tr><td>${esc(it.heads[1])}</td>${it.vals.map(v=>`<td>${deTx(v)}</td>`).join('')}</tr></table>`);$('acts').innerHTML='<button class="btn pri" id="nx">Câu tiếp</button>';$('nx').onclick=fin}}

// ---- Bộ giải tìm x: thêm 2 thao tác cho đề cương (chị chốt 10/12: làm tìm x trước) ----
// Lớp {t:'abs'}: |A| = c  ⇒  A = c hoặc A = −c (c > 0); A = 0 (c = 0); vô nghiệm (c < 0).
// Lớp {t:'exp',b}: b^A = b^n  ⇒  A = n. Hàm gốc của bộ giải được bọc lại, không sửa legacy/.
// Chỉ chế độ Làm đề có 7 nút; bài kiểm tra và tự luyện giữ đúng 5 nút đã duyệt. Trong Làm đề mọi bài đều thấy
// đủ 7 nút (kể cả bài không có giá trị tuyệt đối) để nút không gợi ý dạng bài (A10).
const DE_ACTS=[['abs','Bỏ dấu giá trị tuyệt đối'],['base','Đưa hai vế về cùng cơ số']];
{const _as=askSolve;askSolve=function(it,o){const on=!!(o&&o.mode==='de');
  for(const a of DE_ACTS){const i=ACTS.findIndex(x=>x[0]===a[0]);if(on&&i<0)ACTS.push(a);if(!on&&i>=0)ACTS.splice(i,1)}return _as(it,o)}}
{const _showL=showL,_undo=undo,_judgeAct=judgeAct,_judgeVals=judgeVals;
 const ipow=(b,v)=>{if(v.d!==1||v.n<1)return null;let n=0,t=1;while(t<v.n&&n<40){t*=b;n++}return t===v.n?n:null};
 showL=function(L){const i=L.findIndex(l=>l.t==='abs'||l.t==='exp');if(i<0)return _showL(L);
  const inner=i?showL(L.slice(0,i)):'x',l=L[i];const e=l.t==='abs'?`|${inner}|`:`${l.b}<sup>${inner}</sup>`;
  const rest=L.slice(i+1);if(!rest.length)return e;
  return _showL(rest).replace('x',e)};
 undo=function(l,V){if(l.t==='abs'){const o=[];V.forEach(v=>{if(v.n>0){o.push(v,v.neg())}else if(v.n===0)o.push(v)});return o}
  if(l.t==='exp'){return V.map(v=>ipow(l.b,v)).filter(n=>n!=null).map(n=>new F(n))}return _undo(l,V)};
 judgeAct=function(L,act,num,term){const o=L[L.length-1];
  if(o.t==='abs')return act==='abs'?{ok:true}:{ok:false,err:'C',note:act==='sqrt'?'Đây là dấu giá trị tuyệt đối, không phải bình phương.':'Lớp ngoài cùng là giá trị tuyệt đối: bỏ dấu giá trị tuyệt đối (xét hai trường hợp).'};
  if(o.t==='exp')return act==='base'?{ok:true}:{ok:false,err:'C',note:'x nằm ở số mũ: viết vế phải thành lũy thừa cùng cơ số rồi cho hai số mũ bằng nhau.'};
  if(act==='abs'||act==='base')return {ok:false,err:'C',note:'Chưa đúng bước.'};
  return _judgeAct(L,act,num,term)};
 judgeVals=function(o,V,got,want,moved){
  if(o.t==='abs'&&got&&got.length&&!setEq(got,want)&&want.length===2&&got.length===1&&want.some(w=>w.eq(got[0])))return {ok:false,err:'PM',note:'Còn thiếu một trường hợp: |A| = c thì A = c hoặc A = −c.'};
  if(o.t==='abs'||o.t==='exp'){if(got===undefined)return {bad:'Chưa đọc được số.'};if(!got.length)return {bad:'Em chưa điền kết quả.'};return setEq(got,want)?{ok:true}:{ok:false,err:'X',note:''}}
  return _judgeVals(o,V,got,want,moved)}}

// Bước "tính gọn" trước khi giải: em tính các số như √(36/49), 19 − 1/2 · √36 rồi mới vào bộ giải.
function deEqPre(it,title,i,acc,fin){if(!it.pre||i>=it.pre.length)return fin(acc);const s=it.pre[i];
 askNum(deNumItem({ctx:`<b>Đề:</b> Tìm x, biết ${it.lshow} = ${it.rshow}`,q:`Tính gọn trước: ${deTx(s.q)} = ?`,ans:s.ans,hint:'Tính căn, lũy thừa trước; rồi nhân chia; cộng trừ sau cùng.',sol:`${deTx(s.q)} = ${deTx(s.ans)}`},`${it.id}-g${i+1}`),
  {title:`${title} · tính gọn ${i+1}/${it.pre.length}`,mode:DE_MODE,done:r=>{acc.push(r);deEqPre(it,title,i+1,acc,fin)}})}
// Cho test (Playwright) đọc dữ liệu đề và chạy từng câu.
window.__de={sets:deSetsGet,run:deRun,menu:deMenu,prev:dePrev};
