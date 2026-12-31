// Kho tài khoản bền: host như Render xoá ổ đĩa mỗi lần khởi động lại nên data.db mất theo, người chơi phải đăng ký lại.
// Khai báo DATABASE_URL (Postgres) thì mỗi tài khoản có một bản ở đó; data.db chỉ còn là bản dùng tạm lúc máy chủ đang chạy.
const BANG=`CREATE TABLE IF NOT EXISTS du_xuan_tai_khoan(key TEXT PRIMARY KEY,name TEXT NOT NULL,nick TEXT,salt TEXT NOT NULL,pin TEXT NOT NULL,home TEXT,money BIGINT NOT NULL,wins INTEGER NOT NULL,luc TIMESTAMPTZ NOT NULL DEFAULT now())`;
// cùng tên mà khác salt là tài khoản của người khác: không bao giờ ghi đè
const GHI=`INSERT INTO du_xuan_tai_khoan AS t(key,name,nick,salt,pin,home,money,wins) VALUES($1,$2,$3,$4,$5,$6,$7,$8)
ON CONFLICT(key) DO UPDATE SET nick=excluded.nick,home=excluded.home,money=excluded.money,wins=excluded.wins,luc=now() WHERE t.salt=excluded.salt`;
const COT=['key','name','nick','salt','pin','home','money','wins'];
module.exports=(db,pool)=>{
 if(!pool)return{co:false,tim:()=>{},luu:async()=>{}};
 const daGui=new Map(),q=s=>db.prepare(s),dong=r=>COT.map(c=>c=='money'||c=='wins'?Number(r[c]):r[c]??null);
 let taoBang,dangLuu=null;
 const san=()=>taoBang??=pool.query(BANG).catch(e=>{taoBang=null;throw e});
 // tài khoản máy chủ này chưa biết thì hỏi kho rồi chép về
 async function tim(key){
  if(q('SELECT 1 FROM accounts WHERE key=?').get(key))return;
  await san();const r=(await pool.query('SELECT * FROM du_xuan_tai_khoan WHERE key=$1',[key])).rows[0];
  if(!r||q('SELECT 1 FROM accounts WHERE key=?').get(key))return; // trong lúc chờ đã có người khác chép về
  const id=q('INSERT INTO players(name,money,wins) VALUES(?,?,?)').run(r.nick||r.name,Number(r.money),Number(r.wins)).lastInsertRowid;
  q('INSERT INTO accounts(key,player,name,salt,pin,home,nick) VALUES(?,?,?,?,?,?,?)').run(key,id,r.name,r.salt,r.pin,r.home,r.nick);
  daGui.set(key,JSON.stringify(dong(r)))}
 async function ghi(){
  await san();
  for(const r of q('SELECT a.key,a.name,a.nick,a.salt,a.pin,a.home,p.money,p.wins FROM accounts a JOIN players p ON p.id=a.player').all()){
   const d=dong(r),s=JSON.stringify(d);if(daGui.get(r.key)===s)continue;await pool.query(GHI,d);daGui.set(r.key,s)}}
 // các lần lưu nối đuôi nhau, lần sau luôn thấy dữ liệu mới nhất
 const luu=()=>dangLuu=(dangLuu||Promise.resolve()).catch(()=>{}).then(ghi);
 return{co:true,tim,luu}};
