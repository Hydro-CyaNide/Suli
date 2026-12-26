'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),W=require('./lexicon');
const dict=(mods,extra=[])=>L.dictionary([...W,...extra],{mods,strict:true});
const D=dict(['logic','math']),T=dict(['logic','math','speech']);
const read=(s,d=D)=>L.discourse(s,d,{alternate:true});
test('Adjacent references agree with explicit labels, including topic choice and scope',()=>{
  const pairs=[
    ["Wi poda gatu. Hupu biye. Hupu huho.","Wi poda na gatu liyu hoti. Hoti biye. Hoti huho."],
    ["Wi poda na gatu beke kuma. Hupu biye.","Wi poda na na gatu beke kuma ni liyu hoti. Hoti biye."],
    ["Gatu poda wi. Hupu biye.","Gatu liyu hoti ni poda wi. Hoti biye."],
    ["Wi poda oLuma. Hupu huho.","Wi poda oLuma. oLuma huho."],
    ["Wi poda gatu ni febi. Hupu biye.","Wi poda na gatu liyu hoti ni ni febi. Hoti biye."],
    ["Wi poda gatu ni malo. Hupu biye.","Wi poda na gatu liyu hoti ni ni malo. Hoti biye."],
    ["Wi poda gatu. Hupu biye ni goko.","Wi poda na gatu liyu hoti. Hoti biye ni goko."],
    ["Wi poda na gatu liyu hoti. Hupu biye.","Wi poda na gatu liyu hoti. Hoti biye."],
    ["Wi poda gatu. Hupu poda hupu.","Wi poda na gatu liyu hoti. Hoti poda hoti."],
    ["Wi poda gatu. Wi sewi na hupu huho.","Wi poda na gatu liyu hoti. Wi sewi na hoti huho."],
    ["Wi poda gatu. Hupu biye ni pepu. Lewe.","Wi poda na gatu liyu hoti. Hoti biye ni pepu. Lewe.",true],
    ["Gatuimoma hole foyo. Hupu taye.","Gatu liyu hoti ni na hoti tete na na hoti moma ni hole foyo. Hoti taye.",true],
    ["Gatu hole foyoimoma. Hupu taye.","Foyo liyu hoti ni na hoti tete na gatu hole na hoti moma. Hoti taye.",true],
    ["oLuma moma ni hife oMito. Hupu huho.","oLuma moma ni hife oMito. oLuma huho.",true],
    ["Wi poda gatu. Hupu hole foyoimoma. Hupu taye.","Wi poda na gatu liyu hoti. Foyo liyu hofu ni na hofu tete na hoti hole na hofu moma. Hofu taye.",true],
    ["Wi poda na gatu liyu hoti. Hoti tete na hupu poda hoti ni ni tehu biye.","Wi poda na gatu liyu hoti. Hoki tete na hoti poda hoki ni ni tehu biye."]
  ];
  for(const [s,explicit,talk] of pairs)for(const d of talk?[T]:[D,T]){
    const r=read(s,d),e=read(explicit,d);
    A.deepEqual(r.logic,e.logic,s);
    A.deepEqual(r.turns,e.turns,s);
    A.ok(Reflect.ownKeys(r.referents).every(k=>typeof k==='string'&&k!=='hupu'));
  }
  const before=S.parse('Wi poda gatu'),after=S.parse('Hupu biye');
  const inputs=[before,after,S.parse('Yu poda foyo'),after],snapshot=JSON.stringify(inputs);
  A.deepEqual(L.discourse(inputs,D).logic,read('Wi poda na gatu liyu hoti. Hoti biye. Yu poda na foyo liyu hofu. Hofu biye.').logic);
  A.equal(JSON.stringify(inputs),snapshot);
  A.deepEqual(read('Wi poda gatu. Hupu biye.').referents,{});
  A.deepEqual(read('Wi poda gatunliyu. Hupu biye.').referents,{gatunhoti:'x1'});
  A.deepEqual(read('Wi poda gatunliyu. Gatunhoti biye.').logic,read('Wi poda na gatu liyu gatunhoti. Gatunhoti biye.').logic);
  A.deepEqual(read('Wi poda gatu. Hupu hole foyoimoma. Hupu taye.',T).referents,{});
});
test('No guessing, escaping closed scopes, or binding the short pronoun',()=>{
  const invalid=[
    "Gatuimoma hole foyo. Hupu hole fisa. Hupu taye.",
    "Hupu biye.",
    "Gatu hole foyo. Hupu taye.",
    "Wi poda gatu ni goko. Hupu biye.",
    "Wi poda gatu ni gegu. Hupu biye.",
    "Wi poda gatu ni dofu. Hupu biye.",
    "Gatu tehu biye. Hupu huho.",
    "Gatu leye fagi biye. Hupu huho.",
    "Gatu fako biye. Hupu huho.",
    "Wi kimi gatu. Hupu biye.",
    "Wi lume 「Wi poda gatu.」. Hupu huho.",
    "Wi sewi na gatu biye. Hupu huho.",
    "Wi poda gatu ni pepu. Hupu biye.",
    "Wi poda gatu. Wi mamo. Hupu biye.",
    "Wi poda gatu. Hupu biye ni pepu. Lewe. Hupu huho.",
    "Na. Wi poda gatu. Ni. Hupu biye.",
    "Wi poda gatu. Na. Hupu biye. Ni.",
    "Wi poda gatu. Hupu hole foyo. Hupu biye.",
    "Gatuitehu hole foyoimoma. Hupu taye.",
    "Gatuimoma hole foyoimoma. Hupu taye.",
    "Gatu lufu na fisa liyu hofu. Hofu huho.",
    "Na. Wi poda gatunliyu. Ni. Gatunhoti huho.",
    "Na. Wi poda na gatu liyu hoti. Ni. Hoti biye.",
    "Wi poda na gatu liyu hoti. Na. Yu poda na foyo liyu hoti. Ni.",
    "Na. Wi poda gatu.",
    "Na. Ni.",
    "Wi poda gatu. Ni.",
    "Na. Na. Wi poda gatu. Ni.",
    "Wi poda na gatu liyu hoti. Hoti biye ni tufa na hoti huho. Hupu huho.",
    "Wi poda gatu. Gatu liyu hupu ni biye."
  ];
  for(const s of invalid)A.throws(()=>read(s,T),undefined,s);
  for(const s of ['Wi poda gatu. Hupu tete na hupu biye ni ni tehu taye.',
    'Wi poda gatu. Gatu liyu hupu ni biye.','Wi poda gatunliyu. Yu poda gatunliyu.',
    'Wi poda gatu. Gatunhoti biye.','Na. Wi poda gatunliyu. Ni. Gatunhoti biye.',
    'Wi poda na gatu liyu hoti. Hoti huho. Wi mamo. Hupu biye.'])A.throws(()=>read(s),undefined,s);
  A.throws(()=>read('Gatuimoma hole foyo. Hupu taye.'));
  A.throws(()=>read('Gatu hole foyo. Hupu taye.'),/hupu/);
  A.equal(L.discourse('Gatu hole foyo. Hupu biye.',L.dictionary(W,{mods:['logic']})).status,'unresolved');
  A.deepEqual(read('Wi lume 「hupu gatunliyu」.').referents,{});
});
test('Derivation uses the entire ordinary stem, with the ordinary scope rules',()=>{
  const size=D.size;
  for(const tag of ['hoti','hofu','hoki','hosu','homi','hobu']){
    const key='gatun'+tag;
    A.deepEqual(read('Wi poda na gatu liyu '+key+'. '+key+' biye.').referents,{[key]:'x1'});
    A.deepEqual(read('Ye tehu na '+key+' tete na '+key+' biye.').logic,read('Ye tehu biye.').logic);
  }
  const k=W.find(x=>x.op==='-'&&x.type==='N'&&x.word.includes('n')).word;
  A.ok(D.has(k+'nhoti'));
  A.ok(D.has('datinhoti'));
  for(const s of ['datinliyu','tominhoti','gatunhotinhoti','gatunliyunhoti','hupunhoti'])A.ok(!D.has(s));
  A.equal(D.size,size);
  A.throws(()=>dict(['logic'],[{word:'gatunhoti',type:'e',op:'var'}]),/gatunhoti/);
  A.deepEqual(read('Wi poda gatunliyu. Na. Yu poda foyonliyu. Gatunhoti hole foyonhoti. Ni. Gatunhoti huho.').referents,{gatunhoti:'x1'});
  const extension=dict(['logic'],[{word:'kupanluma',type:'Q',mod:'logic',expand:'mark(@gatu,@gatunhoti,$1)'}]);
  A.deepEqual(read('Wi poda kupanluma. Gatunhoti biye.',extension).logic,read('Wi poda gatunliyu. Gatunhoti biye.').logic);
  const off=dict([]);
  A.equal(off.get('hupu').enabled,false);
  A.equal(off.get('gatunliyu').enabled,false);
  A.equal(read('Hupu biye.',off).compact,'biye°(hupu°)');
});
