// Nội thất theo công năng. Từng phòng có sơ đồ, đồ vật, điểm tương tác và vật lưu niệm riêng.
// Các chi tiết kiến trúc là mô phỏng chibi, không phải bản vẽ di tích.
globalThis.DIADANH=(()=>{
 const D=VUNG_DATA,V=CANHVE,W=D.IW,H=D.IH;
 const label=(t,a,b,w=160)=>V.bienGo(t,a,b,w,28,t.length>20?12:15,'#9f583c');
 const tile=(a,b,w,h,c1,c2,sz=56)=>{R(a,b,w,h,c1);for(let y=0;y<h;y+=sz)for(let x=0;x<w;x+=sz){const ww=Math.min(sz-2,w-x-1),hh=Math.min(sz-2,h-y-1);if(ww>1&&hh>1){box(a+x+1,b+y+1,ww,hh,3,(x/sz+y/sz)%2===0?c2:V.sang(c1,.055));if(ww>14&&hh>10)box(a+x+6,b+y+5,ww*.47,2,1,'#ffffff50')}}};
 const rug=(a,b,w,h,c='#ae5c45')=>{V.hop(a,b,w,h,12,c,1.8);V.hop(a+9,b+9,w-18,h-18,8,V.sang(c,.22),1.4);for(let i=0;i<h-36;i+=46){V.hoa(a+19,b+19+i,4.5,'#ffe2a1');V.hoa(a+w-19,b+19+i,4.5,'#ffe2a1')}};
 const wall=(title,sub,c='#fde3b8',floor='#ecd6ad',accent='#bc865a')=>{
  R(0,0,W,H,floor);V.hop(22,17,W-44,850,19,floor,3);V.hop(23,17,W-46,205,15,c,3);
  V.hop(36,169,W-72,31,6,V.sang(accent,.33),1.3);for(let i=0;i<15;i++)R(53+i*76,176,56,2,'#ffffff6a');V.hop(36,198,W-72,21,6,accent,2);T(title,600,84,30,'#8a4635');T(sub,600,119,16,'#9c6a4a');
  for(const a of[140,1060]){V.cuaSo(a-44,66,88,108,0);V.den(a,188,.85)}
 };
 const exit=()=>{V.hop(486,798,228,76,10,'#d4bf9c',2);T('LỐI RA',600,852,20,'#70482f');L([[575,861],[600,874],[625,861]],3,'#997154')};
 const zone=(a,b,w,h,c,txt)=>{V.hop(a,b,w,h,16,c,1.8);if(txt)T(txt,a+w/2,b+25,15,'#8e6045')};
 const desk=(x,y,w=190,c='#ae8058')=>{V.bong(x,y, w/2+7,12);V.hop(x-w/2,y-67,w,66,10,c,2);V.hop(x-w/2-4,y-77,w+8,18,6,V.sang(c,.24),2);for(const a of[x-w/2+10,x+w/2-22])V.hop(a,y-44,12,41,4,V.toi(c,.12),1.4)};
 const book=(x,y,c='#c2764f')=>{V.hop(x-20,y-28,40,28,4,c,1.5);R(x-16,y-24,31,20,'#faf0d2');L([[x,y-24],[x,y-6]],1.5,'#be936d');for(let i=0;i<3;i++){R(x-13,y-20+i*5,10,1.5,'#b69471');R(x+3,y-20+i*5,10,1.5,'#b69471')}};
 const envelope=(x,y,col='#fff4d6')=>{V.hop(x-19,y-23,38,25,4,col,1.5);L([[x-17,y-20],[x,y-7],[x+17,y-20]],1.4,'#b58a6d');V.hop(x+9,y-20,6,6,2,'#d77c55',1)};
 const chair=(x,y,col='#b75b48')=>{V.bong(x,y,28,7);V.hop(x-24,y-51,48,37,8,col,2);V.hop(x-27,y-24,54,22,7,V.sang(col,.17),2);for(const a of[x-21,x+15])V.cot(a,y-5,6,9,'#956649')};
 const vase=(x,y,c='#f7a9c3')=>{V.chau(x,y,35,28,'#d18a64');L([[x,y-28],[x,y-74]],3,'#719e59');for(const a of[-15,0,15]){L([[x,y-43],[x+a,y-69]],2,'#719e59');V.hoa(x+a,y-73,8,c)}};
 const cabinet=(x,y,w=175,c='#9c6848')=>{V.hop(x-w/2,y-135,w,135,9,c,2.5);for(let j=0;j<3;j++){V.hop(x-w/2+8,y-126+j*40,w-16,33,5,'#f2d7aa',1.4);for(let i=0;i<4;i++)V.hop(x-w/2+14+i*(w-28)/4,y-119+j*40,(w-35)/4,23,3,['#dca873','#ce7863','#a5b7a0','#e4c18a'][i],1.1)}};
 const personAt=(x,y,n,t)=>tuong({n},x,y,.66,t);
 const lanterns=(x,y,col='#c95748')=>{V.cot(x-65,y-120,7,120,'#986344');V.cot(x+58,y-120,7,120,'#986344');L([[x-62,y-119],[x+62,y-119]],4,'#966344');for(let i=0;i<3;i++)V.den(x-40+i*40,y-94,1,col)};
 const letterStand=(x,y)=>{desk(x,y,218,'#d09a63');for(let i=0;i<4;i++)envelope(x-72+i*47,y-77);label('Gửi thiệp',x,y-28,145)};
 const mailSort=(x,y)=>{cabinet(x,y,184,'#a67350');for(let i=0;i<3;i++)envelope(x-53+i*52,y-13);label('Phân loại thư',x,y+13,160)};
 const mailBox=(x,y)=>{V.hop(x-41,y-116,82,116,13,'#d2a34b',2.5);V.hop(x-33,y-106,66,71,9,'#e7be61',1.5);V.hop(x-23,y-85,46,7,3,'#78513c',1.5);envelope(x,y-46);T('THƯ',x,y-20,15,'#7c553a')};
 const display=(x,y,w,kind)=>{desk(x,y,w,'#b08059');V.hop(x-w/2+7,y-126,w-14,54,8,'#c6e2df',2);if(kind==='radio'){for(const q of[-40,30]){V.hop(x+q-26,y-112,52,31,5,'#8b7a63',1.6);V.bau(x+q+10,y-97,5,5,'#d9c6a7',1);for(let j=0;j<3;j++)R(x+q-20,y-106+j*7,19,2,'#d8b995')}}
  else if(kind==='model'){V.hop(x-48,y-108,96,32,4,'#e4d9ba',1.5);for(let i=0;i<7;i++)R(x-43+i*13,y-103,7,19,'#a4b5a8');V.hop(x-52,y-111,104,6,3,'#fff0cc',1)}
  else if(kind==='map'){V.hop(x-70,y-114,140,35,5,'#fce8bc',1.5);L([[x-59,y-94],[x-22,y-104],[x+2,y-91],[x+53,y-102]],3,'#b45f4f');for(const q of[-59,-22,2,53])C(x+q,y-97,3,'#448b78')}
  else for(let i=0;i<3;i++)book(x-45+i*45,y-78,'#c58551')
 };
 const tea=(x,y)=>{V.bau(x,y-30,61,31,'#ad754a',2);for(const q of[-44,44])V.cot(x+q-5,y-22,10,20,'#996343');V.bau(x,y-39,17,12,'#b6dbc7',2);V.cot(x-3,y-57,6,12,'#86bcae');for(const q of[-33,33]){V.bau(x+q,y-31,10,7,'#e7f0cc',1.8);E(x+q,y-33,6,3,'#b98253')}};
 const throne=(x,y)=>{V.hop(x-133,y-37,266,38,8,'#b17e46',2.5);V.hop(x-115,y-51,230,18,6,'#e7bd72',2);V.hop(x-58,y-152,116,115,12,'#d5a647',2.5);V.hop(x-45,y-136,90,58,8,'#bf5343',2);V.hop(x-67,y-79,134,30,8,'#e8c176',2);for(const q of[-72,48])V.cot(x+q,y-103,24,54,'#d2a34d');V.hoa(x,y-110,13,'#f3d38c')};
 const bridge=(x,y)=>{V.hop(x-115,y-160,230,160,18,'#d8ad7c',2);for(let j=0;j<10;j++)R(x-110,y-155+j*16,220,2,'#a87651');for(const q of[-109,109]){L([[x+q,y-140],[x+q,y+2]],7,'#b44f42');for(let i=0;i<5;i++)V.cot(x+q-4,y-142+i*30,8,35,'#bc5546')}};
 const calligraphy=(x,y)=>{desk(x,y,214,'#a6734d');V.hop(x-68,y-102,136,47,5,'#fff0c7',1.6);T('Phúc',x-6,y-71,24,'#65412d','Dancing Script');L([[x+27,y-108],[x+50,y-71]],4,'#724b36');V.bau(x+55,y-68,12,6,'#65504a',1.4)};
 const altar=(x,y)=>{desk(x,y,204,'#98613e');V.hop(x-56,y-132,112,66,9,'#cead71',2);V.bau(x,y-71,26,13,'#e0ae68',2);for(const q of[-9,0,9])L([[x+q,y-78],[x+q,y-108]],2,'#c87553');for(const q of[-75,75])vase(x+q,y-74,'#ffe09b')};
 const pond=(x,y,w,h)=>{V.bau(x,y,w+12,h+10,'#c9b38e',2);V.bau(x,y,w,h,'#76bdbc',2);for(let i=0;i<22;i++)E(x+(rnd(i+53)-.5)*w*1.6,y+(rnd(i+9)-.5)*h*1.3,11,1.8,'#e6ffec88')};
 const hangingMap=(x,y)=>{V.hop(x-130,y-72,260,72,6,'#e8ca90',2);for(let i=0;i<8;i++){V.hop(x-117+i*29,y-64+(i%2)*9,24,43,3,'#cdb18c',1.2)}L([[x-113,y-25],[x-52,y-39],[x+10,y-25],[x+60,y-49],[x+112,y-30]],4,'#b25b41');for(const q of[-113,-52,10,60,112])C(x+q,y-30,4,'#588e80')};
 const gardenDots=(a,b,w,c)=>{for(let i=0;i<Math.floor(w/52);i++){let x=a+i*52;V.hop(x-16,b-8,34,16,7,'#98b76d',1.2);V.hoa(x,b-1,4.5,c)}};
 const plans={
  'buu-dien':{
   bg(){wall('BƯU ĐIỆN THÀNH PHỐ','Sảnh giao dịch và khu gửi thư','#f9dfab','#e9d6ad','#ba9164');tile(37,223,1126,569,'#f7e3bd','#e5cda8',52);rug(502,220,196,567,'#b8a575');for(const a of[340,860]){V.cuaVom(a-55,123,110,95,'#a7c5ba')}V.bau(600,165,28,28,'#fff4d5',2);L([[600,146],[600,165],[613,171]],2.5,'#8a6642');zone(90,245,340,491,'#edd5ad','');zone(770,245,340,491,'#edd5ad','');T('Khu phân loại',260,263,15,'#8e6045');T('Khu chờ & gửi thư',940,263,15,'#8e6045');for(const a of[410,790]){V.cot(a-6,218,12,104,'#d6b181');V.hop(a-15,306,30,14,4,'#ecce9c',1.6)}},
   props:[[260,430,95,85,mailSort],[260,660,72,90,mailBox],[940,410,100,65,(x,y)=>display(x,y,190,'map')],[940,640,65,40,tea],[810,690,27,25,(x,y)=>chair(x,y,'#a97c52')],[1070,690,27,25,(x,y)=>chair(x,y,'#a97c52')],[450,690,27,25,(x,y)=>vase(x,y,'#ffd585')],[600,398,112,68,letterStand]],
   action:'Viết thiệp chúc Tết',title:'Quầy gửi thiệp',copy:'Chọn lời chúc. Bưu điện sẽ đóng dấu và lưu thiệp vào sổ tay du xuân của bạn.',choices:['An khang thịnh vượng','Vạn sự như ý','Gia đình bình an'],
   extras:[[260,489,'Xem khu phân loại','Mỗi lá thư được phân loại theo địa chỉ nhận, trước khi chuyển đến nơi phát.'],[940,470,'Xem bản đồ bưu chính','Những tuyến vận chuyển giúp lời chúc đi đến khắp mọi miền.'],[940,695,'Ngồi chờ','Hãy nghỉ chân một lát trước khi tiếp tục hành trình.']]
  },
  'dinh-doc-lap':{
   bg(){wall('DINH ĐỘC LẬP','Sảnh tham quan · Phòng họp · Khu thông tin','#e7e8d4','#e4e0cb','#a89a74');tile(37,223,1126,568,'#eae8d5','#d6d3bc',48);rug(390,243,420,535,'#a55f4e');zone(85,252,278,512,'#e9ddbd','Phòng thông tin');zone(837,252,278,512,'#e9ddbd','Kiến trúc & tư liệu');for(const a of[340,860])V.cuaSo(a-65,132,130,61,0);for(const a of[400,800]){V.hop(a-10,221,20,145,5,'#c3b995',2);V.hop(a-19,351,38,16,5,'#d7ceb3',1.7)}},
   props:[[600,470,154,107,(x,y)=>{V.hop(x-143,y-106,286,106,31,'#ac7a55',2.5);V.hop(x-130,y-99,260,89,25,'#e1ae77',2);for(const q of[-96,-48,0,48,96]){chair(x+q,y-112,'#5e8b85');chair(x+q,y+17,'#5e8b85')}for(const q of[-84,0,84])book(x+q,y-43);label('Phòng họp',x,y-49,148)}],[220,417,100,73,(x,y)=>display(x,y,190,'radio')],[980,417,100,73,(x,y)=>display(x,y,190,'model')],[220,665,90,75,(x,y)=>display(x,y,170,'map')],[980,665,85,40,tea]],
   action:'Tham quan phòng họp',title:'Hướng dẫn tham quan',copy:'Quan sát bàn họp, các hàng ghế và khu thông tin. Dinh là công trình lịch sử; hãy xem hiện vật qua mô hình và giữ trật tự.',choices:['Hoàn tất chuyến tham quan'],
   extras:[[220,482,'Tìm hiểu phòng thông tin','Góc mô phỏng thiết bị liên lạc và bàn làm việc.'],[980,482,'Xem mô hình kiến trúc','Mặt đứng Dinh có nhịp cột đứng và các dải ngang đặc trưng.'],[220,725,'Xem sơ đồ tham quan','Sảnh chính, khu làm việc và các phòng hội họp được trình bày thành từng khu.']]
  },
  'nha-hat':{
   bg(){R(0,0,W,H,'#342940');V.hop(26,22,1148,852,16,'#8f4650',3);V.hop(43,35,1114,360,14,'#3d334b',3);for(const a of[65,1015]){V.hop(a,48,120,310,15,'#a64346',2);for(let i=0;i<5;i++)R(a+7+i*22,55,12,289,'#7d3540')};V.hop(308,39,584,339,7,'#e2b96a',3);R(320,51,560,315,'#191929');T('NHÀ HÁT THÀNH PHỐ',600,30,19,'#ffdfab');V.hop(90,376,1020,44,10,'#d3ab70',2);T('SÂN KHẤU VĂN NGHỆ',600,404,16,'#63452f');tile(48,422,1104,368,'#e3bf9c','#d5a989',48);rug(489,423,222,358,'#a34848');T('Lối giữa',600,690,14,'#f4d8a6');},
   props:[[285,540,174,55,(x,y)=>{for(let i=0;i<5;i++)chair(x-132+i*65,y,'#ad4351')}],[915,540,174,55,(x,y)=>{for(let i=0;i<5;i++)chair(x-132+i*65,y,'#ad4351')}],[285,650,174,55,(x,y)=>{for(let i=0;i<5;i++)chair(x-132+i*65,y,'#ad4351')}],[915,650,174,55,(x,y)=>{for(let i=0;i<5;i++)chair(x-132+i*65,y,'#ad4351')}],[230,775,90,40,(x,y)=>{desk(x,y,180,'#bd875e');for(let i=0;i<3;i++)envelope(x-48+i*48,y-79);label('Chương trình',x,y-22,152)}],[970,775,37,32,vase]],
   action:'Nhận chương trình văn nghệ',title:'Sảnh nhà hát',copy:'Suất văn nghệ xuân mở sau 18 giờ. Bạn có thể xem chương trình hoặc ngồi tại các dãy ghế. Hãy giữ lại tờ chương trình làm kỷ niệm.',choices:['Lưu chương trình xuân'],
   extras:[[600,445,'Xem chương trình',null],[285,595,'Ngồi ghế trái','Dãy ghế trái. Bạn đang thưởng thức không khí khán phòng.'],[915,595,'Ngồi ghế phải','Dãy ghế phải. Chương trình mở từ 18 giờ.']]
  },
  'thai-hoa':{
   bg(){R(0,0,W,H,'#b98661');V.hop(24,24,1152,851,18,'#deab83',3);tile(37,222,1126,570,'#e8bd96','#dca882',48);R(35,34,1130,184,'#bc5949');for(const a of[130,275,925,1070]){V.hop(a-53,68,106,118,8,'#e0ae73',2);for(let i=1;i<5;i++)R(a-49+i*20,74,3,106,'#ba8155')};V.hop(420,43,360,123,11,'#e3c18a',2);T('ĐIỆN THÁI HÒA',600,103,29,'#8b4432');T('Nghi lễ cung đình',600,132,16,'#9b6041');V.chung.roof(39,66,1122,32,'#dca44c');rug(430,225,340,567,'#b84f42');for(const a of[110,380,820,1090])for(const b of[305,575]){V.cot(a-10,b-75,20,75,'#b9463d');V.hop(a-17,b-13,34,16,5,'#e1b66c',1.7);V.den(a,b-80,.8)}V.hop(125,288,205,440,12,'#e9c39a',1.5);V.hop(870,288,205,440,12,'#e9c39a',1.5);T('Hoa văn',220,311,15,'#8e6045');T('Mô hình',980,311,15,'#8e6045')},
   props:[[600,450,140,83,throne],[220,420,95,74,(x,y)=>display(x,y,176,'book')],[980,420,95,74,(x,y)=>display(x,y,176,'model')],[200,690,38,35,(x,y)=>vase(x,y,'#ffd793')],[1000,690,38,35,(x,y)=>vase(x,y,'#ffd793')]],
   action:'Tìm hiểu nghi lễ',title:'Điện Thái Hòa',copy:'Điện chính gắn với nghi lễ triều đình. Hãy ngắm mô hình ngai, cột son và hoa văn trang trí, không chạm vào hiện vật.',choices:['Lưu dấu tham quan cung đình'],
   extras:[[220,485,'Ngắm họa tiết','Hoa văn chạm khắc và sắc son vàng là nguồn cảm hứng cho gian trưng bày này.'],[980,485,'Xem mô hình điện','Mô hình minh họa cách bố trí điện chính và mái ngói cung đình.']]
  },
  'thien-mu':{
   bg(){R(0,0,W,H,'#b7d6a3');V.hop(24,23,1152,851,20,'#d5d7b0',3);for(const a of[45,1115]){V.hop(a,47,40,728,8,'#d8ba91',2);for(let y=70;y<750;y+=45)R(a+3,y,34,2,'#bca17c')};V.hop(86,36,1028,173,14,'#e9ddbc',2);V.chung.roof(105,91,990,46,'#b56f55');T('CHÙA THIÊN MỤ',600,124,30,'#8b593d');T('Sân chùa · Vãn cảnh đầu xuân',600,156,16,'#956c48');V.duongDa([[430,209,340,581],[90,510,1020,62]]);V.hop(100,253,276,489,23,'#b3ca94',2);V.hop(824,253,276,489,23,'#b3ca94',2);
    for(const a of[125,345,855,1075]){V.chau(a,305,31,20,'#ca916b');V.tan([[a-12,263,18],[a+12,263,18],[a,248,20]],'#7eb46e',1.6)}
    pond(965,486,120,111);for(let i=0;i<9;i++){let a=880+i*21,b=480+Math.sin(i*2)*50;E(a,b,9,4,'#72a36d');V.hoa(a,b-6,5,'#efa0b4')};V.hop(482,284,236,132,12,'#e4c9a0',2);V.chung.roof(469,309,262,40,'#b87658');for(const q of[505,695])V.cot(q-6,315,12,95,'#aa7453')},
   props:[[600,445,110,68,altar],[235,400,68,55,(x,y)=>{V.hop(x-48,y-40,96,39,8,'#b2ad94',2);for(let j=0;j<5;j++){V.hop(x-40+j*8,y-57-j*19,80-j*16,22,4,'#bf9275',1.7);V.chung.roof(x-44+j*8,y-56-j*19,88-j*16,15,'#bb7761')}}],[235,660,40,32,(x,y)=>vase(x,y,'#f3d787')],[965,670,60,24,(x,y)=>{desk(x,y,116,'#b2a27b');label('Nghỉ chân',x,y-22,125)}]],
   action:'Gửi lời chúc bình an',title:'Vãn cảnh đầu xuân',copy:'Giữ không gian yên tĩnh. Chọn một lời chúc để ghi vào sổ du xuân của bạn.',choices:['Gia đình bình an','Tâm an, năm mới tốt lành','Mọi người khỏe mạnh'],
   extras:[[235,465,'Ngắm tháp','Mô hình tháp Phước Duyên gợi nhắc cảnh quan chùa Thiên Mụ.'],[965,620,'Ngắm hồ sen','Dừng chân bên mặt nước, giữ yên tĩnh và thưởng thức cảnh xuân.']],
   water:[965,486,120,111]
  },
  'chua-cau':{
   bg(){R(0,0,W,H,'#e5cfa5');V.hop(25,25,1150,850,17,'#e8cda1',3);V.hop(35,40,1130,167,14,'#edc17e',2);T('CHÙA CẦU',600,98,32,'#92513b');T('Lối qua cầu và bến hoa đăng',600,130,17,'#9b6848');for(const a of[220,980])V.cuaSo(a-49,64,98,105,0);
    V.hop(48,257,356,510,18,'#e9ba83',2);V.hop(796,257,356,510,18,'#e9ba83',2);V.hop(415,238,370,550,25,'#7fbdc1',2);for(let i=0;i<65;i++)E(438+rnd(i+55)*330,260+rnd(i)*500,8+rnd(i)*10,1.8,'#dff2e4b0');V.hop(475,228,250,564,8,'#d6ae80',2);for(let j=0;j<31;j++)R(485,234+j*18,230,2,'#ac8056');for(const a of[476,724]){L([[a,250],[a,790]],5,'#a76145');for(let j=0;j<7;j++)V.cot(a-4,270+j*77,8,32,'#b66e4b')}T('Lối qua cầu',600,260,16,'#8e583d')},
   props:[[220,365,65,32,(x,y)=>lanterns(x,y,'#d15c48')],[980,365,65,32,(x,y)=>lanterns(x,y,'#e6a73f')],[220,670,83,50,(x,y)=>{desk(x,y,160,'#b78252');for(let i=0;i<3;i++)V.den(x-42+i*42,y-78,.8,['#f5b857','#ea8078','#72b6ad'][i])}],[980,670,80,45,(x,y)=>display(x,y,170,'map')]],
   action:'Thả hoa đăng',title:'Hoa đăng phố Hội',copy:'Chọn màu hoa đăng. Một chiếc đèn sẽ xuất hiện và trôi bên dòng nước trong cảnh.',choices:['Đỏ','Vàng','Hồng'],
   extras:[[220,725,'Xem đèn hoa đăng','Những chiếc đèn nhỏ được thả để gửi gắm điều ước đầu xuân.'],[980,725,'Xem kiến trúc cầu','Cầu có mái che và lối qua suối, là hình ảnh quen thuộc của phố Hội.']],
   river:true
  },
  'tan-ky':{
   bg(){wall('NHÀ CỔ TẤN KÝ','Gian trước · Sân trời · Gian sinh hoạt','#e4b67d','#d1a071','#986445');V.sanGo(37,222,1126,572);zone(85,253,290,512,'#e9bc85','Gian trước');zone(825,253,290,512,'#e9bc85','Gian sau');V.hop(418,252,364,176,14,'#b8ca98',2);for(const a of[465,735])vase(a,382,'#f3d387');rug(450,435,300,353,'#ba7952')},
   props:[[600,480,70,50,tea],[230,390,90,75,cabinet],[970,390,95,68,(x,y)=>display(x,y,180,'book')],[230,660,72,42,(x,y)=>{chair(x-32,y);chair(x+32,y)}],[970,660,95,65,(x,y)=>desk(x,y,180,'#aa744d')]],
   action:'Thưởng trà nhà cổ',title:'Chén trà đầu năm',copy:'Trong gian nhà cổ, mời bạn chọn một chén trà và lưu kỷ niệm chuyến đi.',choices:['Trà sen','Trà xanh','Trà gừng'],
   extras:[[230,460,'Xem tủ gỗ','Gỗ và các chi tiết chạm khắc gợi vẻ ấm cúng của nhà phố cổ.'],[970,460,'Xem gian sinh hoạt','Gian sau được bố trí như một không gian sinh hoạt gia đình.']]
  },
  'phuc-kien':{
   bg(){R(0,0,W,H,'#dba76e');V.hop(24,24,1152,851,18,'#e2b882',3);tile(37,222,1126,573,'#ebc79f','#ddad81',48);V.hop(42,35,1116,203,13,'#d98159',2);for(const a of[145,1055]){V.hop(a-72,77,144,116,8,'#e9c07e',2);for(let i=0;i<5;i++)R(a-63+i*26,90,3,91,'#b88852')};V.chung.roof(52,79,1096,48,'#579a78');V.hop(420,90,360,86,12,'#f0d4a4',2);T('HỘI QUÁN PHÚC KIẾN',600,128,27,'#914b37');T('Sân đèn lồng',600,153,15,'#a46846');V.hop(65,263,1070,477,25,'#edca97',2);V.hop(420,262,360,160,16,'#d4a269',2);for(const a of[470,730])V.cot(a-8,275,16,128,'#bb5144');V.chung.roof(430,294,340,46,'#4f9075');for(const a of[110,1090])for(const b of[318,588]){V.cot(a-5,b-81,10,81,'#b16046');V.den(a,b-70,.9,'#d55445')};V.duongDa([[474,432,252,352]]);gardenDots(130,730,940,'#ffc84a')},
   props:[[600,448,87,42,(x,y)=>lanterns(x,y,({Đỏ:'#cf4b44',Vàng:'#edaf3d',Xanh:'#4fad9a'})[heritageMemory['phuc-kien']]||'#cb5847')],[235,400,72,45,(x,y)=>lanterns(x,y,'#e8ac40')],[965,400,95,73,(x,y)=>display(x,y,180,'model')],[235,660,65,40,(x,y)=>lanterns(x,y,'#58a994')],[965,660,39,35,vase]],
   action:'Trang trí đèn lồng',title:'Đèn lồng hội quán',copy:'Chọn màu đèn để trang trí gian chính. Màu bạn chọn sẽ được lưu và hiện lại khi quay về.',choices:['Đỏ','Vàng','Xanh'],
   extras:[[235,465,'Xem đèn lồng','Các kiểu đèn và sắc màu làm không gian ngày Tết thêm ấm áp.'],[965,465,'Ngắm mái hội quán','Mái ngói nhiều tầng và các đường nét trang trí được cách điệu trong game.']]
  },
  'van-mieu':{
   bg(){R(0,0,W,H,'#b7ca97');V.hop(24,24,1152,851,18,'#d7c9a1',3);V.hop(36,35,1128,192,14,'#dcb58a',2);V.chung.roof(55,85,1090,47,'#ac6550');V.hop(423,96,354,79,10,'#f1d7a5',2);T('VĂN MIẾU',600,132,31,'#91513b');T('Xin chữ đầu năm',600,155,16,'#946542');
    for(const a of[159,1041]){V.hop(a-60,96,120,92,8,'#c48864',2);T(a<600?'HỌC':'LỄ',a,155,28,'#ffe6b1','Dancing Script')};V.duongDa([[409,225,382,566],[62,505,1076,63]]);V.hop(74,253,296,470,23,'#c1ce9e',2);V.hop(830,253,296,470,23,'#c1ce9e',2);for(const a of[130,1070]){V.chau(a,305,38,23,'#ce956b');V.tan([[a-13,251,22],[a+13,251,22],[a,235,23]],'#75ac6f',1.6)};V.hop(475,270,250,145,11,'#e7c794',2);V.chung.roof(462,310,276,41,'#b46e53');for(const a of[487,713])V.cot(a-5,313,10,95,'#b96148');gardenDots(110,733,980,'#ff9cb6')},
   props:[[600,462,110,68,calligraphy],[225,415,95,80,cabinet],[975,415,90,70,(x,y)=>{V.hop(x-61,y-105,122,105,9,'#bfb7a5',2);for(let i=0;i<6;i++)R(x-49+i*17,y-88,3,65,'#8b8174');V.hop(x-75,y-12,150,13,5,'#a59e8e',1.6)}],[225,665,80,58,(x,y)=>display(x,y,160,'book')],[975,665,83,52,calligraphy]],
   action:'Xin chữ đầu năm',title:'Thư pháp Văn Miếu',copy:'Chọn một chữ đầu năm. Chữ sẽ được giữ lại trong sổ du xuân.',choices:['Phúc','Lộc','Thọ','An','Tâm','Học'],
   extras:[[225,485,'Xem gian sách','Gian sách gợi nhắc truyền thống học hành và hiếu học.'],[975,485,'Tìm hiểu bia đá','Các bia đá là nguồn tư liệu gợi nhắc truyền thống khoa cử và tôn vinh người hiền tài.']]
  },
  'ngoc-son':{
   bg(){R(0,0,W,H,'#bcdbba');V.hop(23,22,1154,850,20,'#c9d0a5',3);V.hop(38,36,1124,176,14,'#ecdbb8',2);T('ĐỀN NGỌC SƠN',600,93,30,'#92553c');T('Cầu Thê Húc · Sân đền · Mặt hồ',600,127,17,'#916346');for(const a of[190,1010])V.cuaSo(a-48,70,96,100,0);pond(318,498,240,232);pond(882,498,240,232);V.hop(481,235,238,553,9,'#c18a65',2);for(let j=0;j<30;j++)R(489,244+j*18,222,2,'#a06a4b');for(const a of[486,714]){L([[a,246],[a,785]],7,'#bf5048');for(let y=260;y<785;y+=58)V.cot(a-5,y,10,29,'#bf5048')};for(const [a,b] of[[335,470],[900,620]]){V.hop(a-26,b-42,52,54,5,'#cfc0a2',2);V.chung.roof(a-31,b-35,62,24,'#b98b59');V.cuaVom(a-9,b-20,18,32,'#886c58')}},
   props:[[600,355,64,42,(x,y)=>{g.save();g.translate(x,y);V.hop(-63,-92,126,92,8,'#efcf9b',2);V.chung.roof(-66,-88,132,36,'#ad5d46');V.cuaVom(-21,-59,42,57,'#935f45');g.restore()}]],
   action:'Ngắm Hồ Gươm',title:'Vãn cảnh Hồ Gươm',copy:'Dừng chân trên lối cầu đỏ, ngắm mặt nước và cảnh đền cách điệu ngày xuân.',choices:['Lưu bưu ảnh Hồ Gươm'],
   extras:[[600,415,'Tìm hiểu đền','Đền Ngọc Sơn và cầu Thê Húc tạo nên không gian văn hóa đặc trưng của hồ Hoàn Kiếm.']],
   waterMain:true
  },
  'o-quan-chuong':{
   bg(){R(0,0,W,H,'#c8cfab');V.hop(24,24,1152,851,18,'#e2c4a0',3);V.hop(36,35,1128,190,14,'#c8a888',2);for(let y=42;y<212;y+=21)for(let a=45;a<1140;a+=54)box(a+(y%2)*8,y,44,17,3,'#e1c5a490');for(const a of[240,960])V.cuaVom(a-42,110,84,112,'#a08770');V.hop(418,62,364,94,9,'#f1d7a5',2);T('Ô QUAN CHƯỞNG',600,108,29,'#8c5039');T('Gian phố cổ',600,136,16,'#996944');V.duongGach([[405,220,390,571],[45,500,1110,70]]);V.hop(74,253,303,513,16,'#e5ba8a',2);V.hop(823,253,303,513,16,'#e5ba8a',2);V.hop(74,253,303,44,5,'#c49068',2);V.hop(823,253,303,44,5,'#c49068',2);T('Phố xưa',225,280,17,'#fff0ce');T('Quầy bưu ảnh',975,280,17,'#fff0ce');for(const a of[90,1110])V.den(a,327,.9)},
   props:[[600,420,106,61,(x,y)=>{V.hop(x-101,y-86,202,84,9,'#c9a486',2);V.cuaVom(x-31,y-63,62,61,'#8b6e5a');for(let q=-85;q<90;q+=40)V.hop(x+q,y-96,28,17,3,'#b99578',1.7);label('Cổng ô',x,y-58,112)}],[225,420,95,72,(x,y)=>display(x,y,180,'map')],[975,420,95,72,(x,y)=>{desk(x,y,180,'#bc8d61');for(let i=0;i<3;i++){V.hop(x-72+i*53,y-117,48,39,3,'#fff1cb',1.6);V.hop(x-68+i*53,y-112,40,24,3,'#d5c3a7',1.1);V.cuaVom(x-54+i*53,y-105,13,16,'#ae8064')}}],[225,670,92,48,(x,y)=>hangingMap(x,y)],[975,670,80,48,(x,y)=>desk(x,y,160,'#bd9167')]],
   action:'Khám phá cổng ô',title:'Phố cổ Hà Nội',copy:'Ô Quan Chưởng là một cổng ô còn lại trong không gian phố cổ. Xem mô hình, sơ đồ và lựa chọn một bưu ảnh lưu niệm.',choices:['Bưu ảnh cổng ô','Bưu ảnh phố Tết'],
   extras:[[225,485,'Xem sơ đồ phố','Khu mô phỏng các ngõ phố, tuyến đi bộ và vị trí cổng ô.'],[975,485,'Xem bộ bưu ảnh','Bộ ảnh cách điệu ghi lại không gian phố cổ vào ngày xuân.']]
  }
 };
 function ground(id){const p=plans[id];p.bg();exit()}
 function objects(id,t){const p=plans[id],a=p.props.map(([x,y,w,h,draw])=>({x,y:y+(id==='dinh-doc-lap'&&x===600?20:0),d:()=>V.dan('diadanh-'+id+'-'+x+'-'+y+(id==='phuc-kien'?heritageMemory[id]||'':''),-200,-190,400,240,()=>{g.save();g.translate(-x,-y);draw(x,y);g.restore()},x,y)}));
  // Người thư ký động, hoa đăng trôi, màu đèn và chữ đã chọn hiển thị ngay trong phòng.
  if(id==='buu-dien')a.push({x:600,y:308,d:()=>personAt(600,308,10,t)});
  if(id==='chua-cau'&&heritageMemory[id])a.push({x:450,y:480,d:()=>{const yy=290+(t/45)%450,col={Đỏ:'#d9524b',Vàng:'#eeb242',Hồng:'#f08cae'}[heritageMemory[id]]||'#eeb242';for(const x of[448,752]){E(x,yy,13,5,'#f8e1a366');V.hoa(x,yy-3,7,col)}}});
  if(id==='van-mieu'&&heritageMemory[id])a.push({x:600,y:468,d:()=>{V.hop(532,372,136,45,5,'#fff0c7',1.5);T(heritageMemory[id],600,403,27,'#65452c','Dancing Script')}});
  if(id==='tan-ky'&&heritageMemory[id])a.push({x:600,y:482,d:()=>{for(let i=0;i<5;i++){const u=(t/1200+i/5)%1;E(601+Math.sin(u*7+i)*9,432-u*35,3+u*4,3+u*4,`rgba(255,255,255,${.48*(1-u)})`)}}});
  if(id==='thien-mu'&&heritageMemory[id])a.push({x:600,y:445,d:()=>{for(let i=0;i<5;i++){const u=(t/2200+i*.2)%1;E(600+Math.sin(u*8+i)*9,350-u*37,2+u*4,2+u*4,`rgba(255,252,235,${.42*(1-u)})`)}}});
  if(id==='nha-hat'&&!phim)a.push({x:600,y:365,d:()=>{const night=isNight();T(night?'SẴN SÀNG BIỂU DIỄN':'HẸN BẠN LÚC 18:00',600,210,27,'#ffe0a2');T(night?'Đến lối giữa để xem chương trình':'Bấm đồng hồ trong Menu để đổi giờ',600,244,16,'#e8cfb0')}});
  return a
 }
 function blocked(id,x,y){const p=plans[id];if(x<55||x>1145||(id==='nha-hat'&&y<425))return true;if(p.water&&((x-p.water[0])/p.water[2])**2+((y-p.water[1])/p.water[3])**2<1)return true;if(p.river&&y>245&&y<785&&((x>407&&x<475)||(x>725&&x<793)))return true;if(p.waterMain&&y>260&&y<736&&(x<467||x>733))return true;return p.props.some(([a,b,w,h])=>Math.abs(x-a)<w&&y>b-h&&y<b+4)}
 function video(){MAN.splice(0,4,320,51,560,315);datPhim()}
 function spot(id,record){const p=plans[id],near=(a,b,r=78)=>Math.hypot(x-a,Y-b)<=r,at=D.landmarks[id].target;
  if(near(...at,65))return[p.action,()=>show(p.title,p.copy,[...p.choices.map(v=>[v,()=>{close();record(v)}]),['Đóng',close]])];
  for(const [a,b,caption,copy] of p.extras||[])if(near(a,b,67))return[caption,()=>{
   if(id==='nha-hat'&&caption==='Xem chương trình'){if(phim){tatPhim();return}if(isNight())moPhim();else talkBox('Nhà hát','Chương trình mở từ 18 giờ. Bạn có thể tua giờ ở Menu.');return}
   if(id==='nha-hat'&&caption.startsWith('Ngồi')){x=a;Y=b;face='u'}talkBox(caption,copy)
  }];
  return['Đi dạo',()=>{}]
 }
 return{ground,objects,blocked,spot,video,plans}
})();
