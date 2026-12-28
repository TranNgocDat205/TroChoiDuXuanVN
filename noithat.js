// Hai bản đồ khám phá mới, dùng hệ tọa độ và Canvas của game gốc.
// Minh họa cách điệu phục vụ trò chơi, không phải sơ đồ kiến trúc thực tế.
(()=>{
const WIDTH=1200,HEIGHT=900,EXIT=[600,825];
const MAPS={
 'ngo-mon':{name:'Ngọ Môn',city:[1200,305],label:'Vào Ngọ Môn'},
 'ben-thanh':{name:'Chợ Bến Thành',city:[1260,1005],label:'Vào Chợ Bến Thành'}
};
const palace=[
 {x:185,y:360,n:3,name:'Công chúa Nhật Bình',action:'Tìm hiểu Ngọ Môn',msg:'Chào mừng bạn đến Ngọ Môn! Đây là cổng chính phía nam của Hoàng thành Huế. Cùng ngắm màu son, mái ngói và những họa tiết cung đình ngày xuân nhé.'},
 {x:600,y:365,n:7,name:'Chú bộ đội canh gác',action:'Xem khu trưng bày',msg:'Những mô hình mái ngói, cột son và đèn cung đình gợi nhắc vẻ đẹp kiến trúc Huế. Hãy giữ gìn di tích và không chạm vào hiện vật.'},
 {x:1015,y:360,n:2,name:'Nữ sinh áo dài',action:'Chúc Tết ở Ngọ Môn',msg:'Chúc bạn năm mới bình an! Dạo một vòng ngắm hoa, ngắm khung cảnh trong sân xuân rồi ghé thăm Đại Nội nhé.'}
];
const shops=[
 {x:260,y:345,n:0,name:'Bánh & mứt',action:'Xem bánh mứt',msg:'Mứt dừa, mứt gừng và bánh truyền thống đây! Ngày Tết nhà nào cũng muốn có một khay mứt đãi khách.',type:0,color:'#e8434f'},
 {x:940,y:345,n:6,name:'Trái cây',action:'Xem trái cây',msg:'Cam, quýt, xoài, mãng cầu đủ màu! Bạn dạo chợ chọn một mâm trái cây đón xuân nhé.',type:1,color:'#3fa65a'},
 {x:260,y:555,n:2,name:'Vải & áo dài',action:'Xem áo dài',msg:'Vải hoa, áo dài đỏ và lụa mềm đủ màu, mặc đi du xuân rất đẹp.',type:2,color:'#3a8fd0'},
 {x:940,y:555,n:1,name:'Quà lưu niệm',action:'Xem quà lưu niệm',msg:'Có nón lá, quạt tay và những món quà nhỏ để nhớ về Sài Gòn.',type:3,color:'#ee9a2c'},
 {x:260,y:765,n:11,name:'Hoa Tết',action:'Xem hoa Tết',msg:'Mai vàng, cúc và đào khoe sắc. Chúc bạn năm mới rực rỡ như hoa!',type:4,color:'#e0609a'},
 {x:940,y:765,n:9,name:'Ẩm thực',action:'Ghé quầy ẩm thực',msg:'Mời bạn ghé ngắm các món ngon Việt Nam. Chúc bạn một chuyến du xuân thật vui!',type:5,color:'#ee6f3c'}
];
const pillars=[[110,270],[390,270],[810,270],[1090,270],[110,650],[1090,650]];
const benches=[[440,610],[760,610]];
const near=(a,b,r=85)=>Math.hypot(x-a,Y-b)<r;
function sign(text,a,b,w=240){
 box(a-w/2,b-29,w,42,8,'#4e201b');box(a-w/2+4,b-25,w-8,34,5,'#962b25');T(text,a,b,19,'#ffe4a1');
}
function column(a,b){E(a,b,34,10,'#0003');box(a-32,b-15,64,15,3,'#c6a57d');box(a-21,b-132,42,120,6,G(a-21,0,a+21,0,'#7d241a','#bd4933','#6f211a'));box(a-27,b-138,54,16,3,'#d5a348')}
function vase(a,b,color){g.save();g.translate(a,b-322);tree(0,color,0);g.restore()}
function tileFloor(c1,c2){
 R(0,0,WIDTH,HEIGHT,G(0,0,0,HEIGHT,c1,'#ccb096'));
 for(let j=0;j<24;j++)for(let i=0;i<30;i++)box(i*40+1,j*40+1,38,38,2,(i+j)%2?c2:'#fff2d21a');
}
function exitSign(){
 box(500,788,200,95,10,'#463324');box(512,800,176,67,8,'#d8ad59');T('LỐI RA',600,838,23,'#452213');
 P([[584,849],[616,849],[600,865]],'#452213');
}
function palaceBg(){
 R(0,0,WIDTH,HEIGHT,'#784e36');tileFloor('#b87962','#d39478');
 // Viền gạch, lối giữa và nền tường gỗ son.
 box(60,215,1080,548,8,'#c8936b');for(let b=225;b<755;b+=35)for(let a=68;a<1130;a+=54)box(a+(b%2)*8,b,50,30,3,'#fff3');
 box(520,235,160,550,4,'#b5392b');R(534,235,5,550,'#e4ba79');R(661,235,5,550,'#e4ba79');
 for(let b=420;b<760;b+=90){E(600,b,40,18,'#d59a54');E(600,b,26,10,'#a52d23')}
 R(0,0,WIDTH,224,G(0,0,0,224,'#401914','#8e3024'));R(0,205,WIDTH,21,'#d7ac64');
 for(let a=65;a<WIDTH-60;a+=176){box(a,85,122,110,5,'#633124');box(a+8,95,106,90,4,'#d6a856');for(let i=0;i<5;i++)R(a+13+i*20,95,3,90,'#8a4a2a');for(let b=115;b<180;b+=20)R(a+9,b,103,3,'#8a4a2a')}
 roof(22,76,1156,55,'#e6b53f');
 box(375,95,450,65,8,'#58201c');box(381,101,438,53,5,'#a22b20');T('NGỌ MÔN · HOÀNG THÀNH HUẾ',600,136,24,'#ffe5a0');
 T('Khu tham quan cung đình',600,197,19,'#fff2c9');
 [75,1125].forEach(a=>{R(a,225,10,530,'#8e382b');for(let b=240;b<750;b+=60)box(a-10,b,30,22,4,'#ddb169')});
 T('NGỌ MÔN',600,764,19,'#ffe4a1');exitSign();
}
function displayCase(a,b){
 E(a,b,86,9,'#0003');box(a-82,b-72,164,70,6,'#704429');box(a-75,b-130,150,65,6,'#bde0dc');R(a-75,b-130,150,5,'#eafff7');
 for(let i=0;i<3;i++){const x=a-45+i*45;box(x-14,b-94,28,20,5,'#bb742e');box(x-8,b-105,16,10,4,'#9b3825');C(x,b-108,6,'#d4ac54')}
 T('MÔ HÌNH CUNG ĐÌNH',a,b-22,13,'#ffe3ab');
}
function palaceObjects(t){
 const all=pillars.map(([a,b])=>[b,()=>column(a,b)]);
 [[155,510,'#ffd60a'],[1045,510,'#ff7fae'],[360,750,'#ff7fae'],[840,750,'#ffd60a']].forEach(([a,b,c])=>all.push([b,()=>vase(a,b,c)]));
 benches.forEach(([a,b])=>all.push([b,()=>{E(a,b,60,6,'#0003');box(a-60,b-28,120,18,4,'#7e3827');R(a-52,b-10,10,10,'#4d2a1d');R(a+42,b-10,10,10,'#4d2a1d')}]));
 all.push([315,()=>displayCase(600,315)]);
 palace.forEach(p=>all.push([p.y,()=>{who(p.x,p.y,p.n,t);T(p.name,p.x,p.y-143,15,'#ffe5a0');C(p.x,p.y-166,9,'#a52d23');T('!',p.x,p.y-161,12,'#fff') }]));
 return all;
}
function marketBg(){
 tileFloor('#c9b79b','#e5d4b8');
 R(0,0,WIDTH,226,G(0,0,0,226,'#524f46','#e3d1a7'));R(0,210,WIDTH,16,'#a18d6d');
 for(let a=50;a<WIDTH;a+=140){box(a,94,90,92,[45,45,3,3],'#887d68');box(a+6,100,78,82,[40,40,0,0],'#c9e5ed');R(a+43,99,4,84,'#887d68');R(a+6,142,78,4,'#887d68')}
 for(let a=0;a<WIDTH;a+=200)L([[a,10],[a+100,72],[a+200,10]],6,'#81745e');
 box(380,75,440,60,8,'#fff1d2');T('CHỢ BẾN THÀNH',600,115,35,'#9a342a');T('Chợ xuân Sài Gòn',600,191,21,'#763727');
 box(480,230,240,550,6,'#ead9b7');for(let b=240;b<780;b+=48)R(485,b,230,2,'#b09c7a66');
 for(let a of [440,760]){R(a,236,6,542,'#b79c72');R(a+10,236,2,542,'#fff8')}
 T('CHỢ BẾN THÀNH',600,772,18,'#78512d');exitSign();
}
// Quầy hàng: kệ sau và mặt quầy bày đúng những món đang bán, hai lớp dựng sẵn thành ảnh, người bán đứng giữa
const KE=[-125,-91,-57,57,91,125];
function quaySau(p){
 const a=0,b=0,hang=HANGCHO.theoQuay(p.type);
 E(a,b+21,160,10,'#5a2a1a33');
 box(-150,-166,300,120,6,G(0,-166,0,-46,'#8a5636','#a8704a'));for(let i=0;i<10;i++)R(-147+i*30,-160,1.6,108,'#6b3f2840');
 box(-144,-160,288,108,4,'#f7e0b2');for(let i=0;i<16;i++)R(-141+i*18,-160,8,108,'#fff4d6');
 E(0,-104,44,52,'#fffaf0aa');
 hang.slice(0,6).forEach((id,i)=>HANGCHO.dat(id,KE[i],-97,49));
 for(const d of[-1,1]){box(d*91-54,-98,108,7,2,'#c98a54');R(d*91-52,-97,104,2,'#ffd9a0');for(const e of[-38,38])P([[d*91+e-4,-91],[d*91+e+4,-91],[d*91+e,-83]],'#a8683a')}
}
function quayTruoc(p){
 const hang=HANGCHO.theoQuay(p.type);
 // mặt quầy trải khăn, phía dưới là sạp gỗ dốc với bốn khay hàng
 box(-150,-44,300,66,7,G(0,-44,0,22,'#c98a54','#8a5434'));for(let i=0;i<9;i++)R(-134+i*33,-30,1.6,50,'#6b3f2855');
 box(-154,-50,308,13,5,G(0,-50,0,-37,'#ffe0a8','#e0a868'));
 for(let i=0;i<14;i++)P([[-150+i*21.4,-38],[-128.6+i*21.4,-38],[-139.3+i*21.4,-28]],i%2?'#fff3dc':p.color);
 hang.slice(6,12).forEach((id,i)=>HANGCHO.dat(id,KE[i],-41,50));
 const khay=hang.length>12?hang.slice(12).concat(hang):hang;
 for(let i=0;i<4;i++){const u=-108+i*72;E(u,20,33,4,'#4a221433');for(let j=0;j<4;j++)HANGCHO.dat(khay[(i+(hang.length>15?j%2*4:0))%khay.length],u-21+j*14,8-(j%2)*3,33);
  box(u-32,0,64,20,4,G(0,0,0,20,'#e8b878','#b87a48'));R(u-29,2,58,2,'#fff1cf88');R(u-30,10,60,1.6,'#8a543466');box(u-12,5,24,11,3,'#fffaf0');R(u-8,8,16,1.8,p.color);R(u-6,12,12,1.6,'#c9a27a')}
 // cột, mái bạt, bảng tên
 for(const d of[-1,1]){box(d*149-4,-176,8,132,3,'#a8683a');R(d*149-2,-172,2,124,'#e0a868')}
 for(let i=0;i<12;i++){const u=-162+i*27;P([[u+4,-190],[u+23,-190],[u+27,-160],[u,-160]],i%2?'#fff6e2':p.color);g.fillStyle=i%2?'#fff6e2':p.color;g.beginPath();g.arc(u+13.5,-160,13.5,0,Math.PI);g.fill()}
 R(-162,-162,324,3,'#5a2a1a22');
 box(-92,-199,184,31,10,'#5a2a1a');box(-89,-196,178,25,8,G(0,-196,0,-171,sangMau(p.color),p.color));T(p.name,0,-177.5,18,'#fff6dc');
 for(const d of[-1,1]){C(d*80,-183.5,3,'#ffd45c');L([[d*156,-150],[d*156,-140]],1.5,'#7a4a2a');E(d*156,-131,8,9,'#f43b47');E(d*156,-131,3.4,9,'#ff7a6a');R(d*156-5,-141,10,3,'#ffc933');R(d*156-5,-123,10,3,'#ffc933');L([[d*156,-120],[d*156,-112]],2,'#ffc933')}
}
const sangMau=h=>'#'+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(h.slice(i,i+2),16)*.72+72)).toString(16).padStart(2,'0')).join('');
function marketStall(p,t,k){
 // người chơi đi phía sau mái thì quầy mờ đi để vẫn nhìn thấy mình
 const sau=Y<=p.y+23&&Y>p.y-205&&Math.abs(x-p.x)<180;p.mo=(p.mo??1)+((sau?.25:1)-(p.mo??1))*.16;
 g.save();g.globalAlpha=p.mo;HANGCHO.nap();const du=HANGCHO.du()?'':'cho-',K=Math.max(1.5,Math.min(3,k*1.25));
 g.drawImage(cached('quay-sau-'+du+p.type,-170,-205,340,240,K,()=>quaySau(p)),p.x-170,p.y-205,340,240);
 tuong({n:p.n},p.x,p.y-38,.72,t);
 g.drawImage(cached('quay-truoc-'+du+p.type,-170,-205,340,240,K,()=>quayTruoc(p)),p.x-170,p.y-205,340,240);g.restore();
}
let currentObjects=[];
const oldVillage=village;village=t=>{
 if(!isInterior())return oldVillage(t);
 // Nền tối phía ngoài khung của từng tòa nhà, không để lộ cảnh của map khác.
 R(-3000,-3000,7200,6900,'#32251f');
 const k=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.5);
 g.drawImage(cached('interior-'+place+'-'+k,0,0,WIDTH,HEIGHT,k,place=='ngo-mon'?palaceBg:marketBg),0,0,WIDTH,HEIGHT);
 for(let a=150;a<=1050;a+=150)lantern(a,220,t);
 currentObjects=place=='ngo-mon'?palaceObjects(t):shops.map(p=>[p.y+23,()=>marketStall(p,t,k)]);
 currentObjects.sort((a,b)=>a[0]-b[0]);currentObjects.forEach(([y,d])=>{if(y<=Y)d()});
};
const oldFront=front;front=t=>{if(!isInterior())return oldFront(t);currentObjects.forEach(([y,d])=>{if(y>Y)d()})};
const oldBlocked=blocked;blocked=(a,b)=>{
 if(!isInterior())return oldBlocked(a,b);
 if(a<55||a>WIDTH-55)return true;
 if(place=='ben-thanh')return shops.some(p=>Math.abs(a-p.x)<158&&b>p.y-65&&b<p.y+30);
 return pillars.some(([px,py])=>Math.abs(a-px)<35&&Math.abs(b-py)<19)
  ||benches.some(([px,py])=>Math.abs(a-px)<66&&Math.abs(b-py)<20)
  ||(Math.abs(a-600)<88&&b>250&&b<324)
  ||[[155,510],[1045,510],[360,750],[840,750]].some(([px,py])=>Math.hypot(a-px,b-py)<35)
  ||palace.some(p=>Math.hypot(a-p.x,b-p.y)<26);
};
function enterMap(id){go(id);room=null;x=EXIT[0];Y=780;face='u';fx=[]}
function leaveMap(){const p=MAPS[place];go('city');[x,Y]=p.city;face='d';fx=[]}
const oldSpot=spot;spot=()=>{
 if(isInterior()){
  if(near(...EXIT,80))return['Ra ngoài',()=>next=leaveMap];
  const list=place=='ngo-mon'?palace:shops;
  const p=list.find(p=>place==='ben-thanh'?(Math.abs(x-p.x)<176&&Y>=p.y+30&&Y<=p.y+105)||near(p.x,p.y+52,90):near(p.x,p.y,100));
  if(p)return[place==='ben-thanh'?'Mua '+p.name.toLocaleLowerCase('vi'):p.action,()=>place==='ben-thanh'&&window.duOpenShop?window.duOpenShop(p):talkBox(p.name,p.msg)];
  return['Đi dạo',()=>{}];
 }
 if(place=='city'&&!room)for(const [id,p] of Object.entries(MAPS)){
  if(near(...p.city,76))return[p.label,()=>next=()=>enterMap(id)];
 }
 return oldSpot();
};
const oldItems=items;items=(t,k)=>{
 const all=oldItems(t,k);
 for(const [id,p] of Object.entries(MAPS))all.push({x:p.city[0],y:p.city[1]-2,d:()=>{
  const [a,b]=p.city;box(a-102,b-22,204,28,8,'#fff0d9');T(p.label,a,b-3,15,'#8c1420');P([[a-8,b+7],[a+8,b+7],[a,b+16]],'#fff0d9');
 }});
 return all.sort((a,b)=>(a.y==1290?-1:a.y)-(b.y==1290?-1:b.y));
};
})();
