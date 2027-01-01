// Luật đua xe máy, dùng chung cho trình duyệt (duaxe.js) và máy chủ (server/duaxe.js).
// Đường đua, chướng ngại vật và xe máy tự chạy đều tính ra từ một số "hat": cùng số thì mọi máy trong phòng thấy y như nhau,
// không phải gửi qua mạng. Quãng đường z tính bằng đơn vị đường, x là chỗ trên mặt đường (-1 mép trái, 1 mép phải), t là giây từ lúc xuất phát.
const LUAT_DUA=(()=>{
const DOAN=200,SO_XE=6,TANG=1.35,TANG_LAU=1.7,NGA=1.25,kep=(v,a,b)=>v<a?a:v>b?b:v;
const MUC={
 de:{ten:'Dễ',v:4300,dai:1000,cong:1.7,doc:900,cach:[30,40],doi:.12,vat:['coc','coc','oga','nuoc','rom','ga'],tay:[.93,1.015],sot:.07,nghi:[2.5,4],thuong:[10000,5000,2000]},
 kho:{ten:'Khó',v:5600,dai:1650,cong:3.1,doc:1700,cach:[21,29],doi:.6,vat:['coc','oga','oga','nuoc','rom','chan','ga','ga','trau','xe'],tay:[.995,1.045],sot:.02,nghi:[.6,1.6],thuong:[30000,15000,5000]}};
// r: nửa bề ngang; giam: tốc độ còn lại sau khi đụng; nga: đụng là ngã xe
const VAT={coc:{ten:'cọc tiêu',r:.09,giam:.62},oga:{ten:'ổ gà',r:.15,giam:.55},nuoc:{ten:'vũng nước',r:.2,giam:.85,truot:1},rom:{ten:'đống rơm',r:.17,nga:1},
 chan:{ten:'rào chắn',r:.4,nga:1},ga:{ten:'con gà',r:.08,giam:.7,ngang:.5},trau:{ten:'con trâu',r:.24,nga:1,ngang:.3},xe:{ten:'xe tải đỗ',r:.24,nga:1},lixi:{ten:'bao lì xì',r:.15}};
const may=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

function duong(hat,muc){
 const M=MUC[muc],r=may(hat),cong=[],cao=[0],trong=(a,b)=>a+(b-a)*r(),them=(c,h,n)=>{for(let i=0;i<n;i++){const u=i/n,k=Math.min(1,Math.min(u,1-u)*4);cong.push(c*k*k*(3-2*k));cao.push(cao.at(-1)+h/n*(1-Math.cos(u*2*Math.PI)))}};
 them(0,0,36);let dau=r()<.5?-1:1;
 while(cong.length<M.dai-50){const n=Math.round(trong(45,95)),c=r()<.22?0:dau*trong(.45,1)*M.cong;if(c)dau=-dau;them(c,kep(trong(-1,1)*M.doc,-900-cao.at(-1),2400-cao.at(-1)),n)}
 them(0,-cao.at(-1),50+M.dai+40-cong.length+240);
 // chướng ngại vật: mỗi hàng luôn chừa chỗ lách qua
 const LAN=[-.72,-.24,.24,.72],vat=[];let i=44,hang=0;
 while(i<M.dai-14){const l=r()*4|0,loai=M.vat[r()*M.vat.length|0],z=i*DOAN,o=(loai,x)=>vat.push({loai,z,x,r:VAT[loai].r,w:trong(.7,1.2),p:r()*6.28});
  if(++hang%5==0)o('lixi',LAN[l]);
  else if(loai=='chan')o(loai,l<2?-.55:.55);
  else if(loai=='xe')o(loai,l<2?-.74:.74);
  else if(VAT[loai].ngang)o(loai,LAN[l]*.45);
  else{o(loai,LAN[l]);if(r()<M.doi)o(r()<.5?'coc':'oga',LAN[(l+1+(r()*3|0))%4])}
  i+=Math.round(trong(...M.cach))}
 vat.forEach((o,i)=>o.i=i);
 return{hat,muc,M,cong,cao,vat,dai:M.dai*DOAN}}
// gà và trâu đi qua đi lại nên chỗ đứng đổi theo thời gian
const cho=(o,t)=>{const n=VAT[o.loai].ngang;return n?o.x+n*Math.sin(t*o.w*(o.loai=='ga'?1.5:.6)+o.p):o.x};
const caoTai=(D,z)=>{const u=Math.max(0,z/DOAN),i=Math.min(D.cao.length-2,u|0);return D.cao[i]+(D.cao[i+1]-D.cao[i])*Math.min(1,u-i)};
const congTai=(D,z)=>D.cong[Math.max(0,z/DOAN|0)]||0;

const xe=x=>({z:0,x,v:0,nga:0,mien:0,tang:0,hop:1,truot:0,xong:0,iv:0});
// Một nhịp chạy của một xe; q={lai:-1..1, phanh, tang}. Trả về vật vừa đụng (nếu có)
function buoc(e,q,dt,t,D){
 const V=D.M.v;let dung=null;e.mien=Math.max(0,e.mien-dt);e.truot=Math.max(0,e.truot-dt);e.tang=Math.max(0,e.tang-dt);
 if(e.nga>0){e.nga-=dt;e.v=0;if(e.nga<=0){e.nga=0;e.mien=1.7;e.x=kep(e.x,-.8,.8)}return null}
 if(q.tang&&e.hop>0&&!e.tang&&!e.xong){e.hop--;e.tang=TANG_LAU}
 const ngoai=Math.abs(e.x)>1.04,dich=(e.xong?.3:q.toc||1)*V*(e.tang?TANG:1)*(ngoai?.42:1);
 e.v+=q.phanh?-V*1.1*dt:e.v<dich?Math.min(dich-e.v,V*(e.tang?.9:.42)*(1.15-.7*e.v/dich)*dt):-Math.min(e.v-dich,V*(ngoai?1.2:.5)*dt);e.v=Math.max(0,e.v);
 const u=e.v/V,lai=e.truot?q.lai*.25+Math.sin(t*9)*.55:q.lai;
 e.x=kep(e.x+(lai*1.75*Math.min(1,u*1.6)-congTai(D,e.z)*.2*u*u)*dt,-1.55,1.55);
 const z0=e.z;e.z+=e.v*dt;
 while(e.iv<D.vat.length&&D.vat[e.iv].z<=e.z){const o=D.vat[e.iv++],k=VAT[o.loai];if(o.z<=z0||Math.abs(e.x-cho(o,t))>o.r+.085)continue;
  if(o.loai=='lixi'){e.hop=Math.min(3,e.hop+1);dung=o;continue}if(e.mien||e.xong)continue;dung=o;
  if(k.nga){e.nga=NGA;e.v=0;e.tang=0;e.z=o.z+1;break}
  e.v*=k.giam;if(k.truot)e.truot=.75}
 if(!e.xong&&e.z>=D.dai)e.xong=t-(e.z-D.dai)/Math.max(1,e.v);
 return dung}

const choDung=i=>-.8+i*.32; // chỗ xếp hàng ở vạch xuất phát
// Mức xe tự chạy nằm ở MUC: tay = tốc độ so với tay ga tối đa của người chơi (trên 1 là nhanh hơn), sot = tỉ lệ không thấy vật cản, nghi = chờ bao lâu mới bấm tăng tốc.
// Xe máy tự chạy thứ k, chạy trước cả ván: z[], x[]... mỗi 0,1 giây một mẫu
function bot(D,k,cho9){
 const M=D.M,r=may(D.hat*31+k*977+5),e=xe(choDung(cho9)),toc=M.tay[0]+(M.tay[1]-M.tay[0])*((k*.37+r()*.35)%1),so={z:[],x:[],v:[],nga:[],tang:[]},bo=D.vat.map(()=>r()<M.sot),B=.05;let dich=e.x,doi=1+r()*2,nghi=M.nghi[0]+r()*M.nghi[1],het=0;
 for(let n=0;n<8000&&het<8;n++){const t=n*B;if(n%2==0){so.z.push(e.z);so.x.push(e.x);so.v.push(e.v);so.nga.push(e.nga);so.tang.push(e.tang)}
  if(e.xong)het+=B;const tam=Math.max(900,e.v*.95),chan=x=>{for(let i=e.iv;i<D.vat.length&&D.vat[i].z<e.z+tam;i++){const o=D.vat[i];if(o.loai!='lixi'&&!bo[i]&&Math.abs(x-cho(o,t+(o.z-e.z)/Math.max(e.v,900)))<o.r+.15)return true}return false};
  if((doi-=B)<0){doi=1.2+r()*2.4;dich=kep(e.x+(r()-.5)*.7,-.78,.78);const o=D.vat.slice(e.iv,e.iv+2).find(o=>o.loai=='lixi');if(o&&o.z<e.z+tam*2)dich=o.x}
  if(chan(dich)){let g9=9;for(let x=-.84;x<.9;x+=.12){const d=Math.abs(x-e.x);if(d<g9&&!chan(x)){g9=d;dich=x}}}
  nghi-=B;const tang=nghi<0&&e.hop>0&&Math.abs(congTai(D,e.z))<M.cong*.6;if(tang)nghi=TANG_LAU+M.nghi[0]+r()*M.nghi[1];
  const u=Math.max(.3,e.v/M.v);buoc(e,{lai:kep((dich-e.x)*5+congTai(D,e.z)*.115*u,-1,1),toc,tang},B,t+B,D)}
 return{tg:e.xong,...so}}
// chỗ của xe tự chạy lúc t
function luc(b,t){const u=kep(t*10,0,b.z.length-1),i=Math.min(b.z.length-2,u|0),k=u-i,n=(a)=>a[i]+(a[i+1]-a[i])*k;return{z:n(b.z),x:n(b.x),v:b.v[i],nga:b.nga[i],tang:b.tang[i]}}
return{DOAN,SO_XE,TANG,NGA,MUC,VAT,duong,cho,caoTai,congTai,xe,buoc,bot,luc,choDung}})();
if(typeof module!=='undefined'&&module.exports)module.exports=LUAT_DUA;
