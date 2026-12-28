// Kho vật phẩm cá nhân và chợ Bến Thành. Dùng cùng ví lì xì offline của dự án.
(()=>{
const $g=id=>document.getElementById(id),moneyText=n=>n.toLocaleString('vi-VN')+'đ';
const node=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const button=(label,fn,cls='')=>{const b=node('button',cls,label);b.type='button';b.onclick=fn;return b};
const gearOverlay=node('section','festival-overlay');gearOverlay.id='gear-overlay';gearOverlay.hidden=true;gearOverlay.setAttribute('role','dialog');gearOverlay.setAttribute('aria-modal','true');gearOverlay.setAttribute('aria-labelledby','gear-title');
gearOverlay.innerHTML='<div class="festival-window gear-window"><div class="festival-heading"><div><small id="gear-context"></small><h2 id="gear-title"></h2></div><div class="gear-wallet"><span>Lì xì</span><strong id="gear-money"></strong></div><button id="gear-close" class="subtle-btn" type="button" aria-label="Đóng cửa sổ">✕</button></div><div class="gear-layout"><div class="gear-preview"><div class="preview-art" id="gear-preview-art"></div><b id="gear-preview-name"></b><div id="gear-slots"></div></div><div class="gear-content"><div class="gear-tabs" id="gear-tabs"></div><div id="gear-hint" role="status"></div><div id="gear-list" class="gear-list"></div></div></div><div class="gear-footer"><span id="gear-note"></span><button id="gear-inventory-view" class="subtle-btn" type="button">Túi đồ</button></div></div>';
document.body.append(gearOverlay);
let mode='inventory',category=0,atShop=null,shopContext=null,previousFocus=null,previewCache=new Map();
const ctx=$g('gear-context'),title=$g('gear-title'),wallet=$g('gear-money'),art=$g('gear-preview-art'),slots=$g('gear-slots'),tabs=$g('gear-tabs'),list=$g('gear-list'),hint=$g('gear-hint'),note=$g('gear-note'),toggle=$g('gear-inventory-view');
const iconSvg=id=>{const item=GEAR_ITEMS[id];const k=id+'|'+gender;if(previewCache.has(k))return previewCache.get(k);
 if(item.slot==='hand'){const icon=veVatPham(item.cam);if(icon){previewCache.set(k,icon);return icon}}
 const look=EMPTY_LOOK();look[item.slot]=id;
 // Dùng chính sprite của nhân vật để xem trước; vật phẩm thật cũng có đúng màu/hình này.
 const crop=item.slot==='hat'?'-66 -165 132 122':'-36 -43 72 49';
 const val=veChibi({...avatarAppearance(NHAN_VAT[gender],look),tay0:1},-1,'d').replace('viewBox="-70 -175 140 180"','viewBox="'+crop+'"').replace('width="560" height="720"','width="100%" height="100%" style="display:block"');previewCache.set(k,val);return val
};
function message(s,kind=''){hint.textContent=s;hint.dataset.kind=kind}
function preview(){
 art.innerHTML=veChibi(avatarAppearance(NHAN_VAT[gender],gear.equip),-1,'d').replace('width="560" height="720"','width="100%" height="100%" style="display:block"');
 $g('gear-preview-name').textContent=pname||'Nhân vật của bạn';slots.replaceChildren();
 for(const [slot,label] of Object.entries(GEAR_SLOTS)){
  const id=gear.equip[slot],row=node('div','gear-slot');const txt=node('div');txt.append(node('small','',label),node('b','',id?GEAR_ITEMS[id].name:'Chưa trang bị'));
  row.append(txt);if(id){const remove=button('Cất',()=>{equipGear(gear,id);update('Đã cất '+GEAR_ITEMS[id].name+'.','ok')},'slot-remove');remove.setAttribute('aria-label','Cất '+GEAR_ITEMS[id].name);row.append(remove)}slots.append(row)
 }
 if(hold)slots.append(node('small','gear-task','Đang cầm vật phẩm nhiệm vụ: '+hold+'. Đồ cầm tay sẽ hiện lại sau khi hoàn thành.'));
}
function purchase(id){
 // Xác thực lại tại thời điểm nhấp, không cho mua vật phẩm của quầy khác.
 if(mode!=='shop'||category!==atShop||GEAR_ITEMS[id]?.category!==atShop)return message('Hãy đến đúng quầy để mua vật phẩm.','error');
 const r=purchaseGear(gear,id,money);if(!r.ok)return message(r.reason,'error');
 money=r.balance;hud();save();update('Đã mua và trang bị '+GEAR_ITEMS[id].name+'!','ok');window.duToast?.('Đã nhận '+GEAR_ITEMS[id].name,'success');
}
function update(msg,kind=''){
 hud();save();draw();if(msg)message(msg,kind);
 // Prewarm góc đứng để món đồ xuất hiện ngay sau khi đóng túi.
 for(const f of ['d','u','s'])sprite({me:1,face:f},-1,0);
}
function draw(){
 const shop=mode==='shop';ctx.textContent=shop?'Chợ Bến Thành':'Tủ đồ cá nhân';title.textContent=shop?GEAR_CATEGORIES[category]:'Túi đồ';
 wallet.textContent=moneyText(money);note.textContent=shop?'Quầy này dùng tiền lì xì trong game. Vật phẩm mua được sẽ tự trang bị.':'Trang bị cùng lúc một món cầm tay, một áo và một mũ.';
 toggle.hidden=!shopContext;toggle.textContent=shop?'Túi đồ':'Về quầy '+GEAR_CATEGORIES[atShop];
 tabs.replaceChildren();tabs.hidden=shop;list.replaceChildren();preview();
 const filters=shop?[['all',GEAR_CATEGORIES[category]]]:[['all','Tất cả'],...Object.entries(GEAR_SLOTS)];
 if(!shop&&selectedFilter!=='all'&&!GEAR_SLOTS[selectedFilter])selectedFilter='all';
 filters.forEach(([id,name])=>{const b=button(name,()=>{selectedFilter=id;draw()},'gear-tab');b.setAttribute('aria-pressed',String(shop||selectedFilter===id));tabs.append(b)});
 const ids=shop?Object.keys(GEAR_ITEMS).filter(id=>GEAR_ITEMS[id].category===category):gear.owned.filter(id=>selectedFilter==='all'||GEAR_ITEMS[id].slot===selectedFilter);
 if(!ids.length){const blank=node('div','gear-empty');blank.append(node('strong','','Chưa có vật phẩm'),node('p','','Hãy ghé các quầy ở chợ Bến Thành để mua đồ du xuân.'));list.append(blank);}
 for(const id of ids){
  const d=GEAR_ITEMS[id],owns=gear.owned.includes(id),equipped=gear.equip[d.slot]===id;
  const card=node('article','gear-card'+(equipped?' equipped':''));card.dataset.item=id;
  const picture=node('div','gear-art');picture.innerHTML=iconSvg(id);
  const info=node('div','gear-info');info.append(node('small','gear-kind',GEAR_SLOTS[d.slot]),node('h3','',d.name),node('p','',d.desc));
  const foot=node('div','gear-card-foot');
  if(!owns){
   foot.append(node('strong','price',moneyText(d.price)));const buy=button(money<d.price?'Thiếu lì xì':'Mua & trang bị',()=>purchase(id),'primary-btn');
   buy.disabled=money<d.price;buy.dataset.action='buy';foot.append(buy)
  }else{
   foot.append(node('span','owned-tag',equipped?'Đang dùng':'Đã sở hữu'));
   const eq=button(equipped?'Cất':'Trang bị',()=>{if(equipGear(gear,id))update((equipped?'Đã cất ':'Đã trang bị ')+d.name+'.','ok')},equipped?'subtle-btn':'primary-btn');eq.dataset.action=equipped?'unequip':'equip';foot.append(eq)
  }
  card.append(picture,info,foot);list.append(card)
 }
}
let selectedFilter='all';
function closeGear(){
 if(gearOverlay.hidden)return;gearOverlay.hidden=true;open=false;keys.l=keys.r=keys.u=keys.d=0;shopContext=null;atShop=null;save();previousFocus?.focus({preventScroll:true});
}
function showGear(shop=null){
 if(open||next||login.style.display!=='none')return;
 previousFocus=document.activeElement;open=true;keys.l=keys.r=keys.u=keys.d=0;v=vy=0;shopContext=shop;atShop=shop?.type??null;mode=shop?'shop':'inventory';category=shop?.type??0;selectedFilter='all';gearOverlay.hidden=false;message(shop?.msg||'');draw();$g('gear-close').focus({preventScroll:true});
}
toggle.onclick=()=>{if(!shopContext)return;mode=mode==='shop'?'inventory':'shop';selectedFilter='all';message(mode==='shop'?shopContext.msg:'');draw()};
$g('gear-close').onclick=closeGear;
gearOverlay.addEventListener('click',e=>{if(e.target===gearOverlay)closeGear()});
gearOverlay.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();closeGear()}});
addEventListener('keydown',e=>{if(!gearOverlay.hidden){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeGear()}return}if(!e.repeat&&e.key.toLowerCase()==='i'&&!open&&!next&&login.style.display==='none'&&!['INPUT','TEXTAREA','SELECT','BUTTON'].includes(e.target?.tagName)){e.preventDefault();e.stopImmediatePropagation();showGear()}},true);
const bag=button('Túi đồ',()=>showGear());bag.id='inventory-btn';bag.title='Túi đồ (I)';document.querySelector('header').append(bag);
window.duOpenShop=shop=>{if(place==='ben-thanh'&&!room&&Number.isInteger(shop.type))showGear(shop)};
window.duOpenInventory=()=>showGear();
})();
