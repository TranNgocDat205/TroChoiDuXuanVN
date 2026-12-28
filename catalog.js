// Catalog dùng chung giữa trình duyệt và server. Chỉ các mã đã biết được đồng bộ ngoại hình.
const GEAR_SLOTS=Object.freeze({hand:'Cầm tay',outfit:'Trang phục',hat:'Mũ / khăn'});
const GEAR_CATEGORIES=Object.freeze(['Bánh & mứt','Trái cây','Vải & áo dài','Quà lưu niệm','Hoa Tết','Ẩm thực']);
const GEAR_ITEMS=Object.freeze({
 // Bánh và mứt
 'banh-chung':{name:'Bánh chưng',category:0,slot:'hand',price:8000,cam:'banhgoi',desc:'Bánh gói lá xanh, buộc lạt vàng.'},
 'hop-mut':{name:'Hộp mứt xuân',category:0,slot:'hand',price:12000,cam:'mut',desc:'Khay mứt tám cạnh nhiều màu, biếu người thân.'},
 'banh-tet':{name:'Bánh tét',category:0,slot:'hand',price:9000,cam:'banhtet',desc:'Đòn bánh nhân đậu mỡ, món Tết phương Nam.'},
 'banh-u':{name:'Chùm bánh ú',category:0,slot:'hand',price:6000,cam:'banhu',desc:'Ba chiếc bánh ú nhỏ gói lá, buộc thành chùm.'},
 'banh-day':{name:'Bánh giầy giò',category:0,slot:'hand',price:5000,cam:'banhday',desc:'Bánh nếp trắng dẻo, kẹp khoanh giò.'},
 'mut-dua':{name:'Mứt dừa',category:0,slot:'hand',price:7000,cam:'mutdua',desc:'Sợi dừa cuộn hồng, xanh, vàng, trắng.'},
 'mut-gung':{name:'Mứt gừng',category:0,slot:'hand',price:6000,cam:'mutgung',desc:'Lát gừng phủ đường, cay ấm ngày xuân.'},
 'hat-dua':{name:'Hũ hạt dưa',category:0,slot:'hand',price:5000,cam:'hatdua',desc:'Hạt dưa đỏ cắn tí tách lúc chuyện trò.'},
 'o-mai':{name:'Hũ ô mai',category:0,slot:'hand',price:7000,cam:'omai',desc:'Mơ, sấu, mận đủ vị chua cay mặn ngọt.'},
 'keo-dua':{name:'Kẹo dừa',category:0,slot:'hand',price:5000,cam:'keodua',desc:'Kẹo dừa dẻo thơm gói giấy màu.'},
 'banh-dau-xanh':{name:'Bánh đậu xanh',category:0,slot:'hand',price:8000,cam:'dauxanh',desc:'Bánh mềm tan, uống với trà nóng.'},
 'banh-tai-heo':{name:'Bánh tai heo',category:0,slot:'hand',price:4000,cam:'taiheo',desc:'Bánh giòn xoắn vân nâu, tuổi thơ ai cũng mê.'},
 // Trái cây
 'gio-quyt':{name:'Giỏ quýt',category:1,slot:'hand',price:9000,cam:'fruit',desc:'Giỏ quýt vàng mọng, mang may mắn.'},
 'gio-trai-cay':{name:'Giỏ ngũ quả',category:1,slot:'hand',price:18000,cam:'fruitmix',desc:'Giỏ trái cây nhiều màu bày bàn thờ.'},
 'dua-hau':{name:'Dưa hấu Tết',category:1,slot:'hand',price:12000,cam:'duahau',desc:'Quả dưa tròn dán giấy đỏ cầu may.'},
 'mang-cau':{name:'Mãng cầu',category:1,slot:'hand',price:7000,cam:'mangcau',desc:'Quả đầu tiên trong câu cầu sung vừa đủ xài.'},
 'xoai':{name:'Xoài cát',category:1,slot:'hand',price:8000,cam:'xoai',desc:'Xoài chín vàng, ngọt thơm.'},
 'thanh-long':{name:'Thanh long',category:1,slot:'hand',price:7000,cam:'thanhlong',desc:'Vỏ hồng rực, ruột trắng hạt mè.'},
 'buoi':{name:'Bưởi da xanh',category:1,slot:'hand',price:10000,cam:'buoi',desc:'Quả bưởi thắt nơ đỏ, tép mọng nước.'},
 'dua-xiem':{name:'Dừa xiêm',category:1,slot:'hand',price:6000,cam:'duaxiem',desc:'Dừa mát lạnh cắm sẵn ống hút.'},
 'nai-chuoi':{name:'Nải chuối',category:1,slot:'hand',price:6000,cam:'chuoi',desc:'Nải chuối vàng ươm như bàn tay che chở.'},
 'sau-rieng':{name:'Sầu riêng',category:1,slot:'hand',price:20000,cam:'saurieng',desc:'Vua trái cây, múi vàng béo ngậy.'},
 'trai-thom':{name:'Trái thơm',category:1,slot:'hand',price:6000,cam:'thom',desc:'Trái thơm vàng ruộm, chua chua ngọt ngọt.'},
 'mang-cut':{name:'Măng cụt',category:1,slot:'hand',price:11000,cam:'mangcut',desc:'Vỏ tím, ruột trắng, vị thanh mát.'},
 // Vải và áo dài
 'ao-do':{name:'Áo dài son',category:2,slot:'outfit',price:24000,ao:'#b92540',hoa:'#ffe2a0',hoatiet:'tho',desc:'Áo dài đỏ sang trọng, điểm họa tiết vàng.'},
 'ao-ngoc':{name:'Áo dài ngọc',category:2,slot:'outfit',price:24000,ao:'#269a87',hoa:'#fff0c7',hoatiet:'sen',desc:'Áo dài xanh ngọc với họa tiết hoa sen.'},
 'ao-hong':{name:'Áo dài hồng đào',category:2,slot:'outfit',price:24000,ao:'#ff7fa6',hoa:'#fff0f5',hoatiet:'dao',desc:'Sắc hồng ngọt ngào, cành đào uốn quanh tà.'},
 'ao-vang':{name:'Áo dài hoàng yến',category:2,slot:'outfit',price:26000,ao:'#f7b81f',hoa:'#fff7dc',hoatiet:'mai',desc:'Vàng nắng xuân, điểm hoa mai trắng.'},
 'ao-tim':{name:'Áo dài tím Huế',category:2,slot:'outfit',price:26000,ao:'#8a5bc8',hoa:'#f0dcff',hoatiet:'cuc',desc:'Tím mộng mơ, thêu hoa cúc.'},
 'ao-lam':{name:'Áo dài mây xanh',category:2,slot:'outfit',price:24000,ao:'#3f8fe0',hoa:'#ffffff',hoatiet:'may',desc:'Xanh da trời, mây trắng bồng bềnh.'},
 'ao-trang':{name:'Áo dài lụa trắng',category:2,slot:'outfit',price:22000,ao:'#fdf6ee',hoa:'#f2607e',hoatiet:'dao',desc:'Lụa trắng tinh khôi, thêu cánh hoa hồng.'},
 'ao-nhung':{name:'Áo dài nhung đen',category:2,slot:'outfit',price:32000,ao:'#3b3350',hoa:'#ffd76a',hoatiet:'chim',desc:'Nhung đen thêu đôi chim vàng, rất quý phái.'},
 'ao-truc':{name:'Áo dài trúc xanh',category:2,slot:'outfit',price:24000,ao:'#7fbf4d',hoa:'#f4ffd9',hoatiet:'truc',desc:'Xanh lá non với khóm trúc.'},
 'ao-ca-chep':{name:'Áo dài cá chép',category:2,slot:'outfit',price:28000,ao:'#2b5fa8',hoa:'#ffa24a',hoatiet:'ca',desc:'Đôi cá chép vượt sóng, chúc năm mới thành công.'},
 'ao-trong-dong':{name:'Áo dài trống đồng',category:2,slot:'outfit',price:30000,ao:'#9a5a34',hoa:'#ffd98a',hoatiet:'trong',desc:'Nâu đất ấm áp, in mặt trống đồng.'},
 'ao-cam':{name:'Áo dài cam quýt',category:2,slot:'outfit',price:24000,ao:'#ff8a3d',hoa:'#fff3d0',hoatiet:'cuc',desc:'Màu cam tươi như mâm quýt ngày Tết.'},
 // Quà lưu niệm
 'non-la':{name:'Nón lá',category:3,slot:'hat',price:13000,mu:'non',quai:'#d9978c',desc:'Nón lá truyền thống, hợp cả áo dài nam và nữ.'},
 'non-tho':{name:'Nón bài thơ',category:3,slot:'hat',price:15000,mu:'tho',quai:'#9a63d6',desc:'Nón Huế quai lụa tím, thêu mấy dòng thơ.'},
 'non-quai-thao':{name:'Nón quai thao',category:3,slot:'hat',price:22000,mu:'thao',desc:'Nón ba tầm của liền chị quan họ, tua vàng hai bên.'},
 'khan-lam':{name:'Khăn đóng lam',category:3,slot:'hat',price:16000,mu:'dong',mauMu:'#2f6fd0',desc:'Khăn đóng xanh lam, viền vàng.'},
 'khan-vang':{name:'Khăn đóng vàng',category:3,slot:'hat',price:18000,mu:'dong',mauMu:'#f0a91f',desc:'Khăn đóng vàng óng, đi cùng áo dài nào cũng nổi.'},
 'khan-ran':{name:'Khăn rằn',category:3,slot:'hat',price:9000,mu:'ran',mauMu:'#3a3550',desc:'Khăn rằn ca rô buộc đầu, chất miền Tây.'},
 'mu-coi':{name:'Mũ cói cài hoa',category:3,slot:'hat',price:14000,mu:'coi',mauMu:'#f43b47',desc:'Mũ cói rộng vành, băng đỏ cài hoa.'},
 'mu-tai-beo':{name:'Mũ tai bèo',category:3,slot:'hat',price:11000,mu:'taibeo',mauMu:'#6f9a4a',desc:'Mũ vải xanh mềm, gắn sao vàng.'},
 'vong-hoa':{name:'Vòng hoa xuân',category:3,slot:'hat',price:12000,mu:'hoa',desc:'Vòng hoa đội đầu kết từ hoa tươi.'},
 'quat-gam':{name:'Quạt gấm',category:3,slot:'hand',price:11000,cam:'quat',desc:'Quạt tay hồng đào, điểm hoa nhỏ.'},
 'den-ong-sao':{name:'Đèn ông sao',category:3,slot:'hand',price:9000,cam:'ongsao',desc:'Đèn sao năm cánh dán giấy kiếng.'},
 'den-long':{name:'Đèn lồng lụa',category:3,slot:'hand',price:14000,cam:'denlong',desc:'Đèn lồng lụa đỏ kiểu Hội An.'},
 'to-he':{name:'Tò he gà trống',category:3,slot:'hand',price:5000,cam:'tohe',desc:'Con gà nặn bằng bột màu, cắm que tre.'},
 'chong-chong':{name:'Chong chóng',category:3,slot:'hand',price:4000,cam:'chongchong',desc:'Chong chóng giấy bốn màu, đi là quay.'},
 'heo-dat':{name:'Heo đất',category:3,slot:'hand',price:10000,cam:'heodat',desc:'Bỏ lì xì vào đây, cuối năm đập heo.'},
 'trong-lac':{name:'Trống lắc',category:3,slot:'hand',price:7000,cam:'trong',desc:'Lắc một cái kêu tung tung.'},
 'sao-truc':{name:'Sáo trúc',category:3,slot:'hand',price:12000,cam:'saotruc',desc:'Sáo trúc buộc tua đỏ.'},
 'dieu-giay':{name:'Diều giấy',category:3,slot:'hand',price:9000,cam:'dieu',desc:'Diều bốn màu có mặt cười.'},
 // Hoa Tết
 'mai-vang':{name:'Cành mai vàng',category:4,slot:'hand',price:10000,cam:'mai',desc:'Nhánh mai vàng rực rỡ đón năm mới.'},
 'dao-hong':{name:'Cành đào hồng',category:4,slot:'hand',price:10000,cam:'dao',desc:'Nhánh đào hồng bừng nở.'},
 'bo-hoa':{name:'Bó hoa xuân',category:4,slot:'hand',price:15000,cam:'bouquet',desc:'Bó hoa nhiều loại gói giấy lụa.'},
 'cuc-mam-xoi':{name:'Cúc mâm xôi',category:4,slot:'hand',price:14000,cam:'cucvang',desc:'Chậu cúc tròn đầy như mâm xôi vàng.'},
 'van-tho':{name:'Chậu vạn thọ',category:4,slot:'hand',price:9000,cam:'vantho',desc:'Hoa vạn thọ cam vàng, chúc sống lâu.'},
 'hoa-sen':{name:'Bó sen hồng',category:4,slot:'hand',price:12000,cam:'sen',desc:'Sen hồng thơm dịu, buộc dây đỏ.'},
 'lay-on':{name:'Hoa lay ơn',category:4,slot:'hand',price:11000,cam:'layon',desc:'Ba nhành lay ơn cắm bàn thờ ngày Tết.'},
 'hong-do':{name:'Bó hồng đỏ',category:4,slot:'hand',price:16000,cam:'hong',desc:'Hồng đỏ thắm gói giấy xanh đậm.'},
 'huong-duong':{name:'Hướng dương',category:4,slot:'hand',price:8000,cam:'huongduong',desc:'Bông hướng dương to luôn quay về nắng.'},
 'lan-ho-diep':{name:'Lan hồ điệp',category:4,slot:'hand',price:22000,cam:'lan',desc:'Chậu lan tím sang trọng.'},
 'quat-canh':{name:'Chậu quất',category:4,slot:'hand',price:18000,cam:'quatcanh',desc:'Quất sai trĩu quả, cả năm sung túc.'},
 'thuoc-duoc':{name:'Thược dược',category:4,slot:'hand',price:9000,cam:'thuocduoc',desc:'Hoa nhiều lớp cánh, nét Tết xưa Hà Nội.'},
 // Ẩm thực
 'banh-mi':{name:'Bánh mì Sài Gòn',category:5,slot:'hand',price:6000,cam:'banhmi',desc:'Ổ bánh mì thơm giòn mang theo khi dạo chợ.'},
 'tra-xuan':{name:'Ly trà xuân',category:5,slot:'hand',price:5000,cam:'tra',desc:'Ly trà ấm trong ngày đầu năm.'},
 'to-pho':{name:'Tô phở bò',category:5,slot:'hand',price:10000,cam:'pho',desc:'Nước dùng nóng hổi, bò tái, hành xanh.'},
 'ca-phe-sua':{name:'Cà phê sữa đá',category:5,slot:'hand',price:6000,cam:'caphe',desc:'Cà phê đậm, sữa đặc, đá lạnh.'},
 'nuoc-mia':{name:'Nước mía tắc',category:5,slot:'hand',price:4000,cam:'nuocmia',desc:'Nước mía ép tươi thêm trái tắc.'},
 'che-ba-mau':{name:'Chè ba màu',category:5,slot:'hand',price:6000,cam:'che',desc:'Đậu đỏ, đậu xanh, thạch lá dứa, nước cốt dừa.'},
 'goi-cuon':{name:'Gỏi cuốn',category:5,slot:'hand',price:7000,cam:'goicuon',desc:'Cuốn tôm thịt rau sống, chấm tương đậu.'},
 'banh-xeo':{name:'Bánh xèo',category:5,slot:'hand',price:9000,cam:'banhxeo',desc:'Bánh vàng giòn nhân tôm giá.'},
 'com-tam':{name:'Cơm tấm',category:5,slot:'hand',price:10000,cam:'comtam',desc:'Sườn nướng, trứng ốp la, dưa leo.'},
 'xien-nuong':{name:'Xiên nướng',category:5,slot:'hand',price:6000,cam:'xien',desc:'Ba xiên nướng thơm lừng góc chợ.'},
 'xoi-gac':{name:'Xôi gấc',category:5,slot:'hand',price:7000,cam:'xoigac',desc:'Xôi đỏ cam lấy may đầu năm.'},
 'bap-nuong':{name:'Bắp nướng',category:5,slot:'hand',price:4000,cam:'bap',desc:'Bắp nướng mỡ hành nóng tay.'},
 'banh-trang-nuong':{name:'Bánh tráng nướng',category:5,slot:'hand',price:5000,cam:'banhtrang',desc:'Bánh tráng trứng, tôm khô, hành lá.'},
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
