// Tải và dán ảnh cảnh đã dựng sẵn (web/hinh). Danh sách ảnh nằm ở hinh-dung.js do cong-cu/dung-canh sinh ra.
// Ảnh chưa tải xong hoặc thiếu thì các hàm trả false, chỗ gọi vẽ hình 2D cũ thay thế.
// Mượt: mỗi tấm chỉ co về đúng độ nét màn hình một lần, sau đó mỗi khung dán 1:1 phần đang thấy.
globalThis.ANHDUNG=(()=>{
 const H=globalThis.HINH_DUNG||{},goi=new Map(),GIU=2,HAN=9000;
 const co=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),coKhu=k=>co(H,k);
 // Khu nào dùng chung ảnh với khu khác
 const khuCua=p=>VUNG_DATA.own(VUNG_DATA.stations,p)?'ben-xe':p=='nha'?'nha-toi':p;
 // Phòng khách các nhà trong phố: năm bộ, nhà khác tên thì chọn theo chữ cái
 const NHA5=['Phúc','Lộc','Thọ','An','Khang'],phong=ten=>{const i=NHA5.indexOf(ten);return'phong-'+(i>=0?i+1:[...ten].reduce((a,c)=>a+c.codePointAt(0),0)%5+1)};
 // decode() bị trình duyệt đẩy lùi khi game đang vẽ liên tục nên chỉ chờ một lát; giải mã nốt lúc màn còn tối
 function taiAnh(p,ten){return new Promise(ok=>{const i=new Image();i.decoding='async';i.onload=()=>Promise.race([i.decode?.().catch(()=>{}),new Promise(r=>setTimeout(r,350))]).then(()=>{p[ten]=i;ok(true)});i.onerror=()=>ok(false);i.src='hinh/'+p.khu+'/'+ten+'.webp?v='+p.m['v'+ten]})}
 function tai(khu){if(!coKhu(khu))return null;let p=goi.get(khu);if(!p||p.hong&&performance.now()-p.luc>15000){p={khu,m:H[khu],luc:performance.now(),san:false,hong:false,thu:{}};goi.set(khu,p);const ds=['nen','vat'].filter(t=>p.m['v'+t]);Promise.all(ds.map(t=>taiAnh(p,t))).then(r=>{p.san=r.every(Boolean);p.hong=!p.san})}return p}
 const san=khu=>!!goi.get(khu)?.san;
 // Chuyển khu: giữ màn tối tới khi có ảnh, quá hạn thì cho vào chơi luôn bằng hình cũ
 let dangO='',tuLuc=0;const khuNay=()=>typeof room!=='undefined'&&room?phong(room):khuCua(place);
 // Ảnh khu đang đứng còn đang tải: màn tối nên không vẽ gì, đỡ tốn máy vẽ hình cũ
 const doi=k=>{const p=goi.get(k);return g===main&&k===khuNay()&&!!p&&!p.san&&!p.hong&&(k!==dangO||performance.now()-tuLuc<HAN)};
 function cho(){const khu=khuNay();if(khu!==dangO){dangO=khu;tuLuc=performance.now();don()}if(!coKhu(khu))return false;const p=tai(khu);if(!p||p.san||p.hong)return false;return performance.now()-tuLuc<HAN}
 // Bản đồ thu nhỏ: khu p đã đủ ảnh để chụp chưa (tải hỏng thì cũng thôi chờ); chụp xong thì thả ảnh khu không đứng
 const duAnh=p=>{const k=khuCua(p);return!coKhu(k)||[k,'chung'].every(i=>{const a=tai(i);return a.san||a.hong})};
 const tha=p=>{const k=khuCua(p);if(k!==khuNay()&&k!==dangO)goi.delete(k)};
 // Chỉ giữ bản thu của vài khu gần đây nhất để điện thoại không đầy bộ nhớ
 function don(){const ds=[...goi.values()].filter(p=>p.khu!=='chung'&&p.khu!==dangO&&p.san).sort((a,b)=>(b.dung||0)-(a.dung||0));ds.slice(GIU-1).forEach(p=>{p.thu={}});ds.slice(GIU+2).forEach(p=>goi.delete(p.khu))}
 const tile=()=>s*Math.min(devicePixelRatio||1,1.5);
 // Bản thu của một tấm ở tỉ lệ k; goc: điểm ảnh gốc trên một điểm bản đồ
 function thu(p,ten,goc){const k=tile(),i=p[ten],f=Math.min(1.12,k/goc),c=p.thu[ten];p.dung=performance.now();if(c&&(Math.abs(c.f/f-1)<.002||performance.now()-c.luc<300))return c;
  const n=c?.c||document.createElement('canvas');n.width=Math.max(1,Math.round(i.naturalWidth*f));n.height=Math.max(1,Math.round(i.naturalHeight*f));const q=n.getContext('2d');q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high';q.drawImage(i,0,0,n.width,n.height);return p.thu[ten]={c:n,f,luc:performance.now()}}
 function nen(khu){const p=coKhu(khu)&&(goi.get(khu)||tai(khu));if(!p?.san||!p.nen)return doi(khu);const [x0,y0,w,h]=p.m.nen,z=g.getTransform();
  if(g!==main||z.b){g.drawImage(p.nen,x0,y0,w,h);return true}
  const c=thu(p,'nen',p.nen.naturalWidth/w),tw=c.c.width/w,th=c.c.height/h,X=Math.round(z.a*x0+z.e),Y9=Math.round(z.d*y0+z.f),mot=Math.abs(z.a*w-c.c.width)<2,rx=mot?1:tw/z.a,ry=mot?1:th/z.d;
  const a=Math.max(0,-X),b=Math.max(0,-Y9),e=Math.min(cv.width-X,c.c.width/rx),f=Math.min(cv.height-Y9,c.c.height/ry);if(e<=a||f<=b)return true;
  g.setTransform(1,0,0,1,0,0);g.drawImage(c.c,a*rx,b*ry,(e-a)*rx,(f-b)*ry,X+a,Y9+b,e-a,f-b);g.setTransform(z);return true}
 // Dán vật có mã id, chân ở (a,b); kc: cỡ thêm
 function ve(id,a=0,b=0,kc=1,khu=khuCua(place)){let p=coKhu(khu)&&co(H[khu].vat,id)?khu:coKhu('chung')&&co(H.chung.vat,id)?'chung':null;if(!p)return false;const r=H[p].vat[id];const k9=p;p=goi.get(p)||tai(p);if(!p?.san)return doi(k9);
  const z=g.getTransform(),x=a+r[4]*kc,y=b+r[5]*kc,w=r[6]*kc,h=r[7]*kc;
  if(g!==main||z.b){g.drawImage(p.vat,r[0],r[1],r[2],r[3],x,y,w,h);return true}
  const X=z.a*x+z.e,Y9=z.d*y+z.f,W9=w*z.a,H9=h*z.d;if(X>cv.width||X+W9<0||Y9>cv.height||Y9+H9<0)return true;
  const c=thu(p,'vat',r[2]/r[6]),f=c.f,sx=Math.floor(r[0]*f),sy=Math.floor(r[1]*f),sw=Math.ceil(r[2]*f)+1,sh=Math.ceil(r[3]*f)+1,ti=W9/(r[2]*f),t1=Math.abs(ti-1)*sw<1.2?1:ti,tj=H9/(r[3]*f),t2=Math.abs(tj-1)*sh<1.2?1:tj;
  g.setTransform(1,0,0,1,0,0);g.drawImage(c.c,sx,sy,sw,sh,Math.round(X),Math.round(Y9),t1===1?sw:sw*t1,t2===1?sh:sh*t2);g.setTransform(z);return true}
 const coVat=(id,khu=khuCua(place))=>coKhu(khu)&&co(H[khu].vat,id)&&san(khu)||coKhu('chung')&&co(H.chung.vat,id)&&san('chung');
 // Khung của vật quanh điểm chân [lệch x, lệch y, rộng, cao]; ảnh chưa có thì null
 const hop=(id,khu)=>coKhu(khu)&&co(H[khu].vat,id)&&(tai(khu),san(khu))?H[khu].vat[id].slice(4):null;
 // Lấy thẳng một mảnh ảnh để lát hoặc nhuộm màu
 const manh=(id,khu)=>hop(id,khu)?[goi.get(khu).vat,...H[khu].vat[id].slice(0,4)]:null;
 setTimeout(()=>{tai('chung');tai('city')},0);
 return{tai,san,cho,duAnh,tha,nen,ve,hop,manh,phong,coVat,coKhu}
})();
