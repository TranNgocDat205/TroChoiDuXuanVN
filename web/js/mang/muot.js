// Làm mượt đường đi của người chơi khác. Vị trí về khoảng 10 lần mỗi giây, lúc sớm lúc muộn tuỳ mạng.
// Mỗi vị trí kèm giờ của máy gửi (c), nhờ đó dựng lại đúng nhịp đi thật: chiếu lại chậm hơn thực tế một chút
// (mạng càng chập chờn thì càng chậm, từ 0,13 tới 0,6 giây) và nối đều giữa hai vị trí đã biết.
//   MUOT.them(o, tin, luc)  nhận một vị trí {x, y, d, f, c, w}, luc = giờ máy mình lúc nhận
//   MUOT.vt(o, luc)         tính chỗ vẽ ở khung hình này: o.sx, o.sy, o.sd, o.sf, o.di (đang đi), o.quang (quãng đường)
globalThis.MUOT=(()=>{
const TOC=.2,NHIP=100; // tốc độ đi bộ (đơn vị/ms) và nhịp gửi
const kep=(v,a,b)=>v<a?a:v>b?b:v;
function dau(o,p){o.dem=[p];o.tre=[];o.lech=null;o.ex=o.ey=0;o.sx=p.x;o.sy=p.y;o.sd=p.d;o.sf=p.f;o.toc=0;o.quang??=0;o.di=false;o.truoc=null}
function them(o,m,luc){
 const p={c:Number.isFinite(m.c)?m.c:luc,x:m.x,y:m.y,d:m.d,f:m.f,w:m.w>0},cu=o.dem?.at(-1);
 if(!cu||p.c<cu.c-2000)return dau(o,p),do9(o,luc-p.c);
 // máy chủ gửi lại vị trí cũ, hoặc máy gửi đời cũ không kèm giờ mà vẫn đứng yên
 if(p.c<=cu.c||m.c==null&&p.x==cu.x&&p.y==cu.y&&p.d==cu.d&&p.f==cu.f&&p.w==cu.w)return;
 const gap=p.c-cu.c,xa=Math.hypot(p.x-cu.x,p.y-cu.y);
 const a=o.truoc!=null&&luc-o.truoc<300&&cho(o,o.truoc); // lâu không vẽ (đang ở màn khác) thì khỏi nối
 if(xa>200&&(xa/gap>.6||gap>1500))dau(o,p); // dịch chuyển tức thì (qua cổng, ngồi vào bàn)
 else{
  // đứng yên thì không gửi gì; lúc đi lại phải giữ chỗ cũ tới sát lúc bắt đầu đi, không trôi từ từ suốt quãng nghỉ
  const bat=p.c-Math.max(xa/TOC,NHIP);if(bat>cu.c+60)o.dem.push({...cu,c:bat,w:p.w});
  o.dem.push(p);if(o.dem.length>40)o.dem.splice(0,o.dem.length-40)}
 do9(o,luc-p.c);
 // đã đoán trước một đoạn mà tin mới nói khác: nhích dần về, không giật
 if(a&&o.truoc!=null){const b=cho(o,o.truoc);o.ex+=a.x-b.x;o.ey+=a.y-b.y;if(Math.hypot(o.ex,o.ey)>160)o.ex=o.ey=0}}
// độ trễ của từng tin: nhỏ nhất là đường truyền lúc thông, phần dôi ra là độ chập chờn
function do9(o,t){o.tre.push(t);if(o.tre.length>60)o.tre.shift();const s=[...o.tre].sort((a,b)=>a-b);o.dich=s[0]+kep(NHIP+25+s[Math.floor((s.length-1)*.95)]-s[0],130,600);if(o.lech==null||Math.abs(o.dich-o.lech)>1500)o.lech=o.dich}
function cho(o,luc){const T=luc-o.lech,ds=o.dem,n=ds.length;let i=n-1;while(i>0&&ds[i].c>T)i--;const a=ds[i],b=ds[i+1];
 if(b&&T>a.c){const k=(T-a.c)/(b.c-a.c);return{x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,d:b.d,f:b.f}}
 // hết tin mà người kia đang đi: đoán tiếp một quãng ngắn theo hướng cũ
 const z=ds[i-1];if(!b&&a.w&&z&&a.c-z.c<400){const k=Math.min(160,T-a.c)/(a.c-z.c);if(k>0)return{x:a.x+(a.x-z.x)*k,y:a.y+(a.y-z.y)*k,d:a.d,f:a.f}}
 return a}
function vt(o,luc){
 const dt=o.truoc==null?0:kep(luc-o.truoc,0,200);
 // đổi độ trễ từ từ: chiếu nhanh hoặc chậm hơn tối đa 12%, mắt không nhận ra
 o.lech+=kep(o.dich-o.lech,-.12*dt,.12*dt);o.truoc=luc;
 const p=cho(o,luc),g=Math.exp(-dt/110);o.ex*=g;o.ey*=g;const x=p.x+o.ex,y=p.y+o.ey,di=Math.hypot(x-o.sx,y-o.sy);
 if(dt>0){o.toc+=(di/dt-o.toc)*(1-Math.exp(-dt/45));o.di=o.toc>(o.di?.02:.045)}
 if(di<120)o.quang+=di*.052;o.sx=x;o.sy=y;o.sd=p.d;o.sf=p.f;return o}
return{them,vt}})();
