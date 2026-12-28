// Năm trò chơi dân gian ở Hội xuân: đập niêu, ném còn, nhảy sạp, kéo co, gói bánh chưng. Không cá cược, chơi giỏi thì được lì xì.
// Mỗi trò là một đối tượng: bat() bắt đầu, buoc(dt giây) tính, ve(t) vẽ trong khung 960x540, nhan()/tha() là nút hành động, cham(x,y) là chạm vào hình.
(()=>{
const {mem,veNguoi,nieu,co}=HOIXUAN,VR=960,VC=540;
const em=(a,b,dt,ms)=>a+(b-a)*(1-Math.exp(-dt*1000/ms)),kep=(v,a,b)=>Math.max(a,Math.min(b,v)),tron=ds=>{ds=[...ds];for(let i=ds.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[ds[i],ds[j]]=[ds[j],ds[i]]}return ds};
const nghin=n=>n.toLocaleString('vi-VN')+'đ';

// ===== Lì xì: mỗi trò thưởng đủ 3 lượt, sau 4 phút (một ngày trong game) thì đủ lại; quá lượt vẫn chơi, thưởng ít hơn =====
const NHO='tet-hoi'+location.search,LUOT=3,NGAY=240000;
let so={luot:{},thang:[],lon:false};
try{const d=JSON.parse(localStorage.getItem(NHO));if(d&&typeof d=='object')so={luot:d.luot&&typeof d.luot=='object'?d.luot:{},thang:Array.isArray(d.thang)?d.thang.filter(i=>HOIXUAN.GIAN.some(q=>q.id==i)):[],lon:!!d.lon}}catch(e){}
const luu=()=>{try{localStorage.setItem(NHO,JSON.stringify(so))}catch(e){}};
const daChoi=id=>{const r=so.luot[id];return Array.isArray(r)&&Date.now()-r[1]<NGAY&&Date.now()>=r[1]?+r[0]||0:0};
function thuong(id,tien,thang){const n=daChoi(id);if(!n)so.luot[id]=[0,Date.now()];so.luot[id][0]=n+1;
 const that=!tien?0:n<LUOT?tien:Math.max(1000,Math.floor(tien*.2/1000)*1000);
 const moi=thang&&!so.thang.includes(id);if(moi)so.thang.push(id);luu();
 if(that){money+=that;hud();save();mungLiXi(that)}return{that,moi,it:n>=LUOT&&tien>0}}
HOIXUAN.daThang=id=>so.thang.includes(id);HOIXUAN.quaLon=()=>so.thang.length>=HOIXUAN.GIAN.length&&!so.lon;
HOIXUAN.gapTrum=()=>{if(HOIXUAN.quaLon()){so.lon=true;luu();if(!gear.owned.includes('khan-hoi'))gear.owned.push('khan-hoi');gear.equip.hat='khan-hoi';money+=50000;hud();save();boom();mungLiXi(50000);
  return talkBox('Trùm hội','Giỏi quá! Thắng đủ cả năm trò rồi. Ông lì xì cháu bao lớn 50.000đ, tặng thêm Khăn đóng hội làng, cháu đội lên xem có oai không nào!')}
 const con=HOIXUAN.GIAN.filter(d=>!so.thang.includes(d.id)).map(d=>d.ten);
 talkBox('Trùm hội',so.lon?'Người thắng cả năm trò đây rồi! Cứ chơi tiếp cho vui, chơi giỏi vẫn có lì xì nhé.':`Vào hội phải chơi cho hết trò! Thắng đủ năm trò, ông tặng bao lì xì lớn 50.000đ và Khăn đóng hội làng. Cháu còn: ${con.join(', ')}.`)};

// ===== Tiếng =====
let nc=null,loa=null;
const keu=(ten,not=60,to=.3,sau=0)=>{try{if(!ac||ac.state!='running')return;if(!nc){nc=NHAC.nhacCu(ac);loa=ac.createGain();loa.gain.value=.5;loa.connect(ac.destination)}nc[ten](loa,not,ac.currentTime+sau+.005,.3,to)}catch(e){}};
const reo=()=>[72,76,79,84].forEach((n,i)=>keu('tranh',n,.4,i*.08));

// ===== Khung chơi =====
const lop=el('div','');lop.id='hoi-game';lop.hidden=true;lop.setAttribute('role','dialog');lop.setAttribute('aria-modal','true');
const cg=el('canvas',''),gx=cg.getContext('2d'),nut=el('button',''),bangGo=el('div','');nut.id='hoi-nut';nut.type='button';bangGo.id='hoi-bang';
const roiNut=exitBtn('Rời trò',()=>roi());lop.append(cg,roiNut,nut,bangGo);document.body.append(lop);
let tro=null,pha='',T=0,cuoi=0,k=1,ox=0,oy=0,L0=0,R0=960,U0=0,D0=540,hat=[],chuBay=[],rung=0,nenAnh=null,nenKey='',giu=false,vui=0,raf3=0;
const phimGiu={},inp={x:0,y:0};let can=null;
const huong=()=>{let a=(phimGiu.r?1:0)-(phimGiu.l?1:0),b=(phimGiu.d?1:0)-(phimGiu.u?1:0);if(can){a=can.dx;b=can.dy}const d=Math.hypot(a,b);return d>1?[a/d,b/d]:[a,b]};
const bay=(s,a,b,c='#fff',z=26)=>chuBay.push({s,a,b,c,z,t:0});
const tung=(a,b,n=26,mau=['#ff2e3f','#ffc83d','#fff','#2bb673'],luc=260)=>{for(let i=0;i<n;i++){const u=Math.random()*6.28,z=luc*(.35+Math.random()*.65);hat.push({a,b,x:Math.cos(u)*z,y:Math.sin(u)*z-luc*.6,c:mau[i%mau.length],r:3+Math.random()*4,t:0,l:.9+Math.random()*.7,q:Math.random()*6})}};
function mo(id){if(open||next)return;tro=TRO[id];tro.id=id;open=true;keys.l=keys.r=keys.u=keys.d=0;v=vy=0;lop.hidden=false;hat=[];chuBay=[];nenKey='';huongDan();cuoi=0;if(!raf3)raf3=requestAnimationFrame(vong)}
HOIXUAN.choi=mo;HOIXUAN.dangChoi=()=>!lop.hidden;HOIXUAN.nhip=()=>!lop.hidden&&pha=='choi'&&!!tro?.nhip; // trò có nhịp trống riêng thì nhạc nền im
function dong(){lop.hidden=true;tro=null;pha='';open=false;giu=false;can=null;for(const p in phimGiu)phimGiu[p]=0;keys.l=keys.r=keys.u=keys.d=0}
function roi(){if(pha!='choi')return dong();askLeave('Lượt đang chơi sẽ bị bỏ, không tính lì xì.',dong)}
const nutBang=(t,f,chinh)=>{const b=btn(t,f);b.className=chinh?'primary-btn':'subtle-btn';return b};
function hienBang(ten,html,nuts){bangGo.innerHTML=`<h3>${ten}</h3>${html}`;const d=el('div','');d.className='hang';d.append(...nuts);bangGo.append(d);bangGo.hidden=false;nut.hidden=true;nuts[0].focus({preventScroll:true})}
function huongDan(){pha='cho';tro.bat();T=0;const n=Math.max(0,LUOT-daChoi(tro.id));
 hienBang(tro.ten,`<ul>${tro.cach.map(c=>`<li>${c}</li>`).join('')}</ul><p class="thuong">${tro.thuong}. ${n?`Còn ${n} lượt thưởng đầy đủ.`:'Đã hết lượt thưởng đầy đủ, chơi tiếp được thưởng ít hơn.'}</p>`,[nutBang('Bắt đầu',batDau,1),nutBang('Để sau',dong)])}
function batDau(){pha='choi';tro.bat();T=0;hat=[];chuBay=[];vui=0;bangGo.hidden=true;nut.hidden=!tro.nut;nut.textContent=tro.nut||'';document.activeElement?.blur?.()}
function xong(tien,thang,loi){if(pha!='choi')return;pha='ket';const k=thuong(tro.id,tien,thang);if(thang){reo();tung(480,200,60)}vui=thang?1:.2;
 hienBang(thang?'Thắng rồi!':tien?'Cũng khá đấy!':'Tiếc quá!',`<p>${loi}</p><p class="tien">${k.that?'+'+nghin(k.that)+' lì xì':'Chưa có lì xì lượt này'}</p>${k.it?'<p class="thuong">Đã quá 3 lượt nên thưởng ít hơn. Vài phút nữa sẽ đủ lại.</p>':''}${k.moi?`<p class="thuong">Đã thắng ${so.thang.length}/5 trò${HOIXUAN.quaLon()?'. Ra gặp Trùm hội nhận quà lớn!':''}</p>`:''}`,[nutBang('Chơi lại',()=>{huongDan();batDau()},1),nutBang('Ra hội',dong)])}

// Cảnh chung phía sau: trời, đồi, cỏ, cờ và khán giả
function nenChung(){const w=R0-L0,h=D0-U0;R(L0,U0,w,h,G(0,150,0,VC,'#a9d66a','#6fae45'));R(L0,U0,w,210-U0,G(0,U0,0,210,'#8fd0f0','#e8f7ff'));C(L0+90,70,28,'#ffe36e');
 for(let i=0,a=L0-60;a<R0+200;a+=170,i++){const w=190+rnd(i)*70,b=95+rnd(i+4)*50;g.fillStyle=['#7fa892','#5d8f7c','#8fb3a0'][i%3];g.beginPath();g.moveTo(a-w,212);g.quadraticCurveTo(a-w/3,b,a,b);g.quadraticCurveTo(a+w/3,b,a+w,212);g.fill()}
 for(let a=L0;a<R0+20;a+=26)C(a,208+rnd(a|0)*8,17+rnd((a|0)+1)*9,'#3f7d45');
 for(let i=0;i<260;i++)E(L0+rnd(i+3)*w,235+rnd(i+11)*(D0-235),3+rnd(i)*3,2,i%4?'#0000000d':'#ffffff26');
 for(let i=0;i<46;i++){const a=L0+rnd(i+60)*w,b=250+rnd(i+70)*(D0-250);i%3?tuft(a,b,'#4f8a32'):flowers(a,b,['#ff7fae','#ffd60a','#fff'][i%9/3|0])}tro.nen?.()}
const KHAN=[9,4,1,7,3,6,8,11,5,0];
function khanGia(t,y=262,bo=()=>false){for(let i=0,a=L0+36;a<R0-20;a+=74,i++){if(bo(a))continue;const n=KHAN[i%10],nh=Math.abs(Math.sin(t/230+i*1.3))*(3+vui*13);E(a,y+2,17,4,'#0002');veNguoi({n},a,y-nh,.6,t,a>480?-1:1)}}
const coHoi=t=>{for(const [i,a] of [[0,L0+14],[1,R0-74]])co(a,300,t,[['#e0182d','#ffd45c'],['#1f8a7a','#ffe9b0']][i],i,110)};
function vong(t){if(lop.hidden)return raf3=0;raf3=requestAnimationFrame(vong);
 const dt=Math.min(.034,Math.max(0,(t-(cuoi||t-16))/1000));cuoi=t;const q=Math.min(devicePixelRatio||1,1.75),w=lop.clientWidth,h=lop.clientHeight;if(!w||!h)return;
 if(cg.width!=Math.round(w*q)||cg.height!=Math.round(h*q)){cg.width=Math.round(w*q);cg.height=Math.round(h*q);nenKey=''}
 k=Math.min(w/VR,h/VC);ox=(w-VR*k)/2;oy=(h-VC*k)/2;L0=-ox/k;R0=VR-L0;U0=-oy/k;D0=VC-U0;
 if(pha=='choi'){T+=dt;tro.buoc(dt)}vui=em(vui,pha=='ket'?vui:0,dt,1500);rung=em(rung,0,dt,90);
 g=gx;try{g.setTransform(1,0,0,1,0,0);const key=w+'x'+h+tro.id;if(nenKey!=key){nenKey=key;nenAnh=document.createElement('canvas');nenAnh.width=cg.width;nenAnh.height=cg.height;g=nenAnh.getContext('2d');g.setTransform(k*q,0,0,k*q,ox*q,oy*q);nenChung();g=gx}
  g.drawImage(nenAnh,0,0);g.setTransform(k*q,0,0,k*q,(ox+(Math.random()-.5)*rung)*q,(oy+(Math.random()-.5)*rung)*q);tro.ve(t,dt);
  hat=hat.filter(p=>(p.t+=dt)<p.l);for(const p of hat){p.y+=620*dt;p.x*=1-dt*.8;p.a+=p.x*dt;p.b+=p.y*dt;g.globalAlpha=Math.min(1,(p.l-p.t)*3);E(p.a,p.b,p.r,p.r*.6,p.c,p.q+p.t*7)}g.globalAlpha=1;
  chuBay=chuBay.filter(p=>(p.t+=dt)<1.05);for(const p of chuBay){const u=p.t/1.05,z=p.z*(1+.35*Math.max(0,1-p.t*6));g.globalAlpha=Math.min(1,(1-u)*2.4);g.lineJoin='round';g.font=`700 ${z}px 'Be Vietnam Pro',sans-serif`;g.textAlign='center';g.strokeStyle='#4a1d12';g.lineWidth=z*.2;const y=p.b-46*(1-(1-u)**2);g.strokeText(p.s,p.a,y);T_(p.s,p.a,y,z,p.c)}g.globalAlpha=1;
  if(can&&pha=='choi'){const[a,b]=can.o;C(a,b,54,'#3a0d1855');C(a+can.dx*36,b+can.dy*36,24,'#ffc83dcc')}
 }finally{g=main}}
const T_=(s,a,b,z,c='#3a1710')=>{g.fillStyle=c;g.font=`700 ${z}px 'Be Vietnam Pro',sans-serif`;g.textAlign='center';g.fillText(s,a,b)};
const the=(s,a,b,z=17)=>{g.font=`700 ${z}px 'Be Vietnam Pro',sans-serif`;const w=g.measureText(s).width+24;box(a-w/2,b-z-6,w,z+18,10,'#4a1d12d9');T_(s,a,b+2,z,'#ffe9b8')};
const gioChay=(con,tong)=>{const u=kep(con/tong,0,1);box(330,U0+16,300,16,8,'#4a1d12cc');box(333,U0+19,Math.max(10,294*u),10,5,u<.25?'#ff5a4a':'#ffc83d')};
// khi đang chơi trò thì cảnh hội phía sau bị che hết, khỏi vẽ cho nhẹ máy
const khungGoc=frame;frame=t=>{if(!lop.hidden){last=t;prevT=t;requestAnimationFrame(frame);return}khungGoc(t)};

// ----- Điều khiển -----
const nhan=()=>{if(pha!='choi'||giu)return;giu=true;tro.nhan?.()},tha=()=>{if(!giu)return;giu=false;if(pha=='choi')tro.tha?.()};
addEventListener('keydown',e=>{if(lop.hidden||ask.style.display=='flex')return;if(e.key=='Tab')return;e.stopImmediatePropagation();
 if(e.key=='Escape'){e.preventDefault();return roi()}if(pha!='choi'){if(!['Enter',' '].includes(e.key))e.preventDefault();return}
 if(e.ctrlKey||e.altKey||e.metaKey)return;e.preventDefault();const p=phimBam(e),h=map[p];if(h){if(!phimGiu[h])tro.phim?.(h);phimGiu[h]=1}else if((p=='e'||e.key==' '||e.key=='Enter')&&!e.repeat)nhan();else if(!e.repeat)tro.so?.(+e.key)},true);
addEventListener('keyup',e=>{const p=phimBam(e),h=map[p];if(h)phimGiu[h]=0;else if(p=='e'||e.key==' '||e.key=='Enter')tha();if(!lop.hidden)e.stopImmediatePropagation()},true);
addEventListener('blur',()=>{for(const p in phimGiu)phimGiu[p]=0;can=null;tha()});
const chamO=e=>[(e.offsetX-ox)/k,(e.offsetY-oy)/k];
cg.onpointerdown=e=>{e.preventDefault();if(pha!='choi')return;const p=chamO(e);if(tro.can){can={id:e.pointerId,o:p,dx:0,dy:0};try{cg.setPointerCapture(e.pointerId)}catch(e){}}else if(tro.cham)tro.cham(...p);else nhan()};
cg.onpointermove=e=>{if(can?.id!=e.pointerId)return;const p=chamO(e),a=(p[0]-can.o[0])/46,b=(p[1]-can.o[1])/46,d=Math.max(1,Math.hypot(a,b));can.dx=a/d;can.dy=b/d};
cg.onpointerup=cg.onpointercancel=cg.onlostpointercapture=e=>{if(can&&can.id==e.pointerId)can=null;else if(!tro?.can)tha()};
nut.onpointerdown=e=>{e.preventDefault();try{nut.setPointerCapture(e.pointerId)}catch(e){}nhan()};nut.onpointerup=nut.onpointercancel=()=>tha();cg.oncontextmenu=nut.oncontextmenu=e=>e.preventDefault();

const TRO={};
// ===== 1. Đập niêu: nhớ chỗ rồi bịt mắt mà đi =====
TRO.nieu=(()=>{const X=[180,330,480,630,780],QUA=[30000,20000,10000,5000,0];let q,p,ph,dem,vai,man,hoi,loi,loiT,trung,manh,bayT,xin;
 const nen=()=>{E(480,400,430,120,'#b9854e');E(480,398,422,113,'#d9ab72');for(let i=0;i<150;i++){const u=rnd(i)*6.28,z=Math.sqrt(rnd(i+5))*.95;E(480+Math.cos(u)*420*z,398+Math.sin(u)*112*z,3,2,'#7a502833')}};
 const gan=()=>X.map((a,i)=>[Math.hypot(p.x-a,(p.y-318)*1.2),i]).sort((a,b)=>a[0]-b[0])[0];
 return{ten:'Đập niêu đất',nut:'Đập',can:1,nen,thuong:'Trong niêu có 5.000đ đến 30.000đ, một niêu chỉ có nước',
  cach:['Nhìn kỹ niêu nào giấu bao lì xì lớn, rồi mắt sẽ bị bịt lại.','Đi tới dưới niêu đó bằng phím mũi tên, trên điện thoại thì kéo ngón tay trên màn hình.','Nghe bà con mách đường, tới nơi thì bấm Đập (phím E). Chỉ được đập một lần.'],
  bat(){q=tron(QUA);p={x:480,y:470,vx:0,vy:0,d:1,di:0,q:0,mat:'u'};ph='nhin';dem=0;vai=0;man=0;hoi=.6;loi='';loiT=0;trung=-1;manh=[];bayT=0;xin=0},
  nhan(){if(ph!='di')return;ph='dap';dem=0;const [d,i]=gan();trung=d<54?i:-1},
  buoc(dt){dem+=dt;
   if(ph=='nhin'){man=mem(2.6,3.3,dem);if(dem>3.3){ph='di';dem=0;keu('cai',0,.5)}return}
   if(ph=='di'){const [a,b]=huong();xin+=dt;p.vx=em(p.vx,a*215+Math.sin(xin*1.3)*26,dt,150);p.vy=em(p.vy,b*165+Math.sin(xin*.9+2)*15,dt,150);p.x=kep(p.x+p.vx*dt,80,880);p.y=kep(p.y+p.vy*dt,305,495);const v=Math.hypot(p.vx,p.vy);p.di+=v*dt*.045;if(Math.abs(p.vx)>12)p.d=p.vx<0?-1:1;
    hoi-=dt;if(hoi<=0){const [d,i]=gan();hoi=1.15;loi=d<50?'Đúng rồi, đập đi!':p.y>365?'Tiến lên nữa!':p.x<X[i]?'Sang phải chút!':'Sang trái chút!';loiT=1;keu(d<50?'mo':'con',0,d<50?.6:.35)}loiT=Math.max(0,loiT-dt*.6);
    if(dem>18){ph='dap';dem=0;trung=-1}return}
   if(ph=='dap'){vai=dem<.34?-1.1*mem(0,.34,dem):-1.1+2.3*mem(.34,.46,dem);if(dem>.42&&!bayT){bayT=.001;man=0;if(trung>=0){rung=16;keu('cai',0,.7);keu('phao',0,.5);for(let i=0;i<16;i++)manh.push({x:X[trung],y:196,vx:(Math.random()-.5)*420,vy:-Math.random()*320,q:Math.random()*6,w:(Math.random()-.5)*14,r:5+Math.random()*9});if(q[trung])tung(X[trung],200,34,['#ffc83d','#e0182d','#fff']);else tung(X[trung],200,40,['#8fd8ff','#5ab4e8','#d8f3ff'],200);vui=1}else{keu('senh',0,.4);bay('Hụt rồi!',p.x,p.y-150,'#ffd45c')}}
    if(bayT)bayT+=dt;manh.forEach(m=>{m.vy+=900*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.q+=m.w*dt;if(m.y>338){m.y=338;m.vy*=-.35;m.vx*=.6;m.w*=.5}});
    if(dem>2.4){const t=trung<0?0:q[trung];xong(t,t>=10000,trung<0?`Gậy đập trúng không khí. Niêu lớn nhất ở vị trí thứ ${q.indexOf(30000)+1} từ trái sang.`:t?`Niêu vỡ, bao lì xì ${nghin(t)} rơi ra!`:'Ào! Niêu này toàn nước, ướt hết cả áo mới.')}}},
  ve(t,dt){khanGia(t);coHoi(t);for(const a of [92,868]){E(a,322,30,6,'#0003');L([[a-14,322],[a,96]],9,'#7da33c');L([[a+14,322],[a,96]],9,'#93b84c')}L([[74,102],[886,102]],10,'#93b84c');for(let a=100;a<880;a+=60)L([[a,97],[a,107]],2,'#54762a');
   X.forEach((a,i)=>{const u=Math.sin(t/850+i*1.3)*.07;if(i!=trung||!bayT){E(a,322,20,5,'#0002');g.save();g.translate(a,104);g.rotate(u);L([[0,0],[0,72]],2.4,'#5a3a20');nieu(0,96,1.7,['#b5653a','#a4552e','#c0744a','#ad5d34','#b86a40'][i]);T_(i+1,0,104,18,'#ffe9b8');g.restore()}
    // nhìn trước: quà bay lên khỏi niêu rồi chui lại vào
    const h=pha=='cho'?0:ph=='nhin'?mem(.1,.5,dem)*(1-mem(2.1,2.6,dem)):bayT?mem(.3,.7,bayT):0;if(h>0&&(i!=trung||!bayT)){const y=196-72*h;g.globalAlpha=h;qua(a,y,q[i],.9);g.globalAlpha=1}});
   manh.forEach(m=>{g.save();g.translate(m.x,m.y);g.rotate(m.q);P([[-m.r,-m.r*.5],[m.r,-m.r*.3],[m.r*.5,m.r*.7],[-m.r*.6,m.r*.5]],'#a4552e');g.restore()});
   E(p.x,p.y,24,6,'#0003');const v=Math.hypot(p.vx,p.vy);g.save();g.translate(p.x+p.d*17,p.y-46);g.rotate(p.d*(.5+vai));L([[0,10],[0,-86]],8,'#6b3f22');L([[0,10],[0,-86]],4,'#b07c42');g.restore();
   veNguoi({me:1,face:ph=='di'&&v>14&&Math.abs(p.vx)>Math.abs(p.vy)?'s':'d',task:'nước',look:{...gear.equip,hand:null}},p.x,p.y,1.05,t,p.d,ph=='di'&&v>14?p.di:0);
   if(trung>=0&&bayT){const u=mem(.05,.8,bayT);qua(X[trung]+(X[trung]>480?-95:95)*u,200+130*u-Math.sin(u*3.14)*70,q[trung],1+u*.5)}
   if(man>.01){g.globalAlpha=man*.985;R(L0,U0,R0-L0,D0-U0,'#8c1420');g.globalAlpha=man*.16;for(let i=-6;i<34;i++){const a=L0+i*58+Math.sin(t/1400)*7;L([[a,U0],[a+150,D0]],16,i%2?'#ffb3a0':'#3a0508')}g.globalAlpha=1;
    if(ph=='di'){gioChay(18-dem,18);T_('Mắt đang bị bịt, nghe mách đường nhé',480,U0+62,18,'#ffd9c0');if(loiT>0){g.globalAlpha=Math.min(1,loiT*2);box(330,236,300,58,18,'#fffaf0');T_(loi,480,273,23,'#8c1420');g.globalAlpha=1}}}
   else if(ph=='nhin'&&pha=='choi')the('Nhớ kỹ niêu nào giấu bao lớn nhé!',480,U0+48,20)},
  _t:()=>({ph,q,p,X})}})();
const qua=(a,b,n,k=1)=>{g.save();g.translate(a,b);g.scale(k,k);if(!n){E(0,4,17,19,'#5ab4e8');P([[-15,-4],[0,-32],[15,-4]],'#5ab4e8');E(-6,4,4,7,'#d8f3ff');T_('Nước',0,42,15,'#1f4f86')}else{const c=n>=20000?'#d0142a':'#e8503a';box(-20,-28,40,54,5,c);box(-20,-28,40,17,5,'#a30f20');C(0,-8,9,'#ffd45c');T_('Lộc',0,-5,8,c);box(-34,15,68,21,6,'#fff3d0');T_(n/1000+' nghìn',0,31,14,'#8c1420')}g.restore()};

// ===== 2. Ném còn =====
TRO.con=(()=>{const X=712,A=64*Math.PI/180;let gio,luc,nam,qc,duoi,lan,trung,vetCu,vet,vy9,no,cho,tay,rach;
 const vong9=()=>150+(lan>=2?Math.sin(T*1.15)*24:0),moi=()=>{gio=lan==0?0:kep((Math.random()*2-1)*1.15,-1,1);luc=0;nam=false;qc=null;cho=0};
 return{ten:'Ném còn',nut:'Giữ rồi thả',thuong:'Mỗi quả lọt vòng 5.000đ, tối đa 20.000đ',cach:['Giữ nút (phím E, phím cách hoặc chạm màn hình) để lấy lực, thả ra để ném.','Ném năm quả còn, cho lọt vòng đỏ trên cây nêu. Lọt từ hai quả là thắng.','Nhìn mũi tên và dải lụa để đoán gió. Từ quả thứ ba, vòng còn đung đưa lên xuống.'],
  nen(){E(170,470,130,34,'#d2a26a');E(X,470,90,26,'#d2a26a')},
  bat(){lan=0;trung=0;vetCu=[];vet=[];no=0;tay=0;rach=[];duoi=[];moi()},
  nhan(){if(!qc&&!nam&&lan<5){nam=true;luc=0;cho=0}},tha(){if(!nam)return;nam=false;const v=560+luc*520;qc={x:196,y:340,vx:Math.cos(A)*v,vy:-Math.sin(A)*v,xong:0};vet=[];tay=1;keu('sao',76,.25);duoi=Array.from({length:9},()=>[196,340])},
  buoc(dt){if(nam){cho+=dt;const u=cho/1.05%2;luc=u<1?u:2-u}tay=em(tay,nam?-1:0,dt,nam?160:260);no=em(no,0,dt,350);
   if(!qc)return;const px=qc.x,py=qc.y;qc.vx+=gio*125*dt;qc.vy+=900*dt;qc.x+=qc.vx*dt;qc.y+=qc.vy*dt;if(!qc.dung)vet.push([qc.x,qc.y]);
   let [a,b]=[qc.x,qc.y];duoi=duoi.map((d,i)=>{const dx=d[0]-a,dy=d[1]+38*dt-b,z=Math.hypot(dx,dy)||1,m=Math.min(z,9);d=[a+dx/z*m,b+dy/z*m];[a,b]=d;return d});
   if(px<X&&qc.x>=X&&!qc.xong){const u=(X-px)/(qc.x-px),y=py+(qc.y-py)*u,v=vong9();if(Math.abs(y-v)<35){qc.xong=1;trung++;no=1;vui=1;reo();tung(X,v,34);bay('Trúng!',X,v-60,'#ffe28a',34);rach.push(1)}else{qc.xong=2;bay(y<v?'Cao quá!':'Thấp quá!',X,v-54,'#fff',24);if(Math.abs(y-v)<50){qc.vx*=-.35;keu('mo',0,.5)}}}
   if(qc.y>468){if(!qc.dung){qc.dung=1;keu('con',0,.3);if(!qc.xong)bay(qc.x<X?'Non tay quá!':'Mạnh quá!',kep(qc.x,L0+90,R0-90),420,'#fff',24);cho=0}qc.y=468;qc.vy*=-.42;qc.vx*=.55}
   if(qc.dung||qc.x>R0+80){cho+=dt;if(cho>.95||qc.x>R0+80){vetCu=vet;lan++;if(lan>=5)return xong(Math.min(4,trung)*5000,trung>=2,`Lọt vòng ${trung}/5 quả còn.`);moi()}}},
  ve(t){khanGia(t,262,a=>Math.abs(a-X)<60);coHoi(t);const v=vong9();E(X,470,26,6,'#0003');L([[X,470],[X+3,v+34]],9,'#79a83a');for(let b=450;b>v+50;b-=32)L([[X-5,b],[X+7,b]],2.4,'#4f7a24');
   // vòng còn nhìn nghiêng, nửa sau vẽ trước quả còn
   const vongv=(a0,a1)=>{g.lineCap='round';g.lineWidth=8+no*5;g.strokeStyle='#c4101f';g.beginPath();g.ellipse(X,v,15+no*4,40+no*5,0,a0,a1);g.stroke();g.lineWidth=2.5;g.strokeStyle='#ffd45c';g.beginPath();g.ellipse(X,v,15+no*4,40+no*5,0,a0,a1);g.stroke()};vongv(-Math.PI/2,Math.PI/2);
   for(let i=0;i<5;i++){const pts=[];for(let j=0;j<7;j++)pts.push([X-10+i*5+gio*j*j*1.1+Math.sin(t/240-j*.7+i)*j*1.1,v+42+j*8]);L(pts,3.4,['#e0182d','#ffc83d','#2bb673','#1f8ad0','#ff7fae'][i])}
   if(vetCu.length)vetCu.forEach((p,i)=>i%4||C(...p,2.4,'#ffffff8c'));
   // người ném
   E(170,470,26,6,'#0003');veNguoi({me:1,face:'s',look:{...gear.equip,hand:null}},170,470,1.12,t,1,0,tay*.13);
   const ve9=(a,b)=>{L([[a,b],...duoi],7,'#ff7fae');L([[a,b],...duoi.slice(0,6)],3.5,'#ffd45c');C(a,b,13,'#8c1420');C(a,b,11,'#e0182d');for(let i=0;i<4;i++){const u=i*1.57+a/40;L([[a,b],[a+Math.cos(u)*10,b+Math.sin(u)*10]],2.4,'#ffd45c')}C(a,b,4,'#fff3d0')};
   if(qc)ve9(qc.x,qc.y);else if(lan<5){const a=190+tay*26,b=362+Math.abs(tay)*12;let [m,n]=[a,b];duoi=(duoi.length?duoi:Array.from({length:9},()=>[a,b])).map((d,i)=>{const e=[em(d[0],m+Math.sin(t/260+i)*1.4,.016,40),em(d[1],n+8,.016,40)];[m,n]=e;return e});ve9(a,b)}
   vongv(Math.PI/2,Math.PI*1.5);
   // gió
   const c=[480,U0+58];box(c[0]-92,c[1]-30,184,44,12,'#4a1d12d9');T_(Math.abs(gio)<.12?'Lặng gió':'Gió '+(gio>0?'thổi tới':'thổi ngược'),c[0]+(Math.abs(gio)<.12?0:-22),c[1]-2,17,'#ffe9b8');if(Math.abs(gio)>=.12){const d=gio>0?1:-1,z=14+Math.abs(gio)*20,a=c[0]+62+Math.sin(t/220)*2;L([[a-d*z/2,c[1]-8],[a+d*z/2,c[1]-8]],5,'#8fd8ff');P([[a+d*(z/2+9),c[1]-8],[a+d*z/2,c[1]-16],[a+d*z/2,c[1]]],'#8fd8ff')}
   for(let i=0;i<5;i++){C(400+i*40,D0-24,12,i<lan?'#6b4a3a':'#e0182d');C(400+i*40,D0-24,5,'#ffd45c')}the('Lọt vòng: '+trung,130,U0+48);
   if(nam||luc&&!qc){box(66,300,26,150,13,'#4a1d12d9');const h=142*luc;box(70,446-h,18,h,9,G(0,450,0,304,'#2bb673','#ffc83d','#ff3b30'));L([[62,446-142*.655],[96,446-142*.655]],3,'#fff')}},
  _t:()=>({gio,luc,qc,lan,trung,X,vong:vong9(),nam})}})();

// ===== 3. Nhảy sạp =====
TRO.sap=(()=>{let nhac9,ke,dung9,combo,nhay,tu,toi9,huong9,vap,meo,xg;const CAP=i=>264+i*144,GIUA=i=>192+i*144,SO=24;const NHAC=[72,74,76,79,76,74,72,69,72,76,79,81,79,76,74,76,79,81,84,81,79,76,74,72];
 const mo9=()=>{let d=9;for(const n of nhac9){const z=Math.abs(T-n.t)/(n.k/2);if(z<d)d=z}if(T<nhac9[0].t)d=T<nhac9[0].t-nhac9[0].k*.5?0:d;if(T>nhac9[SO-1].t)d=Math.min(d,Math.max(0,1-(T-nhac9[SO-1].t)));return 1-mem(.52,.93,d)};
 const nhayToi=(x,s=.2)=>{tu=vtr();toi9=x;nhay=[T,s]},vtr=()=>nhay?tu+(toi9-tu)*mem(0,1,(T-nhay[0])/nhay[1]):toi9,cao=()=>nhay?Math.sin(kep((T-nhay[0])/nhay[1],0,1)*Math.PI)*30:0;
 return{ten:'Nhảy sạp',nut:'Nhảy',nhip:1,thuong:'Mỗi nhịp đúng 1.000đ',cach:['Bấm nút (phím E, phím cách hoặc chạm màn hình) đúng lúc hoa sen chạy vào vòng đỏ, cũng là lúc sào tre mở ra.','Có 24 nhịp, càng về sau càng nhanh. Đúng từ 15 nhịp là thắng.','Bấm bừa cũng tính là vấp sào đấy!'],
  nen(){E(480,410,400,110,'#b9854e');E(480,408,392,104,'#d9ab72')},
  bat(){nhac9=[];let t=2.2;for(let i=0;i<SO;i++){const k=.86-.36*mem(0,1,i/(SO-1));nhac9.push({t,k,kq:0});t+=k}ke=0;dung9=0;combo=0;nhay=null;toi9=GIUA(0);tu=toi9;huong9=1;meo=0;vap=0;xg=0},
  nhan(){const n=nhac9.filter(n=>!n.kq).sort((a,b)=>Math.abs(a.t-T)-Math.abs(b.t-T))[0];if(!n||Math.abs(n.t-T)>.32){if(n&&T>1){combo=0;meo=1}return}const d=T-n.t,z=Math.abs(d);
   if(z<=.15){n.kq=z<=.075?2:1;dung9++;combo++;vui=Math.min(1,.3+combo*.07);bay(n.kq==2?'Tuyệt!':'Được!',330,U0+112,n.kq==2?'#ffe28a':'#fff',24);keu('tranh',NHAC[nhac9.indexOf(n)],.5);keu('chuong',NHAC[nhac9.indexOf(n)]+12,.08);nhayToi(CAP(xg),.17);n.ra=1}else truot(n,d<0?'Vội quá!':'Chậm rồi!')},
  buoc(dt){meo=em(meo,0,dt,260);for(const n of nhac9){if(!n.g&&T>=n.t){n.g=1;keu('cai',0,.42)}if(!n.d&&T>=n.t+n.k*.5){n.d=1;keu('mo',0,.55);keu('cac',0,.25)}if(!n.kq&&T>n.t+.16)truot(n,'Lỡ nhịp!');
    if(n.ra==1&&T>n.t+n.k*.3){n.ra=2;const a=xg+(huong9>0?1:0);nhayToi(GIUA(a),.17);xg+=huong9;if(xg>3){xg=3;huong9=-1}if(xg<0){xg=0;huong9=1}}}
   if(T>nhac9[SO-1].t+1.3)xong(dung9*1000,dung9>=15,`Nhảy đúng ${dung9}/${SO} nhịp.`)},
  ve(t){khanGia(t);coHoi(t);const o=pha=='choi'?mo9():.5+.5*Math.cos(t/420),gap=12+30*o;
   const nguoi=(a,b,h,o2,k,d,ng=0)=>{E(a,b,20-h*.2,5,'#0003');veNguoi(o2,a,b-h,k,t,d,0,ng)};
   for(let i=0;i<4;i++){nguoi(CAP(i)-14,336,0,{n:[4,6,5,11][i]},.66,1,Math.sin(o*3.14)*.03)}
   const nb=i=>{const n=pha=='choi'?nhac9.findIndex(n=>T<n.t+n.k*.3):t/840|0,m=(n<0?SO:n)+i,z=pha=='choi'&&n>=0?mem(nhac9[n].t-nhac9[n].k*.35,nhac9[n].t,T):mem(.1,.9,t/840%1),w=c=>{c=((c%6)+6)%6;return c<=3?c:6-c};const a=w(m),b=w(m+1);return[CAP(0)+144*(a+(b-a)*z),Math.sin(z*3.14)*22,b<a?-1:1]};
   const sao9=(d,i)=>{const a=CAP(i)+d*gap;L([[a-16,340],[a+26,486]],11,'#4f7a24');L([[a-16,340],[a+26,486]],8,'#93b84c');for(let j=1;j<5;j++){const u=j/5;L([[a-16+42*u-5,340+146*u],[a-16+42*u+5,340+146*u]],2,'#54762a')}};
   for(let i=0;i<4;i++)for(const d of [-1,1])sao9(d,i);
   for(const [i,n,b] of [[0,3,378],[3,9,402]]){const [a,h,d]=nb(i);nguoi(a,b,h,{n},.72,d)}
   const a=vtr();nguoi(a+6,442,cao(),{me:1,face:'s',look:{...gear.equip,hand:null}},1,huong9,Math.sin(T*34)*.16*meo);
   for(let i=0;i<4;i++)nguoi(CAP(i)+34,514,0,{n:[7,0,8,1][i]},.62,-1);
   // thanh nhịp: hoa sen chạy từ phải sang trái vào vòng đỏ
   const y=U0+66;box(270,y-24,420,48,24,'#4a1d12d9');g.save();g.beginPath();g.roundRect(274,y-22,412,44,22);g.clip();if(pha=='choi')for(const n of nhac9){const a=330+(n.t-T)*250;if(a<250||a>720||n.kq>0)continue;g.globalAlpha=n.kq<0?.35:1;for(let i=0;i<8;i++)E(a+Math.cos(i*.785)*9,y+Math.sin(i*.785)*9,7,4.4,n.kq<0?'#998':'#ff9fc4',i*.785);C(a,y,5,'#ffd45c');g.globalAlpha=1}g.restore();
   const z=1+(1-o)*0+o*.1;g.lineWidth=5;g.strokeStyle='#ff4a4a';g.beginPath();g.arc(330,y,21*z,0,7);g.stroke();the(`Đúng ${dung9||0}/${SO}`,130,U0+48);if(combo>2)the('Liền '+combo,800,U0+48)},
  _t:()=>({nhac9,dung9,T})};
 function truot(n,s){n.kq=-1;combo=0;meo=1;bay(s,330,U0+112,'#ffb3a0',22);keu('senh',0,.25)}})();

// ===== 4. Kéo co =====
TRO.keo=(()=>{let vt,vd,suc,ke,k9,bui,nga,ng1,ng2,di,trong9,daBam,nhip9;const GH=165,GIO9=35;
 const chuKy=()=>.86-.2*mem(0,25,T);
 return{ten:'Kéo co',nut:'Kéo',nhip:1,thuong:'Thắng được 15.000đ',cach:['Đội bạn ở bên trái. Bấm Kéo (phím E, phím cách hoặc chạm màn hình) đúng lúc vòng tròn khép lại, theo tiếng trống.','Kéo đúng nhịp thì cả đội cùng ghì. Bấm loạn thì đội mất sức.','Đưa khăn đỏ qua vạch bên mình là thắng. Hết 35 giây thì khăn nghiêng về bên nào, bên đó thắng.'],
  nen(){E(480,430,470,88,'#b9854e');E(480,428,462,82,'#d9ab72')},
  bat(){vt=0;vd=0;suc=1;ke=1.6;k9=.86;bui=[];nga=0;ng1=ng2=.26;di=0;trong9=0;daBam=-9;nhip9=0},
  nhan(){if(nga)return;const d=ke-T,dt2=d<k9/2?d:d-k9,z=Math.abs(d)<Math.abs(ke-k9-T)?Math.abs(d):Math.abs(ke-k9-T);const nay=d<k9/2?nhip9:nhip9-1;if(daBam===nay){suc=Math.max(.15,suc-.14);return bay('Loạn nhịp!',480,300,'#ffb3a0',22)}
   if(z<=.17&&T>.8){const f=z<=.09?1:.62;daBam=nay;vd-=.46*f*(.15+.85*suc);vui=Math.min(1,vui+.3);trong9=1;ng1+=.12*f;bay(f==1?'Dô ta!':'Dô!',250,300,f==1?'#ffe28a':'#fff',f==1?32:24);keu('con',0,.6);for(let i=0;i<6;i++)bui.push([170+i*22+Math.random()*20,462,0])}
   else{suc=Math.max(.15,suc-.16);bay('Lệch nhịp!',480,300,'#ffb3a0',22);keu('senh',0,.2)}},
  buoc(dt){if(nga){nga+=dt;const s=vt<0?-1:1;ng1=em(ng1,s<0?.95:-.9,dt,260);ng2=em(ng2,s<0?-.9:.95,dt,260);if(nga>1.7)xong(vt<0?15000:0,vt<0,vt<0?'Cả đội cùng ghì, dây về hẳn sân mình!':'Đội bạn khoẻ quá, giữ nhịp trống đều hơn nhé.');return}
   if(T>=ke){keu('cai',0,.6);trong9=1;k9=chuKy();ke+=k9;nhip9++}trong9=em(trong9,0,dt,160);suc=Math.min(1,suc+dt*.09);
   if(T>1.6)vd+=(.215+.05*Math.sin(T*1.7)+.04*Math.sin(T*3.1))*dt;vd*=Math.exp(-dt/.42);const cu=vt;vt=kep(vt+vd*dt*1.0,-1,1);di+=Math.abs(vt-cu)*GH*.12;ng1=em(ng1,.25-vd*.35,dt,170);ng2=em(ng2,.25+vd*.35,dt,170);
   if(Math.abs(vt)>=1||T>GIO9){if(Math.abs(vt)<1)vt=vt<-.02?vt:Math.max(vt,.02);nga=.001;rung=14;keu('choe',0,.4);bay(vt<0?'Thắng rồi!':'Thua mất rồi!',480,250,vt<0?'#ffe28a':'#ffb3a0',44)}},
  ve(t,dt){khanGia(t);coHoi(t);const p=vt*GH;for(const [a,c] of [[480-GH,'#e0182d'],[480+GH,'#1f6fb0'],[480,'#fff']])L([[a+10,392],[a-10,484]],5,c+'cc');
   bui=bui.filter(b=>(b[2]+=dt*1.6)<1);bui.forEach(([a,b,u])=>C(a+p,b-u*14,5+u*13,`rgba(190,150,100,${.45*(1-u)})`));
   const y=404,pts=[];for(let i=0;i<=28;i++){const a=104+i*27+p;pts.push([a,y+(nga?Math.sin(i/28*3.14)*24*mem(0,.4,nga):Math.sin(i/28*3.14)*3+Math.sin(t/60+i*.8)*Math.abs(vd)*3)])}
   const doi=(b,sau)=>{for(let i=0;i<3;i++){const o=sau?18:0,a=130+i*88+o+p,c=830-i*88-o+p,ph=Math.sin(t/290+i)*.02;E(a,b+2,24,5,'#0003');E(c,b+2,24,5,'#0003');const me=!sau&&i==2;veNguoi(me?{me:1,face:'s',look:{...gear.equip,hand:null}}:{n:sau?[11,6,5][i]:[4,3][i]},a,b,1,t,1,di>0&&Math.abs(vd)>.1&&!nga?di+i*2:0,-ng1-ph);veNguoi({n:sau?[7,1,10][i]:[8,5,4][i]},c,b,1,t,-1,Math.abs(vd)>.1&&!nga?di+i*2:0,ng2+ph)}};
   doi(446,1);L(pts,11,'#6b3f22');L(pts,8,'#b98a4a');for(let i=0;i<27;i++)L([[pts[i][0]+6,pts[i][1]-3],[pts[i][0]+14,pts[i][1]+3]],2,'#8a5a2a');const m=pts[14],l=Math.sin(t/180)*5;P([[m[0]-8,m[1]],[m[0]+8,m[1]],[m[0]+13+l,m[1]+54],[m[0]+l,m[1]+46],[m[0]-11+l,m[1]+54]],'#e0182d');box(m[0]-10,m[1]-8,20,16,5,'#ffc83d');doi(478,0);
   // vòng nhịp trống
   const c=[480,U0+96];C(...c,40+trong9*5,'#8c1420');C(...c,33+trong9*5,'#ffe9b8');C(...c,9,'#d0142a');if(pha=='choi'&&!nga){const u=kep((ke-T)/k9,0,1);g.lineWidth=6;g.strokeStyle=u<.12||u>.88?'#2bb673':'#ff5a4a';g.beginPath();g.arc(...c,40+u*58,0,7);g.stroke()}
   gioChay(GIO9-T,GIO9);box(L0+24,U0+22,190,20,10,'#4a1d12d9');box(L0+27,U0+25,Math.max(12,184*suc),14,7,suc<.45?'#ff5a4a':'#2bb673');T_('Sức cả đội',L0+118,U0+60,15,'#4a1d12')},
  _t:()=>({ke,k9,vt,suc,T,nga})}})();

// ===== 5. Gói bánh chưng =====
TRO.banh=(()=>{const MON=[['la','Lá dong'],['gao','Gạo nếp'],['dau','Đậu xanh'],['thit','Thịt mỡ'],['lat','Lạt buộc']],THU=['la','gao','dau','thit','dau','gao','la','lat'],MAU={la:'#4c9a34',gao:'#fffaf0',dau:'#ffd45c',thit:'#e58a7a'},GIO9=36;let khay,b,sel,tru,xongb,goi,saiT,ban;const KX=i=>160+i*160;
 const xao=()=>{const cu=khay&&Object.fromEntries(khay.map(k=>[k.m,k.x]));khay=tron(MON.map(m=>m[0])).map((m,i)=>({m,x:cu?cu[m]:KX(i),i,nho:0}))},banhMoi=()=>{b=[];goi=0};
 const lay=i=>{if(goi||pha!='choi')return;const q=khay.find(q=>q.i==i);if(!q)return;sel=i;q.nho=1;if(THU[b.length]==q.m){b.push({m:q.m,t:0,x:KX(i)});keu('tranh',[67,69,72,74,76,79,81,84][b.length-1],.45);if(b.length==8){goi=.001;reo()}}else{tru+=2;saiT=1;rung=8;keu('senh',0,.4);bay('Chưa tới lượt món này! −2 giây',480,330,'#ffb3a0',22)}};
 const hinh=(m,a,c,k=1)=>{g.save();g.translate(a,c);g.scale(k,k);if(m=='la'){for(const d of [-.5,0,.5])E(0,0,34,11,d?'#4c9a34':'#5fb043',d);L([[-30,0],[30,0]],2,'#2f6f24')}else if(m=='lat'){for(let i=0;i<3;i++){g.lineWidth=4;g.strokeStyle=i%2?'#e8cf95':'#d9b65f';g.beginPath();g.ellipse(0,-6+i*6,26,10,.1*i,0,7);g.stroke()}}else{E(0,8,34,13,'#8a5a2a');E(0,5,31,11,'#c9985f');for(let i=0;i<20;i++){const u=rnd(i+2)*6.28,z=Math.sqrt(rnd(i+9));m=='thit'?i<7&&(box(-16+i%4*11-4,-10+(i>>2)*9,13,9,3,'#e58a7a'),R(-16+i%4*11-4,-7+(i>>2)*9,13,3,'#fff3ea')):E(Math.cos(u)*25*z,-3+Math.sin(u)*8*z,m=='gao'?5:4.4,m=='gao'?2.6:4,m=='gao'?(i%2?'#fff':'#f3ead6'):(i%2?'#ffd45c':'#f0b92e'),u)}}g.restore()};
 return{ten:'Gói bánh chưng',thuong:'1 chiếc 10.000đ, 2 chiếc 15.000đ, từ 3 chiếc 20.000đ',cach:['Xếp đúng thứ tự: lá, gạo, đậu, thịt, đậu, gạo, lá, rồi buộc lạt.','Chạm vào khay để lấy món. Trên máy tính có thể dùng phím trái, phải và E, hoặc phím số 1 đến 5.','Có 36 giây, lấy sai món bị trừ 2 giây. Gói xong từ hai chiếc là thắng.'],
  nen(){P([[70,300],[890,300],[960,524],[0,524]],'#7a4a2a');P([[82,306],[878,306],[944,516],[16,516]],'#f0d9a0');for(let i=0;i<27;i++)L([[96+i*30,306],[34+i*34.4,516]],2,'#d0142a3d')},
  bat(){khay=null;xao();tru=0;xongb=0;sel=2;saiT=0;ban=[];banhMoi()},cham(a,c){if(c<385)return;const i=Math.round((a-160)/160);if(i>=0&&i<5&&Math.abs(a-KX(i))<78)lay(i)},nhan(){lay(sel)},phim(h){if(h=='l')sel=(sel+4)%5;if(h=='r')sel=(sel+1)%5},so(n){if(n>=1&&n<=5)lay(n-1)},
  buoc(dt){saiT=em(saiT,0,dt,200);khay.forEach(q=>{q.x=em(q.x,KX(q.i),dt,130);q.nho=em(q.nho,0,dt,130)});b.forEach(l=>l.t+=dt);if(goi){goi+=dt;if(goi>1.25){xongb++;ban.push(0);bay('Xong chiếc thứ '+xongb+'!',480,170,'#ffe28a',30);tung(480,250,26,['#4c9a34','#ffd45c','#fff']);vui=1;xao();banhMoi()}}ban=ban.map(u=>Math.min(1,u+dt*1.6));
   if(GIO9-T-tru<=0&&!goi)xong([0,10000,15000,20000][Math.min(3,xongb)],xongb>=2,xongb?`Gói được ${xongb} chiếc bánh chưng vuông vức.`:'Chưa kịp gói xong chiếc nào. Nhớ thứ tự: lá, gạo, đậu, thịt, đậu, gạo, lá, lạt.')},
  ve(t){khanGia(t);coHoi(t);veNguoi({n:0},250,352,1,t,1,0,Math.sin(t/700)*.02);veNguoi({n:8},712,352,1,t,-1,0,Math.sin(t/800+1)*.02);
   for(let i=-3;i<4;i++){const h=20+Math.sin(t/90+i*1.9)*7+Math.sin(t/53+i)*4;P([[850+i*11-8,372],[850+i*11,372-h],[850+i*11+8,372]],i%2?'#ffc41f':'#ff5a1a')}box(808,288,84,68,14,'#4a4a50');E(850,288,43,11,'#66666e');E(850,287,34,7,'#7fae5a');for(let i=0;i<7;i++){const u=(t/2600+i/7)%1;C(850+Math.sin(u*5+i)*15*u,280-u*84,6+u*13,`rgba(255,255,255,${.42*(1-u)*Math.min(1,u*6)})`)}
   ban.forEach((u,i)=>{const z=mem(0,1,u),a=480+(110+i%3*40-480)*z,c=300+(236-300)*z-Math.sin(z*3.14)*60;banhVuong(a,c+(i/3|0)*-26,.62+.38*(1-z))});
   // bánh đang gói: từng lớp rơi xuống rồi nhún nhẹ
   E(480,352,100,20,'#0002');box(396,326,168,22,6,'#a8743c');box(396,326,168,7,4,'#c99a5e');
   b.forEach((l,i)=>{if(l.m=='lat')return;const u=Math.min(1,l.t/.3),nh=1+Math.sin(Math.min(1,Math.max(0,l.t-.22)/.35)*9)*.16*Math.max(0,1-l.t/.6),y0=324-i*9,a=l.x+(480-l.x)*mem(0,1,u),c=440+(y0-440)*mem(0,1,u)-Math.sin(u*3.14)*90,w=(l.m=='la'?136:112)*(goi?1-.12*mem(0,.3,goi):1);if(u<1)hinh(l.m,a,c,1);else{box(480-w/2*nh,y0-11/nh,w*nh,12/nh,4,MAU[l.m]);if(l.m!='la')for(let j=0;j<12;j++)C(480-w/2+8+j*(w-16)/11,y0-6+rnd(i*9+j)*4,2,l.m=='gao'?'#e8dcc0':l.m=='dau'?'#e0a41f':'#fff3ea')}});
   if(goi){const u=mem(.15,.7,goi);g.globalAlpha=u;banhVuong(480,292,1.25*(.9+.1*u));g.globalAlpha=1}
   // khay
   khay.forEach(q=>{const c=446-q.nho*16+(sel==q.i?Math.sin(t/220)*2-4:0)+(saiT>.05&&sel==q.i?Math.sin(t/22)*9*saiT:0);E(q.x,482,58,12,'#0002');box(q.x-62,c-44,124,88,16,sel==q.i?'#c4101f':'#a8743c');box(q.x-57,c-39,114,78,13,'#fff6df');hinh(q.m,q.x,c-8,1.12);T_(MON.find(m=>m[0]==q.m)[1],q.x,c+31,15,'#6b2a1a')});
   // các bước đã xong
   box(268,U0+44,424,42,21,'#4a1d12d9');THU.forEach((m,i)=>{const a=296+i*52.5;C(a,U0+65,16,i<b.length?'#2bb673':i==b.length?'#ffc83d':'#7a5a4a');if(i<b.length)T_('✓',a,U0+71,17,'#fff');else if(!xongb&&i==b.length)hinh(m,a,U0+65,.4);else T_(i+1,a,U0+71,15,i==b.length?'#4a1d12':'#d9c4a0')});gioChay(GIO9-T-tru,GIO9);the('Đã gói: '+xongb,130,U0+48)},
  _t:()=>({khay,b,THU,xongb,goi})};
 function banhVuong(a,c,k){g.save();g.translate(a,c);g.scale(k,k);box(-34,-30,68,60,7,'#2f6f24');box(-32,-28,64,56,6,'#4c9a34');for(let i=0;i<5;i++)L([[-30,-22+i*11],[30,-18+i*11]],1.4,'#2f6f2466');for(const d of [-12,12]){R(d-2,-30,4,60,'#f0dc8c');R(-34,d-2,68,4,'#f0dc8c')}g.restore()}})();
HOIXUAN.TRO=TRO;HOIXUAN.xem=()=>({mo:!lop.hidden,pha,id:tro?.id,T,so,r:tro?._t?.()});
document.head.append(el('style','',`#hoi-game{position:fixed;inset:0;z-index:13;background:#6fae45;overflow:hidden;touch-action:none}#hoi-game[hidden],#hoi-game [hidden]{display:none!important}#hoi-game canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
#hoi-nut{position:absolute;right:max(26px,env(safe-area-inset-right,0px));bottom:calc(26px + env(safe-area-inset-bottom,0px));width:112px;height:112px;margin:0;padding:8px;border-radius:50%;font-size:17px;line-height:1.2;background:radial-gradient(circle at 40% 32%,#ff6a55,#c4161f 70%);color:#fff3d0;border:4px solid #ffd45c;box-shadow:0 6px 0 #7a0f16,0 10px 20px #0006;touch-action:none}#hoi-nut:active{transform:translateY(5px);box-shadow:0 1px 0 #7a0f16}
#hoi-bang{position:absolute;inset:0;margin:auto;height:fit-content;width:min(92%,470px);max-height:calc(100% - 24px);overflow:auto;box-sizing:border-box;padding:16px 20px;color:#492c24;background:linear-gradient(150deg,#fff9ed,#faecd0);border:3px solid #d9a94f;border-radius:18px;box-shadow:0 0 0 5px #8c1f24,0 18px 44px #0007;touch-action:pan-y;animation:panelIn .22s ease-out}
#hoi-bang h3{font:700 31px/1.15 'Dancing Script',cursive;color:#9c2529;text-align:center;margin:0 0 8px}#hoi-bang ul{margin:0 0 10px;padding-left:20px;font-size:14px;line-height:1.55}#hoi-bang p{margin:6px 0;text-align:center;line-height:1.5;font-size:15px}#hoi-bang .tien{font-size:24px;font-weight:700;color:#c4161f}#hoi-bang .thuong{font-size:13px;color:#7d5636}
#hoi-bang .hang{display:flex;gap:10px;margin-top:12px}#hoi-bang .hang button{flex:1;margin:0;min-height:44px;font-size:15px}
@media(max-height:460px){#hoi-bang{padding:10px 16px;width:min(92%,560px)}#hoi-bang h3{font-size:25px;margin-bottom:4px}#hoi-bang ul{font-size:13px;line-height:1.45;margin-bottom:6px}#hoi-bang .hang{margin-top:8px}#hoi-nut{width:96px;height:96px;font-size:15px}}`));
})();
