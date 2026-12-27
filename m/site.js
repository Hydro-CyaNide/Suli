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
const entryLink=w=>'<a href="lex.html?word='+w+'#w-'+w+'">'+w+'</a>';
const args=new URLSearchParams(location.search);
const message=s=>id('notice').textContent=s;
let mine=[],source=null,locked=false;
try{
 source=localStorage.getItem(Personal.key);
 if(source)mine=Personal.decode(source);
 Personal.install(mine)
}catch(e){locked=true;message('无法读取个人词典，内置功能仍可用。'+e.message)}
function ready(){
 id('fallback').hidden=true;id('interactive').hidden=false
}
if(tool==='read'){
 if(mine.length)message('已载入 '+mine.length+' 个个人词条');
html('samples',samples.map(([label,s],i)=>'<button data-sample="'+i+'"><small>'+label+'</small><code>'+esc(s)+'</code></button>').join(''));
function analyze(){
 const s=id('input').value;
 try{
  const r=Logic.analyze(s,{fragment:id('fragment').checked,alternate:id('alternate').checked});
  const tokens=[...new Set([].concat(...Reader.scan(s)).filter(x=>!x.kind&&Reader.entry(x.w)).map(x=>x.w))];
  let out='<div class="formula"><small>逻辑式</small>'+esc(r.formula)+'</div>';
  for(const alert of r.alerts)out+='<p class="err">'+esc(alert)+'</p>';
  out+='<h3>分组树　<small>中心在括号内排第一</small></h3>'+r.steps.map((x,i)=>'<div class="tree"><small>'+(i+1)+'　/　'+esc(x.type)+(x.reply?'　回应第 '+x.reply+' 轮':'')+'</small><code>'+esc(x.tree)+'</code></div>').join('');
  if(r.log.length)out+='<details open><summary>组合步骤</summary><ol>'+r.log.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details>';
  const labels=Object.entries(r.labels);if(labels.length)out+='<p>可及标签　'+labels.map(([w,v])=>entryLink(w)+' = '+esc(v)).join('　')+'</p>';
  out+='<div class="row"><small>查词</small>'+tokens.map(entryLink).join('')+'</div>';
  html('out',out)
 }catch(e){html('out','<div class="err">'+esc(e.message)+'</div>')}
}
id('analyze').onclick=analyze;id('fragment').onchange=id('alternate').onchange=analyze;
id('input').oninput=()=>html('out','');id('input').onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter')analyze()};
function loadText(s,fragment=false){id('input').value=s;id('fragment').checked=fragment;analyze()}

 id('samples').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  loadText(samples[b.dataset.sample][1]);if(innerWidth<941)id('input').scrollIntoView()
 };
 loadText(args.get('text')||id('input').value,args.get('fragment')==='1');
 ready();return
}
const forms=w=>w.match(/../g);
let all=[...Words.values()];
const cats=id('category'),q=id('q');
for(const t of new Set(all.map(x=>x.topic)))cats.add(new Option(t,t));
cats.add(new Option('个人词条','个人词条'));
const hit=x=>'<button class="hit" data-word="'+x.word+'"><b>'+x.word+'</b><span>'+esc(x.meaning)+'</span><small>'+esc(x.type)+'</small></button>';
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
 if(x.stem){html('entry','<small>规则派生</small><h2>'+x.stem+'<span style="color:#a34724">n</span>'+x.end+'</h2><p>'+esc(x.meaning)+'</p><p>词干 '+entryLink(x.stem)+'　后缀 '+entryLink(x.end)+'</p><p>'+(x.type==='Q'?'引入后用 '+entryLink(x.stem+'nhoti')+' 接续。':'整个词形作一个独立标签，使用前需要绑定。')+'</p>');if(focus&&innerWidth<941)id('entry').scrollIntoView();return}
 const sign=Logic.symbols[w]||Logic.constants[w]||'';
 const units=forms(w).map((f,i)=>'<a href="parts.html#p-'+f+'"><strong>'+f+'</strong>'+Parts[f][0]+'<small>提示「'+esc(Array.from(x.hint)[i])+'」</small></a>').join('');
 const aff=x.special?[]:Reader.labels.concat(['N','e>p'].includes(x.type)?['kiho']:[]).map(k=>entryLink(w+'n'+k));
 const ex=examples[w];
 html('entry','<div class="row spread"><small>'+esc(x.topic)+'</small><span class="tag">'+esc(x.type.replace(/>/g,' → '))+'　'+esc(sign)+'</span></div><h2>'+w+'</h2><h3>'+esc(x.meaning)+'</h3>'+
 '<div class="row units">'+units+'</div><small>逐拍联想　'+esc(x.hint)+'</small><p>'+('签名　'+esc(Logic.slots(x.type).join(' → '))+(x.roles?'<br>'+(x.word==='suho'||x.word==='lataho'?'用法':'位置')+'　'+esc(x.roles):''))+'</p>'+
 (Reader.targets.has(w)?'<p>目标位接受量化描述，不预设对象存在。</p>':'')+
 (ex||'')+(aff.length?'<details><summary>可用派生</summary><div class="row">'+aff.join('')+'</div></details>':'')+
 '<p><a href="logic.html#s1">读懂类型 →</a></p>'+(x.personal?actions(x):''));
 if(focus&&matchMedia('(max-width:940px)').matches)id('entry').scrollIntoView()
}
function search(word=''){
 const term=q.value.trim().toLowerCase(),d=Reader.entry(term);
 list=all.filter(x=>(!cv||forms(x.word).includes(cv))&&(!cats.value||x.topic===cats.value)&&
 (!term||[x.word,x.meaning,x.hint,x.roles||'',forms(x.word).map(v=>Parts[v][0]).join('')].some(s=>s.includes(term))));
 if(term)list.sort((a,b)=>Number(b.word===term)-Number(a.word===term)||Number(b.word.startsWith(term))-Number(a.word.startsWith(term)));
 if(d&&d.stem&&!cv&&!cats.value)list.unshift(d);
 limit=60;matches();id('matches').scrollTop=0;select(word||(list[0]||{}).word||'')
}
q.oninput=()=>{cv='';search()};cats.onchange=()=>search();
id('reset').onclick=()=>{cv=cats.value=q.value='';search('wi')};
id('save').onclick=()=>{
 const rows=[['词','释义','类型','主题','部件','联想','参数或说明'],...list.map(x=>[x.word,x.meaning,x.type,x.topic,x.stem||forms(x.word).map(f=>Parts[f][0]).join(''),x.hint,x.roles])];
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
 const n=Logic.slots(x.type).length-1;
 return (n?'wi ':'')+x.word+(n>1?' yu':'')+(n>2?' wi':'')
}
function actions(x){
 const text=trial(x);
 return (x.script?'<div class="tree">语义脚本<code>'+esc(x.script)+'</code></div>':'')+
 '<div class="row"><a href="read.html?text='+encodeURIComponent(text)+'&amp;fragment=1">在解析器试用 →</a>'+
 '<button data-edit="'+x.word+'">编辑</button><button data-delete="'+x.word+'">删除</button></div>'
}
let editing='';
const editor=id('editor'),fields=['word','type','meaning','hint','roles','script'];
function signature(){
 const sig=Logic.slots(id('type').value),out=sig.pop();
 id('signature').textContent=(sig.map((t,i)=>'$'+(i+1)+' 为实体').join('，')||'无参数')+'　→　'+(out==='p'?'命题':'实体')
}
function feedback(s,error=false){
 id('feedback').textContent=s;id('feedback').className=error?'err':''
}
function edit(item={}){
 editing=item.personal?item.word:'';
 fields.forEach(k=>id(k).value=item[k]||(k==='type'?'N':''));
 id('word').readOnly=!!editing;id('demo').hidden=!!editing;
 id('editTitle').textContent=editing?'编辑 '+editing:'添加词条';
 editor.hidden=false;signature();feedback('');editor.scrollIntoView();id(editing?'meaning':'word').focus()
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
   feedback('检查通过　'+s+'　→　'+Logic.analyze(s,{fragment:true}).formula)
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
   const extra=Personal.decode(reader.result).filter(x=>{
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
else if(Reader.entry(requested))q.value=requested;
search(q.value||cv?'':'wi');updateCount();ready();id('add').hidden=false;
if(args.get('new')==='pugeyo')id('demo').click();
else if(q.value&&innerWidth<941)id('entry').scrollIntoView()
})();
