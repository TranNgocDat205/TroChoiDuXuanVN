const assert=require('node:assert/strict'),{test}=require('node:test'),{spawn}=require('node:child_process'),path=require('node:path'),fs=require('node:fs'),os=require('node:os'),net=require('node:net');
const WS=require('ws'),sleep=ms=>new Promise(r=>setTimeout(r,ms));
test('10 lô vật lý, cư dân thứ 11 vẫn có nhà; khi trống lô được chuyển vào',async t=>{
 const port=await new Promise(r=>{const s=net.createServer().listen(0,()=>{const p=s.address().port;s.close(()=>r(p))})}),dir=fs.mkdtempSync(path.join(os.tmpdir(),'dan-cu-')),cs=[];
 const sv=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{...process.env,PORT:port,HTTPS_PORT:0,DB:path.join(dir,'test.db')},stdio:['ignore','pipe','inherit']});
 await new Promise((r,j)=>{sv.stdout.once('data',r);sv.once('error',j)});
 t.after(async()=>{cs.forEach(c=>c.w.terminate());const done=new Promise(r=>sv.once('exit',r));sv.kill();await done;fs.rmSync(dir,{recursive:true,force:true})});
 const wait=async(c,fn)=>{for(let i=0;i<120;i++){const m=c.msg.findLast(fn);if(m)return m;await sleep(20)}throw Error('Không nhận được tin khu dân cư')};
 for(let i=0;i<11;i++){
  const w=new WS('ws://127.0.0.1:'+port),c={w,msg:[],send:m=>w.send(JSON.stringify(m))};cs.push(c);w.on('message',d=>c.msg.push(JSON.parse(d)));
  await new Promise((r,j)=>{w.once('open',r);w.once('error',j)});
  c.send({t:'hello',name:'Dan'+i});c.id=(await wait(c,m=>m.t==='me')).id;c.send({t:'pos',k:'dan-cu',x:800,y:350});
 }
 const a=cs[0],z=cs[10],m=await wait(z,m=>m.t==='dancu'&&m.list.length===11);
 assert.equal(new Set(m.list.map(o=>o.slot)).size,11);assert.equal(m.list.filter(o=>o.slot<10).length,10);assert(m.list.find(o=>o.id===z.id).slot>=10);
 a.send({t:'nha_vao',id:z.id});assert.equal((await wait(a,m=>m.t==='nha'&&m.vao)).id,z.id);
 a.send({t:'pos',k:'city',x:800,y:740});const n=await wait(z,m=>m.t==='dancu'&&m.list.length===10&&m.list.find(o=>o.id===z.id)?.slot<10);
 assert.equal(new Set(n.list.map(o=>o.slot)).size,10)
});
