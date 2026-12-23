'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const L=require('./semantics'),S=require('./syntax'),words=require('./lexicon');
const mathPack=require('./math-demo.json'),demo=require('./template.json');
const entries=[...words,...L.unpack(mathPack),...L.unpack(demo)];
const dict=L.dictionary(entries,{mods:['logic','math','demo']});
const read=(s,d=dict)=>L.translate(S.parse(s),d);
const custom=(formula,type='e>e>p')=>L.dictionary([...words,{word:'lapu',mod:'math',formula,type}],{mods:['math']});
test('Infix definitions normalize identically',()=>{
  assert.equal(dict.get('lapu').template,'eq([#]($1,$2),$3)');
  assert.equal(dict.get('pape').template,'eq(mul(add($1,d1),d3),$2)');
  assert.equal(read('fagi lapu kayo musa').compact,'((2 # 3) = 5)');
  assert.deepEqual(read('fagi lapu kayo musa').logic,read('na fagi pupa kayo ni losa musa').logic);
  assert.equal(read('fagi pape dulu').compact,'(((2 + 1) × 3) = 9)');
  for(const row of L.unpack(mathPack)) {
    const {formula,...fields}=row;
    const expand=dict.get(row.word).template;
    const d=L.dictionary([...words,{...fields,expand}],{mods:['math']});
    const s={lapu:'fagi lapu kayo musa',pape:'fagi pape dulu',pupa:'fagi pupa kayo',
      kiki:'kayo kiki',mapa:'kayo mapa sahu'}[row.word];
    assert.deepEqual(read(s,d).logic,read(s).logic,formula);
  }
});
test('Demo preserves named and internal operators',()=>{
  assert.equal(read('fagi papi kayo musa').compact,'((2 ⊛ 3) = 5)');
  assert.equal(read('fagi lipa dulu').compact,'∃x1:e.((Valid(x1) ∧ ((2 ⊛ x1) = 9)))');
  assert.equal(read('na wi biye ni tusa na yu biye').compact,'(biye°(wi°) ∧ ¬(biye°(yu°)))');
  assert.equal(read('fagi papi kayo musa',L.dictionary(entries,{mods:['math']})).compact,'papi°(2, 3, 5)');
  assert.equal(read('fagi papi kayo musa',L.dictionary(entries,{mods:['demo']})).compact,'((fagi° ⊛ kayo°) = musa°)');
  assert.equal(L.dictionary(demo).size,demo.entries.length);
  const exported=Array.from(L.dictionary(demo).values(),v=>v.entry);
  assert.deepEqual(exported,L.unpack(demo));
});
test('Quantifier and lambda variables',()=>{
  assert.equal(read('ye papo poda').compact,'∀x1:e.((ye°(x1) → ∃x2:e.(poda°(x1, x2))))');
  assert.equal(read('kayo kiki').compact,'Σ(1, 3, λx1:e.((x1 × x1)))');
  assert.equal(read('na kayo kiki ni losa na kayo kiki').compact,
    '(Σ(1, 3, λx1:e.((x1 × x1))) = Σ(1, 3, λx2:e.((x2 × x2))))');
  assert.equal(read('ye lapu biye',custom('forall(x,X(x) → Y(x))','N>N>p')).compact,'∀x1:e.((ye°(x1) → biye°(x1)))');
});
test('Precedence, integers and argument order',()=>{
  assert.equal(read('fagi lapu kayo',custom('X+12*3=Y')).compact,'((2 + (12 × 3)) = 3)');
  assert.equal(read('fagi lapu kayo',custom('Y=-X^2^3')).compact,'(3 = −((2 ^ (2 ^ 3))))');
  assert.equal(read('fagi lapu kayo sahu musa',custom('($1+$2)⊙$3=$4','e>e>e>e>p')).compact,'(((2 + 3) ⊙ 4) = 5)');
  assert.equal(read('fagi lapu kayo',custom('X<=Y ∧ ¬(Y=0)')).compact,'((2 ≤ 3) ∧ ¬((3 = 0)))');
});
test('Syntax, scope and type errors',()=>{
  for(const s of ['X#Y=Z','X#Y','X+Y==X','X#Y=','X Y','X+','X=Y)','(X=Y','X=Y;','X=Y=1',
    'exists(x,x+1)','exists(x,forall(x,x=1))','forall(x,y=1)','x=1','@lapu(X,Y)','X#(X=Y)=X','X=system(X)'])
    assert.throws(()=>custom(s),undefined,s);
  for(const bad of [{format:'suli-mod/2'},{entries:[]},{mod:' bad'},{entries:[{word:'lapu',mod:'other'}]}])
    assert.throws(()=>L.unpack({...demo,...bad}));
  assert.throws(()=>L.dictionary([...entries,...L.unpack(mathPack)]),/Duplicate/);
});
test('CLI packages and arrays',()=>{
  const result=spawnSync(process.execPath,['cli.js','--dict','template.json','--dict','math-demo.json',
    '--dict','extra.json','--mod','demo,math','fagi lapu kayo musa\nfagi papi kayo musa'],{cwd:__dirname,encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
  assert.match(result.stdout,/\(\(2 # 3\) = 5\)/);
  assert.match(result.stdout,/\(\(2 ⊛ 3\) = 5\)/);
});
