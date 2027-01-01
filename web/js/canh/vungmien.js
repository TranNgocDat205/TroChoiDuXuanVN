// Bốn thành phố và nội thất mới. Dùng nét vẽ, camera, nhân vật và tương tác gốc.
globalThis.VUNGMIEN=(()=>{
 const D=VUNG_DATA,V=CANHVE,K=CANHVUNG,{W,H,IW,IH,cities,landmarks}=D;
 const own=D.own,city=p=>own(cities,p),land=p=>own(landmarks,p),region=p=>city(p)&&p!=='city',newInside=p=>land(p)&&!['ben-thanh','ngo-mon'].includes(p);
 const places=p=>Object.entries(landmarks).filter(([,l])=>l.city===p);
 const near=(a,r=88)=>Math.hypot(x-a[0],Y-a[1])<=r;
 // Hình vẽ ở canhvung.js; ở đây chỉ đặt vào chỗ.
 function kienTruc(id,a,b){const l=landmarks[id];if(!l)return;g.save();g.translate(a,b);K.congTrinh(l.kind,l.name);g.restore()}
 const B=BO_CUC.khu,A=ANHDUNG;
 const treeP=(a,b,c,z=.85)=>{if(A.ve(c==='#ff7fae'||c==='#ff8fb8'?'dao-0':'mai-0',a,b,z*1.15))return;g.save();g.translate(a,b);g.scale(z,z);g.translate(0,-322);V.chung.veCay(0,c,0);g.restore()};
 // Cache nền riêng theo map, không dùng biến canvas global của cache cũ.
 const backgrounds=new Map();
 // Vẽ một lần ở độ nét của màn hình rồi mỗi khung chỉ dán phần đang thấy. Bản đồ nhỏ vẽ thẳng, không chiếm chỗ lưu.
 // x0: phần vẽ dư bên trái (bến xe trên màn hình rộng).
 function background(id,w,h,draw,x0=0){
  if(A.nen(id))return;
  if(g!==main)return draw();
  const z=g.getTransform(),q=Math.max(1,Math.min(1.5,Math.ceil(z.a*8)/8)),ma=id+'|'+q;let c=backgrounds.get(ma);
  if(c){backgrounds.delete(ma);backgrounds.set(ma,c)}
  else{while(backgrounds.size>=3)backgrounds.delete(backgrounds.keys().next().value);c=document.createElement('canvas');c.width=w*q;c.height=h*q;g=c.getContext('2d');g.setTransform(q,0,0,q,-x0*q,0);try{draw()}finally{g=main}backgrounds.set(ma,c)}
  const a=Math.max(x0,Math.floor(-z.e/z.a)-1),b=Math.max(0,Math.floor(-z.f/z.a)-1),e=Math.min(x0+w,Math.ceil((cv.width-z.e)/z.a)+1),f=Math.min(h,Math.ceil((cv.height-z.f)/z.a)+1);
  if(e>a&&f>b)g.drawImage(c,(a-x0)*q,b*q,(e-a)*q,(f-b)*q,a,b,e-a,f-b)}
 // Vật ngoài khung nhìn thì khỏi vẽ
 const trongKhung=ds=>{const z=g.getTransform(),r=g.canvas.width,m=g.canvas.height;return ds.filter(o=>{const a=z.a*o.x+z.e,b=z.d*o.y+z.f;return o.to||a>-260*z.a&&a<r+260*z.a&&b>-60*z.d&&b<m+330*z.d})};
 // Thành phố: quy hoạch theo từng lô. Không trộn lại HOUSE/cây/đèn của cảnh GitHub cũ.
 const homes={
  city:HOUSE.map(([name,x,y,color])=>({name,x,y,color})),
  hue:B.hue.nha.map(({ten:name,x,y},i)=>({name,x,y,color:['#e9d8af','#f0c5a5','#e5cdb9'][i%3]})),
  'hoi-an':B['hoi-an'].nha.map(({ten:name,x,y},i)=>({name,x,y,color:['#eac06c','#ffda86','#e9ad65'][i%3]})),
  'ha-noi':B['ha-noi'].nha.map(({ten:name,x,y},i)=>({name,x,y,color:['#f5d7ac','#dfc8bf','#d3e0cd'][i%3]}))
 };
 const pond={hue:B.hue.ho,'hoi-an':B['hoi-an'].ho,'ha-noi':B['ha-noi'].ho};
 const TENKHU={city:'KHU PHỐ TẾT',hue:'PHỐ NHÀ VƯỜN','hoi-an':'PHỐ ĐÈN LỒNG','ha-noi':'PHỐ CỔ'};
 const gateFoot=id=>[cities[id].gate[0],cities[id].gate[1]-48];
 const npcAt=(id,a,b)=>D.npcs[id]?.filter(n=>Math.hypot(a-n[0],b-n[1])<56).sort((n,m)=>Math.hypot(a-n[0],b-n[1])-Math.hypot(a-m[0],b-m[1]))[0];
 // Công việc của NPC phụ thuộc vai trò từng địa phương, không phụ thuộc mẫu trang phục.
 const taskFor=n=>{
  const ten=n[3].toLocaleLowerCase('vi');
  if(/gói bánh|làm bánh|làm mứt/.test(ten))return ['bánh','Chuẩn bị mâm Tết','Chọn nguyên liệu hoặc món làm từ gạo nếp.',['Bánh chưng, bánh tét','Bột mì và nước ngọt'],0];
  if(/xin chữ|thư pháp/.test(ten))return ['chữ','Xin chữ đầu năm','Chọn một chữ đầu xuân.',['Phúc','An','Lộc'],-1];
  if(/hoa đăng/.test(ten))return ['đăng','Thả hoa đăng','Chọn lời ước gửi theo hoa đăng.',['Gia đình bình an','Một năm may mắn'],-1];
  if(/bán đèn/.test(ten))return ['đèn','Chọn đèn lồng','Chọn màu đèn bạn thích.',['Đỏ','Vàng','Hồng'],-1];
  if(/cu tèo/.test(ten))return ['lân','Mừng lân','Chọn nhịp trống hội.',['Tùng — cắc — tùng','Tùng tùng — cắc'],-1];
  if(/bán mai|bán hoa/.test(ten))return ['hoa','Chọn hoa Tết','Chọn một loài hoa mang về chúc Tết.',['Mai vàng','Đào hồng','Cúc vàng'],-1];
  if(/bán phở/.test(ten))return ['bếp','Mời khách đầu năm','Chọn cách thưởng thức bát phở nóng.',['Thêm hành','Thêm chút chanh'],-1];
  if(/bé |khách|cô dạo/.test(ten))return ['chúc','Chúc Tết','Chọn lời chúc đầu năm.',['An khang thịnh vượng','Gia đình mạnh khỏe'],-1];
  return null
 };
 const npcTalkAt=n=>['Gặp '+n[3],()=>{const activity=taskFor(n);
 if(!activity)return talkBox(n[3],n[4]);const [,ten,q,answers,ok]=activity;
 show(n[3],n[4],[[ten,()=>show(ten,q,[...answers.map((a,i)=>[a,()=>talkBox(n[3],ok<0||ok===i?'Cảm ơn bạn! '+a+'. Chúc mừng năm mới!':'Thử lại nhé!')]),['Đóng',close]])],['Đóng',close]])
 }];
 // Dùng lại vật dụng đã dựng trên GitHub: hoa, đèn, nồi bánh; thêm hơi nước và ánh đèn chuyển động.
 function npcActivity(n,t){const [a,b]=n,job=taskFor(n)?.[0],px=a+40;
  if(job==='bánh'||job==='bếp'){V.dan('noibanh',-40,-76,80,82,V.noiBanh,px,b);for(let i=0;i<4;i++){const u=(t/1500+i/4)%1;E(px+Math.sin(u*7+i)*7,b-55-u*35,2+u*5,3+u*6,`rgba(255,255,245,${.55*(1-u)})`)}}
  else if(job==='hoa')A.ve('mai-0',px+4,b,.46);
  else if(job==='đèn')A.ve('long-den',px,b-8,.60);
  else if(job==='đăng'){A.ve('hoadang0',px,b-4,.75);E(px,b-15,10+Math.sin(t/170)*2,5,'#ffd78c55')}
  else if(job==='chữ'){A.ve('bannho',px,b,.72);g.save();g.translate(px,b-22);g.rotate(-.08);R(-13,-8,26,14,'#d7352d');T('Phúc',0,2,9,'#ffdfa1');g.restore()}
 }
 // Hình 2D dự phòng cho cây, ghế, đèn khi ảnh chưa tải xong
 function veTam(w,id,c){const {x:px,y:py}=w;if(['me','cau','mai','dao'].includes(w.k))V.dan('vung-cay-'+id,-80,-170,160,184,()=>treeP(0,0,c.flower,.77),px,py);else if(w.k==='ghe')V.dan('vung-ghe',-56,-44,112,54,K.ghe,px,py);else if(w.k==='den'){const i=['den-do','den-vang','den-luc'].indexOf(w.hinh);V.dan('vung-den'+i,-22,-104,66,114,()=>K.cotDen([V.DO,V.VANG,V.LUC][i]),px,py)}}
 const outsideGround=id=>{K.matDat(id,places(id).map(([,l])=>l.at),homes[id],pond[id],cities[id].flower);
  for(const [a,b,rx,ry] of B[id].dao||[]){E(a,b,rx,ry,'#b0a28c');E(a,b,rx-7,ry-6,'#c7b6a0')}
  for(const [a,b,c,d] of B[id].cau||[]){R(a,c,b-a,d-c,'#ad6041');for(let y=c;y<d;y+=12)R(a+3,y,b-a-6,2,'#e1a878');for(const x of[a,b]){L([[x,c],[x,d]],5,'#a83127');for(let y=c;y<=d;y+=25){R(x-3,y-19,6,21,'#a83127')}}}
 };
 globalThis.ground=()=>outsideGround('city');objs={};
 function actor(a,b,n,t,label,marked=false,z=.7){
  tuong({n},a,b,z,t,x<a?-1:1);
  if(marked)V.dan('dau-hoi',-16,-18,32,40,()=>{V.hinh('M-5 9L0 17L5 9Z',V.DO,9,17,1.6);V.bau(0,0,12,12,V.DO,2);V.bau(0,0,8.6,8.6,'#fff3c4',1.2);T('!',0,5.6,15,V.DO)},a,b-128+Math.sin(t/300)*3);
  if(label){const w=Math.min(182,Math.max(70,label.length*7+22));V.dan('nhan-'+label,-w/2-3,-3,w+6,30,()=>{V.hop(-w/2,0,w,21,10.5,'#fff3dc',1.7);T(label,0,14.6,11.5,'#8a2f3a')},a,b+7)}
 }
 function plaque(a,b,label){V.dan('plaque',-62,-92,124,104,()=>{V.bong(0,0,32,7);V.hop(-7,-46,14,44,5,V.GO,2);V.hop(-20,-8,40,11,5,'#cfc3d6',1.9);V.bienGo(label,0,-60,104,38,15,V.DO);V.hoa(-46,-78,6,V.HONG,'#ffb02e');V.hoa(46,-78,6,V.VANG,'#e8621f')},a,b)}
 // Khi nhân vật đi ở phía sau mặt tiền, làm mờ riêng công trình che chân; không làm mờ cả cảnh.
 function occlusion(px,py,w,h,draw){const hide=!room&&Math.abs(x-px)<w&&Y<py-10&&Y>py-h;g.save();if(hide)g.globalAlpha=.55;try{draw()}finally{g.restore()}}
 function outdoorObjects(id,t){
  const c=cities[id],a=[],push=(x,y,d)=>a.push({x,y,d});
  for(const [key,l] of places(id)){const [px,py]=l.at;push(px,py,()=>occlusion(px,py,215,260,()=>A.ve('do-thi-'+key,px,py,1,id)||V.dan('do-thi-'+key,-250,-330,500,380,()=>kienTruc(key,0,0),px,py)))}
  homes[id].forEach((h,i)=>push(h.x,h.y,()=>occlusion(h.x,h.y,102,id==='ha-noi'?230:180,()=>A.ve('nha-'+h.name,h.x,h.y,1,id)||V.dan('nha-pho-'+id+'-'+h.name,-108,-262,216,276,()=>K.nhaDan(id,h.name,i,h.color),h.x,h.y))));
  for(const w of B[id].vat)if(!w.ma)push(w.x,w.y,()=>cheMo(w,()=>A.ve(w.hinh,w.x,w.y,w.s||1,id)||veTam(w,id,c)));
  if(pond[id]&&id!=='ha-noi')a.push({x:pond[id][0],y:pond[id][1]-pond[id][3],to:1,d:()=>K.matNuoc(pond[id],id,t)});
  // Cổng chào đầu trục phố mang tên khu
  push(800,398,()=>occlusion(800,398,95,125,()=>A.ve('cong-chao',800,398,1,id)||V.dan('cong-chao-'+id,-135,-205,270,215,()=>K.congChao(TENKHU[id]),800,398)));
  const [hx,hy]=c.host;push(hx,hy,()=>actor(hx,hy,c.n,t,'Hướng dẫn viên',true));
  const old=D.legacy[id];if(old)push(...old.at,()=>actor(...old.at,old.i,t,id==='hoi-an'?'Thả hoa đăng':id==='ha-noi'?'Xin chữ':'Công chúa',!done.has(old.i)));
  const [gx,gy]=gateFoot(id);push(gx,gy,()=>A.ve('cong-ben',gx,gy,1,id)||V.dan('cong-ben-'+id,-145,-165,290,180,()=>K.nhaGa(id,c.stationName),gx,gy));
  if(id==='city'){
   for(const i of[0,1,5,6]){const [px,py]=POS[i];push(px,py,()=>{if(i===5){g.save();g.translate(px+45,py);g.scale(.65,.65);g.translate(0,-322);lion(0,t,done.has(i)?Math.abs(Math.sin(t/300))*20:0);g.restore();actor(px-35,py,i,t,N[i].n,!done.has(i),.65)}else actor(px,py,i,t,N[i].n,!done.has(i),.7)})}
   OBJ.forEach(([px,py],i)=>push(px,py,()=>{g.save();g.translate(px,py);thing(i,t);g.restore()}));
   const [px,py]=TM;push(px,py,()=>{V.dan('cayxoai',-92,-212,184,222,V.cayXoai,px,py);mango.forEach(m=>{if(m.off<=0)V.xoai(px+m.a,py+m.b-320)})});
   push(dog.x,dog.y,()=>CHO.ve(t));push(hen.x,hen.y,()=>GA.vePho(t));
   for(const [a,b,txt,dir_] of[[80,760,'Hội xuân','l'],[910,1250,'Khu dân cư','d']])push(a,b,()=>V.veBang(txt,dir_,a,b,22,.75));
  }
  for(const npc of D.npcs[id]||[]){const [px,py,n,ten]=npc;push(px,py,()=>{npcActivity(npc,t);actor(px,py,n,t,Math.hypot(x-px,Y-py)<125?ten:'',false,.68)})}
  if(id==='hue'&&globalThis.DUA_GHE){const [px,py]=LUAT_GHE.ENTRANCE;push(px,py,()=>DUA_GHE.drawGate(t));push(px,py+100,()=>DUA_GHE.drawDock(t));}
  return a
 }
 const rect=(a,b,x,y,w,h)=>Math.abs(a-x)<w&&b>y-h&&b<y+3;
 function outdoorBlocked(id,a,b){
  if(BO_CUC.moi(B[id]).some(w=>BO_CUC.chan(w,a,b)))return true;
  if(rect(a,b,...gateFoot(id),148,64))return true;
  if(id==='city'&&(OBJ.some(([px,py],i)=>Math.hypot(a-px,b-py)<[28,21,27,26,12][i])||Math.hypot(a-TM[0],b-TM[1])<27))return true;
  return BO_CUC.trongHo(B[id],a,b)
 }
 const chanThanhPho=(a,b)=>outdoorBlocked('city',a,b);
 // Màn hình rộng hơn phòng: nối tiếp tường, sân, vách gỗ ra hai bên thay vì để màu trơn
 const TUONG={'thien-mu':'#ffd3b0','van-mieu':'#ffc9a0','ngoc-son':'#ffd9b0','o-quan-chuong':'#f09a78','phuc-kien':'#ffab98','chua-cau':'#fff0c8'};
 function venPhong(id){if(A.coKhu(id)&&A.san(id))return R(-2000,-2000,6000,6000,TUONG[id]?'#8aa256':'#2c211b');const m=TUONG[id];if(!m){R(-2000,-2000,6000,6000,'#8a4a44');for(let a=-960;a<2200;a+=60)if(a<0||a>=IW){R(a,-2000,3,6000,'#6f3a3c');R(a+5,-2000,3,6000,'#a25c50')}return}
  R(-2000,-2000,6000,2130,'#a9e0f8');R(-2000,120,6000,106,m);R(-2000,116,6000,8,V.toi(m,.2));R(-2000,212,6000,14,V.toi(m,.2));R(-2000,226,6000,4000,id==='phuc-kien'?'#ffe0c8':id==='chua-cau'?'#ffe6b0':'#a4df7a')}
 let objects=[];
 const oldVillage=village;village=t=>{
  if(region(place)){const id=place;R(-2000,-2000,6000,6000,'#a7cf88');background(id,W,H,()=>outsideGround(id));objects=trongKhung(outdoorObjects(id,t))}
  else if(D.own(D.stations,place)&&place!=='station'){terminal(place);objects=[];return}
  else if(newInside(place)){const id=place;venPhong(id);background(id,IW,IH,()=>DIADANH.ground(id));objects=DIADANH.objects(id,t);if(id==='nha-hat')DIADANH.video()}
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
 items=(t,k)=>{const a=trongKhung(outdoorObjects('city',t));a.push({x,y:Y,d:()=>{g.save();g.translate(0,Y-322);person(x,'#d0142a',face==='s'?dir:1,walk,{me:1,face},t);g.restore()}});return a.sort((a,b)=>a.y-b.y)};
 // Bến xe: cùng hạ tầng, từng nhà ga và từng xe mang tên tuyến riêng. Giữ cổng đua xe của GitHub.
 const busColors={city:V.CAM,hue:'#a070dc','hoi-an':'#2fbf83','ha-noi':V.LAM};
 function drawBus(px,py,col,label){V.chung.newBus(px-106,py-26,col,label)}
 function terminalBg(id){const from=D.stations[id].city;K.benXe(from,cities[from].stationName,D.destinations(from).map(to=>[cities[to].name,D.price(from,to)/1000+'k',busColors[to]]),from==='city')}
 function terminal(id){const from=D.stations[id].city;R(-1500,-900,3900,900,'#7fd0f7');R(-1500,0,3900,1600,'#c9c3dc');if(A.nen('ben-xe')){A.ve('ten-ben-'+from,450,262,1,'ben-xe');D.destinations(from).forEach((to,i)=>{T('Bến '+(i+1),163,166+i*21,11,'#ffd98a');T(cities[to].name,213,166+i*21,11.5,'#fff6e0');T(D.price(from,to)/1000+'k',258,166+i*21,11,'#a8f0c0')});T('CHUYẾN XE XUÂN',212,146,11,'#ffe9a8')}else background(id,2100,700,()=>terminalBg(id),-600);g.save();g.beginPath();g.rect(372,112,156,79);g.clip();actor(450,238,10,last,'',false,.65);g.restore();
  D.destinations(from).forEach((to,i)=>{const [px,py]=D.terminal.bays[i];V.dan('bien-ben'+i,-20,-136,40,142,()=>K.bienBen(i+1),px-127,py-6);drawBus(px,py,busColors[to],cities[to].name);if(tripTicket?.from===from&&tripTicket?.to===to)V.dan('ve-cua-ban',-66,-14,132,30,()=>V.bienGo('Vé của bạn',0,0,122,24,13,V.LUC),px,py+4)});
  if(from==='city')drawBus(165,640,V.DO,'Về quê');
  else{for(const px of[100,760]){A.ve('ghe-0',px,602,.95);A.ve('mai-0',px+42,625,.7)}}
  for(const [px,py,n] of[[52,540,0],[320,546,6],[585,548,4],[851,548,11]])actor(px,py,n,last,'',false,.63);

  V.veBang('Về thành phố','d',566,672,10,.7)
 }
 function arrive(id,a){close();next=()=>{room=null;go(id);[x,Y]=a;face='u';fx=[]}}
 function enterStation(cityId){arrive(cities[cityId].station,[450,640])}
 function leaveStation(){const from=D.stations[place]?.city;if(!from)return;travelCity=from;save();room=null;go(from);[x,Y]=cities[from].arrival;face='d';fx=[]}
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
 function rideIntercity(from,to,complete){
  close();open=true;keys.l=keys.r=keys.u=keys.d=0;v=vy=0;
  const screen=document.createElement('div');screen.className='ride-overlay';screen.setAttribute('role','dialog');screen.setAttribute('aria-label','Hành trình xe khách');
  const canvas=document.createElement('canvas'),panel=document.createElement('div'),title=document.createElement('strong'),caption=document.createElement('span'),skip=document.createElement('button'),meter=document.createElement('progress');
  title.textContent=cities[from].name+' — '+cities[to].name;caption.textContent='Đang rời bến…';skip.textContent='Bỏ qua';meter.max=1;meter.value=0;panel.append(title,caption,meter,skip);screen.append(canvas,panel);document.body.append(screen);const ctx=canvas.getContext('2d');ANHDUNG.tai('highway');let zero,done=false;
  const end=()=>{if(done)return;done=true;screen.remove();close();complete()};skip.onclick=end;
  function frameRide(t){if(done)return;zero??=t;const p=Math.min(1,(t-zero)/8000);meter.value=p;caption.textContent=p<.25?'Rời '+cities[from].name+'…':p<.8?'Trên đường du xuân…':'Sắp đến '+cities[to].name+'…';
   if(p===1){end();return}
   const w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}const old=g;
   try{g=ctx;const z=Math.max(w/1050,h/700);g.setTransform(z,0,0,z,(w-1050*z)/2,(h-700*z)/2);R(-2000,-2000,5000,5000,'#9ebe82');
    const dx=(t-zero)*.14%1600;for(const a of[-dx,1600-dx]){g.save();g.translate(a,0);if(!ANHDUNG.nen('highway')){R(0,0,1600,700,'#8ba66a');R(0,276,1600,280,'#77736d');for(let i=0;i<18;i++)R(i*100,421,52,6,'#f6ead5')}g.restore()}
    g.save();g.translate(525,480+Math.sin(t/110)*1.7);g.scale(1.75,1.75);V.chung.newBus(-106,-26,busColors[to],cities[to].name);g.restore();
   }finally{g=old}requestAnimationFrame(frameRide)
  }requestAnimationFrame(frameRide)
 }
 function board(from,to){const r=D.boardTicket(tripTicket,from,to);if(!r.ok)return show('Lơ xe',r.msg+' Mua vé ở quầy trước nhé.',[['Đóng',close]]);
  show('Lên xe',cities[from].name+' → '+cities[to].name+'. Vé sẽ được sử dụng khi khởi hành.',[['Khởi hành',()=>{const check=D.boardTicket(tripTicket,from,to);if(place!==cities[from].station||!near(D.terminal.bays[D.destinations(from).indexOf(to)],65)||!check.ok)return close();tripTicket=null;travelCity=to;save();rideIntercity(from,to,()=>{arrive(check.destination,[450,640]);window.duToast?.('Đã đến '+cities[to].name,'location',3000)})}],['Ở lại',close]])
 }
 const oldSpot=spot;spot=()=>{
  if(D.own(D.stations,place)&&!room){
   const from=D.stations[place].city;
   if(near(D.terminal.counter,90))return['Mua vé xe',routes];
   if(near(D.terminal.exit,65))return['Ra thành phố',()=>{close();next=leaveStation}];
   const i=D.terminal.bays.findIndex(p=>near(p,62));if(i>=0){const to=D.destinations(from)[i];return['Lên xe đi '+cities[to].name,()=>board(from,to)]}
   if(from==='city'&&near(D.terminal.village,66))return['Lên xe về quê',()=>ticket?ride():show('Lơ xe','Bạn chưa có vé xe về quê.',[['Đóng',close]])];
   if(from==='city'&&Math.abs(x-DUA.SAN[0])<125&&Math.abs(Y-DUA.SAN[1]-20)<62)return['Đua xe máy',DUA.mo];
   if(near([320,546],54)||near([585,548],54))return['Hỏi khách chờ xe',()=>talkBox('Khách đi xe','Mua vé ở quầy, rồi tìm đúng ô xe theo điểm đến. Chúc bạn thượng lộ bình an!')];
   return['Đi dạo',()=>{}]
  }
  if(!room&&city(place)){
   if(place==='hue'&&LUAT_GHE.near({k:place,x,y:Y})&&globalThis.DUA_GHE)return['Đua ghe đầm phá',DUA_GHE.mo];
   if(near(cities[place].gate,76))return['Vào '+cities[place].stationName,()=>enterStation(place)];
   if(near(cities[place].host,82))return['Nhận nhiệm vụ',()=>host(place)];
   const o=D.legacy[place];if(o&&near(o.at,65))return['Trò chuyện',()=>{const old=x;x=N[o.i].x;npcTalk();x=old}];
   for(const [id,l] of places(place))if(near(l.door,72))return['Vào '+l.name,()=>enterLand(id)];
   if(place==='city'&&near(D.firecracker,65))return['Đốt pháo hoa',()=>{crackT=now()+4000;fwEnd=now()+10000;fwNext=0;window.duToast?.('Chúc mừng năm mới!','',3000)}];
   const npc=npcAt(place,x,Y);if(npc)return npcTalkAt(npc);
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
 journal.innerHTML='<div class="festival-window quest-window"><div class="festival-heading"><div><small>Sổ tay du xuân</small><h2 id="quest-title">Nhiệm vụ</h2></div><button type="button" class="subtle-btn" id="quest-close">Đóng</button></div><div class="quest-body"><div id="quest-summary"></div><div id="quest-filters" aria-label="Lọc nhiệm vụ"></div><div id="quest-list"></div><section id="souvenir-list"></section></div></div>';
 document.body.append(journal);
 const make=(tag,cls,txt)=>{const a=document.createElement(tag);a.className=cls;if(txt!=null)a.textContent=txt;return a};
 let questFilter='accepted';
 function renderJournal(){
  const st=getState(),list=$('quest-list'),complete=Object.values(st).filter(a=>a.complete).length;
  $('quest-summary').textContent=(!offline()&&!onlineLoaded?'Chưa đồng bộ · ':'')+complete+'/'+Object.keys(D.quests).length+' dấu xuân đã nhận';
  const selected=Object.keys(st).filter(id=>!st[id].complete).length,filters=$('quest-filters');filters.replaceChildren();
  for(const [key,label] of [['accepted','Đã nhận ('+selected+')'],['complete','Hoàn thành ('+complete+')'],['all','Tất cả']]){const button=make('button','quest-filter',label);button.type='button';button.setAttribute('aria-pressed',String(key===questFilter));button.onclick=()=>{questFilter=key;renderJournal()};filters.append(button)}
  list.replaceChildren();
  for(const [id,q] of Object.entries(D.quests)){const p=st[id];if(questFilter==='accepted'&&(!p||p.complete)||questFilter==='complete'&&!p?.complete)continue;const card=make('article','quest-card'),head=make('div','quest-card-head');
   head.append(make('strong','',q.name),make('span','quest-state',p?.complete?'Hoàn thành':p?p.step===q.steps.length?'Chờ trả nhiệm vụ':'Đang thực hiện':'Chưa nhận'));card.append(head,make('div','quest-copy',q.desc));
   const bar=make('div','quest-meter');const fill=make('div','');fill.style.width=(p?p.step/q.steps.length*100:0)+'%';bar.append(fill);card.append(bar);
   const ol=make('ol','quest-steps');q.steps.forEach((id,i)=>{const li=make('li',p&&i<p.step?'step-done':p&&i===p.step?'step-next':'',landmarks[id].name+' · '+cities[landmarks[id].city].name);ol.append(li)});card.append(ol);
   const tip=p?.complete?'Đã nhận '+q.reward+'.':!p?'Nhận từ '+cities[q.city].guide+' tại '+cities[q.city].name+'.':p.step===q.steps.length?'Quay lại hướng dẫn viên tại '+cities[q.city].name+'.':'Tiếp theo: '+landmarks[q.steps[p.step]].name+'.';
   card.append(make('div','quest-tip',tip));list.append(card)
  }
  if(!list.childElementCount)list.append(make('p','quest-empty',questFilter==='accepted'?'Chưa có nhiệm vụ đang thực hiện. Gặp hướng dẫn viên ở thành phố để nhận nhiệm vụ.':'Chưa hoàn thành nhiệm vụ nào.'));
  const souvenirs=$('souvenir-list');souvenirs.replaceChildren();const memories=Object.entries(heritageMemory);
  if(memories.length){souvenirs.append(make('h3','','Kỷ niệm chuyến đi'));for(const [id,value] of memories){if(!landmarks[id])continue;const item=make('div','souvenir-card');item.append(make('strong','',landmarks[id].name),make('span','',value));souvenirs.append(item)}}
 }
 const renderJournalIfOpen=()=>{if(!journal.hidden)renderJournal()};
 function openJournal(){if(open||next||login.style.display!=='none')return;open=true;keys.l=keys.r=keys.u=keys.d=0;v=vy=0;journal.hidden=false;if(!offline()&&NET.ready())NET.send({t:'quest_list'});renderJournal();$('quest-close').focus({preventScroll:true})}
 function closeJournal(){journal.hidden=true;open=false;keys.l=keys.r=keys.u=keys.d=0;document.activeElement?.blur()}
 $('quest-close').onclick=closeJournal;journal.addEventListener('click',e=>{if(e.target===journal)closeJournal()});
 addEventListener('keydown',e=>{if(!journal.hidden&&(e.key==='Escape'||phimBam(e)==='j')){e.preventDefault();e.stopImmediatePropagation();closeJournal();return}
  if(!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName)&&phimBam(e)==='j'&&!open){e.preventDefault();e.stopImmediatePropagation();openJournal()}},true);
 const toolbar=document.querySelector('.hud-actions')||document.querySelector('header');
 const direct=make('button','subtle-btn quest-toolbar','Nhiệm vụ');direct.type='button';direct.id='quest-toolbar';direct.title='Sổ nhiệm vụ (J)';direct.onclick=openJournal;if(toolbar)toolbar.insertBefore(direct,$('menu-btn')||null);
 // Hiển thị nhiệm vụ đang theo dõi dưới tên khu vực; không thay đổi HUD ví gốc.
 const track=make('div','quest-track-label','');track.hidden=true;document.querySelector('.hud-identity')?.append(track);
 setInterval(()=>{const st=getState();direct.textContent='Nhiệm vụ'+(Object.values(st).filter(a=>!a.complete).length?' ('+Object.values(st).filter(a=>!a.complete).length+')':'');const q=Object.entries(st).find(([,a])=>!a.complete);if(!q||login.style.display!=='none'){track.hidden=true;return}
 const [id,a]=q,m=D.quests[id];track.hidden=false;track.textContent=a.step<m.steps.length?'Nhiệm vụ: '+landmarks[m.steps[a.step]].name:'Trả nhiệm vụ: '+cities[m.city].name},400);
 return{npcTalkAt,kienTruc,trongKhung,chanThanhPho,terminal,leaveStation,homes,gateFoot,blocked:outdoorBlocked,sync,disconnected,receive,openJournal};
})();
