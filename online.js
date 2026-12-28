// Phía trình duyệt: thấy người chơi khác và phòng Tiến Lên online. Cần chạy qua server/server.js
(()=>{
const KEY='tet-online'+location.search; // thêm ?2, ?3... vào địa chỉ để thử nhiều người trên một máy
let ws,myId,token=localStorage.getItem(KEY),joined=false,pending=null,spread=false,others=[],ban=null,sel=new Set(),note='',wasOn=false,shown=false,myMoney=0,drawing=false;
const box=el('div','position:fixed;inset:0;z-index:14;display:none;overflow:auto;text-align:center;padding:8px');box.id='online';document.body.append(box);
const tab=Math.random().toString(36).slice(2);
const hello=()=>send({t:'hello',token,tab,name:pending??pname,gender});
const send=m=>ws&&ws.readyState==1&&ws.send(JSON.stringify(m));
function connect(){
 if(!location.protocol.startsWith('http'))return;
 ws=new WebSocket(location.origin.replace(/^http/,'ws'));
 ws.onopen=()=>{wasOn=true;if(pending!=null||login.style.display=='none')hello()};
 ws.onmessage=e=>{const m=JSON.parse(e.data);
  if(m.t=='world'){const old=new Map(others.map(o=>[o.id,o]));others=m.list.map(o=>({...o,sx:old.get(o.id)?.sx??o.x,sy:old.get(o.id)?.sy??o.y}));return}
  if(m.t=='me'){myId=m.id;myMoney=m.money;token=m.token;joined=true;note='';if(!m.extra)localStorage.setItem(KEY,token);if(pending!=null)done()}
  if(m.t=='taken'){pending=null;go2.disabled=false;warn.textContent=m.msg;if(login.style.display=='none'){joined=false;open=true;keys.l=keys.r=keys.u=keys.d=0;login.style.display='flex'}return}
  if(m.t=='room'){if(!ban?.game||!m.game||String(m.game.hand)!=String(ban.game.hand))sel.clear();ban=m;ban.at=Date.now();myMoney=m.money;note=''}
  if(m.t=='left')ban=null;
  if(m.t=='err')note=m.msg;
  if(shown)draw()};
 ws.onclose=e=>{joined=false;others=[];ban=null;note=e.code==4000?'Tài khoản đang mở ở nơi khác':'Mất kết nối, đang thử lại...';if(shown)draw();if(e.code!=4000)setTimeout(connect,2000)}}
// Gửi vị trí của mình
const here=()=>room!=null?{k:place+'|'+JSON.stringify(room),x:rx,y:322}:{k:place,x,y:Y};
let last='';setInterval(()=>{if(!joined||login.style.display!='none')return;const m={t:'pos',...here(),d:dir,f:face,w:walk?walk:0},s=JSON.stringify(m);if(s!=last||Math.random()<.05){send(m);last=s}},100);
// Vẽ người khác ngay trước khi vẽ mình, lệch theo khoảng cách giữa hai người
const solo=person;
person=(a,c,d,st,o,t)=>{
 if(o.me&&!drawing&&g===main){drawing=true;const me=here(),mine=gender;
  for(const p of others){if(p.k!=me.k)continue;p.sx+=(p.x-p.sx)*.25;p.sy+=(p.y-p.sy)*.25;
   const moving=Math.abs(p.x-p.sx)+Math.abs(p.y-p.sy)>2;
   g.save();g.translate(p.sx-me.x,p.sy-me.y);gender=p.gender;solo(a,c,p.f=='s'?p.d:1,moving?t/110:0,{me:1,face:p.f},t);T(p.name,a,190,14,'#ffe27a');g.restore()}
  gender=mine;drawing=false}
 solo(a,c,d,st,o,t)};
// Giao diện phòng
function close_(){shown=false;box.style.display='none';open=false}
function card(c,on){const b=on?btn('',on):el('div','');b.innerHTML=`${TL_R[c>>2]}<i>${TL_S[c&3]}</i>`;b.className='bai'+((c&3)>1?' do':'');return b}
function draw(){
 box.innerHTML='';const div=(cls,html)=>{const d=el('div','',html||'');d.className=cls;box.append(d);return d};
 const esc=s=>String(s).replace(/[&<>"]/g,ch=>`&#${ch.charCodeAt(0)};`);
 div('',`<b>Phòng Tiến Lên online${ban?' · mã '+ban.code:''}</b><br>Ví online: ${myMoney.toLocaleString('vi-VN')}đ`);
 const bar=el('div','');bar.className='bar';
 if(!ban){
  const code=el('input','width:9em;text-transform:uppercase');code.placeholder='Mã phòng';code.maxLength=6;
  div('say',wasOn?esc(note):'Chưa kết nối server. Hãy mở game bằng địa chỉ của server.');
  bar.append(btn('Vào nhanh',()=>send({t:'join'})),btn('Tạo phòng riêng',()=>send({t:'join',make:true})),code,btn('Vào theo mã',()=>code.value&&send({t:'join',code:code.value})),btn('Đóng',close_));return box.append(bar)}
 const gm=ban.game,playing=gm&&gm.over==null,my=playing&&gm.turn==ban.you;
 const row=div('seats');ban.seats.forEach((s,i)=>{const d=el('div','',`<b>${esc(s.name)}${i==ban.you?' (bạn)':''}</b><br>${playing?`Còn ${s.cards} lá${s.passed?', bỏ':''}`:s.ready?'Sẵn sàng':'Chờ'}${s.online?'':' · mất mạng'}`);d.className='seat'+(playing&&gm.turn==i?' on':'');row.append(d)});
 const mid=div('mid');(gm?.table||[]).forEach(c=>mid.append(card(c)));
 div('say',esc(note||ban.msg||(ban.seats.length<4?`Đang chờ đủ 4 người (${ban.seats.length}/4)`:'Bấm Sẵn sàng để chia bài'))+(my?` · Lượt bạn, còn ${Math.ceil(Math.max(0,gm.left-(Date.now()-ban.at))/1000)}s`:''));
 if(gm){const h=div('hand');gm.hand.forEach(c=>{const b=card(c,()=>{sel.has(c)?sel.delete(c):sel.add(c);note='';draw()});if(sel.has(c))b.classList.add('up');h.append(b)})}
 if(playing)bar.append(btn('Đánh',()=>send({t:'play',cards:[...sel]}),!my||!sel.size),btn('Bỏ lượt',()=>send({t:'pass'}),!my||!gm.table),btn('Ẩn bàn',close_));
 else bar.append(btn('Sẵn sàng (cửa 5.000đ)',()=>send({t:'ready'}),ban.seats[ban.you].ready),btn('Rời phòng',()=>send({t:'leave'})),btn('Ẩn bàn',close_));
 box.append(bar)}
setInterval(()=>{if(shown&&ban?.game&&ban.game.over==null&&ban.game.turn==ban.you)draw()},1000);
const open_=btn('Chơi chung',()=>{shown=true;open=true;keys.l=keys.r=keys.u=keys.d=0;box.style.display='flex';draw()});$('hud').after(open_);
addEventListener('keydown',e=>{if(shown){e.stopPropagation();if(e.key=='Escape')close_()}},true);
// Kiểm tra trùng tên trước khi vào chơi
const warn=el('div','color:#b3121f;font-weight:700;min-height:20px;margin-bottom:6px');warn.setAttribute('role','alert');go2.before(warn);
let timer;
function done(){clearTimeout(timer);pending=null;go2.disabled=false;warn.textContent='';enter();
 // đứng lệch ra một chút để không che khuất nhau lúc mới vào
 if(!spread){spread=true;const nx=x+Math.round(Math.random()*200-100);if(!room&&place=='city'&&!solid(nx,Y))x=nx}}
function tryEnter(){const name=input.value.trim();
 if(!location.protocol.startsWith('http'))return enter();
 if(!name)return warn.textContent='Hãy đặt tên cho nhân vật';
 pending=name;go2.disabled=true;warn.textContent='Đang kiểm tra tên...';
 clearTimeout(timer);timer=setTimeout(()=>{pending=null;go2.disabled=false;warn.textContent='';enter()},8000); // server chưa phản hồi: chơi trước, kiểm tra sau
 ws?.readyState==1?hello():ws?.readyState==0||connect()}
go2.onclick=tryEnter;
login.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter'&&e.target.tagName=='INPUT'&&!go2.disabled)tryEnter()};
connect(); // kết nối sẵn để server kịp thức dậy
})();
