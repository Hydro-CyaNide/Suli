'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {spawnSync} = require('node:child_process');
const S = require('./syntax');
const L = require('./semantics');
const fullDictionary=entries=>L.dictionary(entries,{mods:['logic','math'],strict:true});
const words = require('./lexicon');
const examples = require('./examples');
const dict = fullDictionary(words);
const result = (s,d=dict,fragment=false)=>L.translate(S.parse(s),d,{fragment});
const formula = s=>result(s).formula;

test('每个基础词至少放入一个闭句，并检查每个变量的辖域',()=>{
  const frameFor=require('./frames');
  function check(n,scope=[]) {
    if (n.op==='variable') assert.ok(scope.includes(n.value),n.value);
    if (['lambda','all','some','one','iota','set'].includes(n.op)) {
      const [v,body]=n.args;
      assert.equal(v.op,'variable');
      assert.ok(!scope.includes(v.value));
      check(body,[...scope,v.value]);
    } else for (const arg of n.args??[]) check(arg,scope);
  }
  for (const {word,type,op} of words) {
    const frame = frameFor({word,type,op});
    const item = op==='previous'?L.discourse(frame,dict):result(frame,dict,true);
    const r = item.type==='e'?result('na '+S.spell(S.parse(frame))+' ni losa bobe'):item.type==='U'?result('na na '+S.spell(S.parse(frame))+' ni mobe tame ni losa tame'):item;
    assert.equal(r.type,type.endsWith('a')?'a':'p',word);
    check(r.logic);
  }
  for (const [,source] of examples) check(result(source).logic);
  for (const [,source] of examples.passages) check(discourse(source).logic);
});

test('每个允许的词形都可从连续语流的音段转写恢复',()=>{
  const cv=[...'ptkmnslbdgwyfh'].flatMap(c=>[...'aeiou'].map(v=>c+v)).filter(x=>!['yi','wu'].includes(x));
  const list=[...S.short,...cv.filter(x=>!('wyn'.includes(x[0]))).flatMap(a=>cv.filter(b=>b[0]!=='n').map(b=>a+b))];
  assert.equal(list.length,3473);
  assert.deepEqual(S.tokenize(list.join('').toUpperCase()).map(t=>t.text),list);
  assert.equal(S.tree(S.parse('WIPODAYU。')),'(poda wi yu)');
  assert.deepEqual(S.tokenize(words.map(w=>w.word).join('')).map(t=>t.text),words.map(w=>w.word));
});

test('错误音形、空组、多余闭组、内部标点都失败',()=>{
  for (const x of ['', 'na', 'ni', 'na ni', 'wi ni', 'wi na', 'wi. yu',
    'wi..', 'mi', 'sewu', 'ktra', 'mi li', 'wi?', 'wi é', 'n', 'na '.repeat(129)+'ye'])
    assert.throws(()=>S.parse(x),SyntaxError,x);
});
test('未登录词先有句法，追加类型后即可使用',()=>{
  const ast = S.parse('wi kupo yu');
  assert.equal(S.tree(ast),'(kupo wi yu)');
  assert.throws(()=>L.translate(ast,dict),/未登录实词 kupo/);
  const d = fullDictionary([...words,{word:'kupo', type:'R'}]);
  assert.equal(L.translate(ast,d).formula,'∃r1:e.(kupo(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))');
  assert.equal(L.translate(ast,fullDictionary([{word:'wi',type:'e'}, {word:'kupo',type:'e>e>p'}, {word:'yu',type:'e'}])).compact,'kupo°(wi°, yu°)');
});
test('语义不按词形硬编码，开关可换词形',()=>{
  const d = fullDictionary([...words,{word:'kupo',type:'N>Q',op:'all'}]);
  assert.equal(result('ye kupo biye',d).formula,formula('ye tehu biye'));
  const ordinary = fullDictionary([{word:'ye',type:'N'},{word:'tehu',type:'N>N>p'},{word:'biye',type:'N'}]);
  assert.match(result('ye tehu biye',ordinary).formula,/^∃r1:e.\(tehu\(r1, λ/);
});
test('所有例句可解析，完整标记、连续拼写、尾部省略三者可往返',()=>{
  for (const [,s] of examples) {
    const tree = S.parse(s), full = S.spell(tree);
    const r = result(s);
    assert.equal(r.type,'p');
    assert.equal(L.render(JSON.parse(JSON.stringify(r.logic))),r.formula);
    assert.equal(L.render(JSON.parse(JSON.stringify(r.logic)),true),r.compact);
    assert.doesNotMatch(r.formula,/t0|undefined/);
    const joined=S.tokenize(full).map(t=>t.text).join('');
    for (const alt of [full,joined,full.replace(/( ni)+$/,''),S.spell(tree,false,'oral')]) {
      assert.equal(S.tree(S.parse(alt)),S.tree(tree));
      assert.deepEqual(result(alt).logic,r.logic);assert.equal(result(alt).formula,r.formula);
    }
  }
});
test('句法往返，包括复合中心项和冗余括组',()=>{
  assert.equal(S.tree(S.parse('na na wi ni ni na poda ni na yu')),'(poda wi yu)');
  const atoms = ['bobe','na wi poda ni','na ye tehu ni','na na buku tomi ni biye ni'];
  for(const a of atoms) for(const b of atoms) for(const c of atoms) {
    const s = S.parse([a,b,c].join(' '));
    assert.equal(S.tree(S.parse(S.spell(s))),S.tree(s));
  }
});
test('类型、配价和词典校验',()=>{
  assert.throws(()=>result('wi poda'),/实际为 N/);
  assert.throws(()=>result('wi biye yu'),/还能接 1 项/);
  assert.throws(()=>result('wi goko'),/需要 p/);
  assert.throws(()=>result('na ye tehu ni soma'),/补齐/);
  assert.throws(()=>result('wi poda hoti'),/没有绑定者/);
  assert.throws(()=>result('ye tehu na wi tete na wi biye'),/绑定代词/);
  for (const entry of [{word:'na'}, {word:'ni'}, {word:'ye'}, {word:'poto '},
    {word:'kupo',type:'e>'},{word:'kupo',op:'unknown'},{word:'kupo',op:'not'}])
    assert.throws(()=>fullDictionary([...words,{type:'e', ...entry}]));
});
test('普通命题、零元谓词、定指与部分应用',()=>{
  assert.equal(formula('mifu'),'∃r1:e.(mifu(r1))');
  assert.equal(formula('wi dati bobe yu'),'∃r1:e.(dati(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))), ιv3:e.(∃r4:e.(yu(r4, v3)))))');
  assert.equal(result('wi soma na buku gaya').compact,'soma°(wi°, ιx1:e.(buku°(x1)))');
  assert.equal(formula('gatu tomi na wi poda'),formula('wi poda na gatu tomi'));
  assert.equal(result('wi soma',dict,true).formula,'λx1:e.(⟨∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), x1))⟩)');
  assert.equal(formula('na wi gowe ni losa bobe'),'(ιv1:e.(∃r1:e.(gowe(r1, ιv2:e.(∃r2:e.(wi(r2, v2))), v1))) = ιv3:e.(∃r3:e.(bobe(r3, v3))))');
});
test('量词顺序、换位与显式绑定',()=>{
  const [a,b,c] = examples.map(x=>x[1]);
  assert.equal(result(a).compact,'∀x1:e.((ye°(x1) → ∃x2:e.((buku°(x2) ∧ soma°(x1, x2)))))');
  assert.equal(result(b).compact,'∃x1:e.((buku°(x1) ∧ ∀x2:e.((ye°(x2) → soma°(x2, x1)))))');
  assert.deepEqual(result(c),result(b));
  assert.match(formula('na ye tehu ni dati na buku tomi ni na bala fako'),/∀x1.*∃x2.*∃!x3.*dati\(r4, x1, x2, x3\)/);
  assert.equal(result('ye tehu na hoti tete na hoti puti hoti').compact,'∀x1:e.((ye°(x1) → puti°(x1, x1)))');
  assert.match(result('ye tehu na hoti tete na na gatu tomi na hoti tete na hoti biye ni ni ni sala na hoti lafi').compact,/biye°\(x2\).*lafi°\(x1\)/);
});
test('否定、时态、命题补语与时间回指',()=>{
  assert.equal(formula('na na wi poda yu ni febi ni goko'),'¬(∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))))))');
  assert.equal(formula('na na wi poda yu ni goko ni febi'),'∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](¬(∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))))))');
  assert.equal(formula('wi luda na yu biye'),'∃r1:e.(luda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(yu(r4, v2)))))⟩))');
  assert.equal(result('fiwa pele na na yu biye ni moti').compact,'@[fiwa°](@[S](biye°(yu°)))');
  assert.equal(result('fiwa pele na na yu biye ni gegu').compact,'@[fiwa°](∃t1:e.(((IsTime(t1) ∧ Before(fiwa°, t1)) ∧ @[t1](biye°(yu°)))))');
  assert.equal(result('fiwa mowa mufe').compact,'mowa°(fiwa°, S)');
});
test('苹果、切割、关系修饰自身都能实例化，无递归增殖',()=>{
  assert.equal(formula('bobe mela'),'∃r1:e.(mela(r1, ιv1:e.(∃r2:e.(bobe(r2, v1)))))');
  assert.equal(formula('mela tomi pame'),'∃x1:e.((∃r1:e.(mela(r1, x1)) ∧ ∃r2:e.(pame(r2, x1))))');
  assert.equal(formula('na bobe mela ni fohi pabi'),'∃r1:e.((mela(r1, ιv1:e.(∃r2:e.(bobe(r2, v1)))) ∧ ∃r3:e.(pabi(r3, r1))))');
  assert.equal(formula('na bobe fubu belo ni fohi pabi'),'∃r1:e.((fubu(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), ιv2:e.(∃r3:e.(belo(r3, v2)))) ∧ ∃r4:e.(pabi(r4, r1))))');
  assert.equal(formula('wi losa yu'),'(ιv1:e.(∃r1:e.(wi(r1, v1))) = ιv2:e.(∃r2:e.(yu(r2, v2))))');
});
test('两种附加方式同义，同一实例可以接新关系和重复关系',()=>{
  assert.equal(formula('na wi koti bobe ni meba fudo kowa'),formula('na wi koti bobe ni fohi na kowa na fudo tife'));
  const d=fullDictionary([...words,{word:'kupo',type:'R'}]);
  assert.equal(result('na na wi koti bobe ni meba kupo bobe ni meba kupo belo',d).compact,
    '∃r1:e.(((koti(r1, wi°, bobe°) ∧ kupo°(r1, bobe°)) ∧ kupo°(r1, belo°)))');
  assert.match(result('na na ye tehu ni soma na buku tomi ni ni meba fudo kowa').compact,
    /^∀x1.*∃x2.*∃r3.*soma\(r3, x1, x2\).*fudo°\(r3, kowa°\)/);
});
test('否定实例的存在与限定实例的属性结果不同',()=>{
  assert.equal(result('na na wi koti bobe ni fohi pabi ni goko').compact,'¬(∃r1:e.((koti(r1, wi°, bobe°) ∧ pabi°(r1))))');
  assert.equal(result('na wi koti bobe ni fohi na pabi sise').compact,'∃r1:e.((koti(r1, wi°, bobe°) ∧ ¬(pabi°(r1))))');
});
test('模态包住内部的存在量词，信念的内容保留局部作用域',()=>{
  assert.equal(formula('na wi lufu bobe ni migi'),'◇[Generic](∃r1:e.(lufu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))))))');
  assert.equal(result('na na wi lufu bobe ni goko ni migi').compact,'◇(¬(lufu°(wi°, bobe°)))');
  assert.equal(result('na na wi lufu bobe ni migi ni goko').compact,'¬(◇(lufu°(wi°, bobe°)))');
  assert.equal(result('wi luda na na yu biye ni migi').compact,'luda°(wi°, ⟨◇(biye°(yu°))⟩)');
  assert.equal(result('na wi lufu bobe ni lohu').compact,'□(lufu°(wi°, bobe°))');
});
test('提取实例自由计数、指称和连接，不能越过命题边界',()=>{
  assert.equal(result('na na wi koti bobe ni gami ni fako pabi').compact,'∃!x1:e.((koti(x1, wi°, bobe°) ∧ pabi°(x1)))');
  assert.equal(result('na na na wi koti bobe ni gami ni gaya ni fudo kowa').compact,'fudo°(ιx1:e.(koti(x1, wi°, bobe°)), kowa°)');
  assert.equal(result(examples[40][1]).compact,'∃x1:e.((koti(x1, wi°, bobe°) ∧ ∃x2:e.((haya(x2, yu°) ∧ sago°(x1, x2)))))');
  for(const s of ['na mifu goko ni fohi pabi','na mifu migi ni meba fudo kowa','na mifu sala mawo ni gami','na ye tehu biye ni gami','na wi losa yu ni gami'])
    assert.throws(()=>result(s,dict,true),/单一/);
});
test('命令行的纯句法模式无需加载词典或语义模块',()=>{
  const child = spawnSync(process.execPath,['-e',
    "process.argv=['node','cli.js','--syntax','--json','wi kupo yu'];require('./cli');if (require.cache[require.resolve('./lexicon')]||require.cache[require.resolve('./semantics')]) process.exitCode=9"],
    {cwd:__dirname,encoding:'utf8'});
  assert.equal(child.status,0,child.stderr);
  assert.equal(JSON.parse(child.stdout).tree,'(kupo wi yu)');
});
function discourse(s){return L.discourse(S.sentences(s).map(S.parse),dict);}
const short=s=>result(s).compact;
const sample=i=>examples[i][1];
test('动态强读、条件句等价，弱读按每个农夫选择存在见证',()=>{
  const strong=result(sample(41)),weak=result(sample(42));
  assert.deepEqual(strong.logic,result(sample(43)).logic);
  assert.equal(strong.compact,'∀x1:e.(∀x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) → fibo°(x1, x2))))');
  assert.equal(weak.compact,'∀x1:e.((∃x2:e.((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2)))) → ∃x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) ∧ fibo°(x1, x2)))))');
  assert.deepEqual(strong.referents,{});
  assert.deepEqual(weak.referents,{});
  const located=short('na '+S.spell(S.parse(sample(42)))+' ni meba fudo kowa');
  assert.match(located,/fibo\((r\d+), x1, x2\) ∧ fudo°\(\1, kowa°\)/);
});
test('有限模型反例：一人有两头驴只喂一头，弱读为真而强读为假',()=>{
  // Test oracle for this small first-order fragment only.
  const domain=['farmer','grey','white','state'];
  function evaluate(n,env={},owned=['grey','white'],fed=['grey']) {
    const [a,b]=n.args||[];
    const run=(x,local=env)=>evaluate(x,local,owned,fed);
    if(n.op==='variable') return env[n.value];
    if(n.op==='all'||n.op==='some')
      return domain[n.op==='all'?'every':'some'](item=>run(b,{...env,[a.value]:item}));
    if(n.op==='and') return run(a)&&run(b);
    if(n.op==='if') return !run(a)||run(b);
    assert.equal(n.op,'call');
    const [r,x,y]=n.args.map(t=>run(t));
    const table={fama:x==='farmer',dagi:['grey','white'].includes(x),
      dofi:x==='farmer'&&owned.includes(y),fibo:x==='farmer'&&fed.includes(y)};
    return r==='state'&&table[n.symbol];
  }
  for(const [i,expected] of [[41,false],[42,true],[43,false]]) {
    const tree=result(sample(i)).logic;
    assert.equal(evaluate(tree),expected);
    assert.equal(evaluate(tree,{},[],[]),true);
    assert.equal(evaluate(tree,{},['white'],['grey']),false);
    assert.equal(evaluate(tree,{},['grey','white'],['grey','white']),true);
  }
});
test('跨句、新先行词、合取和作用域边界',()=>{
  const a=discourse(examples.passages[0][1]);
  assert.deepEqual(a.referents,{hoti:'x1',hofu:'x2'});
  assert.equal(a.compact,'∃x1:e.(∃x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) ∧ fibo°(x1, x2))))');
  assert.deepEqual(discourse('wi poda na gatu liyu hoti。hoti biye。'),result(sample(44)));
  assert.deepEqual(discourse(examples.passages[1][1]).referents,{hoti:'x1'});
  assert.match(discourse(examples.passages[2][1]).compact,/koti\(x1.*fubu°\(x1.*fudo°\(x1/);
  assert.throws(()=>discourse('hoti biye. wi poda na gatu liyu hoti'),/没有绑定者/);
  assert.throws(()=>discourse('wi poda na gatu liyu hoti. wi poda na foyo liyu hoti'),/已在当前/);
  assert.throws(()=>result('wi poda na gatu liyu bobe'),/命名代词/);
  assert.throws(()=>discourse('wi poda na gatu tomi. hoti biye'),/没有绑定者/);
  assert.equal(discourse('gatu liyu hoti na hofu tete na na wi poda hofu ni febi. hoti biye.').compact,
    '∃x1:e.(((gatu°(x1) ∧ ∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](poda°(wi°, x1))))) ∧ biye°(x1)))');
  assert.throws(()=>discourse('gatu. mifu'),/每个句子/);
  assert.throws(()=>discourse(''),/没有句子/);
});
test('否定、析取、量词、条件与嵌入均不泄漏局部见证',()=>{
  const clause='na wi poda na gatu liyu hoti ni ni';
  for (const s of [clause+' goko',clause+' migi',clause+' gegu',clause+' pufi',clause+' dofu',
    clause+' boma mawo',clause+' mipe mifu',clause+' tufa na hoti biye',
    'mifu tufa '+clause,'wi luda '+clause,'ye tehu na hoti tete na hoti biye',
    'na ye tehu ni poda na gatu liyu hoti','na ye sole ni poda na gatu liyu hoti',
    'na ye leye fagi ni poda na gatu liyu hoti']) {
    assert.deepEqual(result(s).referents,{},s);
    assert.throws(()=>discourse(s+'. hoti huho'),/没有绑定者/,s);
  }
  assert.throws(()=>result(clause+' boma na hoti biye'),/没有绑定者/);
  assert.throws(()=>discourse(sample(41)+'. hofu biye'),/没有绑定者/);
});
test('作用域、计数、时体情态和事件单位',()=>{
  assert.equal(short(sample(49)),'(card({x1 | (fuge°(x1) ∧ ∃x2:e.((buku°(x2) ∧ soma°(x1, x2))))}) ≥ 3)');
  assert.equal(short(sample(59)),'∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](PROG(soma°(wi°, bobe°)))))');
  assert.equal(short(sample(61)),'@[fiwa°](PERF(soma°(wi°, bobe°)))');
  assert.equal(short(sample(68)),'¬(□ᴰ(haye°(wi°, kowa°)))');
  assert.equal(short(sample(69)),'□ᴰ(¬(haye°(wi°, kowa°)))');
  assert.equal(short(sample(70)),'REPORT(◇ᴱ(PROG(mamo°(yu°))))');
  assert.equal(short(sample(73)),'∃r1:e.((mamo(r1, wi°) ∧ seda°(r1, hours(3))))');
  assert.equal(short(sample(75)),'(card({x1 | (koti(x1, wi°, bobe°) ∧ pabi°(x1))}) = 3)');
  assert.throws(()=>result('na mifu dofu ni fohi pabi'),/单一/);
});
test('十进制构词不舍入，算术只翻译，无隐式优先级',()=>{
  assert.equal(short(sample(82)),'(3.05 = (305 / 100))');
  assert.equal(short(sample(85)),'(((2 + 3) × 4) = 20)');
  assert.equal(short(sample(86)),'((2 + (3 × 4)) = 14)');
  assert.equal(result('lata bepa na lata lali lata',dict,true).formula,'0.00');
  assert.equal(result('dulu'+ ' lali na dulu'.repeat(30),dict,true).formula,'9'.repeat(31));
  assert.throws(()=>result('wi lali kayo',dict,true),/数字串/);
  assert.throws(()=>result('na tame bepa kayo ni bepa fagi',dict,true),/数字串/);
  assert.throws(()=>result('tame sado kayo guge fagi',dict,true),/sado 的第 2 项需要 e，实际为 e>e>e/);
});
test('集合、函数、变量遮蔽、极限和积分',()=>{
  assert.equal(short(sample(90)),'∀x1:e.(((x1 ∈ ℝ) → ((x1 ^ 2) ≥ 0)))');
  assert.equal(short(sample(93)),'(2 ∈ {x1 | even(x1)})');
  assert.equal(short(sample(95)),'((3 ^ 2) = 9)');
  assert.equal(short(sample(97)),'(Σ(1, 3, λx1:e.((x1 ^ 2))) = 14)');
  assert.equal(short(sample(100)),'(∫(0, 1, λx1:e.(x1)) = (1 / 2))');
  assert.equal(short(sample(101)),'(lim(λx1:e.((sin(x1) / x1)), 0) = 1)');
  assert.equal(short('na sefo bohu ni tehu na hoti tete na na na hoti sefi na hoti sado tame ni ni mobe hoti ni paso hoti'),
    '∀x1:e.(((x1 ∈ ℝ) → ((x1 + 1) > x1)))');
  assert.throws(()=>result('wi sefi kayo',dict,true),/绑定代词/);
});
test('CLI 语篇按句划分并保留可及标记，默认逐行独立',()=>{
  const proc=(...args)=>spawnSync(process.execPath,['cli.js','--json','--mod','logic,math','--strict',...args],
    {cwd:__dirname,input:examples.passages[0][1].replace('. ','.\n'),encoding:'utf8'});
  const merged=proc('--discourse');
  assert.equal(merged.status,0,merged.stderr);
  assert.deepEqual(JSON.parse(merged.stdout).referents,{hoti:'x1',hofu:'x2'});
  const separate=proc();
  assert.equal(separate.status,1);
  assert.match(separate.stdout,/没有绑定者/);
});
