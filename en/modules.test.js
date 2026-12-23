'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const S=require('./syntax'),L=require('./semantics'),words=require('./lexicon');
const extra=require('./operators.json'), examples=require('./examples');
const make=(mods=[],rows=[])=>L.dictionary([...words,...rows],{mods});
const base=make(),logical=make(['logic']),math=make(['math']),both=make(['logic','math']);
const read=(source,d=base)=>L.translate(S.parse(source),d);
const story=(source,d)=>L.discourse(S.sentences(source).map(S.parse),d);
test('Infer arity without a dictionary',()=>{
  const ast=S.parse('wi kupo yu bobe');
  for(const dict of [undefined,L.dictionary(),base,both,L.dictionary([{word:'kupo',gloss:'relation'}])]) {
    const r=L.translate(ast,dict);
    assert.equal(r.compact,'kupo°(wi°, yu°, bobe°)');
    assert.equal(r.formula,'∃r1:e.(kupo(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2))), ιv3:e.(∃r4:e.(bobe(r4, v3)))))');
    assert.equal(r.inferred.find(x=>x.word==='kupo').type,'e>e>e>p');
    assert.deepEqual(r.warnings,[]);
  }
  assert.deepEqual(read('kupo kupo').inferred.map(i=>i.type),['e','e>p']);
  assert.equal(read('kupo').compact,'kupo°()');
  assert.equal(read('bobe na wi kupo yu').compact,'kupo°(wi°, yu°, bobe°)');
  assert.equal(read('wi kupo '+'bobe '.repeat(45)).logic.args[1].args.length,47);
  assert.equal(base.has('kupo'),false);
  assert.deepEqual(ast,S.parse('wi kupo yu bobe'));
});
test('General mode with an empty dictionary',()=>{
  const empty=L.dictionary(),full=L.dictionary(words,{mods:both.mods,strict:true});
  for(const [,s] of examples.concat(examples.passages,examples.daily)) {
    for(const d of [empty,base,math,both]) {
      const r=story(s,d);
      assert.deepEqual(r.warnings,[],s);
      assert.equal(L.render(JSON.parse(JSON.stringify(r.logic)),true),r.compact,s);
    }
    assert.deepEqual(story(s,both).logic,story(s,full).logic,s);
  }
});
test('Select modules per word',()=>{
  const eq='na fagi sado kayo ni losa musa',neg='na wi biye ni goko';
  assert.equal(read(eq).compact,'losa°(sado°(fagi°, kayo°), musa°)');
  assert.equal(read(eq,logical).compact,'(sado°(fagi°, kayo°) = musa°)');
  assert.equal(read(eq,math).compact,'((2 + 3) = 5)');
  assert.equal(read(neg,math).compact,'goko°(⟨biye°(wi°)⟩)');
  assert.equal(read(neg,logical).compact,'¬(biye°(wi°))');
  assert.equal(read(neg,both).general,read(neg).compact);
  assert.equal(read('fagi sado kayo').type,'e');
  assert.equal(read('wi kupo sado',math).warnings.length,0);
  assert.throws(()=>make(['maht']),/Unknown module/);
});
test('Inference in quantifiers, reports and references',()=>{
  assert.equal(read('kupo tehu lupo',logical).compact,'∀x1:e.((kupo°(x1) → lupo°(x1)))');
  assert.equal(read('na wi kupo ni fohi pabi',logical).compact,'∃r1:e.((kupo(r1, wi°) ∧ pabi°(r1)))');
  assert.equal(read('bobe sewi na fami kupo',logical).compact,'sewi°(bobe°, ⟨kupo°(bobe°)⟩)');
  assert.deepEqual(story('wi kupo na lupo liyu hoti. hoti puku.',logical).referents,{hoti:'x1'});
  assert.equal(read('bobe lume 「kupo and $1」',both).inferred.length,0);
  assert.equal(read('kayo sado na wi kupo',math).compact,'(3 + kupo°(wi°))');
});
test('Preserve all arguments and diagnostics on conflict',()=>{
  const r=read('wi biye yu');
  assert.equal(r.status,'unresolved');assert.match(r.warnings[0],/can take/);
  assert.equal(r.compact,'biye(wi, yu)');
  assert.equal(read('wi 「literal」').status,'unresolved');
  assert.equal(read('hoti biye',logical).status,'unresolved');
  assert.throws(()=>read('wi kupo',L.dictionary(words,{strict:true})),/unregistered/);
  assert.throws(()=>S.parse('wi xyz'));
});
test('Normalized templates and forward references',()=>{
  const d=make(['math','logic'],[...extra].reverse().concat([
    {word:'pake',mod:'math',type:'U',expand:'  guge( $1,  $1 )  '}
  ]));
  assert.equal(d.get('pake').entry.expand,'guge($1,$1)');
  assert.equal(read('kayo pake',d).compact,'(3 × 3)');
  assert.deepEqual(read('kayo kupo',d).logic,read('kayo guge kayo',math).logic);
  assert.equal(read('kayo puku',d).compact,'((3 × 3) + 1)');
  assert.equal(read('kayo kupo',make([],extra)).compact,'kupo°(kayo°)');
  assert.equal(read('na wi biye ni lupo na yu biye',d).compact,'(biye°(wi°) ∧ ¬(biye°(yu°)))');
  assert.equal(read('na wi biye ni lupo na yu biye',make(['math'],extra)).logic.op,'some');
});
test('Higher-order placeholders and binding',()=>{
  const d=make(['logic'],[
    {word:'pake',type:'N>e>p',mod:'logic',expand:'not($1($2))'},
    {word:'kupo',type:'N>Q',mod:'logic',expand:'all($1,$2)'},
    {word:'puku',type:'p>p>p',mod:'logic',expand:'and($1,$2)'}
  ]);
  assert.equal(read('biye pake yu',d).compact,'¬(biye°(yu°))');
  assert.deepEqual(read('ye kupo biye',d).logic,read('ye tehu biye',d).logic);
  assert.deepEqual(read('na wi poda na gatu liyu hoti ni ni puku na hoti biye',d).referents,{hoti:'x1'});
});
test('Register external constants',()=>{
  const rows=extra.concat([
    {word:'pake',mod:'chem',type:'e',style:'constant',symbol:'H'},
    {word:'paki',mod:'chem',type:'e>e>e',style:'infix',symbol:'~'}
  ]);
  const d=make(['chem'],rows);
  assert.equal(read('pake kuki 「O」',d).compact,'Bond(H, Text("O"))');
  assert.equal(read('pake paki pake',d).compact,'(H ~ H)');
  assert.equal(read('pake paki pake',make(['math'],rows)).compact,'paki°(pake°, pake°)');
  assert.equal(read('kayo kupo',d).compact,'kupo°(kayo°)');
  assert.equal(read('pake kuki pake',d).logic.mod,'chem');
});
test('Reject invalid definitions and references',()=>{
  const row={word:'kupo',type:'e>e',mod:'math'};
  for(const expand of ['add($1,$2)','not($1)','eq($1,$1)','add($1)','add($1,$1,$1)','kupo($1)',
    'missing($1)','constructor($1)','process.exit()','mul($0,$1)','mul($1 $1)','$1($1)','']) {
    assert.throws(()=>make([],[{...row,expand}]),undefined,expand);
  }
  assert.throws(()=>make([],[{...row,expand:'lupo($1)'},{...row,word:'lupo',expand:'kupo($1)'}]),/Cyclic/);
  for(const x of [{symbol:'X',style:'infix'},{mod:'',expand:'$1'},{expand:'$1',op:'neg'},
    {exapnd:'$1'},{word:'na'},{type:undefined,expand:'$1'}]) assert.throws(()=>make([],[{...row,...x}]));
});
test('Explicit names resolve alias collisions',()=>{
  const d=make(['math'],[
    {word:'some',type:'e → e',mod:'math',expand:'add($1,d1())'},
    {word:'kupo',type:'e -> e',mod:'math',expand:'@some($1)'}
  ]);
  assert.equal(d.get('some').entry.type,'e>e');
  assert.equal(d.get('some').entry.expand,'add($1,d1)');
  assert.equal(read('kayo kupo',d).compact,'(3 + 1)');
});
test('Limit expansion of duplicated arguments',()=>{
  const d=make(['math'],extra);
  let input='kayo';
  for(let i=0;i<18;i++) input='na '+input+' ni kupo';
  const result=read(input,d);
  assert.equal(result.status,'unresolved');
  assert.match(result.warnings[0],/too large/);
  assert.equal(result.compact,read(input,make([],extra)).compact);
});
test('CLI empty dictionary, packs and options',()=>{
  const run=(...args)=>spawnSync(process.execPath,['cli.js',...args],{cwd:__dirname,encoding:'utf8'});
  assert.match(run('--empty','wi kupo yu bobe').stdout,/kupo°\(wi°, yu°, bobe°\)/);
  assert.match(run('--full','wi kupo').stdout,/∃r1/);
  const result=run('--dict','operators.json','--mod','logic','--mod','math','--json','kayo kupo');
  assert.equal(result.status,0,result.stderr);
  assert.equal(JSON.parse(result.stdout).compact,'(3 × 3)');
  assert.equal(run('--strict','wi kupo').status,1);
});
test('Uniform entity outputs',()=>{
  for(const word of ['lata','tame','fagi','kayo','sahu','musa','buwe','sumi','lugo','dulu','wi','bobe']) {
    const item=read(word);
    assert.equal(item.compact,word+'°');
    assert.equal(item.formula,'ιv1:e.(∃r1:e.('+word+'(r1, v1)))');
    assert.equal(item.type,'e');
    const [v,b]=item.logic.args;
    assert.equal(b.op,'some');
    assert.deepEqual(b.args[1].args,[b.args[0],v]);
  }
  const nested=read('fagi sado kayo');
  assert.equal(nested.compact,'sado°(fagi°, kayo°)');
  assert.equal(new Set(nested.formula.match(/∃r\d+/g)).size,3);
  assert.equal(read('kayo',logical).compact,'kayo°');
  assert.equal(read('kayo',math).formula,'3');
  assert.equal(read('「kayo」').formula,'Text("kayo")');
  assert.equal(read('kupo gowe').compact,'gowe°(kupo°)');
});
test('Extraction and modification refer to the target instance',()=>{
  assert.equal(read('kayo gami',logical).compact,'λx1:e.(⟨∃v1:e.(kayo(x1, v1))⟩)');
  assert.equal(read('kayo fohi pabi',logical).compact,'∃r1:e.((∃v1:e.(kayo(r1, v1)) ∧ pabi°(r1)))');
  assert.equal(read('wi goko',logical).status,'unresolved');
  assert.equal(read('na fagi sado kayo ni meba fudo kowa',logical).compact,
    '∃r1:e.((∃v1:e.(sado(r1, fagi°, kayo°, v1)) ∧ fudo°(r1, kowa°)))');
});
test('External definitions use general templates',()=>{
  assert.throws(()=>S.parse('fagi babala dulu'),SyntaxError);
  const rows=require('./linear.json'),d=make(['math'],rows);
  const raw=read('fagi pape dulu',make([],rows));
  assert.equal(raw.compact,'pape°(fagi°, dulu°)');
  const r=read('fagi pape dulu',d);
  assert.equal(r.compact,'(((2 + 1) × 3) = 9)');
  assert.deepEqual(r.logic,read('na na fagi sado tame ni guge kayo ni losa dulu',math).logic);
  assert.equal(read('na fagi sado kayo ni pape musa',d).formula,'((((2 + 3) + 1) × 3) = 5)');
  assert.equal(read('na fagi pape dulu ni goko',make(['logic','math'],rows)).compact,'¬((((2 + 1) × 3) = 9))');
  assert.equal(read('fagi pape dulu',make(['logic'],rows)).compact,raw.compact);
  assert.equal(read('fagi pape dulu',make(['math'],[{...rows[0],mod:'demo'}])).compact,'pape°(2, 9)');
});
