// Phía trình duyệt: thấy người chơi khác và phòng Tiến Lên online. Cần chạy qua server/server.js
(()=>{
const KEY='tet-online'+location.search; // thêm ?2, ?3... vào địa chỉ để thử nhiều người trên một máy
let ws,myId,others=[],ban=null,sel=new Set(),note='',wasOn=false,shown=false,myMoney=0,drawing=false;
const box=el('div','position:fixed;inset:0;z-index:14;display:none;overflow:auto;text-align:center;padding:8px');box.id='online';document.body.append(box);
const send=m=>ws&&ws.readyState==1&&ws.send(JSON.stringify(m));
function connect(){
 if(!location.protocol.startsWith('http'))return;
 ws=new WebSocket(location.origin.replace(/^http/,'ws'));
 ws.onopen=()=>{wasOn=true;send({t:'hello',token:localStorage.getItem(KEY),name:pname,gender})};
 ws.onmessage=e=>{const m=JSON.parse(e.data);
  if(m.t=='world'){const old=new Map(others.map(o=>[o.id,o]));others=m.list.map(o=>({...o,sx:old.get(o.id)?.sx??o.x,sy:old.get(o.id)?.sy??o.y}));return}
  if(m.t=='me'){myId=m.id;myMoney=m.money;localStorage.setItem(KEY,m.token);if(m.ice)ICE.iceServers=m.ice}
  if(m.t=='room'){if(!ban?.game||!m.game||String(m.game.hand)!=String(ban.game.hand))sel.clear();ban=m;ban.at=Date.now();myMoney=m.money;note='';syncVoice()}
  if(m.t=='rtc')return signal(m);
  if(m.t=='cafe'){myMoney=m.tien;CAFE.state(m);return syncVoice()}
  if(m.t=='cafe_look')return CAFE.look(m.tables);
  if(m.t=='cafe_online')return CAFE.list(m.list);
  if(m.t=='cafe_invite')return CAFE.invite(m);
  if(m.t=='cafe_err')return CAFE.err(m.msg);
  if(m.t=='left'){ban=null;endVoice()}
  if(m.t=='err')note=m.msg;
  if(shown)draw()};
 ws.onclose=e=>{others=[];ban=null;endVoice();CAFE.left();note=e.code==4000?'Tài khoản đang mở ở nơi khác':'Mất kết nối, đang thử lại...';if(shown)draw();if(e.code!=4000)setTimeout(connect,2000)}}
// Cho quán cafe dùng chung kết nối và mic. Rời bàn thì tắt mic
globalThis.NET={ping:id=>ping(id),ready:()=>ws?.readyState==1&&myId!=null,micOn:()=>!!mic,mic:toggleMic,
 send:m=>{send(m);if(m.t=='cafe_leave')endVoice()}};
// Gửi vị trí của mình
const here=()=>CAFE.seated()?{k:'cafe#'+myId,x,y:Y}:room!=null?{k:place+'|'+JSON.stringify(room),x:rx,y:322}:{k:place,x,y:Y};
let last='';setInterval(()=>{if(login.style.display!='none')return;const m={t:'pos',...here(),d:dir,f:face,w:walk?walk:0},s=JSON.stringify(m);if(s!=last||Math.random()<.05){send(m);last=s}},100);
// Vẽ người khác ngay trước khi vẽ mình, lệch theo khoảng cách giữa hai người
const solo=person;
person=(a,c,d,st,o,t)=>{
 if(o.me&&!drawing&&!CAFE.dangVe()&&!CAFE.seated()&&g===main){drawing=true;const me=here(),mine=gender,khu=place=='cafe'?'cafe':me.k;
  for(const p of others){if(p.k!=khu)continue;p.sx+=(p.x-p.sx)*.25;p.sy+=(p.y-p.sy)*.25;
   const moving=Math.abs(p.x-p.sx)+Math.abs(p.y-p.sy)>2;
   g.save();g.translate(p.sx-me.x,p.sy-me.y);gender=p.gender;solo(a,c,p.f=='s'?p.d:1,moving?t/110:0,{me:1,khac:1,face:p.f},t);T(p.name,a,190,14,'#ffe27a');g.restore()}
  gender=mine;drawing=false}
 solo(a,c,d,st,o,t)};
// Mic: thoại WebRTC giữa những người cùng phòng (chưa bật mic vẫn nghe được)
const ICE={iceServers:[{urls:'stun:stun.l.google.com:19302'}],bundlePolicy:'max-bundle',iceCandidatePoolSize:1},peers=new Map(); // id -> kết nối
let mic=null,asking=false,draft='';
const track=()=>mic?mic.getAudioTracks()[0]:null;
// Giọng nói rõ hơn: Opus mono 48 kbps, có sửa lỗi khi mạng rớt gói (FEC)
const tune=sdp=>{const pt=sdp.match(/a=rtpmap:(\d+) opus\/48000/i)?.[1];
 return pt?sdp.replace(new RegExp(`a=fmtp:${pt} [^\r\n]*`),l=>l.replace(/;(stereo|maxaveragebitrate|useinbandfec)=\d+/g,'')+';stereo=0;maxaveragebitrate=48000;useinbandfec=1'):sdp};
function uuTien(pc){const s=pc.getTransceivers()[0]?.sender,q=s?.getParameters();if(!q?.encodings?.length)return;
 Object.assign(q.encodings[0],{maxBitrate:48000,priority:'high',networkPriority:'high'});s.setParameters(q).catch(()=>{})}
// Rớt kết nối thì bên gọi tự nối lại
function noiLai(p,id){if(peers.get(id)!=p||myId>id||p.pc.signalingState!='stable'||p.pc.connectionState=='connected')return;
 step(p,async()=>{p.pc.restartIce();await reply(p,id)})}
// Độ trễ (khứ hồi) tới từng người
const tre=new Map(),ping=id=>tre.has(id)?tre.get(id)+' ms':'';
setInterval(async()=>{for(const [id,p] of peers){try{(await p.pc.getStats()).forEach(x=>{if(x.type=='candidate-pair'&&x.nominated&&x.state=='succeeded'&&x.currentRoundTripTime!=null)tre.set(id,Math.round(x.currentRoundTripTime*1000))})}catch(e){}}
 for(const e of box.querySelectorAll('[data-ping]'))e.textContent=ping(+e.dataset.ping)},2000);
function drop(id){const p=peers.get(id);if(!p)return;tre.delete(id);peers.delete(id);p.pc.close();p.audio.remove()}
function peer(id,sid){
 drop(id);const pc=new RTCPeerConnection(ICE),audio=document.createElement('audio'),p={pc,sid,audio,q:Promise.resolve()};
 audio.autoplay=true;audio.className='voice';document.body.append(audio);peers.set(id,p);
 pc.onicecandidate=e=>e.candidate&&send({t:'rtc',to:id,data:{ice:e.candidate}});
 pc.onconnectionstatechange=()=>{const s=pc.connectionState;if(s=='failed')noiLai(p,id);if(s=='disconnected')setTimeout(()=>noiLai(p,id),3000);if(s=='connected')uuTien(pc)};
 pc.ontrack=e=>{audio.srcObject=new MediaStream([e.track]);audio.play().catch(()=>{})};
 return p}
const step=(p,f)=>p.q=p.q.then(f).catch(e=>console.warn('mic:',e.message));
async function reply(p,id,fresh){await p.pc.setLocalDescription();send({t:'rtc',to:id,data:{sdp:p.pc.localDescription,fresh}})}
// Mỗi cặp chỉ một bên gọi (id nhỏ hơn) để không gọi chồng nhau
function syncVoice(){
 if(!window.RTCPeerConnection)return;
 const list=(CAFE.members()||ban?.seats||[]).filter(s=>s.id!=myId&&s.online);
 for(const id of [...peers.keys()])if(!list.some(s=>s.id==id&&s.sid==peers.get(id).sid))drop(id);
 for(const s of list)if(!peers.has(s.id)&&myId<s.id){const p=peer(s.id,s.sid);
  step(p,async()=>{await p.pc.addTransceiver('audio').sender.replaceTrack(track());await reply(p,s.id,true)})}}
function signal({from,sid,data}){
 if(!window.RTCPeerConnection)return;
 let p=peers.get(from);
 if(data.sdp?.type=='offer'&&(data.fresh||!p||p.sid!=sid))p=peer(from,sid); // gọi lại để nối lại thì giữ kết nối cũ
 if(!p||p.sid!=sid)return;
 step(p,async()=>{
  if(data.ice)return p.pc.addIceCandidate(data.ice);
  await p.pc.setRemoteDescription({type:data.sdp.type,sdp:tune(data.sdp.sdp)});
  if(data.sdp.type=='offer'){const t=p.pc.getTransceivers()[0];t.direction='sendrecv';await t.sender.replaceTrack(track());await reply(p,from)}
  uuTien(p.pc)})}
function setMic(stream){
 mic?.getTracks().forEach(t=>t.stop());mic=stream;
 if(mic)mic.getAudioTracks()[0].contentHint='speech';
 for(const p of peers.values())p.pc.getTransceivers()[0]?.sender.replaceTrack(track()).catch(()=>{});
 send({t:'mic',on:!!mic})}
async function toggleMic(){
 for(const p of peers.values())p.audio.play().catch(()=>{}); // điện thoại có thể chặn tự phát tiếng
 if(mic){setMic(null);CAFE.redraw();return draw()}
 if(asking)return;
 if(!navigator.mediaDevices?.getUserMedia){note='Trình duyệt chỉ cho dùng mic khi mở game bằng https:// hoặc localhost';if(CAFE.seated())CAFE.err(note);return draw()}
 asking=true;
 try{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1,sampleRate:48000,voiceIsolation:true}});
  if(ban||CAFE.seated()){setMic(s);note=''}else s.getTracks().forEach(t=>t.stop())}
 catch(e){note=e.name=='NotAllowedError'?'Bạn chưa cho phép dùng mic':'Không mở được mic'}
 asking=false;if(CAFE.seated()){if(note)CAFE.err(note);note='';CAFE.redraw()}if(shown)draw()}
function endVoice(){if(mic){mic.getTracks().forEach(t=>t.stop());mic=null;send({t:'mic',on:false})}for(const id of [...peers.keys()])drop(id)}
// Giao diện phòng
const vnd=n=>n.toLocaleString('vi-VN')+'đ';
function close_(){shown=false;box.style.display='none';open=false}
function card(c,on){const b=on?btn('',on):el('div','');b.innerHTML=`${TL_R[c>>2]}<i>${TL_S[c&3]}</i>`;b.className='bai'+((c&3)>1?' do':'');return b}
function draw(){
 box.innerHTML='';const div=(cls,html)=>{const d=el('div','',html||'');d.className=cls;box.append(d);return d};
 const esc=s=>String(s).replace(/[&<>"]/g,ch=>`&#${ch.charCodeAt(0)};`);
 div('',`<b>Phòng Tiến Lên online${ban?' · mã '+ban.code:''}</b><br>Ví online: ${vnd(myMoney)}${ban?` · Cược mỗi ván: <b>${vnd(ban.stake)}</b>`:''}`);
 const bar=el('div','');bar.className='bar';
 if(!ban){
  const code=el('input','width:9em;text-transform:uppercase');code.placeholder='Mã phòng';code.maxLength=6;
  div('say',wasOn?esc(note):'Chưa kết nối server. Hãy mở game bằng địa chỉ của server.');
  bar.append(btn('Vào nhanh',()=>send({t:'join'})),btn('Tạo phòng riêng',()=>send({t:'join',make:true})),code,btn('Vào theo mã',()=>code.value&&send({t:'join',code:code.value})),btn('Đóng',close_));return box.append(bar)}
 const gm=ban.game,playing=gm&&gm.over==null,my=playing&&gm.turn==ban.you;
 const row=div('seats');ban.seats.forEach((s,i)=>{const d=el('div','',`<b>${esc(s.name)}${i==ban.you?' (bạn)':''}</b>${i==ban.host||s.mic?`<br><small>${[i==ban.host?'Chủ phòng':'',s.mic?'Đang bật mic':''].filter(Boolean).join(' · ')}</small>`:''}${s.id!=myId?`<br><small data-ping="${s.id}">${ping(s.id)}</small>`:''}<br>${playing?`Còn ${s.cards} lá${s.passed?', bỏ':''}`:s.ready?'Sẵn sàng':'Chờ'}${s.online?'':' · mất mạng'}`);d.className='seat'+(playing&&gm.turn==i?' on':'');row.append(d)});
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
  pick.append(inp,btn('Đặt cược',()=>inp.value&&set(+inp.value)));box.append(pick)}
 box.append(bar)}
setInterval(()=>{if(shown&&ban?.game&&ban.game.over==null&&ban.game.turn==ban.you)draw()},1000);
const open_=btn('Chơi chung',()=>{shown=true;open=true;keys.l=keys.r=keys.u=keys.d=0;box.style.display='flex';draw()});$('hud').after(open_);
addEventListener('keydown',e=>{if(shown){e.stopPropagation();if(e.key=='Escape')close_()}},true);
// Kết nối sau khi đã chọn nhân vật
const wait=setInterval(()=>{if(login.style.display=='none'){clearInterval(wait);connect()}},300);
})();
