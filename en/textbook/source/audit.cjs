const fs=require('fs')
const t=fs.readFileSync('../index.html','utf8')
const test=fs.existsSync('browser-check.js')?fs.readFileSync('browser-check.js','utf8'):''
let inject=`<script>
async function audit(){
let errs=[]
try{
let pages=[...document.querySelectorAll('article')];errs.push('height '+pages.filter(p=>p.offsetHeight>1122).map(p=>p.id+'='+p.offsetHeight).join(','));
errs.push('bad links:'+ [...document.querySelectorAll('a[href^="#"]')].filter(e=>!document.getElementById(e.hash.slice(1))).length)
${test}
}catch(e){errs.push(e.stack)}
document.body.innerHTML='<pre>'+JSON.stringify(errs)+'</pre>'
}
window.addEventListener('load',audit)
</script>`
module.exports=tmp=>fs.writeFileSync(require('path').join(tmp,'check.html'),t.replace('</body>',()=>inject+'</body>'))

