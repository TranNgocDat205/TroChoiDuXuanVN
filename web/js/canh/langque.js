// Phần mở rộng làng quê: đình làng, chợ quê, xóm dưới, ruộng lúa, cây đa và bến đò.
// Vật tĩnh nằm trong LANG: chân vật ở (x, y); ai đứng thấp hơn thì che người phía sau.
const oldVillageBg=villageBg;
villageBg=()=>{oldVillageBg();
 const V=CANHVE;g.save();g.translate(1180,403);V.sanDinh();g.restore();
 // ruộng lúa và luống hoa giữa xóm dưới với sông
 [[40,1000,'#5fbf4a','#ffd23c'],[330,1000,'#ffc93c','#ffe07a'],[620,1000,'#6cc85a','#a4e07a']].forEach(([a,b,c1,c2],n)=>V.ruong(a+7,b+7,236,120,n==1?'#e6b765':'#7fc4d6',()=>{for(let r=0;r<5;r++)for(let c=0;c<11;c++)V.luaBui(a+20+c*22+r%2*9,b+31+r*23,rnd(r*30+c+n)<.4?c2:c1)}));
 [[1020,1000],[1280,1000],[1540,1000]].forEach(([a,b],n)=>V.ruong(a+5,b+5,220,116,'#c9875a',()=>{for(let r=0;r<4;r++){box(a+8,b+30+r*27,214,8,4,'#8a4a3a40');for(let c=0;c<10;c++)V.bongHoa(a+20+c*21.5,b+33+r*27,['#ffd23c','#ff86b0','#ff9a4a'][(n+r)%3])}}));
 // sông
 R(0,1166,VW,20,'#c98a5e');R(0,1168,VW,14,'#f0cf9a');for(let a=0;a<VW;a+=27)V.bau(a+8,1180,13,7,['#efe3f2','#d9c8de','#f7eed8'][a/27%3|0],1.6);R(0,1185,VW,115,G(0,1185,0,VH,'#8fe4ee','#4fb4dc','#2f7fbd'));
 for(let i=0;i<70;i++){const a=rnd(i+15)*VW,b=1200+rnd(i+25)*92,q=16+rnd(i)*22;V.net(`M${a} ${b}q${q/4} -4 ${q/2} 0t${q/2} 0`,2,'#ffffff80')}for(let i=0;i<60;i++)V.coi(rnd(i+60)*VW,1172,.8);
 for(let i=0;i<120;i++){const a=rnd(i+210)*VW,b=565+rnd(i+170)*320;if(a<900&&b<700||Math.abs(a-937)<60)continue;i%3?V.coi(a,b,.75):V.bongHoa(a,b,['#ff86b0','#ffd23c','#ffffff'][i%9/3|0])}
};
function chieuBauCua(){const V=CANHVE;V.bong(0,34,116,8);V.hinh('M-92 -46H92L113 34H-113Z','#a8553c',-46,34,2.6);V.hinh('M-84 -40H84L102 27H-102Z','#ffe6b0',-40,27,1.6);
 ['Bầu','Cua','Tôm','Cá','Gà','Nai'].forEach((n,i)=>{const a=-44+i%3*44,b=-20+(i/3|0)*28,c=['#35c48d','#f43b47','#ff8a3d','#36aef2','#e0a02c','#b9774a'][i];V.hop(a-19,b-12,38,24,7,'#ffffff',1.7);T(n,a,b+5,12.5,V.toi(c,.2))});
 for(const a of[-106,99])V.hop(a,-166,8,174,4,V.GO,2);for(let j=0;j<8;j++){const a=-116+j*29;V.hinh(`M${a} -182H${a+29}V-152A14.5 14.5 0 0 1 ${a} -152Z`,j%2?V.KEM:V.CAM,-182,-138,1.8)}V.hop(-119,-187,238,9,4.5,V.VANG,1.8);V.bienGo('BẦU CUA',0,-190,122,32,18)}
const BC=[1250,800],nhaQue=(c,n)=>()=>{g.save();g.translate(-95,-320);house(0,c,n);g.restore()};
// [id, x, y, khung vẽ: trái, trên, rộng, cao, hàm vẽ, vùng cản: nửa rộng, sâu]
const LANG=[['dinh',1180,404,-215,-190,430,195,dinh,176,62],['neu',1420,452,-30,-260,130,265,cayNeu,8,10],
 ['nha1',1655,404,-135,-225,270,230,nhaQue('#d8f0c8','Bác Hai'),98,62],
 ['nha2',150,885,-135,-225,270,230,nhaQue('#ffe0a8','Cô Ba'),98,62],['nha3',440,885,-135,-225,270,230,nhaQue('#ffd0b8','Thím Năm'),98,62],['nha4',735,885,-135,-225,270,230,nhaQue('#cfe6ff','Dì Út'),98,62],
 ...[1060,1200,1340,1480].map((a,i)=>['sap'+i,a,640,-60,-100,120,106,()=>stall(['#e0182d','#2f8a3c','#e8890c','#1f6fb0'][i],i),54,26]),
 ['da',1610,800,-172,-245,344,262,cayDa,42,16],['rom1',1060,860,-55,-110,110,115,dongRom,44,20],['rom2',1450,870,-55,-110,110,115,dongRom,44,20],
 ['bunhin',455,1085,-35,-112,70,116,buNhin,0,0],['do',937,1180,-40,-20,80,72,benDo,0,0]];
const NGUOI=[[1060,612,0],[1200,612,11],[1340,612,9],[1480,612,6]]; // người bán đứng sau sạp
const DAO=[[1300,515,260,1],[600,935,300,8],[1350,935,220,3],[1120,700,70,9]]; // người đi dạo: x, y, biên độ, kiểu
const veVatLang=(id,a,b)=>{const m=Math.abs(x-a)<(id=='da'?120:95)&&Y<b-10&&Y>b-190&&!/^(do|bunhin|neu)$/.test(id);if(m){g.save();g.globalAlpha=.55}const r=ANHDUNG.ve('lang-'+id,a,b,1,'village');if(m)g.restore();return r};
// Người đứng khuất sau tán cây thì cây mờ đi
globalThis.cheMo=(w,ve)=>{const m=(w.k=='me'||w.k=='tre'||w.k=='xoai')&&Math.abs(x-w.x)<62&&Y<w.y-6&&Y>w.y-205;if(m){g.save();g.globalAlpha=.55}const r=ve();if(m)g.restore();return r};
function dynamicThings(t){const k=Math.min(s*Math.min(devicePixelRatio||1,1.5),1.8);
 const a=LANG.map(([id,px,py,ox,oy,w,h,fn])=>[py,()=>veVatLang(id,px,py)||g.drawImage(cached('q'+id+k,ox,oy,w,h,k,fn),px+ox,py+oy,w,h)]);
 if(ANHDUNG.san('village'))for(const w of BO_CUC.khu.village.vat)if(!w.nen&&(!w.ma||w.ma=='lang-nhaque'))a.push([w.y,()=>w.ma?veVatLang('nhaque',w.x,w.y):cheMo(w,()=>ANHDUNG.ve(w.hinh,w.x,w.y,w.s||1,'village'))]);
 NGUOI.forEach(([px,py,n])=>a.push([py,()=>who(px,py,n,t,x<px?-1:1)]));
 DAO.forEach(([px,py,r,n],i)=>{const q=t/(4200+i*500)+i,X=px+Math.sin(q)*r;a.push([py,()=>{g.save();g.translate(0,py-322);person(X,'',Math.cos(q)<0?-1:1,t/90+i,{n,sc:.85},t);g.restore()}])});
 a.push([BC[1]-34,()=>who(BC[0],BC[1]-34,4,t)],[BC[1],()=>{g.save();g.translate(...BC);g.drawImage(cached('bc'+k,-120,-210,240,250,k,chieuBauCua),-120,-210,240,250);g.restore()}],[BC[1]+30,()=>who(BC[0]-128,BC[1]+30,1,t,1)],[BC[1]+32,()=>who(BC[0]+128,BC[1]+32,5,t,-1)]);
 return a.sort((p,q)=>p[0]-q[0])}
let things=[];
const villageCu=village;village=t=>{villageCu(t);if(place!='village')return;
 // thuyền trên sông
 [0,1,2].forEach(i=>{const a=(t*.02+i*640)%(VW+200)-100,b=1246+i*14+Math.sin(t/400+i)*2;tuong({n:[6,3,8][i]},a-10,b+8,.55,t);CANHVE.dan('thuyen',-62,-32,124,46,CANHVE.thuyen,a,b)});
 things=dynamicThings(t);things.forEach(([y,d])=>y<=Y&&d())};
front=t=>{if(place=='village')things.forEach(([y,d])=>y>Y&&d())};
blocked=(a,b)=>place=='village'&&(BO_CUC.khu.village.vat.some(w=>!w.nen&&(!w.ma||w.ma=='lang-nhaque')&&BO_CUC.chan(w,a,b))||LANG.some(([,px,py,,,,,,w,h])=>w&&Math.abs(a-px)<w+8&&b>py-h&&b<py+4)||(Math.abs(a-BC[0])<108&&b>BC[1]-60&&b<BC[1]+34)||((a-720)/140)**2+((b-612)/52)**2<1||(Math.abs(a-210)<42&&b>572&&b<628));
const spotQue=spot;spot=()=>{if(place!='village')return spotQue();const gan=(a,b,r)=>Math.hypot(x-a,Y-b)<r;
 if(gan(1180,420,80))return['Thắp hương đình',()=>{const lan1=!visited.has('đình');if(lan1){visited.add('đình');money+=20000;hud();boom();mungLiXi(20000);save()}talkBox('Ông từ giữ đình','Đầu năm con ra đình thắp nén hương, cầu mưa thuận gió hoà.'+(lan1?' Ông lì xì con 20.000đ!':''))}];
 if(gan(1610,805,85))return['Hóng mát gốc đa',()=>talkBox('Gốc đa đầu làng','Gió mát rượi, tiếng ve chưa về mà đã nghe mùi bánh chưng thoảng qua.')];
 if(gan(937,1150,75))return['Hỏi chú lái đò',()=>talkBox('Chú lái đò','Ghe hoa xuôi về chợ Tết cả rồi con ơi. Ngồi bến ngắm sông chút đi!')];
 const i=NGUOI.findIndex(p=>gan(p[0],660,60));if(i>=0)return['Xem sạp hàng',()=>talkBox('Người bán hàng',['Bánh chưng, dưa hành đây!','Quýt ngọt đầu mùa, ăn thử một trái nè!','Mứt gừng, mứt dừa nhà làm!','Cam sành chưng Tết, trái nào cũng mọng!'][i])];
 return spotQue()};
