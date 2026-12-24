(()=>{
 process.chdir(__dirname)
 const fs=require('fs'),path=require('path'),{lessons,exs,vocab,D,read,base,extras,acts,additional,ex}=require('./extra.cjs'),art=require('./art.cjs'),{draw,kid,cat,mail,boat,book,lamp,radio,tower,g,c,r,ln,ink,blue,amber,navy,coral}=art;
 const pad=n=>('0'+n).slice(-2),esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),mini=(fig,y=10,scale=1,x=0)=>`<svg class="mini" viewBox="-136 -120 272 268" aria-hidden="true">${g(x,y,scale,fig)}</svg>`,logo='data:image/svg+xml;base64,'+fs.readFileSync(base+'/assets/Suli-logo.svg').toString('base64')
 let pages=[],nav=[],page=(id,tag,title,body,cls='')=>{
 let i=pages.length+1;
 pages.push(`<article id="${id}" class="page ${cls}" data-title="${esc(title)}"><div class="folio"><a href="#toc">Suli　/　雾港的第四盏灯</a><span>${tag}</span></div>${body}<div class="foot"><span>素理语故事课　·　${title}</span><b>${pad(i)}</b></div></article>`);return i}
 function cv(e,short=false){
 let words=e.text.match(/(?:[^ 「]|「[^」]*」)+/g),gl=e.gloss.split(' '), f=e.logic?.replaceAll('Speaker(u1)','我').replaceAll('Addressee(u1)','你').replace(/famo°\(Text\("(\w+)"\)\)/g,'$1').replace(/x(\d+):e\./g,'x$1 ').replaceAll('°','')||''
 let math=!short&&e.n>=3&&e.mode==='single'&&f.length<60&&!/Greet|Thank|Amusement|Farewell|Assert|Speaker|Addressee|u1|λ|⟩|Answer|Confirm|Welcome|Deny|Repeat|Apolog|Acknow|Affirm|Request|Surprise/.test(f)
 return `<button class="ex ${short?'short':''}" data-e="${e.i}" aria-label="解析 ${esc(e.text)}"><span class="role">${e.lab}</span><span class="phrase">${words.map((w,j)=>`<span class="pair"><b>${esc(w)}</b><span>${gl[j].replaceAll('_',' ')}</span></span>`).join(' ')}</span><span class="readout"><span>${esc(e.zh)}</span>${math?`<code>${esc(f)}</code>`:''}</span><span class="go">↗</span></button>`
 }
 const wordline=arr=>`<div class="lex">${arr.map(([w,z])=>`<button data-word="${w}"><b>${w}</b> ${z}</button>`).join('')}</div>`
 const heading=(pre,title,sub='')=>`<div class="kicker">${pre}</div><h1>${title}</h1>${sub?`<div class="sub">${sub}</div>`:''}`
 const par=(h,z)=>`<section class="block"><h3>${h}</h3><p>${z}</p></section>`,row=(h,z)=>`<div class="note"><strong>${h}</strong><p>${z}</p></div>`
 const trio=(a,b,t)=>`<div class="profile">${mini(a,22,.76)}<div><h3>${b}</h3><p>${t}</p></div></div>`
 page('cover','','开卷',`<div class="coverHead"><img src="${logo}" alt="Suli"><span>素理语故事课　/　起步篇</span></div><div class="hero">${draw(0)}</div><div class="coverName"><div class="kicker">THE FOURTH LIGHT　 /　 A SULI MYSTERY</div><h1>雾港的第四盏灯</h1><p>三座塔，四盏灯。一封信在等谁来拆？</p></div><div class="seal">雾港<br>邮局</div><div class="coverEnd"><a href="#toc">六幕　·　24 课　·　零基础起读　 →</a><strong>用之简，解之严</strong></div>`,'cover')
 page('people','出航前　01','人物小传',heading('寄往雾港的一封信','请你来值一次夜班')+`<p class="lead">收件人栏只写着“看见第四盏灯的人”。你是今天来帮忙的新同事。不开信，怎样找到收信人？先认识柜台两边的几位。</p>`+trio(kid(false),'露玛　oLuma　/　见习邮差','帽子里总别着一支铅笔。遇到大话，她的习惯是问“能画一幅图，让前半句是真的，后半句却错了吗？”')+trio(kid(true),'托玛　oToma　/　修理师','能听出一颗松螺丝藏在哪只钟里，却常常听到半句话就出门。最怕别人请他把推理从头讲一遍。')+trio(g(0,-39,.9,cat),'米托　oMito　/　不领薪水的职员','一只胸口有块白毛的黑猫。每天九点准时到岗，八点五十分开始要求午饭。唯一拒绝分类的邮件是鱼。')+trio(g(0,13,.91,art.captain),'塞拉　oSela　/　夜航船长','从不轻易说“一定”。她把一段录音、一本日志和一盏有缺口的铜灯留在了不同地方。')+row('你的工具','一张纸、两支颜色不同的笔、四颗纽扣。跟着露玛画图，用纽扣数物件，用两种颜色标记“亲眼见到”和“别人告诉我”。'),'people')
 page('toc','出航前　02','航程目录',heading('目录　 /　按课跳转','从柜台到海面')+`<div class="contents">${acts.map(([name],i)=>`<section><a class="actlink" href="#act${i+1}">第${'一二三四五六'[i]}幕　${name}<b>${pad(5+i*10)}</b></a>${lessons.slice(i*4,i*4+4).map(l=>`<a href="#l${l.n}"><span>${pad(l.n)}　${l.title}</span><small>${pad(6+i*10+2*((l.n-1)%4))}</small></a>`).join('')}<a class="rev" href="#r${i+1}">回港练习与解答 <small>${14+i*10}</small></a></section>`).join('')}</div>`+`<div class="endlinks"><a href="#use">学习路线　04</a><a href="#x1">十五讲选修　65</a><a href="#case">结业案卷　80</a><a href="#v1">词汇索引　82</a></div>`,'toc')
 page('use','出航前　03','怎样使用这本书',heading('从零开始','先把手指放在蓝字上')+`<p class="lead">素理语是一门句法简单、语序自然的逻辑语言。你不需要先学语法术语。先把蓝色的词念出来，猜谁在做什么，再往下看。</p>`+cv(lessons[0].a[1])+par('第一遍听自己的声音','蓝色是原句。每个词下方是贴着原顺序的释义，也叫 gloss。再下一行是顺畅的中文。小圆点“·”隔开同一项里的成分，开组、收组、回括标出结构。中文为顺口而加的“一只、了、在”未必是原句明说的数量或时态。')+par('第二遍拿走一块','每课用约二十分钟。先读故事和例句，在句子里换一个人或一件物品，再读讲解。次页做一次判断，合上答案独立说一句。每四课翻到回港页查解答。当天、次日、三天后各遮住一次词义。')+par('第三遍才看符号','解析器里的 biye°(x) 读作“x 睡觉”。小圆圈收起了 ∃r biye(r,x)，即至少有一次 x 的睡眠。x 是谁，r 是哪一次。都不用念。书中浅色公式常连 ° 一起省去。第 13 课和选修 7 会用上 r。')+par('在网页版做实验','点整条例句，在随书解析器里看分词、分组和逻辑。多句连同前文送入，双人对话自动轮换。改一个词再按解析。点词汇可查义或复习。两版页码相同，离线也能读。')+row('一次只解决一个问题','读不懂长句，先找 na 和 ni 圈住的短句。记不住单词，就回想它第一次出现时，谁拿着什么。不要急着记住所有符号。'))
 const pins=[mail,book,cat,tower,gull(),book,lamp,radio,book,book,cat,boat,lamp,lamp,tower,radio,radio,kid(true),lamp,gull(),tower,boat,mail,cat]
 function gull(){return ln('M-121 0Q-63-41 0 39Q61-40 121 0',navy,16)}
 function sketch(l){
 if([9,16,20].includes(l.n)){
 const t={9:['读者','读红书','读蓝书','有书读','甲','是','否','是','乙','否','是','是'],16:['先前 → 现在','无 → 有','有 → 有','无 → 无','有 → 无','选词','mage','seko','gewo','mese'],20:['P','真','真','假','假','Q','真','假','真','假','P → Q','真','假','真','真']}[l.n],width=l.n===9?4:5
 return '<div class="diagram" style="--columns:'+width+'">'+t.map((z,i)=>'<span class="'+(l.n===20&&i%5===3?'contra':'')+'">'+z+'</span>').join('')+'</div>'
 }
 let j=l.n-1,a=pins[j],shape=mini(a,a===tower?85:a===cat?-14:20,a===tower ? .69 : a===cat ? .65 : a===book ? .52 : a===boat ? .62 : a===pins[17] ? .69 : .92)
 let parts=['我|看见|你','谁给|给什么|给谁','对象 e|性质 N|命题 p','灯|至少一个|一项','先收组|再判断|到句界','词根|连接|词根','0 1 2 3 4|5 6 7 8 9','少于三|正好三|多于三','先挑人|再找书','画中形象|现实原型','首次引入|保留标签|再次提及','名称 o|实词 a|文本 e','开箱 r|工具|地点','动工|进行中|达到终点','先否定|再定位','先前|现在','原说者|原听者|当前叙述者','提问|回答','可能|必然','前提 P|结论 Q','分组|运算|核对','固定一盏|检查每人','灯罩|位置|时间','看见灯|见习邮差|收信人'][j].split('|')
 const arrows=[0,1,2,3,4,8,10,13,14,17,19,20,21].includes(j)
 return `<div class="strip">${shape}<div class="stages">${parts.map(w=>`<b>${w}</b>`).join(arrows?'<span>→</span>':'<span>·</span>')}</div></div>`
 }
 acts.forEach(([title,lead,prompt,review,task,goal,old],i)=>{
 const act=i+1,k='第'+'一二三四五六'[i]+'幕',ls=lessons.slice(i*4,4*i+4)
 nav.push([k+'　'+title,'act'+act])
 page('act'+act,k+'　/　启程',title,`<div class="hero">${draw(act)}</div>`+heading(k+'　 /　 '+pad(i*4+1)+' — '+pad(i*4+4),title)+`<p class="lead">${lead}</p>`+row('先看图，别急着往下翻',prompt)+`<div class="itinerary">${ls.map(l=>`<a href="#l${l.n}">${pad(l.n)}　${l.title}</a>`).join('')}</div>`,'plate')
 ls.forEach(l=>{
 nav.push([pad(l.n)+'　'+l.title,'l'+l.n])
 const title=l.title
 page('l'+l.n,k+'　/　'+pad(l.n)+' A',title,heading('第 '+pad(l.n)+' 课　　读故事',title,l.goal)+`<p class="story">${l.story}</p><div class="examples">${l.a.map(e=>cv(e)).join('')}</div>`+l.c.map(([h,v])=>par(h,v)).join('')+`<div class="target"><h4>本课词袋　/　先认，再用</h4>${wordline(l.words)}</div>`,'lesson')
 page('b'+l.n,k+'　/　'+pad(l.n)+' B',title,heading('第 '+pad(l.n)+' 课　　动手试',l.h)+sketch(l)+`<p>${l.intro}</p><div class="examples">${l.b.map(e=>cv(e)).join('')}</div>`+row(l.logic,l.explain)+`<div class="work"><h3>01　${l.q.ask}</h3><div class="opts">${l.q.opts.map((x,j)=>`<button data-q="${l.n}" data-choice="${j}"><b>${'AB'[j]}</b>　${x}</button>`).join('')}</div><p class="feedback" aria-live="polite"></p><h3>02　${l.write.ask}</h3><div class="rule"></div><div class="wlinks"><a href="#ans${l.n}">查第 ${14+i*10} 页解答 ↗</a><button data-task="${l.n}">自己写一句，打开解析器</button></div></div>`,'practice')
 })
 page('r'+act,k+'　/　回港',review,heading(k+'　　复习与解答',review)+`<p>${task}</p>${wordline(old.split(' ').map(w=>[w,vocab.get(w)]))}<div class="answers">${ls.map(l=>`<div id="ans${l.n}"><h3><a href="#b${l.n}">${pad(l.n)}　${'AB'[l.q.right]}　</a>${l.q.why}</h3>${cv(l.write.ans,true)}</div>`).join('')}</div>`+row('离港前自查',goal),'review')
 })
 extras.forEach((it,i)=>{
 nav.push(['选修 '+(i+1)+'　'+it.title,'x'+(i+1)])
 page('x'+(i+1),'语言实验室　/　'+pad(i+1),it.title,heading('选修 '+(i+1)+'　　'+it.goal,it.title)+`<p>${it.intro}</p>`+it.rows.map(o=>typeof o==='string'?`<p>${o}</p>`:cv(o)).join('')+row(it.ask[0],it.ask[1]),'extra')
 })
 const line=(text,gloss,zh)=>cv(ex('日志',text,gloss,zh,31))
 nav.push(['结业案卷','case'])
 page('case','结业　/　任务','最后一艘渡船',heading('独立阅读　　满分 10 分','最后一艘渡船')+`<p class="story">第二天，塞拉留下四条记录。请先遮住中文，把你能肯定的事实写在纸上。每张记录单独解释。最后一条是电台两轮对话。</p>`+line('Wi poda na bote liyu hoti. Hoti subi.','我 看见 开组 船 引入 甲 甲 蓝','我看见一艘船。它是蓝的。')+line('Wi kimi liluifagi.','我 寻找 灯·连·二','我的寻找目标是两盏灯。')+line('Wi poda na pihe sowa kayo.','我 看见 开组 塔 至多 三','我看见至多三座塔。')+cv(ex('对话','Yu poda oMela ni pepu. Gihu.','你 看见 名·Mela 回括 问是否 否定','你看见梅拉号了吗？没有。',31))+par('01　找证据　/　4 分','记录能保证有一艘蓝船吗？能保证真有两盏目标灯吗？能保证至少有一座塔吗？第二位说话人承诺了什么？每个判断说明理由。')+par('02　写电报　/　4 分','写两句。第一句说昨天有一刻我看见至少两盏灯。第二句报告托玛说他自己在寻找一封信。时间和目标各不得移出应有的范围。')+par('03　推理　/　2 分','假设看见梅拉号就能看见灯。知道某人看见了灯，能否认定他看见了梅拉号？请给出一个具体场景。'),'extra')
 page('finish','结业　/　核对','值夜员的回信',heading('自评　　逐条对照','值夜员的回信')+par('01　判断和理由各半分','① 能。甲那枚书签把两句扣在一起。② 不能。目标里的数量不保证有实物。③ 不能。上限三也容许零。④ 回答者否认自己看见梅拉号，没有否认存在那艘船。')+par('02　每句两分，词序一分，范围一分','下面给一种写法。先找出两个 ni 分别收了哪一组。第二句里的 fami 要回到托玛那一次说话。')+line('Wi poda na lilu fida fagi ni ni malo.','我 看见 开组 灯 至少 二 收组 回括 昨天','昨天某时我看见至少两盏灯。')+line('oToma sewi na fami kimi duhe.','名·Toma 转述 开组 原说者 寻找 信','托玛说他自己在找信。')+par('03　结论一分，反例一分','不能。码头上有人拎着灯经过，梅拉号仍在雾外。此时看见灯为真，看见船为假，原条件并未失败。')+row('把错题变成下一次出航','8–10 分，试写四句自己的夜班日志。5–7 分，回来重读第 9、10、15、17 课。0–4 分，和伙伴重演开场，再完成第 4、7、11 课。分数用来找复习入口。')+par('编写与版本','依照随附的素理语现行规范与解释器编写，四读 sahu。故事、插画和人物均为教学创作。例句启用逻辑、数学、交际模组，教学简式省略细节。选修的试验词不属于内置词典。'),'extra')
 const vs=[...vocab].sort((a,b)=>a[0].localeCompare(b[0])).map(([w,z])=>{let l=lessons.find(it=>it.words.some(a=>a[0]===w)),q=extras.findIndex(it=>it.words.some(a=>a[0]===w)),id=l?'l'+l.n:q>=0?'x'+(q+1):({kolo:'l7',molo:'x4',sawo:'x4',piwi:'x4',lewe:'l18',fimo:'l18',lagu:'l18',gihu:'l18'})[w];return [w,z,id,D.get(w)?.gloss||z]})
 nav.push(['词汇索引与自测','v1'])
 const chunks=Math.ceil(vs.length/44), perPage=2*Math.ceil(vs.length/(2*chunks))
 for(let k=0;k<chunks;k++){
 let sub=vs.slice(perPage*k,perPage*(k+1))
 page('v'+(k+1),'随身词袋　/　0'+(k+1),'词汇索引',heading('词汇索引　　'+vs.length+' 项　 /　 课号 X 代表选修',sub[0][0]+'   —   '+sub.at(-1)[0])+`<div class="lexgrid">${sub.map(([w,z,id])=>`<div><button data-word="${w}"><b>${w}</b> ${z}</button><a href="#${id}">${id.replace('l','').toUpperCase()}</a></div>`).join('')}</div><p class="sub">遮住一边来认词，再用它说一句。答错的词明天先练。短释只帮助回忆，论元顺序和适用条件请看词典。</p>`,'index')
 }
 if(pages.join('').includes('undefined'))throw Error('Undefined text');if(process.exitCode)throw Error('invalid')
 const payload={vs,nav,items:exs.map(e=>[e.text,e.mode]),qs:lessons.map(l=>l.q),parser:fs.readFileSync(base+'/Suli.html').toString('base64')}
 const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>雾港的第四盏灯 · Suli 素理语故事课</title><style>${read('book.css')}</style></head><body><nav><a href="#cover"><img alt="Suli" src="${logo}"></a><button id="menu">目录</button><button id="study">背词</button><button id="mask">遮译文</button><button id="check">解析器</button><button id="print">打印</button><span id="count"></span></nav><main>${pages.join('\n')}</main><dialog id="pop"><header><strong id="dialogTitle"></strong><button id="dismiss" aria-label="关闭">关闭 ×</button></header><div id="panel"></div><iframe hidden title="Suli 解析器"></iframe></dialog><script>const DATA=${JSON.stringify(payload).replaceAll('<','\\u003c')};\n${read('reader.js')}</script></body></html>`
 fs.writeFileSync('../index.html',html)
 fs.writeFileSync('../trial.json',JSON.stringify([{word:'bupi',type:'N',gloss:'值班灯（教学试验用）'}],null,2))
 console.log('Pages',pages.length,'exs',exs.length,'words',vocab.size,'links',vs.filter(v=>!v[2]),'html',html.length)
})()
