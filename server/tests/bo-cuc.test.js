const assert=require('node:assert/strict'),{test}=require('node:test');
const D=require('../../web/js/canh/vung-data'),B=require('../../web/js/canh/bo-cuc');
const cam=(id,x,y)=>B.moi(B.khu[id]).some(w=>B.chan(w,x,y))||B.trongHo(B.khu[id],x,y);
function reach(id,start){const d=10,k=(x,y)=>x+','+y,q=[start.map(v=>Math.round(v/d)*d)],seen=new Set();for(let i=0;i<q.length;i++){const [x,y]=q[i],key=k(x,y);if(x<30||x>1570||y<110||y>1280||seen.has(key)||cam(id,x,y))continue;seen.add(key);for(const a of[[x+d,y],[x-d,y],[x,y+d],[x,y-d]])if(!seen.has(k(...a)))q.push(a)}return (x,y)=>seen.has(k(Math.round(x/d)*d,Math.round(y/d)*d))}
test('Mỗi thành phố: bến xe, hướng dẫn viên, địa danh và NPC có lối đi từ điểm xuất hiện',()=>{
 for(const [id,c] of Object.entries(D.cities)){const walk=reach(id,c.arrival);for(const pt of [c.gate,c.host,...Object.values(D.landmarks).filter(l=>l.city===id).map(l=>l.door),...(D.npcs[id]||[])])assert(walk(pt[0],pt[1]),id+' '+pt.slice(0,2));}
});
test('Hồ Gươm: qua cầu được, xuống nước bị chặn, chân đền nằm trên đảo',()=>{
 const o=B.khu['ha-noi'];assert(B.trongHo(o,1405,1010));assert(!B.trongHo(o,1240,1040));assert(!B.trongHo(o,...D.landmarks['ngoc-son'].door));assert(reach('ha-noi',D.cities['ha-noi'].arrival)(1240,981));
});
test('Điểm ra hội xuân và khu pháo ở Sài Gòn không bị chặn',()=>{
 assert(!cam('city',...D.festivalReturn));assert(!cam('city',...D.firecracker));const walk=reach('city',D.cities.city.arrival);assert(walk(...D.festivalReturn));assert(walk(...D.firecracker));
});
test('Nội thất: lối từ cửa đến tất cả điểm nhiệm vụ, hoạt động và NPC mới',()=>{
 const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
 const scope={VUNG_DATA:D,CANHVE:{},CANHVUNG:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../web/js/canh/diadanh.js'),'utf8'),scope);
 const I=scope.DIADANH;
 for(const [id,p] of Object.entries(I.plans)){
  const q=[[600,780]],seen=new Set();for(let i=0;i<q.length;i++){const [x,y]=q[i],key=x+','+y;if(x<55||x>1145||y<250||y>860||seen.has(key)||I.blocked(id,x,y))continue;seen.add(key);q.push([x+10,y],[x-10,y],[x,y+10],[x,y-10])}
  function reachable([x,y]){for(let a=Math.round(x/10)*10-50;a<=x+50;a+=10)for(let b=Math.round(y/10)*10-50;b<=y+50;b+=10)if(Math.hypot(a-x,b-y)<=55&&seen.has(a+','+b))return true;return false}
  for(const target of [D.landmarks[id].target,...(p.extras||[]),...(D.npcs[id]||[]),D.exit])assert(reachable(target),id+' '+target.slice(0,2))
 }
});
test('Khu dân cư có đúng hai dãy, 10 lô và giới hạn đường đi theo chiều cao mới',()=>{
 const o=B.khu['dan-cu'],l=o.lo;assert.equal(l.hang,2);assert.equal(l.cot,5);assert.equal(o.H,1080);assert.equal(o.nen[3],o.H);
 const slots=Array.from({length:l.hang*l.cot},(_,i)=>[l.x+l.dx*(i%l.cot),l.y+l.dy*Math.floor(i/l.cot)]);
 assert.equal(new Set(slots.map(n=>n[1])).size,2);assert(slots.every(([x,y])=>x>=30&&x<=o.W-30&&y+55<o.H-30));
 assert(o.duong.every(d=>d.p.every(([x,y])=>y<=o.H)));assert(o.vat.every(v=>v.y<=o.H));
});
