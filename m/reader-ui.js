'use strict';
function readerUI({id,html,esc,args,ready}){
 const group=id('group'),example=id('example'),input=id('input'),plugins=[];
 const structural={na:'开组',ni:'闭组或回括',no:'轻读，实体空位，同组同指',ne:'分句',nane:'开始语篇段落',neni:'结束语篇段落',i:'轻读，紧缩前后两词',u:'轻读，紧缩前后两词'};
 const gloss=t=>{
  const x=Reader.entry(t.w),word=esc(t.w);
  if(t.foreign)return '<div><code>i</code><span>音译词后轻读 ʔi，紧缩两项</span></div>';
  if(t.joined)return '<div><code>'+word+'</code><span>轻读连接元音 · <a href="lex.html?word='+encodeURIComponent(t.joined)+'">'+esc(t.joined)+'</a></span></div>';
  if(t.w==='no')return '<div><a href="lex.html?word=no">no</a><span>'+structural.no+'</span></div>';
  if(Reader.localMarks.has(t.w)){
   const target=t.target==='pigi'?'动作实例 r':'对象 x';
   return '<div><a href="lex.html?word='+word+'">'+word+'</a><span>'+(t.w==='neu'?'很 · taduta':'就地修饰')+'<br><small>'+target+' · '+esc(t.target)+'</small></span></div>'
  }
  if(t.kind){
   const role={o:'由名取指',a:'借作实词',e:'字面文本'}[t.kind];
   if(t.spelling){
    const v=t.spelling;
    return '<div><a href="spell.html?text='+encodeURIComponent(v.source)+'">'+esc(v.source)+'</a><span>'+role+'<br>'+esc(v.long.join(' '))+(v.short?'<br><small>短读　'+esc(v.short.join(' '))+'</small>':'')+'</span></div>'
   }
   return '<div><code>'+word+'</code><span>'+role+(t.stress?' · '+esc(t.stress):' · 原样串')+'</span></div>'
  }
  const num=t.numeral||Numerals.lookup(t.w);
  if(num)return '<div><a href="lex.html?word='+word+'">'+esc(t.raw||t.w)+'</a><span>'+esc(num.kind+' · '+num.display)+'<br><code>'+word+'</code><br><small>'+esc(num.stress)+'</small></span></div>';
  if(!x)return '<div><code>'+word+'</code><span>'+esc(structural[t.w])+'</span></div>';
  return '<div><a href="lex.html?word='+word+'#w-'+word+'">'+esc(t.short||t.w)+'</a><span>'+esc(x.meaning)+' <small>'+esc(Logic.foldLabel(x.primitive||t.w)||x.type)+'</small>'+(t.w.includes('-n-')?'<br>'+esc(Reader.stress(t.w)):'')+'</span></div>'
 };
 function render(){
  const s=input.value,stream=[],compact=id('compact').checked;
  id('compact').disabled=!id('logicPlugin').checked;
  let raw,out='';
  html('gloss','');
  try{
   const rows=Reader.scan(s,stream);
   raw=Reader.groupText(rows);
   html('gloss',stream.map(gloss).join(''));
   const seen=new Map();
   for(const t of stream)if(t.numeral)seen.set(t.raw,t.numeral);
   if(seen.size)out+='<div class="fold"><b>数字读法</b><small>首拍重读 · <a href="learn.html#s10">第十课</a></small><div>'+
    [...seen].map(([label,v])=>'<code><a href="lex.html?word='+v.word+'">'+esc(label===v.word?v.display:label)+'</a>　'+esc(v.stress)+'</code>').join('')+'</div></div>'
  }catch(err){html('out','<div class="err">'+esc(err.message)+'</div>');return}
  const single=raw.length===1&&raw[0],head=single&&(single.head||single);
  const operator=head&&head.w&&!head.kind&&Reader.entry(head.w);
  const numeric=operator&&['数字与数制','算术与比较','量与单位'].includes(operator.topic)&&stream.some(t=>t.numeral||Numerals.names.has(t.w));
  const fragment=id('fragment').checked||!!numeric,alternate=id('alternate').checked;
  let r;
  if(id('logicPlugin').checked){
   try{
    r=Logic.analyze(s,{fragment,alternate,compact});
    r.steps.forEach((step,i)=>{
     for(const f of step.folds){
      const subject=f.word==='gime'?'同一对象 x':'同一实例 r';
      const caption=(r.steps.length>1?'第 '+(i+1)+' 句　':'')+subject+(f.word==='pime'?' · 角色或关系 → 值':f.pairs?' · 关系 → 值':' · 性质');
      out+='<div class="fold"><b>'+esc(f.name)+'</b><small>'+caption+'</small><div>'+f.items.map((item,k)=>'<code>'+(f.lifted[k]?'<small>角色</small> ':'')+item.map(esc).join(' → ')+'</code>').join('')+'</div></div>'
     }
    });
    const caption=numeric&&r.steps[0].type==='e'?'数值表达式 · e':
     compact&&r.formula.includes('°')?'逻辑式　·　° 省略局部实例，共用的 r 仍显示':'逻辑式';
    out+='<div class="formula"><small>'+caption+'</small>'+esc(r.formula)+'</div>';
    for(const alert of r.alerts)out+='<p class="err">'+esc(alert)+'</p>'
   }catch(err){out+='<div class="err">逻辑解析 · '+esc(err.message)+'</div>'}
  }
  if(id('mathPlugin').checked){
   try{
    const lines=MathView.analyze(raw);
    if(lines.length)out+='<div class="tree math"><small>数学解析 · 数值仅供参考</small>'+lines.map(line=>'<code>'+esc(line)+'</code>').join('')+'</div>';
    else if(!id('logicPlugin').checked)out+='<small>没有识别到数学表达式。</small>'
   }catch(err){if(!id('logicPlugin').checked||r)out+='<p class="err">数学解析 · '+esc(err.message)+'</p>'}
  }
  for(const plug of plugins){
   if(!plug.box.checked)continue;
   const matches=stream.filter(t=>!t.kind&&plug.notes.has(t.w));
   out+='<div class="tree"><small>'+esc(plug.name)+'</small>'+
    (matches.length?matches.map(t=>'<p>'+esc(t.w)+' · '+esc(plug.notes.get(t.w))+'</p>').join(''):'没有匹配的词。')+'</div>'
  }
  let n=0;
  out+='<h3>分组树　<small>中心在括号内排第一</small></h3>';
  for(const row of raw){
   if(row.edge){out+='<p class="boundary">'+row.edge+' · '+structural[row.edge]+'</p>';continue}
   const step=r&&r.steps[n++];
   out+='<div class="tree">'+(step?'<small>'+n+'　/　'+esc(step.type)+(step.reply?'　回应第 '+step.reply+' 轮':'')+'</small>':'')+'<code>'+esc(Reader.tree(row))+'</code></div>'
  }
  if(r){
   if(r.log.length)out+='<details open><summary>组合步骤</summary><ol>'+r.log.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details>';
   const labels=Object.entries(r.labels);
   if(labels.length)out+='<p>可及标签　'+labels.map(([w,v])=>esc(w)+' = '+esc(v)).join('　')+'</p>'
  }
  html('out',out)
 }
 function choices(){
  example.options.length=0;example.add(new Option('选择例句或自行输入',''));
  let last,section;
  for(const [number,topic,label] of corpus){
   if(group.value&&group.value!==topic)continue;
   if(last!==topic){
    section=document.createElement('optgroup');section.label=topic;example.appendChild(section);last=topic
   }
   section.appendChild(new Option(number+' · '+label,String(number)))
  }
 }
 const groups=new Map();
 for(const [,topic] of corpus)groups.set(topic,(groups.get(topic)||0)+1);
 for(const [name,count] of groups)group.add(new Option(name+' · '+count,name));
 group.onchange=choices;choices();
 function load(s,fragment,alternate,label){
  input.value=s;id('fragment').checked=!!fragment;id('alternate').checked=!!alternate;
  id('caption').textContent=label||'';render()
 }
 example.onchange=()=>{
  const item=corpus.find(x=>x[0]===+example.value);
  if(item)load(item[3],false,item[4],item[1]+' · '+item[2])
 };
 html('samples',samples.map(([label,s],i)=>'<button data-sample="'+i+'"><small>'+label+'</small><code>'+esc(s)+'</code></button>').join(''));
 id('samples').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const [label,s]=samples[b.dataset.sample];example.value='';load(s,false,false,label);
  if(innerWidth<941)input.scrollIntoView()
 };
 id('install').onclick=()=>id('pluginFile').click();
 id('pluginFile').onchange=()=>{
  const file=id('pluginFile').files[0],status=id('pluginStatus');
  if(!file)return;
  id('pluginFile').value='';
  if(file.size>250000){status.textContent='插件最大为 250 KB';return}
  const reader=new FileReader();
  reader.onerror=()=>status.textContent='文件读取失败';
  reader.onload=()=>{
   try{
    const {name,notes}=JSON.parse(reader.result);
    if(typeof name!=='string'||!name.trim()||name.length>50||!notes||typeof notes!=='object'||Array.isArray(notes))throw Error('请按样例填写 name 和 notes');
    const entries=Object.entries(notes);
    if(!entries.length||entries.some(([w,v])=>!/^([a-z]+)$/.test(w)||typeof v!=='string'||v.length>500))throw Error('批注需由小写词形和文字组成');
    if(plugins.some(p=>p.name===name))throw Error('已载入同名插件');
    const label=document.createElement('label'),box=document.createElement('input');
    box.type='checkbox';box.checked=true;box.onchange=render;
    label.appendChild(box);label.appendChild(document.createTextNode(name));id('extensions').appendChild(label);
    plugins.push({name,notes:new Map(entries),box});status.textContent='已载入 '+entries.length+' 条批注';render()
   }catch(err){status.textContent=err.message}
  };
  reader.readAsText(file)
 };
 for(const k of ['logicPlugin','mathPlugin','fragment','alternate','compact'])id(k).onchange=render;
 document.addEventListener('click',e=>{if(!id('plugins').contains(e.target))id('plugins').open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')id('plugins').open=false});
 id('analyze').onclick=render;
 input.oninput=()=>{html('out','');html('gloss','');example.value='';id('caption').textContent=''};
 input.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter')render()};
 if(args.has('example'))example.value=args.get('example');
 if(example.value&&!args.has('text'))example.onchange();
 else load(args.get('text')||input.value,args.get('fragment')==='1',args.get('alternate')==='1');
 ready()
}
