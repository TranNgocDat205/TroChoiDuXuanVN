// Đua xe máy ở bến xe: đua với xe tự chạy hoặc với người chơi khác, nhìn từ phía sau xe. Luật và đường đua nằm trong luat-dua.js.
// Mỗi máy tự tính xe của mình rồi báo vị trí 10 lần mỗi giây; máy chủ (server/duaxe.js) giữ phòng, giờ xuất phát và giờ về đích.
globalThis.DUA=(viet=>{
const X=LUAT_DUA,SAN=[785,622],RW=700,F=520,SAU=900,CAMH=430,TY=1.57,kep=(v,a,b)=>v<a?a:v>b?b:v,em=(a,b,dt,ms)=>a+(b-a)*(1-Math.exp(-dt*1000/ms));
const MAU=['#f43b47','#36aef2','#ffb52e','#35c48d','#a47cf3','#ff7fb0'],BOT=[['Anh Ba Phở',4],['Chú Tư Lốp',7],['Chị Bảy Hoa',1],['Bác Năm Rơm',9],['Cô Út Kẹo',5]];
const nghin=n=>n.toLocaleString('vi-VN')+'đ',phut=s=>`${s/60|0}:${(s%60).toFixed(1).padStart(4,'0')}`,gui=m=>globalThis.NET?.send(m),coMang=()=>!!globalThis.NET?.ready();

// ===== Khung =====
const lop=el('div','');lop.id='dua-game';lop.hidden=true;lop.setAttribute('role','dialog');lop.setAttribute('aria-modal','true');lop.setAttribute('aria-label','Đua xe máy');
const cg=el('canvas',''),gx=cg.getContext('2d'),bang=el('div',''),lai9=el('div','','<b>◀</b><b>▶</b>'),nTang=el('button',''),nPhanh=el('button','','Phanh');bang.id='dua-bang';lai9.id='dua-lai';nTang.id='dua-tang';nPhanh.id='dua-phanh';nTang.type=nPhanh.type='button';lai9.setAttribute('aria-label','Rẽ trái, rẽ phải');
lop.append(cg,exitBtn('Rời đua',()=>roi()),lai9,nPhanh,nTang,bang);document.body.append(lop);
// pha: '' đóng | 'menu' | 'phong' (chờ trong phòng) | 'chay' | 'ket'
let pha='',muc='de',D=null,toi=null,T=0,moc=0,online=false,xe9=[],phong=null,cuoi=0,raf4=0,rung=0,hat=[],chu=[],da=new Map(),lac=0,guiLuc=0,dem=0,hangCu=0,thuongDa=false,troi=0,kq='',W=960,H=540,k=1,kd=1,dsKet=null,canhKey='';
const giu={},cham={lai:0,phanh:0,tang:0};
const nutB=(t,f,chinh)=>{const b=btn(t,f);b.className=chinh?'primary-btn':'subtle-btn';return b};
const hang=(...n)=>{const d=el('div','');d.className='hang';d.append(...n);return d},chuB=(the,cls,s)=>{const d=el(the,'');d.className=cls;d.textContent=s;return d};
function hien(ten,...phan){bang.replaceChildren(chuB('h3','',ten),...phan);bang.hidden=false;nutChay()}
function nutChay(){const c=pha=='chay';lai9.hidden=nPhanh.hidden=nTang.hidden=!c;lop.classList.toggle('dang-chay',c)}

// ===== Bảng chọn =====
function mo(){if(open||next)return;ANHDUNG.tai('dua-xe');open=true;keys.l=keys.r=keys.u=keys.d=0;v=vy=0;lop.hidden=false;cuoi=0;canhNen();menu();if(!raf4)raf4=requestAnimationFrame(vong)}
function dong(){if(phong){phong=null;gui({t:'dua_roi'})}tatMay();lop.hidden=true;pha='';online=false;open=false;nhaHet();keys.l=keys.r=keys.u=keys.d=0}
function roi(){if(pha!='chay')return dong();askLeave(online?'Rời bây giờ là bỏ cuộc, những người khác vẫn đua tiếp.':'Chặng đang đua sẽ bị bỏ, không tính lì xì.',dong)}
// phía sau bảng chọn là cảnh đường đua trôi chậm
function canhNen(){D=X.duong(20270206,muc);toi=null;xe9=[];hat=[];chu=[];da=new Map();T=0;troi=30*X.DOAN;canhKey=''}
const TA={de:'Đường ngắn, cua thoai thoải, ít chướng ngại vật.',kho:'Đường dài, cua gắt, dốc cao, thêm trâu, rào chắn, xe tải đỗ.'};
function chonMuc(doi,khoa){const d=el('div','');d.className='muc';for(const m in X.MUC){const b=nutB('',()=>doi(m),m==muc);b.append(chuB('b','','Mức '+X.MUC[m].ten.toLowerCase()),chuB('span','',TA[m]));b.setAttribute('aria-pressed',m==muc);b.disabled=!!khoa;d.append(b)}return d}
function menu(loi=''){pha='menu';online=false;phong=null;
 const ul=el('ul','',(document.body.classList.contains('touch')?['Xe tự lên ga. Bấm giữ ◀ ▶ để lách, bấm Phanh để đi chậm.','Nút Tăng tốc cho xe vọt lên. Nhặt bao lì xì trên đường để có thêm lượt.']:['Xe tự lên ga. Phím ◀ ▶ (hoặc A, D) để lách, phím ▼ (S) để phanh.','Phím cách hoặc E để tăng tốc. Nhặt bao lì xì trên đường để có thêm lượt.']).concat('Ổ gà, cọc tiêu, gà làm xe chậm lại. Rơm, trâu, rào chắn, xe tải thì ngã xe.').map(s=>`<li>${s}</li>`).join('')),n=HOIXUAN.conLuot('dua');
 hien('Đua xe máy',chonMuc(m=>{muc=m;canhNen();menu()}),ul,chuB('p','thuong',loi||`Về nhất ${nghin(X.MUC[muc].thuong[0])} lì xì. ${n?`Còn ${n} lượt thưởng đầy đủ.`:'Hết lượt thưởng đầy đủ, đua tiếp được thưởng ít hơn.'}`),hang(nutB('Đua với máy',duaMay,1),nutB('Đua với người chơi',tim),nutB('Để sau',dong)))}

// ===== Phòng đua online =====
function tim(){if(!coMang())return menu(location.protocol.startsWith('http')?'Chưa kết nối được máy chủ, thử lại sau vài giây hoặc đua với máy.':'Hãy mở game bằng địa chỉ của máy chủ để đua với người khác.');gui({t:'dua_ds'});pha='menu';dsPhong([])}
function dsPhong(ds){const d=el('div','');d.className='ds';if(!ds.length)d.append(chuB('p','thuong','Chưa có phòng nào đang chờ. Tạo phòng rồi rủ mọi người nhé!'));
 for(const p of ds){const r=el('div','');r.className='dong';r.append(chuB('span','',`${p.ten} · mức ${X.MUC[p.muc].ten.toLowerCase()} · ${p.so}/${X.SO_XE} người`),nutB('Vào',()=>gui({t:'dua_vao',ma:p.ma}),1));d.append(r)}
 hien('Đua với người chơi',d,hang(nutB(`Tạo phòng mức ${X.MUC[muc].ten.toLowerCase()}`,()=>gui({t:'dua_tao',muc}),1),nutB('Tải lại',tim),nutB('Quay lại',()=>menu())))}
function choPhong(loi=''){pha='phong';online=true;const p=phong,chuP=p.chu==p.you,d=el('div','');d.className='ds';
 p.nguoi.forEach(n=>{const r=el('div','');r.className='dong';const c=el('i','background:'+MAU[n.cho]);r.append(c,chuB('span','',n.name+(n.id==p.you?' (bạn)':'')+(n.id==p.chu?' · chủ phòng':'')));d.append(r)});
 const them=X.SO_XE-p.nguoi.length,bot=nutB(p.bot?`Có thêm ${them} xe máy tự chạy`:'Chỉ người chơi, không có xe tự chạy',()=>gui({t:'dua_chinh',muc:p.muc,bot:!p.bot}));bot.setAttribute('aria-pressed',p.bot);bot.disabled=!chuP;
 const du=p.bot||p.nguoi.length>1,di=nutB('Xuất phát',()=>gui({t:'dua_chay'}),1);di.disabled=!du;
 hien('Phòng đua',chonMuc(m=>gui({t:'dua_chinh',muc:m,bot:p.bot}),!chuP),d,bot,chuB('p','thuong',loi||(chuP?du?'Đủ xe rồi, bấm Xuất phát khi mọi người sẵn sàng.':'Cần ít nhất hai người, hoặc cho thêm xe tự chạy.':'Chờ chủ phòng bấm Xuất phát.')),
  hang(...(chuP?[di]:[]),nutB('Rủ mọi người',()=>gui({t:'dua_ru'})),nutB('Rời phòng',()=>{phong=null;gui({t:'dua_roi'});canhNen();menu()})))}
function nhan(m){
 if(m.t=='dua_moi')return window.duToast?.(`${m.ten} rủ đua xe máy (mức ${X.MUC[m.muc]?.ten.toLowerCase()}). Ra bến xe, đứng cạnh cổng đua để vào.`,'',7000);
 if(lop.hidden){if(m.t=='dua')gui({t:'dua_roi'});return}
 if(m.t=='dua_ds')return pha=='menu'&&dsPhong(m.list);
 if(m.t=='dua_err'){if(phong&&pha=='phong')return choPhong(m.msg);if(pha=='menu')return menu(m.msg);return}
 if(m.t=='dua_vt'){const e=xe9.find(e=>e.id==m.id);if(!e||!online)return;const cu=e.tin?doan(e,T):null;e.tin=m;if(cu){const p=doan({...e,ez:0,ex:0},T);e.ez=cu.z-p.z;e.ex=cu.x-p.x;if(Math.abs(e.ez)>2500)e.ez=0}e.el=T;return}
 if(m.t!='dua')return;
 const cu=phong;phong=m;muc=m.muc;
 if(m.van&&m.van!=cu?.van&&m.con!=null)return batDau(m.hat,m.muc,m.con,m);
 if(pha=='chay'||pha=='ket'){xe9=xe9.filter(e=>e.bot||e.toi||m.nguoi.some(n=>n.id==e.id));for(const n of m.nguoi){const e=xe9.find(e=>e.id==n.id);if(e&&n.tg)e.tg=n.tg}if(pha=='ket'){ketQua()}return}
 if(cu?.muc!=muc||pha!='phong'){D=null;canhNen()}choPhong()}
function mat(){if(lop.hidden||!online)return;phong=null;online=false;nhaHet();tatMay();canhNen();menu('Mất kết nối với máy chủ nên chặng đua dừng lại.')}
// vị trí người khác lúc này: đoán tiếp từ tin mới nhất, sai lệch thì kéo về dần
function doan(e,t){const m=e.tin;if(!m)return{z:0,x:X.choDung(e.cho),v:0,nga:0,tang:0};const tre=kep(t-m.tm,0,.7),g9=Math.exp(-(t-(e.el??t))/.16);return{z:m.z+(m.n?0:m.v*tre)+(e.ez||0)*g9,x:m.x+(e.ex||0)*g9,v:m.v,nga:m.n?Math.max(0,m.n-tre):0,tang:m.b}}

// ===== Vào cuộc =====
function duaMay(){online=false;phong=null;batDau(Math.random()*2**31|0,muc,3400)}
function batDau(hat9,muc9,con,p){D=X.duong(hat9,muc9);muc=muc9;online=!!p;moc=performance.now()+con;T=-con/1000;da=new Map();hat=[];chu=[];rung=0;lac=0;guiLuc=0;hangCu=0;dem=9;thuongDa=false;kq='';canhKey='';
 const ds=p?p.nguoi:[{id:0,name:pname||'Bạn',cho:2}],you=p?p.you:0;xe9=ds.map(n=>({...n,toi:n.id==you,ten:n.name}));toi=xe9.find(e=>e.toi);toi.xe=X.xe(X.choDung(toi.cho));toi.lai=0;
 if(!p||p.bot){const trong=[0,1,2,3,4,5].filter(c=>!xe9.some(e=>e.cho==c));trong.forEach((c,i)=>{const b=X.bot(D,i,c);xe9.push({bot:b,cho:c,ten:BOT[i][0],n:BOT[i][1],tg:0,gio:b.tg})})}
 pha='chay';nhaHet();bang.hidden=true;nutChay();nTang.textContent='Tăng tốc';document.activeElement?.blur?.()}
const viTri=e=>e.toi?e.xe:e.bot?X.luc(e.bot,Math.max(0,T)):doan(e,T);
const thuTu=()=>xe9.map(e=>{const p=e.p||viTri(e),g9=e.bot?(T>=e.gio&&e.gio?e.gio:0):e.tg||0;return{e,z:p.z,tg:g9}}).sort((a,b)=>(a.tg||1e9)-(b.tg||1e9)||b.z-a.z);
function veDich(){const tg=toi.xe.xong;toi.tg=tg;pha='ket';nhaHet();nutChay();if(online)gui({t:'dua_dich',tg});HOIXUAN.keu('choe',0,.5);tung(W/2,H*.42,46);
 if(!online)trao();setTimeout(()=>pha=='ket'&&ketQua(),online?500:900)}
function trao(){if(thuongDa)return;thuongDa=true;const ds=thuTu(),i=ds.findIndex(o=>o.e==toi),tien=i<ds.length-1?D.M.thuong[i]||0:0,r=HOIXUAN.thuong('dua',tien,false);kq=r.that?`+${nghin(r.that)} lì xì${r.it?' (đã quá 3 lượt nên thưởng ít hơn)':''}`:'Chưa có lì xì chặng này';if(!i)[72,76,79,84].forEach((n,j)=>HOIXUAN.keu('tranh',n,.4,j*.08))}
function ketQua(){if(online&&phong?.nguoi.find(n=>n.id==phong.you)?.tg)trao();
 dsKet=el('div','');dsKet.className='ds';const i=lapKet();
 hien(!i?'Về nhất!':`Về thứ ${i+1}`,dsKet,chuB('p','tien',kq||'Đang tính kết quả...'),online?hang(nutB('Đua tiếp',()=>{canhNen();choPhong()},1),nutB('Rời đua',dong)):hang(nutB('Đua lại',duaMay,1),nutB('Đổi mức',()=>{canhNen();menu()}),nutB('Rời đua',dong)))}
// bảng kết quả, làm lại mỗi nửa giây trong lúc còn xe chưa về
function lapKet(){const ds=thuTu(),d=dsKet;d.replaceChildren();ds.forEach((o,j)=>{const r=el('div','');r.className='dong'+(o.e==toi?' minh':'');r.append(el('i','background:'+MAU[o.e.cho]),chuB('span','',`${j+1}. ${o.e.ten}${o.e==toi?' (bạn)':''}`),chuB('b','',o.tg?phut(o.tg):'đang chạy'));d.append(r)});return ds.findIndex(o=>o.e==toi)}

// ===== Tiếng máy xe =====
let may9=null;
function tiengMay(){const e=toi?.xe;if(!ac||ac.state!='running')return;
 if(!may9){const a=ac.createOscillator(),b=ac.createOscillator(),l=ac.createBiquadFilter(),v9=ac.createGain();a.type='sawtooth';b.type='square';l.type='lowpass';l.frequency.value=520;v9.gain.value=0;a.connect(l);b.connect(l);l.connect(v9).connect(ac.destination);a.start();b.start();may9={a,b,l,v9}}
 const u=e.v/D.M.v,so=Math.min(3,u*4|0),f=48+(u*4-so)*34+so*13+(e.tang?22:0),t=ac.currentTime;may9.a.frequency.setTargetAtTime(f,t,.05);may9.b.frequency.setTargetAtTime(f/2,t,.05);may9.l.frequency.setTargetAtTime(380+u*650,t,.08);
 may9.v9.gain.setTargetAtTime((e.nga?.008:.022+u*.02)*(globalThis.NET?.coMic?.()?.35:1),t,.08)}
function tatMay(){if(!may9)return;const m=may9;may9=null;m.v9.gain.setTargetAtTime(0,ac.currentTime,.08);setTimeout(()=>{m.a.stop();m.b.stop();m.v9.disconnect()},500)}

// ===== Điều khiển =====
function nhaHet(){for(const p in giu)giu[p]=0;cham.lai=cham.phanh=cham.tang=0;lai9.dataset.ben=''}
addEventListener('keydown',e=>{if(lop.hidden||ask.style.display=='flex'||e.key=='Tab')return;e.stopImmediatePropagation();
 if(e.key=='Escape'){e.preventDefault();return roi()}if(pha!='chay'){if(!['Enter',' '].includes(e.key))e.preventDefault();return}
 if(e.ctrlKey||e.altKey||e.metaKey)return;e.preventDefault();const p=phimBam(e),h=map[p];if(h)giu[h]=1;else if(p=='e'||e.key==' '||e.key=='Enter')giu.t=1},true);
addEventListener('keyup',e=>{const p=phimBam(e),h=map[p];if(h)giu[h]=0;else if(p=='e'||e.key==' '||e.key=='Enter')giu.t=0;if(!lop.hidden&&pha=='chay')e.stopImmediatePropagation()},true);
addEventListener('blur',nhaHet);
// hai nút rẽ nằm liền nhau: trượt ngón từ nút này sang nút kia vẫn ăn
const benLai=e=>{cham.lai=e.offsetX<lai9.clientWidth/2?-1:1;lai9.dataset.ben=cham.lai<0?'l':'r'};
lai9.onpointerdown=e=>{e.preventDefault();try{lai9.setPointerCapture(e.pointerId)}catch(q){}lai9.id9=e.pointerId;benLai(e)};lai9.onpointermove=e=>{if(cham.lai&&e.pointerId==lai9.id9)benLai(e)};
lai9.onpointerup=lai9.onpointercancel=lai9.onlostpointercapture=e=>{if(e.pointerId==lai9.id9){cham.lai=0;lai9.dataset.ben=''}};
for(const [b,n] of [[nPhanh,'phanh'],[nTang,'tang']]){b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(q){}cham[n]=1};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>cham[n]=0}
for(const b of [cg,lai9,nPhanh,nTang])b.oncontextmenu=e=>e.preventDefault();

// ===== Từng nhịp =====
const bay=(s,c='#fff',z=30)=>chu.push({s,c,z,t:0}),tung=(a,b,n=20,mau=['#ff2e3f','#ffc83d','#fff','#2bb673'],luc=300)=>{for(let i=0;i<n;i++){const u=Math.random()*6.28,z=luc*(.35+Math.random()*.65);hat.push({a,b,x:Math.cos(u)*z,y:Math.sin(u)*z-luc*.6,c:mau[i%mau.length],r:3+Math.random()*4,t:0,l:.7+Math.random()*.6,q:Math.random()*6})}};
const DUNG={coc:['Đụng cọc!',['#ff7a1a','#fff']],oga:['Ổ gà!',['#8a7a6a','#5a4a40']],nuoc:['Trượt nước!',['#8fd8ff','#d8f3ff']],rom:['Ngã vào rơm!',['#e8c630','#d9a531']],chan:['Đụng rào!',['#e0182d','#fff']],ga:['Quác!',['#fff','#e8a03a','#c4501f']],trau:['Đụng trâu!',['#5d5d6a','#fff']],xe:['Đụng xe tải!',['#2456b8','#fff']],lixi:['+1 tăng tốc',['#ffc83d','#e0182d']]};
function nhip(dt){const e=toi.xe,sang=(giu.r?1:0)-(giu.l?1:0)||cham.lai;toi.lai=em(toi.lai,pha=='chay'?sang:0,dt,sang?70:55);
 const q={lai:toi.lai,phanh:giu.d||cham.phanh,tang:giu.t||cham.tang};if(e.xong){q.lai=kep(-e.x*2+X.congTai(D,e.z)*.06,-1,1);q.phanh=q.tang=0}
 const co=e.tang,o=X.buoc(e,q,dt,T,D);if(e.tang>co&&!co){HOIXUAN.keu('choe',0,.25);bay('Vọt lên!','#ffe28a',32)}
 if(o){const [s,mau]=DUNG[o.loai],nga=e.nga>0;da.set(o.i,T);bay(s,o.loai=='lixi'?'#ffe28a':'#fff',nga?38:30);tung(W/2+(e.x-lac)*200,H*.8,nga?34:18,mau,nga?420:300);if(o.loai=='lixi')HOIXUAN.keu('xu',84,.4);else{rung=nga?22:11;HOIXUAN.keu(o.loai=='nuoc'?'senh':'cai',0,nga?.8:.5);if(nga)HOIXUAN.keu('phao',0,.4)}}
 // chạm xe khác: đẩy nhau sang bên, không xuyên qua
 if(!e.nga&&!e.mien&&!e.xong)for(const r of xe9){if(r==toi)continue;const p=r.p;if(!p||p.nga)continue;const a=p.z-e.z,b=e.x-p.x;if(Math.abs(a)<110&&Math.abs(b)<.17){e.x+=(b<0?-1:1)*(.17-Math.abs(b))*Math.min(1,dt*9);if(a>30&&e.v>p.v)e.v=em(e.v,p.v,dt,160)}}}
function vong(t){if(lop.hidden)return raf4=0;raf4=requestAnimationFrame(vong);
 const dt=Math.min(.25,Math.max(0,(t-(cuoi||t-16))/1000));cuoi=t;const w=lop.clientWidth,h=lop.clientHeight;if(!w||!h)return;
 const q=Math.min(devicePixelRatio||1,1.5);if(cg.width!=Math.round(w*q)||cg.height!=Math.round(h*q)){cg.width=Math.round(w*q);cg.height=Math.round(h*q)}
 k=Math.min(w/700,h/540);W=w/k;H=h/k;kd=k*q;
 if(pha=='chay'||pha=='ket'){
  // đua với máy thì bảng hỏi rời làm game tạm dừng; đua với người thì giờ chung vẫn chạy
  const dung=!online&&(ask.style.display=='flex'),T0=T;if(online)T=(performance.now()-moc)/1000;else if(!dung)T+=dt;
  const con=Math.ceil(-T);if(con!=dem&&con<=3&&con>=0){dem=con;con?HOIXUAN.keu('mo',0,.6):(HOIXUAN.keu('cai',0,.8),HOIXUAN.keu('choe',0,.4));bay(con?String(con):'Xuất phát!',con?'#fff':'#ffe28a',con?90:64)}
  for(const e of xe9)if(!e.toi)e.p=viTri(e);toi.p=toi.xe;
  if(T>0&&!dung){let con9=Math.min(dt,T-Math.max(0,T0));const Tn=T,n=Math.ceil(con9*60);for(let i=0;i<n;i++){T=Tn-con9*(1-(i+1)/n);nhip(con9/n)}T=Tn}
  if(pha=='chay'&&toi.xe.xong)veDich();
  if(pha=='ket'&&!bang.hidden&&dsKet&&(T*2|0)!=(T0*2|0))lapKet();
  if(pha=='chay'&&T>0&&online&&T-guiLuc>.1||online&&pha=='ket'&&T-guiLuc>.25){guiLuc=T;const e=toi.xe;gui({t:'dua_vt',tm:+T.toFixed(3),z:Math.round(e.z),x:+e.x.toFixed(3),v:Math.round(e.v),n:+e.nga.toFixed(2),b:+e.tang.toFixed(2)})}
  tiengMay();if(pha=='chay')nTang.textContent=`Tăng tốc ×${toi.xe.hop}`,nTang.classList.toggle('het',!toi.xe.hop)}
 else{troi+=dt*1500;if(troi>D.dai-60*X.DOAN)troi=30*X.DOAN;T+=dt}
 rung=em(rung,0,dt,130);
 g=gx;try{g.setTransform(k*q,0,0,k*q,Math.round((Math.random()-.5)*rung*q),Math.round((Math.random()-.5)*rung*q));ve(t,dt)}finally{g=main}}

// ===== Vẽ =====
const kho=new Map(); // hình vẽ sẵn của cảnh ven đường và xe
function anh(ten,x0,y0,w,h,f,r=1.4){let a=kho.get(ten);if(!a){const c=document.createElement('canvas');c.width=Math.ceil(w*r);c.height=Math.ceil(h*r);const cu=g;g=c.getContext('2d');g.setTransform(r,0,0,r,-x0*r,-y0*r);try{f()}finally{g=cu}kho.set(ten,a={c,x0,y0,w,h})}return a}
const chuV=(s,a,b,z,c)=>{g.lineJoin='round';g.font=phong9(s,z,z>=26&&!/\d/.test(s)?'Lobster':'');g.textAlign='center';g.strokeStyle='#4a1d12';g.lineWidth=z*.18;g.strokeText(s,a,b);g.fillStyle=c;g.fillText(s,a,b)};
const V=CANHVE;
// Cảnh ven đường dùng ảnh dựng sẵn, thu về đúng chiều cao cũ; chưa tải xong thì vẽ hình 2D
const dung9=(ma,cu,cao)=>{const o=ANHDUNG.hop(ma,'dua-xe');if(!o)return cu();const k9=cao/-o[1];return anh('3d-'+ma,o[0]*k9-2,o[1]*k9-2,o[2]*k9+4,o[3]*k9+4,()=>ANHDUNG.ve(ma,0,0,k9,'dua-xe'),cao>400?.55:1.4)};
const CANH={
 dao:()=>dung9('dao',()=>anh('dao',-92,-206,184,214,V.cayDao),190),
 mai:()=>dung9('mai',()=>anh('mai',-92,-206,184,214,()=>{g.scale(1.22,1.22);g.translate(0,-322);veCay(0,'#ffd60a')}),190),
 dua:()=>dung9('dua',()=>anh('dua',-116,-322,232,330,V.cayDua),330),
 tre:()=>dung9('tre',()=>anh('tre',-88,-250,176,258,V.bamboo),260),
 me:()=>dung9('me',CANH.tre,300),
 nha:i=>dung9('nha'+i,()=>anh('nha'+i,-156,-256,312,268,()=>{g.scale(1.12,1.12);g.translate(-95,-320);house(0,V.MAUNHA[i],['Phúc','Lộc','Thọ','An','Khang'][i],V.MAUMAI[i])}),290),
 pho:i=>dung9('pho'+i,()=>anh('pho'+i,-118,-284,236,294,()=>V.nhaPho(i)),i==3?320:400),
 co:()=>anh('co',-10,-196,100,202,()=>{V.bong(0,0,14,3);g.translate(0,-186);V.co(0,0,2);V.que([[0,60],[0,186]],4,'#8d86a0')}),
 lua:()=>dung9('lua',()=>anh('lua',-96,-62,192,68,()=>{for(let i=0;i<16;i++){g.save();g.translate(-78+(i%8)*22+(i>7?10:0),i>7?0:-12);g.scale(1.9,1.9);V.luaBui(0,0,i%3?'#5fbf4a':'#ffd23c');g.restore()}}),52),
 trauA:()=>anh('trauA',-84,-118,190,128,()=>V.trau(0)),
 bien:i=>dung9('bien'+i,()=>anh('bien'+i,-136,-176,272,182,()=>{V.bong(0,0,100,6);for(const a of[-84,76])V.hop(a,-94,10,94,4,V.GO,2.4);const s=[['CHÚC MỪNG','NĂM MỚI'],['LÁI XE','AN TOÀN'],['VẠN SỰ','NHƯ Ý'],['ĐÃ UỐNG RƯỢU','KHÔNG LÁI XE']][i];V.bienGo('',0,-126,256,88,10);viet(s[0],0,-131,s[0].length>10?24:29,'#ffe28a');viet(s[1],0,-101,s[1].length>10?24:29,'#fff')}),184),
 den:()=>dung9('den',()=>anh('den',-24,-226,84,232,V.denDuong),226)};
const VAT={
 coc:()=>anh('coc',-32,-66,64,74,V.cocTieu),
 oga:()=>anh('oga',-76,-22,152,44,V.oGa),
 nuoc:()=>anh('nuoc',-98,-24,196,48,V.vungNuoc),
 rom:()=>dung9('rom',()=>anh('rom',-82,-80,164,94,V.rom9),124),
 chan:()=>anh('chan',-188,-104,376,112,V.raoChan),
 xe:()=>anh('xetai',-118,-266,236,284,V.xeTai),
 lixi:()=>anh('lixi',-34,-74,68,82,V.liXi)};
// xe máy nhìn từ sau, mặt đường y=0
const xeAnh=c=>anh('xe'+c,-52,-112,104,116,()=>V.xeSau(c),2.2);
function veXe(e,p,a,b,z,t,nghieng){const lo9=Math.min(1,z*2.2),c=MAU[e.cho];g.save();g.translate(a,b);g.scale(z,z);NGUOI_DONG.bong(0,-2,50,11);
 if(p.nga>0){const u=X.NGA-p.nga,g9=u<.35?u/.35:u>X.NGA-.3?(X.NGA-u)/.3:1;g.translate(24*g9,-8*Math.sin(Math.min(1,u/.35)*3.14));g.rotate(1.32*g9)}else{g.rotate(nghieng);g.translate(0,p.v?Math.sin(t/38+e.cho)*1.1:0)}
 if(p.tang>0)for(let i=0;i<3;i++){const h=22+Math.random()*24;P([[16+i*2,-26],[30-i*2,-26],[23,-26+h*(1-i*.25)]],['#ff5a1a','#ffb41f','#fff3a0'][i])}
 if(lo9>.16){L([[-34,-104],[34,-104]],5,'#33343a');for(const d of[-1,1]){L([[d*26,-104],[d*36,-122]],3,'#33343a');E(d*38,-126,9,7,'#33343a');E(d*38,-126,6.5,4.8,'#bfe3f5')}
  // chỉ thấy người từ hông trở lên, chân khuất sau thân xe
  g.save();g.beginPath();g.rect(-95,-260,190,196);g.clip();tuong(e.n!=null?{n:e.n,face:'u'}:{me:1,face:'u',task:'',...(e.toi?{}:{khac:'dua'+e.id,gender:e.gender,look:e.look||EMPTY_LOOK()})},0,-50,1,t);g.restore()}
 else{E(0,-130,28,30,'#4a2a1c');box(-22,-104,44,40,12,c)}
 const x=xeAnh(c);g.drawImage(x.c,x.x0,x.y0,x.w,x.h);L([[-19,-70],[-25,-132]],2,'#ddd');const v9=Math.sin(t/70+e.cho)*4;P([[-25,-132],[-52,-128+v9],[-51,-113+v9],[-23,-116]],'#da251d');C(-38,-122+v9*.6,4,'#ffe600');g.restore();
 if(p.nga>0){for(let i=0;i<4;i++){const u=t/260+i*1.57;chuV('★',a+Math.cos(u)*46*z,b-(120-Math.sin(u)*12)*z,22*z,'#ffe28a')}}}
function vatDong(o,t){ // gà và trâu có chân cử động
 const d=X.cho(o,T+.05)-X.cho(o,T)<0?-1:1;g.save();if(o.loai=='ga'){g.scale(d,1);V.gaChay(t)}else{g.scale(1.42*d,1.42);V.trau(t,Math.sin(t/170)*2,t/170)}g.restore()}
// cổng bắc qua đường ở vạch xuất phát và vạch đích
function cong9(i){return dung9('cong'+i,()=>anh('cong'+i,-930,-580,1860,590,()=>{for(const a of[-880,832]){V.hop(a,-520,50,522,14,V.DO,7);for(let j=0;j<8;j++)R(a+4,-60-j*60,42,11,'#ffd45c');R(a+10,-510,9,500,'#ffffff50')}V.hop(-906,-562,1812,180,44,V.VANG,8);V.hop(-886,-542,1772,140,32,i?V.LUC:V.DO,5);viet(i?'VỀ ĐÍCH':'XUẤT PHÁT',0,-434,112,'#fff3c4');for(const s of[-1,1])for(let r=0;r<3;r++)for(let c=0;c<9;c++)box(s*400+(s<0?-(c+1)*38:c*38),-528+r*38,38,38,4,(r+c)%2?'#fff':'#5b4470');for(const a of[-930+68,-430,430,930-68]){g.save();g.translate(a,-330);g.scale(4,4);V.den(0,0);g.restore()}},.55),600)}

const pha9=(a,b,u)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return'rgb('+p.map((v9,i)=>Math.round(v9+(q[i]-v9)*u))+')'};
// màu theo khu: ruộng lúa, làng, phố; càng xa càng ngả màu trời
const KHU=[['#93a956','#8a9f4e'],['#9dae60','#94a557'],['#cbb48a','#c0a97e']],SUONG='#dfe8e4',XA9=9,bangMau=KHU.map(c=>Array.from({length:XA9},(_,i)=>{const u=(i/XA9)**1.6*.8;return{co:c.map(m=>pha9(m,SUONG,u)),duong:['#706c6b','#696564'].map(m=>pha9(m,SUONG,u)),le:['#b5463a','#e8dec8'].map(m=>pha9(m,SUONG,u)),vach:pha9('#ffffff',SUONG,u)}}));
const khuO=i=>(i/170|0)%3,XE_DOC=120;
// vật ven đường tính theo số thứ tự đoạn, không phải nhớ
function venDuong(i){if(i<2)return[];const r=(j)=>rnd(i*7+j+D.hat%997),ds=[],kh=khuO(i),them=(ben,xa,a)=>ds.push([ben*xa,a]);
 if(i%26==9)them(i%52==9?-1:1,1.75,CANH.bien(i/26&3));
 else for(const b of[-1,1]){const u=r(b+3);if(kh==0){if(i%3==0)them(b,1.9+u*1.5,CANH.lua());if(i%19==(b<0?4:12))them(b,1.7,CANH.dua());if(i%43==(b<0?7:30))them(b,2.6,CANH.trauA());if(i%31==20)them(b,1.45,CANH.co())}
  else if(kh==1){if(i%9==(b<0?2:6))them(b,2.3+u*.5,CANH.nha((i/9|0)%5));else if(i%7==(b<0?1:4))them(b,1.6+u*.3,u<.35?CANH.dao():u<.7?CANH.me():CANH.tre());if(i%11==5)them(b,1.4,CANH.co())}
  else{if(i%5==(b<0?1:3))them(b,2.25,CANH.pho((i/5|0)%4));if(i%8==(b<0?3:7))them(b,1.4,i%16<8?CANH.mai():CANH.dao());if(i%12==0)them(b,1.32,CANH.den())}}
 return ds}
const nguoiXem=[8,3,6,10,2,11];
function troi9(hor,dx){const h=Math.ceil(Math.max(hor,60)),key='t'+Math.round(W)+'x'+Math.round(H);if(canhKey!=key){canhKey=key;for(const n of['nui','may'])kho.delete(n)}
 R(0,0,W,h+90,G(0,0,0,h+60,'#86bcd6','#e4ece6'));for(const [r,m] of[[70,'#fff3c81c'],[46,'#fff3c838'],[26,'#fffbe8f0']])C(W*.76,H*.13,r,m);
 const mb=anh('may',0,0,1200,150,()=>{for(let i=0;i<8;i++){const a=i*150+60,b=52+rnd(i+3)*52,k9=.8+rnd(i+5)*.7;for(let j=0;j<16;j++){const x9=a+(rnd(i*16+j)-.5)*96*k9,y9=b+(rnd(i*9+j)-.5)*20*k9,r9=(12+rnd(i+j*3)*17)*k9,m9=g.createRadialGradient(x9,y9,0,x9,y9,r9);m9.addColorStop(0,'#ffffff70');m9.addColorStop(1,'#ffffff00');g.fillStyle=m9;g.fillRect(x9-r9,y9-r9,r9*2,r9*2)}}},1),nb=anh('nui',0,0,1200,170,()=>{[['#b7cbc6',26,200],['#94b3a0',62,150],['#76976f',98,120]].forEach(([c,b,w],l)=>{const n=1200/w|0,s=1200/n;for(let j=-1;j<=n+1;j++){const i=((j%n)+n)%n,y=b+rnd(i+l*9)*34,a=j*s;const n9=g.createLinearGradient(0,y,0,172);n9.addColorStop(0,c);n9.addColorStop(1,V.tron(c,'#e4ece6',.45));g.fillStyle=n9;g.fill(new Path2D(`M${a-s*.85} 176Q${a-s*.5} ${y+30} ${a-s*.2} ${y+12}Q${a} ${y-6} ${a+s*.16} ${y+10}Q${a+s*.5} ${y+34} ${a+s*.85} 176Z`))}})},1);
 for(const [a9,y,l] of[[mb,H*.05,.35],[nb,hor-150,1]]){let a=-((dx*l)%1200+1200)%1200;for(;a<W;a+=1200)g.drawImage(a9.c,a,y,1201,a9.h)}}
function ve(t,dt){
 const e=toi?.xe,S=X.DOAN,zT=e?e.z:troi,cam=zT-SAU,DAI=D.cong.length,hor=H*.4;lac=em(lac,e?e.x:Math.sin(t/2600)*.25,dt,110);
 const cy=X.caoTai(D,zT)+CAMH,n0=Math.floor(cam/S),pt=cam/S-n0,f=F*H/540*(e?.tang?.93:1),u0=[];
 // độ lệch ngang của đường vì cua: cộng dồn từ chỗ máy quay
 const cua=i=>D.cong[kep(i,0,DAI-1)]||0;let x=0,dx=-cua(n0)*pt;const lech=[0];for(let n=0;n<XE_DOC;n++){x+=dx;dx+=cua(n0+n);lech.push(x)}
 const lechO=z=>{const u=z/S-n0,i=kep(u|0,0,XE_DOC-1);return lech[i]+(lech[i+1]-lech[i])*(u-i)},goc=lechO(zT)+lac*RW*.88;
 D.goc??=(()=>{let s=0;return D.cong.map(c=>s+=c)})();troi9(hor-(X.caoTai(D,zT+5000)-X.caoTai(D,zT))*.012,(D.goc[kep(zT/S|0,0,DAI-1)]||0)*1.6+lac*24);
 const chieu=(z,cao)=>{const d=Math.max(60,z-cam),k9=f/d;return{k:k9,a:W/2+(lechO(z)-goc)*k9,b:Math.round((hor-(cao-cy)*k9)*kd)/kd}};
 // mặt đường: vẽ từ gần tới xa, đoạn nào khuất sau dốc thì bỏ
 let day=H+60,cu=null;const cat=[];
 for(let n=0;n<XE_DOC;n++){const i=n0+n,z=i*S,p=n?cu:chieu(Math.max(z,cam+60),X.caoTai(D,z)),q=chieu(z+S,X.caoTai(D,z+S));cu=q;cat[n]=day;if(q.b>=day||q.b>=p.b)continue;
  const y1=Math.min(day,n?p.b:H+60),m=bangMau[khuO(Math.max(0,i))][Math.min(XA9-1,n*XA9/XE_DOC|0)],s=((i>>2)%2+2)%2,h=y1-q.b,w1=RW*p.k,w2=RW*q.k;
  R(0,q.b,W,h,m.co[s]);const th=(a1,a2,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(p.a+a1*w1,p.b);g.lineTo(p.a+a2*w1,p.b);g.lineTo(q.a+a2*w2,q.b);g.lineTo(q.a+a1*w2,q.b);g.fill()};
  th(-1.13,1.13,m.le[(i>>1)%2?1:0]);th(-1,1,m.duong[s]);if(n<90){if(s)for(const a of[-.36,.36])th(a-.014,a+.014,m.vach);th(-.965,-.94,m.vach);th(.94,.965,m.vach)}
  if((i>=0&&i<1)||(i>=D.M.dai&&i<D.M.dai+1))for(let r=0;r<2;r++)for(let c=0;c<14;c++){if((r+c)%2)continue;const u=r/2,ka=p.k+(q.k-p.k)*u,kb=p.k+(q.k-p.k)*(u+.5),aa=p.a+(q.a-p.a)*u,ab=p.a+(q.a-p.a)*(u+.5),ya=p.b+(q.b-p.b)*u,yb=p.b+(q.b-p.b)*(u+.5);P([[aa+(-1+c/7)*RW*ka,ya],[aa+(-1+(c+1)/7)*RW*ka,ya],[ab+(-1+(c+1)/7)*RW*kb,yb],[ab+(-1+c/7)*RW*kb,yb]],'#fff')}
  day=q.b}
 // cảnh và xe: vẽ từ xa tới gần
 const vat=[];const dat=(z,x9,ve9)=>{const n=Math.floor(z/S)-n0;if(n<0||n>=XE_DOC-1||z<cam+140)return;const p=chieu(z,X.caoTai(D,z));vat.push([z,p.a+x9*RW*p.k,p.b,p.k*TY,cat[n],ve9])};
 const hinh=a=>(x9,y9,z9)=>g.drawImage(a.c,x9+a.x0*z9,y9+a.y0*z9,a.w*z9,a.h*z9);
 for(let n=1;n<XE_DOC-1;n++){const i=n0+n;if(i<0||i>=DAI)continue;for(const [x9,a] of venDuong(i))dat(i*S+50,x9,hinh(a));
  if(n<50&&(i<9||(i>D.M.dai-9&&i<D.M.dai+7))&&i%2)for(const b of[-1,1])dat(i*S+20,b*(1.38+rnd(i)*.12),(x9,y9,z9)=>tuong({n:nguoiXem[(i+(b>0?3:0))%6]},x9,y9-Math.abs(Math.sin(t/210+i))*16*z9,z9*1.05,t+i*90,-b));
  if(i==1||i==D.M.dai)dat(i*S,0,(x9,y9,z9)=>{const a=cong9(i==1?0:1),k9=z9/TY;g.drawImage(a.c,x9+a.x0*k9,y9+a.y0*k9,a.w*k9,a.h*k9)})}
 for(const o of D.vat){if(o.z<cam||o.z>cam+(XE_DOC-2)*S)continue;const dc=da.get(o.i);
  if(o.loai=='lixi'){if(dc==null)dat(o.z,o.x,(x9,y9,z9)=>{E(x9,y9-34*z9,42*z9,42*z9,'#ffe28a55');hinh(VAT.lixi())(x9,y9-(14+Math.sin(t/200+o.i)*8)*z9,z9*1.15)})}
  else if(X.VAT[o.loai].ngang)dat(o.z,X.cho(o,T),(x9,y9,z9)=>{g.save();const u=dc!=null&&o.loai=='ga'?T-dc:0;g.translate(x9,y9-u*340*z9);g.scale(z9,z9);vatDong(o,t);g.restore()});
  else dat(o.z,o.x,(x9,y9,z9)=>{const a=VAT[o.loai]();if(dc!=null&&o.loai=='coc'){const u=T-dc;g.save();g.translate(x9+u*260*z9,y9-Math.sin(Math.min(1,u*1.4)*3.14)*150*z9);g.rotate(u*9);hinh(a)(0,0,z9);g.restore()}else hinh(a)(x9,y9,z9)})}
 for(const r of xe9){const p=r.p||viTri(r);r.ng=em(r.ng||0,r.toi?r.lai*.2*Math.min(1,p.v/D.M.v*2):kep((p.x-(r.xc??p.x))/Math.max(dt,.001)*.12,-.22,.22),dt,90);r.xc=p.x;
  dat(p.z,p.x,(x9,y9,z9)=>{if(p.mien>0&&(t/90|0)%2)g.globalAlpha=.45;veXe(r,p,x9,y9,z9,t,r.ng);g.globalAlpha=1;if(!r.toi&&z9>.22){const z=kep(18*z9,11,14);g.font=`800 ${z}px 'Alegreya Sans',sans-serif`;const w=g.measureText(r.ten).width+14,yy=y9-206*z9;box(x9-w/2,yy-z,w,z+7,7,'#4a1d12cc');viet(r.ten,x9,yy,z,'#ffe9b8')}})}
 vat.sort((a,b)=>b[0]-a[0]);for(const [,a,b,z,c,f9] of vat){if(z<.02||a<-900*z-200||a>W+900*z+200)continue;if(b>c+2){g.save();g.beginPath();g.rect(-20,-20,W+40,c+20);g.clip();f9(a,b,z);g.restore()}else f9(a,b,z)}
 if(e?.tang>0)for(let i=0;i<16;i++){const u=Math.random()*6.28,r=H*(.42+Math.random()*.12);L([[W/2+Math.cos(u)*r*1.5,H*.45+Math.sin(u)*r],[W/2+Math.cos(u)*r*2.3,H*.45+Math.sin(u)*r*1.5]],2.5,'#ffffff90')}
 hat=hat.filter(p=>(p.t+=dt)<p.l);for(const p of hat){p.y+=760*dt;p.a+=p.x*dt;p.b+=p.y*dt;g.globalAlpha=Math.min(1,(p.l-p.t)*3);E(p.a,p.b,p.r,p.r*.6,p.c,p.q+p.t*7)}g.globalAlpha=1;
 if(pha=='chay'||pha=='ket')bangGio();
 chu=chu.filter(p=>(p.t+=dt)<.95);for(const p of chu.slice(-2)){const u=p.t/.95;g.globalAlpha=Math.min(1,(1-u)*2.6);chuV(p.s,W/2,H*.27-30*u,p.z*(1+.4*Math.max(0,1-p.t*7)),p.c)}g.globalAlpha=1}
// thứ hạng, thời gian, tốc độ và thanh quãng đường
function bangGio(){const ds=thuTu(),i=ds.findIndex(o=>o.e==toi)+1,e=toi.xe;if(hangCu&&i<hangCu&&T>2&&pha=='chay')bay('Vượt lên hạng '+i,'#b8ffb0',26);hangCu=i;
 box(12,12,186,78,14,'#4a1d12d0');g.textAlign='left';g.fillStyle='#ffe28a';g.font="700 40px 'Be Vietnam Pro',sans-serif";g.fillText(i,28,64);const w=g.measureText(i).width;g.fillStyle='#ffe9b8';g.font="700 19px 'Be Vietnam Pro',sans-serif";g.fillText('/'+ds.length,30+w,64);
 g.textAlign='right';g.font="700 18px 'Be Vietnam Pro',sans-serif";g.fillStyle='#fff';g.fillText(phut(Math.max(0,e.xong||T)),186,44);g.fillStyle='#ffe28a';g.fillText(Math.round(e.v/D.M.v*60)+' km/h',186,72);
 const R9=Math.min(W*.36,420),a=Math.max(222,W/2-R9/2);box(a-12,20,R9+24,30,15,'#4a1d12d0');box(a,32,R9,6,3,'#ffe9b855');for(let j=0;j<4;j++)R(a+R9-8+j%2*4,26+(j>>1)*4,4,4,'#fff');for(const o of[...ds].reverse()){const u=a+kep(o.z/D.dai,0,1)*(R9-4);C(u,35,o.e==toi?10:7,'#fff');C(u,35,o.e==toi?7.5:5,MAU[o.e.cho])}}
// khi đang đua thì cảnh bến xe phía sau bị che hết, khỏi vẽ cho nhẹ máy
const khungCu=frame;frame=t=>{if(!lop.hidden){last=t;prevT=t;requestAnimationFrame(frame);return}khungCu(t)};

// ===== Cổng đua ở bến xe =====
function congSan(){const [a,b]=SAN;if(!ANHDUNG.ve('cong-dua',a,b)){const k9=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.8);g.drawImage(cached('dua'+k9,a-125,b-170,250,190,k9,()=>{
  g.save();g.translate(a,b);E(0,8,112,16,'#5b2a6330');for(let i=0;i<14;i++)for(let j=0;j<2;j++)box(-98+i*14,2+j*8,14,8,1.5,(i+j)%2?'#ffffff':'#6b5a88');for(const d of[-102,90]){V.hop(d,-120,12,122,4,V.DO,2.2);for(let j=0;j<5;j++)R(d+1.4,-16-j*24,9.4,6,'#ffd45c')}
  V.bienGo('ĐUA XE MÁY',0,-139,232,52,25);for(const d of[-1,1])for(let r=0;r<3;r++)for(let c=0;c<2;c++)R(d*96+(d<0?c*7-9:c*7-5),-149.5+r*7,7,7,(r+c)%2?'#fff':'#5b4470');g.restore()}),a-125,b-170,250,190)}
 [[-44,0],[14,1]].forEach(([d,c])=>{g.save();g.translate(a+d+16,b-2);g.scale(.72,.72);const x=xeAnh(MAU[c]);NGUOI_DONG.bong(0,-2,44,9);g.drawImage(x.c,x.x0,x.y0,x.w,x.h);g.restore()})}
const benCu=station;station=()=>{benCu();if(Y>=SAN[1])congSan()};
const truocCu=front;front=t=>{if(place!='station')return truocCu(t);if(Y<SAN[1])congSan()};
const chanCu=blocked;blocked=(a,b)=>place=='station'&&b>SAN[1]-20&&b<SAN[1]+6&&Math.abs(a-SAN[0])<112||chanCu(a,b);
const spotCu=spot;spot=()=>place=='station'&&!room&&Math.abs(x-SAN[0])<125&&Math.abs(Y-SAN[1]-20)<62?['Đua xe máy',mo]:spotCu();
document.head.append(el('style','',`#dua-game{position:fixed;inset:0;z-index:13;background:#8fc75a;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}#dua-game[hidden],#dua-game [hidden]{display:none!important}#dua-game canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
#dua-bang{position:absolute;inset:0;margin:auto;height:fit-content;width:min(92%,520px);max-height:calc(100% - 24px);overflow:auto;box-sizing:border-box;padding:16px 20px;color:#492c24;background:linear-gradient(150deg,#fff9ed,#faecd0);border:3px solid #d9a94f;border-radius:18px;box-shadow:0 0 0 5px #8c1f24,0 18px 44px #0007;touch-action:pan-y;animation:panelIn .22s ease-out}
#dua-bang h3{font:400 31px/1.15 'Lobster','Palatino Linotype',Georgia,serif;color:#9c2529;text-align:center;margin:0 0 10px}#dua-bang ul{margin:10px 0;padding-left:20px;font-size:14px;line-height:1.5}#dua-bang p{margin:8px 0;text-align:center;line-height:1.45;font-size:15px}#dua-bang .tien{font-size:20px;font-weight:700;color:#c4161f}#dua-bang .thuong{font-size:13px;color:#7d5636}
#dua-bang button{margin:0;min-height:44px;font-size:15px}#dua-bang button:disabled{opacity:.6}#dua-bang .hang,#dua-bang .muc{display:flex;gap:10px}#dua-bang .hang{margin-top:12px}#dua-bang .hang button,#dua-bang .muc button{flex:1}#dua-bang .muc button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 10px}#dua-bang .muc span{font-size:12px;font-weight:400;line-height:1.35}#dua-bang .ds~button{width:100%;margin-top:8px}
#dua-bang .ds{display:grid;gap:5px;margin-top:8px}#dua-bang .dong{display:flex;align-items:center;gap:9px;padding:6px 10px;background:#fffdf6;border:1px solid #e3c88f;border-radius:10px;font-size:14px;text-align:left}#dua-bang .dong span{flex:1;overflow-wrap:anywhere}#dua-bang .dong i{width:14px;height:14px;border-radius:50%;flex:none}#dua-bang .dong button{min-height:38px}#dua-bang .minh{background:#ffe9b0;font-weight:700}
#dua-tang,#dua-phanh{position:absolute;margin:0;padding:6px;border-radius:50%;line-height:1.2;font-weight:700;touch-action:none}#dua-tang{right:max(26px,env(safe-area-inset-right,0px));bottom:calc(26px + env(safe-area-inset-bottom,0px));width:108px;height:108px;font-size:16px;background:radial-gradient(circle at 40% 32%,#ff6a55,#c4161f 70%);color:#fff3d0;border:4px solid #ffd45c;box-shadow:0 6px 0 #7a0f16,0 10px 20px #0006}#dua-tang.het{filter:grayscale(.8);opacity:.75}#dua-tang:active,#dua-phanh:active{transform:translateY(4px)}
#dua-phanh{display:none;right:calc(max(26px,env(safe-area-inset-right,0px)) + 122px);bottom:calc(22px + env(safe-area-inset-bottom,0px));width:76px;height:76px;font-size:14px;background:#fffaf0ee;color:#8c1420;border:3px solid #ffc83d;box-shadow:0 4px 0 #7a0f16}#dua-lai{display:none;position:absolute;left:max(20px,env(safe-area-inset-left,0px));bottom:calc(20px + env(safe-area-inset-bottom,0px));width:212px;height:96px;touch-action:none}#dua-lai b{pointer-events:none;flex:1;display:grid;place-items:center;margin:0 4px;font-size:32px;border-radius:20px;background:#fffaf0dd;color:#8c1420;border:3px solid #ffc83d;box-shadow:0 5px 0 #7a0f16}#dua-lai[data-ben=l] b:first-child,#dua-lai[data-ben=r] b:last-child{background:#ffe28a;transform:translateY(4px);box-shadow:0 1px 0 #7a0f16}.touch #dua-lai{display:flex}.touch #dua-phanh{display:block}
@media(max-height:460px){#dua-bang{padding:10px 16px;width:min(94%,620px)}#dua-bang h3{font-size:24px;margin-bottom:6px}#dua-bang ul{font-size:12.5px;line-height:1.4;margin:6px 0}#dua-bang p{margin:5px 0}#dua-bang .hang{margin-top:8px}#dua-bang .ds{grid-template-columns:1fr 1fr}#dua-bang .ds>p{grid-column:1/-1}#dua-tang{width:94px;height:94px;font-size:15px}}
.turned #dua-bang{width:min(94%,620px)}`));
return{mo,nhan,mat,SAN,dangChoi:()=>!lop.hidden,xem:()=>({pha,muc,T,D,toi,xe9,phong,online,W,H})}})(T);
