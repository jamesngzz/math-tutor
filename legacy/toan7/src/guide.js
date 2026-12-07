// ================= Bài hình dẫn từng bước (D-017, bản tuyến tính) =================
// Mỗi bài là chuỗi bước như lời chị dẫn. Hướng làm: chọn từ Hộp đồ nghề cố định (giống nhau cho mọi bài).
// Tên góc, tên tam giác, các cặp bằng nhau: em tự gõ, máy chấm bằng mô hình hình.
const TOOLBOX=['Góc so le trong','Góc đồng vị','Góc trong cùng phía','Cùng vuông góc với một đường thẳng thứ ba','Cùng song song với một đường thẳng thứ ba','Hai góc đối đỉnh','Hai góc kề bù','Hai tam giác bằng nhau','Tam giác cân','Tia phân giác','Trung điểm','Đường trung trực','Tổng ba góc trong tam giác','Cùng bằng một góc (hoặc đoạn) thứ ba'];
const SOURCES=['Giả thiết (đề cho)','Trung điểm','Tia phân giác','Hai góc đối đỉnh','Cạnh chung hoặc góc chung','Tam giác cân','Câu trước đã chứng minh','Hai tam giác bằng nhau','Hai đường thẳng song song','Nhìn hình thấy bằng nhau'];
const STEPT={nho:'Nhớ hướng chứng minh',loc:'Lọc hướng theo đề',ten:'Gọi tên góc, cạnh trên hình',nguoc:'Truy ngược một bậc',tamgiac:'Chọn hai tam giác, đỉnh tương ứng',rap:'Ráp dữ kiện từ đề',tinh:'Tính ra kết luận',xuoi:'Trình bày xuôi'};
const LVL=['Tự làm','Cần gợi ý hướng nhìn','Cần gợi ý cụ thể','Phải xem đáp án'];
// --- mô hình hình: các đường thẳng là dãy điểm thẳng hàng theo thứ tự ---
const nm=s=>String(s||'').toUpperCase().replace(/GÓC|∠|△|TAM GIÁC|\s/g,'').replace(/[^A-Z]/g,'');
function rayKey(M,V,P){for(let i=0;i<M.lines.length;i++){const L=M.lines[i],a=L.indexOf(V),b=L.indexOf(P);if(a>=0&&b>=0&&a!==b)return i+(b>a?'+':'-')}return null}
function angKey(M,s){s=nm(s);if(s.length!==3)return null;const [P,V,Q]=s;const r1=rayKey(M,V,P),r2=rayKey(M,V,Q);if(!r1||!r2||r1===r2)return null;if(r1.slice(0,-1)===r2.slice(0,-1))return null;return V+':'+[r1,r2].sort().join('|')}
const segKey=s=>{s=nm(s);return s.length===2&&s[0]!==s[1]?'S:'+[...s].sort().join(''):null};
const elKey=(M,s)=>{const t=nm(s);return t.length===2?segKey(t):t.length===3?angKey(M,t):null};
const factKey=(M,s)=>{const p=String(s).split('=');if(p.length!==2)return null;const a=elKey(M,p[0]),b=elKey(M,p[1]);if(!a||!b||a===b)return null;if(a.startsWith('S:')!==b.startsWith('S:'))return null;return [a,b].sort().join('=')};
const collinear=(M,t)=>M.lines.some(L=>[...t].every(x=>L.includes(x)));
// --- hai bài đầu ---
const GUIDES={
 D3:{name:'Đề 3 – Bài 4: chứng minh AC // BM',ctx:CTX_PC,model:{lines:[['A','D','M'],['B','D','C'],['A','B'],['A','C'],['B','M']]},steps:[
  {t:'nho',kind:'tools',q:'Muốn chứng minh <b>AC // BM</b>, em có thể dùng những cách nào? Chọn <b>tất cả</b> các cách em biết.',need:[0,1,3],okx:[2,4],h1:'Nghĩ tới các góc tạo thành khi một đường thẳng cắt cả AC và BM. Và một cách không cần góc nào cả.',h2:'Có 3 cách chính: hai cặp góc (so le trong, đồng vị) và một cách dùng một đường thẳng thứ ba.',sol:'Góc so le trong bằng nhau, góc đồng vị bằng nhau, hoặc cùng vuông góc với một đường thẳng thứ ba. (Góc trong cùng phía bù nhau, cùng song song với đường thứ ba cũng đúng.)'},
  {t:'loc',kind:'filter',q:'Với bài này, mỗi cách đáng thử hay nên loại?',rows:[['Góc so le trong','Thử'],['Góc đồng vị','Thử'],['Cùng vuông góc với một đường thẳng thứ ba','Loại']],h1:'Đề có cho góc vuông hay đường vuông góc nào không?',h2:'Đề không có vuông góc nào nên loại cách thứ ba. Hai cách về góc vẫn thử được.',sol:'Đề không có vuông góc → loại "cùng vuông góc". Thử góc so le trong hoặc đồng vị.'},
  {t:'ten',kind:'angles',q:'Viết một cặp <b>góc so le trong</b> của hai đường thẳng AC và BM trên hình.',accept:[['DAC','DMB'],['ACD','MBD']],h1:'Tìm một đường thẳng cắt cả AC và BM (ví dụ AM). Một góc có đỉnh trên AC, một góc có đỉnh trên BM, nằm ở hai phía của đường cắt và ở giữa AC, BM.',h2:'Góc đỉnh A là ∠DAC. Góc đỉnh M nằm giữa MD và MB.',sol:'∠DAC và ∠DMB (đường cắt AM), hoặc ∠ACD và ∠MBD (đường cắt BC). Dưới đây dùng cặp ∠DAC, ∠DMB.'},
  {t:'nguoc',kind:'tool1',q:'Trong bài này, dùng cách nào để chứng minh <b>∠DAC = ∠DMB</b>?',need:[7],h1:'Hai góc này không đối đỉnh, không kề nhau. Mỗi góc nằm trong một tam giác.',h2:'Nếu hai tam giác chứa hai góc này bằng nhau thì hai góc là hai góc tương ứng.',sol:'Chứng minh hai tam giác bằng nhau, rồi suy ra hai góc tương ứng bằng nhau.'},
  {t:'tamgiac',kind:'tri',q:'Viết hai tam giác cần chứng minh bằng nhau, <b>đúng thứ tự đỉnh tương ứng</b>. (∠DAC phải ứng với ∠DMB.)',map:[{A:'M',D:'D',C:'B'}],h1:'Một tam giác chứa ∠DAC, tam giác kia chứa ∠DMB. Cả hai tam giác đều có đỉnh D.',h2:'△ADC và △MDB. Giờ xếp đỉnh: A ứng với M, D ứng với D.',sol:'△ADC = △MDB (A ↔ M, D ↔ D, C ↔ B).'},
  {t:'rap',kind:'facts',q:'Để △ADC = △MDB, đã có những cặp nào bằng nhau, lấy từ đâu? Rồi chọn trường hợp.',need:[['DA=DM',[0]],['DC=DB',[1]],['ADC=MDB',[3]]],forbid:['AC=MB','DAC=DMB','ACD=MBD'],extra:['AB=AC'],kase:1,h1:'Đọc lại đề: DM = DA, D là trung điểm BC. Hai góc ở đỉnh D thì sao?',h2:'Cần 2 cặp cạnh có chung đỉnh D và góc xen giữa ở đỉnh D.',sol:'DA = DM (giả thiết), DC = DB (D là trung điểm BC), ∠ADC = ∠MDB (đối đỉnh) ⇒ △ADC = △MDB (c.g.c).'},
  {t:'xuoi',kind:'order',q:'Giờ trình bày lời giải. Bấm các dòng theo đúng thứ tự viết vào vở.',lines:[['a','DA = DM (giả thiết)',[]],['b','DC = DB (D là trung điểm của BC)',[]],['c','∠ADC = ∠MDB (hai góc đối đỉnh)',[]],['d','△ADC = △MDB (c.g.c)',['a','b','c']],['e','∠DAC = ∠DMB (hai góc tương ứng)',['d']],['f','AC // BM (hai góc so le trong bằng nhau)',['e']]],h1:'Viết những gì đã có trước, kết luận sau cùng.',h2:'Ba dòng dữ kiện → hai tam giác bằng nhau → hai góc bằng nhau → song song.',sol:'a, b, c (thứ tự tuỳ ý) → d → e → f.'}]},
 D2:{name:'Đề 2 – Bài 4b: chứng minh AM ⊥ BC',ctx:CTX_A0+'<p class="small">Câu a đã chứng minh xong: △ABM = △ACM.</p>',model:{lines:[['B','M','C'],['A','M'],['A','B'],['A','C']]},steps:[
  {t:'nho',kind:'tools',q:'Muốn chứng minh <b>AM ⊥ BC</b>, em có thể dùng những cách nào? Chọn <b>tất cả</b> các cách em biết.',need:[6],okx:[11,12],h1:'AM và BC tạo ra hai góc ở M. Khi nào hai góc đó là góc vuông?',h2:'Hai góc ở M có tổng 180°. Nếu chúng bằng nhau thì sao?',sol:'Hai góc kề bù bằng nhau thì mỗi góc bằng 90°. (Đường trung trực, tổng ba góc cũng có thể dùng.)'},
  {t:'ten',kind:'angles',q:'Viết hai góc kề bù ở đỉnh M cần chứng minh bằng nhau.',accept:[['AMB','AMC']],h1:'Cả hai góc có đỉnh M và có cạnh MA.',h2:'Một góc có cạnh MB, góc kia có cạnh MC.',sol:'∠AMB và ∠AMC.'},
  {t:'nguoc',kind:'tool1',q:'Trong bài này, dùng cách nào để có <b>∠AMB = ∠AMC</b>?',need:[7],h1:'Câu a đã chứng minh được gì?',h2:'△ABM = △ACM, nên các góc tương ứng bằng nhau.',sol:'Từ △ABM = △ACM (câu a) suy ra hai góc tương ứng bằng nhau.'},
  {t:'tamgiac',kind:'tri',q:'Viết hai tam giác bằng nhau đã có, <b>đúng thứ tự đỉnh tương ứng</b>, sao cho ∠AMB ứng với ∠AMC.',map:[{A:'A',B:'C',M:'M'}],h1:'Đó là hai tam giác ở câu a.',h2:'A ứng với A, M ứng với M.',sol:'△ABM = △ACM (A ↔ A, B ↔ C, M ↔ M).'},
  {t:'tinh',kind:'num',q:'∠AMB = ∠AMC và hai góc này kề bù. Mỗi góc bằng bao nhiêu độ?',ans:90,unit:'°',h1:'Hai góc kề bù có tổng bao nhiêu độ?',h2:'Tổng 180°, hai góc bằng nhau.',sol:'∠AMB = ∠AMC = 180° : 2 = 90°, nên AM ⊥ BC.'},
  {t:'xuoi',kind:'order',q:'Trình bày lời giải câu b. Bấm các dòng theo đúng thứ tự.',lines:[['a','△ABM = △ACM (câu a)',[]],['b','∠AMB = ∠AMC (hai góc tương ứng)',['a']],['c','∠AMB + ∠AMC = 180° (hai góc kề bù)',[]],['d','∠AMB = ∠AMC = 90°',['b','c']],['e','AM ⊥ BC',['d']]],h1:'Kết luận cuối cùng là AM ⊥ BC.',h2:'Phải có hai góc bằng nhau và tổng 180° trước, rồi mới ra 90°.',sol:'a → b, c → d → e (c có thể đứng trước a).'}]}
};
const GUIDE_IDS=Object.keys(GUIDES);
// --- chấm từng loại bước ---
function judgeStep(M,st,r){
 if(st.kind==='tools'){const miss=st.need.filter(i=>!r.includes(i)),bad=r.filter(i=>!st.need.includes(i)&&!(st.okx||[]).includes(i));return {ok:!miss.length&&!bad.length,err:[...(miss.length?['K']:[]),...(bad.length?['K']:[])],msg:(miss.length?'Còn thiếu cách. ':'')+(bad.length?'Có cách không dùng được cho kết luận này.':'')}}
 if(st.kind==='tool1'){const ok=st.need.includes(r);return {ok,err:ok?[]:['L'],msg:''}}
 if(st.kind==='filter'){const ok=st.rows.every((x,i)=>r[i]===x[1]);return {ok,err:ok?[]:['L'],msg:''}}
 if(st.kind==='num'){const f=parse(r);if(!f)return null;const ok=f.eq(new F(st.ans));return {ok,err:ok?[]:['C'],msg:''}}
 if(st.kind==='angles'){const k=r.map(x=>angKey(M,x));if(k.some(x=>!x))return {ok:false,err:['K'],msg:'Có tên góc không đọc được trên hình (góc viết 3 chữ, đỉnh ở giữa).'};
  const ok=st.accept.some(([a,b])=>{const A=angKey(M,a),B=angKey(M,b);return (k[0]===A&&k[1]===B)||(k[0]===B&&k[1]===A)});return {ok,err:ok?[]:['K'],msg:''}}
 if(st.kind==='tri'){const t=r.map(nm);if(t.some(x=>x.length!==3||new Set(x).size!==3))return {ok:false,err:['K'],msg:'Mỗi tam giác viết đúng 3 chữ cái.'};if(t.some(x=>collinear(M,x)))return {ok:false,err:['K'],msg:'Có 3 điểm thẳng hàng, không phải tam giác.'};
  const mp={};[...t[0]].forEach((c,i)=>mp[c]=t[1][i]);const same=m=>Object.keys(m).every(k=>mp[k]===m[k]);if(st.map.some(same))return {ok:true,err:[],msg:''};
  const inv={};Object.entries(mp).forEach(([a,b])=>inv[b]=a);if(st.map.some(m=>Object.keys(m).every(k=>inv[k]===m[k])))return {ok:true,err:[],msg:''};
  const setOk=st.map.some(m=>{const L=Object.keys(m).sort().join(''),R=Object.values(m).sort().join('');const a=[...t[0]].sort().join(''),b=[...t[1]].sort().join('');return (a===L&&b===R)||(a===R&&b===L)});
  return setOk?{ok:false,err:['K'],msg:'Đúng hai tam giác, nhưng thứ tự đỉnh chưa tương ứng.'}:{ok:false,err:['L'],msg:''}}
 if(st.kind==='facts'){const rows=r.rows.filter(x=>x.f.trim());if(!rows.length)return null;const need=st.need.map(([f,s])=>[factKey(M,f),s]);const forb=st.forbid.map(f=>factKey(M,f)),ext=(st.extra||[]).map(f=>factKey(M,f));
  const err=new Set();const msgs=[];const got=new Set();
  for(const x of rows){const k=factKey(M,x.f);if(!k){err.add('K');msgs.push(`"${esc(x.f)}" chưa viết đúng dạng (ví dụ DA = DM hoặc ∠ADC = ∠MDB).`);continue}
   if(forb.includes(k)){err.add('V');msgs.push(`"${esc(x.f)}" là điều suy ra sau, chưa có.`);continue}
   const n=need.find(([nk])=>nk===k);if(n){if(x.s==null||!n[1].includes(x.s)){err.add('S');msgs.push(`"${esc(x.f)}": lí do chưa đúng.`)}else got.add(k);continue}
   if(ext.includes(k))continue;err.add('S');msgs.push(`"${esc(x.f)}" chưa có căn cứ.`)}
  if(got.size<need.length&&!err.size){err.add('L');msgs.push('Còn thiếu dữ kiện.')}else if(got.size<need.length)err.add('L');
  if(r.kase!==st.kase){err.add('K');msgs.push('Trường hợp chưa đúng.')}
  return {ok:!err.size,err:[...err],msg:msgs.slice(0,3).join(' ')}}
 if(st.kind==='order'){if(r.length!==st.lines.length)return null;const pos={};r.forEach((id,i)=>pos[id]=i);const ok=st.lines.every(([id,,deps])=>deps.every(d=>pos[d]<pos[id]));return {ok,err:ok?[]:['L'],msg:ok?'':'Có dòng dùng điều chưa có ở các dòng phía trên.'}}
}
// --- chạy một bài ---
function runGuide(pid,{mode,done,title}){ev('guide_start',{pid,mode});const G=GUIDES[pid],M=G.model;const run=S.guide&&S.guide.pid===pid&&S.guide.mode===mode?S.guide:(S.guide={pid,mode,i:0,lv:[],fx:[],at:Date.now()});save();
 const nbook=()=>G.steps[run.i]&&G.steps[run.i].t==='xuoi'?'':G.steps.slice(0,run.i).map((s,i)=>`<div class="nb"><span class="small mut">${esc(STEPT[s.t])}</span> ${run.lv[i]?`<span class="lv lv${run.lv[i]}">${LVL[run.lv[i]]}</span>`:(run.fx||[])[i]?'<span class="lv lv1">Tự sửa sau khi xem lại</span>':''}<br>${s.sol}</div>`).join('');
 const step=()=>{if(run.i>=G.steps.length){const lv=run.lv.slice(),fx=(run.fx||[]).slice();S.guide=null;save();return done({lv,fx,pid})}
  const st=G.steps[run.i];let lv=0,tries=0,resp=st.kind==='tools'?[]:st.kind==='filter'?st.rows.map(()=>null):st.kind==='order'?[]:st.kind==='facts'?{rows:[{f:'',s:null}],kase:null}:null;const t0=Date.now();
  let ans='';
  if(st.kind==='tools'||st.kind==='tool1')ans=`<p class="small mut">Hộp đồ nghề (giống nhau ở mọi bài)${st.kind==='tools'?' · chọn được nhiều ô':' · chọn 1 ô'}</p><div class="opts tb">${TOOLBOX.map((t,i)=>`<button class="opt" data-i="${i}" aria-pressed="false">${t}</button>`).join('')}</div>`;
  if(st.kind==='filter')ans=st.rows.map((r,i)=>`<div class="thm"><b>${esc(r[0])}</b><div class="ch">${['Thử','Loại'].map(c=>`<button class="opt" aria-pressed="false" data-r="${i}" data-c="${c}">${c}</button>`).join('')}</div></div>`).join('');
  if(st.kind==='angles')ans=`<div class="row nmrow"><span class="sym">∠</span><input type="text" class="nmi" id="g0" maxlength="5" autocomplete="off" autocapitalize="characters"><span>và</span><span class="sym">∠</span><input type="text" class="nmi" id="g1" maxlength="5" autocomplete="off" autocapitalize="characters"></div><p class="small mut">Gõ 3 chữ cái, đỉnh của góc ở giữa. Ví dụ: ABC.</p>`;
  if(st.kind==='tri')ans=`<div class="row nmrow"><span class="sym">△</span><input type="text" class="nmi" id="g0" maxlength="5" autocomplete="off" autocapitalize="characters"><span>=</span><span class="sym">△</span><input type="text" class="nmi" id="g1" maxlength="5" autocomplete="off" autocapitalize="characters"></div>`;
  if(st.kind==='num')ans=`<div class="row"><input type="text" id="g0" style="width:110px" autocomplete="off"> ${st.unit||''}</div>`;
  if(st.kind==='facts')ans=`<div id="frows"></div><button class="btn" id="fadd">+ thêm dòng</button><p class="small mut">Mỗi dòng một cặp bằng nhau, ví dụ: DA = DM hoặc ∠ADC = ∠MDB (bấm nút ∠ để thêm kí hiệu góc).</p><p class="small"><b>Trường hợp:</b></p><div class="opts" id="kase">${CASEOPTS.map((c,i)=>`<button class="opt" data-k="${i}" aria-pressed="false">${c}</button>`).join('')}</div>`;
  if(st.kind==='order'){const sh=shuffle(st.lines.map(l=>l[0]));ans=`<div id="ordout" class="ordout"></div><div class="opts" id="ordin">${sh.map(id=>`<button class="opt" data-o="${id}">${esc(st.lines.find(l=>l[0]===id)[1])}</button>`).join('')}</div><button class="btn" id="ordclr">Xếp lại</button>`}
  shell(title||G.name,`<div class="ctx">${G.ctx}${DRAW({ctx:G.ctx,guide:1})}</div>${nbook()}<div class="sec small" style="margin-top:10px">Bước ${run.i+1}/${G.steps.length} · ${esc(STEPT[st.t])}</div><div class="q">${st.q}</div>${ans}<div id="fb"></div><div class="row" id="acts" style="margin-top:12px"><button class="btn pri" id="chk">Kiểm tra</button><button class="btn" id="hn">Gợi ý</button><button class="btn" id="out">Về trang chính</button></div>`);
  $('out').onclick=home;setProg(run.i/G.steps.length);
  app.querySelectorAll('.opt[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(st.kind==='tools'){const k=resp.indexOf(i);if(k>=0)resp.splice(k,1);else resp.push(i);b.setAttribute('aria-pressed',k<0)}else{resp=i;app.querySelectorAll('.opt[data-i]').forEach(x=>x.setAttribute('aria-pressed',x===b))}});
  app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=+b.dataset.r;resp[r]=b.dataset.c;app.querySelectorAll(`[data-r="${r}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b))});
  if(st.kind==='facts'){const draw=()=>{$('frows').innerHTML=resp.rows.map((x,i)=>`<div class="frow"><div class="row"><button class="btn sm" data-ang="${i}">∠</button><input type="text" class="fin2" data-f="${i}" value="${esc(x.f)}" autocomplete="off" autocapitalize="characters"></div><select data-s="${i}"><option value="">Lấy từ đâu?</option>${SOURCES.map((s,j)=>`<option value="${j}"${x.s===j?' selected':''}>${s}</option>`).join('')}</select></div>`).join('');
    app.querySelectorAll('[data-f]').forEach(el=>el.oninput=()=>resp.rows[+el.dataset.f].f=el.value);
    app.querySelectorAll('[data-s]').forEach(el=>el.onchange=()=>resp.rows[+el.dataset.s].s=el.value===''?null:+el.value);
    app.querySelectorAll('[data-ang]').forEach(b=>b.onclick=()=>{const i=+b.dataset.ang;const el=app.querySelector(`[data-f="${i}"]`);const p=el.selectionStart??el.value.length;el.value=el.value.slice(0,p)+'∠'+el.value.slice(p);resp.rows[i].f=el.value;el.focus();el.setSelectionRange(p+1,p+1)})};
   draw();$('fadd').onclick=()=>{if(resp.rows.length<6){resp.rows.push({f:'',s:null});draw()}};
   app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{resp.kase=+b.dataset.k;app.querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',x===b))})}
  if(st.kind==='order'){const drawO=()=>{$('ordout').innerHTML=resp.map((id,i)=>`<div class="ordl">${i+1}. ${esc(st.lines.find(l=>l[0]===id)[1])}</div>`).join('')||'<span class="small mut">Bấm các dòng bên dưới theo thứ tự.</span>';app.querySelectorAll('[data-o]').forEach(b=>b.disabled=resp.includes(b.dataset.o))};
   app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{resp.push(b.dataset.o);drawO()});$('ordclr').onclick=()=>{resp=[];drawO()};drawO()}
  const gv=()=>st.kind==='angles'||st.kind==='tri'?[$('g0').value,$('g1').value]:st.kind==='num'?$('g0').value:resp;
  const finish=(res)=>{run.lv[run.i]=lv;(run.fx=run.fx||[])[run.i]=lv===0&&tries>1;run.i++;save();step()};
  const reveal=()=>{lv=3;$('fb').innerHTML=fbHTML('sol','<b>Đáp án bước này:</b> '+st.sol);$('acts').innerHTML='<button class="btn pri" id="nx">Đi tiếp</button>';$('nx').onclick=finish};
  const hintAt=l=>{if(l===1)$('fb').innerHTML=fbHTML('hint','<b>Gợi ý:</b> '+st.h1);else if(l===2)$('fb').innerHTML=fbHTML('hint','<b>Gợi ý thêm:</b> '+st.h2)};
  $('hn').onclick=()=>{lv=Math.min(lv+1,3);log({m:mode,d:'GUIDE',id:pid+'-'+(run.i+1),st:st.t,q:strip(st.q),a:'(bấm gợi ý)',ok:false,f:false,e:['H'],lv,ms:Date.now()-t0});if(lv>=3)reveal();else hintAt(lv)};
  $('chk').onclick=()=>{const r=gv();if(st.kind==='angles'||st.kind==='tri'){if(r.some(x=>!nm(x))){$('fb').innerHTML=fbHTML('hint','Em gõ đủ hai ô.');return}}
   if((st.kind==='tools'&&!r.length)||(st.kind==='tool1'&&r==null)||(st.kind==='filter'&&r.some(x=>x==null))){$('fb').innerHTML=fbHTML('hint','Hãy chọn đủ đáp án.');return}
   if(st.kind==='facts'&&r.kase==null){$('fb').innerHTML=fbHTML('hint','Em chọn trường hợp.');return}
   const res=judgeStep(M,st,r);if(!res){$('fb').innerHTML=fbHTML('hint',st.kind==='order'?'Em xếp hết các dòng.':'Em điền cho đủ.');return}
   tries++;log({m:mode,d:'GUIDE',id:pid+'-'+(run.i+1),st:st.t,q:strip(st.q),a:JSON.stringify(r),ok:res.ok,f:tries===1,e:res.err,lv,ms:Date.now()-t0});
   if(res.ok){$('fb').innerHTML=fbHTML('ok','<b>Đúng rồi.</b> '+st.sol);$('acts').innerHTML='<button class="btn pri" id="nx">Bước tiếp</button>';$('nx').onclick=finish;return}
   // sai lần 1: chỉ bảo xem lại (vẫn tính là tự làm nếu sửa được); sau đó lên dần mức gợi ý
   if(tries===1&&lv===0){$('fb').innerHTML=fbHTML('hint','<b>Chưa đúng, em xem lại.</b> '+(res.msg||''));return}
   lv=Math.min(lv+1,3);if(lv>=3)return reveal();$('fb').innerHTML=fbHTML('hint',(res.msg?res.msg+' ':'')+'<b>Gợi ý:</b> '+(lv===1?st.h1:st.h2))};
 };step()}
// --- tổng hợp ---
function guideSummary(mode){const runs={};S.logs.filter(l=>l.d==='GUIDE'&&(!mode||l.m===mode)).forEach(l=>{const [pid,si]=l.id.split('-');const r=runs[pid]||(runs[pid]={});const k=+si;r[k]=Math.max(r[k]||0,l.lv||0)});
 const fxs={};(S.gdone||[]).filter(g=>!mode||g.mode===mode).forEach(g=>{runs[g.pid]=Object.fromEntries(g.lv.map((v,i)=>[i+1,v]));fxs[g.pid]=g.fx||[]});
 const byT={};Object.entries(runs).forEach(([pid,r])=>{const G=GUIDES[pid];if(!G)return;Object.entries(r).forEach(([i,v])=>{const t=G.steps[i-1].t;(byT[t]=byT[t]||[]).push(v)})});return {runs,byT,fxs}}
function guideVerdict(byT){const avg=t=>byT[t]&&byT[t].length?byT[t].reduce((a,b)=>a+b,0)/byT[t].length:null;const out=[];
 const weak=Object.keys(STEPT).filter(t=>avg(t)!=null&&avg(t)>=1.5),ok=Object.keys(STEPT).filter(t=>avg(t)!=null&&avg(t)<0.5);
 if(!Object.keys(byT).length)return ['Chưa làm bài dẫn nào.'];
 if(weak.length)out.push('Gãy ở: <b>'+weak.map(t=>STEPT[t]).join(', ')+'</b>.');
 if(ok.length)out.push('Tự làm được: '+ok.map(t=>STEPT[t]).join(', ')+'.');
 if(avg('nho')!=null&&avg('nho')<0.5&&((avg('nguoc')||0)>=1.5||(avg('rap')||0)>=1.5))out.push('Em nhớ được hướng chính, nhưng không tự truy ngược và nối với dữ kiện của đề: đúng kiểu yếu ở bài nhiều bước.');
 if((avg('nho')||0)>=1.5)out.push('Chưa nhớ ra hướng chứng minh: luyện lại "muốn chứng minh … thì dùng gì" trước.');
 return out}
function guideCard(){const {runs,byT,fxs}=guideSummary();if(!Object.keys(runs).length)return '';
 const cell=(v,f)=>v==null?'<td>–</td>':`<td><span class="lv lv${v||(f?1:0)}">${v}${f&&!v?'*':''}</span></td>`;
 return `<div class="card"><b>Bài hình dẫn từng bước</b><p class="small mut">Số = mức trợ giúp em cần: 0 tự làm · 0* sai rồi tự sửa khi được bảo xem lại · 1 gợi ý hướng nhìn · 2 gợi ý cụ thể · 3 xem đáp án.</p><div class="scroll"><table><tr><th>Bước</th>${Object.keys(runs).map(p=>`<th>${p}</th>`).join('')}</tr>${Object.keys(STEPT).filter(t=>byT[t]).map(t=>`<tr><td>${STEPT[t]}</td>${Object.keys(runs).map(p=>{const G=GUIDES[p];const idx=G.steps.map((s,i)=>s.t===t?i+1:0).filter(Boolean);if(!idx.length)return '<td></td>';const vs=idx.map(i=>runs[p][i]).filter(x=>x!=null);return vs.length?cell(Math.max(...vs),idx.some(i=>(fxs[p]||[])[i-1])):'<td>–</td>'}).join('')}</tr>`).join('')}</table></div><p class="small" style="margin-top:8px">${guideVerdict(byT).join('<br>')}</p></div>`}
function guideText(){const {runs,byT,fxs}=guideSummary();if(!Object.keys(runs).length)return '';return '\nBài dẫn (mức trợ giúp 0–3, * = tự sửa): '+Object.entries(runs).map(([p,r])=>p+' ['+Object.entries(r).map(([i,v])=>GUIDES[p].steps[i-1].t+':'+v+((fxs[p]||[])[i-1]?'*':'')).join(' ')+']').join(' · ')+'\n'+guideVerdict(byT).join(' ').replace(/<[^>]+>/g,'')}
function guideMenu(){setProg(null);const {runs}=guideSummary('prac');
 app.innerHTML=`<h1>Bài hình dẫn từng bước</h1><div class="card"><p class="small mut">Mỗi bài đi từng bước như chị dẫn. Gợi ý có sẵn nhưng hãy tự nghĩ trước. Làm lại sau 2–3 ngày để thấy mình cần ít gợi ý hơn.</p>${GUIDE_IDS.map(p=>`<button class="btn big" data-g="${p}">${esc(GUIDES[p].name)}${runs[p]?` · lần trước: ${Object.values(runs[p]).filter(v=>v===0).length}/${GUIDES[p].steps.length} bước tự làm`:''}</button>`).join('')}</div><button class="btn" id="h">Về trang chính</button>`;
 $('h').onclick=home;app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>(CURPRAC=true,runGuide)(b.dataset.g,{mode:'prac',title:'Luyện · '+GUIDES[b.dataset.g].name,done:r=>{(S.gdone=S.gdone||[]).push({pid:r.pid,mode:'prac',lv:r.lv,fx:r.fx,t:Date.now()});save();award(1,'Xong bài dẫn '+r.pid,{prac:true});if(r.lv.reduce((a,b)=>a+b,0)<=2)award(1,'Bài dẫn dùng ít gợi ý',{prac:true});hwCheck();guideMenu()}}))}
window.__guide={GUIDES,angKey,factKey,judgeStep};
