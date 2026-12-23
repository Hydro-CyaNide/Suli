// Speech is data. Only finish() sees the sequence of top-level utterances.
(function(root,install) {
  if(typeof module==='object') module.exports=install;
  else root.SuliSpeech=install;
})(globalThis,function install(api){
  'use strict';
  const {rules,meta,node,call,instance,quote,name,typeName,project}=api;
  const op=(id,type,fn)=>{rules[id]=[type,fn,'speech'];};
  const read=(c,key)=>meta.read(c,':'+key);
  const participants=c=>[read(c,'actor'),read(c,'addressee')];
  function context(c,i,options) {
    const pair=options.participants?.[i];
    if(pair!==undefined&&(!Array.isArray(pair)||pair.length!==2||[...pair].some(x=>typeof x!=='string'||!x.trim())))
      throw Error('Participants must be two names for speaker and listener');
    const u=name('u'+(i+1),'e');
    const [actor,audience]=pair?pair.map(x=>({op:'participant',value:x,sort:'e'})):
      options.alternate?(i%2?['B','A']:['A','B']).map(x=>name(x,'e')):
      [project('Speaker',u),project('Addressee',u)];
    const origin=c.anchorTurns?project('Time',u):null;
    const frame=[[':actor',actor],[':addressee',audience]];
    if(origin) frame.push([':time',origin]);
    return {...meta.push(c,frame),actor,audience,origin};
  }
  op('hereI','e',c=>c.actor);
  const hereYou=c=>c.embedded?c.audience:read(c,'addressee');
  op('hereYou','e',hereYou);
  op('hereWe','e',c=>call('Inclusive',[c.actor,hereYou(c)],'e'));
  op('hereExclusive','e',c=>call('Exclusive',[c.actor,hereYou(c)],'e'));
  op('hereYouPlural','e',c=>call('YouPlural',[hereYou(c)],'e'));
  op('joint','e',c=>call('Inclusive',participants(c),'e'));
  op('reportAct','e>a>p',speaker=>action=>instance((c,r)=>{
    const who=speaker(c),to=project('Addressee',r);
    const local=meta.push({...c,embedded:true},[
      [':speechEvent',r],[':speaker',who],[':listener',to],[':time',project('Time',r)],
      [':actor',who],[':addressee',to],[':target',null]
    ]);
    return {...call('Perform',[r,action(local)],'p'),instance:true};
  }));
  op('topic','e>e',x=>c=>node('topic',x(c)));
  op('focus','e>e',x=>c=>node('focus',x(c)));
  op('aside','p>a>a',p=>a=>c=>node('aside',p(c),a(c)));
  op('contentOf','e>p',u=>c=>call('ContentOf',[u(c)],'p'));
  const definitions={
    askWhether:['p>a','act(ask,$1)'],askWhich:['N>a','act(ask,$1)'],
    askPair:['R>a','act(ask,$1)'],askChoice:['p>p>a','act(ask,$1,$2)'],
    request:['N>a','act(request,$1(get(addressee)))'],
    command:['N>a','act(command,$1(get(addressee)))'],
    promise:['N>a','act(promise,$1(get(actor)))'],
    propose:['N>a','act(propose,$1(joint))'],
    wish:['p>a','act(wish,$1)'],
    address:['e>a>a','with(addressee,$1,$2)'],
    respondTo:['e>a>a','with(target,$1,$2)'],
    turnNumber:['e>e','history($1)'],previousTurn:['e','history(last)'],
    previousQuestion:['e','history(question)'],previousAssertion:['e','history(assertion)'],
    answer:['e>a','reply(answer,$1)'],answerPair:['e>e>a','reply(answer,$1,$2)'],
    previousRequest:['e','history(request)'],state:['p>a','act(assert,$1)'],
    expressSurprise:['p>a','act(surprise,$1)']
  };
  for(const [id,[type,expr]] of Object.entries(definitions)) op(id,type,expr);
  for(const id of ['greet','farewell','thank','apologize','congratulate','welcomeReply','reassure',
    'surprise','realization','pain','disgust','amusement','hesitation','doubt','relief','admiration'])
    op(id,'a','act('+id+')');
  for(const id of ['affirm','deny','accept','decline','acknowledge','unknown','repeatRequest','firstChoice','secondChoice'])
    op(id,'a','reply('+id+')');
  for(const id of ['polite','formal','urgent','respectful','joking'])
    op(id,'a>a','manner('+id+',$1)');

  // Templates are checked at dictionary load. No lexical spelling occurs here.
  function form(t,compile,fail) {
    const {id,args}=t;
    if(!['act','reply','manner','history'].includes(id)) return;
    const [tag,...rest]=args;
    if(!tag) fail(id+' lacks an act name or target');
    const k=tag.id;
    if(id==='history') {
      if(rest.length) fail('history takes only one query');
      if(!tag.args.length&&['last','question','assertion','request'].includes(k))
        return {sig:['e'],run:()=>c=>({op:'history',query:k,local:!!c.embedded,args:[]})};
      const index=compile(tag);
      if(typeName(index.sig)!=='e') fail('history requires a turn number or query name');
      return {sig:['e'],run:xs=>c=>({op:'history',query:'index',local:!!c.embedded,args:[index.run(xs)(c)]})};
    }
    if(tag.args.length||!/^[a-z][a-zA-Z0-9_]*$/.test(k)) fail(id+' needs an act name starting with a lowercase letter');
    const fields=rest.map(compile),sorts=fields.map(f=>typeName(f.sig)),shape=sorts.join(',');
    if(id==='manner') {
      if(shape!=='a') fail('manner requires an a');
      return {sig:['a'],run:xs=>c=>({...node('manner',fields[0].run(xs)(c)),kind:k})};
    }
    if(sorts.some(s=>!['p','e','N','R'].includes(s))) fail('Act content must be p, e, N or R');
    const isReply=id==='reply';
    if(isReply) {
      if(['ask','assert','command','request','promise','propose','wish','opaque'].includes(k)) fail(k+' is an act. Use act');
      if(k==='answer'?!['e','e,e'].includes(shape):shape!=='') fail('reply(answer,…) takes one or two entities. Other replies take no content');
    } else {
      if(['affirm','deny','answer','firstChoice','secondChoice','accept','decline','unknown','acknowledge','repeatRequest','opaque'].includes(k)) fail(k+' cannot be an independent act name');
      if(k==='ask'&&!['p','p,p','N','R'].includes(shape)) fail('ask expects a proposition, two choices, a property N or a relation R');
      if(['assert','command','request','promise','propose','wish'].includes(k)&&shape!=='p') fail(k+' requires a proposition');
    }
    return {sig:['a'],run:xs=>{
      const values=fields.map(f=>f.run(xs));
      return c=>{
        const items=values.map((v,i)=>sorts[i]==='p'?v(c):quote(v,sorts[i],c));
        const target=isReply&&meta.lookup(c,':target');
        return {op:isReply?'reply':'act',kind:k,sort:'a',sorts,
          args:[...participants(c),...items,...(target?[target]:[])],...(target?{explicit:true}:{})};
      };
    }};
  }

  const capitalize=k=>k[0].toUpperCase()+k.slice(1);
  function render(n,a) {
    switch(n.op) {
      case 'participant':return JSON.stringify(n.value);
      case 'act':case 'reply': {
        const parts=n.explicit?a.slice(0,-1):a;
        const target=n.replyTo|| (n.explicit?a.at(-1):n.pending?'?':'');
        return capitalize(n.kind)+(target?'→'+target:'')+'('+parts.join(', ')+')';
      }
      case 'history':return (n.local?'LocalHistory':'History')+'('+(a[0]||n.query)+')';
      case 'manner':return capitalize(n.kind)+'('+a[0]+')';
      case 'aside':case 'focus':case 'topic':return capitalize(n.op)+'('+a.join(', ')+')';
      case 'dialogue':return (n.bindings.length?'⟦'+n.bindings.map(x=>x.value).join(', ')+'⟧ ':'')+a.map((x,i)=>'u'+(i+1)+' '+x).join('\n');
    }
  }
  function question(a) {
    if(a.op!=='act'||a.kind!=='ask') return;
    return a.sorts.length===2?'choice':({N:'wh',R:'pair',p:'polar'})[a.sorts[0]];
  }
  function compatible(k,row,n) {
    switch(k) {
      case 'affirm':case 'deny':return row.question==='polar'||row.kind==='assert';
      case 'accept':case 'decline':return ['request','command','propose'].includes(row.kind);
      case 'unknown':return !!row.question;
      case 'answer':return row.question===(n===2?'pair':'wh');
      case 'firstChoice':case 'secondChoice':return row.question==='choice';
      default:return true;
    }
  }
  // Substitute only the named lambda variables, never names in text or
  // the deictic environment of a later speaker. Variable IDs are globally fresh.
  function answer(f,terms) {
    const vars=new Map();
    for(const term of terms) {vars.set(f.args[0].value,term);f=f.args[1];}
    function walk(x) {
      if(x.op==='variable'&&vars.has(x.value)) return vars.get(x.value);
      return x.args?{...x,args:x.args.map(walk)}:x;
    }
    return walk(f.op==='content'?f.args[0]:f);
  }
  function finish(tree) {
    const turns=[],diagnostics=[];
    // Information structure stays in the utterance, outside truth conditions.
    function plain(x) {
      if(x.op==='focus'||x.op==='topic') return plain(x.args[0]);
      return x.args?{...x,args:x.args.map(plain)}:x;
    }
    function latest(test) {for(let i=turns.length-1;i>=0;i--) if(test(turns[i])) return turns[i];}
    function lookup(h) {
      if(h.query==='index') {
        const n=h.args[0];
        return n?.op==='numeral'&&!n.radix&&/^[1-9]\d*$/.test(n.value)?turns[Number(n.value)-1]:undefined;
      }
      return latest(x=>h.query==='last'||(h.query==='question'?x.question:x.kind===(h.query==='assertion'?'assert':h.query)));
    }
    function resolveHistory(x) {
      if(x.op==='history'&&!x.local) {
        const row=lookup(x);
        if(row) return name(row.id,'e');
        diagnostics.push('u'+(turns.length+1)+' cannot find the specified earlier turn');
      }
      return x.args?{...x,args:x.args.map(resolveHistory)}:x;
    }
    const args=tree.args.map((unit,i)=>{
      const output=resolveHistory(unit);
      let act=output;
      while(act.op==='aside'||act.op==='manner') act=act.args.at(-1);
      const id='u'+(i+1);
      if(!['act','reply'].includes(act.op)) {
        turns.push({id,kind:'opaque',pending:true});
        return output;
      }
      const [speaker,addressee,...parts]=act.args;
      const content=parts.slice(0,act.sorts.length);
      const row={id,kind:act.kind,speaker,addressee,content};
      const q=question(act);
      if(q) row.question=q;
      if(act.op==='reply') {
        const k=act.kind,passive=['acknowledge','repeatRequest'].includes(k);
        const matches=r=>r.kind!=='opaque'&&compatible(k,r,content.length);
        // In a labelled conversation, never silently answer one's own
        // question or another listener's request. Unlabelled roles are open.
        const different=(a,b)=>a&&b&&a.op===b.op&&['participant','name'].includes(a.op)&&a.value!==b.value;
        const addressed=r=>!different(speaker,r.addressee)&&!different(addressee,r.speaker);
        const ref=act.explicit&&parts.at(-1);
        const target=ref?turns.find(r=>ref.op==='name'&&r.id===ref.value&&matches(r)):
          latest(r=>(passive||!r.answeredBy)&&matches(r)&&addressed(r));
        if(!target) {
          if(k!=='acknowledge'||ref) {
            act.pending=row.pending=true;
            diagnostics.push(id+' '+k+' has no matching prior turn. Response pending');
          }
        } else {
          row.replyTo=act.replyTo=target.id;
          if(['affirm','deny','answer','firstChoice','secondChoice','accept','decline','unknown'].includes(k))
            target.answeredBy=id;
          const [p]=target.content||[];
          if(k==='affirm') row.commitment=p;
          if(k==='deny') row.commitment=node('not',p);
          if(k==='answer') row.commitment=answer(p,content);
          if(k==='firstChoice'||k==='secondChoice') row.commitment=target.content[k==='firstChoice'?0:1];
          if(k==='accept') row.undertaking=p;
        }
      } else if(row.kind==='assert') row.commitment=content[0];
      else if(row.kind==='promise') row.undertaking=content[0];
      if(row.commitment) row.commitment=plain(row.commitment);
      if(row.undertaking) row.undertaking=plain(row.undertaking);
      turns.push(row);
      return output;
    });
    return {tree:{...tree,args},turns,diagnostics};
  }
  return {context,form,finish,render};
});
