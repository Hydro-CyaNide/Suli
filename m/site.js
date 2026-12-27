'use strict';
(()=>{
const id=x=>document.getElementById(x),html=(k,s)=>id(k).innerHTML=s;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const all=[...Words.values()],forms=w=>w.match(/../g);
const readURL=(s,f=false)=>'#read/'+(f?'f':'s')+'/'+encodeURIComponent(s);
const entryLink=w=>'<a href="#lex/'+w+'">'+w+'</a>';
const bookNames={learn:'简明教材',spec:'语言设定',logic:'形式语义'};
function example(s,label,frag=false){
 return '<a class="example" href="'+readURL(s,frag)+'"><code>'+esc(s)+'</code><small>'+esc(label)+'</small></a>'
}
function book(page,part){
 id('bookname').textContent=bookNames[page];
 const toc=[],body=[];let table=false;
 for(const line of Material[page].split('\n').concat('')){
  const [a,b,c]=line.slice(1).split('|').map(x=>x.trim());
  if(table&&!line.startsWith('|')){body.push('</table></div>');table=false}
  if(line.startsWith('##')){
   const i='s'+(toc.length+1);
   toc.push('<a href="#'+page+'/'+i+'">'+esc(a.slice(1))+'</a>');
   body.push('<h2 id="'+i+'">'+esc(a.slice(1))+'</h2>')
  }else if(line[0]==='#')body.push('<h1>'+esc(a)+'</h1>');
  else if(line[0]==='>')body.push(example(a,b,c==='片段'));
  else if(line[0]==='?')body.push('<details class="exercise"><summary>练习　'+esc(a)+'</summary>'+example(b,c)+'</details>');
  else if(line[0]==='|'){
   const tag=table?'td':'th';
   if(!table)body.push('<div class="wide"><table>');
   body.push('<tr>'+line.slice(1).split('|').map(x=>'<'+tag+'>'+esc(x)+'</'+tag+'>').join('')+'</tr>');table=true
  }else if(line)body.push('<p>'+esc(line)+'</p>')
 }
 const next={learn:['spec','查阅语言设定'],spec:['logic','读懂形式语义'],logic:['read','试写一句话']}[page];
 html('toc',toc.join(''));html('pages',body.join('')+'<br><a class="go" href="#'+next[0]+'">'+next[1]+' →</a>');
 if(/^s\d+$/.test(part))id(part)?.scrollIntoView()
}
let opened=[];
window.onbeforeprint=()=>{opened=[...document.querySelectorAll('details:not([open])')];opened.forEach(e=>e.open=true)};
window.onafterprint=()=>opened.forEach(e=>e.open=false);
id('print').onclick=()=>window.print();
const senses=['migu','mipi','pogu','popi'];
function tune(i){
 const w=senses[i],s='wi '+w+' yu',v=Words.get(w).meaning.split('，')[0];
 html('pivot',w+'<small>'+v+'</small>');id('pivot').onclick=()=>tune((i+1)%4);
 html('tune',senses.map((k,j)=>'<button data-sense="'+j+'" class="'+(i===j?'active':'')+'">'+Words.get(k).meaning.split('，')[0]+'</button>').join(''));
 id('live').href=readURL(s);id('live').textContent='我'+v+'你　·　查看推导 →'
}
tune(0);
const samples=['yu migu wi','geka i dagi mifepi','na geka dupa ni mifepi','yu mifepi ni suse ni pufe','yu mifepi ni pufe ni suse','wi migu gekankiho. gekanhoti mifepi.','oMira lale yu na howi gado tule','wi bapo na geka dupa','dupa heta dumu ni meti dudo','yu gado tule ni bafe. fefe.'];
const desc=['简单关系','全称量词','精确计数','从没唱过','有时没唱','引入与回指','转述','目标描述','算式','话轮'];
html('samples',samples.map((s,i)=>'<button data-sample="'+i+'"><small>'+desc[i]+'</small><code>'+esc(s)+'</code></button>').join(''));
function analyze(){
 const s=id('input').value;
 try{
  const r=Logic.analyze(s,{fragment:id('fragment').checked,alternate:id('alternate').checked});
  const tokens=[...new Set(Reader.scan(s).flat().filter(x=>!x.kind&&Reader.entry(x.w)).map(x=>x.w))];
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
const cats=id('category'),q=id('q');
for(const t of new Set(all.map(x=>x.topic)))cats.add(new Option(t,t));
const hit=x=>'<button class="hit" data-word="'+x.word+'"><b>'+x.word+'</b><span>'+esc(x.meaning)+'</span><small>'+esc(x.type)+'</small></button>';
let list=[],limit=60,cv='';
function matches(){
 html('matches',list.slice(0,limit).map(hit).join('')+(list.length>limit?'<button id="more">再显示 60 条</button>':''));
 id('hits').textContent=list.length+' 词'+(cv?' · 含 '+cv:'')
}
function select(w,focus=false){
 const x=Reader.entry(w);
 if(!x){html('entry','<h2>未找到</h2><p>试试输入一拍，或清空主题筛选。</p>');return}
 document.querySelectorAll('#matches .hit').forEach(b=>b.classList.toggle('active',b.dataset.word===w));
 if(x.stem){html('entry','<small>规则派生</small><h2>'+x.stem+'<span style="color:#a34724">n</span>'+x.end+'</h2><p>'+esc(x.meaning)+'</p><p>词干 '+entryLink(x.stem)+'　后缀 '+entryLink(x.end)+'</p><p>'+(x.type==='Q'?'引入后用 '+entryLink(x.stem+'nhoti')+' 接续。':'整个词形作一个独立标签，使用前需要绑定。')+'</p>');if(focus&&innerWidth<941)id('entry').scrollIntoView();return}
 const sign=Logic.symbols[w]||Logic.constants[w]||'';
 const units=forms(w).map((f,i)=>'<a href="#parts/'+f+'"><strong>'+f+'</strong>'+Parts[f][0]+'<small>提示「'+x.hint[i]+'」</small></a>').join('');
 const aff=x.special?[]:Reader.labels.concat(['N','e>p'].includes(x.type)?['kiho']:[]).map(k=>entryLink(w+'n'+k));
 const ex=Material.learn.split('\n').find(l=>l.startsWith('>')&&l.split('|')[0].slice(1).split(/[ .]+/).includes(w));
 html('entry','<div class="row spread"><small>'+esc(x.topic)+'</small><span class="tag">'+esc(x.type.replaceAll('>',' → '))+'　'+esc(sign)+'</span></div><h2>'+w+'</h2><h3>'+esc(x.meaning)+'</h3>'+
 '<div class="row units">'+units+'</div><small>逐拍联想　'+x.hint+'</small><p>'+('签名　'+esc(Logic.slots(x.type).join(' → '))+(x.roles?'<br>'+(x.word==='suho'||x.word==='lataho'?'用法':'位置')+'　'+esc(x.roles):''))+'</p>'+
 (Reader.targets.has(w)?'<p>目标位接受量化描述，不预设对象存在。</p>':'')+
 (ex?example(...ex.slice(1).split('|').map(x=>x.trim())):'')+(aff.length?'<details><summary>可用派生</summary><div class="row">'+aff.join('')+'</div></details>':'')+
 '<p><a href="#logic/s1">读懂类型 →</a></p>');
 if(focus&&matchMedia('(max-width:940px)').matches)id('entry').scrollIntoView()
}
function search(word=''){
 const term=q.value.trim().toLowerCase(),d=Reader.entry(term);
 list=all.filter(x=>(!cv||forms(x.word).includes(cv))&&(!cats.value||x.topic===cats.value)&&
 (!term||[x.word,x.meaning,x.hint,x.roles||'',forms(x.word).map(v=>Parts[v][0]).join('')].some(s=>s.includes(term))));
 if(term)list.sort((a,b)=>Number(b.word===term)-Number(a.word===term)||Number(b.word.startsWith(term))-Number(a.word.startsWith(term)));
 if(d?.stem&&!cv&&!cats.value)list.unshift(d);
 limit=60;matches();id('matches').scrollTop=0;select(word||list[0]?.word||'')
}
q.oninput=()=>{cv='';search()};cats.onchange=()=>search();
id('reset').onclick=()=>{cv=cats.value=q.value='';search('wi')};
id('save').onclick=()=>{
 const rows=[['词','释义','类型','主题','部件','联想','参数或说明'],...list.map(x=>[x.word,x.meaning,x.type,x.topic,x.stem||forms(x.word).map(f=>Parts[f][0]).join(''),x.hint,x.roles])];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(x=>x.join('\t')).join('\n')],{type:'text/tab-separated-values;charset=utf-8'}));a.download='Mneme.tsv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
};
html('keys',[...'pbtdkgmsfhlwy'].flatMap(c=>[...'aeiou'].map(v=>c+v)).map(f=>Parts[f]?'<button data-cv="'+f+'"><b>'+f+'</b>'+Parts[f][0]+'</button>':'<span></span>').join(''));
function part(f){
 if(!Object.hasOwn(Parts,f))f='mi';
 const [core,label,note]=Parts[f],family=all.filter(x=>forms(x.word).includes(f));
 document.querySelectorAll('[data-cv]').forEach(b=>b.classList.toggle('active',b.dataset.cv===f));
 html('part','<small>部件与词族</small><h2>'+f+'　'+core+'</h2><h3>'+esc(label)+'</h3><p>'+esc(note)+'</p><p><a href="#lex/part/'+f+'">查阅相关的 '+family.length+' 个词 →</a></p><div id="family">'+family.map(hit).join('')+'</div>')
}
function route(){
 const [name,p,s]=location.hash.slice(1).split('/');
 const bookPage=Object.hasOwn(bookNames,name),k=bookPage?'book':['lex','read','parts'].includes(name)?name:'home';
 document.querySelectorAll('main>section').forEach(x=>x.hidden=x.id!=='page-'+k);
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+name)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title=(bookPage?bookNames[name]:({lex:'词典',read:'解析器',parts:'部件表',home:'素理语'})[k])+' · 记形差分';
 window.scrollTo(0,0);
 if(bookPage)book(name,p);
 if(k==='read'){
  if(s){try{loadText(decodeURIComponent(s),p==='f')}catch{analyze()}}else analyze()
 }
 if(k==='lex'){
  cats.value=q.value=cv='';
  if(p==='part'&&Object.hasOwn(Parts,s))cv=s;
  else if(p&&Reader.entry(p))q.value=p;
  search(p?'':'wi');if(p&&p!=='part'&&innerWidth<941)id('entry').scrollIntoView()
 }
 if(k==='parts')part(p)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.sense!==undefined)tune(+d.sense);
 if(d.sample!==undefined){loadText(samples[d.sample]);if(innerWidth<941)id('input').scrollIntoView()}
 if(d.cv){try{history.replaceState(null,'','#parts/'+d.cv)}catch{}part(d.cv);if(innerWidth<941)id('part').scrollIntoView()}
 if(d.word){if(b.closest('#family'))location.hash='lex/'+d.word;else select(d.word,true)}
 if(b.id==='more'){const scroll=id('matches').scrollTop;limit+=60;matches();id('matches').scrollTop=scroll}
});
window.onhashchange=route;route()
})();
