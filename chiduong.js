// Bảng gỗ chỉ đường ở mỗi lối đi. Mỗi bảng: [x, y chân bảng, chữ (| là xuống dòng), hướng l r u d hoặc '' cho bến xe, chân cao]
(()=>{
const BANG={
 city:[[718,212,'Bến xe|Miền Đông','u'],[1500,602,'Khu|văn nghệ','r'],[92,602,'Hội xuân','l'],[908,1246,'Khu|dân cư','d']],
 station:[[482,448,'Xe về quê',''],[560,672,'Về phố','d']],
 stage:[[0,592,'Về phố','l']],
 village:[[903,470,'Chợ quê|Bầu Cua','r'],[1012,716,'Xóm dưới|Bến đò','d'],[72,1004,'Ra quốc lộ','l',22],[582,540,'Xe lên phố','']],
 'dan-cu':[[905,304,'Về phố','u']],
 'hoi-xuan':[[1410,716,'Về phố','r']],
 highway:[[1520,612,'Về làng','r']],
 cafe:[[700,836,'Về làng','d']]};
const ve=([a,b,s,h,c])=>CANHVE.veBang(s,h,place=='stage'?Math.max(0,450-vw/2)+80:a,b,c,!['station','stage','cafe'].includes(place)),cua=()=>BANG[place]||[];
// thành phố xếp lớp chung với cây, nhà; các khu khác: bảng nằm trên chân người chơi thì vẽ trước, dưới thì vẽ sau
const vatCu=items;items=(t,k)=>[...vatCu(t,k),...BANG.city.map(o=>({x:o[0],y:o[1],d:()=>ve(o)}))].sort((p,q)=>(p.y==1290?-1:p.y)-(q.y==1290?-1:q.y));
const sau=()=>cua().forEach(o=>o[1]<=Y&&ve(o));
const lang=village;village=t=>{lang(t);sau()};
const ben=station;station=()=>{ben();sau()};
const truoc=front;front=t=>{truoc(t);if(place!='city')cua().forEach(o=>o[1]>Y&&ve(o))};
})();
