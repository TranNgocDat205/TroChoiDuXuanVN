// Đàn vịt ở ao làng: con đầu đàn chọn chỗ rồi bơi tới, hai con sau bơi theo. Vịt luôn tiến về phía đang quay mặt.
// Mặt ao nhìn nghiêng nên chiều dọc bị ép lại; tính đường bơi trên mặt ao phẳng (u ngang, v dọc) rồi mới ép khi vẽ.
const danVit=(()=>{
const AO=[720,610],EP=.4,BAN=100; // tâm ao, độ ép chiều dọc, bán kính vùng bơi
const phang=(a,b)=>[a-AO[0],(b-AO[1])/EP];
const SEN=[[650,625],[780,590],[760,635]].map(p=>phang(...p));
const dan=[[-20,30],[-55,45],[-85,20]].map(([u,v],i)=>({u,v,h:0,toc:0,nghi:0,lan:0,to:i?.9:1.05,i}));
let dich=[60,-20],truoc=0;const song=[];
const goc=a=>Math.atan2(Math.sin(a),Math.cos(a));
const xa=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
function chonDich(c){for(let i=0;i<20;i++){const q=Math.random()*6.283,r=Math.sqrt(Math.random())*BAN*.85,p=[Math.cos(q)*r,Math.sin(q)*r];if(xa(p,[c.u,c.v])>60&&SEN.every(s=>xa(s,p)>38))return p}return[0,0]}
function boi(c,dt){
 // muốn đi đâu, nhanh chừng nào
 let mu,mv,toc;
 if(c.i){const t=dan[c.i-1],d=Math.hypot(t.u-c.u,t.v-c.v);mu=t.u-c.u;mv=t.v-c.v;toc=d<38?0:Math.min(26,(d-38)*.8+5);if(!toc&&Math.random()<dt*.1)c.lan=1.6;
  const n=dan[0],x=c.u-n.u,y=c.v-n.v;if(n.toc>3&&Math.hypot(x,y)<46&&x*Math.cos(n.h)+y*Math.sin(n.h)>0){const b=y*Math.cos(n.h)-x*Math.sin(n.h)<0?-1:1;mu=-Math.sin(n.h)*b;mv=Math.cos(n.h)*b;toc=15;c.lan=0}} // con đầu đàn đang bơi tới thì tránh sang bên
 else{mu=dich[0]-c.u;mv=dich[1]-c.v;toc=16;
  c.ket=c.nghi>0?0:(c.ket||0)+dt;if(c.ket>9){dich=chonDich(c);c.ket=0} // mãi chưa tới nơi thì đổi chỗ
  if(c.nghi>0){c.nghi-=dt;toc=0}
  else if(Math.hypot(mu,mv)<14){dich=chonDich(c);c.ket=0;c.nghi=.6+Math.random()*2.2;if(Math.random()<.6)c.lan=1.6;toc=0}}
 if(c.lan>0){c.lan=Math.max(0,c.lan-dt);toc=0}
 // tránh lá sen, bờ ao và con khác
 const d=Math.hypot(mu,mv)||1;mu/=d;mv/=d;
 const day=(p,r,f)=>{const a=c.u-p[0],b=c.v-p[1],k=Math.hypot(a,b)||1;if(k<r){mu+=a/k*(1-k/r)*f;mv+=b/k*(1-k/r)*f}};
 SEN.forEach(p=>day(p,46,4));dan.forEach(o=>o!=c&&day([o.u,o.v],36,c.i?2.6:1.2));
 const r=Math.hypot(c.u,c.v);if(r>BAN*.86){const k=(r-BAN*.86)/(BAN*.14)*2.5;mu-=c.u/r*k;mv-=c.v/r*k}
 // xoay người từ từ, đang quay gấp thì bơi chậm lại
 const lech=goc(Math.atan2(mv,mu)-c.h);if(toc>0)c.h=goc(c.h+Math.max(-1.7*dt,Math.min(1.7*dt,lech)));
 toc*=Math.max(.25,Math.cos(lech/2));c.toc+=(toc-c.toc)*Math.min(1,dt*1.8);
 c.u+=Math.cos(c.h)*c.toc*dt;c.v+=Math.sin(c.h)*c.toc*dt;
 dan.forEach(o=>{if(o==c)return;const a=c.u-o.u,b=c.v-o.v,k=Math.hypot(a,b)||1;if(k<30){const m=Math.min(30-k,(c.i?16:3)*dt)/k;c.u+=a*m;c.v+=b*m}}); // sát nhau quá thì nước đẩy dạt ra
 const n=Math.hypot(c.u,c.v);if(n>BAN){c.u*=BAN/n;c.v*=BAN/n}
 // gợn nước để lại phía sau
 c.vet=(c.vet||0)+c.toc*dt;if(c.vet>9||c.lan>0&&Math.random()<dt*3){c.vet=0;song.push({u:c.u-Math.cos(c.h)*10,v:c.v-Math.sin(c.h)*10,t:0})}}
function ve(c,t){
 const a=AO[0]+c.u,b=AO[1]+c.v*EP+Math.sin(t/520+c.i*2)*.7,cx=Math.cos(c.h),cy=Math.sin(c.h);
 g.save();g.translate(a,b);g.scale(c.to,c.to);
 const w=9.5+4.5*Math.abs(cx),lan=c.lan>0?Math.sin(Math.min(1,c.lan/1.6)*Math.PI):0; // nhìn dọc thì thân ngắn lại
 E(0,1,w+3,3.6,'#0c3a4a44');
 const dau=()=>{const m=1-lan,hx=cx*(w-2)+cx*lan*3,hy=-15*m+cy*2.5+lan*1;
  L([[cx*(w-6),-7],[hx,hy+2]],5.5,'#fff');if(lan>.75)return; // đầu đang ở dưới nước
  E(hx,hy,5.6,5.6,'#fff');
  if(cy>-.75){P([[hx+cx*4-cy*0,hy-2],[hx+cx*12,hy+1+cy*2.5],[hx+cx*4,hy+3]],'#ffae1a');if(Math.abs(cx)<.55)E(hx+cx*5,hy+2,3,2.1,'#ffae1a')
   if(Math.abs(cx)>.35)C(hx+cx*2.2,hy-1.6,1.2,'#111');else[-2.4,2.4].forEach(p=>C(hx+p,hy-1.6,1.1,'#111'))}};
 if(cy<0)dau();
 g.save();g.rotate((cx<0?-1:1)*lan*.35);
 P([[-cx*(w-5),-10],[-cx*(w+5),-13-lan*4],[-cx*(w-2),-3]],'#f1efe6'); // đuôi
 E(0,-6,w,7.6,'#fff');E(-cx*2,-6.5,w*.62,4.6,'#ebe8dc');E(-cx*2,-7.6,w*.55,3.6,'#fbfaf5');
 g.restore();if(cy>=0)dau();
 g.strokeStyle='#ffffff88';g.lineWidth=1.2;g.beginPath();g.ellipse(0,1,w+1,3.2,0,.15,3);g.stroke();
 g.restore()}
return t=>{const dt=Math.min(.05,Math.max(0,(t-truoc)/1000));truoc=t;
 dan.forEach(c=>boi(c,dt));
 for(let i=song.length-1;i>=0;i--)if((song[i].t+=dt)>1.7)song.splice(i,1);
 g.save();g.beginPath();g.ellipse(...AO,140,54,0,0,7);g.clip();g.lineWidth=1.1;
 for(const q of song){const k=q.t/1.7;g.strokeStyle=`rgba(255,255,255,${.4*(1-k)})`;g.beginPath();g.ellipse(AO[0]+q.u,AO[1]+q.v*EP,4+k*17,(4+k*17)*EP,0,0,7);g.stroke()}
 g.restore();
 [...dan].sort((a,b)=>a.v-b.v).forEach(c=>ve(c,t))}
})();
