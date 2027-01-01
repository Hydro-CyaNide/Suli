'use strict';
// 每个节点保留自己的剩余签名。短式 N、R、Q、U 只在填槽时展开。
const Logic=(()=>{
const R=typeof module==='undefined'?Reader:require('./parse'),fail=R.error;
const set=s=>new Set(s.split(' '));
const fold=set('gidaso ludahe ludaso dafe sofe heta hegu hesoki heme figihe'),cmp=set('meti dulo duta tame lome pume');
const compare={meti:'=',dulo:'<',duta:'>',tame:'≥',lome:'≤',pume:'≠'};
const constants={dafese:'⊤',dasepu:'⊥',gehe:'∅',gesaduhe:'ℕ',daduhe:'ℤ',dupahe:'ℚ',kuduhe:'ℝ',dugehe:'ℂ',bidu:'π',hufo:'ℯ',geduti:'ⅈ',pulita:'∞'};
R.numbers.names.forEach((n,w)=>constants[w]=n);
const symbols={...compare,heta:'+',palo:'−',hegu:'×',mepa:'÷',duguku:'^',dugu:'mod',duludu:':',pugupa:'∣',tomedu:'≈',kihe:'∈',hefo:'⊆',fosohe:'⊊',hesoki:'∪',heme:'∩',sohepa:'∖',hefilu:'×',keluhu:'∘',kume:'∥',kufehe:'⊥',mefe:'↔',soko:'□→',tiso:'⊻',hepu:'↑',sopu:'↓',sofe:'∨'};
function latest(items,predicate){
 for(let i=items.length-1;i>=0;i--)if(predicate(items[i]))return items[i]
}
const expand=t=>({N:'e>p',R:'e>e>p',Q:'N>p',U:'e>e'})[t]||t;
function slots(t){const a=t.split('>');return [...a.slice(0,-1),...expand(a[a.length-1]).split('>')]}
const short=t=>({'e>p':'N','e>e>p':'R','N>p':'Q','e>e':'U'})[t]||t;
const node=(w,t,a=[],more={})=>({w,t:short(t),a,...more});
function atom(w){
 const e=R.entry(w);
 const tag=R.labels.includes(e.primitive||w)||!!e.end;
 if(e.primitive&&!tag)w=e.primitive;
 if(e.end==='kiho')return node('kiho','Q',[atom(e.stem),atom(e.stem+'nhoti')]);
 const numeral=e.numeral||R.numbers.lookup(w);
 return node(w,e.type,[],{numeral,definition:e.definition,tag,target:R.targets.has(w)?1:-1,plain:!e.special})
}
// 两种修饰共用严格的分组规则。关系的值留在本对中，不能在外层统一提升。
const modifierWords=R.modifiers;
const folding=w=>w==='gime'||w==='pime'||w==='pigi';
const quality=w=>w==='me'||w==='ta';
function foldSignature(w){
 if(w==='do')return 'N + (e / N / Q) → N';
 if(quality(w))return 'N + N … → N　或　p + N … → p';
 if(w==='pime')return 'p + (K V) … → p';
 if(w==='pigi')return 'p + N … → p';
 return w==='gime'?'N + N … → N　或　N + (R V) … → N':''
}
function foldHelp(w){
 if(w==='do')return '先写被领属物的性质，再写所有者。所有者为性质时，在这段描述内补存在量词。';
 if(quality(w))return '左项为性质时限制同一对象，为谓述时修饰同一实例。'+(w==='ta'?'右边每项都加上「很」。':'右边可连续写多个性质。');
 if(w==='pime')return 'K 可填任意性质 N，自动用 pilu 转成角色。也可直接填关系 R。V 可填实体、性质或量词。';
 if(w==='pigi')return '各项都直接描述同一次动作。要说谁充当什么，请另接 ni pime。';
 return 'V 可填实体、性质或量词。第一项决定整组的读法，切换时另起一组。'
}
function foldLabel(w){
 if(w==='do')return '领属';
 if(quality(w))return w==='me'?'对象或实例':'高程度';
 return w==='pime'?'角色配对':w==='pigi'?'实例性质':w==='gime'?'双模式':''
}
// 角色位只看类型。将 N 提升成 R，保留性质表达式本身，不查询一张角色词表。
function asRole(x){
 return x.t==='N'?node('pilu','R',[x]):x
}
function compileFold(w,head,raw,log){
 const baseType=w==='gime'?'N':'p',first=head.a.length?0:1;
 const arg=(v,t)=>v.ready||compile(v,log,t);
 const base=head.a[0]||arg(raw.args[0],baseType);
 if(base.t!==baseType)fail(w+' 左项需要 '+baseType+'，实际为 '+base.t,raw.at);
 const rest=raw.args.slice(first),name=raw.head.w||w;
 if(w==='gime'&&rest[0].kind==='a')fail('首个修饰项需要明确的 N 或 R，无法从借词推断',rest[0].at);
 const initial=arg(rest[0],'N'),pairs=w==='pime'||w==='gime'&&initial.t==='R';
 const args=[base],items=[],lifted=[];
 for(let i=0;i<rest.length;i+=pairs?2:1){
  const part=rest[i],x=i?arg(part,w==='gime'&&pairs?'R':'N'):initial;
  if(w==='pime'){
   if(x.t!=='R'&&x.t!=='N')fail(name+' 第 '+(i/2+1)+' 对先写角色性质 N 或关系 R，再写值',part.at);
   lifted.push(x.t==='N');
   if(x.t==='N')log.push(name+' 将 '+R.tree(part)+' 按 pilu 提升为角色关系 N → R');
   args.push(asRole(x))
  }else{
   if(w==='pigi'&&x.t!=='N')fail(name+' 只接实例性质 N，添加角色和值请用 pime',part.at);
   if(!i&&!pairs&&x.t!=='N')fail(name+' 先写性质 N 或关系 R，关系在值之前',part.at);
   if(x.t!==initial.t)fail(name+' 不能混排性质和关系，换模式请另起一组 ni '+name,part.at);
   args.push(x)
  }
  const item=[R.tree(part)];
  if(pairs){
   const next=rest[i+1];
   if(!next)fail(name+' 第 '+(i/2+1)+' 对缺少值，请补 e、N 或 Q'+(w==='pime'?'。只修饰实例本身请用 pigi':''),part.at);
   let v=arg(next,'e');
   if(!['e','N','Q'].includes(v.t))fail(name+' 第 '+(i/2+1)+' 对需要值 e、N 或 Q，实际为 '+v.t,next.at);
   if(v.t==='N'){
    v=node('doti','Q',[v.w==='话题'?v.a[0]:v]);
    log.push(name+' 第 '+(i/2+1)+' 对的性质值在本对内补 doti')
   }
   if(v.t==='Q'&&x.target===1){
    v=node('dula','e',[v]);log.push(name+' 的目标量词留在描述内')
   }
   args.push(v);item.push(R.tree(next))
  }
  items.push(item)
 }
 log.push(name+'　'+(w==='gime'?'共用对象 x':'共用实例 r')+'　'+items.map(item=>item.join(' → ')).join('　·　')+'　结果 '+baseType);
 return node(w,baseType,args,{fold:{name,pairs,items,lifted},at:raw.head.at||raw.at})
}
// 仅在中心和左项已确定后选签名。先填左项得到的函数也可继续作中心。
const degree=x=>node('taduta','N',[x],{plain:true});
function compileShort(h,raw,log){
 const w=h.w,name=raw.head.w||w,at=raw.head.at;
 const base=h.a[0]||compile(raw.args[0],log,'N');
 const rest=raw.args.slice(h.a.length?0:1);
 if(w==='do'){
  if(base.t!=='N')fail(name+' 左项需要被领属物的性质 N',raw.at);
  if(!rest.length)return node(w,'R',[base]);
  if(rest.length!==1)fail(name+' 只接一个所有者，多词描述请先分组',rest[1].at);
  const rel={head:{w:'luhu',at},args:[{w:'dogi',at}],at};
  const z=compileFold('gime',node('gime','N>N',[base]),{...raw,head:{w:name,at},args:[rel,rest[0]]},log);
  z.fold.op=w;
  return z
 }
 if(base.t!=='N'&&base.t!=='p')fail(name+' 左项需要性质 N 或可取实例的谓述 p，实际为 '+base.t,raw.at);
 if(!rest.length)return node(w,base.t==='p'?'Q':'N>N',[base]);
 const args=[base],items=[];
 for(const part of rest){
  const x=compile(part,log,'N');
  if(x.t!=='N')fail(name+' 右边只接性质 N，实际为 '+x.t+'。成对添加关系和值请用 gime 或 pime',part.at);
  args.push(w==='ta'?degree(x):x);
  items.push([R.tree(part)])
 }
 const target=base.t==='N'?'gime':'pigi';
 log.push(name+'　'+(base.t==='N'?'共用对象 x':'共用实例 r')+'　'+(w==='ta'?'逐项用 taduta 加强　':'')+items.join(' · ')+'　结果 '+base.t);
 return node(target,base.t,args,{at,fold:{name,op:w,pairs:false,items,lifted:[]}})
}
function compile(raw,log,want='p'){
 if(raw.hole)return node(raw.w,'e',[],{tag:true,noRef:raw.reference});
 if(raw.gap)log.push('no 在本组共用局部变量 '+raw.gap.w+'，按 holugi 抽象为性质');
 if(raw.w){
  if(raw.kind==='a')return node('借['+JSON.stringify(raw.v)+']',want,[],{loan:true,plain:true});
  if(raw.kind)return node(raw.kind==='e'?'文本':'tutiho','e',[],{literal:JSON.stringify(raw.v),name:raw.kind==='o'});
  const value=atom(raw.w);
  if(value.definition)log.push(raw.w+' 展开为 '+R.entry(raw.w).script);
  return value
 }
 const H=raw.head,A=raw.args;
 const h=compile(H,log,Array(A.length).fill('e').concat(want).join('>')),w=h.w;
 let sig=slots(h.t),inputs=A.slice(),result,extra={},n=inputs.length;
 const bare=h.a.length===0;
 if(w==='do'||quality(w))return compileShort(h,raw,log);
 if(folding(w)&&!h.fold&&h.a.length<2&&n+h.a.length>=2)return compileFold(w,h,raw,log);
 if(bare&&h.numeral){
  if(!h.numeral.countable)fail('只有非负整数字面量能直接作计数中心，请改用 0、12 或 taki 等',H.at);
  log.push(h.numeral.display+' 作计数中心，补 medu');
  if(n>2)fail('数词作中心时接性质和可选的主述性质',raw.at);
  sig=['N','N','p'];extra.number=h;
 }else if(bare&&w==='heho'){
  if(n===1){
   const rel=compile(A[0],log,'R');
   if(rel.t!=='R')fail('在 heho 前填入一个二元关系',raw.at);
   return node('共用','e>e>e>p',[rel])
  }
  if(n%2===0)fail('共享主项后须写成对的关系与宾语',raw.at);
  sig=['e',...Array.from({length:n-1},(_,i)=>i%2?'e':'R'),'p'];
 }else if(w==='共用'){
  if(n<3)fail('重复关系需要至少两个宾语',raw.at);
  return compile({head:{w:'heho'},args:[A[0],...[].concat(...A.slice(1).map(x=>[{ready:h.a[0]},x]))]},log,want)
 }else if(bare&&cmp.has(w)&&n>=2){
  const ops=[w],op=x=>x.w&&!x.kind&&!x.hole?(R.entry(x.w).primitive||x.w):x.w;
  if(A.some((x,i)=>i>=2&&cmp.has(op(x)))){
   if(n%2||w==='pume')fail('混合比较须逐段写比较词',raw.at);
   inputs=A.slice(0,2);
   for(let i=2;i<n;i+=2){
    if(!cmp.has(op(A[i]))||op(A[i])==='pume')fail('不能在比较链中插入此项',A[i].at);
    ops.push(op(A[i]));inputs.push(A[i+1]);
   }
   n=inputs.length
  }
  sig=Array(n).fill('e').concat('p');extra.ops=ops
 }else if(bare&&fold.has(w)&&(n>=2||w==='figihe')){
  sig=Array(n).fill(sig[0]).concat(w==='figihe'?'e':h.t.split('>').pop())
 }
 const args=inputs.map((v,i)=>v.ready||compile(v,log,sig[i]||'e'));
 if(h.t==='p>p'&&n===1&&args[0].t==='N'&&!h.loan){
  log.push('将 '+w+' 逐个作用到性质上，仍得 N');return node('逐个','N',[h,args[0]])
 }
 if(sig.length<=n)fail(w+' 缺少可接收的参数位，收到 '+n+' 项',raw.at);
 result=short(sig.slice(n).join('>'));
 if(extra.number&&n===1)result='Q';
 if(w==='luhu'&&bare)extra.target=args[0].target>=0?1-args[0].target:-1;
 else extra.target=h.target>=n?h.target-n:-1;
 for(let i=0;i<n;i++){
  const t=sig[i],x=args[i];
  if(w==='lataho'&&x.t==='N'&&n===1)return node('话题','N',[x]);
  if(t==='e'&&result==='p'&&(x.t==='N'||x.t==='Q')){
   const focus=x.w==='话题',z=focus?x.a[0]:x;
   let q=z.t==='N'?node('doti','Q',[z]):z;
   if(focus)q.focus=true;
   if(h.target===i||w==='heho'&&i>0&&args[i-1].target===1){
    q=node('dula','e',[q]);log.push(w+' 的目标保留为描述，不引入实际对象')
   }else log.push(w+' 第 '+(i+1)+' 项'+(z.t==='N'?'补 doti 后':'')+'提升量词');
   args[i]=q;
  }else if(short(t)!==x.t)fail(w+' 第 '+(i+1)+' 项需要 '+t+'，实际为 '+x.t,inputs[i].at);
 }
 if(w==='gifi'&&h.a.length<=1&&h.a.length+n>=2){
  const j=1-h.a.length;
  if(args[j].w==='fidu'&&args[j].a.length===1)args[j]=args[j].a[0];
  const x=args[j];
  if(x.numeral&&x.numeral.rank)args[j]=atom(R.numbers.read(x.numeral.rank).word);
  else if(x.numeral&&(!x.numeral.countable||x.numeral.source==='0'))fail('gifi 的名次须为从 1 开始的正整数',inputs[j].at);
  if(x.t!=='e')fail('gifi 的名次需要数值',inputs[j].at)
 }
 if(['kiho','holugi','hohu'].includes(w)){
  const binding=[...h.a,...args][w==='kiho'?1:0];
  if(binding&&(!binding.tag||binding.noRef))fail(w+' 的绑定位需要标签',raw.at)
 }
 const z=extra.number?node('medu',result,[args[0],extra.number,...args.slice(1)]):{...h,...extra,t:result,a:h.a.concat(args)};
 log.push(w+'　'+args.map(x=>x.t).join(' · ')+' → '+result);
 return z
}
const people=set('wi yu heyu wiyu wihe');
const temporal={suse:'∃<',kese:'∃>',dasuse:'∀<',dakese:'∀>',tosuse:'∃近<',tokese:'∃近>',pesuse:'∃远<',pekese:'∃远>',supose:'∃昨天',topose:'∃今天',kepose:'∃明天',sefoti:'∃∈',sefoda:'∀∈',hosupo:'∃前日',hotopo:'∃当日',hokepo:'∃次日'};
const quant=set('dagi gida tapa doti puti titi dahedo medu loli tali tadu lodu kiho lohe tahe dutihe taheso tidegi');
const count={medu:'=',loli:'≥',tali:'≤',tadu:'>',lodu:'<'};
const report=set('lahu lale bafela bapila kowila koyula lapi');
function analyze(text,{fragment=false,alternate=false,compact=false}={}){
 const raw=R.parse(text),log=[],alerts=[],steps=[],turns=[];
 let serial=0,budget=24000;
 const fresh=(s='x')=>s+(++serial);
 const lit=(v,t='e')=>node('',t,[],{value:v});
 const local=c=>({...c,env:new Map(c.env),vars:[]});
 const close=(c,s,q='∃')=>c.vars.length?q+c.vars.join(',')+'.('+s+')':s;
 const isolated=(c,f)=>{const d=local(c);return close(d,f(d))};
 const join=(a,op='∧')=>'('+a.join(' '+op+' ')+')';
 const call=(w,a)=>a.length?w+'('+a.join(', ')+')':w;
 const timeOf=c=>typeof c.time==='function'?c.time():c.time;
 function label(c,k){if(!c.env.has(k))fail('标签 '+k+' 未绑定或已离开作用域');return c.env.get(k)}
 function mark(c,k,x){if(c.env.has(k))fail('标签 '+k+' 已经可及，请换一个标签');c.vars.push(x);c.env.set(k,x)}
 function apply(z,c,...tail){return render({...z,a:z.a.concat(tail),t:slots(z.t).slice(tail.length).join('>')},c)}
 function lambda(z,c){
  const vars=slots(z.t).slice(0,-1).map(t=>lit(fresh(t==='e'?'x':'P'),t));
  return 'λ'+vars.map(x=>x.value).join(',')+'.'+isolated(c,d=>apply(z,d,...vars))
 }
 function quantify(q,c,body){
  const w=q.w,[p,b]=q.a;
  // 只填左项的实例修饰词是 Q。把后文性质直接施于该实例，保留主句量词的作用域。
  if(w==='pigi'||quality(w))return apply(q,c,node('','N',[],{continuation:body}));
  const x=lit(fresh()),v=x.value;
  if(q.value)return call(q.value,['λ'+v+'.'+isolated(c,d=>body(x,d))]);
  if(w==='doti'&&!q.keep&&q.pass){
   const restrict=isolated(c,d=>apply(p,d,x));c.vars.push(v);return join([restrict,body(x,c)])
  }
  if(w==='kiho'||q.keep){
   if(!q.keep&&!(b&&b.w))return '引入('+render(p,c)+', '+(b&&b.value||'标签')+', λ'+v+'.'+body(x,local(c))+')';
   const key=q.keep||b.w,restrict=isolated(c,d=>apply(p,d,x));
   mark(c,key,v);return join([restrict,body(x,c)])
  }
  if(w==='tidegi')return '∃'+v+'.'+isolated(c,d=>body(x,d));
  if(!quant.has(w))return call(w,[...q.a.map(a=>render(a,c)),'λ'+v+'.'+isolated(c,d=>body(x,d))]);
  const d=local(c),left=apply(p,d,x);
  if(w==='taheso'||w==='dutihe'){
   const u=fresh('y'),G=v+' ⊆ {'+u+' | '+close(d,left).replace(new RegExp('\\b'+v+'\\b','g'),u)+'}';
   return '∃'+v+'.'+join([G,'|'+v+'| '+(w==='dutihe'?'= '+render(b,c):'≥ 2'),isolated(c,f=>body(x,f))])
  }
  const right=isolated(d,f=>body(x,f));
  if(w==='dagi')return '∀'+v+'.'+close(d,join([left,right],'→'),'∀');
  if(w==='dahedo')return '∀'+v+'.'+join([close(d,left),close(d,join([left,right]))],'→');
  const both=close(d,join([left,right]));
  if(w==='doti'||w==='puti'||w==='titi')return ({doti:'∃',puti:'¬∃',titi:'∃!'})[w]+v+'.'+both;
  const card='|{'+v+' | '+both+'}|';
  if(count[w])return card+' '+count[w]+' '+render(b,c);
  if(w==='tahe')return 'tate('+card+')';
  if(w==='lohe')return join([card+' > 0','lote('+card+')']);
  if(w==='tapa')return card+' > |{'+v+' | '+close(d,join([left,'¬('+right+')']))+'}|';
  return 'gida('+v+' | '+close(d,left)+' ; '+right+')'
 }
 // 在核心谓述的量词之内只创建一次 r。由内到外施加修饰，piho 则传入确定的 r。
 function conditions(z,c,subject){
  const result=[],pairs=z.fold?z.fold.pairs:z.w==='pime';
  const end=z.w==='gime'?z.a.length-1:z.a.length;
  for(let i=1;i<end;i+=pairs?2:1){
   const prop=z.w==='pime'?asRole(z.a[i]):z.a[i];
   if(z.w==='dasefo'||z.w==='libose'){
    result.push(call(z.w,[subject.value,isolated(c,d=>render(prop,d))]))
   }else result.push(pairs?apply(prop,c,subject,z.a[i+1]):apply(prop,c,subject))
  }
  return result
 }
 function render(z,c,r,mods=[]){
  if(--budget<0)fail('展开过长，请把推导分成几个小组');
  const {w,a,t}=z,[A,B,C,D,E]=a;
  // 仍分配原来的编号。只有单个原子独占的局部实例才能折入 °。
  function instance(body,symbol){
   const event=r||fresh('r');
   let shared=!!r||mods.length>0;
   const use=()=>{shared=true;return event};
   const result=body(use);
   if(compact&&symbol&&!shared)return symbol+'°('+result.join(', ')+')';
   const parts=[symbol?call(symbol,[event,...result]):result];
   for(const mod of mods)for(const condition of conditions(mod,c,lit(event)))parts.push(condition);
   return (r?'':'∃'+event+'.')+(parts.length===1?parts[0]:join(parts))
  }
  if(z.continuation)return z.continuation(A,c);
  if(z.value!==undefined){
   if(t==='p'&&(r||mods.length))return instance(()=>a.map(x=>render(x,c)),z.value);
   return call(z.value,a.map(x=>render(x,c)))
  }
  if(z.literal!==undefined)return z.name?'tutiho('+z.literal+')':z.literal;
  if(z.tag)return label(c,w);
  if(w==='suho'){if(!c.prev)fail('上句缺少唯一可接续对象，请用明确标签');return c.prev.key?label(c,c.prev.key):c.prev.v}
  if(t==='Q'&&(w==='pigi'||quality(w)))return lambda(z,c);
  if(t==='Q')return 'λP.'+isolated(c,d=>quantify(z,d,x=>'P('+x.value+')'));
  if(!['p','a','e'].includes(t))return lambda(z,c);
  if(w==='kiho'&&!(B&&B.w))return call('kiho',a.map(x=>render(x,c)));
  const sub=x=>isolated(c,d=>render(x,d)),val=()=>a.map(sub);
  // 通过 lambda 或量词续接补齐的参数也沿用同一组定义。
  if(w==='do')return render(node('gime',t,[A,node('luhu','R',[atom('dogi')]),B,C],{fold:{pairs:true}}),c,r,mods);
  if(quality(w))return render(node(A.t==='N'?'gime':'pigi',t,[A,w==='ta'?degree(B):B,...a.slice(2)]),c,r,mods);
  if(t==='p'&&modifierWords.has(w))return render(A,c,r,[z,...mods]);
  if(t==='p'&&(r||mods.length)&&!z.plain&&!report.has(w)&&!['luhu','holugi','tebegi','ludupi'].includes(w))
   fail(w+' 没有可提取的单一实例。先修饰具体谓述，再加否定或连接词',mods.length?mods[0].at:undefined);
  // 只提升实体槽。先定外层辖域，再展开调序、抽象或关系操作。
  if(t==='p'&&w!=='heho'&&!quant.has(w)){
   const i=a.findIndex((x,k)=>x.t==='Q'&&!(w==='giluli'&&k===2)&&!(w==='gime'&&k<a.length-1));
   if(i>=0)return quantify(a[i],c,(x,d)=>render({...z,a:a.map((v,k)=>k===i?x:v)},d,r,mods))
  }
  if(w==='pilu'){
   // 简单的原始性质用名称简写。组合性质在独立作用域内展开，保留绑定环境。
   const concept=A.plain&&!A.definition&&!A.a.length?A.w:sub(A);
   return call('角色',[sub(B),'⟨'+concept+'⟩',sub(C)])
  }
  if(w==='gime'){
   const subject=a[a.length-1];
   return join([apply(A,c,subject),...conditions(z,c,subject)])
  }
  // 先提升外层量词，再把已绑定的项代入经类型检查的个人词义。
  if(z.definition){
   const fill=x=>{
    if(x.slot!==undefined)return a[x.slot];
    if(x.some)return node('doti','Q',[atom(x.some)]);
    if(x.bare)return atom(x.word);
    const base=atom(x.word),args=x.children.map(fill);
    return {...base,a:args,t:slots(base.t).pop(),ops:cmp.has(x.word)?[x.word]:undefined}
   };
   return render(fill(z.definition),c,r,mods)
  }
  if(w==='holugi'||w==='hohu'){
   const d=local(c),x=C||lit(fresh());
   d.env.set(A.w,render(x,c));return close(d,render(B,d,r,mods))
  }
  if(w==='逐个')return apply(A,c,{...B,t:'p',a:[...B.a,C]});
  if(w==='话题')return apply(A,c,B);
  if(w==='luhu')return render({...A,t:'p',a:[...A.a,C,B]},c,r,mods);
  if(w==='共用'){
   return join(a.slice(2).map(y=>apply(A,c,B,y)))
  }
  if(w==='heho'){
   function per(x,d){
    const results=[];
    for(let k=1;k<a.length;k+=2)results.push(apply(a[k],d,x,a[k+1]));
    return join(results)
   }
   return A.t==='Q'?quantify(A,c,per):per(A,c)
  }
  if(w==='giluli')return join([apply(A,c,D),quantify(C,c,(x,d)=>apply(B,d,D,x))]);
  if(w==='gifi'){
   const member=apply(A,c,D),rank=sub(B),y=lit(fresh('y'));
   const before=isolated(c,d=>join([apply(A,d,y),apply(C,d,y,D)]));
   return join([member,'|{'+y.value+' | '+before+'}| = ('+rank+' − 1)'])
  }
  if(w==='gisa')return join([apply(A,c,C),'¬'+quantify(node('doti','Q',[A]),local(c),(x,d)=>apply(B,d,x,C))]);
  if(w==='daluko')return quantify(node('dagi','Q',[node('giluhe','N',[B,{...A,a:A.a.concat(D),t:'N'}])]),c,(x,d)=>apply(C,d,D,x));
  if(w==='gimo')return join([apply(A,c,C),call('gimodu',val())]);
  if(w==='heda')return quantify(node('dagi','Q',[node('hegi','N',[B])]),c,(x,d)=>apply(A,d,x));
  if(w==='dula')return call(w,[sub(A)]);
  if(quant.has(w))return quantify({...z,t:'Q',a:a.slice(0,-1)},c,(x,d)=>apply(a[a.length-1],d,x));

  if(w==='damaye')return sub(A)+' = '+sub(A);
  if(w==='tiho'){const x=lit(fresh());return 'ι'+x.value+'.'+isolated(c,d=>apply(A,d,x))}
  if(w==='dafe')return join(a.map(x=>render(x,c)));
  if(w==='suke'){
   const d=local(c),p=render(A,d);return close(d,join([p,isolated(d,e=>render(B,e))],'→'),'∀')
  }
  if(w==='pufe')return '¬('+sub(A)+')';
  if(w==='pukeko')return join(['¬('+sub(B)+')',sub(A)],'→');
  if(['gidaso','giluhe','giluso','gipuke','ludahe','ludaso','heluhe'].includes(w)){
   const n=['ludahe','ludaso','heluhe'].includes(w)?2:1,or=['gidaso','giluso','ludaso'].includes(w);
   return join(a.slice(0,-n).map((p,i)=>or||w==='gipuke'&&i?' '+(or?'':'¬')+isolated(c,d=>apply(p,d,...a.slice(-n))):apply(p,c,...a.slice(-n))),or?'∨':'∧')
  }
  if(w==='gipu')return '¬'+isolated(c,d=>apply(A,d,B));
  if(w==='luwi')return apply(A,c,B,B);
  if(w==='lufolu'){const x=lit(fresh());return '∃'+x.value+'.'+isolated(c,d=>join([apply(A,d,C,x),apply(B,d,x,D)]))}
  if(w==='helidu'||w==='ludupi'){
   function side(same,p,q,n,flip){
    const x=lit(fresh()),y=lit(fresh());
    const rel=render({...C,t:'p',a:C.a.concat(flip?[y,x]:[x,y])},c,same);
    return '|{'+x.value+' | '+join([apply(p,c,x),'∃'+y.value+'.'+join([apply(q,c,y),rel])])+'}| = '+sub(n)
   }
   const countBoth=same=>join([side(same,A,D,B,false),side(same,D,A,E,true)]);
   return w==='ludupi'?instance(use=>countBoth(use())):countBoth(null)
  }
  if(w==='piho')return render(A,c,sub(B));
  if(w==='tebegi')return render(node('pime','p',[node('tebe','p',[A],{plain:true}),atom('pifogi'),B]),c,r,mods);
  if(report.has(w))return instance(use=>{
   const participants=a.slice(0,-1).map(sub);
   // 只在转述内容真正取用发话实例、默认听者或参照时间时保留 r。
   const talk={who:participants[0],get to(){return participants[1]||'lapiyu('+use()+')'},get e(){return use()}};
   const ctx={...local(c),talk:[...c.talk,talk],time:()=>'lapise('+use()+')'};
   return [...participants,close(ctx,render(a[a.length-1],ctx))]
  },w);
  const speech=c.talk[c.talk.length-1];
  if(['howi','hoyu','hose','hositi','hosapi','hotabo','hosupo','hotopo','hokepo'].includes(w)&&!speech)fail(w+' 要在转述内容中使用');
  if(w==='hotabo')return render(A,{...c,talk:c.talk.slice(0,-1)});
  if(speech){
   if(w==='howi')return speech.who;if(w==='hoyu')return speech.to;
   if(w==='hose')return 'lapise('+speech.e+')';if(w==='hositi')return 'lawasa('+speech.e+')';if(w==='hosapi')return speech.e
  }
  if(w==='lase')return 'S';if(w==='tose')return timeOf(c);
  if(['tiseso','latoso','suduse','keduse'].includes(w)){
   const time=w==='latoso'?'S':w==='tiseso'?sub(A):timeOf(c)+(w==='suduse'?'−':'+')+sub(A);
   return '@['+time+']('+render(a[a.length-1],{...c,time})+')'
  }
  if(temporal[w]){
   const op=temporal[w],x=fresh('t'),source=op.endsWith('∈')?sub(A):w.startsWith('ho')?'lapise('+speech.e+')':timeOf(c);
   const d={...(op[0]==='∀'?local(c):c),time:x};
   const inside=render(a[a.length-1],d);
   return op[0]+x+op.slice(1)+source+'.@['+x+']('+(op[0]==='∀'?close(d,inside):inside)+')'
  }
  if(['fupi','koti','kosafu','kosako'].includes(w))return (w==='koti'||w==='kosako'?'□':'◇')+(B?'['+sub(A)+']':'')+'('+sub(B||A)+')';
  if(z.ops){
   const parts=val(),tests=[];
   for(let i=1;i<a.length;i++)for(let j=w==='pume'?0:i-1;j<i;j++){
    if(tests.length>2000)fail('比较链过长');
    tests.push(parts[j]+' '+compare[z.ops[i-1]||w]+' '+parts[i])
   }
   return tests.length===1?tests[0]:join(tests)
  }
  if(z.numeral)return z.numeral.formula;
  if(constants[w])return constants[w];
  if(symbols[w])return join(val(),symbols[w]);
  if(w==='figihe')return '{'+val().join(', ')+'}';
  if(w==='gikihe'||w==='gidadu'){const x=lit(fresh()),s='{'+x.value+' | '+isolated(c,d=>apply(A,d,x))+'}';return w==='gikihe'?s:'|'+s+'|'}
  if(w==='hegi')return sub(B)+' ∈ '+sub(A);
  if(w==='hetidu')return '|'+sub(A)+'|';
  if(w==='dulufi'||w==='tutidu'){const d=val();if(d.every(x=>/^\d+$/.test(x)))return d.join(w==='dulufi'?'':'.')}
  if(w==='lataho'||w==='siti')return sub(A);
  if(people.has(w)&&alternate&&turns.length%2&&['wi','yu'].includes(w))return w==='wi'?'yu':'wi';
  if(['sutila','subala','sufela','subapi'].includes(w)){
   const turn=latest(turns,x=>w==='sutila'||x.mode===({subala:'问',sufela:'述',subapi:'请'})[w]);
   if(!turn)fail(w+' 没有可取的话轮');return '话轮'+turn.i
  }
  if(t==='p'&&z.plain)return instance(val,w);
  if(r&&t==='p')fail(w+' 没有可提取的单一实例');
  return call(w,val())
 }
function select(z,c){
  while(z.t==='p'&&(modifierWords.has(z.w)||z.a.length===1&&z.a[0].t==='p'))z=z.a[0];
  if(!z.plain||z.t!=='p')return;
  const a=z.a.filter(x=>!people.has(x.w)),b=a.filter(x=>x.focus||x.w==='lataho');
  if(b.length!==1&&a.length!==1)return;
  let x=b[0]||a[0];if(!x)return;
  if(x.w==='lataho')x=x.a[0];
  if(x.w==='doti'){for(const y of a)if(y.w==='doti')y.pass=true;x.keep='·'+fresh('s');return {key:x.keep}}
  if(x.w==='kiho')return {key:x.a[1].w};
  if(x.tag)return {key:x.w};
  if(x.w==='suho')return c.prev;
  if(x.name||x.w==='tutiho')return {v:render(x,c)}
 }
 const callsPrevious=z=>z.w==='suho'||z.a.some(callsPrevious);
 const root={env:new Map(),time:'T',talk:[],vars:[],lines:[]};
 const frames=[root];
 const next=raw.map((v,i)=>v.edge?null:compile(v,log));
 for(let i=0;i<raw.length;i++){
  const item=raw[i],c=frames[frames.length-1],z=next[i];
  if(item.edge){
   c.prev=null;
   if(item.edge==='nane'){frames.push({...local(c),lines:[]});continue}
   frames.pop();frames[frames.length-1].lines.push(close(c,join(c.lines)));frames[frames.length-1].prev=null;continue
  }
  if(!['p','a'].includes(z.t)&&(!fragment||raw.length>1))fail('当前得到 '+z.t+'，整句需要 p 或 a。可改用片段模式');
  const prev=next[i+1]&&callsPrevious(next[i+1])?select(z,c):null;
  const act=z.t==='a',base=act?local(c):c;
  const result=render(z,base);
  const f=act?close(base,result):result;
  c.lines.push(f);c.prev=prev;
  let main=z;
  while(main.t==='a'&&main.a.length&&['hala','gola','koha','talaha','mahala','tiyu','bila'].includes(main.w))main=main.a[main.a.length-1];
  const mode=['bafe','bagi','bahelu','baso'].includes(main.w)?'问':['bayu','koyu','hema'].includes(main.w)?'请':!act||main.w==='fela'?'述':'行为';
  const answer={fefe:'bafe',fepu:'bafe',hofe:'bagi',feso:'bahelu',sosu:'baso',soke:'baso',kife:'请',puko:'请'}[main.w];
  const turn={i:turns.length+1,mode,w:main.w};
  if(answer){
   let to=latest(turns,x=>x.mode!=='行为');
   if(z.w==='bila'&&z.a[0].w==='filaho')to=turns[Number(render(z.a[0].a[0],c))-1];
   if(to&&(to.w===answer||to.mode===answer||answer==='bafe'&&to.mode==='述'))turn.reply=to.i;
   else alerts.push('第 '+turn.i+' 轮缺少匹配的前文，回应暂不落实')
  }
  const folds=[];
  function collect(term){
   for(const child of term.a)collect(child);
   if(term.fold)folds.push({...term.fold,word:term.w})
  }
  collect(z);
  turns.push(turn);steps.push({tree:R.tree(item),type:z.t,formula:f,head:z.w,reply:turn.reply,folds})
 }
 const dialogue=steps.some(x=>x.type==='a');
 const labels={};
 for(const [key,value] of root.env)if(!key.startsWith('·'))labels[key]=value;
 return {steps,turns,log,alerts,formula:close(root,root.lines.length===1?root.lines[0]:join(root.lines,dialogue?'；':'∧')),labels}
}
return {analyze,slots,compile,symbols,constants,foldSignature,foldLabel,foldHelp};
})();
if(typeof module!=='undefined')module.exports=Logic;
