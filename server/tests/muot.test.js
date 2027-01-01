// Đường đi của người chơi khác phải đều dù mạng chập chờn (muot.js).
const assert=require('node:assert/strict'),{test}=require('node:test');require('../../web/js/mang/muot.js');
let hat=5;const rnd=()=>(hat=hat*16807%2147483647)/2147483647;
// di(t) trả về vị trí thật ở giây t; tin gửi mỗi 100 ms, tới theo thứ tự với độ trễ chập chờn; vẽ 60 khung/giây
function chay(di,ms,tre=()=>80+rnd()*rnd()*160){const o={},khung=[],tin=[];let den=0,cu='';
 for(let t=0;t<ms;t+=100){const p=di(t),s=JSON.stringify(p);if(s==cu)continue;cu=s;den=Math.max(den,t+tre());tin.push([den,{...p,c:t+5000}])}
 for(let t=0;t<ms;t+=1000/60){while(tin.length&&tin[0][0]<=t)MUOT.them(o,tin.shift()[1],t);if(o.dem){MUOT.vt(o,t);khung.push({t,x:o.sx,y:o.sy,di:o.di})}}return khung}
const v=.2,buoc=k=>k.slice(1).map((p,i)=>Math.hypot(p.x-k[i].x,p.y-k[i].y)/(p.t-k[i].t));
test('đi đều thì vẽ đều, không khựng không vọt',()=>{const k=chay(t=>({x:t*v,y:600,d:1,f:'s',w:t+1}),12000).filter(p=>p.t>4000),b=buoc(k);
 assert.ok(b.filter(q=>q<v*.6).length/b.length<.03,'khựng');assert.ok(b.filter(q=>q>v*1.5).length/b.length<.03,'vọt');assert.ok(k.every(p=>p.di),'chân phải bước liên tục')});
test('đứng yên lâu rồi đi: không trôi trước, dừng đúng chỗ',()=>{const di=t=>{const s=Math.min(Math.max(0,t-6000),2000)*v;return{x:500+s,y:600,d:1,f:'s',w:s>0&&t<8000?t:0}};
 const k=chay(di,12000);assert.ok(k.filter(p=>p.t<6000).every(p=>Math.abs(p.x-500)<1));const b=buoc(k);assert.ok(Math.max(...b)<v*2.2,'không vọt lúc bắt đầu: '+Math.max(...b));
 const cuoi=k.at(-1);assert.ok(Math.abs(cuoi.x-900)<.5&&!cuoi.di);assert.ok(Math.max(...k.map(p=>p.x))<930,'không trượt quá chỗ dừng')});
test('qua cổng thì sang thẳng chỗ mới',()=>{const k=chay(t=>({x:t<3000?100:1400,y:600,d:1,f:'d',w:0}),6000);assert.ok(k.every(p=>Math.abs(p.x-100)<1||Math.abs(p.x-1400)<1))});
test('mạng đứng nửa giây rồi chạy lại: không nhảy cóc',()=>{let n=0;const k=chay(t=>({x:t*v,y:600,d:1,f:'s',w:t+1}),12000,()=>++n==60?600:90);const b=buoc(k.filter(p=>p.t>3000));assert.ok(Math.max(...b)<v*9,'nhanh nhất '+Math.max(...b))});
