// Lớp giao diện đồng bộ và hiệu ứng cuối khung hình; giữ nguyên bản đồ, luật chơi và nhân vật gốc.
(()=>{
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const action=(text,fn,cls='')=>{const b=make('button',cls,text);b.type='button';b.onclick=fn;return b};
const areas={station:'Bến xe Miền Đông',village:'Làng quê',highway:'Quốc lộ',stage:'Sân khấu xuân',cafe:'Cafe Quê','ngo-mon':'Ngọ Môn','ben-thanh':'Chợ Bến Thành','hoi-xuan':'Hội xuân','dan-cu':'Khu dân cư',nha:'Trong nhà'};
const locationName=()=>room?'Nhà '+room:(VUNG_DATA.cities[place]?.name||VUNG_DATA.landmarks[place]?.name||VUNG_DATA.stations[place]?.name||areas[place]||'Du xuân');
const clockText=()=>String(Math.floor(hour)).padStart(2,'0')+':'+String(Math.floor((hour%1)*60)).padStart(2,'0');
const header=document.querySelector('header'),oldButtons=[...header.querySelectorAll('button')],brand=header.querySelector('h1'),h=$('hud');
const identity=make('div','hud-identity');brand.className='hud-brand';const sub=make('div','hud-location');sub.append(make('span','location-marker','◆'),make('span','',locationName()));sub.lastChild.id='location-value';identity.append(brand,sub);
h.className='hud-stats';h.innerHTML='<div class="hud-stat wallet"><span class="coin-dot">✿</span><div><small>Lì xì</small><strong id="wallet-value"></strong></div></div><div class="hud-stat quest-stat"><div><small>Du xuân</small><strong id="quest-value"></strong></div><div class="quest-track"><span id="quest-fill"></span></div></div>';hud();
const status=make('div','hud-status');status.innerHTML='<div id="world-clock"></div><div id="world-status"><span class="online-dot"></span><span>Offline</span></div>';
const actions=make('div','hud-actions');const bag=$('inventory-btn'),chat=$('chat-btn');chat.title='Chat với người chơi (Enter)';
const menuButton=action('Menu',()=>showMenu(),'hud-menu');menuButton.id='menu-btn';menuButton.setAttribute('aria-label','Menu trò chơi');
const mapButton=action('Bản đồ',()=>duBanDo.mo());mapButton.id='map-btn';mapButton.title='Bản đồ (M)';
const micButton=$('nutmic');actions.append(mapButton,bag,chat,micButton,menuButton);header.replaceChildren(identity,h,status,actions);
const taskPill=make('div','task-pill');taskPill.hidden=true;header.after(taskPill);
const toast=make('div','game-toast');toast.hidden=true;toast.setAttribute('role','status');document.body.append(toast);let toastTimer;
window.duToast=(txt,kind='',ms=3000)=>{
 clearTimeout(toastTimer);toast.textContent=txt;toast.dataset.kind=kind;toast.hidden=false;toastTimer=setTimeout(()=>{toast.hidden=true},ms)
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

// Bản đồ và phím M nằm trong bando.js
addEventListener('keydown',e=>{if(!menu.hidden&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeMenu()}},true);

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
 if(!richFX()||room||isCovered()||VUNG_DATA.own(VUNG_DATA.stations,place)||place==='stage'||place==='cafe'||login.style.display!=='none')return;
 const w=cv.width,h=cv.height,q=Math.min(devicePixelRatio||1,1.5);
 for(let i=0;i<13;i++){const seed=rnd(i+51),a=(rnd(i+7)*w+t*(.009+seed*.01)*q)%w,b=(rnd(i+15)*h+t*.018*q)%h;g.globalAlpha=.24+seed*.32;E(a+Math.sin(t/1150+i)*22*q,b,3.6*q,2.1*q,i%3?'#ffacca':'#ffe17b',t/960+i);}
 g.globalAlpha=1
}
const originalFrame=frame;
frame=t=>{
 originalFrame(t);g=main;g.save();g.setTransform(1,0,0,1,0,0);
 if(login.style.display==='none'){softLight();petals(t)}
 if(fade>0){const alpha=richFX()||!next&&fade===1?Math.min(1,fade):Math.min(.9,fade);R(0,0,cv.width,cv.height,`rgba(42,19,18,${alpha})`);if(!next&&fade===1)T('Đang tới nơi…',cv.width/2,cv.height/2,Math.round(cv.height/22),'#ffe3a8')}
 g.restore()
};
})();
