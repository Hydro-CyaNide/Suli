'use strict';
// 先按数字串分解，保留小数位的零和任意长度的整数。仅数学插件可选地求近似值。
const Numerals=(()=>{
 const beats='ge ti pa mu fo do he ku sa bi'.split(' ');
 const fixed=new Map([['10','taki'],['100','tapaku'],['1000','tamuku'],['1000000','taheku']]);
 beats.forEach((b,i)=>fixed.set(String(i),'du'+b));
 const names=new Map([...fixed].map(([n,w])=>[w,n]));
 const markers={fi:'#',so:'-',tu:'.',me:'/',ta:'e'};
 const component={dun:'数词头',fi:'第',so:'负',tu:'小数点',me:'分数线',ta:'乘十的幂'};
 beats.forEach((b,i)=>component[b]=String(i));
 const spell=n=>Array.from(n,c=>beats[+c]).join('');
 const starts=w=>/^(?:dun|[0-9第#−+-])/.test(w);
 function read(input){
  if(!input)return;
  const source=input.toLowerCase();
  if(!starts(source)&&!names.has(source))return;
  const fail=msg=>{throw Error(msg)};
  const spoken=source.startsWith('dun');
  let s=names.get(source)||source.replace(/−/g,'-').replace(/^第/,'#').replace('e+','e');
  if(source==='dun')fail('dun 只作复合数词头，如 12 读 duntipa');
  if(spoken){
   if(!/^dun(?:[a-z]{2})+$/.test(source))fail('dun 后请逐拍写出数字，如 duntipa 表示 12');
   s=source.slice(3).match(/../g).map(b=>{
    const i=beats.indexOf(b);
    if(i>=0)return i;
    if(markers[b])return markers[b];
    fail('数词中不能使用 '+b+' 这一拍')
   }).join('')
  }
  if(/^#0+$/.test(s))fail('序数从 1 开始');
  if(/\/0+$/.test(s))fail('分母不能为零');
  if(/^-?0\d/.test(s))fail('整数部分不写前导零。编号可用「…」保留原文');
  if(s.endsWith('%'))fail('百分数请在数值之后另写 padu，如 25 padu');
  const ordinal=/^#([1-9]\d*)$/.exec(s);
  const m=/^(-?)(0|[1-9]\d*)(?:\/([1-9]\d*)|(?:\.(\d+))?(?:e(-?)(0|[1-9]\d*))?)$/.exec(s);
  if(!ordinal&&!m)fail('数词格式有误。可写 12、第12、−3.05、3/4 或 2e8');
  let word,display,kind,formula,math,rank;
  if(ordinal){
   rank=ordinal[1];word='dunfi'+spell(rank);display='第'+rank;
   formula='fidu('+rank+')';math=display;kind='序数'
  }else{
   const [,sign,a,b,f,neg,k]=m;
   const body=a+(f?'.'+f:'');
   word='dun'+(sign?'so':'')+spell(a)+(b?'me'+spell(b):f?'tu'+spell(f):'')+
    (k?'ta'+(neg?'so':'')+spell(k):'');
   if(!spoken&&fixed.has(s))word=fixed.get(s);
   if(spoken&&s.length===1)fail('单个数字请写 '+fixed.get(s));
   kind=k?'科学记数':b?'分数':f?'小数':sign?'负整数':'非负整数';
   formula=b?'('+a+' ÷ '+b+')':k?'('+body+' × (10 ^ '+(neg?'sodu('+k+')':k)+'))':body;
   if(sign)formula='sodu('+formula+')';
   display=s.replace(/-/g,'−');
   math=k?'('+(sign?'−':'')+body+' × 10^'+(neg?'(−'+k+')':k)+')':b?'('+(sign?'−':'')+a+' ÷ '+b+')':display
  }
  const countable=kind==='非负整数';
  const parts=word.startsWith('dun')?word.slice(3).match(/../g):word.match(/../g);
  if(word.startsWith('dun'))parts.unshift('dun');
  return {word,parts,stress:'ˈ'+parts.join('·'),source:s,display,kind,formula,math,rank,countable}
 }
 function lookup(w){
  try{return read(w)}catch(err){return undefined}
 }
 function entry(num){
  return {word:num.word,type:'e',topic:'数字与数制',meaning:num.kind+' '+num.display,
   hint:num.parts.map(x=>component[x]).join(' · '),special:true,numeral:num,
   roles:num.countable?'可作精确计数中心':'只作数值或次序项'}
 }
 return {beats,fixed,names,component,starts,read,lookup,entry}
})();
if(typeof module!=='undefined')module.exports=Numerals;
