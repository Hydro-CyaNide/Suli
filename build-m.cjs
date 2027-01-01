'use strict'
const fs=require('node:fs'),path=require('node:path')
const {Words,Parts}=require('./m/words')
const Reader=require('./m/parse')
const Logic=require('./m/meaning'),personal=require('./m/personal')
const {learn,renderBook,escapeBook:esc,example}=require('./m/material')
const file=name=>path.join(__dirname,'m',name)
const read=name=>fs.readFileSync(file(name),'utf8').replace(/\r\n/g,'\n').replace(/^\uFEFF/,'')
const home=read('index.html')
const entries=[...Words.values()],corpus=require('./m/corpus.json')
function page(name,title,body,script=''){
 const head=home.slice(0,home.indexOf('<main'))
  .replace('<title>','<title>'+title+' · ')
  .replace('href="'+name+'.html"','aria-current="page" href="'+name+'.html"')
  .replace('<body>','<body id="top">')
 return head+`<main class="wrap">
${body}
</main><footer class="wrap row spread"><span>素理语 · 记形差分</span><a href="index.html">首页</a><a href="#top">回到顶部 ↑</a></footer>
${script}</body></html>
`
}
function book(name,title){
 const view=renderBook(name)
 const action=name==='learn'?'<a href="#s11">查看速记 ↓</a>':name==='guide'?'<a href="lex.html?new=pugeyo">试填示例 →</a>':'<a href="#s1">开始阅读 ↓</a>'
 return page(name,title,`<div class="bookhead row spread"><div class="tag">${title}</div>${action}</div>
<div class="bookgrid"><aside id="toc" aria-label="目录">${view.toc}</aside>
<article id="pages">${view.body}</article></div>`)
}
function parts(){
 const keys=[...'pbtdkgmsfhlwy'].map(c=>[...'aeiou'].map(v=>{
  const f=c+v
  return Parts[f]?`<a href="#p-${f}"><b>${f}</b>${Parts[f][0]}</a>`:'<span></span>'
 }).join('')).join('\n')
 // 默认显示 mi。其他部件通过原生锚点和 :target 切换，关闭脚本也能查词族。
 const units=Object.entries(Parts).sort(([a],[b])=>Number(a==='mi')-Number(b==='mi')).map(([f,[core,label,note]])=>{
  const family=entries.filter(x=>Reader.units(x.word).includes(f))
  const links=family.map(x=>`<a href="lex.html?word=${x.word}#w-${x.word}" title="${esc(x.meaning)}">${x.word}</a>`).join(' ')
  return `<section id="p-${f}"><div class="row spread"><h2>${f} · ${core}</h2><a href="#keys">返回部件表 ↑</a></div>
<h3>${esc(label)}</h3><p>${esc(note)}</p><a class="link" href="lex.html?cv=${f}">在词典中筛选 →</a>
<details open><summary>${family.length} 个内置词</summary><div class="row family">${links}</div></details></section>`
 }).join('\n')
 return page('parts','部件表',`<div class="title"><div class="tag">13 组声母　/　5 个元音</div><h1>63 个部件</h1><p>选一拍，查看核心概念、联想和词族。点击词形可查阅完整词条。</p></div>
<div class="workspace"><div class="panel" id="keys">${keys}</div><div class="panel" id="parts">${units}</div></div>`)
}
// 将交互工具与同一次构建的词表打包，避免读取到缓存中的旧版解析脚本。
function bundle(name,values){
 const data=Object.entries(values).map(([k,v])=>'const '+k+'='+JSON.stringify(v)+';').join('\n')
 const modules=name==='spell'?['numbers','spell','spell-ui']:['words','numbers','spell','parse','meaning','patterns','personal',...(name==='read'?['math','reader-ui']:[]),'site']
 const code=modules.map(f=>read(f+'.js')).join('\n;\n')
 const js=`(function(module){'use strict';\nconst tool="${name}";\n${data}\n${code}\n})();`
 return '<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>\n'
}
function reader(){
 const samples=[
  ...[371,373,390,391,392,379,394,382,356,357,364,367,346,347,349,351,332,333,335,339,322,327,329,323,319,320].map(n=>[corpus[n-1][2],corpus[n-1][3]]),
  ['简单关系','yu migu wi'],['全称量词','gekaidagi mifepi'],['精确计数','na geka dupa ni mifepi'],
  ['从没唱过','yu mifepi ni suse ni pufe'],['有时没唱','yu mifepi ni pufe ni suse'],
  ['引入与回指','wi migu gekankiho. gekanhoti mifepi.'],['转述','oMira lale yu na howi gado tule'],
  ['目标描述','wi bapo na geka dupa'],['算式','dupa heta dumu ni meti dudo'],['话轮','yu gado tule ni bafe. fefe.']
 ]
 const fallback=samples.map(([label,s])=>{
  const r=Logic.analyze(s,{compact:true}),full=Logic.analyze(s).formula
  const expanded=full===r.formula?'':'<details><summary>展开局部实例 r</summary><div class="formula">'+esc(full)+'</div></details>'
  return `<details><summary>${label} · ${esc(s)}</summary><code>${esc(r.steps.map(x=>x.tree).join(' / '))}</code><div class="formula">${esc(r.formula)}</div>${expanded}</details>`
 }).join('\n')
 return page('read','句子解析器',`<div class="title"><div class="tag">句法　/　语义</div><h1>句子解析器</h1><p>词间留空格，紧缩式连写，如 yeudagi。用 [pH] 保留大小写。<a href="spell.html">字母拼读 →</a>　句号、换行或 ne 分句。按 Ctrl + Enter 解析。数字可直接写 12、3.05、3/4、2e8 或第3。<a href="learn.html#s10">读法 →</a></p><p id="notice" role="status"></p></div>
<p>试读 <a href="read.html?example=371">我吃饭很快</a>、<a href="read.html?example=373">我的猫踢了你的狗</a> 或 <a href="read.html?example=392">我看见我朋友的书</a>。<a href="learn.html#s9">领属与修饰 →</a></p>
<div id="interactive" hidden>
<div class="toolbar panel">
<label>例句分类<select id="group" aria-label="例句分类"><option value="">全部 · ${corpus.length}</option></select></label>
<label>例句与语篇<select id="example" aria-label="选择例句"></select></label>
<details id="plugins"><summary>解析插件</summary><div class="menu">
<label><input type="checkbox" id="logicPlugin" checked>逻辑解析</label>
<label><input type="checkbox" id="mathPlugin" checked>数学解析</label>
<div id="extensions"></div>
<button id="install">＋ 接入其他插件</button><input type="file" hidden id="pluginFile" accept=".json,application/json">
<small>本页可加载 JSON 逐词批注插件。<a href="plugin-example.json" download>下载样例</a></small>
<p id="pluginStatus" role="status"></p></div></details></div>
<div class="workspace reader"><div class="panel">
<p id="caption"></p><textarea id="input" rows="4" spellcheck="false" aria-label="输入句子">yu migu wi</textarea>
<div class="row spread opts"><div class="row"><label><input type="checkbox" id="fragment">允许片段</label><label><input type="checkbox" id="alternate">双人轮换</label><label title="只简写没有被其他项使用的局部实例"><input type="checkbox" id="compact" checked>用 ° 简写 r</label></div><button class="go" id="analyze">解析 →</button></div>
<div id="out" aria-live="polite"></div></div>
<aside class="panel"><div class="row spread"><h2>逐词释义</h2><a href="lex.html">查词 →</a></div><div id="gloss"></div>
<details><summary>快捷例句</summary><div id="samples"></div></details></aside></div></div>
<div id="fallback" class="panel"><p>实时解析需要 JavaScript。当前可展开以下例句查看分组和逻辑式。</p>${fallback}</div>`,bundle('read',{samples,corpus}))
}

function spellPage(){
 const spell=require('./m/spell')
 const keys=[...spell.letters+'0123456789'].map(c=>`<a class="${/[0-9]/.test(c)?'digit':/[AEIOU]/.test(c)?'vowel':''}" href="spell.html?text=%5B${c}%5D" data-char="${c}"><b>${c}</b>${spell.table[c]}</a>`).join('')
 const buttons=['DNA','pH','mRNA','NaCl','A01','O0I1','IL-6','H₂O','Ca²⁺','3.05','C++','[DNA] [RNA]','o[WHO]','a[PCR]'].map(x=>`<button>${x}</button>`).join('')
 const symbols=Object.entries(spell.marks).map(([c,p])=>`<span><b>${c}</b>　${p}</span>`).join('')
 return page('spell','字母与拼读',`<div class="title"><div class="tag">简称　/　编号　/　符号</div>
 <h1>字母与拼读</h1><p>按原样输入大小写、数字与上下标。一个简称可省略方括号，多个请写成 [DNA] [RNA]。<a href="spec.html#s10">读完整规则 →</a></p></div>
 <div class="workspace spelling" id="interactive" hidden>
 <section class="panel"><h2>从拼写到读音</h2>
 <form id="forward" class="row"><input id="source" value="[pH]" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="字母串"><button class="go">拼读</button></form>
 <div id="spellSamples" class="row">${buttons}</div><p class="err" id="problem" role="status"></p>
 <div id="decoded"><div class="formula"><div class="row spread"><small>完整拼读</small><small id="count"></small></div><div id="voice"></div><small id="value"></small></div>
 <div id="chips" class="row"></div><p id="short"></p>
 <div class="row"><button id="copy">复制拼读</button><a id="inspect">试解析 →</a></div></div></section>
 <section class="panel"><h2>从读音到拼写</h2><p>输入字母串的拼读转写。可按拍分开，也可以全部连写。</p>
 <form class="row" id="back"><input id="reverse" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="拼读转写"><button class="go">还原</button></form>
 <div id="returned" aria-live="polite"></div>
 <div class="row"><button id="reuse">送回拼读框</button><button id="shortDemo">试试短读</button></div>
 <p class="muted">短读只用于单独一串大写字母。两个简称连着说时，各用一对 nau 和 noi。</p>
 <p>li 只把下一字母变小写。lo 开始连续小写，ta 切回大写。经过数字或标点时保持当前状态。</p></section></div>
 <section class="spelling panel"><div class="row spread"><h2>字母与数字</h2><small>浅黄为元音，浅蓝为数字。点字符查看拼读。</small></div>
 <div id="alphabet">${keys}</div>
 <p>辅音名的 ei 是一拍。元音名读两拍，首拍重读。字母 A 写 [A]，读 ˈa.ha。界标内数字逐位读，保留前导零。</p>
 <h3>符号与上下标</h3><div class="row signs">${symbols}</div>
 <p>si 标下一位下标，pu 标下一位上标，只接数字或正负号。例如 [H₂O] 读 nau hei si pa oho noi。</p>
 <p>o[WHO] 指名称对应的对象，完整读法在 nau 前加 nuo。a[PCR] 借作实词，读法在 nau 前加 nua。<a href="read.html?example=356">在句子里看例子 →</a></p></section>`,bundle('spell',{}))
}

function dictionary(){
 const examples={}
 for(const line of learn.split('\n').filter(s=>s[0]==='>')){
  const [s,label,mode]=line.slice(1).split('|').map(x=>x.trim())
  for(const row of Reader.scan(s))for(const {w} of row)if(Words.has(w)&&!examples[w])examples[w]=example(s,label,mode==='片段')
 }
 for(const [w,nums] of [['gime',[319,320]],['pime',[322,327,329]],['pigi',[321,323]],['pilu',[326,330]],['bubu',[371,372,380]],['do',[373,390,391,392,393]],['me',[375,379,384]],['ta',[371,376,394,395]]]){
  examples[w]=nums.map(n=>{
   const [,,label,s]=corpus[n-1]
   return example(s,label.split(' · ')[1])
  }).join('')
 }
 const fallback=entries.map((x,i)=>(!i||entries[i-1].topic!==x.topic?'<h2>'+esc(x.topic)+'</h2>':'')+
  `<p id="w-${x.word}"><b>${x.word}</b>　${esc(Logic.foldSignature(x.word)||x.type)}　${x.hint}　${esc(x.meaning)}${x.roles?' · '+esc(x.roles):''}</p>`).join('\n')
 const labels=['性质','二元关系','三元关系','实体','命题','一元函数','二元函数']
 const options=personal.signatures.map((t,i)=>`<option value="${esc(t)}">${esc(t)} · ${labels[i]||'特殊范式'}</option>`).join('')
 return page('lex','词典',`<div class="title"><div class="tag">${Words.size.toLocaleString('en-US')} 个内置词　/　58 个主题</div>
<div class="row spread"><h1>词典</h1><div class="row"><a href="spell.html">字母与拼读 ↗</a><a href="parts.html">63 个部件 ↗</a><button class="go" id="add" hidden>＋ 添加词条</button><a class="link" href="guide.html">语义脚本指南 →</a></div></div>
<p id="notice" role="status"></p></div>
<div id="interactive" hidden>
<p>单拍实词　<a href="lex.html?word=do">do · 领属</a>　<a href="lex.html?word=me">me · 修饰</a>　<a href="lex.html?word=ta">ta · 高程度</a>　<a href="lex.html?word=no">no · 结构空位</a></p>
<form id="editor" class="panel" hidden>
<div class="row spread"><h2 id="editTitle">添加词条</h2><button type="button" id="demo">填入示例</button></div>
<div class="presets row"><label>词义范式 <select id="pattern"><option value="">普通词或组合脚本</option></select></label><a id="patternDoc" href="special.html" target="_blank" rel="noopener">特殊实词详解 ↗</a></div>
<p>普通词用 2 至 4 拍。复合词用 -n- 连接已登记的普通实词，联想字不用给 n 留位。<a href="spec.html#s3">分段规则 →</a></p>
<div class="fields">
<label>词形<input id="word" required placeholder="pugeyo" spellcheck="false"></label>
<label>类型<select id="type">${options}</select></label>
<label>释义<input id="meaning" maxlength="160" required placeholder="没在睡觉"></label>
<label>联想字（可留空）<input id="hint" placeholder="每拍一个字"></label>
<label>位置说明（可选）<input id="roles" maxlength="120" placeholder="按填入顺序描述"></label>
</div>
<label>语义脚本（可选）<textarea id="script" rows="2" maxlength="512" spellcheck="false" placeholder="pufe(geyo($1))"></textarea></label>
<p id="signature"></p>
<small>留空时按独立词义解析。词条只保存在本浏览器中。<a href="guide.html" target="_blank" rel="noopener">打开编写指南 ↗</a></small>
<p id="feedback" role="status"></p>
<div class="row"><button class="go" type="submit">保存词条</button><button type="button" id="check">检查脚本</button><button type="button" id="cancel">取消</button></div>
</form>
<p class="row"><a href="lex.html?word=dun"><b>数词表</b></a>　输入数字或拼读，查看分拍与用法。<a href="lex.html?word=2026">2026</a><a href="lex.html?word=3.05">3.05</a><a href="lex.html?word=dunfitipa">第十二</a><a href="lex.html?word=gifi">名次</a></p>
<div class="workspace dict"><div class="panel"><div class="row"><input id="q" type="search" placeholder="查词、数字或 [DNA]" autocapitalize="off" spellcheck="false" aria-label="查词"><select id="category" aria-label="主题"><option value="">全部主题</option></select></div><div class="row spread stats"><span id="hits"></span><button id="reset">重置</button><button id="save">导出 TSV</button></div><div id="matches"></div></div><div class="panel" id="entry"></div></div>
<div class="row backups"><button id="mine">个人词条</button><button id="export">导出个人词典</button><button id="import">导入</button><input type="file" hidden id="file" accept=".json,application/json"><small>用 JSON 备份和迁移个人词条。</small></div></div>
<div id="fallback" class="panel"><p>可用浏览器的页内查找检索全表。动态搜索、添加词条与导入导出需要 JavaScript。</p>
<h2>领属与修饰</h2><p>do、me、ta 都是独立重读的实词。<a href="learn.html#s9">第九课 →</a></p>
${examples.do}${examples.me}${examples.ta}
${fallback}</div>`,bundle('lex',{examples}))
}

function specialPage(){
 const notes=require('./m/special.json'),groups=new Map()
 for(const [word,[code,sample,alternate]] of Object.entries(personal.patterns)){
  const x=Words.get(word)
  if(!groups.has(x.topic))groups.set(x.topic,[])
  const sig=Logic.slots(x.type),result=sig.pop(),modes=Logic.foldSignature(word)
  const filled=sig.map((t,i)=>'$'+(i+1)+' '+esc(t)).join('　')
  const opts=(alternate?'&amp;alternate=1':'')+'&amp;fragment=1'
  groups.get(x.topic).push(`<section id="op-${word}" class="op">
<div class="row spread"><h3><a href="lex.html?word=${word}#w-${word}">${word}</a>　${esc(x.meaning)}</h3><code>${esc(Logic.foldLabel(word)||x.type)}</code></div>
<p>${esc(notes[word])}</p>
<small>${modes?esc(modes):(filled||'无显式参数')+' → '+esc(result)}${x.roles?'　'+esc(x.roles):''}</small>
${word==='gime'?example('dogeka gime pupote fepo ni geyo','性质模式'):word==='pime'?example(corpus[326][3],'把石头当椅子') :''}<a class="example" href="read.html?text=${encodeURIComponent(sample)}${opts}"><code>${esc(sample)}</code><small>查看逐词义与推导 →</small></a>
<div class="row spread"><code>@${code}</code><a href="lex.html?pattern=${word}">套用范式 →</a></div></section>`)
 }
 const toc=[],body=[]
 for(const [label,items] of groups){
  const anchor='s'+(toc.length+1)
  toc.push(`<a href="#${anchor}">${label} · ${items.length}</a>`)
  body.push(`<h2 id="${anchor}">${label}</h2>`+items.join('\n'))
 }
 return page('special','特殊实词详解',`<div class="bookhead row spread"><div class="tag">${Object.keys(personal.patterns).length} 个特殊实词　/　${groups.size} 类</div><a href="guide.html">语义脚本指南 →</a></div>
<div class="bookgrid"><aside id="toc" aria-label="分类">${toc.join('\n')}</aside>
<article id="pages"><h1>特殊实词详解</h1>
<p>每条先读词义，再按 $1、$2 的顺序填位置。e 是实体，p 是命题，a 是交际行为。N 是性质，R 是二元关系，Q 是量词，U 是一元实体函数。箭头右侧的函数可继续填参，也可作为整体传给别的词。</p>
<p>点例句查看解析。单词和缺参的组用片段模式读。公式中保留的具名算子按本页释义解释。点「套用范式」，填入新词形后即可用同样的语义规则试读。@var 会分配独立标签。</p>
${body.join('\n')}</article></div>`)
}

function pages(){
 return {spell:spellPage(),special:specialPage(),learn:book('learn','简明教材　/　十课入门'),spec:book('spec','语言设定'),logic:book('logic','形式语义'),
  guide:book('guide','语义脚本指南'),parts:parts(),read:reader(),lex:dictionary()}
}
function build(){
 for(const [name,content] of Object.entries(pages()))fs.writeFileSync(file(name+'.html'),content)
}
module.exports={build,pages}
if(require.main===module)build()
