// Nhà ở từng miền. g: nhóm 3D, chân nhà ở z=0, mặt tiền nhìn về +z.
import {T,R,C,V,rr,pick,gieo,pha,fb,vl,hop,tru,tienTron,msh,nhieu,phuUV,tuong,tuongVien,matMai,maiHai,maiBon,boNoc,dauHoi,cuaSo,cuaDi,canhChop,denLong,bangChu,canhDoi,canh,chumLa,laG,laM,hoaG,cayMe,cayCau,cayHoa,chauG,bui,quat,them,toiM,amM,vang,xam} from './bo-do-nghe.js';
function nhaPho(g,o){const {w=146,d=116}=o,h1=122,h2=86*(o.cao||1),v=vl(o.tuong,'vua',2.4),go=vl('#6e4630','go',1.6),go2=vl('#8a5a3a','go',1.6),t=vl('#e8dcc4','vua');them(g,56,24,9,2);hop(g,vl('#8f8474','da',2.4),0,0,-d/2,w+10,9,d+10);const a=new T.Group();a.position.y=8;g.add(a);
 const cd={x:0,y:0,w:50,h:92},s1=[{x:-w*.335,y:34,w:28,h:48},{x:w*.335,y:34,w:28,h:48}],s2=[{x:-w*.29,y:h1+18,w:30,h:50},{x:w*.29,y:h1+18,w:30,h:50},{x:0,y:h1+4,w:28,h:64}];
 tuong(a,v,w,h1+h2,9,[cd,...s1,...s2]);for(const s of[-1,1])hop(a,v,s*(w/2-4.5),0,-d/2-4,9,h1+h2,d-8);hop(a,v,0,0,-d+4,w,h1+h2,8);hop(a,vl(o.chan,'da',2.4),0,0,-d/2+.6,w+3,22,d+3);
 // cửa sổ hông nhà
 for(const y of[40,h1+20])for(const s of[-1,1]){const k=new T.Group();k.position.set(s*(w/2),0,-d/2);k.rotation.y=s*Math.PI/2;a.add(k);const q={x:0,y,w:28,h:46};hop(k,toiM,0,y,-1,28,46,2.2);cuaSo(k,{...q},go,o.chop,.3);}
 for(const q of s1){cuaSo(a,q,go,o.chop);}for(const q of s2.slice(0,2))cuaSo(a,q,go,o.chop);cuaDi(a,cd,go2,.35);cuaDi(a,s2[2],go2,.2);hop(a,go,0,cd.h,2,cd.w+14,6,8);for(const s of[-1,1])hop(a,go,s*(cd.w/2+4),0,2,7,cd.h,7);
 // mái hiên ngói và ban công
 const mh=new T.Group();a.add(mh);matMai(mh,V(-w/2-8,h1+2,2),V(1,0,0),w+16,V(0,-17,34),38,o.mai,{kieu:o.kieu||'am'});for(const s of[-1,1]){tru(a,go,s*(w/2-6),-6,28,3.6,3.2,h1-12,10);const q=hop(a,go,s*(w/2-6),h1-20,14,4,4,30)}hop(a,go,0,h1-20,29,w+4,5,5);
 for(let x=-22;x<=22;x+=7.3)tru(a,go,x,h1+4,4,1.4,1.4,20,8);hop(a,go,0,h1+23,4,52,3.4,4);
 for(const s of[-1,1])denLong(a,s*(w/2-28),h1-20,30,1.12);bangChu(a,o.ten,0,h1-31,35,54,18);
 const y=h1+h2;for(const s of[-1,1])dauHoi(a,v,d,50,s*(w/2)-(s>0?6:0),y,6);maiHai(a,w,d,y,50,o.mai,{kieu:o.kieu||'am',nho:17,ngang:13,vong:9});
 for(let x=-w/2+8;x<w/2;x+=17)hop(a,go,x,y-9,8,4,4,20);
 for(const s of[-1,1]){const q=canhDoi(a,s*(cd.w/2+16),20,4,s)}if(o.quat){quat(g,-w/2+20,44,1.05);quat(g,w/2-20,44,1.05)}else quat(g,-w/2+14,42,1.1)}
function nhaTranh(g,o={}){const w=214,d=112,h=108,v=vl('#cdb488','vua',3),go=vl('#6a4a32','go',1.6);hop(g,vl('#8d8272','da',2.6),0,0,-d/2+16,w+26,11,d+44);them(g,60,54,10,1);const a=new T.Group();a.position.y=10;g.add(a);const cd={x:0,y:0,w:52,h:80};tuong(a,v,w,h,9,[cd,{x:-68,y:30,w:34,h:40},{x:68,y:30,w:34,h:40}]);for(const s of[-1,1])hop(a,v,s*(w/2-4),0,-d/2,8,h,d-10);hop(a,v,0,0,-d+4,w,h,8);cuaSo(a,{x:-68,y:30,w:34,h:40},go,'#7a5a3a');cuaSo(a,{x:68,y:30,w:34,h:40},go,'#7a5a3a');cuaDi(a,cd,vl('#7e5234','go',1.6),.9);for(const x of[-w/2+4,-40,40,w/2-4])tru(a,go,x,0,20,4.4,3.8,h-12,12);hop(a,go,0,h-15,20,w+16,6,6);
 for(const s of[-1,1])dauHoi(a,v,d,58,s*(w/2)-(s>0?6:0),h,6);
 // mái lá: hàng nghìn sợi
 const ds=[],W9=w+44,cao=62;for(const mt of[1,-1]){const D9=d/2+26,dy=cao*26/(d/2)*.6,L=Math.hypot(D9,cao+dy),dir=V(0,-(cao+dy),mt*D9).normalize(),n=V(0,D9,mt*(cao+dy)).normalize();const nen=msh(new T.PlaneGeometry(W9-8,L-6),vl('#5d4a2c','go'),0,0,0,a);nen.position.set(0,h+cao,-d/2).addScaledVector(dir,L/2).addScaledVector(n,-1);nen.lookAt(nen.position.clone().add(nen.parent.localToWorld(n.clone()).sub(nen.parent.localToWorld(V(0,0,0)))));nen.rotation.set(-Math.atan2(cao+dy,D9)*mt+(mt>0?-0:0),0,0);nen.rotation.x=mt>0?-(Math.PI/2-Math.atan2(cao+dy,D9)):(Math.PI/2-Math.atan2(cao+dy,D9));const hang=15;for(let j=0;j<hang;j++)for(let i=0;i<300;i++){const t=(j+rr(0,.9))/hang,p=V(rr(-W9/2,W9/2),h+cao+2,-d/2).addScaledVector(dir,t*(L-14)).addScaledVector(n,rr(1,6)),r=dir.clone().add(V(rr(-.14,.14),rr(-.05,.05),0)).addScaledVector(n,.05).normalize();ds.push({m:new T.Matrix4().compose(p.addScaledVector(r,11),new T.Quaternion().setFromUnitVectors(V(0,1,0),r),V(rr(.8,1.5),rr(.8,1.3),rr(.8,1.4))),c:pha(pick(['#b59a5e','#a08548','#c4aa70','#8c7440']),.12).multiplyScalar(.8+.3*t)})}}nhieu(a,new T.CylinderGeometry(.9,1.5,26,5),new T.MeshLambertMaterial(),ds);boNoc(a,[V(-W9/2+4,h+cao+6,-d/2),V(0,h+cao+3,-d/2),V(W9/2-4,h+cao+6,-d/2)],'#8a7142',7);
 bangChu(a,o.ten||'Thọ',0,h-39,36,54,18);for(const s of[-1,1])denLong(a,s*52,h-16,27,1.1);quat(g,-58,58,1.1);quat(g,64,58,1.1);
 // chum nước, bó củi bên hông
 for(let i=0;i<13;i++){const c=tru(g,vl(pick(['#8a6244','#74503a','#9a7454']),'go',2),-w/2-22,2+(i/4|0)*8,-44+(i%4)*10+(i/4|0)*4,4.6,4.4,36,9);c.rotation.z=Math.PI/2}}
function quanPho(g){const go=vl('#7a5036','go',1.6),go2=vl('#9a6b46','go',1.6);for(const x of[-58,58])for(const z of[0,-62])tru(g,go,x,0,z,3.4,3,z?122:106,10);
 // bạt vải sọc võng
 const geo=new T.PlaneGeometry(150,96,40,16);const c=document.createElement('canvas');c.width=300;c.height=192;const q=c.getContext('2d');for(let i=0;i<10;i++){q.fillStyle=i%2?'#e9dcc0':'#a8372c';q.fillRect(i*30,0,30,192)}for(let i=0;i<500;i++){q.fillStyle=`rgba(60,30,10,${rr(.01,.06)})`;q.fillRect(R()*300,R()*192,rr(4,40),rr(2,16))}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),k=(y+48)/96;p.setXYZ(i,x,106+k*22-Math.cos(x/75*1.57)*4*Math.sin(k*3.14)+Math.sin(x*.12)*1.1,18-k*92)}geo.computeVertexNormals();msh(geo,new T.MeshLambertMaterial({map:t,side:T.DoubleSide}),0,0,0,g);
 hop(g,go2,0,0,-8,112,50,34);for(let i=0;i<6;i++)hop(g,go,-46+i*18.4,4,10,15,38,2);hop(g,vl('#b98a5e','go'),0,50,-8,122,5,42);tienTron(g,vl('#8d8f92','da'),-34,55,-10,[[14,0],[17,3],[18,20],[16,22],[0,22]]);tienTron(g,vl('#b9bcbf','da'),4,55,-6,[[9,0],[11,2],[11.5,13],[0,13]]);for(let i=0;i<5;i++)tienTron(g,vl('#f0ece0','tron'),32,55+i*3.4,2,[[4,0],[5,.6],[9.5,4.4],[9,4.6],[4,1.4],[0,1.2]]);for(let i=0;i<9;i++)msh(new T.SphereGeometry(4,12,10),vl(pick(['#e08a24','#d9a02a']),'tron'),44+(i%3)*6-4,59+(i/6|0)*5,-14+(i%2)*7,g);
 bangChu(g,'PHỞ',0,29,12,50,22);denLong(g,-58,100,8,1.05);denLong(g,58,100,8,1.05);for(const [x,z] of[[-36,46],[34,50]]){tienTron(g,go2,x,0,z,[[9,0],[8,16],[12,18],[12,21],[0,21]],14)}};

// Huế: nhà vườn một tầng, mái ngói rộng, hiên cột gỗ
function nhaVuon(g,o){const w=158,d=92,h=100,v=vl(o.tuong,'vua',2.2),go=vl('#6b4a33','go',1.6);hop(g,vl('#94897a','da',2.4),0,0,-d/2+14,w+22,10,d+40);them(g,50,50,9,1);const a=new T.Group();a.position.y=9;g.add(a);const cd={x:0,y:0,w:46,h:78};
 tuong(a,v,w,h,8,[cd,{x:-51,y:28,w:30,h:40},{x:51,y:28,w:30,h:40}]);for(const s of[-1,1])hop(a,v,s*(w/2-4),0,-d/2,8,h,d-8);hop(a,v,0,0,-d+4,w,h,8);for(const x of[-51,51])cuaSo(a,{x,y:28,w:30,h:40},go,o.chop);cuaDi(a,cd,vl('#8a5a3a','go',1.6),.6);
 for(const x of[-w/2+6,-28,28,w/2-6])tru(a,go,x,0,22,3.8,3.4,h-14,10);hop(a,go,0,h-17,22,w+8,5,5);for(const s of[-1,1])dauHoi(a,v,d,42,s*(w/2)-(s>0?6:0),h,6);maiHai(a,w,d,h,42,o.mai,{kieu:'v',nho:24,ngang:12,vong:7});
 bangChu(a,o.ten,0,h-36,29,52,17);for(const s of[-1,1])denLong(a,s*46,h-22,27,1);for(const s of[-1,1])quat(g,s*58,46,.95)}
// Hội An: nhà phố cổ tường vàng, ngói âm dương, giàn hoa giấy, dây đèn lồng
function phoCo(g,o){const w=140,d=112,h1=92,h=160,v=vl(o.tuong,'vua',3),go=vl('#5e3c28','go',1.8),go2=vl('#7d5236','go',1.8);hop(g,vl('#8f8474','da',2.4),0,0,-d/2+8,w+8,9,d+24);them(g,60,26,9,1);const a=new T.Group();a.position.y=8;g.add(a);
 const o1=[{x:0,y:0,w:44,h:76},{x:-45,y:18,w:34,h:48},{x:45,y:18,w:34,h:48}],o2=[{x:-38,y:h1+20,w:28,h:38},{x:38,y:h1+20,w:28,h:38}];tuong(a,v,w,h,8,[...o1,...o2]);for(const s of[-1,1])hop(a,v,s*(w/2-4),0,-d/2,8,h,d-8);hop(a,v,0,0,-d+4,w,h,8);
 for(const q of o1.slice(1)){hop(a,go2,q.x,q.y,-5,q.w,q.h,4);for(let x=-15;x<=15;x+=6)hop(a,go,q.x+x,q.y,-2.6,1.2,q.h,1.4)}cuaDi(a,o1[0],go2,.5);for(const q of o2)cuaSo(a,q,go,o.chop);
 const mh=new T.Group();a.add(mh);matMai(mh,V(-w/2-8,h1+8,2),V(1,0,0),w+16,V(0,-15,34),37,o.mai);for(const s of[-1,1])tru(a,go,s*(w/2-7),-6,26,3.4,3,h1-8,10);hop(a,go,0,h1-15,27,w+4,5,5);bangChu(a,o.ten,0,h1-25,37,50,17);
 for(const s of[-1,1])dauHoi(a,v,d,44,s*(w/2)-(s>0?6:0),h,6);maiHai(a,w,d,h,44,o.mai,{nho:15,ngang:9,vong:6,reu:1.6});
 const mau=['#c4281f','#e0a32c','#4d8f5a','#c4602a','#7a4a94'];for(const i of[0,1,3,4])denLong(a,[-60,-38,0,38,60][i],h1-14-(i%2)*3,35,.9,i%5?vl(mau[(i+(o.i||0))%5],'vua',.4):null);
 // hoa giấy leo góc nhà
 const la=[],hv=[];const s=o.i%2?-1:1;canh(g,vl('#5a4438','go',2),V(s*(w/2+2),0,8),V(s*(w/2-6),h1+22,14),3.4,1.6,6);for(let i=0;i<5;i++)chumLa(la,V(s*(w/2-4-i*9),h1+20+rr(-6,16),16+rr(0,8)),17,170,['#5c7d2c','#72923a','#486624']);for(let i=0;i<190;i++)hv.push({p:V(s*(w/2-2-rr(0,48)),h1+rr(2,50),rr(14,34)),r:[rr(-1.2,.3),rr(-.8,.8),R()*6],s:rr(.5,.85),c:pha(pick(['#d9468a','#e86aa6','#c23a7a']),.1)});nhieu(g,laG,laM,la);nhieu(g,hoaG,new T.MeshLambertMaterial({side:T.DoubleSide,emissive:C('#3a0820'),emissiveIntensity:.5}),hv);quat(g,-s*(w/2-14),42,.95)}
// Hà Nội: nhà ống cao hẹp, ban công sắt, mái hiên vải
function nhaOng(g,o){const w=112,d=118,t=74,n=o.tang||3,h=t*n+10,v=vl(o.tuong,'vua',2),tr=vl('#ece2cc','vua',1.2),go=vl('#5c4030','go'),sat=vl('#33383c','tron');them(g,54,24,9,2);hop(g,vl('#8f8474','da',2.4),0,0,-d/2,w+8,9,d+8);const a=new T.Group();a.position.y=8;g.add(a);
 const lo=[{x:-19,y:0,w:54,h:62}],cs=[];for(let i=1;i<n;i++)for(const x of[-27,27])cs.push({x,y:i*t+20,w:26,h:42,vom:i==n-1});tuong(a,v,w,h,8,[...lo,{x:33,y:20,w:24,h:36},...cs]);for(const s of[-1,1])hop(a,v,s*(w/2-4),0,-d/2,8,h,d-8);hop(a,v,0,0,-d+4,w,h,8);
 for(const s of[-1,1]){const k=new T.Group();k.position.set(s*w/2,0,-d/2);k.rotation.y=s*Math.PI/2;a.add(k);for(let i=0;i<n;i++){hop(k,toiM,0,i*t+24,-1,24,34,2.2);cuaSo(k,{x:0,y:i*t+24,w:24,h:34},go,o.chop,.2)}}
 cuaDi(a,lo[0],vl('#7d5236','go',1.6),.6);cuaSo(a,{x:33,y:20,w:24,h:36},go,null);for(const q of cs){cuaSo(a,q,go,o.chop);tuongVien(a,tr,q,3.6)}for(let i=1;i<=n;i++)hop(a,tr,0,i*t+(i==n?4:-3),1,w+7,6,8);for(const s of[-1,1])hop(a,tr,s*(w/2-4),0,1,8,h,5);
 // ban công
 for(let i=1;i<n;i++){const y=i*t+3;hop(a,tr,0,y,12,w-8,5,24);for(let x=-w/2+7;x<=w/2-7;x+=6.2)hop(a,sat,x,y+5,23,1.1,17,1.1);for(const s of[-1,1])for(let z=5;z<23;z+=6)hop(a,sat,s*(w/2-7),y+5,z,1.1,17,1.1);hop(a,sat,0,y+22,23,w-12,2,2);const ds=[],hv=[];for(let k=0;k<4;k++){chumLa(ds,V(-36+k*24,y+10,20),8,70,['#5c7d2c','#72923a'],.7);for(let m=0;m<7;m++)hv.push({p:V(-36+k*24+rr(-9,9),y+rr(8,19),25),r:[0,0,R()*6],s:.55,c:pha(pick(['#e0556f','#f0c040','#ffffff']),.08)})}nhieu(a,laG,laM,ds);nhieu(a,hoaG,new T.MeshLambertMaterial({side:T.DoubleSide}),hv)}
 // mái hiên vải tầng trệt
 const p=new T.PlaneGeometry(w+4,34,28,6),q=p.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),k=(q.getY(i)+17)/34;q.setXYZ(i,x,61+k*13+Math.sin(x*.45)*(1-k)*1.4,34-k*32)}p.computeVertexNormals();const c=document.createElement('canvas');c.width=224;c.height=32;const z=c.getContext('2d');for(let i=0;i<14;i++){z.fillStyle=i%2?'#efe3c8':o.hien;z.fillRect(i*16,0,16,32)}const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;msh(p,new T.MeshLambertMaterial({map:tx,side:T.DoubleSide}),0,0,0,a);bangChu(a,o.ten,22,50,30,42,16);denLong(a,-44,60,32,.95);
 if(o.maiBang){hop(a,tr,0,h,-d/2,w+4,14,d+4);const ds=[];for(let k=0;k<5;k++)chumLa(ds,V(-40+k*20,h+22,-14-rr(0,30)),13,110,['#5c7d2c','#72923a','#486624']);nhieu(a,laG,laM,ds)}else maiBon(a,w,d,h,34,o.mai,{kieu:'v',nho:9});quat(g,-w/2+8,40,.95);quat(g,w/2-6,36,.85)}
// Nhà ga ngoài phố của từng bến xe
function nhaGa(g,o){
 const w=246,d=94,h=74,da=vl('#a69a88','da',2),v=vl('#e6d5b6','vua',1.8),t=vl(o.mau,'vua',1.4),go=vl('#754b32','go'),kinh=vl('#55777a','go');
 hop(g,da,0,0,-d/2+12,w+20,6,d+44);
 const a=new T.Group();a.position.y=6;g.add(a);
 const cs=[{x:0,y:0,w:76,h:58},{x:-82,y:20,w:42,h:35},{x:82,y:20,w:42,h:35}];
 tuong(a,v,w,h,8,cs);for(const q of cs.slice(1))cuaSo(a,q,kinh);
 for(const z of[-d])hop(a,v,0,0,z,w,h,8);for(const k of[-1,1]){hop(a,v,k*(w/2-4),0,-d/2,8,h,d);tru(a,go,k*111,0,36,4,4,h-4,10);quat(g,k*115,32,.85)}
 hop(a,t,0,h-7,-d/2,w+10,12,d+10);
 matMai(a,V(-w/2-10,h+4,-d-6),V(1,0,0),w+20,V(0,-12,d+45).normalize(),d+48,'#7e5141',{reu:.5});
 hop(a,go,0,h-8,37,w+8,7,7);bangChu(a,o.ten,0,h+5,45,Math.min(w-20,o.ten.length*9.5+46),24);
 for(const k of[-1,1])denLong(a,k*87,h-6,38,.85);
}
// Đình làng, nhà ga lớn trong bến xe
function dinhLang(g){const w=250,d=100,h=78,s=vl('#93301f','go',1.4),da=vl('#a69a88','da',2.2);hop(g,da,0,0,-d/2+8,w+36,14,d+50);for(let i=0;i<3;i++)hop(g,da,0,0,34+i*7,90,14*(3-i)/4,8);const a=new T.Group();a.position.y=14;g.add(a);const c=[-1,0,1].map(i=>({x:i*66,y:0,w:42,h:62}));tuong(a,vl('#d8b98a','vua',2.4),w-14,h,7,c);for(const q of c)cuaDi(a,q,s,q.x?.1:.9);for(const k of[-1,1])hop(a,vl('#d8b98a','vua',2.4),k*(w/2-11),0,-d/2,8,h,d-8);for(let i=0;i<6;i++){const x=-w/2+7+(w-14)*i/5;tru(a,s,x,0,24,4.6,4.2,h-3,14);tru(a,da,x,0,24,7.4,6.6,5,14)}hop(a,s,0,h-13,24,w,7,6);maiHai(a,w,d+22,h,60,'#8a4f3e',{nho:18,ngang:18,vong:22,reu:1.5});for(const k of[-1,1]){const y=h+74,z=-(d+22)/2,q=new T.CatmullRomCurve3([V(k*18,y,z),V(k*30,y+9,z),V(k*44,y+3,z),V(k*54,y+14,z),V(k*60,y+24,z)]);msh(new T.TubeGeometry(q,20,3,8),vl('#4f8a76','da',2),0,0,0,a);denLong(a,k*96,h-14,30,1.1);quat(g,k*72,58,1.3)}msh(new T.SphereGeometry(6.5,16,12),vl('#e0a23a','tron'),0,h+82,-(d+22)/2,a);bangChu(a,'ĐÌNH LÀNG',0,h-22,31,86,18)}
export const NHA={'dinh-lang':dinhLang,'nha-pho':nhaPho,'nha-la':nhaTranh,'nha-vuon':nhaVuon,'pho-co':phoCo,'nha-ong':nhaOng,'nha-ga':nhaGa,'quan-pho':g=>quanPho(g)};
