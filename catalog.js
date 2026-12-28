// Catalog dùng chung giữa trình duyệt và server. Chỉ các mã đã biết được đồng bộ ngoại hình.
const GEAR_SLOTS=Object.freeze({hand:'Cầm tay',outfit:'Trang phục',hat:'Mũ / khăn'});
const GEAR_CATEGORIES=Object.freeze(['Bánh & mứt','Trái cây','Vải & áo dài','Quà lưu niệm','Hoa Tết','Ẩm thực']);
const GEAR_ITEMS=Object.freeze({
 'banh-chung':{name:'Bánh chưng',category:0,slot:'hand',price:8000,cam:'banhgoi',desc:'Bánh gói lá xanh, buộc lạt vàng.'},
 'hop-mut':{name:'Hộp mứt xuân',category:0,slot:'hand',price:12000,cam:'mut',desc:'Hộp quà đỏ dành tặng người thân.'},
 'gio-quyt':{name:'Giỏ quýt',category:1,slot:'hand',price:9000,cam:'fruit',desc:'Giỏ quýt vàng mọng, mang may mắn.'},
 'gio-trai-cay':{name:'Giỏ ngũ quả',category:1,slot:'hand',price:18000,cam:'fruitmix',desc:'Giỏ trái cây nhiều màu sắc.'},
 'ao-do':{name:'Áo dài son',category:2,slot:'outfit',price:24000,ao:'#b92540',hoa:'#ffe2a0',hoatiet:'tho',desc:'Áo dài đỏ sang trọng, điểm họa tiết vàng.'},
 'ao-ngoc':{name:'Áo dài ngọc',category:2,slot:'outfit',price:24000,ao:'#269a87',hoa:'#fff0c7',hoatiet:'sen',desc:'Áo dài xanh ngọc với họa tiết hoa sen.'},
 'non-la':{name:'Nón lá',category:3,slot:'hat',price:13000,mu:'non',quai:'#d9978c',desc:'Nón lá truyền thống, hợp cả áo dài nam và nữ.'},
 'quat-gam':{name:'Quạt gấm',category:3,slot:'hand',price:11000,cam:'quat',desc:'Quạt tay hồng đào, điểm hoa nhỏ.'},
 'mai-vang':{name:'Cành mai vàng',category:4,slot:'hand',price:10000,cam:'mai',desc:'Nhánh mai vàng rực rỡ đón năm mới.'},
 'dao-hong':{name:'Cành đào hồng',category:4,slot:'hand',price:10000,cam:'dao',desc:'Nhánh đào hồng bừng nở.'},
 'bo-hoa':{name:'Bó hoa xuân',category:4,slot:'hand',price:15000,cam:'bouquet',desc:'Bó cúc và hoa hồng gói giấy lụa.'},
 'banh-mi':{name:'Bánh mì Sài Gòn',category:5,slot:'hand',price:6000,cam:'banhmi',desc:'Ổ bánh mì thơm giòn mang theo khi dạo chợ.'},
 'tra-xuan':{name:'Ly trà xuân',category:5,slot:'hand',price:5000,cam:'tra',desc:'Ly trà ấm trong ngày đầu năm.'},
 // quà riêng của Hội xuân, không bán ở chợ
 'khan-hoi':{name:'Khăn đóng hội làng',category:null,slot:'hat',price:0,mu:'dong',mauMu:'#c4161f',desc:'Quà của trùm hội, dành cho người thắng đủ năm trò ở Hội xuân.'}
});
const EMPTY_LOOK=()=>({hand:null,outfit:null,hat:null});
function validLook(value){
 const out=EMPTY_LOOK();
 if(value&&typeof value==='object')for(const slot of Object.keys(out)){
  const id=value[slot];if(typeof id==='string'&&Object.hasOwn(GEAR_ITEMS,id)&&GEAR_ITEMS[id].slot===slot)out[slot]=id;
 }
 return out;
}
function restoreGear(value){
 const owned=Array.isArray(value?.owned)?[...new Set(value.owned.filter(id=>typeof id==='string'&&Object.hasOwn(GEAR_ITEMS,id)))]:[];
 const equip=validLook(value?.equip);
 for(const slot of Object.keys(equip))if(!owned.includes(equip[slot]))equip[slot]=null;
 return {owned,equip};
}
function purchaseGear(state,id,balance){
 const item=Object.hasOwn(GEAR_ITEMS,id)?GEAR_ITEMS[id]:null;
 if(!item)return {ok:false,reason:'Vật phẩm không tồn tại.'};
 if(item.category===null)return {ok:false,reason:'Vật phẩm này không bán.'};
 if(state.owned.includes(id))return {ok:false,reason:'Bạn đã sở hữu vật phẩm này.'};
 if(!Number.isFinite(balance)||balance<item.price)return {ok:false,reason:'Bạn chưa đủ lì xì.'};
 state.owned.push(id);state.equip[item.slot]=id;return {ok:true,balance:balance-item.price};
}
function equipGear(state,id){
 const item=Object.hasOwn(GEAR_ITEMS,id)?GEAR_ITEMS[id]:null;
 if(!item||!state.owned.includes(id))return false;
 state.equip[item.slot]=state.equip[item.slot]===id?null:id;return true;
}
const validTask=task=>['nước','củi','bánh'].includes(task)?task:'';
function avatarAppearance(base,look,task=''){
 const q={...base,cam:''},eq=validLook(look);
 if(eq.outfit){const {ao,hoa,hoatiet}=GEAR_ITEMS[eq.outfit];Object.assign(q,{ao,hoa,hoatiet,mauMu:ao});}
 if(eq.hat){const {mu,quai,mauMu}=GEAR_ITEMS[eq.hat];Object.assign(q,{mu,quai});if(mauMu)q.mauMu=mauMu;}
 q.cam=eq.hand?GEAR_ITEMS[eq.hand].cam:'';
 // Vật phẩm nhiệm vụ được ưu tiên tạm thời, không thay đổi trang bị đã chọn.
 if(validTask(task))q.cam={'nước':'water','củi':'wood','bánh':'banhgoi'}[task];
 return q;
}
if(typeof module!=='undefined'&&module.exports)module.exports={GEAR_ITEMS,GEAR_SLOTS,validLook,restoreGear,purchaseGear,equipGear,validTask,avatarAppearance};
