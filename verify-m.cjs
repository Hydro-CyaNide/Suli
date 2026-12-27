'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {Words,Parts}=require('./m/words'),R=require('./m/parse'),M=require('./m/meaning'),books=require('./m/material')
const parse=s=>M.analyze(s),formula=s=>parse(s).formula
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8')
assert.equal(Parts&&Object.keys(Parts).length,63)
assert.equal(Words.size,1562)
assert.equal(new Set([...Words.values()].map(x=>x.topic)).size,58)
let derived=0,examples=0
for(const [w,e] of Words){
 const units=w.match(/../g)
 assert.ok(units.every(f=>Parts[f])&&units.length===e.hint.length&&e.meaning&&e.type,w)
 assert.equal(R.parse(w)[0].w,w)
 try{
  const v=M.analyze(w,{fragment:true})
  assert.doesNotMatch(v.formula,/undefined|NaN|null/,w)
 }catch(err){assert.match(err.message,/作用域|话轮|转述内容|可接续对象/,w)}
 if(e.special)continue
 for(const suffix of [...R.labels,'kiho']){
  const form=w+'n'+suffix
  if(suffix==='kiho'&&!['N','e>p'].includes(e.type)){assert.equal(R.entry(form),undefined);continue}
  assert.equal(R.entry(form).stem,w)
  assert.equal(R.entry(form).type,suffix==='kiho'?'Q':'e')
  assert.equal(R.parse(form)[0].w,form);derived++
 }
}
assert.equal(derived,8234)
for(const lines of Object.values(books))for(const l of lines.split('\n')){
 if(!/^[>?]/.test(l))continue
 const fields=l.slice(1).split('|'),s=fields[Number(l[0]==='?')].trim()
 const r=M.analyze(s,{fragment:fields[2]==='片段'})
 assert.doesNotMatch(r.formula,/undefined|null|NaN/,s)
 assert.deepEqual(r.alerts,[],s);examples++
}
assert.equal(formula('geka i dagi mifepi'),formula('na geka dagi ni mifepi'))
assert.equal(formula('yu mifepi ni bafe'),formula('na yu mifepi ni bafe'))
assert.match(formula('na lehiye dagi ni gado na tuhe doti'),/^∀x.*∃x/)
assert.match(formula('na tuhe doti ni na gado luhu ni na lehiye dagi'),/^∃x.*∀x.*gado\(r\d+, x\d+, x1\)/)
assert.match(formula('ye u dagi na hoti holugi na hoti safu hoti'),/^∀x1.*safu\(r\d+, x1, x1\)/)
assert.match(formula('yu mifepi ni suse ni pufe'),/^¬\(∃t/)
assert.match(formula('yu mifepi ni pufe ni suse'),/^∃t.*¬/)
assert.match(formula('wi bapo na geka dupa'),/^∃r.*dula/)
assert.equal(formula('wi migu gekankiho. gekanhoti mifepi.'),formula('wi migu na geka kiho gekanhoti. gekanhoti mifepi.'))
assert.deepEqual(parse('Na. wi migu gekankiho. gekanhoti mifepi. Ni.').labels,{})
assert.match(formula('wi migu geka. suho mifepi.'),/mifepi\(r\d+, x\d+\)/)
assert.match(formula('na geka kiho hoti ni mifepi ni suke na wi migu hoti'),/^∀x/)
assert.match(formula('oMalika mifepi'),/tutiho\("Malika"\)/)
assert.match(formula('wi aLumi yu'),/借\["Lumi"\].*wi, yu/)
assert.notEqual(formula('wi aLumi yu'),formula('wi aLumiyu'))
assert.equal(formula('nuo wo Mi Ra wo mifepi'),formula('nuo「Mi Ra」 mifepi'))
assert.equal(formula('wi lasatu 「a.「b」」'),formula('wi lasatu nue wa a.「b」 wa'))
assert.equal(parse('yu gado tule ni bafe. fefe.').steps[1].reply,1)
assert.equal(formula('duti dulo dupa lome dufo'),'(1 < 2 ∧ 2 ≤ 4)')
assert.equal(formula('duti heta dupa ni meti dumu'),'(1 + 2) = 3')
assert.equal(formula('a!'),formula('soha'))
for(const s of ['na ni','yu ni migu wi','geka u dagi mifepi','oMa i dagi','oMira i geyo','aLumi n hoti','migu n kiho','gekanhotinhopa','wi migu','wi wi yu','wi migu gekankiho. hoti mifepi.','wi migu gekankiho ni pufe. gekanhoti mifepi.','na wi migu gekankiho ni sofe na gekanhoti mifepi','Na. gekankiho mifepi. Ni. gekanhoti gafuta.','na geka kiho wi ni mifepi','oMalik mifepi','nuo「」 mifepi','wi lasatu 「未闭合','oYi geyo','oWu geyo','geka i dagi u mifepi','na geka kiho hoti ni mifepi. na geka kiho hoti ni gafuta.']){
 assert.throws(()=>parse(s),Error,s)
}
for(const file of ['index.html','classic.html','m/index.html']){
 const page=read(file)
 for(const [,s] of page.matchAll(/(?:src|href)="([^"]+)"/g)){
  if(/^(#|\?|https?:)/.test(s)||file==='classic.html'&&!s.startsWith('zh/')&&!s.startsWith('en/'))continue
  assert.ok(fs.existsSync(path.join(__dirname,path.dirname(file),s.split(/[?#]/)[0])),s)
 }
}
for(const f of fs.readdirSync(path.join(__dirname,'m')))assert.doesNotMatch(read('m/'+f),/原版|SuliSyntax|SuliLogic|toOriginal|fromOriginal|originalGloss|\.\.\/(zh|en)\//)
console.log('Mneme OK',Words.size,'entries',derived,'derived forms',examples,'teaching examples and answers')
