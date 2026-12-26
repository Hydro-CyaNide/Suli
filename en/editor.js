'use strict';
function SuliEditor({$,L,S,refresh,example}) {
  const key='suli.en.full.entries';
  const names={logic:'Logic',math:'Math',speech:'Conversation'};
  let custom=[];
  const mods=()=>Array.from($('mods').querySelectorAll(':checked'),x=>x.value);
  const compile=(rows,selected=mods(),strict=$('strict').checked)=>
    L.dictionary([...SuliWords,...rows],{mods:selected,strict});
  function message(text,bad=false) {
    $('status').textContent=text;
    $('status').classList.toggle('invalid',bad);
    if(bad) $('editor').open=true;
  }
  function show(dict) {
    $('mode').textContent=dict.mods.length?'Active modules':'General semantics';
    $('fragment').disabled=!$('strict').checked||$('passage').checked;
    refresh(dict);
  }
  function change() { show(compile(custom)); }
  $('strict').onchange=change;
  function install(rows,persist=true,selected='') {
    // Validate the entire new dictionary, including forward references, before
    // replacing the working copy. Deleting a dependency must fail atomically.
    const checked=compile(rows,[]);
    const ids=mods().filter(id=>checked.available.includes(id));
    custom=rows.map(x=>checked.get(x.word).entry);
    $('mods').replaceChildren();
    $('moduleNames').replaceChildren();
    for(const id of checked.available) {
      const label=document.createElement('label'),box=document.createElement('input');
      box.type='checkbox';box.value=id;box.id='mod-'+id;
      box.checked=ids.includes(id);box.onchange=change;
      label.append(box,' '+(Object.hasOwn(names,id)?names[id]+' · ':'')+id);
      $('mods').append(label);
      $('moduleNames').append(new Option(id,id));
    }
    $('saved').replaceChildren(new Option('New entry',''));
    for(const x of custom) $('saved').add(new Option(x.word+'　'+(x.gloss||x.type||'inferred'),x.word));
    $('export').disabled=custom.length===0;
    fill(custom.find(x=>x.word===selected),true);
    show(compile(custom));
    if(persist) {
      try {
        localStorage.setItem(key,JSON.stringify(custom));
        message((selected?'Saved '+selected:'Updated')+', '+custom.length+' custom entries.');
      } catch { message('Storage is disabled. Changes apply here. Export a JSON backup.',true); }
    }
  }
  const showCombiner=()=>{ $('combiner').hidden=$('multi').value!=='by'; };
  $('multi').onchange=showCombiner;
  function fields() {
    const kind=$('kind').value;
    $('special').hidden=kind==='plain';
    $('scopeOption').hidden=!['expand','formula'].includes(kind);
    $('rulelabel').textContent=kind==='formula'?'Infix formula':kind==='expand'?'Expansion':kind==='op'?'Operator code':'Display symbol';
    $('rule').placeholder=kind==='formula'?'X#Y=Z':kind==='expand'?'mul($1,$1)':kind==='op'?'mul':'e.g. Bond';
    $('rulehint').textContent=kind==='formula'?'X, Y and Z refer to arguments 1–3. You can also use $1, $2 and so on. A new symbol # defaults to a binary function.':kind==='expand'?'Number arguments $1, $2 … in order. Nest operator codes or registered words. Write constants such as d1 directly.':
      kind==='op'?'Use an existing operator and signature.':'Define a logical node. Constants take no arguments. Infix operators take two.';
  }
  function fill(row={},edit=false) {
    const id=edit&&row.word?row.word:'';
    $('saved').value=id;
    $('remove').disabled=!id;
    $('word').readOnly=!!id;
    for(const f of ['word','type','gloss','mod','target']) $(f).value=row[f]||'';
    $('nuclear').checked=!!row.nuclear;
    $('multi').value=row.chain||(row.fold?.by?'by':row.fold?.min===2?'min':row.fold?'fold':'');
    $('combiner').value=row.fold?.by||'';
    showCombiner();
    const op=row.op==='-'?'':row.op;
    $('kind').value=row.formula?'formula':row.expand?'expand':op?'op':row.symbol?(row.style||'call'):'plain';
    $('rule').value=row.formula||row.expand||op||row.symbol||'';
    fields();
    message('');
  }
  function draft() {
    const read=id=>$(id).value.trim(), kind=read('kind');
    const row={word:read('word').toLowerCase(),gloss:read('gloss')};
    if(read('type')) row.type=read('type');
    if(['expand','formula'].includes(kind)&&$('nuclear').checked) row.nuclear=true;
    if(read('target')) row.target=read('target').toLowerCase();
    if(kind!=='plain') {
      const multi=read('multi');
      if(multi==='by')row.fold={by:read('combiner').toLowerCase()};
      if(multi==='fold')row.fold=true;
      if(multi==='min')row.fold={min:2};
      if(multi==='adjacent'||multi==='pairwise')row.chain=multi;
      row.mod=read('mod');
      if(kind==='expand'||kind==='op'||kind==='formula') row[kind]=read('rule');
      else Object.assign(row,{symbol:read('rule'),style:kind});
    }
    return row;
  }
  const others=()=>custom.filter(x=>x.word!==$('saved').value);
  $('kind').onchange=fields;
  $('saved').onchange=()=>fill(custom.find(x=>x.word===$('saved').value),true);
  for(const id of Object.keys(L.codes).sort()) {
    const {type,mod}=L.codes[id];
    $('codes').add(new Option(id+' · '+type+' · '+mod,id));
  }
  $('fill').onclick=()=>{
    const id=$('codes').value, {type,mod}=L.codes[id];
    $('kind').value='op';$('rule').value=id;$('type').value=type;$('mod').value=mod;fields();
  };
  function sample(button,word,type,gloss,mod,expand,source,kind='expand') {
    $(button).onclick=()=>{
      fill({word,type,gloss,mod,...(expand?{[kind]:expand}:{symbol:'Bond',style:'call'})});
      example(source);
      message(button==='viewset'?'First save and enable view, then select ② Read perspective.':
        button==='viewread'?'Save sopo first. The inner perspective should be belo and the result biye°(belo°).':'Sample loaded. Select Preview to test it.');
    };
  }
  sample('newact','pato','a','Welcome back','speech','act(welcomeBack)','pato');
  sample('hash','lapu','e>e>e>p','The new operation yields the third argument','math','X#Y=Z','fagi lapu kayo musa','formula');
  sample('linear','pape','e>e>p','The second argument is three times the first plus three','math','(X+1)*3=Y','fagi pape dulu','formula');
  sample('square','kupo','e>e','Square','math','mul($1,$1)','kayo kupo');
  sample('but','lupo','p>p>p','And not','logic','and($1,not($2))','na wi biye ni lupo na yu biye');
  sample('third','kuki','e>e>e','Bond','chem','','「H」 kuki 「O」');
  sample('viewset','sopo','e>p>p','Interpret the second argument from the perspective of the first','view','with(view,$1,$2)','bobe sopo na wi biye');
  sample('viewread','siso','e','Holder of the current perspective','view','get(view)','bobe sopo na belo sopo na siso biye');
  sample('jointext','laka','e>e>e','Join two texts with a hyphen','glyph','spell(text,$1,"-",$2)','「Na」 laka 「Cl」');
  $('preview').onclick=()=>{
    try {
      const row=draft(),ids=mods();
      if(row.mod) ids.push(row.mod);
      const d=compile([...others(),row],ids,false),source=$('source').value.trim();
      const x=d.get(row.word).entry;
      const heading='Valid entry · '+x.word+' · '+(x.type||'inferred')+'　'+(d.get(row.word).template||x.symbol||x.op||'');
      if(!source) return message(heading);
      const r=$('passage').checked?L.discourse(S.sentences(source).map(S.parse),d,{alternate:$('alternate').checked}):L.translate(S.parse(source),d,{alternate:$('alternate').checked});
      message([heading,'Current input · '+r.compact,...r.warnings,...(r.diagnostics||[])].join('\n'),!!r.warnings.length);
    } catch(e){ message(e.message,true); }
  };
  $('add').onsubmit=event=>{
    event.preventDefault();
    try {
      const row=draft();
      install([...others(),row],true,row.word);
    } catch(e){ message(e.message,true); }
  };
  $('remove').onclick=()=>{
    try {install(others());} catch(e){message(e.message,true);}
  };
  function download(data,filename) {
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    link.download=filename;link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  }
  $('download').onclick=()=>download({format:'suli-mod/1',mod:'math',entries:[
    {word:'lapu',type:'e>e>e>p',formula:'X#Y=Z',gloss:'The custom binary operation yields the third argument'},
    {word:'pape',type:'e>e>p',formula:'(X+1)*3=Y',gloss:'The second argument is three times the first plus three'}
  ]},'suli-template.json');
  $('export').onclick=()=>{
    const id=custom[0]?.mod;
    if(id && custom.every(x=>x.mod===id)){
      const entries=custom.map(({mod,...entry})=>entry);
      download({format:'suli-mod/1',mod:id,entries},'suli-'+id+'.json');
    } else download(custom,'suli-words.json');
  };
  $('import').onclick=()=>$('file').click();
  $('file').onchange=async()=>{
    try {
      const file=$('file').files[0];
      if(!file) return;
      const rows=JSON.parse((await file.text()).replace(/^\uFEFF/,''));
      install([...custom,...L.unpack(rows)]);
    } catch(e){message(e.message,true);}
    finally {$('file').value='';}
  };
  install([],false);
  try {
    const stored=localStorage.getItem(key)??localStorage.getItem('senalu.en.full.entries');
    if(stored) install(JSON.parse(stored),false);
  } catch(e){message('Could not read local entries. '+e.message,true);}
}
