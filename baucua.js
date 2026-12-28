// Bầu Cua: chiếu dưới quê, 3 xúc xắc, tiền ảo trong game.
// Mỗi mặt trúng n lần thì trả lại tiền đặt và thưởng thêm n lần.
const BC_MAT=['Bầu','Cua','Tôm','Cá','Gà','Nai'],BC_PHINH=[1000,5000,10000,50000];
// Tiền nhận về (gồm cả vốn) theo cược mỗi mặt và 3 mặt xúc xắc
const bcTra=(cuoc,xx)=>cuoc.reduce((s,v,i)=>{const n=xx.filter(d=>d==i).length;return s+(n?v*(n+1):0)},0);

if(typeof document!='undefined'){
const eye=(a,b)=>sc(a,b,4.5,'#fff',2)+sc(a+.8,b,1.6,'#140c0c',1);
const BC_HINH=[
 sp('M50 22Q66 24 63 41Q62 48 70 55Q82 70 68 84Q50 95 32 84Q18 70 30 55Q38 48 37 41Q34 24 50 22Z','#5fae3c')+sn('M50 22Q48 12 58 8','#4a2f16',5)+sp('M52 16Q66 4 78 14Q66 24 52 16Z','#2f8a3c',2.5)+sn('M34 66q2 12 12 16','#c9f09a',4),
 [-1,1].map(d=>sn(`M${50+d*24} 60L${50+d*42} 56M${50+d*24} 67L${50+d*42} 71M${50+d*20} 74L${50+d*34} 86`,'#8c0f18',5)+sn(`M${50+d*22} 50L${50+d*34} 36`,'#d0142a',7)+sp(`M${50+d*30} 38Q${50+d*22} 16 ${50+d*36} 12L${50+d*36} 24L${50+d*44} 16Q${50+d*50} 34 ${50+d*30} 38Z`,'#e5202e')).join('')+sp('M20 60Q24 40 50 40Q76 40 80 60Q74 82 50 82Q26 82 20 60Z','#e5202e')+eye(41,46)+eye(59,46)+sn('M40 66q10 8 20 0','#140c0c',3),
 sn('M30 28Q12 20 8 40M32 26Q20 8 6 18','#c4501a',2.5)+sp('M26 34Q40 16 62 24Q88 36 82 62Q78 80 58 84L54 74Q66 68 66 56Q64 44 48 46Q32 48 26 34Z','#ff8a3c')+sn('M58 25Q54 36 56 46M72 33Q64 42 64 50M82 48Q72 52 66 56M81 64Q72 64 64 62','#b8480f',2.5)+sp('M58 78L36 74L44 84L34 94L58 88Z','#e8601a')+sn('M44 46l-4 12M52 46l-1 12M34 44l-6 10','#c4501a',3)+eye(38,32),
 sp('M66 50L92 30Q86 50 92 70Z','#2456b8')+sp('M40 32Q52 14 64 34Z','#2456b8')+sp('M10 50Q28 24 54 30Q70 36 74 50Q70 64 54 70Q28 76 10 50Z','#4a9be0')+sn('M36 34Q44 50 36 66','#1c3f86',3)+sn('M48 42q6 8 0 16M58 42q6 8 0 16','#dff0ff',2.5)+eye(25,46)+sn('M13 53q6 3 10 1','#140c0c',2.5),
 sp('M66 52Q94 50 90 18Q76 20 70 36Q66 24 58 44Z','#1f5a3a')+sp('M28 34Q30 54 26 62Q32 82 54 80Q76 78 74 52Q56 58 46 48L44 28Z','#d9772a')+sp('M42 56Q58 54 64 64Q52 74 42 66Z','#a8451a',2.5)+sp('M26 18q4-10 8 0q4-10 8 0q6-6 5 6L28 26Z','#e0182d',2.5)+sc(35,30,11,'#e88a3a')+sp('M25 28L12 33L25 36Z','#ffc41f',2.5)+sp('M27 39q-1 11 5 9Z','#e0182d',2)+eye(33,28)+sn('M46 80v12M58 79v13M40 92h10M52 92h11','#e8a020',4),
 [-1,1].map(d=>sn(`M${50+d*9} 34Q${50+d*14} 20 ${50+d*30} 8M${50+d*15} 22L${50+d*12} 6M${50+d*21} 16L${50+d*36} 22`,'#6b4220',5)+sp(`M${50+d*15} 42Q${50+d*38} 32 ${50+d*36} 48Q${50+d*26} 54 ${50+d*15} 50Z`,'#c98a4a',2.5)).join('')+sp('M34 40Q50 26 66 40Q70 58 60 74Q50 92 40 74Q30 58 34 40Z','#c98a4a')+sp('M42 72Q50 62 58 72Q56 86 50 86Q44 86 42 72Z','#f4e0c0',2)+sc(50,74,4.5,'#2a1410',1)+eye(41,52)+eye(59,52)+[[46,38],[54,38],[50,44]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#fff3d0"/>`).join('')
].map(b=>`<svg viewBox="0 0 100 100" aria-hidden="true">${b}</svg>`);
document.head.append(el('style','',`
#baucua{container-type:size;background:radial-gradient(circle at 50% 30%,#7a4a22,#3a1f0e);color:#fff3d1}
#baucua .in{min-height:100%;display:grid;grid-template:auto auto 1fr auto/1fr;gap:10px;max-width:1280px;margin:auto;padding:calc(10px + env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px)) 12px max(12px,env(safe-area-inset-left,0px));justify-items:center;--o:min(29cqw,19cqh)}
#baucua .top{justify-self:stretch;padding-right:110px;text-align:left;line-height:1.35}
#baucua .top b{font-size:17px}#baucua .top small{opacity:.85}
#baucua .dia{align-self:center;text-align:center}
#baucua .khay{position:relative;width:calc(var(--o)*2.3);height:calc(var(--o)*1.35);margin:auto;border-radius:50%;background:#fffaf0;border:6px solid #2f6fb0;display:flex;align-items:center;justify-content:center;gap:4%}
#baucua .xx{width:23%;background:#fff;border:2px solid #7a5a3a;border-radius:18%;padding:2%;box-shadow:0 3px 5px #0005}
#baucua .to{position:absolute;inset:-14% 6% 0;border-radius:50% 50% 46% 46%;background:radial-gradient(circle at 38% 25%,#fff,#dfe8f2 55%,#a9b8cc);border:4px solid #2f6fb0;transition:transform .45s,opacity .45s}
#baucua .to.mo{transform:translateY(-70%) rotate(-14deg);opacity:0;pointer-events:none}
#baucua .to.lac{animation:lac .16s linear infinite alternate}
@keyframes lac{from{transform:translate(-7px,2px) rotate(-5deg)}to{transform:translate(7px,-4px) rotate(5deg)}}
@media(prefers-reduced-motion:reduce){#baucua .to.lac{animation-duration:.6s}}
#baucua .say{min-height:2.8em;margin-top:8px;line-height:1.4;font-weight:700}
#baucua .ban{display:grid;grid-template-columns:repeat(3,var(--o));gap:8px;align-content:center}
#baucua .o{position:relative;width:var(--o);height:var(--o);margin:0;padding:4px;background:#fffaf0;border:3px solid #c9984a;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;touch-action:manipulation}
#baucua svg{display:block;width:100%}
#baucua .o svg{width:72%}
#baucua .o.trung{border-color:#ffc83d;box-shadow:0 0 0 4px #ffc83d,0 0 22px #ffc83d}
#baucua .o i{position:absolute;right:-5px;top:-7px;font:700 13px 'Be Vietnam Pro',sans-serif;background:#b3121f;color:#fff;border:2px solid #fff;border-radius:12px;padding:2px 8px}
#baucua .bar{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
#baucua .bar button{margin:0;min-height:44px}
#baucua .bar .phinh[aria-pressed=true]{outline:3px solid #fff}
#baucua .bar .lacbtn{background:#d0142a;color:#fff;min-width:110px}
@container (min-aspect-ratio:1/1){#baucua .in{grid-template:auto 1fr auto/1fr 1.25fr;--o:min(18cqw,30cqh)}#baucua .top,#baucua .bar{grid-column:1/-1}#baucua .khay{--o:min(17cqw,26cqh)}}`));
const bc=el('div','position:fixed;inset:0;z-index:13;overflow:auto;display:none');bc.id='baucua';document.body.append(bc);
let cuoc=Array(6).fill(0),cu=null,phinh=5000,pha='dat',xx=[0,1,3],hen=0,loi='';
const vnd=n=>n.toLocaleString('vi-VN')+'đ',tong=()=>cuoc.reduce((a,b)=>a+b,0);
// dựng khung một lần, sau đó chỉ cập nhật để hoạt ảnh không bị ngắt
const trong=el('div','');trong.className='in';const dau=el('div','');dau.className='top';
const dia=el('div',''),khay=el('div',''),to=el('div',''),noi=el('div','');dia.className='dia';khay.className='khay';to.className='to';noi.className='say';noi.setAttribute('aria-live','polite');dia.append(khay,noi);
const ban=el('div','');ban.className='ban';const oo=BC_MAT.map((n,i)=>{const b=btn('',()=>dat(i));b.className='o';ban.append(b);return b});
const thanh=el('div','');thanh.className='bar';trong.append(dau,dia,ban,thanh);bc.append(exitBtn('Rời chiếu',roi),trong);
const xucxac=[0,1,2].map(()=>{const d=el('div','');d.className='xx';khay.append(d);return d});khay.append(to);
let online=false,het=0,van=0,treo=null;
const dem=()=>{if(!online||loi)return;const s=Math.max(0,Math.ceil((het-Date.now())/1000));
 if(pha=='dat')noi.textContent=`Còn ${s}s đặt cược`+(tong()?`, đang đặt ${vnd(tong())}`:'');
 if(pha=='lac')noi.textContent='Lắc lắc lắc...'};
setInterval(dem,200);
window.bcOnline=m=>{if(!online&&pha=='lac')return;
 const moiVan=!online||m.round!=van;online=true;het=Date.now()+m.left;
 if(treo&&treo.round!=m.round){pay(treo.tong);treo=null} // lỡ mất kết quả thì hoàn tiền
 if(moiVan){van=m.round;cuoc.fill(0);loi=''}
 pha=m.pha;
 if(pha=='lac'){loi='';const t=tong();if(t&&t<=money&&!treo){pay(-t);cu=[...cuoc];treo={round:van,cuoc:cu,tong:t}}else if(!treo)cuoc.fill(0)}
 if(pha=='mo'){xx=m.xx;loi=`Ra ${xx.map(d=>BC_MAT[d]).join(', ')}. `;
  if(treo){const nhan=bcTra(treo.cuoc,xx),lai=nhan-treo.tong;if(nhan)pay(nhan);loi+=lai>0?`Bạn lời ${vnd(lai)}!`:lai==0?'Bạn hoà vốn.':`Bạn mất ${vnd(-lai)}.`;treo=null}}
 ve();dem()};
window.bcOff=()=>{if(!online)return;online=false;if(treo){pay(treo.tong);treo=null}moi();ve()};
function ve(){
 dau.innerHTML=`<b>Bầu Cua. Bạn có ${vnd(money)}</b><br><small>Tiền ảo trong game. Trúng 1, 2, 3 mặt: lời gấp 1, 2, 3 lần.</small>`;
 xucxac.forEach((d,i)=>{d.innerHTML=pha=='lac'?'':BC_HINH[xx[i]]});
 to.className='to'+(pha=='lac'?' lac':pha=='mo'?' mo':'');
 oo.forEach((b,i)=>{b.innerHTML=BC_HINH[i]+BC_MAT[i]+(cuoc[i]?`<i>${cuoc[i]/1000}k</i>`:'');b.disabled=pha=='lac'||online&&pha!='dat';b.classList.toggle('trung',pha=='mo'&&xx.includes(i));b.setAttribute('aria-label',`Đặt ${BC_MAT[i]}, đang đặt ${vnd(cuoc[i])}`)});
 noi.textContent=loi||(tong()?`Đang đặt ${vnd(tong())}`:'Chọn mức tiền rồi chạm vào con muốn đặt');
 thanh.innerHTML='';if(pha=='lac'||online&&pha=='mo')return;
 BC_PHINH.forEach(v=>{const b=btn(vnd(v),()=>{phinh=v;ve()});b.classList.add('phinh');b.setAttribute('aria-pressed',phinh==v);thanh.append(b)});
 if(online){thanh.append(btn('Xoá cược',()=>{moi();ve();dem()},!tong()));if(cu&&!tong())thanh.append(btn('Đặt lại như cũ',()=>{cuoc=[...cu];ve();dem()},cu.reduce((a,b)=>a+b,0)>money));return}
 if(pha=='mo'){const t=cu.reduce((a,b)=>a+b,0);thanh.append(btn('Đặt lại như cũ',()=>{cuoc=[...cu];pha='dat';loi='';ve()},money<t),btn('Ván mới',()=>{moi();ve()}))}
 else{const l=btn('Lắc',lac,!tong()||tong()>money);l.classList.add('lacbtn');thanh.append(btn('Xoá cược',()=>{moi();ve()},!tong()),l)}}
function moi(){cuoc.fill(0);pha='dat';loi=''}
function dat(i){if(pha=='lac'||online&&pha!='dat')return;if(pha=='mo')moi();
 if(tong()+phinh>money)loi=money<1000?'Hết tiền rồi! Đi chúc Tết kiếm lì xì nhé.':'Không đủ tiền để đặt thêm mức này.';else{cuoc[i]+=phinh;loi='';tone(520,.07,'triangle',.05)}ve();dem()}
function lac(){const t=tong();if(pha!='dat'||!t||t>money)return;
 pay(-t); // trừ tiền ngay: rời giữa chừng vẫn mất cược
 cu=[...cuoc];pha='lac';loi='Lắc lắc lắc...';ve();const keu=setInterval(()=>tone(700+Math.random()*500,.04,'square',.02),110);
 hen=setTimeout(()=>{clearInterval(keu);xx=[0,1,2].map(()=>Math.random()*6|0);const ve9=bcTra(cu,xx),lai=ve9-t;if(ve9)pay(ve9);pha='mo';
  loi=`Ra ${xx.map(d=>BC_MAT[d]).join(', ')}. `+(lai>0?`Bạn lời ${vnd(lai)}!`:lai==0?'Bạn hoà vốn.':`Bạn mất ${vnd(-lai)}.`);tone(lai>0?880:220,.3,'triangle',.08);ve()},1500);
 lac.keu=keu}
function vao(){open=true;keys.l=keys.r=keys.u=keys.d=0;if(!online)moi();bc.style.display='block';ve()}
function roi(){askLeave(pha=='lac'&&!online?`Nhà cái đang lắc. Rời bây giờ là mất ${vnd(cu.reduce((a,b)=>a+b,0))} đã đặt.`:'Bạn sẽ đứng dậy khỏi chiếu Bầu Cua.',()=>{clearTimeout(hen);clearInterval(lac.keu);if(!online||pha=='dat')moi();bc.style.display='none';open=false;save()})}
addEventListener('keydown',e=>{if(bc.style.display!='none'){e.stopPropagation();if(e.key=='Escape')roi()}},true);
const spotBC=spot;spot=()=>place=='village'&&Math.hypot(x-BC[0],Y-BC[1]-10)<150?['Chơi Bầu Cua',vao]:spotBC();
}
