// Chứng chỉ tự ký để chạy https trong mạng nhà: trình duyệt chỉ cho dùng mic ở https:// hoặc localhost.
// Không cần cài thêm gì; khoá nằm trong server/https-cert.json (không đưa lên git), đổi IP hoặc hết hạn thì tự tạo lại.
const crypto=require('crypto'),fs=require('fs'),os=require('os'),path=require('path');
const FILE=process.env.HTTPS_CERT||path.join(__dirname,'https-cert.json'),NGAY=86400000;
const der=(tag,...v)=>{const b=Buffer.concat(v),n=b.length,len=n<128?[n]:n<256?[0x81,n]:[0x82,n>>8,n&255];return Buffer.concat([Buffer.from([tag,...len]),b])};
const day=(...v)=>der(0x30,...v),oid=h=>der(6,Buffer.from(h,'hex')),chu=s=>der(0x0c,Buffer.from(s));
const gio=t=>der(0x17,Buffer.from(new Date(t).toISOString().replace(/^..|[-:T]|\.\d+/g,'')));
const AO=/vEthernet|VirtualBox|VMware|WSL|Hyper-V|docker/i; // card mạng ảo, máy khác không vào được
const ipMay=()=>[...new Set(['127.0.0.1',...Object.entries(os.networkInterfaces()).filter(([ten])=>!AO.test(ten)).flatMap(([,ds])=>ds).filter(a=>a.family=='IPv4'&&!a.internal).map(a=>a.address)])];
function taoCert(ips){
 const {privateKey,publicKey}=crypto.generateKeyPairSync('ec',{namedCurve:'prime256v1'}),kieu=day(oid('2a8648ce3d040302')),ten=day(der(0x31,day(oid('550403'),chu('Du xuan Viet Nam')))),so=crypto.randomBytes(12);so[0]=so[0]&0x7f|0x40;
 const den=Date.now()+800*NGAY,mo=(id,v)=>day(oid(id),der(4,v)),tenPhu=[der(0x82,Buffer.from('localhost')),...ips.map(i=>der(0x87,Buffer.from(i.split('.').map(Number))))];
 const than=day(der(0xa0,der(2,Buffer.from([2]))),der(2,so),kieu,ten,day(gio(Date.now()-NGAY),gio(den)),ten,publicKey.export({type:'spki',format:'der'}),
  der(0xa3,day(mo('551d13',day()),mo('551d11',day(...tenPhu)),mo('551d25',day(oid('2b06010505070301'))))));
 const cert=day(than,kieu,der(3,Buffer.from([0]),crypto.sign('sha256',than,privateKey)));
 return{ips,den,key:privateKey.export({type:'pkcs8',format:'pem'}),cert:`-----BEGIN CERTIFICATE-----\n${cert.toString('base64').match(/.{1,64}/g).join('\n')}\n-----END CERTIFICATE-----\n`}}
function layCert(){
 const ips=ipMay();let c=null;try{c=JSON.parse(fs.readFileSync(FILE,'utf8'))}catch(e){}
 if(c?.key&&c.cert&&c.den>Date.now()+NGAY&&ips.every(i=>c.ips?.includes(i)))return c;
 c=taoCert(ips);try{fs.writeFileSync(FILE,JSON.stringify(c),{mode:0o600})}catch(e){}return c}
module.exports={layCert,taoCert,ipMay};
