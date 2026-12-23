'use strict';
const {test}=require('node:test'), assert=require('node:assert/strict');
const L=require('./semantics'),S=require('./syntax'),words=require('./lexicon');
const fixtures=require('./context-fixtures.json');
const packs=['meta-demo','spell-demo','template','math-demo'].flatMap(name=>L.unpack(require('./'+name+'.json')));
const mods=['logic','math','view','glyph','demo'];
const add=(word,type,expand)=>({word,mod:'view',type,expand});
const make=(extra=[],selected=mods,strict=true)=>L.dictionary([...words,...packs,...extra],{mods:selected,strict});
const d=make();
const run=(s,dict=d)=>L.translate(S.parse(s),dict,{fragment:true});
const story=(s,dict=d)=>L.discourse(S.sentences(s).map(S.parse),dict);
test('语境词可从展开式重新登记，逐项核对包含时间量化的完整式',()=>{
  assert.equal(fixtures.length,23);
  const old=new Set(fixtures.map(x=>x.word));
  const canonical=words.map(w=>{
    if(!old.has(w.word)) return w;
    const {type,op,word}=w;
    const args=L.signature(type).slice(1).map((_,i)=>'$'+(i+1));
    const expand=L.codes[op].expand||op+(args.length?'('+args.join(',')+')':'');
    return {word,type,expand,mod:L.codes[op].mod};
  });
  const dict=L.dictionary(canonical,{mods:['logic','math'],strict:true});
  for(const {source,formula,word} of fixtures) {
    assert.equal(run(source,dict).formula,formula,word);
    assert.deepEqual(run(source,dict).logic,run(source).logic,word);
    assert.throws(()=>run(word,dict),undefined,word);
  }
  assert.equal(d.get('tete').template,d.get('sefi').template);
  assert.equal(d.get('tete').template,'with($1,$3,$2)');
  assert.deepEqual(run('na mifu gami ni tomi pabi',dict).logic,run('na mifu gami ni tomi pabi').logic);
});
test('自定义语境可独立启用，关闭与失败时保留一般语义及隐藏实例',()=>{
  const sentence='bobe sopo na siso biye';
  const on=make([],['view'],false), off=make([],[],false);
  assert.equal(run(sentence,on).compact,'biye°(bobe°)');
  assert.equal(run('bobe papu na siso biye',on).compact,'luda°(bobe°, ⟨biye°(bobe°)⟩)');
  assert.deepEqual(story('bobe papu na siso poda na gatu liyu hoti.').referents,{});
  assert.equal(run(sentence,off).compact,'sopo°(bobe°, ⟨biye°(siso°)⟩)');
  assert.equal(run(sentence,off).formula.match(/∃r/g).length,4);
  assert.throws(()=>run('siso biye'),/未绑定语境项 view/);
  assert.throws(()=>run('bobe sopo na pepa biye'),/更外/);
  const result=run('siso biye',on);
  assert.equal(result.status,'unresolved');
  assert.equal(result.compact,result.general);
  assert.match(result.warnings[0],/view/);
});
test('同名遮蔽、外层恢复、原文隔离和转述互操作',()=>{
  assert.equal(run('bobe sopo na belo sopo na siso poda pepa').compact,'poda°(belo°, bobe°)');
  assert.equal(run('bobe sopo na na belo sopo na siso biye ni ni sala na siso huho').compact,
    '(biye°(belo°) ∧ huho°(bobe°))');
  assert.equal(run('bobe sewi na belo sopo na fami poda siso').compact,
    'sewi°(bobe°, ⟨poda°(bobe°, belo°)⟩)');
  assert.equal(run('bobe sopo na belo sewi na fami poda siso').compact,
    'sewi°(belo°, ⟨poda°(belo°, bobe°)⟩)');
  assert.equal(run('bobe sopo na belo lume 「siso biye」').compact,'lume°(belo°, Text("siso biye"))');
  assert.throws(()=>story('bobe sopo na siso biye. siso biye.'),/view/);
});
test('同时绑定先计算右项，outer 只撤出目标层，并保留其他语境',()=>{
  const dict=make([add('kupo','e>e>e','with(a,$1,b,$2,with(a,get(b),b,get(a),with(z,get(a),outer(a,pair(get(z),get(a))))))')]);
  assert.equal(run('fagi kupo kayo',dict).compact,'pair(3, 2)');
});
test('量化视角、动态名称与复合实例的局部环境',()=>{
  assert.deepEqual(run('ye kupu na siso biye').logic,run('ye tehu biye').logic);
  assert.equal(run('hoti supa na hoti biye').compact,'∃x1:e.(biye°(x1))');
  assert.equal(run('hoti supa na hofu supa na hoti poda hofu').compact,'∃x1:e.(∃x2:e.(poda°(x1, x2)))');
  assert.throws(()=>run('wi supa na wi biye'),/绑定代词/);
  assert.equal(run('belo sopo na na bobe sopo na na ye tehu ni poda siso ni ni meba fudo siso').compact,
    '∀x1:e.((ye°(x1) → ∃r4:e.((poda(r4, x1, bobe°) ∧ fudo°(r4, belo°)))))');
  const dict=make([add('kupo','N>p>p','modify($2,$1)'),add('pake','N>p>p','@kupo($1,$2)')]);
  assert.deepEqual(run('dayo pake wi',dict).logic,run('wi fohi dayo').logic);
});
test('scope 可读外部且在内部顺序传递，关闭后只保留已有的回指',()=>{
  const intro='na wi poda na gatu liyu hoti ni ni';
  assert.deepEqual(story(intro+' pate').referents,{});
  assert.throws(()=>story(intro+' pate. hoti biye.'),/没有绑定者/);
  assert.deepEqual(story('wi poda na gatu liyu hoti. na na hoti poda na foyo liyu hofu ni ni sala na hofu biye ni ni pate. hoti huho.').referents,{hoti:'x1'});
  assert.deepEqual(story(intro+' tufa na hoti biye').referents,{});
  assert.throws(()=>run('na '+intro+' pate ni tufa na hoti biye'),/没有绑定者/);
  const donkey=require('./examples')[41][1];
  assert.deepEqual(run('na '+S.spell(S.parse(donkey),false)+' ni pate').logic,run(donkey).logic);
});
test('拼写保留数码、原文、转义和数制，拒绝把任意逻辑树当作文本',()=>{
  const dict=make([{word:'kupo',mod:'view',type:'e>e',formula:'spell(base2,"00",X)'},
    add('pake','e>e','spell(text,"(\\"", $1, "\\")")')]);
  assert.deepEqual(run('teta pipa fagi').logic,{op:'numeral',value:'A2',radix:16});
  assert.equal(run('「Na」 laka 「Cl」').compact,'Text("Na-Cl")');
  assert.equal(run('「a」 pake',dict).logic.value,'("a")');
  assert.equal(run('tame kupo',dict).compact,'base2(001)');
  assert.throws(()=>run('fagi kupo',dict),/进制/);
  assert.throws(()=>run('wi laka 「-」'),/拼写/);
  assert.throws(()=>run('teta lali fagi'),/数字串/);
  assert.equal(run('na tame bepa fagi ni laka 「kg」').compact,'Text("1.2-kg")');
  const exported=JSON.parse(JSON.stringify(Array.from(dict.values(),v=>v.entry)));
  const copy=L.dictionary(exported,{mods,strict:true});
  for(const s of ['「a」 pake','teta pipa fagi','tame kupo','ye kupu na siso biye'])
    assert.deepEqual(run(s,copy),run(s,dict));
});
test('登记时检查名称、参数、签名、常量与依赖，限制重复展开',()=>{
  for(const expr of ['get()','get(a,b)','get(d1(d2))','with(a,$1)','with(a,$1,a,$1,$1)',
    'with(a,truth,$1)','with(a,$1,add)','outer(a)','scope($1)','spell(base1,"1")','spell(base2,"2")',
    'spell(text,truth)','spell(text)','spell(base10,"1.2.3")','with(a,$1,@kupo($1))','get($2)'])
    assert.throws(()=>make([add('kupo','e>e',expr)]),undefined,expr);
  const dict=make([add('kupo','e>e','with(t,$1,pair(get(t),get(t)))')]);
  let huge='tame';
  for(let i=0;i<22;i++) huge='na '+huge+' kupo ni';
  assert.throws(()=>run(huge.slice(3,-3),dict),/过大/);
});
