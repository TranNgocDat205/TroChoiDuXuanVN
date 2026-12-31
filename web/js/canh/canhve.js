// Bộ vẽ cảnh vật chibi: xe cộ, nhà cửa, cây cối cùng nét với nhân vật ở nhanvat.js
// (viền mảnh ngả theo màu từng mảng, không viền đen; mảng màu sáng ở trên, đậm ở dưới; dáng tròn, có đốm sáng).
// Mọi hình tĩnh được vẽ một lần thành ảnh rồi dán lại, nên nhiều chi tiết hơn mà mỗi khung hình không nặng thêm.
globalThis.CANHVE=(()=>{
const DO='#f43b47',CAM='#ff8a3d',VANG='#ffc933',LUC='#35c48d',LAM='#36aef2',HONG='#ff86b0',KEM='#fff3dc',LA='#58b84c',GO='#c07d4c',NGOI='#ea7350',KINH='#bfeaff';
const cap=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),nho=new Map();
const tron=(a,b,k)=>{const q=a+b+k;let m=nho.get(q);if(!m){const x=cap(a),y=cap(b);nho.set(q,m='#'+x.map((v,i)=>Math.round(v*(1-k)+y[i]*k).toString(16).padStart(2,'0')).join(''))}return m};
const sang=(h,k=.24)=>tron(h,'#ffffff',k),toi=(h,k=.18)=>tron(h,'#6a1440',k);
const vien=h=>{const [r,g9,b]=cap(h),l=(r*.3+g9*.59+b*.11)/255;return Math.max(r,g9,b)-Math.min(r,g9,b)<40&&l>.8?tron(h,'#5b2a63',.5):tron(h,'#4a1730',+(.46+.12*l).toFixed(2))};

// ===== Hình vẽ sẵn: tự chọn độ nét theo mức phóng, ngoài màn hình thì bỏ qua =====
const kho=new Map();
function dan(id,x0,y0,w,h,ve,a=0,b=0){if(globalThis.ANHDUNG?.ve(id,a,b))return;const z=g.getTransform();
 if(g===main&&z.a>0&&!z.b){const X=z.a*(a+x0)+z.e,Y9=z.d*(b+y0)+z.f;if(X>cv.width||X+w*z.a<0||Y9>cv.height||Y9+h*z.d<0)return}
 const p=Math.min(3,Math.ceil(Math.hypot(z.a,z.b)*4)/4)||1,ma=id+'|'+p;let c=kho.get(ma);
 if(!c){if(kho.size>200)kho.delete(kho.keys().next().value);c=document.createElement('canvas');c.width=Math.ceil(w*p);c.height=Math.ceil(h*p);const cu=g;g=c.getContext('2d');g.setTransform(p,0,0,p,-x0*p,-y0*p);try{ve()}finally{g=cu}kho.set(ma,c)}
 g.drawImage(c,a+x0,b+y0,w,h)}

// ===== Nét cơ bản =====
const to=(p,c,y0,y1,w=2.2)=>{g.fillStyle=G(0,y0,0,y1,sang(c),c,toi(c,.12));g.fill(p);if(w){g.strokeStyle=vien(c);g.lineWidth=w;g.lineJoin=g.lineCap='round';g.stroke(p)}};
const hop=(a,b,w,h,r,c,d)=>{const p=new Path2D();p.roundRect(a,b,w,h,r);to(p,c,b,b+h,d);return p};
const bau=(a,b,rx,ry,c,d)=>{const p=new Path2D();p.ellipse(a,b,rx,ry,0,0,7);to(p,c,b-ry,b+ry,d);return p};
const hinh=(d,c,y0,y1,w)=>{const p=new Path2D(d);to(p,c,y0,y1,w);return p};
const que=(pts,w,c)=>{L(pts,w+3.2,vien(c));L(pts,w,c)};
const net=(d,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(d))};
const bong=(a,b,rx,ry=rx*.12)=>E(a,b,rx,ry,'#5b2a6330');
const loang=(a,b,w,h,o='70')=>box(a,b,w,h,Math.min(w,h)/2,'#ffffff'+o); // đốm sáng
const trong=(p,f)=>{g.save();g.clip(p);f();g.restore()};
// tán lá, đám mây: nhiều khối tròn liền nhau trong một đường viền
const tan=(ds,c,w=2.3)=>{const p=new Path2D();let y0=1e9,y1=-1e9;for(const [a,b,r,k=1] of ds){p.moveTo(a+r,b);p.ellipse(a,b,r,r*k,0,0,7);y0=Math.min(y0,b-r*k);y1=Math.max(y1,b+r*k)}
 if(w){g.strokeStyle=vien(c);g.lineWidth=w*2;g.lineJoin='round';g.stroke(p)}g.fillStyle=G(0,y0,0,y1,sang(c,.32),c,toi(c,.16));g.fill(p);for(const [a,b,r,k=1] of ds)E(a-r*.26,b-r*k*.38,r*.46,r*k*.26,'#ffffff38',-.35);return p};
const hoa=(a,b,r,c,nh='#ff9f2e',v=1)=>{if(v)for(let i=0;i<5;i++)C(a+Math.sin(i*1.257)*r,b-Math.cos(i*1.257)*r,r*.74+.8,vien(c));for(let i=0;i<5;i++)C(a+Math.sin(i*1.257)*r,b-Math.cos(i*1.257)*r,r*.74,c);C(a,b,r*.5,nh)};
const coi=(a,b,z=1,c='#6cc24a')=>{for(const [d,h] of[[-6,9],[-2,14],[3,12],[7,8]])L([[a,b],[a+d*z,b-h*z]],2.6*z,c)};
const cot=(a,b,w,h,c=DO)=>{hop(a,b,w,h,3,c,1.8);R(a+w*.22,b+4,w*.2,h-8,'#ffffff50')};
const den=(a,b,z=1,c=DO)=>{L([[a,b-19*z],[a,b-11*z]],1.6*z,'#8a5a4a');bau(a,b,12*z,11.5*z,c,2*z);net(`M${a-4.6*z} ${b-10*z}Q${a-8*z} ${b} ${a-4.6*z} ${b+10*z}M${a+4.6*z} ${b-10*z}Q${a+8*z} ${b} ${a+4.6*z} ${b+10*z}`,1.3*z,toi(c,.28));E(a-5*z,b-5*z,2.6*z,3.6*z,'#ffffffa0',.4);hop(a-6*z,b-13.5*z,12*z,4.4*z,2*z,VANG,1.5*z);hop(a-6*z,b+9*z,12*z,4.4*z,2*z,VANG,1.5*z);for(const d of[-3,0,3])L([[a+d*z,b+14*z],[a+d*1.2*z,b+22*z]],1.8*z,VANG)};
const chau=(a,b,w,h,c='#e2574a',chu)=>{hinh(`M${a-w/2} ${b-h}H${a+w/2}L${a+w*.36} ${b-4}Q${a+w*.35} ${b} ${a+w*.28} ${b}H${a-w*.28}Q${a-w*.35} ${b} ${a-w*.36} ${b-4}Z`,c,b-h,b,2.2);hop(a-w*.57,b-h-5,w*1.14,8,4,sang(c,.12),2);loang(a-w*.36,b-h+7,w*.12,h*.42);if(chu)T(chu,a+1,b-h*.22,h*.62,'#ffe08a')};
const quat=(a,b,z=1)=>{chau(a,b,20*z,14*z,'#4aa7d8');tan([[a-7*z,b-25*z,8*z],[a+7*z,b-25*z,8*z],[a,b-34*z,9*z],[a,b-23*z,8*z]],LA,1.8*z);for(const [p,q] of[[-8,-24],[0,-20],[8,-26],[-3,-32],[5,-36]])C(a+p*z,b+q*z,2.7*z,'#ff9a2b')};

// ===== Mái ngói: mép ở y=b, đỉnh ở y=b-h, hai đầu đao cong lên =====
function roof(a,b,w,h,c=NGOI){if(!c.startsWith('#')||c.length!=7)c=NGOI;const o=Math.min(28,w*.3),i=Math.min(36,w*.2),u=Math.min(17,h*.42),z=Math.max(.45,Math.min(1,h/52));
 const p=hinh(`M${a-o} ${b-u}Q${a-o*.25} ${b+2} ${a+w*.12} ${b+2}Q${a+w/2} ${b+3+6*z} ${a+w*.88} ${b+2}Q${a+w+o*.25} ${b+2} ${a+w+o} ${b-u}Q${a+w-i*.2} ${b-h*.36} ${a+w-i} ${b-h}Q${a+w/2} ${b-h+4*z} ${a+i} ${b-h}Q${a+i*.2} ${b-h*.36} ${a-o} ${b-u}Z`,c,b-h,b+8,2.4*Math.max(.7,z));
 trong(p,()=>{const r=8.4*Math.max(.62,z),v=toi(c,.3);g.lineWidth=1.5;for(let y=b-h+r*.4,k=0;y<b+4;y+=r*1.15,k++)for(let q=a-o-(k%2)*r;q<a+w+o+r;q+=r*2){g.beginPath();g.arc(q,y,r,0,Math.PI);if((Math.round((q-a)/r/2)+k)%3==0){g.fillStyle='#ffffff2e';g.fill()}g.strokeStyle=v+'88';g.stroke()}E(a+w*.3,b-h+6*z,w*.2,4*z,'#ffffff45')});
 const n=Math.max(3,Math.round(w/(15*Math.max(.6,z)))),m=tron(c,'#ffd25e',.62);for(let j=0;j<=n;j++){const q=j/n,X=a+w*.03+w*.94*q;bau(X,b+1+7.4*z*(1-(q*2-1)**2),4.8*Math.max(.6,z),4.8*Math.max(.6,z),m,1.5)}
 hop(a+i-7*z,b-h-7*z,w-i*2+14*z,11*z,5.5*z,toi(c,.16),2*Math.max(.7,z));for(const q of[a+i-7*z,a+w-i+7*z])bau(q,b-h-4*z,6.4*z,6.4*z,VANG,1.8*Math.max(.7,z))}
const cuaVom=(a,b,w,h,c='#8a4632')=>{hinh(`M${a-5} ${b+h}V${b+w/2}A${w/2+5} ${w/2+5} 0 0 1 ${a+w+5} ${b+w/2}V${b+h}Z`,KEM,b,b+h,2);hinh(`M${a} ${b+h}V${b+w/2}A${w/2} ${w/2} 0 0 1 ${a+w} ${b+w/2}V${b+h}Z`,c,b,b+h,1.8);L([[a+w/2,b+3],[a+w/2,b+h-1]],1.8,vien(c));for(let y=b+w*.5;y<b+h-6;y+=12)for(const q of[.24,.76])C(a+w*q,y,1.9,VANG);for(const q of[-4,4])C(a+w/2+q,b+h*.62,2.3,VANG)};
const cuaSo=(a,b,w,h,hoaCua=1)=>{hop(a,b,w,h,8,GO,2.2);const p=new Path2D();p.roundRect(a+4,b+4,w-8,h-8,5);g.fillStyle=G(0,b,0,b+h,'#fff6c8','#ffd98a');g.fill(p);trong(p,()=>P([[a+6,b+h],[a+w*.45,b],[a+w*.7,b],[a+w*.3,b+h]],'#ffffff70'));L([[a+w/2,b+5],[a+w/2,b+h-5]],2.4,GO);L([[a+5,b+h/2],[a+w-5,b+h/2]],2.4,GO);
 if(hoaCua){tan([[a+4,b+h-1,5],[a+w/2,b+h-3,6],[a+w-4,b+h-1,5]],LA,1.5);hop(a-3,b+h,w+6,9,4,'#d98a58',1.8);for(let i=0;i<4;i++)C(a+3+i*(w-6)/3,b+h-4-(i%2)*3,2.8,[HONG,VANG,'#fff'][i%3])}};
const bienGo=(s,a,b,w,h,z,c=DO,f)=>{hop(a-w/2,b-h/2,w,h,Math.min(11,h*.36),VANG,2.2);hop(a-w/2+3.5,b-h/2+3.5,w-7,h-7,Math.min(8,h*.26),c,1.4);T(s,a,b+z*.35,z,'#fff3c4',f)};

// ===== Nhà phố, nhà quê: chân ở y=320, rộng 190 =====
const MAUNHA=['#ffe08a','#ffc9b5','#cdeed0','#c9e4ff','#ecd3ff'],MAUMAI=['#ea7350','#e0607a','#3fae97','#5a8fe0','#a070dc'];
function house(a,c,ten,mai=NGOI){g.save();g.translate(a,0);bong(95,320,108,9);
 hop(42,311,106,11,5,'#cfc3d6',2);const p=hop(8,184,174,130,[10,10,9,9],c,2.6);
 trong(p,()=>{R(8,298,174,18,toi(c,.2)+'cc');R(8,184,174,16,'#7a2a4a24');for(const [x9,y9] of[[17,214],[164,220],[21,284],[158,288],[150,206]]){box(x9,y9,13,6,3,toi(c,.16)+'90');box(x9+7,y9+8,11,6,3,'#ffffff70')}});
 cuaSo(15,232,36,42);cuaSo(139,232,36,42);
 hinh('M64 316V262A31 31 0 0 1 126 262V316Z',VANG,230,316,2.2);const cua=hinh('M69 316V262A26 26 0 0 1 121 262V316Z',DO,234,316,2);trong(cua,()=>{R(69,234,9,84,'#ffffff30')});L([[95,238],[95,314]],2,vien(DO));for(const d of[-6,6])bau(95+d,284,3,3,VANG,1.2);
 g.save();g.translate(95,260);g.rotate(.785);hop(-9.5,-9.5,19,19,3,VANG,1.6);g.restore();T('福',95,265.5,14,DO);
 for(const q of[53,127]){hop(q,238,10,64,4,DO,1.7);for(let i=0;i<4;i++)C(q+5,247+i*15,2.2,VANG)}
 bienGo(ten||'Tết',95,211,ten&&ten.length>6?112:98,33,21,DO,'Lobster');
 roof(0,188,190,70,mai);den(-7,205);den(197,205);quat(24,320,.95);quat(166,320,.95);g.restore()}

// ===== Cây hoa Tết trong chậu: gốc ở y=322 =====
function veCay(a,c,sw=0){const h=c=='#ff7fae'||c=='#ff8fb8',nen=h?'#ffa3c4':'#ffd23c',ct=h?['#fff0f6','#ff6f9f']:['#fffbd6','#ffae17'];g.save();g.translate(a,0);bong(0,322,38,5);
 for(const [c9,w] of[[vien('#a8683f'),13],['#a8683f',9]])for(const q of[[[0,300],[-7,276],[3,252],[sw,226]],[[-3,268],[-24,244]],[[2,256],[26,238]]])L(q,q.length>2?w:w-3,c9);
 tan([[-40+sw,232,24],[40+sw,230,24],[-23+sw,207,27],[23+sw,205,27],[sw,189,24],[sw,228,29]],nen);
 for(let i=0;i<34;i++){const u=rnd(i+3)*6.283,z=Math.sqrt(rnd(i+17))*.95,X=Math.cos(u)*58*z+sw,Y9=214+Math.sin(u)*40*z;hoa(X,Y9,i%3?3.6:4.6,ct[i%3?0:1],h?'#ffb02e':'#e8621f',i%3==0)}
 for(const [p,q,r] of h?[[-52,250,.5],[50,250,-.5],[-8,168,.2]]:[[-54,248,.5],[52,248,-.5],[10,166,-.3],[-28,184,.7],[30,186,-.6]])E(p+sw,q,8,3.8,LA,r);
 chau(0,322,46,24,'#e2574a','福');for(const [p,q] of[[-34,320],[31,323],[39,317]])E(p,q,3.4,2.2,nen,p);g.restore()}

// ===== Xe khách: mặt đường ở y=10, đầu xe bên phải, dài 214 =====
const veXeKhach=(c,label='XUÂN SUM VẦY')=>{bong(106,10,114,10);
 hop(32,-125,40,25,7,'#ffb14d');for(const q of[42,60])R(q,-124,4,23,'#8a4a24');hop(75,-117,27,17,5,LAM);L([[84,-117],[84,-122],[93,-122],[93,-117]],2.4,vien(LAM));hop(105,-124,25,24,5,'#5cb85a');R(115.5,-123,4,22,'#ffeaa0');R(106,-114,23,4,'#ffeaa0');que([[138,-100],[152,-116],[172,-126]],3,'#a8683f');for(const [p,q,r] of[[146,-116,4],[156,-124,4.6],[166,-119,4],[174,-128,4.6]])hoa(p,q,r,'#ffa3c4','#ffb02e');
 hop(20,-104,150,8,4,'#a9a5c0',2);
 const p=hinh('M2 -16V-76Q2 -100 28 -100H158Q190 -100 203 -66Q212 -54 212 -42V-16Q212 -6 202 -6H12Q2 -6 2 -16Z',c,-100,-6,2.8);
 trong(p,()=>{R(0,-49,214,24,KEM);R(0,-51,214,4,VANG);R(0,-27,214,4,VANG);E(60,-97,56,5,'#ffffff80');R(0,-14,214,10,'#6a144030')});g.strokeStyle=vien(c);g.lineWidth=2.8;g.stroke(p);
 for(let i=0;i<3;i++){const q=hop(13+i*43,-91,37,34,11,KINH,2.2);trong(q,()=>{P([[17+i*43,-55],[33+i*43,-93],[41+i*43,-93],[25+i*43,-55]],'#ffffffa0');P([[13+i*43,-92],[50+i*43,-92],[50+i*43,-86],[13+i*43,-82]],i%2?'#ffe08acc':'#ffc2d6cc')})}
 hop(143,-91,27,80,9,sang(c,.3),2.2);const k=hop(147.5,-86,18,34,7,KINH,1.8);trong(k,()=>P([[149,-52],[158,-88],[163,-88],[154,-52]],'#ffffffa0'));C(163,-40,2.4,VANG);
 const k2=hinh('M178 -90Q192 -88 201 -64Q203 -56 195 -56H179Q175 -56 175 -60V-87Q175 -90 178 -90Z',KINH,-90,-56,2.2);trong(k2,()=>P([[180,-54],[186,-92],[192,-92],[186,-54]],'#ffffffa0'));
 T(label,77,-32.5,label.length>15?12:14,toi(c,.2));bau(203,-37,6.4,7.4,'#fff2a8',2);C(201,-40,2.2,'#fff');E(188,-33,7,4.4,HONG+'90');net('M184 -19Q192 -14 200 -19',2.4,vien(c));hop(-1,-42,7,15,3.5,CAM,1.8);
 hop(-3,-15,218,10,5,'#b9b3cf',2.2);for(const q of[46,164]){E(q,-9,21,19,'#5a2a4a55');bau(q,-7,17,17,'#5b5070',2.4);bau(q,-7,9.5,9.5,'#f3eefb',1.8);for(let i=0;i<5;i++)C(q+Math.cos(i*1.257)*5.6,-7+Math.sin(i*1.257)*5.6,1.3,'#9a90b5');C(q,-7,2.8,VANG);net(`M${q-12} ${-13}A14 14 0 0 1 ${q-3} ${-19.5}`,2.2,'#ffffff80')}
 for(const q of[-2,196]){coi(q+6,11,.7)}};
const newBus=(a,b,c,label)=>{if(!label)c=c=='#2a9d55'?'#2fbf83':DO;dan('khach'+c+(label||''),-14,-142,242,166,()=>veXeKhach(c,label),a,b)};

// ===== Sạp chợ: chân ở y=0, rộng 116 =====
function stall(c,i){const m=tron(c,'#ff9a6a',.18);bong(0,1,58,6);for(const a of[-49,43])hop(a,-78,7,78,3,GO,1.8);
 const p=hop(-53,-37,106,34,7,'#d9955c',2.4);trong(p,()=>{for(let q=-40;q<50;q+=16)L([[q,-36],[q,-4]],1.4,'#8a4a2a66');R(-53,-37,106,6,'#ffffff50')});
 if(i%2){for(let r=0;r<2;r++)for(let j=0;j<7-r;j++){const a=-39+j*13+r*6.5,b=-43-r*9;bau(a,b,6.6,6.4,(j+r)%3?'#ff9a2b':VANG,1.5);C(a-2.2,b-2.4,1.7,'#fffc');P([[a-1,b-6],[a+4,b-9],[a+3,b-5]],LA)}}
 else for(let j=0;j<6;j++){const a=-46+j*15.4;hop(a,-51-(j%2)*3,14,14,3,j%3==2?DO:'#5cb85a',1.6);R(a+5.8,-50-(j%2)*3,2.6,12,'#ffeaa0');R(a+1,-45.4-(j%2)*3,12,2.6,'#ffeaa0')}
 hop(-56,-39,112,7,3.5,sang('#d9955c',.2),1.8);
 for(let j=0;j<6;j++){const a=-57+j*19;hinh(`M${a+(j?0:3)} -95H${a+19-(j==5?3:0)}V-76A9.5 9.5 0 0 1 ${a} -76Z`,j%2?KEM:m,-95,-67,1.7)}hop(-58,-98,116,7,3.5,toi(m,.1),1.8);
 hop(-13,-27,26,15,4,KEM,1.5);C(0,-19.5,4,VANG)}

// ===== Ngọ Môn: tâm x=0, chân y=320 =====
const co=(a,b,z=1)=>{L([[a,b+36*z],[a,b]],3.6*z,'#8d86a0');C(a,b-1,3*z,VANG);const p=hinh(`M${a+1.5*z} ${b+2*z}Q${a+12*z} ${b-3*z} ${a+20*z} ${b+2*z}T${a+37*z} ${b+2*z}V${b+23*z}Q${a+28*z} ${b+27*z} ${a+19*z} ${b+23*z}T${a+1.5*z} ${b+24*z}Z`,'#ee2c36',b,b+24*z,1.8*z);T('★',a+19*z,b+18.6*z,17*z,'#ffe83d');return p};
function hue(){bong(0,322,224,10);hop(-218,313,436,12,6,'#cfc3d6',2.2);const p=hop(-203,216,406,100,9,'#ea8068',2.8);
 trong(p,()=>{for(let j=0;j<9;j++)for(let i=0;i<15;i++)if(rnd(i+j*17)<.42)box(-200+i*28+(j%2)*13,220+j*11,22,8,3,rnd(i+j)<.5?'#ffffff30':'#9a2a4a28')});
 cuaVom(-152,248,56,68);cuaVom(-34,236,68,80);cuaVom(96,248,56,68);
 for(let a=-200;a<196;a+=25)hop(a,201,17,14,4,KEM,1.8);hop(-211,209,422,12,6,KEM,2.2);
 hop(-142,164,284,42,5,DO,2.4);for(let a=-132;a<128;a+=33){hop(a+9,176,20,28,[10,10,2,2],'#8a4632',1.6);cot(a,168,7,38,VANG)}
 roof(-168,172,336,40,'#ffbf34');hop(-92,106,184,28,5,DO,2.4);for(let a=-82;a<80;a+=27){hop(a+8,112,14,20,[7,7,1,1],'#8a4632',1.4);cot(a,108,6,24,VANG)}
 roof(-116,112,232,38,'#ffbf34');for(const d of[-1,1])hinh(`M${d*78} 72Q${d*100} 70 ${d*102} 54Q${d*92} 58 ${d*88} 50Q${d*82} 62 ${d*70} 64Z`,LUC,50,72,2);bau(0,66,9,9,DO,2);C(-2.5,63,2.6,'#fff9');bienGo('NGỌ MÔN',0,154,98,29,15);co(0,24,.85);
 for(const a of[-182,182]){den(a,248,1.15);quat(a,316,1.1)}}
// ===== Chợ Bến Thành =====
function market(){bong(0,322,226,10);hop(-226,313,452,12,6,'#cfc3d6',2.2);const p=hop(-211,206,422,110,9,'#ffe6a8',2.8);
 trong(p,()=>{R(-211,298,422,20,'#e0a86a80');for(let j=0;j<9;j++)for(let i=0;i<16;i++)if(rnd(i+j*13)<.3)box(-208+i*28+(j%2)*13,212+j*11,22,8,3,'#d08a4a2e')});
 [-190,-132,-28,75,133].forEach((a,i)=>{const w=i==2?56:52;cuaVom(a,258,w,58);for(let j=0;j<4;j++){const q=a-6+j*(w+12)/4,d=(w+12)/4;hinh(`M${q} 246H${q+d}V258A${d/2} ${d/2} 0 0 1 ${q} 258Z`,j%2?KEM:DO,246,266,1.5)}});
 roof(-198,212,396,42,NGOI);hop(-54,112,108,100,8,'#fff0c4',2.6);hop(-61,200,122,11,5,'#f2c579',2);roof(-54,116,108,44,NGOI);
 bau(0,160,29,29,GO,2.4);bau(0,160,23,23,'#ffffff',1.8);for(let i=0;i<12;i++)C(Math.cos(i*.524)*18,160+Math.sin(i*.524)*18,i%3?1.2:2.1,'#8a4632');L([[0,147],[0,160],[11,166]],3.2,'#6a2a4a');C(0,160,3,DO);
 bienGo('CHỢ BẾN THÀNH',0,232,196,31,19);for(const a of[-206,192])co(a,122,.95);for(const a of[-203,203])quat(a,318,1.05)}
// ===== Chùa Cầu: mặt nước y=0 =====
function bridge(){const p=hinh('M-104 -2Q-100 -46 -58 -46H58Q100 -46 104 -2Z','#c9a58e',-46,0,2.6);trong(p,()=>{for(let i=0;i<26;i++)box(-98+rnd(i)*190,-42+rnd(i+5)*36,16,7,3,i%2?'#ffffff40':'#8a4a4a2e')});
 for(const a of[-60,0,60])hinh(`M${a-20} 0V-8A20 18 0 0 1 ${a+20} -8V0Z`,'#4d7fc0',-26,0,2);
 hop(-80,-93,160,50,5,'#ea8068',2.4);for(let a=-68;a<70;a+=29){hop(a,-83,20,30,[10,10,3,3],'#8a4632',1.7);R(a+3,-66,14,2.4,VANG)}hop(-86,-49,172,8,4,GO,2);roof(-92,-88,184,37,'#d9685a');bienGo('CHÙA CẦU',0,-101,78,22,12);den(-97,-62,.8);den(97,-62,.8)}

// ===== Cây xoài, giếng, đồ vật ngoài phố =====
const cayXoai=()=>{bong(0,2,34,5);hinh('M-13 0Q-7 -40 -11 -100H11Q7 -40 15 0Z','#a8683f',-100,0,2.6);net('M-4 -20Q-1 -40 -4 -62M5 -12Q3 -34 5 -50',1.8,'#7a4030');tan([[-42,-132,36],[40,-136,37],[-20,-164,34],[22,-168,35],[0,-128,38]],'#4fbf62',2.6);for(let i=0;i<16;i++)E(-60+rnd(i+2)*120,-190+rnd(i+9)*86,7,3.4,i%2?'#2f9a4c70':'#a4ec8a80',rnd(i)*3)};
const xoai=(a,b)=>dan('xoai',-14,-20,28,34,()=>{L([[0,-14],[0,-8]],2,'#7a5a34');bau(0,2,8,10,'#ffb52e',1.8);E(-3,-2,2.2,3.6,'#ffffffb0',.4);E(4,-10,5,2.4,LA,-.4)},a,b);
const gieng=()=>{bong(0,2,40,6);const p=hinh('M-31 -30V-5Q-30 3 0 3Q30 3 31 -5V-30Z','#cfc3d6',-30,3,2.4);trong(p,()=>{for(let j=0;j<3;j++)for(let i=0;i<5;i++)box(-34+i*15+(j%2)*7,-24+j*10,12,7,3,rnd(i+j*5)<.5?'#ffffff70':'#7a5a8a30')});bau(0,-29,32,10,'#e6dcee',2.2);E(0,-28,24,6.4,'#3f8fc4');E(-7,-30,9,2,'#ffffff90');for(const a of[-30,24])hop(a,-74,7,46,3,GO,1.8);L([[0,-66],[0,-40]],1.8,'#a8784a');hop(-6,-46,12,11,3,'#d9955c',1.6);roof(-28,-68,56,22,NGOI)};
const cayHeo=()=>{bong(0,1,28,4);for(const [c,w] of[[vien('#8a6a5a'),8],['#8a6a5a',4.6]])for(const q of[[[0,-24],[-3,-58],[2,-92]],[[-2,-52],[-24,-72]],[[-1,-60],[20,-80]],[[1,-76],[-10,-92]]])L(q,w,c);chau(0,2,48,25,'#c98a7a')};
const dongCui=()=>{bong(4,2,48,6);for(const [a,b] of[[-24,-7],[8,-7],[34,-7],[-9,-20],[21,-20],[6,-32]]){hop(a-18,b-7,36,14,7,'#c07d4c',2);bau(a+15,b,6,6.6,'#ffdca4',1.7);net(`M${a+15} ${b}m-2.6 0a2.6 2.8 0 1 0 5.2 0a2.6 2.8 0 1 0 -5.2 0`,1.1,'#c07d4c');L([[a-11,b-2],[a+2,b-2]],1.6,'#8a4a2a80')}};
const noiBanh=()=>{for(const a of[-22,14])hop(a,-13,9,13,3,'#c98a7a',1.8);const p=hinh('M-29 -56Q-33 -14 -20 -12H20Q33 -14 29 -56Z','#7b7494',-56,-12,2.4);trong(p,()=>E(-17,-36,4,16,'#ffffff45',.1));for(const d of[-1,1])net(`M${d*29} -46q${d*9} 2 ${d*3} 11`,3.4,'#5b5070');bau(0,-57,31,8,'#a49dbd',2.2);E(0,-57,23,5,'#7fce6a')};
const cotPhao=()=>{bong(-30,1,14,3);que([[-30,0],[-30,-130],[8,-130]],6,GO);den(-30,-146,.6)};

// ===== Đình làng, cây đa, cây nêu, đống rơm, bù nhìn, bến đò =====
function dinh(){bong(0,2,186,9);hop(-180,-11,360,13,6,'#cfc3d6',2.2);const p=hop(-160,-94,320,86,7,'#f0907a',2.6);trong(p,()=>R(-160,-94,320,16,'#7a2a4a30'));
 for(const a of[-134,-76,42,100]){hop(a,-68,34,58,[10,10,3,3],'#8a4632',2);for(let j=0;j<3;j++)L([[a+4,-54+j*14],[a+30,-54+j*14]],1.6,VANG+'b0')}cuaVom(-24,-72,48,62);
 for(const a of[-157,-97,-39,28,85,145])cot(a,-88,12,80);roof(-180,-86,360,66,NGOI);for(const d of[-1,1])hinh(`M${d*128} -152Q${d*156} -152 ${d*160} -176Q${d*148} -170 ${d*143} -182Q${d*134} -166 ${d*118} -164Z`,LUC,-182,-152,2.2);bau(0,-164,11,11,VANG,2.2);C(-3,-168,3,'#fffb');
 bienGo('ĐÌNH LÀNG',0,-72,136,29,17);for(const a of[-68,68])den(a,-56,.95);quat(-170,0,1.2);quat(170,0,1.2)}
function cayNeu(){for(const [c,w] of[[vien('#8fc84a'),9],['#8fc84a',5.4]])L([[0,0],[4,-120],[16,-215],[40,-240]],w,c);L([[-1,-6],[3,-120],[14,-208]],1.6,'#ffffff80');for(let i=1;i<6;i++)L([[-4+i*.6,-i*32],[7+i*.6,-i*32]],2.4,'#4f8a30');for(let j=0;j<8;j++)E(16+j*4,-214-j*3,11,3.8,j%2?'#7ed060':'#4fae4a',j%2?.8:-.6);L([[40,-240],[40,-212]],1.4,'#8a5a4a');hop(31,-212,18,74,5,DO,2);R(35,-208,3,66,'#ffffff45');['XUÂN','AN'].forEach((w,i)=>T(w,40,-184+i*24,6.4,'#ffe08a'));C(40,-134,3,VANG)}
function cayDa(){bong(0,3,120,11);hinh('M-46 2Q-30 -20 -34 -60Q-36 -96 -30 -118H30Q38 -92 34 -58Q32 -20 50 2Q30 -4 22 2Q8 -6 -4 2Q-18 -5 -26 2Q-36 -3 -46 2Z','#b5785a',-118,2,2.6);net('M-18 -14Q-14 -50 -20 -92M4 -10Q0 -46 6 -96M22 -18Q18 -50 22 -84',2.2,'#8a4c40');
 for(let i=0;i<9;i++){const a=-88+i*22;L([[a,-114],[a+rnd(i)*6,-72+rnd(i+2)*24]],2.4,'#9a6248')}
 tan([[-102,-146,50,.82],[-52,-178,56,.8],[8,-190,54,.8],[62,-174,56,.8],[106,-144,48,.82],[-30,-138,56,.76],[42,-136,58,.76]],'#46b45e',2.8);for(let i=0;i<44;i++)E(-128+rnd(i)*256,-212+rnd(i+8)*102,8,4,i%2?'#a4ec8a70':'#23854466',rnd(i)*3);
 hop(-64,-18,46,10,5,'#cfc3d6',2);for(const a of[-58,-32])hop(a,-9,7,11,3,'#b3a6bf',1.6);den(-70,-86,.9);den(74,-88,.9,CAM)}
function dongRom(){bong(0,3,50,6);const p=hinh('M-47 1Q-46 -52 -8 -88Q0 -95 8 -88Q46 -52 47 1Q24 7 0 6Q-24 7 -47 1Z','#ffcf5a',-92,6,2.6);trong(p,()=>{for(let i=0;i<40;i++){const b=-rnd(i)*78,a=(rnd(i+9)-.5)*(92+b*.8);L([[a,b],[a*1.12,b+13]],2,i%2?'#e09a2c90':'#fff3b0a0')}});que([[0,-88],[0,-106]],4,GO);L([[-22,-52],[0,-46],[22,-52]],3,'#e2574a')}
function buNhin(){bong(0,1,14,3);que([[0,0],[0,-70]],5,GO);que([[-30,-54],[30,-54]],5,GO);hinh('M-26 -62Q0 -70 26 -62L18 -20Q0 -14 -18 -20Z',LAM,-66,-18,2.2);hop(-13,-38,11,10,2,VANG,1.4);bau(0,-80,14,13,'#ffe9b8',2);C(-5,-80,2,'#6a2a3a');C(5,-80,2,'#6a2a3a');E(-9,-75,3,2,HONG+'a0');E(9,-75,3,2,HONG+'a0');net('M-3 -74Q0 -71 3 -74',1.6,'#8a3a3a');hinh('M-28 -84Q-6 -92 0 -109Q6 -92 28 -84Q0 -78 -28 -84Z','#ffdf8a',-109,-80,2.2);for(const d of[-30,30])for(const q of[-4,0,4])L([[d,-54],[d*1.2,-54+q]],1.8,'#ffcf5a')}
function benDo(){for(const a of[-28,20])for(const b of[0,34])hop(a,b-14,8,28,3,'#a8683f',1.8);const p=hop(-36,-17,72,49,6,'#d9955c',2.2);trong(p,()=>{for(let i=0;i<5;i++)L([[-36,-8+i*9.6],[36,-8+i*9.6]],1.6,'#8a4a2a80');R(-36,-17,72,4,'#ffffff50')})}

// ===== Trâu: chân ở (0, 0), quay mặt sang phải; q là nhịp gật đầu, di là nhịp bước =====
const LONG='#8f86ad';
const thanTrau=()=>{hinh('M-58 -48Q-60 -70 -28 -70Q2 -74 34 -68Q62 -64 60 -40Q58 -14 0 -14Q-56 -14 -58 -48Z',LONG,-72,-14,2.6);E(-8,-60,34,7,'#ffffff3a');E(2,-22,38,6,'#6a144022')};
const dauTrau=()=>{for(const d of[-1,1])hinh(`M${d*9} -20Q${d*36} -22 ${d*36} -48Q${d*24} -46 ${d*20} -34Q${d*14} -30 ${d*3} -28Z`,'#ffeccb',-48,-18,2);for(const d of[-1,1])bau(d*26,-11,10,6,'#a59cc2',2);bau(0,-3,26,22,LONG,2.4);bau(3,10,18,11,'#e7c3cf',2);for(const d of[-4,9]){E(d,9,2.2,2.8,'#9a5a78')}net('M-3 15Q3 19 9 15',1.7,'#9a5a78');for(const d of[-11,13]){E(d,-7,4.6,5.8,'#3a2038');C(d+1.4,-9,1.9,'#fff');C(d-1.4,-4.6,1,'#fffc')}for(const d of[-19,20])E(d,2,4,2.6,HONG+'a0');E(-6,-18,8,3,'#ffffff45')};
function trau(t,q=0,di=0){bong(0,1,66,8);const v=Math.sin(t/600)*7;L([[-55,-54],[-70,-38],[-66+v,-20]],6.4,vien(LONG));L([[-55,-54],[-70,-38],[-66+v,-20]],3.6,LONG);C(-66+v,-17,4.4,'#5b5070');
 for(const [a,s] of[[-40,1],[30,-1],[-18,-1],[46,1]]){const l=Math.sin(di)*s*7;L([[a,-24],[a+l,-6]],16,vien(LONG));L([[a,-26],[a+l,-7]],12,s>0?LONG:toi(LONG,.12));box(a+l-7,-7,14,8,3,'#5b5070')}
 dan('trauthan',-66,-80,134,72,thanTrau);dan('traudau',-44,-54,90,82,dauTrau,64,-58+q);bau(48,-24+q*.6,5.4,6,VANG,1.8)}

const doi=(d,c,y0,y1)=>{const p=hinh(d,c,y0,y1,0);g.strokeStyle=tron(c,'#2c7f88',.4);g.lineWidth=2;g.stroke(p)}; // đồi xa: viền nhạt theo màu đồi
// ===== Chân trời: trời, mặt trời, đồi tròn, bụi cây (cao 130) =====
function mayTroi(a,b,z=1){dan('maytroi',-34,-26,96,44,()=>{const p=new Path2D();for(const [x9,y9,r] of[[0,0,17],[20,-7,18],[41,0,15],[18,5,17]]){p.moveTo(x9+r,y9);p.ellipse(x9,y9,r,r*.72,0,0,7)}g.strokeStyle='#a9cfe8';g.lineWidth=3;g.stroke(p);g.fillStyle=G(0,-20,0,14,'#ffffff','#eef8ff');g.fill(p)},a,b)}
function chanTroi(w,mt){R(0,0,w,132,G(0,0,0,130,'#7fd0f7','#e6f8ff'));C(mt,46,36,'#fff3b066');bau(mt,46,25,25,'#ffe25e',2.2);E(mt-8,37,7,5,'#ffffffa0',-.5);
 for(const [c,b,r,n,h] of[['#9fd8d0',34,170,5.2,1],['#6fc79a',62,120,3.7,2]])for(let i=0;i<w/(r*1.25)+1;i++){const a=i*r*1.25+rnd(i+h*9)*60-30,y=b+rnd(i*3+h)*26;doi(`M${a-r} 140Q${a-r*.5} ${y} ${a} ${y}Q${a+r*.5} ${y} ${a+r} 140Z`,c,y,140);E(a-r*.16,y+14,r*.2,6,'#ffffff40',-.15)}
 for(let a=0,i=0;a<w+40;a+=58,i++)tan([[a-18,132+rnd(i)*5,19],[a+6,124+rnd(i+4)*6,23],[a+28,133,17]],i%3==1?'#7fd06a':'#4fb45e',2)}
// ruộng, vườn: bờ đất tròn góc, mặt nước hoặc luống đất, cây trồng truyền vào
const ruong=(a,b,w,h,c,trongCay)=>{hop(a-8,b-8,w+16,h+18,16,'#c9925c',2.4);const p=hop(a,b,w,h,11,c,1.8);trong(p,trongCay);loang(a+10,b-5,w*.5,3.4,'60')};
const luaBui=(a,b,c='#5fbf4a')=>{const d=toi(c,.14);net(`M${a} ${b}Q${a-3} ${b-9} ${a-10} ${b-12}M${a} ${b}Q${a+3} ${b-9} ${a+10} ${b-12}`,2.6,d);net(`M${a} ${b}Q${a-1} ${b-11} ${a-5} ${b-18}M${a} ${b}Q${a+1} ${b-11} ${a+5} ${b-18}M${a} ${b}V${b-19}`,2.6,c);for(const [p,q] of[[-10,-11],[10,-11],[-5,-18],[5,-18]])E(a+p,b+q+1,1.7,3.2,'#ffe07a',p/14)};
const hangRao=(a,b,d)=>{for(const y of[-14,-6])hop(a,b+y,d,4,2,'#e8b27a',1.4);for(let q=a+4;q<a+d;q+=22)hinh(`M${q} ${b+2}V${b-20}Q${q+4} ${b-26} ${q+8} ${b-20}V${b+2}Z`,'#e8b27a',b-24,b+2,1.7)};
// lối đi lát đá: viên tròn cạnh, màu ấm đổi nhẹ
const loiGach=(a,b,w,h,doc)=>{R(a,b,w,h,'#dc9a74');const m=['#eeb48c','#e8a780','#f3bf98','#e6a27c'];const X=doc?h:w,Y9=doc?w:h,n=Math.max(1,Math.round((Y9-8)/25)),c=(Y9-8)/n;for(let j=0;j<n;j++)for(let i=-1;i*46<X;i++){const p=i*46+(j%2)*23+2,q=4+j*c+1.5,u=Math.max(0,p),v=Math.min(X,p+42);if(v-u<6)continue;const k=(i*7+j*3+90)%4,B=doc?[a+q,b+u,c-3,v-u]:[a+u,b+q,v-u,c-3];box(B[0],B[1]+1.6,B[2],B[3],7,'#b56a52');box(B[0],B[1],B[2],B[3]-1,7,m[k]);box(B[0]+4,B[1]+2.4,Math.max(4,B[2]*.4),2.4,1.2,'#ffffff55')}
 const ria=doc?[[a-5,b,7,h],[a+w-2,b,7,h]]:[[a,b-5,w,7],[a,b+h-2,w,7]];for(const r of ria){box(...r,3.5,'#a85f4e');box(r[0]+1.2,r[1]+1.2,r[2]-2.4,r[3]-2.4,2.4,'#ffdcb4')}};
const thamCo=(x0,y0,w,h,n,h9=0,m='#3f9a4018')=>{for(let i=0;i<n;i++){const a=x0+rnd(i+h9)*w,b=y0+rnd(i+h9+31)*h;E(a,b,16+rnd(i+5)*26,6+rnd(i+6)*8,i%2?'#ffffff30':m)}};
const soi=(x0,y0,w,h,n,c,h9=0)=>{for(let i=0;i<n;i++){const a=x0+rnd(i+h9)*w,b=y0+rnd(i+h9+13)*h,r=2.4+rnd(i+2)*3;E(a,b+1.2,r,r*.62,'#6a144022');E(a,b,r,r*.6,c)}};

// ===== Mặt đất thành phố: bốn khu, hai lối gạch =====
function ground(){R(0,0,MW,MH,G(0,0,0,MH,'#a6df7c','#8fd06c'));thamCo(0,0,MW,MH,120,3);
 [[0,0,'#ffe0b5'],[800,0,'#ebdcfb'],[0,650,'#ffdca8'],[800,650,'#cff0a0']].forEach(([a,b,c],i)=>{box(a+17,b+17,766,616,46,vien(c)+'70');const p=new Path2D();p.roundRect(a+20,b+20,760,610,43);g.fillStyle=G(0,b,0,b+630,sang(c,.25),c);g.fill(p);
  trong(p,()=>{thamCo(a,b,800,650,46,i*50,i<3?'#b0607010':'#3f9a4018');if(i<3)soi(a+30,b+30,740,590,70,['#e2ad7c90','#c3a6e090','#dda06a90'][i],i*70);
   // hoa văn nhỏ riêng từng khu: hoa đào, hoa sen, đèn lồng, hoa mai
   for(let j=0;j<16;j++){const X=a+50+rnd(j+i*9)*700,Y9=b+60+rnd(j+i*9+4)*540;for(let q=0;q<5;q++)E(X+Math.sin(q*1.257)*5,Y9-Math.cos(q*1.257)*3.6,3.4,2.4,['#ff9dbf70','#b98ae070','#ff9a4a60','#ffd23c90'][i])}})});
 duongGach([[-20,612,MW+40,106],[747,-20,106,MH+40]]);
 for(let i=0;i<230;i++){const a=rnd(i+21)*MW,b=rnd(i+31)*MH;if(Math.abs(a-800)<72||Math.abs(b-665)<78)continue;i%2?coi(a,b,.62,i%4==1?'#6cc24a':'#8ad65e'):bongHoa(a,b,[HONG,'#ffd23c','#ffffff','#b98af0'][i%8/2|0])}
 for(const [a,b,s] of[[300,70,'Hà Nội'],[1200,70,'Huế'],[300,700,'Hội An'],[1200,780,'Sài Gòn']]){g.lineJoin='round';g.font="400 46px 'Lobster',Georgia,serif";g.textAlign='center';g.strokeStyle='#ffffffb0';g.lineWidth=7;g.strokeText(s,a,b);T(s,a,b,46,'#c42a4a','Lobster')}
 
 for(const b of[606,732]){hangRao(14,b,700);hangRao(884,b,MW-900)}
 for(const b of[600,730])for(let a=10;a<MW;a+=28)if(Math.abs(a-800)>70){const c=[DO,VANG,LUC][(a/28|0)%3];hinh(`M${a} ${b-45}H${a+19}L${a+11} ${b-27}Q${a+9.5} ${b-24} ${a+8} ${b-27}Z`,c,b-45,b-25,1.3)}}
const bongHoa=(a,b,c)=>{L([[a,b],[a,b-9]],2.2,'#4fae4a');E(a-4,b-3,4,2,'#6cc24a',.5);E(a+4,b-4,4,2,'#6cc24a',-.5);hoa(a,b-12,3.1,c,c=='#ffd23c'?'#e8621f':'#ffb02e',1)};

const sanSoi=()=>{bong(0,8,108,40);for(let i=9;i<18;i++){const u=i*.349;cocRao(u)}bau(0,0,94,38,'#ffdca0',2.4);E(0,2,78,29,'#f3c07a80');soi(-70,-24,140,48,26,'#c98a5480');for(let i=0;i<9;i++)cocRao(i*.349)};
const cocRao=u=>hop(Math.cos(u)*97-5,Math.sin(u)*41-19,10,25,5,'#d9955c',1.8);
// thuyền nan nhỏ chở hoa Tết, mặt nước ở y=0
const thuyen=()=>{hinh('M-56 -18Q-30 -10 0 -10Q30 -10 56 -18Q46 6 28 7H-28Q-46 6 -56 -18Z','#d9955c',-18,7,2.3);net('M-46 -7Q0 3 46 -7',1.8,'#8a4a2a90');for(const [a,b,c] of[[14,-17,'#ffb14d'],[27,-19,'#ffd23c'],[38,-19,HONG]])hoa(a,b,5,c,'#e8621f')};
// xe máy nhìn ngang, mặt đường y=0
const banhXe=()=>{bau(0,0,15,15,'#5b5070',2.2);bau(0,0,8,8,'#f3eefb',1.6);for(let i=0;i<3;i++)L([[0,0],[Math.cos(i*2.09)*7,Math.sin(i*2.09)*7]],1.5,'#9a90b5');C(0,0,2.4,VANG)};
const thanXe=c=>{net('M-44 -17H-66',6,vien('#c9c3dc'));net('M-44 -17H-66',3.4,'#c9c3dc');que([[41,-16],[33,-56]],4,'#c9c3dc');hinh('M-52 -36Q-50 -44 -34 -42H2Q8 -28 18 -24H28Q30 -46 38 -52Q48 -52 51 -28Q44 -30 36 -18H-28Q-34 -30 -52 -24Z',c,-52,-18,2.4);loang(-42,-39,30,4,'80');hop(-43,-47,46,9,4.5,'#6a5a80',2);que([[33,-57],[21,-60]],4.4,'#6a5a80');bau(43,-49,6,6,'#fff2a8',1.8);hop(-56,-36,6,9,3,DO,1.5);hop(12,-22,20,6,3,'#8d86a0',1.5)};
// quán cà phê trong làng: chân ở y=0
const quan=()=>{bong(0,2,104,8);const p=hop(-90,-108,180,106,10,'#ffdca0',2.6);trong(p,()=>{R(-90,-22,180,22,'#e39a6a');R(-90,-108,180,14,'#7a2a4a24')});hinh('M-27 -2V-46A27 27 0 0 1 27 -46V-2Z',VANG,-74,-2,2);hinh('M-22 -2V-46A22 22 0 0 1 22 -46V-2Z','#8a5a3a',-68,-2,1.8);C(13,-32,2.6,VANG);cuaSo(-77,-66,38,36);cuaSo(39,-66,38,36);roof(-88,-100,176,48,'#c9785a');bienGo('CAFE QUÊ',0,-88,132,30,17,'#a8553c');den(-96,-82,.85);den(96,-82,.85)};
const banNho=()=>{bong(0,14,18,4);hop(-3,2,6,13,2,GO,1.5);bau(0,0,20,7.5,'#ffcf8a',2);hop(-5,-10,9,9,3,'#ffffff',1.4);net('M-2 -14q2 -3 0 -6',1.5,'#ffffffc0')};
// ===== Đường đua: cây ven đường, nhà phố, chướng ngại vật; chân ở y=0 =====
// ===== Mạng đường: ds là các đoạn [x,y,rộng,cao]. Viền vẽ hết trước rồi mới tô nên chỗ giao nhau liền một mảng;
// mỗi hàng gạch đi theo khoảng ngang đã gộp của mọi đoạn, nên chạy suốt qua ngã ba, ngã tư.
const hangDuong=(ds,cao,ve)=>{const ys=[...new Set(ds.flatMap(([,b,,h])=>[b,b+h]))].sort((p,q)=>p-q);let j=0;for(let i=1;i<ys.length;i++){const y0=ys[i-1],H9=ys[i]-y0,y1=y0+H9/2,kh=[];
  for(const [a,,w] of ds.filter(([,b,,h])=>y1>b&&y1<b+h).sort((p,q)=>p[0]-q[0])){const c=kh.at(-1);c&&a<=c[1]?c[1]=Math.max(c[1],a+w):kh.push([a,a+w])}
  const n=Math.max(1,Math.round(H9/cao)),c=H9/n;for(let r=0;r<n;r++,j++)for(const [u,v] of kh)ve(u,v,y0+r*c,c,j)}};
const vienDuong=(ds,...lop)=>lop.forEach(([d,p,c,r=0])=>ds.forEach(([a,b,w,h])=>box(a-p,b-p+d,w+p*2,h+p*2,r&&r+p,c)));
const mepCo=(ds,z)=>ds.forEach(([a,b,w,h],n)=>{for(let i=0;i<(w+h)/26;i++){const k=rnd(i+n*31),q=i%2,x9=w>h?a+k*w:a+(q?w-1:1),y9=w>h?b+(q?h+3:3):b+k*h;if(ds.some(([p,o,l,t],t9)=>t9!=n&&x9>p-9&&x9<p+l+9&&y9>o-6&&y9<o+t+8))continue;coi(x9,y9,z,i%3?'#6cc24a':'#8ad65e')}});
// đường gạch trong phố
const duongGach=ds=>{vienDuong(ds,[3,8,'#6a144018'],[0,7,'#b56a52'],[0,5,'#ffdcbc'],[0,1.4,'#b56a52'],[0,0,'#d08c68']);const m=['#eeb48c','#e8a780','#f3bf98','#e6a27c'];
 hangDuong(ds,26.5,(u,v,y,c,j)=>{let X=Math.floor(u/46)*46+(j%2)*23-46;while(X<v){let p=Math.max(u+2,X+2),q=Math.min(v-2,X+44);X+=46;if(q-p<14&&p<=u+2)continue;if(p-u<17&&p>u+2)p=u+2;if(v-q<17)q=v-2;if(q-p<8)continue;const k=(Math.round(X/46)*7+j*3+900)%4;box(p,y+3.2,q-p,c-3.6,7,'#b56a52');box(p,y+1.6,q-p,c-4.4,7,m[k]);box(p+4,y+4,Math.max(4,(q-p)*.4),2.4,1.2,'#ffffff55');if(q>=v-2)break}})};
// đường làng lát đá phiến
const duongDa=ds=>{vienDuong(ds,[4,7,'#5b8f3f55',22],[2,4,'#b98a5c',22],[0,3,'#d8ab78',22],[0,0,'#ecc995',22]);const m=['#fff0d2','#f7e0bb','#fbe8cd','#f0d6b8','#efdcd0'];
 hangDuong(ds,20.5,(a,e9,y,c,j)=>{let X=a+6-(j%2)*17;for(let i=0;X<e9-10;i++){const q=i+j*41,u=Math.max(a+6,X);let v=Math.min(e9-6,X+30+rnd(q)*24);if(e9-6-v<22)v=e9-6;X=v+5;if(v-u<13)continue;
  const p=[7+rnd(q+1)*4,6+rnd(q+2)*4,7+rnd(q+3)*4,6+rnd(q+4)*4],e=2+rnd(q+5)*2;box(u,y+e+2,v-u,c-5,p,'#c2935f');box(u,y+e,v-u,c-5.4,p,m[q%5]);box(u+5,y+e+2.2,(v-u)*.42,2.2,1.1,'#ffffffa0')}});mepCo(ds,.72)};
// sân gạch bát trước đình: nhìn chéo xuống, gạch vuông có hoa, bó vỉa đá và thềm bậc ở giữa. Giữa sân x=0, mép trên y=0
const sanDinh=()=>{const H9=66,tr=188,du=204,X=(u,y)=>u*(tr+(du-tr)*y/H9);hinh(`M${-tr-9} -4H${tr+9}Q${tr+15} -4 ${tr+16} 2L${du+13} ${H9+4}Q${du+14} ${H9+15} ${du+3} ${H9+15}H${-du-3}Q${-du-14} ${H9+15} ${-du-13} ${H9+4}L${-tr-16} 2Q${-tr-15} -4 ${-tr-9} -4Z`,'#d9cde0',-4,H9+15,2.4);
 L([[-du-9,H9+5],[du+9,H9+5]],2,'#ffffffa0');for(let i=-9;i<10;i++)L([[i*22,H9+8],[i*22,H9+14]],1.6,'#a795b4');
 P([[-tr,0],[tr,0],[du,H9],[-du,H9]],'#d98e68');const n=14,dong=[0,14,30,47,H9];for(let j=0;j<4;j++)for(let i=0;i<n;i++){const y0=dong[j]+1,y1=dong[j+1]-1,u=i/n*2-1,v=(i+1)/n*2-1;P([[X(u,y0)+1,y0],[X(v,y0)-1,y0],[X(v,y1)-1,y1],[X(u,y1)+1,y1]],(i+j)%2?'#ffd3ad':'#f9bd94');const cy=(y0+y1)/2,q=(X(u,(y0+y1)/2)+X(v,(y0+y1)/2))/2;if((i+j)%2)for(let k=0;k<4;k++)E(q+[0,4,0,-4][k],cy+[-2.4,0,2.4,0][k],2.7,1.7,'#f0966e');else L([[X(u,y0)+5,y0+2.4],[X(v,y0)-9,y0+2.4]],1.6,'#ffffff70')}
 // lối giữa lát đá, hoa sen
 P([[-31,0],[31,0],[35,H9],[-35,H9]],'#b9a5c4');P([[-28,0],[28,0],[32,H9],[-32,H9]],'#f1e8f4');for(const y of dong.slice(1,4))L([[-29,y],[29,y]],1.6,'#c9b9d2');for(let i=0;i<8;i++){const u=i*.785;bau(Math.cos(u)*13,39+Math.sin(u)*6.4,6.4,3.8,i%2?'#ffb0cc':'#ffd0e0',1)}bau(0,39,5.4,3,VANG,1.2);
 // hai bậc thềm
 hop(-54,-9,108,9,3,'#efe4f2',1.8);hop(-62,-2,124,9,3,'#e2d5e8',1.8);for(const d of[-1,1]){hop(d*68-7,-17,14,26,5,'#d9cde0',2);bau(d*68,-19,7,6,'#efe4f2',1.8)}};
// bảng gỗ chỉ đường: chữ s (xuống dòng bằng |), hướng l r u d hoặc '' (điểm dừng xe), chân ở y=0
const coBang=(s,h)=>{const d=s.split('|');return[Math.max(...d.map(q=>q.length))*9.4+(h=='u'||h=='d'?56:34),d.length*19+15,d]};
const bangDuong=(s,h,cao=40,co9=1)=>{const [w,z,d]=coBang(s,h),b=-cao-z,m=w/2,r=h=='l'||h=='r',k=h=='l'?-1:1,go='#e9ab6c';bong(0,1,17,4);hop(-5,b-9,10,cao+z+9,4,'#b9754a',2.2);bau(0,b-10,7,5.4,VANG,1.8);
 const v=q=>q*k,p=r?`M${v(-m)} ${b+7}Q${v(-m)} ${b} ${v(-m+7)} ${b}H${v(m-6)}L${v(m+14)} ${b+z/2}L${v(m-6)} ${b+z}H${v(-m+7)}Q${v(-m)} ${b+z} ${v(-m)} ${b+z-7}Z`:`M${-m+8} ${b}H${m-8}Q${m} ${b} ${m} ${b+8}V${b+z-8}Q${m} ${b+z} ${m-8} ${b+z}H${-m+8}Q${-m} ${b+z} ${-m} ${b+z-8}V${b+8}Q${-m} ${b} ${-m+8} ${b}Z`;
 const q=hinh(p,go,b,b+z,2.6);trong(q,()=>{R(-m-20,b,w+40,4,'#ffffff70');for(let i=1;i<z/13;i++)L([[-m-16,b+i*13],[m+16,b+i*13+1]],1.3,'#b9703c55')});for(const a of[-m+8,m-8])for(const y of[b+8,b+z-8])C(a,y,1.9,'#9a5a34');
 const t=h=='u'||h=='d',tx=t?11:r?k*3:0;d.forEach((q,i)=>T(q,tx,b+z/2+6+(i-(d.length-1)/2)*19,16,'#6a2a1c'));if(t){const y=b+z/2,e=h=='u'?-1:1;P([[-m+14,y],[-m+30,y],[-m+22,y+e*10]],DO);R(-m+19.2,Math.min(y,y-e*9),5.6,9,DO)}
 if(co9){E(-9,-1,5,3,'#6cc24a',.4);E(8,0,5,3,'#6cc24a',-.4);coi(-7,1,.6);coi(8,1,.6,'#8ad65e')}};
const veBang=(s,h,x9,y9,cao=40,co9=1)=>{const [w,z]=coBang(s,h);dan('chi'+s+h+cao,-w/2-20,-cao-z-22,w+40,cao+z+30,()=>bangDuong(s,h,cao,co9),x9,y9)};
const banGo=()=>{bong(0,55,40,6);hop(-7,8,14,45,5,GO,2);hop(-30,47,60,10,5,GO,2);bau(0,7,82,27,toi(DO,.25),2.4);bau(0,0,82,27,DO,2.4);bau(0,-1,68,21,'#ffcf8a',1.8);E(-22,-10,26,5,'#ffffff70',-.1);bau(0,2,18,7.6,DO,1.6);for(let i=0;i<5;i++)bau(-10+i*5,-1+i%2*4,3.6,3.4,[VANG,HONG,LUC][i%3],1.1)};
const gheTua=()=>{hop(-54,-176,108,152,[34,34,12,12],GO,3);hop(-42,-163,84,74,[24,24,12,12],'#ff9a8a',2.4);loang(-32,-155,40,8);for(const a of[-18,0,18])C(a,-126,3,VANG);hop(-50,-80,100,20,10,DO,2.6)};
// cửa sổ nhìn ra đồi, rộng w cao h
const cuaKinh=(a,b,w,h)=>{hop(a,b,w,h,16,GO,2.8);const p=new Path2D();p.roundRect(a+9,b+9,w-18,h-18,9);g.fillStyle=G(0,b,0,b+h,'#8fd8fa','#eafaff');g.fill(p);trong(p,()=>{for(const [q,r,c9] of[[.24,.42,'#8fd6b4'],[.78,.5,'#6cc888'],[.5,.3,'#a8e07a']])E(a+w*q,b+h*1.02,w*.36,h*r,c9);C(a+w*.76,b+h*.28,h*.1,'#ffe25e');for(const [q,r] of[[.26,.3],[.34,.26],[.42,.3]])E(a+w*q,b+h*r,w*.07,h*.07,'#ffffff');P([[a+w*.12,b+h],[a+w*.36,b],[a+w*.46,b],[a+w*.22,b+h]],'#ffffff40')});g.strokeStyle=vien(GO);g.lineWidth=1.8;g.stroke(p);L([[a+w/2,b+9],[a+w/2,b+h-9]],5,GO);L([[a+9,b+h/2],[a+w-9,b+h/2]],5,GO);hop(a-10,b+h-3,w+20,12,6,'#d98a58',2.2)};
const cauDoi=(a,b,w,h,chu,z,doc)=>{hop(a-w/2,b,w,h,Math.min(10,w*.3),DO,2.2);g.strokeStyle=VANG;g.lineWidth=1.4;g.beginPath();g.roundRect(a-w/2+3.4,b+3.4,w-6.8,h-6.8,Math.min(7,w*.22));g.stroke();chu.forEach((c,i)=>T(c,a,b+doc*.5+z*.6+i*doc,z,'#ffe28a'))};
const tham=(a,b,rx,ry)=>{E(a,b+4,rx+3,ry+3,'#5b2a6330');bau(a,b,rx,ry,DO,2.6);E(a,b,rx*.88,ry*.84,VANG);bau(a,b,rx*.8,ry*.74,'#ff6a6a',1.6);for(let i=0;i<10;i++){const u=i*.628;hoa(a+Math.cos(u)*rx*.6,b+Math.sin(u)*ry*.52,Math.max(2.4,ry*.06),'#ffe0a0','#ff8a3d',0)}};
const sanGo=(x0,y0,w,h)=>{R(x0,y0,w,h,'#c98256');const m=['#e8ab78','#e2a26f','#edb585'];for(let b=0,i=0;b<h;b+=26,i++)for(let a=-(i%3)*60;a<w;a+=180){const u=Math.max(0,a+1),v=Math.min(w,a+178);if(v-u<8)continue;box(x0+u,y0+b+1.4,v-u,23.4,5,m[(i*2+a/60+9|0)%3]);box(x0+u+6,y0+b+4,(v-u)*.4,2.4,1.2,'#ffffff45')}};
// phòng khách năm ngôi nhà: giữa phòng x=0, chân tường y=320
const phongTet=(ten,m)=>{R(-700,-40,1400,362,G(0,-40,0,262,sang(m,.42),sang(m,.12)));for(let a=-690;a<700;a+=46)for(let b=8;b<250;b+=42)hoa(a+(b%84>40?23:0),b,3.2,'#ffffff3c','#ffffff3c',0);
 hop(-720,22,1440,24,9,GO,2.4);R(-700,41,1400,3.4,VANG);hop(-720,256,1440,70,4,sang(GO,.16),2.2);for(let a=-690;a<700;a+=60)hop(a,267,50,44,10,sang(GO,.34),1.8);
 loiGach(-700,322,1400,100);tham(20,354,134,19);
 for(const d of[-232,232]){hop(d-13,44,26,274,8,DO,2.4);R(d-8,60,5,240,'#ffffff50');hop(d-18,44,36,14,6,VANG,2);hop(d-19,304,38,18,7,'#cfc3d6',2)}
 hop(-213,180,78,145,[30,30,8,8],GO,2.6);const k=new Path2D();k.roundRect(-203,190,58,132,[21,21,4,4]);g.fillStyle=G(0,190,0,322,'#4a5fc0','#a98ae0','#ffc0a0');g.fill(k);trong(k,()=>{bau(-160,212,8,8,'#fff2b0',1.4);E(-190,322,34,30,'#5a9a8a');E(-150,322,34,22,'#74b89a')});g.strokeStyle=vien(GO);g.lineWidth=1.8;g.stroke(k);
 for(const d of[-105,155]){hop(d-35,125,70,60,9,VANG,2.2);const q=hop(d-28,132,56,46,6,d<0?'#fff3dc':'#bfeaff',1.6);trong(q,()=>{if(d>0){bau(d+2,146,8,8,'#ff9a4a',1.4);doi(`M${d-40} 182Q${d-14} 150 ${d+8} 182Z`,'#6fc79a',150,182);doi(`M${d-8} 182Q${d+14} 156 ${d+38} 182Z`,'#4fb45e',156,182)}
  else [[-15,LAM],[15,LUC],[0,DO]].forEach(([p,c9],j)=>{const y=j==2?147:152;hop(d+p-8.5,y+6,17,30,7,c9,1.5);bau(d+p,y,7.6,7.4,'#ffe3cd',1.5);E(d+p,y-4.4,7.4,4,'#6a3a34');C(d+p-2.6,y+1,1,'#5a2a3a');C(d+p+2.6,y+1,1,'#5a2a3a')})})}
 bau(-105,92,22,22,GO,2.4);bau(-105,92,16.5,16.5,'#ffffff',1.6);for(let i=0;i<12;i++)C(-105+Math.cos(i*.524)*13,92+Math.sin(i*.524)*13,i%3?.9:1.6,'#8a4632');
 hop(138,69,44,50,8,'#ffffff',2);hop(138,69,44,15,[8,8,0,0],DO,1.8);T('TẾT',160,80.5,10,'#fff');T('1',160,113,27,DO);
 bienGo('Nhà '+ten,50,86,152,50,23,DO,'Lobster');for(const a of[-34.5,135.5])cauDoi(a,112,18,130,['福','祿','壽','安','康','春'],11.5,20);
 bong(50,322,76,6);hop(-16,224,132,96,12,'#c9714a',2.6);for(const a of[-5,57]){hop(a,240,48,66,9,'#e08a5a',1.9);bau(a+24,272,12,12,VANG,1.7);T('壽',a+24,276.4,12.5,'#a8432c')}hop(-24,214,148,15,7.5,'#e8a06a',2.3);loang(-14,217,60,3.4);
 for(const q of[-1,1])L([[50+q*17,196],[50+q*13,203]],3,'#c98a1a');hinh('M35 194H65Q66 214 57 215H43Q34 214 35 194Z',VANG,194,215,2.2);hop(31,188,38,8,4,sang(VANG,.3),2);
 for(const a of[86,104]){hop(a-7,209,14,7,3,VANG,1.6);hop(a-3.6,185,7.2,26,3,DO,1.6)}
 bau(8,214,23,4.6,'#ffe0a0',1.7);for(const [c9,a,b,r] of[['#ffc933',-6,203,9.4],['#6fc85a',12,204,10.4],['#ff9a3d',3,192,8.6],['#f4505a',22,208,6.6],['#a4e07a',-10,211,6]]){bau(a,b,r,r*.96,c9,1.7);E(a-r*.32,b-r*.4,r*.26,r*.2,'#ffffffb0')}
 bong(-67,322,48,5);for(const a of[-104,-38])que([[a+4,288],[a,318]],6,GO);hop(-115,276,96,13,6.5,'#e8a06a',2.2);hop(-104,251,31,27,7,'#5cb85a',2);R(-90.5,252,4,25,'#ffeaa0');R(-103,262.5,29,4,'#ffeaa0');bau(-52,276,19,5,DO,1.7);for(let i=0;i<9;i++)bau(-66+i*3.5,271-(i%2)*4,3.6,3.5,['#ff9a3d',VANG,'#ffffff','#8fd06a','#ff7a9a'][i%5],1);hinh('M-36 266Q-30 262 -24 266Q-20 274 -25 279H-35Q-40 274 -36 266Z','#ffffff',262,279,1.7);L([[-23,268],[-17,263]],2.6,'#e6dcee')};
const cayDao=()=>{bong(0,0,46,7);que([[0,0],[-6,-50],[4,-96]],12,'#a8683f');que([[-3,-56],[-40,-96]],7,'#a8683f');que([[-1,-66],[38,-104]],7,'#a8683f');tan([[-52,-116,30],[52,-120,30],[-28,-150,34],[28,-154,34],[0,-168,28],[0,-122,36]],'#ffa3c4',3);for(let i=0;i<40;i++){const u=rnd(i+3)*6.283,z=Math.sqrt(rnd(i+17))*.95;hoa(Math.cos(u)*74*z,-138+Math.sin(u)*46*z,i%3?5:6.4,i%3?'#fff0f6':'#ff6f9f','#ffb02e',i%3==0)}};
const cayDua=()=>{bong(0,0,38,6);const q=[[0,0],[8,-90],[-4,-190],[10,-244]];L(q,17,vien('#c99a66'));L(q,13,'#c99a66');for(let i=0;i<11;i++)L([[-5+i%2*3,-18-i*20],[10+i%2*2,-20-i*20]],2.4,'#94603f');
 for(let i=0;i<9;i++){const u=-3.5+i*.48,X=10+Math.cos(u)*100,Y9=-244+Math.sin(u)*52+(i==0||i==8?46:20),mx=10+Math.cos(u)*54,my=-266+Math.sin(u)*52;hinh(`M10 -248Q${mx-Math.sin(u)*10} ${my-13} ${X} ${Y9}Q${mx+Math.sin(u)*8} ${my+13} 10 -240Z`,i%2?'#4fae4a':'#7fd06a',-310,-190,2.4)}for(const a of[-5,10,25])bau(a,-234,10,10,'#a8683f',2)};
const bamboo=()=>{bong(0,0,60,6);for(let i=0;i<9;i++){const a=-46+i*11,s=(i-4)*9,d=-190-rnd(i)*46;que([[a,0],[a+s,d]],6.4,i%2?'#7fc24a':'#9ad85e');for(let j=1;j<6;j++)L([[a+s*j/6-4,d*j/6],[a+s*j/6+4,d*j/6]],2,'#4f9a3a')}for(let i=0;i<9;i++){const a=-46+i*11,s=(i-4)*9;for(let j=0;j<8;j++)E(a+s*(.35+j*.09)+(j%2?15:-15),-70-j*20,17,5,j%3?'#4fae4a':'#9ae07a',j%2?.5:-.5)}};
const nhaPho=i=>{const c=['#ffd9a0','#ffc4c0','#c4e8f5','#d8c8f8'][i],m=['#ea7350','#3fae97','#f0648a','#5a8fe0'][i];bong(0,0,106,8);const p=hop(-90,-262,180,262,12,c,3.2);trong(p,()=>{R(-90,-262,26,262,'#ffffff38');R(64,-262,26,262,'#6a144014')});hop(-99,-276,198,24,9,m,3);
 for(let r=0;r<2;r++)for(const a of[-68,20]){cuaSo(a,-232+r*76,48,48)}hop(-70,-50,140,50,8,'#8a5a4a',2.8);for(let j=0;j<5;j++)hop(-62+j*26,-40,20,17,4,[DO,VANG,LUC,LAM,CAM][j],1.6);for(let j=0;j<8;j++){const a=-96+j*24;hinh(`M${a} -84H${a+24}V-58A12 12 0 0 1 ${a} -58Z`,j%2?KEM:m,-84,-46,2)}bienGo(['TẠP HOÁ','PHỞ','BÁNH MỨT','HOA TẾT'][i],0,-12,118,30,19);for(const a of[-88,88])den(a,-104,1.15)};
const denDuong=()=>{bong(0,0,16,4);que([[0,0],[0,-206],[32,-214]],5.4,'#8d86a8');den(34,-178,1.5);L([[34,-214],[34,-204]],2.4,'#8a5a4a')};
const cocTieu=()=>{bong(0,1,27,6);hop(-23,-9,46,10,4,'#f2783a',2);const p=hinh('M-16 -8Q-9 -34 -5 -56Q0 -61 5 -56Q9 -34 16 -8Z','#ff8a3d',-60,-8,2.4);trong(p,()=>{R(-20,-36,40,13,'#ffffff');R(-20,-52,40,7,'#ffffff');E(-6,-28,2.4,18,'#ffffff80',.12)})};
const oGa=()=>{bau(0,0,69,16.5,'#6b6482',2.4);E(0,2,57,12,'#3f3652');E(-4,5,42,6.6,'#7a5f6a');for(let i=0;i<13;i++){const u=i*.483;bau(Math.cos(u)*63,Math.sin(u)*13.5,7,4,i%2?'#a9a2bf':'#c4bdd6',1.4)}};
const vungNuoc=()=>{tan([[-52,2,36,.4],[0,0,50,.36],[52,1,38,.4]],'#6cc4ee',2);E(-22,-5,34,5,'#e8faff90');E(38,2,18,3.4,'#e8faffa0');net('M-60 6q10 -5 20 0M30 9q10 -5 20 0',2,'#ffffffb0')};
const rom9=()=>{bong(0,2,78,10);const p=tan([[-38,-24,30,.86],[38,-24,30,.86],[0,-32,48,.86],[0,-14,60,.36]],'#ffcf5a',3);trong(p,()=>{for(let i=0;i<54;i++){const a=(rnd(i)-.5)*132,b=-4-rnd(i+5)*66;L([[a-10,b+rnd(i+2)*9],[a+10,b]],2.6,i%2?'#fff0a0b0':'#d9962c80')}});L([[-48,-14],[0,-8],[48,-14]],4.4,'#e2574a')};
const raoChan=()=>{bong(0,1,182,8);for(const a of[-140,132]){que([[a-16,0],[a+4,-70]],6,GO);que([[a+24,0],[a+4,-70]],6,GO)}for(const b of[-81,-43]){const p=hop(-182,b,364,28,9,'#ffffff',2.8);trong(p,()=>{for(let i=0;i<8;i++)P([[-190+i*54,b+28],[-164+i*54,b+28],[-146+i*54,b],[-172+i*54,b]],DO);R(-182,b,364,6,'#ffffff50')})}for(const a of[-140,140]){bau(a,-88,10,10,VANG,2.2);C(a-3,-91,3.2,'#fffb')}};
const xeTai=()=>{bong(0,2,112,12);for(const a of[-92,56])hop(a,-46,38,48,10,'#5b5070',2.8);const p=hop(-107,-242,214,200,18,'#36aef2',3.4);trong(p,()=>{R(-107,-242,214,14,'#ffffff60');R(-107,-74,214,20,KEM);R(-107,-78,214,5,VANG)});hop(-95,-226,91,146,9,'#5fc4fa',2.2);hop(4,-226,91,146,9,'#5fc4fa',2.2);for(const a of[-10,10])hop(a-3,-168,6,30,3,'#e6f4fc',1.6);
 for(const [t9,b,c] of[['CHỞ TẾT',-176,VANG],['VỀ NHÀ',-128,'#ffffff']]){g.font=phong9(t9,35);g.textAlign='center';g.lineJoin='round';g.strokeStyle=vien('#36aef2');g.lineWidth=7;g.strokeText(t9,0,b);T(t9,0,b,35,c)}hop(-111,-58,222,15,7,'#c9c3dc',2.4);for(const a of[-100,72])hop(a,-74,28,14,6,DO,2);hop(-29,-46,58,23,6,'#ffffff',2);T('51C-2027',0,-29.5,12.5,'#5a2a4a');for(const a of[-60,0,60])hoa(a,-250,9,HONG,'#ffb02e')};
const liXi=()=>{bong(0,1,24,5);g.save();g.translate(0,-36);g.rotate(-.12);hop(-23,-31,46,62,9,DO,2.8);hinh('M-23 -22V-24Q-23 -31 -15 -31H15Q23 -31 23 -24V-22Q12 -8 0 -6Q-12 -8 -23 -22Z','#ff6a6a',-31,-6,2);bau(0,-3,11,11,VANG,2);T('福',0,1.5,13,'#d02a3a');loang(-17,4,4,18,'80');g.restore()};
// xe máy nhìn từ sau, mặt đường ở y=0
const xeSau=c=>{hop(17,-35,11,26,5,'#c9c3dc',2);E(22.5,-33,4,2.6,'#5b5070');const b=hop(-9,-40,18,40,9,'#5b5070',2.4);trong(b,()=>{for(let i=0;i<5;i++)L([[-8,-5-i*8],[0,-9-i*8],[8,-5-i*8]],2,'#8a80a5')});que([[-31,-24],[31,-24]],4,'#8d86a8');for(const a of[-32,32])bau(a,-27,8.4,6,'#a8685a',2);
 const p=hinh('M-25 -72H25Q28 -52 18 -40Q13 -30 0 -30Q-13 -30 -18 -40Q-28 -52 -25 -72Z',c,-72,-30,2.8);trong(p,()=>{E(-16,-58,5,15,'#ffffff80',.2);R(-30,-38,60,10,'#6a144028')});hop(-26,-82,52,15,7.5,'#6a5a80',2.4);loang(-20,-79.5,30,3.6);hop(-14,-67,28,11,5.5,'#ff5a5a',2);loang(-10,-65,12,3.4,'b0');for(const a of[-23,23])bau(a,-60,5.4,4.6,'#ffb52e',1.8);hop(-15,-52,30,19,4.5,'#ffffff',1.8);T('29-X1',0,-44,7.4,'#5a2a4a');T('2027',0,-36,8,'#5a2a4a')};
const gaChay=t=>{bong(0,0,22,5);const c=Math.sin(t/45),v=vien('#ffd08a');for(const i of[-1,1])L([[i*5,-16],[i*5+c*i*9,0]],3.6,'#ff9a2b');for(const [a,b] of[[-40,-52],[-42,-40],[-34,-60]]){L([[-16,-32],[a,b+c*3]],10,vien('#3f9a8a'));L([[-16,-32],[a,b+c*3]],6,'#3fae97')}dan('gathan',-30,-72,74,64,()=>{hinh('M-24 -32Q-24 -14 0 -12Q18 -12 20 -32Q27 -40 27 -50Q26 -62 15 -61Q5 -60 5 -48Q-4 -44 -24 -32Z','#e8804a',-61,-12,2.4);hinh('M27 -52L39 -47L27 -43Z','#ffb52e',-52,-43,1.8);for(const [a,b] of[[8,-62],[14,-65],[20,-62]])bau(a,b,4.4,4.4,DO,1.6);bau(25,-39,3.6,5,DO,1.5);C(20,-51,3.2,'#3a2038');C(21.2,-52.2,1.3,'#fff');E(16,-44,3,2,HONG+'c0')});g.save();g.translate(-6,-30);g.rotate(c*.3);dan('gacanh',-18,-10,32,22,()=>bau(0,0,14,8.4,'#c9604a',2));g.restore()};
const quen=dau=>{for(const k of kho.keys())if(k.startsWith(dau))kho.delete(k)}; // bỏ hình không cần nữa
return{quen,DO,CAM,VANG,LUC,LAM,HONG,KEM,LA,GO,NGOI,KINH,MAUNHA,MAUMAI,tron,sang,toi,vien,dan,to,hop,bau,hinh,que,net,bong,loang,trong,tan,hoa,coi,cot,den,chau,quat,cuaVom,cuaSo,bienGo,co,cayXoai,xoai,gieng,cayHeo,dongCui,noiBanh,cotPhao,trau,mayTroi,chanTroi,ruong,luaBui,hangRao,loiGach,thamCo,soi,bongHoa,sanSoi,thuyen,banhXe,thanXe,quan,banNho,cayDao,cayDua,bamboo,nhaPho,denDuong,cocTieu,oGa,vungNuoc,rom9,raoChan,xeTai,liXi,xeSau,gaChay,doi,duongGach,duongDa,sanDinh,veBang,banGo,gheTua,cuaKinh,cauDoi,tham,sanGo,phongTet,LONG,thanTrau,dauTrau,
 chung:{roof,house,veCay,newBus,stall,hue,market,bridge,dinh,cayNeu,cayDa,dongRom,buNhin,benDo,ground}}})();
// Các hình có tên dùng chung với phần còn lại của game
Object.assign(globalThis,CANHVE.chung);
