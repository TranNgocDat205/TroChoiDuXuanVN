// Gà: gà mái đi kiếm thóc ngoài phố và hai con gà ở sới. Thân, cổ, cánh, chân đều là khớp nên dáng nào cũng chuyển dần sang dáng kia.
const GA=(()=>{
const VIEN='#4b2622',DANG=['cui','vuon','dx','nga','canh','vo','bom','mo','ngoi','da','lo','ria'];
// Kích thước tính từ mặt đất (y=0), đầu quay sang phải. mo/gay: chỗ của đầu khi mổ và khi gáy
const TRONG={bx:20,by:14,hong:-28,vai:[11,-34],dau:[18,-58],mo:[36,-19],gay:[14,-70],r:10.5,coV:11,coD:7,sai:6,trong:1},
 MAI={bx:16.5,by:13,hong:-20,vai:[8,-25],dau:[14,-39],mo:[24,-14],gay:[11,-46],r:9,coV:10,coD:7,sai:4.5};
const MAU={dieu:{ten:'dieu',than:'#d2521f',nguc:'#e8752e',co:['#ffc247','#f29a24'],canh:'#a33613',vach:'#2c7a50',duoi:['#1f6b46','#12382b','#2f8f62'],chan:'#f0b02c'},
 o:{ten:'o',than:'#3a3a4a',nguc:'#51516a',co:['#7f93e6','#5468bd'],canh:'#262634',vach:'#3566d6',duoi:['#2456b8','#171c3a','#4a7be0'],chan:'#d9a93a'},
 mai:{ten:'mai',than:'#fff1d2',nguc:'#fffaf0',co:['#fff1d2','#ffe3ab'],canh:'#f1cf90',vach:'#dfae63',duoi:['#f1cf90','#dfae63','#fff1d2'],chan:'#f39a2c'}};
// cổ vẽ trực tiếp nên tự có dải sáng tối: gáy sáng, ngực và phía dưới sậm
const COMAU={dieu:['#e2683a','#d2521f','#d2521f','#a83a1c'],o:['#565670','#3a3a4a','#3a3a4a','#262636'],mai:['#fffaf0','#fff1d2','#fff1d2','#e3c49a']};
const kep=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),em=v=>{v=kep(v);return v*v*(3-2*v)},lai=(a,b,k)=>a+(b-a)*k,ngau=(a,b)=>a+Math.random()*(b-a);
const taoGa=(K,m,x,y,d=1)=>({K,m,x,y,h:0,d,q:d,u:Math.random(),p:Object.fromEntries(DANG.map(k=>[k,0])),tt:'ngo',con:ngau(.4,1.2),mat:'',le:ngau(0,9)});
// mỗi khớp là một lò xo: tới nơi thì quá đà một chút rồi mới êm. Đuôi, mào, yếm trễ theo thân; tiếp đất thì lún xuống
const lo=(o,n,dich,dt,w,z)=>{const N=Math.max(1,Math.ceil(dt/.008)),h=dt/N,v='v_'+n;for(let i=0;i<N;i++){o[v]=(o[v]||0)+((dich-(o[n]||0))*w*w-2*z*w*(o[v]||0))*h;o[n]=(o[n]||0)+o[v]*h}return o[n]};
const dang=(c,dich,dt,v=10)=>{if(!(dt>0))return;const L=c.lx9??=Object.fromEntries(DANG.map(k=>[k,c.p[k]]));for(const n of DANG)c.p[n]=lo(L,n,dich[n]||0,dt,v*1.6,.74);
 const nhanh=kep((c.x-(c.ox??c.x))/dt*c.d/420,-.5,.5),len=kep((c.h-(c.oh??c.h))/dt/420,-.6,.6);if((c.oh||0)>2&&c.h<=.8)c.v_ep=-Math.min(5,2+(c.cao||0)*.09);c.cao=c.h>1?Math.max(c.cao||0,c.h):0;c.ox=c.x;c.oh=c.h;
 lo(c,'keo',nhanh*.5+len*.7+(L.v_nga||0)*.035,dt,17,.32);lo(c,'ep',0,dt,24,.36);c.q+=(c.d-c.q)*Math.min(1,dt*15)};
// dời chân theo đúng quãng đường đã đi nên bàn chân đạp đất không bị trượt
const buocDi=(c,dx,k=1)=>{c.u+=dx/(4*c.K.sai*k);c.dang9=Math.min(1,(c.dang9||0)*.85+(Math.abs(dx)>.05?.3:0))};

// ===== Vẽ =====
const la=(a,b,c,d,w)=>{const p=new Path2D(),x=(a+c)/2,y=(b+d)/2,l=Math.hypot(c-a,d-b)||1,n=(d-b)/l*w,m=-(c-a)/l*w;p.moveTo(a,b);p.quadraticCurveTo(x+n,y+m,c,d);p.quadraticCurveTo(x-n,y-m,a,b);return p};
const bau=(a,b,rx,ry,r=0)=>{const p=new Path2D();p.ellipse(a,b,rx,ry,r,0,7);return p};
const VIEN9={},vien9=m=>VIEN9[m]??=(()=>{const h=m.length>5?m:'#888888',a=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),b=[74,23,48];return'rgb('+a.map((v,i)=>Math.round(v*.36+b[i]*.64)).join()+')'})(); // viền ngả theo màu lông
const to=(ds,w=3.2)=>{g.lineJoin=g.lineCap='round';g.strokeStyle=vien9(ds[0][1]);g.lineWidth=w*.66;{const v=new Path2D();ds.forEach(q=>v.addPath(q[0]));g.stroke(v)}ds.forEach(q=>{g.fillStyle=q[1];g.fill(q[0])})};
// Mỗi bộ phận chỉ dựng một lần thành ảnh nhỏ (nét gấp 3), sau đó mỗi khung chỉ xoay rồi dán: vẽ lại mấy chục nét cong mỗi khung làm máy yếu tụt khung hình
const KHO={},sanAnh=(ten,w,h,f,khoi=0)=>{if(!KHO[ten]){const a=KHO[ten]=document.createElement('canvas'),cu=g;a.width=w*3;a.height=h*3;g=a.getContext('2d');g.scale(3,3);f();g=cu;if(khoi)NGUOI_DONG.danhKhoi(a,khoi)}return KHO[ten]};
const dan=(ten,x,y,w,h,f,khoi=5)=>g.drawImage(sanAnh(ten,w,h,()=>{g.translate(-x,-y);f()},khoi),x,y,w,h);
const xoay=(x,y,q,f,a=1,b=1)=>{g.save();g.translate(x,y);g.rotate(q);if(a!=1||b!=1)g.scale(a,b);f();g.restore()};
function canh(c,t,xa){
 const K=c.K,m=c.m,p=c.p,o=em(p.canh),W=[K.vai[0]-7+(xa?6:0),K.hong-K.by*.5],dap=Math.sin(t/42+(xa?.5:0))*p.vo,goc=lai(Math.PI-.3,Math.PI+.85+dap*.95,o),dai=lai(K.bx*1.32,K.bx*1.95,o);
 const rong=K.by*lai(.5,.62,o)/8;
 for(let i=4;i>=0;i--){const q=goc-(i-2)*lai(.13,.3,o),l=dai*(1-i*lai(.1,.075,o));xoay(W[0],W[1],q,()=>dan('long'+m.ten+i%2,-3,-8,46,16,()=>to([[la(0,0,40,0,8),i%2?m.vach:m.canh]],2.8)),l/40,rong)}
 xoay(W[0],W[1],goc-Math.PI,()=>dan('vai'+m.ten,-28,-11,38,24,()=>{const v=new Path2D(),l=24,h=9;v.moveTo(5,-1);v.bezierCurveTo(4,-h,-l*.6,-h,-l,1);v.bezierCurveTo(-l*.6,h*1.05,3,h,5,-1);to([[v,m.canh]],2.6);g.fillStyle='#ffffff30';g.fill(bau(-l*.3,-h*.3,l*.32,h*.22,-.1))}),dai*.6/24,K.by*.62/9)}
function chan(c,i,ty){
 const K=c.K,p=c.p,u=((c.u+i*.5)%1+1)%1,S=K.sai*(c.dang9||0),x0=i?5:-4,hx=x0*.8,hy=K.hong+K.by*.72+ty;
 let fx=x0+S*(u<.5?1-4*u:-1+4*(u-.5)),fy=u<.5?0:-Math.sin((u-.5)*6.283)*K.sai*1.1*(c.dang9||0);
 if(c.boi&&!i){const z=Math.sin(c.boi*11);fx=x0+2+z*9;fy=z>0?0:z*5} // bới đất
 const l=p.lo*(1-p.da);fx=lai(fx,x0-7,l);fy=lai(fy,-7,l);fx=lai(fx,i?33:27,p.da);fy=lai(fy,i?-27:-15,p.da);
 const gx=(hx+fx)/2-3.5*(1-p.da),gy=(hy+fy)/2+1,w=K.trong?2.9:2.2,r=lai(0,.9,l)-p.da*.8,ng=K.trong?9:7,mui=q=>[fx+Math.cos(q+r)*ng,fy+Math.sin(q+r)*ng];
 const duong=[[[hx,hy],[gx,gy],[fx,fy]],[[fx,fy],mui(.12)],[[fx,fy],mui(-.42)],[[fx,fy],[fx-4*Math.cos(r),fy-4*Math.sin(r)]]];if(K.trong)duong.push([[fx-1,fy-5],[fx-6,fy-6.5]]);
 const ne=new Path2D();duong.forEach(q=>q.forEach((d,n)=>n?ne.lineTo(...d):ne.moveTo(...d)));g.lineCap=g.lineJoin='round';g.strokeStyle=vien9(c.m.chan);g.lineWidth=w+1;g.stroke(ne);g.strokeStyle=c.m.chan;g.lineWidth=w-.4;g.stroke(ne);
 xoay(hx-1,hy-3,.3,()=>dan('dui'+c.m.ten+i,-10,-11,20,22,()=>{const dui=bau(0,0,K.bx*.32,K.by*.5);if(i)to([[dui,c.m.than]],2.6);else{g.strokeStyle=VIEN;g.lineWidth=2.6;g.save();g.beginPath();g.rect(-20,1,40,30);g.clip();g.stroke(dui);g.restore();g.fillStyle=c.m.than;g.fill(dui)}}))}
function duoi(c,t){
 const K=c.K,m=c.m,p=c.p,a=-K.bx*.82,b=K.hong-K.by*.42,v=Math.sin(t/330+c.le)*.05-(c.keo||0)*1.15;
 if(!K.trong)return xoay(a,b,v+p.canh*.2,()=>dan('duoi'+m.ten,-20,-20,30,30,()=>{for(let i=0;i<4;i++){const q=Math.PI+.15+i*.27;to([[la(5,4,Math.cos(q)*15,Math.sin(q)*15,4.6),m.duoi[i%3]]],2.6)}}));
 for(let lop=0;lop<2;lop++)xoay(a,b,v*(lop?1:2.2)+p.bom*.1+Math.sin(t/260+lop+c.le)*.025,()=>dan('duoi'+m.ten+lop,-56,-36,68,68,()=>{ // lông đuôi cong như lưỡi liềm, lông ngoài dài hơn; hai lớp đung đưa lệch nhau
  for(let i=lop?4:0;i<(lop?7:4);i++){const e=6-i,q=2.62+e*.17,l=25+e*3.4,mx=Math.cos(q+.55)*l*.78,my=Math.sin(q+.55)*l*.78-6,nx=Math.cos(q-.28)*l,ny=Math.sin(q-.28)*l+5,s=new Path2D();
   s.moveTo(6,2);s.quadraticCurveTo(mx-1,my-3,nx,ny);s.quadraticCurveTo(mx+5,my+5,6,8);to([[s,m.duoi[i%3]]],2.6)}}))}
function dau(c,t,x,y,q){
 const K=c.K,p=c.p,r=K.r,m=c.m,e=K.trong?10:8,lac=Math.sin(t/140+c.le)*.1*(c.dang9||0)+p.vo*Math.sin(t/60)*.12-(c.keo||0)*.9,nham=(t/1000+c.le)%3.4<.12,ha=Math.round(kep(p.mo)*4),nhin=c.mat||(nham?'nham':'mo');
 xoay(x,y,q,()=>{
 xoay(0,-r*.6,lac,()=>dan('mao'+m.ten,-14,-14,28,20,()=>to((K.trong?[[-6.5,-r+1,3.6],[-2,-r-3.4,4.6],[3,-r-3,4.4],[7,-r+1,3.4]]:[[-3.4,-r+.4,2.7],[.4,-r-1.6,3.2],[4,-r+.6,2.6]]).map(([a,b,k])=>[bau(a,b+r*.6,k,k*1.15),'#e5202e']),2.8)));
 xoay(r*.62,r*.6,-lac*1.6,()=>dan('tich'+m.ten,-6,-4,12,16,()=>to([[bau(0,r*.38,K.trong?3.4:2.3,K.trong?5.2:3.2),'#e5202e']],2.6)));
 dan('dau'+m.ten+nhin+ha,-14,-14,40,34,()=>{const mo=ha/8;
  to([[la(r*.55,4,r+e*.72*Math.cos(mo),3+e*Math.sin(mo),2.4),'#f08a1a']],2.6);
  to([[bau(0,0,r,r*.98),m.than]],3);g.fillStyle=m.nguc;g.fill(bau(r*.18,r*.22,r*.7,r*.62));
  const s=new Path2D();s.moveTo(r*.72,-3.4);s.quadraticCurveTo(r+e*.7,-3-mo*4,r+e,2.4-mo*7);s.quadraticCurveTo(r+2,3.4,r*.7,3.6);s.closePath();to([[s,'#ffb52b']],2.4);
  E(r*.02,r*.46,r*.26,r*.17,'#ff7f7f88');
  const a=r*.34,b=-r*.16;
  if(nhin=='dau')L([[a-2.6,b-2.6],[a+1.6,b],[a-2.6,b+2.6]],1.9,VIEN);
  else if(nhin=='cuoi'||nhin=='nham'){g.strokeStyle=VIEN;g.lineWidth=1.9;g.beginPath();if(nhin=='nham')g.arc(a,b-1.4,2.8,.4,2.74);else g.arc(a,b+1.6,2.8,3.5,5.9);g.stroke()}
  else{E(a,b,r*.27,r*.33,'#1c0f0c');C(a+r*.1,b-r*.13,r*.12,'#fff');C(a-r*.08,b+r*.14,r*.06,'#fff9')}
  if(nhin=='gian')L([[a-4,b-5.4],[a+3.6,b-2.6]],2.4,VIEN)})})}
// k: cỡ. Gốc toạ độ là chỗ hai chân chạm đất
function ve(c,t,k=1){
 const K=c.K,m=c.m,p=c.p;g.save();g.translate(c.x,c.y);g.scale(k,k);
 {const z=1/(1+c.h/k/45);g.save();g.globalAlpha*=.45+.55*z;NGUOI_DONG.bong(2,1,(K.bx+10)*(1.5-.5*z),7*(1.5-.5*z));g.restore()}
 g.translate(0,-c.h/k);{const e=kep(c.ep||0,-.2,.16),l=NGUOI_DONG.lat(c.q);g.scale(l*(1-e*.6),1+e);g.translate(0,-(1-Math.abs(l))*5)}
 const ty=p.ngoi*K.by*.72+Math.sin(t/430+c.le)*.5-(c.dang9||0)*Math.abs(Math.sin(c.u*6.283))*1.3;
 chan(c,1,ty);
 // đầu: nghỉ -> mổ / gáy / rỉa lông; cổ nối từ vai đã xoay theo thân tới đầu
 const cs=Math.cos(p.nga),sn=Math.sin(p.nga),vx=K.vai[0]*cs-(K.vai[1]-K.hong)*sn,vy=K.hong+K.vai[0]*sn+(K.vai[1]-K.hong)*cs+ty;
 const v2=((c.u*2)%1+1)%1,gat=(v2<.3?lai(-1,1,em(v2/.3)):lai(1,-1,(v2-.3)/.7))*K.sai*.55*(c.dang9||0); // đi một bước, đầu gật một cái
 let x=K.dau[0]*cs-(K.dau[1]-K.hong)*sn*.7+p.dx+gat,y=K.dau[1]+K.dau[0]*sn*.7+ty,q=p.nga*.5;
 x=lai(x,K.mo[0]+p.dx,p.cui);y=lai(y,K.mo[1],p.cui)-Math.sin(p.cui*Math.PI)*3;q+=p.cui*.95;
 x=lai(x,K.gay[0],p.vuon);y=lai(y,K.gay[1]+ty,p.vuon);q-=p.vuon*.62*(p.mo>.2?1:.25);
 x=lai(x,-3,p.ria);y=lai(y,K.hong-K.by-3+ty,p.ria);q+=p.ria*2.05;
 g.save();g.translate(0,ty+K.hong);g.rotate(p.nga);g.translate(0,-K.hong);duoi(c,t);if(p.canh>.12)canh(c,t,1);g.restore();
 const l=Math.hypot(x-vx,y-vy)||1,nx=-(y-vy)/l,ny=(x-vx)/l,cx=(x+vx)/2-3*(1-p.cui),cy=(y+vy)/2,co=new Path2D(),A=K.coV,B=K.coD;
 co.moveTo(vx+nx*A,vy+ny*A);co.quadraticCurveTo(cx+nx*B,cy+ny*B,x+nx*B,y+ny*B);co.lineTo(x-nx*B,y-ny*B);co.quadraticCurveTo(cx-nx*B,cy-ny*B,vx-nx*A,vy-ny*A);co.closePath();
 g.strokeStyle=vien9(m.than);g.lineWidth=2.1;g.lineJoin='round';g.stroke(co);
 xoay(0,K.hong+ty,p.nga,()=>dan('than'+m.ten,-28,-22,56,42,()=>{const f=(a,b)=>[a*K.bx,b*K.by],s=new Path2D();
  s.moveTo(...f(-1.12,-.62));s.bezierCurveTo(...f(-.5,-.75),...f(.1,-1.15),...f(.62,-.95));s.bezierCurveTo(...f(1.35,-.5),...f(1.15,.75),...f(.3,.98));s.bezierCurveTo(...f(-.6,1.12),...f(-1.2,.3),...f(-1.12,-.62));to([[s,m.than]]);
  g.fillStyle=m.nguc;g.fill(bau(...f(.55,.12),K.bx*.4,K.by*.62,-.2));if(!K.trong){g.strokeStyle='#e9cd97';g.lineWidth=1.3;[[-.1,.5],[.25,.62],[-.35,.25]].forEach(q=>{g.beginPath();g.arc(...f(...q),2.6,.3,2.5);g.stroke()})}},9),1+Math.sin(t/520+c.le)*.012,1+Math.sin(t/520+c.le)*.022);
 {const l9=g.createLinearGradient(vx-nx*A,vy-ny*A,vx+nx*A,vy+ny*A),s=COMAU[m.ten];s.forEach((v,i)=>l9.addColorStop([0,.3,.62,1][i],v));g.fillStyle=l9;g.fill(co)}
 chan(c,0,ty);
 // bờm cổ: gà trống xù ra khi gườm nhau
 const n=K.trong?6:0;for(let i=0;i<n;i++){const z=(i/(n-1)-.5)*2,xo=1+p.bom*.75,a=x-(x-vx)*.18,b=y-(y-vy)*.18,ex=vx+nx*z*A*1.05*xo+(vx-x)*.18,ey=vy+ny*z*A*1.05*xo+(vy-y)*.18+Math.sin(t/200+i)*.6;const u=a+nx*z*B*.7,w=b+ny*z*B*.7;xoay(u,w,Math.atan2(ey-w,ex-u),()=>dan('bom'+m.ten+i%2,-2,-4,34,8,()=>to([[la(0,0,30,0,3.8),m.co[i%2]]],2)),Math.hypot(ex-u,ey-w)/30)}
 g.save();g.translate(0,ty+K.hong);g.rotate(p.nga);g.translate(0,-K.hong);if(p.ria<.5){E(K.vai[0]-7-K.bx*.55,K.hong-K.by*.16,K.bx*.78,K.by*.5,'#3a103026');canh(c,t)}g.restore();
 dau(c,t,x,y,q);if(p.ria>=.5){g.save();g.translate(0,ty+K.hong);g.rotate(p.nga);g.translate(0,-K.hong);canh(c,t);g.restore()}
 g.restore()}

// ===== Hạt: lông rơi chao qua chao lại, bụi, tia va chạm =====
const long9=(hat,x,y,ds,n,k=1)=>{for(let i=0;i<n;i++)hat.push({l:'long',x,y,vx:ngau(-90,90)*k,vy:ngau(-120,-30)*k,t:0,s:ngau(1.1,1.9),q:ngau(0,6),c:ds[i%ds.length],k})};
const bui=(hat,x,y,n,k=1)=>{for(let i=0;i<n;i++)hat.push({l:'bui',x:x+ngau(-8,8)*k,y,vx:ngau(-45,45)*k,vy:ngau(-26,-4)*k,t:0,s:ngau(.35,.6),r:ngau(3,6)*k})};
function hatBuoc(hat,dt){for(let i=hat.length-1;i>=0;i--){const h=hat[i];h.t+=dt;if(h.t>h.s){hat.splice(i,1);continue}if(h.l=='va')continue;if(h.l=='long'){h.vx*=1-2.4*dt;h.vy=Math.min(26*h.k,h.vy+230*h.k*dt);h.x+=(h.vx+Math.sin(h.t*7+h.q)*26*h.k)*dt}else{h.vx*=1-3*dt;h.x+=h.vx*dt}h.y+=h.vy*dt}}
function hatVe(hat){for(const h of hat){const z=h.t/h.s;g.save();g.globalAlpha*=1-z*z;g.translate(h.x,h.y);
 if(h.l=='long'){g.scale(h.k,h.k);g.rotate(Math.sin(h.t*7+h.q)*.9);g.drawImage(sanAnh('l'+h.c,24,10,()=>{g.translate(12,5);to([[la(-7,0,7,-1,4),h.c]],2);L([[-9,1],[4,-1]],1,VIEN)}),-12,-5,24,10)}
 else if(h.l=='bui')C(0,0,h.r*(1+z*1.4),'#e6cb98aa');
 else{const r=h.r*(.5+em(z*2)*.7),p=new Path2D();for(let i=0;i<16;i++){const q=i*Math.PI/8+h.q,a=i%2?r*.48:r;p.lineTo(Math.cos(q)*a,Math.sin(q)*a)}p.closePath();to([[p,'#ffd23d']],3);g.fillStyle='#fffaf0';g.fill(bau(0,0,r*.36,r*.36))}
 g.restore()}}

// ===== Gà mái ngoài phố (vị trí nằm ở biến hen của game.js) =====
const mai=taoGa(MAI,MAU.mai,0,0),hatPho=[],VUNG=[900,1560,420,600],CM=1.08;
const thoc=[[1420,560],[1330,480],[1050,520],[1490,470],[960,575]].map(([a,b],i)=>({x:a,y:b,n:5,cho:0,i}));
let dich=null,moc=null;
const TIEP={ngo:[.7,1.7],bo:[1.2,2],ria:[1.6,2.6],vo:[.9,1.2],ru:[.6,.8]};
function doi9(tt){mai.tt=tt;mai.con=ngau(...TIEP[tt]||[1,1]);mai.t0=0;mai.boi=0}
function viecMoi(){const r=Math.random();
 if(r<.52){const ds=thoc.filter(q=>q.n>0);if(ds.length){moc=ds[Math.random()*ds.length|0];const s=moc.x<hen.x?-1:1;dich=[kep(moc.x-s*34*CM,VUNG[0],VUNG[1]),moc.y];doi9('di');return}}
 moc=null;if(r<.68){dich=[kep(hen.x+ngau(-190,190),VUNG[0],VUNG[1]),kep(hen.y+ngau(-70,70),VUNG[2],VUNG[3])];doi9('di')}
 else doi9(r<.78?'bo':r<.87?'ria':r<.93?'vo':'ngo')}
function hoang(){ // chọn hướng chạy còn trống và xa người nhất, không húc đầu vào mép
 let hon=-1,q=0;for(let i=0;i<16;i++){const a=i*Math.PI/8,u=kep(hen.x+Math.cos(a)*210,VUNG[0],VUNG[1]),w=kep(hen.y+Math.sin(a)*210,VUNG[2],VUNG[3]),gan=Math.hypot(hen.x+(u-hen.x)*.3-x,hen.y+(w-hen.y)*.3-Y),d=Math.hypot(u-x,w-Y)+gan*1.5;if(d>hon){hon=d;q=a}}
 hen.run=900;hen.vx=Math.cos(q);hen.vy=Math.sin(q);if(Math.abs(hen.vx)>.1)mai.d=hen.vx<0?-1:1;bubble('Cục ta cục tác!',1000);doi9('chay');long9(hatPho,hen.x,hen.y-22,['#fffaf0','#f1cf90'],7);bui(hatPho,hen.x,hen.y,5);[620,560,820].forEach((f,i)=>setTimeout(()=>tone(f,.09,'square',.018),i*95))}
function pho(ms){
 const dt=Math.min(.05,ms/1000),c=mai;c.con-=dt;c.t0=(c.t0||0)+dt;hatBuoc(hatPho,dt);
 for(const q of thoc)if(q.n<=0&&(q.cho-=dt)<0){q.n=5}
 if(hen.run<=0&&Math.hypot(x-hen.x,Y-hen.y)<60)hoang();
 const p={},ox=hen.x;let v=10;c.mat='';
 if(hen.run>0){hen.run-=ms;hen.x=kep(hen.x+hen.vx*ms*.22,VUNG[0],VUNG[1]);hen.y=kep(hen.y+hen.vy*ms*.22,VUNG[2],VUNG[3]);
  c.h=Math.abs(Math.sin(c.t0*9))*17*kep(hen.run/250);p.canh=1;p.vo=1;p.mo=.9;p.nga=.12;p.dx=6;p.lo=c.h>5?1:0;v=18;if(Math.random()<dt*5)long9(hatPho,hen.x,hen.y-20,['#fffaf0','#f1cf90'],1);if(c.h<2&&Math.random()<dt*16)bui(hatPho,hen.x,hen.y,1);if(hen.run<=0){doi9('ru');c.h=0}}
 else{c.h=Math.max(0,c.h-dt*120);
  if(c.tt=='di'){const a=dich[0]-hen.x,b=dich[1]-hen.y,d=Math.hypot(a,b),s=Math.min(d,dt*46*kep(c.t0*4)*kep(d/14,.35));if(Math.abs(a)>3)c.d=a<0?-1:1;
   if(d<1.5||c.t0>14){if(moc&&moc.n>0&&d<1.5){c.d=moc.x<hen.x?-1:1;c.tt='mo';c.t0=0;c.con=99}else doi9(Math.random()<.5?'ngo':'bo')}else{hen.x+=a/d*s;hen.y+=b/d*s;c.di=s}}
  else if(c.tt=='mo'){ // mỗi nhịp: cúi mổ nhanh, ngẩng lên nuốt
   const k=c.t0%.62/.62,mo=k>.18&&k<.5;p.cui=mo?1:k<.18?.55:.35;p.nga=.22;p.dx=Math.sin(c.t0*2)*2;v=mo?30:16;if(k>.42&&!c.an){c.an=1;moc.n--;if(moc.n<=0)moc.cho=ngau(9,16)}if(k<.2)c.an=0;if(moc.n<=0&&k>.7)doi9('ngo')}
  else if(c.tt=='bo'){c.boi=c.t0;p.nga=.18;p.cui=c.t0%1.2>.8?.9:.3;if(Math.random()<dt*9)bui(hatPho,hen.x-c.d*8,hen.y,1,.7)}
  else if(c.tt=='ria'){p.ria=1;p.canh=.22;p.dx=0;p.mo=Math.abs(Math.sin(c.t0*13))*.35;p.ngoi=.15;v=7}
  else if(c.tt=='vo'){p.canh=1;p.vo=1;p.vuon=.7;p.nga=-.22;c.h=Math.abs(Math.sin(c.t0*8))*4;if(Math.random()<dt*2.5)long9(hatPho,hen.x,hen.y-22,['#fffaf0'],1,.8)}
  else if(c.tt=='ru'){p.nga=Math.sin(c.t0*42)*.13;p.canh=.35;p.bom=1;p.vo=.4;v=30;if(Math.random()<dt*6)long9(hatPho,hen.x,hen.y-22,['#f1cf90'],1,.7)}
  else{const k=c.t0%1.1;p.dx=k<.55?2:-1.5;p.vuon=.32;p.nga=k<.55?-.05:.04;v=17;if(!c.nhin&&c.t0>.8&&Math.random()<.4)c.d*=-1;c.nhin=c.t0>.8} // ngó nghiêng
  if(c.con<=0&&c.tt!='di'&&c.tt!='mo'){if(c.tt=='ru')doi9('ngo');else viecMoi()}}
 c.x=hen.x;c.y=hen.y;hen.d=c.d;buocDi(c,hen.run>0?(c.h<4?Math.abs(hen.x-ox):0):(c.di||0),CM);c.di=0;if(c.boi)c.boi=c.t0;dang(c,p,dt,v)}
function vePho(t){hatVe(hatPho.filter(h=>h.l=='bui'));ve(mai,t,CM);hatVe(hatPho.filter(h=>h.l!='bui'))}
function veThoc(){for(const q of thoc)if(q.n>0&&q.x>cam-30&&q.x<cam+vw+30)g.drawImage(sanAnh('t'+q.i+q.n,40,18,()=>{for(let i=0;i<q.n;i++)E(18+(i-2)*5+rnd(q.i*9+i)*4,6+rnd(q.i*5+i*3)*7,2.5,1.5,i%2?'#f2c14a':'#d9952a',rnd(i+q.i)*3)}),q.x-18,q.y-9,40,18)}

// ===== Hai con gà ở sới. Sới chỉ lo dáng; ai ra đòn, mất bao nhiêu máu do game.js quyết =====
function sanGa(gx,gy,xa,k,keu){
 const con=[taoGa(TRONG,MAU.dieu,gx-xa,gy,1),taoGa(TRONG,MAU.o,gx+xa,gy,-1)],nha=[gx-xa,gx+xa],hat=[];let don=null,het=null,danhNhau=false;
 const gay=()=>{if(keu)[[523,0,.16],[659,170,.16],[784,340,.2],[698,560,.5]].forEach(([f,o,d])=>setTimeout(()=>tone(f,d,'sawtooth',.022),o))};
 function nghi(c,i,dt,p){ // chưa đá: mỗi con tự làm việc của nó
  c.con-=dt;c.t0=(c.t0||0)+dt;let v=9;const a=nha[i]-c.x,s=Math.sign(a)*Math.min(Math.abs(a),dt*330*k);c.x+=s;buocDi(c,s*c.d,k);c.d=i?-1:1;
  if(danhNhau||c.tt=='guom'){const z=Math.sin(c.t0*3.1+i*2);p.bom=1;p.nga=.26;p.dx=6+z*3;p.ngoi=.18+.1*z;c.mat='gian'}
  else if(c.tt=='mo'){const q=c.t0%.6;p.cui=q>.15&&q<.34?1:.4;p.nga=.2;v=24}
  else if(c.tt=='boi'){c.boi=c.t0;p.nga=.15;p.cui=.3;if(Math.random()<dt*9)bui(hat,c.x-c.d*10*k,c.y,1,k)}
  else if(c.tt=='gay'){const q=c.t0;p.vuon=q<1.5?1:0;p.nga=-.2;p.mo=q>.25&&q<1.3?.75+.25*Math.sin(q*20):0;p.bom=.35}
  else if(c.tt=='vo'){p.canh=1;p.vo=1;p.vuon=.55;p.nga=-.25;c.h=Math.abs(Math.sin(c.t0*8))*5*k}
  else{p.dx=c.t0%1<.5?2.5:-1;p.vuon=.2;v=16}
  if(c.tt!='vo')c.h=Math.max(0,c.h-dt*230*k);
  if(c.con<=0){const r=Math.random();c.boi=0;c.t0=0;c.tt=r<.36?'guom':r<.54?'mo':r<.66?'boi':r<.78?'gay':r<.88?'vo':'ngo';c.con={gay:1.8,vo:1,mo:1.8,boi:1.4}[c.tt]||ngau(1.2,2.4)}return v}
 function raDon(dt){
  const D=don;D.t+=dt;const z=D.t/D.s,a=D.a,A=con[a],B=con[1-a],s=A.d=a?-1:1;B.d=-s;const pA={bom:1},pB={bom:1},bay=D.kieu!='mo',cham=nha[1-a]-s*(bay?47:60)*k,ax=A.x,bx=B.x,VA=.44;
  A.mat='gian';A.boi=B.boi=0;let v=20;
  if(z<.16){A.x=lai(D.x0,nha[a]-s*9*k,em(z/.16));pA.ngoi=1;pA.nga=bay?-.12:.05;pA.canh=.35;pA.dx=-5} // lấy đà
  else if(z<VA){const q=(z-.16)/(VA-.16);A.x=lai(nha[a]-s*9*k,cham,bay?q:em(q));if(bay){pA.canh=1;pA.vo=1;pA.nga=-.42;pA.da=q>.45?1:0;pA.lo=1;pA.mo=.7}else{pA.nga=.3;pA.dx=q>.65?15:-7;pA.canh=.45;pA.cui=q>.65?.28:0;pA.mo=.4}}
  else if(z<.6){A.x=cham;if(bay){pA.canh=1;pA.vo=1;pA.nga=-.3;pA.da=z<.52?1:0;pA.lo=1}else{pA.nga=.34;pA.dx=13;pA.cui=.28;pA.canh=.4}}
  else{A.x=lai(cham,nha[a],em((z-.6)/.4));pA.canh=.3*(1-z);pA.nga=.1;pA.dx=2}
  A.h=bay?Math.max(0,Math.sin(kep((z-.16)/.5)*Math.PI))*(D.kieu=='doi'?58:48)*k:Math.max(0,A.h-dt*230*k);
  if(z<VA){B.x=lai(D.x1,nha[1-a],em(z/.2));if(D.kieu=='doi'){B.h=Math.max(0,Math.sin(kep((z-.2)/.5)*Math.PI))*26*k;pB.canh=1;pB.vo=1;pB.nga=-.3;pB.lo=B.h>4?1:0;pB.da=z>.33?.7:0}else{pB.ngoi=.55*em(z/VA);pB.nga=.12;pB.dx=-3;pB.canh=.2}B.mat='gian'}
  else{const q=(z-VA)/(1-VA);if(!D.roi){D.roi=1;const u=nha[1-a]-s*16*k,w=gy-(bay?46:40)*k-A.h*.25;hat.push({l:'va',x:u,y:w,r:24*k,q:ngau(0,.4),t:0,s:.26});long9(hat,u+s*8*k,w,[B.m.than,B.m.co[0],B.m.canh],9,k);bui(hat,B.x,gy,6,k);D.trung&&D.trung();if(het)return}
   B.x=nha[1-a]+s*36*k*(q<.28?Math.sin(q/.28*1.571):1-em((q-.28)/.72));B.h=Math.max(B.h-dt*230*k,Math.sin(kep(q/.4)*Math.PI)*13*k);pB.nga=q<.5?-.5:.05;pB.canh=q<.5?.9:.1;pB.vo=q<.5?.8:0;pB.mo=q<.4?1:0;pB.dx=q<.4?-6:0;pB.lo=B.h>4?1:0;B.mat=q<.55?'dau':'gian'}
  [[A,ax],[B,bx]].forEach(([c,o])=>buocDi(c,c.h<3?(c.x-o)*c.d:0,k));
  if(A.h<=0&&D.cao>3&&bay)bui(hat,A.x,gy,6,k);D.cao=A.h;dang(A,pA,dt,v);dang(B,pB,dt,24);
  if(z>=1){don=null;con.forEach(c=>{c.tt='guom';c.t0=0;c.con=ngau(.9,1.8)})}}
 function xong(dt){ // con thắng vỗ cánh rồi gáy, con thua chạy ra mép sới ngồi thở
  het.t+=dt;const W=con[het.w],U=con[1-het.w],s=het.w?-1:1,q=het.t,pw={},pu={};
  const bien=gx+s*(xa+46*k),a=bien-U.x,b=Math.sign(a)*Math.min(Math.abs(a),dt*150*k);U.x+=b;U.d=Math.abs(b)>.01?s:-s;buocDi(U,Math.abs(b),k);
  if(Math.abs(b)>.01){U.h=Math.abs(Math.sin(q*11))*9*k;pu.canh=1;pu.vo=1;pu.mo=1;pu.nga=.15;pu.dx=5;if(Math.random()<dt*9)long9(hat,U.x,gy-34*k,[U.m.than,U.m.co[0]],1,k)}else{U.h=Math.max(0,U.h-dt*230*k);pu.ngoi=1;pu.nga=.12;pu.dx=3+Math.sin(q*5)*1.5;pu.mo=.3+.25*Math.sin(q*9)}U.mat='dau';
  W.d=s;const c=gx-W.x,e=Math.sign(c)*Math.min(Math.abs(c),dt*95*k),n=q%4.4;W.mat='cuoi';
  if(q<.7){W.x+=e;buocDi(W,e*W.d,k);W.h=Math.max(0,W.h-dt*230*k);pw.vuon=.2}
  else if(n<2){W.h=Math.abs(Math.sin(n*7))*11*k;pw.canh=1;pw.vo=1;pw.vuon=.6;pw.nga=-.3;if(W.h<1&&Math.random()<.3)bui(hat,W.x,gy,1,k)}
  else{W.h=Math.max(0,W.h-dt*230*k);if(!het.gay){het.gay=1;gay()}pw.vuon=n<3.7?1:.1;pw.nga=-.22;pw.mo=n>2.15&&n<3.6?.8+.2*Math.sin(n*22):0;pw.bom=.4}
  if(n<2)het.gay=0;het.keu=q>.7&&n>2.15&&n<3.6;
  dang(W,pw,dt,14);dang(U,pu,dt,14)}
 return{con,
  moi(dau){don=het=null;danhNhau=false;con.forEach((c,i)=>{c.mat='';c.boi=0;c.t0=0;c.tt='ngo';c.con=ngau(.5,1.5);if(dau){c.x=nha[i];c.h=0;c.d=c.q=i?-1:1}});if(dau)hat.length=0},
  vao(){danhNhau=true},
  danh(a,ms,trung){don={a,s:ms/1000,t:0,trung,x0:con[a].x,x1:con[1-a].x,kieu:['bay','bay','mo','doi'][Math.random()*4|0]}},
  ket(w){don=null;danhNhau=false;het={w,t:0,gay:0}},
  buoc(ms){const dt=Math.min(.05,ms/1000);hatBuoc(hat,dt);if(het)xong(dt);else if(don)raDon(dt);else con.forEach((c,i)=>{const p={};c.mat='';const v=nghi(c,i,dt,p);dang(c,p,dt,v)})},
  ve(t){hatVe(hat.filter(h=>h.l=='bui'));const sau=don?1-don.a:het?1-het.w:0;ve(con[sau],t,k);ve(con[1-sau],t,k);hatVe(hat.filter(h=>h.l!='bui'));
   if(het){const U=con[1-het.w],W=con[het.w];if(Math.abs(U.p.ngoi)>.6)for(let i=0;i<3;i++){const q=t/320+i*2.09;T('★',U.x+U.d*17*k+Math.cos(q)*15*k,gy-58*k+Math.sin(q)*4.5*k,11*k,'#ffd23d')}
    if(het.keu){g.lineJoin='round';g.lineWidth=5;g.strokeStyle=VIEN;g.font=`700 ${17*k}px 'Be Vietnam Pro',sans-serif`;g.textAlign='center';const u=W.x+W.d*42*k,w=gy-(92+Math.sin(t/90)*2)*k;g.strokeText('Ò ó o o!',u,w);T('Ò ó o o!',u,w,17*k,'#ffe27a')}}}}}
// Hai con tập đá ở sới ngoài làng, chỉ để ngắm
const lang=sanGa(0,0,40,.72);let cu=0,cho9=2;
function veLang(t){if(open&&pit.style.display=='block')return; // sới lớn đang che kín
 const ms=Math.min(50,Math.max(0,t-cu));cu=t;if((cho9-=ms/1000)<0){cho9=ngau(2.2,4.5);lang.danh(Math.random()<.5?0:1,900)}lang.buoc(ms);lang.ve(t)}
return{pho,vePho,veThoc,sanGa,veLang,ve,taoGa,TRONG,MAI,MAU,mai}
})();
