// Khu dân cư ở phía nam thành phố: mỗi người chơi một căn nhà, vào chơi, mời bạn, chúc Tết.
// Nhà chỉ hiện khi chủ nhà đang ở trong khu (ngoài đường hoặc trong một căn nhà).
globalThis.DANCU=(()=>{
const W=1600,COT=5,CUA=[140,525];
let ds=[],toi=0,chu=0,nhaBan=null,daGui='',moiBox=null;
const gui=m=>globalThis.NET?.send?.(m),noi=(s,ms=3500)=>window.duToast?window.duToast(s,'',ms):bubble(s,ms);
const online=()=>!!globalThis.NET?.ready?.();
const cuaToi=()=>chu===toi||!online();
// Danh sách nhà đang hiện; không có máy chủ thì chỉ có nhà của mình
const nha=()=>(online()?ds:[{id:toi,name:pname||'Bạn',slot:0}]).map(n=>({...n,x:180+310*(n.slot%COT),y:640+260*Math.floor(n.slot/COT)}));
const cao=()=>Math.max(1000,...(place=='dan-cu'?nha().map(n=>n.y+140):[]));

// ===== Di chuyển =====
const vao=()=>{go('dan-cu');x=800;Y=350;face='d';fx=[]},ve=()=>{go('city');x=800;Y=1245;face='u';fx=[]};
const raDuong=()=>{const n=nha().find(n=>n.id===chu);go('dan-cu');x=n?n.x:800;Y=n?n.y+40:350;face='d';fx=[];nhaBan=null};
function vaoNha(id){
 if(online()&&id!==toi)return gui({t:'nha_vao',id});
 moNha(toi,null);
}
function moNha(id,du){room=null;chu=id;nhaBan=du;go('nha');x=230;Y=san()+60;face='s';dir=1;fx=[]}

// ===== Vẽ khu dân cư =====
let truoc=[];
function nen(H){R(0,0,W,H,'#a9d27a');
 for(let i=0;i<350;i++){const a=rnd(i)*W,b=rnd(i+7)*H;L([[a,b],[a+3,b-6]],2,'#4a7a2a55')}
 R(0,310,W,100,'#c9855a');R(745,0,110,310,'#c9855a');for(let a=0;a<W;a+=46)for(let b=318;b<400;b+=24)box(a,b,42,20,4,'#ffffff1c');
 box(620,150,360,54,10,'#8c1f24');T('KHU DÂN CƯ',800,187,30,'#ffd45c');T('⬆ Về phố',800,285,19,'#fff');
}
function khu(t){
 const H=cao(),k=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.5);
 if(x<=-9000||g!==main)nen(H);else g.drawImage(cached('dc'+k+'|'+H,0,0,W,H,k,()=>nen(H)),0,0,W,H); // cỏ, đường, biển không đổi: vẽ một lần rồi dùng lại
 [90,400,1200,1510].forEach((a,i)=>{g.save();g.translate(a,-40);tree(0,i%2?'#ff7fae':'#ffd60a',0);g.restore()});
 truoc=[];
 if(x<=-9000)return; // bản đồ chụp cảnh: chỉ lấy đường sá
 for(const n of nha()){const ve=()=>{g.save();g.translate(n.x-95,n.y-320);house(0,'#ffe08a','',t);g.restore();
   const ten=n.id===toi?'Nhà của tôi':'Nhà '+n.name;box(n.x-80,n.y+10,160,26,8,'#fff0d9');T(ten,n.x,n.y+28,14,'#8c1420')};
  n.y<=Y?ve():truoc.push(ve)}
}

// ===== Trong nhà: phủ kín màn hình; nhà nào cũng giống nhau, khác ở đồ chủ nhà tự sắm =====
const tiLe=()=>Math.min(cv.clientHeight/640,cv.clientWidth/480);
const co=()=>[cv.clientWidth/tiLe(),cv.clientHeight/tiLe()];
const san=()=>co()[1]*.68,mep=()=>headPx/tiLe(); // chân tường; mép dưới thanh trên cùng
const doTrongNha=()=>{const h=cuaToi()?home:nhaBan;return{wall:WALLS[h?.wall]?h.wall:'Vàng ấm',at:(h?.at||[]).filter(i=>Object.hasOwn(ITEMS,i.id))}};
function trong(t){
 const d=doTrongNha(),[w,h]=co(),s_=san(),top=mep(),cao=s_-top;
 R(0,0,w,h,WALLS[d.wall][1]);R(0,0,w,h*.68,G(0,0,0,s_,'#00000022','#ffffff18'));
 for(let a=40;a<w;a+=90)for(let b=top+30;b<s_-70;b+=80)T('✿',a+((b/80|0)%2)*45,b,15,'#ffffff30');
 R(0,s_,w,h-s_,G(0,s_,0,h,'#b8713a','#7a4020'));for(let b=s_+24,i=0;b<h;b+=26,i++){R(0,b,w,2,'#4a211055');for(let a=(i%3)*60;a<w;a+=180)R(a,b-24,2,24,'#4a211044')}
 R(0,s_-10,w,12,'#7a3a18');R(0,s_-10,w,2,'#ffd9a066');
 const dh=Math.min(200,cao*.72);box(92,s_-dh-6,100,dh+6,[10,10,0,0],'#4a2110');box(98,s_-dh,88,dh,[7,7,0,0],G(98,0,186,0,'#b5392b','#7d1f16'));for(const k of[.12,.56])box(110,s_-dh+dh*k,64,dh*.34,5,'#ffd45c22');C(172,s_-dh*.45,6,'#ffd45c');T('福',142,s_-dh*.62,26,'#ffd45c');
 const ww=Math.min(190,w*.26),wx=w/2-ww/2,wh=Math.min(130,cao*.42),wy=top+cao*.22;
 box(wx-8,wy-8,ww+16,wh+16,8,'#6b3418');box(wx,wy,ww,wh,3,G(0,wy,0,wy+wh,'#8fd4f4','#e4f7ff'));R(wx+ww/2-3,wy,6,wh,'#6b3418');R(wx,wy+wh/2-2,ww,4,'#6b3418');E(wx+ww*.22,wy+wh*.75,ww*.2,9,'#fff');box(wx-16,wy+wh+8,ww+32,9,3,'#8a4a24');
 [wx-52,wx+ww+52].forEach(a=>{box(a-16,wy-10,32,wh+20,4,'#c4101f');(a<w/2?'PHÚC':'LỘC').split('').forEach((c,i)=>T(c,a,wy+14+i*21,17,'#ffd45c'))});
 const ten=cuaToi()?'Nhà của tôi':'Nhà '+(nhaBan?.name||'bạn');box(w-260,top+14,240,38,10,'#8c1f24');T(ten,w-140,top+40,19,'#ffd45c');
 E(w/2,(s_+h)/2,w*.26,(h-s_)*.3,'#a8232c');E(w/2,(s_+h)/2,w*.23,(h-s_)*.25,'#d9a441');E(w/2,(s_+h)/2,w*.2,(h-s_)*.21,'#b5392b');
 if(Y<s_+8)Y=s_+40;x=Math.min(x,w-30);
 // đồ đặt theo % của khung Bày trí: trên 68% là tường, dưới là sàn
 const rong=Math.min(w,h*4/3);truoc=[];vat=[];
 [...d.at].sort((a,b)=>a.y-b.y).forEach(it=>{const sz=rong*ITEMS[it.id][2]/100,cx=w*it.x/100,cy=it.y<=68?top+cao*it.y/68:s_+(h-s_)*(it.y-68)/32,ve=()=>{if(it.id=='den'&&!tat.has(khoaDo(it)))C(cx,cy,sz*(.7+Math.sin(t/300)*.03),'#ffd45c44');g.drawImage(DONHA.anh(it.id),cx-sz/2,cy-sz/2,sz,sz)};vat.push({it,cx,cy,sz,chan:cy+sz/2});cy+sz/2<=Math.max(Y,s_+20)?ve():truoc.push(ve)});
 truoc.push(()=>veHieu(t));
}

// ===== Chơi với đồ trong nhà: đứng gần rồi bấm E =====
let vat=[],ngoi=null,loiNoi=null;const tat=new Set(),khoaDo=it=>chu+'|'+it.id+'|'+Math.round(it.x)+'|'+Math.round(it.y);
const noiNha=s=>loiNoi={s,het:performance.now()+2600};
const tung=(a,b,mau,n=26,len=false)=>{for(let i=0;i<n;i++)fx.push({x:a+(Math.random()-.5)*70,y:b+(Math.random()-.5)*50,vx:(Math.random()-.5)*.09,vy:len?-.03-Math.random()*.08:.02+Math.random()*.07,l:700+Math.random()*900,c:mau[i%mau.length]})};
const LAM={
 dao:['Ngắm đào',v=>{tung(v.cx,v.cy-v.sz*.2,['#ff7fae','#ffc2d1']);noiNha('Đào nở đẹp quá, năm mới thắm tươi!')}],
 mai:['Ngắm mai',v=>{tung(v.cx,v.cy-v.sz*.2,['#ffd60a','#ffe98a']);noiNha('Mai vàng nở rộ, lộc vào đầy nhà!')}],
 quat:['Hái quất',v=>{tung(v.cx,v.cy,['#ff9500','#ffc33d'],10);noiNha('Quất chua mà thơm!')}],
 banh:['Ăn bánh chưng',v=>{tung(v.cx,v.cy,['#62ad45','#f4dc90'],12,true);noiNha('Bánh dẻo thơm, đúng vị Tết!')}],
 ban:['Uống trà',v=>{tung(v.cx,v.cy-v.sz*.25,['#ffffff','#e6f4f8'],18,true);noiNha('Trà nóng, mời cả nhà!')}],
 ghe:['Ngồi ghế',v=>{x=v.cx;Y=Math.max(v.chan+2,san()+20);face='d';ngoi={x,Y};noiNha('Nghỉ chân chút nào.')}],
 tho:['Thắp hương',v=>{smoke=8000;khoi={x:v.cx,y:v.cy-v.sz*.32,het:performance.now()+8000};noiNha('Cầu cho năm mới bình an.')}],
 den:['Bật/tắt đèn',v=>{const k=khoaDo(v.it);tat.has(k)?tat.delete(k):tat.add(k);noiNha(tat.has(k)?'Đã tắt đèn.':'Đèn sáng rồi!')}],
 phao:['Đốt pháo',v=>{for(let i=0;i<4;i++)setTimeout(()=>{if(place=='nha'){tung(v.cx,v.cy,['#ff2e3f','#ffc83d','#fff'],30);mungLiXi(1000)}},i*260);noiNha('Đì đùng! Vui quá!')}],
 meo:['Vuốt mèo',v=>{tung(v.cx,v.cy-v.sz*.3,['#ff5b7f','#ff9dbf'],12,true);noiNha('Meo~ Gừ gừ…')}]};
let khoi=null;
// món gần nhất trong tầm tay; đồ treo tường thì đứng sát chân tường là với tới
const ganVat=()=>vat.map(v=>{const tuong=v.chan<san(),dx=Math.abs(x-v.cx),dy=tuong?Y-san():Math.abs(Y-v.chan);return{v,d:dx+dy,ok:dx<v.sz/2+35&&dy<(tuong?90:75)}}).filter(o=>o.ok).sort((a,b)=>a.d-b.d)[0]?.v;
function veHieu(t){
 const nay=performance.now(),v=ganVat();
 if(v){const b=Math.max(mep()+20,v.cy-v.sz/2-14+Math.sin(t/250)*3);C(v.cx,b,11,'#e0182d');T('!',v.cx,b+5,14,'#fff')}
 if(khoi&&khoi.het>nay)for(let i=0;i<9;i++){const p=(t/1600+i/9)%1;C(khoi.x+Math.sin(p*9+i)*9,khoi.y-p*90,2+p*5,`rgba(255,255,255,${.6*(1-p)})`)}
 if(loiNoi&&loiNoi.het>nay){g.font="700 14px 'Be Vietnam Pro',sans-serif";const w=g.measureText(loiNoi.s).width+24,a=Math.max(w/2+8,Math.min(co()[0]-w/2-8,x));box(a-w/2,Y-205,w,30,14,'#fffaf0');T(loiNoi.s,a,Y-185,14)}
}
const nguoiCu=person;person=(a,c,d,st,o,t)=>{
 if(ngoi&&(Math.abs(x-ngoi.x)>2||Math.abs(Y-ngoi.Y)>2||place!='nha'))ngoi=null;
 if(!ngoi||!o.me||o.khac||g!==main)return nguoiCu(a,c,d,st,o,t);
 g.save();g.translate(0,-22);nguoiCu(a,c,d,st,o,t);g.restore()};

// ===== Chúc Tết, mời bạn, bày trí =====
const LOI=['Chúc mừng năm mới!','An khang thịnh vượng!','Vạn sự như ý!','Sức khoẻ dồi dào!'];
const chuc=()=>show('Chúc Tết','Chọn lời chúc gửi tới mọi người trong nhà.',[...LOI.map(l=>[l,()=>{close();online()?gui({t:'nha_chuc',i:LOI.indexOf(l)}):(boom(),noi(l))}]),['Đóng',close]]);
const thanh=el('div','position:fixed;left:0;right:0;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:8;display:none;gap:8px;justify-content:center;flex-wrap:wrap;pointer-events:none');
const nut=(s,f)=>{const b=btn(s,()=>{if(!open&&!next)f()});b.style.pointerEvents='auto';thanh.append(b);return b};
const nMoi=nut('Mời bạn',()=>{if(!online())return noi('Cần chạy qua máy chủ mới mời được bạn.');gui({t:'nha_ds'})});
const nTri=nut('Bày trí',()=>homeBtn.onclick());
document.body.append(thanh);
setInterval(()=>{const hien=place=='nha'&&login.style.display=='none';thanh.style.display=hien?'flex':'none';nMoi.hidden=nTri.hidden=!cuaToi();
 if(online()){const s=JSON.stringify(home);if(s!==daGui&&s.length<15000){daGui=s;gui({t:'nha_luu',home})}}},400);
function loiMoi(m){
 moiBox?.remove();const box_=moiBox=el('div','position:fixed;left:50%;top:80px;transform:translateX(-50%);z-index:15;background:#fffaf0;color:#3a1710;border:3px solid #ffc83d;border-radius:14px;padding:12px;text-align:center;width:min(90%,320px)');
 box_.append(el('div','margin-bottom:8px;font-weight:700'));box_.firstChild.textContent=`${m.from} mời bạn qua nhà chơi Tết`;
 box_.append(btn('Đến chơi',()=>{if(globalThis.CAFE?.seated?.())return noi('Rời bàn cafe trước đã nhé.');if((open&&dlg.hidden)||next)return noi('Đóng cửa sổ đang mở rồi bấm lại nhé.');close();box_.remove();gui({t:'nha_vao',id:m.id})}),btn('Để sau',()=>box_.remove()));
 document.body.append(box_);setTimeout(()=>box_.remove(),30000);
}

// ===== Tin từ máy chủ =====
function nhan(m){
 if(m.t=='me'){toi=m.id;daGui='';if(place=='nha'&&chu===0)chu=toi;
  // máy mới chưa có dữ liệu của tài khoản này: lấy lại đồ trong nhà đã lưu trên máy chủ
  if(taiKhoanMoi&&m.home&&WALLS[m.home.wall]&&!home.at.length){home=m.home;taiKhoanMoi=false;save()}return}
 if(m.t=='dancu')ds=m.list;
 if(m.t=='nha'){if(place=='nha'&&chu===m.id)nhaBan=m;else if(m.vao)moNha(m.id,m)}
 if(m.t=='nha_dong'&&place=='nha'&&chu===m.id){raDuong();noi('Chủ nhà đã rời khu dân cư nên nhà tạm đóng.')}
 if(m.t=='nha_err')noi(m.msg);
 if(m.t=='nha_moi')loiMoi(m);
 if(m.t=='nha_chuc'){boom();noi(`${m.from}: ${LOI[m.i]||LOI[0]}`,5000)}
 if(m.t=='nha_ds')show('Mời bạn',m.list.length?'Chọn người muốn mời qua nhà.':'Chưa có ai khác đang online.',[...m.list.map(o=>[o.name,()=>{close();gui({t:'nha_moi',to:o.id});noi('Đã mời '+o.name)}]),['Đóng',close]]);
}

// ===== Nối vào game =====
const veCu=village;village=t=>place=='dan-cu'?khu(t):place=='nha'?trong(t):veCu(t);
const truocCu=front;front=t=>place=='dan-cu'||place=='nha'?truoc.forEach(d=>d()):truocCu(t);
const chanCu=blocked;blocked=(a,b)=>place=='nha'?a<110||a>co()[0]-30||b<san()+8||b>co()[1]-15
 :place=='dan-cu'?(b<310&&Math.abs(a-800)>55)||nha().some(n=>Math.abs(a-n.x)<100&&b>n.y-90&&b<n.y+4):chanCu(a,b);
const spotCu=spot;spot=()=>{
 if(place=='city'&&!room&&Y>1235&&Math.abs(x-800)<60)return['Vào khu dân cư',()=>next=vao];
 if(place=='nha'){if(x<CUA[0]+60)return['Ra ngoài',()=>next=raDuong];const v=ganVat();return v?[LAM[v.it.id][0],()=>LAM[v.it.id][1](v)]:['Chúc Tết',chuc]}
 if(place!='dan-cu')return spotCu();
 if(Y<345&&Math.abs(x-800)<80)return['Về phố',()=>next=ve];
 const n=nha().find(n=>Math.abs(x-n.x)<55&&Y>=n.y&&Y<n.y+55);
 if(n)return[n.id===toi||!online()?'Về nhà mình':'Vào nhà '+n.name,()=>vaoNha(n.id)];
 return['Đi dạo',()=>{}]};
const nenPho=ground;ground=()=>{nenPho();T('⬇ Khu dân cư',800,1230,19,'#fff')};
return{vao,ve,cao,co,nhan,khoa:()=>'nha:'+chu,mat:()=>{ds=[];if(place=='nha'&&chu!==toi){raDuong()}}}})();
