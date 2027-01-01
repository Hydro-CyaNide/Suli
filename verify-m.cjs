'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {Words,Parts}=require('./m/words'),R=require('./m/parse'),M=require('./m/meaning'),books=require('./m/material')
const parse=s=>M.analyze(s),formula=s=>parse(s).formula
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8')
assert.equal(Parts&&Object.keys(Parts).length,63)
assert.equal(Words.size,1568)
assert.equal(new Set([...Words.values()].map(x=>x.topic)).size,58)
let derived=0,examples=0
for(const [w,e] of Words){
 const units=R.units(w)
 assert.ok(units.every(f=>Parts[f])&&units.length===e.hint.length&&e.meaning&&e.type,w)
 assert.equal(R.parse(w)[0].w,w)
 // 本土词在紧缩式两侧都要能唯一还原。固定单拍词 wi 检查右侧。
 const link='aou'.includes(w.slice(-1))?'i':'u'
 assert.equal(R.tree(R.parse(w+link+'dagi')[0]),R.tree(R.parse('na '+w+' dagi ni')[0]))
 assert.equal(R.tree(R.parse('wiu'+w)[0]),R.tree(R.parse('na wi '+w+' ni')[0]))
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
assert.equal(derived,8242)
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
assert.deepEqual(parse('nane. wi migu gekankiho. gekanhoti mifepi. neni.').labels,{})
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
for(const s of ['na ni','yu ni migu wi','geka u dagi mifepi','oMa i dagi','oMira u geyo','aLumi n hoti','migu n kiho','gekanhotinhopa','wi migu','wi wi yu','wi migu gekankiho. hoti mifepi.','wi migu gekankiho ni pufe. gekanhoti mifepi.','na wi migu gekankiho ni sofe na gekanhoti mifepi','nane. gekankiho mifepi. neni. gekanhoti gafuta.','na geka kiho wi ni mifepi','oMalik mifepi','nuo「」 mifepi','wi lasatu 「未闭合','oYi geyo','oWu geyo','geka i dagi u mifepi','na geka kiho hoti ni mifepi. na geka kiho hoti ni gafuta.']){
 assert.throws(()=>parse(s),Error,s)
}
// 所有内容页都必须有独立地址，解析器和词典在脚本不可用时也有正文。
const outputs=require('./build-m.cjs').pages(),lesson=outputs.learn
const staticHTML=page=>page.replace(/<script>[\s\S]*?<\/script>/gi,'')
const home=read('m/index.html')
for(const [route,source] of Object.entries(outputs)){
 assert.equal(read('m/'+route+'.html').replace(/\r\n/g,'\n'),source,'请用 node build-m.cjs 更新 '+route)
 if(route==='spell')new (require('node:vm').Script)(source.split('<script>')[1].split('</script>')[0])
 else if(['read','lex'].includes(route)){
  assert.ok(staticHTML(source).includes('id="fallback"'))
  new (require('node:vm').Script)(source.split('<script>')[1].split('</script>')[0])
 }else assert.doesNotMatch(source,/<script\b/i)
 if(route!=='guide')assert.ok(home.includes('href="'+route+'.html"'))
}
for(const route of ['logic','read','lex','learn','special','parts'])assert.ok(home.split('class="cards">')[1].includes('href="'+route+'.html"'))
assert.equal(lesson.match(/class="exercise"/g).length,11)
assert.equal(staticHTML(outputs.lex).match(/id="w-/g).length,Words.size)
assert.equal(outputs.parts.match(/id="p-/g).length,Object.keys(Parts).length)
for(const source of [home,...Object.values(outputs)]){
 for(const [,link] of staticHTML(source).matchAll(/href="([^"]+)"/g)){
  if(link.startsWith('#'))assert.ok(source.includes('id="'+link.slice(1)+'"'),link)
  assert.doesNotMatch(link,/#(?:logic|spec|lex|read|learn|parts)(?:\/|$)/)
  const url=new URL(link.replace(/&amp;/g,'&'),'https://example.org/m/')
  if(url.pathname.endsWith('/spell.html')&&url.searchParams.has('text'))assert.ok(R.spelling.encode(url.searchParams.get('text')))
  else if(url.searchParams.has('text'))assert.ok(M.analyze(url.searchParams.get('text'),{fragment:url.searchParams.has('fragment')}).formula)
  if(url.searchParams.has('word'))assert.ok(['dun','no'].includes(url.searchParams.get('word'))||R.entry(url.searchParams.get('word')))
  if(url.searchParams.has('cv'))assert.ok(Parts[url.searchParams.get('cv')])
 }
}
const P=require('./m/personal'),base={word:'pugeyo',type:'N',meaning:'没在睡觉',script:'pufe(geyo($1))'}
const custom=[P.check(base),P.check({word:'pumigu',type:'R',meaning:'被听见',script:'migu($2,$1)'})]
for(const word of ['geka','na','nuhoti','yinana','wuwu','gekanhoti','abc','papapapapa'])assert.throws(()=>P.check({...base,word}))
for(const script of ['pufe($1)','pufe(geyo($2))','geyo(yu)','geyo($1,$1)','geyo($1);alert(1)','pugeyo($1)','hoti','constructor','pufe('.repeat(15)+'geyo($1)'+')'.repeat(15)])assert.throws(()=>P.check({...base,script}))
assert.throws(()=>P.decode(P.encode([custom[0],custom[0]])))
assert.throws(()=>P.decode('[{"word":"geka","meaning":"x","type":"e"}]'))
assert.deepEqual(P.decode(P.encode(custom)),custom)
P.install(custom)
assert.equal(formula('yu pugeyo'),'¬(∃r1.geyo(r1, yu))')
assert.equal(formula('wi pumigu yu'),formula('yu migu wi'))
assert.match(formula('geka i dagi pugeyo'),/^∀x1.*¬.*geyo\(r3, x1\)/)
assert.match(formula('wi migu pugeyonkiho. pugeyonhoti mifepi.'),/mifepi\(r4, x1\)/)
assert.match(M.analyze('pugeyo',{fragment:true}).formula,/^λx1\.¬/)
P.install([P.check({...base,script:''})])
assert.equal(formula('yu pugeyo'),'∃r1.pugeyo(r1, yu)')
P.install([])
assert.throws(()=>formula('yu pugeyo'))
assert.equal(Words.size,1568)
for(const [left,link,right] of [['geka','i','dagi'],['wo','i','doti'],['yu','i','migu'],['tuhe','u','doti'],['wi','u','migu']]){
 const pair=R.tree(R.parse(left+' '+link+' '+right)[0])
 assert.equal(R.tree(R.parse(left+link+right)[0]),pair)
 assert.throws(()=>R.parse(left+(link==='i'?'u':'i')+right),/紧缩元音/)
 assert.equal(pair,R.tree(R.parse('na '+left+' '+right+' ni')[0]))
 assert.throws(()=>R.parse(left+(link==='i'?' u ':' i ')+right))
}
assert.equal(formula('wi u migu mifepi'),formula('na wi migu ni mifepi'))
assert.equal(formula('wi gado tuhe u doti'),formula('wi gado na tuhe doti ni'))
for(const [joined,explicit] of [
 ['Yeudagi tupo tuheudoti','na ye dagi ni tupo na tuhe doti ni'],
 ['wi migu gekankiho. wi gekanhotiumigu','wi migu gekankiho. wi na gekanhoti migu ni'],
 ['12isodu dulo 0','12 i sodu dulo 0'],['16usodu dulo 0','16 u sodu dulo 0'],
 ['duntipaisodu dulo 0','12 i sodu dulo 0'],['3.05isodu dulo 0','3.05 i sodu dulo 0'],
 ['gekai2 mifepi','na geka 2 ni mifepi']
])assert.equal(formula(joined),formula(explicit))
for(const s of ['yeudagiutupo','gekaidoti i dagi','wiu oMira','niudagi','16isodu'])assert.throws(()=>R.parse(s))
assert.deepEqual(R.scan('wi pogu oKai. wi lasatu 「yeudagi」.')[0].map(x=>x.w),['wi','pogu','oKai'])
assert.equal(R.scan('wi lasatu 「yeudagi」.')[0][2].v,'yeudagi')
assert.deepEqual(R.scan('yeudagi')[0].map(x=>x.at),[0,2,3])

const corpus=require('./m/corpus.json'),math=require('./m/math'),patterns=require('./m/patterns')
// 数字拼读、旧构造和阿拉伯写法共用同一语义，不对长整数作浮点转换。
const nums=R.numbers,expr=s=>M.analyze(s,{fragment:true}).formula
for(const [s,w] of Object.entries({
 '0':'duge','3':'dumu','10':'taki','100':'tapaku','1000':'tamuku','1000000':'taheku',
 '12':'duntipa','16':'duntihe','26':'dunpahe','2026':'dunpagepahe','305':'dunmugedo',
 '第12':'dunfitipa','#12':'dunfitipa','−3.05':'dunsomutugedo','3/4':'dunmumefo',
 '2E+8':'dunpatasa','1.2e-5':'duntitupatasodo','-2/3':'dunsopamemu'
})){
 assert.equal(R.scan(s)[0][0].w,w,s)
 assert.equal(expr(s),expr(w),w)
 assert.equal(R.entry(s).word,w)
 assert.deepEqual(math.analyze(R.parse(w)),math.analyze(R.parse(s)))
}
for(let i=0;i<=9999;i++){
 const num=nums.read(String(i))
 assert.equal(nums.read(num.word).source,String(i))
 if(num.word.startsWith('dun'))assert.ok(!Words.has(num.word))
}
for(const k of ['0','3','10','16','26','100','1000','1000000','duntige','2026','90071992547409931234']){
 assert.equal(formula('geka '+k+' mifepi'),formula('geka medu '+k+' mifepi'))
 assert.equal(formula('na geka '+k+' ni mifepi'),formula('geka '+k+' mifepi'))
}
for(const k of ['-2','0.5','3.0','2e8','1/2','第3','dunfimu'])assert.throws(()=>parse('geka '+k+' mifepi'),/计数中心/)
for(const s of ['dun','dunmu','dunxi','duntita','dunmege','duntime','dunfige','duntimege','第0','#0','1/0','3.05.6','00','01.0','.5','1e-','2/-3','25%'])assert.throws(()=>R.scan(s))
assert.equal(expr('3.05'),expr('dumu tutidu na duge dulufi dudo'))
assert.equal(expr('3/4'),expr('dumu mepa dufo'))
assert.equal(expr('第12'),expr('12 fidu'))
assert.equal(expr('2e8'),expr('2 hegu na 10 duguku 8'))
assert.equal(expr('1.2e-5'),expr('1.2 hegu na 10 duguku na 5 sodu'))
assert.equal(expr('0.050'),'0.050')
assert.equal(expr('90071992547409931234'),'90071992547409931234')
assert.equal(parse('3.05 meti 3.05. 2 dulo 3.').steps.length,2)
assert.match(formula('wi lasatu 「3.05. 1/0.」'),/"3.05. 1\/0."/)
assert.equal(formula('16 u sodu dulo 0'),formula('duntihe u sodu dulo duge'))
assert.throws(()=>parse('16 i sodu dulo 0'),/紧缩元音 u/)
assert.equal(formula('12 i sodu dulo 0'),formula('duntipa i sodu dulo duge'))
assert.equal(R.entry('dutihe').type,'N>e>Q')
assert.equal(expr('dupahe'),'ℚ')
assert.equal(expr('dugehe'),'ℂ')
assert.match(expr('geka gifi 3 na lote tafidu'),/λx1.*geka\(r2, x1\).*y3.*geka\(r4, y3\).*tafidu\(.*y3, x1\).* = \(3 − 1\)/)
for(const n of ['第3','dumu','dunfimu','na dumu fidu ni'])assert.equal(expr('geka gifi '+n+' na lote tafidu'),expr('geka gifi 3 na lote tafidu'))
for(const n of ['0','-1','1.5','2/3','na 0 fidu ni'])assert.throws(()=>expr('geka gifi '+n+' na lote tafidu'),/正整数/)
assert.match(formula('geka gifi 3 na lote tafidu ni ni 2 damaye'),/= \(3 − 1\).* = 2$/)
assert.equal(math.analyze(R.parse('1/2 heta 1/3'))[0],'((1 ÷ 2) + (1 ÷ 3)) = 5/6')
assert.match(math.analyze(R.parse('0.1 heta 0.2'))[0],/ = 3\/10$/)
assert.match(math.analyze(R.parse('90071992547409931234 heta 1'))[0],/ = 90071992547409931235$/)
assert.deepEqual(math.analyze(R.parse('1e9999999999')),['(1 × 10^9999999999)'])
assert.equal(corpus.length,400)
assert.ok(home.includes('试读 '+corpus.length+' 条'))
assert.equal(new Set(corpus.map(x=>x[1])).size,29)
for(const [i,[number,group,label,s,alternate]] of corpus.entries()){
 assert.equal(number,i+1)
 assert.ok(label&&group)
 const result=M.analyze(s,{alternate})
 const short=M.analyze(s,{alternate,compact:true})
 assert.deepEqual(short.labels,result.labels,s)
 assert.deepEqual(short.turns,result.turns,s)
 assert.deepEqual(short.steps.map(x=>x.tree),result.steps.map(x=>x.tree),s)
 assert.doesNotMatch(short.formula,/undefined|NaN|null/,s)
 for(const [v] of short.formula.matchAll(/\br\d+\b/g))assert.ok(short.formula.includes('∃'+v+'.'),s+' '+v)
 assert.deepEqual(result.alerts,[],s)
 assert.doesNotMatch(result.formula,/undefined|NaN|null/,s)
 const notation=math.analyze(R.parse(s))
 if(group==='数字'||group==='数学')assert.ok(notation.length,s)
 assert.doesNotMatch(notation.join(''),/undefined|NaN|null/,s)
}
// ° 只省略独占实例的谓述。不能按字符串改写引文、同号文本或共享的 r。
const brief=s=>M.analyze(s,{compact:true}).formula
// no 在最小谓述组中绑定。实例修饰与动作一起进入抽象体。
function sameMeaning(a,b){
 for(const render of [formula,brief])assert.equal(render(a),render(b),a)
}
// 三个实词按原有分组取参。与展开式逐项比对量词、空位和实例。
for(const [id,expanded] of [
 [371,'wi buki buse ni pigi tagaseutaduta'],
 [372,388],[373,389],
 [374,'dogeka gime wiudogi ni gafu na folika gime yuidogi ni ni pigi mapi ni suse'],
 [375,319],[376,'dogeka gime wiudogi ni gime na fepo taduta ni ni geyo'],
 [377,'wi wopi ni pigi na logase taduta'],
 [378,'dogeka gime pupote ni buki woka ni pigi tagase'],
 [379,321],[380,'wi buki buse ni pigi tagaseutaduta ni pime wa towa'],
 [381,'wi buki buse ni pigi tagaseutaduta ni pufe'],
 [382,'no buki buse ni pigi tagaseutaduta ni bagi'],
 [383,'wi pogu na dogeka gime na wi dogi'],[384,352],
 [385,'dogekaidagi buki woka ni pigi tagase'],
 [386,'wi buki buse ni pigi tagaseutaduta ni piho ni kiho hoti tosupo.'],
 [387,'wi leki togi yu ni pigi mapi']
])sameMeaning(corpus[id-1][3],typeof expanded==='number'?corpus[expanded-1][3]:expanded)
sameMeaning('wi bubu ni me tagase ni mase ni suse','wi buki buse ni pigi tagase ni mase ni suse')
sameMeaning('dogeka me pupote ni dagi ni geyo','dogeka gime pupote ni dagi ni geyo')
sameMeaning('wi pogu na dogeka do wi. suho geyo.','wi pogu na dogeka gime wiudogi. suho geyo.')
sameMeaning('wiububu ta tagase ni piho ni kiho hoti tosupo. hoti waipilu towa.','wi buki buse ni pigi tagaseutaduta ni piho ni kiho hoti tosupo. hoti waipilu towa.')
sameMeaning('wi pogu ye. dogeka do suho ni geyo.','wi pogu ye. dogeka gime suhoidogi ni geyo.')
sameMeaning('folika do nuo「小明」 ni geyo','folika gime na nuo「小明」 dogi ni ni geyo')
sameMeaning('wi pogu na tuhe do wiufeluye','wi pogu na tuhe gime dogiuluhu wiufeluye')
sameMeaning('wi pogu na tuhe do na wiufeluye dagi','wi pogu na tuhe gime dogiuluhu na wiufeluye dagi')
sameMeaning('wi pogu na wi dogekaido','wi pogu na dogeka do wi')
sameMeaning('dogeka ta lote fepo ni geyo','dogeka gime loteutaduta fepoitaduta ni geyo')
sameMeaning('wiububu ta tagase','wi bubu ni ta tagase')
sameMeaning('wi bubu ni me tosupo ni ta tagase','wi buki buse ni pigi tosupo tagaseutaduta')
sameMeaning('wi pogu na dogeka do na ye kiho hoti','wi pogu na dogeka gime dogiuluhu na ye kiho hoti')
sameMeaning('wi pogu na pupote dogekaime','wi pogu na dogeka me pupote')
sameMeaning('wi pogu na fepo dogekaita','wi pogu na dogeka ta fepo')
sameMeaning('wi pogu na dogeka do wi ni ni me mapi','wi pogu na dogeka gime wiudogi ni ni pigi mapi')
assert.match(brief('wiububu ta tagase'),/buki\(r3, wi, x1\).*taduta°\(.*r3\)/)
assert.match(brief(corpus[392][3]),/∀x.*feluye°.*→ dogi°/)
assert.equal(R.tree(R.parse('wiububu ta tagase')[0]),'(ta (bubu wi) tagase)')
assert.equal(R.tree(R.parse('dogeka do wi ni gafu na folika do yu ni ni suse')[0]),'(suse (gafu (do dogeka wi) (do folika yu)))')
assert.equal(R.tree(R.parse('wi bubu ta tagase')[0]),'(bubu wi ta tagase)')
for(const w of ['do','me','ta']){
 assert.equal(R.stress(w),'ˈ'+w)
 sameMeaning('wi lasatu nue '+w+' Mira '+w,'wi lasatu 「Mira」')
}
for(const s of ['nai','neu','wido','yudo','wi bubu neu tagase','dogeka nai wido geyo','wi bubu ta tagase','wi do dogeka','dogeka do wi yu','dogeka do gafu ni geyo','wi me fepo','dogeka me dogi wi ni geyo','wiububu ta dogi','wi geyo ni pufe ni me mapi','wi geyo ni mase ni ta tagase'])assert.throws(()=>parse(s),Error,s)
for(const w of ['nai','neu','wido','yudo']){
 assert.equal(R.entry(w),undefined)
 for(const f of fs.readdirSync(path.join(__dirname,'m')))assert.doesNotMatch(read('m/'+f),new RegExp('\\b'+w+'\\b'),f)
}
for(const [w,alias,s] of [['bubu','bubugi','wi bubu ni ta tagase']]){
 const item=P.check({...base,word:alias,script:Words.get(w).script})
 assert.deepEqual(item.definition,Words.get(w).definition)
 try{P.install([item]);sameMeaning(s,s.replace(w,alias))}finally{P.install([])}
}
for(const script of ['doti(buse)','buki($1,doti(yu))','buki($1,doti(buki))','meti($1,doti(buse))'])assert.throws(()=>P.check({...base,script}))
{
 const old=['bubu','wido','yudo','bubu-n-wido'].map(word=>({...base,word,hint:word.includes('-')?'食食我持':''}))
 const changes=[],moved=P.decode(P.encode(old),(a,b)=>changes.push([a,b]))
 assert.equal(changes.length,1)
 assert.equal(moved[3].word,moved[0].word+'-n-'+moved[1].word)
 assert.deepEqual(P.decode(P.encode(moved)),moved)
}
for(const [word,x] of Words){
 if(x.type!=='R'||x.special)continue
 for(const body of ['no '+word+' wi','wi '+word+' no','no '+word+' no']){
  sameMeaning(body+' ni bagi','hohe holugi na '+body.replaceAll('no','hohe')+' ni ni bagi')
 }
 for(const mod of ['pime ya paya','pigi mapi']){
  sameMeaning('no '+word+' togi ni '+mod+' ni bayu','hohe holugi na na hohe '+word+' togi ni '+mod+' ni ni bayu')
 }
}
for(const [short,long] of [
 ['yeudagi na no safu no','ye dagi na hoti holugi na hoti safu hoti'],
 ['yeudagi na hoti holugi na tuhe doti na hoti tupo no','ye dagi na hoti holugi na tuhe doti na hopa holugi na hoti tupo hopa'],
 ['wi pogu na ye kiho hohe. no safu hohe ni bayu','wi pogu na ye kiho hohe. hoti holugi na hoti safu hohe ni ni bayu'],
 ['no papi togi ni pigi mapi ni pime ya paya ni hema','hohe holugi na na na hohe papi togi ni pigi mapi ni pime ya paya ni ni hema'],
 ['no poguiheho togi pegi ni bagi','hohe holugi na hohe heho pogu togi pogu pegi ni ni bagi'],
 ['no dogaki togi towa ni koyu','hohe holugi na hohe dogaki togi towa ni ni koyu'],
 ['no tupo tuheudagi ni hema','hohe holugi na hohe tupo na tuhe dagi ni ni ni hema'],
 ['no bapo dogeka ni hema','hohe holugi na hohe bapo dogeka ni ni hema']
])sameMeaning(short,long)
// 字符、音译、长词与普通句法共用同一个解析器。
{
 const S=R.spelling
 assert.equal(S.encode('[pH]').spoken,'nau li pei hei noi')
 assert.equal(S.encode('[a01bC]').spoken,'nau lo aha ge ti bei ta tsei noi')
 assert.equal(S.encode('[H₂O]').spoken,'nau hei si pa oho noi')
 assert.equal(S.encode('[Ca²⁺]').spoken,'nau tsei li aha pu pa pu ha noi')
 assert.equal(S.encode('[DNA]',true).spoken,'dei nei aha')
 assert.equal(S.decode(S.split('naugeihinoi')),'[0I]')
 assert.equal(S.decode('nau lo pei ta hei noi'),'[pH]')
 assert.equal(S.beats('nau li pei hei noi'),5)
 assert.equal(S.code.length,new Set(S.code).size)
 // 从前缀重合处依次消去共同部分，空余串不应是完整拼读单元。
 let rest=new Set(S.code),seen=new Set()
 while(rest.size){
  const next=new Set()
  for(const a of rest)for(const b of S.code){
   if(a===b)continue
   if(a.startsWith(b))next.add(a.slice(b.length))
   if(b.startsWith(a))next.add(b.slice(a.length))
  }
  for(const tail of next)assert.ok(!S.code.includes(tail),tail)
  const key=[...next].sort().join(',')
  if(seen.has(key))break
  seen.add(key);rest=next
 }
 const roundTrip=(src,short=false)=>{
  const {spoken}=S.encode(src,short)
  assert.equal(S.decode(spoken),src)
  assert.equal(S.decode(S.split(spoken.replaceAll(' ',''))),src)
 }
 const alphabet=[...S.letters+S.letters.toLowerCase()+'0123456789'+Object.keys(S.marks).join('')+Object.values(S.scripts).join('')]
 assert.equal(alphabet.length,93)
 for(const a of alphabet)for(const b of alphabet)roundTrip('['+a+b+']')
 for(const a of S.letters)for(const b of S.letters)for(const c of S.letters)roundTrip('['+a+b+c+']',true)
 let seed=56186
 const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor((seed/4294967296)*n)}
 const randomString=()=>['','a','o'][rand(3)]+'['+Array.from({length:1+rand(32)},()=>alphabet[rand(alphabet.length)]).join('')+']'
 for(let i=0;i<5000;i++)roundTrip(randomString()+' '+randomString())
 for(const src of ['[H₂O]','[A01]','[a01bC]','[X#2]','[API:ABC]','[3.05]','[1e-5]','[C++]','[mRNA]','[Ca²⁺]','o[WHO]','a[PCR]']){
  const prefix=src[0]==='a'?'wi ':'',tail=prefix?' yu':' meti '+src
  sameMeaning(prefix+S.encode(src).spoken+tail,prefix+src+tail)
 }
 for(const src of ['nau noi','nau nei','nau nau nei noi','nau lo so nei noi','nau pu nei noi','nau ta nei noi','nau lo lo hei noi','nau si noi','nei nau nei noi','nau rei noi nei','nua nei noi','nau ha xyz noi','nau ge ge ta noi','nau li noi','nau lo pei li hei noi','nau li ge noi'])assert.throws(()=>S.decode(src),Error,src)
 for(const src of ['[A][B]','a[]','[H2 O]','[C]i','[C] i pogu','oMira u pogu','oMira-u-','o-u-Li','oMira-u--u-Li','geka i aLumi','geka-n-hoti','geka-n-dipugi','oMira i [A]','oMira i na wi pogu','[A–1]','[β]','[[a]]','noisafu','nau pei noiwi','nau hei','nau pe i noi','nau hei\nnoi'])assert.throws(()=>R.parse(src),Error,src)
 for(const [a,b] of [
  ['[DNA] tudu ni meti 3','「DNA」 tudu ni meti 3'],['[A] tuti','「A」 tuti'],
  ['wi pogu na [DNA] kogi','wi pogu na 「DNA」 kogi'],['wi na [PCR] kolu ni togi','wi na 「PCR」 kolu ni togi'],
  ['wi a[PCR] togi','wi nua「PCR」 togi'],['wi pogu o[WHO]','wi pogu nuo「WHO」'],
  ['wi lasatu 「[DNA]」','wi lasatu nue「[DNA]」'],['oMira-u-Li i pogu mifepi','na nuo「Mira Li」 pogu ni mifepi'],
  ['aLumi i dagi geyo','na aLumi dagi ni geyo'],['oMira i aLumi','na oMira aLumi ni'],['oMira i geyo','oMira geyo'],
  ['eMira-u-Li meti 「Mira Li」','nue「Mira Li」 meti 「Mira Li」'],
  ['wi pogu wopade-n-dipuginkiho. wopade-n-dipuginhoti dipugi.','wi pogu na wopade-n-dipugi kiho hoti. hoti dipugi.']
 ])sameMeaning(a,b)
 assert.equal(R.stress('wopade-n-dipuginkiho'),'ˈwo.pa.den.ˌdi.pu.gin.ki.ho')
 assert.equal(R.scan('oMira-u-Li')[0][0].stress,'oˈMira.ʔu.ˌLi')
 const compound={word:'tuhe-n-yo',type:'N',meaning:'书房'}
 const long={...compound,word:'tuhe-n-yo-n-pugeyo'}
 const saved=P.decode(JSON.stringify([long,compound,base]))
 assert.throws(()=>P.decode(JSON.stringify([long,compound])))
 for(const word of ['tuhe-n-hoti','tuhe-n-kiho','tuhe-n-dupa','tuhe-n-','tuhe-n-nane','dogeka-n-gekanhoti'])assert.throws(()=>P.check({...compound,word}))
 try{
  P.install(saved)
  assert.deepEqual(P.decode(P.encode(saved)),saved)
  assert.equal(P.check(long).hint.length,6)
  assert.throws(()=>P.decode(P.encode([saved[0]])))
  assert.ok(parse('wi pogu tuhe-n-yo-n-pugeyonkiho. tuhe-n-yo-n-pugeyonhoti yo.').formula)
 }finally{P.install([])}
}
assert.equal(brief('no safu wi ni bagi'),'bagi(λx1.safu°(x1, wi))')
assert.equal(brief('wi safu no ni bagi'),'bagi(λx1.safu°(wi, x1))')
assert.equal(brief('wi lasatu 「no yeudagi」'),'lasatu°(wi, "no yeudagi")')
assert.deepEqual(parse('no safu wi ni bayu. kife.').labels,{})
assert.match(R.tree(R.parse('na no safu wi ni gime na wi safu no ni ni bagi')[0]),/no1.*no2/)
for(const bad of ['no','na no ni bagi','wi no yu','no i safu','noisafu','yeu no','no safu wi','wi pogu no ni bafe','no safu wi niu bagi',
 'no poguiheho togi pegi ni pime ya paya ni hema','no holugi na wi pogu yu ni ni bagi','wi pogu na ye kiho no ni ni bagi']){
 assert.throws(()=>parse(bad),Error,bad)
}
assert.ok(outputs.read.includes('id="compact" checked'))
assert.equal(brief('wi migu yu'),'migu°(wi, yu)')
assert.equal(formula('wi migu yu'),'∃r1.migu(r1, wi, yu)')
assert.equal(brief('wolo'),'wolo°()')
assert.equal(brief('wi lasatu 「∃r1.test(r1)」'),'lasatu°(wi, "∃r1.test(r1)")')
assert.equal(brief('wi papi togi ni pigi mapi'),'∃r1.(papi(r1, wi, togi) ∧ mapi°(r1))')
assert.equal(brief('wi lahu na yu pogu tose'),'∃r1.lahu(r1, wi, pogu°(yu, lapise(r1)))')
assert.equal(brief('wi lahu na yu pogu hosapi'),'∃r1.lahu(r1, wi, pogu°(yu, r1))')
assert.equal(brief('wi lahu na yu lasatu 「r1」'),'lahu°(wi, lasatu°(yu, "r1"))')
assert.match(brief(corpus[119][3]),/^lale°\(.*pogu°\(/)
assert.match(brief(corpus[120][3]),/^∃r1\.lahu\(r1, .*lapiyu\(r1\)/)
assert.match(brief(corpus[121][3]),/^∃r1\.lahu\(r1, .*lapise\(r1\).*lawasa\(r1\)/)
assert.match(brief(corpus[154][3]),/^∃r1.*buki\(r1, .*buki\(r1, /)
assert.match(brief(corpus[321][3]),/^∃r1.*papi\(r1, .*paya°\(x2\).*角色\(r1,/)
assert.match(brief(corpus[325][3]),/papi\(x1, .*mapi°\(x1\).*角色\(x1,/)
assert.equal(brief('3.05 meti na 305 mepa 100'),'3.05 = (305 ÷ 100)')
assert.deepEqual(math.analyze(R.parse('dupa heta dumu')),['(2 + 3) = 5'])
assert.deepEqual(math.analyze(R.parse('duti mepa duge')),['(1 ÷ 0)'])
assert.equal(math.analyze(R.parse(corpus[82][3]))[0],'3.05 = (305 ÷ 100)')
for(const s of ['na. wi geyo. ni.', 'nane neni','neni','nane. wi geyo.','nane. dogekankiho geyo. neni. dogekanhoti mafe.'])assert.throws(()=>parse(s))
assert.equal(formula('nane wi geyo neni'),'('+formula('wi geyo')+')')
assert.equal(parse('nane. wi geyo. nane. yu geyo. neni. neni.').turns.length,2)
assert.equal(formula('wi lasatu 「nane. ni. neni.」'),'∃r1.lasatu(r1, wi, "nane. ni. neni.")')
assert.deepEqual(R.scan('aLumi oAmi eMira')[0].map(t=>t.stress),['aˈLumi','oˈAmi','eˈMira'])
assert.throws(()=>R.scan('oAea'))
const stream=[]
R.scan('nane wi geyo ne yu geyo neni',stream)
assert.deepEqual(stream.map(t=>t.w),['nane','wi','geyo','ne','yu','geyo','neni'])
const detail=require('./m/special.json')
assert.deepEqual(Object.keys(patterns).sort(),[...Words.values()].filter(x=>x.special).map(x=>x.word).sort())
assert.deepEqual(Object.keys(patterns).sort(),Object.keys(detail).sort())
// 同一对象与同一实例。比较绑定位置，避免把每对的值提升到整个谓述之外。
const sample=n=>corpus[n-1][3],cut='wi papi togi ni ',modify=cut+'pime '
assert.match(formula(sample(319)),/dogeka\(r\d+, x1\).*pupote\(r\d+, x1\).*fepo\(r\d+, x1\)/)
assert.equal(formula('wi tupo na tuhe gime lataga na ye dagi'),formula('wi tupo na tuhe giluli lataga na ye dagi'))
assert.equal(formula('togi na dogeka gime pupote'),formula('dogeka giluhe pupote togi'))
assert.match(formula(sample(320)),/tuhe\(r\d+, x1\).*lataga\(r\d+, x1, yu\).*dowafi\(r\d+, x1, towa\).*tupo\(r\d+, wi, x1\)/)
assert.match(formula('na tuhe gime lataga yu ni gime fepo ni geyo'),/lataga\(r\d+, x1, yu\).*fepo\(r\d+, x1\).*geyo\(r\d+, x1\)/)
assert.deepEqual(parse(sample(323)).steps[0].folds.map(x=>x.items),[[['mapi']],[['ya','paya'],['wa','towa']]])
assert.deepEqual(parse(sample(331)).steps[0].folds[0].lifted,[true,false])
assert.equal(formula(sample(322)),formula(modify+'ya paya ni pime wa towa'))
assert.equal(formula(sample(322)),formula(sample(330)))
assert.match(formula(modify+'paya ya'),/ya\(r3, x2\) ∧ 角色\(r1, ⟨paya⟩, x2\)/)
for(const retired of ['pidoya','gipili','pisalu','gidahe']){
 assert.ok(!R.entry(retired)&&!patterns[retired]&&!detail[retired])
 assert.ok(!corpus.some(x=>x[3].includes(retired)))
 assert.throws(()=>R.scan(retired),/未登记/)
}
const migrated=P.decode(P.encode([
 {...base,type:'R',script:'pidoya($1,$2)'},
 {...base,word:'bubugi',type:'N>N>N',script:'@allProperties'},
 {...base,word:'bubupi',type:'p>N>p',script:'@modify'},
 {...base,word:'bubulu',type:'p>R>e>p',script:'@relate'}
]))
assert.deepEqual(migrated.map(x=>x.script),['pilu(ya,$1,$2)','@sameObject','@eventProperties','@sameEvent'])
assert.deepEqual(P.decode(P.encode(migrated)),migrated)
try{
 P.install(migrated)
 assert.equal(formula(modify+'pugeyo paya'),formula(modify+'ya paya'))
 assert.equal(formula(sample(319).replace('gime','bubugi')),formula(sample(319)))
 assert.equal(formula(sample(323).replace('pigi','bubupi').replace('pime','bubulu')),formula(sample(323)))
}finally{P.install([])}
assert.equal(formula(sample(323)),formula(cut+'pigi mapi ni pime ya i pilu paya ni pime wa i pilu towa'))
assert.match(formula(sample(323)),/^∃r1\.\(papi\(r1, .*mapi\(r\d+, r1\).*角色\(r1, ⟨ya⟩, x\d+\).*角色\(r1, ⟨wa⟩, towa\)/)
assert.match(formula(sample(39)),/^∀x1.*∃x3.*∃r5\.\(tupo\(r5, x1, x3\).*角色\(r5, ⟨wa⟩, towa\)/)
assert.match(formula(sample(324)),/^∀x1.*∃r3\.\(papi\(r3, x1, togi\).*∃x4.*角色\(r3, ⟨ya⟩, x4\)/)
assert.match(formula(sample(325)),/^∃r1.*∀x2.*角色\(r1, ⟨ya⟩, x2\)/)
assert.match(formula(sample(326)),/^∃x1.*papi\(x1, .*mapi\(r\d+, x1\).*角色\(x1, ⟨ya⟩, pegi\)/)
assert.match(formula(sample(327)),/sigisi\(r\d+, x2\) ∧ 角色\(r1, ⟨lomeya⟩, x2\)/)
assert.doesNotMatch(formula(sample(327)),/lomeya\(/)
assert.match(formula(sample(329)),/角色\(r1, ⟨λx2.*meya\(r\d+, x2\).*lote\(r\d+, x2\).*⟩, pegi\)/)
assert.match(formula(modify+'aMira yu'),/角色\(r1, ⟨借\["Mira"\]⟩, yu\)/)
// 每个内置 N 在角色位都应与显式 pilu 等价。完整括组可避免各词的紧缩元音差异。
let roles=0
for(const [k,x] of Words)if(x.type==='N'){
 const auto=formula(modify+k+' yu')
 assert.match(auto,/角色\(r1, ⟨/,k)
 assert.equal(auto,formula(modify+'na '+k+' pilu ni yu'),k)
 roles++
}
console.log('Implicit roles verified',roles)
try{
 P.install([P.check({...base,script:''})])
 assert.match(formula(modify+base.word+' yu'),/角色\(r1, ⟨pugeyo⟩, yu\)/)
 P.install(custom)
 assert.match(formula(modify+base.word+' yu'),/角色\(r1, ⟨λx2.¬\(.*geyo\(r\d+, x2\).*⟩, yu\)/)
}finally{P.install([])}
assert.match(formula(sample(155)+' ni pime dowafi towa'),/^∃r1.*buki\(r1, .*buki\(r1, .*dowafi\(r\d+, r1, towa\)/)
assert.throws(()=>parse(sample(155).replace('ludupi','helidu')+' ni pime dowafi towa'),/单一实例/)
assert.match(formula(sample(79)),/pidofe\(r\d+, r1,/)
assert.equal(math.analyze(R.parse(sample(95)))[0],'dahe(2) ∧ tipadu(2)')
assert.equal(formula('na wi papi togi ni pigi ni tosupo'),formula(cut+'pigi tosupo'))
assert.match(formula(modify+'ya paya ya pegi'),/角色\(r1, ⟨ya⟩, x\d+\).*角色\(r1, ⟨ya⟩, pegi\)/)
assert.match(formula(modify+'mapi tosupo'),/角色\(r1, ⟨mapi⟩, x2\)/)
assert.doesNotMatch(formula(sample(321)),/角色/)
assert.match(formula(modify+'na dowafi luhu ni towa'),/dowafi\(r\d+, towa, r1\)/)
assert.match(formula(modify+'bapo paya'),/bapo\(r\d+, r1, dula\(/)
assert.match(formula(modify+'ya na paya kiho hoti. hoti fepo.'),/角色\(r1, ⟨ya⟩, x2\).*fepo\(r\d+, x2\)/)
assert.match(formula('wi tupo tuhe ni pime wa towa. suho fepo.'),/tuhe\(r\d+, x2\).*fepo\(r\d+, x2\)/)
assert.match(formula('wi lale yu na howi gado tule ni ni pigi mapi'),/lale\(r1, .*mapi\(r\d+, r1\)/)
assert.match(formula(cut+'pigi mapi ni pufe'),/^¬\(∃r1/)
assert.throws(()=>parse(cut+'pufe ni pime ya pegi'),/没有可提取的单一实例/)
assert.throws(()=>parse(cut+'pigi mapi dowafi towa'),/只接实例性质/)
for(const [tail,error] of [['ya',/第 1 对缺少值/],['ya paya wa',/第 2 对缺少值/],['ya dowafi towa',/第 1 对需要值/],['towa wa',/先写角色/]])
 assert.throws(()=>parse(modify+tail),error)
for(const [tail,error] of [['lataga yu dowafi',/第 2 对缺少值/],['mapi lataga paya',/不能混排/],['lataga yu mapi',/不能混排/],['towa dowafi',/关系在值之前/],['aMira',/明确的 N 或 R/]])
 assert.throws(()=>parse('wi tupo na tuhe gime '+tail),error)
assert.equal(P.decode(P.encode([{...base,script:'@sameEvent',type:'p>N>p'}]))[0].type,Words.get('pime').type)
const conflicts=[{...base,word:'gime',hint:'性同'},{...base,word:'pime'},base],changes=[]
const recovered=P.decode(P.encode(conflicts),(old,next)=>changes.push([old,next]))
assert.equal(changes.length,2)
assert.deepEqual(P.decode(P.encode(recovered)),recovered)
assert.throws(()=>P.decode(P.encode(conflicts)),/已收录/)
for(const [word,ids] of [['gime',[319,320]],['pime',[322,323,329]],['pigi',[321,323]],['pilu',[326,330]]]){
 const alias=P.check({...base,type:Words.get(word).type,script:'@'+patterns[word][0]})
 try{
  P.install([alias])
  for(const i of ids)assert.equal(formula(sample(i).replaceAll(word,alias.word)),formula(sample(i)))
 }finally{P.install([])}
}
assert.equal(Object.keys(patterns).length,340)
for(const [word,[code,sample,alternate]] of Object.entries(patterns)){
 const {type,meaning}=Words.get(word),word2='bubububu'
 assert.ok(outputs.special.includes('id="op-'+word+'"')&&detail[word].length>=12,word)
 assert.ok(outputs.special.includes('lex.html?pattern='+word+'"'),word)
 const entry=P.check({word:word2,type,meaning,script:'@'+code})
 const restored=P.decode(P.encode([entry]))
 assert.deepEqual(restored,[entry])
 const base=M.analyze(sample,{fragment:true,alternate})
 const next=P.trial(entry).text
 if(word==='pilu')assert.ok(next.includes('yai'+word2))
 assert.notEqual(next,sample,word)
 try{
  P.install(restored)
  assert.equal(R.entry(word2+'nhoti'),undefined)
  const alt=M.analyze(next,{fragment:true,alternate})
  assert.equal(alt.formula,base.formula,word)
  assert.deepEqual(alt.steps.map(x=>[x.type,x.reply]),base.steps.map(x=>[x.type,x.reply]),word)
  assert.deepEqual(alt.alerts,base.alerts,word)
  const trial=P.trial(entry)
  assert.ok(M.analyze(trial.text,{fragment:true,alternate:trial.alternate}).formula)
 }finally{P.install([])}
}
assert.throws(()=>P.check({...base,script:'@all'}))
assert.throws(()=>P.check({...base,script:'@unknown'}))
P.install([P.check({...base,type:'e',script:'@var'})])
assert.deepEqual(Object.keys(parse('na geka kiho hoti ni mifepi. na dogeka kiho pugeyo ni geyo.').labels),['hoti','pugeyo'])
P.install([])
console.log('Mneme corpus and patterns OK',corpus.length,'examples',Object.keys(patterns).length,'special entries')

const vm=require('node:vm'),context=vm.createContext({})
vm.runInContext('Object.hasOwn=Object.fromEntries=String.prototype.replaceAll=Array.prototype.flat=Array.prototype.flatMap=Array.prototype.at=Array.prototype.with=Array.prototype.findLast=undefined',context)
for(const f of ['words','numbers','spell','parse','meaning','material','patterns','personal','math']){
 vm.runInContext(read('m/'+f+'.js'),context,{filename:f+'.js'})
}
assert.equal(vm.runInContext("renderBook('learn').body",context),books.renderBook('learn').body)
for(const s of ['geka i dagi mifepi','wi gado tuhe u doti','yu gado tule ni bafe. fefe.','wi migu gekankiho. gekanhoti mifepi.']){
 assert.equal(vm.runInContext('Logic.analyze('+JSON.stringify(s)+').formula',context),formula(s))
}
assert.doesNotMatch(read('m/site.js'),/Object\.hasOwn\(|\.replaceAll\(|\.flatMap\(|\.flat\(/)
for(const file of ['index.html','classic.html','m/index.html',...Object.keys(outputs).map(x=>'m/'+x+'.html')]){
 const page=file.startsWith('m/')?staticHTML(read(file)):read(file)
 for(const [,s] of page.matchAll(/(?:src|href)="([^"]+)"/g)){
  if(/^(#|\?|https?:)/.test(s)||file==='classic.html'&&!s.startsWith('zh/')&&!s.startsWith('en/'))continue
  assert.ok(fs.existsSync(path.join(__dirname,path.dirname(file),s.split(/[?#]/)[0])),s)
 }
}
for(const f of fs.readdirSync(path.join(__dirname,'m')))assert.doesNotMatch(read('m/'+f),/原版|SuliSyntax|SuliLogic|toOriginal|fromOriginal|originalGloss|\.\.\/(zh|en)\//)
console.log('Mneme OK',Words.size,'entries',derived,'derived forms',examples,'teaching examples and answers')
