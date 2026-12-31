// Kết nối dự phòng qua https thường, cách dùng y như WebSocket. Dùng khi trình duyệt không mở được WebSocket,
// ví dụ Safari trên iPhone với địa chỉ https://<IP>:3443 dùng chứng chỉ tự ký. Phía máy chủ: server/kenh.js
globalThis.KENH_HTTP=class{
 constructor(goc){this.readyState=0;this.bufferedAmount=0;this.hang=[];this.dangGui=false;this.huy=new AbortController();this.url=goc+'/kenh';this.chay()}
 async chay(){let ma=1006;try{
  const r=await fetch(this.url,{method:'POST',signal:this.huy.signal});if(!r.ok)throw new Error('kênh '+r.status);this.url+='?k='+(await r.json()).k;
  const s=await fetch(this.url,{signal:this.huy.signal,cache:'no-store'});if(!s.ok)throw new Error('kênh '+s.status);
  const doc=s.body.getReader(),giai=new TextDecoder();let du='';this.cham();this.readyState=1;this.onopen?.({});
  for(;;){const {done,value}=await doc.read();if(done)break;this.cham();du+=giai.decode(value,{stream:true});const dong=du.split('\n');du=dong.pop();
   for(const d of dong){if(!d.trim())continue;for(const m of JSON.parse(d)){if(this.readyState!=1)break;if(m.dong){ma=m.dong;continue}if(m.hoi){this.day({con:1});continue}
    try{this.onmessage?.({data:typeof m=='string'?m:Uint8Array.from(atob(m.b),c=>c.charCodeAt(0)).buffer})}catch(e){console.error(e)}}}}
 }catch(e){}this.het(ma)}
 // Máy chủ gõ nhịp mỗi 4 giây; im quá lâu là đã rớt mạng
 cham(){clearTimeout(this.han);this.han=setTimeout(()=>this.het(1006),13000)}
 send(d){if(this.readyState!=1)return;let m=d;if(typeof d!='string'){let s='';for(const b of new Uint8Array(d.buffer||d))s+=String.fromCharCode(b);m={b:btoa(s)}}
  this.day(m)}
 day(m){this.hang.push(m);this.dem();this.gui()}
 dem(){this.bufferedAmount=this.hang.reduce((n,m)=>n+((m.b||m).length||8),0)}
 // Gom các tin đến trong lúc lượt trước chưa xong rồi gửi một thể, để giữ đúng thứ tự
 async gui(){if(this.dangGui)return;this.dangGui=true;try{while(this.hang.length&&this.readyState==1){const tin=this.hang.splice(0,100);
   const r=await fetch(this.url,{method:'POST',body:JSON.stringify(tin),signal:this.huy.signal});if(!r.ok)throw new Error('kênh '+r.status);this.dem()}
  }catch(e){this.het(1006)}this.dangGui=false}
 close(){this.het(1000)}
 het(ma){if(this.readyState==3)return;this.readyState=3;clearTimeout(this.han);this.huy.abort();this.onclose?.({code:ma})}
};
