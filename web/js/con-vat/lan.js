// Con lân kiểu chibi: từng bộ phận được vẽ sẵn một lần rồi ghép lại, cử động liên tục theo nhịp trống.
// Gốc tọa độ là mặt đất dưới đầu lân, y âm là lên trên.
const LAN=(()=>{
const P=4,V='#7a1530',O=Math.PI*2;let q,bo=null;
const tao=(x,y,w,h,f)=>{const c=document.createElement('canvas');c.width=w*P;c.height=h*P;q=c.getContext('2d');q.setTransform(P,0,0,P,-x*P,-y*P);q.lineJoin=q.lineCap='round';f();return{c,x,y,w,h}};
const mau=(x0,y0,x1,y1,...c)=>{const m=q.createLinearGradient(x0,y0,x1,y1);c.forEach((s,i)=>m.addColorStop(i/(c.length-1),s));return m},tron=(x,y,r,...c)=>{const m=q.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r*1.05);c.forEach((s,i)=>m.addColorStop(i/(c.length-1),s));return m};
const hinh=(d,f,v=V,w=1.8)=>{const p=new Path2D(d);if(f){q.fillStyle=f;q.fill(p)}if(v){q.strokeStyle=v;q.lineWidth=w;q.stroke(p)}},bau=(x,y,a,b,f,v=V,w=1.8,r=0)=>{q.beginPath();q.ellipse(x,y,a,b,r,0,O);if(f){q.fillStyle=f;q.fill()}if(v){q.strokeStyle=v;q.lineWidth=w;q.stroke()}};
// cụm lông: viền chung bên ngoài, bên trong mềm không có nét
const long=(ds,c1='#fffdf4',c2='#f3d9a6')=>{for(const [x,y,r] of ds)bau(x,y,r,r,null,V,3.2);for(const [x,y,r] of ds)bau(x,y,r,r,tron(x,y,r,c1,c1,c2),null)};
const sao=(x,y,r,f)=>{q.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,k=i%2?r*.45:r;q.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k)}q.closePath();q.fillStyle=f;q.fill()};

function dung(){
 const than=tao(-8,-122,146,96,()=>{ // tấm vải lưng
  const D='M4 -46Q-2 -92 34 -104Q82 -118 114 -96Q132 -82 126 -44Q96 -36 64 -40Q30 -36 4 -46Z';
  hinh(D,mau(0,-112,0,-38,'#ff6a52','#ea2c40','#b3142f'));q.save();q.clip(new Path2D(D));
  for(let r=0;r<5;r++)for(let i=-1;i<10;i++){const x=i*15+(r%2)*7.5,y=-46-r*13+Math.sin(x/38)*-3;q.beginPath();q.moveTo(x-7.5,y-12);q.quadraticCurveTo(x-7.5,y+1,x,y+2);q.quadraticCurveTo(x+7.5,y+1,x+7.5,y-12);q.fillStyle=mau(0,y-12,0,y+2,'#fff0',r%2?'#ffb03c66':'#ff7f4a77');q.fill();q.strokeStyle='#ffc94d';q.lineWidth=1.5;q.stroke()}
  q.fillStyle=mau(0,-114,0,-86,'#fff7','#fff0');q.beginPath();q.ellipse(74,-104,44,9,.06,0,O);q.fill();
  q.fillStyle=mau(0,-66,0,-38,'#7a001800','#7a001866');q.fillRect(-10,-66,150,34);q.restore();hinh(D,null);
  // dải vàng và tua dưới gấu
  const ds=[];for(let i=0;i<17;i++)ds.push([6+i*7.4,-41+Math.sin(i*1.9)*1.2-(i>14?2:0),5.4]);long(ds,'#fffdf4','#f6d9a0');
  hinh('M4 -49Q34 -41 64 -45Q96 -41 126 -49',null,V,5.6);hinh('M4 -49Q34 -41 64 -45Q96 -41 126 -49',null,'#ffc93f',3.2);
  // bờm dọc sống lưng
  long([[30,-105,5],[42,-109,5.6],[55,-111.5,6],[69,-111.5,6],[83,-109,5.8],[96,-105,5.4],[108,-98,5]],'#fff3c4','#ffb733')});
 const duoi=tao(-6,-34,44,44,()=>{long([[6,-2,6],[13,-9,7],[20,-17,8],[26,-25,6.5]],'#fff3c4','#ffb733');long([[29,-20,4.5],[24,-10,4]],'#ff8b73','#d8203a')});
 const chan=s=>tao(-16,-8,32,58,()=>{ // ống quần lông và giày
  hinh('M-9 37Q-11 47 -13 47Q-14 41 -9 37Z',null,null);
  hinh('M-12 47Q-14 36 -3 35L8 35Q11 40 10 47Z',mau(0,35,0,47,'#ff5b56','#c01733'));hinh('M-13 47L11 47',null,'#fff3d8',2.6);bau(-5,37,3,3,tron(-5,37,3,'#fff','#ffc93f'),V,1.2);
  const tang=(y,a,b,c1,c2)=>{const ds=[];for(let i=0;i<5;i++)ds.push([-a+i*a/2,y+(i%2)*1.6,b]);long(ds,c1,c2)};
  hinh('M-7 -6H9L10 30H-9Z',s?'#e08f1c':'#ffb733');tang(28,9,4.6,'#fffdf4','#f3d9a6');tang(20,8.4,5,s?'#f0a62e':'#ffd766',s?'#c97a12':'#ff9f1f');tang(11,7.6,5,'#ff8b73',s?'#a8122b':'#d8203a');tang(2,7,5,s?'#f0a62e':'#ffd766',s?'#c97a12':'#ff9f1f');
  if(s){q.globalCompositeOperation='source-atop';q.fillStyle='#5a0f2a33';q.fillRect(-20,-10,40,60)}});
 const bom=tao(-66,-60,132,112,()=>{ // bờm quanh đầu, hai lớp
  const v=(n,a,b,r,l,c1,c2)=>{const ds=[];for(let i=0;i<n;i++){const k=i/n*O+l;ds.push([Math.cos(k)*a,-6+Math.sin(k)*b,r])}long(ds,c1,c2)};v(20,51,43,9,0,'#ffe08a','#ff9f1f');v(18,44,37,9.5,.17,'#fffdf4','#f3d9a6')});
 const mat=tao(-52,-52,104,84,()=>{
  const D='M-43 -2C-46 -32 -24 -43 0 -43C24 -43 46 -32 43 -2C42 15 28 21 0 21C-28 21 -42 15 -43 -2Z';
  hinh(D,tron(0,-10,48,'#ff7a5e','#f0344a','#c0172f'));q.save();q.clip(new Path2D(D));
  q.fillStyle=mau(0,-44,0,-24,'#fff8','#fff0');q.beginPath();q.ellipse(-6,-36,28,8,-.08,0,O);q.fill();
  // hoa văn mây hai bên trán
  for(const s of[-1,1]){for(const [m,w] of [[V,4.4],['#ffc93f',2.6]]){hinh(`M${s*13} -33Q${s*24} -41 ${s*33} -33Q${s*38} -27 ${s*33} -24Q${s*28} -23 ${s*29} -28`,null,m,w)}bau(s*33,5,7,4.4,'#ff9db455',null)}
  q.restore();hinh(D,null);
  // gương trán
  hinh('M0 -41Q9 -34 9 -28Q9 -20 0 -17Q-9 -20 -9 -28Q-9 -34 0 -41Z',mau(0,-41,0,-17,'#ffe27a','#f5a21f'));bau(0,-28,5,5.4,tron(0,-28,5.4,'#fff','#9fe6f2','#38a9c9'),V,1.3);
  // má và mũi
  for(const s of[-1,1]){bau(s*13,11,15,10.5,tron(s*13,11,15,'#fffdf4','#ffeec2','#f7cf83'));for(const [x,y] of [[10,12],[15,9],[19,13]])bau(s*x,y,.9,.9,'#c9822f',null)}
  hinh('M-9 -2Q0 -9 9 -2Q10 6 0 8Q-10 6 -9 -2Z',mau(0,-6,0,8,'#4fd6ab','#1a9a78'));bau(-3,-1.6,3,1.5,'#fff9',null,0,-.3);bau(-3.4,3,1.5,1.1,'#0d5a48',null);bau(3.4,3,1.5,1.1,'#0d5a48',null);
  // răng
  for(const s of[-1,1])hinh(`M${s*7} 20Q${s*10} 29 ${s*13} 20Z`,'#fff',V,1.3)});
 const mieng=tao(-28,14,56,30,()=>{hinh('M-24 15Q0 22 24 15Q24 41 0 42Q-24 41 -24 15Z','#5c0a22');q.save();q.clip(new Path2D('M-24 15Q0 22 24 15Q24 41 0 42Q-24 41 -24 15Z'));bau(0,38,14,9,mau(0,29,0,45,'#ff8fa5','#ec4a6c'),null);q.restore()});
 const ham=tao(-34,-6,68,42,()=>{ // hàm dưới và râu
  long([[-20,9,7],[-11,15,8],[0,18,9],[11,15,8],[20,9,7]],'#fffdf4','#f3d9a6');
  hinh('M-27 -1Q-14 6 0 6Q14 6 27 -1Q26 14 0 15Q-26 14 -27 -1Z',mau(0,-1,0,15,'#ff6a52','#c0172f'));hinh('M-25 1Q-13 8.5 0 8.5Q13 8.5 25 1',null,'#ffc93f',2.4);for(const x of[-9,9])hinh(`M${x-2.6} 5Q${x} -2 ${x+2.6} 5Z`,'#fff',V,1.1)});
 const trong=tao(-17,-18,34,36,()=>{bau(0,0,14.5,15.5,mau(0,-15,0,15,'#ffe27a','#f79f1c'));bau(0,.6,11.5,12.6,mau(0,-12,0,13,'#fff','#fff6ea'),V,1.2)});
 const nguoi=tao(-11,-12,22,24,()=>{bau(0,0,8,9.4,mau(0,-9,0,9,'#5a1d10','#c4560e','#ffb52e'),'#3a0d0a',1.5);bau(0,-.8,4.2,5,'#2a0a0c',null);sao(-2.6,-3.8,3.7,'#fff');bau(3,3.6,1.7,1.7,'#fffc',null)});
 const nham=tao(-17,-18,34,36,()=>{bau(0,0,14.5,15.5,mau(0,-15,0,15,'#ffe27a','#f79f1c'));bau(0,.6,11.5,12.6,mau(0,-12,0,13,'#ff6a52','#d8203a'),V,1.2);hinh('M-9 1Q0 9 9 1',null,'#3a0d0a',2.6);hinh('M-8 3L-11 6M0 6L0 9.5M8 3L11 6',null,'#3a0d0a',1.6)});
 const may=tao(-20,-10,40,20,()=>long([[-12,2,4.4],[-5.5,-1.6,5.2],[2.4,-2.4,5.2],[9.6,.4,4.4]],'#fffdf4','#f6d9a0'));
 const tai=tao(-8,-34,44,44,()=>{hinh('M-2 2Q2 -22 30 -28Q30 -4 8 8Z',mau(0,-28,14,6,'#5fe0b8','#1a9a78'));hinh('M4 0Q8 -15 24 -21Q22 -6 9 3Z','#ff9db4',null);long([[0,3,4.6],[5.5,6,4.4]])});
 const sung=tao(-10,-26,20,32,()=>{hinh('M-7 3Q-5 -10 0 -22Q5 -10 7 3Q0 6 -7 3Z',mau(-7,0,7,0,'#ffe98f','#f5a21f'));hinh('M-6 -2Q0 1 6 -2M-4.4 -9Q0 -6 4.4 -9',null,'#d9760f',1.5)});
 const cau=(c1,c2)=>tao(-9,-9,18,18,()=>{bau(0,0,6.4,6.4,tron(0,0,6.4,c1,c2));bau(-2.2,-2.6,1.8,1.2,'#fffb',null,0,-.5)});
 return{than,duoi,c0:chan(0),c1:chan(1),bom,mat,mieng,ham,trong,nguoi,nham,may,tai,sung,do:cau('#ff9aa8','#e0203f'),vang:cau('#fff0b0','#ffab24')}}

const ve=m=>g.drawImage(m.c,m.x,m.y,m.w,m.h);
const dat=(x,y,r,f,sx=1,sy=1)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(sx!=1||sy!=1)g.scale(sx,sy);typeof f=='function'?f():ve(f);g.restore()};
return{ve(a,t,hop){
 if(g===main){const z=g.getTransform(),X=z.a*a+z.e;if(X<-150*z.a||X>cv.width+80*z.a)return}
 const m=bo??=dung(),h=Math.min(1,hop/28),n=t/235,s=Math.sin,nhip=s(n);
 // cứ khoảng năm giây lại rũ đầu một lần
 const k=(t%5200)/900,ru=k<1?s(k*Math.PI):0,lac=s(t/640)*.07+s(t/38)*.075*ru;
 const mo=Math.max(h*.9,Math.pow(.5+.5*s(n*1.0+1.1),1.6)*(.62+.38*s(t/1700))),chop=(t%3300)<130||(t%7900)>7780;
 g.save();g.translate(a,322);g.scale(.92,.92);
 g.fillStyle='#0003';g.beginPath();g.ellipse(48,0,82*(1-h*.22),7*(1-h*.25),0,0,O);g.fill();
 g.translate(0,-hop);g.translate(110,0);g.rotate(h*.07);g.translate(-110,0);const nun=1-.025*nhip*(1-h);
 const cao=-46*nun,buoc=(x,i,p)=>{const b=s(n+p),l=Math.max(0,b)*5*(1-h);dat(x+s(n+p-.9)*2.2*(1-h),cao-l-1,(i<2?.38:-.38)*h+b*.07*(1-h),i%2?m.c1:m.c0,1,nun)};
 dat(124,-74+s(n+2.2)*2,s(n*1.5)*.22-.05,m.duoi);
 buoc(38,1,2.2);buoc(98,3,.6);buoc(22,0,-.6);buoc(112,2,3.4);
 // lưng gợn sóng từ đầu về đuôi
 {const T=m.than,c=12,w=T.w/c,cao=u=>s(n-u*3.1)*3.4*(.35+.65*s(Math.min(1,u*1.15)*Math.PI))+s(n)*1.2*(1-u);for(let i=0;i<c;i++){const y0=cao(i/c),k=(cao((i+1)/c)-y0)/w,x=T.x+i*w,e=i<c-1?.5:0;g.save();g.transform(1,k,0,1,0,y0-k*x);g.drawImage(T.c,i*w*P,0,(w+e)*P,T.h*P,x,T.y*nun,w+e,T.h*nun);g.restore()}}
 // đầu
 g.translate(-8,-82*nun+nhip*2.6-h*5);g.rotate(lac-h*.1);
 dat(0,0,-lac*.35+s(n-.8)*.02,m.bom,1+.012*s(n+1),1+.012*s(n+1));
 const vay=s(n*2-.5)*.13+ru*s(t/50)*.2;dat(38,-27,.1+vay,m.tai);dat(-38,-27,-.1-vay,m.tai,-1);
 g.save();g.translate(0,17);g.scale(1,.3+mo*.75);g.translate(0,-17);ve(m.mieng);g.restore();dat(0,17+mo*13,0,m.ham);
 const lo=s(n-1.1)*.12-lac*1.3;dat(0,-41,lo*.35,()=>{ve(m.sung);dat(s(n-1.4)*1.4,-25,0,m.do)});
 ve(m.mat);dat(-24,-44+s(n-1)*.9,0,m.vang);dat(24,-44+s(n-1.3)*.9,0,m.vang);
 const nx=s(t/1300)*2.4,ny=s(t/1750)*1.2+mo*-.8;for(const d of[-1,1])dat(d*20,-10,0,()=>{if(chop)return ve(m.nham);ve(m.trong);dat(nx-d*.8,ny+1.2,0,m.nguoi)});
 for(const d of[-1,1])dat(d*21,-25.5-mo*2.4,d*(.16-mo*.12),m.may,d);
 g.restore()}}})();
