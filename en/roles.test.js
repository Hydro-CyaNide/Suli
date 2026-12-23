'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),W=require('./lexicon');
const d=L.dictionary(W,{strict:true,mods:['logic','math']});
const run=s=>L.translate(S.parse(s),d,{fragment:true});
test('Unrestricted existential preserves nuclear scope',()=>{
 A.equal(run('wi koti').type,'N');
 A.equal(run('wi koti silo').compact,'∃x1:e.(koti°(wi°, x1))');
 for(const w of ['duhu','lelo','fubu','medo','fudo','miwi']){
   const a=run('na silo koti silo ni meba '+w);
   A.equal(a.type,'N');
   A.deepEqual(a.logic,run('na maheutomi koti maheutomi ni meba '+w).logic);
   A.ok(a.compact.includes('koti(r1,')&&a.compact.includes(w+'°(r1,'));
 }
 A.equal(run('siloimiso meba medo').type,'N');
 A.throws(()=>run('na wi koti silo ni gami'),/single/);
 A.throws(()=>run('na wiulafi goko ni meba fudo bobe'),/single/);
 A.ok(run('na na wi koti bobe ni meba fubu belo ni meba fudo kowa').compact.includes('fudo°(r1,'));
});
