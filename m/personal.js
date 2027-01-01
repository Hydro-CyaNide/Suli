'use strict';
// 本地词表只存可编辑字段。每次载入时重建并检查表达式树。
const Personal=(()=>{
 const dict=typeof module==='undefined'?{Words,Parts}:require('./words');
 const logic=typeof module==='undefined'?Logic:require('./meaning');
 const reader=typeof module==='undefined'?Reader:require('./parse');
 const core=new Map(dict.Words);
 const key='suli.mneme.user.v1';
 const patterns=typeof module==='undefined'?Patterns:require('./patterns');
 const commands=new Map();
 for(const [w,[code]] of Object.entries(patterns)){
  if(!commands.has('@'+code))commands.set('@'+code,w)
 }
 const types=['N','R','e>e>e>p','e','p','e>e','e>e>e'];
 const signatures=[...new Set(types.concat([...commands.values()].map(w=>core.get(w).type)))];
 function trial(item){
  const base=item.primitive;
  if(!base)return null;
  const [,text,alternate]=patterns[base];
  // 连写时空格不再标出每个实词。按原词位替换，不动同形的引文。
  const tokens=[];
  reader.scan(text,tokens);
  let result=text;
  for(let i=tokens.length-1;i>=0;i--){
   const token=tokens[i],next=tokens[i+1];
   if(token.kind||token.w!==base)continue;
   if(next&&['i','u'].includes(next.w)){
    const link='aou'.includes(item.word.slice(-1))?'i':'u';
    result=result.slice(0,next.at)+link+result.slice(next.at+1)
   }
   result=result.slice(0,token.at)+item.word+result.slice(token.at+(token.raw||token.short||token.w).length)
  }
  return {text:result,alternate:!!alternate}
 }
 const operators=['pufe','dafe','sofe','mefe','meti','pume','wi','yu','dafese','dasepu','pilu'];
 const fail=s=>{throw Error(s)};
 function definition(script,type){
  const signature=logic.slots(type),result=signature.pop(),used=new Set();
  let i=0;
  function skip(){while(/\s/.test(script[i]||''))i++}
  function take(ch){skip();if(script[i]===ch){i++;return true}return false}
  function need(s){fail('脚本第 '+(i+1)+' 位需要'+s)}
  function expression(expected,depth,allowSome=false){
   if(depth>12)fail('脚本嵌套最多 12 层');
   skip();
   const match=/^(\$[1-9]|[a-z]+(?:-n-[a-z]+)*)/.exec(script.slice(i));
   if(!match)need('词形或参数');
   const word=match[1];i+=word.length;
   if(word[0]==='$'){
    const slot=+word[1]-1;
    if(!signature[slot])fail('该签名没有参数 '+word);
    if(signature[slot]!==expected)fail(word+' 是 '+signature[slot]+'，此处需要 '+expected);
    used.add(slot);return {slot}
   }
   if(word==='doti'&&allowSome&&expected==='e'){
    if(!take('('))need('左括号 (');
    const n=expression('N',depth+1);
    if(!n.bare)fail('doti 内需要一个内置普通性质');
    if(!take(')'))need('右括号 )');
    return {some:n.word}
   }
   const entry=core.get(word);
   if(!entry||!(operators.includes(word)||(!entry.special&&types.includes(entry.type))))
    fail('脚本不能调用 '+word+'，请使用指南中允许的内置词');
   if(expected==='N'&&entry.type==='N'&&!entry.special)return {word,bare:true};
   const args=logic.slots(entry.type),output=args.pop();
   if(output!==expected)fail(word+' 返回 '+output+'，此处需要 '+expected);
   const children=[];
   if(args.length){
    if(!take('('))need('左括号 (');
    args.forEach((t,j)=>{
     if(j&&!take(','))need('逗号和第 '+(j+1)+' 项');
     children.push(expression(t,depth+1,!entry.special&&output==='p'))
    });
    if(!take(')'))need('右括号 )')
   }
   return {word,children}
  }
  const tree=expression(result,1);
  skip();if(i!==script.length)fail('脚本第 '+(i+1)+' 位有多余内容');
  signature.forEach((t,j)=>{if(!used.has(j))fail('缺少参数 $'+(j+1))});
  return tree
 }
 function check(data,catalog=dict.Words){
  if(!data||typeof data!=='object')fail('词条格式不正确');
  function field(k,n){
   const s=data[k]===undefined?'':data[k];
   if(typeof s!=='string'||s.length>n||/[\x00-\x1f]/.test(s)&&k!=='script')fail(k+' 格式有误或超过 '+n+' 字');
   return s.trim()
  }
  const word=field('word',Infinity).toLowerCase(),type=field('type',16),meaning=field('meaning',160);
  const units=reader.units(word),parts=word.split('-n-');
  if(parts.length>1){
   for(const part of parts){
    const base=catalog.get(part);
    if(!base||base.special||reader.numbers.names.has(part)||part==='kiho'||reader.labels.includes(part))
     fail(word+' 的每段须为已登记的普通实词，请检查「'+part+'」')
   }
  }else if(!/^(?:[a-z]{2}){2,4}$/.test(word)||!units.every(f=>dict.Parts[f]))fail('普通词用 2 至 4 拍，复合词用 -n- 连接已登记的普通实词');
  if(core.has(word))fail(word+' 已收录在内置词典中');
  if(!meaning)fail('请填写释义');
  if(!signatures.includes(type))fail('请选择指南中列出的类型');
  const hint=field('hint',units.length*2)||units.map(f=>dict.Parts[f][0]).join('');
  if(Array.from(hint).length!==units.length)fail('联想字须每拍一个字，留空可自动生成');
  const roles=field('roles',120),script=field('script',512);
  if(script.startsWith('@')){
   const primitive=commands.get(script);
   if(!primitive)fail('未知范式，请从特殊实词表中选取一条 @ 指令');
   const expected=core.get(primitive).type;
   if(type!==expected)fail(script+' 需要类型 '+expected);
   return {word,type,meaning,hint,roles,script,primitive,topic:'个人词条',special:true,personal:true}
  }
  if(!types.includes(type))fail('此签名需要相应的 @ 范式');
  const tree=script?definition(script,type):null;
  return {word,type,meaning,hint,roles,script,definition:tree,topic:'个人词条',special:false,personal:true}
 }
 function decode(json,onRename,includeCurrent=false){
  let rows;
  try{rows=JSON.parse(json)}catch(e){fail('请使用个人词典导出的 JSON 文件')}
  if(!Array.isArray(rows)||rows.length>2000)fail('请使用最多 2000 条的个人词条数组');
  // 新增内置词时，旧个人词典里可能已经有同形词。仅在读取旧存档时分配空闲词形。
  const spelling=row=>row&&typeof row.word==='string'?row.word.trim().toLowerCase():'';
  const legacy=new Map([['@modify','pigi'],['@relate','pime'],['@allProperties','gime']]);
  const seen=new Set(),taken=new Set(rows.map(spelling)),renamed=new Map();
  const prepared=rows.map(row=>{
   const word=spelling(row);
   if(row&&typeof row.script==='string'){
    const op=row.script.trim()==='@modify'&&row.type===core.get('me').type?null:legacy.get(row.script.trim());
    if(op)row={...row,script:'@'+patterns[op][0],type:core.get(op).type};
    else if(/\bpidoya\s*\(/.test(row.script))row={...row,script:row.script.replace(/\bpidoya\s*\(/g,'pilu(ya,')}
   }
   if(row&&row.script==='@sameEvent'&&row.type==='p>N>p')row={...row,type:core.get('pime').type};
   if(onRename&&['gime','pime','pigi','pilu','gifi','bubu'].includes(word)){
    if(renamed.has(word))fail('词条重复 · '+word);
    const units=Object.keys(dict.Parts);
    const suffix=units.concat(...units.map(a=>units.map(b=>a+b))).find(s=>!core.has(word+s)&&!taken.has(word+s));
    const hint=typeof row.hint==='string'?row.hint.trim():row.hint;
    row={...row,word:word+suffix,hint:hint?hint+suffix.match(/../g).map(u=>dict.Parts[u][0]).join(''):hint};
    renamed.set(word,row.word);taken.add(row.word);onRename(word,row.word)
   }
   return row
  });
  for(const row of prepared)if(renamed.size&&spelling(row).includes('-n-')){
   const parts=spelling(row).split('-n-');
   if(!parts.some(part=>renamed.has(part)))continue;
   const hint=Array.from(typeof row.hint==='string'?row.hint.trim():'');
   let i=0;
   const nextHint=parts.map(part=>{
    const text=hint.slice(i,i+part.length/2).join('');
    i+=part.length/2;
    return text+(renamed.has(part)?reader.units(renamed.get(part).slice(part.length)).map(u=>dict.Parts[u][0]).join(''):'')
   }).join('');
   row.word=parts.map(p=>renamed.get(p)||p).join('-n-');
   if(hint.length)row.hint=nextHint
  }
  // 允许备份中复合词在其词段之前。全量检查时不读取即将被删掉的旧词。
  const catalog=new Map(includeCurrent?dict.Words:core);
  for(const row of prepared)if(!spelling(row).includes('-n-')){
   const part=check(row);catalog.set(part.word,part)
  }
  return prepared.map(row=>{
   const item=check(row,catalog);
   if(seen.has(item.word))fail('词条重复 · '+item.word);
   seen.add(item.word);return item
  })
 }
 function encode(rows){
  return JSON.stringify(rows,['word','type','meaning','hint','roles','script'],2)
 }
 function install(rows){
  for(const [w,item] of dict.Words)if(item.personal)dict.Words.delete(w);
  rows.forEach(item=>dict.Words.set(item.word,item))
 }
 return {check,decode,encode,install,key,types,signatures,commands,trial,patterns}
})();
if(typeof module!=='undefined')module.exports=Personal;
