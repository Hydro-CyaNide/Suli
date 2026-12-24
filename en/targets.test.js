'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const W=require('./lexicon'),S=require('./syntax'),L=require('./semantics');
const make=(mods=['logic','math'],strict=true,add=[])=>L.dictionary([...W,...add],{mods,strict});
const D=make(),run=(s,d=D,frag=false)=>L.translate(S.parse(s),d,{fragment:frag});
const same=(a,b,d=D)=>A.deepEqual(run(a,d).logic,run(b,d).logic,a);
const seq=s=>L.discourse(S.sentences(s).map(S.parse),D);
test('Existential insertion in complete clauses',()=>{
 same('gatu lufu fisa','gatuitomi lufu fisaitomi');
 same('na gatu lufu fisa ni goko','na gatuitomi lufu fisaitomi ni goko');
 same('wi poda na habi fupe desu','wi poda na na habi fupe desu ni tomi');
 same('wi pedo na wi bowo tukendoye','wi pedo na wi bowo tukendoyeutomi');
 same('na wi hada mapunwe ni dofu','na wi hada mapunweutomi ni dofu');
 A.equal(run('wi lufu',D,true).type,'N');
 A.equal(run('gatu',D,true).type,'N');
 A.equal(run('gatu sila',D,true).type,'e');
 A.throws(()=>run('gatu lufu'),/requires e/);
 A.throws(()=>run('gatu fike lufu fisa'),/requires Q/);
 A.doesNotMatch(run('wo suta bobe').compact,/∃/);
 A.match(run('gatuitehu lufu fisa').compact,/^∀.*∃/);
 A.match(run('gatu lufu fisaitehu').compact,/^∃.*∀/);
 A.match(run('na gatu lufu fisa ni goko').compact,/^¬\(∃.*∃/);
 A.notDeepEqual(run('wi poda aSushi').logic,run('wi poda na aSushi tomi').logic);
 A.equal(run('wi poda aSushi').inferred[0].type,'e');
});
test('Generic versus quantified readings',()=>{
 const gen=run('gatuigefa lufu fisa');
 A.match(gen.compact,/^gefa°\(λ.*gatu.*λ.*∃.*fisa/);
 same('gatuigefa lufu fisa','gatuigefa lufu fisaitomi');
 for(const s of ['gatu lufu fisa','gatuitehu lufu fisa','gatuifuyu lufu fisa','na gatu lufu fisa ni lopo'])
   A.notDeepEqual(gen.logic,run(s).logic);
});
test('Two butterflies and two dragons',()=>{
 for(const k of ['habi','hobi']){
   const q=k+'ufagi',s='wi hiso '+q;
   same(s,'wi hiso na '+q+' hefa');
   same(s,'na wi miso ni meba sehe na '+q+' hefa');
   same(s,q+' na hiso tife ni wi');
   A.match(run(s).compact,/^∃r1.*miso\(r1, wi°\).*sehe°\(r1, hefa°\(λH1.*card.* = 2/);
   A.match(run('wi poda '+q).compact,/^\(card.*poda°.* = 2/);
   A.match(run(k+' fagi na wi hiso').compact,/^\(card.*miso.*sehe°\(r2, x1\).* = 2/);
   same(k+' fagi na wi hiso','na wi miso ni meba sehe '+q);
 }
 same('wi hiso bobe','na wi miso ni meba sehe bobe');
 A.doesNotMatch(run('wi hiso bobe').compact,/hefa/);
 A.match(run('na wi hiso habiufagi ni meba medo tuha').compact,/miso\(r2.*sehe°\(r2.*medo°\(r2/);
 A.doesNotMatch(run('wi miso').compact,/sehe|medo/);
});
test('Quantified targets only in the annotated slot',()=>{
 for(const k of ['kimi','puha','faga','hiso']){
   same('wi '+k+' habi','wi '+k+' na habiutomi hefa');
   same('wi '+k+' habiufagi','wi '+k+' na habiufagi hefa');
   same('wi '+k+' habi','habi na wi '+k);
   A.doesNotMatch(run('wi '+k+' bobe').compact,/hefa/);
   A.doesNotMatch(run('wi '+k+' habiusila').compact,/hefa/);
   A.doesNotMatch(run('habi tomi na wi '+k).compact,/hefa/);
   A.match(run('ye '+k+' habi').compact,/^∃x1.*ye°.*hefa°/);
   A.match(run('na wi '+k+' habi ni goko').compact,/^¬.*hefa/);
 }
 A.match(run('na wi hada mapunwe ni dofu').compact,/^PROG\(∃/);
 A.doesNotMatch(run('wi hada mapunwe').compact,/hefa/);
});
test('Witnesses do not escape scope',()=>{
 for(const k of ['kimi','puha','hiso','faga'])A.throws(()=>seq('wi '+k+' na habi liyu hoti. hoti biye.'),/no accessible binder/);
 A.equal(seq('wi poda na habi liyu hoti. hoti biye.').referents.hoti,'x1');
 A.equal(seq('habi liyu hoti na wi kimi. hoti biye.').referents.hoti,'x1');
 A.throws(()=>seq('gatu lufu fisa. hoti biye.'),/no accessible binder/);
});
test('Registration, forward references and custom targets',()=>{
 const custom={word:'kupo',type:'R',target:'kupa'};
 for(const x of [custom,{...custom,type:'N',target:'hefa'},{...custom,target:'sila'},{...custom,target:3}])
   A.throws(()=>make([],true,[x]),/target/);
 const d=make(['logic'],true,[custom,{word:'kupa',type:'Q>e'}]);
 same('wi kupo habi','wi kupo na habiutomi kupa',d);
 A.match(run('wi kupo habi',d).compact,/kupa°/);
 const empty=L.dictionary([{word:'kupo',type:'R'},{word:'habi',type:'N'}],{strict:true});
 A.throws(()=>run('habi kupo habi',empty),/requires e/);
});
test('Idempotent elaboration preserves the source tree',()=>{
 for(let i=0;i<8;i++){
  const mods=['logic','math','speech'].filter((k,j)=>i&(1<<j));
  for(const strict of [true,false]){
   const d=make(mods,strict);
   for(const [s,long] of [['wi hiso habiufagi','wi hiso na habiufagi hefa'],['wi kimi hoka','wi kimi na hokaitomi hefa'],['gatu lufu fisa','gatuitomi lufu fisaitomi']]){
    const raw=S.parse(s),before=JSON.stringify(raw),a=L.elaborate(raw,d);
    A.equal(JSON.stringify(raw),before);
    A.deepEqual(a,L.elaborate(a,d));
    same(s,long,d);
    if(!strict)A.deepEqual(run(s,d).warnings,[]);
   }
  }
 }
});
