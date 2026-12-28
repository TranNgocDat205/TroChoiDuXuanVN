// Quốc lộ ngày giáp Tết: xe máy chở đồ về quê, bé Vy đứng bên đường xem. Vào từ mép trái làng quê.
const QW=1600,VY=[1250,590];
NHAN_VAT.npc.vy={nu:1,cuoi:1,ao:'#ffcf33',kieu:'ba',quan:'#e8566f',toc:'#33201f',kt:'bim',cam:'chongchong'};

function hanhLy(n){ // đồ buộc sau yên, gốc toạ độ ở giữa xe, mặt đường y=0
 const day=()=>L([[-52,-72],[-30,-38]],1.5,'#333');
 if(n==0){box(-66,-58,36,24,4,'#c99a62');box(-60,-80,30,22,4,'#b9854e');L([[-48,-80],[-48,-34]],3,'#8a5a2a');day()}
 if(n==1){box(-68,-62,40,28,12,'#2456b8');box(-60,-78,28,18,8,'#d0142a');day()}
 if(n==2){L([[-48,-40],[-56,-92]],4,'#6b3f22');[[-70,-88],[-54,-104],[-40,-86],[-62,-72],[-48,-78]].forEach(([a,b],i)=>{L([[-52,-66],[a,b]],2,'#6b3f22');for(let j=0;j<5;j++)C(a+rnd(i*7+j)*14-7,b+rnd(j*3+i)*12-6,3.2,'#ff7fae')});box(-60,-46,28,14,3,'#a2391f')}
 if(n==3){E(-50,-48,20,15,'#d9b045');for(let i=-2;i<3;i++)L([[-50+i*8,-61],[-50+i*7,-36]],1,'#8a6a2a');C(-56,-64,9,'#f59a1b');C(-42,-65,9,'#f59a1b');box(-62,-34,24,14,3,'#7a4a2b')}}
function xeMay(q,t){
 const banh=a=>{C(a,-14,15,'#181818');C(a,-14,7,'#bbb');for(let i=0;i<3;i++){const r=t/60+i*2.09;L([[a,-14],[a+Math.cos(r)*7,-14+Math.sin(r)*7]],1.2,'#555')}};
 E(0,1,62,7,'#0003');hanhLy(q.do);
 if(q.sau!=null)tuong({n:q.sau,face:'s'},-18,-20,.56,t);
 tuong({n:q.lai,face:'s'},8,-18,.62,t);
 banh(-36);banh(40);
 P([[-50,-36],[4,-38],[14,-22],[30,-22],[34,-48],[44,-48],[50,-26],[38,-16],[-30,-14]],q.mau);
 box(-40,-41,44,8,4,'#222');box(10,-20,22,6,3,'#444');L([[40,-18],[32,-56]],5,'#666');L([[32,-56],[22,-58]],4,'#222');C(40,-48,5,'#fff6b0');
 L([[-44,-18],[-64,-16]],4,'#999');for(let i=0;i<3;i++){const p=(t/9+i*18+q.i*11)%50;C(-66-p,-16-p/6,2+p/12,`rgba(230,230,230,${.5-p/110})`)}}

// ba làn cùng chạy về một hướng, mỗi làn một tốc độ nên xe không đè lên nhau
const XE=[];[[372,.09,5],[440,.12,5],[510,.16,4]].forEach(([y,v,n],lan)=>{for(let j=0;j<n;j++){const i=XE.length;
 XE.push({i,y,v,x:j*(QW+300)/n+rnd(i+4)*90,do:(j+lan)%4,lai:[5,1,3,4,6,0,9][i%7],sau:i%3==1?null:[8,7,2,10,11][i%5],mau:['#d0142a','#2456b8','#222a35','#2f8a3c','#e8890c'][i%5]})}});

function quocLo(t){
 R(-1500,-900,4600,1140,'#bfe9f7');C(1400,90,36,'#ffe36e');
 for(let i=-4;i<9;i++)P([[i*330-60,250],[i*330+150,120+rnd(i+9)*60],[i*330+360,250]],i%2?'#6f9f7a':'#5d8f6c');
 R(-1500,240,4600,1400,'#8fc75a');
 for(let i=-20;i<60;i++){const a=i*64+rnd(i+3)*30;R(a-3,240,6,40,'#6b3f22');E(a,234,22,24,'#2f7a34')}
 R(-1500,296,4600,238,'#55555f');R(-1500,300,4600,4,'#fff');R(-1500,526,4600,4,'#fff');
 for(let a=-1500;a<3100;a+=90){R(a,404,44,4,'#fff9');R(a,472,44,4,'#fff9')}
 R(-1500,534,4600,20,'#c99a62');
 for(let i=0;i<240;i++){const a=rnd(i+31)*3000-700,b=565+rnd(i+77)*140;i%4?tuft(a,b,'#4f8a32'):flowers(a,b,['#ff7fae','#ffd60a','#fff'][i%3])}
 // biển báo
 [[300,'QUÊ NHÀ 45 km'],[900,'CHÚC THƯỢNG LỘ BÌNH AN']].forEach(([a,s])=>{R(a-110,250,7,46,'#777');R(a+103,250,7,46,'#777');box(a-135,215,270,42,8,'#1f6fb0');T(s,a,242,17,'#fff')});
 T('Về làng',1530,570,17,'#3a1710');
 XE.forEach(q=>{const x=((q.x+t*q.v)%(QW+300))-150;g.save();g.translate(x,q.y+Math.sin(t/80+q.i)*1.2);xeMay(q,t);g.restore()})}

function beVy(t){const [a,b]=VY,nhay=Math.abs(Math.sin(t/230))*((t%4000<2200)?14:3);
 E(a,b,22,6,'#0003');
 tuong({n:'vy'},a,b-nhay,.72,t);
 T('Vy',a,b+20,15,'#3a1710');
 const loi=['Nhiều xe quá trời!','Về quê ăn Tết kìa!','Xe đó chở cành đào!','Vui quá, vui quá!'][(t/2600|0)%4];
 box(a-84,b-132-nhay,168,28,12,'#fffaf0');P([[a-8,b-106-nhay],[a+8,b-106-nhay],[a,b-96-nhay]],'#fffaf0');T(loi,a,b-113-nhay,14)}

let vyT=0; // thời điểm khung hình, để vẽ Vy đúng lớp trước hay sau người chơi
const veQuocLo=village;village=t=>{
 if(place=='highway'){vyT=t;quocLo(t);if(VY[1]<=Y)beVy(t);if(x>=QW-35&&keys.r&&!next)next=veLang;return}
 veQuocLo(t);
 if(place=='village'){T('Ra quốc lộ',85,940,17,'#fff');if(x<=35&&keys.l&&Y>860&&Y<1010&&!next)next=raLo}};
const raLo=()=>{go('highway');x=QW-90;Y=600;face='s';dir=-1},veLang=()=>{go('village');x=90;Y=936;face='s';dir=1};
const truocQL=front;front=t=>{if(place!='highway')return truocQL(t);if(VY[1]>Y)beVy(vyT)};
const chanQL=blocked;blocked=(a,b)=>place=='highway'?b<558||Math.hypot(a-VY[0],(b-VY[1])*2)<34:chanQL(a,b);
const spotQL=spot;spot=()=>{
 if(place=='highway'){
  if(Math.hypot(x-VY[0],Y-VY[1])<90)return['Nói chuyện với Vy',()=>talkBox('Bé Vy','Anh chị coi kìa, người ta chạy xe về quê đông quá! Xe chở quà, chở đào, chở cả giỏ cam nữa. Vy đứng coi hoài không chán, thích ơi là thích!')];
  if(x>QW-130)return['Về làng',()=>next=veLang];
  return['Đi dạo',()=>{}]}
 if(place=='village'&&x<120&&Y>860&&Y<1010)return['Ra quốc lộ',()=>next=raLo];
 return spotQL()};
