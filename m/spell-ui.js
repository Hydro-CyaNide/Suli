
'use strict'
const $=x=>document.getElementById(x)
const s=Spelling
function reverse(){
 try{
  const exact=$('reverse').value.trim().toLowerCase(),line=/\s/.test(exact)?exact:s.split(exact)
  const restored=s.decode(line)
  $('returned').textContent=restored
  $('reuse').disabled=false;$('reuse').value=restored
  $('returned').className='code'
 }catch(e){$('reuse').disabled=true;$('returned').className='error';$('returned').textContent=e.message}
}
function chip(a,b,bound){
 const el=document.createElement('div'),g=document.createElement('strong'),v=document.createElement('small')
 el.className=bound?'chip bound':'chip';g.textContent=a;v.textContent=b;el.appendChild(g);el.appendChild(v);$('chips').appendChild(el)
}
function forward(){
 const src=$('source').value.trim()
 $('reuse').disabled=true
 $('problem').textContent='';$('decoded').hidden=true
 $('reverse').value='';$('returned').textContent='';$('returned').className='code'
 try{
  const result=s.encode(src.includes('[')?src:'['+src+']'),first=result.out[0],a=result.out.length
  $('value').textContent=result.out.map(v=>v.source+'　'+({e:'文本',a:'借词',o:'名称'})[v.kind]+' · '+v.tokens.length+' 个字符').join('　／　')
  $('voice').textContent=result.spoken
  $('inspect').hidden=a!==1
  $('inspect').href='read.html?fragment=1&text='+encodeURIComponent(first.source)
  $('count').textContent=s.beats(result.spoken)+' 拍'
  $('chips').textContent=''
  for(const v of result.out){
   if(v.kind!=='e')chip(v.kind,v.long[0],true)
   chip('[','nau',true)
   for(const [c,arr] of v.tokens)chip(c,arr.join(' '),false)
   chip(']','noi',true)
  }
  $('short').textContent=a===1&&first.short?'短读　'+first.short.join(' ')+'　·　'+s.beats(first.short.join(' '))+' 拍':'这里保留完整界标。'
  $('reverse').value=result.spoken;reverse();$('decoded').hidden=false
 }catch(e){$('problem').textContent=e.message}
}
function preset(x){$('source').value=x;forward()}
$('spellSamples').onclick=e=>{if(e.target.tagName==='BUTTON')preset(e.target.textContent)}
$('alphabet').onclick=e=>{
 const el=e.target.closest('a[data-char]')
 if(!el)return
 e.preventDefault();preset(el.dataset.char);$('forward').scrollIntoView({block:'center'})
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('voice').textContent);$('copy').textContent='已复制';setTimeout(()=>$('copy').textContent='复制拼读',1600)}catch(e){window.prompt('请复制下列拼读',$('voice').textContent)}}
$('forward').onsubmit=e=>{e.preventDefault();forward()}
$('back').onsubmit=e=>{e.preventDefault();reverse()}
$('source').oninput=forward;$('reverse').oninput=reverse
$('reuse').onclick=()=>preset($('reuse').value)
$('shortDemo').onclick=()=>{$('reverse').value='dei nei aha';reverse()}
$('source').value=new URLSearchParams(location.search).get('text')||'[pH]'
$('interactive').hidden=false
forward()
