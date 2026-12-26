// Typed lexical meanings only. No surface spelling or syntax inspection.
(function(root,install) {
  if(typeof module==='object') module.exports=install;
  else root.SuliOperators=install;
})(globalThis, function install(api) {
  'use strict';
  const {rules,curry,node,fixed,signature,quote,meta}=api;
  const formats=new Map();
  const term=(code,...args)=>({op:'notation',code,args});
  let mod="logic";
  function op(code,type,fn) {
    if(Object.hasOwn(rules,code)) throw Error('Duplicate operator code '+code);
    rules[code]=[type,fn,mod];
  }
  // Notation is a projection of typed nodes, never the semantic value itself.
  function group(type,table,style='call') {
    const sig=signature(type);
    for(const [code,symbol] of Object.entries(table)) {
      formats.set(code,a=>style==='constant'?symbol:style==='infix'?
        '('+a[0]+' '+symbol+' '+a[1]+')':symbol+'('+a.join(', ')+')');
      op(code,type,curry(sig.length-1,(...values)=>c=>term(code,...values.map((v,i)=>
        sig[i]==='p'?v(c):quote(v,sig[i],c)))));
    }
  }
  op('presuppose','p>p>p',a=>b=>c=>({...node('presuppose',a(c),b(c)),forward:true}));
  for(const id of ['some','one','weakAll'])op(id,'N>Q',restrict=>body=>c=>{
    const x=c.fresh('e'),v=fixed(x),a=restrict(v)(c),b=body(v)(c);
    if(id==='weakAll')return node('weakEvery',x,a,b);
    if(id==='some'&&a.op==='eq'&&a.args[0]===x&&a.args[1]===x)return node('some',x,b);
    return node(id,x,node('and',a,b));
  });
  op('mark','N>e>Q',restrict=>label=>{
    if(!label.key) throw Error('A named pronoun is required to introduce a referent');
    return body=>c=>{
      if(meta.lookup(c,label.key)) throw Error('Reference label '+label.key+' conflicts with a lexical binding');
      const x=c.fresh('e'),v=fixed(x);
      return node('and',{...node('intro',x,restrict(v)(c)),label:label.key},body(v)(c));
    };
  });
  mod='math';
  op('setOf','N>e',f=>c=>{const x=c.fresh('e');return node('set',x,f(fixed(x))(c));});
  return {group,format(code,args){
    if (!formats.has(code)) throw Error('Unknown notation '+code);
    return formats.get(code)(args);
  }};
});
