'use strict';
const test=require('node:test'),A=require('node:assert/strict'),S=require('./syntax'),L=require('./semantics'),W=require('./lexicon');
const D=L.dictionary(W,{mods:['logic','math'],strict:true});
const tree=s=>S.tree(S.parse(s)),result=s=>L.translate(S.parse(s),D);
function check(short,full){
 const p=S.parseDetails(short);
 A.equal(tree(short),tree(full),short);
 A.equal(tree(p.brackets.restored),tree(full),p.brackets.restored);
 A.equal(tree(S.spell(p.ast)),tree(full));
 A.deepEqual(result(short).logic,result(full).logic);
}
test('Repeated grouping from sentence start',()=>{
 check('wi hada mapunwe ni dofu','na wi hada mapunwe ni dofu');
 check('WIPODAYUNIFEBINIGOKO','na na wi poda yu ni febi ni goko');
 check('wi poda yu ni goko ni febi','na na wi poda yu ni goko ni febi');
 A.notDeepEqual(result('wi poda yu ni febi ni goko').logic,result('wi poda yu ni goko ni febi').logic);
 check('na wi poda yu ni febi ni goko','na na wi poda yu ni febi ni goko');
});
test('Explicit grouping and top-level item count',()=>{
 check('wi luda na wi poda yu ni ni goko','na wi luda na wi poda yu ni ni goko');
 check('wi poda yu ni sala na yu poda wi','na wi poda yu ni sala na yu poda wi ni');
 check('wi hiso habiufagi ni meba medo tuha','na wi hiso na habi fagi ni ni meba medo tuha');
 check('na wi poda yu ni febi','wi poda yu ni febi');
 A.equal(tree('na wi ni'),'wi');
 A.equal(tree('na wi poda yu ni'),tree('wi poda yu'));
 const both=S.parseDetails('wi poda yu ni sala na yu poda wi');
 A.deepEqual(both.brackets,{prefix:[11],suffix:[19],restored:'na wi poda yu ni sala na yu poda wi ni'});
});
test('Opaque markers in special forms',()=>{
 for(const x of ['「na ni ne」','nue wa na ni ne wa','eNina'])check('wi lume '+x+' ni goko','na wi lume '+x+' ni goko');
 check('oNina poda yu ni febi','na oNina poda yu ni febi');
 check('wi poda aNina ni goko','na wi poda aNina ni goko');
 for(const delim of ['ne','。','!','\n']){
  const ss=S.sentences('wi poda yu '+delim+' ni goko');
  A.equal(ss.length,2);A.throws(()=>ss.map(S.parse),SyntaxError);
 }
 const seq=S.sentences('wi poda na gatu liyu hoti ne hoti biye ni goko').map(S.parse);
 A.equal(L.discourse(seq,D).referents.hoti,'x1');
 A.equal(S.parseDetails('Ha!').brackets.restored,'Ha!');
});
test('Offsets preserved when completing groups',()=>{
 const s='  wi poda yu ni goko ne。',p=S.parseDetails(s);
 A.equal(p.ast.args[0].start,2);A.equal(p.ast.args[0].end,s.indexOf('ni')+2);
 A.equal(p.ast.head.start,s.indexOf('goko'));
 A.equal(p.brackets.restored,'  na wi poda yu ni goko ne。');
 A.equal(S.parseDetails('wi poda yu ni sala na yu poda wi ne!').brackets.restored,'na wi poda yu ni sala na yu poda wi ni ne!');
 for(const bad of ['ni','ni yu','wi ni goko','wi poda yu ni','wi poda yu ni ni goko','na ni','wi poda na','na wi poda yu ni ni goko','gatuitomi ni biye','oLuma ni biye','na wi ni ni goko','wi poda yu ni na ni','wi poda yu ni ne'])
  A.throws(()=>S.parse(bad),SyntaxError,bad);
 const bad='wi poda yu ni goko ni';
 A.throws(()=>S.parse(bad),e=>e.offset===bad.lastIndexOf('ni'));
});
test('Combined nesting bound',()=>{
 const nested=n=>'na '.repeat(n)+'wi'+' ni'.repeat(n);
 const deep='wi poda yu'+' ni goko'.repeat(128);
 A.doesNotThrow(()=>S.parse(deep));A.throws(()=>S.parse(deep+' ni goko'),/128/);
 A.doesNotThrow(()=>S.parse(nested(127)+' biye ni goko'));
 A.throws(()=>S.parse(nested(128)+' biye ni goko'),/128/);
 A.doesNotThrow(()=>S.parse(deep+' '+nested(128)));
});
test('Minimal completion at both boundaries',()=>{
 // Use tokens with identical word boundaries in every combination.
 let valid=0;
 for(let n=1;n<=8;n++){
  for(let code=0;code<3**n;code++){
   let v=code,b=0,min=0;const terms=[];
   for(let j=0;j<n;j++){
    const x=v%3;v=Math.floor(v/3);terms.push(['wi','na','ni'][x]);
    b+=x===1?1:x===2?-1:0;min=Math.min(min,b);
   }
   const s=terms.join(' ');let p;
   try{p=S.parseDetails(s)}catch(e){A.ok(e instanceof SyntaxError);continue}
   const explicit='na '.repeat(-min)+s+' ni'.repeat(b-min);
   A.equal(tree(explicit),S.tree(p.ast),s);
   A.equal(p.brackets.restored,explicit);
   valid++;
  }
 }
 A.ok(valid>100);
});
test('CLI JSON includes restored groups',()=>{
 const {execFileSync}=require('node:child_process');
 const data=JSON.parse(execFileSync(process.execPath,['cli.js','--syntax','--discourse','--json','wi poda yu ni febi ne wi poda na gatu tomi'],{cwd:__dirname,encoding:'utf8'}));
 A.deepEqual(data.brackets.map(b=>b.restored),['na wi poda yu ni febi','wi poda na gatu tomi ni']);
});
test('Category order and declared types',()=>{
 const fs=require('node:fs');
 const book=fs.readFileSync(__dirname+'/LEXICON.md','utf8');
 const order=[...book.matchAll(/^\| \*\*([a-z]+)\*\* \|/gm)].map(m=>m[1]);
 A.deepEqual(order,W.map(w=>w.word));
 for(const keys of ['tehu gefa fuyu','sila moyu kahe hefa','miso hiso tuha','lowi poda lile gumo kasi fasi fapo gapo','faya leto fowo dibu','mubu polinmubu kakinmubu','sodu doye tukendoye lowe bote fulansodu fulansodunwa']){
  const parts=keys.split(' '),start=order.indexOf(parts[0]);
  A.deepEqual(order.slice(start,start+parts.length),parts);
  A.equal(new Set(W.slice(start,start+parts.length).map(w=>w.group)).size,1);
 }
});
