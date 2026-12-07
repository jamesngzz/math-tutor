// ================= Phần 4: hình — bản đồ kiến thức × độ sâu =================
const NODE={G1:'Góc đối đỉnh, kề bù',G2:'Tia phân giác',G3:'Tính chất hai đường thẳng song song',G4:'Dấu hiệu hai đường thẳng song song',G5:'Tổng ba góc, tam giác vuông',G6:'Suy ra cạnh, góc tương ứng',G7:'Trường hợp c.c.c',G8:'Trường hợp c.g.c',G9:'Trường hợp g.c.g',G10:'Tam giác vuông: cạnh huyền – góc nhọn',G11:'Tam giác cân',G12:'Đường trung trực',G13:'Trung điểm',G14:'Vuông góc từ hai góc kề bù bằng nhau'};
const DEPTH={0:'Nhận trường hợp trên hình',1:'Chứng minh 1 bước (đủ dữ kiện)',2:'2 bước (phải suy ra 1 dữ kiện trước)',3:'3 bước trở lên (đi vòng, dùng câu trước)'};
// --- hình hai tam giác có đánh dấu (toạ độ màn hình) ---
function pairFig(m){const T=m.pts||{A:[46,24],B:[14,150],C:[176,150]};const off=225,sx=18;const names=[['A','B','C'],['D','E','F']];
 let o=`<svg viewBox="0 0 440 185" width="420">`;const P=(t,k)=>{const p=T[names[0][names[t].indexOf(k)]];return [p[0]+t*off+sx,p[1]+4]};
 const ln=(a,b)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="currentColor" stroke-width="1.7"/>`;
 for(let t=0;t<2;t++){const [a,b,c]=names[t].map(k=>P(t,k));o+=ln(a,b)+ln(b,c)+ln(c,a);
  const map={};names[t].forEach((k,i)=>map[names[0][i]]=P(t,k));
  Object.entries(m.sides||{}).forEach(([s,n])=>{const p=map[s[0]],q=map[s[1]];const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;const L=Math.hypot(q[0]-p[0],q[1]-p[1]);const ux=(q[0]-p[0])/L,uy=(q[1]-p[1])/L,vx=-uy,vy=ux;
   for(let k=0;k<n;k++){const d=(k-(n-1)/2)*5;o+=`<line x1="${mx+ux*d-vx*7}" y1="${my+uy*d-vy*7}" x2="${mx+ux*d+vx*7}" y2="${my+uy*d+vy*7}" stroke="var(--teal)" stroke-width="2"/>`}});
  Object.entries(m.ang||{}).forEach(([v,n])=>{const V=map[v];const oth=names[0].filter(x=>x!==v).map(x=>map[x]);const a1=Math.atan2(oth[0][1]-V[1],oth[0][0]-V[0]),a2=Math.atan2(oth[1][1]-V[1],oth[1][0]-V[0]);let s=a1,e=a2;let d=e-s;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
   for(let k=0;k<n;k++){const r=16+k*5;const x1=V[0]+r*Math.cos(s),y1=V[1]+r*Math.sin(s),x2=V[0]+r*Math.cos(s+d),y2=V[1]+r*Math.sin(s+d);o+=`<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0 ${d>0?1:0} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="var(--teal)" stroke-width="2"/>`}});
  if(m.right){const V=map[m.right];const oth=names[0].filter(x=>x!==m.right).map(x=>map[x]);const u=oth.map(q=>{const L=Math.hypot(q[0]-V[0],q[1]-V[1]);return [(q[0]-V[0])/L*11,(q[1]-V[1])/L*11]});o+=`<path d="M${V[0]+u[0][0]},${V[1]+u[0][1]} L${V[0]+u[0][0]+u[1][0]},${V[1]+u[0][1]+u[1][1]} L${V[0]+u[1][0]},${V[1]+u[1][1]}" fill="none" stroke="currentColor" stroke-width="1.4"/>`}
  names[t].forEach((k,i)=>{const p=P(t,k),c=[(T.A[0]+T.B[0]+T.C[0])/3+t*off+sx,(T.A[1]+T.B[1]+T.C[1])/3+4];const dx=p[0]-c[0],dy=p[1]-c[1],L=Math.hypot(dx,dy);o+=`<text x="${(p[0]+dx/L*14-5).toFixed(0)}" y="${(p[1]+dy/L*14+5).toFixed(0)}" font-size="15" font-weight="700" fill="currentColor">${k}</text>`})}
 return o+'</svg>'}
const RIGHT={A:[20,30],B:[20,150],C:[180,150]};
const CASEOPTS=['c.c.c','c.g.c','g.c.g','Cạnh huyền – góc nhọn','Chưa đủ để kết luận'];
const rec=(id,marks,ans,node,sol)=>({d:'HINH',id,kind:'mcq',noShuffle:true,node,depth:0,ctx:`Hai tam giác có các cạnh, góc được đánh dấu bằng nhau (cùng số gạch hoặc cùng số cung là bằng nhau).${pairFig(marks)}`,q:'Hai tam giác này bằng nhau theo trường hợp nào?',opts:CASEOPTS.map((t,i)=>ans.includes(i)?{t,ok:1}:{t,err:'K'}),sol,reveal:true});
const GEO_REC=[
 rec('R1',{sides:{AB:1,BC:2,CA:3}},[0],['G7'],'Ba cặp cạnh bằng nhau ⇒ c.c.c.'),
 rec('R2',{sides:{AB:1,CA:2},ang:{A:1}},[1],['G8'],'Góc A nằm giữa hai cạnh AB và AC ⇒ c.g.c.'),
 rec('R3',{sides:{AB:1,BC:2},ang:{A:1}},[4],['G8'],'Góc A không nằm giữa hai cạnh AB và BC (góc xen giữa là góc B), nên chưa kết luận được.'),
 rec('R4',{sides:{BC:1},ang:{B:1,C:2}},[2],['G9'],'Cạnh BC nằm giữa hai góc B và C ⇒ g.c.g.'),
 rec('R5',{ang:{A:1,B:2,C:3}},[4],['G9'],'Ba góc bằng nhau chưa đủ: hai tam giác có thể to nhỏ khác nhau.'),
 rec('R6',{pts:RIGHT,sides:{AC:1},ang:{C:1},right:'B'},[3,2],['G10'],'Hai tam giác vuông có cạnh huyền AC và một góc nhọn bằng nhau ⇒ cạnh huyền – góc nhọn.'),
 rec('R7',{sides:{AB:1,BC:2},ang:{B:1}},[1],['G8'],'Góc B nằm giữa hai cạnh AB và BC ⇒ c.g.c.'),
 rec('R8',{sides:{CA:1,BC:2},ang:{A:1}},[4],['G8'],'Góc A không nằm giữa CA và BC (góc xen giữa là góc C), nên chưa kết luận được.')];
// --- hai đường thẳng song song ---
const FIG_PAR=(()=>{const A=[120,70],B=[120+92,70+160],ux=1,L=(x1,y1,x2,y2,c='currentColor')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.7"/>`;
 let o=`<svg viewBox="0 0 380 290" width="380">`+L(20,70,360,70)+L(20,230,360,230)+L(120-29,70-50,212+29,230+50);
 o+=`<text x="345" y="62" font-size="15" font-style="italic" fill="currentColor">a</text><text x="345" y="222" font-size="15" font-style="italic" fill="currentColor">b</text><text x="248" y="284" font-size="15" font-style="italic" fill="currentColor">c</text>`;
 o+=`<circle cx="${A[0]}" cy="${A[1]}" r="3" fill="currentColor"/><text x="${A[0]-22}" y="${A[1]-8}" font-size="15" font-weight="700" fill="currentColor">A</text><circle cx="${B[0]}" cy="${B[1]}" r="3" fill="currentColor"/><text x="${B[0]-24}" y="${B[1]+20}" font-size="15" font-weight="700" fill="currentColor">B</text>`;
 const lab=(p,ang,r,t)=>`<text x="${(p[0]+r*Math.cos(ang)).toFixed(1)}" y="${(p[1]+r*Math.sin(ang)).toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="13" font-weight="600" fill="var(--teal)">${t}</text>`;
 const cd=Math.atan2(160,92),cu=cd+Math.PI;const mid=(a,b)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return a+d/2};
 const b1=mid(0,cd),b2=mid(0,cu),b3=mid(Math.PI,cu);
 o+=lab(A,b1,22,'1')+lab(A,b1,46,'60°')+lab(B,b1,22,'1')+lab(B,b2,22,'2')+lab(B,b3,22,'3');
 return o+'</svg>'})();
const PARCTX=`Cho a // b. Đường thẳng c cắt a tại A, cắt b tại B (hình).${FIG_PAR}`;
const tm=(id,node,depth,ctx,q,rows,num,sol)=>({d:'HINH',id,kind:'thm',node,depth,ctx,q,rows,num,sol,reveal:true});
const mq=(id,node,depth,ctx,q,opts,sol,extra={})=>Object.assign({d:'HINH',id,kind:'mcq',node,depth,ctx,q,opts,sol,reveal:true},extra);
const mu=(id,node,depth,ctx,q,opts,sol)=>({d:'HINH',id,kind:'multi',node,depth,ctx,q,opts,sol,reveal:true});
const GEO_PAR=[
 tm('PAR1',['G3','G1'],1,PARCTX,'Biết ∠A₁ = 60°. Tính ∠B₃. Cần dùng tính chất nào để giải bài?',[['Hai góc so le trong',['Có']],['Hai góc đối đỉnh',['Không dùng','Có']],['Hai góc kề bù',['Không dùng','Có']],['Tổng ba góc trong tam giác',['Không dùng']]],{lab:'∠B₃ =',ans:new F(60),unit:'°'},'∠B₃ và ∠A₁ là hai góc so le trong, a // b nên ∠B₃ = ∠A₁ = 60°.'),
 tm('PAR2',['G3','G1'],1,PARCTX,'Biết ∠A₁ = 60°. Tính ∠B₂. Cần dùng tính chất nào để giải bài?',[['Hai góc đồng vị',['Có','Không dùng']],['Hai góc kề bù',['Có']],['Hai góc so le trong',['Không dùng','Có']],['Tổng ba góc trong tam giác',['Không dùng']]],{lab:'∠B₂ =',ans:new F(120),unit:'°'},'∠B₁ = ∠A₁ = 60° (đồng vị); ∠B₂ kề bù với ∠B₁ nên ∠B₂ = 180° − 60° = 120°.'),
 mq('PAR3',['G4'],1,`Đường thẳng c cắt hai đường thẳng a và b tại A và B (hình giống trên, nhưng chưa biết a // b).${FIG_PAR}`,'Biết ∠A₁ = 60° và ∠B₃ = 60°. Kết luận nào đúng?',[{t:'a // b vì có hai góc so le trong bằng nhau',ok:1},{t:'a // b vì có hai góc đối đỉnh bằng nhau',err:'K'},{t:'Chưa kết luận được a và b có song song không',err:'K'},{t:'a ⊥ b',err:'K'}],'∠A₁ và ∠B₃ ở vị trí so le trong và bằng nhau ⇒ a // b.'),
 mq('PAR4',['G4'],1,'','Đường thẳng a ⊥ c và đường thẳng b ⊥ c. Kết luận nào đúng?',[{t:'a // b',ok:1},{t:'a ⊥ b',err:'K'},{t:'a và b cắt nhau',err:'K'},{t:'Chưa kết luận được',err:'K'}],'Hai đường thẳng cùng vuông góc với một đường thẳng thứ ba thì song song với nhau.')];
// --- các bài từ đề cương ---
const FIG_A0=fig({A:[3,4.2],B:[0,0],C:[6,0],M:[3,0]},[['A','B'],['A','C'],['B','C'],['A','M']],{A:[-5,-8],B:[-16,14],C:[6,14],M:[-5,18]});
const CTX_A0=`<b>Đề 2 – Bài 4:</b> Cho △ABC có AB = AC. Gọi M là trung điểm của BC. a) Chứng minh △ABM = △ACM. b) Chứng minh AM ⊥ BC.${FIG_A0}`;
const GEO_A=[
 mq('PA-b1',['G14'],2,CTX_A0,'Câu b: muốn chứng minh AM ⊥ BC, cần chứng minh điều gì?',[{t:'∠AMB = 90°',ok:1},{t:'AB = AC',err:'L'},{t:'MB = MC',err:'L'},{t:'AM là cạnh chung',err:'L'}],'AM ⊥ BC nghĩa là góc tạo bởi AM và BC bằng 90°, ví dụ ∠AMB = 90°. Các điều kia đã có, nhưng không trực tiếp cho góc vuông.'),
 mq('PA-b2',['G6'],2,CTX_A0,'Từ câu a (△ABM = △ACM) suy ra được điều gì giúp chứng minh câu b?',[{t:'∠AMB = ∠AMC (hai góc tương ứng)',ok:1},{t:'∠BAM = ∠ACM',err:'K'},{t:'∠AMB = ∠ABM',err:'K'},{t:'AM = BC',err:'K'}],'Đỉnh tương ứng: A↔A, B↔C, M↔M, nên ∠AMB = ∠AMC.'),
 mq('PA-b3',['G1','G14'],2,CTX_A0,'Biết ∠AMB = ∠AMC và hai góc này kề bù. Suy ra:',[{t:'∠AMB = ∠AMC = 90°',ok:1},{t:'∠AMB = ∠AMC = 180°',err:'K'},{t:'∠AMB = ∠AMC = 45°',err:'K'},{t:'Chưa suy ra được gì',err:'K'}],'Hai góc kề bù có tổng 180°, lại bằng nhau, nên mỗi góc bằng 90° ⇒ AM ⊥ BC.')];
const FIG_GB2=fig({A:[0,0],B:[0,3],C:[4,0],D:[1.5,0],E:[2.4,1.2],F:[0,-2]},[['B','F'],['A','C'],['B','C'],['B','D'],['E','F']],{A:[-16,8],B:[-16,-4],C:[8,14],D:[2,18],E:[8,-6],F:[-16,10]},{s:48});
const CTX_B2=`<b>Đề 4 – Bài 4:</b> Cho △ABC vuông tại A. Tia phân giác của góc B cắt AC tại D. Trên cạnh BC lấy E sao cho BE = BA (đã chứng minh: △ABD = △EBD, DE = DA, DE ⊥ BC). Gọi F là giao điểm của tia BA và tia ED. Chứng minh DF = DC.${FIG_GB2}`;
const GEO_B=[
 mq('GB-d1',['G6'],3,CTX_B2,'DF và DC là cạnh của hai tam giác nào cần chứng minh bằng nhau?',[{t:'△ADF và △EDC',ok:1},{t:'△ABD và △EBD',err:'L'},{t:'△BDF và △BDC',err:'L'},{t:'△ADE và △FDC',err:'L'}],'Cần hai tam giác mà DF và DC là hai cạnh tương ứng: △ADF (chứa DF) và △EDC (chứa DC).'),
 mu('GB-d2',['G9','G1'],3,CTX_B2,'Chọn <b>tất cả</b> các điều cần có (và đã có) để △ADF = △EDC:',[{t:'∠DAF = ∠DEC = 90°',ok:1},{t:'DA = DE',ok:1},{t:'∠ADF = ∠EDC',ok:1},{t:'DF = DC',err:'V'},{t:'AF = EC',err:'V'}],'Có: hai góc vuông tại A và E, DA = DE (đã chứng minh), ∠ADF = ∠EDC (đối đỉnh). DF = DC là điều cần chứng minh; AF = EC chưa có.'),
 mq('GB-d3',['G1'],3,CTX_B2,'Vì sao ∠ADF = ∠EDC?',[{t:'Hai góc đối đỉnh',ok:1},{t:'Hai góc kề bù',err:'K'},{t:'Vì DF = DC',err:'V'},{t:'Nhìn hình thấy bằng nhau',err:'S'}],'F, D, E thẳng hàng và A, D, C thẳng hàng nên ∠ADF và ∠EDC đối đỉnh.')];
const FIG_PC=fig({A:[3,4],B:[0,0],C:[6,0],D:[3,0],M:[3,-4]},[['A','B'],['A','C'],['B','C'],['A','M'],['B','M']],{A:[-5,-8],B:[-16,6],C:[6,6],D:[6,16],M:[-5,18]},{s:40});
const CTX_PC=`<b>Đề 3 – Bài 4:</b> Cho △ABC cân tại A. D là trung điểm của BC. Trên tia đối của tia DA lấy M sao cho DM = DA. Chứng minh AC // BM.${FIG_PC}`;
const GEO_C=[
 mq('PC1',['G4'],3,CTX_PC,'Để chứng minh AC // BM, em cần cặp góc nào bằng nhau?',[{t:'∠DAC = ∠DMB',ok:1},{t:'∠ACD = ∠MBD',ok:1},{t:'∠BAC = ∠ABM',err:'L'},{t:'∠ADC = ∠MDB',err:'L'}],'∠DAC và ∠DMB (hoặc ∠ACD và ∠MBD) là cặp góc so le trong. ∠ADC = ∠MDB là hai góc đối đỉnh, luôn bằng nhau, không cho biết AC // BM.'),
 mq('PC2',['G6'],3,CTX_PC,'Muốn có cặp góc so le trong đó bằng nhau, em chứng minh hai tam giác nào bằng nhau?',[{t:'△ADC và △MDB',ok:1},{t:'△ABD và △ACD',err:'L'},{t:'△ABM và △ACM',err:'L'},{t:'△ABC và △MBC',err:'L'}],'∠DAC thuộc △ADC, ∠DMB thuộc △MDB.'),
 mu('PC3',['G8','G13'],3,CTX_PC,'Chọn <b>tất cả</b> các điều cần có (và đã có) để △ADC = △MDB:',[{t:'DA = DM',ok:1},{t:'DC = DB',ok:1},{t:'∠ADC = ∠MDB',ok:1},{t:'AC = MB',err:'V'},{t:'∠DAC = ∠DMB',err:'V'}],'DA = DM (giả thiết), DC = DB (D là trung điểm), ∠ADC = ∠MDB (đối đỉnh) ⇒ c.g.c. AC = MB và ∠DAC = ∠DMB là thứ suy ra sau.'),
 mq('PC4',['G1'],3,CTX_PC,'Vì sao ∠ADC = ∠MDB?',[{t:'Hai góc đối đỉnh',ok:1},{t:'Hai góc kề bù',err:'K'},{t:'Vì AC // BM',err:'V'},{t:'Nhìn hình thấy bằng nhau',err:'S'}],'A, D, M thẳng hàng và B, D, C thẳng hàng ⇒ ∠ADC và ∠MDB đối đỉnh.')];
const FIG_PD=fig({A:[3,5],B:[0,0],C:[6,0],D:[4.412,2.647],E:[1.588,2.647]},[['A','B'],['A','C'],['B','C'],['B','D'],['C','E'],['D','E']],{A:[-5,-8],B:[-16,14],C:[6,14],D:[8,0],E:[-18,0]},{s:42});
const CTX_PD=`<b>Đề 6 – Bài 3:</b> Cho △ABC cân tại A (∠A < 90°). Kẻ BD ⊥ AC (D ∈ AC), CE ⊥ AB (E ∈ AB). a) Chứng minh △ADE cân. b) Chứng minh DE // BC.${FIG_PD}`;
const GEO_D=[
 mq('PD1',['G11'],2,CTX_PD,'Câu a: muốn chứng minh △ADE cân tại A, cần chứng minh điều gì?',[{t:'AD = AE',ok:1},{t:'DE = BC',err:'L'},{t:'∠ADE = 90°',err:'L'},{t:'BD = CE',err:'L'}],'Tam giác cân tại A khi hai cạnh bên AD và AE bằng nhau.'),
 mq('PD2',['G6'],2,CTX_PD,'AD = AE suy ra từ hai tam giác nào bằng nhau?',[{t:'△ABD và △ACE',ok:1},{t:'△BDC và △CEB',ok:1},{t:'△ADE và △ABC',err:'L'},{t:'△ABD và △BDC',err:'L'}],'Cách 1: △ABD = △ACE ⇒ AD = AE. Cách 2: △BDC = △CEB ⇒ CD = BE ⇒ AD = AE.'),
 mq('PD3',['G10','G11'],2,CTX_PD,'△ABD và △ACE (vuông tại D và E) bằng nhau theo trường hợp nào, dựa trên những gì?',[{t:'Cạnh huyền – góc nhọn: AB = AC, ∠A chung',ok:1},{t:'Cạnh huyền – góc nhọn: AB = AC, ∠ABD = ∠ACE',err:'V'},{t:'c.g.c: AB = AC, ∠A chung, AD = AE',err:'V'},{t:'c.c.c',err:'K'}],'AB = AC (△ABC cân), ∠A là góc chung ⇒ cạnh huyền – góc nhọn. ∠ABD = ∠ACE và AD = AE là thứ suy ra sau.'),
 mq('PD4',['G4'],3,CTX_PD,'Câu b: muốn có DE // BC, em dùng cặp góc nào bằng nhau?',[{t:'∠ADE = ∠ACB',ok:1},{t:'∠AED = ∠ABC',ok:1},{t:'∠ADE = ∠AED',err:'L'},{t:'∠DBC = ∠ECB',err:'L'}],'∠ADE và ∠ACB (hoặc ∠AED và ∠ABC) ở vị trí đồng vị.'),
 mq('PD5',['G11','G5'],3,CTX_PD,'Vì sao ∠ADE = ∠ACB?',[{t:'Cả hai đều bằng (180° − ∠A) : 2, vì △ADE và △ABC cùng cân tại A',ok:1},{t:'Vì DE // BC',err:'V'},{t:'Hai góc đối đỉnh',err:'K'},{t:'Hai góc so le trong',err:'K'}],'Tam giác cân có hai góc đáy bằng nhau, mỗi góc bằng (180° − góc ở đỉnh) : 2.')];
const FIG_PE=fig({A:[1,3],B:[0,0],C:[4,0],M:[2,0],D:[3,-3]},[['A','B'],['A','C'],['B','C'],['A','D'],['C','D']],{A:[-6,-8],B:[-16,6],C:[6,6],M:[-14,18],D:[6,10]},{s:42});
const CTX_PE=`<b>Đề 14 – Bài 4:</b> Cho △ABC, M là trung điểm của BC. Trên tia đối của tia MA lấy D sao cho MD = MA. a) Chứng minh △AMB = △DMC. b) Chứng minh AB // CD.${FIG_PE}`;
const GEO_E=[
 mu('PE1',['G8','G13','G1'],1,CTX_PE,'Chọn <b>tất cả</b> các điều cần có (và đã có) để △AMB = △DMC:',[{t:'MA = MD',ok:1},{t:'MB = MC',ok:1},{t:'∠AMB = ∠DMC',ok:1},{t:'AB = DC',err:'V'},{t:'∠MAB = ∠MDC',err:'V'}],'MA = MD (giả thiết), MB = MC (M là trung điểm), ∠AMB = ∠DMC (đối đỉnh) ⇒ c.g.c.'),
 mq('PE2',['G4','G6'],2,CTX_PE,'Câu b: vì sao AB // CD?',[{t:'∠MAB = ∠MDC (hai góc tương ứng), là cặp góc so le trong',ok:1},{t:'Vì AB = CD',err:'L'},{t:'Vì ∠AMB = ∠DMC',err:'L'},{t:'Vì M là trung điểm BC',err:'L'}],'Từ câu a, ∠MAB = ∠MDC; hai góc này ở vị trí so le trong ⇒ AB // CD.')];

// --- câu thẳng 1 bước cho các mảnh chỉ xuất hiện trong bài dài: để tách "không biết" với "biết mà không nối được" ---
const GEO_S=[
 mq('S6',['G6'],1,'','Biết △ABC = △MNP. Cạnh nào bằng cạnh BC?',[{t:'NP',ok:1},{t:'MN',err:'K'},{t:'MP',err:'K'},{t:'Chưa biết được',err:'K'}],'Viết theo thứ tự đỉnh tương ứng: A↔M, B↔N, C↔P, nên BC = NP.'),
 mq('S6b',['G6'],1,'','Biết △ABC = △MNP. Góc nào bằng ∠ACB?',[{t:'∠MPN',ok:1},{t:'∠MNP',err:'K'},{t:'∠NMP',err:'K'},{t:'Chưa biết được',err:'K'}],'C↔P nên ∠ACB = ∠MPN.'),
 mq('S5',['G5'],1,'','△ABC vuông tại A, ∠B = 35°. Tính ∠C.',[{t:'55°',ok:1},{t:'145°',err:'K'},{t:'35°',err:'K'},{t:'65°',err:'K'}],'Trong tam giác vuông, hai góc nhọn có tổng 90°: ∠C = 90° − 35° = 55°.'),
 mq('S11',['G11'],1,'','△ABC cân tại A, ∠B = 70°. Tính ∠A.',[{t:'40°',ok:1},{t:'70°',err:'K'},{t:'55°',err:'K'},{t:'110°',err:'K'}],'Tam giác cân tại A thì ∠C = ∠B = 70°, nên ∠A = 180° − 70° − 70° = 40°.'),
 mq('S12',['G12'],1,'','Điểm M nằm trên đường trung trực của đoạn thẳng AB. Kết luận nào chắc chắn đúng?',[{t:'MA = MB',ok:1},{t:'M là trung điểm của AB',err:'K'},{t:'MA ⊥ AB',err:'K'},{t:'Chưa kết luận được',err:'K'}],'Điểm nằm trên đường trung trực thì cách đều hai đầu mút: MA = MB. M chưa chắc nằm trên AB.'),
 mq('S14',['G14'],1,'','Ba điểm B, H, C thẳng hàng (H nằm giữa B và C). Biết ∠AHB = ∠AHC. Kết luận nào đúng?',[{t:'AH ⊥ BC',ok:1},{t:'H là trung điểm của BC',err:'L'},{t:'AH là tia phân giác của ∠BAC',err:'L'},{t:'Chưa kết luận được',err:'K'}],'∠AHB và ∠AHC kề bù và bằng nhau nên mỗi góc bằng 90°, vậy AH ⊥ BC.')];
// --- gắn nhãn cho các câu cũ founder đánh giá tốt ---
const TAG={'GA-b1':[['G6'],2],'GA-b2':[['G10'],2],'GA-a':[['G7','G13'],1],'GA-a2':[['G13'],1],'GA-b3':[['G10'],2],'GA-b4':[['G6'],2],'GA-b5':[['G6'],2],'GB-a':[['G8','G2'],1],'GB-minh':[['G7'],1],'GB-lan':[['G8'],1],'GB-b1':[['G14'],2],'GB-b2':[['G6'],2],'GB-c1':[['G12'],3],'GB-c2':[['G12'],3],'P1':[['G7'],1],'P2':[['G8','G5'],1],'P3':[['G9'],1]};
const GEO_OLD=Object.entries(TAG).map(([id,[node,depth]])=>Object.assign({},HSL.find(x=>x.id===id),{d:'HINH',node,depth,reveal:true}));
const GEO=[...GEO_REC,...GEO_PAR,...GEO_S,...GEO_OLD,...GEO_A,...GEO_B,...GEO_C,...GEO_D,...GEO_E];
const geoById=id=>GEO.find(x=>x.id===id);
const HINH_DIAG=['R1','R2','R3','R4','R6','PAR1','PAR3','GA-a','GB-a','GB-minh','GB-lan','S6','S5','S11','S12','S14','GA-b3','GA-b4','GA-b5','PD3','PD5','GB-c1'];

const HINT={G1:'Hai góc đối đỉnh thì bằng nhau; hai góc kề bù có tổng 180°.',G2:'Tia phân giác chia góc thành hai góc bằng nhau.',G3:'Hai đường thẳng song song: các góc so le trong bằng nhau, đồng vị bằng nhau.',G4:'Muốn chứng minh song song: tìm một cặp góc so le trong (hoặc đồng vị) bằng nhau.',G5:'Tổng ba góc của tam giác bằng 180°.',G6:'Hai tam giác bằng nhau thì các cạnh, góc tương ứng bằng nhau. Xác định đỉnh tương ứng trước.',G7:'c.c.c: ba cặp cạnh bằng nhau.',G8:'c.g.c: góc phải nằm giữa hai cạnh.',G9:'g.c.g: cạnh phải nằm giữa hai góc.',G10:'Tam giác vuông: cạnh huyền là cạnh đối diện góc vuông.',G11:'Tam giác cân: hai cạnh bên bằng nhau, hai góc đáy bằng nhau.',G12:'Đường trung trực của đoạn thẳng: vuông góc tại trung điểm; điểm trên đó cách đều hai đầu mút.',G13:'Trung điểm chia đoạn thẳng thành hai đoạn bằng nhau.',G14:'Hai góc kề bù mà bằng nhau thì mỗi góc bằng 90°.'};
GEO.forEach(it=>{if(!it.hint)it.hint=HINT[it.node[0]]+' Đọc lại đề và chọn lại.'});
// chuỗi bước của một bài nhiều bước, làm theo thứ tự
const CHAINS=[['PA-b1','PA-b2','PA-b3'],['GA-b1','GA-b2','GA-b3','GA-b4','GA-b5'],['GB-d1','GB-d2','GB-d3'],['PC1','PC2','PC3','PC4'],['PD1','PD2','PD3','PD4','PD5'],['PE1','PE2']];
// phân loại: mảnh hổng kiến thức (sai ở bậc 0–1 hoặc sai lỗi K) vs chỉ vướng khi nằm trong bài nhiều bước
function geoStats(logs){const node={},depth={};logs.forEach(l=>{const deep=l.dp>=2;const kerr=!l.ok&&(l.e||[]).includes('K');
 (l.n||[]).forEach(k=>{const o=node[k]||(node[k]={n:0,ok:0,sn:0,sok:0,dn:0,dok:0,k:0});o.n++;if(l.ok)o.ok++;if(deep){o.dn++;if(l.ok)o.dok++}else{o.sn++;if(l.ok)o.sok++}if(kerr)o.k++});
 if(l.dp!=null){const o=depth[l.dp]||(depth[l.dp]={n:0,ok:0});o.n++;if(l.ok)o.ok++}});
 Object.values(node).forEach(o=>{o.st=(o.sok<o.sn||o.k>0)?'help':o.dok<o.dn?'self':'ok'});return {node,depth}}
function pickGeo(){const L=S.logs.filter(l=>l.d==='HINH');if(S.geoQ&&S.geoQ.length){const id=S.geoQ.shift();save();return geoById(id)}
 const st=geoStats(L.slice(-60));const kw=Object.keys(st.node).filter(k=>st.node[k].st==='help');const dw=Object.keys(st.node).filter(k=>st.node[k].st==='self');
 const last=L.slice(-4).map(l=>l.id);let pool=GEO.filter(it=>!last.includes(it.id));
 if(kw.length&&Math.random()<0.6){const w=pool.filter(it=>it.depth<2&&it.node.some(k=>kw.includes(k)));if(w.length)return pick(w)}
 if((dw.length||!kw.length)&&Math.random()<0.6){const c=pick(CHAINS);S.geoQ=c.slice(1);save();return geoById(c[0])}
 return pick(pool)}
window.__geo={geoById,HINH_DIAG,GEO};
