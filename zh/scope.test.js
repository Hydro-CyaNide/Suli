'use strict';
const test=require('node:test'), A=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),words=require('./lexicon');
function reader(mods){
  const d=L.dictionary(words,{mods,strict:true});
  return source=>{
    const trees=S.sentences(source).map(S.parse);
    const {type,logic,referents}=trees.length>1?L.discourse(trees,d,{}):L.translate(trees[0],d,{fragment:true});
    return {type,logic,referents};
  };
}
const read=reader(['logic','math']);
test('bupu · one relation, independent object scopes',()=>{
  const pairs=[
    ["Wi podaibupu yu bobe.","Wi bupu poda yu poda bobe."],
    ["Wipodaibupuyubobe.","Wi bupu poda yu poda bobe."],
    ["Wi na poda bupu ni yu bobe.","Wi bupu poda yu poda bobe."],
    ["Yeutomi podaibupu wi yu.","Yeutomi bupu poda wi poda yu."],
    ["Yeutehu podaibupu gatu fisa fuli.","Yeutehu bupu poda gatu poda fisa poda fuli."],
    ["Yeufako podaibupu bobe belo yeutomi gatuifako.","Yeufako bupu poda bobe poda belo poda yeutomi poda gatuifako."],
    ["Wi podaibupu na gatu liyu hoti ni hoti. Hoti biye.","Wi bupu poda na gatu liyu hoti ni poda hoti. Hoti biye."],
    ["Wi liyaibupu na fewe liyu hoki ni na pihe liyu hosu. oYawe podaibupu hoki hosu.","Wi bupu liya na fewe liyu hoki ni liya na pihe liyu hosu. oYawe bupu poda hoki poda hosu."],
    ["Wi hisoibupu habiufagi hobiufagi.","Wi bupu hiso habiufagi hiso hobiufagi."],
    ["Wi kimiubupu gatu bobe.","Wi bupu kimi gatu kimi bobe."],
    ["Wi na podaitife bupu ni yu bobe.","Wi bupu podaitife yu podaitife bobe."],
    ["Wi na na poda bigu hufi ni bupu ni yu bobe.","Wi bupu na poda bigu hufi ni yu na poda bigu hufi ni bobe."],
    ["Wi podaibupu yu bobe ni goko.","Wi bupu poda yu poda bobe ni goko."],
    ["Wi podaibupu yu bobe ni febi.","Wi bupu poda yu poda bobe ni febi."],
    ["Wi podaibupu yu bobe ni migi.","Wi bupu poda yu poda bobe ni migi."],
    ["oLuma sewi na fami podaibupu wi yu.","oLuma sewi na fami bupu poda wi poda yu."],
    ["Habiufagi na hisoitife bupu ni wi yu.","Habiufagi bupu hisoitife wi hisoitife yu."],
    ["Habiufagi hefa ni na hisoitife bupu ni wi yu.","Habiufagi hefa ni bupu hisoitife wi hisoitife yu."],
    ["Wi na aLuma bupu ni yu bobe.","Wi bupu aLuma yu aLuma bobe."]
  ];
  for(const mods of [[],['math'],['logic'],['logic','math']]){
    const run=reader(mods);
    for(const [s,t] of pairs) {
      const attempt=x=>{try{return run(x)}catch(e){if(mods.includes('logic'))throw e;return e.message}};
      A.deepEqual(attempt(s),attempt(t),s);
    }
  }
  for(const s of [
    "Poda bupu.",
    "Wi podaibupu yu.",
    "Wi biyeubupu yu bobe.",
    "Wi podaibupu yu poda.",
    "Wi podaibupu hoti bobe.",
    "Wi podaibupu na gatu liyu hoti ni na ye liyu hoti.",
    "Wi podaibupu yu bobe ni gami.",
    "Wi podaibupu yu bobe ni meba fudo kowa.",
    "Wi bupu poda yu hufi.",
    "Wi bupu poda yu bobe."
  ]) A.throws(()=>read(s),s);
});
test('modifier scope · attach to body, keep restriction, reject collective extraction',()=>{
  for(const w of 'tehu mufo tomi fako sole fuyu leye fida sowa gile foke liyu silo mayu lisi dela guwa'.split(' ')){
    const q=w==='silo'?'Silo':w==='liyu'?'Gatu liyu hoti':'Gatu '+w+(['leye','fida','sowa','gile','foke','dela'].includes(w)?' tame':'');
    A.deepEqual(read(q+' biye ni meba fudo kowa.'),read(q+' na hofu tete na na hofu biye ni meba fudo kowa.'),w);
    A.throws(()=>read(q+' biye ni gami.'),w);
  }
  for(const w of ['fohi','gefa'])A.ok(!words.find(x=>x.word===w).nuclear);
  const w={word:'kupo',type:'N>Q',mod:'logic',expand:'some($1,$2)',nuclear:true};
  A.doesNotThrow(()=>L.dictionary([w],{strict:true,mods:['logic']}));
  for(const item of [{...w,nuclear:false},{...w,expand:undefined},{...w,type:'N>N',expand:'$1($2)'}])
    A.throws(()=>L.dictionary([item],{strict:true,mods:['logic']}));
});
test('fipe · keep the subject and restrict the object',()=>{
  A.deepEqual(read('Wi na poda fipe gatu hufi.'),read('Gatu beke wiupoda ni tehu wiuhufi.'));
  A.deepEqual(read('Wi na poda fipe gatu hufi ni ni meba fudo kowa.'),read('Gatu beke wiupoda ni tehu wiuhufi ni meba fudo kowa.'));
  A.throws(()=>read('Wi na poda fipe gatu hufi ni ni gami.'));
  A.equal(read('Yeutehu na liya fipe fewe sata.').type,'p');
});

test('core semantics · instances, closed labels, embedded content and temporal reference',()=>{
  const d=L.dictionary(words,{mods:['logic','math'],strict:true});
  const open='Wi mamo ni gami ni liyu hoti ni mabi', tail='Hoti fudo kowa.'
  const cases=[
   ['Wi mamo.', 'mamo°(wi°)'],
   ['Wi poda','λx1:e.(⟨poda°(wi°, x1)⟩)','N'],
   ['Gatuitomi','λH1:N.(⟨∃x1:e.((gatu°(x1) ∧ H1(x1)))⟩)','Q'],
   ['Wi poda gatu.','∃x1:e.((gatu°(x1) ∧ poda°(wi°, x1)))'],
   ['Wi mamo ni gami.','λx1:e.(⟨mamo(x1, wi°)⟩)','N'],
   ['Wi mamo ni fohi mabi ni meba fudo kowa.','∃r1:e.(((mamo(r1, wi°) ∧ mabi°(r1)) ∧ fudo°(r1, kowa°)))'],
   [open+'. '+tail,'∃x1:e.(((mamo(x1, wi°) ∧ mabi°(x1)) ∧ fudo°(x1, kowa°)))','p',true],
   [open+' ni sala na hoti fudo kowa.','∃x1:e.(((mamo(x1, wi°) ∧ mabi°(x1)) ∧ fudo°(x1, kowa°)))','p',true],
   [open+' ni tufa na hoti fudo kowa.','∀x1:e.(((mamo(x1, wi°) ∧ mabi°(x1)) → fudo°(x1, kowa°)))'],
   [open+' ni goko ni goko.','¬(¬(∃x1:e.((mamo(x1, wi°) ∧ mabi°(x1)))))'],
   ['oLuma sewi na fami mamo.','sewi°(famo°(Text("Luma")), ⟨mamo°(famo°(Text("Luma")))⟩)'],
   ['Wi kimi gatu.','kimi°(wi°, hefa°(λH1:N.(⟨∃x1:e.((gatu°(x1) ∧ H1(x1)))⟩)))'],
   ['Wi mamo ni febi.','∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](mamo°(wi°))))'],
   ['Mifu goko ni malo.','∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1](¬(mifu°()))))'],
   ['Mifu malo ni goko.','¬(∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1](mifu°()))))'],
   [open+' ni febi. '+tail,'∃x1:e.((∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1]((mamo(x1, wi°) ∧ mabi°(x1))))) ∧ fudo°(x1, kowa°)))','p',true],
   ...['Wi mamo ni fohi mabi. '+tail,open+' ni goko ni goko. '+tail,open+' ni tufa na hoti fudo kowa. '+tail,open+' ni boma na hoti fudo kowa.',open+' ni mipe na hoti fudo kowa.',open+' ni gegu. '+tail,open+' ni migi. '+tail].map(s=>[s,null])
  ]
  for(const [source,expected,type='p',exports=false] of cases){
    const asts=S.sentences(source).map(S.parse);
    const run=()=>asts.length===1?L.translate(asts[0],d,{fragment:true}):L.discourse(asts,d,{fragment:true});
    if(expected===null){A.throws(run,/hoti/i,source);continue}
    const r=run();
    A.equal(r.compact,expected,source);
    A.equal(r.type,type,source);
    A.deepEqual(r.referents||{},exports?{hoti:'x1'}:{},source);
  }
});

test('interactive reading · check every formula, grouping and type against the parser',()=>{
  const path=require('node:path'),fs=require('node:fs');
  const html=fs.readFileSync(path.join(__dirname,'relative.html'),'utf8');
  const entries=JSON.parse(html.split('const entries=')[1].split('const panel=')[0]);
  const d=L.dictionary(words,{mods:['logic','math'],strict:true});
  for(const {s,type,formula,tree,n,refs} of Object.values(entries)){
    const asts=S.sentences(s).map(S.parse);
    const r=asts.length===1?L.translate(asts[0],d,{fragment:true}):L.discourse(asts,d,{});
    A.equal(r.type,type,s);
    A.equal(r.compact,formula,s);
    A.deepEqual(asts.map(a=>S.tree(a)),tree,s);
    A.equal(s.match(/[aeiou]/gi).length,n,s);
    A.deepEqual(r.referents||{},refs||{},s);
  }
});
