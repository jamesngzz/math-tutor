// ================= Đồng bộ dữ liệu về máy chủ (P1: API Next.js) =================
// Thay cho legacy/toan7/src/sync.js (P0.5 gọi thẳng RPC Supabase bằng token trong URL).
// Bây giờ: em mở /s/<token> → máy chủ đặt cookie phiên httpOnly → trang này gọi /api/* cùng domain.
// Trình duyệt không giữ token, không giữ khoá database nào.
const APPV=typeof __APPV__!=='undefined'?__APPV__:'toan7-dev';// build-legacy.mjs gắn mã bản build (ngày + commit) mỗi lần deploy
const SID=Date.now().toString(36)+Math.random().toString(36).slice(2,7);let SEQ=0;
const SYNC={on:()=>!DEMO&&!!(window.__STU&&window.__STU.code),busy:false,last:null,err:null,fails:0,timer:null,auth:true,ready:false};
// mọi sự kiện đều có mã riêng (cid): gửi lại khi mất mạng cũng chỉ lưu 1 lần trên máy chủ
// Ghi sự kiện chỉ lưu hàng chờ, KHÔNG đánh dấu trạng thái cần gửi (trước 14/12 mỗi sự kiện kéo theo một lần PUT
// trạng thái: ~280 lần/phiên). Sự kiện 'log' kèm act = thời gian làm câu thật sự (đã bỏ lúc ẩn tab, ngồi im > 20 giây).
function ev(k,payload){if(k==='screen'){typingReset();actReset()}if(k==='log')payload=Object.assign({},payload,{act:actTake()});if(!S.outbox)S.outbox=[];S.outbox.push(Object.assign({k,t:Date.now(),cid:SID+'-'+(++SEQ),sid:SID,v:APPV},payload));if(S.outbox.length>3000)S.outbox.splice(0,S.outbox.length-3000);const d=DIRTY;save();DIRTY=d;
 if(SYNC.on()&&!SYNC.timer)SYNC.timer=setTimeout(()=>{SYNC.timer=null;flush()},2000)}
async function api(method,path,body,keep){const r=await fetch(path,{method,keepalive:!!keep,credentials:'same-origin',headers:{'Content-Type':'application/json','x-app-version':APPV},body:body===undefined?undefined:JSON.stringify(body)});
 if(r.status===401){SYNC.auth=false;throw new Error('Phiên đăng nhập hết hạn: em đăng nhập lại nhé')}
 const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}
 if(!r.ok){const er=new Error((j&&j.error&&j.error.message)||String(r.status));er.status=r.status;er.body=j;throw er}return j}
// Gộp lịch sử từng câu (S.logs) theo (t, id): không trùng, không mất câu nào
function mergeLogs(logs){if(!Array.isArray(logs)||!logs.length)return false;const k=l=>l.t+'|'+l.id;const seen=new Set(S.logs.map(k));let n=0;
 for(const l of logs)if(l&&l.id&&!seen.has(k(l))){S.logs.push(l);seen.add(k(l));n++}if(n)S.logs.sort((a,b)=>a.t-b.t);return n>0}
// Nhận bản trạng thái của máy chủ (mới hơn bản trên máy này)
function adopt(st,rev,logs){Object.assign(S,{name:st.name||S.name||'',mast:st.mast||{},diag:st.diag||S.diag,flags:st.flags||[],game:st.game||null,hw:st.hw||null,gdone:st.gdone||[],guide:st.guide||null,de:st.de||S.de||null,dang:st.dang||S.dang||null,learn:st.learn||S.learn,learnOld:st.learnOld||S.learnOld});
 mergeLogs(logs);S.srev=rev;save();DIRTY=false}
const snapshot=()=>({v:S.v,app:APPV,name:S.name,mast:S.mast,diag:S.diag,flags:S.flags,game:S.game,hw:S.hw,gdone:S.gdone,guide:S.guide||null,de:S.de||null,dang:S.dang||null,learn:S.learn||null,learnOld:S.learnOld||null,nlogs:S.logs.length,at:Date.now()});
// Nội dung trạng thái (bỏ giờ lưu): chỉ gửi lên khi nội dung khác lần gửi trước.
const snapKey=s=>JSON.stringify(Object.assign({},s,{at:0}));let LASTSENT=null;
// Gộp bản máy chủ vào máy này (máy này ưu tiên khi hoà), không mất gì của bên nào. Trả về true nếu máy này đổi.
function mergeIn(st,rev,logs){const before=snapKey(snapshot());const m=mergeState(snapshot(),st);
 Object.assign(S,{name:m.name,mast:m.mast,diag:m.diag,flags:m.flags,game:m.game,hw:m.hw,gdone:m.gdone,guide:m.guide,de:m.de,dang:m.dang,learn:m.learn,learnOld:m.learnOld});
 mergeLogs(logs);if(rev!=null)S.srev=rev;save();return snapKey(snapshot())!==before}
async function flush(final){if(!SYNC.on()||SYNC.busy||!SYNC.auth)return;SYNC.busy=true;
 try{while(S.outbox&&S.outbox.length){const n=final?30:200;const batch=S.outbox.slice(0,n);const result=await api('POST','/api/events',{events:batch},final);const ack=Array.isArray(result&&result.acknowledged)?new Set(result.acknowledged):(result&&result.rejected===0?new Set(batch.map(x=>x.cid)):new Set());if(result&&Array.isArray(result.dropped))result.dropped.forEach(c=>ack.add(c));S.outbox=S.outbox.filter(x=>!ack.has(x.cid));const d=DIRTY;save();DIRTY=d;if(result&&result.rejected){SYNC.err='Có '+result.rejected+' sự kiện chưa được máy chủ nhận';break}if(final)break}
  if(!final&&SYNC.ready){for(let tries=0;tries<3;tries++){const snap=snapshot(),key=snapKey(snap);if(key===LASTSENT&&!DIRTY)break;DIRTY=false;
   try{const r=await api('PUT','/api/state',{state:snap,baseRev:S.srev||0});S.srev=r.rev;LASTSENT=key;save();DIRTY=false;break}
   catch(e){if(e.status===409&&e.body&&e.body.state){/* máy chủ có bản khác (tab khác, máy khác, lần gửi lúc ẩn tab): gộp rồi gửi lại, không ghi đè */
     const changed=mergeIn(e.body.state,e.body.rev,null);DIRTY=true;ev('sync_merge',{rev:e.body.rev,changed});if(changed&&!CURDIAG&&!CURPRAC&&typeof home==='function')home()}
    else{DIRTY=true;throw e}}}}
  SYNC.last=Date.now();SYNC.err=null;SYNC.fails=0}
 catch(e){SYNC.err=String(e.message||e);SYNC.fails++}finally{SYNC.busy=false;syncDot()}}
// Đóng tab / chuyển tab: gửi ngay (keepalive), không phụ thuộc lần gửi định kỳ đang chạy dở.
// Gửi trùng sự kiện không sao (máy chủ bỏ qua theo cid); hàng chờ giữ nguyên, lần sau gửi lại cho chắc.
// Trang còn sống (chỉ ẩn tab) thì đọc số phiên bản máy chủ trả về: trước 14/12 không đọc → lần gửi sau bị 409 (7 lần/phiên).
function flushFinal(){if(!SYNC.on()||!SYNC.auth)return;const H={'Content-Type':'application/json','x-app-version':APPV};
 if(SYNC.ready&&!SYNC.busy){const snap=snapshot(),key=snapKey(snap);if(key!==LASTSENT||DIRTY){const base=S.srev||0;const body=JSON.stringify({state:snap,baseRev:base});if(body.length<60000){SYNC.busy=true;
  try{fetch('/api/state',{method:'PUT',keepalive:true,credentials:'same-origin',headers:H,body}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.rev&&(S.srev||0)===base){S.srev=j.rev;LASTSENT=key;DIRTY=false;save()}}).catch(()=>{}).finally(()=>{SYNC.busy=false})}catch(e){SYNC.busy=false}}}}
 const ob=(S.outbox||[]).slice(0,30);if(ob.length){try{fetch('/api/events',{method:'POST',keepalive:true,credentials:'same-origin',headers:H,body:JSON.stringify({events:ob})})}catch(e){}}}
// Hai tab cùng máy dùng chung bộ nhớ trình duyệt: quay lại tab này thì gộp phần tab kia vừa lưu (không đè lên nhau).
function mergeFromOtherTab(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(!o||o.v!==2||o===S)return;
 const other=Object.assign({},o,{nlogs:(o.logs||[]).length});const before=snapKey(snapshot());const m=mergeState(snapshot(),other);
 Object.assign(S,{name:m.name,mast:m.mast,diag:m.diag,flags:m.flags,game:m.game,hw:m.hw,gdone:m.gdone,guide:m.guide,de:m.de,dang:m.dang,learn:m.learn,learnOld:m.learnOld});
 mergeLogs(o.logs);if(Array.isArray(o.outbox)&&o.outbox.length){const ids=new Set((S.outbox||[]).map(x=>x.cid));S.outbox=(S.outbox||[]).concat(o.outbox.filter(x=>!ids.has(x.cid)))}
 if(o.srev>(S.srev||0))S.srev=o.srev;save();if(snapKey(snapshot())!==before){ev('tab_merge',{});if(!CURDIAG&&!CURPRAC&&typeof home==='function')home()}}catch(e){}}
// Thời gian làm câu thật sự: tính từ lúc câu hiện ra, cộng các khoảng giữa hai lần thao tác nhưng mỗi khoảng tối đa 20 giây,
// không tính lúc tab bị ẩn. Lưu vào 'act' của sự kiện log (giữ nguyên 'ms' của legacy để đối chiếu).
const ACT={acc:0,last:Date.now()};const ACT_GAP=20000;
function actTick(){const now=Date.now();if(ACT.last!=null)ACT.acc+=Math.min(now-ACT.last,ACT_GAP);ACT.last=document.hidden?null:now}
function actReset(){ACT.acc=0;ACT.last=document.hidden?null:Date.now()}
function actTake(){actTick();const v=Math.round(ACT.acc);ACT.acc=0;return v}
function syncDot(){const d=document.getElementById('sdot');if(!d)return;if(!SYNC.on()){d.className='sdot off';d.title='Chỉ lưu trên máy này';return}
 const q=(S.outbox||[]).length;d.className='sdot '+(SYNC.err?'err':q?'wait':'ok');d.title=SYNC.err?(SYNC.auth?'Chưa gửi được, sẽ thử lại':SYNC.err):q?`Đang chờ gửi ${q} mục`:'Đã lưu lên máy chủ'}
// Mở trang: máy chủ có bản mới hơn (máy mới, hoặc em vừa làm ở máy khác) thì tải về, kể cả lịch sử từng câu.
// Chỉ sau bước này mới bắt đầu lưu trạng thái lên (tránh máy cũ ghi đè bản mới).
async function restore(){if(!SYNC.on()){SYNC.ready=true;return false}let changed=false;
 try{const me=await api('GET','/api/me');const st=me&&me.state;const rev=(me&&me.rev)||0;
  const fresh=!S.logs.length&&!S.name;
  // Lần đầu chạy bản có đồng bộ phiên bản (S.srev chưa có): nếu máy này tiến độ hơn máy chủ thì giữ máy này rồi đẩy lên.
  // Giữ bản trong máy khi nó không thua máy chủ về tiến độ: lần đầu chạy bản đồng bộ (chưa có srev), hoặc máy chủ chỉ
  // hơn số phiên bản do lần gửi lúc đóng trang trước (cùng nội dung). Thua ở bất kỳ chỉ số nào → tải bản máy chủ.
  // Máy mới (chưa có gì): lấy nguyên bản máy chủ. Máy đã có dữ liệu mà máy chủ có bản khác: GỘP hai bản (từ 14/12),
  // không chọn một bỏ một (trước đây có thể mất phần làm trên máy này hoặc máy kia, vd mức nắm tự luyện).
  if(st&&st.at&&fresh){adopt(st,rev,me.logs);ev('restore',{from:st.at,rev});changed=true}
  else if(st&&st.at&&rev!==(S.srev||0)){const loc=mergeIn(st,rev,me.logs);changed=true;DIRTY=loc;ev('restore',{from:st.at,rev,merged:true,local_ahead:loc})}
  else{if(me&&mergeLogs(me.logs))changed=true;if(st&&st.at)S.srev=rev;save()}
  SYNC.restored=true}
 catch(e){SYNC.err=String(e.message||e)}
 SYNC.ready=true;setTimeout(pullGrants,800);return changed}
// Chị thưởng lượt quay trên trang chị → máy chủ giữ "lệnh thưởng" → trang em nhận ở đây.
// Mã từng lần thưởng lưu trong S.game.grantIds (đồng bộ lên máy chủ) nên không cộng 2 lần, kể cả khi đổi máy.
async function pullGrants(){if(!SYNC.on()||!SYNC.ready||!SYNC.auth)return;
 try{const r=await api('GET','/api/grants');const gs=(r&&r.grants)||[];if(!gs.length)return;const g=GS();if(!g.grantIds)g.grantIds=[];
  for(const x of gs)if(!g.grantIds.includes(x.id)){award(x.n,'Chị thưởng: '+x.reason);g.grantIds.push(x.id)}
  save();await flush();await api('POST','/api/grants/ack',{ids:gs.map(x=>x.id)})}catch(e){}}
let TYPING={t0:Date.now(),first:0,edits:0,dels:0,pastes:0,checks:0};
function typingReset(){TYPING={t0:Date.now(),first:0,edits:0,dels:0,pastes:0,checks:0}}
// Chỉ dùng MÃ của em (luật dữ liệu trẻ em): ô "Tên hoặc mã" ở màn chào điền sẵn mã và khoá lại;
// tên đã lưu khác mã thì đổi về mã.
function lockNameToCode(){if(!SYNC.on())return;const code=window.__STU.code;if(S.name&&S.name!==code){S.name=code;save()}
 const fill=()=>{const nm=document.getElementById('nm');if(nm&&!nm.readOnly){nm.value=code;nm.readOnly=true;nm.style.background='#f4f8f5'}};
 new MutationObserver(fill).observe(document.getElementById('app'),{childList:true,subtree:true});fill()}
function syncInit(){lockNameToCode();const lo=document.getElementById('logout');if(lo){lo.hidden=!SYNC.on();lo.onclick=logoutNow}const q=new URLSearchParams(location.search);
 const bt=q.get('bt');if(bt){const sets=bt.split(',').filter(x=>['KC','EQ','TK','HINH','GUIDE'].includes(x));if(sets.length&&(!S.hw||S.hw.key!==bt)){S.hw={key:bt,sets,given:Date.now(),done:{}};ev('homework',{sets})}}
 ev('open',{ua:navigator.userAgent.slice(0,160),w:screen.width,h:screen.height,vw:innerWidth,vh:innerHeight,lang:navigator.language,tz:Intl.DateTimeFormat().resolvedOptions().timeZone,hw:bt||null,demo:DEMO,logs:S.logs.length});
 // từng cú bấm (nút, thẻ, vị trí trên sân): biết em đã chọn gì, đổi ý mấy lần trước khi bấm Kiểm tra
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,a,[data-card],[data-slot],.opt,.tile');if(!b)return;const d=Object.assign({},b.dataset);ev('click',{el:b.id||null,d:Object.keys(d).length?d:null,txt:(b.textContent||'').replace(/\s+/g,' ').trim().slice(0,50),on:b.getAttribute('aria-pressed')})},true);
 // ngồi im quá 60 giây (không chạm chuột, phím) trong lúc làm bài
 let last=Date.now(),idle=false;const act=()=>{actTick();if(idle){idle=false;ev('idle_end',{ms:Date.now()-last})}last=Date.now()};['pointerdown','keydown','wheel'].forEach(k=>document.addEventListener(k,act,{passive:true,capture:true}));
 setInterval(()=>{if(!idle&&!document.hidden&&Date.now()-last>60000){idle=true;ev('idle_start',{after:60000})}},5000);
 // tín hiệu "đang học": 30 giây/lần khi tab đang mở và em không ngồi im → đo thời gian học tích cực chính xác
 setInterval(()=>{if(SYNC.on()&&!idle&&!document.hidden&&document.hasFocus())ev('hb',{})},30000);
 let hidAt=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){actTick();hidAt=Date.now();ev('vis',{s:'hidden'});flushFinal()}else{ACT.last=Date.now();ev('vis',{s:'visible',away:hidAt?Date.now()-hidAt:0});mergeFromOtherTab()}});
 window.addEventListener('focus',()=>{if(!document.hidden)mergeFromOtherTab()});
 window.addEventListener('pagehide',()=>{ev('close',{});flushFinal()});
 window.addEventListener('online',()=>{SYNC.fails=0;flush()});
 // chuyển sang ứng dụng khác (máy tính, chat…) trong khi tab vẫn hiện: khác với rời tab
 let blurAt=0;window.addEventListener('blur',()=>{if(!document.hidden){blurAt=Date.now();ev('blur',{})}});
 window.addEventListener('focus',()=>{if(blurAt){ev('focus',{away:Date.now()-blurAt});blurAt=0}});
 // quá trình gõ của từng câu: bao lâu mới gõ, sửa bao nhiêu lần, có dán không
 document.addEventListener('input',e=>{const t=e.target;if(!t||t.tagName!=='INPUT')return;const q=TYPING;const now=Date.now();if(!q.first)q.first=now;q.edits++;if(e.inputType&&e.inputType.startsWith('delete'))q.dels++},true);
 document.addEventListener('paste',e=>{const t=e.target;if(!t||t.tagName!=='INPUT')return;TYPING.pastes++;ev('paste',{len:((e.clipboardData&&e.clipboardData.getData('text'))||'').length})},true);
 // bấm Kiểm tra: ghi kèm giá trị mọi ô em đã điền (bảng thống kê, ô số đo góc, tên góc…) và số liệu gõ
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#chk,#okr');if(!b)return;
  const vals=[...app.querySelectorAll('input')].filter(x=>!x.closest('.kp')).map(x=>(x.dataset.v!=null?'v'+x.dataset.v:x.id||x.className||'in')+'='+String(x.value).slice(0,40));
  const q=TYPING,now=Date.now();ev('check',{btn:b.id,since_ms:now-q.t0,first_ms:q.first?q.first-q.t0:null,edits:q.edits,dels:q.dels,pastes:q.pastes,checks:++q.checks,inputs:vals.length?vals:null})},true);
 // gửi đều: 15 giây một lần; lỗi thì thử lại thưa dần
 setInterval(()=>{if(SYNC.fails<3||Date.now()%(60000)<15000)flush()},15000);
 setInterval(()=>{if(!document.hidden)pullGrants()},60000);save()}
// Đăng xuất: gửi nốt hàng chờ, xoá phiên trên máy chủ, về màn đăng nhập. Phần chưa gửi kịp vẫn nằm trong máy, lần sau gửi tiếp.
async function logoutNow(){const b=document.getElementById('logout');if(b)b.disabled=true;ev('logout',{});try{if(SYNC.busy)await new Promise(r=>setTimeout(r,1500));await flush()}catch(e){}
 try{await fetch('/api/logout',{method:'POST',credentials:'same-origin'})}catch(e){}location.replace('/')}
// Cho test (Playwright): script này chạy trong phạm vi riêng, test không gọi thẳng được biến bên trong.
window.__sync={ready:()=>SYNC.ready,save:()=>save(),award:(n,why)=>award(n,why),srev:()=>S.srev};
