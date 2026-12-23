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
   A.equal(S.tree(S.parse(t)),S.tree(S.parse('nu'+v+tag)));
   const tokens=S.tokenize('na'+t+'nu'+a+'i'+b+tag+'winwoni');
   A.deepEqual(tokens.map(x=>x.kind),['particle',role,role,'word','particle']);
   A.equal(tokens[2].value,a+' '+b);
  }
 }
 A.equal(S.tokenize('oLumaoToma').length,2);
 A.equal(S.tokenize('nuLumaiTomao')[0].value,'Luma Toma');
 A.equal(S.tree(S.parse('WIPODAYU。')),'(poda wi yu)');
 for(const v of ['oLu','nuMalika','nuLumaio','nuWuo','nuYio','nuo「」','nua「bad','nu','nu'+'la'.repeat(33)+'a'])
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
 for(const x of ['gatuukayo','yeitehu','gatuikayoibiye','gatuioLuma','oLumaibiye','gatu n wi','nanini']) A.throws(()=>S.parse(x));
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
 A.deepEqual(Object.fromEntries(Object.entries(Object.groupBy(levels,x=>x)).map(([k,v])=>[k,v.length])),{Core:600,Extended:609,'Term interface':2,Special:326});
});
