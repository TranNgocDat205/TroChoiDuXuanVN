// Phòng đua ghe: máy chủ tự mô phỏng mỗi bước; client chỉ gửi nút bấm.
const G=require('../web/js/tro-choi/luat-ghe'),crypto=require('node:crypto');
module.exports=({clients,send,ban,award,clock=Date.now,countdown=3000})=>{
 const rooms=new Map();let serial=0;
 const of=id=>[...rooms.values()].find(p=>p.members.has(id));
 const err=(c,msg)=>send(c,{t:'ghe_err',msg});
 const state=p=>({t:'ghe_room',code:p.code,host:p.host,mode:p.mode,bots:p.bots,solo:p.solo,phase:p.phase,
  members:[...p.members].map(([id,n])=>({id,name:n.name,slot:n.slot,ready:n.ready}))});
 const all=(p,m)=>{for(const id of p.members.keys())send(clients.get(id),m)};
 function lobby(p){for(const id of p.members.keys())send(clients.get(id),{...state(p),you:id})}
 const list=()=>[...rooms.values()].filter(p=>p.phase==='lobby'&&!p.solo&&p.members.size<G.MAX).slice(0,30).map(p=>({code:p.code,name:p.members.get(p.host)?.name,mode:p.mode,size:p.members.size,bots:p.bots}));
 function remove(p){clearInterval(p.timer);rooms.delete(p.code)}
 function finish(p){
  if(p.phase!=='race')return;clearInterval(p.timer);p.phase='result';
  const rows=G.ranking(p.game).map((r,i)=>({id:r.id,name:r.name,slot:r.slot,bot:r.bot,rank:i+1,time:r.finish,dnf:r.dnf,progress:Math.round(100*r.z/p.game.course.m.length)}));
  // Thưởng chỉ tại máy chủ, đúng một lần; không nhận tiền hoặc kết quả từ client.
  for(const [id,n] of p.members){const amount=G.reward(p.game,id),r=award(id,amount,p.match);
   send(clients.get(id),{t:'ghe_result',code:p.code,match:p.match,you:id,rows,reward:r.amount,balance:r.balance,reduced:!!r.reduced,mode:p.mode})}
  p.timer=setTimeout(()=>remove(p),180000);p.timer.unref?.();
 }
 function pulse(p){
  if(p.phase!=='race')return;const now=clock(),elapsed=(now-p.start)/1000;
  // Countdown uses the server clock, gameplay runs on fixed steps, cannot be accelerated by packets.
  const target=Math.max(0,Math.min(Math.floor(elapsed/G.STEP),Math.ceil(p.game.course.m.limit/G.STEP)));
  while(p.game.ticks<target&&!p.game.done){
   for(const r of p.game.r)if(!r.bot&&r.finish===null&&!r.dnf){const n=p.members.get(r.id);if(!n)r.dnf=true;else if(now-n.inputAt>1500)r.control=G.control(null)}
   G.tick(p.game)
  }
  if(p.game.done)return finish(p);
  if(now-p.sent>=90){p.sent=now;all(p,{...G.snapshot(p.game),t:'ghe_state',elapsed:p.game.t,code:p.code,match:p.match,count:Math.max(0,p.start-now)})}
 }
 function start(p){
  if(p.phase!=='lobby')return;
  p.phase='race';p.match=crypto.randomUUID();p.seed=crypto.randomInt(0,2**31-1);p.start=clock()+countdown;p.sent=0;
  p.game=G.create(p.seed,p.mode,[...p.members].map(([id,n])=>({id,name:n.name,slot:n.slot})),p.bots);
  for(const [id,n] of p.members){n.inputAt=0;send(clients.get(id),{...G.snapshot(p.game),t:'ghe_start',elapsed:0,code:p.code,match:p.match,seed:p.seed,mode:p.mode,count:countdown,you:id})}
  p.timer=setInterval(()=>pulse(p),50);p.timer.unref?.();
 }
 function add(p,c){const used=new Set([...p.members.values()].map(n=>n.slot));let slot=0;while(used.has(slot))slot++;p.members.set(c.id,{name:c.name,slot,ready:c.id===p.host,inputAt:0});lobby(p)}
 function leave(id){
  const p=of(id);if(!p)return;
  if(p.phase==='race'){const r=p.game.r.find(r=>r.id===id);if(r&&r.finish===null)r.dnf=true}
  p.members.delete(id);
  if(!p.members.size)return remove(p);
  if(p.host===id){p.host=p.members.keys().next().value;p.members.get(p.host).ready=true}
  if(p.phase==='lobby')lobby(p);else if(p.phase==='race')pulse(p)
 }
 function receive(c,m){
  const p=of(c.id),now=clock();
  if(m.t==='ghe_leave')return leave(c.id);
  if(m.t==='ghe_list'){if(!G.near(c.pos))return err(c,'Đến quầy đua ghe ở Huế trước.');return send(c,{t:'ghe_list',rooms:list()})}
  if(m.t==='ghe_create'||m.t==='ghe_solo'||m.t==='ghe_join'){
   if(!G.near(c.pos))return err(c,'Hãy đứng tại quầy Đua ghe đầm phá ở Huế.');
   if(ban(c.id))return err(c,'Rời phòng trò chơi hoặc bàn cafe khác trước.');
   if(p)return err(c,'Bạn đang ở trong một phòng đua. Hãy rời phòng trước.');
   if(m.t==='ghe_join'){
    const room=rooms.get(String(m.code));if(!room||room.solo||room.phase!=='lobby'||room.members.size>=G.MAX)return err(c,'Phòng đã đầy hoặc không còn chờ.');
    return add(room,c)
   }
   if(!G.level(m.mode))return err(c,'Mức đua không hợp lệ.');
   if(now-(c.gheCreateAt||0)<700)return err(c,'Vui lòng chờ một chút.');
   c.gheCreateAt=now;
   const room={code:(++serial).toString(36).toUpperCase().padStart(3,'0'),host:c.id,mode:m.mode,bots:true,solo:m.t==='ghe_solo',phase:'lobby',members:new Map()};
   rooms.set(room.code,room);add(room,c);if(room.solo)start(room);return
  }
  if(!p)return;
  if(m.t==='ghe_ready'&&p.phase==='lobby'){const n=p.members.get(c.id);n.ready=c.id===p.host||m.ready===true;return lobby(p)}
  if(m.t==='ghe_bots'&&p.phase==='lobby'&&p.host===c.id){p.bots=m.bots===true;return lobby(p)}
  if(m.t==='ghe_begin'&&p.phase==='lobby'&&p.host===c.id){
   if(!p.bots&&p.members.size<2)return err(c,'Cần ít nhất hai người hoặc bật ghe máy.');
   if([...p.members.values()].some(n=>!n.ready))return err(c,'Chờ tất cả thành viên sẵn sàng.');
   if([...p.members.keys()].some(id=>!G.near(clients.get(id)?.pos)))return err(c,'Tất cả người chơi phải ở quầy đua.');
   return start(p)
  }
  if(m.t==='ghe_invite'&&p.phase==='lobby'){if(now-(c.gheInviteAt||0)<20000)return err(c,'Chờ một chút rồi mới mời tiếp.');c.gheInviteAt=now;
   for(const o of clients.values())if(!p.members.has(o.id))send(o,{t:'ghe_invite',name:c.name,code:p.code});return }
  if(m.t==='ghe_input'&&p.phase==='race'&&m.match===p.match){
   const n=p.members.get(c.id);if(now-n.inputAt<25)return;n.inputAt=now;
   const racer=p.game.r.find(r=>r.id===c.id);if(racer&&!racer.dnf&&racer.finish===null)racer.control=G.control(m)
  }
 }
 return{receive,leave,busy:id=>!!of(id),dispose:()=>{for(const p of rooms.values())remove(p)}}
};
