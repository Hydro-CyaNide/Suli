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
  group('p',{truth:'⊤',falsehood:'⊥'},'constant');
  group('p>p>p',{xor:'⊕',nand:'↑',nor:'↓',counter:'□→'},'infix');
  const origin=api.tam({...api,op,group});
  op('unless','p>p>p','if(not($2),$1)');
  op('universe','N','eq($1,$1)');
  op('restrictRel','N>R>Q>N','and($1($4),$3($2($4)))');
  op('unionProp','N>N>N','or($1($3),$2($3))');
  op('diffProp','N>N>N','and($1($3),not($2($3)))');
  op('relAnd','R>R>R','and($1($3,$4),$2($3,$4))');
  op('relOr','R>R>R','or($1($3,$4),$2($3,$4))');
  op('relThen','R>R>R','exists(z,and($1($3,z),$2(z,$4)))');
  op('self','R>N','$1($2,$2)');
  op('mark','N>e>Q',restrict=>label=>{
    if(!label.key) throw Error('A named pronoun is required to introduce a referent');
    function introduce(body) {
      const result=c=>{
        if(meta.lookup(c,label.key)) throw Error('Reference label '+label.key+' conflicts with a lexical binding');
        const x=c.fresh('e'), v=fixed(x);
        const intro={...node('intro',x,restrict(v)(c)),label:label.key};
        return node('and',intro,body(v)(c));
      };
      result.mapBody=f=>introduce(x=>f(body(x)));
      return result;
    }
    return introduce;
  });
  op('weakAll','N>Q',restrict=>{
    function weak(body) {
      const p=c=>{
        const x=c.fresh('e'),v=fixed(x);
        return node('weakEvery',x,restrict(v)(c),body(v)(c));
      };
      p.mapBody=f=>weak(x=>f(body(x)));
      return p;
    }
    return weak;
  });
  // Extensional set abstraction at the current evaluation point.
  function set(f,c) {
    const x=c.fresh('e');
    return node('set',x,f(fixed(x))(c));
  }
  mod='math';
  op('setOf','N>e',a=>c=>set(a,c));
  op('members','e>N',s=>x=>c=>term('member',x(c),s(c)));
  op('sizeOf','N>e',a=>c=>term('card',set(a,c)));
  mod='logic';
  for (const [code,cmp] of Object.entries({exact:'eq',atLeast:'ge',atMost:'le',more:'gt',fewer:'lt'})) {
    op(code,'N>e>Q',restrict=>amount=>{
      function count(body) {
        const p=c=>{
          const members=set(x=>ctx=>node('and',restrict(x)(ctx),body(x)(ctx)),c);
          const size=term('card',members);
          return cmp==='eq'?node('eq',size,amount(c)):term(cmp,size,amount(c));
        };
        p.mapBody=f=>count(x=>f(body(x)));
        return p;
      }
      return count;
    });
  }
  op('most','N>Q',a=>{
    function majority(b) {
      const p=c=>{
        const count=f=>term('card',set(f,c));
        return term('gt',count(x=>ctx=>node('and',a(x)(ctx),b(x)(ctx))),
          count(x=>ctx=>node('and',a(x)(ctx),node('not',b(x)(ctx)))));
      };
      p.mapBody=f=>majority(x=>f(b(x)));
      return p;
    }
    return majority;
  });

  mod='math';
  // Digits compose as strings. This preserves all significant zeroes and
  // avoids floating-point roundoff. There is no arithmetic evaluation.
  for(let i=0;i<=9;i++) op('d'+i,'e','spell(base10,"'+i+'")');
  op('concat','e>e>e','spell(base10,$1,$2)');
  op('decimal','e>e>e','spell(base10,$1,".",$2)');
  group('e',{pi:'π',euler:'ℯ',imag:'ⅈ',infinity:'∞',empty:'∅',naturals:'ℕ',integers:'ℤ',
    rationals:'ℚ',reals:'ℝ',complex:'ℂ'},'constant');
  for(const [code,digits] of Object.entries({ten:'10',hundred:'100',thousand:'1000',million:'1000000'}))
    op(code,'e','spell(base10,"'+digits+'")');
  group('e>e>e',{add:'+',sub:'−',mul:'×',div:'/',pow:'^',mod:'mod',ratio:':',
    union:'∪',intersection:'∩',difference:'∖',cartesian:'×ₛ',dot:'·',matrixMul:'×ₘ'},'infix');
  group('e>e>p',{neq:'≠',lt:'<',gt:'>',le:'≤',ge:'≥',approx:'≈',divides:'∣',
    member:'∈',subset:'⊆',proper:'⊊',parallel:'∥',perpendicular:'⊥'},'infix');
  group('e>e',{neg:'−',recip:'recip',sqrt:'√',abs:'abs',factorial:'fact',floor:'floor',ceil:'ceil',
    percent:'pct',sin:'sin',cos:'cos',tan:'tan',exp:'exp',ln:'ln',card:'card',powerSet:'𝒫',
    singleton:'singleton',first:'fst',second:'snd',ordinal:'ord',norm:'norm',det:'det',transpose:'transpose',
    mean:'mean',median:'median',variance:'var',sd:'sd',secondUnit:'seconds',minuteUnit:'minutes',
    hourUnit:'hours',dayUnit:'days',weekUnit:'weeks',monthUnit:'months',yearUnit:'years',
    meterUnit:'meters',kilogramUnit:'kilograms',degreeUnit:'degrees',radianUnit:'radians'});
  group('e>e>e',{root:'root',log:'log',min:'min',max:'max',gcd:'gcd',lcm:'lcm',choose:'choose',
    pair:'pair',closedInterval:'closed',openInterval:'open',distance:'dist',index:'index',range:'range',frequency:'freq'});
  group('p>e>e>e',{ite:'if'});
  group('N',{even:'even',odd:'odd',prime:'prime',finite:'finite'});
  group('p>e',{probability:'Pr'});
  group('p>p>e',{conditionalProb:'PrGiven'});
  op('derivative','U>U',f=>x=>c=>term('diffAt',quote(f,'U',c),x(c)));
  group('U>e>e',{limit:'lim',diffAt:'D_at'});
  group('e>e>U>e',{sum:'Σ',product:'Π',integral:'∫'});
  op('abstract','e>e>U','with($1,$3,$2)');
  op('apply','U>e>e','$1($2)');
  op('compose','U>U>U','$1($2($3))');
  return {origin,format(code,args){
    if (!formats.has(code)) throw Error('Unknown notation '+code);
    return formats.get(code)(args);
  }};
});
