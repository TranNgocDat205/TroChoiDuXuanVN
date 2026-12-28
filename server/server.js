// Du xuân online: web tĩnh + WebSocket (gặp nhau trong game, phòng Tiến Lên 4 người) + SQLite
const http=require('http'),fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const {DatabaseSync}=require('node:sqlite'),{WebSocketServer}=require('ws');
const ROOT=path.join(__dirname,'..'),STAKE=5000,MIN_STAKE=1000,MAX_STAKE=1000000,TURN=+process.env.TURN_MS||30000;
// Dùng chung luật bài với bản chơi máy
const {comboOf,beats}=vm.runInNewContext(fs.readFileSync(path.join(ROOT,'tienlen.js'),'utf8')+';({comboOf,beats})');
const db=new DatabaseSync(process.env.DB||path.join(__dirname,'data.db'));
db.exec(`CREATE TABLE IF NOT EXISTS players(id INTEGER PRIMARY KEY,token TEXT UNIQUE,name TEXT,money INTEGER NOT NULL DEFAULT 50000,wins INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS games(id INTEGER PRIMARY KEY,room TEXT,players TEXT,winner INTEGER,at TEXT DEFAULT CURRENT_TIMESTAMP)`);
const q=s=>db.prepare(s),hash=t=>crypto.createHash('sha256').update(t).digest('hex');
const money=id=>q('SELECT money FROM players WHERE id=?').get(id).money;
const addMoney=(id,n)=>q('UPDATE players SET money=money+? WHERE id=?').run(n,id);

// Quán cafe: mỗi bàn tối đa 4 người, ai vào quán cũng ngồi chung bàn còn chỗ
const cafes=new Map(),SO_MON=8,PHA=+process.env.PHA_MS||10000;
const cafeOf=id=>[...cafes.values()].find(t=>t.members.includes(id));
const nguoiNgoi=t=>t.members.map(s=>{const c=clients.get(s);return{id:s,sid:c.sid,name:c.name,gender:c.gender,mic:c.mic,online:true,order:t.orders.get(s)||null}});
function showCafe(t,msg=''){const members=nguoiNgoi(t);t.members.forEach(id=>send(clients.get(id),{t:'cafe',you:id,msg,members}))}
const banMo=()=>[...cafes.values()].filter(t=>t.members.length<4).sort((a,b)=>b.members.length-a.members.length)[0]; // bàn đông nhất còn chỗ
function cafeLeave(id){const t=cafeOf(id);if(!t)return;t.members=t.members.filter(s=>s!=id);t.orders.delete(id);
 if(!t.members.length)cafes.delete(t.code);else showCafe(t)}
function cafe(c,m){
 const id=c.id,t=cafeOf(id),err=msg=>send(c,{t:'cafe_err',msg});
 if(m.t=='cafe_join'){
  if(roomOf(id))return err('Hãy rời phòng Tiến Lên trước rồi mới vào bàn cafe');
  let to=m.code?cafes.get(String(m.code)):t||banMo();
  if(m.code&&!to)return err('Bàn này không còn nữa');
  if(to&&to==t)return showCafe(t);
  if(to&&to.members.length>=4)return err('Bàn đã đủ 4 người');
  if(t)cafeLeave(id);
  if(!to){const code=crypto.randomUUID();cafes.set(code,to={code,members:[],orders:new Map(),asked:new Map()})}
  to.members.push(id);return showCafe(to)}
 if(m.t=='cafe_look'){const b=banMo();return send(c,{t:'cafe_look',members:b?nguoiNgoi(b):[]})} // người chưa ngồi xem ai đang ở bàn
 if(!t)return;
 if(m.t=='cafe_leave')return cafeLeave(id);
 if(m.t=='cafe_online')return send(c,{t:'cafe_online',list:[...clients.values()].filter(o=>!t.members.includes(o.id)).slice(0,30).map(o=>({id:o.id,name:o.name}))});
 if(m.t=='cafe_invite'){const o=clients.get(m.to);
  if(!o||t.members.includes(o.id))return err('Người này không còn online');
  if(t.members.length>=4)return err('Bàn đã đủ 4 người');
  if(Date.now()-(t.asked.get(o.id)||0)<10000)return err('Vừa mời rồi, chờ một chút');
  t.asked.set(o.id,Date.now());send(o,{t:'cafe_invite',from:c.name,code:t.code});return showCafe(t,'Đã mời '+o.name)}
 if(m.t=='cafe_order'){
  if(!Number.isInteger(m.i)||m.i<0||m.i>=SO_MON)return;
  if(t.orders.get(id)?.done===false)return err('Món trước đang pha, chờ chút nhé');
  const order={i:m.i,done:false,n:crypto.randomUUID().slice(0,8)};t.orders.set(id,order);showCafe(t);
  setTimeout(()=>{if(t.orders.get(id)===order){order.done=true;showCafe(t)}},PHA)}}

// Máy chủ kết nối mic: STUN công cộng, thêm TURN riêng qua biến môi trường cho mạng chặn nối thẳng
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
if(process.env.TURN_URL)ICE.push({urls:process.env.TURN_URL.split(','),username:process.env.TURN_USER,credential:process.env.TURN_PASS});

const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const server=http.createServer((req,res)=>{
 let p=req.url.split('?')[0];if(p=='/')p='/index.html';
 if(!/^\/[\w-]+\.(html|js|css)$/.test(p))return res.writeHead(404).end(); // chỉ phát file game ở thư mục gốc
 fs.readFile(path.join(ROOT,p),(e,d)=>e?res.writeHead(404).end():res.writeHead(200,{'Content-Type':TYPES[path.extname(p)]+'; charset=utf-8','Cache-Control':'no-cache'}).end(d))});

const clients=new Map(),rooms=new Map(); // id -> client, mã -> phòng
const send=(c,m)=>c&&c.ws.readyState==1&&c.ws.send(JSON.stringify(m));
const vnd=n=>n.toLocaleString('vi-VN')+'đ';
const roomOf=id=>[...rooms.values()].find(r=>r.seats.includes(id));
function show(r){r.seats.forEach(id=>{const c=clients.get(id),g=r.game;
 send(c,{t:'room',code:r.code,you:r.seats.indexOf(id),money:money(id),msg:r.msg,stake:r.stake,host:r.seats.indexOf(r.seats[0]),
  seats:r.seats.map((s,i)=>({id:s,sid:clients.get(s)?.sid,mic:!!clients.get(s)?.mic,name:r.names[s],ready:r.ready.has(s),online:clients.has(s),cards:g?g.hands[i].length:0,passed:!!g&&g.passed.has(i)})),
  game:g&&{hand:g.hands[r.seats.indexOf(id)],turn:g.turn,table:g.table&&g.table.cards,must:g.must,over:g.over,left:Math.max(0,g.ends-Date.now())}})})}
function leave(id){const r=roomOf(id);if(!r||(r.game&&r.game.over==null))return; // đang đánh thì giữ ghế
 r.seats=r.seats.filter(s=>s!=id);r.ready.delete(id);r.game=null;r.ready.clear();
 if(!r.seats.length)rooms.delete(r.code);else show(r)}
function deal(r){
 const stake=r.stake;r.seats.forEach(id=>addMoney(id,-stake));
 const d=[...Array(52).keys()];for(let i=51;i;i--){const j=crypto.randomInt(i+1);[d[i],d[j]]=[d[j],d[i]]}
 const hands=[0,1,2,3].map(i=>d.slice(i*13,i*13+13).sort((a,b)=>a-b)),w=r.seats.indexOf(r.winner);
 r.game={stake,hands,turn:w>=0?w:hands.findIndex(h=>h.includes(0)),table:null,by:null,passed:new Set(),must:w>=0?null:0,over:null};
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
  addMoney(id,g.stake*4);q('UPDATE players SET wins=wins+1 WHERE id=?').run(id);
  q('INSERT INTO games(room,players,winner) VALUES(?,?,?)').run(r.code,JSON.stringify(r.seats),id);
  r.msg=`${r.names[id]} thắng ván này`;show(r);r.seats.filter(s=>!clients.has(s)).forEach(leave);return}
 next(r)}
function pass(r){r.game.passed.add(r.game.turn);r.msg=`${r.names[r.seats[r.game.turn]]} bỏ lượt`;next(r)}
function next(r){const g=r.game;do g.turn=(g.turn+1)%4;while(g.passed.has(g.turn));
 if(g.turn==g.by){g.table=null;g.passed.clear()}arm(r);show(r)}

function handle(c,m){
 const id=c.id,r=roomOf(id),err=msg=>send(c,{t:'err',msg});
 if(m.t=='pos'){if(Number.isFinite(m.x)&&Number.isFinite(m.y))c.pos={k:String(m.k).slice(0,40),x:m.x,y:m.y,d:m.d<0?-1:1,f:['d','u','s'].includes(m.f)?m.f:'d',w:+m.w||0};return}
 if(String(m.t).startsWith('cafe_'))return cafe(c,m);
 if(m.t=='mic'){c.mic=!!m.on;const t=cafeOf(id);return t?showCafe(t):r&&show(r)}
 if(m.t=='rtc'){const g=cafeOf(id)?.members||r?.seats; // chỉ chuyển tín hiệu giữa người cùng bàn/phòng
  if(g&&g.includes(m.to)&&m.to!=id)send(clients.get(m.to),{t:'rtc',from:id,sid:c.sid,data:m.data});return}
 if(m.t=='join'){
  if(cafeOf(id))return err('Hãy rời bàn cafe trước');
  if(r)return show(r);
  if(money(id)<STAKE)addMoney(id,20000-money(id)); // hết tiền ảo thì được tiếp vốn
  let room;const code=String(m.code||'').toUpperCase().slice(0,6);
  if(code){room=rooms.get(code);if(!room)return err('Không có phòng này')}
  else if(!m.make)room=[...rooms.values()].find(v=>!v.private&&v.seats.length<4);
  if(room&&(room.seats.length>=4))return err('Phòng đã đủ 4 người');
  if(!room){const n=crypto.randomBytes(3).toString('hex').toUpperCase();rooms.set(n,room={code:n,stake:STAKE,private:!!m.make,seats:[],names:{},ready:new Set(),game:null,msg:''})}
  if(room.game&&room.game.over!=null)room.game=null;
  room.seats.push(id);room.names[id]=c.name;return show(room)}
 if(!r)return;
 // Mic: server chỉ chuyển tín hiệu WebRTC giữa người cùng phòng, âm thanh đi thẳng giữa các máy
 if(m.t=='stake'){const v=m.v;
  if(r.seats[0]!=id)return err('Chỉ chủ phòng được đặt mức cược');
  if(r.game&&r.game.over==null)return err('Hết ván mới đổi được mức cược');
  if(!Number.isInteger(v)||v<MIN_STAKE||v>MAX_STAKE||v%1000)return err(`Mức cược từ ${vnd(MIN_STAKE)} đến ${vnd(MAX_STAKE)}, chẵn nghìn`);
  if(v==r.stake)return;
  r.stake=v;r.ready.clear();r.msg=`Chủ phòng đặt cược ${vnd(v)}, bấm Sẵn sàng lại`;return show(r)}
 if(m.t=='leave'){if(r.game&&r.game.over==null)return err('Đang đánh, hết ván mới rời được');leave(id);return send(c,{t:'left'})}
 if(m.t=='ready'&&(!r.game||r.game.over!=null)){
  if(money(id)<r.stake)return err(`Không đủ ${vnd(r.stake)} để theo mức cược này`);
  r.ready.add(id);if(r.seats.length==4&&r.seats.every(s=>r.ready.has(s)&&clients.has(s)))return deal(r);return show(r)}
 const g=r.game;if(!g||g.over!=null||r.seats[g.turn]!=id)return;
 if(m.t=='play'){const e=play(r,m.cards);if(e)err(e)}
 if(m.t=='pass'&&g.table)pass(r)}

new WebSocketServer({server,maxPayload:16384}).on('connection',ws=>{
 let c=null,count=0;const reset=setInterval(()=>count=0,1000);
 ws.on('message',raw=>{try{
  if(++count>120)return;const m=JSON.parse(raw);
  if(c)return handle(c,m);
  if(m.t!='hello')return;
  let token=String(m.token||''),p=token&&q('SELECT * FROM players WHERE token=?').get(hash(token));
  const name=String(m.name||'Bạn').trim().slice(0,16)||'Bạn';
  if(!p){token=crypto.randomUUID();q('INSERT INTO players(token,name) VALUES(?,?)').run(hash(token),name);p=q('SELECT * FROM players WHERE token=?').get(hash(token))}
  else q('UPDATE players SET name=? WHERE id=?').run(name,p.id);
  clients.get(p.id)?.ws.close(4000);cafeLeave(p.id);
  clients.set(p.id,c={id:p.id,sid:crypto.randomUUID().slice(0,8),mic:false,ws,name,gender:m.gender=='nam'?'nam':'nu',pos:null});
  send(c,{t:'me',id:p.id,token,money:p.money,ice:ICE});
  const r=roomOf(p.id);if(r){r.names[p.id]=name;show(r)}
 }catch(e){console.error(e.message)}});
 ws.on('close',()=>{clearInterval(reset);if(c&&clients.get(c.id)==c){clients.delete(c.id);const r=roomOf(c.id);cafeLeave(c.id);leave(c.id);if(r&&rooms.has(r.code))show(r)}})});
setInterval(()=>{const all=[...clients.values()].filter(c=>c.pos);
 for(const c of all)send(c,{t:'world',list:all.filter(o=>o!=c&&o.pos.k==c.pos.k).slice(0,30).map(o=>({id:o.id,name:o.name,gender:o.gender,...o.pos}))})},100);
server.listen(process.env.PORT||3000,()=>console.log('Mở http://localhost:'+(process.env.PORT||3000)));
