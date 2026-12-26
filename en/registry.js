// Typed, data-only lexical definitions. Templates compose semantic values,
// never printable strings, so nested binders still allocate fresh variables.
(function(root,build){
  if(typeof module==='object') module.exports=api=>build(api,require('./infix'));
  else root.SuliRegistry=api=>build(api,root.SuliInfix);
})(globalThis,function install(api,infix){
  'use strict';
  const {syntax,rules,signature,curry,apply,quote,ordinary,adapters,embed,meta,speech,standard}=api;
  const nuclear=new Set(standard.nuclear||[]);
  // A modifier traverses only the nuclear scope, never the restriction.
  function lift(sig,fn){
    return curry(sig.length-1,(...xs)=>{
      const body=xs.pop(), outer=apply(fn,xs);
      const term=(c,k)=>outer(k?x=>local=>api.use(body(x),local,k):body)(c);
      return Object.assign(term,{slot:'bound'});
    });
  }
  const shared=new Set(['eq','var','bind']);
  const moduleName=/^[a-z][a-z0-9_-]{0,39}$/;
  const same=(a,b)=>a.join('>')===b.join('>');
  function parse(source) {
    if(typeof source!=='string'||source.length>2048) throw Error('An expansion must be text of at most 2048 characters');
    const parts=source.match(/"(?:\\.|[^"\\])*"|\$[1-9]\d*|@?[A-Za-z][A-Za-z0-9_]*|\[(?:[#%&@~|]|\p{Sm})\]|[^\s]/gu)||[];
    let i=0;
    function read(depth) {
      if(depth>48) throw Error('Expansion nested too deeply');
      const id=parts[i++];
      const slot=id?.startsWith('$')?Number(id.slice(1)):0;
      if(!id||!id.startsWith('"')&&!slot&&!/^@?[A-Za-z]/.test(id)&&!(id.startsWith('[')&&id.endsWith(']')))
        throw Error('Expansion position '+i+' requires an operator or placeholder such as $1');
      const args=[];
      if(parts[i]==='(') {
        i++;
        if(parts[i]!==')') {
          args.push(read(depth+1));
          while(parts[i]===',') {i++;args.push(read(depth+1));}
        }
        if(parts[i++]!==')') throw Error('Missing right parenthesis or comma in expansion');
      }
      return {id,slot,args};
    }
    const tree=read(0);
    if(i!==parts.length) throw Error('Extra content in expansion '+parts[i]);
    return tree;
  }
  function format(t) {
    return t.id+(t.args.length?'('+t.args.map(format).join(',')+')':'');
  }
  // A package supplies a common module name. Both front ends use this loader.
  function unpack(input) {
    if(Array.isArray(input)) return input;
    if(!input||!['suli-mod/1','senalu-mod/1'].includes(input.format)||!Array.isArray(input.entries)||
       typeof input.mod!=='string'||!moduleName.test(input.mod)||!input.entries.length)
      throw Error('Expected an array of entries or a suli-mod/1 package with mod and nonempty entries');
    if(Object.keys(input).some(k=>!['format','mod','entries'].includes(k))) throw Error('Unknown field in module package');
    return input.entries.map(row=>{
      if(!row||typeof row!=='object'||Array.isArray(row)) throw Error('An entry must be an object');
      if(row.mod!==undefined&&row.mod!==input.mod) throw Error('Entry '+row.word+' does not match the containing module');
      return {...row,mod:input.mod};
    });
  }
  function dictionary(entries=[],{mods=[],strict=false}={}) {
    const active=new Set(typeof mods==='string'?mods.split(','):mods);
    const available=new Set(['logic','math','speech']);
    const defs=new Map(), built=new Map(), stack=new Set();
    const fail=(word,error)=>{throw Error(word+' · '+error);};
    for(const raw of unpack(entries)) {
      if(!raw||typeof raw!=='object'||Array.isArray(raw)) throw Error('An entry must be an object');
      const {word,type,op='-',expand,formula,symbol,style,gloss}=raw;
      if(!syntax.isWord(word))
        throw Error('Invalid word form '+word);
      if(/^h([eiou])h\1$/i.test(word)) fail(word,'This reduplication is reserved for interjections');
      if(defs.has(word)) throw Error('Duplicate word '+word);
      if(gloss!==undefined && typeof gloss!=='string') fail(word,'Gloss must be text');
      if(raw.group!==undefined && typeof raw.group!=='string') fail(word,'Group must be text');
      if(!Object.keys(raw).every(k=>['word','type','op','gloss','group','mod','expand','formula','symbol','style','target','fold','chain','nuclear'].includes(k)))
        fail(word,'Unknown entry field');
      const special=Number(op!=='-')+Number(expand!==undefined)+Number(formula!==undefined)+Number(symbol!==undefined);
      if(special>1) fail(word,'Choose just one of op, expand, formula and symbol');
      if(style!==undefined&&symbol===undefined) fail(word,'style requires symbol');
      const normalized=typeof type==='string'?type.trim().replace(/\s*(?:→|->|>)\s*/g,'>'):type;
      const sig=type===undefined?null:signature(normalized);
      if(special&&!sig) fail(word,'Special definitions must declare a type');
      if(op!=='-'&&(typeof op!=='string'||!Object.hasOwn(rules,op))) fail(word,'Unknown operator code');
      const mod=raw.mod??(op!=='-'?(rules[op][2]||'logic'):undefined);
      if(special || mod!==undefined) {
        if(typeof mod!=='string'||!moduleName.test(mod)) fail(word,'Use a valid module name such as logic or math');
        available.add(mod);
      }
      const tree=formula!==undefined?parse(infix(formula)):expand===undefined?null:parse(expand);
      if(raw.nuclear!==undefined&&(raw.nuclear!==true||!tree||sig.slice(-2).join('>')!=='N>p'))
        fail(word,'nuclear requires true and a quantifier template ending in N>p');
      const entry={...raw,...(sig?{type:normalized}:{}),...(mod?{mod}:{}),...(expand!==undefined?{expand:format(tree)}:{})};
      defs.set(word,{sig,entry,tree,special,op,mod});
    }
    // Only registered ordinary stems participate. Never derive from a derived label.
    function derivation(word){
      const parts=typeof word==='string'&&/^(.+)n(hoti|hofu|hoki|hosu|homi|hobu|liyu)$/.exec(word);
      if(!parts)return;
      const [,stem,suffix]=parts,root=defs.get(stem);
      if(!root||root.special||!root.sig)return;
      if(suffix==='liyu'){
        if(defs.get('liyu')?.op!=='mark'||defs.get('hoti')?.op!=='var'||!same(root.sig,['e','p']))return;
      }else if(defs.get(suffix)?.op!=='var')return;
      return {stem,suffix};
    }
    for(const key of defs.keys())if(derivation(key))
      fail(key,'Conflicts with a derived discourse form');
    // Fold metadata belongs to a surface head, not its interpretation code.
    for (const [word,def] of defs) {
      const {entry:{fold,chain},sig,mod,special}=def;
      if(chain!==undefined && (!special||fold!==undefined||!['adjacent','pairwise'].includes(chain)||
          !same(sig,['e','e','p'])||def.entry.target!==undefined))
        fail(word,'chain requires a special R without a target, using adjacent or pairwise');
      if(fold===undefined)continue;
      const cfg=fold===true?{}:fold;
      if(!special||!sig||!cfg||typeof cfg!=='object'||Array.isArray(cfg)||
         Object.keys(cfg).some(k=>!['min','by'].includes(k)))fail(word,'Invalid fold configuration');
      if(cfg.by!==undefined){
        const step=defs.get(cfg.by);
        if(cfg.min!==undefined||!step?.special||!step.sig||mod!==step.mod||step.entry.fold?.by!==undefined)
          fail(word,'by requires a binary step in the same module');
        const T=step.sig[0];
        if(!same(step.sig,[T,T,...signature(T)])||!same(sig.slice(1),signature(T)))
          fail(word,'by requires A→T and T→T→T');
      }else if((cfg.min!==undefined&&![1,2].includes(cfg.min))||!same(sig,[sig[0],sig[0],...signature(sig[0])]))
        fail(word,'fold requires T→T→T with min 1 or 2');
    }
    for(const [word,{sig,entry}] of defs){
      if(entry.target===undefined)continue;
      if(!sig||!same(sig,['e','e','p']))fail(word,'A target annotation requires a binary relation R');
      const box=defs.get(entry.target);
      if(typeof entry.target!=='string'||!box?.sig||!same(box.sig,['Q','e']))
        fail(word,'The target must name a declared Q>e word');
    }
    for(const id of active) if(!available.has(id)) throw Error('Unknown module '+id);
    // Compatibility names backed by ordinary templates use exactly the
    // same compiler and dependency checks as user-defined lexical entries.
    function primitive(op,word) {
      const [type,fn]=rules[op], sig=signature(type);
      if(typeof fn==='string'||fn?.recipe) {
        const id='#'+op;
        if(!defs.has(id)) defs.set(id,{sig,entry:{mod:rules[op][2]||'logic'},tree:parse(fn.recipe||fn)});
        const out=build(id);
        return nuclear.has(op)?{...out,value:lift(sig,out.value)}:out;
      }
      let value=nuclear.has(op)?lift(sig,fn):fn;
      if(adapters.has(op)) value=embed(op,word,sig);
      if(op==='var') value=Object.assign(c=>meta.lookup(c,word)||
        (active.has('math')&&!active.has('logic')?{op:'name',value:word,sort:'e'}:{op:'ref',label:word}),{key:word});
      return {sig,value,cost:1,instances:['modify','expose'].includes(op)?[0]:[]};
    }
    function build(word) {
      if(built.has(word)) return built.get(word);
      const d=defs.get(word)||generatedDefinition(word);
      if(!d?.sig) fail(word,'Expansion references an unknown operator or untyped word');
      if(stack.has(word)) fail(word,'Cyclic definition '+[...stack,word].join(' → '));
      if(stack.size>=64) fail(word,'Definition dependency depth exceeds 64');
      stack.add(word);
      const {sig,op,tree,entry:{symbol,style='call',mod}}=d;
      let value,cost=1,instances=[];
      const check=(got,want,where)=>{
        if(!same(got,want)) fail(word,where+' requires type '+want.join('>')+', got '+got.join('>'));
      };
      if(tree) {
        function compile(t,locals=new Map()) {
          const special=speech.form(t,a=>compile(a,locals),error=>fail(word,error))||
            meta.form(t,a=>compile(a,locals),check,error=>fail(word,error));
          if(special) return special;
          if(['lambda','forall','exists'].includes(t.id)) {
            const [param,body]=t.args;
            if(t.args.length!==2||param.args.length||!/^[a-z][0-9]*$/.test(param.id)||Object.hasOwn(rules,param.id))
              fail(word,t.id+' needs a local variable name (e.g. x, y2) and an expression');
            const index=sig.length-1+locals.size;
            const inner=new Map(locals);
            if(inner.has(param.id)) fail(word,'Duplicate local variable '+param.id);
            inner.set(param.id,index);
            const fn=compile(body,inner);
            if(t.id==='lambda') {
              if(fn.sig.length!==1) fail(word,'A lambda body must return e, p or a');
              return {sig:['e',...fn.sig],run:xs=>v=>fn.run([...xs,v])};
            }
            check(fn.sig,['p'],t.id+' quantifier scope');
            return {sig:['p'],run:xs=>c=>{
              const x=c.fresh('e');
              return {op:t.id==='forall'?'all':'some',args:[x,fn.run([...xs,()=>x])(c)]};
            }};
          }
          if(locals.has(t.id)) {
            if(t.args.length) fail(word,'Local variable '+t.id+' is an entity and cannot serve as a function');
            return {sig:['e'],run:xs=>xs[locals.get(t.id)]};
          }
          let target;
          if(t.slot) {
            if(t.slot>=sig.length) fail(word,'Placeholder $'+t.slot+' out of range');
            target={sig:signature(sig[t.slot-1]),cost:1};
          } else if(t.id.startsWith('[')) {
            const sign=t.id.slice(1,-1);
            target={sig:['e','e','e'],cost:1,value:x=>y=>c=>({
              op:'custom',style:'infix',mod,symbol:sign,sort:'e',args:[x(c),y(c)]
            })};
          } else target=Object.hasOwn(rules,t.id)?primitive(t.id,word):build(t.id.replace(/^@/,''));
          for(const i of target.instances||[]) {
            const arg=t.args[i];
            if(arg?.slot&&!arg.args.length&&!instances.includes(arg.slot-1)) instances.push(arg.slot-1);
          }
          cost+=target.cost;
          if(cost>4096) fail(word,'Expansion too large');
          if(t.args.length>=target.sig.length) fail(word,t.id+' has too many arguments');
          const args=t.args.map(a=>compile(a,locals));
          args.forEach((a,i)=>check(a.sig,signature(target.sig[i]),t.id+' argument '+(i+1)+' arguments'));
          return {sig:target.sig.slice(args.length),run:xs=>apply(t.slot?xs[t.slot-1]:target.value,args.map(a=>a.run(xs)))};
        }
        const result=compile(tree);
        check(result.sig,[sig.at(-1)],'Expansion result');
        value=curry(sig.length-1,(...xs)=>{
          const resultValue=result.run(xs);
          // Repeated substitution may duplicate a deeply nested argument.
          const guarded=(c,k)=>{
            if(--c.budget.left<0) fail(word,'Expansion too large. Split the expression');
            return resultValue(c,k);
          };
          return Object.assign(guarded,resultValue);
        });
      } else if(symbol!==undefined) {
        if(typeof symbol!=='string'||!symbol.trim()||symbol.length>64||/[\u0000-\u001f]/.test(symbol))
          fail(word,'A symbol must contain 1 to 64 visible characters');
        if(!['constant','infix','call'].includes(style)||style==='constant'&&sig.length!==1||style==='infix'&&sig.length!==3)
          fail(word,'constant takes zero arguments, infix two, call any number');
        value=curry(sig.length-1,(...xs)=>c=>({op:'custom',word,mod,symbol,style,sort:sig.at(-1),
          args:xs.map((x,i)=>sig[i]==='p'?x(c):quote(x,sig[i],c))}));
      } else if(op!=='-') {
        const fn=primitive(op,word);
        check(sig,fn.sig,op);
        value=fn.value;
        instances=fn.instances;
      } else value=ordinary(word,sig);
      if(d.entry.nuclear)value=lift(sig,value);
      stack.delete(word);
      const result={sig,value,cost,instances};
      built.set(word,result);
      return result;
    }
    function record(word,d){
      const {sig,entry,special,mod,op}=d;
      const enabled=!!special&&(active.has(mod)||shared.has(op)&&mod==='logic'&&active.has('math'));
      const {value,instances}=sig?build(word):{value:null};
      const template=d.tree?format(d.tree):typeof rules[op]?.[1]==='string'?rules[op][1]:undefined;
      return {sig,entry,enabled,instances,template,
        value:!enabled&&special?ordinary(word,sig):value};
    }
    // Dictionary lookups and @word template references use the same definition.
    function generatedDefinition(word){
      const info=derivation(word);
      if(!info)return;
      const {stem,suffix}=info,mark=suffix==='liyu',key=stem+'nhoti';
      const type=mark?'Q':'e',sig=signature(type);
      const template=mark?'mark(@'+stem+',@'+key+',$1)':undefined;
      const gloss=mark?'introduce '+stem+' as '+key:
        stem+' label · '+suffix;
      const entry={word,type,op:mark?'-':'var',group:defs.get('hoti')?.entry.group,gloss,mod:'logic',...(mark?{expand:template}:{})};
      return {sig,entry,tree:mark?parse(template):null,op:entry.op,mod:'logic',special:true,derived:info};
    }
    // Generated forms do not inflate the word count or change exported entries.
    const generated=new Map();
    class Lexicon extends Map {
      has(word){return super.has(word)||!!derivation(word);}
      get(word){
        if(super.has(word))return super.get(word);
        if(generated.has(word))return generated.get(word);
        const d=generatedDefinition(word);
        if(!d)return;
        const result={...record(word,d),derived:d.derived};
        generated.set(word,result);
        return result;
      }
    }
    const dict=new Lexicon();
    for(const [word,d] of [...defs])dict.set(word,record(word,d));
    return Object.assign(dict,{strict,mods:[...active],available:[...available]});
  }
  return Object.assign(dictionary,{unpack});
});
