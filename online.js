// Phía trình duyệt: thấy người chơi khác và phòng Tiến Lên online. Cần chạy qua server/server.js
(()=>{
const KEY='tet-online'+location.search; // thêm ?2, ?3... vào địa chỉ để thử nhiều người trên một máy
window.duPresence={connected:false,count:0,near:0};
let ws,myId,others=[],ban=null,sel=new Set(),note='',wasOn=false,shown=false,myMoney=0,drawing=false;
const onlineBox=el('div','position:fixed;inset:0;z-index:14;display:none;overflow:auto;text-align:center;padding:8px');onlineBox.id='online';document.body.append(onlineBox);
const send=m=>ws&&ws.readyState==1&&ws.send(JSON.stringify(m));
function connect(){
 if(!location.protocol.startsWith('http'))return;
 ws=new WebSocket(location.origin.replace(/^http/,'ws'));
 ws.onopen=()=>{wasOn=true;last='';lastProfile='';send({t:'hello',token:localStorage.getItem(KEY),name:pname,gender})};
 ws.onmessage=e=>{const m=JSON.parse(e.data);
  if(m.t=='world'){window.duPresence.count=m.count||1;window.duPresence.near=m.list.length;const old=new Map(others.map(o=>[o.id,o]));others=m.list.map(o=>({...o,sx:old.get(o.id)?.sx??o.x,sy:old.get(o.id)?.sy??o.y}));return}
  if(m.t=='me'){myId=m.id;myMoney=m.money;window.duPresence.connected=true;try{localStorage.setItem(KEY,m.token)}catch{};send({t:'pos',...here(),d:dir,f:face,w:walk||0,look:gear.equip,task:hold});chatStatus()}
  if(m.t=='chat'){receiveChat(m);return}
  if(m.t=='chat-error'){chatError(m.msg);return}
  if(m.t=='room'){if(!ban?.game||!m.game||String(m.game.hand)!=String(ban.game.hand))sel.clear();ban=m;ban.at=Date.now();myMoney=m.money;note='';syncVoice();chatStatus()}
  if(m.t=='rtc')return signal(m);
  if(m.t=='left'){ban=null;endVoice();chatStatus()}
  if(m.t=='err')note=m.msg;
  if(shown)draw()};
 ws.onclose=e=>{window.duPresence={connected:false,count:0,near:0};others=[];ban=null;myId=null;endVoice();chatError('Mất kết nối, hãy đợi kết nối lại.');note=e.code==4000?'Tài khoản đang mở ở nơi khác':'Mất kết nối, đang thử lại...';if(shown)draw();if(e.code!=4000)setTimeout(connect,2000)}}
// Gửi vị trí của mình
const here=()=>room!=null?{k:place+'|'+JSON.stringify(room),x:rx-vw/2,y:322}:{k:place,x,y:Y};
let last='',lastProfile='';setInterval(()=>{if(login.style.display!='none'||ws?.readyState!==1||myId==null)return;const profile=JSON.stringify({t:'profile',name:pname,gender});if(profile!==lastProfile){ws.send(profile);lastProfile=profile}const m={t:'pos',...here(),d:dir,f:face,w:walk?walk:0,look:gear.equip,task:hold},s=JSON.stringify(m);if(s!=last||Math.random()<.05){send(m);last=s}},100);
// Vẽ người khác ngay trước khi vẽ mình, lệch theo khoảng cách giữa hai người
const solo=person;
person=(a,c,d,st,o,t)=>{
 if(!o.me||drawing||g!==main)return solo(a,c,d,st,o,t);
 drawing=true;const me=here(),visible=others.filter(p=>p.k===me.k);
 try{
  for(const p of visible){p.sx+=(p.x-p.sx)*.25;p.sy+=(p.y-p.sy)*.25}
  visible.sort((a,b)=>a.sy-b.sy);
  const drawRemote=p=>{const moving=Math.abs(p.x-p.sx)+Math.abs(p.y-p.sy)>2;g.save();g.translate(p.sx-me.x,p.sy-me.y);
   solo(a,c,p.f==='s'?p.d:1,moving?t/110:0,{me:1,face:p.f,gender:p.gender,look:p.look||EMPTY_LOOK(),task:p.task||''},t);namePlate(p.name,a,186,false);speech(p.id,a,164);g.restore()
  };
  visible.filter(p=>p.sy<=me.y).forEach(drawRemote);
  solo(a,c,d,st,o,t);namePlate(pname||'Bạn',a,186,true);speech(myId,a,164);
  visible.filter(p=>p.sy>me.y).forEach(drawRemote);
 }finally{drawing=false}
};
// Mic: thoại WebRTC giữa những người cùng phòng (chưa bật mic vẫn nghe được)
const ICE={iceServers:[{urls:'stun:stun.l.google.com:19302'}]},peers=new Map(); // id -> kết nối
let mic=null,asking=false,draft='';
const track=()=>mic?mic.getAudioTracks()[0]:null;
function drop(id){const p=peers.get(id);if(!p)return;peers.delete(id);p.pc.close();p.audio.remove()}
function peer(id,sid){
 drop(id);const pc=new RTCPeerConnection(ICE),audio=document.createElement('audio'),p={pc,sid,audio,q:Promise.resolve()};
 audio.autoplay=true;audio.className='voice';document.body.append(audio);peers.set(id,p);
 pc.onicecandidate=e=>e.candidate&&send({t:'rtc',to:id,data:{ice:e.candidate}});
 pc.ontrack=e=>{audio.srcObject=new MediaStream([e.track]);audio.play().catch(()=>{})};
 return p}
const step=(p,f)=>p.q=p.q.then(f).catch(e=>console.warn('mic:',e.message));
async function reply(p,id){await p.pc.setLocalDescription();send({t:'rtc',to:id,data:{sdp:p.pc.localDescription}})}
// Mỗi cặp chỉ một bên gọi (id nhỏ hơn) để không gọi chồng nhau
function syncVoice(){
 if(!window.RTCPeerConnection)return;
 const list=ban?ban.seats.filter(s=>s.id!=myId&&s.online):[];
 for(const id of [...peers.keys()])if(!list.some(s=>s.id==id&&s.sid==peers.get(id).sid))drop(id);
 for(const s of list)if(!peers.has(s.id)&&myId<s.id){const p=peer(s.id,s.sid);
  step(p,async()=>{await p.pc.addTransceiver('audio').sender.replaceTrack(track());await reply(p,s.id)})}}
function signal({from,sid,data}){
 if(!window.RTCPeerConnection)return;
 let p=peers.get(from);
 if(data.sdp?.type=='offer')p=peer(from,sid);
 if(!p||p.sid!=sid)return;
 step(p,async()=>{
  if(data.ice)return p.pc.addIceCandidate(data.ice);
  await p.pc.setRemoteDescription(data.sdp);
  if(data.sdp.type=='offer'){const t=p.pc.getTransceivers()[0];t.direction='sendrecv';await t.sender.replaceTrack(track());await reply(p,from)}})}
function setMic(stream){
 mic?.getTracks().forEach(t=>t.stop());mic=stream;
 for(const p of peers.values())p.pc.getTransceivers()[0]?.sender.replaceTrack(track()).catch(()=>{});
 send({t:'mic',on:!!mic})}
async function toggleMic(){
 for(const p of peers.values())p.audio.play().catch(()=>{}); // điện thoại có thể chặn tự phát tiếng
 if(mic){setMic(null);return draw()}
 if(asking)return;
 if(!navigator.mediaDevices?.getUserMedia){note='Trình duyệt chỉ cho dùng mic khi mở game bằng https:// hoặc localhost';return draw()}
 asking=true;
 try{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  if(ban){setMic(s);note=''}else s.getTracks().forEach(t=>t.stop())}
 catch(e){note=e.name=='NotAllowedError'?'Bạn chưa cho phép dùng mic':'Không mở được mic'}
 asking=false;if(shown)draw()}
function endVoice(){if(mic){mic.getTracks().forEach(t=>t.stop());mic=null;send({t:'mic',on:false})}for(const id of [...peers.keys()])drop(id)}
// Giao diện phòng
const vnd=n=>n.toLocaleString('vi-VN')+'đ';
function close_(){shown=false;onlineBox.style.display='none';open=false}
function card(c,on){const b=on?btn('',on):el('div','');b.innerHTML=`${TL_R[c>>2]}<i>${TL_S[c&3]}</i>`;b.className='bai'+((c&3)>1?' do':'');return b}
function draw(){
 onlineBox.innerHTML='';const div=(cls,html)=>{const d=el('div','',html||'');d.className=cls;onlineBox.append(d);return d};
 const esc=s=>String(s).replace(/[&<>"]/g,ch=>`&#${ch.charCodeAt(0)};`);
 div('',`<b>Phòng Tiến Lên online${ban?' · mã '+ban.code:''}</b><br>Ví online: ${vnd(myMoney)}${ban?` · Cược mỗi ván: <b>${vnd(ban.stake)}</b>`:''}`);
 const bar=el('div','');bar.className='bar';
 if(!ban){
  const code=el('input','width:9em;text-transform:uppercase');code.placeholder='Mã phòng';code.maxLength=6;
  div('say',wasOn?esc(note):'Chưa kết nối server. Hãy mở game bằng địa chỉ của server.');
  bar.append(btn('Chat',()=>showChat()),btn('Vào nhanh',()=>send({t:'join'})),btn('Tạo phòng riêng',()=>send({t:'join',make:true})),code,btn('Vào theo mã',()=>code.value&&send({t:'join',code:code.value})),btn('Đóng',close_));return onlineBox.append(bar)}
 const gm=ban.game,playing=gm&&gm.over==null,my=playing&&gm.turn==ban.you;
 const row=div('seats');ban.seats.forEach((s,i)=>{const d=el('div','',`<b>${esc(s.name)}${i==ban.you?' (bạn)':''}</b>${i==ban.host||s.mic?`<br><small>${[i==ban.host?'Chủ phòng':'',s.mic?'Đang bật mic':''].filter(Boolean).join(' · ')}</small>`:''}<br>${playing?`Còn ${s.cards} lá${s.passed?', bỏ':''}`:s.ready?'Sẵn sàng':'Chờ'}${s.online?'':' · mất mạng'}`);d.className='seat'+(playing&&gm.turn==i?' on':'');row.append(d)});
 const mid=div('mid');(gm?.table||[]).forEach(c=>mid.append(card(c)));
 div('say',esc(note||ban.msg||(ban.seats.length<4?`Đang chờ đủ 4 người (${ban.seats.length}/4)`:'Bấm Sẵn sàng để chia bài'))+(my?` · Lượt bạn, còn ${Math.ceil(Math.max(0,gm.left-(Date.now()-ban.at))/1000)}s`:''));
 if(gm){const h=div('hand');gm.hand.forEach(c=>{const b=card(c,()=>{sel.has(c)?sel.delete(c):sel.add(c);note='';draw()});if(sel.has(c))b.classList.add('up');h.append(b)})}
 const micBtn=btn(mic?'Tắt mic':'Bật mic',toggleMic);
 if(playing)bar.append(btn('Đánh',()=>send({t:'play',cards:[...sel]}),!my||!sel.size),btn('Bỏ lượt',()=>send({t:'pass'}),!my||!gm.table),micBtn,btn('Ẩn bàn',close_));
 else bar.append(btn(`Sẵn sàng (cửa ${vnd(ban.stake)})`,()=>send({t:'ready'}),ban.seats[ban.you].ready),btn('Rời phòng',()=>send({t:'leave'})),micBtn,btn('Ẩn bàn',close_));
 if(!playing&&ban.you==ban.host){ // chỉ chủ phòng thấy phần đặt cược
  const set=v=>{draft='';send({t:'stake',v})},pick=el('div','','Mức cược: ');pick.className='bar';
  const inp=el('input','width:8em');inp.type='number';inp.min=inp.step=1000;inp.max=1000000;inp.placeholder='Số khác';inp.value=draft;inp.oninput=()=>draft=inp.value;
  for(const v of [1000,5000,10000,20000,50000])pick.append(btn(vnd(v),()=>set(v),v==ban.stake));
  pick.append(inp,btn('Đặt cược',()=>inp.value&&set(+inp.value)));onlineBox.append(pick)}
 bar.append(btn('Chat',()=>showChat('room')));onlineBox.append(bar)}
setInterval(()=>{if(shown&&ban?.game&&ban.game.over==null&&ban.game.turn==ban.you)draw()},1000);
const open_=btn('Chơi chung',()=>{shown=true;open=true;keys.l=keys.r=keys.u=keys.d=0;onlineBox.style.display='flex';draw()});$('hud').after(open_);
addEventListener('keydown',e=>{if(shown&&!chatShown){e.stopPropagation();if(e.key=='Escape')close_()}},true);
// Chat văn bản: toàn server, cùng map hoặc chỉ phòng Tiến Lên.
// Toàn bộ tên người gửi/nội dung từ mạng dùng textContent (không chèn HTML).
const MAIL={all:'Toàn server',map:'Cùng bản đồ',room:'Phòng bài'};
const AREAS={city:'Thành phố',station:'Bến xe Miền Đông',village:'Làng quê',highway:'Quốc lộ',stage:'Sân khấu','ngo-mon':'Ngọ Môn','ben-thanh':'Chợ Bến Thành'};
function area(k){const [p,r]=String(k||'').split('|');if(r){try{return 'Nhà '+JSON.parse(r)}catch{}}return AREAS[p]||'Du xuân'}
let chatShown=false,unread=0,chatPreviousOpen=false,chatWaiting=false,chatTimer;const history=[],bubbles=new Map();
const chatBtn=btn('Chat',()=>showChat());chatBtn.id='chat-btn';chatBtn.setAttribute('aria-label','Chat với người chơi');$('hud').after(chatBtn);
const overlay=document.createElement('section');overlay.id='chat-overlay';overlay.hidden=true;
overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Chat với người chơi');
overlay.innerHTML='<div class="chat-window"><div class="chat-top"><div><strong>Trò chuyện người chơi</strong><div id="chat-status" role="status"></div></div><button id="chat-close" type="button" aria-label="Đóng chat">Đóng ✕</button></div><div class="chat-channel"><label for="chat-scope">Kênh</label><select id="chat-scope"><option value="all">Toàn server</option><option value="map">Cùng bản đồ</option><option value="room">Phòng bài</option></select></div><div id="chat-log" role="log" aria-live="polite"></div><div id="chat-error" role="status"></div><form id="chat-form"><input id="chat-input" type="text" autocomplete="off" maxlength="200" placeholder="Nhập tin nhắn..." aria-label="Tin nhắn"><button type="submit" id="chat-send">Gửi</button></form></div>';
document.body.append(overlay);
const scopeEl=$('chat-scope'),log=$('chat-log'),entry=$('chat-input'),status=$('chat-status'),error=$('chat-error'),sendBtn=$('chat-send');
const connected=()=>ws?.readyState===1&&myId!=null;
function chatStatus(){
 status.textContent=connected()?'Đã kết nối · '+area(here().k):'Chưa kết nối server';
 status.classList.toggle('connected',connected());
 scopeEl.querySelector('[value="room"]').disabled=!ban;
 if(!ban&&scopeEl.value==='room')scopeEl.value='all';
 sendBtn.disabled=!connected()||chatWaiting;
}
function chatError(msg){clearTimeout(chatTimer);chatWaiting=false;error.textContent=msg;chatStatus()}
function updateUnread(){chatBtn.textContent=unread?'Chat ('+(unread>99?'99+':unread)+')':'Chat'}
function renderChat(force=false){
 const scroll=log.scrollTop,atBottom=log.scrollHeight-log.scrollTop-log.clientHeight<50;log.replaceChildren();
 if(!history.length){const empty=document.createElement('p');empty.className='chat-empty';empty.textContent='Chưa có tin nhắn. Hãy gửi lời chúc năm mới!';log.append(empty)}
 for(const m of history){
  const line=document.createElement('article');line.className='chat-message'+(m.id===myId?' mine':'');
  const meta=document.createElement('div');meta.className='chat-meta';
  meta.textContent=(m.id===myId?'Bạn':m.name)+' · '+MAIL[m.scope]+(m.scope==='map'?' · '+area(m.k):m.scope==='room'?' · '+m.room:'')+' · '+new Date(m.at).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
  const content=document.createElement('div');content.className='chat-text';content.textContent=m.text;line.append(meta,content);log.append(line)
 }
 log.scrollTop=force||atBottom?log.scrollHeight:scroll;
}
function showChat(channel){
 if(chatShown||next||login.style.display!=='none'||(open&&!shown))return;
 chatPreviousOpen=open;chatShown=true;open=true;keys.l=keys.r=keys.u=keys.d=0;v=vy=0;
 if(channel&&MAIL[channel])scopeEl.value=channel;
 overlay.hidden=false;unread=0;updateUnread();chatStatus();renderChat(true);error.textContent='';
 if(!isPhone)entry.focus();
}
function hideChat(){if(!chatShown)return;entry.blur();overlay.hidden=true;chatShown=false;open=chatPreviousOpen;keys.l=keys.r=keys.u=keys.d=0}
function receiveChat(m){
 history.push(m);if(history.length>100)history.shift();
 if(m.k===here().k)bubbles.set(m.id,{text:m.text,k:m.k,until:Date.now()+6500});
 if(m.id===myId){clearTimeout(chatTimer);entry.value='';chatWaiting=false;error.textContent='';chatStatus()}
 if(chatShown)renderChat(m.id===myId);else if(m.id!==myId){unread++;updateUnread()}
}
function namePlate(name,a,b,self){
 g.save();g.font="700 12px 'Be Vietnam Pro',sans-serif";const w=Math.min(160,Math.max(42,g.measureText(name).width+18));box(a-w/2,b-16,w,20,8,self?'#53261ee8':'#2f5349e5');T(String(name).slice(0,16),a,b-2,12,'#fff4d6');g.restore();
}
function speech(id,a,b){
 const msg=bubbles.get(id);if(!msg)return;
 if(msg.until<Date.now()){bubbles.delete(id);return}if(msg.k!==here().k)return;
 const line=[...msg.text],max=27,lines=[line.slice(0,max).join('')];if(line.length>max)lines.push(line.slice(max,max*2).join('')+(line.length>max*2?'…':''));
 g.save();g.font="700 13px 'Be Vietnam Pro',sans-serif";const w=Math.max(65,...lines.map(l=>g.measureText(l).width+22)),h=lines.length*18+12,y=b-h-6;
 box(a-w/2,y,w,h,9,'#fffaf0');P([[a-7,y+h-1],[a+7,y+h-1],[a,y+h+9]],'#fffaf0');
 lines.forEach((l,i)=>T(l,a,y+18+i*18,13,'#3a1710'));g.restore()
}
$('chat-close').onclick=hideChat;
$('chat-form').onsubmit=e=>{
 e.preventDefault();if(!connected())return chatError('Hãy mở game qua server Node.js để trò chuyện.');
 if(chatWaiting)return;const text=entry.value.trim();if(!text)return;
 chatWaiting=true;error.textContent='';chatStatus();send({t:'pos',...here(),d:dir,f:face,w:walk||0,look:gear.equip,task:hold});send({t:'chat',scope:scopeEl.value,text});
 chatTimer=setTimeout(()=>{if(chatWaiting)chatError('Chưa nhận phản hồi, bạn có thể thử lại.')},2500)
};
entry.addEventListener('focus',()=>{typing=true;turn()});
entry.addEventListener('blur',()=>{typing=false;setTimeout(turn,150)});
overlay.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();hideChat()}});
overlay.addEventListener('keyup',e=>e.stopPropagation());
addEventListener('keydown',e=>{
 if(chatShown&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();hideChat()}
 else if(!chatShown&&!e.repeat&&e.key==='Enter'&&!open&&login.style.display==='none'&&!['INPUT','SELECT','BUTTON','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();e.stopImmediatePropagation();showChat()}
},true);
setInterval(()=>{if(chatShown)chatStatus();for(const [id,b] of bubbles)if(b.until<Date.now())bubbles.delete(id)},1000);

// Kết nối sau khi đã chọn nhân vật
const wait=setInterval(()=>{if(login.style.display=='none'){clearInterval(wait);connect()}},300);
})();
