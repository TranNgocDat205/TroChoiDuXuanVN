// Quán cafe quê: bàn tối đa 4 người, mời bạn đang online, gọi món, nhân viên bưng nước ra. Mạng và mic lấy từ online.js
const CAFE=(()=>{
const MON=['Cà phê đen đá','Cà phê sữa đá','Bạc xỉu','Trà đào','Nước mía','Sinh tố bơ','Nước dừa','Trà đá'];
const MAU=['#3b1d0f','#9a6236','#d9b48a','#e8803a','#b9c93a','#a8c46a','#eef3e6','#c99a3a'];
const CUA=[1680,560],GHE=[[318,452,1],[582,452,-1],[388,384,1],[512,384,-1]],LY=[[385,418],[515,418],[420,398],[480,398]];
NHAN_VAT.npc.phucvu={nu:1,cuoi:1,ao:'#ffffff',kieu:'ba',quan:'#2b2b33',toc:'#33201f',kt:'duoi',cam:''};
let tb=null,hoiAt=0,ban_={},ds=null,msg='',veGhe=false,xem=[],hoiXem=0; // xem: người đang ngồi ở bàn mình sắp vào; tb: bàn đang ngồi, ban_[id]: lúc nhân viên bắt đầu bưng ly ra
const net=()=>globalThis.NET,now=()=>performance.now();

// Bảng điều khiển ở mép dưới
const bang=el('div','position:fixed;left:0;right:0;bottom:0;z-index:6;display:none;text-align:center;background:#2a0f14ee;padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px));max-height:46%;overflow:auto');
const moi=el('div','position:fixed;left:50%;transform:translateX(-50%);top:70px;z-index:19;display:none;width:min(94%,360px);text-align:center;background:#fffaf0;color:#3a1710;border:3px solid #ffc83d;border-radius:14px;padding:10px');
document.body.append(bang,moi);
const esc=s=>String(s).replace(/[&<>"]/g,ch=>`&#${ch.charCodeAt(0)};`);
function ve(){
 bang.style.display=tb?'':'none';if(!tb)return;bang.innerHTML='';
 const toi=tb.members.find(m=>m.id==tb.you),dong=h=>{const d=el('div','',h||'');bang.append(d);return d};
 dong(`<b>Bàn cafe · ${tb.members.length}/4 người</b>${msg?'<br>'+esc(msg):''}`);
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

function ngoi(code){
 if(!net()?.ready())return talkBox('Quán cafe','Chưa kết nối server. Hãy mở game bằng địa chỉ của server để ngồi bàn.');
 net().send({t:'cafe_join',code})}
function roi(){net().send({t:'cafe_leave'});dung()}
function dung(){if(!tb)return;tb=null;ds=null;msg='';ban_={};open=false;document.body.classList.remove('busy');x=450;Y=560;ve()}
function state(m){
 const moiNgoi=!tb;tb=m;msg=m.msg||'';
 if(moiNgoi){room=null;next=null;close();if(place!='cafe')go('cafe');ds=null;hoiAt=now()+2200}
 // ly mới pha xong thì nhân viên bưng ra; người vào sau thấy sẵn những ly đã có
 for(const p of m.members){if(!p.order?.done){delete ban_[p.id];continue}
  if(ban_[p.id]?.at!==p.order.n)ban_[p.id]={at:p.order.n,t:moiNgoi?-1e9:now()}}
 ve()}
function loiMoi(m){
 moi.style.display='';moi.innerHTML=`<b>${esc(m.from)}</b> mời bạn vào quán cafe tán gẫu<br>`;
 moi.append(btn('Vào bàn',()=>{moi.style.display='none';ngoi(m.code)}),btn('Để sau',()=>moi.style.display='none'))}
function loi(s){if(tb){msg=s;ve()}else talkBox('Quán cafe',s)}

// Vẽ cảnh
function ly([a,b],i){box(a-8,b-22,16,22,3,'#ffffffcc');box(a-6,b-18,12,16,2,MAU[i]);L([[a+2,b-18],[a+8,b-32]],2,'#d0142a')}
function banGo(a,b,k=1){R(a-7*k,b,14*k,52*k,'#5a341c');E(a,b+52*k,34*k,7*k,'#5a341c');E(a,b+4*k,92*k,30*k,'#6b3f22');E(a,b,92*k,30*k,'#b5793f')}
function phucVu(a,b,t,bung){tuong({n:'phucvu'},a,b,.85,t);if(bung!=null){box(a+8,b-52,34,5,2,'#8a5a2a');ly([a+25,b-52],bung)}}
function nguoi(p,[a,b,d],t){
 const cu=gender;gender=p.gender;veGhe=true;box(a-22,b-22,44,8,3,'#8a5a2a');R(a-18,b-14,6,26,'#6b3f22');R(a+12,b-14,6,26,'#6b3f22');
 tuong({me:1,face:'s'},a,b,.78,t,d);gender=cu;veGhe=false}
function canh(t){
 R(-1500,-900,3900,1200,'#e9c98e');R(-1500,300,3900,1300,'#b98a58');for(let a=-1500;a<2400;a+=60)L([[a,300],[a,1600]],1,'#0002');
 box(60,110,300,170,8,'#bfe9f7');P([[60,250],[160,170],[260,250]],'#6f9f7a');P([[180,250],[290,180],[360,250]],'#5d8f6c');R(60,240,300,40,'#8fc75a');
 box(390,122,230,60,10,'#7a3a1e');T('CAFE QUÊ',505,163,28,'#ffe28a');[130,450,770].forEach(a=>lantern(a,112,t));
 tuong({n:'phucvu'},760,258,.8,t);box(650,228,230,80,6,'#7a4626');box(640,218,250,16,4,'#b5793f');
 [690,735,830].forEach((a,i)=>ly([a,218],[0,3,4][i]));
 banGo(130,520,.8);banGo(790,540,.8);
 const ng=tb?tb.members:xem;ng.forEach((p,i)=>i>1&&nguoi(p,GHE[i],t));
 banGo(450,410);ng.forEach((p,i)=>i<2&&nguoi(p,GHE[i],t));
 ng.forEach((p,i)=>{const s=ban_[p.id],[a,b]=GHE[i];
  if(tb?s&&now()-s.t>1800:p.order?.done)ly(LY[i],p.order.i);
  T(p.name+(p.id==tb?.you?' (bạn)':'')+(p.mic?' · mic':'')+(tb&&p.id!=tb.you&&net().ping(p.id)?' · '+net().ping(p.id):''),a,i>1?b-106:b+32,13,'#3a1710')});
 if(!tb){T(xem.length?`Đang có ${xem.length} người, vào ngồi chung`:'Bàn trống, mời ngồi',450,590,16,'#3a1710');T('Đi xuống để về làng',450,672,17,'#fff');return}
 // nhân viên: ra hỏi món, rồi bưng từng ly
 const den=(k,a,b)=>[700+(a-700)*k,330+(b-330)*k],k=Math.min(1,1-(hoiAt-now())/2200);
 const i=ng.findIndex(p=>ban_[p.id]&&now()-ban_[p.id].t<3000);
 if(i>=0){const q=now()-ban_[ng[i].id].t,[a,b]=den(q<1800?q/1800:1-(q-1800)/1200,LY[i][0]+95,500);phucVu(a,b,t,q<1800?ng[i].order.i:null)}
 else{const toi=ng.find(p=>p.id==tb.you),hoi=!toi.order||toi.chon;const[a,b]=hoi?den(k,645,505):[700,330];
  if(hoi){phucVu(a,b,t);if(k>=1){box(a-70,b-150,140,28,12,'#fffaf0');T('Anh chị uống gì ạ?',a,b-131,13)}}}}

// Mặt tiền quán trong làng
function quan(){const[a,b]=CUA;box(a-90,b-110,180,104,4,'#e6b977');roof(a-85,b-105,170,36,'#8a4a24');box(a-24,b-66,48,60,[20,20,0,0],'#3b1408');
 [-74,40].forEach(p=>box(a+p,b-64,34,30,4,'#fff0b0'));box(a-62,b-104,124,26,5,'#7a1a12');T('CAFE QUÊ',a,b-85,16,'#ffe28a');
 [-62,62].forEach(p=>{E(a+p,b+8,20,7,'#b5793f');R(a+p-2,b+10,4,12,'#5a341c')})}

const raLang=()=>{go('village');x=CUA[0];Y=CUA[1]+40;face='d'};
const lang=village;village=t=>{
 if(place=='cafe'){
  if(tb){x=450;Y=innerHeight<500||cv.clientHeight<500?480:402;keys.l=keys.r=keys.u=keys.d=0;open=true;document.body.classList.add('busy')}
  else{if(now()>hoiXem&&net()?.ready()){hoiXem=now()+1000;net().send({t:'cafe_look'})}
   if(Y>=679&&keys.d&&!next)next=raLang}
  canh(t);
  if(tb&&tb.members.find(p=>p.id==tb.you)?.order==null&&hoiAt&&now()>hoiAt){hoiAt=0;ve()}
  return}
 lang(t);if(place=='village'){quan();if(tb)roi()}};
const nguoiGoc=person;person=(a,c,d,st,o,t)=>{if(o.me&&tb&&!veGhe&&g===main&&place=='cafe')return;nguoiGoc(a,c,d,st,o,t)};
const chan=blocked;blocked=(a,b)=>place=='cafe'?((a-450)/125)**2+((b-440)/55)**2<1:(place=='village'&&Math.abs(a-CUA[0])<98&&b>CUA[1]-90&&b<CUA[1]+4)||chan(a,b);
const nut=spot;spot=()=>{
 if(place=='cafe')return !tb&&Math.hypot(x-450,Y-470)<190?['Ngồi vào bàn',()=>ngoi()]:['Đi dạo',()=>{}];
 if(place=='village'&&Math.hypot(x-CUA[0],Y-CUA[1]-20)<80)return['Vào quán cafe',()=>next=()=>{go('cafe');face='u'}];
 return nut()};
return{state,look:l=>{xem=l},list:l=>{ds=l;ve()},invite:loiMoi,err:loi,left:dung,redraw:ve,seated:()=>!!tb,members:()=>tb&&tb.members,me:()=>tb?.you}})();
