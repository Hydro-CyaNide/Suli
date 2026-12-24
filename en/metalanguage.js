// Local context, discourse boundaries and literal transcription. No access
// to host objects from lexical definitions. Frames are immutable per use.
(function(root,make){
  if(typeof module==='object') module.exports=make();
  else root.SuliMeta=make();
})(globalThis,function(){
  'use strict';
  const find=(c,k)=>c.frames.find(f=>f.has(k));
  const lookup=(c,k)=>find(c,k)?.get(k);
  const push=(c,pairs)=>({...c,frames:[new Map(pairs),...c.frames]});
  const speech=new Set([':speaker',':listener',':speechEvent']);
  function missing(k) {
    throw Error(speech.has(k)?'No report context. Use inside reported content '+k.slice(1):
      'Unbound context item '+k.replace(/^:/,''));
  }
  function read(c,k) {
    // A report of an act shares its listener with the act's addressee.
    // A report of a proposition has an independent listener.
    if(k===':listener'&&find(c,k)?.has(':addressee')) return lookup(c,':addressee');
    return lookup(c,k)??missing(k);
  }
  function outside(c,k) {
    const f=find(c,k);
    if(!f) missing(k);
    if(!c.frames.some(g=>g!==f&&g.has(k)))
      throw Error('No outer '+(speech.has(k)?'report':' context '+k.replace(/^:/,'')));
    return {...c,frames:c.frames.filter(g=>g!==f)};
  }
  // Preserve access to a single witness. A new external modifier must
  // not accidentally inherit the environment of the modified expression.
  function under(body,change,maps=[]) {
    const v=c=>{
      const local=change(c);
      if(!maps.length) return body(local);
      // Quantifiers keep their witnesses in the nuclear scope. Evaluate
      // only the original predication locally, and its new modifiers in c.
      return body.mapBody(p=>{
        const original=under(p,()=>local);
        return under(maps.reduce((q,f)=>f(q),original),()=>c);
      })(local);
    };
    if(body.mapBody) v.mapBody=f=>under(body,change,[...maps,f]);
    if(body.describe) v.describe=(c,r)=>body.describe(change(c),r);
    if(body.asInstance) v.asInstance=under(body.asInstance,change);
    return v;
  }
  function spell(mode,parts) {
    const text=mode==='text', radix=Number(mode.slice(4));
    const value=parts.map(n=>{
      if(typeof n==='string') return n;
      if(n.op==='text'&&text) return n.value;
      if(n.op==='numeral'&&(text||(!n.value.includes('.')&&
        ((n.radix||10)===radix||(!n.radix&&n.value.length===1))))) return n.value;
      throw Error(text?'Text spelling accepts only text literals or digit strings':'Expected integer strings in the same base or single decimal digits');
    }).join('');
    if(value.length>8192) throw Error('Transcription too long');
    if(text) return {op:'text',sort:'e',value};
    if(!/^[0-9A-Z]+(?:\.[0-9A-Z]+)?$/.test(value)||
      [...value].some(ch=>ch!=='.'&&parseInt(ch,36)>=radix))
      throw Error('Invalid base-'+radix+' digit string');
    return radix===10?{op:'numeral',value}:{op:'numeral',value,radix};
  }
  // All forms return the same {sig,run} interface as ordinary application.
  function form(t,compile,check,fail) {
    const {id,args}=t;
    const typed=(a,sort)=>{
      const f=compile(a);
      check(f.sig,[sort],id);
      return f.run;
    };
    const atom=a=>{
      if(a.args.length||!/^[a-z][a-zA-Z0-9_]*$/.test(a.id)) fail(id+' requires a name');
      return a.id;
    };
    const key=a=>{
      if(!a.slot) {
        const name=':'+atom(a);
        return ()=>name;
      }
      const label=typed(a,'e');
      return xs=>{
        const v=label(xs);
        if(!v.key) fail('A dynamic context key must be a bound pronoun');
        return v.key;
      };
    };
    if(id==='scope') {
      if(args.length!==1) fail('scope requires a proposition');
      const p=typed(args[0],'p');
      return {sig:['p'],run:xs=>{
        const body=p(xs);
        return c=>({op:'scope',args:[body(c)]});
      }};
    }
    if(id==='get') {
      if(args.length!==1) fail('get requires a name');
      const k=key(args[0]);
      return {sig:['e'],run:xs=>{const name=k(xs);return c=>read(c,name);}};
    }
    if(id==='with'||id==='outer') {
      const set=id==='with';
      if(set?args.length<3||args.length%2!==1:args.length!==2)
        fail(id+(set?' requires name-value pairs followed by a scope':' requires a name and a scope'));
      const body=compile(args.at(-1));
      if(body.sig.length!==1) fail(id+' scope must return e, p or a');
      if(!set) {
        const name=key(args[0]);
        return {sig:body.sig,run:xs=>{
          const k=name(xs);
          return under(body.run(xs),c=>outside(c,k));
        }};
      }
      const names=new Set(),pairs=[];
      for(let i=0;i<args.length-1;i+=2) {
        if(names.has(args[i].id)) fail('Duplicate name in this scope '+args[i].id);
        names.add(args[i].id);
        pairs.push([key(args[i]),typed(args[i+1],'e')]);
      }
      return {sig:body.sig,run:xs=>{
        const entries=pairs.map(([k,v])=>[k(xs),v(xs)]);
        if(new Set(entries.map(([k])=>k)).size!==entries.length) fail('Duplicate name in this scope');
        return under(body.run(xs),c=>push(c,entries.map(([k,v])=>[k,v(c)])));
      }};
    }
    if(id==='spell') {
      if(args.length<2) fail('spell needs a mode and at least one fragment');
      const mode=atom(args[0]);
      if(!/^(?:text|base(?:[2-9]|[12]\d|3[0-6]))$/.test(mode)) fail('Use text or base2 through base36');
      const parts=args.slice(1).map(a=>{
        if(!a.id.startsWith('"')) return typed(a,'e');
        if(a.args.length) fail('A literal cannot be a function');
        const literal=JSON.parse(a.id);
        return ()=>()=>literal;
      });
      if(args.slice(1).every(a=>a.id.startsWith('"'))) {
        const n=spell(mode,parts.map(p=>p()()));
        return {sig:['e'],run:()=>()=>n};
      }
      return {sig:['e'],run:xs=>{
        const values=parts.map(p=>p(xs));
        return c=>spell(mode,values.map(f=>f(c)));
      }};
    }
  }
  return {form,lookup,read,push,under};
});
