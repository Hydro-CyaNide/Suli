'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),words=require('./lexicon');
const dict=L.dictionary(words,{mods:['logic','math'],strict:true});
const run=(s,fragment=false)=>L.translate(S.parse(s),dict,{fragment});
const cv=[...'ptkmnslbdgwyfh'].flatMap(c=>[...'aeiou'].map(v=>c+v)).filter(x=>!['yi','wu'].includes(x));
test('Short and long forms in continuous text',()=>{
 for(const [role,tag] of Object.entries({name:'o',loan:'a',text:'e'})){
  for(const a of cv)for(const b of cv){
   const v=a+b,t=S.frameOf(v,role);
   A.equal(t,tag+v);
   A.equal(S.tree(S.parse(t)),S.tree(S.parse('no'+v+tag)));
   const tokens=S.tokenize('na'+t+'no'+a+' '+b+tag+'winwoni');
   A.deepEqual(tokens.map(x=>x.kind),['particle',role,role,'word','particle']);
   A.equal(tokens[2].value,a+b);
  }
 }
 A.equal(S.tokenize('oLumaoToma').length,2);
 A.equal(S.tokenize('noLuma Tomao')[0].value,'LumaToma');
 A.equal(S.tree(S.parse('WIPODAYU。')),'(poda wi yu)');
 for(const v of ['oLu','noMalika','noWuo','noYio','nuo「」','nua「bad','nu','nuMalikao'])
  A.throws(()=>S.parse(v),SyntaxError);
});
test('Escaping and opacity of quotations',()=>{
 for(const x of ['','wa','a 「b」 \\','」left「','a \n。. end','we wa wi wo ya ye yo yu','😺','Nani','  a  b ','\u0000','a wa. wa。']){
  A.equal(S.parse(S.quoted(x)).value,x);
  A.equal(S.parse(S.spoken(x)).value,x);
 }
 for(const d of S.short)A.equal(S.parse('nue '+d+' A. B\nC '+d).value,'A. B\nC');
 A.equal(S.sentences('wi lume nue wa a. b\nc wa. yu biye.').length,2);
 A.equal(S.records('wi lume 「a.\nb」\nyu biye').length,2);
 A.throws(()=>S.parse('nue wa bad'));
 A.throws(()=>S.spell(S.parse('oSuli'),false,'invalid'),/written.*oral/);
});
test('Compounds versus pairs',()=>{
 A.deepEqual(S.tokenize('yanwe').map(x=>x.text),['yanwe']);
 A.equal(S.tree(S.parse('yeutehu')),'(tehu ye)');
 A.equal(S.tree(S.parse('gatuikayo')),S.tree(S.parse('na gatu kayo ni')));
 for(const x of ['gatuukayo','yeitehu','gatuikayoibiye','gatuioLuma','oLuma ibiye','gatu n wi','nanini']) A.throws(()=>S.parse(x));
 const local=L.dictionary([...words,{word:'yanwe',type:'N'}],{strict:true});
 A.equal(L.translate(S.parse('bobe yanwe'),local).compact,'yanwe°(bobe°)');
 for(const w of ['wiwi','na','ni','oLuma','eLuma','aLuma','nue','gatuikayo','yi','wu']) A.throws(()=>L.dictionary([{word:w,type:'e'}]));
});
test('Counting and partial application',()=>{
 for(const w of words.filter(x=>/^d[0-9]$/.test(x.op))){
  A.equal(run('gatu '+w.word+' biye').formula,run('gatu leye '+w.word+' biye').formula);
 }
 A.equal(run('gatu kayo',true).type,'Q');A.equal(run('wi lufu',true).type,'N');
 A.equal(run('kayo lawi',true).compact,'months(3)');
 A.equal(run('wi aLuma').inferred[0].type,'e>p');
 A.equal(run('wi aLuma yu').inferred[0].type,'e>e>p');
 A.notEqual(run('wi agatu').compact,run('wi gatu').compact);
 A.throws(()=>run('wi kupo yu'));A.throws(()=>run('wi lufu'));
 A.throws(()=>run('wi kayo biye'));
 A.equal(run('gatu na tame lali fagi ni biye').formula,run('na gatu leye na tame lali fagi ni ni biye').formula);
 A.notEqual(run('gatu dumo kayo lufu fisa fagi').formula,run('gatu sosu kayo lufu fisa fagi').formula);
});
test('Discourse and scope reference cases',()=>{
 for(const x of [...require('./spec/reading.json'),...require('./context-fixtures.json')])
  A.equal(run(x.source,x.fragment??true).formula,x.formula,x.source);
 const levels=Object.values(require('./spec/levels.json'));
 A.deepEqual(Object.fromEntries(Object.entries(Object.groupBy(levels,x=>x)).map(([k,v])=>[k,v.length])),{Core:600,Extended:609,'Term interface':2,Special:327});
});

test('Adapted nuclei and adjoining words',()=>{
 const nuclei='a e i o u ai au ei eu iu oi ou ui'.split(' ');
 for(const [role,tag] of Object.entries({name:'o',loan:'a',text:'e'})){
  for(const a of nuclei)for(const b of nuclei){
   for(const group of ['k','v','r','z','j','ts','sh','ch','t-s','s-h','t-sh','ts-h','str','nn','nm','nh','ng','ky','nw']){
    if(group.endsWith('y')&&b.startsWith('i')||group.endsWith('w')&&b.startsWith('u'))continue;
    const value=a+group+b, brief=tag+value, long='no'+value+tag;
    A.equal(S.frameOf(value,role),brief);
    A.equal(S.tree(S.parse(brief)),S.tree(S.parse(long)));
    const ts=S.tokenize('winwo'+brief+long+'oAnna'+'yu');
    A.deepEqual(ts.map(x=>x.value??x.text),['winwo',value,value,'Anna','yu']);
   }
   A.equal(S.frameOf(a,role),'no'+a+tag);
  }
 }
 for(const v of ['Anna','Hanna','Ima','Ainu','Eva','Shanhai','Manga','Tokyo','Kyoto','Taipei','Sporte','Banke','Sushi','Kiuta','Kyuta','Kuita','Kwita','At-s-ha','Chaiya','Wawe','Zora']){
  A.equal(S.frameOf(v,'name'),'o'+v);
  A.equal(S.tokenize('o'+v)[0].value,v);
 }
 for(const v of ['Ai','Osaka','Kiyuta','Kuwita','Internete','la'.repeat(40)])
   A.equal(S.frameOf(v,'name'),'no'+v+'o');
 A.deepEqual(S.sentences('oAinuoEvanenoNene Neneonewi'),['oAinuoEva','noNene Neneo','wi']);
 A.deepEqual(S.tokenize('oAinuoEva').map(t=>t.value),['Ainu','Eva']);
 A.equal(S.tree(S.parse('oLumaibiye')),S.tree(S.parse('oLumai biye')));
 A.equal(S.tokenize('noLumaio')[0].value,'Lumai');
 for(const v of ['shai','chao','tsai','zora','krai','anna','s-hu','noAiO','japa'])A.ok(!S.isWord(v));
});
test('Reading spaces, exact quotations and transcription',()=>{
 for(const [role,tag] of Object.entries({name:'o',loan:'a',text:'e'})){
   const s='noHali Pota'+tag,t=S.tokenize(s)[0];
   A.deepEqual([t.kind,t.text,t.value,t.end],[role,s,'HaliPota',s.length]);
   A.equal(S.tree(S.parse(s)),S.tree(S.parse(s.replace(' ',''))));
   for(const v of ['Hali Pota','HaliPota','Eva','A','S-hara','T-shai','New York','t-s','wa we wi wo ya ye yo yu','X','💡']){
     const raw='nu'+tag+S.quoted(v),ast=S.parse(raw);
     for(const mode of ['written','oral'])A.equal(S.tree(S.parse(S.spell(ast,false,mode))),S.tree(ast));
     A.equal(S.tokenize(S.frameOf(v,role))[0].value,v);
   }
 }
 A.deepEqual(S.records('noAnna\nTomaowine'),['noAnna','Tomaowine']);
 for(const v of ['no','noo','noLuma','noLuma o','noLuma Io','noLuma\nTomao','oLu ma','oKia','oYiha','oWuha','oKyiha','oKwuhu','oYtra','oWyta','oYwa','oCana','oQana','oXana','oT-oma','oA--tsu','oA-tsu','oAtsu-','oShiia','oKuuwa','oKauita','nuLumaio','nuWoa','noAnnak','noKiiro','noMa-iho','noK-yao'])
   A.throws(()=>S.parse(v),SyntaxError,v);
});
