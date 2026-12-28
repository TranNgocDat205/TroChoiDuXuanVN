// Lớp giao diện đồng bộ và hiệu ứng cuối khung hình; giữ nguyên bản đồ, luật chơi và nhân vật gốc.
(()=>{
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const action=(text,fn,cls='')=>{const b=make('button',cls,text);b.type='button';b.onclick=fn;return b};
const areas={station:'Bến xe Miền Đông',village:'Làng quê',highway:'Quốc lộ',stage:'Sân khấu xuân',cafe:'Cafe Quê','ngo-mon':'Ngọ Môn','ben-thanh':'Chợ Bến Thành'};
const locationName=()=>room?'Nhà '+room:place==='city'?(Y<650?(x<800?'Hà Nội':'Huế'):(x<800?'Hội An':'Sài Gòn')):areas[place]||'Du xuân';
const clockText=()=>String(Math.floor(hour)).padStart(2,'0')+':'+String(Math.floor((hour%1)*60)).padStart(2,'0');
const header=document.querySelector('header'),oldButtons=[...header.querySelectorAll('button')],brand=header.querySelector('h1'),h=$('hud');
const identity=make('div','hud-identity');brand.className='hud-brand';const sub=make('div','hud-location');sub.append(make('span','location-marker','◆'),make('span','',locationName()));sub.lastChild.id='location-value';identity.append(brand,sub);
h.className='hud-stats';h.innerHTML='<div class="hud-stat wallet"><span class="coin-dot">✿</span><div><small>Lì xì</small><strong id="wallet-value"></strong></div></div><div class="hud-stat quest-stat"><div><small>Du xuân</small><strong id="quest-value"></strong></div><div class="quest-track"><span id="quest-fill"></span></div></div>';hud();
const status=make('div','hud-status');status.innerHTML='<div id="world-clock"></div><div id="world-status"><span class="online-dot"></span><span>Offline</span></div>';
const actions=make('div','hud-actions');const bag=$('inventory-btn'),chat=$('chat-btn');chat.title='Chat với người chơi (Enter)';
const menuButton=action('Menu',()=>showMenu(),'hud-menu');menuButton.id='menu-btn';menuButton.setAttribute('aria-label','Menu trò chơi');
const mapButton=action('Bản đồ',()=>showMap());mapButton.id='map-btn';mapButton.title='Bản đồ (M)';
const micButton=$('nutmic');actions.append(mapButton,bag,chat,micButton,menuButton);header.replaceChildren(identity,h,status,actions);
const taskPill=make('div','task-pill');taskPill.hidden=true;header.after(taskPill);
const toast=make('div','game-toast');toast.hidden=true;toast.setAttribute('role','status');document.body.append(toast);let toastTimer;
window.duToast=(txt,kind='')=>{
 clearTimeout(toastTimer);toast.textContent=txt;toast.dataset.kind=kind;toast.hidden=false;toastTimer=setTimeout(()=>{toast.hidden=true},3000)
};

// Menu giữ tất cả tác vụ cũ; không mất chức năng khi thu gọn thanh HUD.
const menu=make('section','festival-overlay menu-overlay');menu.id='game-menu';menu.hidden=true;menu.setAttribute('role','dialog');menu.setAttribute('aria-modal','true');menu.setAttribute('aria-labelledby','menu-title');
menu.innerHTML='<div class="festival-window menu-window"><div class="festival-heading"><div><small>Du xuân Việt Nam</small><h2 id="menu-title">Menu trò chơi</h2></div><button class="subtle-btn menu-close" aria-label="Đóng menu">✕</button></div><div class="menu-body"><div class="menu-profile"><div id="menu-avatar"></div><div><strong id="menu-name"></strong><small id="menu-location"></small></div></div><div id="menu-actions" class="menu-grid"></div><div class="menu-settings"><label for="effects-btn"><b>Hiệu ứng hình ảnh</b><small>Chọn nhẹ để giảm pháo hoa, cánh hoa và chuyển động trang trí.</small></label><button id="effects-btn" class="subtle-btn"></button></div><div class="menu-caption">Tiền và vật phẩm trong trò chơi là ảo.</div></div></div>';
document.body.append(menu);
const groups=$('menu-actions');const original=oldButtons.filter(b=>b!==bag&&b!==chat&&b!==micButton);
for(const b of original){
 const fn=b.onclick;
 if(b===homeBtn)b.textContent='Nhà và cửa hàng';
 // Close the menu before calling the original handler. Works for help, profile, minigames, time and fullscreen.
 b.onclick=e=>{if(b!==clock&&b!==mute)closeMenu(false);return fn?.call(b,e)};
 b.classList.add('menu-action');groups.append(b);
}
const effectsBtn=$('effects-btn');function setEffects(){effectsBtn.textContent=richFX()?'Đầy đủ':'Nhẹ';effectsBtn.setAttribute('aria-pressed',String(richFX()));document.body.classList.toggle('lite-effects',!richFX())}
effectsBtn.onclick=()=>{effectsMode=richFX()?'lite':'full';try{localStorage.setItem('tet-effects',effectsMode)}catch{}if(!richFX()){fx=[];fw=[]}setEffects()};setEffects();
function closeMenu(refocus=true){menu.hidden=true;open=false;keys.l=keys.r=keys.u=keys.d=0;if(refocus)menuButton.focus({preventScroll:true})}
function showMenu(){if(open||next||login.style.display!=='none')return;open=true;keys.l=keys.r=keys.u=keys.d=0;menu.hidden=false;
 $('menu-avatar').innerHTML=veChibi(avatarAppearance(NHAN_VAT[gender],gear.equip),-1,'d').replace('width="560" height="720"','width="100%" height="100%"');
 $('menu-name').textContent=pname||'Bạn';who2.textContent='Đổi nhân vật';$('menu-location').textContent=locationName()+' · '+clockText();menu.querySelector('.menu-close').focus({preventScroll:true});
}
menu.querySelector('.menu-close').onclick=()=>closeMenu();menu.addEventListener('click',e=>{if(e.target===menu)closeMenu()});menu.addEventListener('keydown',e=>e.stopPropagation());

// Sổ bản đồ: sơ đồ dựa trực tiếp trên tọa độ của các cảnh trong trò chơi, không phải bản đồ địa lý thật.
const mapOverlay=make('section','festival-overlay');mapOverlay.id='map-overlay';mapOverlay.hidden=true;mapOverlay.setAttribute('role','dialog');mapOverlay.setAttribute('aria-modal','true');mapOverlay.setAttribute('aria-labelledby','map-title');
mapOverlay.innerHTML='<div class="festival-window map-window"><div class="festival-heading"><div><small>Khám phá</small><h2 id="map-title">Bản đồ du xuân</h2></div><button class="subtle-btn map-close" aria-label="Đóng bản đồ">✕</button></div><div class="map-layout"><div class="map-preview"><canvas id="overview" width="640" height="480" aria-label="Sơ đồ vị trí người chơi"></canvas><div class="map-legend"><span><i class="legend-player"></i> Bạn</span><span><i class="legend-quest"></i> Điểm tương tác</span></div></div><div class="map-guide"><small>Vị trí hiện tại</small><h3 id="map-area"></h3><div id="map-objectives"></div></div></div></div>';
document.body.append(mapOverlay);
function closeMap(){mapOverlay.hidden=true;open=false;keys.l=keys.r=keys.u=keys.d=0;mapButton.focus({preventScroll:true})}
mapOverlay.querySelector('.map-close').onclick=closeMap;mapOverlay.addEventListener('click',e=>{if(e.target===mapOverlay)closeMap()});mapOverlay.addEventListener('keydown',e=>e.stopPropagation());
function showMap(){if(open||next||login.style.display!=='none')return;open=true;keys.l=keys.r=keys.u=keys.d=0;mapOverlay.hidden=false;
 $('map-area').textContent=locationName();drawMap();mapOverlay.querySelector('.map-close').focus({preventScroll:true})
}
function drawMap(){
 const c=$('overview'),ctx=c.getContext('2d'),W=c.width,H=c.height,city=place==='city'&&!room,inside=isInterior(),[dw,dh]=city?[MW,MH]:room?[400,370]:dim();
 const scale=Math.min((W-42)/dw,(H-34)/dh),ox=(W-dw*scale)/2,oy=(H-dh*scale)/2,px=a=>ox+a*scale,py=b=>oy+b*scale;
 ctx.fillStyle='#f5e7ce';ctx.fillRect(0,0,W,H);ctx.fillStyle='#d2e2ac';ctx.fillRect(ox,oy,dw*scale,dh*scale);
 const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(px(x),py(y),w*scale,h*scale,9);ctx.fill()};
 const label=(s,x,y,fs=15,col='#5a3524')=>{ctx.fillStyle=col;ctx.textAlign='center';ctx.font='700 '+fs+'px sans-serif';ctx.fillText(s,px(x),py(y))};
 const pin=(x,y,done=false)=>{ctx.fillStyle=done?'#5b8b63':'#ac3441';ctx.beginPath();ctx.arc(px(x),py(y),6,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff8e8';ctx.lineWidth=2;ctx.stroke()};
 const hints=[];
 if(city){rect(20,20,760,610,'#ecd1a8');rect(820,20,760,610,'#d8c9dd');rect(20,650,760,630,'#c8b3a2');rect(820,650,760,630,'#d3e4b0');rect(0,610,1600,110,'#be906e');rect(745,0,110,1300,'#be906e');
  label('HÀ NỘI',380,90);label('HUẾ',1200,90);label('HỘI AN',380,780);label('SÀI GÒN',1200,780);
  rect(1000,160,400,130,'#a8432c');label('Ngọ Môn',1200,240,14,'#fff3d6');
  rect(1050,865,420,122,'#e3b971');label('Chợ Bến Thành',1260,955,13);
  POS.forEach((p,i)=>pin(...p,done.has(i)));label('BẾN XE',800,45,12);label('Sân khấu →',1470,675,12);
  hints.push('Tìm NPC chưa trò chuyện (chấm đỏ).','Huế: vào Ngọ Môn ở phía trên bên phải.','Sài Gòn: vào Chợ Bến Thành để mua và thử đồ.','Lối phía bắc đến bến xe; đường ngang bên phải đến sân khấu.');
 }else if(inside){rect(0,0,dw,dh,'#e6c5a0');rect(510,220,180,560,'#f8e7c5');
  if(place==='ben-thanh'){for(let i=0;i<6;i++){const x=i%2?780:106,y=175+Math.floor(i/2)*190;rect(x,y,310,175,['#b62735','#34734c','#26637a','#ba7721','#a43b73','#b64c29'][i]);label(GEAR_CATEGORIES[i],x+155,y+94,12,'#fff8e8');pin(x+155,y+200)}hints.push('Tiến đến phía trước quầy, bấm E để mua.','Mua xong sẽ tự trang bị. Bấm I để mở túi đồ.')}
  else{rect(500,225,200,550,'#a8432c');[185,600,1015].forEach(a=>pin(a,360));label('SẢNH CUNG ĐÌNH',600,100);hints.push('Khám phá sảnh, khu trưng bày và ba NPC.')}
  rect(500,795,200,80,'#8a5a38');label('Lối ra',600,845,12,'#fff8dc');hints.push('Đi xuống cuối bản đồ và bấm E để ra ngoài.');
 }else if(room){rect(0,0,400,370,'#ebcb91');rect(15,305,80,40,'#99724d');label('Lối ra',55,332,11);hints.push('Đi về bên trái và tương tác để ra ngoài.');}
 else if(place==='village'){rect(0,0,dw,dh,'#c5de9c');rect(0,470,dw,80,'#be906e');rect(0,1180,dw,120,'#69b1c4');[[1180,404,'Đình làng'],[1250,800,'Bầu Cua'],[430,628,'Sới gà'],[635,385,'Tiến Lên'],[1610,800,'Cây đa']].forEach(([a,b,l])=>{pin(a,b);label(l,a,b-22,11)});hints.push('Dạo làng, thăm đình và các trò chơi dân gian.','Lối trái đường dưới để ra quốc lộ.','Cafe Quê ở bên phải dãy sạp.');}
 else if(place==='cafe'){rect(25,70,1150,dh-100,'#e9c29b');for(const [a,b] of [[250,400],[600,400],[950,400],[250,610],[600,610],[950,610]]){rect(a-70,b-30,140,60,'#9f4d36');pin(a,b)}rect(980,220,190,70,'#a2391f');label('Quầy nước',1075,255,13,'#fff3d6');hints.push('Tiến đến một trong sáu bàn và bấm E để ngồi.','Mời bạn online, gọi nước hoặc trò chuyện.');}
 else if(place==='station'){rect(0,0,900,700,'#c7beb0');rect(150,120,180,120,'#487c74');label('Quầy vé',250,180,12,'#fff');pin(250,295);pin(640,440);label('Xe đỏ',640,410,12);hints.push('Mua vé tại quầy, rồi đến xe đỏ để về quê.','Lối ra ở giữa mép dưới.');}
 else if(place==='stage'){rect(60,80,780,290,'#9b4a4e');label('Sân khấu',450,230,15,'#fff2d2');hints.push('Tua giờ đến 18h để chọn video văn nghệ.','Đi hết mép trái để ra phố.');}
 else if(place==='highway'){rect(0,296,1600,238,'#777780');pin(1250,590);label('Vy',1250,570,12);hints.push('Gặp bé Vy bên đường. Đi về mép phải để vào làng.');}
 const meX=room?rx-vw/2+200:x,meY=room?322:Y;ctx.fillStyle='#128a79';ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(px(meX),py(meY),8,0,7);ctx.fill();ctx.stroke();
 const box=$('map-objectives');box.replaceChildren();hints.forEach((l,i)=>{const line=make('div','map-tip');line.append(make('span','tip-dot',String(i+1)),make('span','',l));box.append(line)});
}
addEventListener('keydown',e=>{
 if(!menu.hidden||!mapOverlay.hidden){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();!menu.hidden?closeMenu():closeMap()}return}
 if(e.repeat||open||next||login.style.display!=='none'||['INPUT','TEXTAREA','SELECT','BUTTON'].includes(e.target?.tagName))return;
 if(e.key.toLowerCase()==='m'){e.preventDefault();e.stopImmediatePropagation();showMap()}
},true);

// Thông tin nhỏ, không che nhân vật. Các thay đổi trạng thái không cần vẽ lại toàn bộ DOM.
let previousArea='',previousMoney=money,previousDone=done.size;
function statusFrame(){
 const loc=locationName();if(previousArea!==loc){$('location-value').textContent=loc;if(previousArea&&!open&&login.style.display==='none')window.duToast('Đã đến '+loc,'location');previousArea=loc;}
 $('world-clock').textContent=(isNight()?'☾ ':'☀ ')+clockText();
 const p=window.duPresence||{},el=$('world-status');el.classList.toggle('is-online',!!p.connected);el.lastChild.textContent=p.connected?`${p.count||1} online`:'Offline';
 const task=hold?'Nhiệm vụ · Đang cầm '+hold:'';
 if(taskPill.textContent!==task)taskPill.textContent=task;taskPill.hidden=!task;
 if(money>previousMoney&&login.style.display==='none')window.duToast('+'+(money-previousMoney).toLocaleString('vi-VN')+'đ lì xì','success');
 if(done.size!==previousDone){hud();previousDone=done.size}
 if(money!==previousMoney){hud();previousMoney=money}
}
setInterval(statusFrame,250);statusFrame();

// Lớp hiệu ứng ánh sáng & chuyển cảnh: vẽ sau nền và nhân vật, không thay đổi hitbox.
let vignette=null,vSize='';
function softLight(){
 const w=cv.width,h=cv.height,key=w+'x'+h;if(!w||!h)return;
 if(vSize!==key){vSize=key;vignette=document.createElement('canvas');vignette.width=Math.min(640,w);vignette.height=Math.min(420,h);
  const c=vignette.getContext('2d'),W=vignette.width,H=vignette.height,rad=c.createRadialGradient(W/2,H*.48,Math.min(W,H)*.27,W/2,H*.48,Math.hypot(W,H)*.59);rad.addColorStop(0,'#3c1d0900');rad.addColorStop(.63,'#3c1d0905');rad.addColorStop(1,'#32180830');c.fillStyle=rad;c.fillRect(0,0,W,H);
 }
 g.drawImage(vignette,0,0,w,h)
}
function petals(t){
 if(!richFX()||room||isInterior()||place==='station'||place==='stage'||place==='cafe'||login.style.display!=='none')return;
 const w=cv.width,h=cv.height,q=Math.min(devicePixelRatio||1,1.5);
 for(let i=0;i<13;i++){const seed=rnd(i+51),a=(rnd(i+7)*w+t*(.009+seed*.01)*q)%w,b=(rnd(i+15)*h+t*.018*q)%h;g.globalAlpha=.24+seed*.32;E(a+Math.sin(t/1150+i)*22*q,b,3.6*q,2.1*q,i%3?'#ffacca':'#ffe17b',t/960+i);}
 g.globalAlpha=1
}
const originalFrame=frame;
frame=t=>{
 originalFrame(t);g=main;g.save();g.setTransform(1,0,0,1,0,0);
 if(login.style.display==='none'){softLight();petals(t)}
 if(fade>0){const alpha=richFX()?Math.min(1,fade):Math.min(.9,fade);R(0,0,cv.width,cv.height,`rgba(42,19,18,${alpha})`)}
 g.restore()
};
})();
