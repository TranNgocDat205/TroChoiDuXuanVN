// Chó vàng ở Hội An: đầu to, tai vểnh, đuôi xoắn, vòng cổ đỏ đeo lục lạc. Thân, đầu, tai, đuôi, bốn chân là các khớp rời
// nên ngủ, ngồi, đi, chạy, sủa, mừng đều chuyển dần sang nhau. Vị trí và lúc đuổi nằm ở biến dog của game.js.
const CHO=(()=>{
const {P,V,N,M,E,G,que,bong,svg}=veVatPham.bo;
const LONG='#f4a93c',KEM='#fff1d6',TAI='#cf7a2c',MUC='#3a1626',DO='#f43b47',VANG='#ffc933',NET=1.9;
const DAY='M-17.5-2C-19-19 17-21 18.5-3C21 9 12 15.6 2 15.6C-9 15.6-16.5 9-17.5-2Z';
// ===== Các bộ phận, mỗi cái vẽ quanh khớp của nó =====
const mat=(x,q,k)=>k=='vui'?N(`M${x-3.6*q} .6Q${x}-5 ${x+3.6*q} .6`,MUC,2):k=='nham'||k=='ngu'?N(`M${x-3.6*q}-.8Q${x} 3 ${x+3.6*q}-.8`,MUC,1.9)
 :E(x,-.6,3.3*q,4.5,MUC)+E(x,1.6,2.3*q,1.9,'#b5642f')+E(x+1.1*q,-2.4,1.4*q,1.6,'#fff')+E(x-1.2*q,1.6,.8,.8,'#fff')+(k=='gian'?N(q==1?`M${x-4}-7.4L${x+4}-4.6`:`M${x-3.4}-4.6L${x+4}-7.4`,MUC,2.2):'');
const dau=k=>P(DAY,LONG,NET)
 +M('M1-15.6Q5-16 7.4-14.8Q7-7 11-2C19 2 18 12 8 14.6C-3 16.6-7 9-4 4Q1-3 1-15.6Z',KEM)+E(-5.4,-8.6,2.7,1.8,KEM)+E(12.6,-9,2.2,1.7,KEM)
 +mat(-4.6,1,k)+mat(12.4,.84,k)+E(-10.4,5.4,3.5,2.2,'#ff7f7f',.55)+E(16,4.6,2,1.9,'#ff7f7f',.5)
 +(k=='gian'?M('M-.6 7.6Q6 5.4 12.6 7.4Q12.6 14.8 6 14.8Q-.6 14.8-.6 7.6Z','#a81f45')+M('M1 7.2l1.8 3.4 1.8-3.9ZM8 6.4l1.8 3.8 1.7-3.4Z','#fff')+E(6,13,3.4,1.7,'#ff7f8e')
  :k=='vui'?P('M3.4 9Q3 16.6 6.6 16.8Q10.2 16.6 9.6 9Z','#ff7f8e',1.5)+N('M6.5 10.5v3.6','#d9506a',1)+N('M0 7.6Q3 11 6.4 8Q10 11 12.6 7.4',MUC,1.8)
  :N(k=='ngu'?'M2.6 8.6Q4.6 10 6.4 8.2Q8.4 10 10.4 8.4':'M1 8Q3.8 11 6.4 8Q9.4 11 11.8 7.8',MUC,1.7))
 +E(6.6,4.2,3.1,2.3,MUC)+E(5.8,3.5,1,.6,'#fff',.85)+N('M-10-13Q-6-16.4-2-16.6','#fff',2.4,.5);
const BO={ // [hàm vẽ, khung x, y, rộng, cao]
 than:[()=>P('M-19-3C-20-14-6-13 4-13C16-14 21-6 19 3C17 12 7 12-4 11.6C-15 12-18.6 6-19-3Z',LONG,NET)+M('M18 1C16 11 7 11-3 10.8C-8 10.8-11 9.6-13 7.4C-2 9 7 5 9-6Q16-8 18 1Z',KEM)+N('M-14-6.6Q-9-10-3-10.4','#fff',2.2,.45),-25,-19,50,36],
 vong:[()=>P('M-9-5Q0 2 9.6-5.6L11-1Q1 6.6-9.6 .4Z',DO,1.7)+V(3.4,4.6,3.7,3.7,VANG,1.6)+N('M1.4 5h4M3.4 5v2.4','#a8602a',1.1)+E(2.2,3.2,1,.8,'#fff',.8),-14,-9,30,21],
 chan:[()=>P('M-4.8-6C-6 2-4.8 5-4.6 9Q-5.6 14 0 14H4.4Q8.4 13.6 7 10Q5.8 8 4.6 7.6L5-6Z',LONG,NET)+M('M-3.9-1V-7.4Q0-9.4 4.1-7.4V-1Q0 1-3.9-1Z',LONG)+M('M-4 7.6Q0 6 4.2 7.8Q6.6 9 6.6 11Q6.4 13 4 13H0Q-4 13-3.8 9.4Z',KEM)+N('M1.4 11v1.8M4 10.8v1.8','#b8604e',1,.8),-10,-10,22,28],
 xa:[()=>P('M-4.8-6C-6 2-4.8 5-4.6 9Q-5.6 14 0 14H4.4Q8.4 13.6 7 10Q5.8 8 4.6 7.6L5-6Z','#dd9030',NET)+M('M-4 7.6Q0 6 4.2 7.8Q6.6 9 6.6 11Q6.4 13 4 13H0Q-4 13-3.8 9.4Z','#f0dcb8'),-10,-10,22,28],
 duoi:[()=>P('M3.4 3.4C-9 5-17-3-15.6-13C-14.4-22-3-24 0-16.6C1.6-11-4-7.6-7-11.4C-7.6-6-2-3.6 4-4.4Z',LONG,NET)+M('M-13.6-15C-12-21-3.6-21.6-1.4-16C-.4-11.8-4-9.4-6.4-12.4C-7-16-10.4-17-13.6-15Z',KEM),-20,-27,28,34],
 tai:[()=>P('M-6.4 4C-9-6-6-14 1-18C6-13 8.6-5 6.4 3.4Q0 7-6.4 4Z',LONG,NET)+M('M-2.8 1.6C-4-5-2-9.6 1-12.4C3.6-8.6 4.6-3.6 3.4 1.2Z','#ffa9a0'),-12,-22,24,32],
 cup:[()=>P('M-6.4 4C-9-5-7-11-1-13.6C6-15 11-9 12.4-1.6C8-3.4 7-1.4 6.4 3.4Q0 7-6.4 4Z',TAI,NET)+N('M-3.6-7.6Q2-10 7-6','#fff',1.6,.35),-12,-19,29,29]
};
for(const k of['mo','nham','ngu','vui','gian'])BO['dau'+k]=[()=>dau(k),-24,-24,50,46];
// ===== Dựng sẵn mỗi bộ phận thành ảnh (nét gấp 3), đánh khối sáng tối như các nhân vật =====
const kho={};let can=0,co=0;
for(const [ten,[ve,x,y,w,h]] of Object.entries(BO)){can++;const i=new Image();
 i.onload=()=>{const a=document.createElement('canvas');a.width=w*3;a.height=h*3;a.getContext('2d').drawImage(i,0,0,a.width,a.height);kho[ten]=a;co++};
 i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(ve,[x,y,w,h],0,0,ten=='than'||ten.startsWith('dau')?4:2.2).replace('width="100%" height="100%"',`width="${w*3}" height="${h*3}"`))}
const dan=(ten,x,y,q=0,a=1,b=1)=>{const k=BO[ten];g.save();g.translate(x,y);g.rotate(q);if(a!=1||b!=1)g.scale(a,b);g.drawImage(kho[ten],k[1],k[2],k[3],k[4]);g.restore()};

// ===== Dáng =====  tx, ty: tâm thân; q: thân ngả; dx, dy, dq: đầu so với vai; s, t: chân sau, chân trước; du: đuôi; tai: tai cụp ra sau
const DANG={
 dung:{tx:-3,ty:-20,q:0,dx:15,dy:-19,dq:0,s:-14,t:9,du:0,tai:0,co:0},
 ngoi:{tx:-3,ty:-19,q:-.62,dx:9,dy:-23,dq:0,s:-7,t:11,du:-.75,tai:0,co:.5},
 nam:{tx:-5,ty:-11.5,q:.03,dx:20,dy:-4.6,dq:.12,s:-6,t:16,du:-1,tai:.5,co:1},
 chay:{tx:-3,ty:-21,q:.05,dx:18,dy:-14,dq:.06,s:-14,t:10,du:.35,tai:.75,co:0},
 vuon:{tx:-5,ty:-16.5,q:.4,dx:21,dy:-6,dq:-.2,s:-15,t:17,du:.55,tai:.5,co:0} // mới dậy: chổng mông vươn vai
};
// lò xo: khớp nào cũng quá đà một chút rồi mới êm; đuôi, tai, đầu trễ theo thân
const mem={},lo=(n,dich,dt,w,z)=>{const N=Math.max(1,Math.ceil(dt/.008)),h=dt/N;let a=mem[n]||0,v=pv[n]||0;for(let i=0;i<N;i++){v+=((dich-a)*w*w-2*z*w*v)*h;a+=v*h}pv[n]=v;return mem[n]=a};
let day9=0,nguCu=true,tyCu=0;
const p={...DANG.nam},pv={};let q9=-1,u=0,di=0,tr=0,lx=null,ly=0,nhay=0;const hat=[];
const lai=(a,b,k)=>a+(b-a)*k,kep=(v,a,b)=>v<a?a:v>b?b:v,ty0=b=>p.ty-b;
function chan(ten,hx,hy,cx,cy){const a=cx-hx,b=cy-hy,l=Math.hypot(a,b);dan(ten,hx,hy,Math.atan2(-a,b),1,Math.max(.62,Math.min(1.35,l/13)))}
function ve(t){
 if(co<can)return;
 const dt=Math.min(60,t-tr||16)/1000;tr=t;
 if(lx===null){lx=dog.x;ly=dog.y}
 const d=Math.hypot(dog.x-lx,dog.y-ly);lx=dog.x;ly=dog.y;
 const duoi=dog.chase>0,vui=!duoi&&dog.vui>t,chay=d/dt>12,gan=Math.hypot(x-dog.x,Y-dog.y)<150,ngu=nap&&!duoi&&!chay&&!vui;
 di=lai(di,chay?1:0,1-Math.exp(-dt*11));u=(u+d/(duoi?52:34))%1;
 if(!chay&&!ngu&&gan&&Math.abs(x-dog.x)>14)dog.d=x<dog.x?-1:1; // thức mà có người lại gần thì quay ra nhìn
 q9+=(dog.d-q9)*Math.min(1,dt*13);
 if(nguCu&&!ngu&&!duoi&&!vui)day9=t+1500;nguCu=ngu;const vuon=t<day9&&!duoi&&!chay&&!vui&&!ngu;
 const dich=DANG[duoi?'chay':chay||vui?'dung':ngu?'nam':vuon?'vuon':'ngoi'],w9=duoi?17:ngu?6.5:vuon?8:11;for(const n in p){if(mem[n]===undefined)mem[n]=p[n];p[n]=lo(n,dich[n],dt,w9,.74)}
 if(!(p.co>=0))p.co=0;
 nhay=lai(nhay,vui?1:0,1-Math.exp(-dt*8));
 // nhịp: chạy đuổi thì hai chân trước, hai chân sau vươn thành cặp; đi thường thì chân chéo nhau
 const w=u*Math.PI*2,phi=duoi,buoc=phi?[0,.12,.5,.62]:[0,.5,.5,0],sai=(phi?11:7)*di;
 const bay=(phi?Math.abs(Math.sin(w))*4.4:Math.abs(Math.sin(w*2))*1.4)*di+Math.abs(Math.sin(t/95))*7*nhay;
 const tho=Math.sin(t/(ngu?620:380))*(ngu?.035:.018),nga=p.q+(phi?Math.sin(w+.6)*.13*di:0);
 const nhac=lo('nhac',kep((ty0(bay)-tyCu)/dt,-160,160),dt,20,.35);tyCu=ty0(bay);const re=lo('re',(chay?Math.min(1,d/dt/160):0)*(phi?1:.5),dt,13,.34);
 const cs=Math.cos(nga),sn=Math.sin(nga),tx=p.tx,ty=p.ty-bay,cho=(a,b)=>[tx+a*cs-b*sn,ty+a*sn+b*cs];
 const sau=cho(-12,5),truoc=cho(11,5);
 const ban=(i,x0,cx)=>{const v=((u+buoc[i])%1+1)%1;return[cx+x0+sai*(v<.5?1-4*v:4*v-3),(v<.5?0:-Math.sin((v-.5)*Math.PI*2)*(phi?7:4.6)*di)-Math.max(0,bay-3)*(1-di)-(phi?bay*.35:0)]};
 const S=lai(p.s,p.s+4,p.co),Tn=p.t+p.co*4;
 const c1=ban(0,3.4,p.s),c2=ban(1,0,p.s),c3=ban(2,3.6,p.t),c4=ban(3,0,p.t);
 // nằm: hai chân trước duỗi ra phía trước, chân sau gập dưới bụng
 const n=Math.max(0,p.co*2-1);if(n>0){for(const [c,a,b] of[[c1,3,-1],[c2,0,0],[c3,13,-2],[c4,9,0]]){c[0]=lai(c[0],(c===c1||c===c2?p.s+a:p.t+a),n);c[1]=lai(c[1],b,n)}}
 const vay=vui?Math.sin(t/48)*.55:duoi?Math.sin(t/70)*.12:ngu?Math.sin(t/900)*.05:Math.sin(t/(gan?70:210))*(gan?.42:.2);
 const goc=cho(-17,-4),sua=duoi&&t%520<250,vai=cho(9,-3),co9=cho(13,-7);
 const nghieng=!ngu&&!duoi&&!chay&&gan?Math.sin(t/900)*.16:0;
 const dx=lai(tx+p.dx,vai[0]+9,.25)+(sua?2.6:0)+(phi?Math.sin(w)*1.6*di:0),dy=ty+p.dy+(sua?-1.6:0)+tho*(ngu?24:30)-kep(nhac*.012,-2.4,2.4)*di,dq=p.dq+nghieng+(sua?-.16:0)+kep(nhac*.0007,-.12,.12)+(vuon?Math.sin(t/60)*.02:0)+(chay&&!phi?Math.sin(w*2)*.05:0);
 const mt=ngu?'ngu':vuon?'vui':duoi?(sua?'gian':'mo'):vui||(gan&&hold=='bánh')?'vui':t%3700<130?'nham':'mo',tr9=(!ngu&&t%5200<140?.35:0)+kep(nhac*.0032,-.45,.45);
 const tai=(ten,a,b,r)=>dan(ten,dx+a*Math.cos(dq)-b*Math.sin(dq),dy+a*Math.sin(dq)+b*Math.cos(dq),dq+r);
 g.save();g.translate(dog.x,dog.y);NGUOI_DONG.bong(2,0,36*(1+bay/60),8*(1+bay/60));{const l=NGUOI_DONG.lat(q9);g.translate(0,-(1-Math.abs(l))*5);g.scale(l,1)}
 {
  dan('duoi',...goc,p.du+vay+nga*.4-re*.5+kep(nhac*.0028,-.4,.4));
  chan('xa',sau[0]+3,sau[1],c1[0],c1[1]);chan('xa',truoc[0]+1.6,truoc[1],c3[0],c3[1]);
  dan('than',tx,ty,nga,1+tho*.4+(phi?Math.sin(w)*.075*di:0),1+tho-(phi?Math.sin(w)*.06*di:0));
  chan('chan',sau[0],sau[1],c2[0],c2[1]);chan('chan',truoc[0]-1,truoc[1],c4[0],c4[1]);
  tai('tai',9.4,-13,.3-p.tai*.95+tr9);
  dan('vong',lai(co9[0],dx-4,.5),lai(co9[1],dy+13,.5),nga*.4+dq*.4+.1);
  dan('dau'+mt,dx,dy,dq);tai('cup',-10.6,-11.4,-.42-p.tai*.7-tr9);
 }
 g.restore();
 // bụi chân khi rượt, tim khi được cho ăn
 if(duoi&&chay&&richFX()&&Math.random()<dt*16)hat.push({l:0,x:dog.x-dog.d*18,y:dog.y-1,vx:-dog.d*22,vy:-14,t:0,s:.45,r:3+Math.random()*3});
 if(vui&&Math.random()<dt*5)hat.push({l:1,x:dog.x+(Math.random()-.5)*44,y:dog.y-52,vx:(Math.random()-.5)*16,vy:-30,t:0,s:1.1,r:4+Math.random()*3});
 for(let i=hat.length-1;i>=0;i--){const h=hat[i];h.t+=dt;if(h.t>h.s){hat.splice(i,1);continue}h.x+=h.vx*dt;h.y+=h.vy*dt;const z=h.t/h.s;g.save();g.globalAlpha=1-z*z;
  if(h.l){g.translate(h.x,h.y);const r=h.r;g.beginPath();g.moveTo(0,r);g.bezierCurveTo(-r*2.1,-r*.4,-r*.9,-r*1.7,0,-r*.5);g.bezierCurveTo(r*.9,-r*1.7,r*2.1,-r*.4,0,r);g.lineWidth=2.4;g.strokeStyle='#fff';g.stroke();g.fillStyle='#ff4f76';g.fill()}
  else C(h.x,h.y,h.r*(1+z),'#e6cb98aa');g.restore()}
 if(ngu)for(let i=0;i<3;i++){const z=((t/2600+i/3)%1);g.save();g.globalAlpha=Math.sin(z*Math.PI);T('z',dog.x+dog.d*24+Math.sin(z*5+i)*4+z*8,dog.y-46-z*24,9+z*9,'#fff');g.restore()}
 else if(sua){g.lineJoin='round';g.lineWidth=5;g.strokeStyle='#5a2a1a';g.font="700 17px 'Be Vietnam Pro',sans-serif";g.textAlign='center';g.strokeText('Gâu!',dog.x+dog.d*26,dog.y-76);T('Gâu!',dog.x+dog.d*26,dog.y-76,17,'#fff')}
}
return{ve,san:()=>co>=can}
})();
