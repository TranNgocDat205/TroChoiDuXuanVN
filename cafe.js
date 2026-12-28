// Quán cafe quê trang trí Tết: 6 bàn, mỗi bàn tối đa 4 người, mời bạn đang online, gọi món, nhân viên bưng nước ra. Mạng và mic lấy từ online.js
const CAFE=(()=>{
const MON=['Cà phê đen đá','Cà phê sữa đá','Bạc xỉu','Trà đào','Nước mía','Sinh tố bơ','Nước dừa','Trà đá'];
const MAU=['#3b1d0f','#9a6236','#d9b48a','#e8803a','#b9c93a','#a8c46a','#eef3e6','#c99a3a'];
const CUA=[1680,560],BAN=[[250,400],[600,400],[950,400],[250,610],[600,610],[950,610]],QUAY=[1070,300];
// vị trí ghế và ly tính từ tâm bàn
const GHE=[[-108,34,1],[108,34,-1],[-46,-34,1],[46,-34,-1]],LY=[[-50,4],[50,4],[-24,-12],[24,-12]];
NHAN_VAT.npc.phucvu={nu:1,cuoi:1,ao:'#ffffff',kieu:'ba',quan:'#2b2b33',toc:'#33201f',kt:'duoi',cam:''};
let tb=null,hoiAt=0,ban_={},ds=null,msg='',veGhe=false,xem=[],hoiXem=0,T0=0; // xem: người đang ngồi ở từng bàn; tb: bàn đang ngồi, ban_[id]: lúc nhân viên bắt đầu bưng ly ra
const net=()=>globalThis.NET,now=()=>performance.now();

// Bảng điều khiển ở mép dưới
const bang=el('div','position:fixed;left:0;right:0;bottom:0;z-index:6;display:none;text-align:center;background:#2a0f14ee;padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px));max-height:46%;overflow:auto');
const moi=el('div','position:fixed;left:50%;transform:translateX(-50%);top:70px;z-index:19;display:none;width:min(94%,360px);text-align:center;background:#fffaf0;color:#3a1710;border:3px solid #ffc83d;border-radius:14px;padding:10px');
document.body.append(bang,moi);
// màn hình thấp (điện thoại nằm ngang): thu gọn bảng để không che bàn
bang.id='bancafe';document.head.append(el('style','',['.phone #bancafe','#bancafe.thap'].map(q=>`${q}{font-size:12px}${q} button{font-size:11px;padding:6px 7px;margin:2px}`).join('')));
const esc=s=>String(s).replace(/[&<>"]/g,ch=>`&#${ch.charCodeAt(0)};`);
function ve(){
 bang.style.display=tb?'':'none';bang.classList.toggle('thap',cv.clientHeight<500);if(!tb)return;bang.innerHTML='';
 const toi=tb.members.find(m=>m.id==tb.you),dong=h=>{const d=el('div','',h||'');bang.append(d);return d};
 dong(`<b>Bàn ${tb.ban+1} · ${tb.members.length}/4 người</b>${msg?'<br>'+esc(msg):''}`);
 if(ds){dong('Mời vào bàn:');const d=dong();
  if(!ds.length)d.append('Chưa có ai khác đang online. ');
  ds.forEach(p=>d.append(btn('Mời '+esc(p.name),()=>{net().send({t:'cafe_invite',to:p.id});ds=null;ve()})));
  d.append(btn('Tải lại',()=>net().send({t:'cafe_online'})),btn('Đóng',()=>{ds=null;ve()}));return}
 const chonMon=!toi.order||toi.chon;
 if(chonMon&&now()>hoiAt){dong('Nhân viên: “Dạ, anh chị uống gì ạ?”');const d=dong();MON.forEach((n,i)=>d.append(btn(n,()=>{net().send({t:'cafe_order',i})})))}
 else if(toi.order)dong(toi.order.done?`Bạn đang uống ${MON[toi.order.i]}`:`Đã gọi ${MON[toi.order.i]}, quán đang pha...`);
 const d=dong();
 if(toi.order?.done)d.append(btn('Gọi món khác',()=>{toi.chon=true;hoiAt=0;ve()}));
 d.append(btn('Mời bạn',()=>net().send({t:'cafe_online'}),tb.members.length>=4),btn(net().micOn()?'Tắt mic':'Bật mic',()=>net().mic()),btn('Rời bàn',roi))}

function ngoi(ban){
 if(!net()?.ready())return talkBox('Quán cafe','Chưa kết nối server. Hãy mở game bằng địa chỉ của server để ngồi bàn.');
 net().send({t:'cafe_join',ban})}
function roi(){net().send({t:'cafe_leave'});dung()}
function dung(){if(!tb)return;const tb0=tb.ban;tb=null;ds=null;msg='';ban_={};open=false;document.body.classList.remove('busy');x=BAN[tb0][0]+150;Y=BAN[tb0][1]+80;ve()}
function state(m){
 const moiNgoi=!tb;tb=m;msg=m.msg||'';
 if(moiNgoi){room=null;next=null;close();if(place!='cafe')go('cafe');ds=null;hoiAt=now()+2200}
 // ly mới pha xong thì nhân viên bưng ra; người vào sau thấy sẵn những ly đã có
 for(const p of m.members){if(!p.order?.done){delete ban_[p.id];continue}
  if(ban_[p.id]?.at!==p.order.n)ban_[p.id]={at:p.order.n,t:moiNgoi?-1e9:now()}}
 ve()}
function loiMoi(m){
 moi.style.display='';moi.innerHTML=`<b>${esc(m.from)}</b> mời bạn vào quán cafe tán gẫu<br>`;
 moi.append(btn('Vào bàn',()=>{moi.style.display='none';ngoi(m.ban)}),btn('Để sau',()=>moi.style.display='none'))}
function loi(s){if(tb){msg=s;ve()}else talkBox('Quán cafe',s)}

// Vẽ cảnh
function ly([a,b],i){box(a-8,b-22,16,22,3,'#ffffffcc');box(a-6,b-18,12,16,2,MAU[i]);L([[a+2,b-18],[a+8,b-32]],2,'#d0142a')}
function banGo(a,b){R(a-7,b,14,52,'#6b3f22');E(a,b+52,32,7,'#6b3f22');E(a,b+7,82,28,'#8c0f18');E(a,b,82,28,'#d0142a');E(a,b,66,21,'#e8b06a');E(a,b+2,17,8,'#c4101f');for(let i=0;i<5;i++)C(a-10+i*5,b-1+i%2*4,3,['#ffd60a','#ff7fae','#8fc75a'][i%3])}
function phucVu(a,b,t,bung){tuong({n:'phucvu'},a,b,.85,t);if(bung!=null){box(a+8,b-52,34,5,2,'#8a5a2a');ly([a+25,b-52],bung)}}
function nguoi(p,a,b,d,t){
 const cu=gender;gender=p.gender;veGhe=true;box(a-22,b-22,44,8,3,'#c4101f');R(a-18,b-14,6,26,'#8a4a24');R(a+12,b-14,6,26,'#8a4a24');
 tuong({me:1,face:'s'},a,b,.72,t,d);gender=cu;veGhe=false}
const oNgoi=i=>tb&&tb.ban==i?tb.members:xem[i]||[];
// một bàn kèm người ngồi, ly và tên, để người trong quán đều thấy
function cumBan(i,t){const [bx,by]=BAN[i],ng=oNgoi(i),minh=tb&&tb.ban==i;
 const ve1=(p,k)=>nguoi(p,bx+GHE[k][0],by+GHE[k][1],GHE[k][2],t);
 ng.forEach((p,k)=>k>1&&ve1(p,k));banGo(bx,by);
 ng.forEach((p,k)=>{const s=ban_[p.id];if(minh?s&&now()-s.t>1800:p.order?.done)ly([bx+LY[k][0],by+LY[k][1]],p.order.i)});
 ng.forEach((p,k)=>k<2&&ve1(p,k));
 ng.forEach((p,k)=>{const [a,b]=GHE[k],ms=minh&&p.id!=tb.you?net().ping(p.id):'';
  T(p.name+(p.id==tb?.you?' (bạn)':'')+(p.mic?' · mic':'')+(ms?' · '+ms:''),bx+a,k>1?by+b-96:by+b+28,13,'#3a1710')});
 box(bx-52,by+62,104,22,10,ng.length?'#c4101f':'#2f8a3c');T(`Bàn ${i+1} · ${ng.length?ng.length+'/4':'trống'}`,bx,by+78,13,'#fff')}
function cay(px,py,c,t){g.save();g.translate(px,py-322);tree(0,c,t);g.restore()}
function canh(t){
 // tường vàng ấm, sàn gạch sáng
 R(-1500,-900,4200,1140,'#ffe9a8');R(-1500,0,4200,14,'#c4101f');R(-1500,240,4200,1500,'#f6d9a8');
 for(let a=-1500;a<2700;a+=80)L([[a,240],[a,1700]],1,'#c9985f66');for(let b=300;b<1700;b+=80)L([[-1500,b],[2700,b]],1,'#c9985f66');
 R(-1500,232,4200,10,'#8c0f18');
 // cửa sổ, biển hiệu, câu đối
 [110,850].forEach(a=>{box(a,70,190,130,8,'#8a4a24');box(a+8,78,174,114,4,'#bfe9f7');P([[a+8,192],[a+70,120],[a+132,192]],'#6fae7a');P([[a+90,192],[a+140,135],[a+182,192]],'#5d9f6c');L([[a+95,78],[a+95,192]],5,'#8a4a24')});
 box(420,56,360,62,12,'#c4101f');box(428,64,344,46,8,'#d91c2e');T('CAFE QUÊ',600,100,32,'#ffe28a');T('CHÚC MỪNG NĂM MỚI',600,150,28,'#c4101f','Dancing Script');
 [[370,['Phúc','Lộc','Thọ']],[830,['An','Khang','Vui']]].forEach(([a,w])=>{box(a-24,60,48,150,6,'#c4101f');w.forEach((s,i)=>T(s,a,98+i*44,17,'#ffd45c'))});
 // dây cờ, đèn lồng, pháo
 for(let a=-20,i=0;a<1220;a+=42,i++)P([[a,14],[a+34,14],[a+17,44]],['#d0142a','#ffc83d','#2f8a3c','#ff7fae'][i%4]);
 [60,330,500,700,870,1140].forEach(a=>lantern(a,52,t));crackers(28,60,t);crackers(1172,60,t);
 // quầy, nhân viên, mứt Tết và bánh chưng
 tuong({n:'phucvu'},1060,262,.8,t);box(980,230,190,70,8,'#a2391f');box(970,220,210,16,4,'#ffc83d');T('Mứt · Trà · Cafe',1075,275,17,'#ffe9a8');
 [0,1].forEach(i=>{box(990+i*34,198,28,24,3,'#3f8f2a');L([[1004+i*34,198],[1004+i*34,222]],3,'#e8c630')});[1125,1150].forEach((a,i)=>ly([a,220],[0,3][i]));
 cay(55,300,'#ff7fae',t);cay(205,270,'#ffd60a',t);cay(945,286,'#ff7fae',t);cay(1185,500,'#ffd60a',t);
 T('Đi xuống để về làng',600,812,17,'#8c1420');
 for(let i=0;i<34;i++){const a=(rnd(i)*1200+Math.sin(t/900+i)*30)%1200,b=(rnd(i+50)*800+t*(.015+rnd(i+9)*.02))%800;E(a,b,5,3,i%2?'#ff9dbf':'#ffd60a',t/500+i)}
 BAN.forEach(([,by],i)=>{if(!(by>Y)||tb)cumBan(i,t)});
 if(!tb)return;
 // nhân viên: ra hỏi món, rồi bưng từng ly tới bàn mình
 const [bx,by]=BAN[tb.ban],den=(k,a,b)=>[QUAY[0]+(a-QUAY[0])*k,QUAY[1]+(b-QUAY[1])*k],k=Math.min(1,1-(hoiAt-now())/2200);
 const j=tb.members.findIndex(p=>ban_[p.id]&&now()-ban_[p.id].t<3000);
 if(j>=0){const q=now()-ban_[tb.members[j].id].t,[a,b]=den(q<1800?q/1800:1-(q-1800)/1200,bx+LY[j][0]+20,by+95);phucVu(a,b,t,q<1800?tb.members[j].order.i:null)}
 else{const toi=tb.members.find(p=>p.id==tb.you);if(!toi.order||toi.chon){const[a,b]=den(k,bx+40,by+100);phucVu(a,b,t);
   if(k>=1){box(a-70,b-150,140,28,12,'#fffaf0');T('Anh chị uống gì ạ?',a,b-131,13)}}}}
// bàn gần người chơi nhất
const ganNhat=()=>{let i=-1,m=170;BAN.forEach(([a,b],k)=>{const d=Math.hypot(x-a,(Y-b)*1.3);if(d<m){m=d;i=k}});return i};
const vao=()=>{go('cafe');x=420;Y=760;face='u'};

// Mặt tiền quán trong làng
function quan(){const[a,b]=CUA;box(a-90,b-110,180,104,4,'#e6b977');roof(a-85,b-105,170,36,'#8a4a24');box(a-24,b-66,48,60,[20,20,0,0],'#3b1408');
 [-74,40].forEach(p=>box(a+p,b-64,34,30,4,'#fff0b0'));box(a-62,b-104,124,26,5,'#7a1a12');T('CAFE QUÊ',a,b-85,16,'#ffe28a');
 [-62,62].forEach(p=>{E(a+p,b+8,20,7,'#b5793f');R(a+p-2,b+10,4,12,'#5a341c')})}

const raLang=()=>{go('village');x=CUA[0];Y=CUA[1]+40;face='d'};
const lang=village;village=t=>{
 if(place=='cafe'){T0=t;
  if(now()>hoiXem&&net()?.ready()){hoiXem=now()+1000;net().send({t:'cafe_look'})}
  // đang ngồi: camera ngắm bàn mình, không di chuyển được
  if(tb){x=BAN[tb.ban][0];Y=BAN[tb.ban][1]+(cv.clientHeight<500?200:80);keys.l=keys.r=keys.u=keys.d=0;open=true;document.body.classList.add('busy')}
  else if(Y>=799&&keys.d&&!next)next=raLang;
  canh(t);
  if(tb&&tb.members.find(p=>p.id==tb.you)?.order==null&&hoiAt&&now()>hoiAt){hoiAt=0;ve()}
  return}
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
