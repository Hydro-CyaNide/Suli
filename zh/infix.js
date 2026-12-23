// Small input notation for definitions only. The sentence grammar is unchanged.
// Lower to the same typed template language used by explicit expand entries.
(function(root,build){
  if(typeof module==='object') module.exports=build;
  else root.SuliInfix=build;
})(globalThis,function infix(source){
  'use strict';
  if(typeof source!=='string'||!source.trim()||source.length>2048)
    throw Error('请填写不超过 2048 个字符的中缀公式');
  const tokens=source.match(/"(?:\\.|[^"\\])*"|\$[1-9]\d*|@?[A-Za-z][A-Za-z0-9_]*|\d+|>=|<=|!=|[^\s]/gu)||[];
  const binary=new Map();
  function group(priority,ops) {
    for(const [symbol,code] of Object.entries(ops)) binary.set(symbol,{priority,code});
  }
  group(1,{'↔':'iff','→':'if'});
  group(2,{'∨':'or'});
  group(3,{'∧':'and'});
  group(4,{'=':'eq','≠':'neq','!=':'neq','<':'lt','>':'gt','≤':'le','>=':'ge','≥':'ge','<=':'le','∈':'member','⊆':'subset'});
  group(5,{'+':'add','-':'sub','−':'sub'});
  group(6,{'*':'mul','×':'mul','·':'mul','/':'div','÷':'div'});
  group(7,{'^':'pow'});
  let pos=0;
  const slot={X:'$1',Y:'$2',Z:'$3'};
  function read(min,depth) {
    if(depth>48) throw Error('中缀公式嵌套过深');
    const token=tokens[pos++];
    let left;
    if(token?.startsWith('"')) left=token;
    else if(token==='(') {
      left=read(1,depth+1);
      if(tokens[pos++]!==')') throw Error('公式缺少右括号');
    } else if(token==='-'||token==='−'||token==='¬') {
      left=(token==='¬'?'not':'neg')+'('+read(token==='¬'?4:7,depth+1)+')';
    } else if(token && /^(?:\$[1-9]\d*|@?[A-Za-z][A-Za-z0-9_]*)$/.test(token)) {
      left=Object.hasOwn(slot,token)?slot[token]:token;
      if(tokens[pos]==='(') {
        pos++;
        const args=[];
        if(tokens[pos]!==')') {
          args.push(read(1,depth+1));
          while(tokens[pos]===',') {pos++;args.push(read(1,depth+1));}
        }
        if(tokens[pos++]!==')') throw Error('函数调用缺少右括号');
        left+='('+args.join(',')+')';
      }
    } else if(/^\d+$/.test(token)) {
      left='d'+token[0];
      for(const digit of token.slice(1)) left='concat('+left+',d'+digit+')';
    } else throw Error('公式第 '+pos+' 项应为 X、Y、Z、$1 等占位符、整数或括组');
    while(pos<tokens.length&&tokens[pos]!==')'&&tokens[pos]!==',') {
      const symbol=tokens[pos];
      let op=binary.get(symbol);
      if(!op) {
        if(!/^(?:[#%&~|]|\p{Sm})$/u.test(symbol)||['¬','∀','∃'].includes(symbol))
          throw Error('无法识别公式中的运算符 '+symbol);
        op={priority:6,code:'['+symbol+']'};
      }
      if(op.priority<min) break;
      pos++;
      const right=read(op.priority+(symbol==='^'||symbol==='→'?0:1),depth+1);
      left=op.code+'('+left+','+right+')';
    }
    return left;
  }
  const output=read(1,0);
  if(pos!==tokens.length) throw Error('中缀公式有多余的右括号');
  return output;
});
