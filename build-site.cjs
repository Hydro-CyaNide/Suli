(()=>{
'use strict'
const fs=require('node:fs'),path=require('node:path')
const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const target=f=>f==='SULI.md'?'specification.html':f.replace(/\.md$/,'.html')
for(const lang of ['zh','en']){
 const root=path.join(__dirname,lang),t=(z,e)=>lang==='en'?e:z
 for(const file of [...fs.readdirSync(root).filter(x=>x.endsWith('.md')),'textbook/README.md']){
  const md=fs.readFileSync(path.join(root,file),'utf8').trim().split(/\r?\n/), nested=file.includes('/'),r=nested?'../':''
  let title=md[0].replace(/^# /,''),toc=[],body=[],block=false,code=[],table=false,section=0
  function inline(text){
    return esc(text).replace(/&amp;(#\d+|lt|gt|amp|quot);/g,'&$1;').replace(/`([^`]+)`|(!?)\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g,(_,c,img,label,url,bold)=>{
      if(c)return `<code>${c}</code>`
      if(bold)return `<strong>${bold}</strong>`
      if(img)return `<img alt="${label}" src="${url}">`
      if(!/^(https:\/\/|[\w./-]+$)/.test(url))return _.toString()
      if(!url.includes('.')&&!url.endsWith('/'))return _;if(url==='../README.md')url='../index.html?lang='+lang
      if(url==='assets/')url='https://github.com/Hydro-CyaNide/Suli/tree/main/'+lang+'/assets'
      return `<a href="${target(url)}">${label}</a>`
    })
  }
  for(const line of [...md,'']){
   if(line.startsWith('~~~')){
    if(block){body.push('<pre tabindex="0"><code>'+esc(code.join('\n'))+'</code></pre>');code=[]}
    block=!block;continue
   }
   if(block){code.push(line);continue}
   if(line.startsWith('|')&&line.trim().endsWith('|')){
    if(/^\|[|\s:-]+$/.test(line))continue
    let cell=table?'td':'th'
    if(!table){table=true;body.push('<div class="wide" tabindex="0"><table>')}
    body.push('<tr>'+line.trim().slice(1,-1).split(/(?<!\\)\|/).map(x=>`<${cell}>${inline(x.trim().replaceAll('\\|','|'))}</${cell}>`).join('')+'</tr>');continue
   }
   if(table){body.push('</table></div>');table=false}
   if(!line.trim())continue
   let h=line.match(/^(#{1,4}) (.+)$/)
   if(h){
    let n=h[1].length,id='s'+(++section)
    if(n===2 || n===3&&file==='LEXICON.md')toc.push(`<a href="#${id}">${inline(h[2])}</a>`)
    body.push(`<h${n} id="${id}">${inline(h[2])}</h${n}>`)
   }else body.push('<p>'+inline(line.replace(/^- /,'• '))+'</p>')
  }
  if(block)throw Error('Open code block '+file)
  fs.writeFileSync(path.join(root,target(file)),`<!doctype html>
<html lang="${t('zh-Hans','en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><link rel="icon" href="${r}assets/Suli-icon.svg">
<style>
*{box-sizing:border-box}body{max-width:1150px;margin:auto;padding:0 4vw 70px;color:#20324d;background:#fbfdff;font:16.5px/1.72 "Segoe UI","Microsoft YaHei",sans-serif;overflow-wrap:anywhere}nav{display:flex;align-items:center;gap:1.3em;border-bottom:1px solid #d8e4f1;padding:18px 0;margin-bottom:2em}nav a:first-child{margin-right:auto}nav img{display:block;width:92px}a{color:#174eab;text-decoration:none}a:hover{text-decoration:underline}h1,h2,h3{line-height:1.3;color:#14386d}h1{font-size:clamp(27px,4vw,40px)}h2{margin-top:2.2em;border-top:1px solid #c8d9ee;padding-top:1.2em}p{max-width:86ch}p img{max-width:100%;max-height:140px}details{padding:12px 18px;background:#eaf2ff;border-radius:8px}summary{cursor:pointer;color:#183c7b}details div{columns:2}details a{display:block;padding:.2em;font-size:15px;break-inside:avoid}.wide,pre{overflow:auto;border:1px solid #dbe6f4;border-radius:9px;margin:1em 0;background:white}table{font-size:14px;border-collapse:collapse;width:100%;line-height:1.5}td,th{padding:.56em .8em;text-align:left;vertical-align:top;min-width:7em;overflow-wrap:normal;max-width:48em}td:first-child{color:#184a9e}th{background:#e5effd;color:#1b407b}tr:nth-child(odd){background:#f3f7fd}pre{padding:1em;background:#f2f6fc}pre,code{font:14px/1.65 Consolas,monospace;color:#183f7b}pre code{white-space:pre}p code{background:#edf3fe;padding:.12em .28em}.up{position:fixed;bottom:18px;right:15px;border-radius:50%;width:40px;height:40px;text-align:center;padding:5px;background:#193876;color:white}@media(max-width:660px){nav{font-size:14px;gap:.8em}nav img{width:77px}details div{columns:1}body{font-size:16px}}@media print{nav,details,.up{display:none}pre,pre code{white-space:pre-wrap}.wide{overflow:visible}td,th{min-width:0;overflow-wrap:anywhere;font-size:10px}}
</style></head><body id="top"><nav><a href="${r}../index.html?lang=${lang}"><img alt="Suli" src="${r}assets/Suli-logo.svg"></a><a href="${r}index.html">${t('解析器','Parser')}</a><a href="${r}index.html#lex">${t('词典','Dictionary')}</a><a href="${r}textbook/index.html">${t('教材','Textbook')}</a></nav>
${body.shift()}
${toc.length?`<details><summary>${t('本页目录','On this page')}</summary><div>${toc.join('\n')}</div></details>`:''}
${body.join('\n')}
<a href="#top" class="up" aria-label="${t('回到开头','Back to top')}">↑</a></body></html>\n`)
 }
}
})()
require('./build-m.cjs').build()
