'use strict';
// The compiler and lexicon drive every derived artifact. No network or npm.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const S=require('./syntax'), L=require('./semantics'), words=require('./lexicon');
const frame=require('./frames'), examples=require('./examples'), native=require('./spec/native.json');
const check=process.argv.includes('--check');
const at=file=>path.join(__dirname,file);
const read=file=>fs.readFileSync(at(file),'utf8').replace(/\r\n/g,'\n');
const pretty=x=>JSON.stringify(x,null,2);
const lines=rows=>rows.map(r=>JSON.stringify(r)).join('\n');
const produced=[];
function emit(file,s){
  const data=s.trimEnd()+'\n';
  if(check) assert.ok(fs.existsSync(at(file))&&read(file)===data,'过期或缺失 '+file);
  else fs.writeFileSync(at(file),data);
  produced.push(file);
}
if(!check) fs.mkdirSync(at('data'),{recursive:true});
const use=['logic','math','speech'];
const dictionaries=new Map();
for(let mask=0;mask<8;mask++){
  const mods=use.filter((_,i)=>mask&(1<<i));
  const d=L.dictionary(words,{mods,strict:true});
  const loose=L.dictionary(words,{mods});
  assert.equal(d.size,words.length);
  dictionaries.set(mods.join(','),{d,loose});
}
const main=dictionaries.get('logic,math,speech').d;
const specials=words.filter(w=>w.op!=='-'||w.expand);
const plain=words.filter(w=>w.op==='-'&&!w.expand);
assert.deepEqual(JSON.parse(JSON.stringify(words)),words);
const by=(list,fn)=>Map.groupBy(list,fn);
const block=(lang,s)=>'~~~'+lang+'\n'+s.trimEnd()+'\n~~~';
const ordered=(a,b)=>a<b?-1:a>b?1:0;
const sections=fs.readdirSync(at('spec')).filter(f=>/^\d+-.+\.md$/.test(f)).sort();
const body=sections.map(f=>read('spec/'+f).trim());
const allExamples=examples.concat(examples.passages,examples.speech,examples.daily,examples.blocks);
const counts='内置实词 '+words.length+'，普通 '+plain.length+'，特殊 '+specials.length+'，解释码 '+Object.keys(L.codes).length+'，例句与语篇 '+allExamples.length+'。';
body[0]=body[0].replace('## 1　音系与词形',counts+' 可选词包不计入内置词表。\n\n## 1　音系与词形');

// Use the parser's own renderer for symbolic operators. Other primitives
// must have an explicit equation in spec/native.json.
const nativeSeen=new Set();
const rules=Object.entries(L.codes).map(([id,r])=>{
  const flat=L.signature(r.type);
  const owners=words.filter(w=>w.op===id).map(w=>w.word);
  const enabledBy=shared(id,r.mod);
  const common={id,type:r.type,flat,mod:r.mod,enabledBy,owners};
  if(r.expand) return {...common,kind:'expand',definition:r.expand};
  if(Object.hasOwn(native,id)){
    nativeSeen.add(id);
    return {...common,kind:'native',definition:native[id]};
  }
  const args=flat.slice(0,-1).map((_,i)=>({op:'name',value:'XYZ'[i]||'$'+(i+1)}));
  return {...common,kind:'notation',definition:L.render({op:'notation',code:id,args},false)};
});
function shared(id,mod) {return ['var','bind','eq'].includes(id)&&mod==='logic'?['logic','math']:[mod];}
assert.equal(nativeSeen.size,Object.keys(native).length);
for(const w of specials) if(!w.expand) assert.deepEqual(L.signature(w.type),L.signature(L.codes[w.op].type),w.word);
const ruleMap=new Map(rules.map(r=>[r.id,r]));
// Display notation only. The parser never reads these abbreviations.
const abbreviations={
  all:'∀',some:'∃',none:'¬∃',one:'∃!',the:'ι',weakAll:'weakEvery',universe:'x = x',
  exact:'card(…) = n',atLeast:'card(…) ≥ n',atMost:'card(…) ≤ n',more:'card(…) > n',fewer:'card(…) < n',most:'card(A∩B) > card(A∖B)',
  eq:'=',and:'∧',or:'∨',not:'¬',if:'→',iff:'↔',unless:'¬Y → X',
  complement:'¬A(x)',intersect:'A(x) ∧ B(x)',intersectMany:'P₁(x) ∧ … ∧ Pₙ(x)  (n ≥ 2)',unionProp:'A(x) ∨ B(x)',diffProp:'A(x) ∧ ¬B(x)',
  flip:'R(y,x)',restrictRel:'A(x) ∧ Q(R(x))',relAnd:'R(x,y) ∧ T(x,y)',relThen:'∃z (R(x,z) ∧ T(z,y))',self:'R(x,x)',
  modify:'D(r) ∧ B(r)',relate:'D(r) ∧ H(r,z)',expose:'λr.D(r)',mark:'intro',bind:'with',var:'ref',previous:'prev',
  possible:'◇',necessary:'□',mayOn:'◇[X]',mustOn:'□[X]',epistemic:'◇ᴱ',certain:'□ᴱ',permit:'◇ᴰ',oblige:'□ᴰ',
  forbid:'□ᴰ¬',optional:'◇ᴰP ∧ ◇ᴰ¬P',circumstantial:'◇ᶜ',unavoidable:'□ᶜ',
  at:'@[t]',now:'@[S]',origin:'S',refTime:'T',past:'∃t < T',future:'∃t > T',alwaysPast:'∀t < T',alwaysFuture:'∀t > T',
  during:'∃t ∈ I',throughout:'∀t ∈ I',inInterval:'In(τ(r), I)',elapsed:'Elapsed(r,T,d)',
  ofTime:'Time',ofPlace:'Place',ofSpeaker:'Speaker',ofAddressee:'Addressee',sameDay:'SameDay',
  setOf:'{x | A(x)}',members:'x ∈ X',sizeOf:'card({x | A(x)})',
  abstract:'λ',apply:'f(x)',compose:'f ∘ g',derivative:'λx.D_at(f,x)',
  concat:'拼接(X,Y)',decimal:'X.Y',neg:'−X',recip:'1/X',abs:'|X|',floor:'⌊X⌋',ceil:'⌈X⌉',factorial:'X!',percent:'X%',
  singleton:'{X}',closedInterval:'[X, Y]',openInterval:'(X, Y)',norm:'‖X‖',transpose:'Xᵀ'
};
const templateSigns={fipe:'∀y ((B(y) ∧ R(x,y)) → S(x,y))',kapi:'C(x) ∧ kado(C,D,x)',depo:'C(x) ∧ ¬∃y(C(y) ∧ R(y,x))',silo:'∃',mayu:'biga°(card(…))',lisi:'∃ … ∧ tila°(card(…))',
  dela:'∃g … card(g) = n',kitu:'∀x ∈ g',guwa:'∃g … card(g) ≥ 2',dumo:'card(…) = m ∧ card(…) = n',sosu:'∃r … card(…) = m ∧ card(…) = n'};
for(const k of Object.keys(abbreviations)) assert(ruleMap.has(k),'未知解释码 '+k);
for(const k of Object.keys(templateSigns)) assert(words.find(w=>w.word===k)?.expand,'模板缺失 '+k);
function sign(w){
  const multi={beke:'P₁(x) ∧ … ∧ Pₙ(x)',befu:'P₁(x) ∨ … ∨ Pₙ(x)',bigu:'R₁(x,y) ∧ … ∧ Rₙ(x,y)',bife:'R₁(x,y) ∨ … ∨ Rₙ(x,y)',bupu:'R₁(x,y₁) ∧ … ∧ Rₙ(x,yₙ)',sayo:'{x₁, …, xₙ}'};
  if(multi[w.word])return multi[w.word];
  if(w.expand)return templateSigns[w.word]||'';
  const rule=ruleMap.get(w.op);
  if(!rule||rule.mod==='speech')return '';
  if(Object.hasOwn(abbreviations,w.op))return abbreviations[w.op];
  if(rule.kind==='notation')return rule.definition.replace(/^\(X (\S+) Y\)$/,'$1').replace(/\(X(?:, Y(?:, Z)?)?\)$/,'');
  const numeric=/^spell\(base10,"(\d+)"\)$/.exec(rule.definition);
  if(numeric)return numeric[1];
  return '';
}
const symbols=Object.fromEntries(specials.map(w=>[w.word,sign(w)]).filter(([,s])=>s));
const symbolsText=pretty(symbols);
emit('symbols.js',"'use strict';\n(function(root){\n  const symbols="+symbolsText+";\n  if(typeof module==='object')module.exports=symbols;else root.SuliSymbols=symbols;\n})(globalThis);");
const unowned=rules.filter(r=>!r.owners.length);
body.push('## 附录 A　解释码全集\n\n每行依次为解释码、签名、默认模组、定义。字段以制表符分隔。logic+math 表示两个模组任开一个均激活，登记时默认所属为 logic。取词形见附录 B。无直属词形的内部操作同样可在模板中引用，共 '+unowned.length+' 个。\n\n'+block('text',unowned.map(x=>x.id).join(' ')));
const names={native:'引擎定义，右侧为形式释义，w 表示当前词形',notation:'记号节点，右侧为渲染形，保留 code 和参数',expand:'展开式，右侧是可直接登记的模板'};
for(const [i,k] of ['native','notation','expand'].entries()){
  const rows=rules.filter(r=>r.kind===k).sort((a,b)=>ordered(a.id,b.id));
  body.push('### A.'+(i+1)+'　'+names[k]+'（'+rows.length+'）\n\n'+block('text',rows.map(r=>[r.id,r.type,r.enabledBy.join('+'),r.definition].join('\t')).join('\n')));
}
const levels=require('./spec/levels.json'),hints=require('./mnemonics');
for(const w of Object.keys(hints))assert(main.has(w)&&hints[w].trim(),w);
const hint=w=>hints[w.word]||'—';
const lexHeader='## 附录 B　全部内置实词\n\n按主题列出，同一系列相邻排列。各行依次为 word、type、op、group、gloss、mod、expand、target、fold（JSON）、chain、nuclear、助记来源，以制表符分隔。助记来源仅供学习，— 表示未记录。语言名与源形表示音义比对，系列标记提示词形规律，联想不主张历史词源。op 为 - 且无模板的词按 §3.4 解释。其他词通过附录 A 的解释码或本行定义展开。词义中的斜线按论元顺序排列。';
const owner=w=>w.mod||ruleMap.get(w.op)?.enabledBy.join('+')||'-';
body.push(lexHeader+'\n\n普通词的学习分层不参与语义解释。基础表包括下列两组以外的全部普通词。\n\n扩展层\n\n'+block('text',Object.keys(levels).filter(k=>levels[k]==='扩展').join(' ').match(/.{1,100}(?: |$)/g).map(x=>x.trim()).join('\n'))+'\n\n术语接口\n\n'+block('text',Object.keys(levels).filter(k=>levels[k]==='术语接口').join(' ')));
const lexLines=list=>block('text',list.map(w=>[w.word,w.type,w.op,w.group,w.gloss,w.mod||'',w.expand||'',w.target||'',JSON.stringify(w.fold),w.chain||'',w.nuclear?'true':'',hint(w)].join('\t')).join('\n'));
const topics=by(words,w=>w.group);
for(const [i,[title,rows]] of [...topics].entries())
  body.push('### B.'+(i+1)+'　'+title+'（'+rows.length+'）\n\n'+lexLines(rows));
emit('data/words.json',pretty(words));
emit('data/rules.json',pretty(rules));

// Record both options and the exact semantic result. The serialized trees
// are deliberately kept apart from input dictionaries.
function run(source,mode,mods,alternate=false){
  const {d,loose}=dictionaries.get(mods.join(','));
  const {lines,layout}=S.passage(source);
  const parsed=lines.map(S.parseDetails),asts=parsed.map(p=>p.ast);
  const options={alternate,fragment:mode==='fragment'};
  if(layout)options.layout=layout;
  const interpret=dict=>mode==='discourse'?L.discourse(asts,dict,options):L.translate(asts[0],dict,options);
  assert.equal(mode==='discourse'||asts.length===1,true,source);
  let result,soft;try{result=interpret(d);soft=interpret(loose)}catch(err){throw Error(source+'  '+err.message)}
  assert.deepEqual(soft.warnings,[],source);
  assert.equal(result.formula,soft.formula,source);
  assert.deepEqual(result.diagnostics||[],[],source);
  const tree=asts.map(S.tree);
  const spell=m=>S.spellPassage(asts,layout,m);
  const written=spell('written'),oral=spell('oral');
  for(const s of new Set([written,oral])){
    const round=S.passage(s);
    assert.deepEqual(round.layout,layout,source);
    assert.deepEqual(round.lines.map(a=>S.tree(S.parse(a))),tree,source);
  }
  assert.equal(L.render(JSON.parse(JSON.stringify(result.logic)),false),result.formula);
  const brackets=parsed.map(p=>p.brackets);
  return {source,mode,mods,options,ast:asts,tree,...(brackets.some(b=>b.prefix.length||b.suffix.length)?{brackets}:{}),semanticTree:asts.map(a=>S.tree(L.elaborate(a,d))),written,oral,general:soft.general,result};
}
const usage=words.map(w=>{
  const ex=frame.exchange(w),s=ex||frame(w);
  const speech=main.get(w.word).entry.mod==='speech';
  const row=run(s,ex?'discourse':'fragment',speech?use:use.slice(0,2),speech);
  assert.ok(S.sentences(s).flatMap(S.tokenize).some(t=>t.text===w.word),w.word);
  return {word:w.word,...row,mnemonic:hints[w.word]||null};
});
const cases=allExamples.map(([label,source,group],i)=>{
  const speech=group==='交际',joined=group==='语篇'||speech;
  return {id:i+1,label,group,...run(source,joined?'discourse':'single',speech?use:use.slice(0,2),speech)};
});
emit('data/usage.jsonl',lines(usage));
emit('data/examples.jsonl',lines(cases));
assert.deepEqual(Object.keys(levels).sort(),words.map(x=>x.word).sort());
emit('LEXICON.tsv','\ufeff词形\t分层\t领域\t类型\t符号或简式\t释义\t模组\t解释码或模板\t用例\tfold\tchain\tnuclear\t助记来源\n'+usage.map((r,i)=>{const w=words[i];return [w.word,levels[w.word],w.group,w.type,sign(w),w.gloss,owner(w),w.expand||w.op,r.source,JSON.stringify(w.fold),w.chain||'',w.nuclear?'true':'',hint(w)].join('\t')}).join('\n'));
assert.ok([...topics.keys()].every(Boolean));
emit('spec/topics.json',pretty(Object.fromEntries([...topics].map(([g,rows])=>[g,rows.map(w=>w.word).join(' ')]))));
const usageDoc=['# Suli｜逐词用例','[返回词典](LEXICON.md) · [解析器](Suli.html)','严格检查，单项允许片段。默认启用 logic、math，交际组另启用 speech 和双人轮换。° 隐去普通实例。'];
const catalog=['# Suli｜实词词典','[形式规范](SULI.md) · [全部例句](EXAMPLES.md) · [可导入词典](data/words.json)',
  counts+' 按主题查词。符号或简式用于识别运算与参数关系，不能代替句中的词形。部分运算用常见数学写法，如 X! 对应 fact(X)。完整输入与输出见 [逐词用例](USAGE.md)。[助记来源](SOURCES.md) 给出语言比对、系列提示或联想，— 表示未记录。'];
const cell=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('[','&#91;').replaceAll('|','&#124;').replaceAll('\n','<br>');
catalog.push('## 按用途总览','基础 600 和扩展 625 是普通词的学习分层，另有两个普通术语接口。特殊词按解释机制分类。可使用 [制表词表](LEXICON.tsv) 筛选。同一系列按意义相邻排列。特殊词的分层栏注明模组。单拍、双拍与复合按完整拼写分类。共享的 logic+math 只计一次。');
catalog.push('回指派生按需生成。普通词 X 后接 n 和 hoti、hofu、hoki、hosu、homi 或 hobu，得到独立标签。普通性质还可接 nliyu 引入对象。例 gatunliyu 等于 gatu liyu gatunhoti。可在解析器词典中输入完整词形查询。');
const overview=['| 主题 | 总数 | 普通 | logic | logic+math | math | speech | 单拍 | 双拍 | 复合 |','|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|'];
for(const [topic,rows] of [...topics,['合计',words]]){
  const counts=['-','logic','logic+math','math','speech'].map(key=>rows.filter(w=>owner(w)===key).length);
  assert.equal(counts.reduce((a,b)=>a+b),rows.length);
  overview.push('| '+[topic,rows.length,...counts,...[2,4].map(n=>rows.filter(w=>w.word.length===n).length),rows.filter(w=>w.word.length>4).length].join(' | ')+' |');
}
catalog.push(overview.join('\n'));
catalog.push('## 按主题查词');
for(const [heading,rows] of topics){
  const hasSign=rows.some(sign);
  const table=hasSign?['| 词形 | 分层 | 类型 | 符号或简式 | 释义与参数 | 助记来源 |','|---|---|---|---|---|---|']:
    ['| 词形 | 分层 | 类型 | 释义与参数 | 助记来源 |','|---|---|---|---|---|'];
  for(const w of rows){
    const cells=['**'+w.word+'**',levels[w.word]+(owner(w)==='-'?'':' · '+owner(w)),w.type,...(hasSign?[sign(w)||'—']:[]),w.gloss,hint(w)];
    table.push('| '+cells.map(cell).join(' | ')+' |');
  }
  catalog.push('### '+heading+'（'+rows.length+'）\n\n'+table.join('\n'));
}
for(const [topic,list] of topics){
  const rows=['| 词形 | 解释码或模板 | 输入 | 输出 |','|---|---|---|---|'];
  for(const w of list){
    const r=usage[words.indexOf(w)];
    rows.push('| '+[w.word,w.expand||w.op,r.source,r.result.compact].map(cell).join(' | ')+' |');
  }
  usageDoc.push('## '+topic,rows.join('\n'));
}
emit('USAGE.md',usageDoc.join('\n\n'));
emit('LEXICON.md',catalog.join('\n\n'));
function view(row,full){
  const {id,label,source,result:r,tree,semanticTree,written,oral}=row;
  const parts=[source];
  if(row.brackets?.some(b=>b.prefix.length))parts.push('补全分组　'+row.brackets.map(b=>b.restored).join('. '));
  if(full) parts.push(...tree);
  if(full&&tree.join()!==semanticTree.join())parts.push('语义输入　'+semanticTree.join(' / '));
  parts.push(r.compact);
  if(full&&r.formula!==r.compact) parts.push(r.formula);
  if(full&&written!==oral) parts.push('书面　'+written,'口语　'+oral);
  for(const t of r.turns||[]){
    if(t.replyTo) parts.push(t.id+' → '+t.replyTo);
    if(t.undertaking) parts.push(t.id+' undertaking = '+L.render(t.undertaking,true));
    if(t.kind!=='assert'&&t.commitment) parts.push(t.id+' commitment = '+L.render(t.commitment,true));
  }
  if(Object.keys(r.referents).length) parts.push('Γ = '+JSON.stringify(r.referents));
  return '### '+id+'　'+label+'\n\n'+block('text',parts.join('\n'));
}
const note='严格模式。非交际例启用 logic、math，交际例再启用 speech 和 alternate。编号对应网页。全部原始树与参数见 data/examples.jsonl。';
const examplesDoc=['# Suli｜全部对照例句',note];
for(const [group,rows] of by(cases,x=>x.group)){
  examplesDoc.push('## '+group,...rows.map(x=>view(x,true)));
}
emit('EXAMPLES.md',examplesDoc.join('\n\n'));
body.push('## 附录 C　判别用例\n\n'+note);
for(const id of [1,2,3,13,14,15,42,43,44,98,107,124,128,129,138,145,152,156,158,159,160,162,163,164,178,180,181,186,187,188,197,200,201,202,203,204,205])
  body.push(view(cases[id-1],false));
body.push('### 一般模式与诊断\n\n'+block('text',[
  ['wi kupo yu bobe',[]],['na fagi sado kayo ni losa musa',[]],
  ['na fagi sado kayo ni losa musa',['math']],['na biye duwo ni goko',use],
  ['biye suya. lewe.',use],['na wi poda na gatu liyu hoti ni ni pepu. hoti biye.',use]
].map(([s,mods])=>{
  const d=dictionaries.get(mods.join(',')).loose;
  const r=L.discourse(S.sentences(s).map(S.parse),d,{alternate:true});
  return [s,'M={'+mods.join(',')+'}   '+r.status+'   '+r.type+'   '+r.compact,...r.warnings,...(r.diagnostics||[])].join('\n');
}).join('\n\n')));
const packs=['extra','operators','linear','template','math-demo','meta-demo','spell-demo','tam-demo','speech-demo'];
const overlaps=new Map();
body.push('## 附录 D　可选词包与定义样本\n\n下列文件各自可叠加到内置词典。每个代码块是完整 JSON，独立可用。模板词不计入内置词表。选包时避免全局同名。');
const appendix=[];
for(const stem of packs){
  const file=stem+'.json',raw=JSON.parse(read(file)),rows=L.unpack(raw);
  const enabled=Array.from(new Set([...use,...rows.map(x=>x.mod).filter(Boolean)]));
  L.dictionary([...words,...rows],{mods:enabled,strict:true});
  for(const w of rows) overlaps.set(w.word,[...(overlaps.get(w.word)||[]),file]);
  appendix.push('### '+file+'\n\n'+block('json',read(file)));
}
body.push([...overlaps].filter(([,v])=>v.length>1).map(([k,v])=>'- '+k+' 在 '+v.join('、')+' 中重名，须选一或改名并同步引用。').join('\n'),...appendix);
emit('SULI.md',body.join('\n\n'));
const page=read('index.html').replace(/<a class="home"[^>]*>(<img [^>]*>)<\/a>/,'$1')
  .replace(/(src|href)="(assets\/Suli-(?:logo|icon)\.svg)"/g,(_,prop,f)=>prop+'="data:image/svg+xml;base64,'+Buffer.from(read(f)).toString('base64')+'"')
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>\n'+read('style.css')+'\n</style>')
  .replace(/<script src="([a-z]+\.js)"><\/script>/g,(_,file)=>'<script>\n'+read(file).replace(/<\/script/gi,'<\\/script')+'\n</script>');
assert.doesNotMatch(page,/<script src=|<link rel="stylesheet"/);
emit('Suli.html',page);
console.log((check?'核对通过　':'已生成　')+counts+'\n'+produced.join('  '));
