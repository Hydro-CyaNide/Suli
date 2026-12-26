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
    const labels={polar:'Yes/no question',wh:'Wh-question',pair:'Pair question',choice:'Choice question',affirm:'Affirm',deny:'Deny',
      acknowledge:'Acknowledge',accept:'Accept',decline:'Decline',assert:'Assert',propose:'Propose',command:'Command',
      request:'Request',promise:'Promise',wish:'Wish',answer:'Answer',firstChoice:'First option',secondChoice:'Second option',
      unknown:'Unknown',repeatRequest:'Please repeat',greet:'Greeting',farewell:'Farewell',thank:'Thanks',apologize:'Apology',
      congratulate:'Congratulations',welcomeReply:'You’re welcome',reassure:'No problem',surprise:'Surprise',realization:'Realization',
      pain:'Pain',disgust:'Disgust',amusement:'Laughter',hesitation:'Hesitation',doubt:'Doubt',relief:'Relief',
      admiration:'Admiration',opaque:'Unexpanded act'};
    for(const r of data.turns){
      const row=element('div','', 'utterance');
      row.append(element('strong',r.id+'　'+(Object.hasOwn(labels,r.question||r.kind)?labels[r.question||r.kind]:r.kind)));
      if(r.speaker) row.append(element('span',show(r.speaker)+' → '+show(r.addressee)));
      if(r.replyTo) row.append(element('span','Reply to '+r.replyTo));
      if(r.pending) row.append(element('span','Pending'));
      if(r.undertaking||r.commitment) row.append(element('code',(r.undertaking?'Undertaking · ':'Commitment · ')+show(r.undertaking||r.commitment)));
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
    tudi:'by inference',mudu:'compose relations',kali:'report yesterday',lihi:'report today',feso:'report tomorrow',meti:'joint proposal',
    hiyu:'we (inclusive)',hiwi:'we (exclusive)',hoti:'pronoun A',hofu:'pronoun B',hoki:'pronoun C',
    hosu:'pronoun D',homi:'pronoun E',hobu:'pronoun F',tete:'bind a pronoun',liyu:'introduce a referent',
    tehu:'every',fuyu:'over half',tomi:'at least one',sole:'none',fako:'exactly one',mufo:'weak universal',gaya:'the unique',
    leye:'exactly n',fida:'at least n',sowa:'at most n',gile:'more than n',foke:'fewer than n',
    dumo:'count both sides',sosu:'count in one instance',losa:'identical to',tufa:'if … then …',sude:'unless',
    befu:'any property',fipe:'for every related object',bigu:'all relations',bife:'any relation',gahi:'related to',topo:'about',pewe:'corresponds to',dipe:'depends on',feta:'affects',mebu:'member of',dele:'represents',kado:'class standard',kapi:'in class',degi:'more',depo:'top rank',duba:'suspected',kipo:'imitation',boga:'impostor',piba:'called',titu:'in title',fobi:'in the story',kosanpehi:'murderer',bupu:'shared subject',beke:'all properties',fupe:'both properties',tife:'swap arguments',fike:'restrict by relation',taso:'either property',bewi:'property difference',kahu:'both relations',
    lule:'reflexive',fohi:'instance property',meba:'instance relation',gami:'expose instance',
    beho:'outer report',hemi:'speaker',hehu:'addressee',heta:'speech time',hewa:'speech location',
    telo:'time span',kawo:'half-open interval',meha:'calendar day',doga:'shift back',miyo:'shift forward',
    kuga:'within interval',bule:'elapsed time',febi:'in the past',gegu:'in the future',moti:'at speech time',
    pele:'at a given time',mufe:'speech time',saka:'reference time',mepo:'throughout',sibo:'until',laho:'since',
    liho:'occurrence rate',lofi:'knowledge base',dake:'goal base',geya:'unavoidable',lali:'join digits',
    paso:'greater than',sake:'divides',sefi:'abstract a function',pepu:'Yes/no question',pahe:'Wh-question',miye:'Pair question',
    fuho:'Choice question',suya:'Request',duwo:'directive',goda:'Promise',meti:'Propose',bumi:'report an act',
    lewe:'Affirm',gihu:'Deny',muwi:'Accept',lagu:'Decline',pada:'turn by number',fasu:'turn content',
    gito:'physical pain',dela:'select n members',kitu:'each member',guwa:'select multiple members'
  };
  function basicMeaning(entry){
    if(Object.hasOwn(shortMeanings,entry.word))return shortMeanings[entry.word];
    const gloss=(entry.gloss||'').trim();
    return gloss.split(/[(,.;/]/,1)[0].trim() || gloss || 'registered';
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
    $('heading').textContent=passage.checked?'Discourse analysis':'Sentence analysis';
    $('prompt').textContent=passage.checked?'Discourse · separate sentences with a period, exclamation mark, ne or a line break':'Enter a Suli sentence';
    $('copy').textContent = 'Copy';
    $('derivations').hidden=true;
    $('dialog').hidden=true;$('turns').replaceChildren();
    const definitions=new Map();
    const data = {source:text};
    try {
      const {lines:sentences,layout}=parts(text),parsed=sentences.map(S.parseDetails);
      if(layout)data.layout=layout;
      const showEdge=x=>$('tokens').append(element('span',x==='na'?'Open · na ne':'Close · ne ni','token particle'));
      for(const i of layout||sentences.keys()) {
        if(typeof i!=='number'){showEdge(i);continue;}
        const s=sentences[i];
        const retro=new Set(parsed[i].brackets.prefix);
        if(passage.checked) $('tokens').append(element('b',String(i+1),'number'));
      for (const {text:w,kind,value,start} of S.tokenize(s)) {
        if(kind==='text') {
          const token=element('span','','token literal');
          token.append(element('b',w),'Literal · '+Array.from(value).length+' code points');
          token.title='Text e · no dictionary lookup or pronoun resolution inside';
          $('tokens').append(token);
          continue;
        }
        const rule=dict.get(w);
        const entry = kind==='word' && rule?.entry;
        if(rule?.enabled&&rule.template) definitions.set(w,w+'  '+rule.entry.type+'  '+rule.template);
        const label = kind==='link'?'pair link':kind==='name'?'name · e':kind==='loan'?'loan · inferred':w==='na'?'open group':w==='ni'?(retro.has(start)?'group from start':'close group'):'';
        const token = element(entry?'button':'span','', 'token '+(label?'particle':entry?'':'miss'));
        const meaning=label || (entry?basicMeaning(entry):'inferred');
        token.append(element('b',w),meaning);
        if(entry){
          token.type='button';
          token.title='Look up '+w;
          token.setAttribute('aria-label',w+', '+meaning+', view entry');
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
          if(b.prefix.length)parts.push('At start, supply '+b.prefix.length+' × na');
          if(b.suffix.length)parts.push('At end, supply '+b.suffix.length+' × ni');
          return parts.length?(passage.checked?'Sentence '+(j+1)+' · ':'')+parts.join(', ')+'\n'+b.restored:'';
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
      if(semantic.some(lifted))definitions.set('pointwise','Property modifier · P F → λx.F(P(x)) · Fix the referent before applying the operator.');
      if(data.semanticTree)definitions.set('semantic','Semantic input · '+data.semanticTree.join(' / '));
      $('rules').textContent=[...definitions.values()].join('\n');
      $('derivations').hidden=!definitions.size;
      $('formula').textContent = $('compact').checked?data.compact:data.formula;
      $('notation').textContent = $('compact').checked ?
        '° hides a local instance r. Propositions have truth values. Entity expressions supply a value v. Clear Compact for the full formula.' :
        'r denotes a relation instance, v an entity output and x a quantified entity. Variables are local to their binding scope.';
      if(data.turns) $('notation').textContent+=' u denotes a turn and Time(u) its utterance time.';
      else if(data.formula.includes('@[')) $('notation').textContent+=' S is the narrator’s speech time. @[t] evaluates the proposition at t.';
      if(data.formula.includes('PRE[')) $('notation').textContent+=' PRE[background](assertion) records the presupposition separately.';
      if(data.general && data.general!==data.compact) $('general').textContent='General form · '+data.general;
      if(data.inferred?.length) $('inferred').textContent='Inferred here · '+data.inferred.map(x=>x.word+' · '+x.type).join('　');
      if(data.warnings?.length) $('error').textContent='Incomplete type check or expansion. Showing the general form. '+data.warnings.join('　');
      const refs=Object.entries(data.referents);
      if(refs.length||passage.checked) $('refs').textContent='Available referents · '+(refs.map(([k,v])=>k+' → '+v).join('　')||'none');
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
      meaning.append(x.gloss||x.formula||x.expand||x.symbol||'Custom words');
      button.append(element('b',x.word),element('small',x.type||'inferred'),meaning);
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
    if (!visible.length) $('words').append('No matching entries.');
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
    passage.checked = examples[index][2]==='Discourse';
    if(examples[index][2]!=='Conversation'&&speechDemo) {
      if($('mod-speech').checked) $('mod-speech').click();
      speechDemo=false;
    }
    if(examples[index][2]==='Conversation') {
      if(!$('mod-speech').checked) speechDemo=true;
      enableDialogue();

    }
    $('fragment').disabled=!$('strict').checked||passage.checked;
    if(passage.checked) $('fragment').checked=false;
    update();
  }
  option.add(new Option('Write your own or pick an example',''));
  const groups=new Map();
  examples.forEach(([label,,section],i)=>{
    if(!groups.has(section)) {
      const block=element('optgroup','');
      block.label=section; groups.set(section,block);option.append(block);
    }
    groups.get(section).append(new Option((i+1)+'　'+label,i));
  });
  for(const name of new Set(words.map(w=>w.group))) group.add(new Option(name,name));
  group.add(new Option('Custom words','Custom words'));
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
  for(const [label,i] of [['Basics',3],['Scope',0],['Instances',77],['Reference',41],['Tense and aspect',127],['Modality',144],['Math',97],['Reports',117],['Discourse',SuliExamples.length],['Dialogue',firstSpeech+2]]){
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
      $('copy').textContent = 'Copied';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren($('formula'));
      $('copy').textContent = 'Copy manually';
    }
  };
  $('compact').checked=true;
  $('strict').checked=false;
  SuliEditor({$,L,S,refresh(d){
    dict=d;
    if(!d.mods.includes('speech')) $('alternate').checked=false;
    words=Array.from(dict.values(),x=>({...x.entry,group:x.entry.group||'Custom words'}));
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


