'use strict'
const Spelling=(()=>{
 const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ',names='aha bei tsei dei ehe fei gei hei ihi jei kei lei mei nei oho pei kwei rei sei tei uhu vei wei ksei yei zei'.split(' ')
 const digit=(typeof module==='undefined'?Numerals:require('./numbers')).beats
 const marks={'-':'so','.':'tu','/':'me','#':'fi','+':'ha','_':'lu',':':'ko'}
 const scripts={si:'₀₁₂₃₄₅₆₇₈₉₊₋',pu:'⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'}
 const table={},prefix={a:'nua',o:'nuo',e:''}
 for(let i=0;i<26;i++)table[letters[i]]=names[i]
 for(let i=0;i<10;i++)table[i]=digit[i]
 Object.assign(table,marks)
 const reverse=Object.create(null)
 for(const [key,value] of Object.entries(table))reverse[value]=key
 const code=[...Object.values(table),'nau','noi','lo','ta','li','si','pu','nua','nuo']
 function fail(msg){throw Error(msg)}
 function format(text,kind='e'){return (kind==='e'?'':kind)+'['+text+']'}
 function parse(src){
  const m=/^([eao]?)\[([^\[\]]+)\]$/u.exec(src)
  if(!m)fail('使用 [DNA]、o[WHO] 或 a[PCR]。方括号不能为空，不能嵌套。')
  const text=m[2],kind=m[1]||'e',body=[],tokens=[]
  const alpha=text.replace(/[^A-Za-z]/g,'')
  let lower=false,k=0
  for(const ch of text){
   const group=[]
   if(/^[a-zA-Z]$/.test(ch)){
    const want=ch!==ch.toUpperCase()
    k++
    if(want&&!lower&&!/[a-z]/.test(alpha[k]||''))group.push('li')
    else if(want!==lower){group.push(want?'lo':'ta');lower=want}
    group.push(table[ch.toUpperCase()])
   }else if(table[ch])group.push(table[ch])
   else{
    const part=Object.keys(scripts).find(key=>scripts[key].includes(ch))
    if(!part)fail('字符「'+ch+'」不在字母串表内。请保留原文，用 '+({e:'nue',o:'nuo',a:'nua'})[kind]+'「…」。')
    group.push(part,table['0123456789+-'[scripts[part].indexOf(ch)]])
   }
   tokens.push([ch,group]);body.push(...group)
  }
  const long=[prefix[kind],'nau',...body,'noi'].filter(Boolean)
  const short=kind==='e'&&/^[A-Z]+$/.test(text)?body:null
  return {text,kind,source:format(text,kind),tokens,long,short}
 }
 function encode(src,quick=false){
  const s=src.trim(),out=[]
  let at=0,part
  const re=/[aeo]?\[[^\[\]]+\]/uy
  while(at<s.length){
   re.lastIndex=at;part=re.exec(s)
   if(!part)fail('请按 [DNA] 或 [DNA] [RNA] 的格式书写。')
   out.push(parse(part[0]));at=re.lastIndex
   if(at<s.length&&!/\s/.test(s[at]))fail('相邻两个字母串要分词。')
   while(at<s.length&&/\s/.test(s[at]))at++
  }
  if(!out.length)fail('请输入要拼读的内容。')
  if(quick&&(out.length!==1||!out[0].short))fail('短读仅用于单个纯大写文本串。')
  return {out,spoken:out.map(v=>(quick?v.short:v.long).join(' ')).join(' ')}
 }
 function decode(src){
  if(!src.trim())fail('请输入分拍读音。')
  const parts=src.trim().toLowerCase().split(/\s+/)
  if(parts.every(w=>names.includes(w)))return format(parts.map(w=>reverse[w]).join(''))
  let i=0,out=[]
  while(i<parts.length){
   let kind='e'
   if(parts[i]==='nua'||parts[i]==='nuo')kind=parts[i++][2]
   if(parts[i++]!=='nau')fail('完整拼读以 nau 开始，连续两个简称都要写明界标。')
   let text='',lower=false
   while(i<parts.length&&parts[i]!=='noi'){
    const word=parts[i++]
    if(word==='li'){
     if(lower||!names.includes(parts[i]))fail('li 只能在大写状态下紧跟一个字母名。')
     text+=reverse[parts[i++]].toLowerCase()
     continue
    }
    if(word==='lo'||word==='ta'){
     if(lower===(word==='lo')||!names.includes(parts[i]))fail('lo 或 ta 应在需要改换大小写的字母前使用一次。')
     lower=!lower;continue
    }
    if(word==='si'||word==='pu'){
     const num=reverse[parts[i++]]
     const pos=typeof num==='string'?'0123456789+-'.indexOf(num):-1
     if(pos<0)fail('si 和 pu 只管紧随的一位数字或正负号。')
     text+=scripts[word][pos];continue
    }
    const x=reverse[word]
    if(!x||typeof x!=='string')fail('无法识别「'+word+'」，请检查界标和拼读表。')
    text+=lower?x.toLowerCase():x
   }
   if(parts[i++]!=='noi')fail('缺少收尾音 noi。')
   if(!text)fail('不能拼读空串。')
   out.push(format(text,kind))
  }
  return out.join(' ')
 }
 // 仅检查标准拼音串的可分性，不对真实语音作假设。
 function split(raw){
  const s=raw.toLowerCase().replace(/\s+/g,'')
  if(!s||s.length>24000)fail('连续拼音长度须在 1 到 24000 之间。')
  const next=new Array(s.length+1).fill('');next[s.length]='$'
  for(let i=s.length-1;i>=0;i--){
   for(const w of code)if(s.startsWith(w,i)&&next[i+w.length]){
    if(next[i]||next[i+w.length]==='?'){next[i]='?';break}
    next[i]=w
   }
  }
  if(!next[0]||next[0]==='?')fail('连续拼音无法唯一切分。')
  const tokens=[]
  for(let i=0;i<s.length;i+=next[i].length)tokens.push(next[i])
  return tokens.join(' ')
 }
 const beats=line=>line.split(' ').reduce((a,x)=>a+(/^(?:[aeiou]h[aeiou]|nua|nuo)$/.test(x)?2:1),0)
 return {names,letters,table,marks,digit,code,scripts,parse,format,encode,decode,split,beats}
})()
if(typeof module!=='undefined')module.exports=Spelling
