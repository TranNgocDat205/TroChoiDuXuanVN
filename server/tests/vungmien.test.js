const assert=require('node:assert/strict'),{test}=require('node:test'),D=require('../../web/js/canh/vung-data.js');
test('4 thành phố độc lập 1600×1300, 13 địa danh và lối vào hợp lệ',()=>{
 assert.deepEqual(Object.keys(D.cities),['city','hue','hoi-an','ha-noi']);
 assert.deepEqual([D.W,D.H],[1600,1300]);assert.equal(Object.keys(D.landmarks).length,13);
 for(const [id,l] of Object.entries(D.landmarks)){assert(D.cities[l.city]);assert(D.validMap(id));assert(l.door[0]>0&&l.door[0]<D.W&&l.door[1]>0&&l.door[1]<D.H);assert(D.nearby({k:id,x:l.target[0],y:l.target[1]},id,l.target));assert(!D.nearby({k:l.city,x:l.target[0],y:l.target[1]},id,l.target))}
 assert(!D.validMap('__proto__'));assert.equal(D.landmarks['ngo-mon'].city,'hue');
});
test('nhiệm vụ không nhận từ xa, không vượt chặng, nhận thưởng đúng một lần',()=>{
 let state={};const q=D.quests['co-do'],[x,y]=D.cities[q.city].host;
 const run=(action,ref,k,x,y)=>{const r=D.advance(state,action,ref,{k,x,y});state=r.state;return r};
 assert(!run('accept','co-do','city',x,y).ok);assert(run('accept','co-do','hue',x,y).ok);
 assert(!run('claim','co-do','hue',x,y).ok);
 const go=id=>run('visit',id,id,...D.landmarks[id].target);
 assert(go('thai-hoa').ok);assert.equal(state['co-do'].step,0);
 for(const id of q.steps){assert(!run('visit',id,D.landmarks[id].city,...D.landmarks[id].target).ok);assert(go(id).changed);assert(!go(id).changed)}
 assert(run('claim','co-do','hue',x,y).changed);assert(!run('claim','co-do','hue',x,y).ok);
 assert.equal(D.clean(JSON.parse(JSON.stringify(state)))['co-do'].complete,true);
});
test('nhiệm vụ xuyên vùng và nhiệm vụ địa phương có thể chạy song song',()=>{
 let state={};function act(action,ref,k,at){const r=D.advance(state,action,ref,{k,x:at[0],y:at[1]});state=r.state;return r}
 for(const id of ['sai-gon','xuyen-viet'])assert(act('accept',id,'city',D.cities.city.host).ok);
 for(const k of ['ben-thanh','buu-dien'])act('visit',k,k,D.landmarks[k].target);
 assert.equal(state['sai-gon'].step,2);assert.equal(state['xuyen-viet'].step,1);
 for(const k of ['ngo-mon','chua-cau','van-mieu'])act('visit',k,k,D.landmarks[k].target);
 assert.equal(state['xuyen-viet'].step,4);assert(act('claim','xuyen-viet','city',D.cities.city.host).ok);
 assert.equal(state['sai-gon'].complete,false);
});
test('Mỗi thành phố có bến xe riêng, ba tuyến hai chiều với giá và vé một lượt',()=>{
 assert.equal(new Set(Object.values(D.cities).map(c=>c.station)).size,4);
 for(const [from,c] of Object.entries(D.cities)){
  assert(D.validMap(c.station));assert.equal(D.stations[c.station].city,from);
  const ds=D.destinations(from);assert.equal(ds.length,3);
  for(const to of ds){
   const price=D.price(from,to);assert(price>0);assert.equal(price,D.price(to,from));
   assert(!D.buyTicket(price-1,null,from,to).ok);
   const r=D.buyTicket(50000,null,from,to);assert(r.ok);assert.equal(r.wallet,50000-price);
   assert(D.validTicket(r.ticket));assert(!D.buyTicket(r.wallet,r.ticket,from,to).ok);
   assert(!D.boardTicket(r.ticket,to,from).ok);
   assert(!D.boardTicket(r.ticket,from,ds.find(x=>x!==to)).ok);
   const use=D.boardTicket(r.ticket,from,to);assert(use.ok);assert.equal(use.ticket,null);assert.equal(use.destination,D.cities[to].station);
   assert(!D.boardTicket(use.ticket,from,to).ok);
   assert(!D.validTicket({...r.ticket,price:1}));
  }
 }
});
test('Các lô địa danh không chồng lên nhau, nhiệm vụ cũ không bị đổi bước',()=>{
 for(const [city,c] of Object.entries(D.cities)){
  const ls=Object.values(D.landmarks).filter(l=>l.city===city);
  for(const l of ls){assert(l.door[1]>l.at[1]+40);assert(l.at[0]>245&&l.at[0]<D.W-245);
   assert(l.door[1]<D.H-30);assert(Math.hypot(l.door[0]-c.gate[0],l.door[1]-c.gate[1])>150);
  }
  for(let i=0;i<ls.length;i++)for(let j=i+1;j<ls.length;j++){
   const a=ls[i].at,b=ls[j].at;assert(Math.abs(a[0]-b[0])>=490||Math.abs(a[1]-b[1])>=372)
  }
 }
 assert.deepEqual(D.quests['sai-gon'].steps,['ben-thanh','buu-dien','dinh-doc-lap']);
 assert.deepEqual(D.quests['san-khau-xuan'].steps,['nha-hat']);
 assert.equal(D.clean({'sai-gon':{step:3,complete:true}})['sai-gon'].complete,true);
});
