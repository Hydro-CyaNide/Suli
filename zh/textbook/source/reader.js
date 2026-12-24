(()=>{
'use strict'
const $=q=>document.querySelector(q), all=q=>Array.from(document.querySelectorAll(q)),box=$('#pop'),panel=$('#panel'),frame=$('iframe'),key='suli-harbor-night-v1'
let memorized=new Set(),last='',miss=new Set()
try{let obj=JSON.parse(localStorage.getItem(key)||'{}');memorized=new Set(obj.known||[]);last=obj.last||'';miss=new Set(obj.miss||[])}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify({known:[...memorized],last,miss:[...miss]}))}catch{}}
function openBox(title,full=false){
 $('#dialogTitle').textContent=title;box.classList.toggle('full',full);panel.hidden=full;frame.hidden=!full
 if(!box.open)box.showModal()
 if(!full)panel.scrollTop=0
}
$('#dismiss').onclick=()=>box.close()
box.addEventListener('click',e=>{if(e.target===box&&e.clientX<box.getBoundingClientRect().left)box.close()})
let loaded,request=0
async function launch(text='',mode='single',task=''){
 const token=++request
 openBox(task||({dialogue:'双人轮换 · 对照话轮',fragment:'片段 · 查看还缺的位置',passage:'语篇 · 查看回指',single:'素理语解析器 · 可修改原句'}[mode]),true)
 if(!loaded)loaded=new Promise(resolve=>{
 frame.onload=()=>resolve(frame.contentDocument)
 frame.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(DATA.parser),x=>x.charCodeAt(0))).replaceAll('suli.full.entries','suli.harbor.trial.v1').replaceAll('senalu.full.entries','suli.harbor.legacy.v1')
 })
 const doc=await loaded
 if(token!==request)return
 const id=k=>doc.getElementById(k)
 id('navLab').click()
 for(const v of ['logic','math','speech'])if(!id('mod-'+v).checked)id('mod-'+v).click()
 if(!id('strict').checked)id('strict').click()
 id('passage').checked=['dialogue','passage'].includes(mode)
 id('passage').onchange()
 id('alternate').checked=mode==='dialogue'
 id('fragment').checked=mode==='fragment'
 id('source').value=text;id('examples').value=''
 if(text)id('parse').click()
 else {id('source').oninput();id('source').focus()}
 doc.defaultView.scrollTo(0,0)
 return doc
}
$('#check').onclick=()=>launch()
$('#print').onclick=()=>window.print()
$('#mask').onclick=()=>{
 $('#mask').textContent=document.body.classList.toggle('mask')?'显示译文':'遮译文'
}
$('#menu').onclick=()=>{
 let list=[['封面','cover'],['人物小传','people'],['全书目录','toc'],['学习方法','use'],...DATA.nav]
 if(last)list.unshift(['继续阅读　'+document.getElementById(last)?.dataset.title,last])
 openBox('航程目录')
 panel.innerHTML=list.map(([lab,id])=>`<a href="#${id}">${lab}</a>`).join('')
}
let subset='all',backwards=false,deck=[],idx=0
function flash(){
 let {vs}=DATA
 let [w,z,h,def]=deck[idx]||[]
 let scopes=[['all','全部 '+vs.length+' 项'],['forgot','待复习'],['fresh','还没掌握'],...Array.from({length:6},(_,i)=>['a'+i,'第 '+(i+1)+' 幕']),['extra','选修']]
 openBox('词袋　·　已掌握 '+memorized.size+' / '+vs.length)
 panel.innerHTML=`<select aria-label="复习范围">${scopes.map(([k,a])=>`<option ${k===subset?'selected':''} value="${k}">${a}</option>`).join('')}</select><button id="flip">换方向　${backwards?'中 → 素':'素 → 中'}</button><button id="shuffle">洗牌</button>`+
 (w?`<div class="card"><small>${idx+1} / ${deck.length}</small><h1>${backwards?z:w}</h1><button id="reveal" class="primary">想好了，看答案</button><div id="behind" hidden><h3>${backwards?w:z}</h3><p id="def"></p><a href="#${h}">回到课文 ↗</a><button id="again">还要练</button><button class="primary" id="known">记住了</button></div></div>`:`<p>这一组已经练完了。换一幕，或选“全部”再来一轮。</p>`)
 panel.querySelector('select').onchange=e=>{subset=e.target.value;reset()}
 $('#flip').onclick=()=>{backwards=!backwards;flash()}
 $('#shuffle').onclick=()=>reset()
 if(!w)return
 $('#def').textContent=def
 $('#reveal').onclick=()=>{$('#reveal').hidden=true;$('#behind').hidden=false;$('#known').focus()}
 function move(yes){
 if(yes){memorized.add(w);miss.delete(w)}
 else{memorized.delete(w);miss.add(w)}
 save()
 if(yes&&['forgot','fresh'].includes(subset)){deck.splice(idx,1);if(idx>=deck.length)idx=0}
 else idx=(idx+1)%deck.length
 flash()
 }
 $('#again').onclick=()=>move(false);$('#known').onclick=()=>move(true)
}
function reset(){
 deck=DATA.vs.filter(([w,z,id])=>subset==='all'||(subset==='forgot'&&miss.has(w))||(subset==='fresh'&&!memorized.has(w))||(subset==='extra'&&id.startsWith('x'))||('a'+Math.floor((+id.slice(1)-1)/4)===subset&&id[0]==='l'))
 for(let j=deck.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[deck[j],deck[k]]=[deck[k],deck[j]]}
 idx=0;flash()
}
$('#study').onclick=reset
const articles=all('article')
let busy=false
function current(){
 busy=false
 const i=articles.findLastIndex(a=>a.getBoundingClientRect().top<innerHeight*.43)
 if(i<0)return
 $('#count').textContent=(i+1)+' / '+articles.length
 if(!['cover','toc'].includes(articles[i].id)&&last!==articles[i].id){last=articles[i].id;save()}
}
addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(current)}},{passive:true})
current()
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return
 if(b.tagName==='A'&&b.closest('dialog'))box.close()
 const d=b.dataset
 if('e' in d)launch(...DATA.items[d.e])
 if('task' in d)launch('',d.task==='18'?'dialogue':d.task==='11'||d.task==='24'?'passage':'single','第 '+d.task+' 课 · '+b.closest('.work').querySelector('h3:last-of-type').textContent.slice(3))
 if('word' in d){subset='all';backwards=false;deck=DATA.vs.slice();idx=deck.findIndex(it=>it[0]===d.word);flash();$('#reveal').click()}
 if('q' in d){
 let q=DATA.qs[d.q-1],ok=+d.choice===q.right
 b.parentElement.querySelectorAll('button').forEach(a=>a.classList.remove('yes','no'))
 b.classList.add(ok?'yes':'no')
 b.closest('.work').querySelector('.feedback').textContent=(ok?'答对了。':'再想一下。')+q.why
 }
})
})()
