const fs=require('fs'), path=require('path'), base=path.resolve(__dirname,'../..')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/^\uFEFF/,'').replace(/\r/g,'')
const S=require(base+'/syntax'),L=require(base+'/semantics'), W=require(base+'/lexicon'), D=new Map(W.map(w=>[w.word,w])), d=L.dictionary(W,{strict:true,mods:['logic','math','speech']})
let lessons=[], exs=[],vocab=new Map(),fails=0
function voc(l){return l.split(' ').map(k=>{let [a,w,z]=k.match(/^([a-z]+):(.+)$/);z=z.replaceAll("_"," ");if(!D.has(w)&&!['na','ni','ne','no','nu'].includes(w))throw Error(w);if(!vocab.has(w))vocab.set(w,z);return [w,z]})}
function ex(lab,text,gloss,zh,n){
 const toks=text.match(/(?:[^ 「]|「[^」]*」)+/g),gs=gloss.split(' '),i=exs.length, alt=lab==='Dialogue'||(lab==='Answer'&&n===18),frag=lab==='Fragment'
 let mode='single',result
 try{
 if(toks.length!==gs.length)throw Error(toks.length+' tokens vs '+gs.length+' gloss')
 const ast=S.sentences(text).map(S.parse)
 mode=alt?'dialogue':frag?'fragment':ast.length>1?'passage':'single'
 result=ast.length>1?L.discourse(ast,d,{alternate:alt}):L.translate(ast[0],d,{fragment:frag})
 if(result.diagnostics?.length)throw Error(result.diagnostics.join(' '))
 if(process.argv.includes('--logic'))console.log(n,text,result.compact.slice(0,175))
 }catch(err){fails++;console.log('ERROR',n,text,err.message)}
 if(!zh||!gloss||!text)throw Error('Missing gloss or translation '+text);let rec={logic:result?.compact,lab,text,gloss,zh,mode,i,n};exs.push(rec);return rec
}
for(let block of read('lessons.txt').trim().split(/^# /m).slice(1)){
 const [head,story,...lines]=block.trim().split('\n'), [title,goal,vs]=head.split('|'),n=lessons.length+1,l={title,goal,words:voc(vs),n,story,a:[],b:[],c:[]};lessons.push(l)
 let part=l.a
 for(let line of lines){let [a,b,c,e,f]=line.slice(1).trim().split('|')
 switch(line[0]){
 case '>':part.push(ex(a,b,c,e,n));break
 case '=':l.h=a;l.intro=b;part=l.b;break
 case '!':l.logic=a;l.explain=b;break
 case '?':l.q={ask:a,opts:[b,c],right:+e-1,why:f};break
 case '+':l.write={ask:a,ans:ex('Answer',b,c,e,n)};break
 default:if(line.trim())l.c.push(line.split('|'))
 }}
 if(!l.write||l.c.length!==2||!l.logic||!l.q)throw Error(n)
}
console.log({lessons:lessons.length,exs:exs.length,vocab:vocab.size,fails})
if(fails)process.exitCode=1
module.exports={lessons,exs,vocab,D,base,read,voc,ex}


