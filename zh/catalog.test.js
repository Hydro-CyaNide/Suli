'use strict';
const fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict'),test=require('node:test');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8').trim();
const W=require('./lexicon'),H=require('./mnemonics'),L=require('./semantics');
test('词典的最后一栏与逐词数据、附录和资料记录一致',()=>{
 const [header,...lines]=read('LEXICON.tsv').split(/\r?\n/);
 A.equal(header.split('\t').at(-1),'助记来源');
 A.doesNotMatch(header,/读音|发音/); A.equal(lines.length,W.length);
 const rows=read('data/usage.jsonl').split(/\r?\n/).map(JSON.parse);
 const appendix=read('SULI.md').split('## 附录 B　')[1].split('## 附录 C　')[0].split(/\r?\n/).filter(l=>l.includes('\t')).map(l=>l.split('\t'));
 const map=new Map(appendix.map(c=>[c[0],c.at(-1)]));
 A.equal(map.size,W.length);
 const book=read('LEXICON.md');
 for(const [i,row] of lines.entries()){
   const cols=row.split('\t'),w=W[i].word;
   A.equal(cols.length,13,w);
   A.equal(cols[11],W[i].nuclear?"true":"",w);
   A.deepEqual(cols[9]?JSON.parse(cols[9]):undefined,W[i].fold,w);
   A.equal(cols[10]||undefined,W[i].chain,w);A.equal(cols[0],w);
   A.equal(cols.at(-1),H[w]||'—');A.equal(map.get(w),cols.at(-1));
   A.equal(rows[i].mnemonic,H[w]||null);A.ok(!('pronunciation'in rows[i]));
   A.ok(book.includes('**'+w+'**'));
 }
 for(const line of read('spec/sources.tsv').split(/\r?\n/).slice(1)){
   const [w,,lang,raw,,set,id]=line.split('\t');A.ok(H[w]&&lang&&raw&&set&&id,w);
 }
});
test('自定义模组可导入并兼容既有导出格式',()=>{
 const pack={format:'suli-mod/1',mod:'math',entries:[{word:'kupo',type:'e>e',expand:'mul($1,$1)'}]};
 A.deepEqual(L.unpack(pack),L.unpack({...pack,format:'senalu-mod/1'}));
});

test('数学与逻辑记号在分类词典、网页索引与 TSV 一致',()=>{
 const signs=require('./symbols'),book=read('LEXICON.md'),rules=require('./data/rules.json');
 const [head,...lines]=read('LEXICON.tsv').split(/\r?\n/);
 const index=head.split('\t').indexOf('符号或简式');
 A.ok(index>0);
 for(const [w,s] of Object.entries({tehu:'∀',tomi:'∃',goko:'¬',sala:'∧',mipe:'↔',migi:'◇',sado:'+',guge:'×',lihe:'π',mita:'∫',teha:'∈',kimu:'∩'}))A.equal(signs[w],s);
 const rendered=new Map(book.split('\n').filter(x=>x.startsWith('| **')).map(x=>{
  const cells=x.split(' | ');return [cells[0].slice(4,-2),cells[3]];
 }));
 for(const r of rules.filter(r=>r.mod==='math'))for(const w of r.owners)A.ok(signs[w],w);
 for(const line of lines){
  const cols=line.split('\t'),word=cols[0],s=signs[word];
  A.equal(cols[index],s||'',word);
  if(s) A.equal(rendered.get(word).replaceAll('&lt;','<').replaceAll('&#124;','|').replaceAll('&#91;','['),s,word);
 }
});
