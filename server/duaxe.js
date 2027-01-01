// Phòng đua xe máy ở bến xe. Máy chủ giữ danh sách phòng, phát số "hat" (sinh ra đường đua) và giờ xuất phát,
// chuyển vị trí giữa những người cùng phòng và chốt giờ về đích. Xe tự chạy do từng máy tính ra từ "hat" nên không cần gửi.
const LUAT=require('../web/js/tro-choi/luat-dua.js'),DEM=+process.env.DUA_DEM||4000,CHO_MUON=+process.env.DUA_CHO||30000,TOI_DA=240000;
module.exports=({clients,send,ban})=>{
const phong=new Map();let so=0; // mã -> {ma,chu,muc,bot,nguoi:Map(id->{cho,z,tg}),chay,van,hat,luc}
const cua=id=>[...phong.values()].find(p=>p.nguoi.has(id));
const kep=(v,a,b)=>Math.max(a,Math.min(b,v)),la=(v,m=1e6)=>Number.isFinite(v)?kep(v,-m,m):0;
function hien(p){const con=p.chay?p.luc-Date.now():null;
 for(const id of p.nguoi.keys())send(clients.get(id),{t:'dua',ma:p.ma,you:id,chu:p.chu,muc:p.muc,bot:p.bot,van:p.chay?p.van:0,hat:p.hat,con,
  nguoi:[...p.nguoi].map(([i,n])=>{const c=clients.get(i);return{id:i,name:c?.name,gender:c?.gender,look:c?.pos?.look,cho:n.cho,tg:n.tg||0}})})}
function roi(id){const p=cua(id);if(!p)return;p.nguoi.delete(id);if(!p.nguoi.size){clearTimeout(p.hen);return phong.delete(p.ma)}
 if(p.chu==id)p.chu=p.nguoi.keys().next().value;xongChua(p);hien(p)}
function dong(p){clearTimeout(p.hen);p.chay=false}
const xongChua=p=>{if(p.chay&&[...p.nguoi.values()].every(n=>n.tg))dong(p)};
const vaoDuoc=p=>!p.chay&&p.nguoi.size<LUAT.SO_XE;
function them(p,id){roi(id);const co=new Set([...p.nguoi.values()].map(n=>n.cho));let cho=0;while(co.has(cho))cho++;p.nguoi.set(id,{cho,z:0,tg:0});hien(p)}
function nhan(c,m){
 const id=c.id,p=cua(id),err=msg=>send(c,{t:'dua_err',msg}),nay=Date.now();
 if(m.t=='dua_roi')return roi(id);
 if(m.t=='dua_ds')return send(c,{t:'dua_ds',list:[...phong.values()].filter(vaoDuoc).slice(0,20).map(p=>({ma:p.ma,ten:clients.get(p.chu)?.name,muc:p.muc,so:p.nguoi.size}))});
 if(m.t=='dua_tao'||m.t=='dua_vao'){
  if(c.pos?.k!='station')return err('Hãy ra bến xe rồi vào đua');
  if(ban(id))return err('Hãy rời bàn bài trước rồi mới đua');
  if(m.t=='dua_tao'){if(!Object.hasOwn(LUAT.MUC,m.muc))return;const q={ma:++so,chu:id,muc:m.muc,bot:true,nguoi:new Map(),chay:false,van:0,hat:0,luc:0};phong.set(q.ma,q);return them(q,id)}
  const q=phong.get(m.ma);if(q&&q==p)return hien(q);if(!q)return err('Phòng này không còn nữa');if(!vaoDuoc(q))return err(q.chay?'Phòng này vừa xuất phát':'Phòng đã đủ xe');return them(q,id)}
 if(!p)return;const toi=p.nguoi.get(id);
 if(m.t=='dua_ru'){if(nay-(c.ruAt||0)<20000)return err('Vừa rủ rồi, chờ một chút nhé');if(p.chay)return;c.ruAt=nay;for(const o of clients.values())if(!p.nguoi.has(o.id))send(o,{t:'dua_moi',ten:c.name,muc:p.muc});return err('Đã rủ mọi người đang chơi')}
 if(m.t=='dua_chinh'){if(p.chu!=id||p.chay||!Object.hasOwn(LUAT.MUC,m.muc))return;p.muc=m.muc;p.bot=!!m.bot;return hien(p)}
 if(m.t=='dua_chay'){if(p.chu!=id||p.chay)return;if(p.nguoi.size<2&&!p.bot)return err('Cần ít nhất hai người, hoặc cho thêm xe tự chạy');
  for(const n of p.nguoi.values())n.z=n.tg=0;p.chay=true;p.van++;p.hat=Math.random()*2**31|0;p.luc=nay+DEM;p.dai=LUAT.duong(p.hat,p.muc).dai;clearTimeout(p.hen);p.hen=setTimeout(()=>{dong(p);hien(p)},TOI_DA);return hien(p)}
 const qua=(nay-p.luc)/1000,nhanh=LUAT.MUC[p.muc].v*LUAT.TANG;if(!p.van||qua<-1)return;
 // không ai đi nhanh hơn tốc độ tối đa của xe
 if(m.t=='dua_vt'){toi.z=kep(la(m.z),0,Math.max(0,qua+1.5)*nhanh);const tin={t:'dua_vt',id,tm:la(m.tm),z:toi.z,x:kep(la(m.x),-2,2),v:kep(la(m.v),0,nhanh),n:kep(la(m.n),0,LUAT.NGA),b:kep(la(m.b),0,9)};for(const i of p.nguoi.keys())if(i!=id)send(clients.get(i),tin);return}
 if(m.t=='dua_dich'){if(!p.chay||toi.tg||!(m.tg>=p.dai/nhanh)||m.tg>qua+1.5||toi.z<p.dai-nhanh*2)return;
  const dau=![...p.nguoi.values()].some(n=>n.tg);toi.tg=m.tg;if(dau){clearTimeout(p.hen);p.hen=setTimeout(()=>{dong(p);hien(p)},CHO_MUON)}xongChua(p);return hien(p)}}
return{nhan,roi,busy:id=>!!cua(id)}};
