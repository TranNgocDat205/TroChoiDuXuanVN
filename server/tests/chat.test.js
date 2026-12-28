// Kiểm thử bằng server thật, database tạm và 3 kết nối WebSocket.
const assert=require('node:assert/strict'),{test}=require('node:test');
const {spawn}=require('node:child_process'),{mkdtempSync,rmSync}=require('node:fs');
const {tmpdir}=require('node:os'),path=require('node:path'),net=require('node:net'),{WebSocket}=require('ws');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function freePort(){
 const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const p=s.address().port;await new Promise(r=>s.close(r));return p;
}
async function player(url,name){
 const ws=new WebSocket(url),messages=[];
 ws.on('message',v=>messages.push(JSON.parse(v)));
 await new Promise((resolve,reject)=>{ws.once('open',resolve);ws.once('error',reject)});
 const client={ws,messages,send:m=>ws.send(JSON.stringify(m)),async wait(fn){
  const end=Date.now()+3500;while(Date.now()<end){const a=messages.find(fn);if(a)return a;await sleep(20)}throw Error('Không nhận được phản hồi mong đợi')
 }};
 client.send({t:'hello',name,gender:'nu'});client.id=(await client.wait(m=>m.t==='me')).id;return client;
}
test('chat toàn server, cùng map, cùng phòng; xác thực và giới hạn tin nhắn',async t=>{
 const dir=mkdtempSync(path.join(tmpdir(),'du-xuan-test-')),port=await freePort();
 const proc=spawn(process.execPath,[path.join(__dirname,'../server.js')],{env:{...process.env,PORT:String(port),DB:path.join(dir,'test.db')},stdio:['ignore','pipe','pipe']});
 const players=[];
 t.after(async()=>{for(const p of players)p.ws.terminate();const done=new Promise(r=>proc.once('exit',r));if(proc.exitCode==null){proc.kill();await done}rmSync(dir,{recursive:true,force:true})});
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Server không khởi động')),5000);proc.stdout.on('data',d=>{if(d.toString().includes('localhost')){clearTimeout(timer);resolve()}});proc.once('exit',code=>{clearTimeout(timer);reject(Error('Server dừng '+code))})});
 const url='ws://127.0.0.1:'+port;
 for(const name of ['An','Bình','Châu'])players.push(await player(url,name));
 const [a,b,c]=players;
 for(const [p,k] of [[a,'ngo-mon'],[b,'ngo-mon'],[c,'ben-thanh']])p.send({t:'pos',k,x:600,y:780});
 await a.wait(m=>m.t==='world'&&m.list.some(o=>o.id===b.id));
 a.send({t:'pos',k:'ngo-mon',x:600,y:780,look:{hand:'mai-vang',outfit:'ao-ngoc',hat:'fake'},task:'bad'});
 const equipped=await b.wait(m=>m.t==='world'&&m.list.some(o=>o.id===a.id&&o.look?.hand==='mai-vang'));
 const appearance=equipped.list.find(o=>o.id===a.id);
 assert.deepEqual(appearance.look,{hand:'mai-vang',outfit:'ao-ngoc',hat:null});
 assert.equal(appearance.task,'');
 a.send({t:'chat',scope:'all',text:'Chào <b>xuân</b>',name:'Giả mạo',id:c.id});
 for(const p of players){const m=await p.wait(m=>m.t==='chat'&&m.text==='Chào <b>xuân</b>');assert.equal(m.name,'An');assert.equal(m.id,a.id)}
 a.send({t:'chat',scope:'all',text:'spam'});await a.wait(m=>m.t==='chat-error'&&m.msg.includes('1 giây'));
 b.send({t:'chat',scope:'map',text:'Ở Huế'});
 await a.wait(m=>m.t==='chat'&&m.text==='Ở Huế');await b.wait(m=>m.t==='chat'&&m.text==='Ở Huế');
 await sleep(150);assert(!c.messages.some(m=>m.t==='chat'&&m.text==='Ở Huế'));
 c.send({t:'chat',scope:'room',text:'Chưa vào phòng'});await c.wait(m=>m.t==='chat-error'&&m.msg.includes('chưa vào phòng'));
 c.send({t:'chat',scope:'all',text:'x'.repeat(201)});await c.wait(m=>m.t==='chat-error'&&m.msg.includes('200'));
 c.send({t:'chat',scope:'bad',text:'bad'});await c.wait(m=>m.t==='chat-error'&&m.msg.includes('Kênh'));
 a.send({t:'join',make:true});const room=await a.wait(m=>m.t==='room');b.send({t:'join',code:room.code});await b.wait(m=>m.t==='room'&&m.code===room.code);
 await sleep(1100);
 a.send({t:'chat',scope:'room',text:'Trong phòng',room:'fake'});
 for(const p of [a,b])assert.equal((await p.wait(m=>m.t==='chat'&&m.text==='Trong phòng')).room,room.code);
 await sleep(150);assert(!c.messages.some(m=>m.t==='chat'&&m.text==='Trong phòng'));

 // Giữ giao thức cafe, ICE và ghép mic của main khi tích hợp trang bị.
 for(const p of [a,b]){p.send({t:'leave'});await p.wait(m=>m.t==='left')}
 for(const p of [a,b])p.send({t:'pos',k:'cafe',x:600,y:400});
 a.send({t:'mic',on:true});
 const nearby=await b.wait(m=>m.t==='world'&&m.list.some(o=>o.id===a.id&&o.v&&o.mic));
 assert.equal(nearby.count,3);
 assert(a.messages.find(m=>m.t==='me').ice.length>0);
 a.send({t:'rtc',to:b.id,data:{test:'hello'}});
 await b.wait(m=>m.t==='rtc'&&m.from===a.id&&m.data.test==='hello');
 for(const p of [a,b]){p.send({t:'cafe_join',ban:1});await p.wait(m=>m.t==='cafe'&&m.ban===1)}
 a.send({t:'pos',k:'cafe#'+a.id,x:600,y:400,look:{hand:'mai-vang'}});
 b.send({t:'pos',k:'cafe#'+b.id,x:600,y:400});
 await b.wait(m=>m.t==='cafe'&&m.members.some(o=>o.id===a.id)&&m.members.some(o=>o.id===b.id));
 await sleep(1050);
 a.send({t:'chat',scope:'map',text:'Chào cafe'});
 await b.wait(m=>m.t==='chat'&&m.text==='Chào cafe'&&m.k==='cafe');
 assert(!c.messages.some(m=>m.t==='chat'&&m.text==='Chào cafe'));
 a.send({t:'cafe_order',i:0});
 await a.wait(m=>m.t==='cafe'&&m.members.some(o=>o.id===a.id&&o.order?.i===0));
});
