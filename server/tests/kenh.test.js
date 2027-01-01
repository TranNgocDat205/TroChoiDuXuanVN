// Đường kết nối dự phòng qua http (kenh.js): vào game, thấy nhau, gửi tín hiệu mic và gói tiếng như WebSocket.
const assert=require('node:assert/strict'),{test}=require('node:test');
const {spawn}=require('node:child_process'),{mkdtempSync,rmSync}=require('node:fs');
const {tmpdir}=require('node:os'),path=require('node:path'),net=require('node:net'),{WebSocket}=require('ws');
require('../../web/js/mang/kenh.js');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function congTrong(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const p=s.address().port;await new Promise(r=>s.close(r));return p}
async function nguoi(ws,name){
 const c={ws,tin:[],tieng:[],ma:null,gui:m=>ws.send(JSON.stringify(m)),async doi(fn){const het=Date.now()+4000;while(Date.now()<het){const a=fn();if(a)return a;await sleep(20)}throw Error(name+': không nhận được phản hồi mong đợi')}};
 ws.binaryType='arraybuffer';ws.onmessage=e=>typeof e.data=='string'?c.tin.push(JSON.parse(e.data)):c.tieng.push(new Uint8Array(e.data));ws.onclose=e=>c.ma=e.code;
 await c.doi(()=>ws.readyState==1);c.gui({t:'hello',name,gender:'nu'});const me=await c.doi(()=>c.tin.find(m=>m.t=='me'));c.id=me.id;c.token=me.token;return c}
test('kênh http thay được WebSocket cho chơi chung và mic',async t=>{
 const dir=mkdtempSync(path.join(tmpdir(),'du-xuan-kenh-')),port=await congTrong(),goc='http://127.0.0.1:'+port,ds=[];
 const proc=spawn(process.execPath,[path.join(__dirname,'../server.js')],{env:{...process.env,PORT:String(port),HTTPS_PORT:'0',DB:path.join(dir,'test.db')},stdio:['ignore','pipe','pipe']});
 t.after(async()=>{for(const c of ds)c.ws.close();const xong=new Promise(r=>proc.once('exit',r));if(proc.exitCode==null){proc.kill();await xong}rmSync(dir,{recursive:true,force:true})});
 await new Promise((xong,hong)=>{const h=setTimeout(()=>hong(Error('Server không khởi động')),5000);proc.stdout.on('data',d=>{if(String(d).includes('localhost')){clearTimeout(h);xong()}})});
 const a=await nguoi(new KENH_HTTP(goc),'An'),b=await nguoi(new WebSocket('ws://127.0.0.1:'+port),'Bình');ds.push(a,b);
 for(const [c,x] of [[a,600],[b,680]])c.gui({t:'pos',k:'city',x,y:700});
 a.gui({t:'mic',on:true});
 await b.doi(()=>b.tin.some(m=>m.t=='world'&&m.list.some(o=>o.id==a.id&&o.mic&&o.v)));
 await a.doi(()=>a.tin.some(m=>m.t=='world'&&m.list.some(o=>o.id==b.id)));
 // tín hiệu mic hai chiều
 a.gui({t:'rtc',to:b.id,data:{so:'x',ice:1}});await b.doi(()=>b.tin.some(m=>m.t=='rtc'&&m.from==a.id&&m.data.so=='x'));
 b.gui({t:'rtc',to:a.id,data:{so:'y'}});await a.doi(()=>a.tin.some(m=>m.t=='rtc'&&m.from==b.id&&m.data.so=='y'));
 // gói tiếng đi vòng: đúng thứ tự, đúng nội dung
 b.gui({t:'vong',id:a.id});await a.doi(()=>a.tin.some(m=>m.t=='vong'));
 for(let i=0;i<20;i++)a.ws.send(new Uint8Array(640).fill(i));await b.doi(()=>b.tieng.length==20);
 b.tieng.forEach((g,i)=>{assert.equal(new DataView(g.buffer,g.byteOffset).getUint32(0),a.id);assert.equal(g.length,644);assert.ok(g.subarray(4).every(v=>v==i))});
 // và chiều ngược lại: người dùng kênh http nghe được
 b.gui({t:'mic',on:true});await a.doi(()=>a.tin.some(m=>m.t=='world'&&m.list.some(o=>o.id==b.id&&o.mic)));
 a.gui({t:'vong',id:b.id});await b.doi(()=>b.tin.some(m=>m.t=='vong'));b.ws.send(new Uint8Array(640).fill(9));
 const g=await a.doi(()=>a.tieng[0]);assert.equal(g.length,644);assert.equal(g[643],9);
 // mở lại cùng tài khoản thì cửa sổ cũ bị đóng với mã 4000
 const c=new WebSocket('ws://127.0.0.1:'+port);ds.push({ws:c});await new Promise(r=>c.on('open',r));c.send(JSON.stringify({t:'hello',token:a.token,name:'An'}));
 await a.doi(()=>a.ma);assert.equal(a.ma,4000);
 // mã sai bị từ chối
 assert.equal((await fetch(goc+'/kenh?k=sai')).status,410);assert.equal((await fetch(goc+'/kenh?k=sai',{method:'POST',body:'[]'})).status,410);
});
test('rời kênh http thì người khác không còn thấy',async t=>{
 const dir=mkdtempSync(path.join(tmpdir(),'du-xuan-kenh-')),port=await congTrong(),goc='http://127.0.0.1:'+port,ds=[];
 const proc=spawn(process.execPath,[path.join(__dirname,'../server.js')],{env:{...process.env,PORT:String(port),HTTPS_PORT:'0',DB:path.join(dir,'test.db')},stdio:['ignore','pipe','pipe']});
 t.after(async()=>{for(const c of ds)c.ws.close();const xong=new Promise(r=>proc.once('exit',r));if(proc.exitCode==null){proc.kill();await xong}rmSync(dir,{recursive:true,force:true})});
 await new Promise(xong=>proc.stdout.on('data',d=>String(d).includes('localhost')&&xong()));
 const a=await nguoi(new KENH_HTTP(goc),'An'),b=await nguoi(new KENH_HTTP(goc),'Bình');ds.push(a,b);
 for(const c of [a,b])c.gui({t:'pos',k:'city',x:600,y:700});
 await b.doi(()=>b.tin.findLast(m=>m.t=='world')?.count==2);a.ws.close();await b.doi(()=>b.tin.findLast(m=>m.t=='world')?.count==1);
});
