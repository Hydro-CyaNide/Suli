(function(root,make){
  if(typeof module==='object')module.exports=make();
  else root.SuliTerms=make();
})(globalThis,function(){
  'use strict';
  // A type is an array of argument sorts followed by the result sort.
  const aliases = {N:'e>p', R:'e>e>p', Q:'N>p', U:'e>e'};
  function signature(s) {
    if (typeof s !== 'string' || !/^(?:[epaNRQU]>)*[epaNRQU]$/.test(s))
      throw Error('Use e, p, a, N, R, Q, U or a signature joined by >');
    const a = s.split('>');
    if (a.length > 32) throw Error('Type too long');
    const tail = a.pop();
    return a.concat(aliases[tail]?.split('>') ?? [tail]);
  }
  const typeName = a => Object.keys(aliases).find(k=>aliases[k]===a.join('>')) || a.join('>');
  const node = (op,...args) => ({op,args});
  const name = (value,sort) => ({op:'name',value,sort});
  const call = (symbol,args,sort) => ({op:'call',symbol,args,sort});
  const fixed = v => () => v;
  const curry = (n,f,xs=[]) => n ? x=>curry(n-1,f,[...xs,x]) : f(...xs);
  const apply = (f,args) => args.reduce((g,x)=>g(x),f);
  // A local slot is a lambda waiting for one witness. The caller chooses how to bind it.
  function close(c,d){
    const r=c.fresh('e','r');
    return node('some',r,d(r));
  }
  function instance(d){
    return Object.assign((c,bind=close)=>bind(c,r=>d(c,r)),{slot:'local'});
  }
  function use(p,c,bind){
    if(!p.slot) throw Error('No single instance to modify. Move the modifier inside the negation, modal or connective');
    return p(c,bind);
  }
  function attach(p,q){
    const f=(c,bind=close)=>use(p,c,(local,d)=>bind(local,r=>node('and',d(r),q(fixed(r))(c))));
    return Object.assign(f,{slot:p.slot});
  }
  function expose(p){
    if(p.slot!=='local') throw Error('A single predication is required. Extract inside the quantifier or propositional operator');
    return x=>c=>p(c,(_,d)=>d(x(c)));
  }
  function reflect(x,sort) {
    if (sort==='e' || sort==='p' || sort==='a') return fixed(x);
    const args = signature(sort).slice(0,-1);
    return curry(args.length,(...values)=>ctx=>node('app',x,
      ...values.map((a,k)=>quote(a,args[k],ctx))));
  }

  // Reify an intension without evaluating any nonlogical predicate.
  function quote(value,sort,c) {
    if(sort==='e'||sort==='a')return value(c);
    if(sort==='p')return node('content',value(c));
    const [arg,...tail]=signature(sort),x=c.fresh(arg);
    return node('lambda',x,quote(value(reflect(x,arg)),typeName(tail),c));
  }
  function ordinary(word,type) {
    const result = type.at(-1);
    return curry(type.length-1, (...args)=>{
      const terms = c=>args.map((x,i)=>quote(x,type[i],c));
      // Every saturated lexical item has the same instance slot. An e-valued
      // item denotes the unique output of its graph, never the witness r.
      const atom=(c,r,v)=>({...call(word,[r,...terms(c),...(v?[v]:[])],'p'),instance:true});
      if(result==='p')return instance(atom);
      // The same graph can be queried at either its output or its witness.
      const term=(c,bind)=>{
        if(bind)return bind(c,r=>{const v=c.fresh(result,'v');return node('some',v,atom(c,r,v))});
        const v=c.fresh(result,'v');
        return {...node('iota',v,close(c,r=>atom(c,r,v))),lexicalTerm:true,sort:result};
      };
      return Object.assign(term,{slot:'local'});
    });
  }
  function freshener(){
    const count=Object.create(null);
    return function fresh(sort,letter){
      const prefix = letter || {e:'x',N:'H',p:'F',a:'A',R:'R',Q:'Q',U:'U'}[sort];
      return {op:'variable',value:prefix+(count[prefix]=(count[prefix]||0)+1),sort};
    };
  }
  return {signature,typeName,node,name,call,fixed,curry,apply,instance,close,use,attach,expose,quote,ordinary,freshener};
});
