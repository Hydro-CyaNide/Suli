'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process')
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8')
for(const lang of ['zh','en']){
 const cwd=path.join(__dirname,lang)
 for(const args of [['build.js','--check'],['--test','--test-reporter=dot']])execFileSync(process.execPath,args,{cwd,stdio:'inherit'})
}
const tidy=words=>words.map(({gloss,group,...entry})=>entry)
assert.deepEqual(tidy(require('./zh/lexicon')),tidy(require('./en/lexicon')))
const normalize=x=>JSON.stringify(x).replaceAll('借[','loan[')
for(const file of ['usage','examples']){
 const [a,b]=['zh','en'].map(lang=>read(lang+'/data/'+file+'.jsonl').trim().split(/\r?\n/).map(JSON.parse))
 assert.equal(a.length,b.length)
 let quoted=0
 for(const [i,x] of a.entries()){
  const y=b[i]
  assert.equal(x.result.type,y.result.type)
  if(x.source!==y.source){
   assert.equal(file,'examples')
   assert.ok([108,109,177].includes(i+1))
   const removeText=s=>s.replace(/「(?:\\.|[^」])*」/gs,'「…」')
   assert.equal(removeText(x.source),removeText(y.source))
   assert.equal(normalize(x.result.logic).replaceAll('第一行。第二句！','Line one. Second sentence!').replaceAll('右」与左「','right」 and left「').replaceAll('你好。','Hello.'),normalize(y.result.logic))
   quoted++;continue
  }
  assert.equal(normalize(x.ast),normalize(y.ast),x.source)
  assert.equal(normalize(x.result.logic),normalize(y.result.logic),x.source)
 }
 console.log(file,a.length,'aligned, localized quotes',quoted)
}
for(const f of ['lessons.txt','extras.txt']){
 const extract=lang=>read(lang+'/textbook/source/'+f).split(/\r?\n/).filter(x=>/^[+>]/.test(x)).map(x=>x.split('|')[1])
 assert.deepEqual(extract('zh'),extract('en'))
}
for(const lang of ['zh','en']){
 const pages=fs.readdirSync(path.join(__dirname,lang),{recursive:true}).filter(s=>s.endsWith('.html'))
 for(const p of pages){
  const file=path.join(__dirname,lang,p)
  for(const [,link] of read(path.join(lang,p)).matchAll(/\b(?:href|src)="([^"<>$]+)"/g)){
   if(/^(#|https?:|data:|about:)/.test(link))continue
   const name=link.split(/[?#]/)[0]
   assert.ok(fs.existsSync(path.resolve(path.dirname(file),name)),p+' → '+link.slice(0,128))
  }
 }
}
console.log('Dictionary entries, examples, textbook sentences and reading links verified.')

require('./verify-m.cjs')
