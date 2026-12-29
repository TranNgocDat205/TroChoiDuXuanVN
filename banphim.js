// Bàn phím nằm ngang trong game. Khi điện thoại không cho khóa ngang (iPhone, hoặc đang khóa xoay dọc), game tự xoay hình;
// bàn phím của máy lúc đó vẫn hiện theo chiều dọc nên dùng bàn phím này, gõ tiếng Việt kiểu Telex.
globalThis.BANPHIM=(()=>{
const DAU={f:'\u0300',s:'\u0301',r:'\u0309',x:'\u0303',j:'\u0323'},THANH=/[\u0300\u0301\u0309\u0303\u0323]/g,NG='aăâeêioôơuưy';
const tach=w=>{const n=w.normalize('NFD');return[n.replace(THANH,'').normalize('NFC'),(n.match(THANH)||[''])[0]]};
// đặt dấu thanh vào đúng nguyên âm của tiếng
function dat(w,d){
 if(!d)return w;const a=[...w],lo=a.map(c=>c.toLowerCase());let ng=lo.map((c,i)=>NG.includes(c)?i:-1).filter(i=>i>=0);
 if(ng.length>1&&ng[0]==1&&(lo[0]=='q'&&lo[1]=='u'||lo[0]=='g'&&lo[1]=='i'))ng.shift();
 if(!ng.length)return w;const mu=ng.filter(i=>'ăâêôơư'.includes(lo[i]));
 const v=mu.length?mu.at(-1):ng.length==1?ng[0]:ng.at(-1)<a.length-1?ng.at(-1):ng.length==2?ng[0]:ng[1];
 a[v]=(a[v]+d).normalize('NFC');return a.join('')}
const giu=(mau,c)=>mau==mau.toUpperCase()&&mau!=mau.toLowerCase()?c.toUpperCase():c;
const thay=(w,i,c)=>w.slice(0,i)+giu(w[i],c)+w.slice(i+1);
// thêm phím k vào tiếng đang gõ w; gõ lặp lại phím dấu thì bỏ dấu
function telex(w,k){
 const l=k.toLowerCase(),[goc,d]=tach(w),t=goc.toLowerCase(),coNg=[...t].some(c=>NG.includes(c));
 if(DAU[l]&&coNg)return d==DAU[l]?goc+k:dat(goc,DAU[l]);
 if(l=='z'&&d)return goc;
 if(l=='d'&&t[0]=='d')return dat(thay(goc,0,'đ'),d);
 if(l=='d'&&t[0]=='đ')return dat(thay(goc,0,'d')+k,d);
 const nhom={a:'aăâ',e:'eê',o:'oôơ'}[l];
 if(nhom){let i=t.length-1;while(i>=0&&!nhom.includes(t[i]))i--;const mu={a:'â',e:'ê',o:'ô'}[l];if(i>=0)return t[i]==mu?dat(thay(goc,i,l)+k,d):dat(thay(goc,i,mu),d)}
 if(l=='w'){
  if(!t||t=='ư')return t?giu(goc,'w'):giu(k,'ư');
  let i=t.search(/ươ/);if(i>=0)return dat(thay(thay(goc,i,'u'),i+1,'o')+k,d);
  i=t.search(/[uư][oôơ]/);if(i>=0&&t[i-1]!='q'){const g=thay(goc,i+1,'ơ');return dat(/^(th|h|kh)uo$/.test(t)?g:thay(g,i,'ư'),d)}
  i=t.search(/ua$/);if(i>=0&&t[i-1]!='q')return dat(thay(goc,i,'ư'),d);
  for(i=t.length-1;i>=0;i--){const m={a:'ă',â:'ă',o:'ơ',ô:'ơ',u:'ư'}[t[i]],bo={ă:'a',ơ:'o',ư:'u'}[t[i]];if(t[i]=='u'&&t[i-1]=='q')continue;if(m)return dat(thay(goc,i,m),d);if(bo)return dat(thay(goc,i,bo)+k,d)}
  if(!coNg)return goc+giu(k,'ư')}
 const uo=t.search(/uơ$/);return dat((uo>0&&t[uo-1]!='q'?thay(goc,uo,'ư'):goc)+k,d)}
if(typeof document=='undefined')return{telex};

const CHU=['qwertyuiop','asdfghjkl','⇧zxcvbnm⌫'],KY=['1234567890','-/:;()&@"',['.',',','?','!',"'",'😊','😂','❤️','👍','🧧','⌫']],SO=['12345','67890'];
const phim=document.createElement('div');phim.id='ban-phim';phim.hidden=true;phim.setAttribute('role','group');phim.setAttribute('aria-label','Bàn phím');
document.head.append(Object.assign(document.createElement('style'),{textContent:`
#ban-phim{position:fixed;left:0;right:0;bottom:0;z-index:60;padding:5px max(8px,env(safe-area-inset-bottom,0px)) 6px max(8px,env(safe-area-inset-top,0px));background:#4a1a14;border-top:2px solid #ffc83d;touch-action:none;user-select:none;-webkit-user-select:none}
#ban-phim[hidden]{display:none}#ban-phim .hang{display:flex;gap:5px;justify-content:center;margin-top:5px}
#ban-phim button{flex:1 1 0;min-width:0;max-width:9.4%;height:clamp(32px,calc(var(--lh)*.103),42px);margin:0;padding:0;border-radius:7px;background:#fff6e2;color:#3a1710;font:700 18px 'Be Vietnam Pro',sans-serif;box-shadow:0 2px 0 #0006}
#ban-phim button.phu{background:#e8cfa0;max-width:none;flex-grow:1.45;font-size:15px}#ban-phim button.cach{max-width:none;flex-grow:5;font-size:13px;color:#8a6a4a}#ban-phim button.gui{background:#d0142a;color:#fff;max-width:none;flex-grow:2;font-size:15px}
#ban-phim button.an,#ban-phim button.nhan{background:#ffc83d}#ban-phim.so button{max-width:16%}
#ban-phim .xem{display:flex;height:28px;align-items:center;justify-content:center;border-radius:7px;background:#fffaf0;color:#3a1710;font:700 16px 'Be Vietnam Pro',sans-serif;overflow:hidden;white-space:pre}#ban-phim .xem i{font-weight:400;color:#a08468}#ban-phim .xem b{width:2px;height:18px;background:#d0142a;margin:0 1px}
/* đang gõ chat trên điện thoại: chỉ giữ tin nhắn và ô nhập trong phần màn hình còn trống */
body.go-chu #chat-overlay{top:var(--tren,0px);bottom:auto;height:var(--cao);padding:4px 8px;align-items:stretch}body.go-chu .chat-window{width:100%;height:100%;border-radius:10px}
body.go-chu .chat-top,body.go-chu .chat-channel{display:none}body.go-chu #chat-log{padding:4px 10px;gap:4px}body.go-chu #chat-form{padding:4px 8px}`}));
document.body.append(phim);
let nen=null,o=null,hoa=false,lop='chu',viet=true,hen=0,lap=0;try{viet=localStorage.getItem('tet-telex')!='0'}catch(e){}
const laO=e=>e&&e.tagName=='INPUT'&&/^(text|password|number|search)$/.test(e.type);
// ô kế tiếp ở màn đăng nhập: đăng ký thì đi qua cả ô nhập lại mật khẩu và tên nhân vật
const keTiep=e=>e===input?pin:dangKy&&e===pin?nhapLai:dangKy&&e===nhapLai?nv:null;
const kieuSo=e=>e.type=='number'||e.dataset.kieu=='numeric';
// không cho bàn phím của máy bật lên ở ô này (và trả lại như cũ khi máy đã nằm ngang)
function tat(e,co){if(co){if(e.dataset.kieu==null)e.dataset.kieu=e.inputMode||'';e.inputMode='none';e.spellcheck=false;if(e.type=='password')e.readOnly=true}
 else if(e.dataset.kieu!=null){e.inputMode=e.dataset.kieu;delete e.dataset.kieu;if(e.type=='password')e.readOnly=false}}
function capNhat(){if(o&&!turned)o.blur(); // máy vừa khóa ngang được: nhường lại bàn phím của máy
 for(const e of document.querySelectorAll('input'))if(laO(e)&&e!==o)tat(e,turned);xepCho()}
function them(s){
 if(!o)return;const v=o.value;let a=v.length,b=a;try{if(o.selectionStart!=null){a=o.selectionStart;b=o.selectionEnd}}catch(e){}
 let dau=v.slice(0,a),cuoi=v.slice(b);
 if(s=='⌫'){if(a==b){const c=[...new Intl.Segmenter('vi').segment(dau)];dau=dau.slice(0,c.length?c.at(-1).index:0)}}
 else{const tu=viet&&!kieuSo(o)&&o.type!='password'&&/^[a-z]$/i.test(s)&&o.maxLength!=6?dau.match(/\p{L}+$/u)?.[0]??'':null;dau=tu!=null?dau.slice(0,dau.length-tu.length)+telex(tu,s):dau+s}
 const moi=dau+cuoi;if(o.maxLength>0&&moi.length>o.maxLength&&moi.length>v.length)return;
 o.value=moi;try{o.setSelectionRange(dau.length,dau.length)}catch(e){}
 o.dispatchEvent(new Event('input',{bubbles:true}));if(hoa&&s!='⌫'){hoa=false;ve()}xem()}
function xem(){const x=phim.querySelector('.xem');if(!x||!o)return;x.textContent='';const s=o.type=='password'?'•'.repeat(o.value.length):o.value;
 if(s)x.append(s);x.append(document.createElement('b'));if(!s){const i=document.createElement('i');i.textContent=o.placeholder;x.append(i)}}
function ve(){
 phim.textContent='';const laSo=kieuSo(o);phim.classList.toggle('so',laSo);
 if(o.id!='chat-input'){const x=document.createElement('div');x.className='xem';phim.append(x)}
 const hang=(ds)=>{const h=document.createElement('div');h.className='hang';for(const [ma,chu,loai] of ds){const b=document.createElement('button');b.type='button';b.dataset.ma=ma;b.textContent=chu;b.className=loai||'';b.tabIndex=-1;h.append(b)}phim.append(h)};
 const nut=c=>c=='⌫'?['⌫','⌫','phu']:c=='⇧'?['⇧','⇧','phu'+(hoa?' an':'')]:[c,hoa?c.toUpperCase():c];
 const xong=['xong',o.id=='chat-input'?'Gửi':keTiep(o)?'Tiếp':'Xong','gui'],dong=['dong','Ẩn phím','phu'];
 if(laSo){hang([...SO[0]].map(nut).concat([['⌫','⌫','phu']]));hang([...SO[1]].map(nut).concat([xong]))}
 else{for(const h of lop=='chu'?CHU:KY)hang([...h].map(nut));hang([['lop',lop=='chu'?'?123':'ABC','phu'],['viet',viet?'Telex':'ABC gốc','phu'+(viet?' an':'')],[' ','Dấu cách','cach'],...(lop=='chu'?[['.','.'],['?','?']]:[]),dong,xong])}
 xem()}
function xepCho(){
 const e=document.activeElement,r=document.documentElement.style;let cao=0,tren=0;
 if(o)cao=(turned?innerWidth:innerHeight)-phim.offsetHeight;
 else if(isPhone&&!turned&&laO(e)&&window.visualViewport&&visualViewport.height<Math.min(screen.width,screen.height)*.8){cao=visualViewport.height;tren=visualViewport.offsetTop}
 document.body.classList.toggle('go-chu',cao>0);if(cao>0){r.setProperty('--cao',cao+'px');r.setProperty('--tren',tren+'px');const l=document.getElementById('chat-log');l.scrollTop=l.scrollHeight}}
function mo(e){clearTimeout(hen);if(o===e)return;o=e;hoa=false;lop='chu';phim.hidden=false;ve();xepCho();
 // khung chứa ô nhập co lên phía trên bàn phím
 if(e.id!='chat-input'){let k=e;while(k.parentElement&&k.parentElement!==document.body)k=k.parentElement;if(getComputedStyle(k).position=='fixed'){traNen();nen=[k,k.style.bottom,k.style.maxHeight];k.style.bottom=phim.offsetHeight+'px';k.style.maxHeight=innerWidth-phim.offsetHeight+'px'}e.scrollIntoView({block:'center'})}}
function traNen(){if(nen){nen[0].style.bottom=nen[1];nen[0].style.maxHeight=nen[2];nen=null}}
function dong(){clearInterval(lap);if(!o)return;const e=o;o=null;phim.hidden=true;traNen();tat(e,turned);xepCho()}
function bam(ma){
 if(ma=='⇧'){hoa=!hoa;return ve()}if(ma=='lop'){lop=lop=='chu'?'ky':'chu';hoa=false;return ve()}
 if(ma=='viet'){viet=!viet;try{localStorage.setItem('tet-telex',viet?'1':'0')}catch(e){}return ve()}
 if(ma=='dong')return o.blur();
 if(ma=='xong'){const e=o;const k=keTiep(e);if(k)return k.focus();if(e.form)return e.form.requestSubmit();e.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',bubbles:true,cancelable:true}));return e.blur()}
 them(hoa?ma.toUpperCase():ma)}
// giữ con trỏ ở ô nhập trong lúc bấm phím
for(const k of['touchstart','mousedown'])phim.addEventListener(k,e=>e.preventDefault(),{passive:false});
phim.addEventListener('pointerdown',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b||!o)return;const ma=b.dataset.ma;b.classList.add('nhan');clearInterval(lap);bam(ma);
 if(ma=='⌫'){const t=Date.now();lap=setInterval(()=>{if(Date.now()-t>420)them('⌫')},70)}});
for(const k of['pointerup','pointercancel'])addEventListener(k,()=>{clearInterval(lap);phim.querySelectorAll('.nhan').forEach(b=>b.classList.remove('nhan'))},true);
document.addEventListener('pointerdown',e=>{if(turned&&laO(e.target))tat(e.target,true)},true);
document.addEventListener('focusin',e=>{if(turned&&laO(e.target)){tat(e.target,true);mo(e.target)}else xepCho()});
// bấm Gửi thì vẫn giữ con trỏ ở ô nhập, bàn phím không đóng mở giữa chừng
document.getElementById('chat-send').addEventListener('mousedown',e=>{if(isPhone)e.preventDefault()});
// đóng chậm một nhịp để nút vừa bấm không dời chỗ trước khi nhận cú bấm
document.addEventListener('focusout',e=>{clearTimeout(hen);hen=setTimeout(()=>{if(o&&document.activeElement!==o)dong();xepCho()},160)});
// danh sách chọn của máy cũng hiện theo chiều dọc: khi đang tự xoay thì mỗi lần bấm chuyển sang mục kế tiếp
const doi=e=>{const s=e.target;if(!turned||s.tagName!='SELECT')return;e.preventDefault();if(e.type=='mousedown'&&e.sourceCapabilities?.firesTouchEvents)return;const n=s.options.length;let i=s.selectedIndex;do i=(i+1)%n;while(s.options[i].disabled&&i!=s.selectedIndex);s.selectedIndex=i;s.dispatchEvent(new Event('change',{bubbles:true}))};
document.addEventListener('touchend',doi,{passive:false,capture:true});document.addEventListener('mousedown',doi,true);
window.visualViewport?.addEventListener('resize',xepCho);window.visualViewport?.addEventListener('scroll',xepCho);capNhat();
return{telex,capNhat,get o(){return o}}})();
