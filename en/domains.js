// Install declarative projections, scoped keys and restricted binders.
// Trusted bundled definitions only. No user code execution or expression evaluation.
(function(root,install){
  if(typeof module==='object')module.exports=install
  else root.SuliDomains=install
})(globalThis,function(packs,api){
 'use strict'
 const {rules,group,node,fixed,name,project,meta}=api
 const dims=[],signs=new Map()
 const keys=new Set(['actor','addressee','speaker','listener','speechEvent','target'])
 const valid=k=>typeof k==='string'&&/^[a-zA-Z][a-zA-Z0-9_]*$/.test(k)&&!(k in Object.prototype)
 const requireOK=(b,msg)=>{if(!b)throw Error('Invalid profile: '+msg)}
 function register(k,type,value,mod='logic'){
   requireOK(valid(k)&&!Object.hasOwn(rules,k),k)
   rules[k]=[type,value,mod]
 }
 for(const p of packs){
   for(const [id,type,label,style,mod] of p.symbols||[]){
     requireOK(valid(id)&&['logic','math'].includes(mod)&&['call','constant','infix'].includes(style),id)
     group(type,{[id]:label},style)
     rules[id][2]=mod
   }
   for(const [id,label] of Object.entries(p.projections||{})){
     requireOK(valid(label),label)
     register(id,'e>e',x=>c=>project(label,x(c)))
   }
   for(const row of p.dimensions||[]){
     const {key,turn,report,fallback,rootCode,indexCode,sign}=row
     requireOK([key,turn,report,fallback].every(valid)&&!keys.has(key),key)
     requireOK(typeof sign==='string'&&sign.length>0&&sign.length<=16,sign)
     keys.add(key)
     // Distinct from the built-in structural node names.
     requireOK(!/^(?:and|or|if|iff|not|some|all|one|variable|iota|call|lambda|set|app|application|content|dialogue|act|sequence|topic|focus|aside|manner|intro|ref|scope|presuppose|weakEvery|custom|participant|name|numeral|notation|text|eq)$/.test(indexCode),indexCode)
     register(rootCode,'e',c=>c.roots.get(key))
     register(indexCode,'e>p>p',x=>body=>c=>{
       const v=x(c)
       return {...node(indexCode,v,body(meta.push(c,[[ ':'+key,v ]]))),forward:true}
     })
     dims.push({...row})
     signs.set(indexCode,sign)
   }
   for(const [id,[type,recipe,mod]] of Object.entries(p.recipes||{}))register(id,type,{recipe},mod)
   for(const [id,[type,expr,mod]] of Object.entries(p.templates||{})){
     requireOK(typeof expr==='string',id)
     register(id,type,expr,mod)
   }
 }
 for(const pack of packs)for(const [id,[mode,domain,index,letter]] of Object.entries(pack.ranges||{})){
   requireOK(['some','all'].includes(mode)&&/^[a-z]$/.test(letter)&&!['x','r','v'].includes(letter),id)
   requireOK(valid(domain)&&rules[domain]?.[0]==='N'&&typeof rules[domain][1]==='function'&&signs.has(index),id)
   const domainTest=rules[domain][1],shift=rules[index][1]
   register(id,'N>p>p',restrict=>body=>c=>{
     const v=c.fresh('e',letter),x=fixed(v)
     const guard=node('and',domainTest(x)(c),restrict(x)(c))
     const test=shift(x)(body)(c)
     return mode==='all'?node('all',v,node('if',guard,test)):{...node('some',v,{...node('and',guard,test),forward:true}),forward:true}
   })
 }
 function enter(c,u,frame){
   const roots=new Map()
   for(const {key,turn,fallback} of dims){
     const v=c.perTurn?project(turn,u):name(fallback,'e')
     roots.set(key,v)
     frame.push([':'+key,v])
   }
   return {...meta.push(c,frame),roots}
 }
 function report(r){return dims.map(d=>[':'+d.key,project(d.report,r)])}
 return {enter,report,signs}
})
