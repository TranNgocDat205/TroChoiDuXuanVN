// Kho tài khoản bền: máy chủ mất sạch data.db vẫn lấy lại được tài khoản, và không ghi đè tài khoản của người khác.
const assert=require('node:assert/strict'),{test}=require('node:test'),{DatabaseSync}=require('node:sqlite'),taoKho=require('../kho.js');
const COT=['key','name','nick','salt','pin','home','money','wins'];
const khoGia=()=>{const bang=new Map(),p={bang,loi:false,lan:0,async query(s,v){await null;if(p.loi)throw Error('mất mạng');if(/^SELECT/.test(s))return{rows:bang.has(v[0])?[{...bang.get(v[0]),money:String(bang.get(v[0]).money)}]:[]}; // Postgres trả BIGINT dạng chữ
 if(/^INSERT/.test(s)){p.lan++;const r=Object.fromEntries(COT.map((c,i)=>[c,v[i]])),cu=bang.get(r.key);if(!cu||cu.salt===r.salt)bang.set(r.key,r)}return{rows:[]}}};return p};
const mayChu=pool=>{const db=new DatabaseSync(':memory:');db.exec(`CREATE TABLE players(id INTEGER PRIMARY KEY,token TEXT UNIQUE,name TEXT,money INTEGER NOT NULL DEFAULT 50000,wins INTEGER NOT NULL DEFAULT 0);CREATE TABLE accounts(key TEXT PRIMARY KEY,player INTEGER UNIQUE,name TEXT,salt TEXT,pin TEXT,home TEXT,nick TEXT)`);
 return{db,kho:taoKho(db,pool),them(key,salt,money){const id=db.prepare('INSERT INTO players(name,money,wins) VALUES(?,?,2)').run(key,money).lastInsertRowid;db.prepare('INSERT INTO accounts(key,player,name,salt,pin,home,nick) VALUES(?,?,?,?,?,?,?)').run(key,id,key,salt,'bam','{"wall":1}','Bé '+key)},
  xem:key=>db.prepare('SELECT a.*,p.money,p.wins FROM accounts a JOIN players p ON p.id=a.player WHERE a.key=?').get(key)}};
test('không khai báo DATABASE_URL thì chạy như cũ',async()=>{const m=mayChu(null);assert.equal(m.kho.co,false);await m.kho.luu()});
test('mất data.db vẫn còn tài khoản, tiền, nhà',async()=>{const pool=khoGia(),a=mayChu(pool);a.them('an','s1',12345);await a.kho.luu();assert.equal(pool.lan,1);await a.kho.luu();assert.equal(pool.lan,1,'không đổi gì thì không ghi lại');
 a.db.exec('UPDATE players SET money=999');await a.kho.luu();
 const b=mayChu(pool);b.them('khac','s9',1);await Promise.all([b.kho.tim('an'),b.kho.tim('an')]);const r=b.xem('an');assert.equal(r.money,999);assert.equal(r.wins,2);assert.equal(r.pin,'bam');assert.equal(r.nick,'Bé an');assert.equal(r.home,'{"wall":1}');
 assert.equal(b.db.prepare('SELECT count(*) n FROM players').get().n,2,'vào hai lần cùng lúc không sinh hai người');await b.kho.tim('la');assert.equal(b.xem('la'),undefined)});
test('trùng tên với tài khoản đã có trong kho thì không ghi đè',async()=>{const pool=khoGia(),a=mayChu(pool),b=mayChu(pool);a.them('an','cua-a',500);await a.kho.luu();b.them('an','cua-b',1);await b.kho.luu();assert.equal(pool.bang.get('an').salt,'cua-a');assert.equal(pool.bang.get('an').money,500)});
test('kho mất mạng thì báo lỗi, có mạng lại thì lưu tiếp',async()=>{const pool=khoGia(),a=mayChu(pool);a.them('an','s1',7);pool.loi=true;await assert.rejects(a.kho.luu());await assert.rejects(a.kho.tim('binh'));pool.loi=false;await a.kho.luu();assert.equal(pool.bang.get('an').money,7)});
