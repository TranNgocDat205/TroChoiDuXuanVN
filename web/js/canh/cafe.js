// Quán cafe quê trang trí Tết: 6 bàn, mỗi bàn tối đa 4 người, mời bạn đang online, menu nước có giá, ngồi bàn nhìn góc nhìn thứ nhất. Mạng và mic lấy từ online.js
const CAFE=(()=>{
const MON=['Cà phê đen đá','Cà phê sữa đá','Bạc xỉu','Trà đào','Nước mía','Sinh tố bơ','Nước dừa','Trà đá'];
const MAU=['#3b1d0f','#9a6236','#d9b48a','#e8803a','#b9c93a','#a8c46a','#eef3e6','#c99a3a'];
// giá phải khớp với GIA trong server/server.js
const GIA=[15000,18000,22000,30000,10000,35000,20000,3000];
const vnd=n=>n.toLocaleString('vi-VN')+'đ';
// hình từng món (SVG), dùng cho cả menu lẫn ly trên bàn
function hinhMon(i){
 const ly=(mau,them='',truoc='')=>`${truoc}<path d="M22 24H78L70 112Q50 120 30 112Z" fill="#e8f6ff" opacity=".7"/><path d="M25 42H75L69 109Q50 115 31 109Z" fill="${mau}"/>${them}<path d="M22 24H78L70 112Q50 120 30 112Z" fill="none" stroke="#5a7f95" stroke-width="3"/><path d="M31 32L37 104" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
 const da=[[32,44,-12],[52,40,14],[45,58,30]].map(([a,b,q])=>`<rect x="${a}" y="${b}" width="17" height="17" rx="3" fill="#fff" opacity=".55" transform="rotate(${q} ${a+8} ${b+8})"/>`).join('');
 const ong='<path d="M56 100L74 6" stroke="#d0142a" stroke-width="6" stroke-linecap="round"/>';
 const b=[ly('#2e1508',da),
  ly('#b07a48','<path d="M29 88H71L69 109Q50 115 31 109Z" fill="#fff3d6"/>'+da,ong),
  ly('#f3e2c6','<path d="M25 42H75L73 64Q50 74 27 60Z" fill="#8a5a32" opacity=".85"/>'+da,ong),
  ly('#e8803a',da+'<path d="M36 80q14-14 28 0q-14 10-28 0Z" fill="#ffc04d"/><path d="M40 96q12-12 24-2q-12 9-24 2Z" fill="#ffc04d"/>',ong)+'<path d="M64 24a15 15 0 0 1 30 0Z" fill="#ffab3d" stroke="#c4641f" stroke-width="3"/>',
  ly('#c4cf4a',da+'<path d="M26 42H74" stroke="#f4f7c0" stroke-width="8"/>',ong)+'<path d="M16 66L34 8" stroke="#8a9a2a" stroke-width="9" stroke-linecap="round"/><path d="M20 53l9 3M26 34l9 3" stroke="#54601a" stroke-width="2"/>',
  ly('#a8c46a','<path d="M25 42Q50 26 75 42L74 52H26Z" fill="#d6e6a0"/>',ong)+'<ellipse cx="80" cy="30" rx="14" ry="18" fill="#3f6a2a"/><ellipse cx="80" cy="30" rx="10" ry="14" fill="#d6e6a0"/><circle cx="80" cy="35" r="6" fill="#7a4a26"/>',
  `${ong}<circle cx="50" cy="76" r="38" fill="#8fbf4a" stroke="#4f7a24" stroke-width="3"/><path d="M26 47Q50 30 74 47Q50 62 26 47Z" fill="#fffaf0" stroke="#4f7a24" stroke-width="3"/><path d="M56 48L74 6" stroke="#d0142a" stroke-width="6" stroke-linecap="round"/>`,
  ly('#d9a84a',da)][i];
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="200" height="240">${b}</svg>`)}
const ANH=MON.map((_,i)=>{const a=new Image();a.src=hinhMon(i);return a});
const CUA=[1680,560],BAN=[[250,400],[600,400],[950,400],[250,610],[600,610],[950,610]],QUAY=[1070,300];
// vị trí ghế và ly tính từ tâm bàn
const GHE=[[-108,34,1],[108,34,-1],[-46,-34,1],[46,-34,-1]],LY=[[-50,4],[50,4],[-24,-12],[24,-12]];
NHAN_VAT.npc.phucvu={ve:'phucVu',bong:32};
let tb=null,hoiAt=0,ban_={},ds=null,msg='',veGhe=false,menu=false,thieu=false,xem=[],hoiXem=0,T0=0; // xem: người đang ngồi ở từng bàn; tb: bàn đang ngồi, ban_[id]: lúc nhân viên bắt đầu bưng ly ra
const net=()=>globalThis.NET,now=()=>performance.now();

// Bảng điều khiển ở mép dưới
const bang=el('div','position:fixed;left:0;right:0;bottom:0;z-index:6;display:none;text-align:center;background:#2a0f14ee;padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px));max-height:46%;overflow:auto');
const moi=el('div','position:fixed;left:50%;transform:translateX(-50%);top:70px;z-index:19;display:none;width:min(94%,360px);text-align:center;background:#fffaf0;color:#3a1710;border:3px solid #ffc83d;border-radius:14px;padding:10px');
document.body.append(bang,moi);
// màn hình thấp (điện thoại nằm ngang): thu gọn bảng để không che bàn
bang.id='bancafe';document.head.append(el('style','',['.phone #bancafe','#bancafe.thap'].map(q=>`${q}{font-size:12px}${q} button{font-size:11px;padding:6px 7px;margin:2px}`).join('')));
const esc=s=>String(s).replace(/[&<>"]/g,ch=>`&#${ch.charCodeAt(0)};`);
// menu nước phủ giữa màn hình
const bangMon=el('div','position:fixed;left:50%;transform:translateX(-50%);top:calc(56px + env(safe-area-inset-top,0px));z-index:15;display:none;width:min(96%,560px);max-height:calc(100% - 72px);overflow:auto;background:#fffaf0;color:#3a1710;border:3px solid #ffc83d;border-radius:14px;padding:10px;text-align:center;box-shadow:0 8px 30px #0009');
bangMon.id='menunuoc';document.body.append(bangMon);
document.head.append(el('style','',`#menunuoc .luoi{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}
#menunuoc .mon{margin:0;padding:6px 2px;background:#fff;border:2px solid #f0d28a;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;line-height:1.3}
#menunuoc .mon img{height:64px;pointer-events:none}#menunuoc .mon b{color:#b3121f;font-size:13px}#menunuoc .mon.thieu{background:#eee;border-color:#ccc}#menunuoc .mon.thieu img{filter:grayscale(1);opacity:.55}
@media(max-width:480px){#menunuoc .luoi{grid-template-columns:repeat(2,1fr)}#menunuoc .mon img{height:52px}}
@media(max-height:500px){#menunuoc .mon img{height:40px}}`));
const toiNgoi=()=>tb.members.find(m=>m.id==tb.you),dangPha=()=>toiNgoi().order?.done===false;
const hetTien=()=>tb.tien<Math.min(...GIA);
function nutXin(noi){
 const ds_=tb.members.filter(p=>p.id!=tb.you&&p.order&&!p.order.cho&&!p.order.tang);
 if(!ds_.length)return noi.append(el('div','','Chưa có ai trong bàn còn ly trà đá để xin.'));
 ds_.forEach(p=>noi.append(btn(`Xin ly trà đá của ${esc(p.name)}`,()=>{net().send({t:'cafe_xin',to:p.id});menu=false;ve()},dangPha())))}
function veMenu(){
 bangMon.style.display=tb&&menu?'':'none';if(!tb||!menu)return;
 const cuon=bangMon.scrollTop;bangMon.innerHTML=`<b style="font-size:17px">Menu nước</b><br>Ví online của bạn: <b>${vnd(tb.tien)}</b>`;
 const luoi=el('div','');luoi.className='luoi';
 MON.forEach((n,i)=>{const du=tb.tien>=GIA[i],b=btn(`<img src="${hinhMon(i)}" alt=""><span>${n}</span><b>${vnd(GIA[i])}</b>`,()=>{
   if(!du){thieu=true;veMenu();bangMon.scrollTop=bangMon.scrollHeight;return}
   net().send({t:'cafe_order',i});menu=thieu=false;ve()});
  b.className='mon'+(du?'':' thieu');b.disabled=dangPha();if(b.disabled)b.style.opacity=.5;luoi.append(b)});
 bangMon.append(luoi);
 if(thieu||hetTien()){const d=el('div','margin-bottom:6px','<div>Không đủ tiền rồi. Xin ly trà đá uống đỡ nhé?</div>');nutXin(d);bangMon.append(d)}
 bangMon.append(btn('Đóng menu',()=>{menu=false;ve()}));bangMon.scrollTop=cuon}
function ve(){
 bang.style.display=tb?'':'none';bang.classList.toggle('thap',cv.clientHeight<500);veMenu();if(!tb)return;bang.innerHTML='';
 const toi=toiNgoi(),dong=h=>{const d=el('div','',h||'');bang.append(d);return d};
 dong(`<b>Bàn ${tb.ban+1} · ${tb.members.length}/4 người · Ví ${vnd(tb.tien)}</b>${msg?'<br>'+esc(msg):''}`);
 // có người xin trà đá của mình
 (tb.xin||[]).forEach(p=>{const d=dong(`<b>${esc(p.name)}</b> xin ly trà đá của bạn `);
  d.append(btn('Cho luôn',()=>net().send({t:'cafe_cho',from:p.id,ok:true})),btn('Không cho',()=>net().send({t:'cafe_cho',from:p.id,ok:false})))});
 if(ds){dong('Mời vào bàn:');const d=dong();
  if(!ds.length)d.append('Chưa có ai khác đang online. ');
  ds.forEach(p=>d.append(btn('Mời '+esc(p.name),()=>{net().send({t:'cafe_invite',to:p.id});ds=null;ve()})));
  d.append(btn('Tải lại',()=>net().send({t:'cafe_online'})),btn('Đóng',()=>{ds=null;ve()}));return}
 const o=toi.order;
 if(o)dong(o.tang?`${esc(o.tang)} cho bạn ly trà đá`:o.done?`Bạn đang uống ${MON[o.i]}`:`Đã gọi ${MON[o.i]}, quán đang pha...`);
 if(hetTien()&&!menu&&!dangPha())nutXin(dong());
 const d=dong();
 d.append(btn('Menu nước',()=>{menu=!menu;thieu=false;ve()}),btn('Mời bạn',()=>net().send({t:'cafe_online'}),tb.members.length>=4),btn(net().micOn()?'Tắt mic':'Bật mic',()=>net().mic()),btn('Rời bàn',roi))}

function ngoi(ban){
 if(!net()?.ready())return talkBox('Quán cafe','Chưa kết nối server. Hãy mở game bằng địa chỉ của server để ngồi bàn.');
 net().send({t:'cafe_join',ban})}
function roi(){net().send({t:'cafe_leave'});dung()}
function dung(){if(!tb)return;const tb0=tb.ban;tb=null;ds=null;msg='';ban_={};menu=thieu=false;open=false;document.body.classList.remove('busy');x=BAN[tb0][0]+150;Y=BAN[tb0][1]+80;ve()}
function state(m){
 const moiNgoi=!tb;tb=m;msg=m.msg||'';
 if(moiNgoi){room=null;next=null;close();if(place!='cafe')go('cafe');ds=null;menu=thieu=false;hoiAt=now()+2200}
 // ly mới pha xong thì nhân viên bưng ra; người vào sau thấy sẵn những ly đã có
 for(const p of m.members){if(!p.order?.done){delete ban_[p.id];continue}
  if(ban_[p.id]?.at!==p.order.n)ban_[p.id]={at:p.order.n,t:moiNgoi?-1e9:now()}}
 ve()}
function loiMoi(m){
 moi.style.display='';moi.innerHTML=`<b>${esc(m.from)}</b> mời bạn vào quán cafe tán gẫu<br>`;
 moi.append(btn('Vào bàn',()=>{moi.style.display='none';ngoi(m.ban)}),btn('Để sau',()=>moi.style.display='none'))}
function loi(s){if(tb){msg=s;ve()}else talkBox('Quán cafe',s)}

// Vẽ cảnh
function ly([a,b],i){const V=CANHVE;V.dan('ly'+i,-14,-38,30,42,()=>{L([[2,-18],[8,-34]],3,V.DO);V.hinh('M-9 -23H9L6.6 0H-6.6Z','#ffffff',-23,0,1.7);V.hinh('M-7 -17H7L5.4 -2H-5.4Z',MAU[i].slice(0,7),-17,-2,0);V.loang(-5,-15,2.4,10,'90')},a,b)}
function banGo(a,b){CANHVE.dan('banquan',-88,-32,176,96,CANHVE.banGo,a,b)}
function phucVu(a,b,t,bung){tuong({n:'phucvu'},a,b,.85,t);if(bung!=null){box(a+8,b-36,34,5,2,'#8a5a2a');ly([a+25,b-36],bung)}}
function nguoi(p,a,b,d,t){
 const cu=gender;gender=p.gender;veGhe=true;box(a-22,b-22,44,8,3,'#c4101f');R(a-18,b-14,6,26,'#8a4a24');R(a+12,b-14,6,26,'#8a4a24');
 tuong({me:1,face:'s'},a,b,.72,t,d);gender=cu;veGhe=false}
const oNgoi=i=>tb&&tb.ban==i?tb.members:xem[i]||[];
// một bàn kèm người ngồi, ly và tên, để người trong quán đều thấy
function cumBan(i,t){const [bx,by]=BAN[i],ng=oNgoi(i);
 const ve1=(p,k)=>nguoi(p,bx+GHE[k][0],by+GHE[k][1],GHE[k][2],t);
 ng.forEach((p,k)=>k>1&&ve1(p,k));banGo(bx,by);
 ng.forEach((p,k)=>{if(p.order?.done)ly([bx+LY[k][0],by+LY[k][1]],p.order.i)});
 ng.forEach((p,k)=>k<2&&ve1(p,k));
 ng.forEach((p,k)=>{const [a,b]=GHE[k];T(p.name+(p.mic?' · mic':''),bx+a,k>1?by+b-96:by+b+28,13,'#3a1710')});
 box(bx-52,by+62,104,22,10,ng.length?'#c4101f':'#2f8a3c');T(`Bàn ${i+1} · ${ng.length?ng.length+'/4':'trống'}`,bx,by+78,13,'#fff')}

// Góc nhìn thứ nhất khi ngồi bàn: khung cảnh rộng 700, mép dưới sát bảng điều khiển
// ghế đối diện, bên trái, bên phải: chỗ ngồi [x, chân, cỡ], ly [x, y], bảng tên y
const POV=[{ng:[350,392,1.9],ly:[350,392],ten:120},{ng:[108,452,2.05],ly:[178,432],ten:152},{ng:[592,452,2.05],ly:[522,432],ten:152}];
const lyTo=(a,b,i,h)=>{E(a,b,h*.34,h*.09,'#0003');const m=ANH[i];if(m.complete)g.drawImage(m,a-h*5/12,b-h*.95,h*5/6,h)};
const nhan=(s,a,b)=>{g.font="800 15px 'Alegreya Sans',sans-serif";const w=g.measureText(s).width+20;box(a-w/2,b-18,w,26,13,'#2a0f14dd');T(s,a,b,15,'#ffe9a8')};
function povNguoi(p,[a,b,k],t){const cu=gender;gender=p.gender;veGhe=true;tuong({me:1,face:'s'},a,b,k,t);gender=cu;veGhe=false}
function gheTrong(a,b){if(ANHDUNG.ve('ghe-tua',a,b,1,'cafe-pov'))return;CANHVE.dan('ghetua',-60,-182,120,130,CANHVE.gheTua,a,b)}
function gocNhin(t){
 const q=cv.width/cv.clientWidth,W=cv.clientWidth,H=cv.clientHeight,day=H-bang.offsetHeight,
  dau=Math.min(H*.3,$('hud').offsetParent===null?8:$('hud').parentNode.offsetTop+$('hud').parentNode.offsetHeight+12); // chừa chỗ dưới thanh nút để bảng tên không bị che
 const k=Math.max(.2,Math.min(W/700,(day-dau)/430,1.6)),s0=s;
 g.save();g.setTransform(q,0,0,q,0,0);
 // tường, sàn
 const dep=!!ANHDUNG.hop('ban-pov','cafe-pov');
 if(dep)R(0,0,W,H,'#b8955a');else{R(0,0,W,H,'#fff0c0');R(0,day-200*k,W,H,'#f3c795');R(0,day-200*k,W,10*k,'#c07d4c');R(0,day-200*k,W,3*k,'#ffffff70')}
 // màn hình dọc còn dư chiều cao: nâng người lên và kéo dài mặt bàn về phía mình
 const e=Math.min(260,Math.max(0,(day-dau)/k-540)*.6);
 g.translate((W-700*k)/2,day-(540+e)*k);g.scale(k,k);s=Math.max(1,k*2);
 if(dep)ANHDUNG.nen('cafe-pov');else{CANHVE.dan('kinhpov',-16,-6,206,146,()=>CANHVE.cuaKinh(0,0,172,124),59,118);CANHVE.dan('kinhpov',-16,-6,206,146,()=>CANHVE.cuaKinh(0,0,172,124),469,118);
 for(let a=-280,i=0;a<980;a+=42,i++)P([[a,62],[a+34,62],[a+17,92]],['#d0142a','#ffc83d','#2f8a3c','#ff7fae'][i%4]);
 [30,260,440,670].forEach(a=>lantern(a,100,t));cay(-20,335,'#ff7fae',t);cay(725,335,'#ffd60a',t)}
 // người ngồi quanh bàn: tối đa 3 người còn lại
 const toi=toiNgoi(),khac=tb.members.filter(p=>p.id!=tb.you);
 POV.forEach((c,i)=>{const p=khac[i];p?povNguoi(p,c.ng,t):gheTrong(...c.ng)});
 // nhân viên đứng sau bàn, đang bưng ly thì đi về phía người gọi
 const j=tb.members.findIndex(p=>ban_[p.id]&&now()-ban_[p.id].t<1800);let pv=[478,372],bung=null;
 if(j>=0){const p=tb.members[j],u=(now()-ban_[p.id].t)/1800,c=POV[khac.indexOf(p)],dich=c?c.ly[0]:420;pv=[760+(dich-760)*u,372];bung=p.order.i}
 if(j>=0||!toi.order)tuong({n:'phucvu'},pv[0],pv[1],1.35,t);
 // mặt bàn
 if(dep){g.save();g.translate(350,462+e/2);g.scale(1,(128+e/2)/128);ANHDUNG.ve('ban-pov',0,0,1,'cafe-pov');g.restore()}else{CANHVE.bau(350,478+e/2,372,132+e/2,'#c42a4a',3);CANHVE.bau(350,462+e/2,372,128+e/2,CANHVE.DO,3);CANHVE.bau(350,462+e/2,336,108+e/2,'#ffcf8a',2.4);E(210,398,90,12,'#ffffff60',-.12);CANHVE.bau(350,450+e/2,50,20,CANHVE.DO,2.4);
 for(let i=0;i<7;i++)C(325+i*9,445+e/2+i%2*9,7,['#ffd60a','#ff7fae','#8fc75a'][i%3])}
 if(bung!=null)lyTo(pv[0]-35,320,bung,54);
 const coLy=p=>p.order?.done&&!(ban_[p.id]&&now()-ban_[p.id].t<1800);
 khac.forEach((p,i)=>{const c=POV[i];if(coLy(p))lyTo(...c.ly,p.order.i,72);
  const ms=net().ping(p.id);nhan(p.name+(p.mic?' · mic':'')+(ms?' · '+ms:''),c.ng[0],c.ten);
  if(p.order&&!p.order.done)nhan('Đang chờ nước',c.ng[0],c.ten+30)});
 // ly và hai bàn tay của mình
 if(coLy(toi))lyTo(445,532+e,toi.order.i,128);
 [[1,185],[-1,515]].forEach(([d,a])=>{CANHVE.hinh(`M${a-d*124} ${606+e}L${a-d*66} ${606+e}Q${a-d*20} ${566+e} ${a+d*14} ${528+e}L${a-d*24} ${506+e}Q${a-d*74} ${546+e} ${a-d*124} ${606+e}Z`,CANHVE.DO,506+e,606+e,3);E(a+d*22,500+e,10.6,16.6,'#b8604e',d*.8);E(a,514+e,31.6,21.6,'#b8604e',d*-.5);E(a+d*22,500+e,9,15,'#ffe3cd',d*.8);E(a,514+e,30,20,'#ffe3cd',d*-.5)});
 if(!toi.order&&now()>=hoiAt){box(pv[0]-92,110+90,184,32,14,'#fffaf0');T('Anh chị uống gì ạ?',pv[0],222,15)}
 g.restore();s=s0}
function cay(px,py,c,t){g.save();g.translate(px,py-322);tree(0,c,t);g.restore()}
function canh(t){
 // tường vàng ấm, sàn gạch sáng
 const V=CANHVE,dep=ANHDUNG.san('cafe');R(-1500,-900,4200,2600,'#8f744c');if(dep)ANHDUNG.nen('cafe');else{R(-1500,-900,4200,1140,'#ffeebc');R(-1500,240,4200,1500,'#e0a679');
 for(const a of[-1600,1600,0])V.dan(a?'cafeben':'cafegiua',0,-10,1200+(a?400:0),1080,()=>{const w=a?1600:1200;R(0,-10,w,252,G(0,0,0,240,'#fff3c8','#ffe3a0'));for(let q=30;q<w;q+=70)for(let b=30;b<230;b+=54)V.hoa(q+(b%108>50?35:0),b,4.4,'#ffffff80','#ffffff80',0);R(0,240,w,840,'#dfa277');for(let j=0;j<14;j++)for(let i=0;i<w/80;i++){box(i*80+1.5,241.5+j*60,77,57,9,(i+j)%2?'#ffdfae':'#f7cd97');box(i*80+8,246+j*60,34,3,1.5,'#ffffff60')}
  V.hop(-20,226,w+40,17,6,V.GO,2.2);R(0,229,w,3,'#ffffff60');R(0,0,w,12,V.DO);R(0,12,w,3,'#8a2a4a');
  if(!a){V.cuaKinh(108,66,194,136);V.cuaKinh(848,66,194,136);V.bienGo('CAFE QUÊ',600,88,362,64,33);T('CHÚC MỪNG NĂM MỚI',600,152,28,'#d02a3a','Lobster');V.cauDoi(370,58,50,156,['Phúc','Lộc','Thọ'],17,44);V.cauDoi(830,58,50,156,['An','Khang','Vui'],15,44)}},a<0?-1600:a?1200:0,0);
 // dây cờ, đèn lồng, pháo
 for(let a=-20,i=0;a<1220;a+=42,i++)P([[a,14],[a+34,14],[a+17,44]],['#d0142a','#ffc83d','#2f8a3c','#ff7fae'][i%4]);
 [60,330,500,700,870,1140].forEach(a=>lantern(a,52,t))}crackers(28,60,t);crackers(1172,60,t);
 // quầy, nhân viên, mứt Tết và bánh chưng
 tuong({n:'phucvu'},1052,240,.8,t);V.dan('quaycafe',960,190,232,120,()=>{V.bong(1075,303,108,6);V.hop(982,230,186,72,12,'#d9824f',2.6);V.bienGo('Mứt · Trà · Cafe',1075,267,166,34,16);V.hop(968,218,214,17,8,'#ffcf8a',2.4);[0,1].forEach(i=>{V.hop(990+i*34,195,29,26,6,'#5cb85a',2);R(1002.5+i*34,196,4,24,'#ffeaa0');R(991+i*34,206,27,4,'#ffeaa0')})});(dep?[[1152,250],[1168,255]]:[[1125,220],[1150,220]]).forEach((p,i)=>ly(p,[0,3][i]));
 cay(55,300,'#ff7fae',t);cay(205,270,'#ffd60a',t);cay(945,286,'#ff7fae',t);cay(1185,500,'#ffd60a',t);
 for(let i=0;i<34;i++){const a=(rnd(i)*1200+Math.sin(t/900+i)*30)%1200,b=(rnd(i+50)*800+t*(.015+rnd(i+9)*.02))%800;E(a,b,5,3,i%2?'#ff9dbf':'#ffd60a',t/500+i)}
 BAN.forEach(([,by],i)=>{if(!(by>Y))cumBan(i,t)})}
// bàn gần người chơi nhất
const ganNhat=()=>{let i=-1,m=170;BAN.forEach(([a,b],k)=>{const d=Math.hypot(x-a,(Y-b)*1.3);if(d<m){m=d;i=k}});return i};
const vao=()=>{ANHDUNG.tai('cafe-pov');go('cafe');x=420;Y=760;face='u'};

// Mặt tiền quán trong làng
function quan(){const[a,b]=CUA;CANHVE.dan('quan',-122,-168,244,184,CANHVE.quan,a,b-4);for(const p of[-62,62])CANHVE.dan('bannho',-24,-22,48,42,CANHVE.banNho,a+p,b+8)}

const raLang=()=>{go('village');x=CUA[0];Y=CUA[1]+40;face='d'};
const lang=village;village=t=>{
 if(place=='cafe'){T0=t;
  if(now()>hoiXem&&net()?.ready()){hoiXem=now()+1000;net().send({t:'cafe_look'})}
  // đang ngồi: camera ngắm bàn mình, không di chuyển được
  if(tb){x=BAN[tb.ban][0];Y=BAN[tb.ban][1]+(cv.clientHeight<500?200:80);keys.l=keys.r=keys.u=keys.d=0;open=true;document.body.classList.add('busy')}
  else if(Y>=799&&keys.d&&!next)next=raLang;
  if(!tb)return canh(t);
  // nhân viên hỏi xong thì menu tự hiện
  if(hoiAt&&now()>hoiAt){hoiAt=0;if(!toiNgoi().order)menu=true;ve()}
  gocNhin(t);return}
 lang(t);if(place=='village'){quan();if(tb)roi()}};
// bàn đứng thấp hơn người đang đi thì che người đó
const truoc=front;front=t=>{if(place!='cafe')return truoc(t);if(!tb)BAN.forEach(([,by],i)=>{if(by>Y)cumBan(i,T0)})};
const nguoiGoc=person;person=(a,c,d,st,o,t)=>{if(o.me&&!o.khac&&tb&&!veGhe&&g===main&&place=='cafe')return;nguoiGoc(a,c,d,st,o,t)};
const chan=blocked;blocked=(a,b)=>place=='cafe'?BAN.some(([bx,by])=>((a-bx)/125)**2+((b-by-12)/48)**2<1):(place=='village'&&Math.abs(a-CUA[0])<98&&b>CUA[1]-90&&b<CUA[1]+4)||chan(a,b);
const nut=spot;spot=()=>{
 if(place=='cafe'){const i=tb?-1:ganNhat();if(i<0)return['Đi dạo',()=>{}];
  return oNgoi(i).length>=4?[`Bàn ${i+1} đã đủ`,()=>{}]:[`Ngồi bàn ${i+1}`,()=>ngoi(i)]}
 if(place=='village'&&Math.hypot(x-CUA[0],Y-CUA[1]-20)<80)return['Vào quán cafe',()=>next=vao];
 return nut()};
return{state,look:l=>{xem=l},list:l=>{ds=l;ve()},invite:loiMoi,err:loi,left:dung,redraw:ve,seated:()=>!!tb,dangVe:()=>veGhe,members:()=>tb&&tb.members,me:()=>tb?.you}})();
