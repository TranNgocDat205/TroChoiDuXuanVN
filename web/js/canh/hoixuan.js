// Hội xuân: khu phía tây thành phố, có cây nêu, cổng tre và năm trò chơi dân gian (trò chơi nằm trong trochoi.js).
globalThis.HOIXUAN=(()=>{
const HW=1500,HH=1000,RA=[1440,625];
// [mã trò, tên bảng, x, y chỗ đứng chơi, câu mời]
const GIAN=[
 {id:'nieu',ten:'Đập niêu',x:255,y:455},{id:'con',ten:'Ném còn',x:640,y:410},{id:'sap',ten:'Nhảy sạp',x:1090,y:440},
 {id:'keo',ten:'Kéo co',x:330,y:850},{id:'banh',ten:'Gói bánh chưng',x:1090,y:860}];
const TRUM=[700,735];
const mem=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};

// ===== Nền: cùng màu trời, đồi, cỏ, đường gạch của làng quê và thành phố =====
function nen(){const V=CANHVE;R(0,0,HW,HH,G(0,110,0,HH,'#a8e07a','#84cc62'));V.chanTroi(HW,210);V.thamCo(0,160,HW,HH-160,130,5);
 V.duongGach([[700,570,HW-680,110]]);
 const san=(a,b,rx,ry)=>{E(a,b+3,rx+9,ry+6,'#c98a5e');E(a,b,rx+5,ry+3,'#fff0cf');E(a,b,rx,ry,G(0,b-ry,0,b+ry,'#ffdfae','#efc186'));for(let i=0;i<rx*ry/420;i++){const u=rnd(i+a)*6.28,z=Math.sqrt(rnd(i+b))*.95;E(a+Math.cos(u)*rx*z,b+Math.sin(u)*ry*z,2+rnd(i+3)*3,2,i%4?'#b9784a45':'#ffffff90')}};
 for(const d of GIAN){const [a,b]=[d.x,d.y];P([[a-38,b],[a+38,b],[700+44,630],[700-44,630]],'#c98a5e');P([[a-34,b],[a+34,b],[700+40,630],[700-40,630]],'#ecbd84')}
 GIAN.forEach(d=>san(d.x,d.y-20,d.id=='con'?120:200,d.id=='con'?52:78));
 E(700,627,272,115,'#a85f4e');E(700,622,264,109,'#ffdcb4');E(700,622,256,104,'#e8977a');[[256,104,'#f2b08c'],[212,86,'#e8977a'],[158,64,'#f8c49c'],[102,41,'#e8977a']].forEach(([p,q,c])=>E(700,622,p,q,c));
 for(let i=0;i<24;i++){const u=i*.2618;L([[700+Math.cos(u)*104,622+Math.sin(u)*42],[700+Math.cos(u)*254,622+Math.sin(u)*103]],2,'#a85f4e30')}for(let i=0;i<8;i++){const u=i*.785;E(700+Math.cos(u)*62,622+Math.sin(u)*25,26,10,i%2?'#ffd98a':'#ffb3a0')}E(700,622,26,10.5,'#fff0cf');
 for(let i=0;i<150;i++){const a=rnd(i+210)*HW,b=250+rnd(i+170)*730;if(GIAN.some(d=>Math.hypot((a-d.x)/220,(b-d.y+20)/95)<1)||Math.hypot((a-700)/290,(b-622)/130)<1||(a>690&&b>540&&b<700))continue;i%3?V.coi(a,b,.8):V.bongHoa(a,b,['#ff86b0','#ffd23c','#ffffff'][i%9/3|0])}
}

// ===== Vật tĩnh =====
function cong(){const V=CANHVE;V.bong(0,2,112,6);for(const d of [-92,92]){for(const j of [-8,8,0])V.que([[d+j,0],[d+j,-150]],6,j?'#8fc84a':'#aee06a');for(let b=-20;b>-150;b-=30)L([[d-13,b],[d+13,b]],2.6,'#5f9a3a')}
 V.que([[-116,-146],[0,-172],[116,-146]],8,'#aee06a');V.bienGo('HỘI XUÂN',0,-146,156,42,24);for(const d of[-1,1]){V.den(d*116,-124,.9);V.hop(d*92-14,-112,28,72,7,V.DO,2);['VUI','XUÂN'].forEach((w,i)=>T(w,d*92,-84+i*24,10,'#ffe08a'))}V.tan([[-92,-158,11],[-80,-164,10],[-104,-152,9]],V.HONG,1.8);V.tan([[92,-158,11],[80,-164,10],[104,-152,9]],V.HONG,1.8)}
function giaNieu(){const V=CANHVE;V.bong(0,2,130,6);for(const d of [-118,118]){V.que([[d-16,0],[d,-150]],5.6,'#8fc84a');V.que([[d+16,0],[d,-150]],5.6,'#aee06a')}V.que([[-132,-146],[132,-146]],6.4,'#aee06a')}
function nieu(a,b,k=1,c='#b5653a'){g.save();g.translate(a,b);g.scale(k,k);CANHVE.dan('nieu'+c,-22,-26,44,44,()=>{const V=CANHVE;V.bau(0,0,17,14.5,V.sang(c,.2),2.2);E(-6,-5,5,3.4,'#ffffff80',-.4);V.hop(-11,-19,22,7,3.5,V.sang(c,.34),1.8);net9(V)});g.restore()}const net9=V=>V.net('M-14 1q4 4 7 0t7 0t7 0t7 0',1.6,'#ffe08a');
function cotCon(){CANHVE.que([[0,0],[2,-262]],6,'#9ad85e');for(let i=1;i<9;i++)L([[-5,-i*29],[7,-i*29]],2.4,'#5f9a3a')}
function chieuBanh(){const V=CANHVE;V.bong(0,30,150,8);V.hinh('M-120 -52H120L146 26H-146Z','#c9785a',-52,26,2.6);V.hinh('M-112 -46H112L136 20H-136Z','#ffe6b0',-46,20,1.6);for(let i=0;i<11;i++)L([[-104+i*21,-44],[-126+i*25.4,18]],2,i%2?'#f43b4740':'#35c48d40');
 [[-74,-20,'#7fd06a'],[-30,-26,'#fffaf0'],[14,-20,'#ffd45c'],[58,-26,'#ff9a90']].forEach(([a,b,c])=>{V.bong(a,b+7,20,4);V.bau(a,b,19,8,'#e8b27a',2);V.bau(a,b-3,13,5.4,c,1.5);E(a-4,b-5,4,1.6,'#ffffffa0')});[[-60,6],[-24,8]].forEach(([a,b])=>{V.hop(a-14,b-16,28,19,5,'#5cb85a',2);R(a-2,b-15,4,17,'#ffeaa0');R(a-13,b-8.5,26,3.4,'#ffeaa0')})}
const bang=(t,a,b)=>{const w=Math.max(104,t.length*11+26);CANHVE.dan('bang'+t,-w/2-6,-38,w+12,74,()=>{CANHVE.que([[0,-2],[0,30]],5,CANHVE.GO);CANHVE.bienGo(t,0,-13,w,35,16.5)},a,b)};

// ===== Vật chuyển động =====
function co(a,b,t,c,i,cao=96){L([[a,b],[a,b-cao]],4,'#7a5a34');C(a,b-cao-3,4,'#ffc83d');const n=7,tr=[],du=[];for(let j=0;j<=n;j++){const u=j/n,y=Math.sin(t/330-u*4.2+i*1.7)*7*u;tr.push([a+u*54,b-cao+y+u*4]);du.push([a+u*54,b-cao+38+y-u*2])}
 P([...tr,...du.reverse()],c[0]);const m=tr.map((p,j)=>[p[0],p[1]+9]),k=tr.map((p,j)=>[p[0],p[1]+26-j*.8]);P([...m.slice(0,6),...k.slice(0,6).reverse()],c[1])}
function dieu(i,t){const a=[1180,870][i]+Math.sin(t/2600+i*2)*90,b=[170,120][i]+Math.sin(t/1700+i)*26,r=Math.cos(t/2600+i*2)*.28,[p,q]=[[980,335],[905,330]][i];
 g.strokeStyle='#fff9';g.lineWidth=1.1;g.beginPath();g.moveTo(p,q-42);g.quadraticCurveTo((p+a)/2,(q+b)/2+36,a,b);g.stroke();
 for(let d=0;d<2;d++){const pts=[];for(let j=0;j<10;j++)pts.push([a-r*40+(d?10:-10)+Math.sin(t/260-j*.6+d)*j*1.1-r*j*7,b+20+j*8]);L(pts,3,d?'#ffc83d':'#ff7fae')}
 g.save();g.translate(a,b);g.rotate(r);const c=['#e0182d','#1f8a7a'][i];P([[0,-30],[44,-4],[0,24],[-44,-4]],c);P([[0,-30],[0,24],[-44,-4]],'#ffffff30');P([[0,-15],[20,-3],[0,10],[-20,-3]],'#ffd45c');L([[-44,-4],[44,-4]],2,'#7a3a1a');L([[0,-30],[0,24]],2,'#7a3a1a');g.restore()}

// Người đi hội: tự chọn chỗ muốn tới rồi đi, tăng giảm tốc và đổi hướng từ từ, tránh vật cản và tránh nhau như đàn vịt ở ao
const CAN=[[700,600,34],[255,415,150],[640,395,30],[1090,425,150],[330,830,185],[1090,845,165],[700,735,34],[1303,560,20],[1487,560,20],[980,335,20],[905,330,20]];
const DEN=[[420,560],[500,650],[560,520],[880,540],[920,690],[820,780],[560,780],[1250,620],[1330,700],[1300,480],[470,360],[850,430],[150,620],[90,760],[620,900],[800,920],[1390,860],[1330,320]];
const khach=[[9,480,650],[3,900,700],[8,1250,640],[5,600,800],[6,150,640]].map(([n,a,b],i)=>({n,x:a,y:b,h:i,toc:0,di:i*3,nghi:i*.8,ket:0,d:1,i,dich:DEN[i*3]}));
let truoc=0;
function buoc(c,dt){let mu=c.dich[0]-c.x,mv=(c.dich[1]-c.y)/.7,toc=52+c.i*4;const xa=Math.hypot(mu,mv);
 if(c.nghi>0){c.nghi-=dt;toc=0}else{c.ket+=dt;if(xa<22||c.ket>16){c.nghi=1.2+Math.random()*3.5;c.ket=0;c.dich=DEN[Math.random()*DEN.length|0];toc=0}else toc*=mem(0,90,xa)*.75+.25}
 const m=xa||1;mu/=m;mv/=m;const tranh=(a,b,r,f)=>{const p=c.x-a,z=(c.y-b)/.7,k=Math.hypot(p,z)||1;if(k<r){const l=(1-k/r)*f;mu+=p/k*l-z/k*l*.6;mv+=z/k*l+p/k*l*.6}}; // vừa đẩy ra vừa lách vòng qua
 CAN.forEach(([a,b,r])=>tranh(a,b,r+46,3.4));khach.forEach(o=>o!=c&&tranh(o.x,o.y,62,1.8));tranh(x,Y,58,1.6);
 let l=Math.atan2(mv,mu)-c.h;l=Math.atan2(Math.sin(l),Math.cos(l));if(toc)c.h+=Math.max(-3.2*dt,Math.min(3.2*dt,l));toc*=Math.max(.2,Math.cos(l/2));
 c.toc+=(toc-c.toc)*Math.min(1,dt*3);c.x+=Math.cos(c.h)*c.toc*dt;c.y+=Math.sin(c.h)*c.toc*dt*.7;c.x=Math.max(50,Math.min(HW-50,c.x));c.y=Math.max(290,Math.min(960,c.y));
 c.di+=c.toc*dt*.05;const q=Math.cos(c.h);if(Math.abs(q)>.2)c.d=q<0?-1:1}
const veNguoi=(o,a,b,k,t,d=1,di=0,nghieng=0)=>{g.save();g.translate(a,b);if(nghieng)g.rotate(nghieng);g.scale(k,k);g.translate(0,-322);person(0,'',d,di,o,t+a*50);g.restore()};

// Các gian trò chơi, diễn sẵn cho người đi ngang xem
function gianNieu(t){const {x:a,y:b}=GIAN[0];g.save();g.translate(a,b-42);CANHVE.dan('gianieu',-150,-164,300,176,giaNieu);for(let i=0;i<4;i++){const u=Math.sin(t/900+i*1.4)*.1,p=-84+i*56;g.save();g.translate(p,-142);g.rotate(u);L([[0,0],[0,46]],1.8,'#5a3a20');nieu(0,64,1,['#b5653a','#a4552e','#c0744a','#ad5d34'][i]);g.restore()}g.restore()}
function gianCon(t){const {x:a,y:b}=GIAN[1];g.save();g.translate(a,b-30);CANHVE.dan('cotcon',-14,-272,30,278,cotCon);g.translate(2,-262);g.rotate(Math.sin(t/1100)*.06);g.lineWidth=6;g.strokeStyle='#d0142a';g.beginPath();g.ellipse(0,-30,27,30,0,0,7);g.stroke();g.lineWidth=2;g.strokeStyle='#ffd45c';g.beginPath();g.ellipse(0,-30,20,23,0,0,7);g.stroke();
 for(let i=0;i<5;i++){const u=i*.6-1.2;const pts=[];for(let j=0;j<5;j++)pts.push([Math.sin(u)*28+Math.sin(t/300-j*.7+i)*j*1.6,-4+j*7]);L(pts,3,['#e0182d','#ffc83d','#2bb673','#1f8ad0','#ff7fae'][i])}g.restore();
 // quả còn bay qua bay lại qua vòng
 const p=t/2600%2,u=p<1?p:2-p,X=a-92+184*u,Z=b-60-Math.sin(u*Math.PI)*262,hd=p<1?-1:1;for(let j=1;j<7;j++){const u2=u+hd*j*.02;C(a-92+184*u2,b-60-Math.sin(Math.max(0,Math.min(1,u2))*Math.PI)*262+j*2.2,4.4-j*.5,j%2?'#ffc83d':'#ff7fae')}C(X,Z,8,'#d0142a');C(X,Z,4,'#ffd45c')}
function gianSap(t){const {x:a,y:b}=GIAN[2],ph=t/620%1,h=.5+.5*Math.cos(ph*6.283),gap=8+17*mem(.2,.75,h);
 for(let i=0;i<3;i++){const X=a-92+i*92;for(const d of [-1,1]){L([[X+d*gap-8,b-66],[X+d*gap+8,b+18]],6,'#5f8f2a');L([[X+d*gap-8,b-66],[X+d*gap+8,b+18]],3,'#a3c95c')}}
 const lan=t/1240,n=Math.floor(lan),u=mem(.1,.9,lan-n),vt=k=>{const m=((k%4)+4)%4;return m<3?m:1},nh=Math.sin(Math.min(1,u)*Math.PI)*16;
 for(const [d,o,e] of [[0,3,-34],[2,11,-8]]){const p=a-92+92*(vt(n+d)+(vt(n+d+1)-vt(n+d))*u);E(p,b+e,17,4,'#0003');veNguoi({n:o},p,b+e-nh,.66,t,vt(n+d+1)<vt(n+d)?-1:1)}}
const sauSap=t=>{const {x:a,y:b}=GIAN[2];[4,6].forEach((n,i)=>veNguoi({n},a-160+i*320,b-16,.72,t,i?-1:1,0,(i?-1:1)*(.05+.04*Math.cos(t/620*6.283))))};
function gianKeo(t){const {x:a,y:b}=GIAN[3],p=Math.sin(t/1500)*12+Math.sin(t/640)*6,y=b-34;for(let i=0;i<3;i++){const l=.2+Math.sin(t/320+i)*.035;E(a-166+i*46+p,b+2,18,4,'#0003');E(a+166-i*46+p,b+2,18,4,'#0003');veNguoi({n:[11,5,6][i]},a-166+i*46+p,b,.72,t,1,0,-l);veNguoi({n:[1,4,8][i]},a+166-i*46+p,b,.72,t,-1,0,l)}
 const pts=[];for(let i=0;i<=16;i++)pts.push([a-176+i*22+p,y+Math.sin(i/16*Math.PI)*4+Math.sin(t/110+i)*.8]);L(pts,6,'#8a5a2a');L(pts,2,'#d9b06a');P([[a+p-4,y+2],[a+p+4,y+2],[a+p+7+Math.sin(t/200)*3,y+30],[a+p-5+Math.sin(t/200)*3,y+26]],'#e0182d');L([[a,b-6],[a,b+12]],3,'#fff')}
function gianBanh(t){const {x:a,y:b}=GIAN[4];CANHVE.dan('chieubanh',-154,-58,308,100,chieuBanh,a,b);veNguoi({n:0},a-52,b-46,.72,t,1,0,Math.sin(t/700)*.03);veNguoi({n:9},a+44,b-46,.72,t,-1,0,Math.sin(t/760+1)*.03);
 const p=a+206,q=b-4;for(let i=-3;i<4;i++){const h=15+Math.sin(t/90+i*1.9)*5+Math.sin(t/53+i)*3;P([[p+i*8-6,q],[p+i*8,q-h],[p+i*8+6,q]],i%2?'#ffc41f':'#ff5a1a')}CANHVE.dan('noibanh',-46,-72,92,76,CANHVE.noiBanh,p,q);
 for(let i=0;i<7;i++){const u=(t/2600+i/7)%1;C(p+Math.sin(u*5+i)*13*u,q-72-u*74,5+u*11,`rgba(255,255,255,${.42*(1-u)*Math.min(1,u*6)})`)}}
function neu(t){CANHVE.dan('neuhoi',-42,-320,150,334,()=>{g.scale(1.3,1.3);cayNeu()},700,600);
 for(const d of [-1,1]){const pts=[];for(let i=0;i<=14;i++){const u=i/14;pts.push([700+(d<0?6:14)+d*u*225,600-250+u*150+Math.sin(u*Math.PI)*34+Math.sin(t/700+u*5+d)*3*Math.sin(u*Math.PI)])}L(pts,1.3,'#6b4a2a');for(let i=1;i<14;i++){const [a,b]=pts[i],k=Math.sin(t/260+i+d)*2.5;P([[a-7,b],[a+7,b],[a+k,b+17]],['#e0182d','#ffc41f','#2bb673','#1f8ad0','#ff7fae'][i%5])}L([[pts[14][0],pts[14][1]],[pts[14][0],600+18]],4,'#7a5a34')}}

let ds=[],T0=0;
function canh(t){T0=t;const k=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.8),dt=Math.min(.05,Math.max(0,(t-truoc)/1000));truoc=t;
 const dep=ANHDUNG.nen('hoi-xuan');if(!dep)g.drawImage(cached('hx'+k,0,0,HW,HH,k,nen),0,0,HW,HH);
 if(!dep)for(let i=0;i<7;i++){const a=(i*250+t*.009)%(HW+200)-100;CANHVE.mayTroi(a,34+i%3*18)}
 khach.forEach(c=>buoc(c,dt));
 const v=(y,d)=>ds.push([y,d]),CO5=[['#e0182d','#ffd45c'],['#1f8a7a','#ffe9b0'],['#ffb41f','#d0142a'],['#7b3fa0','#ffd45c'],['#1f6fb0','#fff3d0']];ds=[];
 for(let i=0;i<8;i++){const a=[60,430,520,800,880,1230,1330,1440][i],b=[330,262,262,262,262,300,262,300][i];v(b,()=>co(a,b,t,CO5[i%5],i))}
 if(dep)for(const w of BO_CUC.khu['hoi-xuan'].vat)if(!w.nen&&!w.ma)v(w.y,()=>cheMo(w,()=>ANHDUNG.ve(w.hinh,w.x,w.y,w.s||1,'hoi-xuan')));
 v(560,()=>{if(ANHDUNG.ve('cong-hoi',1395,560,1,'hoi-xuan'))return;g.save();g.translate(1395,560);g.drawImage(cached('hxcong'+k,-125,-180,250,190,k,cong),-125,-180,250,190);g.restore()});
 v(601,()=>neu(t));v(TRUM[1],()=>{const [a,b]=TRUM;E(a,b,24,6,'#0003');veNguoi({n:7},a,b,.95,t);const z=b-128+Math.sin(t/300)*3,q=HOIXUAN.quaLon?.();C(a,z,q?14:10,q?'#e0182d':'#177a3c');T(q?'!':'☺',a,z+5,14,'#fff')});
 v(GIAN[0].y-42,()=>gianNieu(t));v(GIAN[1].y-30,()=>gianCon(t));v(GIAN[2].y-60,()=>gianSap(t));v(GIAN[2].y-16,()=>sauSap(t));v(GIAN[3].y,()=>gianKeo(t));v(GIAN[4].y-30,()=>gianBanh(t));
 const BG=[[255,248],[525,392],[1090,300],[330,752],[905,812]];GIAN.forEach((d,i)=>v(BG[i][1]+32,()=>{bang(d.ten,...BG[i]);if(HOIXUAN.daThang?.(d.id)){C(BG[i][0]+Math.max(104,d.ten.length*11+26)/2,BG[i][1]-28,11,'#177a3c');T('✓',BG[i][0]+Math.max(104,d.ten.length*11+26)/2,BG[i][1]-23,14,'#fff')}}));
 [[980,335,1],[905,330,11]].forEach(([a,b,n],i)=>v(b,()=>{E(a,b,16,4,'#0003');veNguoi({n},a,b,.68,t,1)}));v(9999,()=>[0,1].forEach(i=>dieu(i,t)));
 khach.forEach(c=>v(c.y,()=>{E(c.x,c.y,19,5,'#0003');veNguoi({n:c.n},c.x,c.y,.85,t,c.d,c.toc>6?c.di:0)}));
 for(let i=0;i<6;i++){const a=(rnd(i+4)*HW+t*.018)%HW,b=300+rnd(i+8)*600+Math.sin(t/420+i)*22,w=2+Math.abs(Math.sin(t/85+i))*5;v(b+40,()=>{E(a-w,b,w,4,'#ffd60a');E(a+w,b,w,4,'#ff9dbf')})}
 ds.sort((a,b)=>a[0]-b[0]);ds.forEach(([y,d])=>y<=Y&&d())}

// ===== Nối vào game =====
const vao=()=>{go('hoi-xuan');x=RA[0]-60;Y=RA[1];face='s';dir=-1;fx=[]},ve=()=>{go('city');[x,Y]=VUNG_DATA.festivalReturn;face='s';dir=1;keys.l=keys.r=keys.u=keys.d=0;walk=0;fx=[]};
const veCu=village;village=t=>{if(place!='hoi-xuan')return veCu(t);canh(t);if(x>=HW-35&&keys.r&&Y>560&&Y<700&&!next)next=ve};
const truocCu=front;front=t=>{if(place!='hoi-xuan')return truocCu(t);ds.forEach(([y,d])=>y>Y&&d())};
const chanCu=blocked;blocked=(a,b)=>place!='hoi-xuan'?chanCu(a,b):BO_CUC.khu['hoi-xuan'].vat.some(w=>!w.nen&&!w.ma&&BO_CUC.chan(w,a,b))||b<285||b>965||Math.hypot(a-700,(b-600)*2)<26||Math.hypot(a-TRUM[0],(b-TRUM[1])*2)<32||Math.hypot(a-642,(b-380)*2)<22||[1303,1487].some(p=>Math.hypot(a-p,(b-560)*2)<20)
 ||(Math.abs(a-255)<128&&b>392&&b<418)||(Math.abs(a-1090)<128&&b>366&&b<444)||(Math.abs(a-330)<190&&b>826&&b<858)||(Math.abs(a-1090)<142&&b>800&&b<878)||Math.hypot(a-1296,(b-850)*2)<46||[[980,335],[905,330]].some(p=>Math.hypot(a-p[0],(b-p[1])*2)<24);
const spotCu=spot;spot=()=>{
 if(place=='city'&&!room&&x<110&&Y>600&&Y<790)return['Vào Hội xuân',()=>next=vao];
 if(place!='hoi-xuan')return spotCu();
 if(x>HW-125&&Y>540&&Y<720)return['Về phố',()=>next=ve];
 if(Math.hypot(x-TRUM[0],Y-TRUM[1])<78)return['Gặp trùm hội',()=>HOIXUAN.gapTrum()];
 const d=GIAN.map(d=>[d,Math.hypot((x-d.x)*.62,Y-d.y)]).sort((a,b)=>a[1]-b[1])[0];
 if(d[1]<(d[0].id=='con'?82:112))return['Chơi '+d[0].ten,()=>HOIXUAN.choi(d[0].id)];
 return['Đi dạo',()=>{}]};
return{GIAN,HW,HH,vao,ve,veNguoi,nieu,co,mem,khach}})();
