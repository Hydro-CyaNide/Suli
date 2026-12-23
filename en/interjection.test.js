'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),W=require('./lexicon');
const d=L.dictionary(W,{strict:true,mods:['logic','math','speech']});
const read=s=>L.translate(S.parse(s),d);
test('Standalone exclamations and short roots',()=>{
 for(const [form,long] of Object.entries({ha:'haha',a:'felu',ya:'biha',wa:'galu'})){
  for(const end of '.。!！'){
   const source=form.toUpperCase()+end;
   A.equal(S.spell(S.parse(source)),long);
   A.deepEqual(read(source).logic,read(long).logic);
   const seq=S.sentences('wi lafi ne '+source+'oLuma lafi.');
   A.deepEqual(seq.map(s=>S.tree(S.parse(s))),['(lafi wi)',long,'(lafi (famo Text("Luma")))']);
  }
 }
 for(const s of ['Ha','a','ah!','heh!','ha ne','ha !','ha\noLuma lafi.','ha oLuma lafi','ah oLuma lafi','ha! wi lafi']) A.throws(()=>S.parse(s),SyntaxError,s);
 for(const w of ['ya','wa']){
  A.equal(S.tree(S.parse(w)),w);
  A.equal(S.tree(S.parse(w+' ne')),w);
  A.equal(S.tree(S.parse('bobe '+w+'!')),'('+w+' bobe)');
  A.equal(S.tree(S.parse('bobe'+w+'.')),'('+w+' bobe)');
 }
 A.equal(read('haha!').type,'a');A.equal(read('wi lafi').type,'p');A.equal(read('wi sosa').type,'p');
 A.equal(S.tokenize('ahogawa')[0].kind,'loan');
 A.equal(S.parse('「Ha! A. Ya! Wa.」').value,'Ha! A. Ya! Wa.');
 A.equal(S.parse('nue wi Ha! a. ya! wa. wi!').value,'Ha! a. ya! wa.');
 A.deepEqual(S.sentences('Ha!a。Ya.Wa！').map(s=>S.tree(S.parse(s))),['haha','felu','biha','galu']);
 A.equal(S.parse('aLuma.').loan,'Luma');
});
test('Reserved interjection forms',()=>{
 for(const w of ['hehe','hihi','hoho','huhu']){
  A.ok(S.isWord(w));A.ok(!W.some(x=>x.word===w));
  A.throws(()=>L.dictionary([{word:w,type:'N'}]),/reserved/);
  A.equal(S.parse('a'+w).loan,w);A.equal(S.parse('o'+w).args[0].value,w);
 }
});
