// Du xuân online: web tĩnh + WebSocket (gặp nhau trong game, phòng Tiến Lên 4 người) + SQLite
const http=require('http'),fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const {validLook,validTask}=require('../web/js/nhan-vat/catalog.js');
const VUNG_DATA=require('../web/js/canh/vung-data.js');
const {lo:LO_DAN_CU}=require('../web/js/canh/bo-cuc.js').khu['dan-cu'];
const {DatabaseSync}=require('node:sqlite'),{WebSocketServer}=require('ws');
const ROOT=path.join(__dirname,'../web'),STAKE=5000,MIN_STAKE=1000,MAX_STAKE=1000000,TURN=+process.env.TURN_MS||30000;
// Dùng chung luật bài với bản chơi máy
const {comboOf,beats}=vm.runInNewContext(fs.readFileSync(path.join(ROOT,'js/tro-choi/tienlen.js'),'utf8')+';({comboOf,beats})');
const db=new DatabaseSync(process.env.DB||path.join(__dirname,'data.db'));
db.exec(`CREATE TABLE IF NOT EXISTS players(id INTEGER PRIMARY KEY,token TEXT UNIQUE,name TEXT,money INTEGER NOT NULL DEFAULT 50000,wins INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS accounts(key TEXT PRIMARY KEY,player INTEGER UNIQUE,name TEXT,salt TEXT,pin TEXT,home TEXT);
CREATE TABLE IF NOT EXISTS quests(player INTEGER PRIMARY KEY,state TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS ghe_reward(player INTEGER NOT NULL, match TEXT NOT NULL, at INTEGER NOT NULL, amount INTEGER NOT NULL, PRIMARY KEY(player,match));
CREATE TABLE IF NOT EXISTS games(id INTEGER PRIMARY KEY,room TEXT,players TEXT,winner INTEGER,at TEXT DEFAULT CURRENT_TIMESTAMP)`);
try{db.exec('ALTER TABLE accounts ADD COLUMN nick TEXT')}catch(e){} // tên nhân vật, thêm cho cả dữ liệu cũ
// DATABASE_URL trỏ tới Postgres thì tài khoản còn nguyên khi máy chủ khởi động lại (kho.js)
let pool=null;if(process.env.DATABASE_URL){pool=new (require('pg').Pool)({connectionString:process.env.DATABASE_URL,max:3,connectionTimeoutMillis:10000});pool.on('error',e=>console.error('[KHO]',e.message))}
const kho=require('./kho.js')(db,pool),luuKho=()=>kho.luu().catch(e=>console.error('[KHO] chưa lưu được:',e.message));
const q=s=>db.prepare(s),hash=t=>crypto.createHash('sha256').update(t).digest('hex');
const money=id=>q('SELECT money FROM players WHERE id=?').get(id).money;
const addMoney=(id,n)=>q('UPDATE players SET money=money+? WHERE id=?').run(n,id);

// Quán cafe: 6 bàn cố định, mỗi bàn tối đa 4 người; ai trong quán cũng thấy bàn nào có ai ngồi
const cafes=Array.from({length:6},(_,ban)=>({ban,members:[],orders:new Map(),asked:new Map(),xin:new Map()})),GIA=[15000,18000,22000,30000,10000,35000,20000,3000],TRA_DA=7,PHA=+process.env.PHA_MS||10000;
const chatMap=k=>String(k||'').split('#')[0];
const cafeOf=id=>cafes.find(t=>t.members.includes(id));
const nguoiNgoi=t=>t.members.map(s=>{const c=clients.get(s);return{id:s,sid:c.sid,name:c.name,gender:c.gender,mic:c.mic,online:true,order:t.orders.get(s)||null}});
// mỗi người nhận thêm số tiền của mình và danh sách người đang xin mình ly trà đá
function showCafe(t,msg=''){const members=nguoiNgoi(t);t.members.forEach(id=>send(clients.get(id),{t:'cafe',you:id,ban:t.ban,msg,members,tien:money(id),
 xin:[...t.xin].filter(([,cho])=>cho==id).map(([s])=>({id:s,name:clients.get(s).name}))}))}
function cafeLeave(id){const t=cafeOf(id);if(!t)return;t.members=t.members.filter(s=>s!=id);t.orders.delete(id);t.xin.delete(id);for(const [a,b] of t.xin)if(b==id)t.xin.delete(a);
 if(!t.members.length)t.asked.clear();showCafe(t)}
function cafe(c,m){
 const id=c.id,t=cafeOf(id),err=msg=>send(c,{t:'cafe_err',msg});
 if(m.t=='cafe_look')return send(c,{t:'cafe_look',tables:cafes.map(nguoiNgoi)});
 if(m.t=='cafe_join'){
  if(ghe?.busy(id))return err('Hãy rời phòng đua ghe trước');
  if(roomOf(id))return err('Hãy rời phòng Tiến Lên trước rồi mới vào bàn cafe');
  const to=Number.isInteger(m.ban)?cafes[m.ban]:null;if(!to)return;
  if(to==t)return showCafe(t);
  if(to.members.length>=4)return err('Bàn đã đủ 4 người');
  if(t)cafeLeave(id);
  to.members.push(id);return showCafe(to)}
 if(!t)return;
 if(m.t=='cafe_leave')return cafeLeave(id);
 if(m.t=='cafe_online')return send(c,{t:'cafe_online',list:[...clients.values()].filter(o=>!t.members.includes(o.id)).slice(0,30).map(o=>({id:o.id,name:o.name}))});
 if(m.t=='cafe_invite'){const o=clients.get(m.to);
  if(!o||t.members.includes(o.id))return err('Người này không còn online');
  if(t.members.length>=4)return err('Bàn đã đủ 4 người');
  if(Date.now()-(t.asked.get(o.id)||0)<10000)return err('Vừa mời rồi, chờ một chút');
  t.asked.set(o.id,Date.now());send(o,{t:'cafe_invite',from:c.name,ban:t.ban});return showCafe(t,'Đã mời '+o.name)}
 if(m.t=='cafe_order'){
  if(!Number.isInteger(m.i)||m.i<0||m.i>=GIA.length)return;
  if(t.orders.get(id)?.done===false)return err('Món trước đang pha, chờ chút nhé');
  if(money(id)<GIA[m.i])return err('Không đủ tiền gọi món này');
  addMoney(id,-GIA[m.i]);t.xin.delete(id);
  const order={i:m.i,done:false,n:crypto.randomUUID().slice(0,8)};t.orders.set(id,order);showCafe(t);
  setTimeout(()=>{if(t.orders.get(id)===order){order.done=true;showCafe(t)}},PHA)}
 // hết tiền: xin ly trà đá kèm theo của người cùng bàn đã gọi nước; mỗi ly đã gọi chỉ cho được một lần
 const choDuoc=s=>{const o=t.orders.get(s);return o&&!o.cho&&!o.tang};
 if(m.t=='cafe_xin'){
  if(money(id)>=Math.max(...GIA))return err('Bạn còn đủ tiền gọi nước mà');
  if(t.orders.get(id)?.done===false)return err('Món trước đang pha, chờ chút nhé');
  if(m.to==id||!choDuoc(m.to))return err('Người này không còn ly trà đá để cho');
  if(t.xin.get(id)==m.to)return err('Đã xin rồi, chờ bạn ấy trả lời nhé');
  t.xin.set(id,m.to);return showCafe(t,c.name+' đang xin ly trà đá của '+clients.get(m.to).name)}
 if(m.t=='cafe_cho'){
  if(t.xin.get(m.from)!==id)return;t.xin.delete(m.from);const ten=clients.get(m.from).name;
  if(!m.ok)return showCafe(t,c.name+' chưa cho '+ten+' ly trà đá');
  if(!choDuoc(id)||t.orders.get(m.from)?.done===false)return showCafe(t);
  t.orders.get(id).cho=true;t.orders.set(m.from,{i:TRA_DA,done:true,tang:c.name,n:crypto.randomUUID().slice(0,8)});
  return showCafe(t,c.name+' cho '+ten+' một ly trà đá')}}

// Máy chủ kết nối mic: STUN công cộng, thêm TURN riêng qua biến môi trường cho mạng chặn nối thẳng
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
if(process.env.TURN_URL)ICE.push({urls:process.env.TURN_URL.split(','),username:process.env.TURN_USER,credential:process.env.TURN_PASS});

const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp'},NHAC={'.mp3':'audio/mpeg','.m4a':'audio/mp4','.ogg':'audio/ogg'};
// Nhạc của người dùng trong thư mục nhac/; Safari đòi tải từng đoạn (Range)
function guiNhac(req,res,ten){const f=path.join(ROOT,'nhac',ten);
 fs.stat(f,(e,st)=>{if(e||!st.isFile()||!st.size)return res.writeHead(404).end();
  const h={'Content-Type':NHAC[path.extname(ten).toLowerCase()],'Accept-Ranges':'bytes','Cache-Control':'no-cache'},m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range||'');let a=0,b=st.size-1;
  if(m&&(m[1]||m[2])){if(m[1]){a=+m[1];if(m[2])b=Math.min(b,+m[2])}else a=Math.max(0,st.size-+m[2]);
   if(a>b)return res.writeHead(416,{'Content-Range':`bytes */${st.size}`}).end();h['Content-Range']=`bytes ${a}-${b}/${st.size}`}
  h['Content-Length']=b-a+1;res.writeHead(h['Content-Range']?206:200,h);if(req.method=='HEAD')return res.end();
  const s=fs.createReadStream(f,{start:a,end:b});s.on('error',()=>res.destroy());res.on('close',()=>s.destroy());s.pipe(res)})}
let congHttps=0; // khác 0 khi bản https đang chạy
const traLoi=(req,res)=>{
 let p=req.url.split('?')[0];if(p=='/')p='/index.html';
 if(p=='/mic-https')return res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify({cong:congHttps})); // trang mở bằng http://<IP> hỏi địa chỉ dùng được mic
 if(p.startsWith('/nhac/')&&p!='/nhac/danh-sach.js'){let ten='';try{ten=decodeURIComponent(p.slice(6))}catch(e){}
  return /^[^\/\\:\0]+\.(mp3|m4a|ogg)$/i.test(ten)?guiNhac(req,res,ten):res.writeHead(404).end()}
 if(p!='/nhac/danh-sach.js'&&!/^\/([\w-]+\.html|css\/[\w-]+\.css|js\/[\w-]+\/[\w-]+\.js|hinh\/[\w-]+\/[\w-]+\.webp)$/.test(p))return res.writeHead(404).end(); // chỉ phát file game trong thư mục web/
 // file không đổi từ lần trước thì trả lời 304, trình duyệt dùng lại bản đã có, khỏi tải lại
 fs.readFile(path.join(ROOT,p),(e,d)=>{if(e)return res.writeHead(404).end();const dau={'Content-Type':TYPES[path.extname(p)],'Cache-Control':p.endsWith('.webp')&&/[?&]v=\w/.test(req.url)?'public, max-age=31536000, immutable':'no-cache',ETag:'W/"'+hash(d).slice(0,20)+'"'};
  if(String(req.headers['if-none-match']||'').replace(/^W\//,'')==dau.ETag.slice(2))return res.writeHead(304,dau).end();res.writeHead(200,dau).end(d)})};
const server=http.createServer((q,s)=>kenh(q,s)||traLoi(q,s));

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

// Thoại khi đi dạo: ghép cặp những người đứng gần nhau, cùng một nơi, ít nhất một người bật mic.
// Nối sớm hơn tầm nghe (480, xem online.js) để bước tới là nghe ngay; đi xa hơn GIU mới ngắt. Mỗi người tối đa 8 cặp gần nhất
const NOI=560,GIU=680,CAP_MAX=8;let cap=new Set();
const khoa=(a,b)=>a<b?a+'-'+b:b+'-'+a,coNhom=id=>!!(cafeOf(id)||roomOf(id));
function ghepThoai(all){const ds=all.filter(c=>!c.nhom),ung=[],so=new Map(),moi=new Set();
 ds.forEach((a,i)=>{for(const b of ds.slice(i+1)){if(!(a.mic||b.mic)||a.pos.k!=b.pos.k)continue;
  const cu=cap.has(khoa(a.id,b.id)),d=Math.hypot(a.pos.x-b.pos.x,a.pos.y-b.pos.y);if(d<(cu?GIU:NOI))ung.push([cu?d-120:d,a.id,b.id])}});
 for(const [,a,b] of ung.sort((p,q)=>p[0]-q[0])){const n=so.get(a)||0,k=so.get(b)||0;if(n<CAP_MAX&&k<CAP_MAX){so.set(a,n+1);so.set(b,k+1);moi.add(khoa(a,b))}}
 cap=moi}

// Tiếng đi vòng qua máy chủ cho cặp không nối thẳng được. Người nghe phải nhờ lại mỗi giây; chỉ chuyển trong bàn/phòng hoặc giữa hai người đang ở cạnh nhau
const gan=(a,b)=>{const g=cafeOf(a)?.members||roomOf(a)?.seats;return g?g.includes(b):cap.has(khoa(a,b))};
function chuyenTieng(c,raw){if(!c.mic||!c.nghe||raw.length>1280)return;const nay=Date.now(),dau=Buffer.alloc(4);dau.writeUInt32BE(c.id);const goi=Buffer.concat([dau,raw]);
 for(const [id,den] of c.nghe){const o=clients.get(id);if(den<nay||!o){c.nghe.delete(id);continue}if(gan(c.id,id)&&o.ws.readyState==1&&o.ws.bufferedAmount<64000)o.ws.send(goi)}}

// Tài khoản: tên đăng nhập + mật khẩu 6 số, tên nhân vật đặt riêng. Sai 5 lần thì khoá tên đó 1 phút
const sai=new Map(),maHoa=(pin,salt)=>crypto.scryptSync(pin,salt,32).toString('hex');
const khoaTen=n=>n.normalize('NFC').toLocaleLowerCase('vi');
const moiToken=id=>{const token=crypto.randomUUID();q('UPDATE players SET token=? WHERE id=?').run(hash(token),id);return token};
const tenNhanVat=n=>String(n||'').normalize('NFC').trim().replace(/\s+/g,' ').slice(0,14);
function dangNhap(name,pin,token,dangKy,nick){
 if(!/^\d{6}$/.test(pin))return{loi:'Mật khẩu phải đủ 6 chữ số.'};
 const key=khoaTen(name),a=q('SELECT * FROM accounts WHERE key=?').get(key),s=sai.get(key);
 if(dangKy&&a)return{loi:'Trùng tên: tài khoản này đã có người đăng ký. Hãy chọn tên khác.'};
 if(!dangKy&&!a)return{loi:'Chưa có tài khoản này. Hãy chọn Đăng ký.',ma:'chua-co'};
 if(a){if(s&&s.n>=5&&Date.now()-s.at<60000)return{loi:'Sai quá nhiều lần, đợi 1 phút rồi thử lại.'};
  if(maHoa(pin,a.salt)!==a.pin){sai.set(key,{n:s&&Date.now()-s.at<60000?s.n+1:1,at:Date.now()});return{loi:'Sai mật khẩu.'}}
  sai.delete(key);
  // đang online ở máy khác thì từ chối; chính máy đó nối lại (còn giữ token) thì được vào
  if(clients.has(a.player)&&!(token&&q('SELECT 1 FROM players WHERE id=? AND token=?').get(a.player,hash(token))))return{loi:'Trùng đăng nhập: tài khoản này đang có người sử dụng.'};
  if(nick)q('UPDATE accounts SET nick=? WHERE player=?').run(nick,a.player);
  return{p:q('SELECT * FROM players WHERE id=?').get(a.player),token:moiToken(a.player),home:a.home,nick:nick||a.nick||a.name}}
 let p=token&&q('SELECT * FROM players WHERE token=? AND id NOT IN (SELECT player FROM accounts)').get(hash(token));
 if(!p){const id=q('INSERT INTO players(name) VALUES(?)').run(name).lastInsertRowid;p=q('SELECT * FROM players WHERE id=?').get(id)}
 const salt=crypto.randomBytes(16).toString('hex');q('INSERT INTO accounts(key,player,name,salt,pin,nick) VALUES(?,?,?,?,?,?)').run(key,p.id,name,salt,maHoa(pin,salt),nick||name);
 return{p,token:moiToken(p.id),nick:nick||name}}

// Khu dân cư: nhà chỉ tồn tại khi chủ đang ở trong khu (ngoài đường hoặc trong một căn nhà)
const trongKhu=o=>!!o?.pos&&(o.pos.k=='dan-cu'||o.pos.k.startsWith('nha:'));
const docNha=id=>{try{return JSON.parse(q('SELECT home FROM accounts WHERE player=?').get(id)?.home)}catch(e){return null}};
const tinNha=(o,vao)=>({t:'nha',id:o.id,name:o.name,vao,at:docNha(o.id)?.at||[],wall:docNha(o.id)?.wall});
const trongNha=id=>[...clients.values()].filter(o=>o.pos?.k=='nha:'+id);
function locNha(h){
 if(!h||!Array.isArray(h.at)||!Array.isArray(h.walls)||typeof h.wall!='string')return null;
 const ma=id=>/^[a-z]{1,10}$/.test(id);
 return{at:h.at.slice(0,150).filter(i=>i&&ma(i.id)&&Number.isFinite(i.x)&&Number.isFinite(i.y)).map(i=>({id:i.id,x:i.x,y:i.y})),
  inv:Object.fromEntries(Object.entries(h.inv||{}).filter(([id,n])=>ma(id)&&Number.isInteger(n)&&n>0).slice(0,20)),
  wall:h.wall.slice(0,20),walls:h.walls.filter(w=>typeof w=='string').slice(0,8).map(w=>w.slice(0,20))}}
function dancu(c,m){
 const err=msg=>send(c,{t:'nha_err',msg}),nay=Date.now();
 if(m.t=='nha_luu'){const h=locNha(m.home);if(!c.acc||!h)return;q('UPDATE accounts SET home=? WHERE player=?').run(JSON.stringify(h),c.id);
  return trongNha(c.id).forEach(o=>o!=c&&send(o,tinNha(c)))}
 if(m.t=='nha_vao'){const o=clients.get(m.id);return trongKhu(o)?send(c,tinNha(o,true)):err('Chủ nhà không còn ở khu dân cư')}
 if(m.t=='nha_ds')return send(c,{t:'nha_ds',list:[...clients.values()].filter(o=>o!=c).slice(0,30).map(o=>({id:o.id,name:o.name}))});
 if(m.t=='nha_moi'){const o=clients.get(m.to);if(!o||o==c)return err('Người này không còn online');
  if(c.pos?.k!='nha:'+c.id)return err('Hãy vào nhà mình rồi mời');
  if(nay-(c.moiAt||0)<3000)return err('Vừa mời rồi, chờ một chút');c.moiAt=nay;return send(o,{t:'nha_moi',id:c.id,from:c.name})}
 if(m.t=='nha_chuc'){if(!c.pos?.k.startsWith('nha:')||!Number.isInteger(m.i)||m.i<0||m.i>3||nay-(c.chucAt||0)<3000)return;c.chucAt=nay;
  return trongNha(c.pos.k.slice(4)).forEach(o=>send(o,{t:'nha_chuc',from:c.name,i:m.i}))}}
// Xếp chỗ cho những căn đang hiện và đưa khách ra ngoài khi chủ nhà rời khu
function capNhatKhu(){
 const all=[...clients.values()],o_=all.filter(trongKhu),dung=new Set(o_.filter(o=>o.slot!=null).map(o=>o.slot));
 for(const c of all)if(!trongKhu(c))c.slot=null;
 // Khi có lô trống trong hai dãy, ưu tiên cư dân đang ở danh sách ngoài lô.
 const max=LO_DAN_CU.cot*LO_DAN_CU.hang;
 for(const c of o_.filter(o=>o.slot>=max).sort((a,b)=>a.slot-b.slot)){let i=0;while(i<max&&dung.has(i))i++;if(i>=max)break;dung.delete(c.slot);dung.add(i);c.slot=i}
 for(const c of o_)if(c.slot==null){let i=0;while(dung.has(i))i++;dung.add(i);c.slot=i}
 const list=o_.map(o=>({id:o.id,name:o.name,slot:o.slot}));
 for(const c of o_){send(c,{t:'dancu',list});const k=c.pos.k;
  if(k.startsWith('nha:')){const id=+k.slice(4);if(id!==c.id&&!trongKhu(clients.get(id)))send(c,{t:'nha_dong',id})}}}

// Đua xe máy ở bến xe
let ghe;
const dua=require('./duaxe.js')({clients,send,ban:id=>!!roomOf(id)||!!cafeOf(id)||!!ghe?.busy(id)});
function gheAward(id,base,match){
 const prev=q('SELECT amount FROM ghe_reward WHERE player=? AND match=?').get(id,match);if(prev)return{amount:0,balance:money(id)};
 const now=Date.now(),start=q('SELECT count(*) AS n FROM ghe_reward WHERE player=? AND at>? AND amount>0').get(id,now-240000).n;
 const reduced=start>=3&&base>0,amount=base?(reduced?Math.max(1000,Math.floor(base*.2/1000)*1000):base):0;
 db.exec('BEGIN');try{q('INSERT INTO ghe_reward(player,match,at,amount) VALUES(?,?,?,?)').run(id,match,now,amount);if(amount)addMoney(id,amount);db.exec('COMMIT')}catch(e){db.exec('ROLLBACK');throw e}
 if(amount)luuKho();return{amount,balance:money(id),reduced}
}
ghe=require('./ghe.js')({clients,send,ban:id=>!!roomOf(id)||!!cafeOf(id)||dua.busy(id),award:gheAward});
// Sổ nhiệm vụ lưu theo player đã xác thực. Chỉ tiến một chặng tại đúng điểm ghi dấu, trả đúng NPC.
function mission(c,m){
 let old={};try{old=JSON.parse(q('SELECT state FROM quests WHERE player=?').get(c.id)?.state||'{}')}catch{}
 let state=VUNG_DATA.clean(old),msg='';
 if(m.t==='quest_action'){
  const result=VUNG_DATA.advance(state,m.action,m.ref,c.pos);
  state=result.state;msg=result.msg;
  if(result.changed)q('INSERT INTO quests(player,state) VALUES(?,?) ON CONFLICT(player) DO UPDATE SET state=excluded.state').run(c.id,JSON.stringify(state));
 }
 return send(c,{t:'quest_state',state,msg})
}
function handle(c,m){
 const id=c.id,r=roomOf(id),err=msg=>send(c,{t:'err',msg});
 if(m.t==='quest_list'||m.t==='quest_action')return mission(c,m);
 // Chat is relayed only to authenticated connected players; never trust a client-supplied sender or room.
 if(m.t=='chat'){
  const fail=msg=>send(c,{t:'chat-error',msg}),scope=m.scope;
  if(!['all','map','room'].includes(scope))return fail('Kênh chat không hợp lệ.');
  if(typeof m.text!='string')return fail('Tin nhắn không hợp lệ.');
  const text=m.text.replace(/[\u0000-\u001f\u007f]/g,' ').trim();
  if(!text||[...text].length>200)return fail('Nhập từ 1 đến 200 ký tự.');
  if(scope=='map'&&!c.pos)return fail('Đang đồng bộ vị trí, hãy thử lại.');
  if(scope=='room'&&!r)return fail('Bạn chưa vào phòng bài.');
  const now=Date.now();
  if(now-(c.chatAt||0)<1000)return fail('Đợi 1 giây trước khi gửi tin tiếp theo.');
  c.chatAt=now;
  const msg={t:'chat',id, name:c.name,text,scope,k:chatMap(c.pos?.k),room:scope=='room'?r.code:null,at:now};
  for(const other of clients.values())if(scope=='all'||(scope=='map'&&chatMap(other.pos?.k)===chatMap(c.pos.k))||(scope=='room'&&r.seats.includes(other.id)))send(other,msg);
  return;
 }
 // Bản đồ: vị trí của mọi người đang chơi, ở mọi khu; chỉ gửi khi có người mở bản đồ
 if(m.t=='map'){const now=Date.now();if(now-(c.mapAt||0)<200)return;c.mapAt=now;
  return send(c,{t:'map',list:[...clients.values()].filter(o=>o!=c&&o.pos).slice(0,200).map(o=>({id:o.id,name:o.name,k:chatMap(o.pos.k),x:Math.round(o.pos.x),y:Math.round(o.pos.y)}))})}
 if(m.t=='profile'){
  const name=c.acc?tenNhanVat(m.name)||c.name:String(m.name||'Bạn').trim().slice(0,16)||'Bạn';
  if(c.name!==name){c.name=name;if(c.acc)q('UPDATE accounts SET nick=? WHERE player=?').run(name,id);q('UPDATE players SET name=? WHERE id=?').run(name,id);if(r){r.names[id]=name;show(r)}}
  c.gender=m.gender=='nam'?'nam':'nu';const table=cafeOf(id);if(table)showCafe(table);return;
 }
 if(m.t=='pos'){if(typeof m.k==='string'&&(VUNG_DATA.validMap(m.k)||/^(city(?:\|"(?:Phúc|Lộc|Thọ|An|Khang)")?|station|stage|village|highway|hoi-xuan|dan-cu|nha:\d+|ngo-mon|ben-thanh|cafe(?:#\d+)?)$/.test(m.k))&&(!m.k.includes('#')||(m.k==='cafe#'+id&&cafeOf(id)))&&Number.isFinite(m.x)&&Number.isFinite(m.y)&&Math.abs(m.x)<5000&&Math.abs(m.y)<5000)c.pos={k:String(m.k).slice(0,40),x:m.x,y:m.y,d:m.d<0?-1:1,f:['d','u','s'].includes(m.f)?m.f:'d',w:Number.isFinite(m.w)?Math.max(0,Math.min(m.w,10000)):0,c:Number.isFinite(m.c)?m.c:Date.now(),look:validLook(m.look),task:validTask(m.task)};return}
 if(String(m.t).startsWith('cafe_'))return cafe(c,m);
 if(String(m.t).startsWith('nha_'))return dancu(c,m);
 if(String(m.t).startsWith('dua_'))return dua.nhan(c,m);
 if(String(m.t).startsWith('ghe_'))return ghe.receive(c,m);
 if(m.t=='mic'){c.mic=!!m.on;const t=cafeOf(id);return t?showCafe(t):r&&show(r)}
 if(m.t=='vong'){const o=clients.get(m.id);if(!o||o==c||!o.mic||!gan(id,o.id))return;(o.nghe??=new Map()).set(id,Date.now()+3000);return send(o,{t:'vong'})}
 if(m.t=='rtc'){const g=cafeOf(id)?.members||r?.seats; // chỉ chuyển tín hiệu giữa người cùng bàn/phòng, hoặc đứng gần nhau khi đi dạo
  if(Number.isInteger(m.to)&&m.to!=id&&(g?g.includes(m.to):cap.has(khoa(id,m.to))))send(clients.get(m.to),{t:'rtc',from:id,sid:c.sid,data:m.data});return}
 if(m.t=='join'){
  if(ghe.busy(id))return err('Hãy rời phòng đua ghe trước');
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

const vao=ws=>{
 let c=null,count=0,dangVao=false;const reset=setInterval(()=>count=0,1000);
 ws.on('message',(raw,nhiPhan)=>{try{
  if(++count>120)return;if(nhiPhan)return c&&clients.get(c.id)===c&&chuyenTieng(c,raw);const m=JSON.parse(raw);
  if(c){if(clients.get(c.id)===c)return handle(c,m);return;}
  if(m.t!='hello'||dangVao)return;dangVao=true;
  moCua(m).catch(e=>{console.error('[VÀO]',e.message);ws.close(1013)}); // 1013: trình duyệt tự thử lại sau 2 giây
 }catch(e){console.error(e.message)}});
 async function moCua(m){
  if(kho.co){await kho.tim(khoaTen(String(m.name||'Bạn').trim().slice(0,16)||'Bạn'));if(ws.readyState!=1)return}
  let token=String(m.token||''),p=token&&q('SELECT * FROM players WHERE token=?').get(hash(token));
  let name=String(m.name||'Bạn').trim().slice(0,16)||'Bạn',home=null;const acc=m.pin!=null;
  if(acc){const r=dangNhap(name,String(m.pin),token,m.register===true,tenNhanVat(m.nick));if(r.loi){ws.send(JSON.stringify({t:'login_err',msg:r.loi,ma:r.ma}));return ws.close(4001)}
   p=r.p;token=r.token;name=r.nick;try{home=JSON.parse(r.home)}catch(e){}q('UPDATE players SET name=? WHERE id=?').run(name,p.id)}
  else if(q('SELECT 1 FROM accounts WHERE key=?').get(khoaTen(name)))return ws.close(4001); // khách không được mượn tên đã đăng ký
  else if(!p){token=crypto.randomUUID();q('INSERT INTO players(token,name) VALUES(?,?)').run(hash(token),name);p=q('SELECT * FROM players WHERE token=?').get(hash(token))}
  else q('UPDATE players SET name=? WHERE id=?').run(name,p.id);
  clients.get(p.id)?.ws.close(4000);cafeLeave(p.id);dua.roi(p.id);ghe.leave(p.id);
  clients.set(p.id,c={v2:m.v>=2?new Map():null,id:p.id,acc,sid:crypto.randomUUID().slice(0,8),mic:false,ws,name,gender:m.gender=='nam'?'nam':'nu',pos:null});
  send(c,{t:'me',name,home,id:p.id,token,money:p.money,ice:ICE,thoai:2});
  const r=roomOf(p.id);if(r){r.names[p.id]=name;show(r)}
  if(acc&&m.register===true)luuKho()}
 // không có dòng này thì một gói tin hỏng hoặc quá cỡ từ một người chơi làm sập cả server
 ws.on('error',e=>console.error('[ws]',e.message));
 // giữ kết nối và phát hiện máy đã mất mạng
 ws.song=true;ws.on('pong',()=>ws.song=true);
 const nhip=setInterval(()=>{if(!ws.song)return ws.terminate();ws.song=false;if(ws.readyState==1)ws.ping()},20000);
 ws.on('close',()=>{clearInterval(nhip);clearInterval(reset);if(c&&clients.get(c.id)==c){clients.delete(c.id);const r=roomOf(c.id);cafeLeave(c.id);dua.roi(c.id);ghe.leave(c.id);leave(c.id);if(r&&rooms.has(r.code))show(r)}})};
new WebSocketServer({server,maxPayload:16384}).on('connection',vao);
const kenh=require('./kenh.js')(vao); // máy không mở được WebSocket (iPhone với chứng chỉ tự ký) thì đi đường này
setInterval(()=>{capNhatKhu();const all=[...clients.values()].filter(c=>c.pos);
 for(const c of all)c.nhom=coNhom(c.id);ghepThoai(all);
 const nay=Date.now(),khu=new Map();for(const c of all){const ds=khu.get(c.pos.k);ds?ds.push(c):khu.set(c.pos.k,[c]);const p=c.pos; // soạn sẵn một lần cho mọi người nhận
  c.viTri=`${c.id},${Math.round(p.x*10)/10},${Math.round(p.y*10)/10},${p.d},"${p.f}",${p.w>0?1:0},${p.c}`;c.hoSo=JSON.stringify({id:c.id,sid:c.sid,name:c.name,gender:c.gender,mic:c.mic&&!c.nhom,look:p.look,task:p.task})}
 for(const c of all){const v=o=>cap.has(khoa(c.id,o.id)); // v: đang nối tiếng với mình
  // mạng người này đang nghẽn: bỏ lượt này để vị trí cũ không xếp hàng làm trễ thêm
  if(c.ws.readyState!=1||c.ws.bufferedAmount>32000)continue;
  const o_=(khu.get(c.pos.k.split('#')[0])||[]).filter(o=>o!=c);if(o_.length>30)o_.sort((a,b)=>v(b)-v(a)).length=30;
  if(c.v2){const k=c.pos.k.split('#')[0],moi=o_.filter(o=>c.v2.get(o.id)!==o.hoSo),con=new Set(o_.map(o=>o.id));for(const id of c.v2.keys())if(!con.has(id))c.v2.delete(id);for(const o of moi)c.v2.set(o.id,o.hoSo);
   const goi=`{"t":"w","n":${all.length},"k":${JSON.stringify(k)},"p":[${o_.map(o=>`[${o.viTri},${v(o)?1:0}]`).join()}]${moi.length?`,"a":[${moi.map(o=>o.hoSo).join()}]`:''}}`;
   if(goi!==c.goiCu||nay-c.luc>=1000){c.goiCu=goi;c.luc=nay;c.ws.send(goi)}continue}
  // trang mở từ trước lần cập nhật này vẫn nhận kiểu cũ
  const goi=JSON.stringify({t:'world',count:all.length,list:o_.map(o=>({id:o.id,sid:o.sid,name:o.name,gender:o.gender,mic:o.mic&&!o.nhom,v:v(o),...o.pos}))});
  // không ai đổi gì thì chỉ gửi lại mỗi giây một lần
  if(goi!==c.goiCu||nay-c.luc>=1000){c.goiCu=goi;c.luc=nay;c.ws.send(goi)}}},100);
// ghi lỗi vào Logs của Render thay vì tắt server giữa ván
process.on('uncaughtException',e=>console.error('[LỖI]',e));
process.on('unhandledRejection',e=>console.error('[LỖI]',e));
if(kho.co){kho.luu().then(()=>console.log('Kho tài khoản: đã nối Postgres'),e=>console.error('[KHO] không nối được:',e.message));let dangLuu=false;setInterval(()=>{if(!dangLuu){dangLuu=true;luuKho().finally(()=>dangLuu=false)}},3000); // lượt trước chưa xong thì bỏ lượt này
 // Render gửi SIGTERM trước khi tắt: lưu nốt rồi mới thoát
 for(const s of ['SIGTERM','SIGINT'])process.once(s,async()=>{await Promise.race([luuKho(),new Promise(r=>setTimeout(r,8000))]);process.exit(0)})}
else if(process.env.RENDER&&!process.env.DB)console.warn('CẢNH BÁO: chưa có DATABASE_URL, tài khoản người chơi sẽ mất khi máy chủ khởi động lại');
const CONG=+process.env.PORT||3000,CONG_S=process.env.HTTPS_PORT!=null?+process.env.HTTPS_PORT:CONG+443; // HTTPS_PORT=0 để tắt
server.listen(CONG,()=>console.log('Mở http://localhost:'+CONG));
// Bản https cho máy khác trong mạng dùng được mic. Host có sẵn https (Render, Railway) thì không cần tới, lỗi ở đây không làm hỏng game
if(CONG_S>0&&CONG_S<65536)try{const {layCert,ipMay}=require('./https.js'),{key,cert}=layCert(),s=require('https').createServer({key,cert},(q,r)=>kenh(q,r)||traLoi(q,r)),w=new WebSocketServer({server:s,maxPayload:16384}).on('connection',vao);
 w.on('error',()=>{});s.on('error',e=>{congHttps=0;console.log('Không mở được cổng https '+CONG_S+' ('+e.code+'), máy khác vào bằng http sẽ không bật được mic')});
 s.listen(CONG_S,()=>{congHttps=CONG_S;for(const ip of ipMay().slice(1))console.log(`Máy khác cùng Wi-Fi, dùng được mic: https://${ip}:${CONG_S} (trình duyệt cảnh báo thì bấm Nâng cao rồi Tiếp tục)`)})
}catch(e){console.log('Không chạy được https:',e.message)}
