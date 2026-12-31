// Tiến Lên miền Nam: chiếu bài ở quê, 4 người, tiền ảo trong game.
// Lá bài là số 0..51 = hạng*4 + chất. Hạng 0 là 3, hạng 12 là 2 (heo). Chất: ♠ < ♣ < ♦ < ♥
const TL_STAKE=5000,TL_R=['3','4','5','6','7','8','9','10','J','Q','K','A','2'],TL_S=['♠','♣','♦','♥'];
const rankOf=c=>c>>2,cardName=c=>TL_R[rankOf(c)]+TL_S[c&3];

// Nhận dạng bộ bài: don, doi, ba, tuquy, sanh, thong (đôi thông). Trả null nếu không hợp lệ.
function comboOf(cards){
 const c=[...cards].sort((a,b)=>a-b),n=c.length,r=c.map(rankOf),mk=t=>({t,n,top:c[n-1]});
 if(!n)return null;if(n==1)return mk('don');
 if(n<=4&&r.every(v=>v==r[0]))return mk(['','','doi','ba','tuquy'][n]);
 if(n>=3&&r[n-1]<12&&r.every((v,i)=>!i||v==r[i-1]+1))return mk('sanh');
 if(n>=6&&n%2==0&&r[n-1]<12&&r.every((v,i)=>v==r[0]+(i>>1)))return mk('thong');
 return null}
// Bộ a có đè được bộ b không (kể cả chặt heo)
function beats(a,b){
 if(a.t==b.t&&a.n==b.n)return a.top>b.top;
 const heo=rankOf(b.top)==12,quy=a.t=='tuquy',th=k=>a.t=='thong'&&a.n>=k;
 if(heo&&b.t=='don')return quy||th(6);
 if(heo&&b.t=='doi')return quy||th(8);
 if(b.t=='thong'&&b.n==6)return quy||th(8);
 if(b.t=='tuquy')return th(8);
 return false}
// Mọi bộ có thể đánh từ một tay bài
function allMoves(hand){
 const by=Array.from({length:13},()=>[]);[...hand].sort((a,b)=>a-b).forEach(c=>by[rankOf(c)].push(c));
 const pick=(l,k)=>k?l.flatMap((v,i)=>pick(l.slice(i+1),k-1).map(x=>[v,...x])):[[]],out=[];
 by.forEach(l=>[1,2,3,4].forEach(k=>out.push(...pick(l,k))));
 for(let s=0;s<12;s++){
  let low=[];for(let e=s;e<12&&by[e].length;e++){if(e-s>=2)by[e].forEach(t=>out.push([...low,t]));low.push(by[e][0])}
  low=[];for(let e=s;e<12&&by[e].length>=2;e++){if(e-s>=2)pick(by[e],2).forEach(p=>out.push([...low,...p]));low.push(by[e][0],by[e][1])}}
 return out}
// Máy chọn bài. table=null nghĩa là được đi đầu. Trả null nghĩa là bỏ lượt.
function botMove(hand,table,least,must){
 let ms=allMoves(hand).filter(m=>(must==null||m.includes(must))&&(!table||beats(comboOf(m),table)));
 if(!ms.length)return null;
 const all=ms.find(m=>m.length==hand.length);if(all)return all;
 const count=r=>hand.filter(c=>rankOf(c)==r).length;
 const cost=m=>{const k=comboOf(m);let v=k.top;
  if(k.t=='don'||k.t=='doi'||k.t=='ba'){if(count(rankOf(m[0]))>m.length)v+=20}
  if(m.some(c=>rankOf(c)==12))v+=30;
  if(k.t=='tuquy'||k.t=='thong')v+=25;
  return v};
 if(!table){
  // có người còn 1 lá thì tránh đánh lẻ
  if(least==1){const big=ms.filter(m=>m.length>1);if(big.length)ms=big;else return ms.sort((a,b)=>b[0]-a[0])[0]}
  const low=Math.min(...hand),has=ms.filter(m=>m.includes(low)),safe=has.filter(m=>cost(m)<50);
  return (safe.length?safe:has.length?has:ms).sort((a,b)=>b.length-a.length||cost(a)-cost(b))[0]}
 const best=ms.sort((a,b)=>cost(a)-cost(b))[0];
 const chop=rankOf(table.top)==12&&['tuquy','thong'].includes(comboOf(best).t);
 if(!chop&&least>4&&hand.length>5&&cost(best)-table.top>30)return null;
 return best}

if(typeof document!='undefined'){
const MAT=[635,385],NAMES=['Bạn','Chú Tư','Cô Sáu','Anh Tí'];
const tl=el('div','position:fixed;inset:0;z-index:13;overflow:auto;display:none;text-align:center;padding:calc(8px + env(safe-area-inset-top,0px)) 8px 14px');tl.id='tienlen';
document.head.append(el('style','',`
:is(#tienlen,#online){container-type:size;flex-direction:column;align-items:center;background:repeating-linear-gradient(90deg,#0000 0 6px,#00000018 6px 8px),#8a2a22;color:#fff3d1}
:is(#tienlen,#online)>*{flex:none;--w:clamp(44px,min(6.9cqw,17cqh),112px);--fs:clamp(13px,min(2cqw,3.6cqh),22px);font-size:var(--fs)}
:is(#tienlen,#online) .seats{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:1cqh 0}
:is(#tienlen,#online) .seat{min-width:6.5em;padding:.3em .6em;border:2px solid #0000;border-radius:10px;background:#0004;line-height:1.3}
:is(#tienlen,#online) .seat.on{border-color:#ffc83d;background:#0008}
:is(#tienlen,#online) .mid{flex:1 0 auto;display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:3px}
:is(#tienlen,#online) .say{min-height:1.6em;margin-top:auto}
:is(#tienlen,#online) .hand{display:flex;justify-content:center;flex-wrap:wrap;gap:min(.4cqw,6px);width:100%;padding-top:calc(var(--w)*.25)}
:is(#tienlen,#online) .bai{width:var(--w);height:calc(var(--w)*1.45);flex:none;margin:0;padding:0;border-radius:calc(var(--w)*.12);background:#fffaf0;color:#1c1210;border:1px solid #7a5a3a;box-shadow:0 2px 6px #0006;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 calc(var(--w)*.42)/1.1 'Be Vietnam Pro',sans-serif;touch-action:manipulation}
:is(#tienlen,#online) .bai.do{color:#c4101f}
:is(#tienlen,#online) .bai.up{transform:translateY(calc(var(--w)*-.22));outline:3px solid #ffc83d}
:is(#tienlen,#online) .bai i{font-style:normal;font-size:1.3em}
:is(#tienlen,#online) .mid .bai{--w:clamp(36px,min(5.5cqw,13cqh),88px)}
:is(#tienlen,#online) .bar{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:1.5cqh}
:is(#tienlen,#online) .bar button{margin:0;min-width:7em;min-height:44px;font-size:var(--fs)}`));
document.body.append(tl);
let ván=null,timer9=0,lead=null;
const face=c=>`${TL_R[rankOf(c)]}<i>${TL_S[c&3]}</i>`,red=c=>(c&3)>1?' do':'';
function deal(){
 if(money<TL_STAKE)return;
 pay(-TL_STAKE); // đặt cửa trước: thoát giữa chừng vẫn tính thua
 const d=[...Array(52).keys()];for(let i=51;i;i--){const j=Math.random()*(i+1)|0;[d[i],d[j]]=[d[j],d[i]]}
 const hands=[0,1,2,3].map(i=>d.slice(i*13,i*13+13).sort((a,b)=>a-b));
 const first=lead==null,turn=first?hands.findIndex(h=>h.includes(0)):lead;
 ván={hands,turn,table:null,by:null,passed:new Set(),must:first?0:null,sel:new Set(),over:null,msg:''};
 step()}
function step(){
 clearTimeout(timer9);draw();
 if(ván.over!=null||ván.turn==0)return;
 timer9=setTimeout(()=>{const p=ván.turn,least=Math.min(...ván.hands.filter((_,i)=>i!=p).map(h=>h.length));
  const m=botMove(ván.hands[p],ván.table,least,ván.must);m?play(p,m):pass(p)},850)}
function play(p,m){
 const v=ván;v.hands[p]=v.hands[p].filter(c=>!m.includes(c));v.table=comboOf(m);v.table.cards=[...m].sort((a,b)=>a-b);v.by=p;v.must=null;v.sel.clear();
 v.msg=`${NAMES[p]} đánh ${v.table.cards.map(cardName).join(' ')}`;tone(420,.08,'triangle',.05);
 if(!v.hands[p].length){v.over=p;lead=p;if(p==0){pay(TL_STAKE*4);boom()}return step()}
 next9()}
function pass(p){ván.passed.add(p);ván.msg=`${NAMES[p]} bỏ lượt`;ván.sel.clear();next9()}
function next9(){
 const v=ván;let p=v.turn;do p=(p+1)%4;while(v.passed.has(p));
 v.turn=p;if(p==v.by){v.table=null;v.passed.clear();v.msg+=`. ${NAMES[p]} được đi vòng mới`}
 step()}
function mine(){
 const v=ván,m=[...v.sel],k=comboOf(m);
 const err=!k?'Bộ này không hợp lệ':v.must!=null&&!m.includes(v.must)?'Ván đầu phải đánh kèm 3♠':v.table&&!beats(k,v.table)?'Bài này không đè được':'';
 if(err){v.msg=err;return draw()}play(0,m)}
function draw(){
 // giữ nguyên nút rời và nút mic: vẽ lại đúng lúc người chơi đang nhấn thì mất cú bấm
 for(const e of [...tl.childNodes])if(!e.matches?.('.goc9'))e.remove();
 const v=ván,head=el('div','font-weight:700',`Chiếu Tiến Lên. Bạn có ${money.toLocaleString('vi-VN')}đ`);
 const phu=el('div','font-size:.8em;opacity:.8','Tiền ảo trong game. Thua mất 5.000đ, thắng ăn 15.000đ.');head.className=phu.className='dau9';tl.append(head,phu);
 if(!tl.querySelector('.goc9'))tl.append(exitBtn('Rời chiếu',ask9));const row=el('div','');row.className='seats';
 const mid=el('div','');mid.className='mid';
 const say9=el('div','');say9.className='say';say9.setAttribute('aria-live','polite');
 const bar=el('div','');bar.className='bar';
 if(!v){
  say9.textContent=money<TL_STAKE?'Bạn cần ít nhất 5.000đ để vào chiếu.':'Mỗi người 13 lá, ai hết bài trước thì thắng.';
  bar.append(btn('Chia bài (cửa 5.000đ)',deal,money<TL_STAKE));
  return tl.append(say9,bar)}
 [1,2,3].forEach(i=>{const s=el('div','',`<b>${NAMES[i]}</b><br>${v.over!=null?v.hands[i].map(cardName).join(' ')||'Hết bài':`Còn ${v.hands[i].length} lá${v.passed.has(i)?', bỏ lượt':''}`}`);s.className='seat'+(v.turn==i&&v.over==null?' on':'');row.append(s)});
 (v.table?v.table.cards:[]).forEach(c=>{const d=el('div','',face(c));d.className='bai'+red(c);mid.append(d)});
 if(!v.table)mid.textContent=v.turn==0?'Bạn được đánh bộ bất kỳ':'';
 say9.textContent=v.over!=null?(v.over==0?'Bạn thắng, ăn 15.000đ!':`${NAMES[v.over]} hết bài trước. Bạn thua, mất 5.000đ.`):v.msg||(v.turn==0?'Tới lượt bạn':'');
 const hand=el('div','');hand.className='hand';
 v.hands[0].forEach(c=>{const b=btn(face(c),()=>{v.sel.has(c)?v.sel.delete(c):v.sel.add(c);draw()});b.className='bai'+red(c)+(v.sel.has(c)?' up':'');b.setAttribute('aria-label',cardName(c));b.setAttribute('aria-pressed',v.sel.has(c));hand.append(b)});
 if(v.over!=null)bar.append(btn('Ván mới (cửa 5.000đ)',deal,money<TL_STAKE));
 else{const my=v.turn==0;bar.append(btn('Đánh',mine,!my||!v.sel.size),btn('Bỏ lượt',()=>pass(0),!my||!v.table))}
 tl.append(row,mid,say9,hand,bar)}
function enterMat(){open=true;keys.l=keys.r=keys.u=keys.d=0;ván=null;tl.style.display='flex';draw()}
function ask9(){const busy=ván&&ván.over==null;askLeave(busy?'Ván chưa xong. Rời bây giờ là thua, mất 5.000đ đã đặt.':'Bạn sẽ đứng dậy khỏi chiếu Tiến Lên.',()=>{if(ván&&ván.over==null)lead=null;leave9()})}
function leave9(){clearTimeout(timer9);ván=null;tl.style.display='none';open=false;save()}
addEventListener('keydown',e=>{if(tl.style.display!='none'){if(e.key!='Tab'&&e.key!='Enter'&&e.key!=' ')e.preventDefault();e.stopPropagation();
 if(e.key=='Escape')ask9()}},true);

// Vẽ chiếu bài ngoài sân quê và nút tương tác
const villageTL=village;village=t=>{villageTL(t);if(place!='village')return;const[a,b]=MAT;
 CANHVE.dan('chieubai',-90,-32,180,74,()=>{const V=CANHVE;V.bong(0,32,88,7);V.hinh('M-62 -26H62L80 30H-80Z',V.DO,-26,30,2.4);V.hinh('M-53 -19H53L67 23H-67Z','#ffe0a0',-19,23,1.6);
  for(let i=-2;i<3;i++){g.save();g.translate(i*17,2);g.rotate(i*.14);V.hop(-10,-14,20,28,4.5,'#ffffff',1.6);T(i%2?'♥':'♠',0,5,13,i%2?V.DO:'#5a3a6a');g.restore()}},a,b);
 who(a+100,b+24,9,t,-1);
 CANHVE.dan('bientl',-66,-20,132,40,()=>CANHVE.bienGo('TIẾN LÊN',0,0,118,31,16),a,b-69)};
const spotTL=spot;spot=()=>place=='village'&&Math.hypot(x-MAT[0],Y-MAT[1])<85?['Đánh Tiến Lên',enterMat]:spotTL();
}
