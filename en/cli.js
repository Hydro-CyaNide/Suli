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
      if (!path) throw Error('--dict requires a JSON filename');
    } else if (a==='--mod'||a==='--mods') {
      const ids=args.shift();
      if(!ids) throw Error(a+' requires a module name');
      mods.push(...ids.split(','));
    } else if (['--empty','--strict','--full','--syntax','--json','--fragment','--compact','--discourse','--oral','--help'].includes(a)) flags.add(a);
    else if (a.startsWith('-')) throw Error('Unknown argument '+a);
    else text.push(a);
  }
  if (flags.has('--help')) {
    console.log('--dialogue enables speech, logic, discourse and alternating speakers. --mod speech --discourse leaves participants unspecified.');
    console.log('node cli.js [--mod logic,math] [--empty] [--strict] [--full] [--syntax] [--json] [--compact] [--fragment] [--discourse] [--oral] [--dict extra.json] "wi poda yu"\nCompact general semantics by default. --full shows relation instances. --empty omits the built-in dictionary. --dict and --mod may repeat. Lines outside quotes are independent by default. --discourse shares referents across periods, exclamation marks, ne and line breaks outside quotes. --oral outputs spoken notation.');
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
  if(joined && flags.has('--fragment')) throw Error('Discourse needs complete propositions or acts. Remove --fragment');
  const input=text.length?text.join(' '):fs.readFileSync(0,'utf8');
  const lines=joined?[input]:syntax.records(input);
  if (!lines.length) throw Error('Provide a sentence. See --help');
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
      if (result.error) console.error('Error · '+result.error);
      else if (result.formula) console.log(result.type+'　'+(flags.has('--full')?result.formula:result.compact));
      for(const warning of result.warnings||[]) console.error('Incomplete type check or expansion · '+warning);
      for(const line of result.diagnostics||[]) console.error('Discourse note · '+line);
      for(const turn of result.turns||[]) {
        const value=turn.undertaking||turn.commitment;
        if(value&&(turn.kind!=='assert'||result.type==='a'))
          console.log(turn.id+(turn.undertaking?' Undertaking · ':' Commitment · ')+logic.render(value,!flags.has('--full')));
      }
      if (result.referents && Object.keys(result.referents).length)
        console.log('Available referents ·'+Object.entries(result.referents).map(([k,v])=>k+' → '+v).join('，'));
    }
  }
}
try { main(process.argv.slice(2)); }
catch (err) { console.error(err.message); process.exitCode = 1; }
