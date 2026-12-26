'use strict';
// Run the bundled offline page against a small in-memory DOM.
const test=require('node:test'),A=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const html=fs.readFileSync(__dirname+'/Suli.html','utf8');
test('Exact lookup and token navigation for productive labels',()=>{
 const $=openPage();
 $('query').value='gatunhofu';$('query').oninput();
 A.equal($('words').children.length,1);
 $('passage').checked=true;$('passage').onchange();
 $('source').value='Wi poda gatunliyu. Gatunhoti biye.';$('source').oninput();
 const entry=$('tokens').children.find(x=>x.children?.[0]?.textContent==='gatunhoti');
 A.ok(entry?.onclick);entry.onclick();
 A.equal($('words').children.length,1);
 A.equal($('words').children[0].children[0].textContent,'gatunhoti');
});
function openPage(){
 const nodes=new Map(),storage=new Map();
 class El {
  constructor(type){
   this.tagName=type;this.value='';this.children=[];this.checked=false;this.disabled=false;
   this.classList={toggle:()=>{}};
  }
  set id(k){this.key=k;nodes.set(k,this)}
  get id(){return this.key}
  setAttribute(k,v){this[k]=v}
  focus(){}
  setRangeText(text,start,end){this.value=this.value.slice(0,start)+text+this.value.slice(end);this.selectionStart=this.selectionEnd=start+text.length;}
  append(...x){this.children.push(...x)}
  add(x){this.append(x)}
  replaceChildren(...x){this.children=x;this.textContent=''}
  querySelectorAll(q){
   A.equal(q,':checked');
   return this.children.flatMap(label=>label.children.filter(x=>x.checked));
  }
  click(){
   if(this.disabled)return;
   if(this.type==='checkbox'){this.checked=!this.checked;this.onchange?.()}
   this.onclick?.();
  }
 }
 for(const [,tag,attrs,id,rest] of html.split('<script>')[0].matchAll(/<(\w+)([^<>]*?)\bid="([^"]+)"([^<>]*)>/g)){
   const el=new El(tag);el.id=id;
   el.hidden=(attrs+rest).includes('hidden');if((attrs+rest).includes('checkbox'))el.type='checkbox';
 }
 const $=id=>{A.ok(nodes.has(id),'missing id '+id);return nodes.get(id)};
 const ctx=vm.createContext({document:{getElementById:$,createElement:t=>new El(t)},
  Option:function(label,value){this.textContent=label;this.value=String(value)},
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}});
 for(const [,script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(script,ctx);
 return $;
}
test('Offline samples, transcription and search',()=>{
 const $=openPage(),result=()=>JSON.parse($('json').textContent);
 A.equal($('source').value,'wi poda yu');
 A.equal(result().compact,'poda°(wi°, yu°)');
 const rows=fs.readFileSync(__dirname+'/data/examples.jsonl','utf8').trim().split('\n').map(t=>JSON.parse(t));
 for(const [i,row] of rows.entries()){
   $('examples').value=String(i);$('examples').onchange();
   A.equal(result().formula,row.result.formula,row.source);
   if(row.options.layout){
     A.deepEqual(result().layout,row.options.layout);
     A.equal($('literal-tools').hidden,false);
     A.match(result().oral,/na ne .* ne ni/);
     A.deepEqual(result().referents,{});
   }
   if(!$('literal-tools').hidden){
     $('oral').click();A.equal(result().formula,row.result.formula);
     $('written').click();A.equal(result().formula,row.result.formula);
   }
 }
 for(const btn of $('quick').children){btn.click();A.ok(result().formula,btn.textContent)}
 $('query').value='gatu';$('query').oninput();A.equal($('words').children.length,1);
});
test('Click through from token to entry and restore filters',()=>{
 const $=openPage();
 $('group').value='Personal pronouns';$('query').value='yu';$('withHint').click();
 $('source').value='wi hife yu';$('source').oninput();
 const before=$('json').textContent;
 const [wi,hife]=$('tokens').children;
 A.equal(hife.tagName,'button');A.equal(hife.children[1],'help');
 A.doesNotMatch(hife.title,/helper/);
 hife.click();
 A.equal($('lex').hidden,false);A.equal($('backToParse').hidden,false);
 A.equal($('query').value,'hife');A.equal($('words').children.length,1);
 A.match($('words').children[0].children[2].children.join(''),/help \(helper \/ beneficiary\)\. The helper acts/);
 $('backToParse').click();
 A.equal($('lab').hidden,false);A.equal($('source').value,'wi hife yu');A.equal($('json').textContent,before);
 A.equal($('group').value,'Personal pronouns');A.equal($('query').value,'yu');A.equal($('withHint').checked,true);
 wi.click();A.equal($('words').children.length,1);A.equal($('words').children[0].children[0].textContent,'wi');
 $('query').value='gatu';$('query').oninput();
 A.equal($('words').children[0].children[0].textContent,'gatu');
});
test('All registered tokens show a short sense, markers are inert',()=>{
 const $=openPage(),all=require('./lexicon');
 for(let i=0;i<all.length;i+=30){
   const batch=all.slice(i,i+30);
   $('source').value=batch.map(w=>w.word).join(' ');$('source').oninput();
   A.equal($('tokens').children.length,batch.length);
   for(const [j,token] of $('tokens').children.entries()){
     const w=batch[j].word,meaning=token.children[1];
     A.equal(token.tagName,'button',w);A.equal(token.children[0].textContent,w);
     A.ok(meaning.length>0 && meaning.length<=42,w+' '+meaning);
     A.doesNotMatch(meaning,/／|（[^）]*$|registered|inferred/,w);
   }
 }
 $('source').value='na kupo ni lume 「pesu」';$('source').oninput();
 A.deepEqual($('tokens').children.map(t=>t.tagName),['span','span','span','button','span']);
});
test('Inline registration and template preview',()=>{
 const $=openPage();
 for(const id of ['hash','linear','square','but','third','newact','jointext','viewset','viewread']){
   $(id).click();$('preview').click();A.match($('status').textContent,/Valid entry/,id+' '+$('status').textContent);
   if(id==='viewset')$('add').onsubmit({preventDefault(){}});
 }
});

test('Offline assets and collapsible tools',()=>{
 const $=openPage();
 A.match(html,/src="data:image\/svg\+xml;base64,/);
 A.doesNotMatch(html,/<script src=|<link rel="stylesheet"|(?:src|href)="assets\//);
 A.equal($('lex').hidden,true);
 A.equal($('guide').hidden,true);
 for (const key of ['settings','tools']){
   A.equal($(key).hidden,true);$(key+'Button').click();A.equal($(key).hidden,false);
   $(key+'Button').click();A.equal($(key).hidden,true);
 }
 $('navGuide').click();A.equal($('guide').hidden,false);A.equal($('lab').hidden,true);
 $('navLab').click();A.equal($('guide').hidden,true);A.equal($('lab').hidden,false);
});
test('Search mnemonics and replace filters',()=>{
 const $=openPage();
 $('source').selectionStart=8;$('source').selectionEnd=10;
 $('navLex').click();A.equal($('lex').hidden,false);
 $('withHint').click();A.equal($('words').children.length,Object.keys(require('./mnemonics')).length);
 $('query').value='English you';$('query').oninput();
 const [button]=$('words').children;
 A.equal(button.children[0].textContent,'yu');A.match(button.children.at(-1).textContent,/English you/);
 $('query').value='Mandarin wǒ';$('query').oninput();$('words').children[0].click();
 A.equal($('lab').hidden,false);A.equal($('source').value,'wi poda wi');
 A.equal(JSON.parse($('json').textContent).compact,'poda°(wi°, wi°)');
});
test('Continuous discourse input and reference',()=>{
 const $=openPage();
 $('passage').click();$('source').value='wipodanagatuliyuhotinehotibiye';$('source').oninput();
 const result=()=>JSON.parse($('json').textContent);
 const prior=result();A.equal(prior.ast.length,2);A.ok(prior.formula);
 $('source').value='wi poda na gatu liyu hoti. hoti biye.';$('parse').click();
 A.equal(result().formula,prior.formula);$('compact').click();A.equal($('formula').textContent,prior.formula);
});

test('Dictionary lookup by mathematical and logical symbols',()=>{
 const $=openPage();
 $('navLex').click();
 for(const [sign,w] of [['∫','mita'],['∑','lubi'],['∏','leka'],['÷','sidi'],['∀','tehu'],['∧','sala'],['π','lihe']]){
  $('query').value=sign;$('query').oninput();
  const result=$('words').children.find(btn=>btn.children?.[0].textContent===w);
  A.ok(result,w);A.equal(result.children[2].children[0].textContent,require('./symbols')[w]);
  if(w==='lihe'){
   $('source').selectionStart=0;$('source').selectionEnd=$('source').value.length;
   result.click();A.equal($('source').value,w);A.equal($('formula').textContent,'π');
  }
 }
});

test('Exclamation boundaries and isolated short roots',()=>{
 const $=openPage();
 $('passage').click();
 $('source').value='Ha! A! Ya。 Wa！ Wi lafi. Bobe ya. Bobe wa.';
 $('parse').click();
 const r=JSON.parse($('json').textContent);
 A.match(r.formula,/lafi/); A.match(r.formula,/haha|Amusement/);
 $('query').value='haha';$('query').oninput();A.equal($('words').children.length,1);
});
test('Custom targets and semantic input',()=>{
 const $=openPage();
 $('source').value='wi hiso habiufagi';$('parse').click();
 const x=JSON.parse($('json').textContent);
 A.match(x.compact,/miso.*sehe.*hefa.*card/);
 A.match(x.semanticTree[0],/hefa.*leye/);
 A.match($('rules').textContent,/Semantic input.*hefa/);
 $('source').value='gatu lufu fisa';$('parse').click();
 A.match($('rules').textContent,/tomi gatu.*tomi fisa/);
 $('kind').value='plain';$('word').value='kupo';$('type').value='R';$('target').value='hefa';
 $('gloss').value='depict (artist / subject)';
 $('source').value='wi kupo habi';$('preview').click();
 A.match($('status').textContent,/kupo°.*hefa°/);
 $('add').onsubmit({preventDefault(){}});
 $('saved').value='kupo';$('saved').onchange();
 A.equal($('target').value,'hefa');
 $('parse').click();A.match(JSON.parse($('json').textContent).compact,/kupo°.*hefa°/);
 const token=$('tokens').children[1];A.equal(token.children[1],'depict');token.click();
 A.equal($('words').children.length,1);A.equal($('words').children[0].children[0].textContent,'kupo');
});
test('Display restored boundaries',()=>{
 const $=openPage(),result=()=>JSON.parse($('json').textContent);
 A.equal($('brackets').textContent||'','');
 $('source').value='wi poda yu ni sala na yu poda wi';$('parse').click();
 const old=result(),full='na wi poda yu ni sala na yu poda wi ni';
 A.equal(old.full,full);
 A.equal(old.brackets[0].restored,full);
 A.match($('brackets').textContent,/At start, supply 1 × na, At end, supply 1 × ni/);
 A.ok($('tokens').children.some(e=>e.children.includes('group from start')));
 $('complete').click();A.equal($('source').value,full);
 A.equal(result().formula,old.formula);A.equal($('brackets').textContent,'');
 $('source').value='wi ni goko';$('parse').click();A.match(result().error,/two/);
 $('passage').click();$('source').value='wi poda yu ni febi ne yu poda wi';$('parse').click();
 A.equal(result().brackets.length,2);A.match($('brackets').textContent,/Sentence 1/);
});

test('Short everyday examples in the menu',()=>{
 const $=openPage();
 const rows=fs.readFileSync(__dirname+'/data/examples.jsonl','utf8').trim().split('\n').map(t=>JSON.parse(t));
 const simple=rows.filter(r=>r.group==='Everyday phrases');
 A.equal(simple.length,20);
 for(const row of simple){
  $('examples').value=String(row.id-1);$('examples').onchange();
  A.equal($('source').value,row.source);
  const res=JSON.parse($('json').textContent);
  A.equal(res.type,'p'); A.equal(res.inferred?.length||0,0);
 }
 $('source').value='fuli fula';$('source').oninput();
 const [bird,fly]=$('tokens').children;
 A.equal(bird.children[1],'bird'); A.equal(fly.children[1],'fly');
 for(const [button,w] of [[bird,'fuli'],[fly,'fula']]){
  button.click();A.equal($('query').value,w);
  A.equal($('words').children[0].children[0].textContent,w);$('backToParse').click();
 }
});

test('The editor can save and reload an iterated operation',()=>{
 const $=openPage();
 $('word').value='kupo';$('mod').value='math';$('type').value='e>e>e';
 $('kind').value='op';$('rule').value='add';$('multi').value='fold';
 $('add').onsubmit({preventDefault(){}});
 $('saved').value='kupo';$('saved').onchange();A.equal($('multi').value,'fold');
 $('source').value='tame kupo fagi kayo';$('fragment').checked=true;
 $('parse').click();A.equal(JSON.parse($('json').textContent).compact,'((1 + 2) + 3)');
});
