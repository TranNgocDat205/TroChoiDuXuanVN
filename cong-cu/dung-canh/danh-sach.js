// Vật dùng chung nhiều khu (đóng vào một tấm "chung"): [mã trong game, mẫu, tuỳ chọn, lệch x, lệch y]
// Mã trùng với mã của CANHVE.dan(...) thì game tự lấy ảnh này thay cho hình vẽ 2D.
const V={DO:'#f43b47',CAM:'#ff8a3d',LUC:'#2fbf83',TIM:'#a070dc',LAM:'#36aef2'},xe=(ma,ten,mau)=>['khach'+ma+ten,'xe',{mau,ten,dz:0},106,8];
import {T,R,C,V as VT,vl,hop,tru,msh,rr,pick,pha,nhieu,tuong,tuongVien,cuaDi,cuaSo,maiHai,matMai,maiBon,denLong,bangChu,quat,toiM,amM,hoaG} from './bo-do-nghe.js';
export const CHUNG=[
 ...[0,1,2].map(i=>['me-'+i,'me',{}]),...[0,1].map(i=>['cau-'+i,'cau',{}]),...[0,1].map(i=>['mai-'+i,'mai',{kk:.86}]),...[0,1].map(i=>['dao-'+i,'dao',{kk:.86}]),...[0,1,2].map(i=>['bui-'+i,'bui',{}]),['tre','tre',{}],['chuoi','chuoi',{}],
 ['ghe-0','ghe',{yaw:0}],['ghe-1','ghe',{yaw:-10}],['ghe-2','ghe',{yaw:11}],['den-do','den',{kk:.84}],['den-vang','den',{kk:.84,mau:'#dca338'}],['den-luc','den',{kk:.84,mau:'#4d8f5a'}],
 xe('#f43b47','Về quê','#c0392e'),xe('#f43b47','Xe lên phố','#c0392e'),xe('#f43b47','','#c0392e'),xe('#a070dc','Huế','#7a5a9a'),xe('#2fbf83','Hội An','#3f8a66'),xe('#36aef2','Hà Nội','#3a7aa8'),xe('#ff8a3d','Sài Gòn','#cf7436'),
 ['gieng','gieng',{kk:.92}],['cayheo','cay-heo',{}],['dongcui','cui',{kk:.95}],['noibanh','noi-banh',{}],['cotphao','cot-phao',{}],['cayxoai','xoai',{}],
 ['thuyenhoi','thuyen',{hoa:1}],['thuyen','thuyen',{L:50}],...['#e0564a','#f0b03a','#e88aa8'].map((m,i)=>['hoadang'+i,'hoa-dang',{mau:m}]),
 // bảng chỉ đường: mã 'chi'+chữ+hướng+chân cao, khớp CANHVE.veBang
 ...[['Bến xe|Miền Đông','u'],['Khu|văn nghệ','r'],['Hội xuân','l',22],['Hội xuân','l'],['Khu dân cư','d',22],['Khu|dân cư','d'],['Về phố','l'],['Về phố','u'],['Về phố','r'],['Chợ quê|Bầu Cua','r'],['Xóm dưới|Bến đò','d'],['Ra quốc lộ','l',22],['Xe lên phố',''],['Về làng','r'],['Về làng','d'],['Về thành phố','d',10]].map(([s,h,c=40])=>['chi'+s+h+c,'bang-chi',{s,h,c}]),
 ['soiga','soi-ga',{}],['biensoi','bien-cot',{s:'SỚI CHỌI GÀ',cao:44},0,-42],['chieubai','chieu-bai',{}],['bientl','bien-cot',{s:'TIẾN LÊN',cao:40,w:104,h:27},0,32],['quan','quan-que',{}],['bannho','ban-nho',{}],
 ...[1,2,3].map(i=>['bien-ben'+(i-1),'cot-ben',{s:i}]),['cong-dua','cong-dua',{}],['long-den',g=>{const m=denLong(g,0,-7,0,1.25)},{}],
];
// Các tấm vật khác, mỗi tấm chỉ tải khi cần. goc: góc nhìn xuống (độ), xa: giãn cách khi dựng
import {NHATOI} from './mau-phong.js';
const nha5=[['nha-vuon',{tuong:'#e6d3a6',mai:'#8a5444',chop:'#5d7a5a'}],['nha-la',{}],['pho-co',{i:1,tuong:'#d9a441',mai:'#86604c',chop:'#4d7360'}],['nha-vuon',{tuong:'#c9d0ae',mai:'#7d5648',chop:'#7a5a40'}],['nha-pho',{tuong:'#c98f72',chan:'#8f7a68',mai:'#80594a',chop:'#6b7f4a'}]];
export const RIENG={chung:{ds:CHUNG},
 'nha-toi':{goc:18,xa:3,rong:720,sc:1.3,ds:NHATOI},
 'dua-xe':{goc:15,xa:4,rong:900,sc:1.15,ds:[['me','me',{}],['dao','dao',{}],['mai','mai',{}],['dua','cau',{}],['tre','tre',{}],['rom','rom',{}],['den','den',{}],['lua','lua-chin',{}],
  ...nha5.map(([k,o],i)=>['nha'+i,k,{ten:['Phúc','Lộc','Thọ','An','Khang'][i],...o}]),
  ...[['nha-ong',{tang:3,tuong:'#e0bf8e',mai:'#8a5444',chop:'#4d7360',hien:'#b5463a'}],['nha-ong',{tang:2,tuong:'#cfa79a',mai:'#7d5648',chop:'#5b6f86',hien:'#4f7a6a'}],['nha-ong',{tang:3,maiBang:1,tuong:'#b7c6ac',mai:'#8a5444',chop:'#7a5a40',hien:'#c48a3a'}],['nha-pho',{tuong:'#dfae86',chan:'#9a8570',mai:'#80594a',chop:'#4d6f7c',kieu:'v'}]].map(([k,o],i)=>['pho'+i,k,{ten:['An','Hòa','Bình','Vui'][i],...o}]),
  ...[['CHÚC MỪNG','NĂM MỚI'],['LÁI XE','AN TOÀN'],['VẠN SỰ','NHƯ Ý'],['ĐÃ UỐNG RƯỢU','KHÔNG LÁI XE']].map(([a,b],i)=>['bien'+i,'bien-lon',{a,b,m:['#8f241b','#2a5f8f','#8f241b','#2a5f8f'][i]}]),
  ['cong0','cong-to',{s:'XUẤT PHÁT',kk:.5}],['cong1','cong-to',{s:'VỀ ĐÍCH',m:'#2f6a45',kk:.5}]]}};
// Mẫu riêng của bến xe
export const THEM={
 'nha-ben'(g){const w=716,d=120,h=128,v=vl('#ead9b4','vua',1.8),t=vl('#f2e8d0','vua',1.2),go=vl('#7a5036','go',1.6),k=vl('#4a6a70','go');hop(g,vl('#9a9084','da',2.2),0,0,-d/2+14,w+20,7,d+34);const a=new T.Group();a.position.y=7;g.add(a);const cs=[-222,-172,172,222].map(x=>({x,y:16,w:38,h:62}));tuong(a,v,w,h,8,[...cs,{x:-305,y:0,w:52,h:84,vom:1},{x:305,y:0,w:52,h:84,vom:1},{x:0,y:26,w:220,h:62}]);hop(a,v,0,0,-d+4,w,h,8);for(const s of[-1,1])hop(a,v,s*(w/2-4),0,-d/2,8,h,d-8);for(const q of cs)cuaSo(a,q,k,null);for(const x of[-305,305]){cuaDi(a,{x,y:0,w:52,h:84,vom:1},vl('#5d8a92','go'),.7);tuongVien(a,t,{x,y:0,w:52,h:84,vom:1},4)}
  // quầy vé có kính, bậu gỗ, mái hiên vải
  hop(a,amM,0,26,-20,216,60,2);for(const x of[-74,0,74]){hop(a,go,x-37,26,-2,4,62,6)}hop(a,go,111,26,-2,4,62,6);hop(a,go,0,0,10,244,28,24);hop(a,vl('#a8764a','go',1.4),0,28,12,254,5,32);for(let i=-2;i<3;i++){const h9=msh(new T.CircleGeometry(8,6),vl('#d8a640','go'),i*46,15,22.4,a)}
  const c=document.createElement('canvas');c.width=512;c.height=64;const z=c.getContext('2d');for(let i=0;i<20;i++){z.fillStyle=i%2?'#efe3c8':'#b5463a';z.fillRect(i*25.6,0,26,64)}const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const p=new T.PlaneGeometry(262,40,60,6),r=p.attributes.position;for(let i=0;i<r.count;i++){const x=r.getX(i),u=(r.getY(i)+20)/40;r.setXYZ(i,x,92+u*15+Math.sin(x*.4)*(1-u)*1.4,40-u*38)}p.computeVertexNormals();msh(p,new T.MeshLambertMaterial({map:tx,side:T.DoubleSide}),0,0,0,a);bangChu(a,'QUẦY VÉ',0,92,42,92,20);
  // bảng giờ chạy để trống, game ghi chữ lên
  hop(a,go,-197,8,4,126,104,5);hop(a,vl('#2f3a3a','vua',.6),-197,13,7,116,94,2);
  hop(a,t,0,h-8,-d/2,w+8,8,d+8);maiBon(a,w,d,h,52,'#8f5d4a',{kieu:'am',nho:20});for(const x of[-262,-128,128,262])denLong(a,x,h-14,18,1.25);for(const x of[-342,-256,130,256,342])quat(g,x,30,1.3)},
 'bien-ben'(g,o){const w=o.ten.length*15+50;for(const s of[-1,1])hop(g,vl('#5a2f1c','go'),s*w*.36,128,12,6,34,6);bangChu(g,o.ten.toUpperCase(),0,163,16,w,34);for(const s of[-1,1])denLong(g,s*(w/2+16),172,16,1.3)},
 // vạch sơn chỗ đậu xe, vạch qua đường, dầu loang
 'ben-xe'(g,bo,{U,Z}){const s=vl('#e8dfc8','vua',.6),n=(x,y,w,h)=>{const m=hop(g,s,x/U,-.4,Z(y/U),w/U,1.1,h/U/.602);m.castShadow=false};const o=(x,y,w,h)=>{n(x-w/2,y,4,h);n(x+w/2,y,4,h);n(x,y-h/2,w,3)};for(const x of[150,450,750])o(x,410,250,150);o(167,588,250,146);for(const x of[-150,-420,1050,1320])o(x,410,250,150);for(let x=-590;x<1500;x+=76)n(x,505,44,5);}
};
