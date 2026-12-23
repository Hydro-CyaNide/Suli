// Small input notation for definitions only. The sentence grammar is unchanged.
// Lower to the same typed template language used by explicit expand entries.
(function(root,build){
  if(typeof module==='object') module.exports=build;
  else root.SuliInfix=build;
})(globalThis,function infix(source){
  'use strict';
  if(typeof source!=='string'||!source.trim()||source.length>2048)
    throw Error('Enter an infix formula of at most 2048 characters');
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
    if(depth>48) throw Error('Infix formula nested too deeply');
    const token=tokens[pos++];
    let left;
    if(token?.startsWith('"')) left=token;
    else if(token==='(') {
      left=read(1,depth+1);
      if(tokens[pos++]!==')') throw Error('Missing right parenthesis in formula');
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
        if(tokens[pos++]!==')') throw Error('Missing right parenthesis in function call');
        left+='('+args.join(',')+')';
      }
    } else if(/^\d+$/.test(token)) {
      left='d'+token[0];
      for(const digit of token.slice(1)) left='concat('+left+',d'+digit+')';
    } else throw Error('Formula position '+pos+' requires X, Y, Z, a placeholder such as $1, an integer or a group');
    while(pos<tokens.length&&tokens[pos]!==')'&&tokens[pos]!==',') {
      const symbol=tokens[pos];
      let op=binary.get(symbol);
      if(!op) {
        if(!/^(?:[#%&~|]|\p{Sm})$/u.test(symbol)||['¬','∀','∃'].includes(symbol))
          throw Error('Unknown formula operator '+symbol);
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
  if(pos!==tokens.length) throw Error('Extra right parenthesis in infix formula');
  return output;
});
