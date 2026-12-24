'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),W=require('./lexicon');
const mods=['logic','math'],make=(active=mods,extra=[])=>L.dictionary([...W,...extra],{mods:active,strict:true});
const d=make(),read=(s,dict=d)=>L.translate(S.parse(s),dict,{fragment:true});
const same=(a,b)=>A.deepEqual(read(a).logic,read(b).logic,a);
test('Folds equal nested binary groups, including in continuous speech',()=>{
 const cases={sala:['na wi biye ni','na yu lafi ni'],boma:['na wi biye ni','na yu lafi ni'],
   beke:['gatu','kuma','na wi poda ni'],befu:['gatu','fisa','ye'],
   bigu:['poda','hufi','mofa'],bife:['poda','hufi','mofa'],
   sado:['tame','fagi'],guge:['kayo','sahu'],sayo:['tame','fagi','kayo'],
   mewe:['depi','feli','keso'],kimu:['depi','feli','keso']};
 for(const active of [[],['logic'],['math'],mods]){
  const dict=make(active);
  for(const [word,seed] of Object.entries(cases))for(const n of [2,3,4,5,8,16,32,64]){
   const xs=Array.from({length:n},(_,i)=>seed[i%seed.length]);
   const src=[xs[0],word,...xs.slice(1)].join(' ');
   const items=word==='sayo'?xs.map(x=>'na '+x+' sayo ni'):xs;
   const full=items.reduce((x,y)=>'na '+x+' '+(word==='sayo'?'mewe':word)+' '+y+' ni');
   const got=read(src,dict).logic;
   for(const alt of [full,src.replaceAll(' ','')])A.deepEqual(got,read(alt,dict).logic,src);
  }
 }
});
test('Fixed arity, partial application, sets and discourse',()=>{
 A.equal(read('tame sado').type,'U');
 A.equal(read('gatu taso kuma desu').type,'p');
 A.equal(read('poda kahu hufi wi yu').type,'p');
 A.equal(read('na tame sayo ni sayo fagi').compact,'(singleton(singleton(1)) ∪ singleton(2))');
 same('wi na poda bife hufi ni yu','wi poda yu ni boma na wi hufi yu');
 same('wi na poda bigu hufi mofa ni yu','wi poda yu ni sala na wi hufi yu ni na wi mofa yu');
 A.ok(read('gatu liyu hoti ni biye ni sala na hoti lafi ni na hoti biye').referents.hoti);
 for(const s of ['gatu liyu hoti ni biye ni boma na hoti lafi ni na hoti biye','gatu befu','poda bigu','poda bife','poda bigu hufi wi yu','komi liwa komi sewa'])A.throws(()=>read(s),undefined,s);
});
test('Adjacent comparisons, mixed comparisons and all pairs',()=>{
 same('tame dasi fagi kayo','tame dasi fagi ni sala na fagi dasi kayo');
 same('tame seyu fagi dasi kayo','tame seyu fagi ni sala na fagi dasi kayo');
 same('tame seyu fagi dasi kayo paso tame','tame seyu fagi ni sala na fagi dasi kayo ni na kayo paso tame');
 same('tame teyo fagi tame','tame teyo fagi ni sala na tame teyo tame ni na fagi teyo tame');
 A.equal(read('tame dasi aLuma kayo').inferred.length,1);
 A.equal(read('tame seyu na gatu tomi ni dasi kayo').compact,'∃x1:e.((gatu°(x1) ∧ ((1 ≤ x1) ∧ (x1 < 3))))');
 A.equal(read('tame teyo '+'fagi '.repeat(90)).compact.split('≠').length-1,4095);
 for(const s of ['tame teyo '+'fagi '.repeat(91),'tame seyu fagi dasi','tame seyu fagi dasi kayo sahu','tame teyo fagi dasi kayo','tame dasi fagi teyo kayo'])A.throws(()=>read(s),undefined,s);
});
test('Share the subject, leave the objects and target scopes local',()=>{
 same('wi bupu lufu mela puse wo soma buku','wi lufu mela ni sala na wi puse wo ni na wi soma buku');
 same('yeufako bupu soma buku puse wo','yeufako na hoti tete na na hoti soma buku ni sala na hoti puse wo');
 same('wi bupu hiso habiufagi lufu mela','wi hiso habiufagi ni sala na wi lufu mela');
 same('wi bupu poda yu na hufi bigu mofa ni yu','wi poda yu ni sala na wi na hufi bigu mofa ni yu');
 same('wi bupu poda yu','wi poda yu');
 A.equal(read('wi bupu aLuma yu lufu mela').inferred[0].type,'e>e>p');
 for(const s of ['wi bupu','wi bupu lufu','wi bupu lufu mela puse','wi bupu biye mela','wi bupu poda lufu'])A.throws(()=>read(s),undefined,s);
});
test('Registration validates signatures and combiners',()=>{
 const c={word:'kupo',mod:'math',type:'e>e>e',expand:'add($1,$2)',fold:true};
 A.equal(read('tame kupo fagi kayo',make(mods,[c])).compact,'((1 + 2) + 3)');
 for(const patch of [{fold:false},{fold:{min:3}},{fold:{by:'kupo'}},{fold:{by:'losa'}},{fold:{by:'xxxx'}},{fold:{bad:true}},{type:'e>e>p'},{chain:'pairwise'},{fold:undefined,chain:'adjacent'}])A.throws(()=>make(mods,[{...c,...patch}]));
});
