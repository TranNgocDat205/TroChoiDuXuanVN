// Gõ tiếng Việt kiểu Telex bằng bàn phím trong game (banphim.js).
const assert=require('node:assert/strict'),{test}=require('node:test');require('../../web/js/chung/banphim.js');
const go=s=>s.split(' ').map(w=>[...w].reduce((a,k)=>BANPHIM.telex(a,k),'')).join(' ');
const CAU={'chucs muwngf nawm mowis':'chúc mừng năm mới','an khang thinhj vuowngj':'an khang thịnh vượng','ddi chowi khoong':'đi chơi không','dduwowngf quee':'đường quê','quaan quoocs giuwx gifn':'quân quốc giữ gìn',
 'hoaf hoanf hoawcj':'hòa hoàn hoặc','thuowr huow nghieeng':'thuở huơ nghiêng','mua muaw muwa ruowuj':'mua mưa mưa rượu','quys quyeenf khuya':'quý quyền khuya','giaf giees gif':'già giế gì','nguyeenx nguowif':'nguyễn người','thuowng thuongw':'thương thương','toio boongs':'tôi bống','lif xif':'lì xì','uoongs nuwowcs':'uống nước','Ddaf Nawngx':'Đà Nẵng','banhs chuwng':'bánh chưng','tesst huee':'test huê','ddd aaa ww':'dd aa w','cuar cuaw':'của cưa','xoong xooong':'xông xoong'};
test('gõ Telex ra đúng tiếng Việt',()=>{for(const [a,b] of Object.entries(CAU))assert.equal(go(a),b.normalize('NFC'),a)});
