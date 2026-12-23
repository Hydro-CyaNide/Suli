// The syntax layer has no imports. All offsets are zero-based UTF-16 indices.
(function (root, build) {
  const api = build();
  if (typeof module === 'object') module.exports = api;
  else root.SuliSyntax = api;
})(globalThis, () => {
  'use strict';
  function fail(message, at) {
    const error = new SyntaxError('Position ' + (at + 1) + ' — ' + message);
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
    fail('Missing closing quote 」',start);
  }
  const C='ptkmnslbdgwyfh', V='aeiou', short=['wa','we','wi','wo','ya','ye','yo','yu'];
  const tags={o:'name',a:'loan',e:'text'};
  const cv=x=>x.length===2&&C.includes(x[0])&&V.includes(x[1])&&x!=='yi'&&x!=='wu';
  const part=x=>x.length>0&&x.length<=64&&x.length%2===0&&/^[a-z]+$/i.test(x)&&x.toLowerCase().match(/../g).every(cv);
  function rootEnd(s,i) {
    const a=s.slice(i,i+2).toLowerCase(),b=s.slice(i+2,i+4).toLowerCase();
    if(short.includes(a))return i+2;
    if(!cv(a)||'nwy'.includes(a[0])||!cv(b)||b[0]==='n')fail('Expected a word, group marker or quotation',i);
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
    if(!short.includes(d)||!space(s[i+2]))fail('Expected an isolated short root as delimiter',i);
    const start=i+3;
    for(let j=start;j<s.length;j++){
      if(space(s[j-1])&&s.slice(j,j+2).toLowerCase()===d&&boundary(s[j+2]))
        return {value:s.slice(start,Math.max(start,j-1)),end:j+2};
    }
    fail('Missing closing delimiter '+d,i);
  }
  function literal(s,start,lines){
    let i=start,tag,value;
    if(s[start]==='「')return {kind:'text',...written(s,start)};
    if(s.slice(start,start+2).toLowerCase()==='nu'){
      i+=2;
      if(tags[s[i]?.toLowerCase()]){
        tag=s[i++].toLowerCase();
        const q=opaque(s,i,lines);i=q.end;value=q.value;
      }else{
        const parts=[];
        for(;;){
          const a=i;
          while(cv(s.slice(i,i+2).toLowerCase()))i+=2;
          const p=s.slice(a,i);if(!part(p))fail('Each segment needs 1 to 32 legal CV units',a);
          parts.push(p);
          if(s[i]?.toLowerCase()!=='i')break;
          i++;
        }
        value=parts.join(' ');tag=s[i++]?.toLowerCase();
        if(!tags[tag])fail('Missing role vowel o, a or e',i-1);
      }
    }else{
      tag=s[i++].toLowerCase();value=s.slice(i,i+4);
      if(value.length!==4||!part(value))fail('Short forms require exactly two complete syllables',i);
      i+=4;
    }
    if(tag!=='e'&&!value)fail('A name or loan cannot be empty',start);
    return {kind:tags[tag],value,end:i};
  }
  function token(s,start,lines){
    const a=s.slice(start,start+2).toLowerCase(),v=a[0];
    if(v==='「'||tags[v]||a==='nu'){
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
        if(!tokens.length)fail('Expected a sentence before the boundary',i);
        if(source.slice(t.end,end).trim())fail('More text follows ne. Use discourse mode for multiple sentences',i);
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
      if(t.kind==='loan')return {...t,kind:'word',loan:t.value,text:'loan['+JSON.stringify(t.value)+']'};
      if(t.kind==='particle')return group(t,depth+1);
      if(t.kind==='link')fail('Expected a word before the linking vowel',t.start);
      if(tokens[i]?.kind!=='link')return t;
      const link=tokens[i++],right=tokens[i++];
      if(link.text!==('aou'.includes(t.text.at(-1))?'i':'u'))fail('Linking vowel does not match the preceding final vowel',link.start);
      if(right?.kind!=='word')fail('Expected a word after the linking vowel',link.start);
      return apply(right,[t],t.start,right.end);
    }
    function finish(xs,start,end){
      if(xs.length===1)return xs[0];
      return apply(xs[1],[xs[0],...xs.slice(2)],start,end);
    }
    function group(open,depth){
      if(depth>128)fail('Nesting exceeds 128 levels',open.start);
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
        if(xs.length<2)fail('Grouping from the start needs at least two top-level items',t.start);
        if(i+1===tokens.length)fail('Another item must follow grouping from the start',t.start);
        // Wrap all previous items once. Earlier groups gain one level,
        // whereas future groups start at the original depth.
        if(++peak>128)fail('Nesting exceeds 128 levels',t.start);
        prefix.push(t.start);
        xs=[finish(xs,tokens[0].start,t.end)];
        i++;
      }
      const close=tokens[i];
      if(!xs.length)fail('Sentences and groups cannot be empty',close?.start??source.length);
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
    if(!['text','name','loan'].includes(role)||!value&&role!=='text')throw Error('Invalid content or role');
    const parts=value.split(' ');
    if(oral&&parts.every(part))return value.length===4?tag+value:'nu'+parts.join('i')+tag;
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
    if(mode!=='written'&&mode!=='oral')throw Error('Use written or oral mode');
    if(node.kind==='word')return node.loan!==undefined?frameOf(node.loan,'loan',mode==='oral'):node.text;
    if(node.kind==='text')return mode==='oral'?spoken(node.value):quoted(node.value);
    if(mode==='oral'&&node.head.text==='famo'&&node.args.length===1&&node.args[0].kind==='text'&&node.args[0].value)
      return frameOf(node.args[0].value,'name');
    const s=[node.args[0],node.head,...node.args.slice(1)].map(x=>spell(x,true,mode)).join(' ');
    return nested?'na '+s+' ni':s;
  }
  function split(text,byLine) {
    const out=[];
    let start=0;
    function push(i,next=i+1) {
      const part=text.slice(start,i).trim();
      if(part) out.push(part);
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
        if(!byLine&&t.kind==='boundary')push(i,t.end);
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
    if(!parts.length) fail('No sentences in this discourse',0);
    return parts;
  }
  const records=text=>split(text,true);
  return {tokenize,parse,parseDetails,tree,spell,quoted,spoken,sentences,records,frameOf,isWord,short};
});
