// Sông Hoài ở Hội An: vân sáng dưới nước, sóng lượn, bóng Chùa Cầu, cá chép, hoa đăng trôi và hai chiếc ghe chèo qua lại.
// Mọi chuyển động đều tính liền mạch theo thời gian: ghe tới bờ thì quay đầu, hoa đăng tới bờ thì mờ dần, không có gì tự nhiên hiện ra hay biến mất.
const SONG=(()=>{
const {P,V,N,M,E:EL,G:NHOM,que,hoa,la,svg}=veVatPham.bo;
const X0=20,Y0=1218,W=730,H=82,DO='#f43b47',VANG='#ffc933',TAU=Math.PI*2;
const rnd=i=>{const v=Math.sin(i*91.7)*4375.5;return v-Math.floor(v)}; // nạp trước game.js nên có bản riêng
const kep=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
// ===== Hình dựng sẵn =====
const den=m=>()=>P('M-13 0Q-14-8-9-10Q-7-4-4-1ZM13 0Q14-8 9-10Q7-4 4-1Z',m,1.8)+P('M-10 2Q-11-9-5-13Q-1-6 0 2ZM10 2Q11-9 5-13Q1-6 0 2Z',m,1.8)+P('M-5 3Q-7-7 0-14Q7-7 5 3Z','#fff0c8',1.8)+M('M0-9Q3.4-4 0-1Q-3.4-4 0-9Z','#ff9a26')+M('M0-6.4Q1.7-3.6 0-1.8Q-1.7-3.6 0-6.4Z','#fff6b8')+P('M-13 1Q0 5 13 1Q10 7 0 7Q-10 7-13 1Z','#5fbf62',1.7);
const vo=()=>P('M-56-15Q-64-23-71-31Q-58-29-49-18Q0-9 47-18Q60-28 77-37Q71-18 57-5Q47 8 31 8H-31Q-46 6-56-15Z','#c27a40',2.4)
 +N('M-55-14Q0-2 56-15','#f3bd7c',2.6)+N('M-48-5Q0 5 50-6M-40 2Q0 8 40 1','#8a4a24',1.5,.7)+M('M59-20Q66-25 72-31Q69-20 61-11Z',DO)
 +EL(55,-10,4.8,3.6,'#fff')+EL(56,-10,2.3,2.3,'#3a1626')+EL(56.8,-10.8,.8,.8,'#fff');
const khoang=()=>V(0,-17,49,6.6,'#7a4526',2);
const cho=[()=>[[24,-23],[34,-23],[29,-30],[39,-29],[44,-23]].map(q=>V(q[0],q[1],5.8,5.6,'#ff9a26',1.7)+EL(q[0]-1.6,q[1]-2,1.6,1.2,'#fff',.7)).join('')+la(30,-34,.5,20),
 ()=>la(20,-22,.8,-30)+la(46,-22,.8,40)+hoa(25,-26,5.6,'#ffc62e')+hoa(35,-31,6,'#ff86b0',VANG)+hoa(43,-25,5.4,'#fff6d6')+hoa(34,-22,5,'#ff6a7c',VANG)];
const treo=()=>que('M-45-14L-52-62Q-52-68-44-67','#a8683a',2.8);
const long=()=>N('M0 0V5','#a8683a',1.6)+V(0,13,8.4,8.6,'#ff5a4a',2)+N('M0 5Q-6 13 0 21M0 5Q6 13 0 21','#ffd98a',1.1,.85)+P('M-4 3.4H4V6H-4ZM-4 20H4V22.6H-4Z',VANG,1.3)+N('M-1.6 24v6M1.6 24v6',DO,1.4);
const cheo=()=>que('M0 0L0 40','#d99a5c',2.6)+P('M-3.6 36H3.6L4.4 52Q0 56-4.4 52Z','#e8b06a',1.8);
const laSen=()=>P('M0 0L20-3Q22 6 8 9Q-10 11-19 3Q-22-6-6-9Q10-11 19-5Z','#5fbf62',2)+N('M0 0L-14 2M0 0L-4-6.6M0 0L6 6.6M0 0L9-6.6','#bff0a0',1.2);
const sen=()=>laSen()+NHOM(-5,-5,.62,0,P('M0 4Q-17 4-15-8Q-8-6-5 0ZM0 4Q17 4 15-8Q8-6 5 0Z','#ff8fb8',2.2)+P('M0 4Q-11-2-6-15Q0-8 0 2ZM0 4Q11-2 6-15Q0-8 0 2Z','#ffb3cf',2.2)+P('M0 4Q-7-6 0-18Q7-6 0 4Z','#ffe0ec',2.2));
const HINH={den0:[den('#ff7a6a'),-18,-19,36,30,3],den1:[den('#ffc84a'),-18,-19,36,30,3],den2:[den('#ff8fb8'),-18,-19,36,30,3],
 ghe0:[()=>treo()+khoang()+cho[0]()+vo(),-82,-76,170,92,4],ghe1:[()=>treo()+khoang()+cho[1]()+vo(),-82,-76,170,92,4],vo:[vo,-82,-76,170,92,0],
 long:[long,-14,-4,28,40,3],cheo:[cheo,-9,-5,18,66,3],laSen:[laSen,-26,-15,52,30,0],sen:[sen,-26,-22,52,38,0]};
const kho={};let can=0,co=0;
for(const [ten,[ve,x,y,w,h,v]] of Object.entries(HINH)){can++;const i=new Image();i.onload=()=>{const a=document.createElement('canvas');a.width=w*3;a.height=h*3;a.getContext('2d').drawImage(i,0,0,a.width,a.height);kho[ten]=a;co++};
 i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(ve,[x,y,w,h],0,0,v?3:0).replace('width="100%" height="100%"',`width="${w*3}" height="${h*3}"`))}
const dan=(ten,x,y,q=0,a=1,b=1)=>{if(!kho[ten])return;const k=HINH[ten];g.save();g.translate(x,y);g.rotate(q);g.scale(a,b);g.drawImage(kho[ten],k[1],k[2],k[3],k[4]);g.restore()};
// vân sáng dưới nước: đường ranh giữa các ô ngẫu nhiên, nối mép được nên trôi mãi không thấy chỗ ghép
const van=(rong,cao,so,mam)=>{const a=document.createElement('canvas');a.width=rong;a.height=cao;const c=a.getContext('2d'),d=c.createImageData(rong,cao),hat=[];
 for(let i=0;i<so;i++)hat.push([rnd(i*3+mam)*rong,rnd(i*7+mam+1)*cao]);
 for(let j=0;j<cao;j++)for(let i=0;i<rong;i++){let m=1e9,n=1e9;for(const [u,v] of hat){let p=Math.abs(i-u),q=Math.abs(j-v);if(p>rong/2)p=rong-p;if(q>cao/2)q=cao-q;const k=p*p*.42+q*q*1.5;if(k<m){n=m;m=k}else if(k<n)n=k}
  const z=kep(1-(Math.sqrt(n)-Math.sqrt(m))/3.4),o=(j*rong+i)*4;d.data[o]=226;d.data[o+1]=252;d.data[o+2]=255;d.data[o+3]=z*z*(3-2*z)*255}
 c.putImageData(d,0,0);const b=document.createElement('canvas');b.width=rong*3;b.height=cao;for(let i=0;i<3;i++)b.getContext('2d').drawImage(a,i*rong,0);b.chu=rong;return b}; // chép ba lần để cắt chỗ nào cũng liền, không lộ vết nối
let VAN,LOP;const vh9=()=>cv.clientHeight/s;
const quang=(m,r)=>{const a=document.createElement('canvas');a.width=a.height=r*2;const c=a.getContext('2d'),q=c.createRadialGradient(r,r,0,r,r,r);q.addColorStop(0,m+'cc');q.addColorStop(.4,m+'55');q.addColorStop(1,m+'00');c.fillStyle=q;c.fillRect(0,0,r*2,r*2);return a};
let SANG;
// các nét nhỏ của mặt nước cũng dựng sẵn: gợn sóng, vòng nước, đốm sáng, bóng đèn, cá
const NET={},net=(ten,w,h,ve)=>{const a=NET[ten]=document.createElement('canvas'),c=a.getContext('2d');a.width=w;a.height=h;c.fillStyle=c.strokeStyle='#fff';c.lineCap='round';ve(c)};
const dungNet=()=>{
 net('song',96,18,c=>{c.lineWidth=4;c.beginPath();c.moveTo(4,14);c.bezierCurveTo(30,2,60,2,92,14);c.stroke()});
 net('vong',128,56,c=>{c.lineWidth=3.4;c.beginPath();c.ellipse(64,28,60,24,0,0,TAU);c.stroke()});
 net('sao',48,32,c=>{c.moveTo(0,16);c.quadraticCurveTo(24,16,24,0);c.quadraticCurveTo(24,16,48,16);c.quadraticCurveTo(24,16,24,32);c.quadraticCurveTo(24,16,0,16);c.fill()});
 net('bongden',32,40,c=>{c.fillStyle='#ffe3a0';[[14,5],[11.4,15],[8.8,25],[6,35]].forEach(q=>{c.beginPath();c.ellipse(16,q[1],q[0],3,0,0,TAU);c.fill()})});
 net('mep',240,24,c=>{for(const [y,l,a] of[[7,5.4,.8],[18,4,.3]]){c.globalAlpha=a;c.lineWidth=l;c.beginPath();for(let x=-6;x<=246;x+=6)c.lineTo(x,y+Math.sin(x/240*TAU*2)*2.6+Math.sin(x/240*TAU*3+1)*1.6);c.stroke()}});
 [['#ff8a4a','#fff2e0'],['#ffe9d6','#ff7a4a']].forEach(([m,n],i)=>{net('ca'+i,66,30,c=>{c.fillStyle=m;c.beginPath();c.ellipse(33,15,30,13,0,0,TAU);c.fill();c.fillStyle=n;c.beginPath();c.ellipse(39,13,11,7,0,0,TAU);c.fill()});net('duoi'+i,36,42,c=>{c.fillStyle=m;c.moveTo(36,21);c.quadraticCurveTo(15,0,3,6);c.quadraticCurveTo(12,21,3,36);c.quadraticCurveTo(15,42,36,21);c.fill()})})};
const vong9=(x,y,rx,ry,mo)=>{g.globalAlpha=mo;g.drawImage(NET.vong,x-rx*1.067,y-ry*1.167,rx*2.133,ry*2.333)};
const dom=(x,y,r,mo)=>{g.globalAlpha=mo;g.drawImage(NET.sao,x-r*1.6,y-r,r*3.2,r*2)};
// lòng sông và kè đá, dựng một lần
function long9(){
 box(X0-9,Y0-13,W+18,H+30,22,'#8a6f5c');box(X0-7,Y0-12,W+14,H+30,20,'#d9c3a0');
 for(let i=0;i<31;i++){const a=X0-3+i*23.8;box(a,Y0-11+rnd(i)*1.4,21.6,10,4,['#e8d6b4','#cfb894','#dcc7a2'][i%3]);R(a+4,Y0-9,11,1.6,'#fff6')}
 for(let j=0;j<4;j++){box(X0-7,Y0+4+j*21,7,18,3,'#cfb894');box(X0+W,Y0+4+j*21,7,18,3,'#cfb894')}
 box(X0,Y0,W,H+20,16,G(0,Y0,0,Y0+H,'#6fd0de','#3fa3cf','#2f78b8'));
 g.save();g.beginPath();g.roundRect(X0,Y0,W,H+20,16);g.clip();
 for(let i=0;i<9;i++)E(X0+rnd(i+3)*W,Y0+26+rnd(i+13)*50,46+rnd(i)*50,9+rnd(i+5)*8,i%2?'#1f5fa02e':'#8fe4ea2e');
 R(X0,Y0,W,7,'#1d5a8a38');g.restore();
 for(let i=0;i<26;i++){const a=X0+rnd(i+31)*W;if(a>60&&a<330)continue;L([[a,Y0-9],[a-3,Y0-16-rnd(i)*5]],2,'#5fa84a');L([[a+2,Y0-9],[a+5,Y0-15-rnd(i+2)*5]],2,'#7cc45e')}
}
// ===== Ghe: x theo thời gian, hai đầu sông thì chậm lại rồi quay mũi =====
const GHE=[{n:6,y:1262,l:0,cu:43000,le:.35},{n:3,y:1287,l:1,cu:52000,le:.02}];
const oGhe=(c,t)=>{const f=(t/c.cu+c.le)*TAU,k=.985,x=385+Math.asin(k*Math.sin(f))/Math.asin(k)*285,v=Math.cos(f);return{x,d:kep(v*5,-1,1),v:kep(Math.abs(v)*4)}};
const nhip=(x,t)=>Math.sin(t/900+x/46)*1.5+Math.sin(t/610+x/27)*.7; // mặt sóng tại x
// hoa đăng: trôi theo dòng, gần ghe thì dạt ra
const DEN=Array.from({length:9},(_,i)=>({l:i%3,x:i*83+rnd(i)*30,y:1236+((i*37)%5)*12.5,to:.62+((i*37)%5)*.06}));
const oDen=(c,t,ghe)=>{const q=((c.x+t*.009)%(W+10))-5,x=X0+q;let y=c.y;for(const h of ghe){const k=Math.exp(-(((x-h.x)/62)**2));y+=(y<h.y+1?-1:1)*k*Math.max(0,17-Math.abs(y-h.y))}
 return{x,y:kep(y,Y0+13,Y0+H-6),mo:kep(Math.min(q-12,W-q-12)/26)}};
let ghe=[];
// máy yếu: khung hình kéo dài quá 24 ms một lúc thì mờ dần cá, bóng cầu và lớp vân thứ hai (day: 1 đủ, 0 gọn)
let day=1,tb=16,tr=0,gon=false;
const doMay=t=>{const d=t-tr;tr=t;if(d>0&&d<200){tb+=(d-tb)*.02;if(tb>24)gon=true;else if(tb<15)gon=false}day=kep(day+(gon?-1:1)*Math.min(d,50)/1200)};
const chuan=()=>{if(!VAN){VAN=[van(360,82,34,1),van(292,82,26,50)];SANG=quang('#ffd98a',40);LOP=document.createElement('canvas');LOP.width=Math.ceil(W/1.5);LOP.height=74;dungNet()}};
function ve(t,k){
 doMay(t);const dep=richFX(),toi9=isNight();chuan();
 g.drawImage(cached('song',X0-12,Y0-24,W+24,H+24,k,long9),X0-12,Y0-24,W+24,H+24);
 if(camy+vh9()<Y0-4){ghe=[];return} // sông còn ở dưới màn hình
 ghe=GHE.map(c=>({...oGhe(c,t),y:c.y,c}));
 g.save();g.beginPath();g.roundRect(X0,Y0,W,H+20,16);g.clip();
 // hai lớp vân sáng trôi ngược nhau và co giãn nhẹ, chỗ giao nhau lung linh
 // (trộn ở ảnh nhỏ rồi dán một lần cho nhẹ máy)
 {const q=LOP.getContext('2d');q.clearRect(0,0,LOP.width,LOP.height);
 VAN.slice(0,dep&&day>.02?2:1).forEach((a,i)=>{const r=a.chu,u=((i?-1:1)*t*.0075+Math.sin(t/3100+i)*7)/1.5,v=Math.sin(t/2300+i*2)*2.4;q.globalAlpha=(i?.2*day:.27)+Math.min(1,i?day:1)*Math.sin(t/1700+i*2)*.04;
  q.drawImage(a,-(((-u%r)+r)%r),v-4)});
 g.drawImage(LOP,X0,Y0,W,H)}
 // bóng Chùa Cầu lượn theo sóng
 const cau=objs.cau;if(cau&&day>.02){const n=11,w=cau.width,h=cau.height;for(let i=0;i<n;i++){const y=1245+i*5,z=h*(.96-i*.052);g.globalAlpha=.26*day*(1-i/n);g.drawImage(cau,0,z-h*.052,w,h*.052,80+Math.sin(t/520+i*.85)*(1+i*.42),y,240,5.4)}g.globalAlpha=1}
 // cá chép lững lờ dưới nước
 if(dep&&day>.02)for(let i=0;i<4;i++){const f=t/(15000+i*2600)*TAU+i*1.9,x=400+Math.sin(f)*(210+i*26)+Math.sin(f*2.3)*30,y=1262+Math.sin(f*1.7+i)*22,vx=Math.cos(f)*(210+i*26)+Math.cos(f*2.3)*69,vy=Math.cos(f*1.7+i)*37,q=Math.atan2(vy,vx),w=Math.sin(t/170+i*2)*.42;
  g.save();g.globalAlpha=.5*day;g.translate(x,y);g.rotate(q);g.scale(1,.72);const n='ca'+i%2;g.save();g.translate(-8,0);g.rotate(w);g.drawImage(NET['duoi'+i%2],-12,-7,12,14);g.restore();g.drawImage(NET[n],-11,-5,22,10);g.restore()}
 // sóng lượn: các dải cong chạy dọc sông, dải gần to và đậm hơn
 for(let j=0;j<4;j++){const y=Y0+15+j*19,cao=4+j*1.4,b=52+j*16,ch=t*(.011+j*.0035);
  for(let i=-1;i<W/b+1;i++){const x=X0+i*b+(ch%b);if(x<cam-b||x>cam+vw)continue;const s0=rnd(Math.floor(i-Math.floor(ch/b))+j*40);g.globalAlpha=.18+.32*Math.abs(Math.sin(t/1500+s0*9));g.drawImage(NET.song,x,y+nhip(x+j*30,t)+s0*7-3-cao,b*(.36+s0*.36),cao)}}
 // lấp lánh: sáng lên rồi tắt dần, mỗi lần ở một chỗ khác
 for(let i=0;i<(dep?16:6);i++){const z=t/(1500+rnd(i)*900)+rnd(i+20),n=Math.floor(z),f=Math.sin((z-n)*Math.PI);dom(X0+10+rnd(n*13+i*5)*(W-20),Y0+9+rnd(n*7+i*3)*(H-16),f*(2.6+rnd(i+4)*2.6),f*.9)}
 // mép nước vỗ vào kè
 g.globalAlpha=.95;for(let i=0,u=(t*.006)%120;i<8;i++){const x=X0-120+i*120+u;if(x<cam+vw&&x+120>cam)g.drawImage(NET.mep,x,Y0-1+Math.sin(t/900)*.8,120.4,12)}g.globalAlpha=1;
 // lá sen ven bờ
 [['sen',712,1236,.9],['laSen',690,1252,.62],['laSen',727,1262,.72],['sen',52,1284,.8],['laSen',78,1290,.6]].forEach(([n,x,y,z],i)=>dan(n,x,y+nhip(x,t)*.8,Math.sin(t/1300+i*2)*.05,z,z));
 // vệt nước sau đuôi và gợn quanh mạn ghe
 for(const h of ghe){for(let i=0;i<4;i++){const z=((t/1900+i/4)%1);if(h.v>.05)vong9(h.x-h.d*(44+z*58),h.y+3,7+z*16,2.4+z*6,.55*h.v*(1-z))}
  for(let i=0;i<2;i++){const z=(t/2400+i/2)%1;vong9(h.x,h.y+4,50+z*16,6+z*6,.45*(1-z))}g.globalAlpha=1}
 // hoa đăng, từ xa tới gần
 DEN.map((c,i)=>({c,i,...oDen(c,t,ghe)})).sort((a,b)=>a.y-b.y).forEach(({c,i,x,y,mo})=>{if(mo<=0)return;const yy=y+nhip(x,t),chay=.85+Math.sin(t/130+i*3)*.05+Math.sin(t/310+i)*.1,r=(toi9?44:32)*c.to;
  g.globalAlpha=mo*chay*(toi9?.95:.6);g.drawImage(SANG,x-r,yy-r*.95,r*2,r*1.9);
  g.globalAlpha=mo*.5;g.drawImage(NET.bongden,x-8*c.to+Math.sin(t/330+i)*1.4,yy+4,(16+Math.sin(t/260+i*2)*2)*c.to,15);
  g.globalAlpha=mo;dan('den'+c.l,x,yy,Math.sin(t/1100+i*1.7)*.07,c.to,c.to)});
 g.globalAlpha=1;g.restore()}
function veGhe(i,t){const h=ghe[i];if(!h||co<can)return;
 const {x,y,d,v,c}=h,b=nhip(x,t)*1.1,q=Math.sin(t/1150+i*2)*.022+Math.cos(t/900+x/46)*.016,dx=Math.abs(d)<.16?(d<0?-.16:.16):d,ch=t/760+i*2;
 // bóng ghe dưới nước
 g.save();g.beginPath();g.roundRect(X0,Y0,W,H+20,16);g.clip();g.globalAlpha=.2;g.translate(x,y+9);g.scale(dx,-.42);g.drawImage(kho.vo,-82,-76,170,92);g.restore();
 g.save();g.translate(x,y+b);g.rotate(q);
 g.save();g.scale(dx,1);dan('ghe'+c.l,0,0);g.restore();
 // người chèo: phần dưới khuất sau mạn ghe
 g.save();g.beginPath();g.rect(-60,-120,120,112);g.clip();g.imageSmoothingQuality=day>.5?'high':'low';tuong({n:c.n},-10*dx,5+Math.sin(ch)*.6,.6,t,d<0?-1:1);g.restore();
 g.save();g.scale(dx,1);dan('vo',0,0);
 // mái chèo khua vòng, đầu chèo nhấc lên rồi ấn xuống nước
 dan('cheo',-27+Math.cos(ch)*3*v,-27+Math.sin(ch)*2.4*v,.62+Math.cos(ch)*.3*v,1,.86);
 dan('long',-44,-66,-q*2+Math.sin(t/800+i)*.12,.92,.92);g.restore();
 g.restore();
 // mặt nước che đáy ghe
 g.save();g.beginPath();g.roundRect(X0,Y0,W,H+20,16);g.clip();g.lineCap='round';g.strokeStyle='#eafcff';g.lineWidth=2.2;g.globalAlpha=.8;g.beginPath();for(let a=-40;a<=40;a+=8){const yy=y+7.4-a*a/900+Math.sin(t/420+a/9)*1;a==-40?g.moveTo(x+a,yy):g.lineTo(x+a,yy)}g.stroke();g.restore()}
// ===== Hồ nhỏ hình bầu dục, cùng loại nước với sông =====  [tâm x, y, nửa rộng, nửa cao, lá sen: lệch x, lệch y, cỡ, có hoa]
const HO=[[608,150,66,44,[[-42,8,.66,1],[-20,22,.5,0],[40,-13,.5,0],[44,12,.68,1]]],[400,790,200,38,[[-150,4,.7,1],[-118,16,.55,0],[128,-10,.6,0],[150,8,.75,1],[20,18,.6,0]]]];
const nenHo=(rx,ry)=>()=>{const m=(a,b,c,d)=>{g.fillStyle=c;g.beginPath();g.ellipse(0,d||0,a,b,0,0,TAU);g.fill()};
 m(rx+9,ry+8,'#8a6f5c');m(rx+7.5,ry+6.5,'#dcc7a2');const n=Math.round((rx+ry)/9);for(let i=0;i<n;i++){const q=i/n*TAU;g.save();g.translate(Math.cos(q)*(rx+3.6),Math.sin(q)*(ry+3.2));g.rotate(Math.atan2(Math.cos(q)*ry,-Math.sin(q)*rx));box(-8,-2.6,16,5.4,2.6,['#ecdcbc','#cfb894','#e2cfac'][i%3]);g.restore()}
 m(rx,ry,'#2c6f9e');m(rx,ry-2,G(0,-ry,0,ry,'#6fd0de','#3fa3cf','#2f7fbd'),1.6)};
function veHo(i,t,k){const [hx,hy,rx,ry,LA9]=HO[i],dep=richFX();chuan();
 g.drawImage(cached('ho'+i,-rx-12,-ry-12,rx*2+24,ry*2+24,k,nenHo(rx,ry)),hx-rx-12,hy-ry-12,rx*2+24,ry*2+24);
 if(hx+rx<cam||hx-rx>cam+vw||hy+ry<camy||hy-ry>camy+vh9())return;
 g.save();g.translate(hx,hy);g.beginPath();g.ellipse(0,1,rx,ry-1,0,0,TAU);g.clip();
 VAN.slice(0,dep&&day>.02?2:1).forEach((a,j)=>{const r=a.chu,u=((j?-1:1)*t*.005+Math.sin(t/3100+j+i)*6)/1.3;g.globalAlpha=j?.2*day:.27;g.drawImage(a,((-u%r)+r)%r,0,rx*2/1.3,a.height,-rx,-ry-4+Math.sin(t/2300+j*2)*3,rx*2,ry*2+10)});
 // vòng gợn lan ra như có cá đớp, chỗ này tan thì chỗ khác hiện
 for(let j=0;j<3;j++){const z=t/3600+j/3,n=Math.floor(z),f=z-n,q=rnd(n*5+j)*TAU,d=.2+rnd(n*3+j)*.45;for(const e of[0,.22]){const w=f-e;if(w<=0)continue;vong9(Math.cos(q)*rx*d,Math.sin(q)*ry*d,3+w*26,(3+w*26)*.4,.6*(1-f)*Math.min(1,w*6))}}
 for(let j=0;j<(dep?7:3);j++){const z=t/(1500+rnd(j)*900)+rnd(j+20),n=Math.floor(z),f=Math.sin((z-n)*Math.PI),q=rnd(n*13+j*5)*TAU,d=Math.sqrt(rnd(n*7+j*3))*.85;dom(Math.cos(q)*rx*d,Math.sin(q)*ry*d,f*3.6,f*.9)}
 g.globalAlpha=.6;g.strokeStyle='#eafcff';g.lineWidth=1.8;g.beginPath();g.ellipse(0,1+Math.sin(t/900)*.5,rx-3+Math.sin(t/1100)*.8,ry-3.4+Math.sin(t/1300)*.6,0,Math.PI*1.06,Math.PI*1.94);g.stroke();g.globalAlpha=1;
 LA9.forEach(([x,y,z,h],j)=>dan(h?'sen':'laSen',x,y+Math.sin(t/900+j*1.7),Math.sin(t/1300+j*2)*.05,z,z));g.restore()}
return{ve,veGhe,veHo,HO,muc:()=>day,GHE,oGhe,san:()=>co>=can}
})();
