'use strict';
(()=>{
// 仍缓存着旧首页的浏览器可能单独请求 site.js。
if(typeof tool==='undefined'){
 if(document.getElementById('page-home')&&location.search!=='?v=3')location.replace('index.html?v=3'+location.hash);
 return
}
const id=x=>document.getElementById(x),html=(k,s)=>id(k).innerHTML=s;
const owns=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const entryLink=w=>'<a href="lex.html?word='+w+(Reader.localMarks.has(w)?'':'#w-'+w)+'">'+w+'</a>';
const args=new URLSearchParams(location.search);
const message=s=>id('notice').textContent=s;
let mine=[],source=null,locked=false;
const renamed=[];
try{
 source=localStorage.getItem(Personal.key);
 if(source)mine=Personal.decode(source,(old,next)=>renamed.push(old+' → '+next));
 Personal.install(mine);
 if(renamed.length)message('与新增内置词重名，已临时改用 '+renamed.join('、')+'。原存档未改写，下次保存个人词典时生效。')
}catch(e){locked=true;message('无法读取个人词典，内置功能仍可用。'+e.message)}
function ready(){
 id('fallback').hidden=true;id('interactive').hidden=false
}
if(tool==='read'){
 if(mine.length&&!renamed.length)message('已载入 '+mine.length+' 个个人词条');
 readerUI({id,html,esc,args,ready});return
}
const forms=Reader.units;
function numberCard(n){
 const parts=n.parts.map(b=>'<span><b>'+b+'</b> '+esc(n.word.startsWith('dun')?Numerals.component[b]:n.word.startsWith('du')?(b==='du'?'数':Numerals.component[b]):Parts[b][0])+'</span>').join('');
 const rule=n.countable?'可直接放在两个性质之间表示恰好 '+n.display+' 个。':'这是一个实体项，不直接充当计数量词。';
 return '<div class="number-card"><b>'+esc(n.kind+'　'+n.display)+'</b><code>'+esc(n.stress)+'</code><div>'+parts+'</div><p>'+rule+'</p>'+
  '<a href="read.html?text='+n.word+'&amp;fragment=1">查看解析 →</a>　<a href="learn.html#s10">数字读法 →</a></div>'
}
let all=[...Words.values()];
const cats=id('category'),q=id('q');
for(const t of new Set(all.map(x=>x.topic)))cats.add(new Option(t,t));
cats.add(new Option('个人词条','个人词条'));
const hit=x=>'<button class="hit" data-word="'+x.word+'"><b>'+x.word+'</b><span>'+esc(x.meaning)+'</span><small>'+esc(Logic.foldLabel(x.primitive||x.word)||x.type)+'</small></button>';
let list=[],limit=60,cv='';
function matches(){
 html('matches',list.slice(0,limit).map(hit).join('')+(list.length>limit?'<button id="more">再显示 60 条</button>':''));
 id('hits').textContent=list.length+' 词'+(cv?' · 含 '+cv:'')
}
function select(w,focus=false){
 const x=Reader.entry(w);
 if(!x&&cats.value==='个人词条'&&!mine.length){html('entry','<h2>还没有个人词条</h2><p>点「添加词条」新建，或从 JSON 备份导入。</p>');return}
 if(!x){html('entry','<h2>未找到</h2><p>试试输入一拍，或清空主题筛选。</p>');return}
 document.querySelectorAll('#matches .hit').forEach(b=>b.classList.toggle('active',b.dataset.word===w));
 if(x.numeral){
  html('entry','<small>数字与数制　/　规则数词 · e</small><h2>'+esc(x.word)+'</h2>'+numberCard(x.numeral));
  if(focus&&innerWidth<941)id('entry').scrollIntoView();return
 }
 if(x.stem){html('entry','<small>规则派生</small><h2>'+x.stem+'<span style="color:#a34724">n</span>'+x.end+'</h2><p>'+esc(x.meaning)+'</p><p>词干 '+entryLink(x.stem)+'　后缀 '+entryLink(x.end)+'</p><p>'+(x.type==='Q'?'引入后用 '+entryLink(x.stem+'nhoti')+' 接续。':'整个词形作一个独立标签，使用前需要绑定。')+'</p>');if(focus&&innerWidth<941)id('entry').scrollIntoView();return}
 const op=x.primitive||w,modes=Logic.foldSignature(op),sign=Logic.symbols[op]||Logic.constants[op]||'';
 const hints=Array.from(x.hint);
 const units=forms(w).map((f,i)=>'<a href="parts.html#p-'+f+'"><strong>'+f+'</strong>'+Parts[f][0]+'<small>提示「'+esc(hints[i])+'」</small></a>').join('');
 const aff=x.special?[]:Reader.labels.concat(['N','e>p'].includes(x.type)?['kiho']:[]).map(k=>entryLink(w+'n'+k));
 const related={gime:'pime',pime:'pilu',pilu:'pime',pigi:'pime',ya:'pime',wa:'pime',giluhe:'gime',giluli:'gime'}[op];
 const ex=examples[w],num=Numerals.lookup(w);
 html('entry','<div class="row spread"><small>'+esc(x.topic)+'</small><span class="tag">'+esc(Logic.foldLabel(op)||x.type.replace(/>/g,' → '))+'　'+esc(sign)+'</span></div><h2>'+w+'</h2><h3>'+esc(x.meaning)+'</h3>'+
 (w.includes('-n-')?'<p>分段　'+w.split('-n-').map(entryLink).join(' · ')+'<br>读音　'+esc(Reader.stress(w))+'</p>':'')+
 '<div class="row units">'+units+'</div><small>逐拍联想　'+esc(x.hint)+'</small><p>'+('签名　'+esc(modes||Logic.slots(x.type).join(' → '))+(x.roles?'<br>'+(x.word==='suho'||x.word==='lataho'?'用法':'位置')+'　'+esc(x.roles):''))+'</p>'+
 (num?numberCard(num):'')+
 (x.definition&&!x.personal?'<p>语义脚本　<code>'+esc(x.script)+'</code><br>'+(w==='bubu'?'只填进餐者。动作修饰和回指都落在 buki 的进食实例上。':'把所有者放在 dogi 第一位，所拥有的对象填入第二位。')+' <a href="guide.html#s3">脚本示例 →</a></p>':'')+
 (['bubu','wido','yudo','pigi','gime','taduta','tagase'].includes(w)?'<p>就地修饰　'+entryLink('nai')+'　'+entryLink('neu')+'　<a href="learn.html#s9">第九课 →</a></p>':'')+
 (modes?'<p>'+esc(Logic.foldHelp(op))+' <a href="learn.html#s9">第九课 →</a></p>':'')+
 (Reader.targets.has(w)?'<p>目标位接受量化描述，不预设对象存在。</p>':'')+
 (x.special?'<p><a href="special.html#op-'+op+'">特殊实词详解 · @'+Patterns[op][0]+'</a></p>':'')+
 (related?'<p>参看 '+entryLink(related)+'　'+esc(Words.get(related).meaning)+'</p>':'')+
 (ex||'')+(aff.length?'<details><summary>可用派生</summary><div class="row">'+aff.join('')+'</div></details>':'')+
 '<p><a href="logic.html#s1">读懂类型 →</a></p>'+(x.personal?actions(x):''));
 if(focus&&matchMedia('(max-width:940px)').matches)id('entry').scrollIntoView()
}
function search(word=''){
 const input=q.value.trim().toLowerCase();
 let num;
 if(!cv&&!cats.value&&(/^[aeo]?\[/.test(input)||/^(?:nu[ao]\s+)?nau\s/.test(input))){
  list=['tuti','lotula','kogi','kolu','tudu'].map(w=>Words.get(w));limit=60;matches();
  try{
   const value=q.value.trim(),s=Spelling.parse(value.includes('[')?value:Spelling.decode(value));
   const link=encodeURIComponent(s.source);
   html('entry','<small>字母串 · '+({e:'文本',a:'借词',o:'专名'})[s.kind]+'</small><h2>'+esc(s.source)+'</h2><div class="number-card"><b>完整拼读</b><code>'+esc(s.long.join(' '))+'</code>'+
    (s.short?'<p>短读　'+esc(s.short.join(' '))+'</p>':'')+'</div><p><a href="spell.html?text='+link+'">逐字查看 →</a>　<a href="read.html?fragment=1&amp;text='+link+'">试解析 →</a></p>')
  }catch(e){html('entry','<h2>字母串</h2><p>'+esc(e.message)+'</p><a href="spell.html">查看拼读表 →</a>')}
  return
 }
 if(!cv&&!cats.value&&/^(nai|neu|就地修饰|定语|状语|程度修饰|高程度)$/.test(input)){
  const strong=['neu','高程度','程度修饰'].includes(input),w=strong?'neu':'nai';
  list=(strong?['taduta','tagase','logase','bubu','fepo']:['gime','pigi','wido','yudo','bubu']).map(key=>Words.get(key));limit=60;matches();
  html('entry','<small>结构标记 · 分写，单拍轻读</small><h2>'+w+'</h2><h3>'+(strong?'[neu̯]　很，高程度':'[nai̯]　就地修饰')+'</h3>'+
   '<p>紧跟被修饰项，右边只取一个性质。放在中心后，性质描述动作实例，其余位置描述对象。每多加一个性质就再写一个标记。</p>'+
   (strong?'<p>neu A 先用 taduta 加强可分程度的性质 A，再按 nai 处理。习惯另用 ni mase。</p>':'<p>中心后展开为 pigi，其他位置展开为 gime。表达领属用 nai wido 或 nai yudo。</p>')+
   examples[w]+'<p>参看 '+entryLink(strong?'nai':'neu')+'　<a href="learn.html#s9">第九课 →</a>　<a href="spec.html#s6">完整规则 →</a></p>');
  return
 }
 if(!cv&&!cats.value&&(input==='no'||input==='空位')){
  list=['holugi','bagi','bayu','hema','wiko'].map(w=>Words.get(w));limit=60;matches();
  html('entry','<small>结构标记 · 轻读</small><h2>no</h2><p>留出一个实体位置。同一组的 no 同指，子组独立。不能与 i、u 紧缩。</p>'+
   '<p><a href="read.html?text=no%20safu%20wi%20ni%20bagi">no safu wi ni bagi</a>　谁帮我？<br>'+
   '<a href="read.html?text=wi%20safu%20no%20ni%20bagi">wi safu no ni bagi</a>　我帮谁？</p><a href="learn.html#s5">第五课 →</a>');
  return
 }
 if(!cv&&!cats.value&&/[aeiou0-9][iu]/.test(input)){
  let pair;
  try{
   const rows=Reader.scan(input);
   if(rows.length===1&&rows[0].length===3&&rows[0][1].joined===input)pair=Reader.group(rows[0])
  }catch(e){/* 未成词的输入继续走普通检索。 */}
  if(pair){
   const left=pair.args[0].w,right=pair.head.w;
   list=[Reader.entry(left),Reader.entry(right)];limit=60;matches();
   html('entry','<small>两词紧缩 · 后词作中心</small><h2>'+esc(input)+'</h2><p>展开为 na '+entryLink(left)+' '+entryLink(right)+' ni。两词各保留首拍重音，连接元音单独轻读一拍。</p>'+
    '<a href="read.html?fragment=1&amp;text='+encodeURIComponent(input)+'">查看分组 →</a>　<a href="learn.html#s3">第三课 →</a>');
   return
  }
 }
 if(input==='dun'||input==='数词'||input==='数字读法'){
  list=all.filter(x=>x.topic==='数字与数制');limit=60;matches();
  html('entry','<small>数字与数制　/　构词规则</small><h2>dun</h2><p>复合数词的重读首拍。后面逐位拼读，整词只占一个位置。单个数字用 du 加数字拍。</p>'+
   '<div class="number-card"><b>词内读法</b><div>'+Object.keys(Numerals.component).filter(k=>k!=='dun').map(k=>'<span><b>'+k+'</b> '+Numerals.component[k]+'</span>').join('')+'</div></div>'+
   '<p>输入 12、−3.05、3/4、2e8 或第12 可查完整读法。</p>'+numberCard(Numerals.read('2026'))+'<p><a href="spec.html#s8">数词设定 →</a></p>');
  return
 }
 if(Numerals.starts(input)){
  try{num=Numerals.read(input)}
  catch(err){
   list=[];matches();
   html('entry','<h2>数字读法</h2><p>'+esc(err.message)+'</p><a href="learn.html#s10">第十课 →</a>');return
  }
 }
 const term=num?num.word:input,d=Reader.entry(term);
 list=all.filter(x=>(!cv||forms(x.word).includes(cv))&&(!cats.value||x.topic===cats.value)&&
 (!term||[x.word,x.meaning,x.hint,x.roles||'',forms(x.word).map(v=>Parts[v][0]).join('')].some(s=>s.includes(term))));
 if(term)list.sort((a,b)=>Number(b.word===term)-Number(a.word===term)||Number(b.word.startsWith(term))-Number(a.word.startsWith(term)));
 if(d&&!cv&&(d.stem&&!cats.value||d.numeral&&(!cats.value||cats.value===d.topic)))list.unshift(d);
 limit=60;matches();id('matches').scrollTop=0;select(word||(list[0]||{}).word||'')
}
q.oninput=()=>{cv='';search()};cats.onchange=()=>search();
id('reset').onclick=()=>{cv=cats.value=q.value='';search('wi')};
id('save').onclick=()=>{
 const rows=[['词','释义','类型','主题','部件','联想','参数或说明'],...list.map(x=>[x.word,x.meaning,Logic.foldSignature(x.primitive||x.word)||x.type,x.topic,x.numeral?x.numeral.parts.join('·'):x.stem||forms(x.word).map(f=>Parts[f][0]).join(''),x.hint,x.roles])];
const cell=x=>String(x||'').replace(/^\s*[=+@-]/,"'$&");
 download('Mneme.tsv','\ufeff'+rows.map(row=>row.map(cell).join('\t')).join('\n'),'text/tab-separated-values')
};
function download(name,data,type){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([data],{type:type+';charset=utf-8'}));a.download=name;
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
id('matches').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.word)select(b.dataset.word,true);
 if(b.id==='more'){const scroll=id('matches').scrollTop;limit+=60;matches();id('matches').scrollTop=scroll}
};
function trial(x){
 if(x.primitive)return Personal.trial(x).text;
 const n=Logic.slots(x.type).length-1;
 return (n?'wi ':'')+x.word+(n>1?' yu':'')+(n>2?' wi':'')
}
function actions(x){
 const text=trial(x);
 return (x.script?'<div class="tree">语义脚本<code>'+esc(x.script)+'</code></div>':'')+
 '<div class="row"><a href="read.html?text='+encodeURIComponent(text)+'&amp;fragment=1'+(x.primitive&&Personal.trial(x).alternate?'&amp;alternate=1':'')+'">在解析器试用 →</a>'+
 '<button data-edit="'+x.word+'">编辑</button><button data-delete="'+x.word+'">删除</button></div>'
}
let editing='';
const editor=id('editor'),fields=['word','type','meaning','hint','roles','script'];
const pattern=id('pattern');
const topicGroups=new Map();
for(const [w,[code]] of Object.entries(Patterns)){
 const {topic,meaning}=Words.get(w);
 if(!topicGroups.has(topic)){
  const group=document.createElement('optgroup');group.label=topic;
  pattern.appendChild(group);topicGroups.set(topic,group)
 }
 topicGroups.get(topic).appendChild(new Option(w+' · '+meaning+' · @'+code,w))
}
function preset(w){
 pattern.value=w||'';
 id('patternDoc').href='special.html'+(w?'#op-'+w:'');
 id('type').disabled=!!w;
 id('word').placeholder=w?'请填新的词形':'pugeyo';
 if(w)id('type').value=Words.get(w).type;
 signature()
}
pattern.onchange=()=>{
 const w=pattern.value;
 if(w){
  id('script').value='@'+Patterns[w][0];
  if(!id('meaning').value||id('meaning').value===id('meaning').dataset.auto){
   id('meaning').value=Words.get(w).meaning;id('meaning').dataset.auto=id('meaning').value
  }
 }else{
  if(id('meaning').value===id('meaning').dataset.auto)id('meaning').value='';
  id('script').value='';id('type').value='N'
 }
 preset(w);feedback('')
};
id('script').oninput=()=>preset(Personal.commands.get(id('script').value.trim()));
function signature(){
 const modes=Logic.foldSignature(pattern.value);
 if(modes){id('signature').textContent=modes+'　'+Logic.foldHelp(pattern.value);return}
 const sig=Logic.slots(id('type').value),out=sig.pop();
 id('signature').textContent=(sig.map((t,i)=>'$'+(i+1)+' '+t).join('，')||'无参数')+'　→　'+({p:'命题',e:'实体',a:'交际行为'}[out]||out)
}
function feedback(s,error=false){
 id('feedback').textContent=s;id('feedback').className=error?'err':''
}
function edit(item={}){
 editing=item.personal?item.word:'';
 fields.forEach(k=>id(k).value=item[k]||(k==='type'?'N':''));
 id('word').readOnly=!!editing;id('demo').hidden=!!editing;
 id('editTitle').textContent=editing?'编辑 '+editing:'添加词条';
 id('meaning').dataset.auto='';editor.hidden=false;preset(item.primitive);feedback('');editor.scrollIntoView();id(editing?'meaning':'word').focus()
}
function validate(){
 const data={};fields.forEach(k=>data[k]=id(k).value);
 const item=Personal.check(data);
 if(Words.has(item.word)&&item.word!==editing)throw Error('已有同名个人词条，请从词条详情编辑');
 return item
}
function store(rows){
 if(locked)throw Error('本地词典不可写，请检查浏览器的网站数据权限和已存词条');
 if(localStorage.getItem(Personal.key)!==source)throw Error('其他页面已修改词典，请刷新后重试');
 const next=Personal.encode(rows),checked=Personal.decode(next);
 localStorage.setItem(Personal.key,next);
 source=next;mine=checked;Personal.install(mine);all=[...Words.values()];updateCount()
}
function updateCount(){id('mine').textContent='个人词条 · '+mine.length}
id('type').onchange=signature;
id('add').onclick=()=>edit();
id('cancel').onclick=()=>editor.hidden=true;
id('demo').onclick=()=>edit({word:'pugeyo',meaning:'没在睡觉',hint:'非夜休',roles:'睡者',script:'pufe(geyo($1))'});
editor.oninput=()=>feedback('');
id('check').onclick=()=>{
 try{
  const x=validate();
  Words.set(x.word,x);
  try{
   const s=trial(x);
   feedback('检查通过　'+s+'　→　'+Logic.analyze(s,{fragment:true,alternate:!!(x.primitive&&Personal.trial(x).alternate)}).formula)
  }finally{Personal.install(mine)}
 }catch(e){feedback(e.message,true)}
};
editor.onsubmit=e=>{
 e.preventDefault();
 try{
  const x=validate();store(mine.filter(y=>y.word!==editing).concat(x));
  editor.hidden=true;cv=cats.value='';q.value=x.word;search();
  message('已保存 '+x.word+'，可在解析器中试用。');id('entry').scrollIntoView({block:'nearest'})
 }catch(err){feedback(err.message,true)}
};
id('entry').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.edit)edit(Words.get(b.dataset.edit));
 const w=b.dataset.delete;
 if(w&&confirm('从个人词典中删除 '+w+'？')){
  try{
   store(mine.filter(x=>x.word!==w));if(editing===w)editor.hidden=true;
   id('reset').click();message('已删除 '+w)
  }catch(err){message(err.message)}
 }
};
id('mine').onclick=()=>{cv=q.value='';cats.value='个人词条';search()};
id('export').onclick=()=>download('Mneme-personal.json',Personal.encode(mine),'application/json');
id('import').onclick=()=>id('file').click();
id('file').onchange=()=>{
 const f=id('file').files[0];if(!f)return;
 id('file').value='';
 if(f.size>8000000){message('请选择 8 MB 以内的个人词典');return}
 const reader=new FileReader();
 reader.onerror=()=>message('无法读取文件');
 reader.onload=()=>{
  try{
   const extra=Personal.decode(reader.result,undefined,true).filter(x=>{
    const old=Words.get(x.word);
    if(old&&Personal.encode([old])!==Personal.encode([x]))throw Error(x.word+' 与现有词条冲突');
    return !old
   });
   if(extra.length)store(mine.concat(extra));
   id('mine').click();message('导入完成，新增 '+extra.length+' 条。')
  }catch(err){message('未导入。'+err.message)}
  id('notice').scrollIntoView({block:'nearest'})
 };
 reader.readAsText(f)
};
const requested=args.get('word')||'';
if(owns(Parts,args.get('cv')))cv=args.get('cv');
else q.value=requested;
search(q.value||cv?'':'wi');updateCount();ready();id('add').hidden=false;
if(owns(Patterns,args.get('pattern'))){
 edit();pattern.value=args.get('pattern');pattern.onchange()
}else if(args.get('new')==='pugeyo')id('demo').click();
else if(q.value&&innerWidth<941)id('entry').scrollIntoView()
})();
