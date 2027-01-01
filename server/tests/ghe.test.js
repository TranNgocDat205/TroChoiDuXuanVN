const assert=require('node:assert/strict'),{test}=require('node:test');
const G=require('../../web/js/tro-choi/luat-ghe'),B=require('../../web/js/canh/bo-cuc'),D=require('../../web/js/canh/vung-data');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
test('đường đua ghe cùng hạt giống, luôn còn lối lách, mọi ghe máy về đích',()=>{
 for(const mode of Object.keys(G.LEVELS))for(let s=1;s<=35;s++){
  const c=G.course(s,mode);assert.deepEqual(c,G.course(s,mode));
  const rows=new Map();for(const o of c.objects){assert(o.z<c.m.length);rows.set(o.z,[...(rows.get(o.z)||[]),o])}
  for(const row of rows.values()){let free=0;for(let y=-.9;y<=.9;y+=.1)if(row.every(o=>G.TYPES[o.kind].boost||Math.abs(y-o.lane)>G.TYPES[o.kind].r+.105))free++;assert(free>=5)}
  const g=G.create(s,mode,[{id:9,name:'Bạn',slot:2}],true);while(!g.done)G.tick(g);assert(g.r.every(r=>r.finish!==null));assert.equal(G.ranking(g).length,6);assert(g.t<=c.m.limit+.05)
 }
});
test('điều khiển: phanh, lái, tăng tốc hữu hạn, va chướng ngại và nhặt phao',()=>{
 const one=()=>G.create(99,'de',[{id:1,name:'A',slot:2}],false);
 const g=one(),a=g.r[0];a.control=G.control({steer:1,boost:true});G.tick(g);assert(a.lane>-.16);assert.equal(a.boosts,0);assert(a.boost>0);
 for(let i=0;i<50;i++)G.tick(g);assert.equal(a.boosts,0);assert(a.lane<=.94);a.control=G.control({brake:true});for(let i=0;i<30;i++)G.tick(g);assert(a.speed<G.LEVELS.de.speed*.6);
 const h=one(),r=h.r[0];h.course.objects=[{z:1,lane:r.lane,id:0,kind:'da'},{z:90,lane:r.lane,id:1,kind:'vo'}];r.speed=100;G.tick(h);assert(r.slow>0);assert.equal(r.hit,0);while(r.z<100)G.tick(h);assert.equal(r.boosts,2);assert.equal(r.hit,1);
 assert.deepEqual(G.control({steer:9e9,boost:'true',speed:9e9}),{steer:0,brake:false,boost:false})
});
test('xếp hạng, thưởng và giới hạn thời gian nếu không về đích',()=>{
 const g=G.create(2,'de',[{id:1,name:'A',slot:0},{id:2,name:'B',slot:1},{id:3,name:'C',slot:2}],false);
 g.r[0].finish=2;g.r[1].finish=3;g.r[2].control=G.control({brake:true});while(!g.done)G.tick(g);
 assert.equal(G.ranking(g)[0].id,1);assert.equal(G.reward(g,1),8000);assert.equal(G.reward(g,2),4000);assert(g.r[2].dnf);assert.equal(G.reward(g,3),0)
});
test('bến đua ghe Huế có thể đi tới; điểm rời Hội xuân nằm trên đường chính',()=>{
 const blocked=(id,x,y)=>B.moi(B.khu[id]).some(w=>B.chan(w,x,y))||B.trongHo(B.khu[id],x,y);
 const [x,y]=G.ENTRANCE;assert(G.near({k:'hue',x,y}));assert(!G.near({k:'city',x,y}));assert(!blocked('hue',x,y));
 // Đi thẳng từ trục giữa thành phố đến bến ghe và từ điểm xuất hiện về phố.
 for(let a=800;a<=x;a+=4)assert(!blocked('hue',a, y),'lối bến ghe '+a);
 assert.equal(D.festivalReturn[1],740);
 for(let a=35;a<=800;a+=4)assert(!blocked('city',a,D.festivalReturn[1]),'lối Hội xuân '+a)
});
test('phòng online: xác thực điểm vào, sẵn sàng, chỉ máy chủ tính kết quả, chống nhận thưởng lặp',async t=>{
 let now=100000;const pos={k:'hue',x:G.ENTRANCE[0],y:G.ENTRANCE[1]},a={id:1,name:'A',pos},b={id:2,name:'B',pos},c={id:3,name:'C',pos:{...pos,k:'city'}};
 const clients=new Map([[1,a],[2,b],[3,c]]),messages=[],awards=[];
 const room=require('../ghe')({clients,send:(c,m)=>{if(c)messages.push([c.id,m])},ban:()=>false,award:(id,amount,match)=>{awards.push({id,amount,match});return{amount,balance:50000+amount}},clock:()=>now,countdown:200});t.after(()=>room.dispose());
 const recv=(p,t,extra={})=>room.receive(p,{t,...extra}),get=(p,t)=>messages.findLast(([id,m])=>id===p.id&&m.t===t)?.[1];
 recv(c,'ghe_create',{mode:'de'});assert.match(get(c,'ghe_err').msg,/Huế/);
 recv(a,'ghe_create',{mode:'de'});const code=get(a,'ghe_room').code;recv(b,'ghe_list');assert.equal(get(b,'ghe_list').rooms[0].code,code);
 recv(b,'ghe_join',{code});recv(a,'ghe_bots',{bots:false});recv(b,'ghe_begin');assert(!get(b,'ghe_start'));recv(a,'ghe_begin');assert.match(get(a,'ghe_err').msg,/sẵn sàng/);
 recv(b,'ghe_ready',{ready:true});recv(a,'ghe_begin');const m=get(a,'ghe_start');assert.equal(m.seed,get(b,'ghe_start').seed);assert.equal(m.r.length,2);
 recv(a,'ghe_result',{match:m.match,reward:1e9});recv(a,'ghe_input',{match:m.match,steer:99,z:1e9,reward:1e9});assert.equal(awards.length,0);
 now+=1200;await sleep(90);const s=get(a,'ghe_state');assert(s.r.every(r=>r.z<300));assert(s.r.every(r=>Math.abs(r.lane)<=.94));
 now+=80000;await sleep(90);const r=get(a,'ghe_result');assert(r);assert.deepEqual(r.rows,get(b,'ghe_result').rows);assert.equal(awards.length,2);assert.equal(awards.reduce((n,e)=>n+e.amount,0),12000);
 recv(a,'ghe_result',{match:m.match});await sleep(80);assert.equal(awards.length,2);recv(a,'ghe_leave');recv(b,'ghe_leave');assert(!room.busy(1));assert(!room.busy(2))
});
