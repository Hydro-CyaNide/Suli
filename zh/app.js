'use strict';
(() => {
  const $ = id=>document.getElementById(id);
  const S = SuliSyntax, L = SuliLogic;
  let words = [...SuliWords],dict;
  const examples = SuliExamples.concat(SuliExamples.passages,SuliExamples.speech,SuliExamples.daily,SuliExamples.blocks);
  const firstSpeech=SuliExamples.length+SuliExamples.passages.length;
  function enableDialogue(){
    $('passage').checked=true;
    for(const mod of ['logic','speech']) if(!$('mod-'+mod).checked) $('mod-'+mod).click();
    $('alternate').checked=true;
    $('fragment').checked=false;
    $('fragment').disabled=true;
  }
  function showTurns(data){
    if(!data.turns) return;
    $('dialog').hidden=false;
    const show=x=>L.render(x,$('compact').checked);
    const labels={polar:'是非问',wh:'特指问',pair:'双项问',choice:'选择问',affirm:'肯定',deny:'否定',
      acknowledge:'收到',accept:'接受',decline:'拒绝',assert:'断言',propose:'共同提议',command:'命令',
      request:'请求',promise:'承诺',wish:'祝愿',answer:'回答',firstChoice:'前项',secondChoice:'后项',
      unknown:'不知道',repeatRequest:'请重复',greet:'问候',farewell:'告别',thank:'道谢',apologize:'道歉',
      congratulate:'恭喜',welcomeReply:'不客气',reassure:'没关系',surprise:'惊讶',realization:'恍然',
      pain:'疼痛',disgust:'厌恶',amusement:'发笑',hesitation:'迟疑',doubt:'疑惑',relief:'释然',
      admiration:'赞叹',opaque:'未展开的行为'};
    for(const r of data.turns){
      const row=element('div','', 'utterance');
      row.append(element('strong',r.id+'　'+(Object.hasOwn(labels,r.question||r.kind)?labels[r.question||r.kind]:r.kind)));
      if(r.speaker) row.append(element('span',show(r.speaker)+' → '+show(r.addressee)));
      if(r.replyTo) row.append(element('span','回应 '+r.replyTo));
      if(r.pending) row.append(element('span','待匹配'));
      if(r.undertaking||r.commitment) row.append(element('code',(r.undertaking?'履行承诺　':'命题承诺　')+show(r.undertaking||r.commitment)));
      $('turns').append(row);
    }
    $('pending').textContent=(data.diagnostics||[]).join('　');
  }
  const passage=$('passage'), group=$('group');
  const pages={navLab:'lab',navLex:'lex',navGuide:'guide'};
  let lookup=null;
  function go(id){
    if(id!=='lex' && lookup){
      const {query,category,hints,scroll}=lookup;
      lookup=null;
      $('query').value=query;
      group.value=category;
      $('withHint').checked=hints;
      displayWords();
      $('words').scrollTop=scroll;
    }
    for(const [button,page] of Object.entries(pages)){
      $(page).hidden=id!==page;
      $(button).setAttribute('aria-current',id===page?'page':'false');
    }
    if(id==='lex')$('query').focus();
    if(id==='lab')$('source').focus();
  }
  for(const [id,page] of Object.entries(pages))$(id).onclick=()=>go(page);
  for(const name of ['settings','tools']){
    const btn=$(name+'Button');
    btn.onclick=()=>{
      $(name).hidden=!$(name).hidden;
      btn.setAttribute('aria-expanded',String(!$(name).hidden));
    };
  }
  $('register').onclick=()=>{$('editor').open=!$('editor').open;};
  const parts=text=>passage.checked?S.passage(text):{lines:[text]};
  const source = $('source');
  const option = $('examples');
  function element(tag,text,cls='') {
    const el = document.createElement(tag);
    el.textContent = text;
    el.className = cls;
    return el;
  }
  // Short labels are for reading the sentence. The dictionary keeps the full definitions.
  const shortMeanings={
    hiyu:'我们（含你）',hiwi:'我们（不含你）',hoti:'代词甲',hofu:'代词乙',hoki:'代词丙',
    hosu:'代词丁',homi:'代词戊',hobu:'代词己',tete:'绑定代词',liyu:'引入对象',
    tehu:'每个都',fuyu:'过半',tomi:'至少一个',sole:'没有一个',fako:'恰有一个',mufo:'全称弱读',gaya:'唯一的',
    leye:'恰好 n 个',fida:'至少 n 个',sowa:'至多 n 个',gile:'多于 n 个',foke:'少于 n 个',
    dumo:'两端分别计数',sosu:'同一实例两端计数',losa:'同一对象',tufa:'如果…就…',sude:'除非',
    sala:'且',boma:'或',sayo:'列举成集',befu:'多项性质析取',fipe:'对所有相关对象',bigu:'多项关系合取',bife:'多项关系析取',gahi:'有关',topo:'关于',pewe:'对应',dipe:'依赖',feta:'影响',mebu:'是成员',dele:'代表',kado:'按类别评价',kapi:'类内评价',degi:'更',depo:'居首',duba:'疑似',kipo:'仿制',boga:'冒充',piba:'被称作',titu:'名义上',fobi:'故事中',kosanpehi:'凶手',bupu:'共享主项',beke:'多项性质合取',fupe:'性质合取',tife:'互换两项',fike:'关系限定',taso:'性质析取',bewi:'性质差',kahu:'关系合取',
    lule:'自身关系',fohi:'实例性质限定',meba:'实例关系限定',gami:'实例化为对象',
    beho:'上层转述语境',hemi:'发话者',hehu:'受话者',heta:'发话时刻',hewa:'发话地点',
    telo:'实例时间范围',kawo:'左闭右开区间',meha:'所在日',doga:'往前推',miyo:'往后推',
    kuga:'全程在区间内',bule:'已持续',febi:'过去某时',gegu:'将来某时',moti:'在发话时',
    pele:'在指定时间',mufe:'发话时间',saka:'参照时间',mepo:'区间内始终',sibo:'直到',laho:'自从',
    liho:'成立比例',lofi:'知识依据',dake:'目标依据',geya:'不可避免',lali:'拼接数字',
    paso:'严格大于',sake:'整除',sefi:'函数抽象',pepu:'是非问',pahe:'特指问',miye:'双项问',
    fuho:'选择问',suya:'请求',duwo:'指令',goda:'承诺',meti:'共同提议',bumi:'转报言语行为',
    lewe:'肯定',gihu:'否定',muwi:'接受',lagu:'拒绝',pada:'指定序号的话语',fasu:'话语内容',
    gito:'身体疼痛',dela:'选取 n 个成员',kitu:'每个成员都',guwa:'选取多个成员'
  };
  function basicMeaning(entry){
    if(Object.hasOwn(shortMeanings,entry.word))return shortMeanings[entry.word];
    const gloss=(entry.gloss||'').trim();
    return gloss.split(/[（(，。；／]/,1)[0].trim() || gloss || '已登录';
  }
  function lookUpWord(word){
    lookup={word,query:$('query').value,category:group.value,hints:$('withHint').checked,scroll:$('words').scrollTop};
    $('query').value=word;
    group.value='';
    $('withHint').checked=false;
    displayWords();
    go('lex');
    $('backToParse').focus();
  }
  $('backToParse').onclick=()=>go('lab');
  function showTree(n,head=false) {
    if (n.kind==='text') return $('tree').append(element('span',S.tree(n),'literal'));
    if (n.kind==='word') return $('tree').append(element(head?'strong':'span',n.text));
    $('tree').append('(');
    showTree(n.head,true);
    for (const a of n.args) { $('tree').append(' '); showTree(a); }
    $('tree').append(')');
  }
  function update() {
    const text = source.value;
    for (const key of ['tokens','brackets','general','inferred','error','tree','sort','formula','notation','refs','json']) $(key).replaceChildren();
    $('copy').disabled = $('complete').disabled = true;
    $('literal-tools').hidden=true;
    $('heading').textContent=passage.checked?'语篇解析':'句子解析';
    $('prompt').textContent=passage.checked?'语篇 · 按句号、叹号、ne 或换行分句':'输入素理语';
    $('copy').textContent = '复制';
    $('derivations').hidden=true;
    $('dialog').hidden=true;$('turns').replaceChildren();
    const definitions=new Map();
    const data = {source:text};
    try {
      const {lines:sentences,layout}=parts(text),parsed=sentences.map(S.parseDetails);
      if(layout)data.layout=layout;
      const showEdge=x=>$('tokens').append(element('span',x==='na'?'段首 · na ne':'段尾 · ne ni','token particle'));
      for(const i of layout||sentences.keys()) {
        if(typeof i!=='number'){showEdge(i);continue;}
        const s=sentences[i];
        const retro=new Set(parsed[i].brackets.prefix);
        if(passage.checked) $('tokens').append(element('b',String(i+1),'number'));
      for (const {text:w,kind,value,start} of S.tokenize(s)) {
        if(kind==='text') {
          const token=element('span','','token literal');
          token.append(element('b',w),'原文 · '+Array.from(value).length+' 个码点');
          token.title='文本 e · 不查词典，不解析内部代词';
          $('tokens').append(token);
          continue;
        }
        const rule=dict.get(w);
        const entry = kind==='word' && rule?.entry;
        if(rule?.enabled&&rule.template) definitions.set(w,w+'  '+rule.entry.type+'  '+rule.template);
        const label = kind==='link'?'组内连接':kind==='name'?'名称 · e':kind==='loan'?'借词 · 推断':w==='na'?'开组':w==='ni'?(retro.has(start)?'句首回括':'闭组'):'';
        const token = element(entry?'button':'span','', 'token '+(label?'particle':entry?'':'miss'));
        const meaning=label || (entry?basicMeaning(entry):'自动推断');
        token.append(element('b',w),meaning);
        if(entry){
          token.type='button';
          token.title='查看词典中的 '+w;
          token.setAttribute('aria-label',w+'，'+meaning+'，查看词典');
          token.onclick=()=>lookUpWord(w);
        }else token.title=meaning;
        $('tokens').append(token);
      }
      }
      const asts=parsed.map(p=>p.ast);
      const info=parsed.map(p=>p.brackets);
      if(info.some(b=>b.prefix.length||b.suffix.length)){
        data.brackets=info;
        $('brackets').textContent=info.map((b,j)=>{
          const parts=[];
          if(b.prefix.length)parts.push('句首补 '+b.prefix.length+' 个 na');
          if(b.suffix.length)parts.push('句末补 '+b.suffix.length+' 个 ni');
          return parts.length?(passage.checked?'第 '+(j+1)+' 句　':'')+parts.join('，')+'\n'+b.restored:'';
        }).filter(Boolean).join('\n');
      }
      const semantic=asts.map(a=>L.elaborate(a,dict));
      if(semantic.some((a,i)=>S.tree(a)!==S.tree(asts[i])))data.semanticTree=semantic.map(S.tree);
      data.ast = passage.checked?asts:asts[0];
      data.full = S.spellPassage(asts,layout,'written','.\n');
      data.oral = S.spellPassage(asts,layout,'oral','.\n');
      $('literal-tools').hidden=data.oral===data.full;
      asts.forEach((a,i)=>{if(i) $('tree').append(element('br',''));showTree(a);});
      $('complete').disabled = false;
      Object.assign(data,passage.checked?L.discourse(asts,dict,{layout,alternate:$('alternate').checked}):L.translate(data.ast,dict,{fragment:$('fragment').checked}));
      showTurns(data);
      $('sort').textContent = data.type;
      const lifted=a=>a.kind==='apply'&&(a.pointwise||lifted(a.head)||a.args.some(lifted));
      if(semantic.some(lifted))definitions.set('pointwise','性质修饰　P F → λx.F(P(x))　先固定对象，再对它的性质使用命题算子。');
      if(data.semanticTree)definitions.set('semantic','语义输入　'+data.semanticTree.join(' / '));
      $('rules').textContent=[...definitions.values()].join('\n');
      $('derivations').hidden=!definitions.size;
      $('formula').textContent = $('compact').checked?data.compact:data.formula;
      $('notation').textContent = $('compact').checked ?
        '° 隐藏局部实例 r。命题取真假，实体词取输出值 v。取消简写可查看完整式。' :
        'r 表示关系实例，v 表示实体词的输出值，x 表示量化对象。变量只在所属绑定范围内有效。';
      if(data.turns) $('notation').textContent+=' u 表示话轮，Time(u) 是该次发话时间。';
      else if(data.formula.includes('@[')) $('notation').textContent+=' S 为叙述者发话时间，@[t] 在 t 判断命题。';
      if(data.formula.includes('PRE[')) $('notation').textContent+=' PRE[背景](断言) 单独保留预设。';
      if(data.general && data.general!==data.compact) $('general').textContent='一般式　'+data.general;
      if(data.inferred?.length) $('inferred').textContent='本次推断　'+data.inferred.map(x=>x.word+' · '+x.type).join('　');
      if(data.warnings?.length) $('error').textContent='未完成类型检查或展开，保留一般式。'+data.warnings.join('　');
      const refs=Object.entries(data.referents);
      if(refs.length||passage.checked) $('refs').textContent='后文可回指　'+(refs.map(([k,v])=>k+' → '+v).join('　')||'无');
      $('copy').disabled = false;
    } catch (e) {
      data.error = e.message;
      $('error').textContent = e.message;
      $('formula').textContent = '—';
    }
    $('json').textContent = JSON.stringify(data,null,2);
  }
  const signOf=x=>Object.hasOwn(SuliSymbols,x.word)?SuliSymbols[x.word]:'';
  const symbolQuery=s=>s.replaceAll('∑','Σ').replaceAll('∏','Π').replaceAll('÷','/').replaceAll('-','−');
  function displayWords() {
    const q = $('query').value.trim(),symbol=symbolQuery(q);
    $('words').replaceChildren();
    $('backToParse').hidden=!lookup;
    // Derived forms are available by exact spelling or a token click.
    const match=dict.get((lookup?.word||q).toLowerCase());
    const entries=match?.derived?[match.entry]:words;
    const visible = lookup ? entries.filter(x=>x.word===lookup.word) : entries.filter(x=>(!$('withHint').checked||Object.hasOwn(SuliHints,x.word)) && (!group.value||x.group===group.value) &&
      (signOf(x).includes(symbol) || x.word.includes(q.toLowerCase()) || (Object.hasOwn(SuliHints,x.word)?SuliHints[x.word]:'').toLowerCase().includes(q.toLowerCase()) || (x.gloss||'').includes(q) || x.type===q || x.op===q || x.mod===q || x.formula?.includes(q) || x.expand?.includes(q)));
    $('count').textContent = visible.length+' / '+words.length;
    for (const x of visible) {
      const button = element('button','');
      button.title=[x.group,x.mod,x.formula||x.expand||x.symbol||x.op].filter(Boolean).join(' · ');
      const meaning=element('span',''),sign=signOf(x);
      if(sign)meaning.append(element('span',sign,'symbol'));
      meaning.append(x.gloss||x.formula||x.expand||x.symbol||'自定义词');
      button.append(element('b',x.word),element('small',x.type||'推断'),meaning);
      button.append(element('span',Object.hasOwn(SuliHints,x.word)?SuliHints[x.word]:'—','mnemonic'));
      button.onclick = ()=>{
        const a = source.selectionStart,b = source.selectionEnd;
        const left = /\S$/.test(source.value.slice(0,a))?' ':'';
        const right = /^\S/.test(source.value.slice(b))?' ':'';
        go('lab');
        source.setRangeText(left+x.word+right,a,b,'end');
        source.focus();
        edit();
      };
      $('words').append(button);
    }
    if (!visible.length) $('words').append('没有匹配词。');
    $('words').scrollTop = 0;
  }
  function edit(){option.value='';update();}
  let speechDemo=false;
  function choose(i){
    const index = (i+examples.length)%examples.length;
    option.value = String(index);
    source.value = examples[index][1];
    for(const id of ['logic','math'])if(!$('mod-'+id).checked)$('mod-'+id).click();
    $('alternate').checked=false;
    passage.checked = examples[index][2]==='语篇';
    if(examples[index][2]!=='交际'&&speechDemo) {
      if($('mod-speech').checked) $('mod-speech').click();
      speechDemo=false;
    }
    if(examples[index][2]==='交际') {
      if(!$('mod-speech').checked) speechDemo=true;
      enableDialogue();

    }
    $('fragment').disabled=!$('strict').checked||passage.checked;
    if(passage.checked) $('fragment').checked=false;
    update();
  }
  option.add(new Option('自由输入 · 选择例句',''));
  const groups=new Map();
  examples.forEach(([label,,section],i)=>{
    if(!groups.has(section)) {
      const block=element('optgroup','');
      block.label=section; groups.set(section,block);option.append(block);
    }
    groups.get(section).append(new Option((i+1)+'　'+label,i));
  });
  for(const name of new Set(words.map(w=>w.group))) group.add(new Option(name,name));
  group.add(new Option('自定义词','自定义词'));
  group.onchange=$('query').oninput=$('withHint').onchange=()=>{lookup=null;displayWords();};
  $('alternate').onchange=()=>{if($('alternate').checked) enableDialogue();edit();};
  passage.onchange=()=>{
    if(!passage.checked) $('alternate').checked=false;
    $('fragment').disabled=!$('strict').checked||passage.checked;
    if(passage.checked) $('fragment').checked=false;
    edit();
  };
  option.onchange = ()=>{if (option.value!=='') choose(+option.value);};
  $('prev').onclick = ()=>choose(+option.value-1);
  $('next').onclick = ()=>choose(option.value===''?0:+option.value+1);
  for(const [label,i] of [['基本句',3],['量化与辖域',0],['实例与角色',77],['回指',41],['时体',127],['情态',144],['数学',97],['转述',117],['语篇',SuliExamples.length],['对话',firstSpeech+2]]){
    const btn=element('button',label);
    btn.onclick=()=>choose(i);
    $('quick').append(btn);
  }
  $('compact').onchange = $('fragment').onchange = $('parse').onclick = update;
  source.oninput = edit;
  source.onkeydown = e=>{
    if (e.key==='Enter' && !e.shiftKey && !e.isComposing) {e.preventDefault();update();}
  };
  function convert(mode) {
    const {lines,layout}=parts(source.value);
    source.value=S.spellPassage(lines.map(S.parse),layout,mode,'.\n');
    update();
  }
  $('complete').onclick = $('written').onclick=()=>convert('written');
  $('oral').onclick=()=>convert('oral');
  $('quote').onclick=()=>{
    const a=source.selectionStart, b=source.selectionEnd;
    source.setRangeText(S.quoted(source.value.slice(a,b)),a,b,'end');
    if(a===b) source.setSelectionRange(a+1,a+1);
    source.focus();
    edit();
  };
  $('copy').onclick = async ()=>{
    try {
      await navigator.clipboard.writeText($('formula').textContent);
      $('copy').textContent = '已复制';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren($('formula'));
      $('copy').textContent = '请手动复制';
    }
  };
  $('compact').checked=true;
  $('strict').checked=false;
  SuliEditor({$,L,S,refresh(d){
    dict=d;
    if(!d.mods.includes('speech')) $('alternate').checked=false;
    words=Array.from(dict.values(),x=>({...x.entry,group:x.entry.group||'自定义词'}));
    displayWords();
    if(source.value.trim()) update();
  },example(text){
    source.value=text;passage.checked=false;$('alternate').checked=false;
    $('fragment').disabled=!$('strict').checked;
    edit();
  }});
  choose(3);
  if($('editor').open || globalThis.location?.hash==='#lex')go('lex');
})();
