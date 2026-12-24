(function (root, build) {
  if (typeof module === 'object') module.exports = build(require('./syntax'),require('./operators'),require('./discourse'),require('./registry'),require('./metalanguage'),require('./tam'),require('./speech'));
  else root.SuliLogic = build(root.SuliSyntax,root.SuliOperators,root.SuliDiscourse,root.SuliRegistry,root.SuliMeta,root.SuliTAM,root.SuliSpeech);
})(globalThis, (syntax,operators,resolve,registry,meta,tam,installSpeech) => {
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
  // A lexical predication supplies D(r). Asking for its truth closes D locally.
  // A logical atom is already a leaf. Do not instantiate generated atoms again.
  function instance(describe) {
    const proposition = c=>{
      const r = c.fresh('e','r');
      return node('some',r,describe(c,r));
    };
    proposition.describe = describe;
    return proposition;
  }
  function attach(p,property) {
    if (p.describe) return instance((c,r)=>
      node('and',p.describe(c,r),property(fixed(r))(c)));
    if (p.mapBody) return p.mapBody(body=>attach(body,property));
    throw Error('No single instance to modify. Move the modifier inside the negation, modal or connective');
  }
  function expose(p) {
    if (!p.describe) throw Error('A single predication is required. Extract inside the quantifier or propositional operator');
    return x=>c=>p.describe(c,x(c));
  }

  function reflect(x,sort) {
    if (sort==='e' || sort==='p' || sort==='a') return fixed(x);
    const args = signature(sort).slice(0,-1);
    return curry(args.length,(...values)=>ctx=>node('app',x,
      ...values.map((a,k)=>quote(a,args[k],ctx))));
  }

  // Reify an intension without evaluating any nonlogical predicate.
  function quote(value,sort,c) {
    if (sort==='e'||sort==='a') return value(c);
    if (sort==='p') return node('content',value(c));
    if (sort.includes('>')) {
      const [arg,...rest]=signature(sort);
      const x=c.fresh(arg);
      return node('lambda',x,quote(value(reflect(x,arg)),typeName(rest),c));
    }
    if (sort==='Q') {
      const f = c.fresh('N');
      const property = x=>ctx=>node('app',f,x(ctx));
      return node('lambda',f,quote(value(property),'p',c));
    }
    const x = c.fresh('e');
    return node('lambda',x,quote(value(fixed(x)),sort==='R'?'N':sort==='U'?'e':'p',c));
  }

  // Only a report's complement sees the new speech event. Core arguments,
  // including an anaphoric or shifted speaker, belong to the enclosing clause.
  function report(word,type) {
    return curry(type.length-1,(...values)=>{
      const body=values.pop();
      return instance((c,r)=>{
        const args=values.map(v=>v(c));
        const inner=meta.push({...c,embedded:true},[
          [':time',project('Time',r)],[':speechEvent',r],[':speaker',args[0]],[':listener',args[1]||project('Addressee',r)]
        ]);
        return {...call(word,[r,...args,quote(body,'p',inner)],'p'),instance:true};
      });
    });
  }
  const project=(role,event)=>call(role,[event],'e');
  function ordinary(word,type) {
    const result = type.at(-1);
    return curry(type.length-1, (...args)=>{
      const terms = c=>args.map((x,i)=>quote(x,type[i],c));
      // Every saturated lexical item has the same instance slot. An e-valued
      // item denotes the unique output of its graph, never the witness r.
      const relation=output=>instance((c,r)=>({
        ...call(word,[r,...terms(c),...(output?[output]:[])],'p'),instance:true
      }));
      if(result==='p') return relation();
      const term=c=>{
        const v=c.fresh(result,'v');
        return {...node('iota',v,relation(v)(c)),lexicalTerm:true,sort:result};
      };
      // Exposing a witness forgets the output instead of computing it again.
      term.asInstance=instance((c,r)=>{
        const v=c.fresh(result,'v');
        return node('some',v,relation(v).describe(c,r));
      });
      return term;
    });
  }
  function quantify(mode) {
    return restrict=>body=>{
      const proposition = c=>{
        const x = c.fresh('e'), v = fixed(x);
        const guard=restrict(v)(c), scope=body(v)(c);
        // An unrestricted existential still supports attachment to its scope.
        if(mode==='some' && guard.op==='eq' && guard.args[0]===x && guard.args[1]===x)
          return node('some',x,scope);
        const test = node(mode==='all'?'if':'and',guard,scope);
        if (mode==='none') return node('not',node('some',x,test));
        return node(mode,x,test);
      };
      // Keep every nuclear-scope witness inside its individual quantifiers.
      proposition.mapBody = f=>quantify(mode)(restrict)(x=>f(body(x)));
      return proposition;
    };
  }
  // Only interpretation codes occur here. No surface word is privileged.
  const rules = {
    report:['e>p>p',null],tell:['e>e>p>p',null],
    speaker:['e','get(speaker)'],
    listener:['e','get(listener)'],
    speechTime:['e','ofTime(get(speechEvent))'],
    speechPlace:['e','ofPlace(get(speechEvent))'],
    speechEvent:['e','get(speechEvent)'],
    outerSpeech:['e>e','outer(speechEvent,$1)'],
    all:['N>Q',quantify('all')], some:['N>Q',quantify('some')],
    none:['N>Q',quantify('none')], one:['N>Q',quantify('one')],
    the:['N>e',r=>c=>{
      const x = c.fresh('e');
      return node('iota',x,r(fixed(x))(c));
    }],
    eq:['e>e>p',a=>b=>c=>node('eq',a(c),b(c))],
    modify:['p>N>p',p=>q=>attach(p,q)],
    relate:['p>R>e>p','modify($1,lambda(r,$2(r,$3)))'],
    expose:['p>N',expose],
    complement:['N>N','not($1($2))'],
    intersect:['N>N>N','and($1($3),$2($3))'],
    intersectMany:['N>N>N','intersect($1,$2,$3)'],
    share:['e>R>e>p','$2($1,$3)'],
    flip:['R>R','$1($3,$2)'],
    var:['e',null],
    bind:['e>p>N','with($1,$3,$2)']
  };
  for (const op of ['and','or','if','iff'])
    rules[op] = ['p>p>p',a=>b=>c=>node(op,a(c),b(c))];
  for (const op of ['not'])
    rules[op] = ['p>p',p=>c=>node(op,p(c))];
  for(const role of ['Speaker','Addressee','Time','Place'])
    rules['of'+role]=['e>e',x=>c=>project(role,x(c))];
  for(const day of ['DayBefore','SameDay','DayAfter']) {
    const op=day[0].toLowerCase()+day.slice(1);
    rules[op]=['e>e',x=>c=>project(day,x(c))];
  }
  const extra=operators({rules,curry,node,fixed,signature,quote,meta,tam,name});

  const speech=installSpeech({rules,meta,node,call,instance,quote,name,typeName,project});
  const dictionary=registry({syntax,rules,signature,curry,apply,quote,ordinary,report,meta,speech});
  const codes=Object.fromEntries(Object.entries(rules).map(([key,[type,fn,mod]])=>[key,{type,mod:mod||'logic',...(typeof fn==='string'?{expand:fn}:{})}]));

  // Each occurrence receives its own principal default. Head groups contribute
  // all their arguments, without changing the order of actual applications.
  function plan(asts,dict) {
    const inferred=[], slots=new WeakMap(), expanded=new Set();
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
      const entry=head.kind==='text'?{sig:['e']}:dict.get(head.text);
      if(entry?.enabled) expanded.add(head.text);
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
    const {mode,sig,malformed}=series;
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
      if(expected==='p' && actual==='e' && arg.value.asInstance &&
          head.instances?.includes(i)) {
        args[i]={sig:['p'],value:arg.value.asInstance};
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
  const prefix = {not:'¬',possible:'◇',necessary:'□',past:'P',future:'F',now:'@now'};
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
    if (n.op==='at') return '@['+a[0]+']('+a[1]+')';
    if (n.op==='during') return 'During('+a[0]+', '+a[1]+')';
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
    const count = {A:0,t:0,x:0,r:0,v:0,H:0,F:0,R:0,Q:0,U:0};
    const anchorTurns=!base&&dict.mods?.includes('speech');
    const root = {anchorTurns,frames:anchorTurns?[]:[new Map([[':time',extra.origin]])],budget:{left:32768},fresh(sort,letter) {
      const prefix = letter || {e:'x',N:'H',p:'F',a:'A',R:'R',Q:'Q',U:'U'}[sort];
      return {op:'variable',value:prefix+(++count[prefix]),sort};
    }};
    const contexts=units.map((_,i)=>speech.context(root,i,options)),c=contexts[0];
    function expand(v,types) {
      if (types.length===1) return quote(v,types[0],c);
      const sort = types[0];
      const x = c.fresh(sort);
      return node('lambda',x,expand(v(reflect(x,sort)),types.slice(1)));
    }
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
      const {logic:box,referents}=resolve(node('dialogue',...utterances),limit());
      const {tree,turns,diagnostics}=speech.finish(box);
      if(units.length>1) return output('dialogue',tree,referents,{turns,diagnostics});
      const logic=type==='p'?tree.args[0].args[2]:tree.args[0];
      return output(type,logic,referents,{turns,diagnostics});
    }
    const mixed=complete&&units.some(u=>typeName(u.sig)==='a')&&units.length>1;
    const raw = complete?values.reduce((a,b)=>node(mixed?'sequence':'and',a,b)):
      ['e','N','R','Q','U'].includes(type)?quote(value,type,c):expand(value,sig);
    const {logic,referents}=resolve(raw,limit());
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
      if(args.length<=2&&numeral(head)&&dict.get('leye')?.entry.op==='exact')
        return {...n,head:{kind:'word',text:'leye',start:head.start,end:head.end},args:[args[0],head,...args.slice(1)]};
      return {...n,head,args};
    }
    return walk(t);
  }
  // Preserve the source AST. Read only declared types, never guessed loan types.
  // An unfinished application may still carry its lexical target position.
  function elaborate(input,dict) {
    const h= (word,a)=>({kind:'apply',start:a.start,end:a.end,
      head:{kind:'word',text:word,start:a.end,end:a.end},args:[a]});
    const some=dict.get('tomi')?.entry.op==='some';
    function walk(a){
      if(a.kind==='text')return {ast:a,sig:['e']};
      if(a.kind==='word'){
        const item=dict.get(a.text);
        return {ast:a,sig:item?.sig,op:item?.entry.op,chain:item?.entry.chain,
          fold:item?.entry.fold??(item?.entry.op==='intersectMany'?{min:2}:undefined),
          target:item?.entry.target?{slot:1,word:item.entry.target}:null};
      }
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
        const slots=args.map((_,i)=>((mode==='share'&&i%2===1)||
          (mode==='mixed'&&i>=2&&i%2===0))?'R':'e');
        const malformed=mode==='mixed'&&(args.length%2!==0||args.some((x,i)=>slots[i]==='R'&&x.chain!=='adjacent'));
        head.sig=[...slots,'p'];
        head.ast={...head.ast,series:{mode,malformed,sig:head.sig}};
      }
      const sig=head.sig?.length>args.length?head.sig.slice(args.length):undefined;
      let target=head.target;
      // flip(R) changes both participant order and the target's index.
      if(head.op==='flip'&&args[0]?.target)
        target={slot:1+(1-args[0].target.slot),word:args[0].target.word};
      const terms=args.map(({ast,sig:got},i)=>{
        if(!got||head.sig?.[i]!=='e'||sig?.join('>')!=='p')return ast;
        let value=ast,type=typeName(got);
        if(type==='N'&&some){value=h('tomi',value);type='Q'}
        const box=head.op==='share'&&i>=2&&i%2===0&&args[i-1].target?.slot===1
          ?args[i-1].target.word:target?.slot===i?target.word:null;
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
    const {slots,inferred,expanded}=plan(asts,dict);
    if(dict.strict){
      const result=compile(asts,dict,fragment,slots,false,options);
      return inferred.length?{...result,inferred}:result;
    }
    const meta={inferred,mods:dict.mods||[],expanded:[],warnings:[],status:'general'};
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
      return {...meta,type:'?',status:'unresolved',warnings:[error.message],logic,referents:{},general:formula,formula,compact:formula};
    }
    meta.general=general.compact;
    if(!expanded.length&&!dict.mods?.includes('speech')) return {...general,...meta};
    try {
      return {...compile(asts,dict,true,slots,false,options),...meta,status:expanded.length?'expanded':'general',expanded};
    } catch(error) {
      return {...general,...meta,status:'unresolved',warnings:[error.message]};
    }
  }
  const translate=(ast,dict,options={})=>interpret([ast],dict,!!options.fragment,options);
  const discourse=(asts,dict,options={})=>interpret(asts,dict,false,options);
  return {counting,elaborate,dictionary,unpack:dictionary.unpack,translate,discourse,render,signature,codes};
});
