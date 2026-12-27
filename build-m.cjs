'use strict'
// 首页的教学入口必须在脚本不可用时也能阅读。正文和站内旧链接共用同一个渲染函数。
const fs=require('node:fs'),path=require('node:path')
const {renderBook}=require('./m/material.js')
function lessonPage(){
 const home=fs.readFileSync(path.join(__dirname,'m/index.html'),'utf8').replace(/\r\n/g,'\n')
 const head=home.slice(0,home.indexOf('<main'))
  .replace('<title>','<title>八课入门 · ')
  .replace('href="learn.html"','aria-current="page" href="#top"')
  .replaceAll('href="#','href="index.html#')
  .replace('href="index.html#top"','href="#top"')
  .replace('<body>','<body id="top">')
 const view=renderBook('learn','index.html')
 return head+`<main class="wrap">
<div class="bookhead row spread"><div class="tag">简明教材　/　八课入门</div><a href="#s9">查看速记 ↓</a></div>
<div class="bookgrid"><aside id="toc" aria-label="目录">${view.toc}</aside>
<article id="pages">${view.body}</article></div>
</main><footer class="wrap row spread"><span>素理语 · 记形差分</span><a href="index.html">首页</a><a href="#top">回到目录 ↑</a></footer>
</body></html>
`
}
function build(){fs.writeFileSync(path.join(__dirname,'m/learn.html'),lessonPage())}
module.exports={build,lessonPage}
if(require.main===module)build()
