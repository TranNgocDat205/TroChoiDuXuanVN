const {test}=require('node:test'), assert=require('node:assert/strict');
const {GEAR_ITEMS,restoreGear,purchaseGear,equipGear,validLook,validTask,avatarAppearance}=require('../../web/js/nhan-vat/catalog.js');
test('danh mục, mua, trừ tiền, không mua trùng, ba ô trang bị',()=>{
 const g=restoreGear(null);
 const hang=Object.values(GEAR_ITEMS);assert.equal(hang.length,80);
 for(let q=0;q<6;q++)assert.ok(hang.filter(m=>m.category===q).length>=12,'quầy '+q+' phải có ít nhất 12 món');
 assert.equal(new Set(hang.map(m=>m.name)).size,hang.length);
 assert.equal(purchaseGear(g,'khan-hoi',99999).ok,false); // quà Hội xuân, không bán
 assert.equal(purchaseGear(g,'mai-vang',9999).ok,false);
 assert.equal(g.owned.length,0);
 assert.equal(purchaseGear(g,'mai-vang',60000).balance,50000);
 assert.equal(g.equip.hand,'mai-vang');
 assert.equal(purchaseGear(g,'mai-vang',50000).ok,false);
 assert.equal(purchaseGear(g,'ao-ngoc',50000).balance,26000);
 assert.equal(purchaseGear(g,'non-la',26000).balance,13000);
 assert.deepEqual(g.equip,{hand:'mai-vang',outfit:'ao-ngoc',hat:'non-la'});
 assert.equal(equipGear(g,'dao-hong'),false);
 assert.equal(equipGear(g,'mai-vang'),true);
 assert.equal(g.equip.hand,null);
 assert.equal(equipGear(g,'mai-vang'),true);
 const restored=restoreGear(JSON.parse(JSON.stringify(g)));
 assert.deepEqual(restored,g);
 const avatar=avatarAppearance({ao:'#fff',mu:'man'},g.equip);
 assert.equal(avatar.cam,'mai');assert.equal(avatar.ao,'#269a87');assert.equal(avatar.mu,'non');
 assert.equal(avatarAppearance({ao:'#fff'},g.equip,'nước').cam,'water');
 assert.equal(g.equip.hand,'mai-vang');
});
test('khăn hội làng: quà riêng, đội được, có màu riêng',()=>{
 const g=restoreGear({owned:['khan-hoi'],equip:{hat:'khan-hoi'}});
 assert.equal(g.equip.hat,'khan-hoi');assert.deepEqual(validLook({hat:'khan-hoi'}),{hand:null,outfit:null,hat:'khan-hoi'});
 const a=avatarAppearance({ao:'#fff',mu:'man'},g.equip);assert.equal(a.mu,'dong');assert.equal(a.mauMu,'#c4161f');
});
test('dữ liệu cũ, sai slot hoặc mã không hợp lệ được lọc',()=>{
 assert.deepEqual(restoreGear({owned:['mai-vang','mai-vang','abc'],equip:{hand:'mai-vang',outfit:'mai-vang',hat:'non-la'}}),{owned:['mai-vang'],equip:{hand:'mai-vang',outfit:null,hat:null}});
 assert.deepEqual(validLook({hand:'<script>',outfit:'ao-ngoc',hat:'constructor'}),{hand:null,outfit:'ao-ngoc',hat:null});
 assert.equal(validTask('nước'),'nước');
 assert.equal(validTask('unknown'),'');
 assert.equal(purchaseGear(restoreGear(null),'__proto__',100000).ok,false);
});
