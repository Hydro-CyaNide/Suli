'use strict';
// Recover the complete dictionary and its public operators from the single
// handoff document before consulting the executable lexicon.
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8').replace(/\r\n/g,'\n');
const doc=read('SULI.md');
const part=(id,next)=>doc.split('## Appendix '+id+'　')[1].split('## Appendix '+next+'　')[0];
const fields=section=>section.split('\n').filter(line=>line.includes('\t')).map(line=>line.split('\t'));
const recovered=fields(part('B','C')).map(([word,type,op,group,gloss,mod,expand,target,fold,chain,nuclear])=>({...nuclear?{nuclear:JSON.parse(nuclear)}:{},word,type,op,group,gloss,...fold?{fold:JSON.parse(fold)}:{},...chain?{chain}:{},...target?{target}:{},...expand?{mod,expand}:{}}));
const codes=new Map(fields(part('A','B')).map(([id,type,mods,definition])=>[id,{type,mods,definition}]));
const S=require('./syntax'),L=require('./semantics');
const byWord=xs=>[...xs].sort((a,b)=>a.word.localeCompare(b.word,'en'));
const mods=['logic','math','speech'];
const lookup=new Map();
for(let i=0;i<8;i++){
  const active=mods.filter((_,n)=>i&(1<<n));
  lookup.set(active.join(','),L.dictionary(recovered,{mods:active,strict:true}));
}
test('Rebuild the dictionary from Appendix B',()=>{
  assert.deepEqual(byWord(recovered),byWord(require('./lexicon')));
  assert.deepEqual(byWord(recovered),byWord(JSON.parse(read('data/words.json'))));
  for(const [k,d] of lookup){
    const active=k.split(',');
    for(const w of recovered) {
      const expected=w.expand?active.includes(w.mod):w.op!=='-'&&codes.get(w.op).mods.split('+').some(id=>active.includes(id));
      assert.equal(d.get(w.word).enabled,expected,k+' '+w.word);
    }
  }
});
test('All operator codes in Appendix A',()=>{
  const data=JSON.parse(read('data/rules.json'));
  assert.equal(codes.size,Object.keys(L.codes).length);
  assert.equal(codes.size,data.length);
  for(const [id,{type,mod,expand}] of Object.entries(L.codes)){
    const r=codes.get(id);
    assert.equal(r.type,type,id);
    assert.equal(r.mods.split('+')[0],mod,id);
    assert.equal(r.definition,data.find(x=>x.id===id).definition,id);
    if(!expand) continue;
    assert.equal(r.definition,expand,id);
    const d=L.dictionary([...recovered,{word:'kupo',type,mod,expand:r.definition}],{mods,strict:true});
    assert.ok(d.get('kupo').enabled,id);
  }
});
test('Standalone registration examples',()=>{
  const blocks=Array.from(doc.matchAll(/~~~json\n([\s\S]*?)\n~~~/g),m=>JSON.parse(m[1]));
  assert.ok(blocks.length>=11);
  for(const block of blocks) L.dictionary([...recovered,...L.unpack(block)],{mods,strict:true});
  for(const [,file,data] of doc.matchAll(/### ([a-z-]+\.json)\n\n~~~json\n([\s\S]*?)\n~~~/g))
    assert.deepEqual(JSON.parse(data),JSON.parse(read(file)));
});
for(const stem of ['usage','examples'])test('Recompute data/'+stem+'.jsonl trees and turns',()=>{
  const rows=read('data/'+stem+'.jsonl').trim().split('\n').map(row=>JSON.parse(row));
  if(stem==='usage')assert.deepEqual(byWord(rows).map(x=>x.word),byWord(recovered).map(x=>x.word));
  else {
    const ex=require('./examples');
    assert.deepEqual(rows.map(x=>x.source),ex.concat(ex.passages,ex.speech,ex.daily,ex.blocks).map(x=>x[1]));
  }
  for(const row of rows){
    const d=lookup.get(row.mods.join(',')),{lines,layout}=S.passage(row.source);
    assert.deepEqual(layout,row.options.layout);
    const asts=lines.map(S.parse);
    const actual=row.mode==='discourse'?L.discourse(asts,d,row.options):L.translate(asts[0],d,row.options);
    assert.deepEqual(asts,row.ast,row.source);
    assert.deepEqual(JSON.parse(JSON.stringify(actual)),row.result,row.source);
  }
});
