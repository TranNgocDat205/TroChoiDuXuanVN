// Phần mở rộng làng quê: đình làng, chợ quê, xóm dưới, ruộng lúa, cây đa và bến đò.
// Vật tĩnh nằm trong LANG: chân vật ở (x, y); ai đứng thấp hơn thì che người phía sau.
const oldVillageBg=villageBg;
villageBg=()=>{oldVillageBg();
 const road=(a,b,w,h)=>{box(a,b,w,h,14,'#c9985f');for(let i=0;i<w*h/420;i++)E(a+6+rnd(i+a)*(w-12),b+6+rnd(i+b+9)*(h-12),2+rnd(i+3)*3,2,'#7a502844')};
 road(895,535,84,640);road(0,900,VW,72);
 // sân gạch trước đình
 box(985,405,390,66,6,'#c9785a');bricks(985,405,390,66,'#0002');
 // ruộng lúa và luống hoa giữa xóm dưới với sông
 [[40,1000,'#3f8f2a','#e8c630'],[330,1000,'#e8c630','#d9b030'],[620,1000,'#4f9a2c','#8fc75a']].forEach(([a,b,c1,c2],n)=>{box(a,b,250,140,10,'#8a6a3a');box(a+7,b+7,236,126,6,n==1?'#c9a04a':'#6fa89a');
  for(let r=0;r<6;r++)for(let c=0;c<15;c++)tuft(a+20+c*15+r%2*6,b+26+r*20,rnd(r*30+c+n)<.4?c2:c1)});
 [[1020,1000],[1280,1000],[1540,1000]].forEach(([a,b],n)=>{box(a,b,230,130,10,'#7a4f2a');for(let r=0;r<5;r++)for(let c=0;c<12;c++)flowers(a+18+c*18,b+28+r*23,['#ffd60a','#ff7fae','#ff9500'][(n+r)%3])});
 // sông
 R(0,1180,VW,120,G(0,1180,0,VH,'#8fd8e0','#2f7f95'));R(0,1172,VW,10,'#8a7a50');
 for(let i=0;i<130;i++)tuft(rnd(i+60)*VW,1180,'#4f8a32');
 for(let i=0;i<60;i++){const a=rnd(i+15)*VW,b=1200+rnd(i+25)*90;L([[a,b],[a+26,b]],1.5,'#fff6')}
 for(let i=0;i<120;i++){const a=rnd(i+210)*VW,b=565+rnd(i+170)*320;if(a<900&&b<700||Math.abs(a-937)<60)continue;i%3?tuft(a,b,'#4f8a32'):flowers(a,b,['#ff7fae','#ffd60a','#fff'][i%9/3|0])}
};
function dinh(){box(-178,-10,356,12,2,'#a89c8a');box(-160,-92,320,84,3,G(0,-92,0,-8,'#b9503a','#6e2418'));R(-160,-92,320,10,'#8c0f18');
 [-150,-90,-34,22,78,138].forEach(a=>box(a,-88,12,80,3,'#c4101f'));[-128,-68,46,106].forEach(a=>box(a,-72,22,64,2,'#3b1408'));box(-18,-80,36,72,[4,4,0,0],'#2d130c');C(0,-46,9,'#ffb41f');
 roof(-178,-88,356,58,'#b8452c');[-1,1].forEach(d=>{L([[d*142,-148],[d*160,-166],[d*146,-176]],5,'#2f8a5c')});C(0,-154,10,'#ffc83d');box(-62,-84,124,22,4,'#8c0f18');T('ĐÌNH LÀNG',0,-67,16,'#ffd45c')}
function cayNeu(){L([[0,0],[4,-120],[16,-215],[40,-240]],5,'#79a83a');for(let i=1;i<6;i++)L([[-4,-i*32],[6,-i*32]],2,'#4f7a24');for(let j=0;j<8;j++)E(16+j*4,-214-j*3,10,3,'#4f9a2c',j%2?.8:-.6);L([[40,-240],[40,-210]],1,'#444');box(33,-210,14,70,2,'#d0142a');['XUÂN','AN'].forEach((w,i)=>T(w,40,-186+i*24,6,'#ffd45c'))}
function cayDa(){for(let i=0;i<7;i++)L([[-34+i*11,0],[-14+i*5,-60],[-10+i*4,-110]],13,i%2?'#6b4a30':'#7a573a');[[-95,-140,58],[-40,-172,66],[35,-176,66],[96,-142,58],[0,-128,62]].forEach(([a,b,r],i)=>{E(a,b,r+2,r*.72+2,'#1f4f24');E(a,b,r,r*.72,i%2?'#2f7a34':'#38883c')});
 for(let i=0;i<60;i++)E(-130+rnd(i)*260,-205+rnd(i+8)*95,7,4,i%2?'#4f9f4a88':'#1f5f2888',rnd(i)*3);for(let i=0;i<9;i++)L([[-84+i*21,-112],[-84+i*21+rnd(i)*6,-70+rnd(i+2)*24]],1.6,'#6b4a30');
 box(-62,-16,40,8,3,'#a89c8a');R(-56,-8,5,8,'#8a7e6c');R(-34,-8,5,8,'#8a7e6c')}
function dongRom(){P([[-46,0],[-36,-46],[0,-88],[36,-46],[46,0]],'#d9b045');for(let i=0;i<34;i++){const b=-rnd(i)*66,a=(rnd(i+9)-.5)*(74+b*.8);L([[a,b],[a+4,b+13]],1.6,i%2?'#a87f22':'#f0d272')}L([[0,-84],[0,-104]],5,'#6b3f22')}
function buNhin(){L([[0,0],[0,-78]],5,'#6b3f22');L([[-30,-56],[30,-56]],5,'#6b3f22');P([[-24,-62],[24,-62],[17,-22],[-17,-22]],'#2f6fb0');C(0,-78,12,'#f0dc9a');C(-4,-79,1.6,'#222');C(4,-79,1.6,'#222');P([[-26,-82],[0,-106],[26,-82]],'#f6dc93')}
function benDo(){[-26,20].forEach(a=>[0,34].forEach(b=>R(a,b-12,7,26,'#5a3a20')));box(-34,-16,68,48,3,'#a8743c');for(let i=0;i<5;i++)L([[-34,-8+i*9],[34,-8+i*9]],1,'#0004')}
function chieuBauCua(){P([[-92,-46],[92,-46],[112,34],[-112,34]],'#5a2a12');P([[-84,-40],[84,-40],[102,28],[-102,28]],'#f0d9a0');
 ['bau','cua','tom','ca','ga','nai'].forEach((n,i)=>{const a=-42+i%3*42,b=-20+(i/3|0)*28;box(a-17,b-12,34,24,4,'#fffaf0');T(['Bầu','Cua','Tôm','Cá','Gà','Nai'][i],a,b+5,12,['#2f8a3c','#d0142a','#e8701a','#2456b8','#b8621b','#7a4a2b'][i])});
 [-104,98].forEach(a=>R(a,-164,6,170,'#6b3f22'));for(let j=0;j<8;j++)P([[-116+j*29,-180],[-87+j*29,-180],[-87+j*29,-152],[-101.5+j*29,-142],[-116+j*29,-152]],j%2?'#fff3d0':'#e8890c');box(-52,-204,104,28,8,'#8c4a0c');T('BẦU CUA',0,-184,17,'#ffe28a')}
const BC=[1250,800],nhaQue=(c,n)=>()=>{g.save();g.translate(-95,-320);house(0,c,n,0);g.restore()};
// [id, x, y, khung vẽ: trái, trên, rộng, cao, hàm vẽ, vùng cản: nửa rộng, sâu]
const LANG=[['dinh',1180,404,-215,-190,430,195,dinh,176,62],['neu',1420,452,-30,-260,130,265,cayNeu,8,10],
 ['nha1',1655,404,-135,-225,270,230,nhaQue('#e6cf9a','Bác Hai'),98,62],
 ['nha2',150,885,-135,-225,270,230,nhaQue('#f2d9a0','Cô Ba'),98,62],['nha3',440,885,-135,-225,270,230,nhaQue('#e9c39a','Thím Năm'),98,62],['nha4',735,885,-135,-225,270,230,nhaQue('#f0d0b0','Dì Út'),98,62],
 ...[1060,1200,1340,1480].map((a,i)=>['sap'+i,a,640,-60,-100,120,106,()=>stall(['#e0182d','#2f8a3c','#e8890c','#1f6fb0'][i],i),54,26]),
 ['da',1610,800,-165,-245,330,255,cayDa,42,16],['rom1',1060,860,-55,-110,110,115,dongRom,44,20],['rom2',1450,870,-55,-110,110,115,dongRom,44,20],
 ['bunhin',455,1085,-35,-112,70,116,buNhin,0,0],['do',937,1180,-40,-20,80,72,benDo,0,0]];
const NGUOI=[[1060,612,0],[1200,612,11],[1340,612,9],[1480,612,6]]; // người bán đứng sau sạp
const DAO=[[1300,515,260,1],[600,935,300,8],[1350,935,220,3],[1120,700,70,9]]; // người đi dạo: x, y, biên độ, kiểu
function dynamicThings(t){const k=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.8);
 const a=LANG.map(([id,px,py,ox,oy,w,h,fn])=>[py,()=>g.drawImage(cached('q'+id+k,ox,oy,w,h,k,fn),px+ox,py+oy,w,h)]);
 NGUOI.forEach(([px,py,n])=>a.push([py,()=>who(px,py,n,t,x<px?-1:1)]));
 DAO.forEach(([px,py,r,n],i)=>{const q=t/(4200+i*500)+i,X=px+Math.sin(q)*r;a.push([py,()=>{g.save();g.translate(0,py-322);person(X,'',Math.cos(q)<0?-1:1,t/90+i,{n,sc:.85},t);g.restore()}])});
 a.push([BC[1]-34,()=>who(BC[0],BC[1]-34,4,t)],[BC[1],()=>{g.save();g.translate(...BC);g.drawImage(cached('bc'+k,-120,-210,240,250,k,chieuBauCua),-120,-210,240,250);g.restore()}],[BC[1]+30,()=>who(BC[0]-128,BC[1]+30,1,t,1)],[BC[1]+32,()=>who(BC[0]+128,BC[1]+32,5,t,-1)]);
 return a.sort((p,q)=>p[0]-q[0])}
let things=[];
const villageCu=village;village=t=>{villageCu(t);if(place!='village')return;
 // thuyền trên sông
 [0,1,2].forEach(i=>{const a=(t*.02+i*640)%(VW+200)-100,b=1246+i*14+Math.sin(t/400+i)*2;tuong({n:[6,3,8][i]},a-10,b+8,.55,t);P([[a-52,b-14],[a+52,b-14],[a+32,b+4],[a-32,b+4]],'#7a4a26');[14,26,36].forEach((c,j)=>C(a+c,b-18,6,['#ff9500','#ffd60a','#ff7fae'][j]))});
 T('Chợ quê, Bầu Cua ➡',985,490,17,'#fff');T('⬇ Xóm dưới, bến đò',937,590,14,'#fff');
 things=dynamicThings(t);things.forEach(([y,d])=>y<=Y&&d())};
front=t=>{if(place=='village')things.forEach(([y,d])=>y>Y&&d())};
blocked=(a,b)=>place=='village'&&(LANG.some(([,px,py,,,,,,w,h])=>w&&Math.abs(a-px)<w+8&&b>py-h&&b<py+4)||(Math.abs(a-BC[0])<108&&b>BC[1]-60&&b<BC[1]+34)||((a-720)/140)**2+((b-612)/52)**2<1||(Math.abs(a-210)<42&&b>572&&b<628));
const spotQue=spot;spot=()=>{if(place!='village')return spotQue();const gan=(a,b,r)=>Math.hypot(x-a,Y-b)<r;
 if(gan(1180,420,80))return['Thắp hương đình',()=>{const lan1=!visited.has('đình');if(lan1){visited.add('đình');money+=20000;hud();boom();mungLiXi(20000);save()}talkBox('Ông từ giữ đình','Đầu năm con ra đình thắp nén hương, cầu mưa thuận gió hoà.'+(lan1?' Ông lì xì con 20.000đ!':''))}];
 if(gan(1610,805,85))return['Hóng mát gốc đa',()=>talkBox('Gốc đa đầu làng','Gió mát rượi, tiếng ve chưa về mà đã nghe mùi bánh chưng thoảng qua.')];
 if(gan(937,1150,75))return['Hỏi chú lái đò',()=>talkBox('Chú lái đò','Ghe hoa xuôi về chợ Tết cả rồi con ơi. Ngồi bến ngắm sông chút đi!')];
 const i=NGUOI.findIndex(p=>gan(p[0],660,60));if(i>=0)return['Xem sạp hàng',()=>talkBox('Người bán hàng',['Bánh chưng, dưa hành đây!','Quýt ngọt đầu mùa, ăn thử một trái nè!','Mứt gừng, mứt dừa nhà làm!','Cam sành chưng Tết, trái nào cũng mọng!'][i])];
 return spotQue()};
