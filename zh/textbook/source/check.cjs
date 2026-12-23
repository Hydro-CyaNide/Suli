const fs=require('fs'),http=require('http'),path=require('path'),{spawn}=require('child_process')
const tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'suli-proof-'))
require('./audit.cjs')(tmp)
let html=fs.readFileSync(tmp+'/check.html','utf8').replace("document.body.innerHTML='<pre>'+JSON.stringify(errs)+'</pre>'","await fetch('/check',{method:'POST',body:JSON.stringify(errs)})")
let server=http.createServer((req,res)=>{
 if(req.method==='POST'&&req.url==='/check'){
 let output='';req.on('data',s=>output+=s);req.on('end',()=>{console.log(output);res.end('ok');server.close();stop(0)})
 }else{res.setHeader('Content-Type','text/html;charset=UTF-8');res.end(process.argv[2]&&req.url==='/'?'<iframe width="'+Number(process.argv[2])+'" height="830" src="/inner"></iframe>':html)}
})
let b;function stop(n){if(b)b.kill();process.exit(n)}
server.listen(0,'127.0.0.1',()=>{
 b=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-background-networking','--user-data-dir='+tmp+'/measure','--window-size='+(process.argv[2]||'1400')+',1040','http://127.0.0.1:'+server.address().port+'/'],{windowsHide:true,stdio:'ignore'})
 setTimeout(()=>{console.log('timeout');stop(1)},38000)
})
