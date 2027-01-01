// Đua xe máy: luật đua giống nhau trên mọi máy, đường luôn đi được, và phòng đua trên máy chủ thật.
const assert=require('node:assert/strict'),{test}=require('node:test'),{spawn}=require('node:child_process'),path=require('node:path'),fs=require('node:fs'),os=require('node:os'),net=require('node:net');const WebSocket=require('ws');
const LUAT=require('../../web/js/tro-choi/luat-dua.js'),nghi=ms=>new Promise(r=>setTimeout(r,ms));
test('cùng một số thì ra cùng đường đua và cùng xe tự chạy',()=>{for(const m of ['de','kho']){const a=LUAT.duong(777,m),b=LUAT.duong(777,m);assert.deepEqual(a.vat,b.vat);assert.deepEqual(a.cong,b.cong);assert.deepEqual(LUAT.bot(a,1,3),LUAT.bot(b,1,3));assert.notDeepEqual(a.vat,LUAT.duong(778,m).vat)}});
test('hàng chướng ngại vật nào cũng có chỗ lách, xe tự chạy nào cũng về đích',()=>{for(const m of ['de','kho'])for(let h=1;h<=60;h++){const D=LUAT.duong(h*7919,m),hang=new Map();
 for(const o of D.vat){assert.ok(o.z<D.dai);if(o.loai!='lixi')hang.set(o.z,[...(hang.get(o.z)||[]),o])}
 for(const ds of hang.values())for(const t of [0,7,31]){let trong=0;for(let x=-.95;x<=.95;x+=.05)if(ds.every(o=>Math.abs(x-LUAT.cho(o,t))>o.r+.085))trong++;assert.ok(trong>=4,`${m} ${h}: ${ds.map(o=>o.loai)}`)}
 for(let k=0;k<5;k++){const b=LUAT.bot(D,k,k);assert.ok(b.tg>30&&b.tg<110,`${m} ${h} xe ${k}: ${b.tg}`)}}});
test('mức khó dài hơn, dày vật cản hơn, xe tự chạy nhanh hơn',()=>{const a=LUAT.duong(5,'de'),b=LUAT.duong(5,'kho');assert.ok(b.dai>a.dai);assert.ok(b.vat.length/b.dai>a.vat.length/a.dai*1.2);assert.ok(b.dai/LUAT.bot(b,0,0).tg>a.dai/LUAT.bot(a,0,0).tg)});
// người chạy không đụng gì, giữ tay ga tối đa, bấm tăng tốc ngay khi có: xe tự chạy phải bám được
test('xe tự chạy đủ sức đua với người chơi giỏi',()=>{for(const [m,toiDa] of [['de',1.06],['kho',1.03]]){let tb=0;for(let h=1;h<=30;h++){const D=LUAT.duong(h*7919,m),e=LUAT.xe(0);e.mien=1e9;let t=0;while(!e.xong){t+=.05;LUAT.buoc(e,{lai:0,tang:t>1},.05,t,{...D,cong:D.cong.map(()=>0)})}
 tb+=Math.min(...[0,1,2,3,4].map(k=>LUAT.bot(D,k,k).tg))/e.xong/30}assert.ok(tb<toiDa&&tb>.9,`${m}: ${tb}`)}});
test('phòng đua: vào, rủ, xuất phát, chuyển vị trí, về đích, rời phòng',async t=>{
 const port=await new Promise(r=>{const s=net.createServer().listen(0,()=>{const p=s.address().port;s.close(()=>r(p))})}),dir=fs.mkdtempSync(path.join(os.tmpdir(),'dua-')),mo=[];
 const sv=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{...process.env,PORT:port,HTTPS_PORT:0,DB:path.join(dir,'a.db'),DUA_DEM:200,DUA_CHO:600},stdio:['ignore','pipe','inherit']});await new Promise(r=>sv.stdout.once('data',r));
 t.after(async()=>{mo.forEach(w=>w.terminate());const het=new Promise(r=>sv.once('exit',r));sv.kill();await het;try{fs.rmSync(dir,{recursive:true,force:true})}catch(e){}});
 const vao=async(name,k='station')=>{const w=new WebSocket('ws://127.0.0.1:'+port),tin=[];mo.push(w);w.on('message',d=>tin.push(JSON.parse(d)));await new Promise((r,j)=>{w.on('open',r);w.on('error',j)});const c={w,tin,gui:m=>w.send(JSON.stringify(m)),
   cho:async(f,ten)=>{const het=Date.now()+4000;while(Date.now()<het){const m=tin.findLast(f);if(m)return m;await nghi(15)}throw Error(name+' không nhận được: '+(ten||f))}};c.gui({t:'hello',name,gender:'nu'});c.id=(await c.cho(m=>m.t=='me')).id;c.gui({t:'pos',k,x:700,y:600});return c};
 const [a,b,c]=[await vao('An'),await vao('Bình'),await vao('Châu','city')],phong=(o,f=()=>1)=>o.cho(m=>m.t=='dua'&&f(m));
 c.gui({t:'dua_tao',muc:'de'});assert.match((await c.cho(m=>m.t=='dua_err')).msg,/bến xe/);
 a.gui({t:'dua_tao',muc:'xyz'});a.gui({t:'dua_tao',muc:'de'});const p=await phong(a);assert.equal(p.nguoi.length,1);assert.equal(p.chu,a.id);assert.equal(p.bot,true);
 a.gui({t:'dua_ru'});assert.equal((await c.cho(m=>m.t=='dua_moi')).ten,'An');
 b.gui({t:'dua_ds'});assert.deepEqual((await b.cho(m=>m.t=='dua_ds')).list,[{ma:p.ma,ten:'An',muc:'de',so:1}]);
 b.gui({t:'dua_vao',ma:p.ma});assert.deepEqual((await phong(b)).nguoi.map(n=>n.cho),[0,1]);
 b.gui({t:'dua_chinh',muc:'kho',bot:false});b.gui({t:'dua_chay'});await nghi(150);assert.equal((await phong(a)).muc,'de','chỉ chủ phòng được chỉnh');assert.equal((await phong(a)).van,0);
 a.gui({t:'dua_chinh',muc:'de',bot:false});assert.equal((await phong(b,m=>!m.bot)).bot,false);
 a.gui({t:'dua_chay'});const x=await phong(a,m=>m.van==1),y=await phong(b,m=>m.van==1);assert.equal(x.hat,y.hat);assert.ok(x.con>0&&x.con<=200);
 c.gui({t:'pos',k:'station',x:700,y:600});await nghi(60);c.gui({t:'dua_vao',ma:p.ma});assert.match((await c.cho(m=>m.t=='dua_err'&&/xuất phát/.test(m.msg))).msg,/xuất phát/);
 await nghi(400);a.gui({t:'dua_vt',tm:.3,z:500,x:.2,v:3000,n:0,b:0});const v=await b.cho(m=>m.t=='dua_vt');assert.equal(v.id,a.id);assert.equal(v.z,500);
 a.gui({t:'dua_vt',tm:.4,z:9e9,x:9,v:9e9,n:9,b:0});const g=await b.cho(m=>m.t=='dua_vt'&&m.tm==.4);assert.ok(g.z<30000,'không nhảy vọt được');assert.equal(g.x,2);assert.ok(g.v<6000);
 a.gui({t:'dua_dich',tg:1});a.gui({t:'dua_dich',tg:40});await nghi(150);assert.ok((await phong(b)).nguoi.every(n=>!n.tg),'chưa chạy đủ đường thì không được tính về đích');
 a.gui({t:'dua_roi'});const r=await phong(b,m=>m.nguoi.length==1);assert.equal(r.chu,b.id,'chủ phòng rời thì chuyển cho người còn lại');
 b.w.close();await nghi(200);a.gui({t:'dua_ds'});await nghi(150);assert.deepEqual((await a.cho(m=>m.t=='dua_ds')).list,[],'phòng trống thì xoá')});
