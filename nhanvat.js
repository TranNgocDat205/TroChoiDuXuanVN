// Bộ nhân vật chibi "Phố Tết": sáng sủa, vui tươi, người Việt Nam hôm nay.
// Nét viền mảnh ngả theo màu từng mảng (không dùng nét đen), màu tươi, mắt long lanh, mỗi bộ phận được đánh khối sáng tối.
// Khung hình: rộng -70..70, cao -175..5, bàn chân ở gốc (0, 0).
// veChibi(o, f, mat, nham, gio): f = -1 đứng, 0..7 bước đi; mat = 'd' trước, 's' nghiêng phải, 'u' sau lưng;
// nham = 1 chớp mắt; gio (tuỳ chọn, 0..1) là nhịp gió làm tà áo, tóc, đồ cầm đung đưa khi đứng yên.
// Hai nhân vật chính còn nhận: ao, hoa, hoatiet (áo dài mua ở chợ), mu, quai, mauMu (mũ, khăn), cam (đồ cầm tay);
// tay0 = 1: tay không, buông xuống; 'len': tay không, giơ lên (khi chơi trò). Không có tay0 thì cầm đồ riêng của mình (bao lì xì, cành mai).
let veVatPham; // hình món đồ cầm tay dùng làm biểu tượng trong túi đồ và chợ
const veChibi=(()=>{
const MUC='#4a1730',DA='#ffe3cd',DANAU='#f6c39a',DO='#f43b47',CAM='#ff8a3d',VANG='#ffc933',LUC='#35c48d',LAM='#36aef2',TIM='#a47cf3',HONG='#ff86b0',TRANG='#ffffff',TOC='#5a2f2c',KEM='#fff3dc',LA='#58b84c',GO='#c98a4e';
const so=v=>+v.toFixed(1),cap=h=>h.length==4?[1,2,3].map(i=>parseInt(h[i]+h[i],16)):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const daPha=new Map(); // màu đã pha, để khỏi tính lại
const tron=(a,b,k)=>{const q=a+b+k;let m=daPha.get(q);if(!m){const x=cap(a),y=cap(b);daPha.set(q,m='#'+x.map((v,i)=>Math.round(v*(1-k)+y[i]*k).toString(16).padStart(2,'0')).join(''))}return m};
const sang=(h,k)=>tron(h,'#ffffff',k),toi=(h,k)=>tron(h,'#6a1440',k);
const DAS={'#ffe3cd':'#b8604e','#f6c39a':'#a3523c','#fff1d6':'#c98a5e'}; // viền da ấm
const mauVien=new Map(),vi=h=>{let v=mauVien.get(h);if(!v)mauVien.set(h,v=tinhVien(h));return v};
const tinhVien=h=>{if(DAS[h])return DAS[h];const[r,g,b]=cap(h),l=(r*.3+g*.59+b*.11)/255,n=Math.max(r,g,b)-Math.min(r,g,b);return n<40&&l>.8?tron(h,'#5b2a63',.62):tron(h,MUC,.5+.12*l)};
let C; // ngữ cảnh hình đang vẽ, để mảng màu tự xin dải chuyển
const dai=h=>{const i=C.id+h.slice(1),d=DAS[h]||h=='#fff'||h==TRANG;C.def[i]=`<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d?sang(h,.3):sang(h,.18)}"/><stop offset="1" stop-color="${d?(DAS[h]?tron(h,'#ff9f86',.1):'#f3ecfa'):toi(h,.05)}"/></linearGradient>`;return`url(#${i})`};
// --- nét vẽ: P, V, que có viền (được viền trắng bao ngoài); N, M, E, H là chi tiết bên trong ---
const NOI='stroke-linejoin="round" stroke-linecap="round"',mo=o=>o<1?` opacity="${o}"`:'';
const DAY=.74; // bề dày nét viền so với bản vẽ gốc: viền mảnh cho đỡ giống giấy cắt dán
const PH=(d,f,h,w=2.4)=>P(d,f,w)+(h?M(d,h)+N(d,vi(f),so(w*DAY)):'');
const P=(d,f,w=2.4,v)=>`<path d="${d}" fill="${dai(f)}" stroke="${v||vi(f)}" stroke-width="${so(w*DAY)}" ${NOI}/>`;
const V=(x,y,a,b,f,w=2.4,v)=>`<ellipse cx="${so(x)}" cy="${so(y)}" rx="${a}" ry="${b}" fill="${dai(f)}" stroke="${v||vi(f)}" stroke-width="${so(w*DAY)}"/>`;
const N=(d,c,w=2,o=1)=>`<path class="i" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${NOI}${mo(o)}/>`;
const M=(d,c,o=1)=>`<path class="i" d="${d}" fill="${c}"${mo(o)}/>`;
const E=(x,y,a,b,c,o=1)=>`<ellipse class="i" cx="${so(x)}" cy="${so(y)}" rx="${so(a)}" ry="${so(b)}" fill="${c}"${mo(o)}/>`;
const que=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${vi(c)}" stroke-width="${so(w+2.7)}" ${NOI}/>`+N(d,c,w);
const G=(x,y,k,r,s)=>`<g transform="translate(${so(x)} ${so(y)})${r?` rotate(${so(r)})`:''}${k!=1?` scale(${k})`:''}">${s}</g>`;
const vong=(n,fn)=>Array.from({length:n},(_,i)=>fn(i,i*2*Math.PI/n)).join('');
// hoa năm cánh (mai, đào): hoa có viền để đứng riêng, bong là hoa in trên vải
const bong=(x,y,r,c,nh='#ff9f2e')=>vong(5,(i,a)=>E(x+Math.sin(a)*r,y-Math.cos(a)*r,r*.72,r*.72,c))+E(x,y,r*.5,r*.5,nh);
const hoa=(x,y,r,c,nh='#e8621f')=>vong(5,(i,a)=>`<circle cx="${so(x+Math.sin(a)*r)}" cy="${so(y-Math.cos(a)*r)}" r="${so(r*.74)}" fill="${c}" stroke="${vi(c)}" stroke-width="${r>4?1.5:1}"/>`)+E(x,y,r*.8,r*.8,c)+E(x,y,r*.4,r*.4,nh);
const la=(x,y,k,r,c=LA)=>G(x,y,k,r,P('M0 0Q-7-9 0-19Q7-9 0 0Z',c,1.8)+N('M0-3V-13',sang(c,.4),1.2));
const saoD=(r,k=.4)=>'M'+Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,q=i%2?r*k:r;return`${so(Math.sin(a)*q)} ${so(-Math.cos(a)*q)}`}).join('L')+'Z';
const sao=(x,y,r,c=VANG,o=1)=>G(x,y,1,0,M(saoD(r),c,o));
const lap=(x,y,r,c='#fff',o=1)=>M(`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`,c,o); // đốm lấp lánh

// --- bàn tay: thường, chào, chữ V, giơ ngón cái, bắn tim ---
const ngon=(d,da)=>que(d,da,3);
const ban=(x,y,kieu,da=DA,r=0)=>G(x,y,1,r,(kieu=='chao'?ngon('M-3.6-3L-5.6-8.6M0-4V-10.4M3.6-3L5.6-8.6M4.4 1L9-1.6',da):kieu=='v'?ngon('M-1.6-3L-4.6-11.4M1.8-3L4.8-11.4',da):kieu=='like'?ngon('M-1-3L-1.6-10.4',da):kieu=='tim'?ngon('M-2-3L1.4-9M2.6-3L-1.6-8.6',da):'')+V(0,0,5.4,5.2,da,2.1)+(kieu=='chao'||!kieu?'':N(`M-1.6 .6h4.4M-1 2.8h3.4`,vi(da),1,.6))+(kieu&&kieu!='chao'?N('M-1.6-3.4L1.8-3.4',da,3.4):kieu=='chao'?E(0,-1.6,4,3.4,da):''));
// tay: vai (x,y), khuỷu (kx,ky), cổ tay (tx,ty); o.ngan = tay áo ngắn, o.kieu = dáng bàn tay
const tay=(x,y,kx,ky,tx,ty,o)=>{const da=o.da||DA,ph=(a,b)=>{const l=Math.hypot(a,b)||1;return[-b/l,a/l]},A=ph(kx-x,ky-y),B=ph(tx-kx,ty-ky),K=[(A[0]+B[0])/2,(A[1]+B[1])/2],q=(a,b,n,s)=>`${so(a+n[0]*s)} ${so(b+n[1]*s)}`,l=Math.hypot(tx-kx,ty-ky)||1,ux=(tx-kx)/l,uy=(ty-ky)/l;
 const ong=(r,r2,c)=>PH(`M${q(x,y,A,r)}Q${q(kx,ky,K,(r+r2)/2)} ${q(tx,ty,B,r2)}L${q(tx,ty,B,-r2)}Q${q(kx,ky,K,-(r+r2)/2)} ${q(x,y,A,-r)}Q${so(x-(kx-x)*.2)} ${so(y-(ky-y)*.2)} ${q(x,y,A,r)}Z`,c,o.hoa,2.3);
 const r=o.r||6,r2=o.r2||r+.6,goc=Math.atan2(ux,-uy)*180/Math.PI,b=ban(tx+ux*3.6,ty+uy*3.6,o.kieu,da,o.kieu?goc*.6:0);
 if(!o.ngan)return(o.kieu?'':b)+ong(r,r2,o.c)+(o.vien?N(`M${q(tx-ux*2.6,ty-uy*2.6,B,r2-1.3)}L${q(tx-ux*2.6,ty-uy*2.6,B,-r2+1.3)}`,o.vien,2.6):'')+(o.kieu?b:'');
 const la1=Math.hypot(kx-x,ky-y)||1,vx=(kx-x)/la1,vy=(ky-y)/la1,L=Math.min(11,la1*.85),ex=x+vx*L,ey=y+vy*L;
 return ong(4.4,4,da)+b+P(`M${q(x,y,A,r)}L${q(ex,ey,A,r+1.4)}Q${q(ex+vx*2,ey+vy*2,A,0)} ${q(ex,ey,A,-r-1.4)}L${q(x,y,A,-r)}Q${so(x-vx*4)} ${so(y-vy*4)} ${q(x,y,A,r)}Z`,o.c,2.3)+(o.vien?N(`M${q(ex-vx*1.8,ey-vy*1.8,A,r)}L${q(ex-vx*1.8,ey-vy*1.8,A,-r)}`,o.vien,2):'')};

// --- chân và giày ---
const giay=(c,a,y,o)=>{const s=c.B,m=o.mg||DO,X=v=>so(a+v),Y=v=>so(y+v);
 if(o.giay=='dep')return P(`M${X(-5.6)} ${Y(-2.6)}Q${X(-6)} ${Y(-9)} ${a} ${Y(-9)}Q${X(s?10:6)} ${Y(-8)} ${X(s?10:6)} ${Y(-2.6)}Z`,o.da||DA,2)+P(`M${X(-7.4)} ${Y(-3.4)}H${X(s?11.6:7.4)}Q${X(s?12.6:8.6)} ${Y(0)} ${X(s?10.6:6.4)} ${Y(0)}H${X(-6.4)}Q${X(-8.6)} ${Y(0)} ${X(-7.4)} ${Y(-3.4)}Z`,o.de||TRANG,2)+(c.L?'':P(`M${X(s?0:-6)} ${Y(-3.6)}Q${X(s?4:0)} ${Y(-11)} ${X(s?9.4:6)} ${Y(-3.6)}Q${X(s?4.6:0)} ${Y(-6)} ${X(s?0:-6)} ${Y(-3.6)}Z`,m,2));
 // giày thể thao đế dày
 return P(`M${X(-7)} ${Y(-3)}Q${X(-8)} ${Y(-12)} ${X(s?-1:0)} ${Y(-12)}Q${X(s?4:8)} ${Y(-12)} ${X(s?6:7)} ${Y(s?-8.6:-3)}Q${X(s?13:7)} ${Y(-8)} ${X(s?13:7)} ${Y(-3)}Z`,m,2.2)+P(`M${X(-7.4)} ${Y(-4)}H${X(s?13:7.4)}Q${X(s?15.6:9)} ${Y(0)} ${X(s?12:6.6)} ${Y(0)}H${X(-6.6)}Q${X(-9)} ${Y(0)} ${X(-7.4)} ${Y(-4)}Z`,TRANG,2)+(c.L?N(`M${X(-2)} ${Y(-9)}h4`,'#fff',2):s?N(`M${X(1)} ${Y(-9.6)}l2.4 1.8M${X(-1.4)} ${Y(-8)}l2.4 1.8`,'#fff',1.6):N(`M${X(-2.6)} ${Y(-9.4)}h5.2M${X(-2.6)} ${Y(-6.8)}h5.2`,'#fff',1.6))};
const chan=(c,x,y0,dx,nh,o)=>{const a=so(x+dx),y=-nh,r=o.r||7,r2=o.r2||r,g=o.gau||-9,t=giay(c,a,y,o),y1=so(g+y);
 if(g<-12)return P(`M${so(x-4.4)} ${so(g-6)}L${so(a-4)} ${so(y-8)}H${so(a+4)}L${so(x+4.4)} ${so(g-6)}Z`,o.da||DA,2)+(o.tat?P(`M${so(a-4.6)} ${so(y-14)}h9.2v6h-9.2Z`,o.tat,1.8):'')+t+P(`M${so(x-r)} ${y0}H${so(x+r)}L${so(x+dx*.5+r2)} ${y1}Q${so(x+dx*.5)} ${so(y1+2)} ${so(x+dx*.5-r2)} ${y1}Z`,o.c)+(o.vien?N(`M${so(x+dx*.5-r2+1.6)} ${so(y1-2.4)}H${so(x+dx*.5+r2-1.6)}`,o.vien,1.8):'');
 return t+PH(`M${so(x-r)} ${y0}H${so(x+r)}L${so(a+r2)} ${y1}Q${a} ${so(y1+2.4)} ${so(a-r2)} ${y1}Z`,o.c,o.hoa)+(o.vien?N(`M${so(a-r2+1.6)} ${so(y1-2.6)}H${so(a+r2-1.6)}`,o.vien,1.8):'')};
const haiChan=(c,y0,o)=>{const d=o.d||8,b=o.b||10,w=c.w;if(c.tach){c.tach.cl=chan(c,c.B?-3:-d,y0,0,0,o);c.tach.cr=chan(c,c.B?3:d,y0,0,0,o);return''}return c.B?chan(c,-3,y0,-w*b,Math.max(0,-w)*4,o)+chan(c,3,y0,w*b,Math.max(0,w)*4,o):chan(c,-d,y0,o.x1||0,Math.max(0,-w)*6+(c.f<0?o.n1||0:0),o)+chan(c,d,y0,o.x2||0,Math.max(0,w)*6+(c.f<0?o.n2||0:0),o)};

// --- khuôn mặt ---
const NAUM='#3a1626';
const MAT={
 // long lanh: tròng màu, hai đốm sáng
 long:(x,q,d,o)=>E(x,5,6.9*q,9.2,NAUM)+E(x,8.6,5.3*q,5,o.trong||'#c9622f')+E(x,6,3*q,3.6,NAUM)+E(x+2.4*q,.8,2.9*q,3.4,'#fff')+E(x-2.7*q,10,1.6*q,1.7,'#fff')+N(`M${so(x-d*6.6*q)} -.6Q${so(x)} -7.4 ${so(x+d*7.6*q)} -.8`,NAUM,2.8)+(o.mi?N(`M${so(x+d*7*q)} -1.4l${d*3.4} -2.6M${so(x+d*7.6*q)} 1.6l${d*3.4} -1`,NAUM,1.8):''),
 sao:(x,q,d,o)=>E(x,5,7.4*q,9.6,NAUM)+E(x,9.4,5.6*q,4.6,o.trong||'#c9622f')+G(x+.4,3.6,1,0,M(saoD(5.4,.46),'#fff'))+E(x-2.8*q,11,1.5*q,1.6,'#fff')+N(`M${so(x-d*6.8*q)} -1Q${so(x)} -8 ${so(x+d*7.6*q)} -1.2`,NAUM,2.6),
 hip:(x,q)=>N(`M${so(x-7*q)} 7Q${so(x)} -4.4 ${so(x+7*q)} 7`,NAUM,3.2),
 lim:(x,q,d,o)=>N(`M${so(x-6.8*q)} 4.4Q${so(x)} 10.6 ${so(x+6.8*q)} 4.4`,NAUM,2.8)+(o.mi?N(`M${so(x+d*6.6*q)} 5l${d*3} 1`,NAUM,1.7):'')};
const LUOI='#ff7f8e',HOM='#a81f45';
const MIENG={
 cuoi:x=>M(`M${x-8} 14.6Q${x} 17.4 ${x+8} 14.6Q${x+7} 25 ${x} 25Q${x-7} 25 ${x-8} 14.6Z`,HOM)+E(x,22.4,4.2,2.2,LUOI)+N(`M${x-7.9} 14.5Q${x} 17.4 ${x+7.9} 14.5`,'#7a2038',1.7),
 toe:x=>M(`M${x-10} 13.4Q${x} 15.8 ${x+10} 13.4Q${x+9.4} 26 ${x} 26Q${x-9.4} 26 ${x-10} 13.4Z`,HOM)+M(`M${x-8.6} 14.4Q${x} 16.4 ${x+8.6} 14.4L${x+7.6} 17.6Q${x} 19 ${x-7.6} 17.6Z`,'#fff')+E(x,23.4,5,2.2,LUOI)+N(`M${x-9.8} 13.3Q${x} 15.8 ${x+9.8} 13.3`,'#7a2038',1.7),
 sun:x=>M(`M${x-9} 13.8Q${x} 16.4 ${x+9} 13.8Q${x+8} 26 ${x} 26Q${x-8} 26 ${x-9} 13.8Z`,HOM)+M(`M${x-6.4} 15.2l5 .9v3.4h-4ZM${x+2.2} 16l4.4-.9-.8 3.6h-3.6Z`,'#fff')+E(x,23.2,4.4,2.1,LUOI)+N(`M${x-8.9} 13.7Q${x} 16.4 ${x+8.9} 13.7`,'#7a2038',1.7),
 mim:x=>N(`M${x-6.4} 16Q${x} 22 ${x+6.4} 16`,NAUM,2.4)+N(`M${x-2} 21.4h4`,'#ff8f8f',1.8,.8),
 hat:x=>E(x,19.4,5,5.8,HOM)+E(x,22.4,3.4,2.2,LUOI)+N(`M${x-5} 17.6Q${x} 11.6 ${x+5} 17.6`,NAUM,1.8)};
const KHUON='M-35-4C-37-39 37-39 35-4C40 17 22 31 0 31C-22 31-40 17-35-4Z';
const GAY='M-38 0C-46-50 46-50 38 0Q37 21 25 26Q0 32-25 26Q-37 21-38 0Z',GAYNGAN='M-38 0C-46-50 46-50 38 0Q37 12 27 16Q0 23-27 16Q-37 12-38 0Z';
const dau=(c,o)=>{const x=c.x,da=o.da||DA,toc=o.toc||TOC,v=vi(da),goi=k=>o[k]?o[k](c,toc):'';let s='';
 const nhun=c.f<0?-Math.sin(c.gio*Math.PI*2)*.7:-Math.abs(c.w)*1.8;
 const dat=v=>v&&G(o.x||0,(o.y||-98)+nhun,o.k||1,(o.r||0)*(c.L?-1:1)*(c.B?.5:1),v);
 const taiV=o.tai===0?'':V(-35+(c.B?3:0),6,6,7,da,2.1)+N(`M${-36+(c.B?3:0)} 3.4q-2.4 2.8 .4 5.4`,v,1.3,.6)+(c.B?'':V(35,6,6,7,da,2.1)+N('M36 3.4q2.4 2.8-.4 5.4',v,1.3,.6));
 if(c.L)s=taiV+(o.sau===undefined||!o.trum?P(KHUON,o.trum||da)+P(o.ngan?GAYNGAN:GAY,toc)+N('M-24-18Q-14-31 2-33','#fff',4.4,.28)+N('M-16 4Q-14 14-10 19M0 4V21M16 4Q14 14 10 19',toi(toc,.4),1.6,.45):'')+goi('truoc')+goi('sau')+goi('mu');
 else{
  s=goi('sau')+taiV+P(KHUON,da);
  s+=M('M-34 1C-36 16-20 30 0 30C20 30 36 16 34 1C31 17 18 25 0 25C-18 25-31 17-34 1Z','#e8735a',.2);
  const nen=s;s='';
  const kc=o.kc||15.5,ma=(a,r)=>E(a,17,7*r,4.6,'#ff6f7f',.5)+N(`M${so(a-2*r)} 15.6l-1 2.6M${so(a+2*r)} 15.6l-1 2.6`,'#fff',1.4,.75);
  s+=ma(-kc-8+x,1)+ma(kc+(c.B?2:8)+x*.6,c.B?.66:1);
  [[-kc+x,1,-1],[kc*(c.B?.88:1)+x,c.B?.84:1,1]].forEach(([a,q,d],i)=>{const k=c.nham?'lim':Array.isArray(o.mat)?o.mat[i]:o.mat||'long';s+=G(0,2,1,0,MAT[k](a,q*1.06,d,o));
   const y=o.may??-11;s+=N(`M${so(a-d*5*q)} ${y}Q${so(a+d*1.5*q)} ${y-4} ${so(a+d*6.6*q)} ${y+1}`,o.mauMay||tron(toc,NAUM,.2),o.dayMay||2.3);
   if(o.gia&&!(c.B&&i))s+=N(`M${so(a+d*10.6)} 7l${d*3.4} -1.6M${so(a+d*10.6)} 10l${d*3.4} .8`,v,1.2,.7)});
  s+=E(x*1.25,11.6,1.9,1.2,'#e8806a',.75);
  s+=MIENG[o.mieng||'cuoi'](so(x*1.12));
  if(o.kinh)s+=[[-kc+x,1],[kc*(c.B?.88:1)+x,c.B?.86:1]].map(([a,q])=>`<ellipse class="i" cx="${so(a)}" cy="5" rx="${so(11*q)}" ry="11" fill="#fff" fill-opacity=".1" stroke="${o.kinh}" stroke-width="2.4"/>`).join('')+N(`M${so(-kc+x+11)} 4q${so(kc-11)}-3 ${so(2*kc-23)} 0`,o.kinh,2.4);
  const rau=goi('rau'),mai=goi('truoc'),mu=goi('mu');
  if(c.tach){c.tach.hs=dat(nen);c.tach[c.nham?'hb':'hf']=dat(s+rau);c.tach.ht=dat(mai+mu);if(!c.nham){c.nham=1;dau(c,o);c.nham=0}return''}
  s=nen+s+mai+rau+mu}
 if(c.tach){c.tach.hs=dat(s);return''}
 return dat(s)};
// các kiểu mái
const bongToc=(x=0)=>N(`M${-25+x}-19Q${-15+x}-31 ${1+x}-33`,'#fff',4.4,.34)+N(`M${8+x}-33.4h2`,'#fff',4,.34);
const maiBong=(c,t)=>{if(c.L)return'';const x=c.x;return P(`M-38 9C-47-52 47-52 38 9Q32 1 31-11Q${22+x}-5 ${14+x}-16Q${7+x}-3 ${-6+x}-14Q${-16+x}-3-30-11Q-31 1-38 9Z`,t)+bongToc()};
const maiLech=(c,t)=>{if(c.L)return'';const x=c.x;return P(`M-38 9C-47-52 47-52 38 9Q34 0 31-9Q${12+x}-10 ${-10+x}-26Q${-13+x}-10-30-8Q-32 1-38 9Z`,t)+bongToc()+N(`M${-9+x}-26Q${-10+x}-34-4-39`,toi(t,.4),1.6,.5)};
const maiGiua=(c,t)=>{if(c.L)return'';const x=c.x;return P(`M-38 13C-48-52 48-52 38 13Q37-2 30-13Q${10+x}-14 ${2+x}-30Q${-8+x}-14-30-13Q-37-2-38 13Z`,t)+bongToc()};
const maiNam=(c,t)=>{if(c.L)return'';const x=c.x;return P(`M-38 3C-44-22-40-40-27-44Q-22-54-11-50Q-2-62 9-53Q24-57 29-43C44-36 44-16 38 3Q33-3 32-14Q${15+x}-13 ${5+x}-24Q${-5+x}-10-31-12Q-33-3-38 3Z`,t)+bongToc()+N(`M9-45Q${16+x}-41 ${18+x}-30`,sang(t,.35),2,.7)};
const maiGon=(c,t)=>{if(c.L)return'';const x=c.x;return P(`M-38 2C-46-50 46-50 38 2Q33-4 32-15Q${18+x}-17 ${8+x}-22Q${-8+x}-13-31-15Q-33-4-38 2Z`,t)+bongToc()};

// --- trang phục ---
// áo thun, sơ mi, áo khoác: v vai, g gấu, a nửa vai, b nửa gấu
const ao=(c,o)=>{const[v,g]=o.y,[a,b]=o.r,q=c.B?.9:1,A=a*q,B=b*q,d=`M${-A} ${v}Q0 ${v-5} ${A} ${v}Q${B+1.6} ${(v+g)/2} ${B} ${g}Q0 ${g+4.6} ${-B} ${g}Q${-B-1.6} ${(v+g)/2} ${-A} ${v}Z`;
 return P(d,o.c)+(o.hoa?M(d,o.hoa)+N(d,vi(o.c),1.8):'')+M(`M${-A} ${v}Q0 ${v+9} ${A} ${v}L${A+1} ${v+4}Q0 ${v+15} ${-A-1} ${v+4}Z`,toi(o.c,.5),.16)+(o.vien?N(`M${-B+2} ${g-2.6}Q0 ${g+1.8} ${B-2} ${g-2.6}`,o.vien,2.2):'')};
// áo dài: tà trước, tà sau, xẻ tà. y=[vai,eo,gấu], r=[vai,eo,gấu]
const aoDai=(c,o)=>{const[v,e,g]=o.y,[a,b,d]=o.r,q=c.g*3,mau=o.c,vien=o.vien||VANG,bay=c.B?-13+c.g*5:0;
 const than=`M${-a*.8} ${v}Q0 ${v-5} ${a*.85} ${v}Q${a} ${(v+e)/2} ${b*.95} ${e}L${b} ${e+5}H${-b*.9}L${-b*.9} ${e}Q${-a*.95} ${(v+e)/2} ${-a*.8} ${v}Z`;
 const sau=c.B?P(`M${-b} ${e-2}L${b*.3} ${e}Q${so(2+bay*.3)} ${so((e+g)/2)} ${so(-1+bay*.6)} ${g+1}Q${so(-d*.5+bay)} ${so(g-1)} ${so(-d+bay)} ${so(g-6)}Q${so(-b-4+bay*.3)} ${so((e+g)/2)} ${-b} ${e-2}Z`,toi(mau,.14))
  :P(`M${-b} ${e}H${b}Q${b+4} ${(e+g)/2} ${so(d+4.6-q)} ${g-2}Q${so(-q)} ${g+3} ${so(-d-4.6-q)} ${g-2}Q${-b-4} ${(e+g)/2} ${-b} ${e}Z`,toi(mau,.2));
 const t=c.B?`M${-b*.55} ${e}H${b}Q${so(b+3+c.w*2)} ${so((e+g)/2)} ${so(d*.95+3+c.w*5)} ${g-3}Q${so(d*.3+c.w*5)} ${g+2} ${so(-d*.25+c.w*4)} ${g-1}Q${-b*.3} ${so((e+g)/2)} ${-b*.55} ${e}Z`
  :`M${-a} ${v}Q0 ${v-5} ${a} ${v}Q${a+1} ${(v+e)/2} ${b} ${e}C${b+2} ${e+12} ${so(d+q-1)} ${g-12} ${so(d+q)} ${g}Q${so(q)} ${g+5} ${so(-d+q)} ${g}C${so(-d+q+1)} ${g-12} ${-b-2} ${e+12} ${-b} ${e}Q${-a-1} ${(v+e)/2} ${-a} ${v}Z`;
 let s=P(t,mau);
 s+=c.B?N(`M${so(d*.95+1+c.w*5)} ${g-5.6}Q${so(d*.3+c.w*5)} ${g-1.6} ${so(-d*.25+2+c.w*4)} ${g-4.2}`,vien,2.2)+P(than,mau):N(`M${so(d+q-2)} ${g-3.6}Q${so(q)} ${g+1} ${so(-d+q+2)} ${g-3.6}`,vien,2.4);
 if(o.in)s+=G(c.B?2+c.w*2.4:q*.6,0,1,0,o.in(c));
 s+=M(`M${-a*.8} ${v+1}Q0 ${v+10} ${a*.8} ${v+1}L${a*.9} ${v+5}Q0 ${v+15} ${-a*.9} ${v+5}Z`,toi(mau,.5),.14);
 if(!c.L)s+=N(`M${c.B?4:1} ${v-1}Q${a*.7} ${v+5} ${a*.84} ${v+14}`,vien,2)+E(a*.44+(c.B?1:0),v+3,1.7,1.7,'#fff')+E(a*.76,v+9,1.7,1.7,'#fff');
 return{sau,truoc:s+P(`M-7.6 ${v-5}Q0 ${v-2.4} 7.6 ${v-5}L8.2 ${v+.6}Q0 ${v+4.4}-8.2 ${v+.6}Z`,o.co||mau,2)}};
const vaiHoa=(c,m,n,k)=>c.vai('vh',22,bong(6,6,3.1,m,n)+bong(17,17,3.1,k,n)+E(17,5,1.6,1.6,'#fff',.8)+E(5,17,1.6,1.6,'#fff',.8));

// --- đồ mang theo (gốc toạ độ ở bàn tay) ---
const VAT={
 banhMi:()=>P('M-40 3Q-41 13-28 13H28Q41 13 40 3Z','#eeb05a',2.4)+P('M-39 5Q-35-3-29 3Q-24-4-18 3Q-12-4-6 3Q0-4 6 3Q12-4 18 3Q24-4 29 3Q35-3 39 5Q30 9 0 9Q-30 9-39 5Z','#7bd35a',1.9)+N('M-26 1l9 3M-4 0l8 4M16 1l9 2','#ff8a3d',3)+N('M-14 3h7M9 4h6','#ff5a6e',3.4)+P('M-41 1Q-43-14-27-14H27Q43-14 41 1Q0-5-41 1Z','#f0ad4e',2.4)+N('M-24-12l6 7M-8-12.6l6 7M8-12.6l6 7M23-12l5 7','#ffe2a6',3)+N('M-33-8Q-32-11-27-11','#fff',2.6,.7),
 toPho:c=>[-9,1,11].map((x,i)=>{const d=`M${x}-15q${-5-c.g} -6 0-11t0-11`;return i==1?que(d,'#ffffff',2.4):que(`M${x}-14q${4+c.g} -5 0-9t0-8`,'#ffffff',2)}).join('')+que('M8-12L19-28M12-11L23-26','#d98a4a',2)+P('M-22-11Q-21 7-9 9H9Q21 7 22-11Z','#ffffff',2.4)+N('M-18-1Q-9 4 0-1T18-1','#36aef2',2.2)+V(0,-11,22,6.6,'#ffffff',2.2)+E(0,-10.6,18.4,4.8,'#ffbe5c')+N('M-13-11q4-3 7 0t7 0M-9-8.6q4-2 8 0t8-1','#fff8e6',2)+E(-6,-12,4.4,2,'#c9635a')+E(6,-11.6,4.4,2,'#c9635a')+N('M-1-13h3M11-9.6h3M-14-9.6h3','#4bbf4a',2.2),
 ken:()=>P('M-4-5L20-16Q27 0 20 16L-4 5Q-8 0-4-5Z',VANG,2.3)+V(20.6,0,5,16,'#ffe07a',2.2)+E(21,0,2.4,10,'#c9702a')+que('M-12 0H-6','#f43b47',4)+N('M4-5V5',DO,2.6),
 sach:()=>G(0,0,1,-8,P('M-13-15H13V6H-13Z','#ff86b0',2.2)+P('M-10-19H15V2H-10Z','#36aef2',2.2)+N('M-6-19V2','#bfe8ff',2.2)+bong(5,-9,3,'#fff',VANG)),
 quat:()=>que('M0 8V-6',GO,3)+V(0,-19,15.4,14.4,'#fff1f6',2.4,'#c9417a')+bong(-3,-20,3.6,'#ff86b0',VANG)+bong(6,-14,2.4,VANG,'#fff')+N('M-9-13q6 5 12-1',LA,1.8)+P('M0 8l-3 11h6Z',DO,1.8),
 duaHau:()=>P('M-22-15Q0-23 22-15Q19 11 0 12Q-19 11-22-15Z','#36b45c',2.4)+M('M-19.6-13Q0-20 19.6-13Q17 8 0 9Q-17 8-19.6-13Z','#e9ffd9')+M('M-17-12Q0-18 17-12Q14 5.6 0 6.4Q-14 5.6-17-12Z','#ff5566')+[[-8,-8],[0,-10],[8,-8],[-4,-1.6],[4.6,-1.6]].map(q=>E(q[0],q[1],1.3,2,'#4a1730')).join('')+N('M-12-11Q-6-13 0-13.4','#fff',2,.55),
 dua:()=>que('M3-13L9-27',HONG,2.6)+V(0,0,14.4,13.4,'#6cc95a',2.4)+P('M-10-9Q0-15 10-9Q6-4 0-4Q-6-4-10-9Z','#fffbe9',1.9)+E(0,-9,5,2.2,'#d8f3ff')+N('M-9 0Q-8 6-3 8.6','#c4f29a',2.6)+hoa(-9,-10,3.6,HONG,VANG),
 mayAnh:()=>P('M-14-11H-6L-3-16H5L8-11H14Q17-11 17-8V8Q17 11 14 11H-14Q-17 11-17 8V-8Q-17-11-14-11Z','#5b6fae',2.3)+N('M-15-5H15','#ff9a4d',2.4)+V(0,1,8.4,8.4,'#e9f0ff',2)+E(0,1,5,5,'#2f3f78')+E(1.8,-1,1.8,1.8,'#fff')+E(12,-8,1.6,1.4,'#ffe07a'),
 cuonGiay:()=>P('M-5-30H7V6H-5Z','#d7efff',2.2)+N('M-1-26V2M3-26V2','#6fbff0',1.4)+V(1,-30,6,3,'#ffffff',1.9)+N('M-4.6-12H6.6',DO,3),
 coLe:()=>G(0,0,1,0,P('M-3.4 6V-12Q-10-15-9-23L-3.4-19H3.4L9-23Q10-15 3.4-12V6Q0 10-3.4 6Z','#b9c6da',2.2)+N('M0 2V-10','#fff',2,.8)),
 tim:()=>P('M0 13Q-24-3-15-15Q-6-22 0-11Q6-22 15-15Q24-3 0 13Z','#ff4f76',2.4)+E(-7,-9,3.4,2.6,'#fff',.75)+N('M-14-1H-6L-3-6L1 4L4-1H13','#fff',2),
 lixi:()=>P('M-9-26H9V4H-9Z',DO,2.3)+M('M-8-25H8L0-15Z','#cf2440')+E(0,-14.6,3.8,3.8,VANG)+bong(0,-3.4,2.6,VANG,'#fff'),
 canhDao:()=>que('M0 8Q3-12-2-30M1-10L12-22M-1-18L-11-27','#a5673f',3)+[[-2,-32,5],[12,-23,4.8],[-12,-28,4.6],[6,-14,3.8],[-6,-20,3.6]].map((q,i)=>hoa(q[0],q[1],q[2],i%2?'#ff9cc0':'#ff7fae','#fff1a8')).join('')+la(4,-20,.55,60)+la(-3,-12,.55,-60)};
VAT.canhMai=()=>que('M-2 10Q4-14 0-44M2-12L17-28M1-24L-6-32','#a5673f',3.2)+la(1,-46,.62,-28)+la(15,-29,.6,75)+la(2,-19,.6,-75)+[[0,-47,6.4,1],[15.6,-31,5.8,1],[-7,-33,4.4,0],[9,-19,4.6,0]].map(q=>hoa(q[0],q[1],q[2],q[3]?'#ffc62e':'#ffe680')).join('')+E(6,-37,2.4,2.4,'#ffd23f')+E(-4,-21,2.2,2.2,'#ffd23f');
// đồ cầm tay mua ở chợ và đồ nhiệm vụ, gốc toạ độ ở bàn tay
const DOCAM={
 mai:()=>G(0,2,.78,0,VAT.canhMai()),
 dao:()=>VAT.canhDao(),
 quat:()=>VAT.quat(),
 bouquet:()=>P('M-14-20H15L5 11H-6Z','#ffd9c2',2.2)+N('M-14-20L1-6L15-20','#ff9a86',2)+la(-13,-20,.6,-40)+la(14,-20,.6,40)+hoa(-10,-25,5.2,'#ffc62e')+hoa(11,-24,5,'#fff6d6')+hoa(1,-31,6,'#ff7fae',VANG)+hoa(1,-18,4.6,'#ff9cc0',VANG)+N('M-6 1Q0 5 7 1',DO,3),
 banhgoi:()=>P('M-14-23Q-14-25-12-25H12Q14-25 14-23V1Q14 3 12 3H-12Q-14 3-14 1Z','#5fc254',2.4)+M('M-13-5H13V1Q13 2 12 2H-12Q-13 2-13 1Z','#3b9a48',.55)+N('M-5-24V2M5-24V2M-13-16H13M-13-6H13','#fff0b8',2.4)+N('M0-11q-7-6-1-8q2 3 1 8q7-6 1-8',VANG,1.9),
 mut:()=>P('M-15-20H15L13 5H-13Z',DO,2.3)+P('M-17-27H17V-18H-17Z','#ff6a5a',2.2)+N('M0-27V4',VANG,3.4)+hoa(0,-9,4.4,'#ffc62e')+N('M-12-24H-6','#fff',2,.6),
 fruit:()=>N('M-12-9Q0-40 12-9',vi('#c98a4e'),6)+N('M-12-9Q0-40 12-9','#d99a5c',2.8)+[[-9,-15],[9,-15],[0,-20],[-3,-11],[6,-9]].map(q=>V(q[0],q[1],6.8,6.4,'#ff9f2e',1.9)+E(q[0]-2,q[1]-2.4,1.8,1.4,'#fff',.75)).join('')+la(1,-23,.4,30)+P('M-17-10H17L12 11Q0 14-12 11Z','#e3a964',2.3)+N('M-14-3Q0 1 14-3M-12 5Q0 8 12 5','#a8692f',1.8),
 fruitmix:()=>N('M-13-9Q0-43 13-9',vi('#c98a4e'),6)+N('M-13-9Q0-43 13-9','#d99a5c',2.8)+V(-10,-16,7.4,7.4,'#7ccf5a',1.9)+V(3,-23,8,8,'#ffc933',1.9)+V(12,-14,7,7,'#ff5a5f',1.9)+V(0,-12,6.4,6.2,'#ff9f2e',1.9)+[[-12,-19],[1,-26],[10,-17]].map(q=>E(q[0],q[1],1.9,1.5,'#fff',.75)).join('')+la(4,-29,.4,20)+P('M-17-10H17L12 11Q0 14-12 11Z','#e3a964',2.3)+N('M-14-3Q0 1 14-3M-12 5Q0 8 12 5','#a8692f',1.8),
 banhmi:()=>G(0,0,1,18,P('M-10-30Q0-41 10-30L11 3H-11Z','#f0ad4e',2.4)+N('M-6-26L6-20M-6-16L6-10','#ffe2a6',3)+N('M7-29Q11-14 9-6','#7bd35a',3)+P('M-13-7H13L11 13H-11Z','#fff3dc',2.2)+N('M-8 2H8',DO,2.4)),
 tra:()=>que('M4-24L8-38',HONG,2.6)+P('M-12-20H12L9 10H-9Z','#ffd9a0',2.3)+P('M-11.4-10H11.4L10 3H-10Z',DO,1.8)+bong(0,-3.6,2.3,'#ffd23f','#fff')+P('M-14-26H14V-19H-14Z','#ffffff',2)+N('M-8-17V-12','#fff',2,.7),
 water:()=>que('M9-12L17-32',GO,3.2)+P('M-14-16H13L10 10H-10Z','#c98a4e',2.4)+N('M-12-5H11M-11 4H10','#8a5530',1.8)+V(-.5,-16,13.6,5,'#8fe0ff',2.1)+E(-4,-17,4.6,1.5,'#fff',.85),
 wood:()=>[-8,1,9].map((x,i)=>P(`M${x-4}-32L${x+4}-33L${x+4} 10L${x-4} 9Z`,i%2?'#c98a4e':'#b5763f',2.1)+V(x,-32,4,2.6,'#ffe0ad',1.7)).join('')+N('M-12-14H13M-12 0H13','#ffe9a8',3),
 chongchong:c=>que('M0 8L2-28',GO,2.8)+G(2,-31,1,c?.f<0?c.gio*90:(c?.f||0)*22,['#ff5a6e','#ffd23f','#35c48d','#5a9bff'].map((k,i)=>G(0,0,.92,i*90,P('M0 0Q3-16 17-15Q14-3 0 0Z',k,1.9))).join(''))+V(2,-31,3,3,'#ffffff',1.8)};
veVatPham=cam=>{if(!Object.hasOwn(DOCAM,cam))return'';const giu=C,def={};C={id:'vp'+(++dem),def,f:-1,w:0,g:0,gio:0};const b=DOCAM[cam](C);C=giu;
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-27 -48 54 73" width="100%" height="100%" aria-hidden="true"><defs>${Object.values(def).join('')}</defs>${b}</svg>`};
const no=(x,y,k,c,r=0)=>G(x,y,k,r,P('M0 0Q-13-11-14-1Q-13 8 0 0ZM0 0Q13-11 14-1Q13 8 0 0Z',c,2)+V(0,0,3.4,3.4,c,1.8));
const phuong=(x,y,k)=>hoa(x,y,5*k,'#ff5a4a',VANG)+hoa(x+9*k,y+4*k,3.6*k,'#ff7a5a',VANG);

// --- từng nhân vật --- lớp: a sau cùng, b chân, c thân, d tay trái, h đầu, e trước cùng
// tỉ lệ chibi: cả người khoảng 1,5 đầu, vai ở cao 38, đầu to, tay chân ngắn mũm mĩm
const CAO=-78,TO=1.16,mat=(c,o)=>dau(c,{y:CAO,k:TO,...o});
const chanNgan=(c,o)=>haiChan(c,-20,{r:8,r2:8.4,d:8.4,b:7.5,...o});
const TRAI={len:[-26,-34,-35,-46],ngang:[-25,-31,-36,-34],xuong:[-24,-32,-28,-22]},tayTrai=(T,k)=>{if(C.tach&&k!='xuong')C.tach.dx=tay(-12,-37,...TRAI.xuong,{...T,kieu:''});return tay(-12,-37,...TRAI[k],T)},tayPhai=(T,k)=>tay(12,-37,...{len:[26,-34,35,-46],ngang:[25,-31,36,-34],xuong:[24,-32,28,-22]}[k],T);
const tocDai=(c,t,d=0)=>P(`M-43-84Q${-54-c.g}-46-45 ${-18+d}Q0 ${-10+d} 45 ${-18+d}Q${54-c.g}-46 43-84Z`,t)+(c.L?'':N(`M-45-56Q-46-38-41 ${-24+d}M45-56Q46-38 41 ${-24+d}`,sang(t,.3),2.4,.6));
const tocBob=(c,t)=>c.L?'':P('M-39-6C-51 10-49 32-37 34Q-25 36-22 20H22Q25 36 37 34C49 32 51 10 39-6Z',t);
const bimThap=(c,t,n)=>[-1,1].map(s=>G(s*41,-56,1,-s*(6+c.g*3),[0,1,2].map(i=>V(0,i*8.4,7.6-i*.7,6.4,t,2.1)+N(`M-3 ${i*8.4-1}q3 3 6 0`,sang(t,.35),1.5,.7)).join('')+P('M-3 22Q-6 32 0 36Q6 32 3 22Z',t,2)+no(0,22,.5,n))).join('');
// tóc bồng xoáy của nhân vật nam chính
const maiXoay=(c,t)=>{if(c.L)return'';const x=c.x;return P('M2-44Q2-58 17-58Q10-53 14-43Z',t,2.2)+P(`M-38 5C-48-14-45-32-34-37Q-32-48-19-45Q-10-54 4-47Q18-52 26-42C42-36 46-14 38 5Q34-3 33-15Q${26+x}-9 ${20+x}-22Q${12+x}-9 ${-2+x}-23Q${-13+x}-9-29-16Q-33-4-38 5Z`,t)+bongToc()+N(`M${20+x}-22Q${21+x}-30 ${15+x*.6}-36M${-2+x}-23Q${-3+x}-28 ${-7+x*.6}-31`,sang(t,.35),1.8,.65)};
// vòng hoa mai trên tóc nhân vật nữ chính
const vongMai=c=>[[-31,-19],[-22,-30],[-9.6,-36.6],[4,-38],[17,-34.4],[28,-25]].map((q,i)=>[q[0]+c.x*.35,c.L?q[1]+6:q[1],i]).map(([x,y,i])=>la(x,y,.62,i*30-80)+hoa(x,y,i%2?4.4:5.4,i%2?'#fff6d6':'#ffc62e')).join('');
// --- đồ mặc thêm của hai nhân vật chính ---
// hoạ tiết áo dài mua ở chợ: chữ thọ hoặc hoa sen
const hoaSen=(x,y,k)=>G(x,y,k,0,M('M0 6Q-17 4-16-8Q-8-6-4 0Q-9-11-5-17L0-12L5-17Q9-11 4 0Q8-6 16-8Q17 4 0 6Z','#ff9fc4')+M('M0 6Q-8-5 0-19Q8-5 0 6Z','#ffe0ec'));
const HOATIET={},MU={}; // hoa văn áo và mũ bán ở chợ, khai báo trong hangcho.js
const hoaVai=o=>HOATIET[o.hoatiet]?()=>HOATIET[o.hoatiet](o):()=>o.hoatiet=='tho'?[[-9,-17],[9,-17],[0,-25],[0,-11]].map(q=>`<circle class="i" cx="${q[0]}" cy="${q[1]}" r="3.7" fill="none" stroke="${o.hoa||VANG}" stroke-width="1.5"/>`+N(`M${q[0]-1.6} ${q[1]}h3.2M${q[0]} ${q[1]-1.6}v3.2`,o.hoa||VANG,1.2)).join(''):hoaSen(5,-16,.52)+hoaSen(-9,-17,.36)+N('M-15-11q4-3 7 0q4 2 8 0',LUC,1.7);
// nón lá quai lụa, khăn đóng
const nonLa=(c,o)=>(c.L?'':N(`M-31-14Q-33 24 ${c.x*.6} 34Q33 24 31-14`,o.quai||HONG,2.6))+P(c.L?'M-52-8Q-28-43-5-66Q0-70 5-66Q28-43 52-8Q0 8-52-8Z':'M-52-13Q-28-44-5-66Q0-70 5-66Q28-44 52-13Q0-33-52-13Z','#ffe6a6',2.4)+N(c.L?'M-41-20Q0-6 41-20M-29-33Q0-23 29-33M-17-47Q0-41 17-47':'M-41-25Q0-41 41-25M-29-38Q0-49 29-38M-17-50Q0-56 17-50','#d9a24e',1.6,.8)+N('M-20-21L-3-62M20-21L3-62M0-25V-63','#d9a24e',1.1,.5)+N('M-38-23Q-23-39-10-53','#fff',3.4,.6)+(c.L?'':hoa(27+c.x*.4,-27,4.4,'#ff86b0',VANG)+hoa(35+c.x*.3,-21,3.2,'#ffc62e'));
const khanDong=(c,o)=>{const m=o.mauMu||'#3f6fe0';return c.L?P('M-42-5C-49-57 49-57 42-5Q0 8-42-5Z',m)+N('M-41-14Q0-1 41-14M-39-25Q0-13 39-25',VANG,2.2):P('M-42-10C-50-60 50-60 42-10Q29-30 0-31Q-29-30-42-10Z',m)+N('M-41-18Q-28-37 0-38Q28-37 41-18M-39-28Q-26-44 0-45Q26-44 39-28',VANG,2.2)+N('M-33-31Q-26-41-15-45','#fff',3,.4)};
const doiMu=(c,o)=>MU[o.mu]?MU[o.mu](c,o):o.mu=='non'?nonLa(c,o):o.mu=='dong'?khanDong(c,o):'';
// bộ nét vẽ cho hangcho.js và cho.js: svg(hàm vẽ, [x, y, rộng, cao], bề dày viền trắng nếu có, chỉ lấy viền trắng)
const vienTrang=(s,n)=>s.replace(/<(path|ellipse|circle) class="i"[^>]*>/g,'').replace(/ fill-opacity="[^"]*"/g,'').replace(/(fill|stroke)="(?!none)[^"]*"/g,'$1="#fff"').replace(/stroke-width="([\d.]+)"/g,(_,k)=>`stroke-width="${so(+k+n)}"`);
veVatPham.bo={P,V,N,M,E,G,que,hoa,bong,la,sao,vi,sang,toi,vong,VAT,DOCAM,HOATIET,MU,hoaVai,doiMu:(c,o)=>doiMu(c,o),
 svg:(fn,k,trang=0,chiVien=0,tron9=0)=>{const giu=C,def={},id='vp'+(++dem);C={id,def,f:-1,w:0,g:0,gio:0,x:0,vai:(k,n,s)=>{def[k]=`<pattern id="${id+k}" width="${n}" height="${n}" patternUnits="userSpaceOnUse">${s}</pattern>`;return`url(#${id+k})`}};const b=fn(C);C=giu;
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${k.join(' ')}" width="100%" height="100%" aria-hidden="true"><defs>${Object.values(def).join('')}${tron9?khoi(id+'k',tron9):''}</defs>${trang?vienTrang(b,trang):''}${chiVien?'':tron9?`<g filter="url(#${id}k)">${b}</g>`:b}</svg>`}};
// tay phải: đồ đang cầm, hoặc buông tay khi không cầm gì
const doCam=(c,o,T)=>DOCAM[o.cam]?G(43,-48,.92,12+c.g*2,DOCAM[o.cam](c))+tayPhai(T,'len'):tayPhai(T,o.tay0=='len'?'len':'xuong');
const NGUOI={
// Bé Mai, nhân vật nữ chính: áo dài đỏ thêu mai vàng, tóc hai búi thắt nơ, bao lì xì đỏ
nu:(c,o)=>{const m=o.ao||'#f4384c',mu=doiMu(c,o),A=aoDai(c,{y:[-43,-31,-9],r:[13,12.4,22],c:m,co:'#fff4dc',in:o.ao?hoaVai(o):()=>bong(9,-17,3.6,'#ffd23f','#fff')+bong(-9,-15.4,3,'#ffe9a8','#ff9f2e')+bong(0,-24,2.4,'#ffd23f','#fff')}),T={c:m,r:6.4,r2:8.2,vien:VANG};
 return{b:A.sau+chanNgan(c,{c:'#fffaf2',mg:VANG}),c:A.truoc+(c.L?no(0,-31,1.05,VANG)+P('M-2-29L-8-14L-2-16ZM2-29L8-14L2-16Z',VANG,1.7):''),
 d:tayTrai({...T,kieu:'chao'},'len'),
 h:mat(c,{mi:1,toc:'#5a2f2c',trong:'#c9622f',mieng:'toe',r:-3,
  sau:(c,t)=>(c.L?'':[-1,1].map(s=>P(`M${s*34}-4Q${so(s*47+c.g)} 12 ${so(s*43+c.g*2)} 31Q${s*33} 29 ${s*29} 12Z`,t,2.2)).join(''))+(mu?(c.L?'':[-1,1].map(s=>no(s*39,8,.62,DO)).join('')):[-1,1].map(s=>P(`M${s*26}-28L${so(s*44+c.g*2)}-10L${s*37}-12L${s*32}-7Z`,DO,1.8)+V(s*33,-37,14.6,14,t)+N(`M${s*33-8}-40q4-6 10-6`,'#fff',3.2,.34)+N(`M${s*33-6}-32q6 6 12 0`,toi(t,.4),1.7,.5)).join('')+(c.L?[-1,1].map(s=>no(s*26,-27,.9,DO,s*34)).join(''):'')),
  truoc:maiBong,mu:c=>(mu||vongMai(c))+(c.L?'':[-1,1].map(s=>c.B&&s>0?'':E(s*36+(c.B?3:0),15,2.7,2.7,VANG)).join(''))}),
 e:o.cam||o.tay0?doCam(c,o,T):G(43,-47,1.08,13+c.g*3,VAT.lixi())+tayPhai(T,'len')}},

// Bé Lộc, nhân vật nam chính: áo dài xanh mặt trống đồng, khăn quàng đỏ bay, vác cành mai
nam:(c,o)=>{const m=o.ao||'#2f7df0',mu=doiMu(c,o),K=o.hoatiet=='tho'?'#ffb52e':DO,g=c.g*4,A=aoDai(c,{y:[-43,-30,-10],r:[13.8,13.8,21],c:m,vien:'#ffd23f',in:o.ao?hoaVai(o):c=>c.L?N('M-14-16q4-6 8-1q4-6 8-1q4-6 8-1','#bfe0ff',2,.9):G(c.B?-2:0,-25,1,0,'<circle class="i" cx="0" cy="0" r="6.6" fill="none" stroke="#ffd23f" stroke-width="1.7"/>'+M('M'+Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,r=i%2?1.7:4.9;return`${so(Math.sin(a)*r)} ${so(-Math.cos(a)*r)}`}).join('L')+'Z','#ffd23f'))+N('M-14-15q4-5 7-1q4-5 7-1q4-5 7-1','#bfe0ff',1.9,.9)}),T={c:m,r:6.8,r2:8.2,vien:'#ffd23f'};
 const duoi=P(`M-6-42Q-24-46 ${so(-36-g)} ${so(-38+g)}Q${so(-46-g)} ${so(-32+g)} ${so(-54-g)} ${so(-36-g)}L${so(-51-g)} ${so(-29-g)}L${so(-56-g)} ${so(-24-g)}Q${so(-44-g)} ${so(-21+g)} ${so(-34-g)} ${so(-27+g)}Q-20-33-6-33Z`,K,2.2);
 return{a:c.L?duoi+P('M-15-46Q0-39 15-46L16-38Q0-30-16-38Z',K,2.2):duoi,b:A.sau+chanNgan(c,{c:'#fffaf2',mg:DO}),
 c:A.truoc+(c.L?'':P('M-15.6-45Q0-34 15.6-45L16.6-37Q0-26-16.6-37Z',K,2.2)+N('M-11-38Q0-31.6 11-38',sang(K,.5),1.8)),
 d:tayTrai({...T,kieu:'like'},'len'),
 h:mat(c,{ngan:1,toc:'#4a2a2e',trong:'#b5642f',mieng:'toe',dayMay:3,may:-12,r:3,truoc:mu?maiGon:maiXoay,mu:()=>mu,
  sau:(c,t)=>c.L&&!mu?P('M2-44Q2-58 17-58Q10-53 14-43Z',t,2.2)+P('M-38 0C-46-16-45-32-34-37Q-32-48-19-45Q-10-54 4-47Q18-52 26-42C42-36 46-16 38 0Q37 12 27 16L18 14L13 20L4 16L-3 21L-10 16L-18 19L-27 16Q-37 12-38 0Z',t)+N('M-24-20Q-14-33 2-35','#fff',4.4,.28)+N('M-14-2Q-13 7-10 12M4-4V11M18-3Q18 6 15 12',toi(t,.4),1.6,.45):''}),
 e:o.cam||o.tay0?doCam(c,o,T):G(41.5,-37,.94,11+c.g*2,VAT.canhMai())+tayPhai(T,'ngang')}},

// 0 Cô Mỳ: khăn chấm bi, tạp dề, ôm ổ bánh mì khổng lồ
coMy:c=>{const T={c:'#4db8f5',r:6.6,r2:7.4,vien:'#fff'};
 return{b:chanNgan(c,{c:'#4a78d0',mg:'#fff'}),
 c:ao(c,{y:[-43,-16],r:[14,18],c:'#4db8f5'})+(c.L?N('M-13-42L8-26M13-42L-8-26',KEM,4)+N('M-17-24H17',KEM,4)+no(0,-24,.8,KEM):P('M-11-41H11L13-28H18L17-10Q0-5-17-10L-18-28H-13Z',KEM,2.2)+N('M-13-13Q0-9 13-13','#ffb14d',2)),
 h:mat(c,{mi:1,toc:'#7a4030',trong:'#d9782f',mieng:'toe',sau:tocBob,truoc:maiBong,
  mu:c=>(c.L?P('M-41-2C-47-55 47-55 41-2Q0 14-41-2Z',DO)+no(0,8,1,DO):P('M-40-7C-47-55 47-55 40-7Q29-29 0-31Q-29-29-40-7Z',DO)+no(c.B?-24:-27,-31,.95,'#ff6b78',-34))+(c.L?[[-20,-24],[0,-34],[20,-24],[-26,-8],[0,-14],[26,-8]]:[[-33,-20],[-14,-37],[4,-38],[20,-32],[33,-19]]).map(q=>E(q[0],q[1],2.5,2.5,'#fff')).join('')}),
 e:c.L?tayTrai(T,'xuong')+tayPhai(T,'xuong')+G(0,-24,1,-8,VAT.banhMi()):G(c.B?4:0,-23,1,-9+c.g*1.5,VAT.banhMi())+tay(-12,-37,-29,-31,-22,-19,T)+tay(12,-37,30,-34,c.B?26:22,-25,T)}},

// 1 Anh Phở: khăn đầu bếp, bưng tô phở nghi ngút khói
anhPho:c=>{const T={c:'#ffffff',r:6.8,r2:7.6,vien:DO};
 return{b:chanNgan(c,{c:'#5a5f8f',mg:CAM}),
 c:ao(c,{y:[-43,-15],r:[14.5,18.6],c:'#ffffff'})+(c.L?N('M-18-24H18',DO,4.4)+no(0,-24,.7,DO):N('M0-42V-26',"#d9cfe6",1.8)+[-37,-30].map(y=>E(-5,y,1.7,1.7,DO)+E(5,y,1.7,1.7,DO)).join('')+P('M-18.6-25Q0-21 18.6-25L18-9Q0-4-18-9Z',DO,2.2)+bong(0,-15,3.4,VANG,'#fff')),
 d:tayTrai({...T,kieu:'like'},'len'),
 h:mat(c,{ngan:1,toc:'#40262f',da:DA,mat:'hip',mieng:'toe',dayMay:3.6,may:-9,truoc:maiGon,
  mu:c=>(c.L?P('M-36-22Q-52-32-42-46Q-34-58-19-52Q0-66 19-52Q34-58 42-46Q52-32 36-22Z','#ffffff')+P('M-40-6Q-42-20-37-26Q0-16 37-26Q42-20 40-6Q0 5-40-6Z','#ffffff')+P('M0 0L-13 15L-2 11ZM0 0L13 15L2 11Z',DO,2)+N('M-38-11Q0 0 38-11',DO,4.6):P('M-36-24Q-52-32-42-46Q-34-58-19-52Q0-66 19-52Q34-58 42-46Q52-32 36-24Z','#ffffff')+N('M-20-50Q-22-42-17-36M19-50Q21-42 16-36','#d9cfe6',2)+P(`M-40-10Q-41-24-35-30Q0-42 35-30Q41-24 40-10Q${c.x}-31-40-10Z`,'#ffffff')+N(`M-37.6-15Q${c.x}-35 37.6-15`,DO,4.6))}),
 e:G(46,-54,.86,c.g*1.5,VAT.toPho(c))+tay(12,-37,30,-30,42,-40,T)}},

// 2 Cu Tèo cổ động viên: băng đô sao vàng, áo choàng cờ, thổi kèn
cuTeo:c=>{const T={c:'#f22f40',ngan:1,r:6.8,vien:'#ffdf2b',da:DANAU},g=c.g*3;
 return{a:P(`M-14-43Q${-46-g}-30 ${-45-g}-8Q${-22}-1 0-6Q22-1 ${45-g}-8Q${46-g}-30 14-43Z`,'#ec2136')+(c.L?G(0,-24,1,0,M(saoD(10),'#ffdf2b')):''),
 b:chanNgan(c,{c:'#ffffff',mg:'#ffc933',gau:-13,da:DANAU,tat:'#f22f40'}),
 c:ao(c,{y:[-43,-16],r:[14,17.6],c:'#f22f40'})+(c.L?'':G(c.B?3:0,-27,1,0,M(saoD(8),'#ffdf2b'))+N('M-8-44Q0-38 8-44','#ffdf2b',2.4)),
 d:tayTrai({...T,kieu:'v'},'len'),
 h:mat(c,{ngan:1,da:DANAU,toc:'#4a2a2e',mat:'sao',trong:'#e0622f',mieng:'toe',dayMay:3,may:-12,truoc:maiNam,sau:c=>c.L?P('M-27-42Q-22-54-11-50Q-2-62 9-53Q24-57 29-42Q36-34 37-14Q0-6-37-14Q-37-34-27-42Z','#4a2a2e',2.2)+N('M-22-26Q-12-38 2-40','#fff',4,.28):'',
  mu:c=>c.L?N('M-38-9Q0-2 38-9','#ec2136',8)+P('M0-5L-15 12L-4 11L-1 0ZM0-5L15 12L4 11L1 0Z','#ec2136',2):P(`M-38-13Q${c.x}-30 38-13L38-5Q${c.x}-21-38-5Z`,'#ec2136',2.2)+G(c.x,-20.4,1,0,M(saoD(5.4),'#ffdf2b'))+G(-26+c.x*.8,19,1,-10,M('M-5.4-3.6H5.4V3.6H-5.4Z','#ec2136')+M(saoD(2.8),'#ffdf2b'))}),
 e:G(41,-50,.86,-52+c.g*3,VAT.ken())+tayPhai(T,'len')}},

// 3 Nữ sinh áo dài trắng, tóc dài cài hoa phượng, ôm sách
nuSinh:c=>{const A=aoDai(c,{y:[-43,-31,-10],r:[12.6,11.6,20.5],c:'#ffffff',vien:'#ffc2d8',in:()=>bong(8,-17,2.8,'#ffc2d8',VANG)+bong(-8,-15,2.2,'#ffd9a8','#fff')}),T={c:'#ffffff',r:6,r2:7.4,vien:'#ffc2d8'};
 return{a:c.L?'':tocDai(c,'#54303a',-4),b:A.sau+chanNgan(c,{c:'#ffffff',mg:HONG}),
 c:A.truoc+(c.L?'':N('M-11-42Q-13-34-11-27M11-42Q13-34 11-27','#a47cf3',3.6)),
 d:tayTrai({...T,kieu:'chao'},'len'),
 h:mat(c,{mi:1,toc:'#54303a',trong:'#8a5a3f',mieng:'cuoi',tai:0,truoc:maiGiua,r:-3,sau:(c,t)=>c.L?P(`M-38 0C-46-50 46-50 38 0Q${48-c.g} 30 40 50Q0 60-40 50Q${-48-c.g} 30-38 0Z`,t)+N('M-24-18Q-14-31 2-33','#fff',4.4,.28)+N('M-20 6Q-24 30-19 48M0 8V52M20 6Q24 30 19 48',sang(t,.25),2,.6):'',
  mu:c=>c.L?N('M-39-4C-42-52 42-52 39-4','#ff86b0',5):N('M-37-16C-28-44 28-44 37-16',vi(HONG),7.6)+N('M-37-16C-28-44 28-44 37-16','#ff86b0',4)+phuong(24,-31,1.1)}),
 e:c.L?tayPhai(T,'xuong'):G(17,-20,1,0,VAT.sach())+tay(12,-37,29,-30,21,-18,T)}},

// 4 Công chúa Nhật Bình: khăn vành, áo cổ chữ nhật thêu hoa, quạt lụa
nhatBinh:c=>{const m='#ff6a4d',q=c.g*2.4,T={c:m,r:6.8,r2:10,vien:VANG};
 return{b:chanNgan(c,{c:'#fffaf2',mg:VANG,b:4})+P(`M-13-43Q0-47 13-43Q21-24 ${so(26+q)}-8Q0 0 ${so(-26+q)}-8Q-21-24-13-43Z`,m)+[DO,VANG,LUC,LAM].map((k,i)=>N(`M${so(-23.6+q+i*.9)} ${-10-i*3.2}Q0 ${-3.4-i*3.2} ${so(23.6+q-i*.9)} ${-10-i*3.2}`,k,2.6)).join(''),
 c:c.L?bong(0,-31,5,VANG,'#fff'):G(c.B?3:0,0,1,0,P('M-11-44H11V-21H-11Z','#3f6fe0',2.2)+M('M-6-44L0-36L6-44Z','#fff')+N('M-8.4-41V-23.6H8.4V-41',VANG,1.7)+bong(0,-29,3.6,'#ffb7d0',VANG)),
 d:tayTrai({...T,kieu:'chao'},'ngang'),
 h:mat(c,{mi:1,toc:'#40262f',mat:'long',trong:'#b0506a',mieng:'mim',tai:1,truoc:maiGiua,
  mu:c=>(c.L?P('M-43-4C-52-60 52-60 43-4Q0 8-43-4Z','#3f6fe0')+N('M-42-13Q0-1 42-13M-41-24Q0-12 41-24M-34-35Q0-25 34-35',VANG,2.4):P('M-42-9C-52-62 52-62 42-9Q29-29 0-30Q-29-29-42-9Z','#3f6fe0')+N('M-41-17Q-28-36 0-37Q28-36 41-17M-40-27Q-26-43 0-44Q26-43 40-27',VANG,2.2)+hoa(c.x,-37,6,'#ff86b0',VANG)+E(-13+c.x,-34,2.2,2.2,'#fff')+E(13+c.x,-34,2.2,2.2,'#fff'))+(c.L?'':[-1,1].map(s=>c.B&&s>0?'':N(`M${s*36+(c.B?3:0)} 13V21`,VANG,2.4)+E(s*36+(c.B?3:0),23,2.8,2.8,DO)).join(''))}),
 e:G(41,-48,1,14+c.g*3,VAT.quat())+tay(12,-37,27,-30,37,-41,T)}},

// 5 Bé Mỷ vùng cao: khăn quả bông, váy xếp nhiều màu, che ô hoa
beMy:c=>{const m='#4a55b8',T={c:m,r:6.4,r2:7.8,vien:'#ff6fa2'},q=c.g*2;
 const o=V(5,-90,61,60,'#ff5f86',2.6)+vong(8,(i,a)=>i%2?M(`M5-90L${so(5+Math.sin(a-.39)*59)} ${so(-90-Math.cos(a-.39)*58)}Q${so(5+Math.sin(a)*63)} ${so(-90-Math.cos(a)*62)} ${so(5+Math.sin(a+.39)*59)} ${so(-90-Math.cos(a+.39)*58)}Z`,'#ffd34d'):'')+vong(8,(i,a)=>bong(5+Math.sin(a)*51,-90-Math.cos(a)*50,3.4,i%2?'#ff5f86':'#fff',i%2?'#fff':VANG));
 return{a:c.L?'':o,b:chanNgan(c,{c:'#ffffff',mg:DO,gau:-13,tat:'#36aef2',b:6}),
 c:P(`M-13-28H13Q21-18 ${so(25+q)}-10Q0-4 ${so(-25+q)}-10Q-21-18-13-28Z`,'#ff6fa2')+N(`M${so(-20+q*.7)}-15.6Q0-10 ${so(20+q*.7)}-15.6`,'#ffe07a',2.6)+N(`M${so(-22+q)}-11.6Q0-6 ${so(22+q)}-11.6`,'#36d0b0',2.6)+N(`M-6-26L${so(-10+q)}-9M0-26L${so(q)}-7.6M6-26L${so(10+q)}-9`,'#c9347a',1.3,.7)+ao(c,{y:[-43,-25],r:[13,14],c:m})+(c.L?bong(0,-34,4,VANG,'#fff'):N('M-8-44L3-27','#ff6fa2',4)+N('M8-44L-3-27','#36d0b0',4)+`<path class="i" d="M-9-42Q0-31 9-42" fill="none" stroke="#e9eef8" stroke-width="3"/>`)+N('M-14-25.6Q0-22 14-25.6',VANG,3.6),
 d:tayTrai({...T,kieu:'chao'},'len'),
 h:mat(c,{mi:1,toc:'#4a2a34',mat:['long','hip'],trong:'#4a78d0',mieng:'sun',truoc:maiBong,
  sau:c=>[-1,1].map(s=>P(`M${s*34}-4Q${s*47} 12 ${s*41+c.g} 30Q${s*32} 30 ${s*28} 12Z`,'#4a2a34',2.2)+V(s*39+c.g*.8,24,5.4,4.6,'#36d0b0',1.9)).join(''),
  mu:c=>(c.L?P('M-41-6C-46-54 46-54 41-6Q0 6-41-6Z',m)+N('M-40-12Q0-1 40-12','#ff6fa2',4)+N('M-40-20Q0-9 40-20','#ffe07a',3):P('M-40-9C-46-56 46-56 40-9Q0-31-40-9Z',m)+N(`M-38.6-15Q${c.x}-36 38.6-15`,'#ff6fa2',4)+N(`M-36-23Q${c.x}-42 36-23`,'#ffe07a',3)+[-30,-18,-6,6,18,30].map(x=>E(x+c.x*.6,-12-13*(1-(x/33)**2),2.5,2.9,'#fff')).join(''))+[[-41,-12,'#ff5a6e'],[-35,-32,VANG],[-19,-46,'#36d0b0'],[0,-50,'#ff86b0'],[19,-46,VANG],[35,-32,'#36aef2'],[41,-12,'#ff5a6e']].map(p=>V(p[0],p[1],5.8,5.8,p[2],1.9)).join('')}),
 e:c.L?que('M34-74L31-30',GO,3)+tayPhai(T,'len')+o:que('M37-70L32-28',GO,3.4)+tay(12,-37,26,-30,33,-41,T)}},

// 6 Út miền Tây: áo bà ba, khăn rằn, dưa hấu và trái dừa
ut:c=>{const m='#3ccf9a',T={c:m,r:6.6,r2:7.8,vien:'#eafff4'};
 return{a:c.L?'':'',b:chanNgan(c,{c:'#4a3f6a',r2:9,giay:'dep',mg:DO,de:'#ffe07a'}),
 c:ao(c,{y:[-43,-14],r:[13.6,18.6],c:m})+(c.L?'':N('M0-40V-13','#1c9c69',1.8)+[-24,-17].map(y=>E(0,y,1.6,1.6,'#fff')).join('')+N('M-14-22H-6V-17M14-22H6V-17','#1c9c69',1.6))
  +(()=>{const k=c.vai('rn',8,M('M0 0H8V8H0Z','#fff')+M('M0 0H4V4H0ZM4 4H8V8H4Z','#e8435a')),t=c.L?'M-16-45Q0-36 16-45L14-35Q0-28-14-35Z':'M-16-45Q0-37 16-45L13-34L15-18H7L4-32Q0-30-4-32L-7-22H-15L-13-34Z';return P(t,'#ffffff',2.2,'#a82f4f')+M(t,k)+N(t,'#a82f4f',2.2)})(),
 
 h:mat(c,{mi:1,toc:'#5a3030',trong:'#3f9a5f',mieng:'cuoi',mat:'long',truoc:maiLech,r:3,
  sau:(c,t)=>c.L?V(0,14,15,13,t)+N('M-8 11q8-6 16 0','#fff',3,.3)+hoa(12,5,4.6,HONG,VANG):P('M-34 2Q-48 8-44 24Q-38 34-28 24Z',t,2.2),
  mu:c=>c.L?'':G(-27,-29,1,-24,P('M0 7Q-19 5-17-8Q-9-7-6-2Q-11-12-5-18Q-1-14 0-11Q1-14 5-18Q11-12 6-2Q9-7 17-8Q19 5 0 7Z','#ff8fbd',2)+P('M0 7Q-9-4 0-20Q9-4 0 7Z','#ffd0e2',1.9)+E(0,3,2.4,1.8,VANG))}),
 e:G(-47,-38,.98,-6,VAT.dua())+tay(-12,-37,-25,-26,-36,-28,T)+G(43,-47,1,10+c.g*2,VAT.duaHau())+tay(12,-37,27,-28,37,-35,T)}},

// 7 Chú bộ đội trẻ: mũ cối, chào điều lệnh, ba lô cài cành đào
boDoi:c=>{const m='#5cb85a',T={c:m,r:6.8,r2:7.4,da:DANAU,vien:'#dff5c4'};
 return{a:G(-36,-62,1.1,-24+c.g*2,VAT.canhDao())+P('M-27-46H27V-14Q27-10 23-10H-23Q-27-10-27-14Z','#3f9150')+(c.L?P('M-14-32H14V-14H-14Z','#5cb85a',2)+N('M-26-38H26','#2f7a42',2.4):''),
 b:chanNgan(c,{c:'#4aa552',mg:'#8a5a3a'}),
 c:ao(c,{y:[-43,-15],r:[14.4,18],c:m})+(c.L?'':P('M-9-46L0-39L9-46L11-39L4-34L0-39L-4-34L-11-39Z','#4aa552',1.8)+M('M-10-42l4 3.6-2 2.4-3.6-3ZM10-42l-4 3.6 2 2.4 3.6-3Z','#f22f40')+N('M0-34V-20','#2f7a42',1.7)+N('M-12-31H-5M5-31H12','#2f7a42',1.8)+P('M-18-23Q0-19 18-23V-17Q0-13-18-17Z','#a5673f',2)+P('M-4-22.4H4V-15H-4Z',VANG,1.7)),
 d:tayTrai(T,'xuong'),
 h:mat(c,{ngan:1,da:DANAU,toc:'#40262c',trong:'#5a7a3a',mieng:'cuoi',dayMay:3.2,may:-10,truoc:maiGon,
  mu:c=>{const n='#6cc463';return P('M-38-17C-41-50-18-58 0-58C18-58 41-50 38-17Z',n)+N('M-24-42Q-14-52 0-52','#fff',3.6,.45)+N(`M-37-21Q0-30 37-21`,'#3f9150',3.4)+V(0,-58,4,2.6,'#4aa552',1.8)+P(c.L?'M-51-13Q-46-22 0-24Q46-22 51-13Q30 0 0 0Q-30 0-51-13Z':`M-51-11Q-45-24 0-27Q45-24 51-11Q28-10 ${c.x}-16Q-28-10-51-11Z`,n)+(c.L?'':V(c.x,-36,7,7,'#f22f40',2)+G(c.x,-36,1,0,M(saoD(5),'#ffdf2b')))}}),
 e:tay(12,-37,40,-44,37,-79,{...T,kieu:'',r2:6.6})}},

// 8 Bác sĩ Nam: áo blouse, ống nghe, trái tim khoẻ mạnh
bacSi:c=>{const T={c:'#ffffff',r:6.8,r2:7.8,vien:'#8fe0d8'};
 return{b:chanNgan(c,{c:'#4fc9c0',mg:LAM}),
 c:ao(c,{y:[-43,-10],r:[14.4,19.6],c:'#ffffff'})+(c.L?N('M0-26V-10','#cfc3e0',1.8)+N('M-12-26H12','#cfc3e0',2.4):P('M-8-45L0-26L8-45Q0-48-8-45Z','#4fc9c0',2)+N('M0-26V-9','#cfc3e0',1.8)+N('M-14-20H-6V-13M14-20H6V-13','#cfc3e0',1.8)+N('M-10-44Q-12-29-4-26Q3-24 6-30M10-44Q12-36 7-31','#5b6fae',2.6)+V(6,-28,3.6,3.6,'#ffd34d',1.7)),
 d:tayTrai({...T,kieu:'like'},'len'),
 h:mat(c,{ngan:1,toc:'#4a3040',mat:'long',trong:'#2f8fc0',mieng:'toe',kinh:'#4a78d0',dayMay:2.8,may:-12,truoc:maiLech,
  sau:(c,t)=>P(c.L?'M-10-33Q-15-48 0-49Q-5-44-2-41Q4-49 13-46Q6-42 7-33Q-2-25-10-33Z':'M-12-30Q-15-48 0-49Q-5-44-2-41Q4-49 13-46Q6-42 8-30Z',t)}),
 e:G(44,-52+c.g*1.4,1,8,VAT.tim())+tay(12,-37,27,-28,38,-36,T)}},

// 9 Anh phượt thủ: ba lô to, mũ tai bèo, máy ảnh
phuot:c=>{const T={c:'#ffc933',ngan:1,r:6.8,vien:'#fff',da:DANAU},g=c.g*2;
 return{a:que('M44-84V-128',GO,2.6)+P(`M45-128Q54-132 ${so(61+g*.4)}-127V-112Q54-108 45-113Z`,'#ec2136',2)+G(53,-120,1,0,M(saoD(5),'#ffdf2b'))+P('M-40-104H40Q52-104 52-92V-26Q52-14 40-14H-40Q-52-14-52-26V-92Q-52-104-40-104Z','#ff7a4d')+(c.L?P('M-34-50H34V-20H-34Z','#ffa06e',2.2)+N('M-30-42H30','#fff',2.4)+bong(0,-30,4,'#fff',VANG)+P('M-44-16H44Q50-16 50-9T44-2H-44Q-50-2-50-9T-44-16Z','#36c0b0',2.2)+N('M-28-15V-3M28-15V-3','#fff',2.6):P('M-59-60Q-50-62-48-54V-30Q-56-26-60-34Z','#36c0b0',2)+N('M-55-52V-38','#fff',2,.7)),
 b:chanNgan(c,{c:'#c99a62',mg:'#4a78d0',gau:-13,da:DANAU,tat:'#fff'}),
 c:ao(c,{y:[-43,-16],r:[14,17.6],c:'#ffc933'})+(c.L?'':N('M-10-44Q-14-32-12-18M10-44Q14-32 12-18','#e85a35',4.4)+N('M-6-28l6-7 6 7ZM-2-28l2-3','#fff',2)),
 d:tayTrai({...T,kieu:'v'},'len'),
 h:mat(c,{da:DANAU,ngan:1,toc:'#6a3a30',mat:['hip','long'],trong:'#3f7fd0',mieng:'toe',dayMay:3,truoc:maiGon,
  mu:c=>{const n='#6fd0b4';return P('M-32-22C-33-54-20-57 0-57C20-57 33-54 32-22Z',n)+N('M-22-46Q-12-52 0-52','#fff',3.4,.5)+N(`M-32-28Q0-36 32-28`,'#2f9f88',4)+P(c.L?'M-49-8Q-40-26 0-28Q40-26 49-8Q26 0 0 0Q-26 0-49-8Z':`M-49-7Q-41-28 0-30Q41-28 49-7Q27-9 ${c.x}-17Q-27-9-49-7Z`,n)+(c.L?'':G(c.x*1.2,-39,1,0,N('M-20-3Q0-9 20-3','#4a3a6a',2.4)+P('M-20-5H-3Q-3 7-11 7T-20-5Z','#5a4a9a',2)+P('M20-5H3Q3 7 11 7T20-5Z','#5a4a9a',2)+N('M-16-1l4 4M7-1l4 4','#fff',2,.8)))}}),
 e:G(41,-48,.98,6+c.g*2,VAT.mayAnh())+tay(12,-37,27,-28,37,-37,T)}},

// 10 Kỹ sư Linh: mũ bảo hộ, áo phản quang, cờ lê và bản vẽ
kySu:c=>{const m='#ff8433',T={c:'#7ec8ff',r:6.4,r2:7.4,vien:'#fff'};
 return{a:bimThap(c,'#6a3a34',VANG),b:chanNgan(c,{c:'#4a6fc0',mg:VANG}),
 c:ao(c,{y:[-43,-15],r:[14,18],c:m})+(c.L?N('M-10-43L-8-15M10-43L8-15','#fff3a0',4)+N('M-17-25H17','#fff3a0',4):M('M-8-44L0-31L8-44Q0-47-8-44Z','#7ec8ff')+N('M-8-44L0-31L8-44','#b0501f',1.8)+N('M0-31V-14','#b0501f',1.8)+N('M-11-43Q-13-28-12-14M11-43Q13-28 12-14','#fff3a0',4)+N('M-17-23Q-8-21-2-21M2-21Q8-21 17-23','#fff3a0',3.6)),
 d:G(-39,-44,1,-16+c.g*3,VAT.coLe())+tay(-12,-37,-26,-29,-35,-39,T),
 h:mat(c,{mi:1,toc:'#6a3a34',mat:['long','hip'],trong:'#d9782f',mieng:'toe',truoc:maiBong,r:-4,
  mu:c=>{const n='#ffc933';return P(c.L?'M-42-8C-46-58 46-58 42-8Q0 2-42-8Z':'M-41-15C-45-60 45-60 41-15Q0-27-41-15Z',n)+N('M-29-31Q-24-40-15-43.6','#fff',3.8,.7)+P(`M${-7+c.x*.6} ${c.L?-46:-47}Q${c.x*.6}-56 ${7+c.x*.6} ${c.L?-46:-47}L${8+c.x} ${c.L?-6:-23}Q${c.x}-26 ${-8+c.x} ${c.L?-6:-23}Z`,'#ffdc6b',2)+(c.L?'':P(`M${-46+c.x*.4}-13Q${c.x}-34 ${46+c.x}-13Q${44+c.x}-7 ${36+c.x}-9Q${c.x}-22 ${-36+c.x*.4}-9Q${-46+c.x*.4}-7 ${-46+c.x*.4}-13Z`,n,2.2)+V(c.x,-33,5.6,5.6,'#fff',2)+E(c.x,-33,3,3,'#9fe4ff'))}}),
 e:G(40,-46,1,14,VAT.cuonGiay())+tayPhai(T,'len')}},

// 11 Bé Dê đón Tết Đinh Mùi: áo liền thân bông xù, sừng cong, chuông nhỏ, lì xì
beDe:c=>{const m='#fff1d6',v='#c98a5e',T={c:m,r:7.2,r2:8.4},g=c.g*2;
 const bon=(x,y,r)=>V(x,y,r,r,m,2.1,v);
 return{b:chanNgan(c,{c:m,mg:'#c98a4e',r:9,r2:9.4})+(c.L?'':''),
 c:[-17,17].map(x=>bon(x,-22,7)+bon(x*.98,-13,6.4)).join('')+ao(c,{y:[-43,-12],r:[15,19],c:m})+(c.L?[[-8,-32],[8,-32],[0,-22],[-10,-18],[10,-18]].map(q=>N(`M${q[0]-3} ${q[1]}q3-5 6 0t-3 3`,'#e6bd8c',1.8)).join('')+G(0,-15,1,c.g*8,bon(-4,0,5)+bon(4,0,5)+bon(0,-4,5)):E(0,-22,10.6,9,'#fffaf0')+[[-12,-32],[12,-32],[-13,-15],[13,-15]].map(q=>N(`M${q[0]-2.4} ${q[1]}q2.4-4 4.8 0t-2.4 2.4`,'#e6bd8c',1.6)).join(''))+P('M-14-43Q0-34 14-43L13-36Q0-28-13-36Z',DO,2.1)+(c.L?'':V(0,-31,5.4,5.4,VANG,2)+N('M-3-31H3M0-31V-28','#a8601f',1.6)),
 d:tayTrai({...T,kieu:'chao'},'len'),
 h:mat(c,{k:1.08,tai:0,toc:'#6a3a30',mat:'sao',trong:'#e07a2f',mieng:'sun',
  sau:c=>[-1,1].map(s=>P(`M${s*37}-10Q${s*58}-12 ${s*57} ${so(4+g*s)}Q${s*46} 10 ${s*36} 2Z`,m,2.2,v)+M(`M${s*41}-6Q${s*53}-7 ${s*53} ${so(2+g*s)}Q${s*46} 5 ${s*41}-1Z`,'#ffb7cb')).join('')
   +vong(16,(i,a)=>bon(Math.sin(a)*41,-4-Math.cos(a)*38,9.4))+P('M-43 0C-50-54 50-54 43 0C43 26 26 36 0 36C-26 36-43 26-43 0Z',m,c.L?0:2.4,v)+(c.L?[[-18,-22],[0,-30],[18,-22],[-24,-2],[0,-8],[24,-2],[-12,14],[12,14]].map(q=>N(`M${q[0]-5} ${q[1]}q5-8 10 0t-5 5`,'#e6bd8c',2.2)).join(''):''),
  truoc:(c,t)=>c.L?'':P(`M-34-2C-35-38 35-38 34-2Q30-8 28-15Q${17+c.x}-6 ${8+c.x}-16Q${c.x}-5 ${-10+c.x}-15Q${-18+c.x}-6-28-14Q-30-8-34-2Z`,t,2.2),
  mu:c=>(c.L?'':P('M-41-6C-48-58 48-58 41-6Q36-29 0-31Q-36-29-41-6Z',m,2.2,v)+[-14,0,14].map((x,i)=>bon(x+c.x*.7,i==1?-45:-42,8)).join('')+[-1,1].map(s=>E(s*17+c.x,-33.4,2.6,3.1,NAUM)+E(s*17+c.x+.9,-34.6,1,1.1,'#fff')+E(s*24+c.x,-29,2.8,1.7,'#ff9fb8',.9)).join(''))
   +[-1,1].map(s=>P(`M${s*20}-44Q${s*24}-62 ${s*40}-60Q${s*55}-56 ${s*52}-42Q${s*48}-33 ${s*41}-38Q${s*46}-44 ${s*42}-49Q${s*34}-53 ${s*31}-38Z`,'#d99a5c',2.2)+N(`M${s*27}-52l${s*5} 4M${s*36}-58l${s*1} 7M${s*47}-53l${s*-5} 4`,'#ffd9a3',2)).join('')}),
 e:G(39,-46,1,10+c.g*3,VAT.lixi())+tayPhai(T,'len')}},

// Bé Vy đứng xem xe ở quốc lộ: áo vàng, tóc bím, chong chóng
vy:c=>{const m='#ffcf33',T={c:m,r:6.4,r2:7.6,vien:'#fff'};
 return{a:c.L?'':bimThap(c,'#4a2a2e',DO),b:chanNgan(c,{c:'#ff6f86',mg:'#ffffff'}),
 c:ao(c,{y:[-43,-15],r:[13.6,18.2],c:m})+(c.L?bimThap(c,'#4a2a2e',DO):N('M0-40V-14','#e09a1a',1.8)+[-34,-27,-20].map(y=>E(0,y,1.7,1.7,'#fff')).join('')+bong(9,-21,2.8,'#ff7a86','#fff')+bong(-9,-21,2.8,'#ff7a86','#fff')),
 d:tayTrai({...T,kieu:'chao'},'len'),
 h:mat(c,{mi:1,toc:'#4a2a2e',mat:'sao',trong:'#c9622f',mieng:'toe',truoc:maiGiua,r:3,mu:c=>c.L?'':hoa(26,-27,4.6,'#ff86b0',VANG)}),
 e:G(41,-48,1,10,DOCAM.chongchong(c))+tayPhai(T,'len')}},

// Nhân viên quán cafe: áo trắng, tóc đuôi gà, khăn rằn đỏ ở cổ, hai tay bưng khay
phucVu:c=>{const T={c:'#ffffff',r:6.4,r2:7.4,vien:DO};
 return{b:chanNgan(c,{c:'#565a86',mg:DO}),
 c:ao(c,{y:[-43,-15],r:[13.8,18],c:'#ffffff'})+(c.L?N('M-17-24H17',DO,4)+no(0,-24,.7,DO):P('M-18-25Q0-21 18-25L18-10Q0-5-18-10Z',DO,2.2)+bong(0,-15.5,3.2,VANG,'#fff')+no(0,-38,.55,DO)),
 d:tayTrai(T,'len'),
 h:mat(c,{mi:1,toc:'#5a3030',trong:'#8a5a3f',mieng:'cuoi',truoc:maiLech,sau:(c,t)=>P(`M${c.L?-6:14}-38Q44-58 ${so(53+c.g)}-28Q${so(56+c.g*2)}-6 47 8Q46-14 ${c.L?6:26}-24Z`,t,2.2),mu:c=>no(c.L?6:27,-34,.72,DO,20)}),
 e:tayPhai(T,'len')}}
};

let dem=0;
// Khối sáng tối: mép dưới bên phải sậm dần, mép trên bên trái hắt sáng, để mỗi bộ phận tròn đầy như tượng đất nặn chứ không phẳng như giấy
const khoi=(id,n,mo=1,bong='#7a1f55')=>`<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="${n}" result="m"/><feOffset in="m" dx="${so(-n*1.05)}" dy="${so(-n*1.35)}" result="a"/><feComposite in="SourceAlpha" in2="a" operator="out" result="b"/><feFlood flood-color="${bong}" flood-opacity="${(.5*mo).toFixed(2)}"/><feComposite in2="b" operator="in" result="toi"/><feOffset in="m" dx="${so(n*.45)}" dy="${so(n*.8)}" result="c"/><feComposite in="SourceAlpha" in2="c" operator="out" result="d"/><feFlood flood-color="#fff2cf" flood-opacity="${(.36*mo).toFixed(2)}"/><feComposite in2="d" operator="in" result="sang"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="toi"/><feMergeNode in="sang"/></feMerge></filter>`;
const boi=(o,f,mat,nham,gio,tach)=>{const id='pt'+(++dem),w=f<0?0:Math.sin(f*Math.PI/4),def={};
 const c=C={id,def,f,w,gio,nham,tach,L:mat=='u',B:mat=='s',x:mat=='s'?8:0,g:f<0?Math.sin(gio*Math.PI*2)*.6:Math.cos(f*Math.PI/4),
  vai:(k,n,s)=>{def[k]=`<pattern id="${id+k}" width="${n}" height="${n}" patternUnits="userSpaceOnUse">${s}</pattern>`;return`url(#${id+k})`}};
 return[c,NGUOI[o.ve](c,o),()=>Object.values(def).join('')+khoi(id+'to',6.5)+khoi(id+'vua',4.6)+khoi(id+'nho',2.6,.85)]};
const CO={a:'vua',b:'vua',c:'vua',hs:'to',ht:'vua',h:'to'}; // độ rộng mảng sáng tối, còn lại là nhỏ
const veHinh=(o,f=-1,mat='d',nham=0,gio=0)=>{
 const [c,p,def]=boi(o,f,mat,nham,gio),l=k=>p[k]?`<g filter="url(#${c.id}${CO[k]||'nho'})">${p[k]}</g>`:'';
 // quay lưng: lật gương để tay cầm đúng bên, lớp trước người bị thân che
 let s=c.L?l('e')+l('d')+l('b')+l('c')+l('a')+l('h'):l('a')+l('b')+l('c')+l('d')+l('h')+l('e');
 if(c.B&&f>=0)s=`<g transform="rotate(${so((o.nga??1)+c.w*.8)})">${s}</g>`;
 if(o.vua)s=`<g transform="translate(${o.vua[0]} 0) scale(${o.vua[1]})">${s}</g>`; // thu nhẹ cho đồ mang theo nằm gọn trong khung hình
 if(c.L)s=`<g transform="scale(-1 1)">${s}</g>`;
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -175 140 180" width="560" height="720"><defs>${def()}<radialGradient id="${c.id}bong"><stop offset="0" stop-color="#32143a" stop-opacity=".42"/><stop offset="1" stop-color="#32143a" stop-opacity="0"/></radialGradient></defs><ellipse cx="2" cy="0" rx="${(o.bong||30)*1.25}" ry="6" fill="url(#${c.id}bong)"/>${s}</svg>`};
// Từng bộ phận rời cho cudong.js, mỗi cái một ô, xếp lưới: a lưng/khăn/ba lô, b tà sau, cl cr hai chân, c thân, d tay trái (dx: buông),
// e tay phải kèm đồ, hs đầu, hf mặt (hb: nhắm mắt), ht mái tóc và mũ
const LUNG={nam:'khan',nuSinh:'dau',kySu:'dau',vy:'dau',beMy:'cung',boDoi:'balo',phuot:'balo'};
veHinh.tach=(o,mat='d')=>{const t={},[c,p,def]=boi(o,-1,mat,0,0,t);Object.assign(t,{a:p.a,b:p.b,c:p.c,d:p.d,e:p.e});
 return{vua:o.vua,L:c.L,kieu:{bong:o.bong,lung:LUNG[o.ve],vayTruoc:o.ve=='nhatBinh',haiTay:['coMy','nuSinh','beMy','boDoi'].includes(o.ve),chaoLuon:o.ve=='boDoi',tuDo:o.tay0==1},
  svg:(ds,cot,w,h,x,y)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cot*w} ${Math.ceil(ds.length/cot)*h}" width="${cot*w}" height="${Math.ceil(ds.length/cot)*h}"><defs>${def()}<clipPath id="o9"><rect x="${-x}" y="${-y}" width="${w}" height="${h}"/></clipPath></defs>${ds.map((k,i)=>t[k]?`<g transform="translate(${i%cot*w+x} ${(i/cot|0)*h+y})"><g clip-path="url(#o9)"><g${k=='hf'||k=='hb'?'':` filter="url(#${c.id}${CO[k]||'nho'})"`}>${t[k]}</g></g></g>`:'').join('')}</svg>`}};
return veHinh;
})();

const NHAN_VAT={
 nu:{ve:'nu',vua:[-3,.98],ten:'Bé Mai',bong:32},
 nam:{ve:'nam',vua:[-4.4,.97],ten:'Bé Lộc',bong:32},
 // bảy người đầu đi theo thứ tự danh sách N trong game.js; vy (quoclo.js) và phucvu (cafe.js) thêm sau
 npc:[
  {ve:'coMy',bong:32},                    // 0 Cô Mỳ, góc bánh chưng
  {ve:'beDe',bong:32},                    // 1 Bé Dê Đinh Mùi
  {ve:'nuSinh',bong:32},                  // 2 Nữ sinh áo dài trắng, cho chữ
  {ve:'nhatBinh',bong:32},                // 3 Công chúa Nhật Bình
  {ve:'phuot',bong:32},                   // 4 Anh phượt thủ
  {ve:'cuTeo',bong:32},                   // 5 Cu Tèo cổ động viên
  {ve:'ut',vua:[-3.3,.98],bong:32},       // 6 Út miền Tây
  {ve:'boDoi',vua:[3.4,.97],bong:32},     // 7 Chú bộ đội trẻ
  {ve:'bacSi',bong:32},                   // 8 Bác sĩ Nam
  {ve:'anhPho',vua:[-3.5,.98],bong:32},   // 9 Anh Phở
  {ve:'kySu',bong:32},                    // 10 Kỹ sư Linh
  {ve:'beMy',vua:[-5.4,.99],bong:32}]     // 11 Bé Mỷ vùng cao
};
