// Explicit discourse labels. Lower the accessible referents to ordinary bound
// variables before rendering. Closed children can read but cannot export.
(function(root,build){
  if (typeof module==='object') module.exports=build;
  else root.SuliDiscourse=build;
})(globalThis, function resolve(raw,remaining) {
  'use strict';
  remaining??=Infinity;
  const node=(op,...args)=>({op,args});
  const close=(box,kind='some',test=box.test)=>
    box.vars.reduceRight((acc,v)=>node(kind,v,acc),test);
  const isolated=(test,env)=>({test,env,vars:[]});
  function visit(n,env) {
    // A local name can share one term many times in the intermediate DAG.
    // Bound the expanded tree, including copies produced by reference reuse.
    if(--remaining<0) throw Error('Expansion too large. Split the expression');
    const walk=(x,scope=env)=>close(visit(x,scope));
    const [a,b,c]=n.args||[];
    switch (n.op) {
      case 'dialogue': {
        const bindings=[];
        function visitTurn(turn) {
          if(turn.op==='manner'||turn.op==='aside') {
            const side=turn.args.slice(0,-1).map(x=>walk(x,env));
            return {...turn,args:[...side,visitTurn(turn.args.at(-1))]};
          }
          // Only the assertion's main content can update the outer DRS.
          // All other acts can read the current labels, but close their own.
          if(turn.op!=='act'||turn.kind!=='assert') return walk(turn,env);
          const [who,to,content]=turn.args;
          const actors=[walk(who,env),walk(to,env)];
          const box=visit(content,env);
          if(n.args.length>1) bindings.push(...box.vars);
          env=box.env;
          return {...turn,args:[...actors,n.args.length>1?box.test:close(box)]};
        }
        const args=n.args.map(visitTurn);
        return isolated({op:'dialogue',bindings,args},env);
      }
      // Export only marked individuals from a factual time shift. The
      // restricted time variable stays bound locally. Higher operators
      // (including scope, negation and modals) can still close the box.
      case 'at':
      case 'presuppose': {
        const left=walk(a),body=visit(b,env);
        return {...body,test:node(n.op,left,body.test)};
      }
      case 'timeSome': {
        const guard=walk(b),body=visit(c,env);
        return {...body,test:node('some',a,node('and',guard,body.test))};
      }
      case 'scope':
        return isolated(walk(a),env);
      case 'ref':
        if (!env.has(n.label)) throw Error('Pronoun '+n.label+' has no accessible binder or antecedent');
        return isolated(env.get(n.label),env);
      case 'intro': {
        if (env.has(n.label)) throw Error('Reference label '+n.label+' already used in this scope. Choose a different label');
        const next=new Map(env);
        next.set(n.label,a);
        return {test:walk(b),env:next,vars:[a]};
      }
      case 'and': {
        const left=visit(a,env), right=visit(b,left.env);
        return {test:node('and',left.test,right.test),env:right.env,vars:left.vars.concat(right.vars)};
      }
      case 'if': {
        const left=visit(a,env);
        return isolated(close(left,'all',node('if',left.test,walk(b,left.env))),env);
      }
      case 'weakEvery': {
        // Non-vacuous per subject if witnesses exist. Only ONE suitable tuple
        // per subject is required, in contrast to the ordinary strong reading.
        const r=visit(b,env);
        const consequent=close(r,'some',node('and',r.test,walk(c,r.env)));
        return isolated(node('all',a,node('if',close(r),consequent)),env);
      }
      default:
        return isolated(n.args?{...n,args:n.args.map(x=>walk(x))}:n,env);
    }
  }
  const box=visit(raw,new Map());
  const referents=Object.fromEntries([...box.env].map(([k,v])=>[k,v.value]));
  return {logic:close(box),referents};
});
