const {test}=require('node:test'),assert=require('node:assert/strict'),{spawn}=require('node:child_process');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),net=require('node:net'),{WebSocket}=require('ws'),D=require('../../web/js/canh/vung-data.js');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
test('nhiệm vụ SQLite, chat và vị trí tách riêng ở các thành phố',async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'duxuan-vung-')),probe=net.createServer();
 await new Promise(r=>probe.listen(0,'127.0.0.1',r));const port=probe.address().port;await new Promise(r=>probe.close(r));
 const proc=spawn(process.execPath,[path.join(__dirname,'../server.js')],{env:{...process.env,PORT:String(port),DB:path.join(dir,'db.sqlite')},stdio:['ignore','pipe','pipe']});
 const sockets=[];t.after(async()=>{for(const w of sockets)w.terminate();if(proc.exitCode==null){const done=new Promise(r=>proc.once('exit',r));proc.kill();await done}fs.rmSync(dir,{recursive:true,force:true})});
 await new Promise((r,j)=>{const timer=setTimeout(()=>j(Error('Không mở được server')),6000);proc.stdout.on('data',v=>{if(String(v).includes('localhost')){clearTimeout(timer);r()}});proc.once('exit',c=>{clearTimeout(timer);j(Error('Server '+c))})});
 async function connect(name,token){const ws=new WebSocket('ws://127.0.0.1:'+port),messages=[];sockets.push(ws);ws.on('message',v=>messages.push(JSON.parse(v)));await new Promise((r,j)=>{ws.once('open',r);ws.once('error',j)});
  const client={ws,messages,send:m=>ws.send(JSON.stringify(m)),async wait(fn,from=0){for(let i=0;i<250;i++){const m=messages.slice(from).find(fn);if(m)return m;await sleep(15)}throw Error('Thiếu phản hồi '+fn)}};
  client.send({t:'hello',name,token});client.me=await client.wait(m=>m.t==='me');return client}
 const a=await connect('An'),b=await connect('Binh'),c=await connect('Chi');
 function pos(p,k,at){p.send({t:'pos',k,x:at[0],y:at[1]})}
 async function quest(p,action,ref){const from=p.messages.length;p.send({t:'quest_action',action,ref});return p.wait(m=>m.t==='quest_state',from)}
 pos(a,'hue',D.cities.hue.host);pos(b,'hue',[800,915]);pos(c,'ha-noi',D.cities['ha-noi'].host);
 await a.wait(m=>m.t==='world'&&m.list.some(p=>p.id===b.me.id)&&!m.list.some(p=>p.id===c.me.id));
 const start=await quest(a,'accept','co-do');assert.equal(start.state['co-do'].step,0);
 pos(a,'ngo-mon',D.landmarks['ngo-mon'].target);assert.equal((await quest(a,'visit','ngo-mon')).state['co-do'].step,1);
 pos(a,'thien-mu',D.landmarks['thien-mu'].target);assert.equal((await quest(a,'visit','thien-mu')).state['co-do'].step,1);
 a.ws.close();await sleep(150);
 const again=await connect('An',a.me.token);again.send({t:'quest_list'});const m=await again.wait(m=>m.t==='quest_state');assert.equal(m.state['co-do'].step,1);
 for(const k of ['thai-hoa','thien-mu']){pos(again,k,D.landmarks[k].target);await quest(again,'visit',k)}
 pos(again,'hue',D.cities.hue.host);assert.equal((await quest(again,'claim','co-do')).state['co-do'].complete,true);
 assert.match((await quest(again,'claim','co-do')).msg,/đã nhận/);
 // Bốn bến xe là bốn phòng vị trí, không trộn người đang ở thành phố.
 for(const [id,st] of Object.entries(D.stations)){
  pos(again,id,[450,640]);pos(b,id,[450,640]);pos(c,st.city,[800,800]);
  const from=again.messages.length;await again.wait(m=>m.t==='world'&&m.list.some(o=>o.id===b.me.id)&&!m.list.some(o=>o.id===c.me.id),from);
 }
 pos(again,'hue',D.cities.hue.host);pos(b,'hue',[800,915]);pos(c,'ha-noi',D.cities['ha-noi'].host);
 await again.wait(m=>m.t==='world'&&m.list.some(o=>o.id===b.me.id&&o.k==='hue'),again.messages.length);
 const listFrom=b.messages.length;again.send({t:'chat',scope:'map',text:'Chào Huế'});await b.wait(m=>m.t==='chat'&&m.text==='Chào Huế',listFrom);await sleep(100);assert(!c.messages.some(m=>m.t==='chat'&&m.text==='Chào Huế'));
});
