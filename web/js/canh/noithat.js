// Hai bản đồ khám phá mới, dùng hệ tọa độ và Canvas của game gốc.
// Minh họa cách điệu phục vụ trò chơi, không phải sơ đồ kiến trúc thực tế.
(()=>{
const WIDTH=1200,HEIGHT=900,EXIT=[600,825];
const MAPS={
 'ngo-mon':{name:'Ngọ Môn',city:[1200,305],label:'Vào Ngọ Môn'},
 'ben-thanh':{name:'Chợ Bến Thành',city:VUNG_DATA.landmarks['ben-thanh'].door,label:'Vào Chợ Bến Thành'}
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
const V=CANHVE;
const sign=(text,a,b,w=240)=>V.bienGo(text,a,b-8,w,42,19);
function column(a,b){V.dan('cotcung',-42,-150,84,164,()=>{V.bong(0,1,38,8);V.hop(-32,-17,64,18,8,'#cfc3d6',2.4);V.hop(-21,-134,42,120,10,V.DO,2.8);R(-13,-122,7,100,'#ffffff55');V.hop(-23,-104,46,8,4,V.VANG,1.8);V.hop(-23,-42,46,8,4,V.VANG,1.8);V.hop(-29,-142,58,17,8,V.VANG,2.4)},a,b)}
function vase(a,b,color){g.save();g.translate(a,b-322);tree(0,color,0);g.restore()}
function tileFloor(c1,c2){
 R(0,0,WIDTH,HEIGHT,V.toi(c1,.14));
 for(let j=0;j<16;j++)for(let i=0;i<20;i++){box(i*60+1.5,j*60+1.5,57,57,9,(i+j)%2?c2:c1);box(i*60+8,j*60+6,24,3,1.5,'#ffffff50')}
}
function exitSign(){V.bienGo('LỐI RA',600,828,190,56,25);V.hinh('M582 866H618L600 886Z',V.VANG,866,886,2)}
function palaceBg(){
 tileFloor('#f6c3a4','#ffd9bd');
 // Sân gạch, thảm đỏ ở giữa và tường gỗ son
 V.hop(56,212,1088,556,22,'#d98f6c',2.6);for(let b=0;b<15;b++)for(let a=0;a<20;a++){const q=66+a*54-(b%2)*22,u=Math.max(66,q),v=Math.min(1134,q+50);if(v-u>8){box(u,222+b*36,v-u,32,7,['#ffd2b0','#fbc7a2','#ffdcc0'][(a*2+b)%3]);box(u+6,226+b*36,(v-u)*.4,2.8,1.4,'#ffffff60')}}
 V.hop(516,232,168,556,12,V.DO,2.8);for(const a of[528,667])R(a,236,5,548,V.VANG);for(let b=300;b<760;b+=84){V.bau(600,b,42,19,V.VANG,2);V.bau(600,b,28,11.5,'#ff6a6a',1.6);V.hoa(600,b,5,'#ffe9b0','#ff8a3d',0)}
 R(0,0,WIDTH,224,G(0,0,0,224,'#e0606a','#f58a7a'));V.hop(-20,206,WIDTH+40,20,6,V.VANG,2.4);
 for(let a=65;a<WIDTH-60;a+=176){V.hop(a,85,122,114,12,'#c9714a',2.4);V.hop(a+9,95,104,95,8,'#ffe6a8',1.8);for(let i=1;i<5;i++)L([[a+9+i*20.8,97],[a+9+i*20.8,188]],3.4,'#e0955f');for(let b=118;b<186;b+=23)L([[a+11,b],[a+111,b]],3.4,'#e0955f')}
 roof(22,76,1156,55,'#e6b53f');
 V.bienGo('NGỌ MÔN · HOÀNG THÀNH HUẾ',600,128,458,62,24);
 T('Khu tham quan cung đình',600,197,19,'#fff2c9');
 [70,1120].forEach(a=>{V.hop(a,226,11,536,5,V.DO,2);for(let b=240;b<750;b+=60)V.hop(a-9,b,29,22,7,V.VANG,1.8)});
 T('NGỌ MÔN',600,764,19,'#ffe4a1');exitSign();
}
function displayCase(a,b){V.dan('tukinh',-92,-140,184,152,()=>{V.bong(0,1,88,9);V.hop(-82,-72,164,72,12,V.GO,2.6);V.bienGo('MÔ HÌNH CUNG ĐÌNH',0,-34,148,30,12);for(let i=0;i<3;i++){const x=-46+i*46;V.hop(x-15,-94,30,21,4,'#ffe0a0',1.6);roof(x-13,-93,26,16,'#ea7350');V.bau(x,-113,3,3,V.VANG,1.2)}
 const p=new Path2D();p.roundRect(-76,-132,152,62,10);g.fillStyle='#bfeaff66';g.fill(p);g.strokeStyle=V.vien('#7fc4e0');g.lineWidth=2.2;g.stroke(p);P([[-60,-72],[-40,-130],[-28,-130],[-48,-72]],'#ffffff60')},a,b)}
function palaceObjects(t){
 const all=pillars.map(([a,b])=>[b,()=>column(a,b)]);
 [[155,510,'#ffd60a'],[1045,510,'#ff7fae'],[360,750,'#ff7fae'],[840,750,'#ffd60a']].forEach(([a,b,c])=>all.push([b,()=>vase(a,b,c)]));
 benches.forEach(([a,b])=>all.push([b,()=>{V.dan('ghebang',-66,-36,132,44,()=>{V.bong(0,1,62,6);for(const d of[-52,40])V.hop(d,-13,12,14,4,'#b9653f',2);V.hop(-61,-30,122,20,9,'#e8905f',2.4);V.loang(-50,-26,60,4)},a,b)}]));
 all.push([315,()=>displayCase(600,315)]);
 palace.forEach(p=>all.push([p.y,()=>{who(p.x,p.y,p.n,t);T(p.name,p.x,p.y-143,15,'#ffe5a0');C(p.x,p.y-166,9,'#a52d23');T('!',p.x,p.y-161,12,'#fff') }]));
 return all;
}
function marketBg(){
 tileFloor('#ffe0b0','#fff0cf');
 R(0,0,WIDTH,226,G(0,0,0,226,'#ffd9a0','#fff0c8'));V.hop(-20,206,WIDTH+40,20,6,'#e8a06a',2.4);
 for(let a=0;a<WIDTH;a+=200)V.que([[a,10],[a+100,66],[a+200,10]],5,'#e8a06a');
 for(let a=50;a<WIDTH;a+=140){V.hinh(`M${a} 190V${130}A45 40 0 0 1 ${a+90} 130V190Z`,V.GO,88,190,2.4);const p=new Path2D(`M${a+8} 183V130A37 33 0 0 1 ${a+82} 130V183Z`);g.fillStyle=G(0,96,0,184,'#8fd8fa','#f0fbff');g.fill(p);L([[a+45,98],[a+45,182]],4,V.GO);L([[a+9,142],[a+81,142]],4,V.GO)}
 V.bienGo('CHỢ BẾN THÀNH',600,103,452,64,34);
T('Chợ xuân Sài Gòn',600,191,21,'#763727');
 V.loiGach(480,228,240,556,1);
 T('CHỢ BẾN THÀNH',600,772,18,'#fff');exitSign();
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
 if(ANHDUNG.coVat('quay-sau-'+p.type,'ben-thanh'))return quayDep(p,t,k);
 g.save();g.globalAlpha=p.mo;HANGCHO.nap();const du=HANGCHO.du()?'':'cho-',K=Math.max(1.5,Math.min(3,k*1.25));
 g.drawImage(cached('quay-sau-'+du+p.type,-170,-205,340,240,K,()=>quaySau(p)),p.x-170,p.y-205,340,240);
 tuong({n:p.n},p.x,p.y-38,.72,t);
 g.drawImage(cached('quay-truoc-'+du+p.type,-170,-205,340,240,K,()=>quayTruoc(p)),p.x-170,p.y-205,340,240);g.restore();
}
// Quầy gỗ dựng sẵn; hàng bày trên kệ và mặt quầy vẫn là món đang bán
function quayDep(p,t,k){const A=ANHDUNG,i=p.type,K='ben-thanh',hang=HANGCHO.theoQuay(i),khay=hang.length>12?hang.slice(12).concat(hang):hang,X9=p.x,Y9=p.y;
 g.save();g.globalAlpha=p.mo;HANGCHO.nap();const du=HANGCHO.du()?'':'cho-',KK=Math.max(1.5,Math.min(3,k*1.25)),lop=(ten,ve)=>g.drawImage(cached('hang-'+ten+'-'+du+i,-170,-205,340,240,KK,ve),X9-170,Y9-205,340,240);
 A.ve('quay-sau-'+i,X9,Y9,1,K);lop('ke',()=>hang.slice(0,6).forEach((id,j)=>HANGCHO.dat(id,KE[j],-79,40)));
 tuong({n:p.n},X9,Y9-34,.72,t);
 A.ve('quay-truoc-'+i,X9,Y9,1,K);lop('mat',()=>{hang.slice(6,12).forEach((id,j)=>HANGCHO.dat(id,KE[j],-42,42));for(let q=0;q<4;q++){const u=-108+q*72;for(let j=0;j<4;j++)HANGCHO.dat(khay[(q+(hang.length>15?j%2*4:0))%khay.length],u-21+j*14,-10-(j%2)*3,28);box(u-12,-7,24,11,2,'#f6ecd4');R(u-8,-4,16,1.8,p.color);R(u-6,0,12,1.6,'#c9a27a')}});
 A.ve('quay-mai-'+i,X9,Y9,1,K);g.restore()}
let currentObjects=[];
const oldVillage=village;village=t=>{
 if(!isInterior())return oldVillage(t);
 // Nền tối phía ngoài khung của từng tòa nhà, không để lộ cảnh của map khác.
 R(-3000,-3000,7200,6900,'#32251f');
 const k=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.5);
 if(!ANHDUNG.nen(place)){g.drawImage(cached('interior-'+place+'-'+k,0,0,WIDTH,HEIGHT,k,place=='ngo-mon'?palaceBg:marketBg),0,0,WIDTH,HEIGHT);
 for(let a=150;a<=1050;a+=150)lantern(a,220,t)}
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
function leaveMap(){const l=VUNG_DATA.landmarks[place];go(l.city);[x,Y]=l.door;face='d';fx=[]}
const oldSpot=spot;spot=()=>{
 if(isInterior()){
  if(near(...EXIT,80))return['Ra ngoài',()=>next=leaveMap];
  const list=place=='ngo-mon'?palace:shops;
  const p=list.find(p=>place==='ben-thanh'?(Math.abs(x-p.x)<176&&Y>=p.y+30&&Y<=p.y+105)||near(p.x,p.y+52,90):near(p.x,p.y,100));
  if(p)return[place==='ben-thanh'?'Mua '+p.name.toLocaleLowerCase('vi'):p.action,()=>place==='ben-thanh'&&window.duOpenShop?window.duOpenShop(p):talkBox(p.name,p.msg)];
  return['Đi dạo',()=>{}];
 }
 if(place=='city'&&!room)for(const [id,p] of Object.entries(MAPS)){
  if(id==='ngo-mon')continue;
  if(near(...p.city,76))return[p.label,()=>next=()=>enterMap(id)];
 }
 return oldSpot();
};
})();
