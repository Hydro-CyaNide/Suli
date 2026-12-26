#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const syntax = require('./syntax');
function main(args) {
  const flags = new Set();
  const text = [];
  const paths=[],mods=[];
  while (args.length) {
    const a = args.shift();
    if(a==='--dialogue') {
      flags.add('--dialogue');flags.add('--discourse');
      mods.push('speech','logic');
    } else if (a==='--dict') {
      const path = args.shift();
      paths.push(path);
      if (!path) throw Error('--dict 需要 JSON 文件名');
    } else if (a==='--mod'||a==='--mods') {
      const ids=args.shift();
      if(!ids) throw Error(a+' 需要模组名');
      mods.push(...ids.split(','));
    } else if (['--empty','--strict','--full','--syntax','--json','--fragment','--compact','--discourse','--oral','--help'].includes(a)) flags.add(a);
    else if (a.startsWith('-')) throw Error('未知参数 '+a);
    else text.push(a);
  }
  if (flags.has('--help')) {
    console.log('--dialogue 启用 speech、logic、语篇和双人轮换。--mod speech --discourse 保留未指定的参与者。');
    console.log('node cli.js [--mod logic,math] [--empty] [--strict] [--full] [--syntax] [--json] [--compact] [--fragment] [--discourse] [--oral] [--dict extra.json] "wi poda yu"\n默认按一般语义简写。--full 显示关系实例，--empty 不装内置词典，--dict 和 --mod 可重复。默认将引文外换行分开的句子独立解析。--discourse 按引文外的句号、叹号、ne 或换行分句并共享回指。--oral 输出口语转写。');
    return;
  }
  let logic, dict;
  if (!flags.has('--syntax')) {
    logic = require('./semantics');
    const entries=flags.has('--empty')?[]:[...require('./lexicon')];
    for(const path of paths) {
      const extra=JSON.parse(fs.readFileSync(path,'utf8').replace(/^\uFEFF/,''));
      entries.push(...logic.unpack(extra));
    }
    dict=logic.dictionary(entries,{mods,strict:flags.has('--strict')});
  }
  const joined=flags.has('--discourse');
  if(joined && flags.has('--fragment')) throw Error('语篇模式要求完整命题或行为，请去掉 --fragment');
  const input=text.length?text.join(' '):fs.readFileSync(0,'utf8');
  const lines=joined?[input]:syntax.records(input);
  if (!lines.length) throw Error('请提供一个句子，详见 --help');
  for (const source of lines) {
    const result = {source};
    try {
      const {lines,layout}=joined?syntax.passage(source):{lines:[source]};
      if(layout)result.layout=layout;
      const parsed=lines.map(syntax.parseDetails);
      const asts=parsed.map(p=>p.ast);
      if(parsed.some(p=>p.brackets.prefix.length||p.brackets.suffix.length))result.brackets=parsed.map(p=>p.brackets);
      const spell=mode=>syntax.spellPassage(asts,layout,mode)+(joined?'.':'');
      result.ast=joined?asts:asts[0];
      result.tree=asts.map(syntax.tree).join('\n');
      result.full=spell('written');
      if(flags.has('--oral')||flags.has('--json')) result.oral=spell('oral');
      if(logic){
        const trees=asts.map(a=>syntax.tree(logic.elaborate(a,dict)));
        if(trees.some((s,i)=>s!==syntax.tree(asts[i])))result.semanticTree=trees;
      }
      if(logic) Object.assign(result,joined?logic.discourse(asts,dict,{layout,alternate:flags.has('--dialogue')}):
        logic.translate(asts[0],dict,{fragment:flags.has('--fragment')}));
    } catch (err) {
      result.error = err.message;
      process.exitCode = 1;
    }
    if (flags.has('--json')) console.log(JSON.stringify(result));
    else {
      if (result.tree) console.log((result.oral||result.full)+'\n'+result.tree);
      if (result.error) console.error('错误　'+result.error);
      else if (result.formula) console.log(result.type+'　'+(flags.has('--full')?result.formula:result.compact));
      for(const warning of result.warnings||[]) console.error('未完成类型检查或展开　'+warning);
      for(const line of result.diagnostics||[]) console.error('话语提示　'+line);
      for(const turn of result.turns||[]) {
        const value=turn.undertaking||turn.commitment;
        if(value&&(turn.kind!=='assert'||result.type==='a'))
          console.log(turn.id+(turn.undertaking?' 履行承诺　':' 命题承诺　')+logic.render(value,!flags.has('--full')));
      }
      if (result.referents && Object.keys(result.referents).length)
        console.log('可回指　'+Object.entries(result.referents).map(([k,v])=>k+' → '+v).join('，'));
    }
  }
}
try { main(process.argv.slice(2)); }
catch (err) { console.error(err.message); process.exitCode = 1; }
