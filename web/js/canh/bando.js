// Bản đồ du xuân: vẽ như tranh trên giấy dó, thấy vị trí của mình và của mọi người chơi đang online.
// Hình từng khu chụp thẳng từ cảnh thật trong game nên chỗ đứng trên bản đồ khớp với chỗ đứng trong game.
globalThis.duBanDo=(()=>{
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
// o: ô của khu trên bản đồ toàn cảnh [x, y, rộng], diem: chỗ đáng ghé [x, y, tên], mo: gợi ý
const KHU={
 city:{ten:'Thành phố',o:[350,232,260],diem:[[1200,250,'Ngọ Môn'],[1260,950,'Chợ Bến Thành'],[200,1165,'Chùa Cầu'],[800,60,'Bến xe'],[1530,665,'Sân khấu'],[...VUNG_DATA.festivalReturn,'Hội xuân'],[800,1255,'Khu dân cư']],mo:['Gặp người có dấu “!” để trò chuyện và nhận lì xì.','Lên bắc ra bến xe, sang đông tới sân khấu, sang tây vào Hội xuân.','Huế có Ngọ Môn, Sài Gòn có chợ Bến Thành để mua đồ.']},
 station:{ten:'Bến xe Miền Đông',o:[398,42,166],diem:[[250,255,'Quầy vé'],[640,425,'Xe về quê'],[785,630,'Đua xe máy']],mo:['Mua vé ở quầy rồi ra xe đỏ để về quê.','Đua xe máy ở góc dưới bên phải. Lối về phố ở giữa mép dưới.']},
 highway:{ten:'Quốc lộ',o:[600,62,128],diem:[[1250,560,'Bé Vy']],mo:['Gặp bé Vy đứng xem xe bên đường.','Đi về mép phải để vào làng.']},
 village:{ten:'Làng quê',o:[752,38,180],diem:[[1180,380,'Đình làng'],[1250,770,'Bầu Cua'],[430,600,'Sới gà'],[335,330,'Cô chú'],[1610,770,'Cây đa'],[937,1150,'Bến đò']],mo:['Chào cô chú, thắp hương ở đình để nhận lì xì.','Cafe Quê ở bên phải dãy sạp.','Đường dưới đi hết sang trái là ra quốc lộ.']},
 cafe:{ten:'Cafe Quê',o:[806,216,126],diem:[],mo:['Lại gần một trong sáu bàn để ngồi.','Mời bạn đang online, gọi nước và tán gẫu.']},
 stage:{ten:'Sân khấu',o:[742,350,166],diem:[[450,240,'Màn chiếu']],mo:['Sau 18 giờ có chương trình văn nghệ.','Đi hết sang trái để về phố.']},
 'ngo-mon':{ten:'Ngọ Môn',o:[634,206,112],diem:[[600,300,'Khu trưng bày'],[600,835,'Lối ra']],mo:['Tham quan sảnh cung đình và trò chuyện với ba người ở đây.']},
 'ben-thanh':{ten:'Chợ Bến Thành',o:[566,470,130],diem:[[260,315,'Bánh mứt'],[940,315,'Trái cây'],[260,525,'Áo dài'],[940,525,'Quà'],[260,735,'Hoa Tết'],[940,735,'Ẩm thực'],[600,835,'Lối ra']],mo:['Đứng trước quầy để mua đồ mặc, đồ cầm tay.','Bấm I để mở túi đồ.']},
 'hoi-xuan':{ten:'Hội xuân',o:[46,262,236],diem:[[255,236,'Đập niêu'],[525,380,'Ném còn'],[1090,288,'Nhảy sạp'],[330,740,'Kéo co'],[905,800,'Gói bánh chưng'],[700,790,'Trùm hội']],mo:['Chơi năm trò dân gian để nhận lì xì.','Thắng đủ năm trò thì gặp ông trùm hội nhận quà lớn.']}
};
KHU['dan-cu']={ten:'Khu dân cư',o:[352,474,190],diem:[[800,260,'Lối về phố'],[800,370,'Danh sách nhà']],mo:['Hai dãy nhà, mỗi dãy năm lô. Gặp danh sách nhà ở đầu đường để thăm mọi cư dân.','Đi lên đầu đường để về phố.']};
// Thành phố, ga xe và địa danh riêng; vị trí đồng bộ với dữ liệu thế giới.
for(const [id,c] of Object.entries(VUNG_DATA.cities)){
 const prev=KHU[id]||{};
 KHU[id]={...prev,ten:c.name,diem:[...Object.values(VUNG_DATA.landmarks).filter(m=>m.city===id).map(m=>[...m.door,m.name]),[...c.host,'Hướng dẫn viên'],[...c.gate,c.stationName],...(id==='city'?[[...VUNG_DATA.firecracker,'Pháo hoa']]:[]),...(id==='city'?[[...VUNG_DATA.festivalReturn,'Hội xuân'],[800,1255,'Khu dân cư']]:[]),...(id==='hue'?[[...LUAT_GHE.ENTRANCE,'Đua ghe đầm phá']]:[])],mo:['Đến '+c.stationName+' để mua vé liên tỉnh.','Bấm E trước cửa địa danh; gặp hướng dẫn viên nhận nhiệm vụ (J).']};
}
for(const [id,l] of Object.entries(VUNG_DATA.landmarks)){
 const prev=KHU[id]||{};
 KHU[id]={...prev,ten:l.name,diem:[...(prev.diem||[[600,825,'Lối ra']]),[...l.target,'Hoạt động chính']],mo:[l.desc,'Thực hiện hoạt động chính để ghi dấu nhiệm vụ.']};
}
for(const [id,st] of Object.entries(VUNG_DATA.stations)){
 KHU[id]={ten:st.name,diem:[ [...VUNG_DATA.terminal.counter,'Quầy vé'],...VUNG_DATA.destinations(st.city).map((to,i)=>[...VUNG_DATA.terminal.bays[i],VUNG_DATA.cities[to].name]),[...VUNG_DATA.terminal.exit,'Về thành phố'],...(id==='station'?[[...VUNG_DATA.terminal.village,'Xe về quê'],[785,640,'Đua xe máy']]:[])],mo:['Mua vé tại quầy, sau đó lên đúng xe.','Có thể hoàn vé chưa dùng tại quầy.']};
}
const CO=()=>[...Object.keys(VUNG_DATA.cities),...Object.keys(VUNG_DATA.stations),'hoi-xuan','dan-cu','village','highway','cafe'];
const NOI=[...Object.entries(VUNG_DATA.cities).map(([id,c])=>[id,c.station]),['city','dan-cu'],['city','hoi-xuan'],['station','village'],['village','highway'],['village','cafe'],['station','station-hue'],['station-hue','station-hoi-an'],['station-hoi-an','station-ha-noi']];
CO().forEach((p,i)=>KHU[p].o=[42+(i%4)*240,20+Math.floor(i/4)*158,154]);
const MAU=['#1f7a8c','#7b3fa0','#2f7d32','#c2570c','#1d4fa8','#a31d6b','#5b6b12','#6d4326'],mauCua=id=>MAU[(id*5+3)%MAU.length];
const co=p=>{const giu=place;place=p;try{return p=='city'?[MW,MH]:dim()}finally{place=giu}};

// ===== Chụp cảnh thật của một khu ra tranh nhỏ (không có người) =====
const anh={};
function chup(p){if(anh[p])return anh[p];
 const [W,H]=co(p),r=Math.min(1,1000/W),c=document.createElement('canvas');c.width=W*r;c.height=H*r;
 const giu=[place,room,x,Y,s,vw,cam,camy,objs,person,phim,g],t=last;
 try{objs={};place=p;room=null;x=-9999;Y=99999;s=.75;vw=W;cam=0;camy=0;person=()=>{};phim=null;
  // cached() trả nét vẽ về canvas chính sau khi dựng hình mới, nên lượt đầu chỉ để dựng sẵn, lượt sau mới vẽ thật
  for(const that of [0,1]){const d=that?c:Object.assign(document.createElement('canvas'),{width:8,height:8}),q=d.getContext('2d');q.setTransform(r,0,0,r,0,0);g=q;
   if(p=='city'){ground();for(const o of items(t,1)){g=q;q.save();o.d();q.restore()}}else p=='station'?station():village(t);g=q}
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';g.fillStyle='#f6e3b8';g.fillRect(0,0,c.width,c.height);
  g.globalCompositeOperation='source-over';g.fillStyle='#fbeecb2e';g.fillRect(0,0,c.width,c.height);
 }catch(e){console.warn('bản đồ',p,e)}
 finally{[place,room,x,Y,s,vw,cam,camy,objs,person,phim,g]=giu}
 return anh[p]=c}

// ===== Vẽ =====
let q=null; // nét vẽ của bản đồ
const tron=(a,b,r,c)=>{q.fillStyle=c;q.beginPath();q.arc(a,b,r,0,7);q.fill()};
const net=(pts,w,c,dash=[])=>{q.strokeStyle=c;q.lineWidth=w;q.lineCap=q.lineJoin='round';q.setLineDash(dash);q.beginPath();pts.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.stroke();q.setLineDash([])};
const chu=(s,a,b,z,c,f)=>{q.fillStyle=c;q.font=phong9(s,z,f&&'Lobster');q.textAlign='center';q.textBaseline='alphabetic';q.fillText(s,a,b)};
const hop=(a,b,w,h,r,c)=>{q.fillStyle=c;q.beginPath();q.roundRect(a,b,w,h,r);q.fill()};
function may(a,b,k,c){q.save();q.translate(a,b);q.scale(k,k);q.strokeStyle=c;q.lineWidth=2.2;q.lineCap='round'; // mây xoắn
 for(const [m,n,r,d] of [[0,0,15,1],[28,-8,19,1],[58,1,14,-1]]){q.beginPath();for(let i=0;i<=34;i++){const u=i/34,z=r*(1-u*.86),g0=Math.PI+u*8.2;q[i?'lineTo':'moveTo'](m+Math.cos(g0)*z*d,n+Math.sin(g0)*z)}q.stroke()}
 q.beginPath();q.moveTo(-26,16);q.quadraticCurveTo(24,24,88,16);q.stroke();q.restore()}
function song(a,b,n,c){for(let j=0;j<3;j++)for(let i=0;i<n;i++)for(const r of [15,10,5]){q.strokeStyle=c;q.lineWidth=1.6;q.beginPath();q.arc(a+i*30+(j%2)*15,b+j*11,r,Math.PI,0);q.stroke()}}
function trong(a,b,r){tron(a,b,r+3,'#7a2a1f');tron(a,b,r,'#e2b55c');for(const [k,w] of [[.9,1.2],[.72,1],[.55,1.2]]){q.strokeStyle='#8a4a24';q.lineWidth=w;q.beginPath();q.arc(a,b,r*k,0,7);q.stroke()}
 for(let i=0;i<28;i++){const u=i*Math.PI/14;tron(a+Math.cos(u)*r*.81,b+Math.sin(u)*r*.81,1.3,'#8a4a24')}
 q.fillStyle='#8c1f24';q.beginPath();for(let i=0;i<28;i++){const u=i*Math.PI/14-Math.PI/2,z=r*(i%2?.17:.5);q[i?'lineTo':'moveTo'](a+Math.cos(u)*z,b+Math.sin(u)*z)}q.fill(); // sao mười bốn cánh như mặt trống đồng
 for(const [t,m,n] of [['B',0,-1],['N',0,1],['Đ',1,0],['T',-1,0]])chu(t,a+m*(r+14),b+n*(r+14)+5,13,'#7a2a1f')}
function giay(w,h){const l=q.createLinearGradient(0,0,w,h);l.addColorStop(0,'#fbefd0');l.addColorStop(.5,'#f4e0b4');l.addColorStop(1,'#ecd09c');q.fillStyle=l;q.fillRect(0,0,w,h);
 for(let i=0;i<w*h/900;i++){const a=rnd(i+3)*w,b=rnd(i+91)*h,u=rnd(i+17)*6,z=3+rnd(i+5)*9;net([[a,b],[a+Math.cos(u)*z,b+Math.sin(u)*z]],.7,i%3?'#a9793a26':'#fffbe99c')}}
function vien(w,h){const v=(d,l,c)=>{q.strokeStyle=c;q.lineWidth=l;q.strokeRect(d,d,w-d*2,h-d*2)};v(3,6,'#8c1f24');v(8,2,'#e2b55c');v(12,1,'#8c1f2488');
 for(const [a,b,m,n] of [[12,12,1,1],[w-12,12,-1,1],[12,h-12,1,-1],[w-12,h-12,-1,-1]]){q.save();q.translate(a,b);q.scale(m,n);net([[2,34],[2,2],[34,2],[34,20],[14,20],[14,13],[26,13]],2.6,'#a3282c');net([[2,34],[20,34],[20,27]],2.6,'#a3282c');q.restore()}} // góc hồi văn
function bien(t,a,b,z,nen='#9c2529',c='#ffe9b8'){q.font=`800 ${z}px 'Alegreya Sans',sans-serif`;const w=q.measureText(t).width+z*1.3,h=z*1.65;q.fillStyle=nen;q.beginPath();q.moveTo(a-w/2-z*.4,b);q.lineTo(a-w/2,b-h/2);q.lineTo(a+w/2,b-h/2);q.lineTo(a+w/2+z*.4,b);q.lineTo(a+w/2,b+h/2);q.lineTo(a-w/2,b+h/2);q.closePath();q.fill();q.strokeStyle='#e2b55c';q.lineWidth=1.2;q.stroke();chu(t,a,b+z*.36,z,c)}

const lop=make('section','festival-overlay');lop.id='map-overlay';lop.hidden=true;lop.setAttribute('role','dialog');lop.setAttribute('aria-modal','true');lop.setAttribute('aria-labelledby','map-title');
lop.innerHTML='<div class="festival-window map-window"><div class="festival-heading"><div><small>Khám phá</small><h2 id="map-title">Bản đồ du xuân</h2></div><div class="map-tabs"><button type="button" id="map-all" class="subtle-btn">Toàn cảnh</button><button type="button" id="map-here" class="subtle-btn">Chỗ tôi đứng</button></div><button type="button" class="subtle-btn map-close" aria-label="Đóng bản đồ">✕</button></div><div class="map-layout"><div class="map-preview"><canvas id="overview" aria-label="Bản đồ vị trí người chơi"></canvas></div><div class="map-guide"><h3 id="map-area"></h3><div id="map-players" role="list"></div><div id="map-objectives"></div></div></div></div>';
document.body.append(lop);
const cv2=$('overview'),q2=cv2.getContext('2d'),khung=lop.querySelector('.map-preview');
let xem='all',nguoi=[],chon=null,truoc=0,hoi=0,nen=null,nenKey='',o=[],dsKey='',raf2=0;
const thu=new Map(); // vị trí đang vẽ của từng người, trượt dần tới vị trí mới

// người trong nhà thì chấm nằm ở cửa nhà đó
const viTri=(k,a,b)=>{const [p,nha]=String(k).split('#')[0].split('|');if(p.startsWith('nha:'))return{p:'dan-cu',x:800,y:360,nha:'trong nhà'};let ten='';if(nha)try{ten=JSON.parse(nha)}catch(e){}const h=ten&&HOUSE.find(h=>h[0]==ten);return{p,x:h?h[1]:a,y:h?h[2]+14:b,nha:ten?'Nhà '+ten:''}};
const toi=()=>({id:0,toi:true,ten:pname||'Bạn',mau:'#c4161f',...viTri(room!=null?place+'|'+JSON.stringify(room):place,x,Y)});
// ô vẽ của từng khu: toàn cảnh thì mọi khu, còn lại một khu phủ kín
function xepO(w,h){if(xem=='all'){const k=Math.min(w/976,h/656),dx=(w-960*k)/2,dy=(h-640*k)/2;return CO().map(p=>{const [W,H]=co(p),[a,b,r]=KHU[p].o;return{p,a:dx+a*k,b:dy+b*k,w:r*k,h:r*H/W*k,k:r*k/W,z:k}})}
 const [W,H]=co(xem),k=Math.min((w-44)/W,(h-44)/H);return[{p:xem,a:(w-W*k)/2,b:(h-H*k)/2,w:W*k,h:H*k,k,z:1}]}
function tranhNen(w,h,r){const c=document.createElement('canvas');c.width=w*r;c.height=h*r;q=c.getContext('2d');q.scale(r,r);giay(w,h);o=xepO(w,h);
 const kh=(p,cao)=>{q.save();q.shadowColor='#4a1d1280';q.shadowBlur=8;q.shadowOffsetY=3;hop(p.a-4,p.b-4,p.w+8,p.h+8,9,'#8c1f24');q.restore();hop(p.a-2,p.b-2,p.w+4,p.h+4,7,'#e2b55c');q.save();q.beginPath();q.roundRect(p.a,p.b,p.w,p.h,6);q.clip();const m=anh[p.p];if(m)q.drawImage(m,p.a,p.b,p.w,p.h);else{q.fillStyle='#e7d3a2';q.fillRect(p.a,p.b,p.w,p.h)}q.restore()};
 if(xem=='all'){const z=o[0].z,X=a=>(w-960*z)/2+a*z,Yy=b=>(h-640*z)/2+b*z,tam=p=>{const c=o.find(i=>i.p==p);return c&&[c.a+c.w/2,c.b+c.h/2]};
  
  song(X(40),h-Math.min(40,30*z),Math.ceil(w*.42/30),'#3f7f8a66');
  for(const [a,b] of NOI){const m=tam(a),n=tam(b);if(!m||!n)continue;const g0=[(m[0]+n[0])/2+(n[1]-m[1])*.08,(m[1]+n[1])/2-(n[0]-m[0])*.08];const pts=[];for(let i=0;i<=20;i++){const u=i/20;pts.push([0,1].map(j=>(1-u)**2*m[j]+2*u*(1-u)*g0[j]+u*u*n[j]))}net(pts,9*z,'#fff3d2');net(pts,3.2*z,'#a3282c',[9*z,8*z])}
  o.forEach(p=>kh(p));o.forEach(p=>bien(KHU[p.p].ten,p.a+p.w/2,p.b+p.h+7*z,Math.max(9,13*z)));
  }
 else{const p=o[0];kh(p);const z=Math.max(10,Math.min(14,p.w/52));KHU[xem].diem.filter(d=>d[2]!='Hội xuân'||KHU['hoi-xuan']&&globalThis.HOIXUAN).forEach(([a,b,t])=>bien(t,Math.max(p.a+p.w*.07,Math.min(p.a+p.w*.93,p.a+a*p.k)),p.b+b*p.k,z,'#6d3a22e8'))}
 vien(w,h);return c}
function sao(a,b,r,c){q.fillStyle=c;q.beginPath();for(let i=0;i<10;i++){const u=i*Math.PI/5-Math.PI/2,z=i%2?r*.42:r;q[i?'lineTo':'moveTo'](a+Math.cos(u)*z,b+Math.sin(u)*z)}q.fill()}
function cham(n,a,b,z,t,nhan){const r=(n.toi?8:6.5)*z;
 if(n.toi||chon==n.id){const u=t/1500%1;q.globalAlpha=1-u;q.strokeStyle=n.mau;q.lineWidth=2.5;q.beginPath();q.arc(a,b,r+u*17*z,0,7);q.stroke();q.globalAlpha=1}
 q.save();q.shadowColor='#0007';q.shadowBlur=4;q.shadowOffsetY=1;tron(a,b,r+2,'#fffaf0');q.restore();tron(a,b,r,n.mau);if(n.toi)sao(a,b,r*.72,'#ffe28a');else tron(a-r*.3,b-r*.3,r*.26,'#fff9');
 if(!nhan)return;const f=Math.max(10,12*z);q.font=`800 ${f}px 'Alegreya Sans',sans-serif`;const s=n.toi?'Bạn':n.ten,w=q.measureText(s).width+12;
 let c=b-r-f-5;const cl=Math.max(14,Math.min(cv2.clientWidth-14-w,a-w/2)); // nhãn trùng nhau thì đẩy lên
 for(let i=0;i<8;i++){const d=nhanDaCo.find(m=>cl<m[0]+m[2]&&cl+w>m[0]&&c<m[1]+f+5&&c+f+5>m[1]);if(!d)break;c=d[1]-f-7}
 nhanDaCo.push([cl,c,w]);if(c<b-r-f-9)net([[a,b-r-2],[a,c+f+5]],1.2,n.mau);hop(cl,c,w,f+6,6,n.mau);q.strokeStyle='#fff3d2';q.lineWidth=1;q.stroke();chu(s,cl+w/2,c+f,f,'#fff')}
let nhanDaCo=[];
function ve(t){if(lop.hidden)return raf2=0;raf2=requestAnimationFrame(ve);const dt=Math.min(60,t-truoc||16);truoc=t;
 if(t-hoi>300){hoi=t;globalThis.NET?.xinBanDo?.()}
 const w=khung.clientWidth,h=khung.clientHeight,r=Math.min(devicePixelRatio||1,2);if(w<40||h<40)return;
 // mỗi khung hình chụp tối đa một khu, để lúc mở bản đồ không bị khựng
 const thieu=(xem=='all'?CO():[xem]).find(p=>!anh[p]);if(thieu&&ANHDUNG.duAnh(thieu)){chup(thieu);ANHDUNG.tha(thieu)}
 const key=[w,h,r,xem,Object.keys(anh).length].join();if(nenKey!=key){nenKey=key;if(cv2.width!=w*r||cv2.height!=h*r){cv2.width=w*r;cv2.height=h*r;cv2.style.width=w+'px';cv2.style.height=h+'px'}nen=tranhNen(w,h,r)}
 q=q2;q.setTransform(1,0,0,1,0,0);q.drawImage(nen,0,0);q.scale(r,r);nhanDaCo=[];
 const ds=[...nguoi,toi()],e=1-Math.exp(-dt/140),dem={};ds.forEach(n=>dem[n.p]=(dem[n.p]||0)+1);
 if(!nguoi.some(n=>n.id==chon))chon=null;
 // người trong phố chưa trò chuyện thì còn dấu "!"
 if(xem=='city')POS.forEach((p,i)=>{if(done.has(i)||[2,3,4].includes(i))return;const a=o[0].a+p[0]*o[0].k,b=o[0].b+p[1]*o[0].k-Math.abs(Math.sin(t/420+i))*3;tron(a,b,8,'#8c1f24');tron(a,b,6.6,'#ffc83d');chu('!',a,b+4.4,12,'#8c1f24')});
 for(const n of ds){const l=xem==='all'?VUNG_DATA.landmarks[n.p]:null,p=l?l.city:n.p,px=l?l.door[0]:n.x,py=l?l.door[1]:n.y;const c=o.find(i=>i.p===p);if(!c)continue;const m=thu.get(n.id);let u=m;if(!m||m.p!=p)thu.set(n.id,u={p,x:px,y:py});u.x+=(px-u.x)*e;u.y+=(py-u.y)*e;
  const kep=(v,a,b)=>Math.max(a,Math.min(b,v));
  cham(n,kep(c.a+u.x*c.k,c.a+7,c.a+c.w-7),kep(c.b+u.y*c.k,c.b+7,c.b+c.h-7),xem=='all'?Math.max(.62,c.z*.85):1,t,xem!='all'||n.toi||n.id==chon||dem[n.p]<=3)}
 bang(ds)}
function bang(ds){const net0=!!window.duPresence?.connected,key=JSON.stringify([xem,net0,chon,ds.map(n=>[n.id,n.ten,n.p,n.nha])]);if(key==dsKey)return;dsKey=key;
 $('map-area').textContent=xem=='all'?'Toàn cảnh':KHU[xem].ten;$('map-all').setAttribute('aria-pressed',xem=='all');$('map-here').setAttribute('aria-pressed',xem==place);
 const box=$('map-players');box.replaceChildren(make('small','','Người chơi · '+ds.length));
 for(const n of [ds[ds.length-1],...ds.slice(0,-1).sort((a,b)=>(b.p==place)-(a.p==place)||a.id-b.id)]){const b=make('button','map-player');b.type='button';b.setAttribute('role','listitem');const d=make('i',n.toi?'cham-toi':'',n.toi?'★':'');d.style.background=n.mau;const s=make('span');s.append(make('b','',n.toi?n.ten+' (bạn)':n.ten),make('small','',n.nha||KHU[n.p]?.ten||'Du xuân'));b.append(d,s);b.setAttribute('aria-pressed',!n.toi&&chon==n.id);
  b.onclick=()=>{chon=n.toi?null:n.id;if(KHU[n.p])xem=n.p};box.append(b)}
 if(ds.length==1)box.append(make('p','map-empty',net0?'Chưa có ai khác đang online.':'Chưa kết nối máy chủ nên chỉ thấy vị trí của bạn.'));
 const g0=$('map-objectives');g0.replaceChildren();(xem=='all'?['Bấm vào một khu để xem gần, bấm vào tên người chơi để tìm chỗ họ đứng.','Cả bốn bến xe đều bán vé đến ba thành phố còn lại.']:KHU[xem].mo).forEach(l=>g0.append(make('p','map-tip',l)));
 const choices=xem==='all'?Object.keys(VUNG_DATA.cities):VUNG_DATA.cities[xem]?[VUNG_DATA.cities[xem].station,...Object.keys(VUNG_DATA.landmarks).filter(k=>VUNG_DATA.landmarks[k].city===xem)]:VUNG_DATA.landmarks[xem]?[VUNG_DATA.landmarks[xem].city]:VUNG_DATA.stations[xem]?[VUNG_DATA.stations[xem].city]:[];
 for(const k of choices){const b=make('button','subtle-btn',KHU[k].ten);b.type='button';b.onclick=()=>{xem=k;chon=null};g0.append(b)}}
cv2.onclick=e=>{if(xem!='all')return xem='all';const c=[...o].reverse().find(c=>e.offsetX>c.a-5&&e.offsetX<c.a+c.w+5&&e.offsetY>c.b-5&&e.offsetY<c.b+c.h+18);if(c)xem=c.p};
function dong(){lop.hidden=true;open=false;keys.l=keys.r=keys.u=keys.d=0;$('map-btn')?.focus({preventScroll:true});$('map-btn')?.blur()}
function mo(){if(open||next||login.style.display!=='none')return;open=true;keys.l=keys.r=keys.u=keys.d=0;v=vy=0;xem=KHU[place]?place:'all';chon=null;dsKey='';hoi=0;thu.clear();lop.hidden=false;lop.querySelector('.map-close').focus({preventScroll:true});if(!raf2)raf2=requestAnimationFrame(ve)}
$('map-all').onclick=()=>xem='all';$('map-here').onclick=()=>{xem=KHU[place]?place:'all';chon=null};
lop.querySelector('.map-close').onclick=dong;lop.addEventListener('click',e=>{if(e.target===lop)dong()});lop.addEventListener('keydown',e=>e.stopPropagation());
addEventListener('keydown',e=>{if(!lop.hidden){if(e.key=='Escape'||phimBam(e)=='m'){e.preventDefault();e.stopImmediatePropagation();dong()}return}
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||['INPUT','TEXTAREA','SELECT','BUTTON'].includes(e.target?.tagName))return;if(phimBam(e)=='m'){e.preventDefault();e.stopImmediatePropagation();mo()}},true);
return{mo,dong,KHU,nhan:ds=>nguoi=ds.map(n=>{const v=viTri(n.k,n.x,n.y);return{id:n.id,ten:String(n.name).slice(0,16),mau:mauCua(n.id),p:v.p,x:v.x,y:v.y,nha:v.nha}}),mat:()=>{nguoi=[]},
 trangThai:()=>({xem,mo:!lop.hidden,chon,o,nguoi:nguoi.map(n=>({...n,ve:thu.get(n.id)})),toi:toi()})}})();
