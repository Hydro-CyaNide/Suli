'use strict';
// 从分组树独立取数和构造数学记法，不依赖逻辑式的字符串格式。
const MathView=(()=>{
 const R=typeof module==='undefined'?Reader:require('./parse');
 const L=typeof module==='undefined'?Logic:require('./meaning');
 const library=typeof module==='undefined'?Patterns:require('./patterns');
 const topics=new Set(['数字与数制','算术与比较','集合与数域','函数与分析','线性代数与统计','量与单位']);
 const names={sqrt:'√',sin:'sin',cos:'cos',tan:'tan',ln:'ln',exp:'exp',log:'log',sum:'Σ',product:'Π',integral:'∫',limit:'lim',probability:'Pr',powerSet:'𝒫',gcd:'gcd',lcm:'lcm',mean:'mean',dot:'·',derivative:'D',transpose:'T',det:'det',sd:'σ'};
 const units={loseti:'s',pasebo:'min',setabo:'h',podabo:'日',kupobo:'周',bipobo:'月',pobibo:'年',bodu:'m',sidu:'kg',kuhudu:'°',bikudu:'rad'};
 const infix=new Set(['heta','palo','hegu','mepa','duguku','dugu','duludu','pugupa','tomedu','kihe','hefo','fosohe','hesoki','heme','sohepa','hefilu','keluhu','kume','kufehe']);
 const unary={sodu:x=>-x,sopa:x=>1/x,pafisa:Math.sqrt,dufe:Math.abs,loda:Math.floor,tada:Math.ceil,padu:x=>x/100,feku:Math.sin,guku:Math.cos,lukudu:Math.tan,husoku:Math.log,kutahu:Math.exp};
 const binary={heta:(x,y)=>x+y,palo:(x,y)=>x-y,hegu:(x,y)=>x*y,mepa:(x,y)=>x/y,duguku:Math.pow,dugu:(x,y)=>(x%Math.abs(y)+Math.abs(y))%Math.abs(y),solo:Math.min,kitamo:Math.max};
 // 四则运算先用分子、分母计算。超长输入仍能显示原式，避免指数导致无界展开。
 function ratio(n,d){
  if(!d)return;
  if(d<0){n=-n;d=-d}
  let a=n<0?-n:n,b=d;
  while(b){const r=a%b;a=b;b=r}
  n/=a;d/=a;
  if(String(n).length<=512&&String(d).length<=512)return [n,d]
 }
 function exact(s){
  if(typeof BigInt==='undefined'||s.length>512||s[0]==='#')return;
  if(s.includes('/'))return ratio(...s.split('/').map(x=>BigInt(x)));
  const [base,k]=s.split('e'),digits=(base.split('.')[1]||'').length;
  const power=Number(k||0)-digits;
  if(Math.abs(power)>512)return;
  const n=BigInt(base.replace('.','')),ten=BigInt('1'+'0'.repeat(Math.abs(power)));
  return power<0?ratio(n,ten):ratio(n*ten,BigInt(1))
 }
 function calculate(w,args){
  if(!args.length||!args.every(x=>x.fraction))return;
  let [n,d]=args[0].fraction;
  if(w==='sodu')return [-n,d];
  if(w==='sopa')return ratio(d,n);
  if(w==='padu')return ratio(n,d*BigInt(100));
  if(!['heta','palo','hegu','mepa'].includes(w))return;
  for(let i=1;i<args.length;i++){
   const [p,q]=args[i].fraction;
   const v=w==='hegu'?ratio(n*p,d*q):w==='mepa'?ratio(n*q,d*p):ratio(n*q+(w==='heta'?p:-p)*d,d*q);
   if(!v)return;
   [n,d]=v
  }
  return [n,d]
 }
 function analyze(raw){
  const lines=[];
  for(const row of raw){
   if(row.edge)continue;
   let math=false;
   function format(z){
    const {w,a}=z,entry=R.entry(w),code=(library[w]||[])[0];
    if(entry&&topics.has(entry.topic)&&(z===root||!/^d[0-9]$/.test(code)))math=true;
    const args=a.map(format),str=args.map(x=>x.text),[x,y,b]=str,nums=args.map(x=>x.value);
    if(z.numeral){
     const n=z.numeral,fraction=exact(n.source);
     let x;
     if(fraction)x=Number(fraction[0])/Number(fraction[1]);
     else if(typeof BigInt==='undefined'&&!n.rank){
      const [top,bottom]=n.source.split('/');
      x=Number(top)/Number(bottom||1)
     }
     const value=Number.isFinite(x)&&Math.abs(x)<=Number.MAX_SAFE_INTEGER?x:undefined;
     return {text:n.math,fraction,value}
    }
    if(!a.length){
     const text=L.constants[w]||(z.name?'tutiho('+z.literal+')':z.literal)||names[code]||w;
     return {text,value:/^\d+$/.test(text)?Number(text):undefined}
    }
    let text,value;
    if(z.ops){
     const tests=[];
     for(let i=1;i<str.length;i++)for(let j=w==='pume'?0:i-1;j<i;j++){
      if(tests.length>=2000)throw Error('比较链过长');
      tests.push(str[j]+' '+L.symbols[z.ops[i-1]||w]+' '+str[i])
     }
     text=tests.join(' ∧ ')
    }else if((w==='dulufi'||w==='tutidu')&&str.every(t=>/^\d+$/.test(t))){
     text=str.join(w==='dulufi'?'':'.');value=Number(text)
    }else if(infix.has(w)&&a.length>1)text='('+str.join(' '+L.symbols[w]+' ')+')';
    else if(units[w])text=x+' '+units[w];
    else if(w==='hohu')text='('+x+' ↦ '+y+')';
    else if(w==='hudomo')text=x+'('+y+')';
    else if(w==='figihe')text='{'+str.join(', ')+'}';
    else if(w==='filu')text='('+x+', '+y+')';
    else if(w==='dufe'||w==='hetidu')text='|'+x+'|';
    else if(w==='sodu')text='−'+x;
    else if(w==='sopa')text='(1 / '+x+')';
    else if(w==='figu')text=x+'!';
    else if(w==='padu')text=x+'%';
    else if(w==='data'||w==='dagu'||w==='sedadu')text=names[code]+'['+x+', '+y+'] '+(b||'□');
    else if(w==='tipa')text=x+'′('+y+')';
    else if(w==='hupa')text=x+'′';
    else if(w==='pafisa')text='√('+x+')';
    else if(w==='lusu'||w==='luke')text=(w==='lusu'?'π₁':'π₂')+x;
    else if(w==='dahe'||w==='pagu')text=x+' mod 2 = '+(w==='dahe'?'0':'1');
    else if(w==='gime'&&z.fold&&!z.fold.pairs&&z.t==='p')text=str.slice(0,-1).map(p=>p+'('+str[str.length-1]+')').join(' ∧ ');
    else if(w==='giluhe'&&b)text=x+'('+b+') ∧ '+y+'('+b+')';
    else if(w==='luhu'&&b&&L.symbols[a[0].w])text=b+' '+L.symbols[a[0].w]+' '+y;
    else if(w==='gikihe')text='{x | '+x+'(x)}';
    else if(w==='hegi')text=(y||'□')+' ∈ '+x;
    else if(w==='dagi'||w==='doti'){
     const variable=a[1]&&a[1].w==='holugi'?a[1].a[0].w:'x';
     const restriction=a[0].w==='hegi'?x.replace('□',variable):x+'('+variable+')';
     const body=a[1]&&a[1].w==='holugi'?y.slice(y.indexOf(' ↦ ')+3,-1):y?y+'('+variable+')':'□';
     text=(w==='dagi'?'∀':'∃')+restriction+'.('+body+')'
    }
    else if(w==='holugi')text='('+x+' ↦ '+y+')';
    else text=(names[code]||w)+'('+str.join(', ')+')';
    if(nums.every(Number.isFinite)){
     if(a.length===1&&unary[w])value=unary[w](nums[0]);
     if(a.length>1&&binary[w])value=nums.reduce((l,r)=>binary[w](l,r))
    }
    if(value!==undefined&&(!Number.isFinite(value)||Math.abs(value)>Number.MAX_SAFE_INTEGER))value=undefined;
    const fraction=(w==='tutidu'||w==='dulufi')&&/^[0-9]+(?:\.[0-9]+)?$/.test(text)?exact(text):calculate(w,args);
    return {text,value,fraction}
   }
   const root=L.compile(row,[]),out=format(root);
   if(math){
    let result=out.text;
    if(out.fraction&&root.a.length&&!['dulufi','tutidu'].includes(root.w)){
     const [n,d]=out.fraction;
     result+=' = '+n+(String(d)==='1'?'':'/'+d)
    }else if(out.value!==undefined&&root.a.length&&Number(out.text)!==out.value)
     result+=(Number.isSafeInteger(out.value)?' = ':' ≈ ')+out.value.toString();
    lines.push(result)
   }
  }
  return lines
 }
 return {analyze}
})();
if(typeof module!=='undefined')module.exports=MathView;
