const $=id=>document.getElementById(id),cv=$('c'),dlg=$('dlg');let g=cv.getContext('2d');const main=g;
const W=4800,keys={};let x=120,dir=1,walk=0,money=0,done=new Set(),open=false,fx=[],last=0,cam=0,s=1,vw=800;
const zones=[['Hà Nội','#f6b7a8'],['Huế','#e9c7e8'],['Hội An','#3d2f66'],['Sài Gòn','#9fdcf0']];
// Mỗi nhân vật: vị trí, tên, màu áo, lời thoại, câu hỏi, đáp án (đúng ở vị trí ok), lời đáp
const N=[
{x:420,n:'Bà Năm gói bánh chưng',c:'#7a4a2b',i:'',q:'Cháu ơi, Tết đến rồi! Đố cháu biết bánh chưng gói bằng lá gì?',a:['Lá chuối khô','Lá dong','Lá sen'],ok:1,y:'Giỏi quá! Lá dong, gạo nếp, đỗ xanh, thịt lợn. Bà lì xì cháu nhé.'},
{x:950,n:'Bé Bông',c:'#e4356b',i:'',q:'Anh chị ơi, mùng Một gặp ông bà thì mình nói gì ạ?',a:['Chúc ông bà sức khoẻ, sống lâu','Ông bà cho con xin tiền','Con đi ngủ đây'],ok:0,y:'Đúng rồi! Bé chia cho bạn một bao lì xì nè.'},
{x:1550,n:'Ông đồ',c:'#1f2a44',i:'',chu:1,q:'Đầu năm xin chữ lấy may. Con muốn ông viết chữ gì?'},
{x:2150,n:'Cô gái áo dài tím',c:'#7b3fa0',i:'',q:'Trước Ngọ Môn, đố bạn: ngày 23 tháng Chạp người Việt tiễn ai về trời?',a:['Chú Cuội','Ông Công, ông Táo','Thánh Gióng'],ok:1,y:'Chính xác! Các Táo cưỡi cá chép lên chầu trời. Tặng bạn lộc đầu xuân.'},
{x:2850,n:'Chú bán đèn lồng',c:'#b8621b',i:'',lan:1,q:'Phố Hội đêm xuân đẹp lắm. Muốn thả đèn hoa đăng cầu may không?',a:['Thả một chiếc đèn'],ok:0,y:'Đèn trôi theo sông Hoài, mang điều ước của bạn đi xa.'},
{x:3650,n:'Đội múa lân',c:'#e8890c',i:'',lion:1,q:'Tùng cắc tùng! Đánh trống cho lân nhảy nào! Lân hay được thưởng gì treo trên cao?',a:['Rau xanh kèm bao lì xì','Bánh mì','Cục đá'],ok:0,y:'Hay! Đó là tục “hái lộc”. Lân nhảy mừng và chia lộc cho bạn!'},
{x:4400,n:'Anh bán hoa chợ Tết',c:'#1d7a5f',i:'',q:'Hoa Tết đây! Người miền Nam hay chưng hoa gì?',a:['Hoa đào','Hoa mai vàng','Hoa phượng'],ok:1,y:'Chuẩn! Mai vàng phương Nam, đào hồng phương Bắc. Gửi bạn chút lộc.'}];
const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(a,b,w,h)};
const E=(a,b,rx,ry,c,rot=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(a,b,rx,ry,rot,0,7);g.fill()};
const C=(a,b,r,c)=>E(a,b,r,r,c);
const T=(t,a,b,z,c='#3a1710',f='Be Vietnam Pro')=>{g.fillStyle=c;g.font=`700 ${z}px '${f}',sans-serif`;g.textAlign='center';g.fillText(t,a,b)};
const P=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill()};
const L=(pts,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()};
const G=(x1,y1,x2,y2,...c)=>{const q=g.createLinearGradient(x1,y1,x2,y2);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q};
const rnd=i=>{const v=Math.sin(i*91.7)*4375.5;return v-Math.floor(v)};
function box(a,b,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(a,b,w,h,r);g.fill()}
function roof(a,b,w,h,c){g.fillStyle=G(0,b-h,0,b,c,'#5d1f16');g.beginPath();g.moveTo(a-26,b-8);g.quadraticCurveTo(a+8,b,a+34,b-h);g.lineTo(a+w-34,b-h);g.quadraticCurveTo(a+w-8,b,a+w+26,b-8);g.quadraticCurveTo(a+w/2,b+12,a-26,b-8);g.fill();for(let i=40;i<w-35;i+=13)L([[a+i,b-h+3],[a+i+(i-w/2)*.18,b]],2,'#0003');L([[a+30,b-h],[a+w-30,b-h]],6,'#6e2a1c')}
function crackers(a,b,t){const s=Math.sin(t/500+a)*3;L([[a,b],[a+s,b+74]],2,'#7a4a12');for(let i=0;i<8;i++)[-1,1].forEach(d=>{const px=a+s*i/8+d*6,py=b+8+i*8;g.save();g.translate(px,py);g.rotate(-d*.5);box(-3,-7,7,15,2,G(-3,0,4,0,'#ff4b4b','#a80f1c'));R(-3,-3,7,2,'#ffd45c');g.restore()});C(a+s,b+80,6,'#ffc83d')}
function house(a,c,name,t){R(a,170,190,150,G(a,170,a+190,320,c,'#c98a45'));roof(a,178,190,55,'#c95a38');
 box(a+60,232,70,88,[30,30,0,0],G(0,232,0,320,'#7a3a1e','#3d1a0d'));L([[a+95,236],[a+95,318]],2,'#c9984a');C(a+88,278,3,'#ffd45c');C(a+102,278,3,'#ffd45c');
 [a+44,a+134].forEach(p=>{box(p,226,12,94,2,'#c4101f');for(let i=0;i<5;i++)T('✦',p+6,240+i*18,9,'#ffd45c')});box(a+52,192,86,30,4,'#c4101f');g.strokeStyle='#ffd45c';g.lineWidth=2;g.stroke();T(name,a+95,215,20,'#ffe28a','Dancing Script');crackers(a+22,184,t);crackers(a+168,184,t)}
function tree(a,c,t){const sw=Math.sin(t/900+a)*4;box(a-24,297,48,25,[3,3,12,12],G(a-24,0,a+24,0,'#c0502e','#6e2012'));T('福',a,316,15,'#ffd45c');L([[a,298],[a-4,265],[a+6,240],[a+sw,200]],8,'#5a341c');
 for(let i=0;i<9;i++){const d=i%2?1:-1,y=282-i*9,ex=a+d*(52-i*4)+sw,ey=y-18-rnd(i)*14;L([[a,y],[ex,ey]],3,'#5a341c');for(let j=0;j<8;j++){const k=i*8+j,px=a+(ex-a)*(j/7)+(rnd(k)-.5)*20,py=y+(ey-y)*(j/7)+(rnd(k+99)-.5)*18;for(let p=0;p<5;p++)C(px+Math.cos(p*1.256)*3.4,py+Math.sin(p*1.256)*3.4,3,c);C(px,py,1.8,'#c2410c')}}}
function lantern(a,b,t){const d=Math.sin(t/600+a)*5,c=['#e5202e','#ff9b21','#2bb6a3','#d93b8a'][Math.abs(a/75|0)%4];L([[a,b-28],[a+d,b-14]],1,'#ddd');E(a+d,b,22,23,'#ffcf5a22');E(a+d,b,14,15,c);[4,9].forEach(w=>{g.strokeStyle='#ffe9a077';g.lineWidth=1;g.beginPath();g.ellipse(a+d,b,w,15,0,0,7);g.stroke()});box(a+d-6,b-18,12,4,1,'#6b3f12');box(a+d-6,b+14,12,4,1,'#6b3f12');for(let i=-3;i<4;i+=2)L([[a+d+i,b+18],[a+d+i*1.4,b+30]],1,'#ffd45c')}
function charSVG(c,o,f,blink){const O='#140c0c',H=o.hair||'#2b1712',S='#ffeadb',w=f<0?0:Math.sin(f*Math.PI/4),u=f<0?0:Math.cos(f*Math.PI/4);
const p=(d,fill,sw=3.6)=>`<path d="${d}" fill="${fill}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const e=(x,y,rx,ry,fill,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${a}/>`;
const leg=(q,up)=>{const x=q*13,y=-up*6;return p(`M-8 -40L6 -40L${x+6} ${y-6}L${x-6} ${y-6}Z`,'#fff8ee')+p(`M${x-7} ${y-7}Q${x+13} ${y-9} ${x+13} ${y}L${x-7} ${y}Z`,'#8c1c28')};
const arm=(q,fill)=>`<g transform="rotate(${q*24} 0 -76)">`+p('M-6 -80Q6 -82 7 -72L10 -48Q3 -43 -5 -48Z',fill)+e(3,-43,5.5,6,S,`stroke="${O}" stroke-width="3.2"`)+'</g>';
let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -175 140 180" width="560" height="720">`+e(0,0,28,4.5,'#0003');
const head=`<g transform="translate(2 -63) scale(1.25) translate(-2 90)">`,body='<g transform="scale(1 .7)">';s+=body+arm(w,c)+`<g opacity=".25">${arm(w,'#000')}</g>`;
s+='</g>'+head;if(o.long)s+=p('M-20 -130C-42 -100 -24 -80 -36 -54Q-12 -52 -2 -90Z',H);
if(o.bun)s+=e(-23,-137,12,12,H,`stroke="${O}" stroke-width="3.2"`)+e(25,-139,11,11,H,`stroke="${O}" stroke-width="3.2"`);
s+='</g>'+body+leg(-w,Math.max(0,-u))+leg(w,Math.max(0,u));
const robe=`M-12 -87Q0 -92 13 -87C20 -68 10 -60 15 -48Q19 -30 ${27-w*5} -18Q4 -9 ${-25-w*7} -15Q-13 -34 -14 -50C-11 -62 -19 -70 -12 -87Z`;
s+=p(robe,c)+`<path d="M-12 -87C-19 -70 -11 -62 -14 -50Q-13 -34 ${-25-w*7} -15L-8 -13Q-1 -50 -6 -87Z" fill="#000" opacity=".18"/><path d="M8 -82Q15 -68 10 -52Q13 -34 18 -20" fill="none" stroke="#fff" stroke-width="3" opacity=".3"/><path d="M1 -86Q14 -76 11 -60L9 -16" fill="none" stroke="#ffd45c" stroke-width="1.8"/>`;
[[-4,-30],[0,-25],[-7,-23]].forEach(q=>s+=e(q[0],q[1],2.6,2.6,'#ffd45c'));
s+=p('M-7 -92L9 -92L10 -85Q1 -81 -8 -85Z',c);
s+='</g>'+head+e(2,-117,28,28,S,`stroke="${O}" stroke-width="3.4"`)+e(-17,-112,5,7,S,`stroke="${O}" stroke-width="2.6"`);
s+=p('M30 -122C32 -156 -30 -160 -27 -116Q-25 -100 -17 -96Q-20 -110 -13 -119Q-11 -126 -8 -132Q4 -126 16 -137Q19 -126 30 -122Z',H)+`<path d="M-17 -138Q-4 -148 12 -144" fill="none" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/>`;
[[5,-114],[22,-114]].forEach(([x,y])=>{if(blink)s+=`<path d="M${x-5} ${y}Q${x} ${y+4} ${x+5} ${y}" fill="none" stroke="${O}" stroke-width="2.4"/>`;else s+=e(x,y,4.6,6.8,'#3a1c16')+e(x,y+2.5,3,3,'#8a4a2c')+e(x+1.5,y-2.8,2,2.4,'#fff')+e(x-1.6,y+2.8,1,1,'#fff')+`<path d="M${x-5.5} ${y-5}Q${x} ${y-10} ${x+5.5} ${y-5}" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`});
s+=e(-3,-104,6,3.6,'#ff7d7d','opacity=".5"')+e(27,-104,4,3.4,'#ff7d7d','opacity=".5"')+p('M9 -101Q14 -93 20 -101Q14 -99 9 -101Z','#d9505a',1.6);
if(o.beard)s+=p('M2 -100Q14 -105 27 -100Q24 -72 13 -66Q4 -78 2 -100Z','#f6f4ef');
if(o.khan)s+=p('M-27 -128Q-24 -160 4 -159Q29 -158 30 -129Q4 -145 -27 -128Z','#1f2c55')+`<path d="M-24 -137Q3 -153 28 -138" fill="none" stroke="#ffd45c" stroke-width="1.6"/>`;
if(o.hat)s+=p('M-46 -130L2 -172L50 -130Q2 -141 -46 -130Z','#f6dc93')+`<path d="M-28 -141Q2 -149 33 -141M-12 -155Q2 -159 17 -155" fill="none" stroke="#b8914a" stroke-width="1.2"/>`;
if(o.hat)s+=e(-18,-153,8,4.5,'#fff','transform="rotate(-35 -18 -153)"')+e(-28,-143,3,2,'#fff');else s+=e(-10,-147,7,3.5,'#fff','opacity=".7" transform="rotate(-25 -10 -147)"');return s+'</g>'+body+arm(-w,c)+'</g></svg>'}
let face='d';function heroSVG(f,face){const O='#140c0c',w=f<0?0:Math.sin(f*Math.PI/4);
const p=(d,c)=>`<path d="${d}" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
const c=(x,y,r,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${k}" stroke="${O}" stroke-width="4"/>`;
const dot=(x,y,rx,ry,k)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${k}"/>`;
const line=d=>`<path d="${d}" fill="none" stroke="${O}" stroke-width="3.6" stroke-linecap="round"/>`;
const flower=(x,y,k)=>[0,1,2,3,4].map(i=>dot(x+Math.cos(i*1.256)*5,y+Math.sin(i*1.256)*5,4.5,4.5,k)).join('')+dot(x,y,3,3,'#e8701a');
const leg=(x,up)=>p(`M${x-6} -28h12v${22-up}h-12Z`,'#fff')+p(`M${x-10} ${-up}q0-10 10-10t10 10Z`,'#1f6f68');
let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -175 140 180" width="560" height="720">`+dot(0,0,32,5,'#0003');
s+='<g transform="scale(1 1.3)">';s+=leg(-10,Math.max(0,w)*8)+leg(10,Math.max(0,-w)*8);
s+=p('M-18 -64h36l12 42q-30 11-60 0Z','#22a699')+p('M-12 -64L0 -48L12 -64Z','#ffd45c');
s+=p(`M-17 -60q-18 ${6+w*5}-17 24q9 4 11-4Z`,'#ffeadb')+p('M17 -60q14 2 22 12l-7 9q-8-8-17-9Z','#ffeadb');
s+=line('M36 -46Q48 -76 45 -112')+flower(46,-112,'#ff6f9c')+flower(38,-90,'#ff8fb3')+flower(53,-78,'#ff6f9c');
s+='</g><g transform="translate(0 -83) scale(.7) translate(0 62)">';s+=c(-34,-133,17,'#24130f')+c(34,-133,17,'#24130f')+c(0,-101,42,'#24130f');
if(face!='u'){if(face=='s'){s+=p('M-4 -126Q22 -128 38 -112Q48 -96 36 -86Q30 -66 6 -67Q-10 -90 -4 -126Z','#ffeadb')+line('M17 -98q8-10 16 0')+dot(20,-84,7,4,'#ff8d9a')+p('M30 -81q5 9 10 0Z','#d9505a');}else{s+=p('M-33 -100Q-34 -122 -20 -128Q0 -118 24 -130Q35 -118 33 -98Q30 -68 0 -66Q-30 -68 -33 -100Z','#ffeadb');
s+=line('M-23 -98q8-10 16 0M7 -98q8-10 16 0')+dot(-22,-85,7,4,'#ff8d9a')+dot(22,-85,7,4,'#ff8d9a')+p('M-7 -83q7 12 14 0Z','#d9505a');
}}s+=flower(-36,-138,'#ffd60a')+flower(36,-138,'#ffd60a')+dot(-14,-135,11,5,'#fff6');
return s+'</g></svg>'}
const sprites={};
function sprite(c,o,f,b){const k=[c,JSON.stringify(o),f,b].join();let m=sprites[k];if(!m){m=sprites[k]=new Image();m.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(o.n!=null?npcSVG(o.n,f):o.me?(gender=='nam'?boySVG:heroSVG)(f,o.face):charSVG(c,o,f,b))}return m}
function person(a,c,d,st,o,t){const f=st?Math.floor(st*1.27)%8:-1,b=f<0&&(t+a*7)%3500<130?1:0;let m=sprite(c,o,f,b);if(!m.complete)m=sprite(c,o,-1,0);if(!m.complete)return;
 g.save();g.translate(a,322);g.scale(d*(o.sc||1),o.sc||1);g.drawImage(m,-52.5,-131.25+(f<0?Math.sin(t/500+a):-Math.abs(Math.sin(f*Math.PI/4))*2),105,135);g.restore()}
function lion(a,t,hop){const y=260-hop,m=Math.abs(Math.sin(t/220))*9;E(a+25,322,55,6,'#0004');[0,26,52,72].forEach((q,i)=>L([[a+q,y+28],[a+q+Math.sin(t/200+i)*4,318]],11,i%2?'#f2b01e':'#d3192b'));
 for(let i=5;i>0;i--){const bx=a+i*14,by=y+15+Math.sin(t/220+i)*5;C(bx,by,24-i,i%2?'#e0182d':'#ffb300')}
 for(let i=0;i<16;i++)C(a+Math.cos(i*.39)*36,y+Math.sin(i*.39)*33,8,'#fff7e0');box(a-32,y-32,64,56,24,G(0,y-32,0,y+24,'#ff3b30','#b50d1f'));[-14,14].forEach(e=>{C(a+e,y-10,11,'#ffd45c');C(a+e,y-10,7,'#fff');C(a+e+Math.sin(t/500)*2,y-9,4,'#111')});P([[a-5,y-30],[a,y-48],[a+5,y-30]],'#ffc83d');E(a,y+4,11,8,'#2bb673');box(a-24,y+11,48,7+m,6,'#3b0a0a');for(let i=-18;i<20;i+=9)P([[a+i-4,y+11],[a+i+4,y+11],[a+i,y+17]],'#fff')}
function scene(t){
 g.fillStyle=G(0,0,W,0,'#ff9e8a','#ffc59e','#e7a6cf','#8d6cb8','#1d1a4a','#2b2560','#6cc4ee','#bfe9f7');g.fillRect(0,-900,W,1220);g.fillStyle=G(0,40,0,320,'#fff0','#fff6');g.fillRect(0,40,W,280);
 for(let i=0;i<70;i++){const a=2450+rnd(i)*1100;C(a,rnd(i+5)*130-20,1+Math.sin(t/300+i)*.6,'#fff')}
 C(900,70,28,'#ffe36e');C(3150,65,24,'#fdf3c4');C(4500,70,30,'#ffe36e');
 [['#6d5a9a55',.6,210],['#3f5f6a66',.3,255]].forEach(([c,p,h],n)=>{const pts=[[0,320]];for(let i=0;i<50;i++)pts.push([i*140-200,h-rnd(i+n*60)*90]);pts.push([W+2000,320]);P(pts,c)});
 ['Hà Nội','Huế','Hội An','Sài Gòn'].forEach((n,i)=>T(n,i*1200+600,70,44,i==2?'#ffe28a':'#8c1420','Dancing Script'));
 R(0,320,W,600,G(0,320,0,450,'#c9855a','#7c3f2a'));for(let j=0;j<6;j++)for(let a=j%2*25-50;a<W;a+=50)box(a+2,326+j*20,46,17,4,'#ffffff18');R(0,320,W,5,'#f0c08a');
 house(160,'#ffe08a','Phúc',t);house(600,'#fdeccc','Lộc',t);tree(515,'#ff7fae',t);
 E(985,314,160,13,'#3f9d98');for(let i=0;i<6;i++){const a=870+i*45+Math.sin(t/500+i)*9;L([[a,312+i%3*5],[a+20,312+i%3*5]],2,'#d5fff6')}box(945,235,80,68,3,'#b9ad8e');box(960,195,50,42,3,'#a89c7e');roof(953,237,64,10,'#7d6e55');roof(957,197,56,18,'#7d6e55');[962,985,1008].forEach(a=>box(a-7,262,14,26,[7,7,0,0],'#4a3f30'));
 house(1190,'#ffe08a','Thọ',t);
 box(1800,218,400,102,4,G(0,218,0,320,'#c25a3c','#7d2a1c'));[1855,1970,2085].forEach(a=>box(a,252,55,68,[28,28,0,0],'#2d130c'));R(1870,165,260,55,'#a5101d');for(let a=1885;a<2130;a+=40)box(a,172,10,48,2,'#ffb41f');roof(1850,172,300,42,'#f2b01e');roof(1905,132,190,32,'#f2b01e');tree(1750,'#ff7fae',t);tree(2290,'#ffd60a',t);
 house(2430,'#ffc53d','An',t);house(2950,'#ffc53d','Khang',t);R(3150,306,300,16,'#1f3f70');g.strokeStyle='#9a4330';g.lineWidth=18;g.beginPath();g.arc(3300,390,135,3.95,5.47);g.stroke();roof(3255,247,90,28,'#a8432c');for(let i=0;i<9;i++){const a=3165+(i*34+t*.02)%280;C(a,311,8,'#fc55');C(a,311,4,'#ffd45c')}
 box(3850,200,420,120,4,G(0,200,0,320,'#fff3d0','#e0c490'));roof(3870,205,380,30,'#c4553a');box(4010,105,100,105,4,'#fbeac2');roof(4010,112,100,35,'#c4553a');C(4060,148,23,'#fff');L([[4060,148],[4060,132]],3,'#222');L([[4060,148],[4072,152]],3,'#222');T('CHỢ BẾN THÀNH',4060,235,22,'#8c1420');[3875,3965,4110,4195].forEach(a=>{box(a,258,55,62,[26,26,0,0],'#5b2a18');for(let i=0;i<5;i++)P([[a-4+i*13,252],[a+9+i*13,252],[a+2+i*13,268]],i%2?'#fff':'#e0182d')});
 tree(3800,'#ffd60a',t);tree(4340,'#ffd60a',t);tree(4580,'#ffd60a',t);for(let a=4470;a<4800;a+=42){box(a,304,28,18,[2,2,8,8],'#a2391f');for(let i=0;i<12;i++)C(a+14+(rnd(a+i)-.5)*28,297+(rnd(i+a*2)-.5)*16,5,i%3?'#ffb300':'#ff7a00')}
 [760,3520].forEach(a=>{E(a,322,50,5,'#0004');box(a-48,290,96,9,3,'#7a4626');R(a-38,298,8,24,'#5a321a');R(a+30,298,8,24,'#5a321a');box(a-40,262,30,28,3,G(a-40,0,a-10,0,'#5ba83c','#2c6420'));R(a-27,262,4,28,'#f0dc8c');R(a-40,274,30,4,'#f0dc8c');E(a+10,278,15,13,'#27843a');for(let i=-8;i<9;i+=8)L([[a+10+i,267],[a+10+i*1.3,289]],2,'#14592a');C(a+35,282,9,'#ff9500');C(a+35,271,7,'#ffb000')});
}
const looks=[{hat:1},{sc:.7,bun:1},{khan:1,beard:1,hair:'#ccc'},{hat:1,long:1},{khan:1},{},{hat:1}];
const doors=[[255,'Phúc'],[695,'Lộc'],[1285,'Thọ'],[2525,'An'],[3045,'Khang']];
let room=null,rx=0,v=0,fade=0,next=null,smoke=0,cache={},key='';
function details(){for(const[a]of doors){const h=a-95;for(let i=0;i<45;i++)box(h+8+rnd(i+a)*165,182+rnd(i*3+a)*130,12,5,1,i%2?'#8a4a1c1c':'#fff3');[h+12,h+148].forEach(p=>{box(p,248,30,42,3,'#4a2413');box(p+3,251,24,36,2,G(p,251,p+30,287,'#ffd98a','#b86a2a'));L([[p+15,251],[p+15,287]],2,'#4a2413');L([[p+3,269],[p+27,269]],2,'#4a2413')});g.fillStyle=G(0,178,0,200,'#0007','#0000');g.fillRect(h,178,190,22);box(a-45,318,90,8,2,'#b7aaa0')}
 for(let a=40;a<W;a+=520){L([[a,320],[a,190],[a+18,180]],4,'#33241f');E(a+20,188,8,10,'#ffe9a0')}
 g.fillStyle=G(0,300,0,345,'#0000','#0003','#0000');g.fillRect(0,300,W,45)}
function tile(i,k,top,h){if(cache[i])return cache[i];const c=document.createElement('canvas');c.width=Math.ceil(600*k)+2;c.height=Math.ceil(h*k);g=c.getContext('2d');g.setTransform(k,0,0,k,-i*600*k,-top*k);scene(0);details();g=main;return cache[i]=c}
function inside(t,c){const wall={'Phúc':'#e8b45c','Lộc':'#c9694a','Thọ':'#7fae9a','An':'#d99a6a','Khang':'#b9849f'}[room]||'#e8b45c',wood='#5a2a12';
 const W1=G(0,0,0,320,'#4a1a10',wall,wall);R(c-900,-900,1800,1220,W1);for(let a=c-600;a<c+600;a+=44)for(let b=20;b<250;b+=44)T('❀',a+(b%88?22:0),b,13,'#ffffff1a');
 R(c-900,30,1800,18,wood);R(c-900,48,1800,4,'#c9984a');[-232,232].forEach(d=>{box(c+d-11,48,22,274,4,G(c+d-11,0,c+d+11,0,'#7a3a1a','#3d1a0a'));box(c+d-15,308,30,14,4,'#999')});
 R(c-900,262,1800,58,'#7a3f22');for(let a=c-600;a<c+600;a+=60)box(a+5,270,50,42,3,'#8f4d2a');R(c-900,320,1800,400,'#b5653c');for(let j=0;j<5;j++)for(let i=-14;i<14;i++)box(c+i*44+j%2*22,322+j*21,42,19,2,(i+j)%2?'#a4542f':'#c4744a');
 E(c+20,352,130,18,'#8c0f18');E(c+20,352,112,13,'#c9984a');E(c+20,352,100,10,'#8c0f18');
 box(c-207,184,66,138,[8,8,0,0],wood);box(c-200,192,52,130,4,G(0,192,0,322,'#1f2a5a','#f0a070'));for(let i=0;i<9;i++)C(c-192+rnd(i)*40,200+rnd(i+3)*50,1+Math.sin(t/300+i),'#fff');box(c-215,190,9,130,2,'#7a3a1a');box(c-141,190,9,130,2,'#7a3a1a');
 [-105,155].forEach((d,i)=>{box(c+d-32,128,64,54,4,'#c9984a');box(c+d-27,133,54,44,2,'#f4ead2');if(i){C(c+d,148,8,'#e8701a');P([[c+d-27,177],[c+d-8,155],[c+d+8,177]],'#4a7a6a');P([[c+d-4,177],[c+d+14,160],[c+d+27,177]],'#2f5a4a')}else[-14,3,18].forEach((p,j)=>{C(c+d+p,150-(j==1)*6,6,'#f6c49c');box(c+d+p-7,156-(j==1)*6,14,21+(j==1)*6,4,['#2f6fb0','#8c0f18','#2f8a3c'][j])})});
 C(c-105,92,21,wood);C(c-105,92,16,'#fff7e0');L([[c-105,92],[c-105,80]],2,'#222');L([[c-105,92],[c-105+Math.cos(t/4000)*11,92+Math.sin(t/4000)*11]],1.5,'#c4101f');
 box(c+138,70,44,48,3,'#fff');box(c+138,70,44,13,3,'#c4101f');T('TẾT',c+160,80,10,'#fff');T('1',c+160,112,28,'#c4101f');
 box(c-24,62,148,48,6,'#c9984a');box(c-19,67,138,38,4,'#8c0f18');T('Nhà '+room,c+50,93,23,'#ffd45c','Dancing Script');
 [c-42,c+128].forEach(a=>{box(a,112,15,128,3,'#b3121f');L([[a+2,114],[a+2,238]],1,'#ffd45c');for(let i=0;i<6;i++)T(['福','祿','壽','安','康','春'][i],a+8,132+i*19,11,'#ffd45c')});
 box(c-14,226,128,94,5,G(0,226,0,320,'#8a3618','#3b1408'));box(c-22,216,144,13,3,'#a8481f');[c-4,c+56].forEach(a=>{box(a,238,48,66,4,'#6b240e');g.strokeStyle='#c9984a';g.lineWidth=1.5;g.stroke();C(a+24,271,10,'#c9984a');T('壽',a+24,276,12,wood)});
 box(c+36,192,28,24,[3,3,13,13],G(c+36,0,c+64,0,'#f4d27a','#8a5a1a'));box(c+32,188,36,6,3,'#d2a13c');
 for(let i=-1;i<2;i++){L([[c+50+i*7,188],[c+50+i*10,162]],1.5,'#a4202a');C(c+50+i*10,161,2,Math.sin(t/120+i)>0?'#ffb02a':'#ff6a2a');if(smoke>0)for(let j=0;j<12;j++){const p=(t/25+j*9)%110;C(c+50+i*10+Math.sin(p/14+j)*7,161-p,2+p/18,'#ffffff22')}}
 E(c+8,214,22,4,'#c9984a');[['#f4c20d',-6,203,10],['#3f8f2c',12,204,11],['#e8701a',3,191,9],['#c4101f',22,208,7],['#7fbf3a',-10,213,7]].forEach(q=>{C(c+q[1],q[2],q[3],q[0]);C(c+q[1]-3,q[2]-3,2,'#fff6')});
 [c+86,c+104].forEach(a=>{box(a-6,210,12,6,2,'#d2a13c');box(a-3,184,6,27,2,'#e0182d');E(a,178+Math.sin(t/90+a),3,7,'#ffc83d');C(a,179,11,'#ffd45c22')});
 box(c-112,278,90,10,4,'#6b2f14');[c-104,c-40].forEach(a=>{L([[a+4,288],[a-1,321]],7,wood)});box(c-103,254,30,25,3,G(c-103,0,c-73,0,'#5ba83c','#2c6420'));R(c-90,254,4,25,'#f0dc8c');R(c-103,265,30,4,'#f0dc8c');
 E(c-52,275,19,5,'#c4101f');for(let i=0;i<9;i++)C(c-66+i*3.5,271-(i%2)*4,3.5,['#ff9500','#ffd60a','#fff','#7fbf3a','#ff5a7a'][i%5]);box(c-35,262,13,16,[5,5,4,4],'#eef6f8');L([[c-22,266],[c-17,262]],2,'#eef6f8');
 tree(c+195,'#ff7fae',t);[c-160,c+195].forEach(a=>lantern(a,92,t));person(c+150,'',-1,0,{n:8},t)}
function frame(t){
 const dt=Math.min(34,t-last||16);last=t;const q=Math.min(devicePixelRatio||1,1.5),W0=Math.round(cv.clientWidth*q),H0=Math.round(cv.clientHeight*q);if(cv.width!=W0||cv.height!=H0){cv.width=W0;cv.height=H0}
 const ch=cv.clientHeight;s=Math.min(ch/370,cv.clientWidth/420);vw=cv.clientWidth/s;const k=s*q,top=370-ch/s;if(key!=W0+'x'+H0){key=W0+'x'+H0;cache={}}
 const m=open||next?0:(keys.r?1:0)-(keys.l?1:0);v+=(m*.19-v)*(1-Math.exp(-dt/90));if(open)v=0;if(m)dir=m;walk=Math.abs(v)>.012?walk+Math.abs(v)*dt*.052:0;
 const c=vw/2;if(room)rx=Math.max(c-190,Math.min(c+190,rx+v*dt));else x=Math.max(40,Math.min(W-40,x+v*dt));
 const goal=Math.max(0,Math.min(W-vw,x-c));cam+=(goal-cam)*(1-Math.exp(-dt/120));const ox=room?0:cam;
 g.setTransform(1,0,0,1,0,0);
 if(!room)for(let i=Math.floor(cam/600);i<=Math.min(7,Math.floor((cam+vw)/600));i++)g.drawImage(tile(i,k,top,ch/s),Math.round((i*600-cam)*k),0);
 g.setTransform(k,0,0,k,-ox*k,-top*k);
 if(room){inside(t,c);person(rx,'#d0142a',face=='s'?dir:1,walk,{me:1,face},t)}else{
  for(let i=0;i<14;i++){const a=(i*420+t*.012)%W,b=30+rnd(i)*50;[[0,0,30],[24,-6,28],[48,1,24]].forEach(p=>E(a+p[0],b+p[1],p[2],p[2]*.45,'#fff4'))}
  for(let a=2420;a<3600;a+=75)lantern(a,112+rnd(a)*30,t);
  N.forEach((n,i)=>{if(Math.abs(n.x-cam-c)>c+100)return;const hop=n.lion&&done.has(i)?Math.abs(Math.sin(t/180))*30:0;if(n.lion){lion(n.x+45,t,hop);person(n.x-35,n.c,1,0,looks[i],t)}else person(n.x,n.c,x<n.x?-1:1,0,looks[i],t);const b=145-hop+Math.sin(t/300)*3;C(n.x,b,10,done.has(i)?'#177a3c':'#e0182d');T(done.has(i)?'✓':'!',n.x,b+5,14,'#fff')});
  extras(t,dt);person(x,'#d0142a',face=='s'?dir:1,walk,{me:1,face},t)}
 for(let i=0;i<(room?0:28);i++){const a=cam+((rnd(i)*vw+t*.02+Math.sin(t/900+i)*20)%vw),b=(rnd(i+50)*330+t*(.018+rnd(i+9)*.015))%330;E(a,b,3.5,2,x<2400?'#ff9dbf':'#ffd60a',t/500+i)}
 fx=fx.filter(p=>(p.l-=dt)>0);fx.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*.0004;C(room?p.x-x+rx:p.x,p.y,3,p.c)});
 smoke-=dt;const label=spot()[0];if($('t').textContent!=label)$('t').textContent=label;
 if(next){fade+=dt/250;if(fade>=1){next();next=null}}else fade=Math.max(0,fade-dt/250);
 if(fade>0){g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(20,5,5,${Math.min(1,fade)})`;g.fillRect(0,0,W0,H0)}
 requestAnimationFrame(frame)
}
const near=()=>N.findIndex(n=>Math.abs(n.x-x)<70);
const hud=()=>$('hud').textContent=` ${money.toLocaleString('vi-VN')}đ   Đã thăm ${done.size}/${N.length}`;
function show(title,text,btns,chu){open=true;keys.l=keys.r=0;dlg.hidden=false;dlg.innerHTML=`<b>${title}</b>${chu?`<div class="chu">${chu}</div>`:''}<p>${text}</p>`;btns.forEach(([l,f])=>{const b=document.createElement('button');b.textContent=l;b.onclick=f;dlg.append(b)})}
const close=()=>{open=false;dlg.hidden=true};
function boom(){for(let i=0;i<90;i++)fx.push({x:x+(Math.random()-.5)*80,y:140,vx:(Math.random()-.5)*.4,vy:(Math.random()-.7)*.35,l:600+Math.random()*900,c:['#ff2e3f','#ffc83d','#fff','#ff7a00'][i%4]})}
function win(i,text,chu){const first=!done.has(i);let got='';if(first){done.add(i);const v=[10,20,50][Math.random()*3|0]*1000;money+=v;got=` +${v.toLocaleString('vi-VN')}đ`;boom();hud()}
 show(N[i].n,text+got,[[done.size==N.length&&first?'Xem tổng kết':'Đi tiếp',()=>done.size==N.length&&first?(boom(),show('Chúc mừng năm mới!',`Bạn đã du xuân trọn Bắc, Trung, Nam và gom được ${money.toLocaleString('vi-VN')}đ lì xì. An khang thịnh vượng!`,[['Dạo tiếp',close],['Chơi lại',()=>restart()]])):close()]],chu)}
function talk(){const i=near();if(i<0||open)return;const n=N[i];
 if(n.chu)return show(n.n,n.q,['Phúc','Lộc','Thọ','An','Tâm'].map(c=>[c,()=>win(i,`Chúc con một năm mới có chữ “${c}” bên mình.`,c)]));
 show(n.n,n.q,[...n.a.map((a,j)=>[a,()=>j==n.ok?win(i,n.y):show(n.n,'Chưa đúng rồi, thử lại nhé!',[['Thử lại',()=>{close();talk()}]])]),['Để sau',close]])}
const map={ArrowLeft:'l',ArrowRight:'r',a:'l',d:'r'};
onkeydown=e=>{const k=map[e.key];if(k){keys[k]=1;e.preventDefault()}if(e.key.toLowerCase()=='e')talk();if(e.key=='Escape')close()};
onkeyup=e=>{if(map[e.key])keys[map[e.key]]=0};onblur=()=>keys.l=keys.r=0;
['l','r'].forEach(k=>{const b=$(k);b.onpointerdown=()=>keys[k]=1;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>keys[k]=0;b.oncontextmenu=e=>e.preventDefault()});
$('t').onclick=talk;
const npcTalk=talk,visited=new Set();
function spot(){if(room){const d=rx-vw/2;const say=(a,b)=>()=>show(a,b,[['Đóng',close]]);
  if(d<-135)return['Ra ngoài',()=>next=()=>{room=null;v=0}];
  if(d<-35)return['Ăn bánh chưng',say('Mâm bánh chưng','Bánh dẻo thơm, ăn kèm dưa hành thì đúng vị Tết!')];
  if(d<100)return['Thắp hương',()=>{smoke=8000}];
  return['Chúc Tết',()=>{if(visited.has(room))return say('Chủ nhà','Ngồi chơi uống chén trà nhé cháu!')();visited.add(room);money+=20000;hud();boom();say('Chủ nhà','Cảm ơn lời chúc! Nhà mình lì xì cháu 20.000đ.')()}]}
 if(near()>=0)return['Trò chuyện',npcTalk];
 const h=doors.find(h=>Math.abs(h[0]-x)<55);if(h)return['Vào nhà '+h[1],()=>next=()=>{room=h[1];rx=vw/2-150;dir=1;v=0;fx=[]}];
 return['Đi dạo',()=>{}]}
talk=()=>{if(!open&&!next)spot()[1]()};$('t').onclick=talk;
onkeydown=e=>{const k=map[e.key];if(k){keys[k]=1;e.preventDefault()}if(!e.repeat&&(e.key.toLowerCase()=='e'||e.key=='ArrowUp'))talk();if(e.key=='Escape')close()};
const O='stroke="#140c0c" stroke-width="3" stroke-linejoin="round"';
const rc=(x,y,w,h,f,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${O}/>`;
const ci=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${O}/>`;
const bloom=f=>`<path d="M50 72V30M50 55L24 34M50 46L77 22" fill="none" stroke="#5a341c" stroke-width="6"/>`+[[24,34],[50,28],[77,22],[36,45],[62,37],[40,20]].map(p=>ci(...p,8,f)).join('')+rc(34,70,32,26,'#c0442a',8);
// id: [tên, giá, rộng %, hình]
const ITEMS={dao:['Cành đào',30,22,bloom('#ff7fae')],mai:['Cây mai',30,22,bloom('#ffd60a')],
 quat:['Cây quất',25,18,ci(50,45,32,'#2e8b3a')+[[36,35],[62,30],[52,55],[32,58],[68,52]].map(p=>ci(...p,6,'#ff9500')).join('')+rc(32,72,36,24,'#1f6f9c')],
 banh:['Bánh chưng',10,12,rc(20,45,60,50,'#4c9a34')+rc(44,45,12,50,'#f0dc8c',0)+rc(20,64,60,12,'#f0dc8c',0)],
 ban:['Bàn trà',40,30,rc(8,48,84,12,'#8a4a24')+rc(15,60,10,36,'#6b3418')+rc(75,60,10,36,'#6b3418')+ci(50,35,13,'#eef6f8')+rc(24,36,12,12,'#eef6f8')],
 ghe:['Ghế gỗ',20,16,rc(25,10,50,50,'#a85a2c')+rc(20,55,60,12,'#8a4a24')+rc(24,67,9,30,'#6b3418')+rc(67,67,9,30,'#6b3418')],
 tho:['Bàn thờ',60,32,rc(8,45,84,52,'#7b2a14')+rc(3,38,94,10,'#a8481f')+rc(40,18,20,20,'#e0ac3c',8)+rc(16,14,7,24,'#e0182d')+rc(77,14,7,24,'#e0182d')],
 den:['Đèn lồng',15,13,`<path d="M50 0V20" ${O}/>`+ci(50,48,30,'#e5202e')+rc(34,14,32,10,'#ffc83d')+rc(34,74,32,10,'#ffc83d')+rc(46,84,8,14,'#ffc83d')],
 phao:['Dây pháo',15,11,rc(46,0,8,96,'#7a4a12')+[10,28,46,64,82].map(y=>rc(22,y,26,12,'#e0182d')+rc(52,y,26,12,'#e0182d')).join('')],
 meo:['Mèo mướp',50,15,`<path d="M20 50L22 15L42 32H58L78 15L80 50Z" fill="#f2a04a" ${O}/>`+ci(50,62,32,'#f2a04a')+ci(38,56,4,'#140c0c')+ci(62,56,4,'#140c0c')+`<path d="M42 72q8 8 16 0" fill="none" ${O}/>`]};
const art=i=>`<svg viewBox="0 0 100 100" style="width:100%;display:block">${ITEMS[i][3]}</svg>`;
const WALLS={'Vàng ấm':[0,'#f6d58a'],'Đỏ may mắn':[30,'#b9342c'],'Xanh ngọc':[30,'#8fd0c4'],'Hồng đào':[30,'#ffc2d1']};
let home={at:[],inv:{},wall:'Vàng ấm',walls:['Vàng ấm']},sel=null;
const save=()=>{try{localStorage.setItem('tet',JSON.stringify({money,done:[...done],visited:[...visited],home}))}catch(e){}};
try{const d=JSON.parse(localStorage.getItem('tet'));if(d){money=d.money;done=new Set(d.done);d.visited.forEach(v=>visited.add(v));home=d.home}}catch(e){}
const restart=()=>{done.clear();visited.clear();save();location.reload()};
const el=(tag,css,html='')=>{const e=document.createElement(tag);e.style.cssText=css;e.innerHTML=html;return e};
const panel=el('div','position:fixed;inset:0;z-index:9;background:#5c0f18;overflow:auto;padding:calc(10px + env(safe-area-inset-top,0px)) 10px 20px;display:none');document.body.append(panel);
const hide=()=>{panel.style.display='none';open=false;save()};
const btn=(t,f,off)=>{const b=el('button','',t);b.onclick=f;if(off){b.disabled=true;b.style.opacity=.45}return b};
function render(){
 panel.innerHTML='';const wrap=el('div','max-width:640px;margin:auto');panel.append(wrap);
 const top=el('div','display:flex;justify-content:space-between;align-items:center',`<b>Nhà của tôi ${money.toLocaleString('vi-VN')}đ</b>`);top.append(btn('Ra phố',hide));
 const room=el('div',`position:relative;aspect-ratio:4/3;overflow:hidden;border:4px solid #ffc83d;border-radius:12px;touch-action:none;background:linear-gradient(${WALLS[home.wall][1]} 68%,#6b3418 68%,#a8602f)`);
 home.at.forEach(it=>{const d=el('div',`position:absolute;width:${ITEMS[it.id][2]}%;transform:translate(-50%,-50%);cursor:grab;left:${it.x}%;top:${it.y}%;z-index:${Math.round(it.y)};${sel===it?'filter:drop-shadow(0 0 6px #fff)':''}`,art(it.id));
  d.onpointerdown=e=>{e.preventDefault();sel=it;d.setPointerCapture(e.pointerId);d.onpointermove=m=>{const r=room.getBoundingClientRect();const ux=turned?(m.clientY-r.top)/r.height:(m.clientX-r.left)/r.width,uy=turned?(r.right-m.clientX)/r.width:(m.clientY-r.top)/r.height;it.x=Math.max(3,Math.min(97,ux*100));it.y=Math.max(5,Math.min(92,uy*100));d.style.left=it.x+'%';d.style.top=it.y+'%'};d.onpointerup=()=>{render();save()}};room.append(d)});
 const bar=el('div','min-height:46px','<small>Kéo đồ để bày trí. Chạm vào một món để cất.</small> ');if(sel)bar.append(btn('Cất '+ITEMS[sel.id][0]+' vào kho',()=>{home.at=home.at.filter(a=>a!==sel);home.inv[sel.id]=(home.inv[sel.id]||0)+1;sel=null;render();save()}));
 const put=id=>{sel={id,x:50,y:60};home.at.push(sel);render();save()};
 const kho=el('div','','<b>Kho đồ</b><br>');Object.entries(home.inv).forEach(([id,n])=>{if(n)kho.append(btn(`Đặt ${ITEMS[id][0]} (${n})`,()=>{home.inv[id]--;put(id)}))});
 const shop=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;margin:8px 0');
 Object.entries(ITEMS).forEach(([id,v])=>{const card=el('div','background:#fffaf0;color:#3a1710;border-radius:10px;padding:8px;text-align:center',`<div style="width:60px;margin:auto">${art(id)}</div><div>${v[0]}</div>`);card.append(btn(v[1]+'.000đ',()=>{money-=v[1]*1000;hud();put(id)},money<v[1]*1000));shop.append(card)});
 const paint=el('div','','<b>Sơn tường</b><br>');Object.entries(WALLS).forEach(([n,[p]])=>{const has=home.walls.includes(n);paint.append(btn(has?n:`${n} ${p}.000đ`,()=>{if(!has){money-=p*1000;home.walls.push(n);hud()}home.wall=n;render();save()},!has&&money<p*1000))});
 wrap.append(top,room,bar,kho,el('b','','Cửa hàng Tết'),shop,paint)}
const homeBtn=btn(' Nhà và cửa hàng',()=>{if(next)return;close();open=true;keys.l=keys.r=0;sel=null;panel.style.display='block';render()});
document.querySelector('header').append(homeBtn);
addEventListener('keydown',e=>{if(e.key=='Escape'&&panel.style.display=='block')hide()});addEventListener('pagehide',save);setInterval(save,2000);
const TX=3350,dog={x:3445,d:-1,chase:0},hen={x:1700,d:1,run:0},mango=[[-42,185],[-15,160],[18,178],[44,158],[30,208]].map(([a,b])=>({a,b,off:0})),drops=[];let say={t:0,s:''},nap=true;
const bubble=(s,ms=1600)=>say={s,t:ms};
const oval=(a,b,rx,ry,f)=>{E(a,b,rx+2,ry+2,'#140c0c');E(a,b,rx,ry,f)};
function extras(t,dt){
 nap=t%8000<4500&&dog.chase<=0;
 box(TX-9,200,18,122,6,'#6b3f22');[[-35,180,40],[30,170,42],[0,145,45],[5,200,35]].forEach(([a,b,r])=>oval(TX+a+Math.sin(t/900+a)*3,b,r,r*.75,'#2f8a3c'));
 mango.forEach(m=>{m.off-=dt;if(m.off<=0){const s=Math.sin(t/400+m.a)*3;oval(TX+m.a+s,m.b+8,8,11,'#ffc41f')}});
 for(const p of drops){p.k+=dt/600;const a=p.a+(x-p.a)*p.k,b=p.b+(270-p.b)*p.k-Math.sin(p.k*Math.PI)*60;oval(a,b,8,11,'#ffc41f')}
 while(drops.length&&drops[0].k>=1){drops.shift();money+=5000;hud();bubble('Xoài ngon! +5.000đ')}
 if(dog.chase>0){dog.chase-=dt;const d=x-dog.x;dog.d=Math.sign(d)||1;dog.x+=dog.d*Math.min(Math.abs(d),dt*.165);
  if(Math.abs(x-dog.x)<28){dog.chase=0;money=Math.max(0,money-5000);hud();v=-dog.d*.9;x+=dog.d*40;bubble('Ui da! Rơi mất 5.000đ');for(let i=0;i<30;i++)fx.push({x,y:220,vx:(Math.random()-.5)*.3,vy:-Math.random()*.25,l:700,c:'#ffd60a'})}
  else if(dog.chase<=0)bubble('Phù, thoát rồi!')}
 else{const d=3445-dog.x;if(Math.abs(d)>3){dog.d=Math.sign(d);dog.x+=dog.d*dt*.08}}
 const run=dog.chase>0||Math.abs(dog.x-3445)>3,lie=nap&&!run,k=run?Math.sin(t/(dog.chase>0?45:90))*9:0,y=lie?312:297-Math.abs(k)*.6;
 g.save();g.translate(dog.x,0);g.scale(dog.d,1);E(0,322,28,4,'#0004');
 if(!lie)[-16,-7,9,18].forEach((a,i)=>L([[a,y+6],[a+(i%2?k:-k),320]],7,'#a8692f'));
 L([[-22,y],[-36,y-14+Math.sin(t/(run?60:250))*7]],7,'#c9853f');oval(0,y,25,lie?10:14,'#d99448');oval(24,y-14,15,14,'#d99448');oval(36,y-9,9,7,'#f6dcb4');oval(15,y-22,5,11,'#8a5326');C(43,y-11,3,'#140c0c');
 if(lie)L([[25,y-17],[31,y-17]],2,'#140c0c');else C(29,y-18,2.6,'#140c0c');if(dog.chase>0)E(36,y-2,5,3+Math.abs(k)/3,'#e0485a');g.restore();
 if(lie)T('Z z z',dog.x+20,268-t%1500/60,15,'#fff');else if(dog.chase>0)T('Gâu gâu!',dog.x,255+Math.sin(t/50)*4,18,'#fff');
 // gà
 if(hen.run<=0&&Math.abs(x-hen.x)<55){hen.run=1100;hen.d=x<hen.x?1:-1;if(hen.x>1780)hen.d=-1;if(hen.x<1620)hen.d=1;bubble('Cục ta cục tác!',1000)}
 if(hen.run>0){hen.run-=dt;hen.x=Math.max(1600,Math.min(1800,hen.x+hen.d*dt*.22))}
 const fly=hen.run>0?Math.abs(Math.sin(t/90))*28:0,peck=!fly&&t%2000<400?8:0,hy=306-fly;
 g.save();g.translate(hen.x,0);g.scale(hen.d,1);E(0,322,14,3,'#0003');L([[-4,hy+8],[-5,hy+16]],2,'#e8891a');L([[5,hy+8],[6,hy+16]],2,'#e8891a');oval(0,hy,14,11,'#fff6e0');oval(12,hy-12+peck,8,8,'#fff6e0');C(12,hy-21+peck,4,'#e0182d');C(15,hy-13+peck,1.6,'#140c0c');P([[19,hy-12+peck],[27,hy-9+peck],[19,hy-8+peck]],'#ffae1a');oval(-4,hy-(fly?Math.sin(t/40)*7:0),8,6,'#f3d9a6');g.restore();
 if(say.t>0){say.t-=dt;box(x-95,150,190,28,14,'#fffaf0');T(say.s,x,169,13)}
}
const oldSpot=spot;spot=()=>{if(!room){
  if(Math.abs(x-TX)<55)return['Trộm xoài',()=>{const m=mango.find(m=>m.off<=0);if(!m)return bubble('Hết xoài rồi, chờ tí!');m.off=20000;drops.push({a:TX+m.a,b:m.b,k:0});if(!nap||Math.random()<.25){dog.chase=4500;bubble('Chó thấy rồi, chạy mau!')}}];
  if(dog.chase<=0&&Math.abs(x-dog.x)<55)return['Chọc chó',()=>{dog.chase=5000;bubble('Chạy ngay đi!')}]}
 return oldSpot()};
const KIDS=['Lộc','An'],arc=el('div','position:fixed;inset:0;z-index:10;background:#1c1230;display:none;overflow:auto;text-align:center;padding:calc(10px + env(safe-area-inset-top,0px)) 8px 16px');document.body.append(arc);
let timer=0,ctl=null;
const stop=()=>{clearInterval(timer);ctl=null};
const quit=()=>{stop();arc.style.display='none';open=false;save()};
const pay=n=>{money+=n;hud();save()};
function arcScreen(title){stop();arc.innerHTML='';const h=el('div','font-weight:700;margin:6px',title),info=el('div','min-height:22px;margin-bottom:6px');arc.append(h,info);return info}
function menu(){arcScreen(' Chọn trò chơi');[[' Rắn săn mồi',snake],[' Xếp gạch bánh chưng',blocks],[' Lật hình Tết',memory],['Tắt máy',quit]].forEach(([n,f])=>{arc.append(btn(n,f),el('div',''))})}
function board(w,h,cell){const c=document.createElement('canvas');c.width=w*cell;c.height=h*cell;c.className='mg';c.style.cssText='position:static;width:auto;height:auto;max-width:100%;max-height:52vh;background:#0e0a1c;border:3px solid #ffc83d;border-radius:8px;touch-action:none';arc.append(c);const q=c.getContext('2d');return{clear:()=>q.clearRect(0,0,c.width,c.height),dot:(a,b,col)=>{q.fillStyle=col;q.beginPath();q.roundRect(a*cell+1,b*cell+1,cell-2,cell-2,4);q.fill()}}}
function pad(extra,again){const d=el('div','margin-top:6px');d.className='pad';['◀','▲','▼','▶'].forEach((l,i)=>d.append(btn(l,()=>ctl&&ctl(['L','U','D','R'][i]))));arc.append(d,el('div','',extra),btn('Chơi lại',again),btn('Đổi trò',menu))}
function snake(){const info=arcScreen(' Rắn săn mồi'),b=board(16,16,20);let body=[[5,8],[4,8]],dir=[1,0],nx=dir,food=[11,8],n=0;pad('Mỗi quả: +1.000đ',snake);
 const draw=()=>{b.clear();body.forEach((p,i)=>b.dot(...p,i?'#4cbb5a':'#b8f27a'));b.dot(...food,'#ff9500');info.textContent='Điểm: '+n};
 ctl=k=>{const d={L:[-1,0],R:[1,0],U:[0,-1],D:[0,1]}[k];if(d&&(d[0]!=-dir[0]||d[1]!=-dir[1]))nx=d};draw();
 timer=setInterval(()=>{dir=nx;const h=[body[0][0]+dir[0],body[0][1]+dir[1]],eat=h+''==food+'';if(!eat)body.pop();
  if(h.some(v=>v<0||v>15)||body.some(p=>p+''==h+'')){info.textContent=`Hết lượt! Điểm: ${n}`;return stop()}
  body.unshift(h);if(eat){n++;pay(1000);do food=[Math.random()*16|0,Math.random()*16|0];while(body.some(p=>p+''==food+''))}draw()},150)}
function blocks(){const info=arcScreen(' Xếp gạch bánh chưng'),W=8,H=14,b=board(W,H,22);pad('▲ xoay, ▼ thả nhanh. Mỗi hàng: +5.000đ',blocks);
 const S=[[[0,0]],[[0,0],[1,0]],[[0,0],[1,0],[2,0]],[[0,0],[1,0],[0,1]],[[0,0],[1,0],[0,1],[1,1]]],grid=Array.from({length:H},()=>Array(W).fill(0));let cur,px,py,n=0;
 const fits=(s,a,c)=>s.every(([i,j])=>a+i>=0&&a+i<W&&c+j<H&&!grid[c+j]?.[a+i]);
 const draw=()=>{b.clear();grid.forEach((r,j)=>r.forEach((v,i)=>v&&b.dot(i,j,'#3f8f2c')));cur.forEach(([i,j])=>b.dot(px+i,py+j,'#f0c850'));info.textContent='Số hàng: '+n};
 const spawn=()=>{cur=S[Math.random()*S.length|0];px=3;py=0;if(!fits(cur,px,py)){draw();info.textContent='Đầy rồi! Số hàng: '+n;stop()}};
 const fall=()=>{if(fits(cur,px,py+1))py++;else{cur.forEach(([i,j])=>grid[py+j][px+i]=1);for(let j=0;j<H;j++)if(grid[j].every(v=>v)){grid.splice(j,1);grid.unshift(Array(W).fill(0));n++;pay(5000)}spawn()}if(ctl)draw()};
 ctl=k=>{if(k=='L'&&fits(cur,px-1,py))px--;if(k=='R'&&fits(cur,px+1,py))px++;if(k=='U'){const h=Math.max(...cur.map(p=>p[1])),r=cur.map(([i,j])=>[h-j,i]);if(fits(r,px,py))cur=r}if(k=='D'){while(fits(cur,px,py+1))py++;return fall()}draw()};
 spawn();draw();timer=setInterval(fall,600)}
function memory(){const info=arcScreen(' Lật hình Tết'),g4=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:8px;justify-content:center');let first=null,lock=false,left=8,turns=0;
 info.textContent='Tìm 8 cặp giống nhau (+20.000đ)';
 ['dao','mai','quat','banh','den','phao','meo','tho'].flatMap(v=>[v,v]).map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).forEach(([,v])=>{const c=btn('?',()=>{if(lock||c.dataset.v)return;c.dataset.v=v;c.innerHTML=art(v);if(!first)return first=c;turns++;const a=first;first=null;
  if(a.dataset.v==v){if(!--left){pay(20000);info.textContent=`Thắng sau ${turns} lượt! +20.000đ`}}else{lock=true;setTimeout(()=>{a.textContent=c.textContent='?';delete a.dataset.v;delete c.dataset.v;lock=false},700)}});c.style.cssText='height:64px;font-size:28px;padding:8px';g4.append(c)});
 arc.append(g4,btn('Chơi lại',memory),btn('Đổi trò',menu))}
addEventListener('keydown',e=>{if(arc.style.display!='block')return;if(e.key=='Escape')return quit();const k={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[e.key];if(k&&ctl){e.preventDefault();ctl(k)}});
const oldInside=inside;inside=(t,c)=>{oldInside(t,c);if(!KIDS.includes(room))return;
 box(c+84,244,44,78,6,'#5b3fb0');box(c+89,252,34,26,3,Math.sin(t/200)>0?'#7ff5e0':'#b8ff8a');T('GAME',c+106,294,11,'#ffd45c');C(c+97,304,4,'#ff4060');C(c+115,304,4,'#ffd45c');
 person(c+68,'#e4356b',1,0,{bun:1,sc:.7},t);T('Chơi game đi!',c+82,226+Math.sin(t/250)*3,11,'#fff')};
const spotBefore=spot;spot=()=>{const d=rx-vw/2;if(room&&KIDS.includes(room)&&d>45&&d<130)return['Chơi máy game',()=>{open=true;keys.l=keys.r=0;arc.style.display='block';menu()}];return spotBefore()};
const MW=1600,MH=1300;let Y=680,vy=0,objs={},okey='';x=800;cam=0;let camy=0;
const POS=[[320,370],[620,480],[980,490],[1200,390],[380,1110],[1010,800],[1360,1100]];
const HOUSE=[['Phúc',150,260,'#ffe08a'],['Lộc',430,260,'#fdeccc'],['Thọ',170,520,'#ffe08a'],['An',170,950,'#ffc53d'],['Khang',560,950,'#ffc53d']];
const TREES=[[660,330,'#ff7fae'],[930,240,'#ff7fae'],[1500,260,'#ffd60a'],[1020,1110,'#ffd60a'],[1520,940,'#ffd60a'],[360,620,'#ff7fae']];
const TM=[660,1140];dog.x=710;dog.y=1190;hen.x=1420;hen.y=540;
const solid=(a,b)=>(b>1212&&a<755)||(b>1150&&a>95&&a<305)||HOUSE.some(h=>Math.abs(a-h[1])<100&&b>h[2]-70&&b<h[2]+4)||(Math.abs(a-1200)<205&&b>190&&b<264)||(Math.abs(a-1260)<215&&b>890&&b<964);
function cached(id,ox,oy,w,h,k,fn){let c=objs[id];if(!c){c=objs[id]=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);g=c.getContext('2d');g.setTransform(k,0,0,k,-ox*k,-oy*k);fn();g=main}return c}
function ground(){R(0,0,MW,MH,'#b9d77a');[[0,0,'#e9c39a'],[800,0,'#d9c3d8'],[0,650,'#c9b08f'],[800,650,'#cfe3a8']].forEach(q=>box(q[0]+20,q[1]+20,760,610,40,q[2]));
 R(0,610,MW,110,'#c9855a');R(745,0,110,MH,'#c9855a');for(let a=0;a<MW;a+=46)for(let b=618;b<710;b+=24)box(a,b,42,20,4,'#ffffff1c');for(let b=0;b<MH;b+=24)for(let a=752;a<845;a+=46)box(a,b,42,20,4,'#ffffff1c');
 for(let i=0;i<500;i++)L([[rnd(i)*MW,rnd(i+7)*MH],[rnd(i)*MW+3,rnd(i+7)*MH-6]],2,'#4a7a2a55');
 E(660,150,85,55,'#3f9d98');E(400,790,200,38,'#3d6f9c');
 [['Hà Nội',300,70],['Huế',1200,70],['Hội An',300,700],['Sài Gòn',1200,780]].forEach(n=>T(n[0],n[1],n[2],46,'#8c1420','Dancing Script'));T('⬆ Bến xe Miền Đông',800,150,19,'#fff');T('Khu văn nghệ ➡',1490,600,20,'#8c1420')}
function items(t,k){const a=[];
 const put=(id,px,py,ox,oy,w,h,bx,fn)=>a.push({y:py,x:px,d:()=>g.drawImage(cached(id,ox,oy,w,h,k,fn),px-bx+ox,py-320+oy,w,h)});
 HOUSE.forEach(([n,px,py,c])=>put(n,px,py,-35,95,260,240,95,()=>house(0,c,n,0)));
 TREES.forEach(([px,py,c],i)=>put('t'+i,px,py,-75,160,150,170,0,()=>tree(0,c,0)));
 put('ngo',1200,260,-230,20,460,310,0,hue);
 put('bt',1260,960,-240,60,480,270,0,market);
 N.forEach((n,i)=>{const[px,py]=POS[i];a.push({y:py,x:px,d:()=>{g.save();g.translate(0,py-322);if(n.lion){lion(px+40,t,done.has(i)?Math.abs(Math.sin(t/180))*30:0);person(px-40,n.c,1,0,looks[i],t)}else person(px,n.c,x<px?-1:1,0,looks[i],t);const b=145+Math.sin(t/300)*3;C(px,b,11,done.has(i)?'#177a3c':'#e0182d');T(done.has(i)?'✓':'!',px,b+5,14,'#fff');g.restore()}})});
 a.push({y:TM[1],x:TM[0],d:()=>{const[px,py]=TM;R(px-9,py-120,18,120,'#6b3f22');[[-35,-140,40],[30,-150,42],[0,-175,45]].forEach(q=>oval(px+q[0],py+q[1],q[2],q[2]*.75,'#2f8a3c'));mango.forEach(m=>{if(m.off<=0)oval(px+m.a,py+m.b-320,8,11,'#ffc41f')})}});
 a.push({y:dog.y,x:dog.x,d:()=>{const run=dog.chase>0,w=run?Math.sin(t/45)*8:0,q=dog.y;g.save();g.translate(dog.x,q);g.scale(dog.d,1);E(0,0,28,5,'#0004');if(!nap)[-16,-6,9,18].forEach((l,i)=>L([[l,-18],[l+(i%2?w:-w),-2]],7,'#a8692f'));oval(0,nap?-10:-24,25,nap?10:14,'#d99448');oval(24,nap?-24:-38,15,14,'#d99448');oval(15,nap?-32:-46,5,11,'#8a5326');C(43,nap?-22:-35,3,'#140c0c');C(29,nap?-28:-42,2.5,'#140c0c');g.restore();if(nap)T('Z z z',dog.x+20,q-52,14,'#fff');else if(run)T('Gâu gâu!',dog.x,q-62,18,'#fff')}});
 a.push({y:hen.y,x:hen.x,d:()=>{const f=hen.run>0?Math.abs(Math.sin(t/90))*25:0,q=hen.y-16-f;g.save();g.translate(hen.x,0);g.scale(hen.d,1);E(0,hen.y,13,3,'#0003');oval(0,q,14,11,'#fff6e0');oval(12,q-12,8,8,'#fff6e0');C(12,q-21,4,'#e0182d');C(15,q-13,1.6,'#140c0c');P([[19,q-12],[27,q-9],[19,q-8]],'#ffae1a');g.restore()}});
 a.push({y:Y,x:x,d:()=>{g.save();g.translate(0,Y-322);person(x,'#d0142a',face=='s'?dir:1,walk,{me:1,face},t);T(pname||'Bạn',x,190,14,'#fff');g.restore()}});
 return a.sort((p,q)=>p.y-q.y)}
function live(t,dt){nap=t%8000<4500&&dog.chase<=0;mango.forEach(m=>m.off-=dt);if(say.t>0)say.t-=dt;
 const home=[710,1190],tx=dog.chase>0?x:home[0],ty=dog.chase>0?Y:home[1],dx=tx-dog.x,dy=ty-dog.y,D=Math.hypot(dx,dy);
 if(D>4){dog.d=dx<0?-1:1;const st=Math.min(D,dt*(dog.chase>0?.165:.08));dog.x+=dx/D*st;dog.y+=dy/D*st}
 if(dog.chase>0){dog.chase-=dt;if(Math.hypot(x-dog.x,Y-dog.y)<30){dog.chase=0;money=Math.max(0,money-5000);hud();bubble('Ui da! Rơi mất 5.000đ')}else if(dog.chase<=0)bubble('Phù, thoát rồi!')}
 if(hen.run<=0&&Math.hypot(x-hen.x,Y-hen.y)<60){const q=Math.atan2(hen.y-Y,hen.x-x);hen.run=900;hen.vx=Math.cos(q);hen.vy=Math.sin(q);hen.d=hen.vx<0?-1:1;bubble('Cục ta cục tác!',1000)}
 if(hen.run>0){hen.run-=dt;hen.x=Math.max(900,Math.min(1560,hen.x+hen.vx*dt*.22));hen.y=Math.max(420,Math.min(600,hen.y+hen.vy*dt*.22))}}
frame=t=>{const dt=Math.min(34,t-last||16);last=t;const q=Math.min(devicePixelRatio||1,1.5),cw=cv.clientWidth,ch=cv.clientHeight,W0=Math.round(cw*q),H0=Math.round(ch*q);if(cv.width!=W0||cv.height!=H0){cv.width=W0;cv.height=H0}
 s=room?Math.min(ch/370,cw/420):Math.max(.55,Math.min(ch/520,cw/430));vw=cw/s;const vh=ch/s,k=s*q;if(okey!=W0+'x'+H0){okey=W0+'x'+H0;objs={}}
 const stopped=open||next;let mx=stopped?0:(keys.r?1:0)-(keys.l?1:0),my=stopped||room?0:(keys.d?1:0)-(keys.u?1:0);const n=Math.hypot(mx,my)||1,e=1-Math.exp(-dt/80);
 v+=(mx/n*.2-v)*e;vy+=(my/n*.2-vy)*e;if(open)v=vy=0;if(mx){dir=mx;face='s'}else if(my)face=my<0?'u':'d';const sp=Math.hypot(v,vy);walk=sp>.015?walk+sp*dt*.052:0;
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#7d1420';g.fillRect(0,0,W0,H0);
 if(room){const c=vw/2;rx=Math.max(c-190,Math.min(c+190,rx+v*dt));g.setTransform(k,0,0,k,0,-(370-vh)*k);inside(t,c);person(rx,'#d0142a',face=='s'?dir:1,walk,{me:1,face},t)}
 else{const nx=Math.max(30,Math.min(MW-30,x+v*dt)),ny=Math.max(110,Math.min(MH-20,Y+vy*dt));if(!solid(nx,Y))x=nx;if(!solid(x,ny))Y=ny;live(t,dt);if(x>=1565&&Y>600&&Y<730&&mx>0&&!next)next=()=>go('stage');if(Y<=112&&Math.abs(x-800)<60&&my<0&&!next)next=()=>go('station');
  cam=Math.max(0,Math.min(MW-vw,x-vw/2));camy=Math.max(0,Math.min(MH-vh,Y-vh*.6));g.setTransform(k,0,0,k,-cam*k,-camy*k);
  const gk=Math.min(k,1.5);g.drawImage(cached('ground'+W0,0,0,MW,MH,gk,ground),0,0,MW,MH);
  items(t,k).forEach(o=>{if(o.x>cam-260&&o.x<cam+vw+260&&o.y>camy-60&&o.y<camy+vh+320)o.d()});
  for(let a=60;a<760;a+=75)lantern(a,850+Math.sin(a)*8,t);
  if(say.t>0){box(x-95,Y-200,190,28,14,'#fffaf0');T(say.s,x,Y-181,13)}}
 fx=fx.filter(p=>(p.l-=dt)>0);fx.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*.0004;C(room?p.x-x+rx:p.x,p.y,3,p.c)});
 smoke-=dt;const label=spot()[0];if($('t').textContent!=label)$('t').textContent=label;
 if(next){fade+=dt/250;if(fade>=1){next();next=null;fx=[]}}else fade=Math.max(0,fade-dt/250);
 if(fade>0){g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(20,5,5,${Math.min(1,fade)})`;g.fillRect(0,0,W0,H0)}
 requestAnimationFrame(frame)};
boom=()=>{for(let i=0;i<70;i++)fx.push({x:x+(Math.random()-.5)*80,y:room?140:Y-180,vx:(Math.random()-.5)*.4,vy:(Math.random()-.7)*.35,l:600+Math.random()*900,c:['#ff2e3f','#ffc83d','#fff','#ff7a00'][i%4]})};
const roomSpot=spot,near4=(p,r)=>Math.hypot(x-p[0],Y-p[1])<r;
spot=()=>{if(room)return roomSpot();
 const i=POS.findIndex(p=>near4(p,65));if(i>=0)return['Trò chuyện',()=>{const old=x;x=N[i].x;npcTalk();x=old}];
 const h=HOUSE.find(h=>Math.abs(x-h[1])<45&&Y>=h[2]&&Y<h[2]+45);if(h)return['Vào nhà '+h[0],()=>next=()=>{room=h[0];rx=vw/2-150;dir=1;v=0}];
 if(dog.chase<=0&&near4([dog.x,dog.y],55))return['Chọc chó',()=>{dog.chase=5000;bubble('Chạy ngay đi!')}];
 if(near4(TM,60))return['Trộm xoài',()=>{const m=mango.find(m=>m.off<=0);if(!m)return bubble('Hết xoài rồi, chờ tí!');m.off=20000;money+=5000;hud();bubble('Xoài ngon! +5.000đ');if(!nap||Math.random()<.25){dog.chase=4500;bubble('Chó thấy rồi, chạy mau!')}}];
 return['Đi dạo',()=>{}]};
Object.assign(map,{ArrowUp:'u',ArrowDown:'d',w:'u',s:'d'});
onkeydown=e=>{const k=map[e.key];if(k&&!open){keys[k]=1;e.preventDefault()}if(!e.repeat&&e.key.toLowerCase()=='e')talk();if(e.key=='Escape')close()};
['▲','▼'].forEach((l,i)=>{const b=btn(l,()=>{}),k='ud'[i];b.setAttribute('aria-label',i?'Đi xuống':'Đi lên');b.onpointerdown=()=>keys[k]=1;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>keys[k]=0;b.oncontextmenu=e=>e.preventDefault();$('l').parentNode.append(b)});
$('l').parentNode.querySelectorAll('button').forEach(b=>b.style.minWidth='52px');
addEventListener('blur',()=>keys.u=keys.d=0);
let place='city',ticket=null;
const go=p=>{place=p;v=vy=0;x=450;Y=p=='station'?600:520;face='u';if(p=='city'){x=800;Y=190;face='d'}};
let bus=(a,b,c)=>{box(a,b-80,200,70,14,c);for(let i=0;i<4;i++)box(a+14+i*40,b-68,32,26,5,'#cdeeff');box(a+172,b-68,20,50,4,'#cdeeff');R(a+4,b-32,166,8,'#ffd45c');[40,160].forEach(w=>{C(a+w,b-8,15,'#222');C(a+w,b-8,6,'#bbb')})};
function station(){R(0,0,900,700,'#9aa0a8');box(120,40,660,190,8,'#f3ead2');roof(150,60,600,45,'#2f6fb0');T('BẾN XE MIỀN ĐÔNG',450,105,34,'#b3121f');
 box(170,140,160,90,6,'#1f6f68');box(185,150,130,42,4,'#cdeeff');T('QUẦY VÉ',250,218,20,'#ffd45c');person(250,'#1f2a44',1,0,{n:9},0);box(170,190,160,40,4,'#7a4626');T('QUẦY VÉ',250,218,20,'#ffd45c');
 bus(540,420,'#e0182d');T('Xe về quê',640,438,18,'#fff');bus(80,420,'#2a9d55');for(let a=40;a<900;a+=90)box(a,500,50,8,3,'#fff8');T('⬇ Về phố',450,680,20,'#fff')}
function village(t){R(0,0,900,700,'#8fc75a');R(0,0,900,110,'#bfe9f7');P([[0,110],[180,30],[360,110]],'#6f9f7a');P([[260,110],[520,15],[780,110]],'#5d8f6c');
 for(let r=0;r<5;r++)for(let c=0;c<12;c++){const a=510+c*30,b=170+r*40,w=Math.sin(t/400+c+r)*4;[-7,0,7].forEach(d=>L([[a,b+18],[a+d+w,b]],2,r%2?'#e8c630':'#4f9a2c'))}
 R(0,470,900,80,'#c99a62');g.save();g.translate(60,-20);house(0,'#f2d9a0','Quê nhà',t);g.restore();E(720,610,140,55,'#4aa7b5');for(let i=0;i<3;i++){const a=660+i*55+Math.sin(t/900+i)*20;E(a,600+i*9,14,9,'#fff');C(a+12,592+i*9,6,'#fff')}
 for(let i=0;i<5;i++){const a=20+i*22,s=Math.sin(t/800+i)*6;L([[a,470],[a+s,250+i*15]],6,'#5f8f2a');for(let j=0;j<5;j++)E(a+s+(j%2?14:-14),260+i*15+j*14,14,4,'#3f7d2c',j%2?.5:-.5)}
 const q=Math.sin(t/700)*3;[405,425,475,495].forEach(a=>R(a,420,10,32,'#4a4a55'));E(450,412,62,30,'#62626e');E(520,398+q,24,20,'#62626e');L([[510,382+q],[495,365+q],[475,372+q]],5,'#ddd');L([[532,382+q],[550,365+q],[568,372+q]],5,'#ddd');C(528,394+q,3,'#111');
 person(310,'#7a4a2b',1,0,{n:7},t);person(365,'#2f6b57',-1,0,{n:8},t);bus(660,520,'#e0182d');T('Xe lên phố',760,548,17,'#fff')}
function atSpot(){const near=(a,b,r=70)=>Math.hypot(x-a,Y-b)<r,say=(a,b)=>()=>show(a,b,[['Đóng',close]]);
 if(place=='station'){if(near(250,295))return['Mua vé',buy];if(near(640,440,90))return['Lên xe',()=>ticket?ride():say('Lơ xe','Chưa có vé con ơi, ra quầy mua trước nhé!')()]}
 else{if(near(335,340,80))return['Chào ông bà',()=>{if(!visited.has('quê')){visited.add('quê');money+=50000;hud();boom()}say('Ông bà','Cháu về là vui nhất! Ông bà lì xì cho 50.000đ lấy lộc. Vào ăn cơm thôi.')()}];if(near(760,540,90))return['Về lại phố',()=>next=()=>go('city')];if(near(450,450))return['Vỗ về trâu',say('Trâu','Nghé ọ…')]}
 return['Đi dạo',()=>{}]}
function buy(){if(ticket)return show('Cô bán vé',`Con đã có vé ${ticket} rồi, ra xe đỏ nhé!`,[['Đóng',close]]);
 show('Cô bán vé','Con về quê đi loại ghế nào?',[['Ghế ngồi 30.000đ',()=>seats('ngồi',30000)],['Giường nằm 60.000đ',()=>seats('nằm',60000)],['Để sau',close]])}
function seats(type,price){if(money<price)return show('Cô bán vé','Chưa đủ tiền rồi. Con chơi thêm kiếm lì xì nhé!',[['Đóng',close]]);
 const ids=type=='nằm'?['A1','A2','A3','A4','B1','B2','B3','B4']:['01','02','03','04','05','06','07','08'];
 show('Chọn chỗ',type=='nằm'?'Dãy A tầng dưới, dãy B tầng trên. Chỗ ✕ đã có người.':'Chỗ ✕ đã có người.',ids.map((id,i)=>[i%3==1?'✕':id,()=>{if(i%3==1)return;money-=price;ticket=`${type} ${id}`;hud();save();show('Cô bán vé',`Vé ${type}, chỗ ${id}. Chúc con thượng lộ bình an!`,[['Cảm ơn',close]])}]))}
function ride(){const bed=ticket.startsWith('nằm');open=true;const o=el('div','position:fixed;inset:0;z-index:11;background:#000'),c=el('canvas','position:absolute;inset:0;width:100%;height:100%');o.append(c);document.body.append(o);const q=c.getContext('2d');let t0,done_=false;
 const end=()=>{if(done_)return;done_=true;o.remove();open=false;ticket=null;go('village')};const b=btn('Bỏ qua',end);b.style.cssText+='position:absolute;right:10px;bottom:20px';o.append(b);
 const step=t=>{if(done_)return;t0??=t;const k=(t-t0)/7000;if(k>1)return end();const w=c.width=c.clientWidth,h=c.height=c.clientHeight;g=q;const u=Math.min(w/480,h/360);g.setTransform(u,0,0,u,(w-480*u)/2,(h-360*u)/2);
  R(-900,-900,2300,1180,k<.5?'#9fd8f0':'#ffb47a');C(400,60+k*90,28,'#ffe36e');R(-900,280,2300,900,'#8fc75a');for(let i=0;i<9;i++){const a=((i*90-(t-t0)*.2)%810+810)%810-150;if(k<.45){box(a,150+i%3*25,60,130,3,['#d98c6a','#8b93b8','#e0c070'][i%3])}else{R(a+28,210,7,70,'#6b3f22');C(a+32,200,30,'#2f8a3c')}}
  R(-900,285,2300,55,'#55555f');for(let i=-12;i<20;i++)R(i*70-((t-t0)*.45)%70,310,35,5,'#fff');const y=300+Math.sin(t/70)*2;g.save();g.translate(90,y);g.scale(1.5,1.5);bus(0,0,'#e0182d');g.restore();
  C(175,y-84,13,'#24130f');C(175,y-81,9,'#ffeadb');T(bed?'Z z z':'♪',210,y-130-(t%900)/60,20,'#333');T(k<.45?'Rời Sài Gòn…':k<.8?'Qua những cánh đồng…':'Sắp tới quê rồi!',240,40,26,'#7d1420');g=main;requestAnimationFrame(step)};requestAnimationFrame(step)}
const cityFrame=frame,citySpot=spot;spot=()=>place=='city'?citySpot():atSpot();
frame=t=>{if(place=='city')return cityFrame(t);const dt=Math.min(34,t-last||16);last=t;const q=Math.min(devicePixelRatio||1,1.5),W0=Math.round(cv.clientWidth*q),H0=Math.round(cv.clientHeight*q);if(cv.width!=W0||cv.height!=H0){cv.width=W0;cv.height=H0}
 s=Math.max(.55,Math.min(cv.clientHeight/520,cv.clientWidth/430));vw=cv.clientWidth/s;const vh=cv.clientHeight/s,k=s*q,stop=open||next,mx=stop?0:(keys.r?1:0)-(keys.l?1:0),my=stop?0:(keys.d?1:0)-(keys.u?1:0);
 v=mx*.19;vy=my*.19;if(mx){dir=mx;face='s'}else if(my)face=my<0?'u':'d';walk=mx||my?walk+dt*.01:0;x=Math.max(30,Math.min(870,x+v*dt));Y=Math.max(place=='station'?292:300,Math.min(680,Y+vy*dt));
 if(place=='station'&&Y>=679&&Math.abs(x-450)<90&&my>0&&!next)next=()=>go('city');
 const cx=vw>900?(900-vw)/2:Math.max(0,Math.min(900-vw,x-vw/2)),cy=vh>700?(700-vh)/2:Math.max(0,Math.min(700-vh,Y-vh*.6));
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#3d5a30';g.fillRect(0,0,W0,H0);g.setTransform(k,0,0,k,-cx*k,-cy*k);place=='station'?station():village(t);
 g.save();g.translate(0,Y-322);person(x,'#d0142a',face=='s'?dir:1,walk,{me:1,face},t);g.restore();
 fx=fx.filter(p=>(p.l-=dt)>0);fx.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;C(p.x,p.y,3,p.c)});
 const label=spot()[0];if($('t').textContent!=label)$('t').textContent=label;
 if(next){fade+=dt/250;if(fade>=1){next();next=null}}else fade=Math.max(0,fade-dt/250);
 if(fade>0){g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(20,5,5,${Math.min(1,fade)})`;g.fillRect(0,0,W0,H0)}
 requestAnimationFrame(frame)};
const K='stroke="#140c0c" stroke-linejoin="round" stroke-linecap="round"';
const sp=(d,f,w=3)=>`<path d="${d}" fill="${f}" ${K} stroke-width="${w}"/>`,sc=(x,y,r,f,w=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${K} stroke-width="${w}"/>`,sn=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const svg=(vb,w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${b}</svg>`;
// áo, tóc, mũ, râu, đồ cầm, quần
const CAST=[['#8a5a32','#777','khan2',0,'banh','#3a2a22'],['#e4356b','#24130f','bun',0,'bong','#fff'],['#243456','#e8e8e8','khan',1,'but','#eee'],['#7b3fa0','#24130f','non',0,'quat','#fff'],['#b8621b','#2b1712','khan',0,'den','#3a2a22'],['#e8890c','#24130f','band',0,'trong','#b3121f'],['#1d7a5f','#2b1712','non',0,'hoa','#333'],['#7a4a2b','#ddd','khan',1,0,'#333'],['#2f6b57','#bbb','non',0,0,'#222'],['#2f6fb0','#24130f','bun',0,0,'#222']];
function npcSVG(i,f){const[c,h,hat,beard,prop,q]=CAST[i],w=f<0?0:Math.sin(f*Math.PI/4)*7,S='#ffe0c8';let s=`<ellipse cx="0" cy="0" rx="30" ry="5" fill="#0003"/>`;
 s+=sp(`M-15 -34L-3 -34L${-5-w} -6h-12Z`,q)+sp(`M3 -34L15 -34L${17+w} -6h-12Z`,q)+sp(`M${-20-w} 0q0-9 10-9t9 9Z`,'#4a1f14')+sp(`M${2+w} 0q0-9 10-9t9 9Z`,'#4a1f14');
 s+=sp('M-18 -82Q0 -88 18 -82Q17 -62 22 -48L27 -22Q0 -12 -27 -22L-22 -48Q-17 -62 -18 -82Z',c)+sp('M-18 -80Q-31 -68 -28 -46L-17 -44L-12 -66Z',c)+sp('M18 -80Q31 -68 28 -52L16 -48L12 -66Z',c)+sc(-23,-42,5.5,S)+sc(23,-48,5.5,S);
 s+=sn('M2 -82Q14 -74 11 -62L11 -22','#ffd45c')+[[-9,-36],[-14,-28],[-4,-27]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#ffd45c"/>`).join('')+sn('M-24 -24Q0 -15 24 -24','#ffd45c')+[-64,-54].map(y=>sc(9,y,2,'#ffd45c',1)).join('')+sp('M-8 -90h16v8q-8 5-16 0Z',c,2);
 if(hat=='non')s+=sp('M-24 -112Q-34 -80 -24 -66L-12 -90Z',h);if(hat=='bun')s+=sc(-24,-134,12,h)+sc(24,-134,12,h)+sc(-20,-127,4,'#ffd60a',1.5)+sc(20,-127,4,'#ffd60a',1.5);
 s+=sc(-27,-108,6,S)+sc(27,-108,6,S)+sc(0,-112,28,S)+sp('M-28 -110Q-32 -144 0 -142Q32 -144 28 -110Q22 -126 10 -130Q-6 -120 -22 -126Z',h);
 s+=[-11,11].map(x=>`<ellipse cx="${x}" cy="-110" rx="3.8" ry="5" fill="#2a1410"/><circle cx="${x+1.3}" cy="-112" r="1.6" fill="#fff"/>`+sn(`M${x-5} -119q5-4 10 0`,h=='#e8e8e8'||h=='#ddd'?'#aaa':'#2a1410')+`<ellipse cx="${x*1.6}" cy="-101" rx="5" ry="3" fill="#ff7d7d66"/>`).join('')+sn('M-1 -106l2 4h-3','#c0845f',1.6)+sn('M-7 -97q7 7 14 0','#a02834',2.6);
 if(beard)s+=sp('M-16 -99Q0 -106 16 -99Q12 -74 0 -66Q-12 -74 -16 -99Z','#f4f2ee',2)+sn('M-7 -90v12M0 -92v18M7 -90v12','#ccc',1.2)+sn('M-6 -97q6 4 12 0','#a02834');
 if(hat=='non')s+=sp('M-46 -128L0 -166L46 -128Q0 -138 -46 -128Z','#f6dc93')+sn('M-33 -139q33-9 66 0M-20 -150q20-6 40 0','#b8914a',1.3);
 if(hat[0]=='k')s+=sp('M-29 -126Q-27 -154 0 -153Q27 -154 29 -126Q0 -142 -29 -126Z',hat=='khan2'?'#4a2f22':'#1f2c55')+sn('M-25 -135q25-14 50 0','#ffd45c');
 if(hat=='band')s+=sp('M-28 -127q28-12 56 0v-9q-28-12-56 0Z','#d0142a',2);
 const P={banh:sp('M-16 -58h32v26h-32Z','#4c9a34')+sn('M0 -58v26M-16 -45h32','#f0dc8c',4)+sc(-17,-44,5.5,S)+sc(17,-44,5.5,S),bong:sn('M24 -48Q40 -80 38 -130','#444')+sc(38,-146,16,'#e5202e')+`<ellipse cx="32" cy="-153" rx="4" ry="6" fill="#fff8"/>`,but:sn('M24 -36L36 -76','#8a5a2a',4)+sp('M24 -36l-6 14 12-8Z','#222',2)+sp('M-42 -62h20v36h-20Z','#d0142a')+sn('M-37 -52h10M-32 -56v20M-38 -38l12 8','#ffd45c'),quat:sp('M24 -48L38 -76Q52 -64 46 -44Z','#ffb6c9')+sn('M24 -48l18-18M24 -48l22-10','#c2416a',1.3),den:sn('M24 -48l18-10v8','#444')+sc(42,-34,14,'#e5202e')+sn('M36 -46q-6 12 0 24M48 -46q6 12 0 24','#ffd45c')+sn('M42 -20v14','#ffd45c',3),trong:sp('M-20 -48v24q20 10 40 0v-24Z','#b3121f')+`<ellipse cx="0" cy="-48" rx="20" ry="7" fill="#f4e4c0" ${K} stroke-width="3"/>`+sn('M-23 -42L-8 -52M23 -48L8 -54','#6b3f22',4),hoa:sp('M16 -46h30l-5 22h-20Z','#a8692f')+[[20,-52],[31,-62],[42,-52],[31,-48]].map(p=>sc(p[0],p[1],7,'#ffd60a',2)+sc(p[0],p[1],2,'#e8701a',1)).join('')};
 return svg('-60 -175 120 180',480,720,s+(P[prop]||''))}
function lionSVG(m){let s='<ellipse cx="25" cy="0" rx="85" ry="7" fill="#0003"/>';
 [[2,-1],[24,1],[58,-1],[82,1]].forEach(([x,d])=>{const k=(m?5:-5)*d;s+=sp(`M${x} -42h14L${x+14+k} -8h-14Z`,'#f2b01e')+sn(`M${x+3+k/2} -26h11`,'#d3192b',4)+sp(`M${x-3+k} 0q0-11 13-10t10 10Z`,'#d3192b')});
 s+=sp('M10 -92Q55 -118 98 -82Q116 -62 104 -34Q80 -46 62 -36Q40 -48 8 -40Z','#e0182d');for(let r=0;r<3;r++)for(let i=0;i<6-r;i++)s+=sp(`M${30+i*13+r*5} ${-88+r*15}q6 13 13 0`,r%2?'#ffc83d':'#ff8a1f',2);
 for(let i=0;i<8;i++)s+=sc(14+i*13,-39+(i%2)*3,7,'#fff7e0',2);s+=sp('M100 -76q28-16 18 14q-6-8-14 2Z','#ffc83d');
 for(let i=0;i<18;i++)s+=sc(-10+Math.cos(i*.349)*46,-83+Math.sin(i*.349)*43,9,i%3?'#fff7e0':'#ffc83d',2);
 s+=sp('M-52 -92Q-50 -130 -10 -132Q30 -130 32 -92Q32 -68 -10 -66Q-52 -68 -52 -92Z','#e0182d')+sp('M-18 -128L-10 -157L-1 -128Z','#ffc83d')+sc(-10,-158,6,'#ff4b6e')+sc(-10,-118,8,'#dff6ff')+sp('M-48 -116l-16-18 30 6Z','#2bb673')+sp('M28 -116l16-18-30 6Z','#2bb673');
 [-30,10].forEach(x=>{s+=sc(x,-100,14,'#ffc83d')+sc(x,-99,10,'#fff')+sc(x-2,-98,5.5,'#140c0c',1)+`<circle cx="${x}" cy="-101" r="2" fill="#fff"/>`+sp(`M${x-17} -112Q${x} -128 ${x+17} -112Q${x} -118 ${x-17} -112Z`,'#fff7e0',2)});
 s+=sp('M-24 -86Q-10 -96 4 -86Q0 -76 -10 -76Q-20 -76 -24 -86Z','#2bb673')+sp(`M-44 -74Q-10 -84 24 -74Q${16} ${-50+m*14} -10 ${-48+m*16}Q-36 ${-50+m*14} -44 -74Z`,'#5a0c10');for(let x=-36;x<20;x+=12)s+=sp(`M${x} -76l5 10 5-10Z`,'#fff',1.5);
 s+=sp(`M-34 ${-52+m*12}Q-10 ${-22+m*14} 14 ${-52+m*12}Q-10 ${-44+m*14} -34 ${-52+m*12}Z`,'#fff7e0',2);return svg('-75 -175 210 180',840,720,s)}
const limg=[0,1].map(m=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(lionSVG(m));return i});
lion=(a,t,hop)=>{const m=limg[(t/240|0)%2];if(m.complete)g.drawImage(m,a-75,147-hop-Math.abs(Math.sin(t/240))*5,210,180)};
CAST.forEach((c,i)=>{if(i<7&&i!=5)looks[i]={n:i}});looks[5]={n:5};
// người du xuân đi dạo: [x, y, biên độ, kiểu]
const WALK=[[520,660,240,1],[1150,680,220,3],[800,430,0,9],[300,580,90,8],[1180,800,150,6],[520,1190,160,0],[1300,460,90,7]];
const baseItems=items;items=(t,k)=>{const a=baseItems(t,k);WALK.forEach(([px,py,r,n],i)=>{const q=t/(4000+i*300)+i,X=px+Math.sin(q)*r,d=Math.cos(q)<0?-1:1,yy=r?py:py+Math.sin(q)*90;a.push({x:X,y:yy,d:()=>{g.save();g.translate(0,yy-322);person(X,'',d,t/90+i,{n,sc:.85},t);g.restore()}})});
 [[560,570,'#e0182d'],[980,590,'#1f6fb0'],[1450,790,'#e8890c'],[620,850,'#2f8a3c']].forEach(([px,py,c],i)=>a.push({x:px,y:py,d:()=>g.drawImage(cached('stall'+i,-60,-100,120,105,k,()=>stall(c,i)),px-60,py-100,120,105)}));return a.sort((p,q)=>p.y-q.y)};
function stall(c,i){E(0,0,56,5,'#0004');[-48,44].forEach(a=>box(a,-74,5,74,2,'#6b3f22'));box(-50,-36,100,30,4,'#a8692f');for(let a=-46;a<48;a+=14)L([[a,-34],[a,-8]],1,'#0004');for(let j=0;j<6;j++)P([[-56+j*19,-94],[-37+j*19,-94],[-37+j*19,-72],[-46+j*19,-66],[-56+j*19,-72]],j%2?'#fff3d0':c);
 for(let j=0;j<14;j++){const a=-42+j*6.4,b=-41-(j%2)*7;if(i%2){C(a,b,6,j%3?'#ff9500':'#ffc41f');C(a-2,b-2,1.6,'#fff9')}else{box(a-6,b-6,12,12,2,j%2?'#4c9a34':'#c4101f');R(a-1,b-6,2,12,'#f0dc8c')}}}
const baseGround=ground;ground=()=>{baseGround();for(let i=0;i<900;i++){const a=rnd(i+3)*MW,b=rnd(i+11)*MH;E(a,b,3+rnd(i)*3,2,i%4?'#0000000f':'#ffffff30')}
 for(let i=0;i<110;i++){const a=rnd(i+21)*MW,b=rnd(i+31)*MH;if(Math.abs(a-800)<90||Math.abs(b-665)<85)continue;[-6,0,6].forEach(d=>L([[a,b],[a+d,b-9]],2,'#4f8a32'));for(let p=0;p<5;p++)C(a+Math.cos(p*1.26)*3,b-11+Math.sin(p*1.26)*3,2.6,i%3?'#ff7fae':'#ffd60a');C(a,b-11,1.8,'#e8701a')}
 [606,724].forEach(b=>{for(let a=20;a<MW;a+=34)if(Math.abs(a-800)>80){box(a,b-10,6,20,2,'#8a5a2a');R(a,b-5,34,3,'#b07c42')}});
 for(const b of[600,730]){L([[0,b-44],[MW,b-44]],1,'#5a2a1a55');for(let a=10;a<MW;a+=28)if(Math.abs(a-800)>70)P([[a,b-44],[a+18,b-44],[a+9,b-26]],['#e0182d','#ffc41f','#2bb673'][(a/28|0)%3])}
 for(let i=0;i<14;i++){const a=600+rnd(i)*120,b=130+rnd(i+4)*45;E(a,b,9,5,'#2f8a5c');if(i%3==0)C(a,b-3,4,'#ff9dbf')}};
const bricks=(a,b,w,h,c='#0002')=>{for(let j=0;j<h;j+=9){L([[a,b+j],[a+w,b+j]],.8,c);for(let i=(j/9%2)*9;i<w;i+=18)L([[a+i,b+j],[a+i,b+Math.min(h,j+9)]],.8,c)}};
const arch=(a,b,w,h)=>{box(a-5,b-5,w+10,h+5,[w,w,0,0],'#e8d3a8');box(a,b,w,h,[w,w,0,0],G(0,b,0,b+h,'#2d130c','#6b3418'));L([[a+w/2,b+6],[a+w/2,b+h]],1.5,'#c9984a');for(let j=b+22;j<b+h-4;j+=11)[.2,.34,.66,.8].forEach(p=>C(a+w*p,j,1.5,'#ffd45c'))};
const tuft=(a,b,c)=>[-6,-2,2,6].forEach(d=>L([[a,b],[a+d,b-10+Math.abs(d)/2]],1.5,c));
const flowers=(a,b,c)=>{tuft(a,b,'#3f7d2c');for(let p=0;p<5;p++)C(a+Math.cos(p*1.26)*3,b-11+Math.sin(p*1.26)*3,2.8,c);C(a,b-11,1.8,'#e8701a')};
const flag=(a,b)=>{L([[a,b+34],[a,b]],2,'#555');R(a,b,32,21,'#da251d');T('★',a+16,b+16,15,'#ff0')};
function hue(){box(-215,316,430,9,2,'#a89c8a');box(-200,218,400,100,3,G(0,218,0,320,'#b9503a','#7d2a1c'));bricks(-200,218,400,100);box(-205,212,410,9,2,'#e8d3a8');arch(-148,252,52,66);arch(-32,244,64,74);arch(96,252,52,66);
 for(let a=-198;a<196;a+=16)box(a,203,9,10,2,'#e8d3a8');R(-140,168,280,44,'#8c0f18');for(let a=-130;a<135;a+=33){box(a,172,7,40,2,'#ffb41f');box(a+11,178,17,26,2,'#5a1a10');L([[a+19,178],[a+19,204]],1,'#ffd45c')}
 roof(-165,172,330,36,'#f2b01e');R(-90,112,180,26,'#8c0f18');for(let a=-80;a<85;a+=27)box(a,115,7,22,2,'#ffb41f');roof(-112,114,224,34,'#f2b01e');[-78,78].forEach(a=>{L([[a,82],[a+(a<0?-18:18),68]],4,'#2f8a5c');C(a+(a<0?-20:20),66,5,'#d0142a')});C(0,74,9,'#d0142a');C(0,74,4,'#ffd45c');box(-34,140,68,22,3,'#ffd45c');T('NGỌ MÔN',0,156,12,'#8c0f18');flag(-4,28)}
function market(){box(-225,314,450,11,2,'#a89c8a');box(-210,205,420,112,4,G(0,205,0,320,'#fff0c8','#dcbf88'));bricks(-210,205,420,112,'#8a5a2a22');roof(-195,210,390,34,'#c4553a');box(-52,108,104,108,4,'#fbeac2');box(-58,206,116,8,2,'#c9a56a');roof(-52,112,104,34,'#c4553a');
 C(0,146,26,'#8a5a2a');C(0,146,22,'#fff');for(let i=0;i<12;i++)C(Math.cos(i*.524)*18,146+Math.sin(i*.524)*18,1.5,'#222');L([[0,131],[0,146],[13,153]],3,'#222');box(-92,220,184,24,4,'#fff7e0');T('CHỢ BẾN THÀNH',0,238,18,'#8c1420');
 [-190,-132,-28,75,133].forEach((a,i)=>{arch(a,262,i==2?56:52,56);for(let j=0;j<5;j++)P([[a-6+j*13,250],[a+7+j*13,250],[a+7+j*13,262],[a+j*13,268],[a-6+j*13,262]],j%2?'#fff':'#e0182d')});[-205,200].forEach(a=>{box(a-4,215,12,100,2,'#c9a56a');flag(a,120)})}
function newBus(a,b,c){E(a+100,b,105,8,'#0004');box(a,b-92,206,82,[18,30,8,8],G(0,b-92,0,b-10,c,c));box(a,b-92,206,82,[18,30,8,8],G(0,b-92,0,b-10,'#fff5','#fff0','#0005'));box(a+10,b-102,150,12,6,'#ddd');for(let i=0;i<4;i++){box(a+10+i*38,b-80,33,32,6,G(0,b-80,0,b-48,'#dff6ff','#6aa9c8'));L([[a+16+i*38,b-54],[a+30+i*38,b-76]],3,'#fff8')}
 box(a+164,b-80,32,64,[4,18,3,3],'#9fd0e8');L([[a+180,b-80],[a+180,b-16]],2,'#456');R(a,b-42,160,5,'#ffd45c');R(a,b-34,160,3,'#fff');T('XUÂN SUM VẦY',a+84,b-19,13,'#fff');box(a+199,b-30,9,9,3,'#fff3a0');box(a-3,b-30,7,11,2,'#ff7a00');box(a+2,b-13,204,7,3,'#444');[42,156].forEach(w=>{C(a+w,b-9,19,'#1b1b1f');C(a+w,b-9,10,'#c9ccd3');for(let i=0;i<6;i++)C(a+w+Math.cos(i*1.05)*6,b-9+Math.sin(i*1.05)*6,1.5,'#555')})}
function stationBg(){R(0,0,900,700,'#a9adb3');for(let i=0;i<900;i++)C(rnd(i)*900,rnd(i+5)*700,1.3,i%2?'#0002':'#fff4');R(0,0,900,240,'#d8cbb4');for(let a=0;a<900;a+=40)L([[a,235],[a,300]],1,'#0002');
 box(120,40,660,200,6,G(0,40,0,240,'#fff6dc','#e8d3a8'));bricks(120,95,660,145,'#8a5a2a1c');roof(140,62,620,48,'#2f6fb0');box(374,70,380,44,6,'#b3121f');T('BẾN XE MIỀN ĐÔNG',564,102,28,'#ffd45c');
 [370,480,590,690].forEach(a=>{box(a,140,70,62,4,'#5a7f95');box(a+4,144,62,54,2,G(a,144,a+70,200,'#dff6ff','#7ab4d0'));L([[a+35,144],[a+35,198]],3,'#5a7f95')});[350,460,570].forEach(a=>{box(a,214,80,10,3,'#8a4a24');[8,66].forEach(d=>R(a+d,224,6,16,'#444'))});
 box(160,120,180,120,8,'#1f6f68');box(178,140,144,56,4,'#cdeeff');box(150,112,200,20,5,'#ffd45c');T('VÉ XE TẾT',250,127,14,'#8c1420');[130,770].forEach(a=>{flag(a,6);box(a-14,232,28,22,4,'#a2391f');for(let i=0;i<14;i++)C(a+(rnd(i+a)-.5)*34,222+(rnd(i*3)-.5)*26,6,'#ffd60a')});
 for(let a=20;a<900;a+=95){box(a,505,55,8,3,'#fff');box(a,296,8,40,2,'#e8c630')}for(let a=250;a<360;a+=26){box(a,560,18,26,4,['#c4101f','#2f6fb0','#2f8a3c','#8a4a24'][(a/26|0)%4]);L([[a+5,560],[a+9,553],[a+13,560]],2,'#333')}T('Về phố',450,680,20,'#fff')}
function villageBg(){R(0,0,900,700,G(0,110,0,700,'#a9d66a','#6fae45'));R(0,0,900,130,G(0,0,0,130,'#8fd0f0','#e8f7ff'));C(810,48,26,'#ffe36e');[[180,30,'#7fa892',190],[520,15,'#5d8f7c',270],[830,50,'#8fb3a0',170]].forEach(([a,b,c,w])=>{g.fillStyle=c;g.beginPath();g.moveTo(a-w,130);g.quadraticCurveTo(a-w/3,b,a,b);g.quadraticCurveTo(a+w/3,b,a+w,130);g.fill()});for(let a=0;a<900;a+=26)C(a,128+rnd(a)*8,17+rnd(a+1)*9,'#3f7d45');
 box(492,152,385,215,10,'#8a6a3a');box(500,160,370,200,6,'#6fa89a');for(let r=0;r<8;r++)for(let c=0;c<24;c++)tuft(510+c*15+r%2*6,182+r*24,rnd(r*30+c)<.4?'#e8c630':'#3f8f2a');
 R(0,470,900,80,G(0,470,0,550,'#d9ab72','#b9854e'));for(let i=0;i<220;i++)E(rnd(i)*900,474+rnd(i+9)*72,2+rnd(i+3)*3,2,'#7a502844');for(let i=0;i<90;i++){tuft(rnd(i+40)*900,470,'#4f8a32');flowers(rnd(i+80)*900,565+rnd(i+90)*130,['#ff7fae','#ffd60a','#fff'][i%3])}
 box(75,258,300,62,4,'#e8d3a8');g.save();g.translate(60,-20);house(0,'#f2d9a0','Quê nhà',0);g.restore();for(let a=60;a<470;a+=22)if(a<190||a>260){box(a,340,5,30,2,'#8a5a2a');R(a,348,22,4,'#b07c42')}
 E(720,610,150,62,'#8a7a50');E(720,610,140,54,G(0,556,0,664,'#8fd8e0','#2f7f95'));[[650,625],[780,590],[760,635]].forEach(([a,b])=>{E(a,b,16,9,'#2f8a5c');C(a+3,b-4,5,'#ff9dbf')});
 box(175,590,70,34,6,'#8a7a6a');E(210,590,35,11,'#c9bba8');E(210,590,27,7,'#1f4f66');R(180,546,6,44,'#6b3f22');R(234,546,6,44,'#6b3f22');roof(182,552,56,20,'#a8432c');
 for(let i=0;i<9;i++){const a=14+i*16,s=rnd(i)*16-8;L([[a,480],[a+s,230+rnd(i+2)*60]],6,i%2?'#5f8f2a':'#79a83a');for(let j=0;j<10;j++)E(a+s+(j%2?13:-13),250+j*17+rnd(i*j)*14,15,3.5,j%3?'#3f7d2c':'#6aa83a',j%2?.5:-.5)}}
station=()=>{const k=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.8);g.drawImage(cached('st'+k,0,0,900,700,k,stationBg),0,0,900,700);person(250,'',1,0,{n:9},last);box(160,192,180,48,5,'#7a4626');T('QUẦY VÉ',250,224,22,'#ffd45c');newBus(540,430,'#e0182d');T('Xe về quê',640,450,18,'#fff');newBus(70,430,'#2a9d55')};
village=t=>{const k=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.8);g.drawImage(cached('vl'+k,0,0,900,700,k,villageBg),0,0,900,700);
 for(let i=0;i<5;i++){const a=(i*210+t*.01)%1000-50;[[0,0,24],[22,-7,20],[42,1,18]].forEach(p=>E(a+p[0],30+i%3*18+p[1],p[2],p[2]*.5,'#fffc'))}
 for(let i=0;i<3;i++){const a=650+i*55+Math.sin(t/900+i*2)*28,b=594+i*11;E(a,b+9,18,3,'#fff5');E(a,b,14,9,'#fff');E(a+11,b-9,6,6,'#fff');P([[a+16,b-10],[a+24,b-8],[a+16,b-6]],'#ffae1a');C(a+13,b-11,1.3,'#111')}
 const q=Math.sin(t/700)*3,H='#5d5d6a';E(455,452,75,9,'#0003');[405,425,480,500].forEach(a=>{box(a,418,12,32,4,'#484852');box(a,443,13,8,2,'#222')});L([[392,400],[378,425],[383+q*2,440]],4,H);E(450,412,65,33,H);E(440,400,42,14,'#70707e');E(522,398+q,25,21,H);E(537,410+q,15,11,'#8a7f86');C(532,410+q,2,'#222');C(544,410+q,2,'#222');E(503,386+q,11,5,H,-.5);C(526,393+q,3.5,'#111');C(527,392+q,1,'#fff');
 [-1,1].forEach(d=>L([[515+d*9,382+q],[515+d*32,366+q],[515+d*28,348+q]],5,'#e8e0cc'));box(425,352,8,30,4,'#2f6fb0');C(429,345,10,'#f6c49c');P([[405,345],[429,325],[453,345]],'#f6dc93');
 person(310,'',1,0,{n:7},t);person(365,'',-1,0,{n:8},t);for(let i=0;i<6;i++){const a=(rnd(i)*900+t*.03)%900,b=250+rnd(i+4)*300+Math.sin(t/300+i)*20,w=2+Math.abs(Math.sin(t/70+i))*5;E(a-w,b,w,4,'#ffd60a');E(a+w,b,w,4,'#ff9dbf')}
 newBus(655,525,'#e0182d');T('Xe lên phố',760,552,17,'#fff')};
bus=newBus;
function bridge(){box(-100,-42,200,42,[50,50,0,0],'#8a6a58');[-58,0,58].forEach(a=>box(a-20,-22,40,22,[20,20,0,0],'#1f3f70'));box(-78,-92,156,50,3,'#a8432c');bricks(-78,-92,156,50);for(let a=-64;a<70;a+=32)box(a-9,-82,18,34,[9,9,0,0],'#3b1408');roof(-92,-88,184,34,'#7a4a3a');box(-30,-108,60,17,3,'#8c0f18');T('CHÙA CẦU',0,-95,11,'#ffd45c')}
function river(t,k){box(20,1218,730,82,16,G(0,1218,0,1300,'#3a6a9a','#1f2f5a'));for(let i=0;i<50;i++){const a=30+(rnd(i)*690+t*.012)%690,b=1228+rnd(i+7)*62;L([[a,b],[a+18,b]],1.5,'#cde9ff55')}
 [0,1].forEach(i=>{const a=90+(t*.02+i*330)%580,b=1270+i*8+Math.sin(t/400+i)*2;P([[a-48,b-14],[a+48,b-14],[a+30,b+4],[a-30,b+4]],'#7a4a26');L([[a-48,b-14],[a-56,b-22]],4,'#7a4a26');L([[a+48,b-14],[a+56,b-22]],4,'#7a4a26');C(a-8,b-30,8,'#f6c49c');P([[a-24,b-32],[a-8,b-46],[a+8,b-32]],'#f6dc93');box(a-16,b-24,16,12,3,'#4a2a5a');E(a+22,b-22,8,10,'#ff9b21')});
 for(let i=0;i<9;i++){const a=40+(i*83+t*.015)%690,b=1232+rnd(i)*50;C(a,b,9,'#ffc83d33');box(a-5,b-5,10,9,2,['#ff6a5a','#ffd45c','#ff8fb3'][i%3]);C(a,b-6,2.5,'#fff3a0')}}
const items2=items;items=(t,k)=>{const a=items2(t,k);a.push({y:1150,x:200,d:()=>g.drawImage(cached('cau',-120,-140,240,145,k,bridge),80,1100,240,145)});a.unshift({y:1290,x:cam+vw/2,d:()=>river(t,k)});for(let i=0;i<12;i++){const X=60+i*60,q=1030+Math.sin(i*.55)*14;a.push({x:X,y:q,d:()=>{if(i<11)L([[X,q-176],[X+60,1030+Math.sin((i+1)*.55)*14-176]],1,'#4a2a1a');lantern(X,q-148,t)}})}return a};
const f0=frame;let boomAt=0;frame=t=>{if(place=='city'&&!room&&!open&&t>boomAt){boomAt=t+2600;const a=cam+rnd(t)*vw,b=Math.max(40,Y-240-rnd(t+1)*60),col=['#ff2e3f','#ffd45c','#7ff5e0','#ff8fd0'][(t/2600|0)%4];for(let i=0;i<36;i++){const q=i*.1745,p=i%2?.12:.08;fx.push({x:a,y:b,vx:Math.cos(q)*p,vy:Math.sin(q)*p-.08,l:900,c:col})}}f0(t)};
let hour=16,act='',actT=0,hold='',bloomT=0,fireT=0,crackT=0,fw=[],fwEnd=0,fwNext=0,prevT=0,ac=null,beat=0;
const isNight=()=>hour>=18||hour<5,now=()=>performance.now();
const advance=h=>{const b=hour;hour=(hour+h)%24;if(hour<b)fwEnd=now()+25000};
const clock=btn('',()=>advance(2));$('hud').after(clock);
function tone(f,d,type='triangle',vol=.08){if(!ac)return;const o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.value=f;a.gain.setValueAtTime(vol,ac.currentTime);a.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(a).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}

const who=(a,b,n,t,d=1,hop=0)=>{g.save();g.translate(0,b-322-hop);person(a,'',d,0,{n},t);g.restore()};
function stage(t){const night=isNight(),on=k=>night&&(!act||act=='all'||act==k);R(0,0,900,700,'#7a5a8a');for(let i=0;i<300;i++)C(rnd(i)*900,300+rnd(i+2)*400,2,'#fff3');
 box(80,90,740,270,10,'#3a0d18');for(let i=0;i<18;i++)box(92+i*40,100,38,210,12,i%2?'#8c0f18':'#b3121f');box(60,300,780,70,8,G(0,300,0,370,'#b5713c','#5a2a12'));for(let a=70;a<830;a+=38)L([[a,302],[a,366]],1,'#0004');
 box(200,56,500,56,10,'#ffd45c');T('ĐÊM VĂN NGHỆ XUÂN',450,95,32,'#8c0f18');for(let i=0;i<20;i++)C(90+i*38,122,6,night&&(t/250+i|0)%2?'#fff3a0':'#c9984a');
 if(night){g.globalAlpha=.18;[150,450,750].forEach((a,i)=>P([[a-8,110],[a+8,110],[a+Math.sin(t/700+i)*160+70,360],[a+Math.sin(t/700+i)*160-70,360]],['#fff3a0','#7ff5e0','#ff8fd0'][i]));g.globalAlpha=1}
 if(on('đàn')){who(190,345,3,t);box(135,322,115,18,8,'#8a4a24');for(let i=0;i<5;i++)L([[142,325+i*3],[243,325+i*3]],.8,'#ffe9a0');[0,1].forEach(i=>C(165+i*45+Math.sin(t/90+i*3)*8,324,5,'#ffe0c8'))}
 if(on('trống')){who(700,335,5,t,-1,Math.abs(Math.sin(t/160))*5);E(650,325,38,32,'#b3121f');E(650,325,28,24,'#f4e4c0');T('福',650,333,22,'#b3121f');const s=Math.sin(t/120)*14;L([[680,296+s],[655,316]],4,'#6b3f22')}
 if(on('hát')){who(450,340,4,t,1,Math.sin(t/300)*3);L([[466,345],[466,296]],3,'#222');C(466,292,7,'#555')}
 if(on('múa'))[330,570].forEach((a,i)=>{const p=t/420+i*3.14;who(a+Math.sin(p)*40,350,i?1:3,t,Math.cos(p)>0?1:-1,Math.abs(Math.sin(t/210))*14)});
 if(night)for(let i=0;i<10;i++){const p=(t/20+i*47)%200;T(i%2?'♪':'♫',150+i*66+Math.sin(p/20)*14,290-p,22,'#ffe28a')}else T('Trời tối (18h) sẽ mở màn',450,230,24,'#fff');
 for(let r=0;r<3;r++)for(let i=0;i<9;i++){const a=130+i*80+r%2*30,b=520+r*60,j=night?Math.sin(t/200+i+r)*3:0;box(a-22,b,44,30,6,'#5a2a12');if(night){C(a,b-8+j,15,'#1c100c');box(a-17,b+4+j,34,22,9,['#2f6fb0','#e4356b','#2f8a3c'][(i+r)%3])}}
 T('⬅ Về phố',70,450,20,'#fff');if(x<=35&&keys.l&&!next)next=back}
const back=()=>{act='';go('city');x=1540;Y=665;face='s'};
const vil=village;village=t=>place=='stage'?stage(t):vil(t);
const pick=k=>()=>{act=k;actT=now()+30000;ac=ac||new AudioContext();ac.resume();close()};
const near5=(a,b,r=55)=>Math.hypot(x-a,Y-b)<r,talkBox=(a,b)=>show(a,b,[['Đóng',close]]);
const spot5=spot;spot=()=>{
 if(place=='stage')return Y<480?['Chọn tiết mục',()=>isNight()?show('Sân khấu','Bạn muốn xem tiết mục nào?',[['Đàn tranh',pick('đàn')],['Trống hội',pick('trống')],['Hát xuân',pick('hát')],['Múa quạt',pick('múa')],['Cả đoàn',()=>{pick('all')()}],['Để sau',close]]):talkBox('Chú bảo vệ','Đoàn đang nghỉ. 18 giờ mới diễn, bạn bấm đồng hồ để tua giờ nhé.')]:['Đi dạo',()=>{}];
 if(place=='city'&&!room&&hold=='bánh'&&near5(dog.x,dog.y))return['Cho chó ăn bánh',()=>{hold='';dog.chase=0;money+=15000;hud();talkBox('Chó vàng','Gâu! Nó ngoan ngoãn vẫy đuôi và tha về cho bạn 15.000đ.')}];
 const r=spot5();if(room||place!='city'||r[0]!='Đi dạo')return r;
 if(near5(480,540))return['Múc nước giếng',()=>{hold='nước';talkBox('Giếng làng','Bạn đang cầm gáo nước. Đem tưới cây đào héo đi!')}];
 if(near5(560,420))return['Tưới cây đào',()=>{if(hold!='nước')return talkBox('Cây đào héo','Cây khát quá. Ra giếng múc nước đã.');hold='';bloomT=now()+60000;money+=10000;hud();talkBox('Cây đào','Đào nở rộ! Bạn được thưởng 10.000đ.')}];
 if(near5(1100,480))return['Lấy củi',()=>{hold='củi';talkBox('Đống củi','Đem củi tới nồi bánh chưng nhé.')}];
 if(near5(1300,480))return['Nấu bánh chưng',()=>{if(hold!='củi')return talkBox('Nồi bánh chưng','Lửa sắp tàn, cần thêm củi.');fireT=now()+20000;hold='bánh';talkBox('Nồi bánh chưng','Lửa bùng lên, bánh chín rồi! Bạn cầm một chiếc, thử cho chó xem.')}];
 if(near5(900,900))return['Đốt pháo',()=>{crackT=now()+4000}];
 return r};
function thing(id,t){const n=now();if(id==0){box(-28,-24,56,24,6,'#8a7a6a');E(0,-24,28,9,'#1f4f66');[-28,22].forEach(a=>R(a,-70,6,48,'#6b3f22'));roof(-26,-66,52,18,'#a8432c')}
 if(id==1){if(n<bloomT)tree(0,'#ff7fae',t);else{box(-24,-25,48,25,8,'#a2391f');[[0,-90],[-22,-64],[20,-72]].forEach(p=>L([[0,-25],p],4,'#6b4a3a'))}}
 if(id==2)for(let i=0;i<9;i++){const a=(i%4)*14-22+(i>3)*5-(i>6)*8,b=-8-(i>3)*11-(i>6)*11;box(a-14,b-5,30,10,5,'#8a5a2a');C(a+14,b,4,'#e0b878')}
 if(id==3){const hot=n<fireT;for(let i=-2;i<3;i++){const h=(hot?26:8)+Math.sin(t/70+i)*5;P([[i*10-6,0],[i*10,-h],[i*10+6,0]],i%2?'#ffc41f':'#ff5a1a')}box(-26,-58,52,46,12,'#444');E(0,-58,28,7,'#666');for(let i=0;i<8;i++){const p=(t/30+i*13)%60;C(Math.sin(p/9+i)*12,-64-p,3+p/12,'#ffffff44')}}
 if(id==4){const lit=crackT>n,len=lit?(crackT-n)/4000:1;L([[-30,0],[-30,-130],[6,-130]],6,'#6b3f22');for(let i=0;i<14*len;i++){const d=i%2?7:-7;box(d-4,-124+i*8,9,16,3,'#e0182d');R(d-4,-119+i*8,9,3,'#ffd45c')}
  if(lit){const b=-124+14*len*8;for(let i=0;i<14;i++)L([[0,b],[Math.random()*70-35,b+Math.random()*60-30]],2,['#fff','#ffd45c','#ff7a00'][i%3]);T('ĐÙNG! ĐOÀNG!',20,-145,18,'#fff')}}}
const OBJ=[[480,540],[560,420],[1100,480],[1300,480],[900,900]],items5=items;items=(t,k)=>{const a=items5(t,k);OBJ.forEach(([px,py],i)=>a.push({x:px,y:py,d:()=>{g.save();g.translate(px,py);thing(i,t);g.restore()}}));return a.sort((p,q)=>(p.y==1290?-1:p.y)-(q.y==1290?-1:q.y))};
function sky(t){const c=main,W=cv.width,H=cv.height,u=W/800,n=now();g=main;c.setTransform(1,0,0,1,0,0);
 const a=room?0:hour>=19||hour<5?.55:hour>=18?(hour-18)*.55:hour<6?(6-hour)*.55:0;if(a){R(0,0,W,H,`rgba(8,14,56,${a})`);if(place=='city'){c.globalCompositeOperation='lighter';const q=c.createRadialGradient(W/2,H*.5,0,W/2,H*.5,220*u);q.addColorStop(0,`rgba(255,190,90,${a*.4})`);q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over'}}
 if(n<fwEnd&&n>fwNext&&!room){fwNext=n+320;fw.push({x:W*(.1+Math.random()*.8),y:H,vx:0,vy:-H*(.0009+Math.random()*.0004),l:700,rocket:1,h:Math.random()*360,k:Math.random()*4|0})}
 const dt=Math.min(34,t-prevT||16);c.globalCompositeOperation='lighter';c.lineCap='round';
 const born=[];fw=fw.filter(p=>{p.l-=dt;const ox=p.x,oy=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.rocket){p.vx*=.975;p.vy=p.vy*.975+H*.0000028*(p.k==3?2:1)*dt/16}
  L([[ox-p.vx*40,oy-p.vy*40],[p.x,p.y]],(p.rocket?3:2.4)*u,`hsla(${p.h},100%,${p.rocket?85:65}%,${Math.min(1,p.l/600)})`);
  if(p.rocket&&p.l<=0){for(let i=0;i<80;i++){const q=i/80*6.283,sp=(p.k==1?1:.4+Math.random()*.6)*u*.28;let vx=Math.cos(q)*sp,vy=Math.sin(q)*sp;if(p.k==2){vx=u*.017*16*Math.sin(q)**3;vy=-u*.017*(13*Math.cos(q)-5*Math.cos(2*q)-2*Math.cos(3*q)-Math.cos(4*q))}born.push({x:p.x,y:p.y,vx,vy,l:p.k==3?2000:1300,h:p.k==3?45:p.h+(i%2)*40,k:p.k})}return false}return p.l>0}).concat(born);
 c.globalCompositeOperation='source-over';if(n<fwEnd&&!room)T('Chúc Mừng Năm Mới',W/2,H*.16,Math.min(64*u,W*.085),'#ffe28a','Dancing Script')}
const f5=frame;frame=t=>{const dt=Math.min(100,t-prevT||16);if(!open)advance(dt/10000);f5(t);sky(t);prevT=t;
 const s5=`${String(hour|0).padStart(2,'0')}:${String(hour%1*6|0)}0 ${isNight()?'Tối':'Ngày'} (tua 2h)`+(hold?' | Cầm '+hold:'');if(clock.textContent!=s5)clock.textContent=s5};
// bài hát tự sáng tác: mỗi âm tiết một nốt
const SONG=[['Mai vàng nở trước hiên nhà',[7,9,12,9,7,4]],['Đào hồng đón gió xuân qua ngõ này',[4,7,9,7,4,2,4,2]],['Bánh chưng xanh, bếp lửa đầy',[0,2,4,7,4,7]],['Cả nhà sum họp, sum vầy bên nhau',[9,7,4,2,4,2,0,0]],['Trống lân rộn rã đầu làng',[7,12,14,12,9,12]],['Em thơ áo mới xênh xang tiếng cười',[14,12,9,7,9,12,9,7]],['Chúc cho năm mới vui tươi',[4,7,9,12,9,7]],['Bình an gõ cửa mọi người gần xa',[9,7,4,7,2,4,2,0]]];
let li=0,ni=0,due=0,muted=false;
const unlock=()=>{ac=ac||new AudioContext();if(ac.state!='running')ac.resume()};addEventListener('pointerdown',unlock);addEventListener('keydown',unlock);
const mute=btn('Nhạc: bật',()=>{muted=!muted;mute.textContent='Nhạc: '+(muted?'tắt':'bật')});clock.after(mute);
setInterval(()=>{mute.style.display=place=='stage'?'':'none';if(now()>actT)act='';if(place!='stage'){li=ni=due=0;return}if(!ac||muted||ac.state!='running'||now()<due)return;
 const notes=SONG[li][1],f=262*2**(notes[ni]/12),last=ni==notes.length-1,d=last?.85:.42;
 tone(f,d+.25,act=='đàn'?'sawtooth':'triangle',act=='đàn'?.05:.11);tone(f*2,d*.6,'sine',.025);
 if(ni%2==0){tone(f/4,.4,'sine',.14);tone(95,.18,'sine',.22)}if(act=='trống'||act=='all'){tone(150,.12,'sine',.25);if(ni%2)tone(1100,.03,'square',.02)}
 due=now()+d*1000;if(++ni>=notes.length){ni=0;li=(li+1)%SONG.length;if(!li)due+=1200}},60);
const sky0=sky;sky=t=>{sky0(t);if(place!='stage')return;const c=main,W=cv.width,H=cv.height,words=SONG[li][0].split(' ');g=main;c.setTransform(1,0,0,1,0,0);
 const z=Math.min(W/19,H/22),y=document.body.classList.contains('touch')?z*3.2:H-z*1.2;box(W*.02,y-z*2.1,W*.96,z*2.9,z/2,'#000a');T('Xuân sum vầy'+(muted?' (đang tắt nhạc)':''),W/2,y-z*1.1,z*.6,'#ffd45c');
 c.font=`700 ${z*.85}px 'Be Vietnam Pro',sans-serif`;c.textAlign='left';let a=(W-c.measureText(words.join(' ')).width)/2;words.forEach((w,i)=>{c.fillStyle=i<ni?'#ff8fb3':'#fff';c.fillText(w,a,y);a+=c.measureText(w+' ').width})};
const coarse=matchMedia('(pointer: coarse)');document.body.classList.toggle('touch',coarse.matches);
addEventListener('pointerdown',e=>{if(e.pointerType=='touch')document.body.classList.add('touch')},true);
const joy=el('div',''),knob=el('div','');joy.id='joy';knob.id='knob';joy.setAttribute('aria-label','Cần di chuyển');joy.append(knob);document.querySelector('nav').prepend(joy);
let jid=null;
const steer=e=>{const r=joy.getBoundingClientRect();let dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;if(turned)[dx,dy]=[dy,-dx];const d=Math.hypot(dx,dy),m=Math.min(1,40/(d||1));knob.style.transform=`translate(${dx*m}px,${dy*m}px)`;
 const far=d>12,ux=dx/(d||1),uy=dy/(d||1);keys.l=far&&ux<-.38?1:0;keys.r=far&&ux>.38?1:0;keys.u=far&&uy<-.38?1:0;keys.d=far&&uy>.38?1:0};
const release=()=>{jid=null;knob.style.transform='';keys.l=keys.r=keys.u=keys.d=0};
joy.onpointerdown=e=>{e.preventDefault();jid=e.pointerId;joy.setPointerCapture(jid);steer(e)};
joy.onpointermove=e=>{if(e.pointerId==jid)steer(e)};joy.onpointerup=joy.onpointercancel=joy.onlostpointercapture=release;joy.oncontextmenu=$('t').oncontextmenu=e=>e.preventDefault();
addEventListener('blur',release);
setInterval(()=>{if(open&&jid!=null)release();document.body.classList.toggle('busy',open);$('t').classList.toggle('idle',$('t').textContent=='Đi dạo')},100);
CAST.push(['#c4101f','#24130f','bun',0,0,'#222']);
station=()=>{const k=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.8),t=last;g.drawImage(cached('st'+k,0,0,900,700,k,stationBg),0,0,900,700);
 box(150,104,200,166,8,'#1f6f68');box(164,126,172,96,4,G(0,126,0,222,'#ffe9b8','#d9a868'));
 [180,296].forEach(a=>{box(a,138,26,34,3,'#fff7e0');for(let j=0;j<3;j++)R(a+4,144+j*9,18,4,['#c4101f','#2f6fb0','#2f8a3c'][j])});
 g.save();g.beginPath();g.rect(164,122,172,100);g.clip();g.translate(250,268+Math.sin(t/600));g.scale(1.15,1.15);g.translate(-250,-322);person(250,'',1,0,{n:10},t);
 box(262,263,22,13,2,'#fff7e0');T('VÉ',273,273,9,'#c4101f');g.restore();
 L([[164,126],[164,222]],5,'#c9984a');L([[336,126],[336,222]],5,'#c9984a');L([[176,200],[196,136]],4,'#fff6');
 box(144,218,212,14,5,'#d9a066');box(152,232,196,44,4,G(0,232,0,276,'#8a4a24','#5a2a12'));box(232,218,36,6,3,'#3b1408');T('QUẦY VÉ',250,262,21,'#ffd45c');
 for(let j=0;j<8;j++)P([[140+j*27.5,96],[167.5+j*27.5,96],[167.5+j*27.5,120],[154+j*27.5,130],[140+j*27.5,120]],j%2?'#fff3d0':'#c4101f');box(172,70,156,26,8,'#ffd45c');T('VÉ XE TẾT',250,89,16,'#8c1420');
 newBus(540,430,'#e0182d');T('Xe về quê',640,450,18,'#fff');newBus(70,430,'#2a9d55')};
const PIT=[430,628],COCKS=[{n:'Gà Điều',b:'#c4471a',t:'#1f5a3a'},{n:'Gà Ô',b:'#2b2b38',t:'#2456b8'}];
function rooster(a,b,d,col,t,hop,peck){g.save();g.translate(a,b);E(0,0,24,5,'#0004');g.translate(0,-hop);g.scale(d,1);
 [-7,7].forEach(q=>{L([[q,-18],[q+(hop?5:0),-2]],3,'#e8a020');L([[q+(hop?5:0),-2],[q+10,0]],3,'#e8a020')});
 for(let i=0;i<5;i++){g.strokeStyle=i%2?col.t:'#111';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-16,-28);g.quadraticCurveTo(-42-i*3,-58+i*9,-44-i*2,-22+i*4+Math.sin(t/150+i)*3);g.stroke()}
 oval(0,-28,23,16,col.b);oval(-3,-28-(hop?Math.abs(Math.sin(t/45))*10:0),13,9,col.t);
 const x1=19+peck,y1=-48+peck*.8;L([[13,-32],[x1,y1]],13,col.b);oval(x1,y1,10,10,col.b);[-5,1,7].forEach(q=>C(x1+q-2,y1-10,4,'#e0182d'));C(x1+7,y1+9,4,'#e0182d');P([[x1+8,y1-3],[x1+20,y1+1],[x1+8,y1+4]],'#ffc41f');C(x1+3,y1-2,2.4,'#fff');C(x1+4,y1-2,1.3,'#000');g.restore()}
const pit=el('div','position:fixed;inset:0;z-index:13;background:#3a1c0e;overflow:auto;display:none;text-align:center;padding:calc(10px + env(safe-area-inset-top,0px)) 8px 16px');document.body.append(pit);
const pc=el('canvas','position:static;display:block;margin:6px auto;width:min(100%,560px);height:auto;border:3px solid #ffc83d;border-radius:12px');pc.width=560;pc.height=320;
const info9=el('div','min-height:44px;line-height:1.5'),ctr=el('div','');pit.append(el('b','','Sới chọi gà ngày Tết'),el('div','font-size:12px;opacity:.8','Chỉ cược bằng tiền ảo trong game'),pc,info9,ctr);
let pick9=0,bet=5000,fight=null,raf=0,feathers=[];
function ui(){ctr.innerHTML='';const busy=fight&&!fight.done;if(busy)return;const a=el('div',''),b=el('div','');
 COCKS.forEach((c,i)=>{const q=btn((pick9==i?'✓ ':'')+c.n,()=>{pick9=i;ui()});q.style.opacity=pick9==i?1:.55;a.append(q)});
 [5,10,20,50].forEach(v=>{const q=btn(v+'.000đ',()=>{bet=v*1000;ui()},money<v*1000);if(bet==v*1000)q.style.outline='3px solid #fff';b.append(q)});
 const go9=btn('Đặt cược và thả gà',()=>{if(money<bet)return;money-=bet;hud();save();fight={t:0,hp:[100,100],next:600,atk:0,done:false,win:-1,end:0};feathers=[];ui()},money<bet);
 ctr.append(a,b,go9,btn('Rời sới',leave));info9.textContent=fight?info9.textContent:`Bạn có ${money.toLocaleString('vi-VN')}đ. Chọn gà và mức cược, thắng được gấp đôi.`}
function loop(t){const dt=Math.min(34,t-(loop.p||t));loop.p=t;const old=g;g=pc.getContext('2d');g.setTransform(1,0,0,1,0,0);
 R(0,0,560,320,'#9fd8f0');R(0,100,560,220,'#c99a62');for(let i=0;i<22;i++){const a=14+i*26,j=fight&&!fight.done?Math.abs(Math.sin(t/160+i))*8:0;box(a-13,96-j,26,30,9,['#2f6fb0','#e4356b','#2f8a3c','#b8621b'][i%4]);C(a,88-j,11,'#f6c49c');g.fillStyle='#24130f';g.beginPath();g.arc(a,86-j,11,3.14,6.28);g.fill();if(i%5==0)P([[a-18,82-j],[a,66-j],[a+18,82-j]],'#f6dc93')}
 E(280,235,250,75,'#a87a45');E(280,230,235,66,'#d9b47a');for(let a=30;a<540;a+=34){const y=235+75*Math.sqrt(Math.max(0,1-((a-280)/250)**2));box(a-4,y-22,8,26,3,'#8a6a2a')}
 const f=fight;let pos=[[190,250],[370,250]],hop=[0,0],peck=[0,0],dirs=[1,-1];
 if(f){f.t+=dt;if(!f.done){if(f.t>f.next){f.atk=Math.random()<.5?0:1;f.next=f.t+650;f.hp[1-f.atk]-=12+Math.random()*14;for(let i=0;i<12;i++)feathers.push({x:f.atk?220:340,y:200,vx:(Math.random()-.5)*.25,vy:-Math.random()*.2,l:900,c:COCKS[1-f.atk].b});tone(f.atk?500:640,.12,'square',.03)
    if(f.hp[1-f.atk]<=0){f.hp[1-f.atk]=0;f.done=true;f.win=f.atk;f.end=f.t;const ok=pick9==f.win;if(ok){money+=bet*2;hud();save()}info9.textContent=`${COCKS[f.win].n} thắng! `+(ok?`Bạn nhận ${(bet*2).toLocaleString('vi-VN')}đ.`:`Bạn mất ${bet.toLocaleString('vi-VN')}đ.`);ui()}else info9.textContent=COCKS[f.atk].n+' tung đòn!'}
   const k=1-Math.max(0,f.next-f.t)/650,j=Math.sin(k*Math.PI);pos[f.atk][0]+=(f.atk?-1:1)*j*105;hop[f.atk]=j*55;peck[f.atk]=j*12;hop[1-f.atk]=Math.max(0,Math.sin(k*9))*10}
  else{const l=1-f.win,q=(f.t-f.end)/1000;pos[l][0]+=(l?1:-1)*Math.min(q*190,150);dirs[l]*=-1;hop[l]=Math.abs(Math.sin(q*9))*9;hop[f.win]=Math.abs(Math.sin(q*5))*34}}
 pos.forEach((p,i)=>rooster(p[0],p[1],dirs[i],COCKS[i],t,hop[i],peck[i]));
 feathers=feathers.filter(p=>(p.l-=dt)>0);feathers.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*.0004;E(p.x,p.y,6,2,p.c,p.l/90)});
 COCKS.forEach((c,i)=>{const a=i?340:30;T(c.n+(pick9==i?' (bạn chọn)':''),a+95,22,15,'#3a1710');box(a,30,190,13,6,'#0004');if(f&&f.hp[i]>0)box(a,30,190*f.hp[i]/100,13,6,i?'#2456b8':'#d0142a');else if(!f)box(a,30,190,13,6,i?'#2456b8':'#d0142a')});
 g=old;raf=requestAnimationFrame(loop)}
function enterPit(){open=true;keys.l=keys.r=keys.u=keys.d=0;fight=null;pit.style.display='block';loop.p=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);ui()}
function leave(){if(fight&&!fight.done)return;cancelAnimationFrame(raf);pit.style.display='none';open=false}
addEventListener('keydown',e=>{if(pit.style.display!='none'){e.stopPropagation();if(e.key=='Escape')leave()}},true);
const v9=village;village=t=>{v9(t);if(place!='village')return;const[a,b]=PIT;E(a,b,100,44,'#8a6a3a');E(a,b,90,37,'#d9b47a');for(let i=0;i<18;i++){const q=i*.349;box(a+Math.cos(q)*96-4,b+Math.sin(q)*41-18,8,22,3,'#7a5a22')}
 g.save();g.translate(a-38,b+8);g.scale(.8,.8);rooster(0,0,1,COCKS[0],t,Math.max(0,Math.sin(t/300))*10,0);g.restore();g.save();g.translate(a+38,b+8);g.scale(.8,.8);rooster(0,0,-1,COCKS[1],t,Math.max(0,-Math.sin(t/300))*10,0);g.restore();
 box(a-62,b-92,124,28,8,'#c4101f');T('SỚI CHỌI GÀ',a,b-72,15,'#ffd45c');L([[a-50,b-64],[a-50,b-30]],4,'#6b3f22');L([[a+50,b-64],[a+50,b-30]],4,'#6b3f22')};
const spot9=spot;spot=()=>place=='village'&&Math.hypot(x-PIT[0],Y-PIT[1])<115?['Vào sới gà',enterPit]:spot9();
function boySVG(f,face){const O='#140c0c',w=f<0?0:Math.sin(f*Math.PI/4),B='#2456b8',S='#ffeadb',H='#24130f';
const p=(d,c)=>`<path d="${d}" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`,c=(x,y,r,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${k}" stroke="${O}" stroke-width="4"/>`,dot=(x,y,rx,ry,k)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${k}"/>`,line=(d,k=O,n=3.6)=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="${n}" stroke-linecap="round"/>`;
const leg=(x,up)=>p(`M${x-6} -30h12v${24-up}h-12Z`,'#fff')+p(`M${x-10} ${-up}q0-10 10-10t10 10Z`,'#1a1a24');
let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -175 140 180" width="560" height="720">`+dot(0,0,32,5,'#0003');
s+='<g transform="scale(1 1.3)">'+leg(-10,Math.max(0,w)*8)+leg(10,Math.max(0,-w)*8);
s+=p('M-19 -64h38l8 46q-27 9-54 0Z',B)+line('M-24 -23q24 8 48 0','#ffd45c',2.5);
if(face!='u')s+=line('M0 -60Q13 -52 11 -42L11 -20','#ffd45c',2.5)+[-52,-42].map(y=>dot(11,y,2.6,2.6,'#ffd45c')).join('')+dot(-9,-36,6,5,'#ffd45c88');
s+=p(`M-18 -60q-18 ${6+w*5}-16 24l11 1q0-10 7-14Z`,B)+c(-28,-34,5,S)+p('M17 -60q16 4 22 14l-8 8q-6-8-15-9Z',B)+c(36,-42,5,S);
if(face!='u')s+=p('M30 -60h17v22h-17Z','#d0142a')+dot(38.5,-49,4,4,'#ffd45c');
s+='</g><g transform="translate(0 -83) scale(.7) translate(0 62)">'+c(-40,-98,8,S)+c(40,-98,8,S)+c(0,-101,42,face=='u'?H:S);
if(face!='u'){const side=face=='s';s+=p('M-42 -101Q-46 -146 0 -144Q46 -146 42 -101Q34 -122 22 -124Q0 -112 -26 -124Q-36 -118 -42 -101Z',H);
 if(side)s+=p('M-42 -101Q-40 -68 -14 -64Q-24 -86 -16 -120Z',H)+c(-22,-96,8,S)+dot(20,-101,5.5,7,O)+dot(22,-104,2,2.5,'#fff')+line('M13 -114q8-4 16 0')+dot(24,-86,7,4,'#ff8d9a')+line('M26 -80q6 6 12 0');
 else s+=[-16,16].map(x=>dot(x,-99,5.5,7,O)+dot(x+2,-102,2,2.5,'#fff')+line(`M${x-8} -113q8-4 16 0`)+dot(x*1.55,-85,7,4,'#ff8d9a')).join('')+p('M-9 -83q9 13 18 0Z','#d9505a')}
s+=p('M-44 -122Q-42 -164 0 -163Q42 -164 44 -122Q0 -142 -44 -122Z','#16306e')+line('M-39 -132Q0 -156 39 -132','#ffd45c',3)+line('M-34 -143Q0 -164 34 -143','#ffd45c88',2)+dot(-16,-150,10,5,'#fff5');
return s+'</g></svg>'}
let gender='nu',pname='';
try{const d=JSON.parse(localStorage.getItem('tet-me'));if(d){gender=d.gender;pname=d.name}}catch(e){}
const login=el('div','position:fixed;inset:0;z-index:20;overflow:auto;background:linear-gradient(#8c0f18,#4a0a12);display:flex;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px))');
login.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter'&&e.target.tagName=='INPUT')enter()};
const card=el('div','margin:auto;width:min(100%,420px);background:#fffaf0;color:#3a1710;border:4px solid #ffc83d;border-radius:18px;padding:16px;text-align:center');login.append(card);
card.append(el('div','font-weight:700;font-size:14px;letter-spacing:1px;color:#8c1420;margin-bottom:4px','Create by TranNgocDat'));
card.append(el('div',"font:700 34px 'Dancing Script',cursive;color:#b3121f",'Du xuân Việt Nam'),el('div','margin:4px 0 10px','Chọn nhân vật của bạn'));
const row=el('div','display:flex;gap:10px;justify-content:center'),picks={};card.append(row);
const mark=()=>Object.entries(picks).forEach(([k,b])=>{b.style.borderColor=k==gender?'#d0142a':'#e8d3a8';b.style.background=k==gender?'#ffe9b0':'#fff';b.setAttribute('aria-pressed',k==gender)});
[['nu','Bé gái',heroSVG],['nam','Bé trai',boySVG]].forEach(([k,label,draw])=>{const b=btn('',()=>{gender=k;mark()});b.style.cssText='flex:1;max-width:170px;border:4px solid;padding:6px;margin:0';b.innerHTML=`<div style="width:min(100%,22vh);margin:auto">${draw(-1,'d').replace('width="560" height="720"','width="100%"')}</div>${label}`;picks[k]=b;row.append(b)});
const input=el('input',"display:block;width:100%;margin:12px 0 8px;padding:11px;font:700 16px 'Be Vietnam Pro',sans-serif;text-align:center;border:2px solid #c9984a;border-radius:10px;user-select:text;-webkit-user-select:text");input.maxLength=14;input.placeholder='Đặt tên cho nhân vật';input.setAttribute('aria-label','Tên nhân vật');input.value=pname;card.append(input);
const preload=()=>{for(const k in sprites)delete sprites[k];for(let f=-1;f<8;f++)['d','u','s'].forEach(face=>sprite('#d0142a',{me:1,face},f,0))};
function enter(){pname=input.value.trim()||'Bạn';try{localStorage.setItem('tet-me',JSON.stringify({name:pname,gender}))}catch(e){}
 preload();input.blur();login.style.display='none';who2.textContent=pname;N[1].q=N[1].q.replace(/^(Anh chị|Anh|Chị) ơi/,(gender=='nam'?'Anh':'Chị')+' ơi');
 const title=dlg.querySelector('b');if(first&&!dlg.hidden&&title)title.textContent=`Chào ${pname}, Tết đến rồi!`;else open=!dlg.hidden||panel.style.display=='block'||arc.style.display=='block';first=false}
let first=true;const go2=btn('Vào chơi',enter);go2.style.cssText+='width:100%;font-size:18px;background:#d0142a;color:#fff';card.append(go2);
const who2=btn(pname||'Nhân vật',()=>{if(next||open)return;open=true;keys.l=keys.r=keys.u=keys.d=0;input.value=pname=='Bạn'?'':pname;login.style.display='flex'});who2.setAttribute('aria-label','Đổi nhân vật');$('hud').before(who2);
mark();document.body.append(login);open=true;
const bgc=el('canvas','position:fixed;inset:0;width:100%;height:100%');login.prepend(bgc);card.style.cssText+='position:relative;z-index:1;background:#fffaf0f0;box-shadow:0 12px 40px #0009';
function loginScene(i,t,w,h){const sky=[['#0b1140','#3a2a6e','#8a3a6a'],['#ff9e9a','#ffd1a8','#fff0d0'],['#3d2a66','#c0587a','#ffb26a']][i];R(0,0,w,h,G(0,0,0,h,...sky));
 const at=(px,py,sc,fn)=>{g.save();g.translate(px,py);g.scale(sc,sc);fn();g.restore()},hill=(y,c,n)=>{const p=[[0,h]];for(let a=0;a<=w+90;a+=90)p.push([a,y-rnd(a+n)*70]);p.push([w+90,h]);P(p,c)};
 if(i==0){for(let k=0;k<80;k++)C(rnd(k)*w,rnd(k+9)*h*.6,1+Math.sin(t/300+k),'#fff');C(w*.84,h*.14,34,'#fdf3c4');
  for(let k=0;k<6;k++){const q=(t+k*430)/2200,p=q%1,n=Math.floor(q)*7+k,px=(.08+rnd(n)*.84)*w,py=(.08+rnd(n+3)*.35)*h,col=['255,80,90','255,212,92','127,245,224','255,143,208'][n%4];for(let j=0;j<40;j++){const a=j*.157,r=(1-(1-p)**3)*(j%2?110:75);C(px+Math.cos(a)*r,py+Math.sin(a)*r+p*p*40,3.2*(1-p)+.3,`rgba(${col},${1-p})`)}}
  for(let a=0,k=0;a<w;a+=62,k++){const bh=80+rnd(k)*110;box(a,h-bh-60,58,bh,4,'#17173f');for(let j=0;j<8;j++)if(rnd(k*9+j)>.45)box(a+8+j%2*24,h-bh-48+(j>>1)*22,14,12,2,'#ffd45c')}
  at(w*.8,h-60,1,()=>{box(-100,-90,200,90,4,'#fbeac2');roof(-85,-85,170,30,'#c4553a');box(-30,-165,60,80,3,'#fbeac2');roof(-30,-160,60,26,'#c4553a');C(0,-135,17,'#fff');L([[0,-146],[0,-135],[9,-131]],2,'#222')});R(0,h-60,w,60,'#3a1f2a')}
 if(i==1){C(w*.16,h*.16,46,'#ffe36e');hill(h-190,'#b98aa8',1);hill(h-140,'#7fa892',7);R(0,h-110,w,110,G(0,h-110,0,h,'#6fc0bc','#2f7f95'));for(let k=0;k<40;k++){const a=(rnd(k)*w+t*.012)%w,b=h-100+rnd(k+5)*92;L([[a,b],[a+22,b]],1.5,'#fff7')}
  at(w*.78,h-72,1.2,()=>{E(0,6,85,13,'#4a7a4a');box(-45,-52,90,56,3,'#c9bda0');box(-28,-90,56,40,3,'#b9ad8e');roof(-40,-50,80,14,'#7d6e55');roof(-26,-88,52,20,'#7d6e55');[-22,0,22].forEach(a=>box(a-7,-32,14,30,[7,7,0,0],'#4a3f30'))});
  for(let k=0;k<3;k++){const a=(t*.04+k*340)%(w+200)-100,b=h*.2+k*46+Math.sin(t/500+k)*10,f=Math.sin(t/130+k)*9;L([[a-14,b-f],[a,b],[a+14,b-f]],3,'#5a2a3a')}}
 if(i==2){C(w*.82,h*.15,30,'#fff1d0');hill(h-170,'#6a3a6a',3);['An','Khang','Phúc','Lộc','Thọ','An','Khang','Phúc'].forEach((n,k)=>{if(k*170<w+40)at(k*170-10,h-90-320*.8,.8,()=>house(0,k%2?'#ffc53d':'#f2a93a',n,t))});R(0,h-90,w,90,G(0,h-90,0,h,'#3a4a8a','#171f45'));
  for(let k=0;k<16;k++){const a=(rnd(k)*w+t*.018)%w,b=h-70+rnd(k+2)*58;C(a,b,13,'#ffc83d33');box(a-7,b-5,14,11,3,['#ff6a5a','#ffd45c','#ff8fb3'][k%3])}}
 for(const top of[18,62]){const n=Math.ceil(w/74);for(let k=0;k<n;k++){const a=k*74+(top>20?40:10),b=top+Math.sin(k*.9)*10+(i==2?14:0);if(top<20||i==2){L([[a-74,top-18],[a,b-14]],1,'#3a1a1a');lantern(a,b+8,t)}}}
 [26,w-26].forEach(a=>at(a,40,1.8,()=>crackers(0,0,t)));
 at(Math.min(90,w*.14),h-8-322*1.1,1.1,()=>tree(0,i==1?'#ff7fae':'#ffd60a',t));at(w-Math.min(90,w*.14),h-8-322*1.1,1.1,()=>tree(0,'#ff7fae',t));
 at(w*.24,h-10-322*.9,.9,()=>lion(0,t,Math.abs(Math.sin(t/300))*22));
 for(let k=0;k<50;k++){const a=(rnd(k)*w+t*.03+Math.sin(t/700+k)*30)%w,b=(rnd(k+50)*h+t*(.03+rnd(k+9)*.03))%h;E(a,b,5.5,3,i==1||k%2?'#ff9dbf':'#ffd60a',t/400+k)}
 T(['Đêm giao thừa','Xuân Hà Nội','Phố Hội lung linh'][i],w-150,h-24,30,'#fff','Dancing Script')}
function bgLoop(t){requestAnimationFrame(bgLoop);if(login.style.display=='none')return;const q=Math.min(devicePixelRatio||1,1.5),cw=bgc.clientWidth,ch=bgc.clientHeight,W=Math.round(cw*q),H=Math.round(ch*q);if(bgc.width!=W||bgc.height!=H){bgc.width=W;bgc.height=H}
 const old=g;g=bgc.getContext('2d');const u=Math.max(.6,Math.min(1.3,Math.min(cw,ch)/650));g.setTransform(q*u,0,0,q*u,0,0);const n=Math.floor(t/7000)%3,f=(t%7000-6000)/1000;loginScene(n,t,cw/u,ch/u);if(f>0){g.globalAlpha=f;loginScene((n+1)%3,t,cw/u,ch/u);g.globalAlpha=1}g=old}
requestAnimationFrame(bgLoop);
const INFO=`<h3>Giới thiệu</h3><p><b>Du xuân Việt Nam</b> là trò chơi dạo Tết qua Hà Nội, Huế, Hội An, Sài Gòn và một làng quê, với bánh chưng, lì xì, đào mai, múa lân và pháo hoa.</p>
<p>Dự án do <b>TranNgocDat</b> tạo, <b>chỉ nhằm mục đích giải trí</b>. Tiền, vé xe và cá cược trong game đều là ảo, không đổi được thành tiền thật. Game không khuyến khích cờ bạc; ngoài đời, cá cược đá gà ăn tiền là trái luật.</p>`;
const HOW=[['Điều khiển',['Máy tính: phím mũi tên hoặc WASD để đi, phím E (hoặc nhấp nút góc phải) để tương tác.','Điện thoại: game tự xoay ngang. Kéo cần tròn bên trái để đi, bấm nút tròn bên phải để tương tác.']],
['Kiếm lì xì',['Trò chuyện với người có dấu “!” và trả lời đúng.','Đứng trước cửa 5 ngôi nhà để vào: thắp hương, ăn bánh chưng, chúc Tết.','Nhà Lộc và nhà An có máy game: rắn săn mồi, xếp gạch, lật hình.']],
['Nhà và cửa hàng',['Bấm nút ở thanh trên để mua đồ, sơn tường và kéo thả bày trí.']],
['Khám phá',['Đi thẳng lên phía bắc để tới Bến xe Miền Đông, mua vé rồi lên xe đỏ về quê.','Ở quê: chúc ông bà, vỗ về trâu, vào sới chọi gà, ngồi chiếu đánh Tiến Lên (thua mất 5.000đ, thắng ăn 15.000đ tiền ảo).','Đi hết đường ngang sang phải để tới khu văn nghệ. Sau 18h chọn tiết mục để xem.','Bấm đồng hồ để tua 2 giờ. Đúng 12 giờ đêm có pháo hoa, nhớ đứng ngoài trời.']],
['Trò vui',['Hội An: hái trộm xoài lúc chó ngủ, chọc chó thì nhớ chạy.','Hà Nội: múc nước giếng rồi tưới cây đào héo.','Huế: lấy củi nấu bánh chưng, rồi đem bánh cho chó. Gà thấy người là chạy.','Sài Gòn: đốt dây pháo.']]];
const help=el('div','position:fixed;inset:0;z-index:30;background:#000a;display:none;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px))');
const sheet=el('div','max-width:560px;height:100%;margin:auto;display:flex;flex-direction:column;background:#fffaf0;color:#3a1710;border:4px solid #ffc83d;border-radius:16px;overflow:hidden');
const body9=el('div','flex:1;overflow:auto;padding:4px 18px 12px;line-height:1.55;user-select:text;-webkit-user-select:text',INFO+'<h3>Cách chơi</h3>'+HOW.map(([h,l])=>`<b>${h}</b><ul style="margin:4px 0 12px;padding-left:20px">${l.map(i=>`<li>${i}</li>`).join('')}</ul>`).join(''));
let wasOpen=false;const hideHelp=()=>{help.style.display='none';open=wasOpen};
const showHelp=()=>{if(next)return;wasOpen=open;open=true;keys.l=keys.r=keys.u=keys.d=0;help.style.display='block';body9.scrollTop=0};
const shut=btn('Đã hiểu',hideHelp);shut.style.cssText+='margin:10px';sheet.append(body9,shut);help.append(sheet);document.body.append(help);
addEventListener('keydown',e=>{if(help.style.display!='none'){e.stopPropagation();if(e.key=='Escape')hideHelp()}},true);
const onLogin=btn('Hướng dẫn và giới thiệu',showHelp);onLogin.style.cssText+='width:100%;margin:8px 0 0;background:#fff;border:2px solid #c9984a';card.append(onLogin);
who2.before(btn('Hướng dẫn',showHelp));
const isPhone=matchMedia('(pointer: coarse)').matches&&Math.min(screen.width,screen.height)<600;
let turned=false,typing=false;
card.id='card9';pc.id='cock';document.body.classList.toggle('phone',isPhone);
document.head.append(el('style','',`.phone #card9{width:min(100%,660px)!important;display:grid;grid-template-columns:1.1fr 1fr;column-gap:14px;align-content:center;padding:10px 14px!important}.phone #card9>*{grid-column:2}.phone #card9>:nth-child(4){grid-column:1;grid-row:1/span 6;align-items:center}.phone #card9 button>div{width:100%!important}.phone #card9 svg{max-height:calc(var(--lh)*.5)}.phone #card9 input{margin:5px 0!important;padding:7px!important}.phone #card9 button{padding-top:6px;padding-bottom:6px}.phone #cock{width:min(100%,calc(var(--lh)*.95))!important}.phone canvas.mg{max-height:calc(var(--lh)*.52)!important}
.phone.typing #card9{display:block}
body.turned{position:fixed;left:0;top:0;margin:0;transform-origin:0 0;padding:0 env(safe-area-inset-bottom,0px) 0 env(safe-area-inset-top,0px)}`));
function turn(){const w=innerWidth,h=innerHeight;turned=isPhone&&h>w&&!typing;const b=document.body;b.classList.toggle('turned',turned);b.classList.toggle('typing',typing&&h>w);
 b.style.width=turned?h+'px':'';b.style.height=turned?w+'px':'';b.style.transform=turned?`translateX(${w}px) rotate(90deg)`:'';
 document.documentElement.style.setProperty('--lh',Math.min(w,h)+'px');document.documentElement.style.overflow=turned?'hidden':''}
addEventListener('resize',turn);addEventListener('orientationchange',turn);
input.addEventListener('focus',()=>{typing=true;turn()});input.addEventListener('blur',()=>{typing=false;setTimeout(turn,150)});
async function goLandscape(){if(!isPhone)return;try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){}turn()}
go2.addEventListener('click',goLandscape);turn();

hud();show('Chào bạn, Tết đến rồi!',`Hãy dạo bốn phương: Hà Nội, Huế, Hội An, Sài Gòn. Gặp người có dấu “!” để trò chuyện và nhận lì xì. ${matchMedia('(pointer: coarse)').matches?'Kéo cần tròn bên trái để đi, bấm nút tròn bên phải để trò chuyện.':'Đi bằng phím mũi tên hoặc WASD, bấm E để trò chuyện.'} Đứng trước cửa nhà để vào trong chúc Tết.`,[['Bắt đầu du xuân',close]]);
document.fonts&&document.fonts.ready.then(()=>cache={});
requestAnimationFrame(frame);
