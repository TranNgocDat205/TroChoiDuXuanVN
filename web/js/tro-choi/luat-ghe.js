// Luật Đua ghe đầm phá: cùng bộ mô phỏng cho chế độ máy và máy chủ.
// z = quãng đường ngang, lane = vị trí dọc theo chiều rộng mặt nước (-1..1).
(function(root,f){const api=f();if(typeof module==='object'&&module.exports)module.exports=api;else root.LUAT_GHE=api})(globalThis,()=>{
 const STEP=.05,MAX=6,COUNTDOWN=3,ENTRANCE=[1260,790],RANGE=84;
 const LEVELS={
  de:{label:'Đầm êm',length:5100,speed:170,limit:58,spacing:[310,420],double:0.12,reward:[8000,4000,2000],bot:[.88,.98]},
  kho:{label:'Triều lên',length:7300,speed:192,limit:76,spacing:[255,345],double:0.38,reward:[15000,8000,4000],bot:[.94,1.015]}
 };
 const TYPES={da:{label:'Vướng đá',r:.14,slow:.40},rong:{label:'Vướng bèo',r:.19,slow:.56},song:{label:'Dòng xiết',r:.20,slow:.72},vo:{label:'Nhận phao tiếp sức',r:.14,boost:true}};
 const COLORS=['#e8553c','#3a9ec4','#efa746','#7a77c2','#40a283','#cf5e97'];
 const BOTS=['Ghe Phú Xuân','Ghe Sông Hương','Ghe Kim Long','Ghe Vỹ Dạ','Ghe Tam Giang'];
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const random=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const level=k=>Object.hasOwn(LEVELS,k)?LEVELS[k]:null;
 const near=p=>p?.k==='hue'&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&Math.hypot(p.x-ENTRANCE[0],p.y-ENTRANCE[1])<=RANGE;
 function course(seed,key){
  const m=level(key);if(!m)throw new Error('Mức đua ghe không hợp lệ');
  const rng=random(seed|0),lanes=[-.76,-.38,0,.38,.76],objects=[];let z=440,row=0;
  const add=(kind,lane)=>objects.push({id:objects.length,kind,z,lane});
  while(z<m.length-300){
   const i=Math.floor(rng()*lanes.length),n=rng(),kind=n<.37?'da':n<.73?'rong':'song';
   if(++row%4===0)add('vo',lanes[i]);
   else{add(kind,lanes[i]);if(rng()<m.double)add('da',lanes[(i+2+Math.floor(rng()*2))%5])}
   z+=m.spacing[0]+Math.round(rng()*(m.spacing[1]-m.spacing[0]));
  }
  return{seed:seed|0,key,m,objects};
 }
 const laneAt=i=>-.80+i*.32;
 const racer=(id,name,slot,bot=false)=>({id,name:String(name).slice(0,24),slot,bot,z:0,lane:laneAt(slot),speed:0,boosts:1,boost:0,cool:0,slow:0,finish:null,dnf:false,iv:0,hit:-1,hitAt:-1,boostAt:-1,spent:[],control:{steer:0,brake:false,boost:false}});
 const control=q=>({steer:q?.steer===-1?-1:q?.steer===1?1:0,brake:q?.brake===true,boost:q?.boost===true});
 function move(r,input,t,c){
  if(r.finish!==null||r.dnf)return;
  const dt=STEP,q=control(input),m=c.m;
  r.cool=Math.max(0,r.cool-dt);r.boost=Math.max(0,r.boost-dt);r.slow=Math.max(0,r.slow-dt);
  if(q.boost&&r.boosts>0&&r.cool<=0){r.boosts--;r.boost=1.55;r.cool=2.10;r.boostAt=t}
  const max=m.speed*(r.bot?r.pace:1),target=max*(q.brake?.42:1)*(r.boost?1.34:1)*(r.slow?.66:1);
  r.speed+=clamp(target-r.speed,-max*2.4*dt,max*.90*dt);
  r.lane=clamp(r.lane+q.steer*1.25*dt*(r.slow?.62:1),-.94,.94);
  const old=r.z; r.z+=r.speed*dt;
  while(r.iv<c.objects.length&&c.objects[r.iv].z<=r.z){
   const o=c.objects[r.iv++],kind=TYPES[o.kind];
   if(o.z<=old||Math.abs(o.lane-r.lane)>kind.r+.105)continue;
   r.hit=o.id;r.hitAt=t;
   if(kind.boost){r.boosts=Math.min(3,r.boosts+1);r.spent.push(o.id)}
   else if(!r.slow){r.speed*=kind.slow;r.slow=o.kind==='song'?.65:1.15;r.boost=0}
  }
  if(r.z>=m.length){r.finish=+(t-(r.z-m.length)/Math.max(1,r.speed)).toFixed(3);r.z=m.length;r.speed=0}
 }
 function botInput(r,t,c){
  const o=c.objects.slice(r.iv,r.iv+3).filter(o=>o.z>r.z&&o.z<r.z+Math.max(170,r.speed*1.6));
  const danger=y=>o.some(p=>!TYPES[p.kind].boost&&Math.abs(p.lane-y)<TYPES[p.kind].r+.18);
  let target=r.target;
  if(danger(target)){let best=Infinity;for(const y of [-.85,-.58,-.29,0,.29,.58,.85])if(!danger(y)&&Math.abs(y-r.lane)<best){best=Math.abs(y-r.lane);target=y}}
  const pickup=o.find(p=>p.kind==='vo'&&!danger(p.lane));if(pickup&&r.boosts<3)target=pickup.lane;
  r.target=target;
  return{steer:Math.abs(target-r.lane)>.055?(target>r.lane?1:-1):0,brake:false,boost:!danger(r.lane)&&t>r.nextBoost&&r.boosts>0&&r.cool<=0};
 }
 function create(seed,key,players,bots=true){
  const c=course(seed,key),rng=random(seed^0x51ef),r=players.map(p=>racer(p.id,p.name,p.slot,false)),taken=new Set(r.map(e=>e.slot));
  if(bots){let i=0;for(let slot=0;slot<MAX;slot++)if(!taken.has(slot)){const e=racer('bot-'+slot,BOTS[i++%BOTS.length],slot,true);e.pace=c.m.bot[0]+rng()*(c.m.bot[1]-c.m.bot[0]);e.target=e.lane;e.nextBoost=2+rng()*3;r.push(e)}}
  return{course:c,t:0,ticks:0,r,done:false};
 }
 function tick(g){
  if(g.done)return;
  g.t=++g.ticks*STEP;
  for(const r of g.r){const q=r.bot?botInput(r,g.t,g.course):r.control;if(r.bot&&q.boost)r.nextBoost=g.t+3.0;move(r,q,g.t,g.course)}
  if(g.t>=g.course.m.limit){g.r.forEach(r=>{if(r.finish===null)r.dnf=true});g.done=true}
  else if(g.r.every(r=>r.finish!==null||r.dnf))g.done=true;
 }
 function ranking(g){return [...g.r].sort((a,b)=>(a.finish??Infinity)-(b.finish??Infinity)||Number(a.dnf)-Number(b.dnf)||b.z-a.z||a.slot-b.slot)}
 const reward=(g,id)=>{const order=ranking(g),i=order.findIndex(r=>r.id===id);return i>=0&&order[i].finish!==null?g.course.m.reward[i]||0:0};
 const snapshot=g=>({t:g.t,done:g.done,r:ranking(g).map(r=>({id:r.id,name:r.name,slot:r.slot,bot:r.bot,z:+r.z.toFixed(2),lane:+r.lane.toFixed(3),speed:+r.speed.toFixed(1),boost:+r.boost.toFixed(2),boosts:r.boosts,slow:+r.slow.toFixed(2),finish:r.finish,dnf:r.dnf,hit:r.hit,hitAt:r.hitAt,boostAt:r.boostAt}))});
 return{STEP,MAX,COUNTDOWN,ENTRANCE,RANGE,LEVELS,TYPES,COLORS,level,near,course,create,control,tick,ranking,reward,snapshot,random,clamp};
});
