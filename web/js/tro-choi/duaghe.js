// Đua ghe đầm phá ở Huế — cảnh chơi liền trong trang, điều khiển ghe chèo trên đầm phá.
// Dùng điểm vào từ LUAT_GHE, luật mô phỏng chung với server/ghe.js.
globalThis.DUA_GHE=(()=>{
const L=LUAT_GHE,root=document.createElement('section'),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
root.id='ghe-game';root.hidden=true;root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Đua ghe đầm phá');
const make=(tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e};
const button=(txt,fn,primary=false)=>{const b=make('button',primary?'ghe-primary':'ghe-secondary',txt);b.type='button';b.onclick=fn;return b};
const panel=make('div','ghe-panel'),hud9=make('div','ghe-hud'),stats=make('div','ghe-stats'),position=make('strong','','1 / 6'),time=make('strong','','0:00.0'),boost=make('strong','','1'),velocity=make('strong','','0%'),progress=document.createElement('progress'),count=make('div','ghe-count'),status=make('div','ghe-status');
const group=(label,value)=>{const e=make('div','ghe-stat');e.append(make('small','',label),value);return e};
stats.append(group('Hạng',position),group('Thời gian',time),group('Tăng tốc',boost),group('Tốc độ',velocity));
const bar=make('div','ghe-progress');bar.append(make('small','','Tiến độ đường đua'),progress);progress.max=1;progress.value=0;
const leave=button('Rời sân',requestLeave),touch=make('div','ghe-controls'),touchLeft=make('div','ghe-steer'),touchRight=make('div','ghe-actions');
const u=button('Lên',()=>{}),d=button('Xuống',()=>{}),br=button('Phanh',()=>{}),bs=button('Tăng tốc',()=>{},true);
touchLeft.append(u,d);touchRight.append(br,bs);touch.append(touchLeft,touchRight);
hud9.append(stats,bar,leave);root.append(canvas,hud9,count,status,touch,panel);document.body.append(root);
let phase='',mode='de',online=false,room9=null,match='',you=0,track=null,sim=null,view=null,lastView=null,receiveAt=0,begin=0,clockTime=0,raf=0,lastFrame=0,accum=0,sendAt=0,cam=0,notice='',pending=false,pendingTimer=0,localResult=false,feedback='',feedbackUntil=0,hitKey='',boostKey='',drawW=1100,drawH=640,k=1;
const held=new Set(),fingers={u:false,d:false,brake:false,boost:false},poses=new Map();
const moneyText=n=>Number(n||0).toLocaleString('vi-VN')+'đ',fmt=t=>Math.floor(Math.max(0,t)/60)+':'+(Math.max(0,t)%60).toFixed(1).padStart(4,'0'),ready=()=>!!globalThis.NET?.ready(),send=m=>globalThis.NET?.send(m);
const active=()=>!root.hidden;
const clearInput=()=>{held.clear();Object.keys(fingers).forEach(k=>fingers[k]=false);for(const b of [u,d,br,bs])b.classList.remove('pressed')};
function controls(){return{steer:(held.has('down')||fingers.d?1:0)-(held.has('up')||fingers.u?1:0),brake:held.has('brake')||fingers.brake,boost:held.has('boost')||fingers.boost}}
function setPhase(s){phase=s;const playing=s==='race';hud9.hidden=!playing;touch.hidden=!playing;count.hidden=!playing;status.hidden=!playing;panel.hidden=playing;root.classList.toggle('ghe-running',playing)}
function header(title,desc){const a=make('div','ghe-heading');a.append(make('span','ghe-kicker','HUẾ · SÂN ĐUA ĐẦM PHÁ'),make('h2','',title),make('p','',desc));return a}
const actions=(...a)=>{const e=make('div','ghe-buttons');e.append(...a);return e};
function message(msg){const e=make('p','ghe-notice',msg);e.hidden=!msg;return e}
function waitForServer(msg,request){if(pending)return;pending=true;clearTimeout(pendingTimer);panel.querySelectorAll('button').forEach(b=>b.disabled=true);notice=msg;statusText(msg);request();pendingTimer=setTimeout(()=>{if(!pending)return;pending=false;online=false;room9=null;send({t:'ghe_leave'});menu('Chưa nhận phản hồi. Kiểm tra kết nối rồi thử lại.')},5500)}
function clearPending(){pending=false;clearTimeout(pendingTimer)}
function mo(){if(open||next||place!=='hue'||!L.near({k:place,x,y:Y}))return;
 open=true;keys.l=keys.r=keys.u=keys.d=0;v=vy=0;root.hidden=false;ANHDUNG.tai('chung');lastFrame=0;cam=0;poses.clear();clearInput();track=L.course(2027,mode);view=null;localResult=false;menu();if(!raf)raf=requestAnimationFrame(loop)}
function close9(){if(online||room9||pending)send({t:'ghe_leave'});clearPending();clearInput();online=false;room9=null;match='';sim=null;view=null;root.hidden=true;phase='';open=false;keys.l=keys.r=keys.u=keys.d=0;v=vy=0;document.activeElement?.blur()}
function requestLeave(){
 if(phase!=='race')return close9();
 askLeave('Rời sân lúc này sẽ bỏ lượt đua và không nhận lì xì. Những người khác vẫn được chạy tiếp.',close9)
}
function menu(msg=''){
 setPhase('menu');online=false;sim=null;room9=null;match='';notice=msg;localResult=false;track=L.course(2027,mode);view=null;poses.clear();
 const choices=make('div','ghe-levels');
 for(const [key,m] of Object.entries(L.LEVELS)){
  const b=button('',()=>{mode=key;menu()},key===mode);b.className='ghe-level'+(key===mode?' selected':'');b.setAttribute('aria-pressed',String(key===mode));b.append(make('b','',m.label),make('span','',key==='de'?'Tuyến nước ngắn, ít vật cản':'Đường dài, bèo và dòng xiết dày hơn'),make('small','',`Hạng nhất +${moneyText(m.reward[0])}`));choices.append(b)
 }
 const how=make('div','ghe-how');how.append(make('div','','Ghe tự chèo về đích. Dùng W/S hoặc ↑/↓ để đổi làn.'),make('div','','Bấm Space tăng tốc. Nhận phao tiếp sức vàng để nạp thêm, giữ A/← để phanh.'),make('div','','Về đích và chờ tất cả ghe hoàn thành. Không cược tiền.'));
 const card=header('Đua ghe đầm phá','Thi tài trên mặt nước mùa xuân, né bèo, đá và vùng nước xoáy.');
 panel.replaceChildren(card,choices,how,message(msg),actions(button('Đua với máy',solo,true),button('Đua online',listRooms),button('Về Huế',close9)));
}
function syncPosition(){send({t:'pos',k:'hue',x,y:Y,d:dir,f:face,w:0,look:gear.equip,task:hold})}
function solo(){
 if(ready()){syncPosition();online=true;waitForServer('Đang chuẩn bị sân đua…',()=>send({t:'ghe_solo',mode}));return}
 if(location.protocol.startsWith('http'))return menu('Chưa kết nối máy chủ. Hãy đợi đăng nhập online để bắt đầu.');
 const seed=Math.random()*2**31|0;you=0;sim=L.create(seed,mode,[{id:you,name:pname||'Bạn',slot:2}],true);online=false;
 start({seed,mode,you,count:3000,...L.snapshot(sim)})
}
function listRooms(){if(!ready())return menu('Cần chạy qua máy chủ và đăng nhập để đua với người chơi.');setPhase('list');online=true;syncPosition();panel.replaceChildren(header('Phòng đua online','Chọn phòng đang chờ hoặc tạo sân riêng.'),message('Đang tìm phòng…'),actions(button('Quay lại',()=>menu())));send({t:'ghe_list'})}
function renderList(rooms,msg=''){
 if(phase!=='list')return;const list=make('div','ghe-list');
 if(!rooms.length)list.append(make('p','ghe-empty','Chưa có phòng nào đang chờ.'));
 for(const r of rooms){const row=make('div','ghe-line');row.append(make('div','',`${r.name} · ${L.LEVELS[r.mode]?.label||r.mode} · ${r.size}/6`),button('Vào',()=>{waitForServer('Đang vào phòng…',()=>send({t:'ghe_join',code:r.code}))},true));list.append(row)}
 panel.replaceChildren(header('Phòng đua online','Tạo phòng, mời bạn bè hoặc tham gia phòng đang mở.'),list,message(msg),actions(button('Tạo phòng '+L.LEVELS[mode].label,()=>waitForServer('Đang tạo phòng…',()=>send({t:'ghe_create',mode})),true),button('Làm mới',listRooms),button('Quay lại',()=>{online=false;menu()})))
}
function lobby(msg=''){
 if(!room9||room9.solo)return;setPhase('lobby');const r=room9,host=r.you===r.host,me=r.members.find(n=>n.id===r.you),list=make('div','ghe-list');
 for(const n of r.members){const row=make('div','ghe-line');const color=make('i','ghe-color');color.style.background=L.COLORS[n.slot];row.append(color,make('div','',n.name+(n.id===r.you?' (bạn)':'')+(n.id===r.host?' · chủ phòng':'')),make('small','',n.ready?'Sẵn sàng':'Đang chuẩn bị'));list.append(row)}
 if(r.bots)for(let i=r.members.length;i<L.MAX;i++){const row=make('div','ghe-line ghe-muted');row.append(make('span','','Đối thủ máy'),make('small','','Sẽ vào sân'));list.append(row)}
 const buttons=[];
 if(host){const b=button(r.bots?'Có đối thủ máy — đủ 6 ghe':'Chỉ người chơi',()=>send({t:'ghe_bots',bots:!r.bots}));buttons.push(b);const go=button('Xuất phát',()=>send({t:'ghe_begin'}),true);go.disabled=r.members.some(n=>!n.ready)||(!r.bots&&r.members.length<2);buttons.push(go)}
 else buttons.push(button(me?.ready?'Hủy sẵn sàng':'Sẵn sàng',()=>send({t:'ghe_ready',ready:!me?.ready}),true));
 buttons.push(button('Mời bạn',()=>{send({t:'ghe_invite'});statusText('Đã gửi lời mời cho người chơi online.')}),button('Rời phòng',()=>{send({t:'ghe_leave'});room9=null;online=false;menu()}));
 panel.replaceChildren(header('Phòng '+r.code,L.LEVELS[r.mode].label+' · Chờ người chơi sẵn sàng'),list,message(msg),actions(...buttons));
}
function statusText(txt){const e=panel.querySelector('.ghe-notice');if(e){e.hidden=false;e.textContent=txt}}
function start(m){
 clearPending();mode=m.mode;you=m.you;match=m.match||'';track=L.course(m.seed,m.mode);view={t:0,r:m.r,done:false};lastView=null;receiveAt=performance.now();begin=receiveAt+m.count;clockTime=0;accum=0;sendAt=0;cam=0;poses.clear();feedback='';feedbackUntil=0;hitKey='';boostKey='';localResult=false;clearInput();setPhase('race');count.hidden=false;count.textContent='3';progress.value=0;document.activeElement?.blur()
}
function receive(m){
 if(m.t==='ghe_invite')return window.duToast?.(m.name+' mời đua ghe ở Huế. Đến quầy Đua ghe đầm phá để vào phòng '+m.code+'.','',6500);
 if(!active()){if(m.t==='ghe_room'&&m.phase==='lobby')send({t:'ghe_leave'});return}
 if(m.t==='ghe_err'){clearPending();if(phase==='race'){status.textContent=m.msg;status.hidden=false;return}if(phase==='lobby'){lobby(m.msg);return}if(phase==='list'){renderList([],m.msg);return}return menu(m.msg)}
 if(m.t==='ghe_list'){clearPending();return renderList(m.rooms)}
 if(m.t==='ghe_room'){clearPending();room9=m;online=true;mode=m.mode;return lobby()}
 if(m.t==='ghe_start'){online=true;sim=null;return start(m)}
 if(m.t==='ghe_state'&&phase==='race'&&m.match===match){lastView=view;view={...m,t:m.elapsed};receiveAt=performance.now();if(m.count>0)begin=receiveAt+m.count;return}
 if(m.t==='ghe_result'&&m.match===match){
  clearInput();const amount=Number(m.reward)||0;let used=[];const key='tet-ghe-rewards:'+String(SAVE_KEY||'');
  try{used=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(used))used=[]}catch{}
  if(amount>0&&!used.includes(m.match)){used.push(m.match);try{localStorage.setItem(key,JSON.stringify(used.slice(-80)))}catch{}money+=amount;hud();save();mungLiXi(amount)}
  return result(m.rows,amount,m.reduced)
 }
}
function mat(){if(!active()||!online)return;clearPending();online=false;room9=null;clearInput();menu('Mất kết nối. Lượt online bị hủy, không tính thưởng.')}
function offlineFinish(){
 if(localResult)return;localResult=true;const rows=L.ranking(sim).map((r,i)=>({id:r.id,name:r.name,slot:r.slot,bot:r.bot,rank:i+1,time:r.finish,dnf:r.dnf,progress:Math.round(100*r.z/track.m.length)}));
 const reward=HOIXUAN.thuong('dua-ghe',L.reward(sim,you),false);result(rows,reward.that,reward.it)
}
function result(rows,reward,reduced){
 setPhase('result');const me=rows.find(n=>n.id===you),list=make('div','ghe-results');
 for(const r of rows){const row=make('div','ghe-result-row'+(r.id===you?' mine':'')),color=make('i','ghe-color');color.style.background=L.COLORS[r.slot];
 row.append(make('b','ghe-rank',String(r.rank).padStart(2,'0')),color,make('span','',r.name+(r.id===you?' (bạn)':'')),make('strong','',r.time!==null?fmt(r.time):'Bỏ cuộc · '+r.progress+'%'));list.append(row)}
 const label=me?.time===null?'Chưa về đích':me?.rank===1?'Về nhất!':'Về hạng '+(me?.rank||'—');
 if(me?.rank===1&&reward)HOIXUAN.keu('tranh',76,.45);
 const award=make('div','ghe-award',reward?'+'+moneyText(reward)+' lì xì':'Không nhận lì xì lượt này');
 panel.replaceChildren(header(label,'Kết quả tổng kết · '+L.LEVELS[mode].label),list,award,message(reduced?'Đã nhận đủ 3 lượt thưởng đầy đủ; lượt này thưởng giảm.':''),
  actions(button('Đua tiếp',()=>{if(online)send({t:'ghe_leave'});online=false;room9=null;menu()},true),button('Về Huế',close9)))
}
const keyName=e=>['ArrowUp','KeyW'].includes(e.code)?'up':['ArrowDown','KeyS'].includes(e.code)?'down':['ArrowLeft','KeyA'].includes(e.code)?'brake':e.code==='Space'||e.code==='KeyE'?'boost':'';
addEventListener('keydown',e=>{if(!active()||ask.style.display==='flex'||e.key==='Tab')return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();return requestLeave()}if(phase!=='race')return;if(e.ctrlKey||e.altKey||e.metaKey)return;e.preventDefault();e.stopImmediatePropagation();const q=keyName(e);if(q)held.add(q)},true);
addEventListener('keyup',e=>{const q=keyName(e);if(q)held.delete(q);if(active()&&phase==='race'&&q)e.stopImmediatePropagation()},true);
addEventListener('blur',clearInput);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInput()});
for(const [b,n] of [[u,'u'],[d,'d'],[br,'brake'],[bs,'boost']]){b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}fingers[n]=true;b.classList.add('pressed')};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{fingers[n]=false;b.classList.remove('pressed')};b.oncontextmenu=e=>e.preventDefault()}
function loop(t){
 if(!active()){raf=0;return}raf=requestAnimationFrame(loop);const dt=Math.min(.12,Math.max(0,(t-(lastFrame||t))/1000));lastFrame=t;
 if(phase==='race'){
  if(online){if(t-sendAt>90){sendAt=t;send({t:'ghe_input',match,...controls()})}clockTime=view?.t||0}
  else if(t>=begin&&sim&&!sim.done&&ask.style.display!=='flex'){accum+=dt;while(accum>=L.STEP&&!sim.done){const mine=sim.r.find(r=>r.id===you);mine.control=L.control(controls());L.tick(sim);accum-=L.STEP}view=L.snapshot(sim);clockTime=sim.t;if(sim.done){offlineFinish();render(t,dt);return}}
  if(t<begin){count.hidden=false;count.textContent=Math.max(1,Math.ceil((begin-t)/1000))}
  else if(clockTime<.6){count.hidden=false;count.textContent='Xuất phát!'}else count.hidden=true;
  const me=view?.r.find(r=>r.id===you);
  if(me){const rank=view.r.findIndex(r=>r.id===you)+1;position.textContent=rank+' / '+view.r.length;time.textContent=fmt(me.finish??clockTime);boost.textContent=String(me.boosts);velocity.textContent=Math.round(me.speed/track.m.speed*100)+'%';progress.value=L.clamp(me.z/track.m.length,0,1);
   bs.textContent='Tăng tốc ×'+me.boosts;bs.disabled=me.boosts<=0||me.finish!==null;
   const hk=me.hit+'|'+me.hitAt;if(me.hit>=0&&hk!==hitKey){hitKey=hk;const o=track.objects[me.hit];if(o){feedback=L.TYPES[o.kind].label+(o.kind==='vo'?' · +1 tăng tốc':' · giảm tốc');feedbackUntil=t+1500;HOIXUAN.keu(o.kind==='vo'?'xu':'cai',o.kind==='vo'?84:0,.3)}}
   const bk=String(me.boostAt);if(me.boostAt>=0&&bk!==boostKey){boostKey=bk;feedback='Bứt tốc!';feedbackUntil=t+1150;HOIXUAN.keu('tranh',76,.3)}
   status.textContent=me.finish!==null?'Đã về đích · chờ các ghe còn lại':t<feedbackUntil?feedback:'';status.hidden=!status.textContent
  }
 }
 render(t,dt)
}

// Cảnh sông nước cuộn ngang: nền lát đệm, vật cản có chiều sâu, ghe gỗ và mái chèo chuyển động.
const waterY=324,half=138,tileW=768,pi=Math.PI;
const ellipse=(c,x,y,rx,ry,color,angle=0)=>{c.beginPath();c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),angle,0,pi*2);c.fillStyle=color;c.fill()};
const line=(c,pts,color,width=1)=>{c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke()};
const rr=(c,x,y,w,h,r,color,stroke)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke()}};
const label=(c,s,x,y,size,col,weight=700)=>{c.fillStyle=col;c.font=weight+' '+size+'px "Alegreya Sans",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)};
function paintBoat(c,x,y,scale,color,t,style={}){
 c.save();c.translate(x,y+Math.sin(t/230+x/80)*1.35);c.scale(scale,scale);
 const a=style.still?0:t/145,stroke=Math.sin(a),forward=style.speed??1;
 // Vệt nước phía sau đuôi; hai mái chèo đi cùng nhịp, không vượt quá mạn.
 if(!style.still){const n=style.boost?5:3;for(let i=0;i<n;i++){const o=(t/48+i*16)%66;c.globalAlpha=(1-o/72)*.66;ellipse(c,-48-o*1.1,(-1)**i*(8+o*.23),6+o*.20,1.8,'#d8f5e8');}c.globalAlpha=1}
 ellipse(c,1,15,57,9,'#173c3a48');ellipse(c,-2,5,46,17,'#163b3a55');
 const blade=(side)=>{const sy=side*13,ex=-6+stroke*19,ey=side*(32+4*Math.cos(a));line(c,[[3,sy],[ex,ey]],'#694128',3.5);ellipse(c,ex-1,ey+side*5,5.4,12,'#d4a35d',stroke*.65);if(!style.still&&forward>.15)ellipse(c,ex-7,ey+side*8,10+6*Math.abs(stroke),3,'#e7ffef99',stroke*.35)};
 blade(-1);
 // Dáng thuyền gỗ dài, mũi và lái nhọn; mạn sơn màu đội.
 c.beginPath();c.moveTo(-55,0);c.bezierCurveTo(-38,-22,20,-23,57,-2);c.quadraticCurveTo(63,0,55,7);c.bezierCurveTo(22,26,-37,23,-55,0);c.closePath();
 let sh=c.createLinearGradient(0,-20,0,22);sh.addColorStop(0,'#794329');sh.addColorStop(.48,'#472719');sh.addColorStop(1,'#2c2019');c.fillStyle=sh;c.fill();c.lineWidth=2;c.strokeStyle='#673d27';c.stroke();
 c.beginPath();c.moveTo(-51,-2);c.bezierCurveTo(-27,-19,25,-19,52,-3);c.bezierCurveTo(27,15,-29,16,-51,-2);c.closePath();c.fillStyle='#ac7949';c.fill();c.strokeStyle='#e8bf80';c.lineWidth=1.7;c.stroke();
 for(const yy of [-7,0,7])line(c,[[-38,yy],[38,yy]],'#79503377',1.3);
 c.beginPath();c.moveTo(-51,0);c.bezierCurveTo(-31,18,24,20,55,3);c.lineTo(50,9);c.bezierCurveTo(14,28,-37,24,-51,0);c.fillStyle=color;c.fill();c.lineWidth=1.5;c.strokeStyle='#633b2a';c.stroke();
 line(c,[[-43,4],[-29,12],[18,13],[39,8],[51,2]],'#ffe6a1',1.4);
 for(let i=-1;i<=1;i++){const px=i*21;rr(c,px-3,-12,6,24,2,'#d4a86e','#714c32');ellipse(c,px+1,3,8,5,'#56362185');}
 // Người chèo: áo đồng đội, khăn/nón, nhìn về mũi ghe.
 for(let i=0;i<2;i++){const px=-18+i*25,dy=Math.sin(a+i*.8)*1.6;ellipse(c,px,0,9,10,'#432c2966');ellipse(c,px-1,dy-1,8.7,8,color);line(c,[[px-3,dy+2],[px+5,dy+9],[px+9+stroke*5,dy+13]],'#eec19a',3.7);
 ellipse(c,px+1,dy-7,6.5,7,'#efba91');ellipse(c,px,dy-10,8,6,'#d0a154');ellipse(c,px-1,dy-11,7,4.7,'#f9d68d');line(c,[[px-6,dy-11],[px+5,dy-11]],'#b67d39',.8)}
 blade(1);
 if(style.mine){line(c,[[37,-7],[37,-30]],'#543929',2);c.beginPath();c.moveTo(38,-31);c.lineTo(51,-27);c.lineTo(38,-22);c.closePath();c.fillStyle='#f8d96d';c.fill()}
 c.restore()
}
let waterTile;
function makeTile(){
 const c=document.createElement('canvas');c.width=tileW;c.height=drawH;const h=c.getContext('2d'),random=L.random(9341);
 // Bờ xa có cỏ, bậc đất và hàng cọc; nước sâu ở giữa, vùng nông sát bờ.
 const grad=h.createLinearGradient(0,0,0,drawH);[[0,'#8da96f'],[.15,'#a4c080'],[.22,'#d9bd83'],[.265,'#61aea5'],[.43,'#32948f'],[.66,'#318c87'],[.77,'#6ab5a9'],[.82,'#e6c99a'],[.91,'#c8bc89'],[1,'#8ba468']].forEach(([x,c])=>grad.addColorStop(x,c));h.fillStyle=grad;h.fillRect(0,0,tileW,drawH);
 for(let i=0;i<2600;i++){const x=random()*tileW,y=random()*drawH;if(y>170&&y<520){h.globalAlpha=.09+random()*.1;ellipse(h,x,y,3+random()*12,.6+random()*1.4,random()<.5?'#cef3d7':'#236d6b')}else{h.globalAlpha=.13;ellipse(h,x,y,2+random()*4,1+random()*2,random()<.5?'#f8e1b0':'#475f36')}}
 h.globalAlpha=1;
 for(let i=0;i<52;i++){const x=i*15,y=161+Math.sin(x/24)*4;ellipse(h,x,y,10,3,'#e6e8c0a0');ellipse(h,x,504+Math.sin(x/20)*3,12,3,'#edecd4b0')}
 for(const y of [185,463])for(let x=0;x<tileW;x+=36)line(h,[[x,y],[x+19,y]],'#d6f1da62',1.1);
 for(let i=0;i<16;i++){const x=i*48;ellipse(h,x,126,17,4,'#46634a44');rr(h,x-3,100,6,27,2,'#9c7851');ellipse(h,x,101,4,2,'#e4bf80');line(h,[[x,110],[x+24,117],[x+48,110]],'#806844',1.5)}
 for(let i=0;i<14;i++){const x=i*55+7,y=531+random()*32;ellipse(h,x,y,14,5,'#6c89624c');for(let j=0;j<5;j++)line(h,[[x,y],[x+random()*18-9,y-8-random()*13]],'#6a8a56',2)}
 return c
}
const useWorld=(f)=>{const old=g;g=ctx;try{f()}finally{g=old}};
function decor(worldX,t){
 const x=worldX-cam;if(x<-180||x>drawW+180)return;useWorld(()=>{
  if(!ANHDUNG.ve(Math.abs(worldX/384|0)%2?'dao-0':'mai-0',x,142,.65,'chung')){ellipse(ctx,x,137,22,6,'#455d3f66');line(ctx,[[x,139],[x,66]],'#795638',8);for(let i=0;i<9;i++)ellipse(ctx,x+Math.cos(i*2.4)*25,65+Math.sin(i*2.4)*19,19,16,i%2?'#f5ad99':'#ffcf8d')}
  if(!ANHDUNG.ve('den-do',x+114,132,.75,'chung')){line(ctx,[[x+114,132],[x+114,67],[x+132,67]],'#69472e',4);ellipse(ctx,x+132,82,11,14,'#be443c');rr(ctx,x+124,67,16,4,2,'#e8c277')}
  if(Math.abs(worldX/384|0)%2===0){ANHDUNG.ve('ghe-0',x+52,110,.7,'chung');tuong({n:Math.abs(worldX/384|0)%12},x-48,145,.43,t)}
 });
}
function obstacle(o,t){
 const x=o.z-cam,y=waterY+o.lane*half;if(x<-80||x>drawW+80)return;
 ctx.save();ctx.translate(x,y);ellipse(ctx,1,10,25,8,'#17595655');
 if(o.kind==='da'){
  ellipse(ctx,0,8,29,9,'#c0e5d17a');ellipse(ctx,0,1,24,12,'#737f78');ellipse(ctx,-7,-4,17,9,'#a7afa0');ellipse(ctx,-8,-8,10,4,'#d1d6bd');ellipse(ctx,14,2,13,9,'#536965');
 }else if(o.kind==='rong'){
  for(let i=0;i<8;i++){const a=i*2.4,x=Math.cos(a)*17,y=Math.sin(a)*10;ellipse(ctx,x,y,12,7,i%2?'#5e9e58':'#347c51',a);line(ctx,[[x-6,y],[x+6,y]],'#b3d28463',1)}
  ellipse(ctx,1,1,3.5,3.5,'#c6a1e6');
 }else if(o.kind==='song'){
  for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(0,0,26-i*5,15-i*2,(t/800+i*.22)%6.28,0,4.7);ctx.lineWidth=i===0?3:1.6;ctx.strokeStyle=i%2?'#e8fff2a6':'#b3ead5dc';ctx.stroke()}ellipse(ctx,0,0,5,3,'#276c70');
 }else{
  // Phao vàng có dải đỏ, mỗi ghe chỉ lấy được một lần khi đi ngang qua.
  const yy=Math.sin(t/220)*2;ellipse(ctx,0,9,21,5,'#dbefd8aa');ellipse(ctx,0,yy,16,11,'#ad7832');ellipse(ctx,0,yy-3,15,11,'#f6d46b');ellipse(ctx,0,yy-3,8,6,'#3f9893');line(ctx,[[-12,yy-7],[-8,yy-3]],'#b84435',4);line(ctx,[[8,yy+1],[12,yy+4]],'#b84435',4);ellipse(ctx,-6,yy-9,5,2,'#fff0af')
 }
 ctx.restore()
}
function gate(z,txt,t){
 const px=z-cam;if(px<-100||px>drawW+100)return;
 for(let i=0;i<12;i++)rr(ctx,px-5,178+i*24,10,24,0,i%2?'#f8eacd':'#a43b3d');
 for(const y of [175,471]){ellipse(ctx,px,y+6,12,5,'#3f716a');rr(ctx,px-5,y-34,10,36,3,'#b27946','#80502d');ellipse(ctx,px,y-35,7,3,'#eed293')}
 rr(ctx,px-67,127,134,30,6,'#9d3434','#f5cb72');rr(ctx,px-61,132,122,20,3,'#b84b3a','#ce9560');label(ctx,txt,px,142,13,'#fff0bf',800)
}
function render(t,dt){
 const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;const q=Math.min(devicePixelRatio||1,1.75);
 if(canvas.width!==Math.round(w*q)||canvas.height!==Math.round(h*q)){canvas.width=Math.round(w*q);canvas.height=Math.round(h*q)}
 k=h/drawH;drawW=w/k;ctx.setTransform(k*q,0,0,k*q,0,0);if(!waterTile)waterTile=makeTile();
 const mine=view?.r.find(r=>r.id===you);
 if(mine){for(const r of view.r){let p=poses.get(r.id);if(!p){p={z:r.z,lane:r.lane};poses.set(r.id,p)}const target=r.z+(online&&!view.done&&r.finish===null?Math.min(.115,Math.max(0,(t-receiveAt)/1000))*r.speed:0);const smooth=1-Math.exp(-dt*18);p.z+=(target-p.z)*smooth;p.lane+=(r.lane-p.lane)*smooth}
  cam+=((poses.get(you).z-drawW*.32)-cam)*Math.min(1,dt*7)
 }else cam=-drawW*.24;
 cam=L.clamp(cam,-drawW*.32,Math.max(-drawW*.32,track.m.length-drawW*.65));
 const offset=((cam%tileW)+tileW)%tileW;for(let x=-offset;x<drawW;x+=tileW)ctx.drawImage(waterTile,x,0);
 // Ánh nước chuyển động và cọc phao chỉ rìa, không tạo vật cản vô hình.
 for(let i=0;i<18;i++){const x=((i*129-t*.04-cam*.34)%(drawW+100)+(drawW+100))%(drawW+100)-40,y=185+(i*49)%292;line(ctx,[[x,y],[x+9,y-1],[x+23,y]],'#d8f9e05c',1.5)}
 for(let x=Math.floor((cam-100)/384)*384;x<cam+drawW+200;x+=384)decor(x,t);
 gate(0,'XUẤT PHÁT',t);gate(track.m.length,'VỀ ĐÍCH',t);
 for(const o of track.objects)obstacle(o,t);
 const racers=view?.r||Array.from({length:6},(_,i)=>({id:i,name:'',slot:i,z:(i%2)*16,lane:-.8+i*.32,speed:0,boost:0,finish:null,dnf:false}));
 const painted=[];
 for(const r of [...racers].sort((a,b)=>a.lane-b.lane)){
  if(r.dnf)continue;const p=poses.get(r.id)||r,px=p.z-cam,py=waterY+p.lane*half;if(px<-100||px>drawW+100)continue;
  const own=!!view&&r.id===you;paintBoat(ctx,px,py,.79,L.COLORS[r.slot],t+r.slot*80,{mine:own,boost:r.boost>0,speed:r.speed/track.m.speed,still:r.finish!==null});
  if(view)painted.push({r,px,py,own})
 }
 // Nhãn vẽ sau mọi ghe; ưu tiên nhãn của chính mình, tự chọn vị trí nếu hai ghe chạy sát.
 const used=[];
 for(const {r,px,py,own} of painted.sort((a,b)=>Number(b.own)-Number(a.own))){
  const txt=own?r.name+' (Bạn)':r.bot?r.name.replace(/^Ghe /,''):r.name;
  ctx.font='700 12px "Alegreya Sans",system-ui';const ww=Math.max(42,Math.min(140,ctx.measureText(txt).width+12));
  const options=[[px,py-29],[px+52+ww/2,py-4],[px-52-ww/2,py-4],[px,py+29]];
  const where=options.find(([a,b])=>a-ww/2>=3&&a+ww/2<=drawW-3&&b>=165&&b<=485&&!used.some(o=>Math.abs(o.x-a)<(o.w+ww)/2+4&&Math.abs(o.y-b)<22));
  if(!where&&!own)continue;const [a,b]=where||options[0];used.push({x:a,y:b,w:ww});
  rr(ctx,a-ww/2,b-9,ww,18,6,own?'#8c3634':'#173f40ce',own?'#ffda82':null);label(ctx,txt,a,b,11.5,'#fff6dd')
 }
 if(phase==='race'){
  rr(ctx,drawW-200,548,178,32,12,'#225c56cf','#bde1caaa');label(ctx,'ĐẦM PHÁ · '+track.m.label,drawW-111,564,13,'#f7f2d5')
  if(matchMedia('(pointer:fine)').matches&&drawW>660){rr(ctx,19,548,352,32,11,'#225c56cf','#bde1caaa');label(ctx,'W / S: lái   ·   SPACE: bứt tốc   ·   A: phanh',195,564,13,'#fff4d8')}
 }
}
function drawGate(t){
 const [a,b]=L.ENTRANCE;g.save();g.translate(a,b);
 // Bến nhỏ trên bờ, không chặn đường ngang và không vẽ một công trình che nhà.
 ellipse(g,0,12,76,14,'#385d3f35');rr(g,-68,-8,136,27,9,'#d0b687','#ac8b58');
 for(let i=-52;i<=52;i+=13)line(g,[[i,-6],[i,16]],'#99784caa',1.4);
 for(const x of [-58,58]){rr(g,x-4,-72,8,84,3,'#8a5636','#603d2b');ellipse(g,x,-71,5,3,'#e4b678')}
 rr(g,-78,-91,156,34,8,'#88412e','#ebc472');rr(g,-73,-86,146,24,5,'#b44a37','#f2d28d');label(g,'ĐUA GHE ĐẦM PHÁ',0,-74,15,'#fff2c4',800);
 g.restore()
}
function drawDock(t){
 const [a,b]=L.ENTRANCE;g.save();g.translate(a,b);
 // Cầu gỗ xuống nước, buộc ghe dọc mạn. Lối tương tác vẫn ở trên bờ khô.
 ellipse(g,0,72,34,7,'#255a5744');rr(g,-23,24,46,51,4,'#936748','#60472d');
 for(let y=28;y<74;y+=7){rr(g,-21,y,42,6,1,'#c89b68');line(g,[[-19,y+1],[19,y+1]],'#e5bb83',1)}
 for(const x of [-23,23])for(const y of [25,73]){rr(g,x-3,y-6,6,12,2,'#795339');ellipse(g,x,y-6,3.5,2,'#edc38e')}
 paintBoat(g,-61,80,.67,'#b94237',t,{still:true});paintBoat(g,59,99,.64,'#c8a13e',t+280,{still:true});
 line(g,[[-25,71],[-35,80]],'#7d683f',1.5);line(g,[[23,73],[39,93]],'#7d683f',1.5);
 g.restore()
}
const before=frame;frame=t=>{if(active()){last=t;prevT=t;requestAnimationFrame(frame);return}before(t)};
return{mo,receive,mat,drawGate,drawDock,active}
})();
