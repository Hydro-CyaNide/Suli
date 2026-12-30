'use strict';
const Reader=(()=>{
const numbers=typeof module==='undefined'?Numerals:require('./numbers');
const spelling=typeof module==='undefined'?Spelling:require('./spell');
const lex=typeof module==='undefined'?Words:require('./words').Words;
function error(m,i){throw Error((i===undefined?'':'第 '+(i+1)+' 位　')+m)}
const stop=c=>!c||/[\s.!。！]/u.test(c);
const labels='hoti hopa homu hofo hodo hohe'.split(' ');
const targets=new Set('bapo bado maba tebegi hite besuhi baluhi'.split(' '));
const modifiers=new Set(['pime','pigi','dasefo','libose']);
const localMarks=new Set(['nai','neu']);
function entry(word){
 if(lex.has(word))return lex.get(word);
 if(word&&numbers.starts(word)){
  const num=numbers.lookup(word);
  if(num)return lex.get(num.word)||numbers.entry(num);
  return
 }
 // 只剥掉末尾的派生后缀。词干自己可以带有多个 -n-。
 const match=/^(.+)n(hoti|hopa|homu|hofo|hodo|hohe|kiho)$/.exec(word);
 if(!match)return;
 const [,stem,end]=match,base=lex.get(stem);
 if(!base||base.special)return;
 if(labels.includes(end))return {word,stem,end,type:'e',meaning:'派生标签 · '+base.meaning};
 if(end==='kiho'&&['N','e>p'].includes(base.type))return {word,stem,end,type:'Q',meaning:'引入 · '+base.meaning};
}
function units(word){return word.split('-n-').join('').match(/../g)||[]}
function stress(word){
 const x=entry(word),stem=x&&x.stem||word;
 const segments=stem.split('-n-').map(part=>units(part).join('.'));
 return 'ˈ'+segments.join('n.ˌ')+(x&&x.end?'n.'+units(x.end).join('.'):'')
}
function adapted(s){
 let i=0,k=0;
 while(i<s.length){
  const j=i;
  while(i<s.length){
   if(s[i]==='-'){
    if(!['t-s','s-h'].includes(s.slice(i-1,i+2)))return false;
    i++;
   }else if(s.slice(i,i+2)==='ch')i+=2;
   else if(/[ptkmnslbdgfhzrvj]/.test(s[i]))i++;
   else break;
  }
  if(['w','y'].includes(s[i])){
   if(['wu','yi'].includes(s.slice(i,i+2)))return false;
   i++;
  }
  if(k&&i===j||i>=s.length||!/[aeiou]/.test(s[i]))return false;
  const v=s[i++];if((s[i]==='i'||s[i]==='u')&&s[i]!==v)i++;
  k++;
 }
 return k>0;
}
function scan(s,stream){
 const out=[];let items=[],i=0;
 // 本土词内部没有相邻元音。先隔离引文、音译，再识别唯一可能的连接处。
 function native(raw,at){
  const w=raw.toLowerCase();
  if(numbers.starts(w)){
   let num;
   try{num=numbers.read(w)}catch(err){error(err.message,at)}
   return {w:num.word,raw,at,numeral:num}
  }
  if(!entry(w))error('未登记的词形「'+raw+'」，请检查词界或 -n- 后缀',at);
  return {w,at}
 }
 const flush=row=>{
  if(!row.length)return;
  out.push(row);
  if(stream)for(const t of row)stream.push(t)
 };
 const finish=()=>{flush(items);items=[]};
 while(i<s.length){
  const at=i,ch=s[i];
  if(ch==='.'&&/[0-9]/.test(s[i+1])&&(!i||/\s/.test(s[i-1])))error('小数点前要写整数部分，如 0.5',at);
  if(/[.!。！\r\n]/.test(ch)){finish();i++;continue}
  if(/\s/u.test(ch)){i++;continue}
  // 方括号内的点、大小写、前导零都是字符，优先于分句和数词。
  if(ch==='['||(/[aeo]/i.test(ch)&&s[i+1]==='[')){
   const end=s.indexOf(']',i);
   if(end<0)error('字母串缺少 ]',at);
   i=end+1;
   if(!stop(s[i]))error('字母串后请分词',i);
   const w=s.slice(at,i);
   let v;
   try{v=spelling.parse(w)}catch(e){error(e.message,at)}
   items.push({w,kind:v.kind,v:v.text,at,spelling:v});continue
  }
  // 接受完整拼读转写。裸字母名只在拼读器中解码，保留旧音译词的解释。
  if((ch==='n'||ch==='N')&&/^(?:nu[ao][ \t]+)?nau(?=[\s.!。！]|$)/i.test(s.slice(i))){
   let closed=false;
   while(i<s.length&&!/[\r\n.!。！]/.test(s[i])){
    const start=i;
    while(!stop(s[i]))i++;
    if(s.slice(start,i).toLowerCase()==='noi'){closed=true;break}
    while(/[ \t]/.test(s[i]))i++;
    if(i===start)error('拼读单元之间请用空格',i)
   }
   if(!closed)error('完整拼读缺少 noi',at);
   const w=s.slice(at,i);
   let v;
   try{v=spelling.parse(spelling.decode(w))}catch(e){error(e.message,at)}
   items.push({w,kind:v.kind,v:v.text,at,spelling:v});continue
  }
  const short=!items.length&&/^(ha|a|ya|wa)[!！。.]/i.exec(s.slice(i,i+3));
  if(short){items.push({w:({ha:'haha',a:'soha',ya:'hakehi',wa:'hatafe'})[short[1].toLowerCase()],short:short[1],at});i+=short[0].length;finish();continue}
  if(ch==='「'||s.slice(i,i+2).toLowerCase()==='nu'){
   let kind='e',v='';
   if(ch!=='「'){
    kind=(s[i+2]||'').toLowerCase();if(!['a','o','e'].includes(kind))error('用 nua、nuo 或 nue 引入原样串',i);
    i+=3;while(/[ \t]/.test(s[i]))i++;
   }
   if(s[i]==='「'){
    i++;let level=1;
    while(i<s.length&&level){
     const c=s[i++];
     if(c==='\\'&&['\\','「','」'].includes(s[i])){v+=s[i++];continue}
     if(c==='「')level++;if(c==='」')level--;
     if(level)v+=c;
    }
    if(level)error('引号尚未闭合',at)
   }else{
    const d=s.slice(i,i+2).toLowerCase();
    if(!lex.has(d)||d.length!==2||!/\s/.test(s[i+2]))error('口引需用单拍词作界标',i);
    const start=i+3;i=start;
    while(i<s.length&&!(s.slice(i,i+2).toLowerCase()===d&&/\s/.test(s[i-1])&&stop(s[i+2])))i++;
    if(i===s.length)error('缺少结束界标 '+d,at);
    v=s.slice(start,Math.max(start,i-1));i+=2;
   }
   if(!stop(s[i]))error('引文后请分词',i);
   if(!v&&kind!=='e')error('名称或借词不能为空',at);
   items.push({kind,v,w:s.slice(at,i),at});continue;
  }
  // 小数点两侧须紧邻数字。引文和音译的扫描路径不受影响。
  while(!stop(s[i])||s[i]==='.'&&/[0-9]/.test(s[i-1])&&/[0-9]/.test(s[i+1]))i++;
  const raw=s.slice(at,i),w=raw.toLowerCase();
  if(w==='ne'){finish();if(stream)stream.push({w,at});continue}
  if(w==='nane'||w==='neni'){finish();flush([{w,at}]);continue}
  if(localMarks.has(w)||['na','ni','no','i','u'].includes(w)){items.push({w,at});continue}
  if(/^[aoe]/.test(w)){
   const pieces=raw.slice(1).split(/-u-/i);
   if(pieces.some(part=>!part||!adapted(part.toLowerCase())))error('音译词体不合音系，保留原文可用 nu'+w[0]+'「…」',at);
   items.push({kind:w[0],v:pieces.join(' '),w:raw,at,phonetic:true,stress:raw[0]+'ˈ'+pieces.join('.ʔu.ˌ')});continue;
  }
  const cut=w.search(/[aeiou0-9][iu]/)+1;
  if(cut){
   const tail=raw.slice(cut+1);
   if(!tail||/[aeiou0-9][iu]/i.test(tail))error('紧缩式只能连接两个实词，请用 na … ni 分组',at+cut);
   items.push(native(raw.slice(0,cut),at),{w:w[cut],at:at+cut,joined:raw},native(tail,at+cut+1));
  }else items.push(native(raw,at));
 }
 finish();
 if(!out.length)error('请写一句话');
 return out;
}
function group(ts){
 if(ts.length===1&&['nane','neni'].includes(ts[0].w))return {edge:ts[0].w};
 if(ts.length===1&&['na','ni'].includes(ts[0].w))error('na、ni 只作句内分组，段界请用 nane、neni',ts[0].at);
 const stack=[[]];
 let holes=0;
 function node(row){
  // 子组和紧缩式已各占一项。先剥离标记与性质，再按原有的第二项定中心。
  if(!row.some(t=>localMarks.has(t.w)))return assemble(row);
  const base=[],mods=new Map();
  for(let i=0;i<row.length;i++){
   const mark=row[i];
   if(!localMarks.has(mark.w)){base.push(mark);continue}
   const k=base.length-1,n=row[++i];
   if(k<0||base[k].w==='no')error(mark.w+' 左边需要被修饰项，不能直接修饰空位',mark.at);
   if(!n||localMarks.has(n.w)||n.w==='no')error(mark.w+' 右边需要一个完整性质',mark.at);
   mark.target=k===1?'pigi':'gime';
   if(!mods.has(k))mods.set(k,{w:mark.target,at:mark.at,props:[]});
   mods.get(k).props.push(mark.w==='neu'?assemble([n,{w:'taduta',at:mark.at}]):n)
  }
  function attach(x,{w,at,props}){return assemble([x,{w,at,local:true},...props])}
  for(const [k,mod] of mods)if(k!==1)base[k]=attach(base[k],mod);
  const result=assemble(base);
  return mods.has(1)?attach(result,mods.get(1)):result
 }
 function assemble(row){
  if(!row.length)error('空组没有中心');
  if(row.length===1){
   if(row[0].w==='no')error('no 要放在谓述的实体位置，不能单独成组',row[0].at);
   return row[0]
  }
  const [left,head,...right]=row;
  if(head.w==='no')error('no 不能作中心，请放在实体位置',head.at);
  let args=[left,...right],gap;
  const first=args.find(x=>x.w==='no');
  if(first){
   // 编号只用于内部变量，不能与词典、个人词或跨句标签重名。
   gap={w:'no'+(++holes),hole:true,at:first.at};
   args=args.map(x=>x.w==='no'?{...gap,at:x.at,reference:true}:x);
  }else if(left.gap&&head.w&&!head.kind&&modifiers.has(entry(head.w).primitive||head.w)){
   // 先修饰那次动作，再抽象。已有的子组和另开空位的组各自绑定。
   gap=left.gap;args[0]=left.args[1]
  }
  const depth=1+Math.max(head.depth||0,...args.map(x=>x.depth||0));
  if(depth+(gap?1:0)>128)error('分组超过 128 层');
  const body={head,args,depth,at:left.at};
  return gap?{head:{w:'holugi',at:gap.at},args:[gap,body],gap,depth:depth+1,at:left.at}:body;
 }
 for(let k=0;k<ts.length;k++){
  const x=ts[k],row=stack[stack.length-1];
  if(x.w==='na'){stack.push([]);continue}
  if(x.w==='ni'){
   if(stack.length>1){stack.pop();stack[stack.length-1].push(node(row));continue}
   if(row.length<2||k===ts.length-1)error('回括要收拢至少两项，后面还要有新项',x.at);
   stack[0]=[node(row)];continue
  }
  if(x.w==='i'||x.w==='u'){
   const a=row.pop(),b=ts[++k];
   if(a&&a.phonetic){
    if(x.w!=='i'||x.joined||!b||!b.w||(!b.phonetic&&(b.kind||!entry(b.w))))error('音译词在左时用独立的 i，右侧接一个本土实词或音译词',x.at);
    x.foreign=true;
    row.push(node([a,b]));continue
   }
   if(!a||!a.w||a.kind||a.w==='no'||localMarks.has(a.w)||!b||b.kind||!entry(b.w))error('紧缩只连接两个独立实词',x.at);
   const link='aou'.includes(a.w.slice(-1))?'i':'u';
   if(link!==x.w)error('这里需要紧缩元音 '+link,x.at);
   row.push(node([a,b]));continue
  }
  row.push(x)
 }
 while(stack.length>1){const inner=stack.pop();stack[stack.length-1].push(node(inner))}
 return node(stack[0]);
}
const tree=n=>n.edge||n.w||'('+[n.head,...n.args].map(tree).join(' ')+')';
function groupText(rows){
 const groups=rows.map(group),starts=[];
 for(let i=0;i<groups.length;i++){
  if(groups[i].edge==='nane')starts.push(i);
  if(groups[i].edge==='neni'){
   if(!starts.length||starts.pop()===i-1)error('neni 之前需要 nane 和一段非空内容',rows[i][0].at)
  }
 }
 if(starts.length)error('尚有段落未用 neni 闭合',rows[starts.pop()][0].at);
 return groups
}
return {entry,numbers,spelling,units,stress,labels,targets,modifiers,localMarks,error,scan,group,groupText,tree,parse:s=>groupText(scan(s))};
})();
if(typeof module!=='undefined')module.exports=Reader;
