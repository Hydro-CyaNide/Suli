// Select one antecedent on elaborated sentence trees. A fresh Symbol identifies
// an otherwise unnamed witness. The ordinary resolver still checks its scope.
(function(root,make){
  if(typeof module==='object')module.exports=make;
  else root.SuliAnaphora=make;
})(globalThis,function prepare(asts,dict,layout,meta){
  'use strict';
  const slots=new WeakMap();
  if(!dict.mods?.includes('logic'))return slots;
  const item=a=>a?.kind==='word'?dict.get(a.text):undefined;
  const op=a=>item(a)?.entry.op;
  const plain=a=>{
    const e=item(a)?.entry;
    return e&&(e.op??'-')==='-'&&!e.expand&&!e.formula&&!e.symbol;
  };
  const property=a=>plain(a)&&item(a).sig?.join('>')==='e>p';
  const people=new Set(['hereI','hereYou','hereWe','hereExclusive','hereYouPlural']);
  const word=(text,a)=>({kind:'word',text,start:a.start,end:a.end});
  const app=(a,h,...args)=>({kind:'apply',start:a.start,end:a.end,head:typeof h==='string'?word(h,a):h,args});
  const put=(a,value,internal=false)=>slots.set(a,{enabled:true,sig:['e'],value,internal});
  let serial=0;
  function binder(label,a){
    const w=word('ξ'+(++serial),a);
    put(w,Object.assign(c=>meta.lookup(c,label)||{op:'ref',label},{key:label}),true);
    return w;
  }
  function read(a,source){
    if(a.kind==='apply'){
      read(a.head,source);
      for(const x of a.args)read(x,source);
    }else if(op(a)==='previous'&&item(a).enabled){
      if(!source?.candidate){
        put(a,()=>{throw Error(source?.why||'hupu has no eligible antecedent in the preceding sentence of this block')});
        return;
      }
      const c=source.candidate;
      if(c.some){
        // Only an actual reference promotes the preceding existential.
        const q=c.some;
        c.key=Symbol('witness');
        q.head=word('liyu',q.head);
        q.args=[q.args[0],binder(c.key,q)];
        delete c.some;
      }
      // Do not capture a simultaneous lambda parameter with the same spelling.
      put(a,c.name||(()=>({op:'ref',label:c.key})));
    }
  }
  function classify(x,previous){
    if(x.kind==='word'){
      if(people.has(op(x)))return 'person';
      if(op(x)==='previous')return previous?.candidate;
      if(op(x)==='var')return {key:x.text};
      const form=item(x)?.derived;
      if(form?.suffix==='liyu')return {key:form.stem+'nhoti'};
    }
    if(x.kind!=='apply')return;
    const [a,b]=x.args;
    if(op(x.head)==='some'&&x.args.length===1)return {some:x};
    if(op(x.head)==='mark'&&x.args.length===2&&op(b)==='var')return {key:b.text};
    if(x.head.text==='famo'&&a.kind==='text'&&x.args.length===1)
      return {name:item(x.head).value(()=>({op:'text',sort:'e',value:a.value}))};
    if(op(x.head)==='topic'&&item(x.head).enabled&&x.args.length===1){
      const target=classify(a,previous);
      if(target&&target!=='person'&&!target.some)return {selected:target};
    }
  }
  function direct(a){
    if(a.kind!=='apply'||!plain(a.head))return false;
    const s=item(a.head).sig;
    return s&&s.length===a.args.length+1&&s.at(-1)==='p'&&s.slice(0,-1).every(t=>t==='e');
  }
  function select(a,previous){
    let core=a;
    while(core.kind==='apply'&&core.args.length===1&&!core.pointwise&&item(core.head)?.sig?.join('>')==='p>p')
      core=core.args[0];
    if(!direct(core))return;
    const xs=core.args.map(x=>classify(x,previous)).filter(x=>x!=='person');
    if(xs.some(x=>!x))return;
    const marked=xs.filter(x=>x.selected);
    const candidate=marked.length===1?marked[0].selected:xs.length===1?xs[0]:null;
    if(!candidate)return xs.length>1?{why:'Ambiguous hupu. Mark one topic with moma or use an explicit label'}:undefined;
    // A unary operator must actually export this witness. Closed scopes
    // will fail the private reference lookup during discourse resolution.
    if(core===a||candidate.some)return {candidate};
  }
  function topic(a,i){
    if(!direct(a)||item(a.head).entry.target)return;
    const n=a.args.findIndex(x=>x.kind==='apply'&&op(x.head)==='topic'&&item(x.head).enabled&&
      x.args.length===1&&property(x.args[0]));
    if(n<0)return;
    const safe=x=>x.kind==='word'&&(people.has(op(x))||['var','previous'].includes(op(x)))||
      x.kind==='apply'&&x.args.length===1&&(op(x.head)==='some'&&property(x.args[0])||
      x.head.text==='famo'&&x.args[0].kind==='text');
    if(a.args.some((x,j)=>j!==n&&!safe(x)))throw Error('N moma needs a single topic and simple existential, personal, named or labeled arguments');
    // N moma takes scope only over independent simple arguments.
    const noun=a.args[n].args[0],local=binder(Symbol('topic'),noun);
    const rel={...a,args:a.args.map((x,j)=>j===n?app(x,x.head,local):x)};
    const some=app(noun,'tomi',noun);
    asts[i]=app(a,app(a,'tete',local,rel),some);
    return {candidate:{some}};
  }
  let previous;
  for(const i of layout||asts.keys()){
    if(typeof i!=='number'){previous=undefined;continue;}
    const a=asts[i];
    read(a,previous);
    previous=topic(a,i)||select(a,previous);
  }
  return slots;
});
