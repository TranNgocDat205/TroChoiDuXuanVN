// Bốn thành phố và nội thất mới. Dùng nét vẽ, camera, nhân vật và tương tác gốc.
globalThis.VUNGMIEN=(()=>{
 const D=VUNG_DATA,V=CANHVE,{W,H,IW,IH,cities,landmarks}=D;
 const own=D.own,city=p=>own(cities,p),land=p=>own(landmarks,p),region=p=>city(p)&&p!=='city',newInside=p=>land(p)&&!['ben-thanh','ngo-mon'].includes(p);
 const places=p=>Object.entries(landmarks).filter(([,l])=>l.city===p);
 const near=(a,r=88)=>Math.hypot(x-a[0],Y-a[1])<=r;
 // Chỉ dùng bảng màu và nét chibi của CANHVE. Tất cả hình kiến trúc được cache.
 const roof=(a,b,w,h,c)=>V.chung.roof(a,b,w,h,c);
 const wall=(a,b,w,h,c)=>{V.hop(a,b,w,h,10,c,2.5);R(a+3,b+h-14,w-6,11,V.toi(c,.15))};
 const steps=(a,b,w)=>{V.hop(a-w/2-9,b-6,w+18,13,5,'#c8b8ac',2);V.hop(a-w/2,b-15,w,13,5,'#e7dbcc',2)};
 const sign=(label,a,b,w=218)=>V.bienGo(label,a,b,w,34,label.length>25?14:18,'#a74432');
 function kienTruc(id,a,b){
  const l=landmarks[id];if(!l)return;g.save();g.translate(a,b);
  if(l.kind==='ngo'){g.translate(0,-322);V.chung.hue();g.restore();return}
  if(l.kind==='market'){g.translate(0,-322);V.chung.market();g.restore();return}
  V.bong(0,2,195,12);
  switch(l.kind){
   case 'post': // façade vàng, ô cửa vòm lớn và đồng hồ.
    wall(-196,-165,392,162,'#ffe0a0');wall(-74,-215,148,212,'#ffe9b8');for(const x of[-180,-130,92,142]){V.cuaVom(x,-146,39,83,'#b4d2c6');V.cot(x-8,-152,6,145,'#e8c5a0');V.hop(x-3,-152,45,6,3,'#fff0cf',1.5)}V.hop(-187,-51,374,8,3,'#eccd9a',1.6);
    V.hinh('M-91 -169L0 -238L91 -169Z','#f4bf78',-238,-169,2.8);
    V.bau(0,-184,25,25,'#fff4d7',2);L([[0,-200],[0,-184],[10,-179]],2,'#714a36');
    V.cuaVom(-36,-119,72,116,'#9a6548');for(const q of[-73,73])V.cot(q-4,-149,8,145,'#f5e0bc');steps(0,0,116);
    break;
   case 'dinh':
    wall(-184,-182,368,178,'#e6e9d8');wall(-202,-127,404,19,'#f8f2d8');wall(-194,-195,388,19,'#f8f2d8');for(let j=0;j<2;j++)for(let i=0;i<12;i++)V.hop(-176+i*31,-172+j*57,20,50,3,'#91aba2',1.5);
    for(const q of[-186,186])V.cot(q-5,-177,10,173,'#eef0db');wall(-63,-76,126,72,'#f4e5cc');V.cuaVom(-38,-61,76,59,'#816d52');V.que([[0,-195],[0,-244]],3,'#a88e75');R(1,-243,48,29,'#d83d47');T('★',25,-223,17,'#ffee80');steps(0,0,128);break;
   case 'theatre':
    wall(-196,-153,392,150,'#f6e8cb');wall(-125,-201,250,141,'#fff1d8');
    V.hinh('M-142 -193L0 -255L142 -193Z','#e6c7a0',-255,-193,2.8);
    V.bau(0,-213,15,15,'#ecd4a9',2);V.hoa(0,-213,7,'#b79570','#f0d6ac',0);for(const q of[-160,-102,102,160]){V.cot(q-5,-161,10,156,'#fdf2d9');V.cuaVom(q-18,-115,36,87,'#b39478')}
    V.hop(-64,-160,128,157,9,'#e2c7a0',2);V.cuaVom(-34,-120,68,117,'#9d6449');for(const q of[-58,58])V.cot(q-5,-158,10,153,'#fff0cf');
    V.hop(-149,-180,298,14,4,'#fcf0d4',2);steps(0,0,152);break;
   case 'pagoda':
    for(let i=0;i<7;i++){const w=160-i*17,y=-12-i*34;wall(-w/2,y-32,w,31,'#e2ae87');roof(-w/2-2,y-30,w+4,17,'#b75c45');V.cuaVom(-9,y-25,18,24,'#946047')}
    V.que([[0,-247],[0,-267]],3,'#a47b43');V.bau(0,-269,5,6,V.VANG,1);
    for(const q of[-126,126]){wall(q-48,-68,96,66,'#f5d5a2');roof(q-49,-65,98,29,'#c77351')}
    steps(0,0,130);break;
   case 'bridge':
    V.bau(0,-7,190,36,'#75bfcd',2);V.hinh('M-188 -6Q-112 -52 0 -51Q110 -52 188 -6Z','#ddbf9e',-52,-6,2.5);
    for(const q of[-122,0,122])V.hinh(`M${q-28} -3V-14A28 18 0 0 1 ${q+28} -14V-3Z`,'#69b5c0',-35,-3,2);wall(-155,-144,310,93,'#deaf7b');for(const q of[-125,-66,66,125])V.cot(q-4,-137,8,83,'#a95f43');
    roof(-157,-142,314,52,'#ad624b');V.cuaVom(-32,-122,64,70,'#88624d');for(const q of[-119,81])V.cuaSo(q,-116,38,43,0);V.den(-111,-91,1);V.den(111,-91,1);
    break;
   case 'oldhouse':
    wall(-170,-180,340,175,'#e8b165');roof(-174,-175,348,48,'#ae6049');for(const q of[-143,-62,27,108])V.cuaSo(q,-153,35,54,0);
    for(const q of[-146,-66,66,146])V.cot(q-4,-83,8,79,'#8e5940');V.cuaVom(-37,-98,74,96,'#80503b');roof(-176,-86,352,39,'#bd6d4d');for(const q of[-116,-59,59,116])V.den(q,-61,.85);steps(0,0,114);break;
   case 'scholar':
    wall(-185,-114,370,111,'#e9bd93');for(const q of[-156,-91,91,156])V.cot(q-6,-142,12,138,'#b65143');roof(-188,-108,376,43,'#bd644c');
    wall(-76,-193,152,91,'#c66950');V.bau(0,-151,30,30,'#fce0aa',3);L([[-20,-151],[20,-151]],3,'#a4543a');roof(-82,-192,164,41,'#ac5846');V.cuaVom(-29,-90,58,88,'#85503d');steps(0,0,118);break;
   case 'lake':
    V.bau(0,-44,124,23,'#cab99a',2);wall(-88,-157,176,108,'#f5d3a3');roof(-91,-152,182,45,'#a85e45');V.cuaVom(-26,-108,52,59,'#965840');
    V.hinh('M-64 -52Q0 -76 64 -52L87 -1H-87Z','#c6a785',-65,0,2);
    for(const q of[-1,1]){L([[q*64,-52],[q*72,-24],[q*87,-1]],6,'#c74843');for(let i=0;i<4;i++)V.cot(q*(64+i*7)-2,-51+i*15,5,26,'#d7574d')}steps(0,0,130);break;
   case 'gate':
    wall(-185,-166,370,162,'#d6b38d');for(let i=0;i<9;i++)V.hop(-177+i*42,-188,31,28,3,'#ca9b76',1.6);
    for(const q of[-108,108])V.cuaVom(q-24,-83,48,80,'#9f725c');V.cuaVom(-40,-122,80,119,'#896650');wall(-75,-206,150,43,'#efcc9a');roof(-79,-202,158,32,'#b4634b');steps(0,0,118);break;
   default: // điện, hội quán: cột gỗ son và mái ngói.
    wall(-185,-140,370,137,l.kind==='hall'?'#e5b676':'#f1d4aa');for(const q of[-158,-91,91,158]){V.cot(q-7,-151,14,148,V.DO);V.den(q,-119,.7)}
    for(const q of[-118,76])V.cuaSo(q,-104,42,53,0);V.cuaVom(-37,-118,74,114,'#a45c40');
    roof(-193,-140,386,54,l.kind==='hall'?'#4d9a83':'#ce8851');roof(-100,-191,200,37,'#c06a45');steps(0,0,128);
  }
  sign(l.name,0,22,Math.min(360,Math.max(180,l.name.length*12)));g.restore()
 }
 const treeP=(a,b,c,z=.85)=>{g.save();g.translate(a,b);g.scale(z,z);g.translate(0,-322);V.chung.veCay(0,c,0);g.restore()};
 const bench=(a,b)=>{V.hop(a-44,b-33,88,12,5,'#b77a51',2);V.hop(a-47,b-18,94,17,5,'#e5a96d',2);for(const q of[-35,35])V.cot(a+q-3,b-8,6,14,'#9c6450')};
 const planters=(a,b,c)=>{V.chau(a,b,32,23,'#e48b65');V.tan([[a-14,b-34,15],[a+14,b-34,15],[a,b-48,18]],'#69b763',1.8);for(const q of[-17,0,17])V.hoa(a+q,b-36-(q===0?15:0),6,c)};
 // Cache nền riêng theo map, không dùng biến canvas global của cache cũ.
 const backgrounds=new Map();
 function background(id,w,h,draw){let c=backgrounds.get(id);if(c){backgrounds.delete(id);backgrounds.set(id,c)}else{if(backgrounds.size>=7)backgrounds.delete(backgrounds.keys().next().value);c=document.createElement('canvas');c.width=w;c.height=h;const old=g;g=c.getContext('2d');try{draw()}finally{g=old}backgrounds.set(id,c)}g.drawImage(c,0,0,w,h)}
 // Thành phố: quy hoạch theo từng lô. Không trộn lại HOUSE/cây/đèn của cảnh GitHub cũ.
 const homes={
  city:HOUSE.map(([name,x,y,color])=>({name,x,y,color})),
  hue:[[130,625],[355,655],[585,625],[1020,655],[1250,625],[1470,655],[1090,1010],[1410,1010]].map(([x,y],i)=>({name:['An','Phúc','Thọ','Vạn','Xuân','Lộc','Bình','Tâm'][i],x,y,color:['#e9d8af','#f0c5a5','#e5cdb9'][i%3]})),
  'hoi-an':[[135,650],[330,650],[525,650],[1060,650],[1255,650],[1450,650],[125,1110],[590,1110]].map(([x,y],i)=>({name:['An','Khang','Hòa','Phúc','Thuận','Lộc','Bình','Xuân'][i],x,y,color:['#eac06c','#ffda86','#e9ad65'][i%3]})),
  'ha-noi':[[130,650],[355,675],[585,650],[1020,675],[1250,650],[1470,675],[140,1050],[365,1050],[590,1050]].map(([x,y],i)=>({name:['Đào','Lộc','Thọ','Phúc','An','Khánh','Hòa','Bình','Tâm'][i],x,y,color:['#f5d7ac','#dfc8bf','#d3e0cd'][i%3]}))
 };
 const pond={hue:[1235,825,218,60],'hoi-an':[355,925,190,73],'ha-noi':[1240,906,249,150]};
 const gateFoot=id=>[cities[id].gate[0],cities[id].gate[1]-48];
 const decor={
  city:{trees:[[75,360],[610,300],[990,310],[1525,365],[80,805],[1525,805],[78,1195],[1520,1190]],beds:[[150,420],[460,420],[1120,420],[1400,420],[145,1135],[470,1145]],benches:[[665,810],[930,810],[1100,1140]],lanterns:[[240,702],[470,702],[685,702],[995,702],[1285,702],[1540,702]]},
  hue:{trees:[[76,365],[642,345],[960,350],[1525,365],[78,825],[650,1010],[955,1075],[1525,1090]],beds:[[150,435],[565,435],[1040,435],[1430,435],[130,1120],[570,1120]],benches:[[670,840],[930,840],[1080,920]],lanterns:[[230,705],[460,705],[680,705],[915,705],[1135,705],[1365,705]]},
  'hoi-an':{trees:[[75,360],[635,350],[955,350],[1525,360],[70,850],[640,850],[955,1100],[1530,1100]],beds:[[145,435],[560,435],[1030,435],[1435,435],[190,1155],[535,1155]],benches:[[670,850],[930,850],[380,1050]],lanterns:[[225,705],[420,705],[625,705],[955,705],[1155,705],[1350,705]]},
  'ha-noi':{trees:[[75,370],[638,350],[955,350],[1525,370],[70,830],[650,865],[950,1150],[1530,1100]],beds:[[145,435],[560,435],[1030,435],[1435,435],[125,1130],[555,1130]],benches:[[670,845],[930,845],[1200,715]],lanterns:[[235,705],[460,705],[685,705],[915,705],[1135,705],[1360,705]]}
 };
 function patio(a,b,w,h,color){V.hop(a,b,w,h,16,color,1.8);for(let j=0;j<h-15;j+=36)for(let i=0;i<w-15;i+=56)box(a+8+i,b+8+j,Math.min(49,w-i-16),Math.min(28,h-j-15),4,(i+j)%3?'#ffffff16':'#a06e4720')}
 function garden(a,b,w,h,flower){V.hop(a,b,w,h,14,'#9bc66e',1.5);for(let i=0;i<Math.floor(w/15);i++){const xx=a+10+i*15,yy=b+h/2+Math.sin(i*2)*5;V.hoa(xx,yy,4.8,flower)}}
 function water(p,id){const [a,b,rx,ry]=p;V.bau(a,b,rx+12,ry+10,'#c0a987',2);V.bau(a,b,rx,ry,'#68b8b8',2);V.bau(a,b-4,rx-8,ry-8,'#91d1ce',0);
  for(let i=0;i<30;i++){const xx=a+(rnd(i+41)-.5)*rx*1.65,yy=b+(rnd(i+3)-.5)*ry*1.5;E(xx,yy,8+rnd(i)*10,1.7,'#e6f8e5a0')}
  if(id==='hue')for(let i=0;i<9;i++){let xx=a-170+i*42,yy=b+Math.sin(i*2)*25;E(xx,yy,10,5,'#69ad72');V.hoa(xx,yy-5,5,'#fba3c8')}
  if(id==='hoi-an'){V.dan('hoian-thuyen',-67,-24,134,39,V.thuyen,a-70,b+4);V.dan('hoian-thuyen',-67,-24,134,39,V.thuyen,a+73,b-7)}
  if(id==='ha-noi'){const tx=a-124,ty=b-72;V.hop(tx-25,ty-45,50,56,4,'#e3cba0',2);roof(tx-30,ty-40,60,18,'#aa825c');V.cuaVom(tx-9,ty-28,18,37,'#8c7057')}
 }
 function outsideGround(id){
  const c=cities[id],cols=id==='hue'?['#d9c9a0','#ead5b6']:id==='hoi-an'?['#e8c690','#e8d3a1']:id==='ha-noi'?['#d2d0a5','#e7d6ba']:['#c5d6a1','#f4d9ae'];
  R(0,0,W,H,G(0,0,0,H,'#b9dd99','#91c873'));V.thamCo(0,0,W,H,100,13);
  // Lô công trình trên, khu dân cư giữa, khu văn hóa dưới. Chừa trục 160px, hè rộng 98px.
  for(const [,l] of places(id)){const [a,b]=l.at;patio(a-275,b-286,550,380,cols[1]);V.hop(a-249,b-18,498,24,8,'#e5cda7',1.6);garden(a-246,b+65,130,22,c.flower);garden(a+116,b+65,130,22,c.flower)}
  for(const h of homes[id]){
   patio(h.x-93,h.y-152,186,195,id==='hoi-an'?'#efca91':cols[1]);V.hop(h.x-82,h.y+5,164,25,7,'#e3c49b',1.4);
   if(id==='hue'){V.hop(h.x-88,h.y-146,176,15,7,'#a5c67e',1.5);for(const q of[-78,78]){V.hop(h.x+q-7,h.y-132,14,120,5,'#a8c37b',1.3)}}
   if(id==='hoi-an'){R(h.x-91,h.y+28,182,4,'#b28d5c');for(const q of[-74,74])V.hoa(h.x+q,h.y+25,5,'#f8cd61')}
   if(id==='ha-noi'){V.hop(h.x-86,h.y+16,172,10,4,'#bcb7a4',1.3)}
  }
  const path=[[721,0,158,H],[0,705,W,100],[0,407,W,75],[0,1138,W,83]];
  if(id==='city'){V.duongGach(path);V.hop(680,690,240,143,24,'#efc6a0',2);V.duongDa([[700,710,200,100]]);garden(942,855,120,28,c.flower)}
  if(id==='hue'){V.duongGach(path.concat([[170,850,380,84],[970,1080,470,58]]));V.hop(665,688,270,151,24,'#d9b58f',2);V.duongDa([[687,707,226,112]])}
  if(id==='hoi-an'){V.duongDa(path.concat([[70,845,580,55],[80,1005,575,55],[1000,850,500,70]]));V.hop(674,690,252,150,18,'#e5b579',2);V.duongGach([[691,709,218,110]])}
  if(id==='ha-noi'){V.duongGach(path.concat([[55,845,604,65],[65,949,610,57]]));V.hop(674,690,252,150,18,'#e4c9a0',2);V.duongDa([[692,706,219,114]])}
  if(pond[id])water(pond[id],id);
  for(const [a,b] of decor[id].beds)if(b>800&&b<1130)garden(a-42,b-10,84,20,c.flower);
  // Chỉ một bảng tên cho mỗi khu, đặt ngay trên nền, không treo ngang mặt tiền.
  T(id==='city'?'KHU PHỐ TẾT':id==='hue'?'PHỐ NHÀ VƯỜN':id==='hoi-an'?'PHỐ ĐÈN LỒNG':'PHỐ CỔ',800,695,18,'#976b46');
  const [gx,gy]=gateFoot(id);V.hop(gx-102,gy-75,204,125,16,'#d6c4ac',2);
 }
 globalThis.ground=()=>outsideGround('city');objs={};
 function actor(a,b,n,t,label,marked=false,z=.7){
  tuong({n},a,b,z,t,x<a?-1:1);
  if(marked){V.bau(a,b-126,11,11,'#fff0c8',1.6);T('!',a,b-121,16,'#a73732')}
  if(label){const w=Math.min(176,Math.max(96,label.length*7+18));box(a-w/2,b+7,w,22,8,'#fff5ddeb');T(label,a,b+22,11,'#75422f')}
 }
 function plaque(a,b,label){V.bong(a,b,36,8);V.hop(a-25,b-53,50,50,8,'#a97b56',2);V.hop(a-51,b-76,102,40,9,'#fff3dc',2);T(label,a,b-52,13,'#a74432')}
 function homeArt(id,h){
  g.save();g.translate(h.x,h.y);
  if(id==='city'||id==='hue'){g.scale(.74,.74);g.translate(-95,-320);V.chung.house(0,h.color,h.name,id==='hue'?'#b56e58':'#d57958');g.restore();return}
  const col=h.color;V.bong(0,2,81,8);wall(-71,-136,142,134,col);
  if(id==='ha-noi'){wall(-65,-185,130,53,col);V.hop(-75,-142,150,13,4,'#c8b8a4',2);for(const q of[-42,22]){V.cuaSo(q,-171,29,30,0);V.cuaSo(q,-115,29,39,0)}roof(-70,-181,140,27,'#b36e5b')}
  else{roof(-74,-135,148,38,'#ae654d');for(const q of[-56,22]){V.cuaSo(q,-111,35,44,0);for(let i=0;i<4;i++)R(q+5,-105+i*7,24,2,'#875b48')}}
  V.cuaVom(-25,-63,50,61,'#956144');V.den(-66,-69,.75);V.den(66,-69,.75);V.quat(-52,0,.8);V.quat(52,0,.8);sign(h.name,0,-61,80);g.restore()
 }
 function gateArt(id){const [a,b]=gateFoot(id);g.save();g.translate(a,b);wall(-93,-85,186,82,'#efcf9e');V.cuaVom(-32,-66,64,64,'#997a62');for(const q of[-77,45])V.cuaSo(q,-49,32,32,0);V.hop(-100,-88,200,12,4,id==='city'?'#488d83':'#b66d4d',2);roof(-96,-84,192,33,id==='city'?'#488d83':'#b66d4d');sign(cities[id].stationName,0,-73,198);g.restore()}
 // Khi nhân vật đi ở phía sau mặt tiền, làm mờ riêng công trình che chân; không làm mờ cả cảnh.
 function occlusion(px,py,w,h,draw){const hide=!room&&Math.abs(x-px)<w&&Y<py-10&&Y>py-h;g.save();if(hide)g.globalAlpha=.55;try{draw()}finally{g.restore()}}
 function outdoorObjects(id,t){
  const c=cities[id],a=[],push=(x,y,d)=>a.push({x,y,d});
  for(const [key,l] of places(id)){const [px,py]=l.at;push(px,py,()=>occlusion(px,py,215,260,()=>V.dan('do-thi-'+key,-245,-325,490,372,()=>kienTruc(key,0,0),px,py)))}
  for(const h of homes[id])push(h.x,h.y,()=>occlusion(h.x,h.y,75,160,()=>V.dan('nha-pho-'+id+'-'+h.name,-100,-207,200,217,()=>homeArt(id,{...h,x:0,y:0}),h.x,h.y)));
  for(const [px,py] of decor[id].trees)push(px,py,()=>V.dan('vung-cay-'+id,-80,-170,160,184,()=>treeP(0,0,c.flower,.77),px,py));
  for(const [px,py] of decor[id].benches)push(px,py,()=>V.dan('vung-ghe',-55,-39,110,48,()=>bench(0,0),px,py));
  // Đèn gắn trên cột riêng ở mép vỉa hè, không giăng trước mặt tiền.
  for(const [px,py] of decor[id].lanterns)push(px,py,()=>{V.cot(px-3,py-88,6,88,'#966b49');L([[px,py-88],[px+22,py-88]],3,'#966b49');V.den(px+22,py-73,.8,id==='hoi-an'?['#d64d49','#efad37','#4ba79a'][Math.floor(px/200)%3]:'#d24b45')});
  const [hx,hy]=c.host;push(hx,hy,()=>actor(hx,hy,c.n,t,'Hướng dẫn viên',true));
  const old=D.legacy[id];if(old)push(...old.at,()=>actor(...old.at,old.i,t,id==='hoi-an'?'Thả hoa đăng':id==='ha-noi'?'Xin chữ':'Công chúa',!done.has(old.i)));
  const [gx,gy]=gateFoot(id);push(gx,gy,()=>V.dan('cong-ben-'+id,-115,-135,230,145,()=>{g.save();g.translate(-gx,-gy);gateArt(id);g.restore()},gx,gy));
  if(id==='city'){
   for(const i of[0,1,5,6]){const [px,py]=POS[i];push(px,py,()=>{if(i===5){g.save();g.translate(px+45,py);g.scale(.65,.65);g.translate(0,-322);lion(0,t,done.has(i)?Math.abs(Math.sin(t/300))*20:0);g.restore();actor(px-35,py,i,t,N[i].n,!done.has(i),.65)}else actor(px,py,i,t,N[i].n,!done.has(i),.7)})}
   OBJ.forEach(([px,py],i)=>push(px,py,()=>{g.save();g.translate(px,py);thing(i,t);g.restore()}));
   const [px,py]=TM;push(px,py,()=>{V.dan('cayxoai',-92,-212,184,222,V.cayXoai,px,py);mango.forEach(m=>{if(m.off<=0)V.xoai(px+m.a,py+m.b-320)})});
   push(dog.x,dog.y,()=>CHO.ve(t));push(hen.x,hen.y,()=>GA.vePho(t));
   for(const [a,b,txt,dir_] of[[80,760,'Hội xuân','l'],[910,1250,'Khu dân cư','d']])push(a,b,()=>V.veBang(txt,dir_,a,b,22,.75));
  }else{
   // Người dạo xuân đi dọc hè (không đi xuyên tòa nhà).
   for(let i=0;i<4;i++){const px=130+i*410+Math.sin(t/4000+i)*35,py=i%2?760:455;push(px,py,()=>tuong({n:(i+5)%12},px,py,.59,t,Math.cos(t/4000+i)<0?-1:1))}
  }
  return a
 }
 const rect=(a,b,x,y,w,h)=>Math.abs(a-x)<w&&b>y-h&&b<y+3;
 function outdoorBlocked(id,a,b){
  if(places(id).some(([,l])=>rect(a,b,...l.at,228,105)))return true;
  if(homes[id].some(h=>rect(a,b,h.x,h.y,72,74)))return true;
  if(rect(a,b,...gateFoot(id),92,65))return true;
  if(id==='city'&&(OBJ.some(([px,py],i)=>Math.hypot(a-px,b-py)<[28,21,27,26,12][i])||Math.hypot(a-TM[0],b-TM[1])<27))return true;
  const p=pond[id];if(p&&((a-p[0])/p[2])**2+((b-p[1])/p[3])**2<1)return true;
  return decor[id].trees.some(([px,py])=>Math.hypot(a-px,b-py)<20)||decor[id].benches.some(([px,py])=>rect(a,b,px,py,45,14))
 }
 const chanThanhPho=(a,b)=>outdoorBlocked('city',a,b);
 let objects=[];
 const oldVillage=village;village=t=>{
  if(region(place)){const id=place;R(-2000,-2000,6000,6000,'#a7cf88');background(id,W,H,()=>outsideGround(id));objects=outdoorObjects(id,t)}
  else if(D.own(D.stations,place)&&place!=='station'){terminal(place);objects=[];return}
  else if(newInside(place)){const id=place;R(-2000,-2000,6000,6000,'#65452e');background(id,IW,IH,()=>DIADANH.ground(id));objects=DIADANH.objects(id,t);if(id==='nha-hat')DIADANH.video()}
  else{objects=[];oldVillage(t);if(land(place)){const p=landmarks[place].target;plaque(...p,'Ghi dấu')}return}
  objects.sort((a,b)=>a.y-b.y).filter(o=>o.y<=Y).forEach(o=>o.d())
 };
 const oldFront=front;front=t=>{if(region(place)||newInside(place)){for(const o of objects)if(o.y>Y)o.d()}else oldFront(t)};
 const oldBlocked=blocked;blocked=(a,b)=>{
  if(region(place))return outdoorBlocked(place,a,b);
  if(newInside(place))return DIADANH.blocked(place,a,b);
  if(D.own(D.stations,place)){if(D.terminal.bays.some(([px,py])=>rect(a,b,px,py-33,110,80)))return true;
   if(place==='station'&&rect(a,b,165,607,108,75))return true}
  return oldBlocked(a,b)
 };
 items=(t,k)=>{const a=outdoorObjects('city',t);a.push({x,y:Y,d:()=>{g.save();g.translate(0,Y-322);person(x,'#d0142a',face==='s'?dir:1,walk,{me:1,face},t);g.restore()}});return a.sort((a,b)=>a.y-b.y)};
 // Bến xe: cùng hạ tầng, từng nhà ga và từng xe mang tên tuyến riêng. Giữ cổng đua xe của GitHub.
 const busColors={city:'#ce8a43',hue:'#9265a7','hoi-an':'#36a28f','ha-noi':'#4f85b1'};
 function drawBus(px,py,col,label){V.chung.newBus(px-106,py-26,col,label)}
 function terminalBg(id){const from=D.stations[id].city,c=cities[from];R(0,0,900,700,G(0,0,0,700,'#d9d9cf','#b4b7b3'));
  V.hop(22,20,856,235,16,'#f4dbb4',2);V.hop(22,20,856,50,14,busColors[from],2);T(c.stationName.toUpperCase(),450,54,28,'#fff6e1');
  for(const a of[55,690]){V.hop(a,92,155,113,8,'#e6b986',2);for(let i=0;i<3;i++)V.cuaSo(a+8+i*49,111,39,66,0);V.den(a+78,211,.8)}
  V.hop(289,83,322,150,12,'#e5c49b',2);V.hop(301,98,298,116,8,'#fff0d2',2);T('QUẦY VÉ',450,123,21,'#964d38');for(const a of[313,511]){V.hop(a,139,75,57,6,'#b3d8d7',2);for(let j=0;j<3;j++)R(a+7,149+j*10,60,2,'#fff2dc');V.hop(a+9,195,57,7,3,'#b18a62',1.5)}
  V.hop(315,208,270,51,10,'#bf8056',2);V.hop(305,202,290,14,5,'#efd09a',2);T('Mua vé tại đây',450,242,16,'#fff1d8');
  V.hop(12,272,876,35,7,'#d7c8b2',1.5);T('KHU ĐÓN KHÁCH',450,290,13,'#805c45');for(let a=22;a<890;a+=84)R(a,499,46,4,'#f8f1dc');for(const [i,[px,py]] of D.terminal.bays.entries()){V.hop(px-133,py-146,266,165,13,'#c7c6bb',1.7);R(px-124,py-143,5,151,'#fcf1cd');R(px+119,py-143,5,151,'#fcf1cd');T('BẾN '+(i+1),px,py+12,14,'#806748')}
  V.hop(320,630,260,57,12,'#e5d1aa',2);T('LỐI VỀ THÀNH PHỐ',450,665,16,'#8d5138');for(const q of[303,597]){V.chau(q,678,27,20,'#c68e68');V.tan([[q-8,649,12],[q+8,649,12],[q,640,13]],'#75ad64',1.6);V.hoa(q,637,5,'#ffcf43')}
  if(from!=='city'){V.hop(40,535,230,112,15,'#e9d3ad',2);V.hop(630,535,230,112,15,'#e9d3ad',2);T('Khu chờ xe',155,562,16,'#8c5039');T('Khu nghỉ chân',745,562,16,'#8c5039');for(const a of[145,755])bench(a,620)}
  else{V.hop(36,505,258,151,13,'#d0c1ae',2);T('XE VỀ QUÊ',165,655,14,'#8c5039')}
 }
 function terminal(id){const from=D.stations[id].city;R(-1500,-900,3900,2500,'#b4b7b3');background(id,900,700,()=>terminalBg(id));actor(450,204,10,last,'',false,.55);
  D.destinations(from).forEach((to,i)=>{const [px,py]=D.terminal.bays[i];drawBus(px,py,busColors[to],cities[to].name);if(tripTicket?.from===from&&tripTicket?.to===to){box(px-68,py-2,136,18,7,'#e4f0cf');T('Vé của bạn',px,py+11,12,'#4e753e')}});
  if(from==='city')drawBus(165,640,'#ce484b','Về quê')
 }
 function arrive(id,a){close();next=()=>{room=null;go(id);[x,Y]=a;face='u';fx=[]}}
 function enterStation(cityId){arrive(cities[cityId].station,[450,640])}
 function leaveStation(){const from=D.stations[place]?.city;if(!from)return;travelCity=from;save();room=null;go(from);[x,Y]=cities[from].arrival;face=from==='city'?'d':'u';fx=[]}
 function enterLand(id){arrive(id,[600,778])}
 function exitLand(){const l=landmarks[place];tatPhim();arrive(l.city,l.door)}
 const fmt=n=>n.toLocaleString('vi-VN')+'đ';
 function routes(){
  const from=D.stations[place]?.city;if(!from)return;
  if(D.validTicket(tripTicket)){
   const t=tripTicket;return show('Vé đang giữ',cities[t.from].name+' → '+cities[t.to].name+' · '+fmt(t.price)+'. '+(t.from===from?'Đến xe ghi đúng tên nơi đến để lên xe.':'Vé xuất phát tại '+cities[t.from].name+'.'),[['Hoàn vé',()=>{if(tripTicket!==t)return;money+=t.price;tripTicket=null;hud();save();routes()}],['Đóng',close]])
  }
  show('Quầy vé · '+cities[from].name,'Chọn tuyến. Số dư: '+fmt(money)+'. Vé chỉ dùng một lượt.',[...D.destinations(from).map(to=>[cities[to].name+' · '+fmt(D.price(from,to)),()=>confirmBuy(from,to)]),...(from==='city'?[['Vé xe về quê',buy]]:[]),['Đóng',close]])
 }
 function confirmBuy(from,to){const cost=D.price(from,to);show('Mua vé xe',cities[from].name+' → '+cities[to].name+' · '+fmt(cost)+'. Bạn sẽ thanh toán bằng lì xì.',[['Thanh toán',()=>{if(place!==cities[from].station||!near(D.terminal.counter,92))return close();const r=D.buyTicket(money,tripTicket,from,to);if(!r.ok)return show('Quầy vé',r.msg,[['Quay lại',routes]]);money=r.wallet;tripTicket=r.ticket;hud();save();show('Mua vé thành công','Vé '+cities[from].name+' → '+cities[to].name+'. Đến bến '+(D.destinations(from).indexOf(to)+1)+' để lên đúng xe.',[['Đi tới xe',close]])}],['Quay lại',routes]])}
 function board(from,to){const r=D.boardTicket(tripTicket,from,to);if(!r.ok)return show('Lơ xe',r.msg+' Mua vé ở quầy trước nhé.',[['Đóng',close]]);
  show('Lên xe',cities[from].name+' → '+cities[to].name+'. Vé sẽ được sử dụng khi khởi hành.',[['Khởi hành',()=>{const check=D.boardTicket(tripTicket,from,to);if(place!==cities[from].station||!near(D.terminal.bays[D.destinations(from).indexOf(to)],65)||!check.ok)return close();tripTicket=null;travelCity=to;save();arrive(check.destination,[450,640]);window.duToast?.('Đã sử dụng vé đến '+cities[to].name,'location',3000)}],['Ở lại',close]])
 }
 const oldSpot=spot;spot=()=>{
  if(D.own(D.stations,place)&&!room){
   const from=D.stations[place].city;
   if(near(D.terminal.counter,90))return['Mua vé xe',routes];
   if(near(D.terminal.exit,65))return['Ra thành phố',()=>{close();next=leaveStation}];
   const i=D.terminal.bays.findIndex(p=>near(p,62));if(i>=0){const to=D.destinations(from)[i];return['Lên xe đi '+cities[to].name,()=>board(from,to)]}
   if(from==='city'&&near(D.terminal.village,66))return['Lên xe về quê',()=>ticket?ride():show('Lơ xe','Bạn chưa có vé xe về quê.',[['Đóng',close]])];
   if(from==='city'&&Math.abs(x-DUA.SAN[0])<125&&Math.abs(Y-DUA.SAN[1]-20)<62)return['Đua xe máy',DUA.mo];
   return['Đi dạo',()=>{}]
  }
  if(!room&&city(place)){
   if(near(cities[place].gate,76))return['Vào '+cities[place].stationName,()=>enterStation(place)];
   if(near(cities[place].host,82))return['Nhận nhiệm vụ',()=>host(place)];
   const o=D.legacy[place];if(o&&near(o.at,65))return['Trò chuyện',()=>{const old=x;x=N[o.i].x;npcTalk();x=old}];
   for(const [id,l] of places(place))if(near(l.door,72))return['Vào '+l.name,()=>enterLand(id)];
   if(region(place)){
    const h=homes[place].find(h=>near([h.x,h.y+36],60));if(h)return['Chúc Tết nhà '+h.name,()=>{const k=place+'-nha-'+h.name;const first=!visited.has(k);if(first){visited.add(k);money+=10000;hud();save();mungLiXi(10000)}talkBox('Nhà '+h.name,first?'Chúc bạn năm mới bình an! Nhận 10.000đ lì xì lấy lộc.':'Mời bạn dạo phố vui xuân!')}];
    return['Đi dạo',()=>{}]
   }
  }
  if(land(place)&&!room){
   const l=landmarks[place];
   if(newInside(place)){if(near(D.exit,61))return['Ra ngoài',exitLand];return DIADANH.spot(place,(val)=>{heritageMemory[place]=val;save();act('visit',place)})}
   if(near(l.target,78))return['Ghi dấu tham quan',()=>show(l.name,l.desc,[['Ghi vào sổ',()=>{close();act('visit',place)}],['Đóng',close]])]
  }
  return oldSpot()
 };
 // Nhiệm vụ: online lưu SQLite; file:// ngoại tuyến có dữ liệu riêng theo tài khoản.
 let state={},requesting=false,onlineLoaded=false,account='',pendingTimer;
 const offline=()=>!location.protocol.startsWith('http');
 function localLoad(){const key=SAVE_KEY||'';if(account===key)return;account=key;try{state=D.clean(JSON.parse(localStorage.getItem('tet-quests:'+key)))}catch{state={}}}
 function getState(){if(offline())localLoad();return state}
 function toast(msg){window.duToast?.(msg,'quest',3500)}
 function sync(){onlineLoaded=false;state={};requesting=false;NET.send({t:'quest_list'});renderJournalIfOpen()}
 function disconnected(){onlineLoaded=false;requesting=false;clearTimeout(pendingTimer);state={};renderJournalIfOpen()}
 function receive(m){clearTimeout(pendingTimer);requesting=false;onlineLoaded=true;state=D.clean(m.state);if(m.msg)toast(m.msg);renderJournalIfOpen()}
 function act(action,ref){
  if(requesting)return toast('Đang đồng bộ nhiệm vụ…');
  if(offline()){localLoad();const r=D.advance(state,action,ref,{k:place,x,y:Y});state=r.state;try{localStorage.setItem('tet-quests:'+account,JSON.stringify(state))}catch{}toast(r.msg);renderJournalIfOpen();return}
  if(!NET.ready()||!onlineLoaded)return toast('Hãy đợi kết nối máy chủ để lưu nhiệm vụ.');
  requesting=true;NET.send({t:'pos',k:place,x,y:Y,d:dir,f:face,w:walk||0,look:gear.equip,task:hold});
  NET.send({t:'quest_action',action,ref});pendingTimer=setTimeout(()=>{requesting=false;toast('Chưa nhận phản hồi. Hãy thử lại.');NET.send({t:'quest_list'})},3000)
 }
 const questsAt=id=>Object.entries(D.quests).filter(([,q])=>q.city===id);
 function host(id){
  const st=getState(),buttons=questsAt(id).map(([k,q])=>{const p=st[k];let name=q.name;
   if(p?.complete)return[name+' (đã xong)',()=>talkBox(q.name,'Bạn đã nhận '+q.reward+'.')];
   if(!p)return['Nhận: '+name,()=>{close();act('accept',k)}];
   if(p.step===q.steps.length)return['Trả: '+name,()=>{close();act('claim',k)}];
   return[name+' · '+p.step+'/'+q.steps.length,()=>{close();openJournal()}]});
  show(cities[id].guide,'Mỗi hành trình có các chặng khám phá, hãy ghi dấu đúng thứ tự rồi quay lại đây để nhận dấu xuân.',[...buttons,['Sổ nhiệm vụ',()=>{close();openJournal()}],['Đóng',close]])
 }
 const journal=document.createElement('section');journal.id='quest-journal';journal.className='festival-overlay';journal.hidden=true;journal.setAttribute('role','dialog');journal.setAttribute('aria-modal','true');journal.setAttribute('aria-labelledby','quest-title');
 journal.innerHTML='<div class="festival-window quest-window"><div class="festival-heading"><div><small>Sổ tay du xuân</small><h2 id="quest-title">Nhiệm vụ</h2></div><button type="button" class="subtle-btn" id="quest-close">Đóng</button></div><div class="quest-body"><div id="quest-summary"></div><div id="quest-list"></div><section id="souvenir-list"></section></div></div>';
 document.body.append(journal);
 const make=(tag,cls,txt)=>{const a=document.createElement(tag);a.className=cls;if(txt!=null)a.textContent=txt;return a};
 function renderJournal(){
  const st=getState(),list=$('quest-list'),complete=Object.values(st).filter(a=>a.complete).length;
  $('quest-summary').textContent=(!offline()&&!onlineLoaded?'Chưa đồng bộ · ':'')+complete+'/'+Object.keys(D.quests).length+' dấu xuân đã nhận';
  list.replaceChildren();
  for(const [id,q] of Object.entries(D.quests)){const p=st[id],card=make('article','quest-card'),head=make('div','quest-card-head');
   head.append(make('strong','',q.name),make('span','quest-state',p?.complete?'Hoàn thành':p?p.step===q.steps.length?'Chờ trả nhiệm vụ':'Đang thực hiện':'Chưa nhận'));card.append(head,make('div','quest-copy',q.desc));
   const bar=make('div','quest-meter');const fill=make('div','');fill.style.width=(p?p.step/q.steps.length*100:0)+'%';bar.append(fill);card.append(bar);
   const ol=make('ol','quest-steps');q.steps.forEach((id,i)=>{const li=make('li',p&&i<p.step?'step-done':p&&i===p.step?'step-next':'',landmarks[id].name+' · '+cities[landmarks[id].city].name);ol.append(li)});card.append(ol);
   const tip=p?.complete?'Đã nhận '+q.reward+'.':!p?'Nhận từ '+cities[q.city].guide+' tại '+cities[q.city].name+'.':p.step===q.steps.length?'Quay lại hướng dẫn viên tại '+cities[q.city].name+'.':'Tiếp theo: '+landmarks[q.steps[p.step]].name+'.';
   card.append(make('div','quest-tip',tip));list.append(card)
  }
  const souvenirs=$('souvenir-list');souvenirs.replaceChildren();const memories=Object.entries(heritageMemory);
  if(memories.length){souvenirs.append(make('h3','','Kỷ niệm chuyến đi'));for(const [id,value] of memories){if(!landmarks[id])continue;const item=make('div','souvenir-card');item.append(make('strong','',landmarks[id].name),make('span','',value));souvenirs.append(item)}}
 }
 const renderJournalIfOpen=()=>{if(!journal.hidden)renderJournal()};
 function openJournal(){if(open||next||login.style.display!=='none')return;open=true;keys.l=keys.r=keys.u=keys.d=0;v=vy=0;journal.hidden=false;if(!offline()&&NET.ready())NET.send({t:'quest_list'});renderJournal();$('quest-close').focus({preventScroll:true})}
 function closeJournal(){journal.hidden=true;open=false;keys.l=keys.r=keys.u=keys.d=0;document.activeElement?.blur()}
 $('quest-close').onclick=closeJournal;journal.addEventListener('click',e=>{if(e.target===journal)closeJournal()});
 addEventListener('keydown',e=>{if(!journal.hidden&&(e.key==='Escape'||phimBam(e)==='j')){e.preventDefault();e.stopImmediatePropagation();closeJournal();return}
  if(!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName)&&phimBam(e)==='j'&&!open){e.preventDefault();e.stopImmediatePropagation();openJournal()}},true);
 const questButton=make('button','menu-action','Sổ nhiệm vụ (J)');questButton.type='button';questButton.onclick=()=>{const menu=$('game-menu');if(menu)menu.hidden=true;open=false;openJournal()};$('menu-actions')?.append(questButton);
 // Hiển thị nhiệm vụ đang theo dõi dưới tên khu vực; không thay đổi HUD ví gốc.
 const track=make('div','quest-track-label','');track.hidden=true;document.querySelector('.hud-identity')?.append(track);
 setInterval(()=>{const st=getState(),q=Object.entries(st).find(([,a])=>!a.complete);if(!q||login.style.display!=='none'){track.hidden=true;return}
 const [id,a]=q,m=D.quests[id];track.hidden=false;track.textContent=a.step<m.steps.length?'Nhiệm vụ: '+landmarks[m.steps[a.step]].name:'Trả nhiệm vụ: '+cities[m.city].name},400);
 return{kienTruc,chanThanhPho,terminal,leaveStation,homes,decor,gateFoot,blocked:outdoorBlocked,sync,disconnected,receive,openJournal};
})();
