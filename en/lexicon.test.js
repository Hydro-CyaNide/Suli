'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),words=require('./lexicon');
const make=(mods=[],extra=[])=>L.dictionary([...words,...extra],{mods,strict:true});
const base=make(),logic=make(['logic']),talk=make(['logic','speech']);
const run=(source,d=base,options={})=>L.translate(S.parse(source),d,options);
const seq=(source,d=talk,options={alternate:true})=>L.discourse(S.sentences(source).map(S.parse),d,options);
const short=x=>L.render(x,true);
test('Topics and equivalent quantifier signatures',()=>{
  const topics=require('./spec/topics.json');
  assert.deepEqual(Object.fromEntries([...Map.groupBy(words,w=>w.group)]
    .map(([g,rows])=>[g,rows.map(w=>w.word).join(' ')])),topics);
  assert.equal(topics['Basics'],undefined);
  for(const id of 'tehu tomi sole fako mufo fuyu'.split(' ')){
    assert.equal(base.get(id).entry.type,'N>Q');
    assert.deepEqual(base.get(id).sig,['N','N','p']);
  }
  for(const w of 'hoti hofu hoki hosu homi hobu'.split(' ')){
    assert.equal(logic.get(w).entry.op,'var');
    assert.deepEqual(seq('na gatu liyu '+w+' ni biye. '+w+' huho.',logic).referents,{[w]:'x1'});
  }
});
test('Five personal pronouns require speech',()=>{
  const people={wi:'A',yu:'B',hiyu:'Inclusive(A, B)',hiwi:'Exclusive(A, B)',huyu:'YouPlural(B)'};
  for(let mask=0;mask<8;mask++){
    const d=make(['logic','math','speech'].filter((_,i)=>mask&(1<<i)));
    for(const [w,term] of Object.entries(people))
      assert.equal(seq(w+' biye',d).compact,'biye°('+(mask&4?term:w+'°')+')');
    for(const w of 'bobe belo kowa suho fiwa lifa'.split(' '))
      assert.equal(run(w,d,{fragment:true}).compact,w+'°');
  }
});
test('Plural reference across turns',()=>{
  const s='hiwi poda huyu';
  const rows=seq(s+'. '+s).turns;
  assert.deepEqual(rows.map(t=>short(t.commitment)),[
    'poda°(Exclusive(A, B), YouPlural(B))','poda°(Exclusive(B, A), YouPlural(A))']);
  assert.equal(seq(s,talk,{participants:[['A','B']]}).compact,'poda°(Exclusive("A", "B"), YouPlural("B"))');
  assert.equal(seq('belo sufe na na '+s+' ni pepu').compact,
    'Ask(A, belo°, poda°(Exclusive(A, belo°), YouPlural(belo°)))');
  assert.equal(seq('bobe somo belo na '+s).compact,
    'somo°(bobe°, belo°, ⟨poda°(Exclusive(A, B), YouPlural(B))⟩)');
  assert.equal(seq('bobe bumi na belo sufe na na '+s+' ni pepu').compact,
    'Perform°(Ask(bobe°, belo°, poda°(Exclusive(A, B), YouPlural(B))))');
  assert.equal(seq('bobe sewi na belo sewi na '+s).compact,
    'sewi°(bobe°, ⟨sewi°(belo°, ⟨poda°(Exclusive(A, B), YouPlural(B))⟩)⟩)');
});
test('Names compose without parsing their contents',()=>{
 for(const name of ['Luma','Toma','Nina','Malika','Suli','New York']){
  assert.deepEqual(run(S.frameOf(name,'name')+' biye').logic,run('na '+S.quoted(name)+' famo ni biye').logic);
  assert.equal(run(S.frameOf(name,'text')+' pima').compact,'pima°(Text("'+name+'"))');
 }
});
test('Text, referents, naming and language',()=>{
  assert.equal(run('「Luma」 pifi').compact,'pifi°(Text("Luma"))');
  const person='na 「Luma」 famo ni pifi';
  assert.equal(run(person).compact,'pifi°(famo°(Text("Luma")))');
  assert.deepEqual(run('na eLuma famo ni pifi').logic,run(person).logic);
  assert.equal(run('wi meka na 「Nina」 famo').compact,'meka°(wi°, famo°(Text("Nina")))');
  assert.equal(run('wikupioSuli').compact,'kupi°(wi°, famo°(Text("Suli")))');
  assert.equal(run('bobe fusa 「Luma」').compact,'fusa°(bobe°, Text("Luma"))');
  assert.equal(run('bobe defo 「Luma」 na 「Suli」 famo').compact,
    'defo°(bobe°, Text("Luma"), famo°(Text("Suli")))');
  const source='na na ye fupe na 「Luma」 na fusa tife ni ni ni liyu hoti ni pifi. hoti biye.';
  const r=seq(source,logic);
  assert.deepEqual(r.referents,{hoti:'x1'});
  assert.equal(r.compact,'∃x1:e.((((ye°(x1) ∧ fusa°(x1, Text("Luma"))) ∧ pifi°(x1)) ∧ biye°(x1)))');
});

test('No overlapping numeral at any two-digit boundary',()=>{
 const digits=Array.from({length:10},(_,i)=>words.find(w=>w.op==='d'+i).word);
 assert.equal(digits[4],'sahu');
 assert.equal(base.get('sabu').entry.type,'e>e>e>p');
 assert.match(base.get('sabu').entry.gloss,/^accuse/);
 const math=make(['math']);
 for(const [i,a] of digits.entries()) for(const [j,b] of digits.entries()){
   const overlap=a.slice(-2)+b.slice(0,2);
   assert.ok(!digits.includes(overlap),a+' '+b+' → '+overlap);
   assert.equal(run(a+' lali '+b,math,{fragment:true}).compact,''+i+j);
 }
});

test('Pronoun shapes and independent reference',()=>{
 const digits=Array.from({length:6},(_,i)=>words.find(w=>w.op==='d'+(i+1)).word);
 const refs=digits.map((x,i)=>'ho'+x[0]+(i%2?'u':'i'));
 assert.deepEqual(words.filter(w=>w.op==='var').map(w=>w.word),refs);
 const intro='gatu fisa bebi buku fila muwenpihu'.split(' ').map((w,i)=>'wi poda na '+w+' liyu '+refs[i]+'.').join(' ');
 const r=seq(intro+' hoti lufu hofu. hoki biye. wi soma hosu. wi muwensoma homi. wi soma hobu.',logic,{alternate:false});
 assert.deepEqual(r.referents,Object.fromEntries(refs.map((k,i)=>[k,'x'+(i+1)])));
 assert.ok(r.compact.includes('lufu°(x1, x2)'));
 assert.deepEqual(r.diagnostics||[],[]);
 assert.equal(seq('hiwi poda huyu').compact,'poda°(Exclusive(A, B), YouPlural(B))');
 assert.ok(seq('hiyu biye').compact.includes('Inclusive(A, B)'));
});

test('Report frames, address and modal readings',()=>{
 for(const [s,a,b] of [['mi','speaker','ofSpeaker'],['hu','listener','ofAddressee'],['ta','speechTime','ofTime'],['wa','speechPlace','ofPlace']]){
   assert.equal(logic.get('fa'+s).entry.op,a);assert.equal(logic.get('he'+s).entry.op,b);
   assert.throws(()=>run('fa'+s,logic,{fragment:true}),/No report context/);
 }
 for(const [w,op] of Object.entries({migi:'possible',lohu:'necessary',bali:'mayOn',paku:'mustOn',tafi:'epistemic',kafu:'certain'}))assert.equal(logic.get(w).entry.op,op);
 assert.match(run('oLuma somo oToma na na fami poda fahu ni tafi',talk).compact,/◇ᴱ/);
 assert.match(seq('na na oLuma lume 「hi」 ni gami ni liyu hoti pabi. na hoti hemi ni losa oLuma.',logic).compact,/Speaker\(x1\)/);
});

test('Roots, compounds and source records',()=>{
  const hints=require('./mnemonics'),fs=require('node:fs');
  const terms=new Map(words.map(x=>[x.word,x]));
  const ordinary=words.filter(x=>x.op==='-'&&!x.expand);
  const roots=new Set(ordinary.filter(x=>!x.word.includes('n')).map(x=>x.word));
  assert.equal(roots.size,872);
  assert.equal(ordinary.length-roots.size,355);
  for(const w of Object.keys(hints))assert.ok(terms.has(w),w);
  const records=fs.readFileSync(__dirname+'/spec/sources.tsv','utf8').trimEnd().split(/\r?\n/).slice(1);
  const ids=new Set(),attested=new Set();
  for(const line of records){
    const fields=line.split('\t'),[w,,,,,dataset,id]=fields;
    assert.equal(fields.length,7,line);
    assert.ok(fields.every(Boolean)&&roots.has(w)&&hints[w],line);
    ids.add([w,dataset,id].join('\t'));
    attested.add(w);
  }
  assert.equal(ids.size,records.length);
  assert.equal(attested.size,269);
  for(const [w,gloss] of Object.entries({
    fuli:'bird',fula:'fly',bebi:'baby',foku:'fork',hapa:'fear',fali:'law',
    buku:'book',kabe:'wall',hebi:'heavy',hufi:'hug',huwa:'wind',hulu:'leaf',
    soma:'read',kata:'word',mela:'apple',kita:'north',mifa:'cooked rice',fisa:'fish'
  })){
    assert.ok(attested.has(w)&&terms.get(w).gloss.startsWith(gloss),w);
  }
  assert.equal(terms.get('pufi').op,'alwaysPast');
  assert.equal(terms.get('huko').op,'setOf');
  assert.equal(run('fuli fula',logic).formula,run('na fuli tomi ni fula',logic).formula);
  assert.equal(run('fuliutehu fula',logic).formula,run('na fuli tehu ni fula',logic).formula);
});
