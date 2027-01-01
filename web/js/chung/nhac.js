// Nhạc nền và tiếng nhận lì xì. Sáu bản đầu do game tự chơi bằng Web Audio (tự soạn, không dùng file);
// muốn thêm mp3 thì bỏ file vào thư mục web/nhac/ và khai báo trong web/nhac/danh-sach.js
(()=>{
// ===== Nhạc cụ: mỗi hàm nhận (đích, nốt midi, lúc phát, độ dài, độ to) =====
const hz=m=>440*2**((m-69)/12);
function nhacCu(ctx){
 const sr=ctx.sampleRate,kho=new Map();
 const on=ctx.createBuffer(1,sr*2,sr),od=on.getChannelData(0);for(let i=0;i<od.length;i++)od[i]=Math.random()*2-1;
 const gain=(v=0)=>{const a=ctx.createGain();a.gain.value=v;return a};
 const loc=(type,f,Q=.7)=>{const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=Q;return b};
 // dây gảy (Karplus–Strong), tính một lần cho mỗi nốt rồi dùng lại
 const DAY={tranh:[1.7,.75,1.5],guitar:[2.2,.3,1.8],tram:[1.5,.1,1.4]}; // [độ ngân, độ sáng, số giây]
 function day(m,k){const id=k+m;if(kho.has(id))return kho.get(id);
  const [ngan,sang,giay]=DAY[k],p=sr/hz(m),n=Math.round(sr*giay),b=ctx.createBuffer(1,n,sr),y=b.getChannelData(0),D=p-.5,di=Math.floor(D),fr=D-di,gg=10**(-3*p/(sr*ngan));
  let lp=0,dinh=0;for(let i=0;i<n;i++){let v=0;if(i<p){lp+=(Math.random()*2-1-lp)*sang;v=lp}
   if(i>di+2){const a=y[i-di]*(1-fr)+y[i-di-1]*fr,c=y[i-di-1]*(1-fr)+y[i-di-2]*fr;v+=gg*.5*(a+c)}y[i]=v;dinh=Math.max(dinh,Math.abs(v))}
  const het=sr*.12;for(let i=0;i<n;i++)y[i]*=.9/dinh*Math.min(1,(n-i)/het);
  kho.set(id,b);return b}
 const gay=k=>(o,m,t,d,v)=>{const s=ctx.createBufferSource(),a=gain(v);s.buffer=day(m,k);s.connect(a).connect(o);s.start(t)};
 const xi=(o,t,d,v,type,f,Q)=>{const s=ctx.createBufferSource(),a=gain(),b=loc(type,f,Q);s.buffer=on;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(a).connect(o);s.start(t,Math.random());s.stop(t+d)};
 const dao=(o,type,f,t,d,v,ra=o)=>{const s=ctx.createOscillator(),a=gain();s.type=type;s.frequency.value=f;s.connect(a).connect(ra);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.start(t);s.stop(t+d);return s};
 // tiếng ngân có rung; hoa: độ to từng hoạ âm, gộp vào một bộ dao động cho nhẹ máy
 const song=h=>{const id='s'+h;if(!kho.has(id))kho.set(id,ctx.createPeriodicWave(new Float32Array(h.length+1),new Float32Array([0,...h]),{disableNormalization:true}));return kho.get(id)};
 function ngan(o,f,t,d,v,{hoa,type='sine',vao=.05,ra=.09,rung=.008,luot=1,tat=0}){
  const a=gain(),het=t+d+ra,lfo=ctx.createOscillator();lfo.frequency.value=5.4;
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+vao);
  if(tat){a.gain.setTargetAtTime(0,t+vao,tat);a.gain.setTargetAtTime(0,t+d,.12)}else{a.gain.setValueAtTime(v,t+Math.max(vao,d));a.gain.linearRampToValueAtTime(0,het)}
  const cuoi=tat?t+d+.6:het;
  const s=ctx.createOscillator(),r=ctx.createGain();if(hoa)s.setPeriodicWave(song(hoa));else s.type=type;s.frequency.setValueAtTime(f*luot,t);if(luot!=1)s.frequency.exponentialRampToValueAtTime(f,t+.09);
  r.gain.setValueAtTime(0,t);r.gain.linearRampToValueAtTime(f*rung,t+Math.min(.45,d*.8)+.01);lfo.connect(r).connect(s.frequency);s.connect(a);s.start(t);s.stop(cuoi);
  lfo.start(t);lfo.stop(cuoi);a.connect(o);return a}
 return{tranh:gay('tranh'),guitar:gay('guitar'),tram:gay('tram'),
  sao:(o,m,t,d,v)=>{ngan(o,hz(m),t,d*.94,v,{hoa:[1,.22,.07]});xi(o,t,.09,v*.35,'bandpass',hz(m)*2,2)},
  nhi:(o,m,t,d,v)=>{const b=loc('lowpass',2300,1),e=loc('peaking',950,1.2);e.gain.value=5;b.connect(e).connect(o);ngan(b,hz(m),t,d*.95,v*.5,{type:'sawtooth',vao:.045,rung:.011,luot:.965})},
  ken:(o,m,t,d,v)=>{const b=loc('bandpass',1500,.8);b.connect(o);ngan(b,hz(m),t,d*.86,v*1.2,{type:'sawtooth',vao:.018,ra:.05,rung:.007,luot:.98})},
  bau:(o,m,t,d,v)=>ngan(o,hz(m),t,Math.max(.35,d*1.15),v,{hoa:[1,.34,.1,.05],vao:.012,rung:.012,luot:d>.4?.945:1,tat:Math.max(.35,d*.7)}),
  chuong:(o,m,t,d,v)=>[[1,1,2.4],[2.76,.42,1.3],[5.4,.2,.6]].forEach(([k,a,g])=>dao(o,'sine',hz(m)*k,t,g,v*a)),
  cai:(o,m,t,d,v)=>{const s=dao(o,'sine',150,t,.5,v);s.frequency.exponentialRampToValueAtTime(58,t+.12);xi(o,t,.06,v*.4,'lowpass',900)},
  con:(o,m,t,d,v)=>{const s=dao(o,'triangle',300,t,.16,v*.7);s.frequency.exponentialRampToValueAtTime(190,t+.08);xi(o,t,.07,v*.3,'bandpass',1500)},
  cac:(o,m,t,d,v)=>{dao(o,'square',820,t,.035,v*.25);xi(o,t,.03,v*.5,'bandpass',2600,2)},
  mo:(o,m,t,d,v)=>{dao(o,'sine',760,t,.09,v*.8);dao(o,'sine',1130,t,.05,v*.3)},
  senh:(o,m,t,d,v)=>{dao(o,'sine',2350,t,.05,v*.4);xi(o,t,.025,v*.4,'highpass',4000)},
  choe:(o,m,t,d,v)=>{xi(o,t,.75,v*.5,'highpass',5200);[2130,3170,4290].forEach(f=>dao(o,'square',f,t,.4,v*.035))},
  xu:(o,m,t,d,v)=>{dao(o,'sine',hz(m),t,.28,v);dao(o,'sine',hz(m)*1.502,t+.045,.34,v*.8);dao(o,'sine',hz(m)*3.01,t,.08,v*.35)},
  phao:(o,m,t,d,v)=>{xi(o,t,.055,v,'bandpass',1800+Math.random()*1600,.8);xi(o,t,.13,v*.35,'lowpass',700)}}}
// tiếng vang nhẹ cho cả dàn
function vang(ctx){const n=ctx.sampleRate*.9|0,b=ctx.createBuffer(2,n,ctx.sampleRate),c=ctx.createConvolver();
 for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2.4}c.buffer=b;return c}

// ===== Bản nhạc =====
// m: giai điệu, mỗi ô nhịp 8 bước; số là bậc trong thang năm nốt (6 = bậc 1 lên quãng tám), "-" ngân tiếp, "." nghỉ
// h: hợp âm từng ô nhịp; ray/tram: kiểu rải và nốt trầm (số thứ tự nốt trong hợp âm); go: tiếng gõ, 16 bước mỗi ô nhịp
const TRUONG=[0,2,4,7,9],HOP={I:[0,4,7],vi:[-3,0,4],IV:[-7,-3,0],V:[-5,-1,2],ii:[2,5,9]};
const BAN=[
{id:'sang',ten:'Sáng mùng Một',ta:'Tươi vui, đàn tranh và sáo',bpm:112,goc:67,thang:TRUONG,hop:HOP,to:1.5,
 giai:[['tranh',.5,0]],ray:['tranh',.17,-12,'0 2 3 2 4 2 3 2'],tram:['tram',.4,-24,'0 . . . 2 . . .'],go:{mo:'x.......x.....x.',senh:'....x.......x...'},
 doan:{A:{m:'3 - 4 5 6 - 5 4|5 4 3 2 3 - - .|2 - 3 4 5 - 4 3|2 3 1 2 1 - - .',h:'I vi V I'},A2:{m:'3 - 4 5 6 - 8 7|6 5 4 5 6 - - .|8 7 6 5 6 5 4 3|2 4 3 2 1 - - .',h:'I IV vi I'},
  B:{m:'6 - - 5 6 7 8 -|7 6 5 - 4 - - .|5 - - 4 5 6 7 -|6 5 4 - 3 - - .',h:'IV V vi I',them:[['sao',.15,0]]},B2:{m:'8 - 8 7 6 - 5 6|7 - 6 5 4 - - .|3 4 5 6 5 4 3 2|1 2 3 2 1 - - .',h:'vi V IV I',them:[['sao',.15,0]]}},form:'A A2 B A2 B B2 A A2'},
{id:'hoi',ten:'Hội làng',ta:'Rộn ràng, đàn nhị và trống',bpm:132,goc:62,thang:[0,2,5,7,9],hop:{D:[0,7,12],E:[2,5,9],G:[-7,-3,0]},to:0.85,
 giai:[['nhi',.3,12]],ray:['tranh',.2,0,'0 . 1 2 . 1 2 .'],tram:['tram',.4,-12,'0 . . 0 1 . 0 .'],go:{cai:'X.....x.X.......',con:'..x.x.....x.x.xx',mo:'x...x...x...x...'},
 doan:{T:{m:'.|.|.|.',h:'D D D D',go:{cai:'X..X..X.X..X..X.',con:'..x..x..xx.x.xxx',cac:'x...x...x...x.x.'},khong:'ray'},A:{m:'1 1 2 3 4 - 4 .|5 4 3 4 2 - 2 .|3 3 4 5 6 - 5 4|3 4 2 3 1 - 1 .',h:'D E G D'},
  B:{m:'6 - 6 5 4 5 6 .|5 - 5 4 3 4 5 .|4 5 4 3 2 3 4 3|2 1 2 3 1 - - .',h:'D G E D'},C:{m:'4 . 4 . 5 4 3 4|5 . 5 . 6 5 4 5|6 7 6 5 4 5 4 3|2 3 4 2 1 - 1 .',h:'D G D D',them:[['tranh',.3,12]]}},form:'T A A B C A B C A'},
{id:'lan',ten:'Múa lân',ta:'Sôi động, trống cái và chũm choẹ',bpm:126,goc:65,thang:TRUONG,hop:{I:[0,7,12]},to:0.85,
 giai:[['ken',.3,0]],tram:['tram',.3,-24,'0 . . . 0 . . .'],go:{cai:'X..X..X.X.X.....',con:'.xx.xx.x.x.xx.xx',choe:'x.......x.......',cac:'....x.......x...'},
 doan:{T:{m:'.|.|.|.',h:'I I I I',go:{cai:'X..XX.X.X..XX.X.',con:'.xx..x.x.xx..xxx',choe:'x...x...x...x.x.'}},R:{m:'.|.|.|.',h:'I I I I',go:{cai:'X.......X...X.X.',con:'xxxxxxxx........',cac:'........x.x.x.x.',choe:'x.......x...x.x.'},khong:'tram'},
  K:{m:'1 . 1 2 4 - 4 5|4 2 1 2 1 - . .|4 . 4 5 6 - 6 5|4 5 4 2 4 - . .',h:'I I I I'},L:{m:'6 . 6 5 4 5 6 .|7 6 5 4 5 - . .|6 5 4 2 4 5 4 2|1 2 4 2 1 - . .',h:'I I I I'}},form:'T K L R K L T K L'},
{id:'cho',ten:'Chợ quê',ta:'Nhí nhảnh, đàn bầu và sênh',bpm:118,goc:65,thang:TRUONG,hop:HOP,to:0.85,
 giai:[['bau',.3,0]],ray:['tranh',.2,-12,'. 1 . 2 . 1 . 2'],tram:['tram',.45,-24,'0 . . . 2 . . .'],go:{senh:'x..x..x.x..x..x.',mo:'....x.......x.x.',con:'x.......x.......'},
 doan:{A:{m:'5 . 3 . 4 5 3 .|2 . 3 . 1 - . .|2 . 4 . 3 4 5 .|4 3 2 . 3 - . .',h:'vi I V I'},B:{m:'6 5 6 . 5 3 5 .|4 3 4 . 2 - . .|3 4 5 6 5 4 3 2|1 . 2 . 1 - . .',h:'vi V I I',them:[['tranh',.25,12]]},
  C:{m:'6 - 7 6 5 - 3 5|6 - 5 - 4 - . .|5 - 6 5 4 - 2 4|3 2 1 2 1 - . .',h:'IV I ii I'}},form:'A A B C A B C A'},
{id:'giao',ten:'Đêm giao thừa',ta:'Êm và lắng, đàn bầu và chuông',bpm:66,goc:57,thang:[0,3,5,7,10],hop:{i:[0,3,7],III:[3,7,10],v:[-5,-2,2],VI:[-4,0,3],VII:[-2,2,5]},to:0.85,
 giai:[['bau',.32,12]],ray:['tranh',.13,0,'0 1 2 3 4 3 2 1'],tram:['tram',.4,-12,'0 . . . . . . .'],go:{chuong:'x...............'},
 doan:{A:{m:'1 - - - 3 - 4 -|5 - - - 4 - - -|6 - - 5 4 - 3 -|4 - - - - - . .',h:'i III i v'},B:{m:'6 - - - 7 - 6 5|4 - 5 - 6 - - -|5 - 4 3 2 - 3 -|1 - - - - - . .',h:'VI i III i'},
  C:{m:'3 - 4 - 5 - - 6|5 - - - 3 - - -|4 - 3 2 1 - 2 3|1 - - - - - . .',h:'VII VII i i',them:[['sao',.06,12]]}},form:'A B C B A'},
{id:'caphe',ten:'Cà phê chiều xuân',ta:'Thư giãn, guitar và sáo nhẹ',bpm:84,goc:72,thang:TRUONG,hop:{I:[0,4,7,11],vi:[-3,0,4,7],IV:[-7,-3,0,4],V:[-5,-1,2,5],ii:[2,5,9,12]},to:1.15,
 giai:[['sao',.13,0]],ray:['guitar',.3,-12,'. 1 2 3 . 2 1 2'],tram:['guitar',.45,-24,'0 . . . 0 . . .'],go:{senh:'....x.......x..x'},
 doan:{G:{m:'.|.|.|.',h:'I vi IV V'},A:{m:'5 - - 4 3 - 4 -|5 - - - . . 3 4|5 - 6 - 5 - 4 3|2 - - - . . . .',h:'I vi IV V'},A2:{m:'3 - - 4 5 - 3 -|2 - 3 - 1 - - -|1 2 3 - 2 - 1 2|1 - - - - - . .',h:'I vi ii I'},
  B:{m:'6 - - 5 6 - 7 -|8 - 7 - 5 - - -|6 - 5 4 3 - 4 -|2 - - - . 2 3 4',h:'IV vi IV V'}},form:'G A A2 B A2'}];
// đổi bản nhạc thành danh sách tiếng [bước 1/16, nhạc cụ, nốt, số bước, độ to]
function soan(b){const ds=[];let s=0;
 for(const ten of b.form.split(' ')){const d=b.doan[ten],o=d.m.split('|'),h=d.h.split(' ');let cuoi=[];
  const giai=[...b.giai,...(d.them||[])],go=d.go||b.go,rai=(L,hop,k,dai)=>{if(!L||d.khong==k)return;const [nc,to,dich,mau]=L;
   mau.split(' ').forEach((q,i)=>{if(q=='.')return;const n=+q,l=hop.length;ds.push([s+i*2,nc,b.goc+dich+hop[n%l]+12*(n/l|0),dai,to*(i?.85:1)])})};
  o.forEach((nhip,k)=>{const hop=b.hop[h[k]];
   nhip.split(' ').forEach((q,i)=>{if(q=='-')return cuoi.forEach(e=>e[3]+=2);cuoi=[];if(q=='.')return;const n=+q-1,not=b.goc+b.thang[n%5]+12*(n/5|0);
    for(const [nc,to,dich] of giai){const e=[s+i*2,nc,not+dich,2,to*(i%4?.88:1)];ds.push(e);cuoi.push(e)}});
   rai(b.ray,hop,'ray',2);rai(b.tram,hop,'tram',4);
   for(const nc in go)[...go[nc]].forEach((q,i)=>q!='.'&&ds.push([s+i,nc,nc=='chuong'?b.goc+12+hop[0]:0,1,(q=='X'?.55:.3)*({chuong:.35,senh:.45,mo:.5,choe:.4,cac:.7}[nc]||1)]));
   s+=16})}
 return{ds:ds.sort((a,c)=>a[0]-c[0]),dai:s,buoc:15/b.bpm}}

// ===== Bộ phát =====
const NHO='tet-nhac',mp3=(Array.isArray(window.NHAC_MP3)?window.NHAC_MP3:[]).filter(m=>m&&m.file).map(m=>({id:'mp3:'+m.file,ten:String(m.ten||m.file),ta:'File của bạn',file:'nhac/'+encodeURIComponent(m.file)}));
const DS=[...BAN,...mp3];
let cd={id:'sang',to:5,bat:true,luot:false};try{Object.assign(cd,JSON.parse(localStorage.getItem(NHO)))}catch(e){}
if(!DS.some(b=>b.id==cd.id))cd.id=DS[0].id;cd.to=Math.max(1,Math.min(10,+cd.to||5));
const luu=()=>{try{localStorage.setItem(NHO,JSON.stringify(cd))}catch(e){}};
const hong=new Set(); // file mp3 không phát được
let dan=null,tong=null,ra=null,vg=null,dang=null,nhuong=0;
function dung(){if(dan||!ac)return !!dan;dan=nhacCu(ac);tong=ac.createGain();tong.gain.value=0;ra=ac.createDynamicsCompressor();ra.threshold.value=-10;ra.ratio.value=6;tong.connect(ra).connect(ac.destination);vg=vang(ac);const w=ac.createGain();w.gain.value=.22;vg.connect(w).connect(tong);return true}
const banNay=()=>DS.find(b=>b.id==cd.id);
// iPhone không cho chỉnh audio.volume nên mp3 phải đi qua AudioContext
const CHINH=(()=>{const a=document.createElement('audio');a.volume=.5;return a.volume==.5})();
function ngung(){if(!dang)return;const d=dang;dang=null;
 if(d.audio){d.audio.pause();d.audio.removeAttribute('src');d.audio.load();d.nguon?.disconnect()}
 else{d.bus.gain.setTargetAtTime(0,ac.currentTime,.12);setTimeout(()=>d.bus.disconnect(),2600)}}
function mo(b){ngung();
 if(b.file){const a=new Audio(b.file);dang={b,audio:a,chay:false};const d=dang;a.preload='auto';a.volume=CHINH?0:1;
  if(!CHINH&&location.protocol!='file:'){d.nguon=ac.createMediaElementSource(a);d.nguon.connect(tong)}
  a.onended=()=>{if(dang!=d)return;if(cd.luot)sau();else{a.currentTime=0;a.play().catch(()=>{})}};
  a.onerror=()=>{if(dang!=d)return;hong.add(b.id);sau()};return}
 const bus=ac.createGain(),l=soan(b);bus.gain.value=b.to;bus.connect(tong);bus.connect(vg);dang={b,bus,...l,i:0,t0:0,vt:0,chay:false}}
function sau(){const n=DS.length;let i=DS.findIndex(b=>b.id==cd.id);for(let k=0;k<n;k++){i=(i+1)%n;if(!hong.has(DS[i].id))break}cd.id=DS[i].id;luu();ve()}
// có được phát lúc này không: đã vào chơi, đang bật, không xem video sân khấu, trang đang hiện
const duocPhat=()=>cd.bat&&!phim&&!document.hidden&&login.style.display=='none';
const mucTo=()=>duocPhat()&&!globalThis.HOIXUAN?.nhip?.()?(cd.to/10)**1.6*.9*(globalThis.NET?.coMic?.()?.28:1)*(performance.now()<nhuong?.35:1):0;
function nhip(){if(!ac||ac.state!='running'||!dung())return;const b=banNay();if(hong.size>=DS.length)return;
 const phat=duocPhat(),to=mucTo(),T=ac.currentTime;
 tong.gain.setTargetAtTime(to,T,phat?.25:.08);
 if(phat&&dang?.b!=b)mo(b);if(!dang)return;const d=dang;
 if(d.audio){if(CHINH)d.audio.volume+=(Math.min(1,to)-d.audio.volume)*.35;
  if(phat&&!d.chay){d.chay=true;d.audio.play().catch(()=>{if(dang==d)d.chay=false})}else if(!phat&&d.chay){d.chay=false;d.audio.pause()}return}
 if(!phat){if(d.chay){d.chay=false;d.vt=T-d.t0}return}
 if(!d.chay){d.chay=true;d.t0=T+.12-d.vt}
 // xếp trước 0,45 giây; máy bị khựng thì dời cả bản chứ không dồn nốt
 for(;;){const e=d.ds[d.i];if(!e){if(T+.45<d.t0+d.dai*d.buoc)break;if(cd.luot){sau();return}d.t0+=d.dai*d.buoc;d.i=0;continue}
  let t=d.t0+e[0]*d.buoc;if(t<T-.02){d.t0+=T+.05-t;t=T+.05}if(t>T+.45)break;
  dan[e[1]](d.bus,e[2],t+Math.random()*.008,e[3]*d.buoc,e[4]*(.92+Math.random()*.16));d.i++}}
setInterval(nhip,90);document.addEventListener('visibilitychange',nhip);
// chạm trên điện thoại chỉ được tính là "người dùng cho phép phát tiếng" lúc nhấc ngón
for(const n of ['pointerup','touchend','click'])addEventListener(n,()=>{ac=ac||new AudioContext();if(ac.state!='running')ac.resume().catch(()=>{})},true);

// ===== Tiếng nhận lì xì: nốt đi lên, xu leng keng, pháo tép; càng nhiều tiền càng dài =====
function reoLiXi(d,o,t,tien){const n=tien>=50000?10:tien>=20000?7:5,NOT=[72,76,79,84,88,91,96,100,103,108];
 for(let i=0;i<n;i++){d.tranh(o,NOT[i]-(i>7?12:0),t+i*.075,.3,.42);d.chuong(o,NOT[i],t+i*.075,.3,.1)}
 const c=t+n*.075;[60,64,67,72].forEach((m,i)=>d.tranh(o,m+12,c+i*.012,1,.32));d.chuong(o,84,c,1,.16);d.cai(o,0,c,1,.4);d.choe(o,0,c,1,.16);
 for(let i=0;i<n;i++)d.xu(o,[88,91,93,96][i*7%4],c+.1+i*.085+Math.random()*.03,.3,.09);
 for(let i=0;i<n*2;i++)d.phao(o,0,c+.12+i*.055+Math.random()*.04,.1,.12+Math.random()*.14);
 return c-t+.1+n*.11+.5}
globalThis.tiengLiXi=(tien=20000)=>{try{if(!ac||ac.state!='running'||!dung())return;const a=ac.createGain();a.gain.value=.55;a.connect(ra);const w=ac.createGain();w.gain.value=.5;a.connect(w).connect(vg);
 const giay=reoLiXi(dan,a,ac.currentTime+.03,tien);nhuong=performance.now()+giay*1000;setTimeout(()=>{a.disconnect();w.disconnect()},giay*1000+2500)}catch(e){console.warn('lì xì:',e.message)}};

// ===== Bảng chọn nhạc =====
const css=el('style','',`#nutnhac svg{display:block;width:18px;height:18px}header #nutnhac{padding:6px 8px!important}#nutnhac.tat{opacity:.65}
#bangnhac{position:fixed;right:max(10px,env(safe-area-inset-right,0px));z-index:18;display:none;width:min(94%,330px);overflow:auto;background:#fffaf0;color:#3a1710;border:3px solid #ffc83d;border-radius:14px;padding:10px;box-shadow:0 8px 30px #0009;touch-action:pan-y}
#bangnhac .bai{display:block;width:100%;margin:4px 0;padding:7px 10px;text-align:left;background:#fff;border:2px solid #f0d28a;font-size:14px;line-height:1.3}
#bangnhac .bai small{display:block;font-weight:400;opacity:.8}#bangnhac .bai[aria-pressed=true]{background:#c4101f;border-color:#c4101f;color:#fff}#bangnhac .bai:disabled{opacity:.5}
#bangnhac .hang{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:4px 0}#bangnhac .hang button{margin:0}`);document.head.append(css);
const NOT_NHAC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17.5V5l11-2v12.5" fill="none" stroke="#3a1710" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="6.2" cy="17.8" rx="3.4" ry="2.7" fill="#3a1710"/><ellipse cx="17.2" cy="15.8" rx="3.4" ry="2.7" fill="#3a1710"/>';
const nut=btn('',()=>{const hien=bang.style.display!='block';bang.style.display=hien?'block':'none';ve();nut.blur()});nut.id='nutnhac';nut.setAttribute('aria-label','Nhạc nền');nut.title='Nhạc nền';($('menu-btn')||clock).before(nut); // polish.js dựng lại thanh trên nên nhac.js phải nạp sau nó
const bang=el('div','');bang.id='bangnhac';bang.setAttribute('role','dialog');bang.setAttribute('aria-label','Chọn nhạc nền');document.body.append(bang);
const dong=()=>bang.style.display='none';
function ve(){nut.innerHTML=NOT_NHAC+(cd.bat?'':'<path d="M3 3L21 21" stroke="#c4101f" stroke-width="3" stroke-linecap="round"/>')+'</svg>';nut.classList.toggle('tat',!cd.bat);
 if(bang.style.display!='block')return;const cuon=bang.scrollTop,H=document.querySelector('header'),h=H.offsetTop+H.offsetHeight;bang.style.top=h+4+'px';bang.style.maxHeight=`calc(100% - ${h+14}px)`;
 bang.innerHTML='<b style="font-size:16px">Nhạc nền</b>';const hang=()=>{const d=el('div','');d.className='hang';bang.append(d);return d};
 // bấm xong thì bỏ chọn nút, để phím E và phím cách không bấm lại nó khi đang đi
 const n=(t,f,off)=>{const b=btn(t,()=>{b.blur();f()},off);return b};
 const a=hang();a.append(n(cd.bat?'Tắt nhạc':'Bật nhạc',()=>{cd.bat=!cd.bat;luu();ve();nhip()}),n('Phát lần lượt: '+(cd.luot?'bật':'tắt'),()=>{cd.luot=!cd.luot;luu();ve()}));
 const to=hang(),giam=n('−',()=>{cd.to--;luu();ve();nhip()},cd.to<=1),tang=n('+',()=>{cd.to++;luu();ve();nhip()},cd.to>=10);giam.setAttribute('aria-label','Nhỏ hơn');tang.setAttribute('aria-label','To hơn');
 to.append(el('span','','Âm lượng'),giam,el('b','',cd.to*10+'%'),tang);
 for(const b of DS){const s=el('span','');s.textContent=b.ten;const m=el('small','');m.textContent=hong.has(b.id)?'Không mở được file':b.ta;
  const k=n('',()=>{cd.id=b.id;cd.bat=true;luu();ve();nhip()},hong.has(b.id));k.className='bai';k.setAttribute('aria-pressed',b.id==cd.id);k.append(s,m);bang.append(k)}
 bang.append(n('Đóng',dong));bang.scrollTop=cuon}
addEventListener('pointerdown',e=>{if(bang.style.display=='block'&&!bang.contains(e.target)&&!nut.contains(e.target))dong()},true);
addEventListener('keydown',e=>{if(e.key=='Escape'&&bang.style.display=='block'){dong();e.stopPropagation()}},true);
ve();addEventListener('resize',()=>setTimeout(ve,50));
globalThis.NHAC={BAN,DS,soan,nhacCu,vang,reoLiXi,cd,trangThai:()=>({id:cd.id,dang:dang?.b.id,chay:!!dang?.chay,muc:tong?.gain.value??0,dich:mucTo(),hong:[...hong]})};
})();
