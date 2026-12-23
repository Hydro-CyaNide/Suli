'use strict';
const test=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs');
const W=require('./lexicon'),L=require('./semantics'),S=require('./syntax'),H=require('./mnemonics');
const d=L.dictionary(W,{mods:['logic','math','speech'],strict:true});
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const parse=s=>S.sentences(s).map(S.parse);
function check(s){
 const asts=parse(s);
 const r=asts.length===1?L.translate(asts[0],d,{fragment:true}):L.discourse(asts,d,{alternate:false});
 A.equal(r.inferred?.length||0,0,s);
 A.deepEqual(r.warnings||[],[],s);
 A.deepEqual(r.diagnostics||[],[],s);
 return r;
}
test('367 foundation examples',()=>{
 const rows=[...read('FOUNDATIONS.md').matchAll(/^\| \[(\d+-\d+)\].*?\| `([^`]+)` \| (\w+) \|$/gm)];
 A.equal(rows.length,367);A.equal(new Set(rows.map(m=>m[1])).size,367);
 for(const [,id,phrase,type] of rows)A.equal(check(phrase).type,type,id+' '+phrase);
});
test('Everyday cases round trip',()=>{
 const text=read('DAILY.md');
 const phrases=[...text.matchAll(/^\| ([A-Z][a-zA-Z ]+\.) \|/gm)];
 A.ok(phrases.length>=25);
 for(const [,s] of phrases)A.equal(check(s).type,'p',s);
 const passage=text.split('~~~text')[1].split('~~~')[0].trim();
 const r=check(passage);
 A.ok(r.referents.hoti);
});
test('Registered components of compounds',()=>{
 const names=new Set(W.map(w=>w.word));
 for(const w of W.filter(w=>w.word.includes('n'))){
   const parts=w.word.split('n');
   for(const p of parts)A.ok(names.has(p),w.word+' / '+p);
   A.deepEqual(S.tokenize(w.word).map(t=>t.text),[w.word]);
   A.ok(H[w.word],w.word);
 }
});
test('Intensional targets in wishes, imagination and search',()=>{
 for(const s of ['wi hawi polinwe','wi kobuntuha hobiufagi','wi hubankimi filaifagi','moganwe hiso habiufagi']){
   A.match(check(s).compact,/hefa°/,s);
 }
 for(const s of ['wi hubanpati filaifagi','moganwe wenpohe tuhaifagi']){
   const t=check(s).compact;
   A.doesNotMatch(t,/hefa°/);A.match(t,/card\(.* = 2/);
 }
 A.equal(check('wi hufa wenmoga').type,'p');
 A.equal(check('wi gula moganwe').type,'p');
});
