(function (root, build) {
  if (typeof module === 'object') module.exports = build(require('./terms'),require('./syntax'),require('./operators'),require('./discourse'),require('./registry'),require('./metalanguage'),require('./domains'),require('./speech'),require('./anaphora'));
  else root.SuliKernel = build(root.SuliTerms,root.SuliSyntax,root.SuliOperators,root.SuliDiscourse,root.SuliRegistry,root.SuliMeta,root.SuliDomains,root.SuliSpeech,root.SuliAnaphora);
})(globalThis, (terms,syntax,operators,resolve,registry,meta,installDomains,installSpeech,prepare) => (packs,standard) => {
  'use strict';
  const {signature,typeName,node,name,call,fixed,curry,apply,instance,close,use,attach,expose,quote,ordinary,freshener}=terms;
  // Sibling arguments are fixed before substituting into the final complement.
  const adapters=new Map(Object.entries(standard.embeddings||{}));
  function embed(op,word,type) {
    const data=adapters.get(op);
    return curry(type.length-1,(...values)=>{
      const body=values.pop();
      const build=(c,r)=>{
        const args=values.map(v=>v(c));
        const terms=Object.entries(data.bind||{}).map(([k,v])=>[':'+k,
          typeof v==='number'?args[v]:v==='instance'?r:project(v.project,r)]);
        if(data.projections) terms.push(...domains.report(r));
        const local=terms.length?meta.push({...c,embedded:data.embedded||c.embedded},terms):c;
        const content=quote(body,'p',local);
        if(!r) return node(op,...args,content.args[0]);
        return {...call(word,[r,...args,content],'p'),instance:true};
      };
      return data.kind==='lexical'?instance(build):c=>build(c);
    });
  }
  const project=(role,event)=>call(role,[event],'e');
  // Only interpretation codes occur here. No surface word is privileged.
  const rules = {
    ...Object.fromEntries([...adapters].map(([op,d])=>[op,[d.type,null]])),
    the:['N>e',r=>c=>{
      const x = c.fresh('e');
      return node('iota',x,r(fixed(x))(c));
    }],
    eq:['e>e>p',a=>b=>c=>node('eq',a(c),b(c))],
    modify:['p>N>p',p=>q=>attach(p,q)],
    expose:['p>N',expose],
    previous:['e',()=>{throw Error('hupu needs an antecedent')}],
    var:['e',null]
  };
  for (const op of ['and','or','if','iff'])
    rules[op] = ['p>p>p',a=>b=>c=>node(op,a(c),b(c))];
  for (const op of ['not'])
    rules[op] = ['p>p',p=>c=>node(op,p(c))];
  const extra=operators({rules,curry,node,fixed,signature,quote,meta,name});
  const domains=installDomains([standard,...packs],{rules,group:extra.group,node,fixed,name,project,meta});

  const speech=installSpeech({rules,meta,node,call,instance,quote,name,typeName,project,domains});
  const dictionary=registry({syntax,use,rules,signature,curry,apply,quote,ordinary,adapters,embed,meta,speech,standard});
  const codes=Object.fromEntries(Object.entries(rules).map(([key,[type,fn,mod]])=>[key,{type,mod:mod||'logic',...(typeof fn==='string'?{expand:fn}:{})}]));

  // Each occurrence receives its own principal default. Head groups contribute
  // all their arguments, without changing the order of actual applications.
  function plan(asts,dict,slots) {
    const inferred=[], expanded=new Set();
    function visit(ast,want,sentence) {
      let head=ast, args=[];
      while(head.kind==='apply'&&!head.pointwise) {
        args=head.args.concat(args);
        head=head.head;
      }
      // Keep the property's argument outside the operator's application.
      if(head.pointwise){
        visit(head.head,undefined,sentence);
        visit(head.args[0],'N',sentence);
        args.forEach((x,i)=>visit(x,i===0?'e':undefined,sentence));
        return args.length===0?'N':args.length===1?'p':'?';
      }
      const entry=head.kind==='text'?{sig:['e']}:slots.get(head)||dict.get(head.text);
      if(entry?.enabled&&!entry.internal) expanded.add(head.text);
      const known=head.series?.sig||entry?.sig;
      if(!known && dict.strict && head.loan===undefined) throw Error('Position '+(head.start+1)+' — unregistered word '+head.text+' or missing type');
      const inputs=args.map((arg,i)=>{
        const actual=visit(arg,known?.[i],sentence);
        return actual==='Q'&&!known&&(!want||want==='p')?'e':actual;
      });
      const output=want||(args.length?'p':'e');
      const sig=known||inputs.concat(signature(output));
      if(!known) {
        slots.set(head,{sig,value:ordinary(head.text,sig)});
        inferred.push({sentence,start:head.start,word:head.text,type:sig.map(x=>x.includes('>')?'('+x+')':x).join('>')});
      }
      return sig.length>args.length?typeName(sig.slice(args.length)):'?';
    }
    asts.forEach((a,i)=>visit(a,'p',i+1));
    inferred.sort((a,b)=>a.sentence-b.sentence||a.start-b.start);
    return {inferred,slots,expanded:[...expanded]};
  }
  function compose(ast,dict,slots,base) {
    if(ast.kind==='text') return {sig:['e'],value:fixed({op:'text',sort:'e',value:ast.value})};
    if(ast.kind==='word') {
      const entry=slots.get(ast)||dict.get(ast.text);
      return base&&entry.enabled?{...entry,value:ordinary(ast.text,entry.sig)}:entry;
    }
    const head=compose(ast.head,dict,slots,base);
    const args=ast.args.map(x=>compose(x,dict,slots,base));
    const label = syntax.tree(ast.head);
    if((head.entry?.fold?.min===2 || head.entry?.op==='intersectMany') && args.length<2)
      throw Error(label+' requires two or more arguments in this group');
    if(ast.pointwise){
      if(typeName(head.sig)!=='p>p'||args.length!==1||typeName(args[0].sig)!=='N')
        throw Error(label+' requires a property and a unary proposition operator');
      // The referent belongs to the outer context, even under tense or report.
      const value=x=>{
        const tag=Symbol('subject');
        const body=head.value(args[0].value(c=>meta.read(c,tag)));
        return meta.under(body,c=>meta.push(c,[[tag,x(c)]]));
      };
      return {sig:['e','p'],value};
    }
    const series=ast.head.series;
    if(!series)return combine(head,args,label);
    let {mode,sig,malformed}=series;
    if(series.shared){
      const [subject,relation,...objects]=args;
      args.length=1;
      sig=['e'];
      for (const obj of objects) { args.push(relation,obj); sig.push('R','e'); }
      sig.push('p');
    }
    if(malformed)throw Error(label+' a mixed chain must alternate operands and adjacent comparators');
    if(mode==='share'&&(args.length<3||args.length%2===0))
      throw Error(label+' supply complete relation and object pairs after the shared argument');
    if(base||!head.enabled)return combine({sig,value:ordinary(label,sig)},args,label);
    if(mode==='share'){
      // Lift the subject once. Every object has scope only in its own clause.
      const clauses=[];
      for(let i=1;i<args.length;i+=2){
        if(typeName(args[i].sig)!=='R')throw Error(label+' expects R at position '+(i+1)+'');
        const obj=args[i+1];
        if(!['e','Q'].includes(typeName(obj.sig)))throw Error(label+' expects an entity or quantified object');
        clauses.push(x=>typeName(obj.sig)==='Q'?obj.value(args[i].value(x)):args[i].value(x)(obj.value));
      }
      const value=x=>c=>clauses.map(f=>f(x)(c)).reduce((a,b)=>node('and',a,b));
      return combine({sig:['e','p'],value},[args[0]],label);
    }
    if(mode==='pairwise' && args.length*(args.length-1)/2>4096)
      throw Error(label+' exceeds the limit of 4096 comparisons');
    // One slot per operand. A quantified middle term binds just one witness.
    const value=curry(args.length,(...xs)=>c=>{
      const tests=[];
      const test=(rel,x,y)=>tests.push(rel(x)(y)(c));
      if(mode==='pairwise'){
        for(let i=0;i<xs.length;i++)for(let j=i+1;j<xs.length;j++)test(head.value,xs[i],xs[j]);
      }else{
        test(head.value,xs[0],xs[1]);
        if(mode==='mixed'){
          for(let i=2;i<xs.length;i+=2)test(xs[i],xs[i-1],xs[i+1]);
        }else for(let i=2;i<xs.length;i++)test(head.value,xs[i-1],xs[i]);
      }
      // Bound depth for quadratic expansions without changing pair order.
      function join(lo,hi){
        if(hi-lo<=32)return tests.slice(lo,hi).reduce((a,b)=>node('and',a,b));
        const mid=(lo+hi)>>>1;
        return node('and',join(lo,mid),join(mid,hi));
      }
      return join(0,tests.length);
    });
    return combine({sig,value},args,label);
  }
  function combine(head,args,label){
    if (args.length >= head.sig.length)
      throw Error(label+' can take '+(head.sig.length-1)+' more arguments, received '+args.length+' arguments');
    const rest = head.sig.slice(args.length);
    const raised = [];
    args.forEach((arg,i)=>{
      const expected = head.sig[i], actual = typeName(arg.sig);
      if (actual===expected) return;
      if(expected==='p' && actual==='e' && arg.value.slot==='local' &&
          head.instances?.includes(i)) {
        args[i]={sig:['p'],value:Object.assign((c,k=close)=>arg.value(c,k),{slot:'local'})};
        return;
      }
      if (expected==='e' && actual==='Q') {
        if (rest.join()!=='p') throw Error(label+' requires a complete proposition p in this group when using quantified arguments');
        raised.push(i);
      } else throw Error(label+' argument '+(i+1)+' requires '+expected+', got '+actual);
    });
    // The first raised argument wraps the continuation of all following ones.
    function finish(k,values) {
      if (k===raised.length) return apply(head.value,values);
      const index = raised[k];
      return values[index](x=>{
        const next = values.slice();
        next[index] = x;
        return finish(k+1,next);
      });
    }
    return {sig:rest,value:finish(0,args.map(a=>a.value)),
      instances:head.instances?.filter(i=>i>=args.length).map(i=>i-args.length)};
  }

  const infix = {eq:'=',and:'∧',or:'∨',if:'→',iff:'↔'};
  const prefix = {not:'¬',possible:'◇',necessary:'□'};
  const binder = {all:'∀',some:'∃',one:'∃!',iota:'ι',lambda:'λ'};
  function modal(symbol,base,p,show,compact) {
    const signs={generalBase:'',epistemicBase:'ᴱ',normBase:'ᴰ',circumstanceBase:'ᶜ'};
    const tag=compact&&base.op==='notation'&&Object.hasOwn(signs,base.code)?signs[base.code]:'['+show(base)+']';
    return symbol+tag+'('+show(p)+')';
  }
  function render(n,compact=false) {
    if(n.op==='text') return 'Text('+JSON.stringify(n.value)+')';
    if (n.op==='name' || n.op==='variable') return n.value;
    const show = arg=>render(arg,compact);
    if(compact && n.lexicalTerm) {
      const atom=n.args[1].args[1];
      const args=atom.args.slice(1,-1).map(show);
      return atom.symbol+'°'+(args.length?'('+args.join(', ')+')':'');
    }
    if (compact && n.op==='some') {
      const [v,atom] = n.args;
      if (atom.instance && atom.args[0].value===v.value &&
          !atom.args.slice(1).some(arg=>mentions(arg,v.value)))
        return atom.symbol+'°('+atom.args.slice(1).map(show).join(', ')+')';
    }
    if(compact&&n.op==='not'&&n.args[0].op==='mayOn'&&n.args[0].args[1].op==='not') {
      const [base,negative]=n.args[0].args;
      return modal('□',base,negative.args[0],show,compact);
    }
    if(n.op==='mayOn') return modal('◇',n.args[0],n.args[1],show,compact);
    const a = (n.args||[]).map(show);
    const utterance=speech.render(n,a);
    if(utterance!==undefined) return utterance;
    if(n.op==='presuppose') return 'PRE['+a[0]+']('+a[1]+')';
    if(n.op==='custom') return n.style==='constant'?n.symbol:n.style==='infix'?
      '('+a[0]+' '+n.symbol+' '+a[1]+')':n.symbol+'('+a.join(', ')+')';
    if(n.op==='sequence') return a.join('. ');
    if(n.op==='application') return a[0]+'('+a.slice(1).join(', ')+')';
    if (n.op==='notation') return extra.format(n.code,a);
    if (n.op==='numeral') return n.radix?'base'+n.radix+'('+n.value+')':n.value;
    if (n.op==='set') return '{'+a[0]+' | '+a[1]+'}';
    if (n.op==='call') return n.symbol+'('+a.join(', ')+')';
    if (n.op==='app') return a[0]+a.slice(1).map(x=>'('+x+')').join('');
    if (n.op==='content') return '⟨'+a[0]+'⟩';
    if(domains.signs.has(n.op))return domains.signs.get(n.op)+'['+a[0]+']('+a[1]+')';
    if (prefix[n.op]) return prefix[n.op]+'('+a[0]+')';
    if (binder[n.op]) return binder[n.op]+a[0]+':'+n.args[0].sort+'.('+a[1]+')';
    if (infix[n.op]) return '('+a[0]+' '+infix[n.op]+' '+a[1]+')';
    throw Error('Unknown logical node '+n.op);
  }
  function mentions(n,id) {
    return (n.op==='variable' && n.value===id) || !!n.args?.some(a=>mentions(a,id));
  }
  function compile(asts,dict,fragment,slots,base=false,options={}) {
    if (!asts.length) throw Error('At least one sentence is required');
    const units=asts.map(ast=>compose(ast,dict,slots,base));
    const {sig,value}=units[0];
    const type = typeName(sig);
    const complete=units.every(u=>['p','a'].includes(typeName(u.sig)));
    if (units.length>1 && !complete)
      throw Error('Every sentence in a discourse must be a proposition p or a speech act a');
    if (!complete && !fragment) throw Error('Expected p or a for a complete sentence, got '+type+'. Try fragment mode');
    const perTurn=!base&&dict.mods?.includes('speech');
    const root={perTurn,frames:[],budget:{left:32768},fresh:freshener()};
    const contexts=units.map((_,i)=>speech.context(root,i,options)),c=contexts[0];
    const values=complete?units.map((u,i)=>u.value(contexts[i])):null;
    const limit=()=>c.budget.left<32768?131072:Infinity;
    const output=(type,logic,referents,other={})=>({type,logic,referents,formula:render(logic),compact:render(logic,true),...other});
    const enabled=!base&&complete&&(dict.mods?.includes('speech')||
      values.some(x=>['act','reply','manner','aside'].includes(x.op)));
    if(enabled) {
      // Lift p only at a complete utterance boundary. No acts fire during
      // composition or under quotation, and no action is treated as a fact.
      const utterances=values.map((x,i)=>{
        if(typeName(units[i].sig)==='a') return x;
        const ctx=contexts[i];
        return {op:'act',sort:'a',kind:'assert',sorts:['p'],args:[ctx.actor,ctx.audience,x]};
      });
      const {logic:box,referents}=resolve(node('dialogue',...utterances),limit(),meta,options.layout);
      const {tree,turns,diagnostics}=speech.finish(box);
      if(units.length>1) return output('dialogue',tree,referents,{turns,diagnostics});
      const logic=type==='p'?tree.args[0].args[2]:tree.args[0];
      return output(type,logic,referents,{turns,diagnostics});
    }
    const mixed=complete&&units.some(u=>typeName(u.sig)==='a')&&units.length>1;
    const join=(a,b)=>node(mixed?'sequence':'and',a,b);
    let raw;
    if(!complete)raw=quote(value,type,c);
    else if(!options.layout)raw=values.reduce(join);
    else {
      // Lower a closed block to the existing scope operator, preserving order.
      const stack=[[]];
      for(const x of options.layout){
        if(x==='na')stack.push([]);
        else if(x==='ni'){
          const inner=stack.pop().reduce(join);
          stack.at(-1).push(node('scope',inner));
        }else stack.at(-1).push(values[x]);
      }
      raw=stack[0].reduce(join);
    }
    const {logic,referents}=resolve(raw,limit(),meta);
    return output(mixed?'sequence':type,logic,referents);
  }
  // Counting is a semantic abbreviation. Syntax and the supplied AST stay intact.
  function counting(t,dict){
    const code=n=>n.kind==='word'?dict.get(n.text)?.entry.op:undefined;
    function numeral(n){
      return /^d[0-9]$/.test(code(n)) ||
        (n.kind==='apply'&&code(n.head)==='concat'&&n.args.length===2&&n.args.every(numeral));
    }
    function walk(n){
      if(n.kind!=='apply')return n;
      const head=walk(n.head),args=n.args.map(walk);
      if(args.length<=2&&numeral(head)&&dict.get(standard.counter)?.entry.op==='exact')
        return {...n,head:{kind:'word',text:standard.counter,start:head.start,end:head.end},args:[args[0],head,...args.slice(1)]};
      return {...n,head,args};
    }
    return walk(t);
  }
  // Preserve the source AST. Read only declared types, never guessed loan types.
  // An unfinished application may still carry its lexical target position.
  function elaborate(input,dict) {
    const h= (word,a)=>({kind:'apply',start:a.start,end:a.end,
      head:{kind:'word',text:word,start:a.end,end:a.end},args:[a]});
    const some=dict.get(standard.existential)?.entry.op==='some';
    function walk(a){
      if(a.kind==='text')return {ast:a,sig:['e']};
      if(a.kind==='word'){
        const item=dict.get(a.text);
        return {ast:item?.entry.op==='previous'?{...a}:a,sig:item?.sig,op:item?.entry.op,chain:item?.entry.chain,
          fold:item?.entry.fold??(item?.entry.op==='intersectMany'?{min:2}:undefined),
          target:item?.entry.target?{slot:1,word:item.entry.target}:null};
      }
      // A (R bupu) B C ...   => one subject, one relation, multiple objects.
      const shared=a.head.kind==='apply' && a.head.head.kind==='word' &&
        a.head.args.length===1 && a.args.length>=3 &&
        dict.get(a.head.head.text)?.entry.op==='share';
      if(shared) a={...a,head:a.head.head,args:[a.args[0],a.head.args[0],...a.args.slice(1)]};
      const head=walk(a.head),args=a.args.map(walk);
      // Lift only a complete group with both signatures known before inference.
      if(head.sig?.join('>')==='p>p' && args.length===1 && args[0].sig?.join('>')==='e>p'){
        return {ast:{...a,head:head.ast,args:[args[0].ast],pointwise:true},sig:['e','p']};
      }
      // A lexical fold ends at its own group. Its result can still be applied.
      if(head.fold && args.length>=2){
        const by=head.fold.by;
        const step=by?{...head.ast,text:by}:head.ast;
        const terms=args.map(({ast})=>by?{...a,start:ast.start,end:ast.end,head:head.ast,args:[ast]}:ast);
        const folded=terms.reduce((left,right)=>({...a,head:step,args:[left,right],end:right.end}));
        return {ast:{...folded,end:a.end},sig:head.sig.slice(by?1:2)};
      }
      // Mark positions once, before type inference. Bare adjacent comparators
      // alternate with operands in mixed chains. A pairwise test stands alone.
      if((head.chain && args.length>2) || head.op==='share'){
        const mode=head.chain==='adjacent'&&args.slice(2).some(x=>x.chain==='adjacent')?'mixed':head.chain||'share';
        const slots=args.map((_,i)=>((mode==='share'&&(shared?i===1:i%2===1))||
          (mode==='mixed'&&i>=2&&i%2===0))?'R':'e');
        const malformed=mode==='mixed'&&(args.length%2!==0||args.some((x,i)=>slots[i]==='R'&&x.chain!=='adjacent'));
        head.sig=[...slots,'p'];
        head.ast={...head.ast,series:{mode,malformed,sig:head.sig,...(shared?{shared:true}:{})}};
      }
      const sig=head.sig?.length>args.length?head.sig.slice(args.length):undefined;
      let target=head.target;
      // flip(R) changes both participant order and the target's index.
      if(head.op==='flip'&&args[0]?.target)
        target={slot:1+(1-args[0].target.slot),word:args[0].target.word};
      const terms=args.map(({ast,sig:got},i)=>{
        if(!got||head.sig?.[i]!=='e'||sig?.join('>')!=='p')return ast;
        let value=ast,type=typeName(got);
        if(type==='N'&&some){value=h(standard.existential,value);type='Q'}
        const rel=head.op==='share'&&i>=2 ? (shared?args[1]:i%2===0?args[i-1]:null) : null;
        const box=rel?.target?.slot===1?rel.target.word:target?.slot===i?target.word:null;
        if(type==='Q'&&box)value=h(box,value);
        return value;
      });
      return {ast:{...a,head:head.ast,args:terms},sig,
        target:target&&target.slot>=args.length?{...target,slot:target.slot-args.length}:null};
    }
    return walk(counting(input,dict)).ast;
  }


  function interpret(asts,dict=dictionary(),fragment=false,options={}) {
    if(!asts.length) throw Error('At least one sentence is required');
    asts=asts.map(t=>elaborate(t,dict));
    const {slots,inferred,expanded}=plan(asts,dict,prepare(asts,dict,options.layout,meta));
    if(dict.strict){
      const result=compile(asts,dict,fragment,slots,false,options);
      return inferred.length?{...result,inferred}:result;
    }
    const summary={inferred,mods:dict.mods||[],expanded:[],warnings:[],status:'general'};
    let general;
    try {
      general=compile(asts,dict,true,slots,true,options);
    } catch(error) {
      // Ill-typed but grammatical. Preserve application and every operand,
      // without claiming that it is a well-typed proposition.
      function symbolic(a) {
        if(a.kind==='text') return {op:'text',sort:'e',value:a.value};
        if(a.kind==='word') return name(a.text,typeName((slots.get(a)||dict.get(a.text)).sig));
        return node('application',symbolic(a.head),...a.args.map(symbolic));
      }
      const logic=asts.length===1?symbolic(asts[0]):node('sequence',...asts.map(symbolic));
      const formula=render(logic);
      return {...summary,type:'?',status:'unresolved',warnings:[error.message],logic,referents:{},general:formula,formula,compact:formula};
    }
    summary.general=general.compact;
    if(!expanded.length&&!dict.mods?.includes('speech')) return {...general,...summary};
    try {
      return {...compile(asts,dict,true,slots,false,options),...summary,status:expanded.length?'expanded':'general',expanded};
    } catch(error) {
      return {...general,...summary,status:'unresolved',warnings:[error.message]};
    }
  }
  const translate=(ast,dict,options={})=>interpret([ast],dict,!!options.fragment,options);
  function discourse(asts,dict,options={}){
    if(typeof asts==='string'){
      const {lines,layout}=syntax.passage(asts);
      return interpret(lines.map(syntax.parse),dict,false,{...options,layout});
    }
    if(options.layout)syntax.checkLayout(options.layout,asts.length);
    return interpret(asts,dict,false,options);
  }
  return {counting,elaborate,dictionary,unpack:dictionary.unpack,translate,discourse,render,signature,codes};
});
