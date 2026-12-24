'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),words=require('./lexicon');
const d=L.dictionary(words,{mods:['logic'],strict:true});
const read=(s,dict=d)=>L.translate(S.parse(s),dict,{fragment:true});
const same=(s,t)=>assert.deepEqual(read(s).logic,read(t).logic);

test('beke combines properties before quantification and preserves the source tree',()=>{
  const s='gatu beke kuma desu ni lufu na fisa beke gelo tila';
  const ast=S.parse(s),copy=structuredClone(ast);
  same(s,'gatu fupe kuma ni fupe desu ni lufu na na fisa fupe gelo ni fupe tila');
  same(s,s.replaceAll(' ',''));
  same('gatu beke kuma','gatu fupe kuma');
  assert.equal(read('gatu beke kuma desu').type,'N');
  assert.equal(read('gatu fupe kuma desu').type,'p');
  assert.equal(S.tree(L.elaborate(ast,d)),
    '(lufu (tomi (beke (beke gatu kuma) desu)) (tomi (beke (beke fisa gelo) tila)))');
  assert.deepEqual(ast,copy);
});

test('beke respects group boundaries, quantifiers, target descriptions and complex properties',()=>{
  same('gatu beke kuma desu na wi poda ni ni biye',
       'gatu fupe kuma ni fupe desu ni fupe na wi poda ni ni biye');
  same('gatu beke kuma desu ni tehu biye','gatu fupe kuma ni fupe desu ni tehu biye');
  same('wi hiso na gatu beke kuma desu','wi hiso na na gatu fupe kuma ni fupe desu');
  same('bobe na gatu beke kuma desu','bobe na na gatu fupe kuma ni fupe desu');
  assert.equal(read('gatu beke kuma desu',L.dictionary(words)).type,'N');
  assert.equal(read('gatu beke kuma aSushi').inferred[0].type,'e>p');
  assert.equal(read('wi lume 「wi beke yu.」').type,'p');
});

test('beke requires two or more N arguments in one group',()=>{
  const soft=L.dictionary(words,{mods:['logic']});
  for(const s of ['gatu beke','gatu beke wi','gatu beke kuma poda','gatu beke kuma gatuitomi','gatu beke kuma na wi biye']){
    assert.throws(()=>read(s),/beke/);
    assert.equal(read(s,soft).status,'unresolved');
  }
});
