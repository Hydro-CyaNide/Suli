'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),W=require('./lexicon');
const dictionary=(mods=['logic','math'],extra=[])=>L.dictionary([...W,...extra],{strict:true,mods});
const d=dictionary();
const read=(s,dict=d)=>L.translate(S.parse(s),dict,{fragment:true});
const same=(a,b)=>assert.deepEqual(read(a).logic,read(b).logic,a);

test('Apply a known unary proposition operator to one property in its own group',()=>{
  for(const {word:op} of W.filter(w=>w.type==='p>p')){
    const frame=['kali','lihi','feso'].includes(op)?'wi sewi na bobe na ':'';
    same(frame+'bopi '+op,frame+'hoti tete na na hoti bopi ni '+op);
  }
  same('bopi na wi luda','hoti tete na wi luda na hoti bopi');
  same('wi poda ni febi','hoti tete na na wi poda hoti ni febi');
  same('wi poda bopiumese','wi poda na hoti tete na na hoti bopi ni mese');
  same('kosanpehi duba','hoti tete na na hoti kosanpehi ni duba');
  same('mopa na bobe fobi','hoti tete na bobe fobi na hoti mopa');
  same('bopi mese ni fako ni biye','hoti tete na na hoti bopi ni mese ni ni fako ni biye');
  assert.notDeepEqual(read('bopi mese ni biye').logic,read('bopi biye ni mese').logic);
  assert.notDeepEqual(read('bopi luma ni mese').logic,read('bopi mese ni luma').logic);
});

test('Fix referents before shifting time and isolate contextual keys',()=>{
  same('saka na masa febi','saka na hoti tete na na hoti masa ni febi');
  same('saka na masa mese','saka na hoti tete na na hoti masa ni mese');
  const other=dictionary(['logic'],[{word:'kibo',type:'p>p',mod:'logic',expand:'with(modSubject,@yu,$1)'}]);
  assert.deepEqual(read('wi na bopi kibo',other).logic,read('wi na hoti tete na hoti bopi').logic);
  const ast=S.parse('bopi mese'),before=JSON.stringify(ast);
  assert.equal(L.elaborate(ast,d).pointwise,true);
  assert.equal(JSON.stringify(ast),before);
  for(const mods of [[],['logic'],['math'],['speech']]){
    const dict=dictionary(mods);
    assert.equal(read('bopi mese',dict).type,'N');
    assert.equal(read('wi na bopi mese',dict).type,'p');
  }
});

test('Preserve loan inference and sentence boundaries',()=>{
  assert.equal(read('aSushi mese').inferred[0].type,'p');
  assert.equal(read('aSushi mese').type,'p');
  assert.equal(read('aLuma na bopi mese').inferred[0].type,'e');
  assert.equal(read('bopi biga').type,'p');
  assert.throws(()=>read('bopi mese wi'));
  assert.throws(()=>read('wi na aSushi mese'));
  assert.throws(()=>L.translate(S.parse('bopi mese'),d));
  same('hoti tete na hoti aSushi ni ni mese','hoti tete na na hoti aSushi ni mese');
});

test('Class membership, comparison direction and tied ranks',()=>{
  same('gatu depo desa','gatu fike na desa tife ni gatuisole');
  same('gatu depo na desa tife','gatu fike desa gatuisole');
  same('mopa depo kasundesa','mopa fike na kasundesa tife ni na mopa sole');
  same('gatu kapi tila','gatu beke na gatu kado tila');
  assert.notDeepEqual(read('gatu depo desa ni fako mahe').logic,read('gatu depo desa ni fako ni biye').logic);
  assert.equal(read('gatu depo desa ni gaya').type,'e');
  assert.equal(read('tila degi').type,'R');
  assert.equal(read('gike kipo ni bewi gike ni duba').type,'N');
});

test('An opening can be modified, located and counted',()=>{
  const f=read('wi mumu bobe ni meba fubu belo ni meba fudo kowa').formula;
  assert.match(f,/mumu\(r1,/);assert.match(f,/fubu\(r\d+, r1,/);assert.match(f,/fudo\(r\d+, r1,/);
  assert.match(read('wi mumu bobe ni gami ni fagi mahe').compact,/card.*mumu\(x1,.*= 2/);
  assert.match(read('gatu biye').formula,/gatu\(r1, x1\).*biye\(r2, x1\)/);
});
