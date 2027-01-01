// Khu dân cư ở phía nam thành phố: mỗi người chơi một căn nhà, vào chơi, mời bạn, chúc Tết.
// Hai dãy, mỗi dãy 5 nhà; người chơi vượt quá 10 lô vẫn vào nhà từ danh sách cư dân.
globalThis.DANCU=(()=>{
const BO=BO_CUC.khu['dan-cu'],W=BO.W,COT=BO.lo.cot,LO=BO.lo.cot*BO.lo.hang,CUA=[140,525];
let ds=[],toi=0,chu=0,nhaBan=null,daGui='',moiBox=null;
const gui=m=>globalThis.NET?.send?.(m),noi=(s,ms=3500)=>window.duToast?window.duToast(s,'',ms):bubble(s,ms);
const online=()=>!!globalThis.NET?.ready?.();
const cuaToi=()=>chu===toi||!online();
// Danh sách nhà đang hiện; không có máy chủ thì chỉ có nhà của mình
const cuDan=()=>online()?ds:[{id:toi,name:pname||'Bạn',slot:0}];
const toaDo=slot=>({x:BO.lo.x+BO.lo.dx*(slot%COT),y:BO.lo.y+BO.lo.dy*Math.floor(slot/COT)});
const nha=()=>cuDan().filter(n=>Number.isInteger(n.slot)&&n.slot>=0&&n.slot<LO).map(n=>({...n,...toaDo(n.slot)}));
const phoNha=()=>{const real=nha(),taken=new Set(real.map(n=>n.slot)),ten=['Mai','Đào','An','Lộc','Phúc','Khang','Tâm','Xuân','Thọ','Hòa'];return [...real,...Array.from({length:LO},(_,slot)=>({slot,id:null,name:ten[slot],...toaDo(slot),nen:true})).filter(n=>!taken.has(n.slot))]};
const cao=()=>BO.H;
// Danh sách cư dân: khi hơn 10 người, mọi nhà vẫn truy cập được mà không kéo dài bản đồ.
function danhSachNha(page=0){
 const ds9=[...cuDan()].filter(n=>n.id!==toi).sort((a,b)=>a.slot-b.slot),size=8,last=Math.max(0,Math.ceil(ds9.length/size)-1);page=Math.min(last,Math.max(0,page));
 const links=[['Nhà của tôi',()=>{close();vaoNha(toi)}],...ds9.slice(page*size,(page+1)*size).map(n=>['Nhà '+n.name,()=>{close();vaoNha(n.id)}])];
 if(page>0)links.push(['Trang trước',()=>danhSachNha(page-1)]);if(page<last)links.push(['Trang sau',()=>danhSachNha(page+1)]);
 links.push(['Đóng',close]);show('Danh sách nhà','Hai dãy phố có 10 lô. Nhà của mọi cư dân đang có mặt đều vào được tại đây.'+(ds9.length>size?' Trang '+(page+1)+'/'+(last+1)+'.':''),links)
}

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
function nen(H){const V=CANHVE;R(0,0,W,H,G(0,0,0,H,'#a8e07a','#8ad266'));V.thamCo(0,0,W,H,90,17);
 V.duongGach([[747,-20,106,332],[-20,310,W+40,104],[-20,678,W+40,44],[-20,938,W+40,44],...[335,645,955,1265].map(a=>[a-16,390,32,600])]);
 for(let i=0;i<150;i++){const a=rnd(i)*W,b=30+rnd(i+7)*(H-60);if((b>290&&b<425)||(Math.abs(a-800)<190&&b<320))continue;i%3?V.coi(a,b,.75):V.bongHoa(a,b,['#ff86b0','#ffd23c','#ffffff','#b98af0'][i%4])}
 V.hangRao(14,298,560);V.hangRao(1026,298,560);for(const d of[632,968])V.que([[d,132],[d,246]],8,V.GO);V.bienGo('KHU DÂN CƯ',800,176,372,62,31);for(const d of[632,968])V.den(d,236,1);}
function khu(t){
 const H=cao(),k=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.5);
 const dep=ANHDUNG.nen('dan-cu');if(dep);else if(x<=-9000||g!==main)nen(H);else g.drawImage(cached('dc'+k+'|'+H,0,0,W,H,k,()=>nen(H)),0,0,W,H); // cỏ, đường, biển không đổi: vẽ một lần rồi dùng lại
 if(dep)for(const w of BO_CUC.khu['dan-cu'].vat){if(!w.nen)ANHDUNG.ve(w.hinh,w.x,w.y,w.s||1,'dan-cu')}else [90,400,1200,1510].forEach((a,i)=>{g.save();g.translate(a,-40);tree(0,i%2?'#ff7fae':'#ffd60a',0);g.restore()});
 // Biển chỉ dẫn nhỏ cạnh lối vào: mọi cư dân, kể cả nhà ngoài mười lô, đều truy cập ở đây.
 CANHVE.veBang('Danh sách nhà','l',935,368,0,.68);
 // Tương thích ảnh nền cũ trong bộ nhớ đệm: thêm đường viền xanh ở cuối khu mới.
 if(dep&&HINH_DUNG['dan-cu']?.nen?.[3]>H)for(let a=60;a<W;a+=190)ANHDUNG.ve('bui-0',a,H-45,.85,'chung');
 truoc=[];
 // Bản đồ chụp cảnh cũng hiển thị các lô nhà.
 for(const n of phoNha()){const ve=()=>{const m=n.slot%5;g.save();if(x>-9000&&Math.abs(x-n.x)<120&&Y<n.y-10&&Y>n.y-245)g.globalAlpha=.48;
   CANHVE.dan('nhadan'+m,-140,-226,280,240,()=>{g.translate(-95,-320);house(0,CANHVE.MAUNHA[m],'Tết',CANHVE.MAUMAI[m])},n.x,n.y);g.restore();
   const ten=n.nen?'Nhà '+n.name:n.id===toi?'Nhà của tôi':'Nhà '+n.name;box(n.x-76,n.y-17,152,27,13.5,'#c98a5e');box(n.x-74,n.y-15,148,23,11.5,'#fff6e2');T(ten,n.x,n.y+2.5,14,'#8c1420')};
  n.y<=Y||x<=-9000?ve():truoc.push(ve)}
}

// ===== Trong nhà: phủ kín màn hình; nhà nào cũng giống nhau, khác ở đồ chủ nhà tự sắm =====
const tiLe=()=>Math.min(cv.clientHeight/640,cv.clientWidth/480);
const co=()=>[cv.clientWidth/tiLe(),cv.clientHeight/tiLe()];
const san=()=>co()[1]*.68,mep=()=>headPx/tiLe(); // chân tường; mép dưới thanh trên cùng
const doTrongNha=()=>{const h=cuaToi()?home:nhaBan;return{wall:WALLS[h?.wall]?h.wall:'Vàng ấm',at:(h?.at||[]).filter(i=>Object.hasOwn(ITEMS,i.id))}};
// Nhà ghép từ ảnh dựng sẵn: tường trắng nhuộm theo màu chủ nhà chọn, sàn gỗ, cửa, cửa sổ, câu đối, thảm
function nhaDep(mau,w,h,s_,dh,wx,wy,ww,wh){const A=ANHDUNG,K='nha-toi',ve=(id,a,b,k=1)=>A.ve(id,a,b,k,K),[i,sx,sy,sw,sh]=A.manh('tuong',K),r=sw/A.hop('tuong',K)[2],cao=Math.min(s_,(sh-8)/r);
 R(0,0,w,h,'#d9d2c4');g.drawImage(i,sx+4,sy+4,Math.min(w*r,sw-8),cao*r,0,0,w,s_);g.save();g.globalCompositeOperation='multiply';R(0,0,w,s_,CANHVE.tron(mau,'#cbb89a',.28));g.restore();
 ve('san',w/2,s_);ve('chan-tuong',w/2,s_);ve('cua',142,s_+2,dh/200);
 const o=A.hop('cua-so',K),k=(ww+26)/o[2];ve('cua-so',wx+ww/2,wy+wh+4,k);const dk=(wh+26)/A.hop('doi-0',K)[3];ve('doi-0',wx-50,wy+wh+14,dk);ve('doi-1',wx+ww+50,wy+wh+14,dk);
 const q=A.hop('tham',K);ve('tham',w/2,(s_+h)/2,Math.min(w*.5/q[2],(h-s_)*.62/q[3]))}
function trong(t){
 const d=doTrongNha(),[w,h]=co(),s_=san(),top=mep(),cao=s_-top;
 const V=CANHVE,dep=!!ANHDUNG.hop('tuong','nha-toi'),ma='nhatoi'+[d.wall,w|0,h|0,top|0,dep].join();if(ma!=nhaMa){V.quen('nhatoi');nhaMa=ma}
 const dh=Math.min(200,cao*.72),ww=Math.min(190,w*.26),wx=w/2-ww/2,wh=Math.min(130,cao*.42),wy=top+cao*.22;
 V.dan(ma,0,0,w,h,()=>{if(dep)return nhaDep(WALLS[d.wall][1],w,h,s_,dh,wx,wy,ww,wh);const m=WALLS[d.wall][1];R(0,0,w,h,G(0,0,0,s_,V.sang(m,.34),V.sang(m,.06)));for(let a=40;a<w;a+=90)for(let b=top+30;b<s_-50;b+=80)V.hoa(a+((b/80|0)%2)*45,b,5,'#ffffff48','#ffffff48',0);
  V.sanGo(0,s_,w,h-s_);V.hop(-20,s_-16,w+40,18,6,V.GO,2.2);R(0,s_-13,w,3,'#ffffff55');
  V.hop(88,s_-dh-8,108,dh+8,[20,20,4,4],V.GO,2.8);V.hop(98,s_-dh+2,88,dh-2,[13,13,3,3],V.DO,2.2);for(const k of[.14,.57])V.hop(110,s_-dh+dh*k,64,dh*.32,9,V.sang(V.DO,.16),1.8);V.bau(174,s_-dh*.47,6,6,V.VANG,1.8);g.save();g.translate(142,s_-dh*.7);g.rotate(.785);V.hop(-17,-17,34,34,5,V.VANG,1.8);g.restore();T('福',142,s_-dh*.7+9,25,'#d02a3a');
  V.cuaKinh(wx-9,wy-9,ww+18,wh+18);for(const [a,q] of[[wx-46,'PHÚC'],[wx+ww+46,'LỘC']])V.cauDoi(a,wy-10,34,wh+22,q.split(''),17,22);
  V.tham(w/2,(s_+h)/2,w*.26,(h-s_)*.3)});
 const ten=cuaToi()?'Nhà của tôi':'Nhà '+(nhaBan?.name||'bạn');V.bienGo(ten,w-140,top+34,240,42,19);

 if(Y<s_+8)Y=s_+40;x=Math.min(x,w-30);
 // đồ đặt theo % của khung Bày trí: trên 68% là tường, dưới là sàn
 const rong=Math.min(w,h*4/3);truoc=[];vat=[];
 [...d.at].sort((a,b)=>a.y-b.y).forEach(it=>{const sz=rong*ITEMS[it.id][2]/100,cx=w*it.x/100,cy=it.y<=68?top+cao*it.y/68:s_+(h-s_)*(it.y-68)/32,ve=()=>{if(it.id=='den'&&!tat.has(khoaDo(it)))C(cx,cy,sz*(.7+Math.sin(t/300)*.03),'#ffd45c44');g.drawImage(DONHA.anh(it.id),cx-sz/2,cy-sz/2,sz,sz)};vat.push({it,cx,cy,sz,chan:cy+sz/2});cy+sz/2<=Math.max(Y,s_+20)?ve():truoc.push(ve)});
 truoc.push(()=>veHieu(t));
}

// ===== Chơi với đồ trong nhà: đứng gần rồi bấm E =====
let nhaMa='',vat=[],ngoi=null,loiNoi=null;const tat=new Set(),khoaDo=it=>chu+'|'+it.id+'|'+Math.round(it.x)+'|'+Math.round(it.y);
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
 if(loiNoi&&loiNoi.het>nay){g.font="800 14px 'Alegreya Sans',sans-serif";const w=g.measureText(loiNoi.s).width+24,a=Math.max(w/2+8,Math.min(co()[0]-w/2-8,x));box(a-w/2,Y-205,w,30,14,'#fffaf0');T(loiNoi.s,a,Y-185,14)}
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
 :place=='dan-cu'?(b<310&&Math.abs(a-800)>55)||phoNha().some(n=>Math.abs(a-n.x)<100&&b>n.y-90&&b<n.y+4):chanCu(a,b);
const spotCu=spot;spot=()=>{
 if(place=='city'&&!room&&Y>1235&&Math.abs(x-800)<60)return['Vào khu dân cư',()=>next=vao];
 if(place=='nha'){if(x<CUA[0]+60)return['Ra ngoài',()=>next=raDuong];const v=ganVat();return v?[LAM[v.it.id][0],()=>LAM[v.it.id][1](v)]:['Chúc Tết',chuc]}
 if(place!='dan-cu')return spotCu();
 if(Y<345&&Math.abs(x-800)<80)return['Về phố',()=>next=ve];
 if(Y>=345&&Y<440&&Math.abs(x-800)<100)return['Danh sách nhà',()=>danhSachNha()];
 const n=phoNha().find(n=>Math.abs(x-n.x)<55&&Y>=n.y&&Y<n.y+55);
 if(n?.nen)return['Chúc Tết nhà '+n.name,()=>talkBox('Nhà '+n.name,'Chúc bạn năm mới an khang thịnh vượng!')];
 if(n)return[n.id===toi||!online()?'Về nhà mình':'Vào nhà '+n.name,()=>vaoNha(n.id)];
 return['Đi dạo',()=>{}]};
return{vao,ve,cao,co,nhan,khoa:()=>'nha:'+chu,mat:()=>{ds=[];if(place=='nha'&&chu!==toi){raDuong()}}}})();
