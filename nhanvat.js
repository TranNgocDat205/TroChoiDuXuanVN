// Bộ nhân vật chibi trang phục Việt: một khung vẽ chung, mỗi người chỉ khai báo tóc, áo, mũ, đồ cầm.
// Khung hình: rộng -70..70, cao -175..5, bàn chân ở gốc (0, 0).
let veVatPham;
const veChibi=(()=>{
const VIEN='#4b2622',DA='#ffe3cf',HONG='#ff8f8f',VANG='#ffd45c';
// pha màu: am > 0 sáng hơn, am < 0 tối hơn
const pha=(hex,am)=>{const h=hex.length==4?[...hex.slice(1)].map(c=>c+c).join(''):hex.slice(1),d=am<0?0:255,k=Math.abs(am);return'#'+[0,2,4].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-k)+d*k).toString(16).padStart(2,'0')).join('')};
const p=(d,f,w=2.8,v=VIEN)=>`<path d="${d}" fill="${f}" stroke="${v}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const n=(d,c=VIEN,w=2.4,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o<1?` opacity="${o}"`:''}/>`;
const m=(d,c,o=1)=>`<path d="${d}" fill="${c}"${o<1?` opacity="${o}"`:''}/>`;
const e=(x,y,a,b,c,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"${o<1?` opacity="${o}"`:''}/>`;
const t=(x,y,r,c,w=2.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${VIEN}" stroke-width="${w}"/>`;
const hoa=(x,y,r,c,nh='#ffd60a')=>[0,1,2,3,4].map(i=>`<circle cx="${(x+Math.sin(i*1.2566)*r).toFixed(1)}" cy="${(y-Math.cos(i*1.2566)*r).toFixed(1)}" r="${(r*.72).toFixed(1)}" fill="${c}" stroke="${pha(c,-.25)}" stroke-width=".8"/>`).join('')+e(x,y,r*.45,r*.45,nh);
const sen=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">`+p('M0 6Q-17 4-16-8Q-8-6-4 0Q-9-11-5-17Q0-13 0-13Q0-13 5-17Q9-11 4 0Q8-6 16-8Q17 4 0 6Z','#ff9fc4',2)+p('M0 6Q-8-5 0-19Q8-5 0 6Z','#ffc4da',2)+'</g>';

// đồ cầm tay, gốc toạ độ là bàn tay
const DO={
 dao:()=>n('M0 8Q4-14-2-34M1-10L13-24M1-20L-10-32','#7a4a30',3.4)+hoa(-2,-36,5,'#ff8fb3')+hoa(14,-26,4.6,'#ff7aa5')+hoa(-11,-33,4,'#ffb3cb')+hoa(5,-12,3.8,'#ff8fb3')+e(9,-17,2.4,2.4,'#ff6b98')+e(-6,-23,2,2,'#ff6b98'),
 mai:()=>n('M-1 9Q3-17-2-38M0-11L15-27M0-22L-13-33','#765137',3.4)+hoa(-2,-39,5.5,'#ffdb47','#df7c16')+hoa(15,-28,5,'#ffe064','#df7c16')+hoa(-13,-34,5,'#ffcf38','#df7c16')+hoa(8,-15,4,'#ffe36e','#df7c16'),
 bouquet:()=>n('M-2 8L-12-27M-2 8L3-33M-2 8L14-24','#568b4b',3)+p('M-14-22L15-22L4 10L-8 10Z','#f5d0a7',2)+m('M-14-22L2-11L15-22L4 10L-8 10Z','#d98981')+n('M-8 0Q2 8 8 0','#b52d47',2.3)+hoa(-13,-28,6,'#ffd84d')+hoa(1,-34,7,'#ff779e')+hoa(13,-24,5.5,'#fff4b8')+hoa(-1,-22,5,'#f9a9c7'),
 banhgoi:()=>p('M-13-23H13V2H-13Z','#5f9d48',2.4)+m('M-13-5H13V2H-13Z','#3f7136')+n('M-4-23V2M5-23V2M-13-14H13M-13-6H13','#f5deb2',2.5),
 mut:()=>p('M-15-24H15L13 5H-13Z','#b92d3c',2.4)+p('M-16-27H16V-17H-16Z','#e44d4c',2)+n('M0-27V5','#f7d579',3)+hoa(0,-9,4,'#ffd45c'),
 fruit:()=>p('M-16-12H16L11 12H-11Z','#bc8652',2.5)+n('M-11-11Q0-36 11-11','#7e5130',3)+[-9,1,10].map((a,i)=>t(a,-14-(i%2)*5,6,'#ffac32',1.4)).join('')+n('M-12-5H12M-9 3H9','#e4b977',1.8),
 fruitmix:()=>p('M-17-12H17L11 12H-11Z','#c08f58',2.5)+n('M-12-11Q0-38 12-11','#805434',3)+t(-11,-14,7,'#79a94e',1.4)+t(3,-23,8,'#f5c246',1.4)+t(12,-14,7,'#e85958',1.4)+t(0,-12,6,'#ef9c2f',1.4)+n('M-12-5H12M-9 3H9','#e4b977',1.8),
 banhmi:()=>`<g transform="rotate(-28)">`+p('M-12-29Q0-39 12-29L12 6Q0 16-12 6Z','#dca047',2.4)+n('M-7-24L7-18M-7-13L7-7','#f6d793',3)+p('M-13 1H13L11 14H-11Z','#fff0ca',1.8)+'</g>',
 tra:()=>p('M-11-23H11L8 8H-8Z','#dcaa78',2)+p('M-13-25H13V-19H-13Z','#fff4df',1.8)+p('M-10-10H10V1H-10Z','#db5753',1.8)+n('M3-24L7-35','#964333',2.7),
 water:()=>p('M-12-18H11L8 9H-9Z','#9f7547',2.4)+e(-.5,-18,11,4,'#8bd8ed')+n('M9-16L15-29','#784e2b',3.5),
 wood:()=>[-6,1,8].map((x,i)=>p(`M${x-3} -31L${x+4} -30L${x+5} 9L${x-3} 8Z`,'#a77744',2)).join('')+n('M-11-8L14-6M-11 0L14 2','#f0d19b',2),
 lixi:()=>`<g transform="rotate(10)">`+p('M-9-24h19v27h-19Z','#e8273a',2.4)+m('M-9-24h19l-9.5 9Z','#b9152a')+e(.5,-10,5,5,VANG)+hoa(.5,-10,2.2,'#e8273a','#fff3a0')+'</g>',
 chongchong:()=>n('M0 8L2-30','#a86b3c',3)+['#ff5a6e','#ffd23f','#3cc8b4','#5a9bff'].map((c,i)=>`<g transform="translate(2 -32) rotate(${i*90+18}) scale(.8)">`+p('M0 0Q3-16 17-15Q14-3 0 0Z',c,2)+'</g>').join('')+t(2,-32,3,'#fff',2),
 but:()=>n('M-3 10L8-26','#b87a3c',3.6)+p('M-3 9l-5 13 10-9Z','#2b2b33',2)+e(8,-27,2.4,2.4,'#e8273a'),
 quat:()=>`<g transform="rotate(14)">`+p('M0 4L-19-20Q0-38 19-20Z','#ffd9ea',2.4)+[-12,-6,0,6,12].map(a=>n(`M0 3L${a}${-26+Math.abs(a)/4}`,'#c86a9a',1.2)).join('')+hoa(-6,-21,2.8,'#ff7aa5')+hoa(5,-23,2.8,'#b07be0')+'</g>',
 den:()=>n('M0-2L12-12V-4','#6b4030',2.4)+`<g transform="translate(13 10)">`+e(0,0,20,20,'#ffd45c',.22)+p('M0-14Q17-12 17 0Q17 12 0 14Q-17 12-17 0Q-17-12 0-14Z','#ff4d4d',2.4)+n('M-7-12Q-12 0-7 12M7-12Q12 0 7 12M0-13V13','#ffd98a',1.4)+p('M-7-16h14v4h-14ZM-7 12h14v4h-14Z','#ffc53d',1.8)+n('M-3 17v9M0 17v11M3 17v9','#ffb52e',1.8)+'</g>',
 gay:()=>n('M1-14Q1-22 9-20M1-14L3 34','#8a5a36',4.4),
 quatmo:()=>`<g transform="rotate(12)">`+n('M0 8V-6','#a86b3c',4)+p('M0-5Q-20-10-16-28Q0-40 16-28Q20-10 0-5Z','#e8cf95',2.4)+n('M0-7V-31M-3-8Q-10-17-9-29M3-8Q10-17 9-29','#b8935a',1.3)+'</g>',
 sen:()=>n('M0 10Q3-4 0-18','#4f9a4a',3.4)+sen(0,-24,.95)+m('M1 2Q12-8 17 0Q9 6 1 2Z','#5fb35a')};

// hai tay ôm đồ trước ngực
const OM={
 banh:()=>p('M-17-51h34q3 0 3 3v25q0 3-3 3h-34q-3 0-3-3v-25q0-3 3-3Z','#5fae4a')+m('M-20-28h40v5q0 3-3 3h-34q-3 0-3-3Z','#3f8a35',.6)+n('M-7-50v29M7-50v29M-19-42h38M-19-30h38','#f6e7a8',2.4)+p('M0-37q-7-7-1-8q2 3 1 8q7-7 1-8','#ffd45c',1.6),
 trong:()=>n('M-15-58Q0-66 15-58','#ffd45c',3)+p('M-22-46v18q22 13 44 0v-18Z','#e23a3a')+n('M-21-34q21 12 42 0','#ffd45c',2.4)+`<ellipse cx="0" cy="-46" rx="22" ry="8" fill="#fff0cf" stroke="${VIEN}" stroke-width="2.6"/>`+e(0,-46,8,3,'#e8b45c')+n('M-27-40L-9-52M27-40L9-52','#a86b3c',4)+e(-8,-53,3,3,'#e23a3a')+e(8,-53,3,3,'#e23a3a'),
 hoa:()=>p('M-22-42h44l-6 22q-16 7-32 0Z','#d9a05a')+n('M-19-34h38M-17-27h34M-10-41l3 21M10-41l-3 21','#a86b3c',1.5)+[[-16,-46],[-6,-51],[6,-51],[16,-46],[0,-44],[-10,-42],[10,-42]].map((q,i)=>hoa(q[0],q[1],4.6,i%3?'#ffd23f':'#ffe36e','#e8701a')).join('')+m('M-22-48q-7-4-6-10q7 2 6 10ZM22-48q7-4 6-10q-7 2-6 10Z','#5fb35a')};

// Icon dùng cùng đường nét vẽ thật của đồ đang cầm, không phải emoji hay ảnh rời.
veVatPham=cam=>DO[cam]?'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-27 -48 54 73" width="100%" height="100%" aria-hidden="true">'+DO[cam]()+'</svg>':'';
let dem=0;
return(o,f=-1,mat='d',nham=0)=>{
 const id='c'+(++dem),w=f<0?0:Math.sin(f*Math.PI/4),lung=mat=='u',ben=mat=='s',lech=ben?9:0;
 const ao=o.ao,toc=o.toc||'#3a221f',quan=o.quan||'#fff6ea',da=o.da||DA,dai=o.kieu=='dai',ba=o.kieu=='ba',lan=o.kieu=='lan';
 const mau=k=>`url(#${id}${k})`,grad=(k,a,b)=>`<linearGradient id="${id}${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -175 140 180" width="560" height="720"><defs>`+grad('a',pha(ao,.16),pha(ao,-.14))+grad('t',pha(toc,.2),toc)+grad('d','#fff0e2',da)+grad('m','#5a2c20','#b8683a')+grad('n','#ffedb8','#e8bd6a')+`</defs>`+e(0,0,31,5,'#3a1a1a',.2);

 // tóc và mũ phía sau đầu
 const sau={
  dai:p('M-41-112Q-48-74-35-44Q-22-36-14-46L14-46Q22-36 35-44Q48-74 41-112Z',mau('t')),
  bob:p('M-42-112Q-50-74-34-66Q0-56 34-66Q50-74 42-112Z',mau('t')),
  bui:[-1,1].map(d=>t(d*35,-143,14.5,mau('t'))+n(`M${d*29}-151q${d*7}-5 ${d*13} 1`,'#fff',2.4,.3)+n(`M${d*28}-143q${d*8} 7 ${d*14} 1`,pha(toc,-.4),1.4,.6)).join(''),
  bim:[-1,1].map(d=>[0,1,2,3].map(i=>`<ellipse cx="${d*(39-i*1.6)}" cy="${-80+i*9}" rx="${8.6-i*.7}" ry="6.6" fill="${mau('t')}" stroke="${VIEN}" stroke-width="2.4"/>`).join('')+p(`M${d*34}-47q${-d*3} 7-1 10q3-1 4 0q3-4 ${d*3}-10Z`,toc,2)+p(`M${d*34}-49l-8-5v9ZM${d*34}-49l8-5v9Z`,'#ff5a6e',1.8)).join(''),
  duoi:p('M22-140Q62-146 53-100Q50-82 42-74Q44-100 24-118Z',mau('t')),
  buom:p('M-40-112Q-46-84-36-72Q0-60 36-72Q46-84 40-112Z',mau('t'))+t(0,-150,13,mau('t'))}[o.kt]||'';
 // khi quay lưng, tóc dài phủ ngoài áo nên vẽ sau thân
 if(!lung)s+=sau;

 // chân: đứng thẳng khi nhìn trước, bước chéo khi nhìn nghiêng
 const chan=(x,k)=>{const nhac=Math.max(0,k)*6,dx=ben?k*8:0,a=x+dx;return p(`M${x-6.5}-32h13L${a+6}${-7-nhac}h-12Z`,quan)+(ba||lan?n(`M${a-5.5}${-10-nhac}h11`,pha(quan,-.25),1.6):'')
  +p(`M${a-8}${-1-nhac}Q${a-9}${-11-nhac} ${a+(ben?1:0)}${-11-nhac}Q${a+(ben?12:9)}${-10-nhac} ${a+(ben?12:8)}${-1-nhac}Z`,o.giay||'#c9483f',2.6)+(o.giay?'':n(`M${a-5}${-7-nhac}q5-3 10 0`,VANG,1.4))};
 s+=chan(ben?-4:-9,-w)+chan(ben?5:9,w);

 // tay: vai ở (±14, -61), góc dương xoay sang trái
 const tay=(d,goc,vat)=>{const vx=d*(ben?6:14),vy=-61,r=goc*Math.PI/180,hx=vx-24*Math.sin(r),hy=vy+24*Math.cos(r);
  return`<g transform="translate(${vx} ${vy}) rotate(${goc})">`+t(0,24,5,da,2.4)+p(dai?'M-6-1Q0-7 6-1L8 20Q0 24-8 20Z':'M-6-1Q0-7 6-1L7 17Q0 21-7 17Z',mau('a'),2.6)+n(dai?'M-6.5 17Q0 20.5 6.5 17':'M-6 14Q0 17 6 14',lan?'#fff':VANG,1.6)+'</g>'+(vat?`<g transform="translate(${hx.toFixed(1)} ${hy.toFixed(1)})">${vat}</g>`+t(hx,hy,4.6,da,2.2):'')};
 const om=OM[o.cam],cam=!om&&DO[o.cam],vung=w*16,thap=o.cam=='gay'||o.cam=='den',gocCam=o.cam=='gay'?-32:o.cam=='den'?-62:-92,
  nghieng=thap?0:ben?26:20,vatCam=cam&&`<g transform="rotate(${nghieng})">${cam()}</g>`;
 if(lung&&cam)s+=tay(1,gocCam,vatCam); // cầm đồ phía trước mặt nên bị thân che một phần
 if(ben)s+=tay(-1,-vung*1.4);
 else if(!om||lung)s+=tay(-1,20+(lung?-vung:vung));

 // thân áo
 const g1=w*2.5;
 if(dai){s+=p(`M-13-66Q0-70 13-66Q18-56 13-46Q21-31 ${24+g1}-14Q12-8 0-10Q-12-8 ${-24+g1}-14Q-21-31-13-46Q-18-56-13-66Z`,mau('a'));
  s+=m(`M-13-46Q-21-31 ${-24+g1}-14Q-17-11-12-11Q-14-30-7-46Z`,pha(ao,-.35),.35);
  if(!lung){s+=n('M2-66Q12-60 13-50','#ffe9a8',2)+[[5,-64],[10,-59],[13,-52]].map(q=>e(q[0],q[1],1.7,1.7,VANG)).join('');
   s+=o.hoatiet=='tho'?[[-6,-52],[-8,-30],[8,-36],[0,-19],[15,-20],[-17,-19]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="4.2" fill="none" stroke="${VANG}" stroke-width="1.5" opacity=".85"/>`+n(`M${q[0]-2}${q[1]}h4M${q[0]}${q[1]-2}v4`,VANG,1.2,.85)).join('')
    :o.hoatiet=='sen'?sen(5,-23,.62)+n('M5-19Q3-13-3-11M-10-20q4-4 8 0','#bfe8a0',1.8)+hoa(-7,-34,2.4,'#fff')
    :hoa(8,-25,3.6,o.hoa||'#fff')+hoa(-8,-19,3,o.hoa||'#fff')+hoa(-3,-34,2.4,o.hoa||'#fff')+n('M8-20Q3-15-3-15',VANG,1.4,.8)}
  s+=n(`M${-22+g1}-17Q-12-12 0-13.5Q12-12 ${22+g1}-17`,VANG,1.8)}
 else{s+=p('M-14-66Q0-70 14-66Q19-54 18-27Q0-21-18-27Q-19-54-14-66Z',mau('a'))+m('M-14-60Q-19-46-18-27Q-13-25-9-24.5Q-13-44-14-60Z',pha(ao,-.35),.35);
  if(lan){s+=[-15,-5,5,15].map(a=>t(a,-26,5,'#fff3dc',1.8)).join('')+(lung?'':n('M0-66V-32','#fff3dc',4)+[-58,-49,-40].map(y=>e(0,y,2.2,2.2,'#e23a3a')).join(''))+p('M-17-38h34v6h-34Z','#e23a3a',2)}
  else if(o.yem&&!lung)s+=m('M-7-67L0-48L7-67Z','#fff0e2')+p('M-9-56L0-66L9-56L8-30Q0-27-8-30Z','#ff5a6e',2)+hoa(0,-44,3,'#fff')+p('M-18-37Q0-31 18-37v6Q0-25-18-31Z','#7fd37a',2)+p('M-3-32l-4 14 6-2 3-11Z','#7fd37a',1.8);
  else if(!lung)s+=n('M0-66V-25',pha(ao,-.4),1.8)+[-56,-46,-36].map(y=>e(0,y,1.8,1.8,'#fff3dc')).join('')+n('M-13-37h8v7h-8ZM5-37h8v7h-8Z',pha(ao,-.4),1.4,.8)}
 if(dai||ba)s+=p('M-8-71Q0-68 8-71L8-64Q0-60-8-64Z',mau('a'),2.2);
 if(o.ran){const k='#fff';s+=p('M-15-68Q0-60 15-68L14-59Q0-51-14-59Z',k,2.2)+n('M-12-65l2 8M-5-63l1 8M4-63l-1 8M11-65l-2 8M-14-63Q0-55 14-63','#3a2a35',2);if(!lung)s+=p('M5-58l10 3-3 20-10-2Z',k,2.2)+n('M4-51l10 2M3-44l10 2M9-57l-3 19','#3a2a35',1.8)}

 if(om){s+=lung?'':om()+tay2(da)}
 else if(!cam)s+=ben?tay(1,vung*1.4):tay(1,-20+(lung?-vung:vung));
 if(om&&lung)s+=tay(1,-20-vung);

 // đầu
 s+=`<g transform="translate(0 ${f<0?0:(Math.abs(w)*-1.5).toFixed(1)})">`;
 if(lung&&o.kt!='bui')s+=sau;
 if(!lung){
  s+=t(-37+(ben?2:0),-101,6.5,mau('d'),2.4)+(ben?'':t(37,-101,6.5,mau('d'),2.4))+p('M-38-112C-39-150 39-150 38-112C40-85 22-69 0-69C-22-69-40-85-38-112Z',mau('d'));
  const gia=o.gia,L=-16+lech,R=16+lech*.75,mx=lech*1.05;
  [[L,1],[R,ben?.82:1]].forEach(([x,q],i)=>{const d=i?1:-1,mk=ben&&i?3:9;
   if(nham||o.cuoi)s+=n(`M${x-7*q}-98Q${x}${nham?-93:-106} ${x+7*q}-98`,VIEN,3.2);
   else s+=`<ellipse cx="${x}" cy="-99" rx="${7*q}" ry="9.6" fill="${mau('m')}"/>`+e(x,-99.5,3.8*q,5.8,'#2a1210')+e(x+2.3*q,-103.5,2.7*q,3.3,'#fff')+e(x-2.6*q,-94.6,1.7*q,2,'#fff',.9)+n(`M${x-7.6*q}-103Q${x}-112.5 ${x+7.6*q}-103`,VIEN,3.2)+(o.nu?n(`M${x+d*7.4*q}-104l${d*4}-3.4M${x+d*8*q}-100.6l${d*3.6}-1`,VIEN,2):'');
   s+=n(`M${x-5*q}${-116-(o.nu?0:1)}q${5*q}-3.6 ${10*q}${i?1:0}`,gia?'#b9aeb0':pha(toc,.1),o.nu?1.8:2.8);
   s+=e(x+d*mk,-86.5,6.2*q,3.9,HONG,.55)+n(`M${x+d*(mk-2)-1}-87.5l-1.4 2.6M${x+d*(mk+2)-1}-87.5l-1.4 2.6`,'#ff6f78',1.1,.7);
   if(gia&&!(ben&&i))s+=n(`M${x+d*10}-95l${d*3.5}-1.6M${x+d*10}-92.6l${d*3.5} .6`,'#c98a72',1.2)});
  s+=n(`M${mx-1}-91.5q1.4 1 2.6 0`,'#d98a70',1.8);
  s+=o.rau?'':p(`M${mx-5.5}-85Q${mx}-83.4 ${mx+5.5}-85Q${mx+4}-76.4 ${mx}-76.4Q${mx-4}-76.4 ${mx-5.5}-85Z`,'#c4384a',1.8)+m(`M${mx-2.8}-78.8Q${mx}-81.6 ${mx+2.8}-78.8Q${mx}-76.2 ${mx-2.8}-78.8Z`,'#ff9a9a');
  if(o.ria)s+=n(`M${mx-8}-86Q${mx-4}-90 ${mx}-87.4Q${mx+4}-90 ${mx+8}-86`,toc,2.6);
  if(o.rau)s+=p(`M${mx-17}-85Q${mx}-91 ${mx+17}-85Q${mx+15}-62 ${mx}-50Q${mx-15}-62 ${mx-17}-85Z`,'#fffaf2',2.2)+n(`M${mx-7}-74q0 9 4 14M${mx}-76v20M${mx+7}-74q0 9-4 14`,'#d9cfc6',1.5)+p(`M${mx-13}-84Q${mx-6}-91 ${mx}-86.5Q${mx+6}-91 ${mx+13}-84Q${mx+5}-83 ${mx}-84.6Q${mx-5}-83 ${mx-13}-84Z`,'#fff',1.8)+m(`M${mx-4}-82.6Q${mx} -77 ${mx+4}-82.6Z`,'#c4384a');
  if(o.kinh)s+=[L,R].map(x=>`<circle cx="${x}" cy="-98.5" r="11" fill="#fff" fill-opacity=".16" stroke="#8a5a3a" stroke-width="2"/>`).join('')+n(`M${L+11}-99q${(R-L)/2-11}-3 ${R-L-22} 0`,'#8a5a3a',2);
 }else s+=p('M-41-108C-46-158 46-158 41-108C43-84 24-67 0-67C-24-67-43-84-41-108Z',mau('t'))+n('M-20-78Q-24-96-20-116M0-72V-112M20-78Q24-96 20-116',pha(toc,-.35),1.6,.5);

 // tóc trước trán
 if(!lung){const a=lech*.8;
  s+=o.nu?p(`M-42-100Q-50-158 0-158Q50-158 42-100Q38-108 36-120Q${30+a}-113 ${20+a}-113Q${14+a}-119 ${12+a}-126Q${8+a}-113 ${-3+a}-112Q${-8+a}-118 ${-9+a}-125Q${-16+a}-112 ${-28+a*.5}-112Q-36-118-36-120Q-38-108-42-100Z`,mau('t'))
   +p('M-41-112Q-46-92-38-78Q-33-92-35-114Z',mau('t'),2.2)+(ben?'':p('M41-112Q46-92 38-78Q33-92 35-114Z',mau('t'),2.2))
   :p(`M-42-102Q-50-157 0-157Q50-157 42-102Q37-108 36-121Q${22+a}-118 ${12+a}-130Q${4+a}-117 ${-14+a}-117Q${-10+a}-121 ${-9+a}-126Q-24-114-36-117Q-37-108-42-102Z`,mau('t'));
  if(!o.mu||o.mu=='man')s+=n('M-27-135Q-14-147 4-146','#fff',4,.32)+n('M12-144l5 2','#fff',3.4,.32)}
 if(lung&&o.kt=='bui')s+=sau;

 // mũ, khăn
 if(o.mu=='man'){const c=o.mauMu||'#e8273a';s+=p('M-45-120C-50-178 50-178 45-120Q30-146 0-146Q-30-146-45-120Z',c)+n('M-43-130C-42-170 42-170 43-130M-38-134C-34-160 34-160 38-134',pha(c,-.28),1.6,.7)+n('M-33-143Q-24-154-9-157','#fff',3,.4);if(!lung)s+=hoa(-31,-139,4.6,'#ffd23f','#e8701a')+hoa(-22,-147,3.2,'#fff')}
 if(o.mu=='dong'){const c=o.mauMu||'#27408f';s+=p('M-43-117C-49-172 49-172 43-117Q24-135 0-135Q-24-135-43-117Z',c)+n('M-41-127Q-20-146 6-147M-37-137Q-16-154 8-155M41-127Q20-146-6-147M37-137Q16-154-8-155',lung?pha(c,-.3):'#ffd98a',1.8,.8)+n('M-31-141Q-22-151-9-154','#fff',3,.3)}
 if(o.mu=='non'){if(!lung)s+=n(`M-35-116Q-32-76 ${lech}-68Q32-76 35-116`,o.quai||'#ff7aa5',2.6);s+=p('M-57-119Q-28-148-5-171Q0-175 5-171Q28-148 57-119Q0-138-57-119Z',mau('n'))+n('M-43-129Q0-146 43-129M-31-140Q0-153 31-140M-19-152Q0-160 19-152','#c08f45',1.4,.75)+n('M-22-122L-3-168M22-122L3-168M0-126V-170','#c08f45',1,.45)+m('M-46-122Q-24-144-9-160Q-24-138-31-126Z','#fff',.45);if(o.nu&&!lung)s+=hoa(27,-131,3.8,'#ff8fb3')+hoa(34,-126,2.8,'#ffd23f')}
 if(o.mu=='bang')s+=p('M-42-128Q0-148 42-128L41-117Q0-136-41-117Z','#e8273a')+(lung?p('M-2-128l-12 20 9 1 6-14 5 15 9-2Z','#e8273a',2.2):e(lech*.6,-133,5,4.4,VANG)+n('M-34-126Q-20-134-10-136','#fff',2,.4));
 if(o.kt=='bui'&&o.mu!='man')s+=[-1,1].map(d=>p(`M${d*31}-133q${-d*9} 2-${d<0?-1:1} 9ZM${d*31}-133q${d*9} 3 ${d*7} 11Z`,'#ffd23f',1.8)+hoa(d*31,-134,3.8,'#ff6f91')).join('');
 if(o.mu=='nhung')s+=p('M-44-121C-48-168 48-168 44-121Q28-144 0-144Q-28-144-44-121Z',o.mauMu||'#5a2a5e')+n('M-39-133Q0-172 39-133',pha(o.mauMu||'#5a2a5e',.35),1.8,.7);
 s+='</g>';
 // tay cầm đồ vẽ sau cùng để món đồ không bị đầu che
 if(cam&&!lung)s+=tay(1,ben?(o.cam=='gay'?-30:thap?-66:-96):gocCam,vatCam);
 return s+'</svg>'};
// hai bàn tay ôm đồ
function tay2(da){return t(-20,-36,5,da,2.4)+t(20,-36,5,da,2.4)}
})();

const NHAN_VAT={
 nu:{nu:1,ao:'#f2566f',kieu:'dai',hoatiet:'sen',toc:'#3a211f',kt:'bim',mu:'man',mauMu:'#ffc53d',cam:'dao'},
 nam:{ao:'#2f6fd0',kieu:'dai',hoatiet:'tho',toc:'#33201f',mu:'dong',mauMu:'#234a9c',cam:'lixi',giay:'#33364a'},
 // thứ tự NPC giữ nguyên như danh sách N trong game.js
 npc:[
  {nu:1,gia:1,kinh:1,cuoi:1,ao:'#a06a48',kieu:'ba',quan:'#4a3436',toc:'#cfc6c8',kt:'buom',mu:'nhung',mauMu:'#7a4a3a',cam:'banh',giay:'#8a5a3a'}, // bà Năm
  {nu:1,ao:'#ffb14d',kieu:'ba',yem:1,quan:'#e8566f',toc:'#3a211f',kt:'bui',cam:'chongchong'},                                                 // bé Bông
  {gia:1,rau:1,ao:'#3a4668',kieu:'dai',hoatiet:'tho',toc:'#e4dedd',mu:'dong',mauMu:'#2a2f45',cam:'but',giay:'#2b2b35'},                        // ông đồ
  {nu:1,ao:'#9a62d4',kieu:'dai',hoa:'#ffe3f2',toc:'#2f1d2a',kt:'dai',mu:'non',quai:'#c08af0',cam:'quat'},                                     // cô gái Huế
  {ria:1,ao:'#d9853b',kieu:'ba',ran:1,quan:'#5a4038',toc:'#33201f',mu:'',cam:'den',giay:'#7a4a30'},                                           // chú bán đèn lồng
  {cuoi:1,ao:'#ffb52e',kieu:'lan',quan:'#e23a3a',toc:'#33201f',mu:'bang',cam:'trong',giay:'#ffd45c'},                                         // đội múa lân
  {ao:'#3aa583',kieu:'ba',ran:1,quan:'#3d3a45',toc:'#33201f',mu:'non',quai:'#c9a56a',cam:'hoa',giay:'#6b4a36'},                               // anh bán hoa
  {gia:1,rau:1,cuoi:1,ao:'#a8433f',kieu:'dai',hoatiet:'tho',toc:'#e4dedd',mu:'dong',mauMu:'#7a2a2a',cam:'gay',giay:'#4a3030'},                 // ông
  {nu:1,gia:1,cuoi:1,ao:'#4f9a80',kieu:'dai',hoa:'#ffe9a8',toc:'#d8d0d2',kt:'buom',mu:'nhung',mauMu:'#2f6b5a',cam:'quatmo'},                    // bà
  {nu:1,ao:'#4aa8e0',kieu:'dai',hoatiet:'sen',toc:'#3a2420',kt:'bob',mu:'man',mauMu:'#ffc53d',cam:'sen'},                                     // thiếu nữ dạo xuân
  {nu:1,ao:'#e8344a',kieu:'dai',hoa:'#ffe36e',toc:'#33201f',kt:'duoi',mu:'man',mauMu:'#ffc53d',cam:''},                                       // cô bán vé
  {cuoi:1,ao:'#8a5f42',kieu:'ba',ran:1,quan:'#4a3a3a',toc:'#33201f',mu:'non',quai:'#c9a56a',cam:'',giay:'#8a5a3a'}]                             // chú bé chăn trâu
};
