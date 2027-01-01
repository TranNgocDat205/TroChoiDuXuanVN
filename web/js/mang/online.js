// Phía trình duyệt: thấy người chơi khác và phòng Tiến Lên online. Cần chạy qua server/server.js
(()=>{
const KEY='tet-online'+location.search; // thêm ?2, ?3... vào địa chỉ để thử nhiều người trên một máy
window.duPresence={connected:false,count:0,near:0};
let ws,myId,others=[],ban=null,sel=new Set(),note='',wasOn=false,shown=false,myMoney=0,drawing=false;
const onlineBox=el('div','position:fixed;inset:0;z-index:14;display:none;overflow:auto;text-align:center;padding:8px');onlineBox.id='online';document.body.append(onlineBox);
const send=m=>ws&&ws.readyState==1&&ws.send(JSON.stringify(m));
const taiKhoanCu=()=>{try{return !sessionStorage.getItem('tet-moi')}catch(e){return false}};
function connect(){
 if(!location.protocol.startsWith('http'))return;
 // iPhone không mở được WebSocket tới máy chủ dùng chứng chỉ tự ký: lần này hỏng thì lần sau thử đường kia
 const day=ws=duPhong?new KENH_HTTP(location.origin):new WebSocket(location.origin.replace(/^http/,'ws'));let daMo=false;setTimeout(()=>{if(day.readyState==0)day.close()},7000);
 ws.onopen=()=>{daMo=wasOn=true;hoSo.clear();khoiDongThoai();last='';lastProfile='';send({t:'hello',v:2,token:localStorage.getItem(KEY),name:tenTK,nick:tenNV,register:dangKy,pin:maPin,gender})};
 ws.binaryType='arraybuffer';ws.onmessage=e=>{if(typeof e.data!='string')return ngheVong(e.data);const m=JSON.parse(e.data);
  if(m.t=='world'){window.duPresence.count=m.count||1;window.duPresence.near=m.list.length;nhanNguoi(m.list);return}
  if(m.t=='w'){window.duPresence.count=m.n||1;window.duPresence.near=m.p.length;for(const a of m.a||[])hoSo.set(a.id,a);
   nhanNguoi(m.p.filter(p=>hoSo.has(p[0])).map(([id,x,y,d,f,w,c,v])=>({...hoSo.get(id),x,y,d,f,w,c,v:!!v,k:m.k})));return}
  // máy chủ mất dữ liệu nhưng máy này từng vào bằng đúng tên và mật khẩu đó: tự đăng ký lại, 2 giây sau nối lại là vào được
  if(m.t=='login_err'&&m.ma=='chua-co'&&!dangKy&&taiKhoanCu()){dangKy=true;tenNV=tenNV||pname;return baoNhanh('Máy chủ vừa khởi động lại, đang khôi phục tài khoản của bạn...',5000)}
  if(m.t=='login_err'){ // máy chủ từ chối: quên tài khoản vừa ghi nhầm trên máy này rồi về màn đăng nhập
   try{const k=sessionStorage.getItem('tet-moi');if(k){const a=JSON.parse(localStorage.getItem(ACC_KEY))||{};delete a[k];localStorage.setItem(ACC_KEY,JSON.stringify(a));if(taiKhoanMoi){localStorage.removeItem(SAVE_KEY);SAVE_KEY=null}}sessionStorage.setItem('tet-loi',m.msg)}catch(e){}return location.reload()}
  if(/^(dancu|nha)/.test(m.t))return DANCU.nhan(m);
  if(m.t=='me'){try{sessionStorage.removeItem('tet-moi')}catch(e){}DANCU.nhan(m);myId=m.id;dangKy=false;tenNV='';if(m.name){const b=dlg.querySelector('b');if(b&&b.textContent===`Chào ${pname}, Tết đến rồi!`)b.textContent=`Chào ${m.name}, Tết đến rồi!`;pname=m.name;who2.textContent=pname;try{localStorage.setItem(PROFILE_KEY,JSON.stringify({user:tenTK,name:pname,gender}))}catch{}}myMoney=m.money;window.duPresence.connected=true;biThay=false;if(m.thoai!==2)baoNhanh('Máy chủ đang chạy bản cũ nên mic có thể không nghe được. Hãy tắt máy chủ rồi chạy lại npm start.',9000);try{localStorage.setItem(KEY,m.token)}catch{};if(m.ice)ICE.iceServers=m.ice;send({t:'pos',...here(),d:dir,f:face,w:walk||0,look:gear.equip,task:hold});chatStatus();globalThis.VUNGMIEN?.sync()}
  if(m.t==='quest_state')return globalThis.VUNGMIEN?.receive(m);
  if(m.t=='chat'){receiveChat(m);return}
  if(m.t=='chat-error'){chatError(m.msg);return}
  if(m.t=='room'){if(!ban?.game||!m.game||String(m.game.hand)!=String(ban.game.hand))sel.clear();ban=m;ban.at=Date.now();myMoney=m.money;note='';syncVoice();chatStatus()}
  if(m.t=='rtc')return signal(m);
  if(m.t=='map')return duBanDo.nhan(m.list);
  if(String(m.t).startsWith('ghe_')){if(m.t==='ghe_result'&&Number.isFinite(m.balance))myMoney=m.balance;return globalThis.DUA_GHE?.receive(m)}
  if(String(m.t).startsWith('dua'))return DUA.nhan(m);
  if(m.t=='vong'){vongDen=now()+4000;return guiVong()}
  if(m.t=='cafe'){myMoney=m.tien;CAFE.state(m);return syncVoice()}
  if(m.t=='cafe_look')return CAFE.look(m.tables);
  if(m.t=='cafe_online')return CAFE.list(m.list);
  if(m.t=='cafe_invite')return CAFE.invite(m);
  if(m.t=='cafe_err')return CAFE.err(m.msg);
  if(m.t=='left'){ban=null;roiNhom();chatStatus()}
  if(m.t=='err')note=m.msg;
  if(shown)draw()};
 ws.onclose=e=>{biThay=e.code==4000;if(login.style.display=='none'){if(biThay)baoNhanh(TRUNG,9000);else if(mic)baoNhanh('Mất kết nối, mic đã tắt',4000)}window.duPresence={connected:false,count:0,near:0};others=[];duBanDo.mat();globalThis.VUNGMIEN?.disconnected();DANCU.mat();DUA.mat();globalThis.DUA_GHE?.mat();ban=null;myId=null;endVoice();CAFE.left();chatError('Mất kết nối, hãy đợi kết nối lại.');note=e.code==4000?'Tài khoản đang mở ở nơi khác':'Mất kết nối, đang thử lại...';if(shown)draw();if(!daMo)duPhong=!duPhong;if(e.code!=4000)setTimeout(connect,!daMo&&duPhong?50:2000)}}
// Hồ sơ (tên, đồ mặc, mic) chỉ gửi khi đổi; mỗi nhịp chỉ còn vị trí. Người cũ giữ nguyên đối tượng để đường đi liền mạch
const hoSo=new Map();
function nhanNguoi(ds){const luc=performance.now(),cu=new Map(others.map(o=>[o.id,o]));
 others=ds.map(m=>{let o=cu.get(m.id);if(!o||o.sid!=m.sid||o.k!=m.k)o={quang:Math.random()*4};MUOT.them(o,m,luc);return Object.assign(o,m)});if(!nhom())syncVoice()}
let biThay=false,duPhong=false;const TRUNG='Người chơi này đang mở ở cửa sổ khác nên cửa sổ này bị ngắt. Muốn thử hai người trên một máy thì thêm /?2 vào cuối địa chỉ.';
// Thông báo nổi trên mọi màn, kể cả khi đang chơi trò
const baoNhanh=(s,ms=5000)=>window.duToast?window.duToast(s,'',ms):bubble(s,ms);
// Cho quán cafe dùng chung kết nối và mic. Rời bàn thì tắt mic, trừ khi mic đã bật sẵn từ lúc đi dạo
globalThis.NET={ping:id=>ping(id),xinBanDo:()=>send({t:'map'}),ready:()=>ws?.readyState==1&&myId!=null,micOn:()=>!!mic,mic:toggleMic,duong:()=>duPhong?'https':'ws',veNut:b=>veNut([b]),vong:()=>({nghe:nangLuong,gui:!!thu,cho:[...choNoi.keys()]}),
 // đang nối tiếng với ai đó và có người bật mic thì nhạc nền nhỏ lại (nhac.js)
 coMic:()=>{if(!peers.size)return false;const n=nhom(),me=here();return !!mic||(n?n.some(s=>s.mic&&s.id!=myId):others.some(o=>o.v&&o.mic&&o.k==me.k&&doTo(Math.hypot(o.x-me.x,o.y-me.y))>0))},
 send:m=>{send(m);if(m.t=='cafe_leave')roiNhom()}};
// Gửi vị trí của mình
const here=()=>CAFE.seated()?{k:'cafe#'+myId,x,y:Y}:room!=null?{k:place+'|'+JSON.stringify(room),x:rx-vw/2,y:322}:{k:place=='nha'?DANCU.khoa():place,x,y:Y};
let last='',lastProfile='';setInterval(()=>{if(login.style.display!='none'||ws?.readyState!==1||myId==null)return;const profile=JSON.stringify({t:'profile',name:pname,gender});if(profile!==lastProfile){ws.send(profile);lastProfile=profile}const m={t:'pos',...here(),d:dir,f:face,w:walk?walk:0,look:gear.equip,task:hold},s=JSON.stringify(m);if(s!=last||Math.random()<.05){send({...m,c:Math.round(performance.now())});last=s}},100);
// Vẽ người khác ngay trước khi vẽ mình, lệch theo khoảng cách giữa hai người
const solo=person;
person=(a,c,d,st,o,t)=>{
 // Cafe Quê thuộc main; giữ nguyên avatar ngồi bàn của main, tránh áp đồ của mình lên người khác.
 if(o.me&&CAFE.dangVe())return solo(a,c,d,st,{...o,look:EMPTY_LOOK(),task:''},t);
 if(!o.me||drawing||CAFE.seated()||g!==main)return solo(a,c,d,st,o,t);
 drawing=true;const me=here(),khu=place=='cafe'?'cafe':me.k,visible=others.filter(p=>p.k===khu);veTam(a);
 try{
  const luc=t>0?t:performance.now();for(const p of visible)MUOT.vt(p,luc);
  visible.sort((a,b)=>a.sy-b.sy);
  const drawRemote=p=>{g.save();g.translate(p.sx-me.x,p.sy-me.y);
   // ngoài màn hình thì khỏi vẽ
   const z=g.getTransform(),X=z.a*a+z.e,Y9=z.d*322+z.f;if(X<-130*z.a||X>cv.width+130*z.a||Y9<-20||Y9>cv.height+260*z.d)return g.restore();
   solo(a,c,p.sf==='s'?p.sd:1,p.di?p.quang+1:0,{me:1,khac:p.id,face:p.sf,gender:p.gender,look:p.look||EMPTY_LOOK(),task:p.task||''},t);namePlate(p.name+(p.mic?' · mic':''),a,p.look?.hat=='non-la'?186:198,false);speech(p.id,a,164);g.restore()
  };
  visible.filter(p=>p.sy<=me.y).forEach(drawRemote);
  solo(a,c,d,st,o,t);namePlate(pname||'Bạn',a,gear.equip.hat=='non-la'?186:198,true);speech(myId,a,164);
  visible.filter(p=>p.sy>me.y).forEach(drawRemote);
 }finally{drawing=false}
};
// Mic: thoại WebRTC (chưa bật mic vẫn nghe được). Ngồi cùng bàn cafe hoặc phòng Tiến Lên thì nghe đều nhau;
// đi dạo thì nghe theo khoảng cách: trong tầm RO nghe rõ hoàn toàn, nhỏ dần tới XA thì hết
const RO=160,XA=480;
const nhom=()=>CAFE.members()||ban?.seats||null;
const doTo=d=>d<=RO?1:d>=XA?0:(XA-d)/(XA-RO);
const ICE={iceServers:[{urls:'stun:stun.l.google.com:19302'}],bundlePolicy:'max-bundle',iceCandidatePoolSize:1},peers=new Map(); // id -> kết nối
let mic=null,asking=false,draft='',micNgoai=false,tamDen=0; // micNgoai: mic được bật lúc đi dạo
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
setInterval(async()=>{const noi=dangNoi();for(const [id,p] of peers){try{let goi=0;(await p.pc.getStats()).forEach(x=>{if(x.type=='inbound-rtp')goi+=x.packetsReceived||0;if(x.type=='candidate-pair'&&x.nominated&&x.state=='succeeded'&&x.currentRoundTripTime!=null)tre.set(id,Math.round(x.currentRoundTripTime*1000))});
  p.im=noi.includes(id)&&goi<=(p.goi||0)?(p.im||0)+1:0;p.goi=goi}catch(e){}} // báo đã nối mà không có gói tiếng nào tới thì coi như chưa nối, chuyển sang đường vòng
 for(const e of onlineBox.querySelectorAll('[data-ping]'))e.textContent=ping(+e.dataset.ping)},2000);
function drop(id){const p=peers.get(id);if(!p)return;p.nguon?.disconnect();tre.delete(id);peers.delete(id);p.pc.close();p.audio.remove()}
// Mỗi cuộc nối có số riêng: tin của cuộc cũ tới trễ (mạng chậm, vừa vào ra bàn) thì bỏ, không áp nhầm vào cuộc mới
const lanGoi=new Map(); // id -> số lần gọi chưa được, để giãn dần thời gian gọi lại
function peer(id,sid,so){
 drop(id);const pc=new RTCPeerConnection(ICE),audio=document.createElement('audio'),p={pc,sid,so,audio,q:Promise.resolve(),to:nhom()?1:0};
 audio.autoplay=true;audio.className='voice';document.body.append(audio);peers.set(id,p);
 pc.onicecandidate=e=>e.candidate&&send({t:'rtc',to:id,data:{so,ice:e.candidate}});
 pc.onconnectionstatechange=()=>{const s=pc.connectionState;if(s=='failed')noiLai(p,id);if(s=='disconnected')setTimeout(()=>noiLai(p,id),3000);if(s=='connected'){lanGoi.delete(id);uuTien(pc)}};
 pc.ontrack=e=>{const st=new MediaStream([e.track]);audio.srcObject=st;
  if(!CHINH_LOA){ac=ac||new AudioContext();audio.muted=true;p.nguon=ac.createMediaStreamSource(st);p.loa=ac.createGain();p.nguon.connect(p.loa).connect(ac.destination)}
  datTo(p);audio.play().catch(()=>{})};
 return p}
// iPhone không cho chỉnh audio.volume nên phải chỉnh độ to qua AudioContext
const CHINH_LOA=(()=>{const a=document.createElement('audio');a.volume=.5;return a.volume==.5})();
const datTo=p=>{if(CHINH_LOA)p.audio.volume=p.to;else if(p.loa)p.loa.gain.value=p.to};
setInterval(()=>{if(!peers.size)return;const me=here(),chung=!!nhom();
 for(const [id,p] of peers){const o=chung?null:others.find(o=>o.id==id),dich=chung?1:o&&o.k==me.k?doTo(Math.hypot(o.x-me.x,o.y-me.y)):0;
  p.to=Math.abs(dich-p.to)<.01?dich:p.to+(dich-p.to)*.35;datTo(p)}},80);
// Vừa bật mic khi đi dạo thì vẽ tầm nghe quanh chân trong vài giây: vòng trong nghe rõ, vòng ngoài là hết nghe
function veTam(a){const con=tamDen-now();if(con<=0||nhom())return;g.save();g.globalAlpha=Math.min(1,con/900);
 E(a,322,RO,RO,'#ffe27a2e');g.strokeStyle='#ffe27a';g.lineWidth=2.5;g.beginPath();g.arc(a,322,RO,0,7);g.stroke();
 g.setLineDash([12,10]);g.strokeStyle='#ffffffaa';g.beginPath();g.arc(a,322,XA,0,7);g.stroke();g.setLineDash([]);T('Nghe rõ',a,322+RO-10,13,'#fff');g.restore()}
const step=(p,f)=>p.q=p.q.then(f).catch(e=>console.warn('mic:',e.message));
async function reply(p,id,fresh){await p.pc.setLocalDescription();send({t:'rtc',to:id,data:{so:p.so,sdp:p.pc.localDescription,fresh}})}
// Mỗi cặp chỉ một bên gọi (id nhỏ hơn) để không gọi chồng nhau
function syncVoice(){
 if(!window.RTCPeerConnection)return;
 const n=nhom(),list=n?n.filter(s=>s.id!=myId&&s.online):others.filter(o=>o.v);
 for(const id of [...peers.keys()])if(!list.some(s=>s.id==id&&s.sid==peers.get(id).sid))drop(id);
 for(const s of list)if(!peers.has(s.id)&&myId<s.id){const p=peer(s.id,s.sid,Math.random().toString(36).slice(2,10));goiLai(p,s.id);
  step(p,async()=>{await p.pc.addTransceiver('audio').sender.replaceTrack(track());await reply(p,s.id,true)})}}
// Bên gọi chờ mãi không nối được thì bỏ cuộc đó và gọi lại từ đầu
function goiLai(p,id){const n=lanGoi.get(id)||0;setTimeout(()=>{if(peers.get(id)!=p||p.pc.connectionState=='connected')return;
 lanGoi.set(id,n+1);drop(id);syncVoice()},Math.min(8000+n*6000,30000))}
function signal({from,sid,data}){
 if(!window.RTCPeerConnection)return;
 let p=peers.get(from);
 if(data.sdp?.type=='offer'&&(data.fresh||!p||p.sid!=sid))p=peer(from,sid,data.so); // gọi lại để nối lại thì giữ kết nối cũ
 if(!p||p.sid!=sid||p.so!=data.so)return;
 step(p,async()=>{
  if(data.ice)return p.pc.addIceCandidate(data.ice);
  await p.pc.setRemoteDescription({type:data.sdp.type,sdp:tune(data.sdp.sdp)});
  if(data.sdp.type=='offer'){const t=p.pc.getTransceivers()[0];t.direction='sendrecv';await t.sender.replaceTrack(track());await reply(p,from)}
  uuTien(p.pc)})}
// ----- Đường vòng: mạng chặn nối thẳng (4G, wifi trường, công ty) thì tiếng đi qua máy chủ, vẫn chỉ tới người đang ở cạnh -----
// Người nghe nhờ máy chủ chuyển tiếng của ai chưa nối thẳng được; nối thẳng xong thì thôi nhờ. Tiếng 16 kHz nén mu-law, mỗi gói 40 ms.
const choNoi=new Map(),loaVong=new Map();let thu=null,vongDen=0,nangLuong=0; // choNoi: id -> lúc bắt đầu đợi nối thẳng
const noiThang=id=>{const p=peers.get(id);return p?.pc.connectionState=='connected'&&!(p.im>1)};
const dangNoi=()=>{const n=nhom();return(n?n.filter(s=>s.id!=myId&&s.online&&s.mic):others.filter(o=>o.v&&o.mic)).map(s=>s.id)}; // những người đang bật mic mà mình nghe được
setInterval(()=>{kieuTieng();if(myId==null)return choNoi.clear();const ds=dangNoi();
 for(const id of [...choNoi.keys()])if(!ds.includes(id)||noiThang(id))choNoi.delete(id);
 for(const id of ds){if(noiThang(id))continue;if(!choNoi.has(id))choNoi.set(id,now());if(now()-choNoi.get(id)>1500)send({t:'vong',id})}
 for(const [id,l] of loaVong)if(now()-l.luc>4000){l.loa.disconnect();loaVong.delete(id)}
 if(thu&&(!mic||now()>vongDen))ngungThu()},1000);
function ngungThu(){if(!thu)return;thu.nguon.disconnect();thu.may.disconnect();thu=null}
const MAY_THU=`registerProcessor('thu-tieng',class extends AudioWorkletProcessor{constructor(){super();this.b=new Uint8Array(640);this.n=0;this.i=0;this.t=0;this.d=0;this.e=0;this.im=99}
 process([[c]]){if(!c)return true;const r=sampleRate/16000;for(const v of c){this.t+=v;this.d++;this.i++;if(this.i<r)continue;this.i-=r;let s=Math.max(-1,Math.min(1,this.t/this.d));this.t=this.d=0;this.e+=s*s;
  const a=s<0?0x80:0;let q=Math.min(32635,Math.abs(s)*32767|0)+132,m=7;for(let k=0x4000;m>0&&!(q&k);k>>=1)m--;this.b[this.n++]=~(a|m<<4|q>>m+3&15)&255;
  if(this.n==640){this.im=this.e/640>4e-6?0:this.im+1;if(this.im<12)this.port.postMessage(this.b.slice());this.n=0;this.e=0}}return true}})`;
let mayThu=null;
// iPhone: resume() ngoài lúc chạm màn hình có thể không bao giờ trả lời, nên phải có hạn chờ để giây sau thử lại
async function moLoa(){ac=ac||new AudioContext();if(ac.state!='running')await Promise.race([ac.resume(),new Promise((_,hong)=>setTimeout(()=>hong(new Error('loa chưa mở')),1500))])}
// iPhone: không báo kiểu dùng âm thanh thì công tắc im lặng tắt luôn tiếng người khác; đang thu mà để kiểu chỉ phát thì mic câm
function kieuTieng(thu=!!mic||asking){const a=navigator.audioSession,k=thu?'play-and-record':dangNoi().length?'playback':'auto';if(a&&a.type!=k)try{a.type=k}catch(e){}}
async function guiVong(){if(thu||!mic||guiVong.cho)return;guiVong.cho=true;try{await moLoa();
 mayThu??=ac.audioWorklet.addModule(URL.createObjectURL(new Blob([MAY_THU],{type:'text/javascript'}))).catch(e=>{mayThu=null;throw e});await mayThu;if(!mic)return;
 const nguon=ac.createMediaStreamSource(mic),may=new AudioWorkletNode(ac,'thu-tieng',{numberOfOutputs:0});may.port.onmessage=e=>{if(mic&&ws?.readyState==1&&ws.bufferedAmount<48000)ws.send(e.data)};nguon.connect(may);thu={nguon,may}
 }catch(e){console.warn('mic:',e.message)}finally{guiVong.cho=false}}
const GIAI=Float32Array.from({length:256},(_,i)=>{i=~i&255;const m=i>>4&7,q=((i&15)<<3)+132<<m;return(i&128?-1:1)*(q-132)/32768});
function ngheVong(d){const id=new DataView(d).getUint32(0),o=nhom()?null:others.find(o=>o.id==id);if(noiThang(id)||!ac)return; // đã nối thẳng thì bỏ gói đường vòng tới trễ
 let l=loaVong.get(id);if(!l){l={loa:ac.createGain(),sau:0};l.loa.connect(ac.destination);loaVong.set(id,l)}l.luc=now();if(ac.state!='running')ac.resume();
 const me=here();l.loa.gain.setTargetAtTime(nhom()?1:o&&o.k==me.k?doTo(Math.hypot(o.x-me.x,o.y-me.y)):0,ac.currentTime,.08);
 const b=new Uint8Array(d,4),bo=ac.createBuffer(1,b.length,16000),c=bo.getChannelData(0);let e=0;for(let i=0;i<b.length;i++){c[i]=GIAI[b[i]];e+=c[i]*c[i]}nangLuong+=e/16000;
 const t=ac.currentTime;if(l.sau>t+.5)return;if(l.sau<t+.02)l.sau=t+.1;const s=ac.createBufferSource();s.buffer=bo;s.connect(l.loa);s.start(l.sau);l.sau+=b.length/16000}
function setMic(stream){
 ngungThu();mic?.getTracks().forEach(t=>t.stop());mic=stream;
 if(mic){const t=mic.getAudioTracks()[0];t.contentHint='speech';t.onended=()=>{if(track()==t)thuLai()}} // rút tai nghe, có cuộc gọi tới, chuyển sang ứng dụng khác
 veNut();doTieng();
 for(const p of peers.values())p.pc.getTransceivers()[0]?.sender.replaceTrack(track()).catch(()=>{});
 send({t:'mic',on:!!mic})}
// Máy ngắt mic giữa chừng (cuộc gọi, khoá màn hình, rút tai nghe): quay lại game thì tự mở lại, không được thì báo
async function thuLai(){if(!mic||asking)return;if(document.hidden)return;asking=true;const cu=mic;try{kieuTieng(true);const s=await xinMic();if(mic==cu&&ws?.readyState==1)setMic(s);else s.getTracks().forEach(t=>t.stop())}catch(e){if(mic==cu){tatMic();baoNhanh('Mic vừa bị máy ngắt. Bấm nút Mic để bật lại.',7000)}}finally{asking=false;veNut()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(ac&&ac.state!='running')ac.resume().catch(()=>{});for(const p of peers.values())p.audio.play().catch(()=>{});
 if(mic)setTimeout(()=>{const t=track();if(t&&(t.muted||t.readyState=='ended'))thuLai()},1200)});
function tatMic(){micNgoai=false;setMic(null);CAFE.redraw();if(shown)draw()}
function baoMic(loi){if(CAFE.seated())CAFE.err(loi);else if(shown){note=loi;draw()}else if(open)baoNhanh('Mic: '+loi,7000);else talkBox('Mic',loi)}
// Mở bằng http://<IP> thì trình duyệt cấm mic: chỉ sang bản https của cùng máy chủ
const QUA=/iPhone|iPad|iPod/.test(navigator.userAgent)?'chọn Hiện chi tiết rồi bấm truy cập trang web này':'chọn Nâng cao rồi Tiếp tục';
let diaChiMic='';if(location.protocol=='http:'&&!isSecureContext)fetch('/mic-https').then(r=>r.json()).then(({cong})=>{if(!cong)return;diaChiMic=`https://${location.hostname}:${cong}/${location.search}`;
 const c=document.querySelector('#card9');if(c&&login.style.display!='none'){const a=el('a','display:block;margin-top:8px;font-size:13px;line-height:1.4;color:#8c1420','Muốn nói chuyện bằng mic? Bấm vào đây để vào bằng https. Trình duyệt cảnh báo thì '+QUA+'.');a.id='sang-https';a.href=diaChiMic;c.append(a)}}).catch(()=>{});
function baoHttp(){const s='Bạn đang mở game bằng http nên trình duyệt không cho dùng mic (vẫn nghe được người khác).';if(!diaChiMic)return baoMic(s+' Hãy mở bằng https:// hoặc localhost.');
 if(CAFE.seated()||shown||open)return baoMic(s+' Hãy vào lại bằng '+diaChiMic);
 show('Mic',s+' Hãy chuyển sang bản https; trình duyệt cảnh báo thì '+QUA+'. Địa chỉ mới có túi đồ và lì xì riêng, bắt đầu lại từ đầu.',[['Chuyển sang https',()=>location.href=diaChiMic],['Để sau',close]])}
// Mic có thu được tiếng không: viền nút sáng theo giọng nói, im lâu quá thì nhắc kiểm tra
let doMic=null;function doTieng(){if(doMic){clearInterval(doMic.gio);doMic.nguon.disconnect();doMic=null;for(const b of document.querySelectorAll('#nutmic,.mic9'))b.style.boxShadow=''}
 if(!mic)return;try{ac=ac||new AudioContext();if(ac.state!='running')ac.resume();const nguon=ac.createMediaStreamSource(mic),an=ac.createAnalyser(),b=new Float32Array(an.fftSize=1024),luc=now();let co=false,nhac=false;nguon.connect(an);
  doMic={nguon,gio:setInterval(()=>{an.getFloatTimeDomainData(b);let m=0;for(const v of b)m=Math.max(m,Math.abs(v));if(m>.004)co=true;const k=Math.min(1,m*5);for(const n of document.querySelectorAll('#nutmic,.mic9'))n.style.boxShadow=k>.04?`0 0 0 ${(1.5+k*5).toFixed(1)}px rgba(120,230,140,.75)`:'';
   if(!co&&!nhac&&ac.state=='running'&&now()-luc>8000){nhac=true;baoNhanh('Mic đang bật nhưng chưa thu được tiếng. Nói thử, nếu nút Mic không sáng viền thì kiểm tra mic đã chọn trong cài đặt máy.',9000)}},120)}}catch(e){console.warn('mic:',e.message)}}
// Vừa bật mic thì cho biết có ai nghe được không
function baoNguoiNghe(){const n=nhom(),me=here(),so=n?n.filter(s=>s.id!=myId&&s.online).length:others.filter(o=>o.k==me.k&&doTo(Math.hypot(o.x-me.x,o.y-me.y))>0).length;baoNhanh(so?`Mic đã bật, ${so} người ${n?'cùng bàn':'ở gần'} nghe được bạn`:n?'Mic đã bật, chưa có ai cùng bàn':'Mic đã bật, nhưng chưa có ai đứng gần. Lại gần nhau, trong vòng nét đứt, thì mới nghe được.',5000)}
// Điện thoại có thể chặn tự phát tiếng tới khi người chơi chạm màn hình
for(const k of ['pointerdown','keydown'])addEventListener(k,()=>{for(const p of peers.values())if(p.audio.paused&&p.audio.srcObject)p.audio.play().catch(()=>{});if(peers.size&&ac&&ac.state!='running')ac.resume()},true);
// Có máy từ chối cả bộ tuỳ chọn, khi đó xin mic trơn. Người chơi bấm Chặn thì thôi, không hỏi lại
const xinMic=()=>navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1,sampleRate:48000,voiceIsolation:true}}).catch(e=>{if(['NotAllowedError','SecurityError','NotFoundError'].includes(e.name))throw e;return navigator.mediaDevices.getUserMedia({audio:true})});
// Zalo, Messenger... mở trang bằng trình duyệt riêng của ứng dụng, thường không cho dùng mic
const APP=[[/Zalo/i,'Zalo'],[/Messenger|FB_IAB\/Orca/i,'Messenger'],[/FBAN|FBAV|FB_IAB/,'Facebook'],[/Instagram/,'Instagram'],[/TikTok|musical_ly|BytedanceWebview/i,'TikTok'],[/; wv\)/,'một ứng dụng khác']].find(([r])=>r.test(navigator.userAgent))?.[1];
const IPHONE=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,TRINH=IPHONE?'Safari':'Chrome';
const loiApp=()=>`Bạn đang mở game bên trong ${APP} nên không dùng được mic. Bấm nút ⋯ ở góc màn hình, chọn mở bằng trình duyệt ${TRINH} rồi bật lại mic.`;
const loiChan=()=>APP?loiApp():IPHONE?'iPhone đang chặn mic. Vào Cài đặt, chọn ứng dụng Safari, mục Micrô, chọn Cho phép (hoặc Hỏi), rồi tải lại trang.':/Android/.test(navigator.userAgent)?'Điện thoại đang chặn mic. Thoát toàn màn hình, bấm biểu tượng bên trái địa chỉ trang, mục Quyền, bật Micrô. Vẫn không được thì vào Cài đặt máy, Ứng dụng, Chrome, Quyền, cho phép Micrô; tắt bong bóng chat đang nổi trên màn hình nếu có.':'Trình duyệt đang chặn mic. Bấm biểu tượng cạnh thanh địa chỉ, cho phép Micrô rồi bật lại.';
async function toggleMic(){
 for(const p of peers.values())p.audio.play().catch(()=>{}); // điện thoại có thể chặn tự phát tiếng
 if(mic)return tatMic();
 if(asking)return baoNhanh('Trình duyệt đang hỏi quyền dùng mic, hãy bấm Cho phép.',5000);
 if(ws?.readyState!=1||myId==null)return baoMic(biThay?TRUNG:location.protocol=='file:'?'Bạn đang mở file index.html trực tiếp nên chỉ chơi một mình. Hãy chạy máy chủ rồi mở bằng địa chỉ của máy chủ.':'Chưa kết nối được máy chủ nên chưa nói chuyện được. Game đang tự thử nối lại.');
 if(!navigator.mediaDevices?.getUserMedia)return APP?baoMic(loiApp()):isSecureContext?baoMic(`Trình duyệt này không hỗ trợ mic. Hãy mở game bằng ${TRINH}.`):baoHttp();
 asking=true;veNut();let loi='';
 try{kieuTieng(true);const s=await xinMic();
  if(ws?.readyState==1){micNgoai=!nhom();if(micNgoai)tamDen=now()+4500;note='';setMic(s)}else{s.getTracks().forEach(t=>t.stop());loi='Mất kết nối server, hãy bật mic lại'}}
 catch(e){loi=e.name=='NotAllowedError'?loiChan():e.name=='NotFoundError'?'Máy này không có mic hoặc mic chưa cắm.':e.name=='NotReadableError'?'Mic đang bị ứng dụng khác giữ (Zoom, Discord...) hoặc bị khoá trong cài đặt máy.':'Không mở được mic ('+e.name+')'}
 asking=false;veNut();if(loi)return baoMic(loi);baoNguoiNghe();
 if(CAFE.seated())CAFE.redraw();if(shown)draw()}
function endVoice(){micNgoai=false;if(mic)setMic(null);for(const id of [...peers.keys()])drop(id)}
// Rời bàn hoặc phòng: ngắt tiếng với người trong nhóm; mic bật từ trước lúc vào nhóm thì để nguyên
function roiNhom(){if(micNgoai&&mic){for(const id of [...peers.keys()])drop(id)}else endVoice()}
// Nút mic luôn nằm trên thanh trên cùng, dùng được ở mọi nơi
const nutMic=btn('',()=>toggleMic());nutMic.id='nutmic';
function veNut(ds=[nutMic,...document.querySelectorAll('.mic9')]){for(const b of ds){b.textContent=asking?'Mic: chờ...':mic?'Mic: bật':'Mic: tắt';b.setAttribute('aria-pressed',!!mic)}nutMic.style.background=mic?'#1f7a3a':'';nutMic.style.color=mic?'#fff':''}
veNut();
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
  pick.append(inp,btn('Đặt cược',()=>inp.value&&set(+inp.value)));onlineBox.append(pick)}
 bar.append(btn('Chat',()=>showChat('room')));onlineBox.append(bar)}
setInterval(()=>{if(shown&&ban?.game&&ban.game.over==null&&ban.game.turn==ban.you)draw()},1000);
const open_=btn('Chơi chung',()=>{shown=true;open=true;keys.l=keys.r=keys.u=keys.d=0;onlineBox.style.display='flex';draw()});$('hud').after(open_,nutMic);
addEventListener('keydown',e=>{if(shown&&!chatShown){e.stopPropagation();if(e.key=='Escape')close_()}},true);
// Chat văn bản: toàn server, cùng map hoặc chỉ phòng Tiến Lên.
// Toàn bộ tên người gửi/nội dung từ mạng dùng textContent (không chèn HTML).
const MAIL={all:'Toàn server',map:'Cùng bản đồ',room:'Phòng bài'};
const AREAS={...Object.fromEntries(Object.entries(VUNG_DATA.cities).map(([k,v])=>[k,v.name])),...Object.fromEntries(Object.entries(VUNG_DATA.landmarks).map(([k,v])=>[k,v.name])),city:'Sài Gòn',station:'Bến xe Miền Đông',village:'Làng quê',highway:'Quốc lộ',stage:'Sân khấu',cafe:'Cafe Quê','ngo-mon':'Ngọ Môn','ben-thanh':'Chợ Bến Thành','hoi-xuan':'Hội xuân','dan-cu':'Khu dân cư'};
const chatMap=k=>String(k||'').split('#')[0];
function area(k){const [p,r]=chatMap(k).split('|');if(p.startsWith('nha:'))return 'Trong nhà';if(r){try{return 'Nhà '+JSON.parse(r)}catch{}}return AREAS[p]||'Du xuân'}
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
 if(chatShown||next||login.style.display!=='none'||(open&&!shown&&!CAFE.seated()))return;
 chatPreviousOpen=open;chatShown=true;open=true;keys.l=keys.r=keys.u=keys.d=0;v=vy=0;
 if(channel&&MAIL[channel])scopeEl.value=channel;
 overlay.hidden=false;unread=0;updateUnread();chatStatus();renderChat(true);error.textContent='';
 if(!isPhone)entry.focus();
}
function hideChat(){if(!chatShown)return;entry.blur();overlay.hidden=true;chatShown=false;open=chatPreviousOpen;keys.l=keys.r=keys.u=keys.d=0}
function receiveChat(m){
 history.push(m);if(history.length>100)history.shift();
 if(m.k===chatMap(here().k))bubbles.set(m.id,{text:m.text,k:m.k,until:Date.now()+6500});
 if(m.id===myId){clearTimeout(chatTimer);entry.value='';chatWaiting=false;error.textContent='';chatStatus()}
 if(chatShown)renderChat(m.id===myId);else if(m.id!==myId){unread++;updateUnread()}
}
function namePlate(name,a,b,self){
 g.save();g.font="800 12px 'Alegreya Sans',sans-serif";const w=Math.min(160,Math.max(42,g.measureText(name).width+18));box(a-w/2,b-16,w,20,8,self?'#53261ee8':'#2f5349e5');T(String(name).slice(0,16),a,b-2,12,'#fff4d6');g.restore();
}
function speech(id,a,b){
 const msg=bubbles.get(id);if(!msg)return;
 if(msg.until<Date.now()){bubbles.delete(id);return}if(msg.k!==chatMap(here().k))return;
 const line=[...msg.text],max=27,lines=[line.slice(0,max).join('')];if(line.length>max)lines.push(line.slice(max,max*2).join('')+(line.length>max*2?'…':''));
 g.save();g.font="800 13px 'Alegreya Sans',sans-serif";const w=Math.max(65,...lines.map(l=>g.measureText(l).width+22)),h=lines.length*18+12,y=b-h-6;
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
overlay.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();hideChat()}});
overlay.addEventListener('keyup',e=>e.stopPropagation());
addEventListener('keydown',e=>{
 if(chatShown&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();hideChat()}
 else if(!chatShown&&!e.repeat&&e.key==='Enter'&&(!open||CAFE.seated())&&login.style.display==='none'&&!['INPUT','SELECT','BUTTON','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();e.stopImmediatePropagation();showChat()}
},true);
setInterval(()=>{if(chatShown)chatStatus();for(const [id,b] of bubbles)if(b.until<Date.now())bubbles.delete(id)},1000);

// Kết nối sau khi đã chọn nhân vật
// Lần đầu tạo kết nối thoại, trình duyệt có thể đứng vài giây; làm sẵn ngay lúc vào chơi để không khựng giữa đường
let daMoThoai=false;
function khoiDongThoai(){if(daMoThoai)return;daMoThoai=true;setTimeout(()=>{try{new RTCPeerConnection().close()}catch(e){}},150)}
const wait=setInterval(()=>{if(login.style.display=='none'){clearInterval(wait);connect()}},300);
})();
