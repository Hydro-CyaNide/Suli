let frame=document.querySelector('iframe'),sel=q=>document.querySelector(q), hit=async q=>{let b=sel(q); if(!b)throw Error('Not found '+q); b.click();await new Promise(r=>setTimeout(r,1))}
const examples=[...document.querySelectorAll('.ex')]
if(document.body.innerText.includes('undefined'))throw Error('undefined');let ids=new Set(),bad=[],count=0
await hit('.ex')
for(let i=0;i<150;i++){
 const doc=frame.contentDocument
 if(doc?.readyState==='complete'&&doc.getElementById('source')?.value===DATA.items[examples[0].dataset.e][0]&&doc.getElementById('json')?.textContent)break
 await new Promise(r=>setTimeout(r,32))
}
for(let b of examples){
 b.click();await Promise.resolve();await Promise.resolve()
 let doc=frame.contentDocument,k=q=>doc.getElementById(q),e=JSON.parse(k('json').textContent)
 if(!k('formula')?.textContent||e.error||k('source').value!==DATA.items[b.dataset.e][0]||k('error').textContent)bad.push([b.dataset.e,e.error,k('error').textContent,k('source').value])
 ids.add(b.dataset.e);count++
}
errs.push('examples '+count+' unique '+ids.size+' errors '+bad.length, bad.slice(0,4))
await hit('#dismiss')
await hit('[data-q="1"][data-choice="1"]')
await hit('[data-word="sahu"]')
errs.push('sahu '+sel('#def').textContent)
await hit('#known')
await hit('#dismiss')
await hit('#mask')
await hit('#mask')
await hit('[data-task="18"]')
errs.push('dialogue '+frame.contentDocument.getElementById('alternate').checked)
await hit('#dismiss')
errs.push('width '+innerWidth+' scrollwidth '+document.body.scrollWidth+' overflow '+pages.filter(p=>p.scrollWidth>p.clientWidth+1).map(p=>p.id).join(','))

