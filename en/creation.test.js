'use strict';
const test=require('node:test'),A=require('node:assert/strict'),W=require('./lexicon'),L=require('./semantics'),S=require('./syntax');
const D=L.dictionary(W,{strict:true,mods:['logic','math']});
const run=(s,fragment=false)=>L.translate(S.parse(s),D,{fragment});
test('Product quantifier scope inside and outside the progressive',()=>{
 const inner=run('na wi hada mapunweutomi ni dofu'),outer=run('mapunwe tomi na hoti tete na na wi hada hoti ni dofu');
 A.match(inner.compact,/^PROG\(∃x1:e.*mapunwe°\(x1\).*hada°\(wi°, x1\)/);
 A.match(outer.compact,/^∃x1:e.*mapunwe°\(x1\).*PROG\(hada°\(wi°, x1\)/);
 A.equal(inner.formula,run('na wi hada na mapunwe tomi ni ni dofu').formula);
 for(const [n,q] of [['tame',1],['fagi',2]]){
 const r=run('na wi hada mapunweu'+n+' ni dofu');
 A.match(r.compact,/^PROG\(\(card/);A.ok(r.compact.endsWith(' = '+q+'))'));
 }
 A.equal(Object.keys(run('na wi hada na mapunwe liyu hoti ni ni dofu').referents).length,0);
});
test('Products, endpoints and outputs',()=>{
 A.equal(run('wi hada',true).type,'N');A.equal(run('mapunweutame',true).type,'Q');
 A.deepEqual(run('wi hada mapunwe').logic,run('wi hada mapunweutomi').logic);
 A.match(run('na wi hada mapunweutomi ni fohi lowa').compact,/hada\(r2, wi°, x1\) ∧ lowa°\(r2\)/);
 A.match(run('mapunwe tomi na hoti tete na na wi hada hoti ni meba medo hoti').compact,/hada\(r2, wi°, x1\) ∧ medo°\(r2, x1\)/);
});
test('Directions and perception stay distinct',()=>{
 for(const k of 'buyo gide deyu laso suye mele kamu legi lowi poda lile gumo kasi fasi fapo gapo'.split(' ')){
 A.equal(run('wi '+k+' bobe').compact,k+'°(wi°, bobe°)');
 }
 for(const k of 'tuga sosi kudu kita faya leto fowo dibu'.split(' '))A.equal(run('bobe '+k).compact,k+'°(bobe°)');
});
