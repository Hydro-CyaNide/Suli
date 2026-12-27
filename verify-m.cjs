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
// 检查三个入口及无脚本提示链接，保证用户即使禁用 JS 也能阅读课程。
const lesson=read('m/learn.html').replace(/\r\n/g,'\n').replace(/^\uFEFF/,'')
assert.equal(lesson,require('./build-m.cjs').lessonPage(),'请用 node build-m.cjs 更新教材')
assert.doesNotMatch(lesson,/<script\b/i)
assert.equal(lesson.match(/class="exercise"/g).length,8)
assert.equal(read('m/index.html').match(/href="learn\.html(?:#s1)?"/g).length,4)
for(const [,id] of lesson.matchAll(/href="#([^"]+)"/g))assert.ok(lesson.includes('id="'+id+'"'))
for(const [,mode,s] of lesson.matchAll(/href="index\.html#read\/(s|f)\/([^"]+)"/g)){
 assert.ok(M.analyze(decodeURIComponent(s),{fragment:mode==='f'}).formula)
}
for(const [left,link,right] of [['geka','i','dagi'],['wo','i','doti'],['yu','i','migu'],['tuhe','u','doti'],['wi','u','migu']]){
 const pair=R.tree(R.parse(left+' '+link+' '+right)[0])
 assert.equal(pair,R.tree(R.parse('na '+left+' '+right+' ni')[0]))
 assert.throws(()=>R.parse(left+(link==='i'?' u ':' i ')+right))
}
assert.equal(formula('wi u migu mifepi'),formula('na wi migu ni mifepi'))
assert.equal(formula('wi gado tuhe u doti'),formula('wi gado na tuhe doti ni'))
const vm=require('node:vm'),context=vm.createContext({})
vm.runInContext('Object.hasOwn=Object.fromEntries=String.prototype.replaceAll=Array.prototype.flat=Array.prototype.flatMap=Array.prototype.at=Array.prototype.with=Array.prototype.findLast=undefined',context)
for(const f of ['words','parse','meaning','material']){
 vm.runInContext(read('m/'+f+'.js'),context,{filename:f+'.js'})
}
assert.equal(vm.runInContext("renderBook('learn').body",context),books.renderBook('learn').body)
for(const s of ['geka i dagi mifepi','wi gado tuhe u doti','yu gado tule ni bafe. fefe.','wi migu gekankiho. gekanhoti mifepi.']){
 assert.equal(vm.runInContext('Logic.analyze('+JSON.stringify(s)+').formula',context),formula(s))
}
assert.doesNotMatch(read('m/site.js'),/Object\.hasOwn\(|\.replaceAll\(|\.flatMap\(|\.flat\(/)
for(const file of ['index.html','classic.html','m/index.html','m/learn.html']){
 const page=read(file)
 for(const [,s] of page.matchAll(/(?:src|href)="([^"]+)"/g)){
  if(/^(#|\?|https?:)/.test(s)||file==='classic.html'&&!s.startsWith('zh/')&&!s.startsWith('en/'))continue
  assert.ok(fs.existsSync(path.join(__dirname,path.dirname(file),s.split(/[?#]/)[0])),s)
 }
}
for(const f of fs.readdirSync(path.join(__dirname,'m')))assert.doesNotMatch(read('m/'+f),/原版|SuliSyntax|SuliLogic|toOriginal|fromOriginal|originalGloss|\.\.\/(zh|en)\//)
console.log('Mneme OK',Words.size,'entries',derived,'derived forms',examples,'teaching examples and answers')
