// Quốc lộ ngày giáp Tết: xe máy chở đồ về quê, bé Vy đứng bên đường xem. Vào từ mép trái làng quê.
const QW=1600,VY=[1250,590];
NHAN_VAT.npc.vy={ve:'vy',bong:32};

function hanhLy(n){ // đồ buộc sau yên, gốc toạ độ ở giữa xe, mặt đường y=0
 const day=()=>L([[-52,-72],[-30,-38]],1.5,'#333');
 const V=CANHVE;
 if(n==0){V.hop(-68,-60,38,26,6,'#ffb14d',2);V.hop(-61,-81,31,22,6,'#ffd08a',2);L([[-47,-80],[-47,-35]],3,'#a8553c');day()}
 if(n==1){V.hop(-70,-64,42,30,13,V.LAM,2);V.hop(-61,-81,29,19,8,V.DO,2);V.loang(-65,-58,14,5);day()}
 if(n==2){V.que([[-48,-40],[-56,-92]],4,'#a8683f');V.tan([[-70,-88,14],[-54,-104,15],[-38,-86,14],[-56,-78,14]],'#ffa3c4',2);for(let i=0;i<9;i++)V.hoa(-72+rnd(i)*36,-104+rnd(i+4)*30,3,i%2?'#fff0f6':'#ff6f9f','#ffb02e',0);V.chau(-46,-32,28,16)}
 if(n==3){V.hop(-64,-37,28,17,5,V.GO,2);V.bau(-50,-49,20,14,'#ffcf5a',2);for(const [a,b] of[[-60,-62],[-46,-65],[-52,-72]])V.bau(a,b,8,8,'#ff9a2b',1.8)}}
function xeMay(q,t){
 const V=CANHVE,banh=a=>{g.save();g.translate(a,-14);g.rotate(t/60%6.283);V.dan('banhxe',-18,-18,36,36,V.banhXe);g.restore()};
 E(0,1,62,7,'#0003');hanhLy(q.do);
 if(q.sau!=null)tuong({n:q.sau,face:'s'},-18,-20,.56,t);
 tuong({n:q.lai,face:'s'},8,-18,.62,t);
 banh(-36);banh(40);
 V.dan('thanxe'+q.mau,-72,-70,132,66,()=>V.thanXe(q.mau));
 for(let i=0;i<3;i++){const p=(t/9+i*18+q.i*11)%50;C(-66-p,-16-p/6,2+p/12,`rgba(230,230,230,${.5-p/110})`)}}

// ba làn cùng chạy về một hướng, mỗi làn một tốc độ nên xe không đè lên nhau
const XE=[];[[372,.09,5],[440,.12,5],[510,.16,4]].forEach(([y,v,n],lan)=>{for(let j=0;j<n;j++){const i=XE.length;
 XE.push({i,y,v,x:j*(QW+300)/n+rnd(i+4)*90,do:(j+lan)%4,lai:[4,9,3,8,6,0,10][i%7],sau:i%3==1?null:[1,7,2,5,11][i%5],mau:['#f43b47','#36aef2','#a47cf3','#35c48d','#ff9a3d'][i%5]})}});

function quocLo(t){
 const V=CANHVE,dep=ANHDUNG.san('highway');if(dep){R(-1500,-900,4600,2600,'#8aa05a');ANHDUNG.nen('highway')}else{R(-1500,-900,4600,1050,'#7fd0f7');
 for(let j=-1;j<2;j++)V.dan('quoclo',0,0,1600,580,()=>{g.save();g.translate(0,120);V.chanTroi(1600,1400);g.restore();R(0,0,1600,121,'#7fd0f7');R(0,250,1600,330,'#a8e07a');for(let i=0;i<23;i++){const a=i*70+20+rnd(i+3)*26;V.hop(a-5,248,10,42,4,'#a8683f',1.8);V.tan([[a-14,240,17],[a+13,238,17],[a,222,18]],i%3?'#5cc068':'#7fd06a',2)}
  R(0,288,1600,252,'#8f7f9c');R(0,291,1600,244,'#7d7794');for(let i=0;i<120;i++)E(rnd(i)*1600,300+rnd(i+5)*226,3+rnd(i)*4,2,i%2?'#ffffff14':'#3a2a4a1c');R(0,300,1600,5,'#fff');R(0,524,1600,5,'#fff');for(let a=0;a<1600;a+=80)for(const b of[402,470])box(a+12,b,46,6,3,'#ffe9a8');for(let a=0;a<1600;a+=40)box(a,533,38,14,4,(a/40)%2?'#f43b47':'#fff3dc');R(0,546,1600,3,'#8f7f9c')},j*1600,0);
 R(-1500,549,4600,1100,'#a8e07a');
 for(let i=0;i<240;i++){const a=rnd(i+31)*3000-700,b=565+rnd(i+77)*140;khuat(a,14)||(i%4?CANHVE.coi(a,b,.8):CANHVE.dan('hoadong'+i%3,-12,-22,24,26,()=>CANHVE.bongHoa(0,0,['#ff86b0','#ffd23c','#ffffff'][i%3]),a,b))}}
 // biển báo
 [[300,'QUÊ NHÀ 45 km'],[900,'CHÚC THƯỢNG LỘ BÌNH AN']].forEach(([a,s])=>{V.dan('bienql'+s,-146,-32,292,90,()=>{for(const d of[-106,99])V.hop(d,0,8,54,3,'#c9c3dc',1.8);V.bienGo(s,0,-2,280,46,17,'#2f8fe0')},a,238)});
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
 if(place=='village'){if(x<=35&&keys.l&&Y>860&&Y<1010&&!next)next=raLo}};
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
