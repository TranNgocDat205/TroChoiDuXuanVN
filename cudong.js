// Cử động của các nhân vật chibi. Mỗi nhân vật được tách thành 12 bộ phận (nhanvat.js, veChibi.tach), dựng sẵn vào một tấm hình
// rồi ghép lại từng khung hình quanh các khớp: háng, vai, cổ. Đầu, tay, tà áo, tóc có quán tính riêng nên chuyển động liền mạch.
// person(a, c, d, st, o, t): a = vị trí ngang, chân ở y = 322; d = hướng; st = quãng đường đã đi (0 là đứng yên);
// o = {me | n, face, look, task, tay0, gender, sc, giu}; giu = 1 thì hai tay giữ nguyên tư thế (đang kéo dây, bám đồ).
const NGUOI_DONG=(()=>{
const CW=156,CH=186,CX=78,CY=178,COT=4,TAU=Math.PI*2,kep=(v,a,b)=>v<a?a:v>b?b:v;
const O=['a','b','cl','cr','c','d','dx','e','hs','hf','hb','ht'];
// ===== Dựng hình =====
const tam={},hang=[];let ban=0,nho,luot=0;
const vai=document.createElement('canvas');vai.width=vai.height=8;
function lay(o,mat){
 const r=Math.max(1,Math.min(3,Math.ceil(s*Math.min(devicePixelRatio||1,1.5)))),look=o.me?(o.look??gear.equip):null,task=o.me?(o.task??hold):'',sex=o.gender||gender,tay0=o.tay0||0;
 const k=[o.me?sex:o.n,look?.hand,look?.outfit,look?.hat,task,tay0,mat,r].join('|');let m=tam[k];
 if(!m){
  const ds=Object.keys(tam);if(ds.length>84)ds.filter(q=>tam[q].xong).sort((p,q)=>tam[p].dung-tam[q].dung).slice(0,20).forEach(q=>delete tam[q]);
  m=tam[k]={xong:false,r,dung:0,ve:()=>veChibi.tach(o.me?{...avatarAppearance(NHAN_VAT[sex],look,task),tay0}:NHAN_VAT.npc[o.n],mat)};
  o.me&&!o.khac?hang.unshift(m):hang.push(m);chay()}
 m.dung=++luot;return m}
// mỗi lúc dựng một tấm để không khựng hình
function chay(){if(ban||!hang.length)return;ban=1;const m=hang.shift(),t=m.ve(),i=new Image();m.ve=null;m.vua=t.vua;m.L=t.L;m.kieu=t.kieu;m.tu=t.tu;
 const xong=()=>{ban=0;hang.length&&requestAnimationFrame(chay)};
 i.onerror=xong;i.onload=()=>{try{cat(m,i)}finally{xong()}};
 i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(t.svg(O,COT,CW,CH,CX,CY))}
function cat(m,i){
 const p=.75*m.r,W=COT*CW,H=3*CH,to=document.createElement('canvas'),q=to.getContext('2d');to.width=W*p;to.height=H*p;q.drawImage(i,0,0,to.width,to.height);
 nho??=Object.assign(document.createElement('canvas'),{width:W/2,height:H/2});const n=nho.getContext('2d',{willReadFrequently:true});n.clearRect(0,0,W/2,H/2);n.drawImage(i,0,0,W/2,H/2);
 let px;try{px=n.getImageData(0,0,W/2,H/2).data}catch{}
 const o={};O.forEach((ten,j)=>{const x0=j%COT*CW,y0=(j/COT|0)*CH;let a=CW,b=CH,c=-1,d=-1;
  if(px){for(let y=0;y<CH/2;y++)for(let x=0;x<CW/2;x++)if(px[((y0/2+y)*W/2+x0/2+x)*4+3]>8){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y}
   if(c<0)return;a=Math.max(0,a*2-2);b=Math.max(0,b*2-2);c=Math.min(CW,c*2+4);d=Math.min(CH,d*2+4)}else{a=b=0;c=CW;d=CH}
  o[ten]={x0,y0,x:a,y:b,w:c-a,h:d-b}});
 // bóng đổ của bộ phận trên lên bộ phận dưới: đầu lên áo, áo lên chân, mái tóc lên trán
 q.setTransform(p,0,0,p,0,0);
 const do9=(ten,x,y,rx,ry,mo)=>{const u=o[ten];if(!u)return;q.save();q.beginPath();q.rect(u.x0,u.y0,CW,CH);q.clip();q.globalCompositeOperation='source-atop';q.translate(u.x0+CX+x,u.y0+CY+y);q.scale(rx,ry);const l=q.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,`rgba(70,20,70,${mo})`);l.addColorStop(.55,`rgba(70,20,70,${mo*.6})`);l.addColorStop(1,'rgba(70,20,70,0)');q.fillStyle=l;q.fillRect(-1,-1,2,2);q.restore()};
 do9('c',2,-45,24,13,.5);do9('cl',-6,-21,16,13,.42);do9('cr',6,-21,16,13,.42);if(!m.L){do9('d',-9,-40,12,10,.3);do9('dx',-10,-40,14,10,.36)}
 if(o.ht&&o.hs){vai.width=CW*p;vai.height=CH*p;const v=vai.getContext('2d'),h=o.ht;v.drawImage(to,h.x0*p,h.y0*p,CW*p,CH*p,0,0,CW*p,CH*p);v.globalCompositeOperation='source-in';v.fillStyle='#8a3348';v.fillRect(0,0,CW*p,CH*p);
  q.save();q.beginPath();q.rect(o.hs.x0,o.hs.y0,CW,CH);q.clip();q.globalCompositeOperation='source-atop';for(const [y,a] of[[2,.16],[3.6,.14],[5.4,.1]]){q.globalAlpha=a;q.drawImage(vai,o.hs.x0+1.4,o.hs.y0+y,CW,CH)}q.restore()}
 // xếp sát các mảnh vào một tấm nhỏ cho nhẹ bộ nhớ
 const ds=Object.values(o).sort((a,b)=>b.h-a.h);let x=0,y=0,cao=0,rong=0;const RT=230;for(const u of ds){if(x+u.w>RT){x=0;y+=cao+2;cao=0}u.sx=x;u.sy=y;x+=u.w+2;rong=Math.max(rong,x);cao=Math.max(cao,u.h)}
 const a=document.createElement('canvas');a.width=Math.ceil(rong*p);a.height=Math.ceil((y+cao)*p);const z=a.getContext('2d');
 for(const u of ds){const X=Math.round(u.sx*p),Y=Math.round(u.sy*p),SX=Math.round((u.x0+u.x)*p),SY=Math.round((u.y0+u.y)*p),w=Math.floor(u.w*p),h=Math.floor(u.h*p);z.drawImage(to,SX,SY,w,h,X,Y,w,h);
  Object.assign(u,{X,Y,W:w,H:h,dx:SX/p-u.x0-CX,dy:SY/p-u.y0-CY,dw:w/p,dh:h/p})}
 m.o=o;m.anh=a;m.p=p;to.width=to.height=0;m.xong=true}

// ===== Bóng mềm dưới chân =====
const bongMem=document.createElement('canvas');bongMem.width=128;bongMem.height=128;{const q=bongMem.getContext('2d'),l=q.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,'rgba(50,20,50,.46)');l.addColorStop(.45,'rgba(50,20,50,.3)');l.addColorStop(1,'rgba(50,20,50,0)');q.fillStyle=l;q.fillRect(0,0,128,128)}

// ===== Trạng thái của từng người, nối tiếp giữa các khung hình =====
const kho={};const gio9=()=>document.timeline?.currentTime??performance.now();
function nguoi(k,now){const ds=kho[k]??=[],m=g.getTransform();let q,gan=1e9;
 for(const p of ds){if(p.luc===now||p.bang!==g)continue;const l=Math.hypot(p.X-m.e,p.Y-m.f);if(l<gan){gan=l;q=p}}
 if(!q||gan>400&&now-q.luc<200){if(ds.length>30)ds.splice(0,ds.length,...ds.filter(p=>now-p.luc<500));
  const h=Math.random();q={bang:g,luc:now-16,h,pha:h*TAU,di:0,mat:null,d:1,doi:0,nhin:0,nv:0,nq:0,nl:now+h*3000,dq:0,dv:0,dy:0,dw:0,vai:0,vv:0,tl:0,tv:0,tp:0,pv:0,cham:now+500+h*3500,vay:now+1500+h*6000,het:0};ds.push(q)}
 q.dt=Math.min(50,Math.max(0,now-q.luc));if(now-q.luc>600){q.di=0;q.mat=null}q.X=m.e;q.Y=m.f;q.luc=now;return q}
// lò xo: x đuổi theo đích, hơi vượt quá rồi dừng êm
function lo(q,x,v,dich,cung,can){let n=Math.ceil(q.dt/9);const h=q.dt/1000/(n||1);while(n-->0){q[v]+=((dich-q[x])*cung-q[v]*can)*h;q[x]+=q[v]*h}return q[x]}
// ===== Dùng chung cho chó và gà =====
const bong=(x,y,w,h)=>g.drawImage(bongMem,x-w,y-h,w*2,h*2);
// lật hướng: thân thu lại một nửa rồi bật sang bên kia, không mỏng dính như lật tờ giấy
const lat=q=>(q<0?-1:1)*(.52+.48*Math.min(1,Math.abs(q)));
// đánh khối cho một hình đã dựng: mép dưới bên phải sậm dần, mép trên bên trái hắt sáng. n = độ rộng mảng (điểm ảnh)
let nhap;const danhKhoi=(a,n=9,mo=1)=>{nhap??=document.createElement('canvas');const q=a.getContext('2d'),w=nhap.width=a.width,h=nhap.height=a.height,z=nhap.getContext('2d');q.save();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';
 const goc=document.createElement('canvas');goc.width=w;goc.height=h;goc.getContext('2d').drawImage(a,0,0);
 for(const [mau,dx,dy,al] of[['#5a1846',-.75,-1,.11],['#fff2cf',.45,.75,.085]])for(let i=1;i<6;i++){z.globalCompositeOperation='source-over';z.clearRect(0,0,w,h);z.fillStyle=mau;z.fillRect(0,0,w,h);z.globalCompositeOperation='destination-out';z.drawImage(goc,dx*n*i/3,dy*n*i/3);q.globalAlpha=al*mo;q.drawImage(nhap,0,0)}
 q.restore();return a};

return{lay,tam,bong,lat,danhKhoi,ve(a,d,st,o,t){
 // đứng ngoài màn hình thì khỏi vẽ: một nhân vật tốn khoảng 17 lần dán hình
 if(g===main){const z=g.getTransform(),r=95*(o.sc||1);if(!z.b){const X=z.a*a+z.e,Y=z.d*322+z.f;if(X<-r*z.a||X>cv.width+r*z.a||Y<-12*z.d||Y>cv.height+2*r*z.d)return}}
 const now=gio9(),di=st>0,muon=o.face||(di?'s':'d'),q=nguoi(o.me?(o.khac?'k'+o.khac:'m')+(o.gender||gender)+(o.tay0||0):'n'+o.n,now),dt=q.dt;
 // quay người: đi qua góc nhìn ở giữa chứ không lật gương
 let mat=q.mat??muon,h=q.mat?q.d:d,dSau=muon=='s'||o.giu?d:1;
 if(q.mat&&(mat!=muon||(muon=='s'&&h!=dSau))){
  if(q.doi<=0){q.doi=75;mat=mat=='s'&&muon=='s'?'d':mat!='s'&&muon!='s'?'s':muon;if(mat=='s'&&muon!='s')h=d||1;else h=mat=='s'?dSau:1;q.quay=now}else q.doi-=dt;
 }else{q.doi=0;h=dSau}
 let m=lay(o,mat);if(muon!=mat)lay(o,muon);
 if(!m.xong){m=q.hinh;if(!m||!m.xong)return;mat=q.mat??mat;h=q.d}else{q.mat=mat;q.d=h;q.hinh=m}
 const B=mat=='s',L=mat=='u',K=m.kieu,U=m.o;
 // nhịp bước
 q.di+=((di?1:0)-q.di)*(1-Math.exp(-dt/(di?70:110)));if(di)q.pha=st*1.42;const A=q.di<.004?0:q.di,sn=Math.sin(q.pha),cs=Math.cos(q.pha),T=t+q.h*9000;
 const tho=Math.sin(T/760),lac=Math.sin(T/2100)+.5*Math.sin(T/1370+2),nghi=1-A;
 const nay=(-(cs*cs)*(B?3.6:2.8)+.8)*A,nghieng=(B?.055+sn*.012:sn*.035)*A+lac*.007*nghi,ngang=(B?0:sn*1.5)*A+lac*.7*nghi;
 // liếc nhìn quanh khi đứng yên; NPC quay mặt về phía người chơi
 if(now>q.nl){q.nl=now+1400+Math.random()*3600;q.nq=Math.random()<.45?0:(Math.random()*2-1)*.9}
 const nhin=lo(q,'nhin','nv',di?0:B?q.nq*.35:kep((o.me?0:d*.62)+q.nq*.5,-1,1),70,15);
 const dq=lo(q,'dq','dv',-nghieng*.55+nhin*.045+(B?.03:0)*A+Math.sin(T/1500)*.012*nghi,150,13),dy=lo(q,'dy','dw',nay,260,17);
 // tà áo, tóc, khăn trễ theo bước
 const gioT=Math.sin(T/640)*.03+Math.sin(T/390+1)*.012,vat=lo(q,'vai','vv',(B?-.3-cs*sn*.12:-sn*.13)*A+gioT,120,9);
 // tay: buông thì đánh theo bước, đang rảnh thì thỉnh thoảng giơ lên vẫy
 if(now>q.vay){if(!q.het){q.het=now+1700+Math.random()*900;q.vay=q.het}else{q.het=0;q.vay=now+(o.me?6500:3200)+Math.random()*6500}}
 const coXuong=!!U.dx,giu=o.giu,vay=giu||(!di&&q.het>now&&!B)||K.chaoLuon&&!di,dich=coXuong?(vay?0:1):1;
 const tl=lo(q,'tl','tv',dich,95,13),lenTay=coXuong&&tl<.5;
 const danh=(B?sn*.62:sn*.2)*A,taT=coXuong?(lenTay?-1.12*tl:1.12*(1-tl))+(lenTay?Math.sin(T/115)*.17*(1-tl*2)*nghi*(giu?0:1):-danh+tho*.025*nghi):(-danh*.22+tho*.02);
 const taP=lo(q,'tp','pv',K.tuDo?danh-tho*.025*nghi:(K.haiTay||giu?0:danh*.16+.1*A)+Math.sin(T/900+1)*.025*nghi*(giu?0:1),180,14);
 if(now>q.cham+130){q.cham=now+(Math.random()<.18?180:1700+Math.random()*3400)}const nham=now>q.cham;
 const ep=1+Math.min(.03,Math.max(-.03,(q.dy-nay)*.012)),quay=kep((now-(q.quay||0))/150,0,1),bop=1-.1*Math.sin(quay*Math.PI);
 const p=m.p,anh=m.anh,X=ten=>{const u=U[ten];u&&g.drawImage(anh,u.X,u.Y,u.W,u.H,u.dx,u.dy,u.dw,u.dh)};
 // phần dưới y0 uốn dần theo k: chia ba khúc xiên nối nhau
 const uon=(ten,y0,k)=>{const u=U[ten];if(!u)return;const cat=Math.round((y0-u.dy)*p);if(Math.abs(k)<.006||cat>=u.H-3)return X(ten);
  let y=0,lech=0,cu=0;if(cat>0){g.drawImage(anh,u.X,u.Y,u.W,cat,u.dx,u.dy,u.dw,cat/p);y=cat}
  const b=Math.ceil((u.H-y)/3);for(let i=0;i<3&&y<u.H;i++){const c=Math.min(b,u.H-y),e=y?Math.min(1,y):0,k1=k*[.55,1,1.35][i],yy=u.dy+y/p;g.save();g.transform(1,0,k1,1,lech-k1*yy,0);g.drawImage(anh,u.X,u.Y+y-e,u.W,c+e,u.dx,yy-e/p,u.dw,(c+e)/p);g.restore();lech+=k1*c/p;y+=c}};
 const quanh=(x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r);g.translate(-x,-y);f();g.restore()};
 const sc=(o.sc||1)*.75;g.save();g.translate(a,322);g.scale(sc,sc);
 {const w=(K.bong||32)*(1.28+nay*.03);g.drawImage(bongMem,-w+3,-8.5,w*2,17)}
 g.scale(h*bop*(L?-1:1)*(m.vua?.[1]??1),m.vua?.[1]??1);if(m.vua)g.translate(m.vua[0]*(L?-1:1),0);
 const g9=L?-1:1; // quay lưng: hình đã lật gương nên chiều nghiêng đổi dấu
 // chân
 const chan=(i,x)=>{const v=i?-1:1,z=sn*v,n=Math.max(0,cs*v)*A;g.save();if(B){g.translate(x,-21);g.rotate(-z*.72*A);g.translate(-x,21-n*4.2)}else{g.translate(x*(1-.0*A),-n*5.6);g.translate(-x,0)}X(i?'cr':'cl');g.restore()};
 const thanTren=f=>{g.save();g.translate(ngang*g9,nay);g.translate(0,-20);g.rotate(nghieng*g9);g.scale(2-ep,ep*(1+tho*.012*nghi));g.translate(0,20);f();g.restore()};
 const dauT=f=>{g.save();g.translate(ngang*1.15*g9+nghieng*g9*28,q.dy-tho*.5*nghi);quanh(0,-46,(nghieng+dq)*g9,f);g.restore()};
 const veChan=()=>{chan(0,B?-3:-8.4);chan(1,B?3:8.4)};
 const veA=()=>{if(!U.a)return;const u=K.lung;if(u=='dau')dauT(()=>uon('a',-62,vat*.8*g9));else thanTren(()=>u=='khan'?quanh(-6,-42,-vat*.5+Math.sin(T/210)*.05*(.5+A),()=>X('a')):u=='cung'?X('a'):u=='balo'?quanh(0,-20,-vat*.12,()=>X('a')):uon('a',-42,vat*1.5*g9))};
 const veB=()=>U.b&&thanTren(()=>uon('b',-31,vat*1.25*g9)),veC=()=>thanTren(()=>uon('c',-31,vat*.85*g9));
 const veD=()=>thanTren(()=>quanh(-12,-37,taT,()=>X(lenTay||!coXuong?'d':'dx'))),veE=()=>thanTren(()=>quanh(12,-37,taP,()=>X('e')));
 const veH=()=>dauT(()=>{X('hs');if(L)return;g.translate(nhin*3.4,0);X(nham?'hb':'hf');g.translate(-nhin*1.9,0);X('ht')});
 if(L){veE();veD();veChan();veB();veC();veA();veH()}else{veA();if(K.vayTruoc){veChan();veB()}else{veB();veChan()}veC();veD();veH();veE()}
 g.restore()}}})();
function person(a,c,d,st,o,t){NGUOI_DONG.ve(a,d,st,o,t)}
const sprite=o=>NGUOI_DONG.lay(o,o.face||'d'); // dựng trước hình để lần đầu xuất hiện khỏi phải chờ
