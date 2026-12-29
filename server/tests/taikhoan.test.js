// Đăng ký, đăng nhập, tên nhân vật và chặn dùng chung tài khoản.
const assert=require('node:assert/strict'),{test}=require('node:test'),{spawn}=require('node:child_process'),path=require('node:path'),fs=require('node:fs'),os=require('node:os'),net=require('node:net');const WebSocket=require('ws');
const cong=()=>new Promise(r=>{const s=net.createServer().listen(0,()=>{const p=s.address().port;s.close(()=>r(p))})});
test('đăng ký, đăng nhập, trùng tên, trùng máy, đổi tên nhân vật',async t=>{const port=await cong(),dir=fs.mkdtempSync(path.join(os.tmpdir(),'tk-')),mo=[];
 const sv=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{...process.env,PORT:port,HTTPS_PORT:0,DB:path.join(dir,'a.db')},stdio:['ignore','pipe','inherit']});await new Promise(r=>sv.stdout.once('data',r));
 t.after(async()=>{mo.forEach(w=>w.terminate());const het=new Promise(r=>sv.once('exit',r));sv.kill();await het;try{fs.rmSync(dir,{recursive:true,force:true})}catch(e){}});
 const vao=o=>new Promise((r,j)=>{const w=new WebSocket('ws://127.0.0.1:'+port);mo.push(w);w.on('error',j);w.on('open',()=>w.send(JSON.stringify({t:'hello',gender:'nu',pin:'123456',...o})));w.on('message',d=>{const m=JSON.parse(d);if(m.t=='me'||m.t=='login_err')r({...m,w})})});
 const dong=w=>new Promise(r=>{w.on('close',()=>setTimeout(r,80));w.close()});
 assert.match((await vao({name:'An'})).msg,/Chưa có tài khoản/);
 const a=await vao({name:'An',register:true,nick:'Bé Mai'});assert.equal(a.t,'me');assert.equal(a.name,'Bé Mai');
 assert.match((await vao({name:'an',register:true,nick:'Khác'})).msg,/Trùng tên/);
 assert.match((await vao({name:'An',pin:'000000'})).msg,/Sai mật khẩu/);
 assert.match((await vao({name:'An'})).msg,/Trùng đăng nhập/);
 const b=await vao({name:'An',token:a.token});assert.equal(b.t,'me','chính máy đó nối lại thì vào được');assert.equal(b.id,a.id);
 await dong(b.w);const c=await vao({name:'An'});assert.equal(c.name,'Bé Mai','để trống thì giữ tên cũ');await dong(c.w);
 const d=await vao({name:'An',nick:'Mai Mai'});assert.equal(d.name,'Mai Mai');assert.equal(d.id,a.id)});
