// The syntax layer has no imports. All offsets are zero-based UTF-16 indices.
(function (root, build) {
  const api = build();
  if (typeof module === 'object') module.exports = api;
  else root.SuliSyntax = api;
})(globalThis, () => {
  'use strict';
  function fail(message, at) {
    const error = new SyntaxError('第 ' + (at + 1) + ' 位，' + message);
    error.offset = at;
    throw error;
  }

  const boundary = ch=>!ch || /[\s.。!！]/.test(ch);
  const space = ch=>!!ch && /\s/.test(ch);
  function written(s,start) {
    let i=start+1, depth=1, value='';
    while(i<s.length) {
      const ch=s[i++];
      if(ch==='\\' && /[\\「」]/.test(s[i]||'')) {value+=s[i++];continue;}
      if(ch==='「') depth++;
      if(ch==='」' && --depth===0) return {value,end:i};
      value+=ch;
    }
    fail('引文缺少右引号 」',start);
  }
  const C='ptkmnslbdgwyfh', V='aeiou', short=['wa','we','wi','wo','ya','ye','yo','yu'];
  const tags={o:'name',a:'loan',e:'text'};
  const cv=x=>x.length===2&&C.includes(x[0])&&V.includes(x[1])&&x!=='yi'&&x!=='wu';
  function rootEnd(s,i) {
    const a=s.slice(i,i+2).toLowerCase(),b=s.slice(i+2,i+4).toLowerCase();
    if(short.includes(a))return i+2;
    if(!cv(a)||'nwy'.includes(a[0])||!cv(b)||b[0]==='n')fail('需要合法实词、组界或引文',i);
    return i+4;
  }
  function wordEnd(s,i){
    i=rootEnd(s,i);
    while(s[i]?.toLowerCase()==='n'&&C.includes(s[i+1]?.toLowerCase()))i=rootEnd(s,i+1);
    return i;
  }
  function isWord(w){
    try{return typeof w==='string'&&/^[a-z]+$/.test(w)&&wordEnd(w,0)===w.length}
    catch{return false}
  }
  function opaque(s,i,lines){
    while(space(s[i])&&!(lines&&/[\r\n]/.test(s[i])))i++;
    if(s[i]==='「')return written(s,i);
    const d=s.slice(i,i+2).toLowerCase();
    if(!short.includes(d)||!space(s[i+2]))fail('需要一个独立的短根作界定词',i);
    const start=i+3;
    for(let j=start;j<s.length;j++){
      if(space(s[j-1])&&s.slice(j,j+2).toLowerCase()===d&&boundary(s[j+2]))
        return {value:s.slice(start,Math.max(start,j-1)),end:j+2};
    }
    fail('缺少结束界定词 '+d,i);
  }
  // Scan only inside an adapted form. Native roots still use cv() and rootEnd().
  const base='ptkmnslbdgfhzrvj', glides='yw', digraphs=['ts','sh','ch'];
  const lower=(s,i)=>s[i]?.toLowerCase();
  function clusterEnd(s,i){
    for(;;){
      const pair=s.slice(i,i+2).toLowerCase();
      if(digraphs.includes(pair))i+=2;
      else if(base.includes(lower(s,i)))i++;
      else break;
      // t-s and s-h block a digraph. In t-sh the next scan still reads sh.
      if(s[i]==='-'){
        const across=lower(s,i-1)+lower(s,i+1);
        if(across!=='ts'&&across!=='sh')fail('连字符只用于分开 t-s 或 s-h',i);
        i++;
      }
    }
    if(glides.includes(lower(s,i))){
      if(['yi','wu'].includes(s.slice(i,i+2).toLowerCase()))
        fail('不能用 yi 或 wu，请改用 i 或 u',i);
      i++;
    }
    return i;
  }
  function adapted(s,start,shortForm){
    let i=start,count=0;
    for(;;){
      const nucleus=clusterEnd(s,i);
      if(count&&nucleus===i)fail('后续音节须以辅音开始',i);
      const v=lower(s,nucleus);
      if(!V.includes(v))fail('需要合法的外来音节核，y、w 只放在元音前',nucleus);
      i=nucleus+1;
      const tail=lower(s,i);
      if((tail==='i'||tail==='u')&&tail!==v)i++;
      count++;
      if(shortForm){
        if(count===2)break;
      }else{
        // A bare role vowel after a nucleus closes the long form.
        if(tags[lower(s,i)])break;
        while(s[i]===' '||s[i]==='\t')i++;
        if(i>=s.length||/[.。!！\r\n]/.test(s[i]))
          fail('长式末尾需要用途元音 o、a 或 e',i);
      }
    }
    return {value:s.slice(start,i).replace(/[ \t]/g,''),end:i,count};
  }
  function literal(s,start,lines){
    if(s[start]==='「')return {kind:'text',...written(s,start)};
    const prefix=s.slice(start,start+2).toLowerCase();
    let tag,body;
    if(prefix==='nu'){
      tag=lower(s,start+2);
      if(!tags[tag])fail('原样引用须用 nuo、nua 或 nue，音译长式用 no',start);
      body=opaque(s,start+3,lines);
    }else if(prefix==='no'){
      body=adapted(s,start+2,false);
      tag=lower(s,body.end);
      body.end++;
    }else{
      tag=lower(s,start);
      body=adapted(s,start+1,true);
    }
    if(tag!=='e'&&!body.value)fail('名字或借词内容不能为空',start);
    return {kind:tags[tag],value:body.value,end:body.end};
  }
  function token(s,start,lines){
    const a=s.slice(start,start+2).toLowerCase(),v=a[0];
    if(v==='「'||tags[v]||a==='no'||a==='nu'){
      const q=literal(s,start,lines);
      return {...q,text:s.slice(start,q.end),start};
    }
    if(v==='i'||v==='u')return {kind:'link',text:v,start,end:start+1};
    if(a==='ne')return {kind:'boundary',text:a,start,end:start+2};
    if(a==='na'||a==='ni')return {kind:'particle',text:a,start,end:start+2};
    const end=wordEnd(s,start);
    return {kind:'word',text:s.slice(start,end).toLowerCase(),start,end};
  }
  // Only a whole, punctuated utterance can abbreviate an expressive act.
  const reactions={ha:'haha',a:'felu',ya:'biha',wa:'galu'};
  const reaction=/^(ha|a|ya|wa)[.。!！]/i;
  function tokenize(source) {
    const brief=reaction.exec(source.trim());
    if(brief && brief[0].length===source.trim().length){
      const start=source.length-source.trimStart().length;
      return [{kind:'word',text:reactions[brief[1].toLowerCase()],start,end:start+brief[1].length}];
    }
    const tokens=[];
    let end=source.trimEnd().length;
    if(/[.。!！]/.test(source[end-1])) end--;
    for(let i=0;i<end;) {
      if(space(source[i])) {i++;continue;}
      const t=token(source,i,false);
      if(t.kind==='boundary'){
        if(!tokens.length)fail('句界前缺少句子',i);
        if(source.slice(t.end,end).trim())fail('ne 后还有内容，多句请使用语篇模式',i);
        break;
      }
      tokens.push(t);
      i=t.end;
    }
    return tokens;
  }

  function parseDetails(source){
    const prefix=[],suffix=[];
    let peak=0;
    const tokens=tokenize(source);
    let i=0;
    const apply=(head,args,start,end)=>({kind:'apply',head,args,start,end});
    function item(depth) {
      const t=tokens[i++];
      if(t.kind==='text')return {kind:'text',value:t.value,start:t.start,end:t.end};
      if(t.kind==='name')return apply({kind:'word',text:'famo',start:t.start,end:t.end},
        [{kind:'text',value:t.value,start:t.start,end:t.end}],t.start,t.end);
      if(t.kind==='loan')return {...t,kind:'word',loan:t.value,text:'借['+JSON.stringify(t.value)+']'};
      if(t.kind==='particle')return group(t,depth+1);
      if(t.kind==='link')fail('连接元音左边需要实词',t.start);
      if(tokens[i]?.kind!=='link')return t;
      const link=tokens[i++],right=tokens[i++];
      if(link.text!==('aou'.includes(t.text.at(-1))?'i':'u'))fail('连接元音与前词末音不匹配',link.start);
      if(right?.kind!=='word')fail('连接元音右侧须为实词',link.start);
      return apply(right,[t],t.start,right.end);
    }
    function finish(xs,start,end){
      if(xs.length===1)return xs[0];
      return apply(xs[1],[xs[0],...xs.slice(2)],start,end);
    }
    function group(open,depth){
      if(depth>128)fail('超过 128 层嵌套上限',open.start);
      peak=Math.max(peak,depth);
      let xs=[];
      while(i<tokens.length){
        const t=tokens[i];
        if(t.kind!=='particle'||t.text!=='ni'){
          xs.push(item(depth));
          continue;
        }
        // An explicit open always consumes its own closing token first.
        if(open)break;
        if(xs.length<2)fail('句首回括前至少需要两个顶层项',t.start);
        if(i+1===tokens.length)fail('句首回括后还需要新项',t.start);
        // Wrap all previous items once. Earlier groups gain one level,
        // whereas future groups start at the original depth.
        if(++peak>128)fail('超过 128 层嵌套上限',t.start);
        prefix.push(t.start);
        xs=[finish(xs,tokens[0].start,t.end)];
        i++;
      }
      const close=tokens[i];
      if(!xs.length)fail('句子和组都不能为空',close?.start??source.length);
      if(close)i++;
      else if(open)suffix.push(open.start);
      return finish(xs,open?.start??xs[0].start,close?.end??xs.at(-1).end);
    }
    const ast=group(null,0);
    const first=tokens[0].start,last=tokens.at(-1).end;
    const restored=source.slice(0,first)+'na '.repeat(prefix.length)+
      source.slice(first,last)+' ni'.repeat(suffix.length)+source.slice(last);
    return {ast,brackets:{prefix,suffix,restored}};
  }
  function parse(source){return parseDetails(source).ast}
  function quoted(value) {
    // Balanced quotation marks can be printed literally. Escape unmatched
    // marks and backslashes so that parsing always recovers the exact string.
    let depth=0, balanced=true;
    for(const ch of value) {
      if(ch==='「') depth++;
      if(ch==='」' && --depth<0) balanced=false;
    }
    const pattern=balanced && depth===0 ? /\\/g : /[\\「」]/g;
    return '「'+value.replace(pattern,'\\$&')+'」';
  }
  function frameOf(value,role='text',oral=true){
    const tag={text:'e',name:'o',loan:'a'}[role];
    if(!['text','name','loan'].includes(role)||!value&&role!=='text')throw Error('内容或用途错误');
    // Select a compact form only if it round-trips the exact input.
    if(oral&&/^[a-z-]+$/i.test(value)){
      try{
        const body=adapted(value+tag,0,false);
        if(body.end===value.length)return body.count===2?tag+value:'no'+value+tag;
      }catch(e){if(!(e instanceof SyntaxError))throw e;}
    }
    if(oral){
      const taken=new Set(value.toLowerCase().split(/[\s.。!！]+/u)),d=short.find(x=>!taken.has(x));
      if(d)return 'nu'+tag+' '+d+' '+value+' '+d;
    }
    return (role==='text'?'':'nu'+tag)+quoted(value);
  }
  const spoken=value=>frameOf(value);
  function tree(node){
    if(node.kind==='text')return 'Text('+JSON.stringify(node.value)+')';
    return node.kind==='word'?node.text:'('+[node.head,...node.args].map(tree).join(' ')+')';
  }
  function spell(node,nested=false,mode='written'){
    if(mode!=='written'&&mode!=='oral')throw Error('转写模式只能是 written 或 oral');
    if(node.kind==='word')return node.loan!==undefined?frameOf(node.loan,'loan',mode==='oral'):node.text;
    if(node.kind==='text')return mode==='oral'?spoken(node.value):quoted(node.value);
    if(mode==='oral'&&node.head.text==='famo'&&node.args.length===1&&node.args[0].kind==='text'&&node.args[0].value)
      return frameOf(node.args[0].value,'name');
    const s=[node.args[0],node.head,...node.args.slice(1)].map(x=>spell(x,true,mode)).join(' ');
    return nested?'na '+s+' ni':s;
  }
  function split(text,byLine,blocks=false) {
    let previous;
    const out=[];
    let start=0;
    function push(i,next=i+1) {
      const part=text.slice(start,i).trim();
      if(part) out.push(part);
      previous=undefined;
      start=next;
    }
    for(let i=0;i<text.length;) {
      // Retain the terminal mark for short reactions. Quoted material is
      // already consumed as one opaque token by token() below.
      if(!byLine && !space(text[i])){
        const prefix=reaction.exec(text.slice(i,i+3));
        if(prefix && !text.slice(start,i).trim()){
          i+=prefix[0].length;push(i,i);continue;
        }
      }
      if(/[\r\n]/.test(text[i]) || (!byLine && /[.。!！]/.test(text[i]))) {push(i++);continue;}
      if(space(text[i]) || (byLine && /[.。!！]/.test(text[i]))) {i++;continue;}
      try {
        const t=token(text,i,true);
        if(!byLine&&t.kind==='boundary'){
          // No ordinary sentence can end in na. Keep literal tokens opaque.
          if(blocks&&previous?.kind==='particle'&&previous.text==='na')
            push(previous.start,previous.start);
          push(i,t.end);
        }else if(blocks&&previous?.kind==='boundary'&&t.kind==='particle'&&t.text==='ni'){
          // Likewise ni cannot begin a sentence, even with left elision.
          push(t.end,t.end);
        }
        previous=t;
        i=t.end;
      }
      catch(e) {
        if(!byLine || !(e instanceof SyntaxError)) throw e;
        // Leave malformed records for the CLI to report individually.
        const next=text.indexOf('\n',i);
        i=next<0?text.length:next;
      }
    }
    push(text.length);
    return out;
  }
  function sentences(text) {
    const parts=split(text,false);
    if(!parts.length) fail('语篇没有句子',0);
    return parts;
  }
  // A layout interleaves sentence indices and scope edges. Edges are not turns.
  function checkLayout(layout,count) {
    const starts=[];
    let next=0;
    for(const x of layout){
      if(x==='na'){
        if(starts.length>=64)throw new SyntaxError('语篇段落嵌套超过 64 层');
        starts.push(next);
      }else if(x==='ni'){
        if(!starts.length)throw new SyntaxError('段尾 Ni 缺少对应的段首 Na');
        if(starts.pop()===next)throw new SyntaxError('语篇段落不能为空');
      }else if(x===next)next++;
      else throw new SyntaxError('语篇句序错误');
    }
    if(starts.length)throw new SyntaxError('段首 Na 缺少对应的段尾 Ni');
    if(next!==count||!next)throw new SyntaxError('语篇句数不符或缺少句子');
  }
  function passage(text) {
    const lines=[],layout=[];
    for(const s of split(text,false,true)){
      if(/^(na|ni)$/i.test(s))layout.push(s.toLowerCase());
      else {layout.push(lines.length);lines.push(s);}
    }
    checkLayout(layout,lines.length);
    return layout.length===lines.length?{lines}:{lines,layout};
  }
  function spellPassage(asts,layout,mode='written',separator='. ') {
    const words=asts.map(a=>spell(a,false,mode));
    if(!layout)return words.join(separator);
    checkLayout(layout,words.length);
    if(mode==='written')return layout.map(i=>words[i]??(i==='na'?'Na':'Ni')).join(separator);
    return layout.map((x,i)=>{
      const before=i&&typeof x==='number'&&typeof layout[i-1]==='number'?'ne ':'';
      return before+(words[x]??(x==='na'?'na ne':'ne ni'));
    }).join(' ');
  }
  const records=text=>split(text,true);
  return {tokenize,parse,parseDetails,tree,spell,quoted,spoken,sentences,passage,checkLayout,spellPassage,records,frameOf,isWord,short};
});
