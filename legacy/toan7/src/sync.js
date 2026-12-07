// ================= Đồng bộ dữ liệu về máy chủ (Supabase) =================
// Điền CONFIG sau khi tạo project Supabase (xem DEPLOY.md). Để trống thì web chạy như cũ, chỉ lưu trên máy.
// Mỗi em có link riêng: https://<web>/?t=<mã bí mật của em>. Mã này nằm trong bảng students.
const CONFIG={SUPA_URL:'',SUPA_KEY:''};
const APPV='toan7-2026-12-07c';
const SID=Date.now().toString(36)+Math.random().toString(36).slice(2,7);let SEQ=0;
const SYNC={on:()=>!DEMO&&!!(CONFIG.SUPA_URL&&CONFIG.SUPA_KEY&&S.token),busy:false,last:null,err:null,fails:0,timer:null};
// mọi sự kiện đều có mã riêng (cid): gửi lại khi mất mạng cũng chỉ lưu 1 lần trên máy chủ
function ev(k,payload){if(!S.outbox)S.outbox=[];S.outbox.push(Object.assign({k,t:Date.now(),cid:SID+'-'+(++SEQ),sid:SID,v:APPV},payload));if(S.outbox.length>3000)S.outbox.splice(0,S.outbox.length-3000);save();
 if(SYNC.on()&&!SYNC.timer)SYNC.timer=setTimeout(()=>{SYNC.timer=null;flush()},2000)}
async function rpc(fn,body,keep){const r=await fetch(CONFIG.SUPA_URL.replace(/\/$/,'')+'/rest/v1/rpc/'+fn,{method:'POST',keepalive:!!keep,headers:{'Content-Type':'application/json',apikey:CONFIG.SUPA_KEY,Authorization:'Bearer '+CONFIG.SUPA_KEY},body:JSON.stringify(body)});if(!r.ok)throw new Error(fn+' '+r.status+' '+(await r.text()).slice(0,200));const t=await r.text();return t?JSON.parse(t):null}
const snapshot=()=>({v:S.v,app:APPV,name:S.name,mast:S.mast,diag:S.diag,flags:S.flags,game:S.game,hw:S.hw,gdone:S.gdone,nlogs:S.logs.length,at:Date.now()});
async function flush(final){if(!SYNC.on()||SYNC.busy)return;SYNC.busy=true;
 try{while(S.outbox&&S.outbox.length){const n=final?30:200;const batch=S.outbox.slice(0,n);await rpc('log_events',{p_token:S.token,p_events:batch},final);S.outbox.splice(0,batch.length);save();if(final)break}
  if(DIRTY&&!final){DIRTY=false;await rpc('save_state',{p_token:S.token,p_state:snapshot()})}SYNC.last=Date.now();SYNC.err=null;SYNC.fails=0}
 catch(e){SYNC.err=String(e.message||e);SYNC.fails++}finally{SYNC.busy=false;syncDot()}}
function syncDot(){const d=document.getElementById('sdot');if(!d)return;if(!SYNC.on()){d.className='sdot off';d.title='Chỉ lưu trên máy này';return}
 const q=(S.outbox||[]).length;d.className='sdot '+(SYNC.err?'err':q?'wait':'ok');d.title=SYNC.err?'Chưa gửi được, sẽ thử lại':q?`Đang chờ gửi ${q} mục`:'Đã lưu lên máy chủ'}
async function restore(){if(!SYNC.on())return false;try{const st=await rpc('load_state',{p_token:S.token});if(st&&st.at&&(!S.logs.length&&!S.name)){Object.assign(S,{name:st.name||'',mast:st.mast||{},diag:st.diag||S.diag,flags:st.flags||[],game:st.game||null,hw:st.hw||null,gdone:st.gdone||[]});save();ev('restore',{from:st.at});return true}}catch(e){SYNC.err=String(e.message||e)}return false}
function syncInit(){const q=new URLSearchParams(location.search);const t=q.get('t');if(t&&/^[A-Za-z0-9_-]{6,64}$/.test(t))S.token=t;
 const bt=q.get('bt');if(bt){const sets=bt.split(',').filter(x=>['KC','EQ','TK','HINH','GUIDE'].includes(x));if(sets.length&&(!S.hw||S.hw.key!==bt)){S.hw={key:bt,sets,given:Date.now(),done:{}};ev('homework',{sets})}}
 ev('open',{ua:navigator.userAgent.slice(0,160),w:screen.width,h:screen.height,vw:innerWidth,lang:navigator.language,tz:Intl.DateTimeFormat().resolvedOptions().timeZone,hw:bt||null,demo:DEMO,logs:S.logs.length});
 // từng cú bấm (nút, thẻ, vị trí trên sân): biết em đã chọn gì, đổi ý mấy lần trước khi bấm Kiểm tra
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,a,[data-card],[data-slot],.opt,.tile');if(!b)return;const d=Object.assign({},b.dataset);ev('click',{el:b.id||null,d:Object.keys(d).length?d:null,txt:(b.textContent||'').replace(/\s+/g,' ').trim().slice(0,50),on:b.getAttribute('aria-pressed')})},true);
 // ngồi im quá 60 giây (không chạm chuột, phím) trong lúc làm bài
 let last=Date.now(),idle=false;const act=()=>{if(idle){idle=false;ev('idle_end',{ms:Date.now()-last})}last=Date.now()};['pointerdown','keydown','wheel'].forEach(k=>document.addEventListener(k,act,{passive:true,capture:true}));
 setInterval(()=>{if(!idle&&!document.hidden&&Date.now()-last>60000){idle=true;ev('idle_start',{after:60000})}},5000);
 let hidAt=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){hidAt=Date.now();ev('vis',{s:'hidden'});flush(true)}else{ev('vis',{s:'visible',away:hidAt?Date.now()-hidAt:0})}});
 window.addEventListener('pagehide',()=>{ev('close',{});flush(true)});
 // gửi đều: 15 giây một lần; lỗi thì thử lại thưa dần
 setInterval(()=>{if(SYNC.fails<3||Date.now()%(60000)<15000)flush()},15000);save()}
