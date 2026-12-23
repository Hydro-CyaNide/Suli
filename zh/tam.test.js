'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),words=require('./lexicon'),frame=require('./frames');
const demo=L.unpack(require('./tam-demo.json'));
const make=(extra=[],mods=['logic','math'],strict=true)=>L.dictionary([...words,...extra],{mods,strict});
const d=make(),extra=make(demo,['logic','math','tamdemo']);
const run=(s,dict=d)=>L.translate(S.parse(s),dict,{fragment:true});
const text=(s,dict=d)=>run(s,dict).compact;
const story=s=>L.discourse(S.sentences(s).map(S.parse),d);
const group=s=>'na '+s+' ni';
const clause=group('wi biye');
test('所有词的定义、时间模板重新登记及 3 × 16 个传统时体搭配',()=>{
  const groups=['时态与时序','时间对象与实例','体与阶段','情态与证据'];
  const rows=words.filter(w=>groups.includes(w.group)||['libi','tigo','pedo','seye','goha','sugu'].includes(w.word));
  const replacements=words.map(w=>{
    const expr=d.get(w.word).template;
    return rows.includes(w)&&expr?{word:w.word,type:w.type,mod:'logic',expand:expr}:w;
  });
  const reregistered=L.dictionary(replacements,{mods:['logic','math'],strict:true});
  assert.equal(rows.length,88);
  const general=make([],[],false);
  for(const w of rows) {
    const s=frame(w);
    assert.deepEqual(run(s,reregistered).logic,run(s).logic,w.word);
    assert.equal(run(s,general).status,'general',w.word);
    assert.doesNotMatch(run(s,general).formula,/Before\(|PRE\[|IsTime|@\[|Elapsed\(/);
  }
  const aspects=words.filter(w=>w.group==='体与阶段').slice(0,16);
  for(const a of aspects) for(const t of ['febi','moti','gegu']) {
    const p=run(group(clause+' '+a.word)+' '+t);
    assert.equal(p.type,'p');
    assert.match(p.compact,/@\[/);
    assert.equal(L.render(JSON.parse(JSON.stringify(p.logic))),p.formula);
  }
});
test('单一 r 与命题定位相互独立，时长与已历时长附着同一实例',()=>{
  assert.deepEqual(run('na mufe meha ni tuya na wi taha').logic,run('na wi taha ni luhe').logic);
  assert.deepEqual(run('na saka doga na kayo daya ni ni pele na wi taha').logic,run('na kayo daya ni fabe na wi taha').logic);
  assert.equal(text('na na wi soma bobe ni bule na kayo dili ni ni meba feye saka'),
    '∃r1:e.(((soma(r1, wi°, bobe°) ∧ Elapsed(r1, S, hours(3))) ∧ feye°(r1, S)))');
  assert.equal(run('wi mamo').formula,'∃r1:e.(mamo(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))');
  assert.equal(text('fiwa pele na wi mamo'),'@[fiwa°](mamo°(wi°))');
  assert.equal(text('na wi mamo ni meba feye fiwa'),'∃r1:e.((mamo(r1, wi°) ∧ feye°(r1, fiwa°)))');
  assert.equal(text('na wi mamo ni kuga na mufe meha'),'∃r1:e.((mamo(r1, wi°) ∧ In(τ(r1), SameDay(S))))');
  assert.match(text('fiwa pele na na na wi mamo ni meba seda na musa dili ni ni bule na kayo dili'),
    /mamo\((r\d+), wi°\) ∧ seda°\(\1, hours\(5\)\)\) ∧ Elapsed\(\1, fiwa°, hours\(3\)\)/);
  assert.throws(()=>run('na na wi biye ni goko ni bule na kayo dili'),/单一/);
  assert.throws(()=>run('na fiwa pele na wi biye ni ni gami'),/单一/);
});
test('局部参照时间会恢复，发话时间固定，转述时间随层次改变',()=>{
  assert.equal(text('fiwa pele na saka losa mufe'),'@[fiwa°]((fiwa° = S))');
  assert.equal(text('na fiwa pele na saka losa mufe ni ni sala na saka losa mufe'),
    '(@[fiwa°]((fiwa° = S)) ∧ (S = S))');
  assert.equal(text('fiwa pele na na fagi dili ni tala na wi mamo'),'@[fiwa°](@[Shift(fiwa°, hours(2))](mamo°(wi°)))');
  assert.match(text('bobe sewi na belo sewi na na fami biye ni febi'),/Before\(t1, Time\(r3\)\).*biye°\(belo°\)/);
  assert.equal(text('bobe sewi na na fami biye ni moti'),'sewi°(bobe°, ⟨@[S](biye°(bobe°))⟩)');
  assert.equal(text('bobe lume 「saka losa mufe」'),'lume°(bobe°, Text("saka losa mufe"))');
  const custom=make([{word:'kupo',mod:'logic',type:'p>p',expand:'at(shift(get(time),d1),$1)'}]);
  assert.equal(text('fiwa pele na na saka losa mufe ni kupo',custom),'@[fiwa°](@[Shift(fiwa°, 1)]((Shift(fiwa°, 1) = S)))');
});
test('时间、否定、量词、模态辖域可交换位置，译树保留差别',()=>{
  assert.match(text('ye tehu na hoti tete na na hoti bimu ni febi'),/^∀x1.*∃t1/);
  assert.match(text('na ye tehu bimu ni febi'),/^∃t1.*∀x1/);
  assert.match(text('na ye sole biye ni malo'),/^∃t1.*@\[t1\]\(¬/);
  assert.match(text('na na ye tomi biye ni malo ni goko'),/^¬\(∃t1/);
  assert.match(text('na na wi biye ni migi ni febi'),/^∃t1.*◇/);
  assert.match(text('na na wi biye ni febi ni migi'),/^◇\(∃t1/);
  assert.match(text('na na wi biye ni gegu ni febi'),/Before\(t1, S\).*Before\(t1, t2\)/);
  assert.match(text('na fiwa kawo mufe ni mepo na wi mamo'),/^∀t1.*In\(t1, Interval\(fiwa°, S\)\).*→ @\[t1\]/);
  assert.match(text('na wi mamo ni sibo mawo'),/¬\(Before\(x1, S\)\).*@\[x1\]\(mawo.*¬\(Before\(t1, S\)\).*Before\(t1, x1\).*@\[t1\]\(mamo/);
  assert.match(text('na wi mamo ni laho mawo'),/¬\(Before\(S, x1\)\).*Before\(x1, t1\).*¬\(Before\(S, t1\)\)/);
});
test('过去及事实时间可及，时间自身、将来、情态、引语与全称不外泄',()=>{
  const intro='na wi poda na gatu liyu hoti ni ni';
  for(const t of ['febi','mugo','malo','luhe','moti']) {
    const r=story(intro+' '+t+'. na hoti biye ni luhe.');
    assert.deepEqual(r.referents,{hoti:'x1'});
    assert.match(r.compact,/^∃x1.*gatu°\(x1\).*biye°\(x1\)/);
  }
  for(const t of ['gegu','padu','sasi','pufi','luso','migi','goko','tafi','dofu','luma'])
    assert.throws(()=>story(intro+' '+t+'. hoti biye.'),/没有绑定者/,t);
  for(const p of ['bobe sewi na '+intro+' febi','na '+intro+' febi ni migi','na '+intro+' febi ni goko','na '+intro+' migi ni febi'])
    assert.throws(()=>story(p+'. hoti biye.'),/没有绑定者/);
  assert.deepEqual(story('na '+intro+' febi ni tufa na hoti biye').referents,{});
  assert.match(story('na '+intro+' febi ni tufa na hoti biye').compact,/^∀x1.*∃t1.*→ biye°\(x1\)/);
});
test('四种阶段的预设和断言分开，重复与接近达成也保留条件',()=>{
  for(const [word,prior,current] of [['seko',true,true],['gewo',false,false],['mage',false,true],['mese',true,false]]) {
    const n=run(clause+' '+word).logic;
    assert.equal(n.op,'presuppose');
    assert.equal(n.args[0].args[1].op,prior?'some':'not');
    assert.equal(n.args[1].args[1].op,current?'some':'not');
    assert.match(L.render(n,true),/^PRE\[@\[Prior\(S\)\].*\]\(@\[S\]/);
  }
  assert.match(text('fiwa pele na na wi biye ni mese'),/Prior\(fiwa°\).*\]\(@\[fiwa°\]\(¬/);
  assert.match(text(clause+' maya'),/OtherOccasion\(t1, S\)/);
  assert.equal(text('na na wi soma bobe ni fomu ni fimi'),'(NearRealization(FINISH(soma°(wi°, bobe°))) ∧ ¬(FINISH(soma°(wi°, bobe°))))');
  assert.notDeepEqual(run(clause+' soto').logic,run(clause+' lopo').logic);
});
test('情态依据一致时必然为可能的对偶，证据与认识作用域独立',()=>{
  for(const [box,diamond] of [['lohu','migi'],['kafu','tafi'],['lutu','sawe'],['geya','tuye']])
    assert.deepEqual(run(clause+' '+box).logic,run(group(group(clause+' goko')+' '+diamond)+' goko').logic);
  assert.equal(text('na bobe lofi ni bali na belo biye'),'◇[KnowledgeOf(bobe°)](biye°(belo°))');
  assert.equal(text(clause+' pide'),'(◇ᴰ(biye°(wi°)) ∧ ◇ᴰ(¬(biye°(wi°))))');
  assert.equal(text('bobe fuwa na na belo mamo ni tafi'),'Evidence(bobe°, ◇ᴱ(mamo°(belo°)))');
  assert.notEqual(text('na '+clause+' lutu ni goko'),text(clause+' mito'));
});
test('可选词包的七项可以独立登记，弱时序和反向包含可区分',()=>{
  for(const x of demo) assert.equal(extra.get(x.word).template,x.expand);
  assert.match(text('mawo tipa mifu',extra),/∨ .*∀t/);
  assert.match(text('mawo tipe mifu',extra),/∨ .*∀t/);
  assert.match(text('na kayo daya ni tipo mawo',extra),/Shift\(S, NegDuration\(days\(3\)\)\)/);
  assert.match(text('na wi mamo ni tipu mufe',extra),/In\(S, τ\(r1\)\)/);
  assert.equal(text('bobe kepe mawo',extra),'¬(□[bobe°](mawo°()))');
  assert.equal(text('bobe kepi mawo',extra),'□[bobe°](¬(mawo°()))');
  assert.deepEqual(run(clause+' mipi',extra).logic,run(group(clause+' fomu')+' fimi').logic);
});
