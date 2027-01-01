// Nội thất theo công năng. Từng phòng có sơ đồ, đồ vật, điểm tương tác và vật lưu niệm riêng.
// Các chi tiết kiến trúc là mô phỏng chibi, không phải bản vẽ di tích.
globalThis.DIADANH=(()=>{
 const D=VUNG_DATA,V=CANHVE,W=D.IW,H=D.IH;
 // Nền phòng và chi tiết dùng chung ở canhvung.js; dưới đây là đồ vật đặt trong phòng.
 const K=CANHVUNG,{DO,CAM,VANG,LUC,LAM,HONG,KEM,LA,GO,NGOI,KINH,sang,toi,hop,bau,hinh,hoa,den,bong,net,que,trong,tan,chau,cuaVom,cuaSo,quat}=V;
 const label=(t,a,b,w=160)=>V.bienGo(t,a,b,w,28,t.length>20?12:15,DO);
 // bàn phủ khăn đỏ viền vàng; khan=0 là bàn gỗ trần
 const desk=(x,y,w=190,c=GO,khan=1)=>{bong(x,y+2,w/2+10,9);for(const a of[x-w/2+6,x+w/2-18])hop(a,y-34,12,36,4,toi(c,.1),1.8);const p=hop(x-w/2+2,y-64,w-4,46,7,c,2.2);
  if(khan){const q=x-w*.32,z=w*.64,k=hinh(`M${q} ${y-68}H${q+z}V${y-22}L${x} ${y-8}L${q} ${y-22}Z`,DO,y-68,y-8,2);trong(k,()=>net(`M${q+5} ${y-70}V${y-26}L${x} ${y-13}L${q+z-5} ${y-26}V${y-70}`,2.6,VANG));hoa(x,y-38,9,VANG,'#fff0b0',0)}
  else{const n=Math.max(2,Math.round(w/60));for(let i=0;i<n;i++){const z=(w-20)/n;hop(x-w/2+10+i*z+3,y-54,z-6,28,5,sang(c,.24),1.5);C(x-w/2+10+i*z+z/2,y-40,2.8,VANG)}}
  hop(x-w/2-6,y-78,w+12,17,7,sang(c,.34),2.3);V.loang(x-w/2+6,y-75,w*.4,3.2)};
 const book=(x,y,c=CAM)=>{hop(x-21,y-29,42,29,4,c,1.6);hop(x-17,y-26,34,22,2.5,'#fffaf0',1.1);L([[x,y-26],[x,y-5]],1.5,'#c98a7a');for(let i=0;i<3;i++){R(x-14,y-21+i*5,10,1.6,'#c98a7a90');R(x+4,y-21+i*5,10,1.6,'#c98a7a90')}};
 const envelope=(x,y)=>{hop(x-19,y-24,38,26,4,DO,1.7);hinh(`M${x-18} ${y-21}L${x} ${y-7}L${x+18} ${y-21}`,'#ff6a6a',y-22,y-7,1.4);bau(x,y-9,5,5,VANG,1.2)};
 const chair=(x,y,c=DO)=>{bong(x,y+1,27,5);for(const a of[x-20,x+13])hop(a,y-10,8,12,3,GO,1.6);hop(x-24,y-56,48,40,[15,15,6,6],c,2.2);hop(x-17,y-50,34,26,9,sang(c,.24),1.3);C(x,y-38,2.2,VANG);hop(x-28,y-26,56,18,8,sang(c,.1),2);V.loang(x-20,y-23,24,3)};
 const vase=(x,y,c=HONG)=>{bong(x,y+1,26,5);const mai=c!==HONG;chau(x,y,44,32,mai?'#e2574a':'#4aa7d8','福');for(const [a,b,e] of[[-20,-66,-9],[17,-74,8],[2,-96,1]])que([[x+e*.3,y-34],[x+a*.6,y-52],[x+a,y+b]],3.2,'#a8683f');tan([[x-21,y-66,15],[x+19,y-73,15],[x+1,y-92,16],[x-1,y-62,14]],mai?'#ffd23c':'#ffa3c4',1.9);for(let i=0;i<11;i++){const u=rnd(i+4)*6.283,k=Math.sqrt(rnd(i+9));hoa(x+Math.cos(u)*30*k,y-76+Math.sin(u)*24*k,3.8,mai?['#fffbd6','#ffae17'][i%2]:['#fff0f6','#ff6f9f'][i%2],mai?'#e8621f':'#ffb02e',i%2)}};
 const cabinet=(x,y,w=175,c=GO)=>{bong(x,y+2,w/2+8,8);hop(x-w/2-6,y-144,w+12,14,6,sang(c,.2),2.2);hop(x-w/2,y-134,w,134,7,c,2.4);for(let j=0;j<3;j++){const b=y-124+j*39,p=hop(x-w/2+9,b,w-18,33,5,'#ffe9c4',1.7);trong(p,()=>R(x-w/2+9,b,w-18,7,'#7a3a2a40'));if(j===1){for(const [q,m] of[[-.3,LAM],[0,DO],[.3,LUC]]){const a=x+q*(w-30);hinh(`M${a-5} ${b+8}H${a+5}Q${a+4} ${b+13} ${a+10} ${b+20}Q${a+9} ${b+32} ${a} ${b+32}Q${a-9} ${b+32} ${a-10} ${b+20}Q${a-4} ${b+13} ${a-5} ${b+8}Z`,m,b+8,b+32,1.4);hoa(a,b+22,3.6,KEM,VANG,0)}}else for(let i=0,a=x-w/2+15;a<x+w/2-24;i++){const z=9+rnd(i+j*9)*5,h=22+rnd(i+j*7)*7;hop(a,b+33-h,z,h,2,[DO,LUC,LAM,VANG,HONG,CAM][(i*5+j*2)%6],1.1);R(a+2,b+37-h,z-4,2.4,'#ffffff90');a+=z+1.6}}for(const d of[-1,1])quat(x+d*(w/2-20),y-143,.62)};
 const personAt=(x,y,n,t)=>tuong({n},x,y,.66,t);
 const lanterns=(x,y,col=DO)=>{for(const d of[-1,1]){bong(x+d*62,y+1,16,4);hop(x+d*62-13,y-8,26,11,5,'#efe4f2',1.8);hop(x+d*62-5,y-128,10,122,4,DO,2);bau(x+d*62,y-131,7,6,VANG,1.7)}hop(x-76,y-122,152,10,5,GO,2);for(let i=0;i<3;i++)den(x-38+i*38,y-(i===1?82:90),1.2,col);V.tan([[x-58,y-126,8],[x-46,y-129,8],[x+50,y-129,8]],LA,1.5);for(const [a,b] of[[-56,-128],[-44,-131],[50,-131]])hoa(x+a,y+b,3.8,HONG,'#ffb02e',1)};
 const letterStand=(x,y)=>{desk(x,y,218);for(let i=0;i<4;i++)envelope(x-72+i*47,y-79);label('Gửi thiệp',x,y-34,130)};
 const mailSort=(x,y)=>{bong(x,y+2,104,8);hop(x-96,y-142,192,142,9,'#3fae97',2.5);for(let j=0;j<3;j++)for(let i=0;i<4;i++){const a=x-86+i*44,b=y-132+j*38;const p=hop(a,b,40,33,4,'#ffe9c4',1.5);trong(p,()=>{R(a,b,40,7,'#7a3a2a40');for(let k=0;k<1+(i+j)%3;k++)hop(a+6,b+24-k*6,28,8,2,[KEM,'#ffd0dc','#cfeaff'][k%3],1.1)})}label('Phân loại thư',x,y-8,142)};
 const mailBox=(x,y)=>{bong(x,y+2,42,7);hop(x-30,y-16,60,18,6,'#efe4f2',2);const p=hinh(`M${x-36} ${y-12}V${y-92}Q${x-36} ${y-126} ${x} ${y-126}Q${x+36} ${y-126} ${x+36} ${y-92}V${y-12}Z`,VANG,y-126,y-12,2.6);trong(p,()=>{R(x-36,y-100,72,8,DO);R(x-30,y-126,6,116,'#ffffff60')});hop(x-23,y-86,46,10,4,'#8a4632',1.6);envelope(x,y-46);V.bienGo('THƯ',x,y-29,54,20,12,DO);tan([[x-14,y-125,8],[x+2,y-129,9],[x+16,y-125,8]],LA,1.5);for(const a of[-10,8])hoa(x+a,y-129,4,HONG,'#ffb02e')};
 const display=(x,y,w,kind)=>{desk(x,y,w,GO,0);hop(x-w/2+4,y-86,w-8,10,4,VANG,1.7);
  if(kind==='radio')for(const q of[-41,41]){hop(x+q-31,y-124,62,40,8,q<0?LUC:CAM,1.9);hop(x+q-25,y-118,26,28,5,KEM,1.3);for(let j=0;j<4;j++)R(x+q-21,y-113+j*6,18,2.2,'#a8685a80');bau(x+q+15,y-110,8,8,KEM,1.5);C(x+q+15,y-110,2.4,DO);C(x+q+10,y-94,2.4,VANG);C(x+q+20,y-94,2.4,VANG);L([[x+q+24,y-124],[x+q+32,y-142]],2.2,'#8d86a8')}
  else if(kind==='model'){hop(x-60,y-94,120,10,4,'#8ad66e',1.6);hop(x-48,y-116,96,24,4,'#fff3dc',1.7);for(let i=0;i<6;i++)hop(x-42+i*15,y-112,8,18,2,LAM,1);V.chung.roof(x-52,y-114,104,22,NGOI);for(const d of[-1,1])tan([[x+d*56,y-97,6],[x+d*56,y-104,5]],LA,1.3)}
  else if(kind==='map'){hop(x-72,y-134,144,48,6,GO,2);const p=hop(x-66,y-129,132,38,4,'#bfe6f7',1.3);trong(p,()=>{hinh(`M${x-70} ${y-88}V${y-118}Q${x-40} ${y-128} ${x-16} ${y-112}T${x+40} ${y-114}Q${x+58} ${y-104} ${x+70} ${y-122}V${y-88}Z`,'#a6e07c',y-128,y-88,1.3)});L([[x-52,y-103],[x-20,y-104],[x+8,y-98],[x+48,y-106]],3,'#ffffff');for(const [q,b,m] of[[-52,-105,DO],[-20,-106,VANG],[8,-100,LUC],[48,-108,HONG]]){L([[x+q,y+b],[x+q,y+b-8]],1.8,'#8a4632');bau(x+q,y+b-10,4.2,4.2,m,1.3)}}
  else for(let i=0;i<3;i++)book(x-46+i*46,y-84,[DO,LUC,LAM][i]);
  const p=new Path2D();p.roundRect(x-w/2+5,y-142,w-10,58,[14,14,3,3]);g.fillStyle='#d8f4ff40';g.fill(p);g.strokeStyle='#8fc8dc';g.lineWidth=2;g.stroke(p);L([[x-w/2+14,y-94],[x-w/2+30,y-134]],4,'#ffffffa0');L([[x-w/2+25,y-94],[x-w/2+38,y-126]],2.4,'#ffffff90')};
 const tea=(x,y)=>{bong(x,y+1,62,7);hop(x-9,y-22,18,24,4,GO,1.8);bau(x,y-28,64,26,toi(GO,.1),2.3);bau(x,y-33,64,26,'#f0a868',2.3);E(x-18,y-44,26,5,'#ffffff60',-.1);bau(x,y-34,30,12,DO,1.6);hinh(`M${x-13} ${y-52}Q${x-17} ${y-34} ${x} ${y-33}Q${x+17} ${y-34} ${x+13} ${y-52}Z`,'#ffffff',y-52,y-33,1.8);net(`M${x+14} ${y-46}Q${x+24} ${y-46} ${x+25} ${y-54}`,3.4,'#bcd8ea');bau(x,y-53,13,4.6,'#cfeaff',1.5);C(x,y-58,3,DO);hoa(x-1,y-43,4,LAM,VANG,0);for(const q of[-40,40]){hop(x+q-8,y-42,16,12,[2,2,6,6],'#ffffff',1.6);E(x+q,y-41.5,6.4,2.4,'#d99a4a')}for(const [a,b,m] of[[-24,-20,'#ffd23c'],[-16,-17,HONG],[22,-19,LUC]])bau(x+a,y+b,5,4,m,1.2)};
 const throne=(x,y)=>{bong(x,y+2,142,10);hop(x-136,y-22,272,24,8,'#efe4f2',2.4);hop(x-118,y-40,236,22,7,VANG,2.3);for(let i=0;i<9;i++)hoa(x-100+i*25,y-28,4.4,DO,'#fff0b0',0);
  hinh(`M${x-66} ${y-40}V${y-142}Q${x-60} ${y-168} ${x-30} ${y-164}Q${x-14} ${y-188} ${x} ${y-188}Q${x+14} ${y-188} ${x+30} ${y-164}Q${x+60} ${y-168} ${x+66} ${y-142}V${y-40}Z`,VANG,y-188,y-40,2.8);hop(x-46,y-146,92,74,12,DO,2.2);bau(x,y-164,10,10,DO,1.9);C(x-3,y-167,3,'#fff9');
  for(const d of[-1,1]){net(`M${x+d*12} ${y-126}Q${x+d*38} ${y-134} ${x+d*32} ${y-114}T${x+d*14} ${y-92}`,5,VANG);C(x+d*12,y-126,4.4,VANG)}bau(x,y-110,12,12,'#fff0b0',1.8);
  hop(x-58,y-78,116,30,9,'#ff6a6a',2.3);V.loang(x-46,y-73,60,4);for(const d of[-1,1]){hop(x+d*66-13,y-102,26,64,8,'#ffd85c',2.3);bau(x+d*66,y-104,14,9,VANG,2);hoa(x+d*66,y-70,6,DO,'#fff0b0',0)}};
 const calligraphy=(x,y)=>{desk(x,y,214);hop(x-72,y-116,130,48,5,'#ffffff',1.8);hop(x-66,y-111,118,38,3,'#ff5a5a',1.3);T('Phúc',x-7,y-82,27,'#ffe9a8','Lobster');que([[x+66,y-84],[x+82,y-122]],4,GO);hinh(`M${x+61} ${y-76}L${x+69} ${y-90}L${x+72} ${y-86}Z`,'#4a3a4a',y-90,y-76,1.2);hop(x+72,y-90,26,13,5,'#6a5a80',1.7);E(x+85,y-87,8,2.6,'#3a2a48')};
 const altar=(x,y)=>{desk(x,y,214);hop(x-58,y-146,116,68,[34,34,6,6],VANG,2.4);hop(x-48,y-137,96,54,[28,28,4,4],DO,1.7);hoa(x,y-112,15,'#ffc4da','#ffd23c');hinh(`M${x-22} ${y-98}H${x+22}Q${x+24} ${y-80} ${x+12} ${y-76}H${x-12}Q${x-24} ${y-80} ${x-22} ${y-98}Z`,VANG,y-98,y-76,2);for(const q of[-9,0,9]){L([[x+q,y-98],[x+q,y-124]],2.2,'#c9604a');C(x+q,y-125,2.4,'#ff9a3d')}
  for(const d of[-1,1]){bau(x+d*78,y-80,25,5,'#ffe0a0',1.6);for(const [a,b,m] of[[-10,-90,CAM],[3,-91,DO],[13,-88,LUC],[-2,-101,VANG]])bau(x+d*78+a,y+b,8,7.6,m,1.5);hop(x+d*46-4,y-104,8,26,3,DO,1.4);hinh(`M${x+d*46-4} ${y-106}Q${x+d*46} ${y-120} ${x+d*46+4} ${y-106}Z`,'#ffb52e',y-118,y-106,1.2)}};
 const hangingMap=(x,y)=>{for(const d of[-1,1])hop(x+d*112-5,y-30,10,32,4,GO,1.8);hop(x-134,y-104,268,84,9,GO,2.4);const p=hop(x-126,y-97,252,70,6,'#ffeac4',1.6);trong(p,()=>{for(let i=0;i<9;i++)hop(x-120+i*28,y-92+(i%3)*8,22,28,3,[HONG,LUC,LAM,CAM,'#a070dc'][i%5],1.1);R(x-126,y-46,252,8,'#ffffffc0')});L([[x-108,y-42],[x-52,y-42],[x-24,y-56],[x+34,y-56],[x+58,y-42],[x+108,y-42]],3.4,DO);for(const q of[-108,-24,34,108]){const b=Math.abs(q)<50?-56:-42;bau(x+q,y+b,5,5,VANG,1.5)}label('Sơ đồ phố',x,y-20,110)};
 const plans={
  'buu-dien':{
   props:[[260,430,95,85,mailSort],[260,660,72,90,mailBox],[940,410,100,65,(x,y)=>display(x,y,190,'map')],[940,640,65,40,tea],[810,690,27,25,(x,y)=>chair(x,y)],[1070,690,27,25,(x,y)=>chair(x,y)],[450,690,27,25,(x,y)=>vase(x,y,VANG)],[600,398,112,68,letterStand]],
   action:'Viết thiệp chúc Tết',title:'Quầy gửi thiệp',copy:'Chọn lời chúc. Bưu điện sẽ đóng dấu và lưu thiệp vào sổ tay du xuân của bạn.',choices:['An khang thịnh vượng','Vạn sự như ý','Gia đình bình an'],
   extras:[[260,489,'Xem khu phân loại','Mỗi lá thư được phân loại theo địa chỉ nhận, trước khi chuyển đến nơi phát.'],[940,470,'Xem bản đồ bưu chính','Những tuyến vận chuyển giúp lời chúc đi đến khắp mọi miền.'],[940,695,'Ngồi chờ','Hãy nghỉ chân một lát trước khi tiếp tục hành trình.']]
  },
  'dinh-doc-lap':{
   props:[[600,470,154,107,(x,y)=>{for(const q of[-100,-50,0,50,100])chair(x+q,y-84,'#59b9c4');bong(x,y+2,150,9);hop(x-146,y-96,292,96,40,toi(GO,.1),2.6);hop(x-146,y-106,292,94,40,'#f0a868',2.5);hop(x-128,y-95,256,70,30,'#ffc48a',1.8);for(const q of[-86,86])book(x+q,y-42,q<0?LUC:LAM);chau(x,y-42,30,20,'#4aa7d8');tan([[x-10,y-70,10],[x+10,y-70,10],[x,y-80,11]],LA,1.6);for(const [a,b,m] of[[-10,-74,HONG],[9,-73,VANG],[0,-84,DO]])hoa(x+a,y+b,5,m,'#fff0b0');for(const q of[-100,-50,0,50,100])chair(x+q,y+20,'#59b9c4')}],[220,417,100,73,(x,y)=>display(x,y,190,'radio')],[980,417,100,73,(x,y)=>display(x,y,190,'model')],[220,665,90,75,(x,y)=>display(x,y,170,'map')],[980,665,85,40,tea]],
   action:'Tham quan phòng họp',title:'Hướng dẫn tham quan',copy:'Quan sát bàn họp, các hàng ghế và khu thông tin. Dinh là công trình lịch sử; hãy xem hiện vật qua mô hình và giữ trật tự.',choices:['Hoàn tất chuyến tham quan'],
   extras:[[220,482,'Tìm hiểu phòng thông tin','Góc mô phỏng thiết bị liên lạc và bàn làm việc.'],[980,482,'Xem mô hình kiến trúc','Mặt đứng Dinh có nhịp cột đứng và các dải ngang đặc trưng.'],[220,725,'Xem sơ đồ tham quan','Sảnh chính, khu làm việc và các phòng hội họp được trình bày thành từng khu.']]
  },
  'nha-hat':{
   props:[[285,540,174,55,(x,y)=>{for(let i=0;i<5;i++)chair(x-132+i*65,y)}],[915,540,174,55,(x,y)=>{for(let i=0;i<5;i++)chair(x-132+i*65,y)}],[285,650,174,55,(x,y)=>{for(let i=0;i<5;i++)chair(x-132+i*65,y)}],[915,650,174,55,(x,y)=>{for(let i=0;i<5;i++)chair(x-132+i*65,y)}],[230,775,90,40,(x,y)=>{desk(x,y,180);for(let i=0;i<3;i++)envelope(x-48+i*48,y-79);label('Chương trình',x,y-22,152)}],[970,775,37,32,vase]],
   action:'Nhận chương trình văn nghệ',title:'Sảnh nhà hát',copy:'Suất văn nghệ xuân mở sau 18 giờ. Bạn có thể xem chương trình hoặc ngồi tại các dãy ghế. Hãy giữ lại tờ chương trình làm kỷ niệm.',choices:['Lưu chương trình xuân'],
   extras:[[600,445,'Xem chương trình',null],[285,595,'Ngồi ghế trái','Dãy ghế trái. Bạn đang thưởng thức không khí khán phòng.'],[915,595,'Ngồi ghế phải','Dãy ghế phải. Chương trình mở từ 18 giờ.']]
  },
  'thai-hoa':{
   props:[[600,450,140,83,throne],[220,420,95,74,(x,y)=>display(x,y,176,'book')],[980,420,95,74,(x,y)=>display(x,y,176,'model')],[200,690,38,35,(x,y)=>vase(x,y,VANG)],[1000,690,38,35,(x,y)=>vase(x,y,VANG)]],
   action:'Tìm hiểu nghi lễ',title:'Điện Thái Hòa',copy:'Điện chính gắn với nghi lễ triều đình. Hãy ngắm mô hình ngai, cột son và hoa văn trang trí, không chạm vào hiện vật.',choices:['Lưu dấu tham quan cung đình'],
   extras:[[220,485,'Ngắm họa tiết','Hoa văn chạm khắc và sắc son vàng là nguồn cảm hứng cho gian trưng bày này.'],[980,485,'Xem mô hình điện','Mô hình minh họa cách bố trí điện chính và mái ngói cung đình.']]
  },
  'thien-mu':{
   props:[[600,445,110,68,altar],[235,400,68,55,(x,y)=>{bong(x,y+2,60,7);hop(x-56,y-14,112,16,5,'#cfc3d6',2);hop(x-46,y-26,92,15,5,'#efe4f2',2);for(let j=0;j<6;j++){const w=76-j*10,b=y-25-j*22;hop(x-w/2,b-21,w,21,3,j%2?'#ffc3a0':'#ffb08a',1.8);cuaVom(x-5,b-16,10,16);V.chung.roof(x-w/2-4,b-19,w+8,13,j%2?NGOI:'#e0607a')}que([[x,y-160],[x,y-176]],2.6,GO);bau(x,y-168,4.4,3.4,VANG,1.3);bau(x,y-177,3.6,4.4,VANG,1.3)}],[235,660,40,32,(x,y)=>vase(x,y,VANG)],[965,670,60,24,(x,y)=>{K.ghe&&(g.save(),g.translate(x,y),g.scale(1.25,1.25),K.ghe(),g.restore())}]],
   action:'Gửi lời chúc bình an',title:'Vãn cảnh đầu xuân',copy:'Giữ không gian yên tĩnh. Chọn một lời chúc để ghi vào sổ du xuân của bạn.',choices:['Gia đình bình an','Tâm an, năm mới tốt lành','Mọi người khỏe mạnh'],
   extras:[[235,465,'Ngắm tháp','Mô hình tháp Phước Duyên gợi nhắc cảnh quan chùa Thiên Mụ.'],[965,620,'Ngắm hồ sen','Dừng chân bên mặt nước, giữ yên tĩnh và thưởng thức cảnh xuân.']],
   water:[965,486,120,111]
  },
  'chua-cau':{
   props:[[220,365,65,32,(x,y)=>lanterns(x,y,DO)],[980,365,65,32,(x,y)=>lanterns(x,y,VANG)],[220,670,83,50,(x,y)=>{desk(x,y,170);for(let i=0;i<3;i++){const a=x-50+i*50,m=[DO,HONG,VANG][i];E(a,y-80,20,5,'#fff0a0a0');for(const q of[-1,1])E(a+q*11,y-84,7,9,m,q*.7);bau(a,y-83,15,8,sang(m,.2),1.7);E(a,y-96,6,9,'#fff0a0');E(a,y-95,3,5.4,CAM)}}],[980,670,80,45,(x,y)=>display(x,y,170,'map')]],
   action:'Thả hoa đăng',title:'Hoa đăng phố Hội',copy:'Chọn màu hoa đăng. Một chiếc đèn sẽ xuất hiện và trôi bên dòng nước trong cảnh.',choices:['Đỏ','Vàng','Hồng'],
   extras:[[220,725,'Xem đèn hoa đăng','Những chiếc đèn nhỏ được thả để gửi gắm điều ước đầu xuân.'],[980,725,'Xem kiến trúc cầu','Cầu có mái che và lối qua suối, là hình ảnh quen thuộc của phố Hội.']],
   river:true
  },
  'tan-ky':{
   props:[[600,480,70,50,tea],[230,390,90,75,cabinet],[970,390,95,68,(x,y)=>display(x,y,180,'book')],[230,660,72,42,(x,y)=>{chair(x-32,y);chair(x+32,y)}],[970,660,95,65,(x,y)=>{desk(x,y,180,GO,0);hop(x-34,y-116,44,38,7,'#5cb85a',2);R(x-14.4,y-115,5,36,'#ffeaa0');R(x-33,y-100,42,5,'#ffeaa0');bau(x+48,y-80,26,6,DO,1.7);for(const [a,b,m] of[[36,-88,CAM],[48,-90,VANG],[60,-88,HONG],[42,-98,LUC],[54,-99,CAM]])bau(x+a,y+b,7,6.8,m,1.3);bau(x-62,y-80,18,5,KEM,1.5);for(let i=0;i<6;i++)bau(x-74+i*5,y-84-(i%2)*4,4,3.8,[HONG,VANG,LUC][i%3],1)}]],
   action:'Thưởng trà nhà cổ',title:'Chén trà đầu năm',copy:'Trong gian nhà cổ, mời bạn chọn một chén trà và lưu kỷ niệm chuyến đi.',choices:['Trà sen','Trà xanh','Trà gừng'],
   extras:[[230,460,'Xem tủ gỗ','Gỗ và các chi tiết chạm khắc gợi vẻ ấm cúng của nhà phố cổ.'],[970,460,'Xem gian sinh hoạt','Gian sau được bố trí như một không gian sinh hoạt gia đình.']]
  },
  'phuc-kien':{
   props:[[600,448,87,42,(x,y)=>lanterns(x,y,({Đỏ:DO,Vàng:VANG,Xanh:LUC})[heritageMemory['phuc-kien']]||DO)],[235,400,72,45,(x,y)=>lanterns(x,y,VANG)],[965,400,95,73,(x,y)=>display(x,y,180,'model')],[235,660,65,40,(x,y)=>lanterns(x,y,LUC)],[965,660,39,35,vase]],
   action:'Trang trí đèn lồng',title:'Đèn lồng hội quán',copy:'Chọn màu đèn để trang trí gian chính. Màu bạn chọn sẽ được lưu và hiện lại khi quay về.',choices:['Đỏ','Vàng','Xanh'],
   extras:[[235,465,'Xem đèn lồng','Các kiểu đèn và sắc màu làm không gian ngày Tết thêm ấm áp.'],[965,465,'Ngắm mái hội quán','Mái ngói nhiều tầng và các đường nét trang trí được cách điệu trong game.']]
  },
  'van-mieu':{
   props:[[600,462,110,68,calligraphy],[225,415,95,80,cabinet],[975,415,90,70,(x,y)=>{for(const [q,z] of[[-44,.86],[44,.86],[0,1]]){g.save();g.translate(x+q,q?y-26:y);g.scale(z,z);bong(0,2,44,6);for(const a of[-26,24])bau(a,-3,8,5,'#a9d8b0',1.5);bau(38,-13,10,8.4,'#a9d8b0',1.8);C(41,-15,2,'#3a2038');C(42,-16,.8,'#fff');hinh('M-36 -2Q-34 -24 0 -24Q34 -24 34 -2Q0 5 -36 -2Z','#7cc48e',-24,2,2.1);hop(-23,-112,46,92,[20,20,4,4],'#d8cbe0',2.3);hop(-16,-96,32,68,4,'#efe4f2',1.4);for(let i=0;i<4;i++)for(let j=0;j<5;j++)R(-12+i*7,-90+j*12,3.4,7,'#a795b4');hoa(0,-103,4.6,DO,VANG,0);g.restore()}}],[225,665,80,58,(x,y)=>display(x,y,160,'book')],[975,665,83,52,calligraphy]],
   action:'Xin chữ đầu năm',title:'Thư pháp Văn Miếu',copy:'Chọn một chữ đầu năm. Chữ sẽ được giữ lại trong sổ du xuân.',choices:['Phúc','Lộc','Thọ','An','Tâm','Học'],
   extras:[[225,485,'Xem gian sách','Gian sách gợi nhắc truyền thống học hành và hiếu học.'],[975,485,'Tìm hiểu bia đá','Các bia đá là nguồn tư liệu gợi nhắc truyền thống khoa cử và tôn vinh người hiền tài.']]
  },
  'ngoc-son':{
   props:[[600,420,112,75,altar],[250,410,91,52,(x,y)=>display(x,y,170,'book')],[950,410,91,52,(x,y)=>display(x,y,170,'map')],[250,650,91,52,(x,y)=>display(x,y,170,'book')],[950,650,62,27,(x,y)=>{g.save();g.translate(x,y);K.ghe();g.restore()}]],
   action:'Dâng lời chúc bình an',title:'Viếng Đền Ngọc Sơn',copy:'Đứng trước gian thờ và gửi lời chúc đầu năm. Giữ trật tự, không chạm vào đồ thờ.',choices:['Gia đình bình an','Học hành tiến tới','Một năm thuận lợi'],
   extras:[[250,475,'Tìm hiểu gian thờ','Đền thờ Đức Thánh Trần, Văn Xương và các bậc hiền tài.'],[950,475,'Tìm hiểu Hồ Hoàn Kiếm','Cầu Thê Húc nối bờ hồ với đảo Ngọc, nơi đặt đền.'],[250,720,'Tìm hiểu rùa Hồ Gươm','Rùa Hồ Gươm gắn với truyền thuyết hoàn kiếm và cảnh quan của hồ.'],[950,710,'Nghỉ chân','Mời bạn ngồi nghỉ trong sân đền.']]
  },
  'o-quan-chuong':{
   props:[[600,420,106,61,(x,y)=>{bong(x,y+2,112,8);K.vach(x-104,y-92,208,92,'#f09a78',7,3);for(let q=-104;q<100;q+=30)hop(x+q,y-106,22,18,3,'#ffb090',1.8);for(const q of[-68,68])cuaVom(x+q-16,y-54,32,54);cuaVom(x-26,y-72,52,72);hop(x-42,y-134,84,38,4,'#ffe0a6',2);for(const q of[-30,10])cuaSo(x+q,y-124,20,24,0);V.chung.roof(x-50,y-130,100,28,NGOI);for(const q of[-1,1]){den(x+q*42,y-52,.8);quat(x+q*98,y+3,.8)}}],[225,420,95,72,(x,y)=>display(x,y,180,'map')],[975,420,95,72,(x,y)=>{desk(x,y,180);for(let i=0;i<3;i++){const a=x-79+i*54;hop(a,y-122,50,42,4,'#ffffff',1.8);const p=hop(a+4,y-118,42,27,3,['#bfeaff','#ffd9c4','#d9f5c0'][i],1);trong(p,()=>{E(a+25,y-90,28,9,'#8ad66e');if(i===0)cuaVom(a+18,y-110,14,20);else if(i===1)V.chung.roof(a+11,y-98,28,12,NGOI);else hoa(a+25,y-104,9,HONG,VANG)});R(a+8,y-87,22,2,'#c98a7a90')}}],[225,670,92,48,(x,y)=>hangingMap(x,y)],[975,670,80,48,(x,y)=>{desk(x,y,160);bau(x-38,y-79,24,6,'#ffe0a0',1.7);for(const [a,b,m] of[[-50,-88,CAM],[-38,-90,DO],[-26,-88,LUC],[-38,-100,VANG]])bau(x+a,y+b,8,7.6,m,1.5);hop(x+14,y-104,20,26,3,DO,1.6);hoa(x+24,y-91,5,VANG,'#fff0b0',0);hop(x+40,y-98,18,20,3,LUC,1.6)}]],
   action:'Khám phá cổng ô',title:'Phố cổ Hà Nội',copy:'Ô Quan Chưởng là một cổng ô còn lại trong không gian phố cổ. Xem mô hình, sơ đồ và lựa chọn một bưu ảnh lưu niệm.',choices:['Bưu ảnh cổng ô','Bưu ảnh phố Tết'],
   extras:[[225,485,'Xem sơ đồ phố','Khu mô phỏng các ngõ phố, tuyến đi bộ và vị trí cổng ô.'],[975,485,'Xem bộ bưu ảnh','Bộ ảnh cách điệu ghi lại không gian phố cổ vào ngày xuân.']]
  }
 };
 function ground(id){K.PHONG[id]();K.loiRa()}
 function objects(id,t){const p=plans[id],a=p.props.map(([x,y,w,h,draw])=>({x,y:y+(id==='dinh-doc-lap'&&x===600?20:0),d:()=>V.dan('diadanh-'+id+'-'+x+'-'+y+(id==='phuc-kien'?heritageMemory[id]||'':''),-200,-190,400,240,()=>{g.save();g.translate(-x,-y);draw(x,y);g.restore()},x,y)}));
  // Người thư ký động, hoa đăng trôi, màu đèn và chữ đã chọn hiển thị ngay trong phòng.
  for(const [a9,b9,n,ten] of D.npcs[id]||[])a.push({x:a9,y:b9,d:()=>{personAt(a9,b9,n,t);if(Math.hypot(x-a9,Y-b9)<125){V.hop(a9-62,b9+6,124,21,10,'#fff3dc',1.4);T(ten,a9,b9+20,11,'#8a2f3a')}}});
  if(id==='chua-cau'&&heritageMemory[id])a.push({x:450,y:480,d:()=>{const yy=290+(t/45)%450,col={Đỏ:'#d9524b',Vàng:'#eeb242',Hồng:'#f08cae'}[heritageMemory[id]]||'#eeb242';for(const x of[448,752]){E(x,yy,13,5,'#f8e1a366');V.hoa(x,yy-3,7,col)}}});
  if(id==='van-mieu'&&heritageMemory[id])a.push({x:600,y:468,d:()=>{V.hop(528,346,130,48,5,'#ffffff',1.8);V.hop(534,351,118,38,3,'#ff5a5a',1.3);T(heritageMemory[id],593,380,27,'#ffe9a8','Lobster')}});
  if(id==='tan-ky'&&heritageMemory[id])a.push({x:600,y:482,d:()=>{for(let i=0;i<5;i++){const u=(t/1200+i/5)%1;E(601+Math.sin(u*7+i)*9,432-u*35,3+u*4,3+u*4,`rgba(255,255,255,${.48*(1-u)})`)}}});
  if(id==='thien-mu'&&heritageMemory[id])a.push({x:600,y:445,d:()=>{for(let i=0;i<5;i++){const u=(t/2200+i*.2)%1;E(600+Math.sin(u*8+i)*9,350-u*37,2+u*4,2+u*4,`rgba(255,252,235,${.42*(1-u)})`)}}});
  if(id==='nha-hat'&&!phim)a.push({x:600,y:365,d:()=>{const night=isNight();T(night?'SẴN SÀNG BIỂU DIỄN':'HẸN BẠN LÚC 18:00',600,210,27,'#ffe0a2');T(night?'Đến lối giữa để xem chương trình':'Bấm đồng hồ trong Menu để đổi giờ',600,244,16,'#e8cfb0')}});
  return a
 }
 function blocked(id,x,y){const p=plans[id];if(x<55||x>1145||(id==='nha-hat'&&y<425))return true;if(p.water&&((x-p.water[0])/p.water[2])**2+((y-p.water[1])/p.water[3])**2<1)return true;if(p.river&&((x-600)/274)**2+((y-522)/290)**2<1&&(x<476||x>724))return true;return p.props.some(([a,b,w,h])=>Math.abs(x-a)<w&&y>b-h&&y<b+4)}
 function video(){MAN.splice(0,4,320,51,560,315);datPhim()}
 let clueAccount='',clues=new Set();
 function dinhClues(){const key=SAVE_KEY||'';if(key!==clueAccount){clueAccount=key;clues=new Set();try{for(const i of JSON.parse(localStorage.getItem('tet-dinh-clues:'+key)||'[]'))if(Number.isInteger(i)&&i>=0&&i<3)clues.add(i)}catch{}}return clues}
 function clueDinh(i){const [ten,question,options,correct,item]=D.choiDinh[i];show(ten,question,options.map((a,j)=>[a,()=>{
  if(j===correct){const c=dinhClues();c.add(i);try{localStorage.setItem('tet-dinh-clues:'+clueAccount,JSON.stringify([...c]))}catch{}show('Tìm thấy hiện vật',item+' · '+c.size+'/3 dấu khám phá.',[['Tiếp tục khám phá',close]])}
  else show('Chưa đúng','Hãy xem lại hiện vật và thử một lần nữa.',[['Thử lại',()=>clueDinh(i)],['Đóng',close]])
 }]).concat([['Đóng',close]]))}
 function thuThachDinh(record){const c=dinhClues();const missing=D.choiDinh.filter((_,i)=>!c.has(i)).map(a=>a[0]);
  show('Sưu tập hiện vật Dinh Độc Lập',c.size+'/3 dấu khám phá. '+(missing.length?'Hãy tới: '+missing.join(', ')+'.':'Bạn đã khám phá đủ ba khu trưng bày.'),missing.length?[['Đi khám phá',close]]:[['Nhận dấu nhà khám phá',()=>{close();record('Nhà khám phá Dinh Độc Lập')}],['Đóng',close]])
 }
 function spot(id,record){const p=plans[id],near=(a,b,r=78)=>Math.hypot(x-a,Y-b)<=r,at=D.landmarks[id].target;
  if(id==='dinh-doc-lap'&&near(...at,65))return['Thử thách khám phá Dinh',()=>thuThachDinh(record)];
  if(near(...at,65))return[p.action,()=>show(p.title,p.copy,[...p.choices.map(v=>[v,()=>{close();record(v)}]),['Đóng',close]])];
  for(const [i,[a,b,caption,copy]] of (p.extras||[]).entries())if(near(a,b,67))return[caption,()=>{
   if(id==='dinh-doc-lap')return clueDinh(i);
   if(id==='nha-hat'&&caption==='Xem chương trình'){if(phim){tatPhim();return}if(isNight())moPhim();else talkBox('Nhà hát','Chương trình mở từ 18 giờ. Bạn có thể tua giờ ở Menu.');return}
   if(id==='nha-hat'&&caption.startsWith('Ngồi')){x=a;Y=b;face='u'}talkBox(caption,copy)
  }];
  const n=D.npcs[id]?.find(n=>near(n[0],n[1],55));if(n)return globalThis.VUNGMIEN.npcTalkAt(n);
  return['Đi dạo',()=>{}]
 }
 return{ground,objects,blocked,spot,video,plans}
})();
