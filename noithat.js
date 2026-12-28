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
 {x:260,y:360,n:0,name:'Bánh & mứt',action:'Xem bánh mứt',msg:'Mứt dừa, mứt gừng và bánh truyền thống đây! Ngày Tết nhà nào cũng muốn có một khay mứt đãi khách.',type:0,color:'#b62735'},
 {x:940,y:360,n:6,name:'Trái cây',action:'Xem trái cây',msg:'Cam, quýt, xoài, mãng cầu đủ màu! Bạn dạo chợ chọn một mâm trái cây đón xuân nhé.',type:1,color:'#34734c'},
 {x:260,y:550,n:2,name:'Vải & áo dài',action:'Xem áo dài',msg:'Vải hoa, áo dài đỏ và lụa mềm đủ màu, mặc đi du xuân rất đẹp.',type:2,color:'#26637a'},
 {x:940,y:550,n:1,name:'Quà lưu niệm',action:'Xem quà lưu niệm',msg:'Có nón lá, quạt tay và những món quà nhỏ để nhớ về Sài Gòn.',type:3,color:'#ba7721'},
 {x:260,y:740,n:11,name:'Hoa Tết',action:'Xem hoa Tết',msg:'Mai vàng, cúc và đào khoe sắc. Chúc bạn năm mới rực rỡ như hoa!',type:4,color:'#a43b73'},
 {x:940,y:740,n:9,name:'Ẩm thực',action:'Ghé quầy ẩm thực',msg:'Mời bạn ghé ngắm các món ngon Việt Nam. Chúc bạn một chuyến du xuân thật vui!',type:5,color:'#b64c29'}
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
function goods(type,a,b,i){
 if(type==0){box(a-15,b-12,30,20,3,['#b94549','#628e43','#e8a756'][i%3]);R(a-2,b-12,4,20,'#ffe3ab');}
 else if(type==1){for(let j=0;j<4;j++)C(a+(j%2)*12-6,b-(j>>1)*9,8,['#eeb316','#81a43a','#ec812c'][i%3]);}
 else if(type==2){box(a-15,b-12,30,20,3,['#c53c4e','#3b779d','#e2a53c','#895b9a'][i%4]);L([[a-10,b-7],[a+10,b+2]],2,'#fff9');}
 else if(type==3){P([[a-17,b+7],[a,b-18],[a+17,b+7]],'#edcf8b');L([[a-16,b+7],[a+16,b+7]],2,'#a47537');}
 else if(type==4){box(a-9,b,18,10,3,'#9e4d38');L([[a,b],[a,b-20]],3,'#4e853a');for(let j=0;j<5;j++)C(a+Math.cos(j*1.26)*6,b-20+Math.sin(j*1.26)*6,5,i%2?'#ff9bb8':'#ffd94d');}
 else{E(a,b,15,10,'#f6f0db');E(a,b,11,7,'#b87536');for(let j=0;j<3;j++)L([[a-7,b-j*3],[a+7,b+4-j*3]],2,'#f9dfa3');}
}
function marketStall(p,t){
 const a=p.x,b=p.y;
 E(a,b+20,156,9,'#0003');box(a-148,b-55,296,78,7,G(0,b-55,0,b+23,'#a87a4b','#704729'));
 box(a-144,b-59,288,24,5,G(0,b-59,0,b-35,'#edc48a','#bc854f'));tuong({n:p.n},a,b-52,.68,t);
 for(let i=0;i<7;i++)goods(p.type,a-115+i*38,b-52,i);
 for(let i=0;i<9;i++)box(a-140+i*31,b-30,27,47,3,'#af7d4c');
 for(let d of [-143,138])R(a+d,b-181,6,128,'#72513a');
 box(a-154,b-184,308,27,7,p.color);for(let i=0;i<12;i++)P([[a-150+i*25,b-158],[a-125+i*25,b-158],[a-125+i*25,b-150],[a-138+i*25,b-144],[a-150+i*25,b-150]],i%2?'#fff1d2':p.color);
 T(p.name,a,b-165,18,'#fff3d0');for(const d of [-1,1]){C(a+d*135,b-172,3,'#ffe5a0');C(a+d*126,b-172,1.7,'#ffe5a0')}
}
let currentObjects=[];
const oldVillage=village;village=t=>{
 if(!isInterior())return oldVillage(t);
 // Nền tối phía ngoài khung của từng tòa nhà, không để lộ cảnh của map khác.
 R(-3000,-3000,7200,6900,'#32251f');
 const k=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.5);
 g.drawImage(cached('interior-'+place+'-'+k,0,0,WIDTH,HEIGHT,k,place=='ngo-mon'?palaceBg:marketBg),0,0,WIDTH,HEIGHT);
 for(let a=150;a<=1050;a+=150)lantern(a,220,t);
 currentObjects=place=='ngo-mon'?palaceObjects(t):shops.map(p=>[p.y+23,()=>marketStall(p,t)]);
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
