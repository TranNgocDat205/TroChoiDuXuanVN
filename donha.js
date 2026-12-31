// Đồ trang trí nhà vẽ bằng đúng cọ của game (chuyển màu, bóng đổ, ánh sáng) thay cho hình phẳng.
globalThis.DONHA=(()=>{
const bong=(a,b,r)=>E(a,b,r,r*.16,'#0003');
const go_=(a,b,w,h,r=3)=>{box(a-1,b-1,w+2,h+2,r,'#4a2110');box(a,b,w,h,r,G(a,b,a,b+h,'#c9763c','#7a3a18'));R(a+2,b+1.5,w-4,1.5,'#ffd9a066')};
const chau=(y,w,c1,c2,chu='福')=>{bong(50,97,w*.8);P([[50-w/2,y],[50+w/2,y],[50+w*.36,96],[50-w*.36,96]],G(50-w/2,0,50+w/2,0,c1,c2));box(50-w/2-3,y-4,w+6,7,3,'#ffd45c');T(chu,50,y+(96-y)*.65,(96-y)*.55,'#ffd45c')};
const hoa=(a,b,r,c,nhuy)=>{for(let i=0;i<5;i++){const u=i*1.2566-1.57;C(a+Math.cos(u)*r,b+Math.sin(u)*r,r*.8,c)}C(a,b,r*.55,nhuy);C(a-r*.3,b-r,r*.25,'#fff9')};
const cayHoa=(c,n)=>{chau(70,34,'#d25a35','#7a2412');L([[50,68],[46,52],[54,38],[50,16]],5,'#5a341c');for(const p of[[46,52,24,40],[54,44,78,30],[52,32,28,20],[51,24,68,12],[48,58,76,54]]){L([[p[0],p[1]],[(p[0]+p[2])/2,p[3]+6],[p[2],p[3]]],2.4,'#6b4024')}
 [[24,40],[34,34],[78,30],[66,36],[28,20],[40,26],[68,12],[50,13],[76,54],[64,50],[56,22],[38,48]].forEach(([a,b],i)=>{hoa(a,b,4.6,c,n);if(i%3==0)E(a+6,b+5,3.4,1.8,'#4c9a34',.6)})};
const VE={
 dao:()=>cayHoa('#ff7fae','#ffe36e'),
 mai:()=>cayHoa('#ffd60a','#e8720c'),
 quat:()=>{chau(72,40,'#2f86b8','#14466a');R(47,58,6,14,'#5a341c');[[50,48,30],[34,58,18],[66,58,18],[50,26,20]].forEach(([a,b,r])=>C(a,b,r,G(a-r,b-r,a+r,b+r,'#5cc04a','#1d6b2c')));
  [[40,30],[58,22],[28,54],[46,48],[66,40],[72,60],[54,62],[36,66],[62,54]].forEach(([a,b])=>{C(a,b,4.6,G(a,b-5,a,b+5,'#ffc33d','#f06a00'));C(a-1.5,b-1.8,1.3,'#fff8')})},
 banh:()=>{bong(50,95,40);box(16,50,68,44,6,G(0,50,0,94,'#62ad45','#2c6420'));for(let i=0;i<7;i++)L([[22+i*9,52],[16+i*9,92]],1,'#b8e08a55');for(const a of[36,60])R(a,50,4,44,'#f4dc90');R(16,70,68,4,'#f4dc90');box(38,61,24,22,3,'#d0142a');T('福',50,78,16,'#ffd45c')},
 ban:()=>{bong(50,95,46);for(const a of[14,78])go_(a,58,8,37);go_(18,76,64,5);go_(4,49,92,10,4);
  E(46,40,16,12,G(30,28,62,52,'#ffffff','#8fc3d0'));L([[60,40],[70,32]],4,'#a9d2dc');L([[31,35],[24,42],[32,47]],3,'#a9d2dc');box(39,25,14,5,2,'#2f6fb0');C(46,23,3,'#2f6fb0');T('✿',46,45,11,'#2f6fb0');for(const a of[18,76]){box(a,39,11,10,[1,1,5,5],'#f4fbfd');R(a,41,11,2,'#2f6fb0')}},
 ghe:()=>{bong(50,97,30);for(const a of[24,68])go_(a,8,8,88,4);go_(30,12,40,8);go_(43,20,14,34);T('壽',50,43,12,'#ffd45c');go_(19,54,62,9,4);box(27,49,46,8,4,G(0,49,0,57,'#ef4650','#a80f1c'));go_(30,75,40,4)},
 tho:()=>{bong(50,97,48);go_(10,54,80,40);box(30,58,40,36,2,G(0,58,0,94,'#c4101f','#7d0a14'));T('福',50,83,22,'#ffd45c');go_(3,45,94,10);R(3,54,94,2,'#ffd45c');
  box(41,32,18,13,[2,2,8,8],G(41,0,59,0,'#ffe28a','#a8741c'));for(const a of[46,50,54]){L([[a,32],[a,14]],1,'#8a3a1a');C(a,14,1.4,'#ff6a2a')}for(const a of[18,82]){box(a-4,24,8,21,2,'#d0142a');E(a,19,3,6,'#ffb52e');E(a,21,1.5,3,'#fff6c0')}
  for(const[a,c]of[[29,'#ff9500'],[36,'#ffc41f'],[32,'#5cc04a'],[68,'#e0182d'],[72,'#ffc41f']])C(a,c=='#5cc04a'?35:41,4.5,c)},
 den:()=>{L([[50,0],[50,18]],1.5,'#6b3f12');C(50,50,40,'#ffcf5a33');E(50,50,30,31,G(20,20,80,80,'#ff6a5a','#c4101f'));g.strokeStyle='#ffe9a099';g.lineWidth=1.2;for(const w of[10,21]){g.beginPath();g.ellipse(50,50,w,31,0,0,7);g.stroke()}T('福',50,58,20,'#ffd45c');box(36,15,28,8,3,'#ffc83d');box(36,77,28,8,3,'#ffc83d');for(let i=-3;i<4;i++)L([[50+i*3,85],[50+i*4,99]],1.4,'#ffd45c')},
 phao:()=>{L([[50,0],[50,90]],2.5,'#7a4a12');for(let i=0;i<7;i++)for(const d of[-1,1]){g.save();g.translate(50+d*11,16+i*11);g.rotate(-d*.45);box(-5,-9,10,19,3,G(-5,0,5,0,'#ff5b4b','#a80f1c'));R(-5,-3,10,2.5,'#ffd45c');g.restore()}box(40,3,20,9,3,'#ffc83d');C(50,93,6,'#ffc83d')},
 meo:()=>{bong(50,96,34);L([[72,86],[88,78],[86,58]],8,'#e08a36');E(50,74,27,22,G(23,52,77,96,'#ffbe6a','#d97a28'));E(50,80,14,15,'#fff3dc');
  for(const d of[-1,1]){P([[50+d*27,38],[50+d*24,6],[50+d*6,24]],'#e8943c');P([[50+d*23,30],[50+d*21,14],[50+d*11,24]],'#ff9dbf')}
  E(50,40,29,25,G(21,15,79,65,'#ffc478','#e08a36'));for(const a of[-7,0,7])L([[50+a,17],[50+a,25]],3,'#b96518');for(const d of[-1,1]){E(50+d*11,39,4,5,'#24140c');C(50+d*11-1.3,37,1.5,'#fff');C(50+d*19,48,4,'#ff8a9c88');for(const b of[47,52])L([[50+d*14,b],[50+d*34,b-2+(b-47)]],.8,'#7a4a2a')}
  P([[46,47],[54,47],[50,51]],'#d94a62');L([[43,54],[47,56],[50,52],[53,56],[57,54]],1.4,'#24140c');box(36,62,28,5,2,'#d0142a');C(50,68,4,'#ffd45c');for(const a of[38,62])E(a,93,9,5,'#fff3dc')}};
const nho={};
function anh(id){if(!nho[id]){const c=document.createElement('canvas');c.width=c.height=400;const giu=g;g=c.getContext('2d');g.scale(4,4);try{VE[id]()}finally{g=giu}nho[id]=c}return nho[id]}
// cửa hàng, khung bày trí và trò lật hình đều dùng hình mới
// Chỉ xuất ảnh khi có người mở ra xem, vẽ trên canvas phần mềm: đọc ngược từ card màn hình lúc mở trang từng tốn 1-2 giây.
const url=id=>{const c=document.createElement('canvas');c.width=c.height=400;const giu=g;g=c.getContext('2d',{willReadFrequently:true});g.scale(4,4);try{VE[id]()}finally{g=giu}return c.toDataURL()};
for(const id in VE){let kq;Object.defineProperty(ITEMS[id],3,{get:()=>kq??=`<image href="${url(id)}" width="100" height="100"/>`,enumerable:true,configurable:true})}
return{anh}})();
