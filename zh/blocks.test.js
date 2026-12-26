'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),W=require('./lexicon');
const dict=L.dictionary(W,{strict:true,mods:['logic','math']});
const speech=L.dictionary(W,{strict:true,mods:['logic','math','speech']});
const read=(s,d=dict)=>L.discourse(s,d,{alternate:true});
const inner='Wi poda na gatu liyu hoti. Hoti biye.';
const block='Na. '+inner+' Ni.';
test('Discourse blocks round-trip without pauses or spaces',()=>{
  const source='Wi mamo. '+block+' Yu mamo.';
  const {lines,layout}=S.passage(source);
  A.deepEqual(layout,[0,'na',1,2,'ni',3]);
  A.deepEqual(lines,['Wi mamo','Wi poda na gatu liyu hoti','Hoti biye','Yu mamo']);
  const asts=lines.map(S.parse);
  const oral=S.spellPassage(asts,layout,'oral');
  A.equal(oral,'wi mamo na ne wi poda na gatu liyu hoti ni ne hoti biye ne ni yu mamo');
  for(const text of [oral,oral.replaceAll(' ',''),S.spellPassage(asts,layout),
     'Wi mamo ne na ne Wi poda na gatu liyu hoti ne Hoti biye ne ni ne Yu mamo',
     'wimamonanewipodanagatuliyuhotinehotibiyeneniyumamo']){
    for(const d of [dict,speech])A.deepEqual(read(text,d),read(source,d));
  }
  A.throws(()=>L.discourse(asts,dict,{layout:[1,0,2,3]}));
  A.throws(()=>L.discourse(asts,dict,{layout:[0,1]}));
});
test('Blocks close only local witnesses, with nested reuse and no shadowing',()=>{
  A.deepEqual(read(block).logic,read(inner).logic);
  A.deepEqual(read(inner).referents,{hoti:'x1'});
  const nested='Ye liyu hofu ni mamo. Na. '+block+' Hofu biye. Ni. '+block+' Hofu huho.';
  for(const d of [dict,speech]){
    A.deepEqual(read(nested,d).referents,{hofu:'x1'});
    A.deepEqual(read(block,d).referents,{});
    A.throws(()=>read(block+' Hoti taye.',d),/hoti/);
    A.throws(()=>read(inner+' '+block,d),/hoti/);
    A.throws(()=>read('Na. '+block+' Hoti taye. Ni.',d),/hoti/);
    const {lines,layout}=S.passage(nested);
    const oral=S.spellPassage(lines.map(S.parse),layout,'oral');
    A.deepEqual(read(oral.replaceAll(' ',''),d),read(nested,d));
  }
  const r=read(require('./examples').blocks[0][1]);
  A.match(r.compact,/biye°\(x1\).*taye°\(x2\)/);
  A.deepEqual(r.referents,{});
});
test('Block edges preserve dialogue history and turn numbering',()=>{
  const text='Wi poda na gatu liyu hoti. Hoti biye ni pepu.';
  const scoped=read('Na. '+text+' Ni. Lewe.',speech);
  A.deepEqual(scoped.turns,read(text+' Lewe.',speech).turns);
  A.equal(scoped.turns[2].replyTo,'u2');
  A.deepEqual(scoped.referents,{});
});
test('Ordinary parentheses, names, reactions and quotations stay distinct',()=>{
  for(const s of ['Wi poda oNane. Yu poda oNeni.','Wi lume 「Na. Ni. na ne ne ni」.',
    'Wi lume nue wa na ne ne ni wa.','Na wi poda yu ni ne na yu poda wi ni.',
    'Wi poda na gatu tomi ne Yu biye.']){
    A.deepEqual(S.passage(s),{lines:S.sentences(s)});
  }
  A.deepEqual(S.passage('ha! nane Wi mamo neni a!').lines,['ha!','Wi mamo','a!']);
  A.throws(()=>S.parse('na'));
  A.throws(()=>S.parse('ni'));
  for(const s of ['Na. Ni.','na ne ni','na ne ne ni','wi mamo nane yu mamo',
   'wi mamo neni yu mamo','Na. Na. Wi mamo. Ni.','Na. Wi mamo. Ni. Ni.',
   'wi poda yu ne ni goko','na ne '.repeat(65)+'wi mamo'+' ne ni'.repeat(65)])
    A.throws(()=>read(s),SyntaxError,s);
});
