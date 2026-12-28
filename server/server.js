// Du xuân online: web tĩnh + WebSocket (gặp nhau trong game, phòng Tiến Lên 4 người) + SQLite
const http=require('http'),fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const {DatabaseSync}=require('node:sqlite'),{WebSocketServer}=require('ws');
const ROOT=path.join(__dirname,'..'),STAKE=5000,TURN=+process.env.TURN_MS||30000;
// Dùng chung luật bài với bản chơi máy
const {comboOf,beats}=vm.runInNewContext(fs.readFileSync(path.join(ROOT,'tienlen.js'),'utf8')+';({comboOf,beats})');
const db=new DatabaseSync(process.env.DB||path.join(__dirname,'data.db'));
db.exec(`CREATE TABLE IF NOT EXISTS players(id INTEGER PRIMARY KEY,token TEXT UNIQUE,name TEXT,money INTEGER NOT NULL DEFAULT 50000,wins INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS games(id INTEGER PRIMARY KEY,room TEXT,players TEXT,winner INTEGER,at TEXT DEFAULT CURRENT_TIMESTAMP)`);
const q=s=>db.prepare(s),hash=t=>crypto.createHash('sha256').update(t).digest('hex');
const money=id=>q('SELECT money FROM players WHERE id=?').get(id).money;
const addMoney=(id,n)=>q('UPDATE players SET money=money+? WHERE id=?').run(n,id);

const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const server=http.createServer((req,res)=>{
 let p=req.url.split('?')[0];if(p=='/')p='/index.html';
 if(!/^\/[\w-]+\.(html|js|css)$/.test(p))return res.writeHead(404).end(); // chỉ phát file game ở thư mục gốc
 fs.readFile(path.join(ROOT,p),(e,d)=>e?res.writeHead(404).end():res.writeHead(200,{'Content-Type':TYPES[path.extname(p)]+'; charset=utf-8','Cache-Control':'no-cache'}).end(d))});

// tên so sánh không phân biệt hoa thường, dấu cách thừa
const clean=n=>String(n||'').normalize('NFC').replace(/\s+/g,' ').trim().slice(0,16);
const clients=new Map(),rooms=new Map(); // id -> client, mã -> phòng
const send=(c,m)=>c&&c.ws.readyState==1&&c.ws.send(JSON.stringify(m));
const roomOf=id=>[...rooms.values()].find(r=>r.seats.includes(id));
function show(r){r.seats.forEach(id=>{const c=clients.get(id),g=r.game;
 send(c,{t:'room',code:r.code,you:r.seats.indexOf(id),money:money(id),msg:r.msg,
  seats:r.seats.map((s,i)=>({name:r.names[s],ready:r.ready.has(s),online:clients.has(s),cards:g?g.hands[i].length:0,passed:!!g&&g.passed.has(i)})),
  game:g&&{hand:g.hands[r.seats.indexOf(id)],turn:g.turn,table:g.table&&g.table.cards,must:g.must,over:g.over,left:Math.max(0,g.ends-Date.now())}})})}
function leave(id){const r=roomOf(id);if(!r||(r.game&&r.game.over==null))return; // đang đánh thì giữ ghế
 r.seats=r.seats.filter(s=>s!=id);r.ready.delete(id);r.game=null;r.ready.clear();
 if(!r.seats.length)rooms.delete(r.code);else show(r)}
function deal(r){
 r.seats.forEach(id=>addMoney(id,-STAKE));
 const d=[...Array(52).keys()];for(let i=51;i;i--){const j=crypto.randomInt(i+1);[d[i],d[j]]=[d[j],d[i]]}
 const hands=[0,1,2,3].map(i=>d.slice(i*13,i*13+13).sort((a,b)=>a-b)),w=r.seats.indexOf(r.winner);
 r.game={hands,turn:w>=0?w:hands.findIndex(h=>h.includes(0)),table:null,by:null,passed:new Set(),must:w>=0?null:0,over:null};
 r.ready.clear();r.msg='Đã chia bài';arm(r);show(r)}
function arm(r){const g=r.game,ms=clients.has(r.seats[g.turn])?TURN:2000;clearTimeout(r.timer);g.ends=Date.now()+ms;
 r.timer=setTimeout(()=>{g.table?pass(r):play(r,[g.hands[g.turn][0]])},ms)}
function play(r,cards){
 const g=r.game,hand=g.hands[g.turn];
 if(!Array.isArray(cards)||new Set(cards).size!=cards.length||!cards.every(c=>hand.includes(c)))return 'Bài không hợp lệ';
 const k=comboOf(cards);if(!k)return 'Bộ này không hợp lệ';
 if(g.must!=null&&!cards.includes(g.must))return 'Ván đầu phải đánh kèm 3♠';
 if(g.table&&!beats(k,g.table))return 'Bài này không đè được';
 g.hands[g.turn]=hand.filter(c=>!cards.includes(c));g.table={...k,cards:[...cards].sort((a,b)=>a-b)};g.by=g.turn;g.must=null;
 r.msg=`${r.names[r.seats[g.turn]]} vừa đánh`;
 if(!g.hands[g.turn].length){const id=r.seats[g.turn];clearTimeout(r.timer);g.over=g.turn;r.winner=id;
  addMoney(id,STAKE*4);q('UPDATE players SET wins=wins+1 WHERE id=?').run(id);
  q('INSERT INTO games(room,players,winner) VALUES(?,?,?)').run(r.code,JSON.stringify(r.seats),id);
  r.msg=`${r.names[id]} thắng ván này`;show(r);r.seats.filter(s=>!clients.has(s)).forEach(leave);return}
 next(r)}
function pass(r){r.game.passed.add(r.game.turn);r.msg=`${r.names[r.seats[r.game.turn]]} bỏ lượt`;next(r)}
function next(r){const g=r.game;do g.turn=(g.turn+1)%4;while(g.passed.has(g.turn));
 if(g.turn==g.by){g.table=null;g.passed.clear()}arm(r);show(r)}

// Giờ chung: 1 giờ game = 60 giây, ai tua thì cả server cùng tua
let skip=0,skipAt=0;
const gio=()=>({t:'clock',now:Date.now(),skip});
// Bầu cua chung: mỗi ván 10s đặt cược, 3s lắc, 5s xem kết quả
let van=0,xx=null,pha='';
const bcNow=()=>{const ms=Date.now()%18000,n=Math.floor(Date.now()/18000),p=ms<10000?'dat':ms<13000?'lac':'mo';
 if(n!=van){van=n;xx=[0,1,2].map(()=>crypto.randomInt(6))}
 return {t:'bc',round:n,pha:p,left:(p=='dat'?10000:p=='lac'?13000:18000)-ms,xx:p=='mo'?xx:null}};
setInterval(()=>{const m=bcNow();if(m.pha!=pha){pha=m.pha;for(const c of clients.values())send(c,m)}},100);
setInterval(()=>{for(const c of clients.values())send(c,gio())},5000);

function handle(c,m){
 if(m.t=='skip'){if(Date.now()-skipAt>3000){skipAt=Date.now();skip=(skip+2)%24;for(const o of clients.values())send(o,gio())}return}
 const id=c.id,r=roomOf(id),err=msg=>send(c,{t:'err',msg});
 if(m.t=='pos'){if(Number.isFinite(m.x)&&Number.isFinite(m.y))c.pos={k:String(m.k).slice(0,40),x:m.x,y:m.y,d:m.d<0?-1:1,f:['d','u','s'].includes(m.f)?m.f:'d',w:+m.w||0};return}
 if(m.t=='join'){
  if(r)return show(r);
  if(money(id)<STAKE)addMoney(id,20000-money(id)); // hết tiền ảo thì được tiếp vốn
  let room;const code=String(m.code||'').toUpperCase().slice(0,6);
  if(code){room=rooms.get(code);if(!room)return err('Không có phòng này')}
  else if(!m.make)room=[...rooms.values()].find(v=>!v.private&&v.seats.length<4);
  if(room&&(room.seats.length>=4))return err('Phòng đã đủ 4 người');
  if(!room){const n=crypto.randomBytes(3).toString('hex').toUpperCase();rooms.set(n,room={code:n,private:!!m.make,seats:[],names:{},ready:new Set(),game:null,msg:''})}
  if(room.game&&room.game.over!=null)room.game=null;
  room.seats.push(id);room.names[id]=c.name;return show(room)}
 if(!r)return;
 if(m.t=='leave'){if(r.game&&r.game.over==null)return err('Đang đánh, hết ván mới rời được');leave(id);return send(c,{t:'left'})}
 if(m.t=='ready'&&(!r.game||r.game.over!=null)){
  if(money(id)<STAKE)return err('Không đủ 5.000đ, hãy rời phòng rồi vào lại');
  r.ready.add(id);if(r.seats.length==4&&r.seats.every(s=>r.ready.has(s)&&clients.has(s)))return deal(r);return show(r)}
 const g=r.game;if(!g||g.over!=null||r.seats[g.turn]!=id)return;
 if(m.t=='play'){const e=play(r,m.cards);if(e)err(e)}
 if(m.t=='pass'&&g.table)pass(r)}

new WebSocketServer({server,maxPayload:1024}).on('connection',ws=>{
 let c=null,count=0;const reset=setInterval(()=>count=0,1000);
 ws.on('message',raw=>{try{
  if(++count>40)return;const m=JSON.parse(raw);
  if(m.t!='hello')return c&&handle(c,m);
  // hello: đăng nhập lần đầu hoặc đổi tên
  let token=String(m.token||''),p=c?q('SELECT * FROM players WHERE id=?').get(c.id):token&&q('SELECT * FROM players WHERE token=?').get(hash(token)),extra=false;
  const tab=String(m.tab||''),other=!c&&p&&clients.get(p.id);
  if(other&&other.tab!=tab){p=null;extra=true} // tab khác đang dùng tài khoản này: tạo người chơi mới
  const name=clean(m.name),k=name.toLowerCase(),no=msg=>ws.send(JSON.stringify({t:'taken',msg}));
  if(!k||k=='bạn')return no('Hãy đặt tên cho nhân vật');
  if(!(p&&clean(p.name).toLowerCase()==k)&&q('SELECT id,name FROM players').all().some(o=>o.id!=p?.id&&clean(o.name).toLowerCase()==k))
   return no(`Tên "${name}" đã có người đặt trước, hãy chọn tên khác`);
  if(!p){token=crypto.randomUUID();q('INSERT INTO players(token,name) VALUES(?,?)').run(hash(token),name);p=q('SELECT * FROM players WHERE token=?').get(hash(token))}
  else q('UPDATE players SET name=? WHERE id=?').run(name,p.id);
  const gender=m.gender=='nam'?'nam':'nu';
  if(c)Object.assign(c,{name,gender});
  else{clients.get(p.id)?.ws.close(4000);clients.set(p.id,c={id:p.id,ws,name,gender,tab,pos:null})}
  send(c,{t:'me',id:p.id,token:c.token=token||c.token,money:p.money,extra:c.extra=c.extra||extra});
  send(c,gio());send(c,bcNow());
  const r=roomOf(p.id);if(r){r.names[p.id]=name;show(r)}
 }catch(e){console.error(e.message)}});
 ws.on('close',()=>{clearInterval(reset);if(c&&clients.get(c.id)==c){clients.delete(c.id);const r=roomOf(c.id);leave(c.id);if(r&&rooms.has(r.code))show(r)}})});
setInterval(()=>{const all=[...clients.values()].filter(c=>c.pos);
 for(const c of all)send(c,{t:'world',now:Date.now(),list:all.filter(o=>o!=c&&o.pos.k==c.pos.k).slice(0,30).map(o=>({id:o.id,name:o.name,gender:o.gender,...o.pos}))})},50);
server.listen(process.env.PORT||3000,()=>console.log('Mở http://localhost:'+(process.env.PORT||3000)));
