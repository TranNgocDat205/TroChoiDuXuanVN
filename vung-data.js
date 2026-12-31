// Dữ liệu dùng chung trình duyệt và máy chủ. Tọa độ là tọa độ chân nhân vật.
// Mọi bản đồ thành phố dùng 1600 × 1300 như sảnh GitHub; nội thất 1200 × 900.
(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.VUNG_DATA=data})(typeof globalThis!=='undefined'?globalThis:this,()=>{
 const W=1600,H=1300,IW=1200,IH=900;
 const cities={
  city:{name:'Sài Gòn',color:'#f4d8ac',flower:'#ffd23c',host:[800,750],guide:'Cô hướng dẫn du xuân',n:2,station:'station',stationName:'Bến xe Miền Đông',gate:[800,190],arrival:[800,240]},
  hue:{name:'Huế',color:'#e8d2bb',flower:'#ff8fb8',host:[800,800],guide:'Chị hướng dẫn cố đô',n:3,station:'station-hue',stationName:'Bến xe Huế',gate:[800,1215],arrival:[800,1230]},
  'hoi-an':{name:'Hội An',color:'#efd3a1',flower:'#ffd23c',host:[800,800],guide:'Chú hướng dẫn phố Hội',n:4,station:'station-hoi-an',stationName:'Bến xe Hội An',gate:[800,1215],arrival:[800,1230]},
  'ha-noi':{name:'Hà Nội',color:'#e8d6b7',flower:'#ff7fae',host:[800,800],guide:'Cô hướng dẫn Hà Nội',n:2,station:'station-ha-noi',stationName:'Bến xe Hà Nội',gate:[800,1215],arrival:[800,1230]}
 };
 // Tâm chân công trình, điểm tương tác trước cửa, điểm hoạt động nội thất.
 const landmarks={
  'ben-thanh':{city:'city',name:'Chợ Bến Thành',at:[1250,1030],door:[1250,1088],kind:'market',target:[600,475],desc:'Dạo các quầy hàng Tết, mua áo dài, hoa và quà lưu niệm.'},
  'buu-dien':{city:'city',name:'Bưu điện Thành phố',at:[1250,320],door:[1250,378],kind:'post',target:[600,465],desc:'Viết và gửi thiệp chúc Tết ở quầy bưu điện.'},
  'dinh-doc-lap':{city:'city',name:'Dinh Độc Lập',at:[340,320],door:[340,378],kind:'dinh',target:[600,545],desc:'Thăm phòng họp, tìm hiểu kiến trúc và không gian làm việc.'},
  'nha-hat':{city:'city',name:'Nhà hát Thành phố',at:[340,1030],door:[340,1088],kind:'theatre',target:[230,825],desc:'Thưởng thức văn nghệ xuân sau 18 giờ và ghi dấu tại sảnh nhà hát.'},
  'ngo-mon':{city:'hue',name:'Ngọ Môn',at:[360,340],door:[360,398],kind:'ngo',target:[600,475],desc:'Khám phá cổng chính Hoàng thành và khu trưng bày cung đình.'},
  'thai-hoa':{city:'hue',name:'Điện Thái Hòa',at:[1240,340],door:[1240,398],kind:'palace',target:[600,530],desc:'Tìm hiểu nghi lễ và kiến trúc điện chính.'},
  'thien-mu':{city:'hue',name:'Chùa Thiên Mụ',at:[360,1030],door:[360,1088],kind:'pagoda',target:[600,515],desc:'Vãn cảnh, ngắm sân chùa và gửi lời chúc bình an.'},
  'chua-cau':{city:'hoi-an',name:'Chùa Cầu',at:[360,350],door:[360,408],kind:'bridge',target:[600,505],desc:'Qua cầu có mái che, thả hoa đăng trên dòng nước.'},
  'tan-ky':{city:'hoi-an',name:'Nhà cổ Tấn Ký',at:[1240,350],door:[1240,408],kind:'oldhouse',target:[600,545],desc:'Thăm gian nhà cổ, thưởng trà và khám phá nếp nhà phố Hội.'},
  'phuc-kien':{city:'hoi-an',name:'Hội quán Phúc Kiến',at:[1240,1030],door:[1240,1088],kind:'hall',target:[600,520],desc:'Chọn đèn lồng, trang trí sân hội quán và ngắm mái ngói.'},
  'van-mieu':{city:'ha-noi',name:'Văn Miếu',at:[360,340],door:[360,398],kind:'scholar',target:[600,535],desc:'Xin chữ đầu năm tại gian thư pháp.'},
  'ngoc-son':{city:'ha-noi',name:'Hồ Gươm – Đền Ngọc Sơn',at:[1240,1030],door:[1240,1088],kind:'lake',target:[600,510],desc:'Qua cầu đỏ, dạo sân đền và ngắm mặt hồ.'},
  'o-quan-chuong':{city:'ha-noi',name:'Ô Quan Chưởng',at:[1240,340],door:[1240,398],kind:'gate',target:[600,510],desc:'Khám phá cổng ô, tìm hiểu tuyến phố cổ và sưu tầm bưu ảnh.'}
 };
 const stations=Object.fromEntries(Object.entries(cities).map(([id,c])=>[c.station,{city:id,name:c.stationName}]));
 const terminal={counter:[450,292],exit:[450,660],bays:[[150,468],[450,468],[750,468]],village:[165,640]};
 const prices={'city|hue':15000,'city|hoi-an':12000,'city|ha-noi':20000,'hoi-an|hue':8000,'ha-noi|hue':15000,'ha-noi|hoi-an':17000};
 const price=(from,to)=>from!==to?(prices[[from,to].sort().join('|')]||0):0;
 const destinations=from=>Object.keys(cities).filter(id=>id!==from);
 function validTicket(t){return !!t&&own(cities,t.from)&&own(cities,t.to)&&price(t.from,t.to)>0&&t.price===price(t.from,t.to)}
 function buyTicket(wallet,t,from,to){if(!Number.isSafeInteger(wallet)||wallet<0)return{ok:false,msg:'Ví không hợp lệ.'};if(validTicket(t))return{ok:false,msg:'Bạn đang giữ một vé chưa dùng.'};const cost=price(from,to);if(!cost)return{ok:false,msg:'Tuyến không hợp lệ.'};if(wallet<cost)return{ok:false,msg:'Bạn chưa đủ lì xì để mua vé.'};return{ok:true,wallet:wallet-cost,ticket:{from,to,price:cost}}}
 function boardTicket(t,from,to){return validTicket(t)&&t.from===from&&t.to===to?{ok:true,ticket:null,destination:cities[to].station}:{ok:false,msg:'Bạn cần vé đúng tuyến mới được lên xe.'}}
 const legacy={hue:{i:3,at:[800,490]},'hoi-an':{i:4,at:[800,490]},'ha-noi':{i:2,at:[800,490]}};
 const exit=[600,825],bus=[800,1215],visit=(id)=>({k:id,at:landmarks[id].target,label:'Ghé '+landmarks[id].name});
 const quests={
  'sai-gon':{name:'Lộc xuân Sài Gòn',city:'city',desc:'Khám phá ba địa điểm ở thành phố, rồi về gặp cô hướng dẫn.',steps:['ben-thanh','buu-dien','dinh-doc-lap'],reward:'Dấu xuân Sài Gòn'},
  'san-khau-xuan':{name:'Đêm xuân rực rỡ',city:'city',desc:'Ghé Nhà hát Thành phố, ghi dấu tại sảnh văn nghệ.',steps:['nha-hat'],reward:'Dấu xuân văn nghệ'},
  'co-do':{name:'Hành trình cố đô',city:'hue',desc:'Tham quan Ngọ Môn, Điện Thái Hòa và Chùa Thiên Mụ.',steps:['ngo-mon','thai-hoa','thien-mu'],reward:'Dấu xuân Huế'},
  'pho-hoi':{name:'Đèn lồng phố Hội',city:'hoi-an',desc:'Dạo Chùa Cầu, nhà cổ và hội quán.',steps:['chua-cau','tan-ky','phuc-kien'],reward:'Dấu xuân Hội An'},
  'thu-do':{name:'Xin chữ đầu năm',city:'ha-noi',desc:'Khám phá Văn Miếu, Hồ Gươm và Ô Quan Chưởng.',steps:['van-mieu','ngoc-son','o-quan-chuong'],reward:'Dấu xuân Hà Nội'},
  'xuyen-viet':{name:'Sổ xuân bốn phương',city:'city',desc:'Thu dấu tại bốn miền, rồi mang sổ về Sài Gòn.',steps:['buu-dien','ngo-mon','chua-cau','van-mieu'],reward:'Huy hiệu Du xuân bốn phương'}
 };
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const nearby=(p,k,at,r=100)=>!!p&&p.k===k&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&Math.hypot(p.x-at[0],p.y-at[1])<=r;
 const validMap=k=>own(cities,k)||own(landmarks,k)||own(stations,k);
 function clean(raw){const result={};for(const [id,q] of Object.entries(quests)){const a=raw&&raw[id];if(a&&Number.isInteger(a.step)&&a.step>=0&&a.step<=q.steps.length)result[id]={step:a.step,complete:a.complete===true&&a.step===q.steps.length}}return result}
 function advance(raw,action,ref,pos){
  const state=clean(raw);let msg='',changed=false;
  if(action==='visit'){
   if(!own(landmarks,ref)||!nearby(pos,ref,landmarks[ref].target,110))return{state,ok:false,msg:'Hãy đến gần điểm ghi dấu trong địa danh.'};
   const updates=[];for(const [id,a] of Object.entries(state)){const q=quests[id];if(!a.complete&&q.steps[a.step]===ref){a.step++;updates.push(q.name);changed=true}}
   return{state,ok:true,changed,msg:updates.length?'Đã ghi dấu: '+updates.join(', '):'Đã tham quan. Hãy xem Sổ nhiệm vụ để biết chặng tiếp theo.'}
  }
  if(!own(quests,ref))return{state,ok:false,msg:'Nhiệm vụ không hợp lệ.'};const q=quests[ref],p=state[ref];
  if(!nearby(pos,q.city,cities[q.city].host,110))return{state,ok:false,msg:'Hãy gặp người hướng dẫn tại '+cities[q.city].name+'.'};
  if(action==='accept'&&!p){state[ref]={step:0,complete:false};return{state,ok:true,changed:true,msg:'Đã nhận: '+q.name}}
  if(action==='claim'&&p&&!p.complete&&p.step===q.steps.length){p.complete=true;return{state,ok:true,changed:true,msg:'Hoàn thành! Nhận '+q.reward+'.'}}
  return{state,ok:false,msg:p?.complete?'Bạn đã nhận dấu rồi.':p?'Hãy hoàn thành các chặng theo thứ tự.':'Hãy nhận nhiệm vụ trước.'};
 }
 return{W,H,IW,IH,cities,landmarks,stations,terminal,price,destinations,validTicket,buyTicket,boardTicket,legacy,exit,bus,quests,validMap,nearby,visit,clean,advance,own};
});
