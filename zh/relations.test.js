'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),W=require('./lexicon');
const d=L.dictionary(W,{mods:['logic','math'],strict:true});
const read=s=>L.translate(S.parse(s),d);
const same=(a,b)=>assert.deepEqual(read(a).logic,read(b).logic,a);

test('Relations preserve argument order under reversal and continuous speech',()=>{
  for(const w of ['gahi','topo','pewe','dipe','feta','mebu','dele']){
    const {type,op}=W.find(x=>x.word===w);
    assert.equal(type,'R');
    assert.equal(op,'-');
    const s='bobe '+w+' belo';
    same(s,s.replaceAll(' ',''));
    same(s,'belo na '+w+' tife ni bobe');
    assert.equal(read(s).compact,w+'°(bobe°, belo°)');
  }
  same('bobe na dofi tife ni wi','wi dofi bobe');
  same('bobe na kamu tife ni belo','belo kamu bobe');
  same('bobe na suwi tife ni belo','belo suwi bobe');
  same('bobe na teha tife ni fagi','fagi teha bobe');
  same('bobe na toho tife ni belo','belo toho bobe');
});

test('Preserve the difference between a topic kind, an individual and a proposition',()=>{
  assert.match(read('bobe topo na gatu sila').compact,/topo°\(bobe°, sila°/);
  assert.match(read('bobe topo gatu').compact,/∃x1.*gatu°\(x1\).*topo°\(bobe°, x1\)/);
  assert.match(read('bobe topo na na wi biye ni kahe').compact,/topo°\(bobe°, kahe°/);
  assert.match(read('wi soma na buku beke na yu na topo tife').compact,/topo°\(x1, yu°\)/);
  for(const w of ['gahi','pewe','dipe','feta','mebu','dele','lebe','lodu']){
    assert.notDeepEqual(read('wi '+w+' bobe').logic,read('wi topo bobe').logic);
  }
});

test('An exhaustive roster equates the membership extension with the listed set',()=>{
  const roster=read('bobe na mebu tife ni ni huko ni losa na wi sayo yu');
  assert.equal(roster.logic.op,'eq');
  assert.match(roster.compact,/mebu°\(x1, bobe°\).* = .*singleton\(wi°\).*∪.*singleton\(yu°\)/);
  assert.equal(read('wi mebu bobe ni sala na yu mebu bobe').logic.op,'and');
  assert.match(read('bobe na suwi tife ni ni huko ni losa na na lilu gaya ni sayo na kube gaya').compact,/suwi°\(x1, bobe°\).* = .*lilu°.*kube°/);
});
