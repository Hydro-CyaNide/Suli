'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const S=require('./syntax'),L=require('./semantics'),words=require('./lexicon');
const frame=require('./frames'),examples=require('./examples').speech;
const mods=['logic','math','speech'];
const dict=L.dictionary(words,{mods,strict:true});
const loose=L.dictionary(words,{mods});
const parse=s=>S.sentences(s).map(S.parse);
const read=(s,d=dict,options={alternate:true})=>L.discourse(parse(s),d,options);
const short=n=>L.render(n,true);
const last=s=>read(s).turns.at(-1);
const exp=s=>read(s).compact;
test('问候和告别可独立成句，也可用 ne 连读',()=>{
  const r=read('Hola! Hola! Bumo. Dama. Bayo! Bayo!');
  assert.deepEqual(r.turns.map(t=>t.kind),['greet','greet','thank','welcomeReply','farewell','farewell']);
  assert.equal(exp('holanebayo'),exp('Hola! Bayo!'));
  assert.equal(S.tree(S.parse('eHola')),'Text("Hola")');
});
test('交际词逐条通过严格检查，未开启模组时保留实例',()=>{
  const rows=words.filter(w=>L.codes[w.op]?.mod==='speech'),base=L.dictionary(words);
  assert.equal(rows.length,60);
  for(const w of rows){
    const ast=S.parse(frame(w));
    const r=L.translate(ast,dict,{fragment:true});
    assert.equal(short(r.logic),r.compact,w.word);
    assert.equal(L.translate(ast,loose).compact,r.compact,w.word);
    const example=frame.exchange(w);
    if(example) {
      const ex=read(example);
      assert.deepEqual(ex.diagnostics,[],w.word);
      if(w.op!=='contentOf') assert.equal(ex.turns[1].replyTo,'u1',w.word);
    }
  }
  const off=read('biye duwo',base);
  assert.equal(off.type,'a');
  assert.match(off.formula,/ιv1:a.*duwo\(r1,/);
  assert.equal(off.turns,undefined);
  assert.equal(read('wi biye',L.dictionary(words,{mods:['logic']})).compact,'biye°(wi°)');
  assert.equal(read('biye duwo. hola.',base).type,'sequence');
});
test('交际例句在一般检查、严格检查、口语和书面转写中一致',()=>{
  assert.equal(examples.length,27);
  for(const [label,s] of examples) {
    const r=read(s),u=read(s,loose);
    assert.deepEqual(u.warnings,[],label);
    assert.deepEqual(u.turns,r.turns,label);
    assert.deepEqual(r.diagnostics,[],label);
    assert.equal(r.turns.length,parse(s).length,label);
    for(const mode of ['written','oral']) {
      const text=parse(s).map(ast=>S.spell(ast,false,mode)).join('. ');
      assert.equal(read(text).formula,r.formula,label);
    }
    assert.equal(short(JSON.parse(JSON.stringify(r.logic))),r.compact);
  }
});
test('命题在顶层断言，行为不能填入命题槽',()=>{
  const p=read('mawo');
  assert.equal(p.type,'p');
  assert.equal(p.turns[0].kind,'assert');
  assert.equal(exp('mawo dabo'),'Assert(A, B, mawo°())');
  assert.equal(exp('biye duwo'),'Command(A, B, biye°(B))');
  assert.equal(exp('na biye sise ni duwo'),'Command(A, B, ¬(biye°(B)))');
  assert.throws(()=>read('na biye duwo ni goko'),/需要 p/);
  assert.equal(read('na biye duwo ni goko',loose).status,'unresolved');
  assert.match(exp('na bobe bumi na biye duwo ni ni goko'),/^¬\(∃r1:e.*Perform/);
  assert.equal(read('biye duwo. mawo.').type,'dialogue');
});
test('报告和原文不执行内层行为，历史限于本层',()=>{
  assert.equal(exp('belo sufe na biye duwo'),'Command(A, belo°, biye°(belo°))');
  for(const s of ['bobe bumi na belo sufe na biye duwo','bobe lume 「biye duwo. 「biye suya」」']){
    const r=read(s+'. muwi.');
    assert.equal(r.turns[0].kind,'assert');
    assert.equal(r.turns[1].pending,true);
    assert.equal(r.turns[1].undertaking,undefined);
  }
  assert.match(exp('bobe lume 「biye duwo」'),/Text\("biye duwo"\)/);
  assert.match(exp('mawo pepu. bobe bumi na gume gasa lewe.'),/LocalHistory\(question\)/);
  assert.equal(read('mawo pepu. bobe bumi na lewe.').turns[0].answeredBy,undefined);
});
test('报告语境分别绑定说者、听者及发话时间',()=>{
  assert.equal(exp('bobe bumi na belo sufe na mamo goda'),'Perform°(Promise(bobe°, belo°, mamo°(bobe°)))');
  assert.equal(exp('bobe bumi na belo sufe na na fahu poda yu ni pepu'),'Perform°(Ask(bobe°, belo°, poda°(belo°, B)))');
  assert.match(exp('bobe bumi na na fami poda wi ni pepu'),/poda°\(bobe°, A\)/);
  assert.match(exp('bobe bumi na na na fami biye ni febi ni pepu'),/Before\(t1, Time\(r1\)\)/);
  assert.match(exp('na wi biye ni febi. na wi biye ni febi.'),/Time\(u1\)[\s\S]*Time\(u2\)/);
  assert.throws(()=>read('fahu biye'),/缺少转述/);
});
test('否定问肯定整个命题，否定答复再加一层否定',()=>{
  const s='na na yu biye ni goko ni pepu. ';
  assert.equal(short(last(s+'lewe.').commitment),'¬(biye°(B))');
  assert.equal(short(last(s+'gihu.').commitment),'¬(¬(biye°(B)))');
  assert.equal(short(last('mawo. gihu.').commitment),'¬(mawo°())');
  assert.equal(last(s+'dube.').commitment,undefined);
});
test('特指、双项和选择问按原次序填空，保留发问时人称',()=>{
  assert.equal(short(last('na yu poda ni pahe. belo dola.').commitment),'poda°(B, belo°)');
  assert.equal(short(last('na ye fupe biye ni pahe. bobe dola.').commitment),'(ye°(bobe°) ∧ biye°(bobe°))');
  assert.equal(short(last('puti miye. bobe situ belo.').commitment),'puti°(bobe°, belo°)');
  const s='na yu biye ni fuho na yu mamo. ';
  assert.equal(short(last(s+'guyu.').commitment),'biye°(B)');
  assert.equal(short(last(s+'foso.').commitment),'mamo°(B)');
  for(const source of [s+'lewe.','puti miye. bobe dola.','biye pahe. foso.']) assert.ok(last(source).pending);
});
test('收到、同意、拒绝、承诺和愿望分别记录',()=>{
  const [req,ack,,accept]=read('biye suya. fimo. biye suya. muwi.').turns;
  assert.equal(ack.replyTo,req.id);
  assert.equal(req.answeredBy,undefined);
  assert.equal(ack.undertaking,undefined);
  assert.equal(ack.commitment,undefined);
  assert.equal(short(accept.undertaking),'biye°(B)');
  assert.equal(last('biye duwo. lagu.').undertaking,undefined);
  assert.equal(short(last('mamo goda').undertaking),'mamo°(A)');
  assert.equal(short(last('biye meti. muwi.').undertaking),'biye°(Inclusive(A, B))');
  assert.equal(last('mawo feku').commitment,undefined);
  assert.ok(last('biye suya. lewe.').pending);
});
test('话轮定位可越过中间话轮，失配不猜，已答默认关闭',()=>{
  const r=read('mawo pepu. fimo. mifu pepu. na tame pada ni gasa lewe.');
  assert.equal(r.turns[3].replyTo,'u1');
  assert.equal(r.turns[0].answeredBy,'u4');
  assert.equal(r.turns[2].answeredBy,undefined);
  assert.equal(last('mawo pepu. lewe. gihu.').pending,true);
  assert.equal(last('mawo pepu. na fagi pada ni gasa lewe.').pending,true);
  assert.equal(last('mawo pepu. gume gasa lewe.').replyTo,'u1');
  assert.equal(last('mawo pepu. gume gasa muwi.').pending,true);
  assert.equal(read('lewe').diagnostics.length,1);
  assert.equal(read('fimo').diagnostics.length,0);
});
test('双人轮换可选，多人对话只自动匹配相向话轮',()=>{
  assert.match(read('biye suya',dict,{}).compact,/Speaker\(u1\), Addressee\(u1\)/);
  const options={participants:[['甲','乙'],['丙','甲'],['甲','乙'],['乙','甲']]};
  const r=read('biye suya. muwi. muwi. muwi.',dict,options);
  assert.ok(r.turns[1].pending&&r.turns[2].pending);
  assert.equal(r.turns[3].replyTo,'u1');
  assert.equal(short(r.turns[3].undertaking),'biye°("乙")');
  assert.throws(()=>read('mawo',dict,{participants:[['A']]}),/参与者/);
});
test('主断言可导出指称，问句、报告、旁注和请求保持局部',()=>{
  const intro='wi poda na gatu liyu hoti';
  for(const s of [intro,'na na '+intro+' ni ni dabo ni puye']){
    const r=read(s+'. na hoti biye ni pepu. gihu.');
    assert.deepEqual(r.referents,{hoti:'x1'});
    assert.equal(short(r.turns[2].commitment),'¬(biye°(x1))');
    assert.match(read(s).formula,/∃x1:e/);
  }
  for(const s of ['na '+intro+' ni ni pepu','bobe bumi na na '+intro+' ni ni dabo','na '+intro+' ni ni maha hola','na hofu tete na hofu poda na gatu liyu hoti ni ni ni suya'])
    assert.throws(()=>read(s+'. hoti biye.'),/绑定者|可及/);
  const info=read(examples.find(([l])=>l.startsWith('话题'))[1]);
  assert.match(info.compact,/Aside.*Topic.*Focus/);
  assert.equal(short(info.turns[0].commitment),'poda°(bobe°, belo°)');
});
test('交际模组可导入、复用行为和自定风格，登记时校验类型',()=>{
  const pack=L.unpack(require('./speech-demo.json'));
  const d=L.dictionary([...words,...pack],{mods,strict:true});
  assert.equal(read('pato',d).compact,'WelcomeBack(A, B)');
  assert.equal(read('biye paka',d).compact,'Polite(Request(A, B, biye°(B)))');
  assert.equal(read('mawo patu. tapi.',d).turns[1].replyTo,'u1');
  for(const expand of ['act(ask)','act(ask,$1)','act(command,$1)','manner(urgent,d1)','reply(answer)','reply(assert)','act(deny)','act(test,act(test))','history(last,last)'])
    assert.throws(()=>L.dictionary([{word:'pato',type:'e>a',mod:'speech',expand}],{mods}),undefined,expand);
});
test('命令行的语法开关、JSON 和双人解释一致',()=>{
  const cli=(...args)=>JSON.parse(execFileSync(process.execPath,['cli.js','--json','--dialogue',...args,'biye suya. muwi.'],{cwd:__dirname,encoding:'utf8'}));
  const a=cli('--syntax'),b=cli('--strict');
  assert.equal(a.turns,undefined);
  assert.deepEqual(a.ast,b.ast);
  assert.deepEqual(b.turns,read(b.source).turns);
});
