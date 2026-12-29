// Đường kết nối dự phòng qua https thường, cho máy không mở được WebSocket.
// Safari trên iPhone chấp nhận chứng chỉ tự ký cho trang web nhưng vẫn từ chối WebSocket (wss) tới chính máy chủ đó.
// Máy khách (kenh.js): POST /kenh lấy mã; GET /kenh?k=mã giữ mở để nhận; POST /kenh?k=mã để gửi.
// Mỗi dòng là một mảng JSON các tin: chuỗi là tin chữ, {b:base64} là gói tiếng, {dong:mã} là bị đóng, {hoi:1} là hỏi còn sống không.
const {EventEmitter}=require('events'),crypto=require('crypto');
const MAX=16384,THAN=200000,CHO_MAX=200;
module.exports=vao=>{
 const ds=new Map();
 class Kenh extends EventEmitter{
  constructor(){super();this.k=crypto.randomUUID();this.readyState=1;this.ra=null;this.cho=[];ds.set(this.k,this);this.han=setTimeout(()=>this.het(),10000)}
  get bufferedAmount(){return this.ra?.writableLength||0}
  day(m){if(this.ra)this.ra.write(JSON.stringify([m])+'\n');else if(this.cho.length<CHO_MAX)this.cho.push(m)}
  send(d){if(this.readyState==1)this.day(typeof d=='string'?d:{b:Buffer.from(d).toString('base64')})}
  close(ma=1000){if(this.readyState!=1)return;this.day({dong:ma});this.het()}
  ping(){this.day({hoi:1})}
  terminate(){this.het()}
  het(){if(this.readyState==3)return;this.readyState=3;clearTimeout(this.han);clearInterval(this.nhip);ds.delete(this.k);this.ra?.end();this.emit('close')}
  mo(res){if(this.ra)return res.writeHead(409).end();clearTimeout(this.han);this.ra=res;
   res.writeHead(200,{'Content-Type':'application/octet-stream','Cache-Control':'no-store, no-transform','X-Accel-Buffering':'no'});
   res.write(' '.repeat(2048)+'\n'); // có trình duyệt giữ lại vài trăm byte đầu
   if(this.cho.length)res.write(JSON.stringify(this.cho.splice(0))+'\n');
   this.nhip=setInterval(()=>res.write('\n'),4000);res.on('close',()=>this.het())}
  nhan(tin){for(const m of tin){if(this.readyState!=1)return;
   if(typeof m=='string'){if(m.length<=MAX)this.emit('message',m,false)}
   else if(m?.con)this.emit('pong');
   else if(typeof m?.b=='string'&&m.b.length<=MAX)this.emit('message',Buffer.from(m.b,'base64'),true)}}
 }
 // Trả về true nếu yêu cầu là của kênh này
 return(req,res)=>{const u=new URL(req.url,'http://x');if(u.pathname!='/kenh')return false;
  const xong=(ma,d='')=>{res.writeHead(ma,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(d)},c=ds.get(u.searchParams.get('k'));
  if(req.method=='GET'){c?c.mo(res):xong(410);return true}
  if(req.method!='POST'){xong(405);return true}
  if(!u.searchParams.has('k')){req.resume();if([...ds.values()].filter(k=>!k.ra).length>=CHO_MAX)return xong(503),true;const k=new Kenh();vao(k);xong(200,JSON.stringify({k:k.k}));return true}
  if(!c){req.resume();xong(410);return true}
  const manh=[];let n=0;req.on('data',b=>{n+=b.length;if(n<=THAN)manh.push(b)});
  req.on('end',()=>{if(n>THAN)return xong(413);let tin;try{tin=JSON.parse(Buffer.concat(manh))}catch(e){}if(!Array.isArray(tin))return xong(400);c.nhan(tin);xong(200,'{}')});
  return true}};
