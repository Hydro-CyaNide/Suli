## 8　解析器与数据接口

### 8.1　可运行入口

运行目录取工作包根目录，UTF-8。只依赖现代 Node.js 内建模块，交付时用 Node.js 24 验证。`Suli.html` 是已内嵌词典、解析器、样式和例句的离线网页。`index.html` 直接引用各源文件。解析页展示分词、词义、句法树与逻辑式。“解析细节”在有省略时显示补全分组，还可查看一般式、定义和 JSON。词典页可以试填模板、导入和导出。网页初始例句为 wi poda yu，选例时启用 logic 和 math，交际组还启用 speech 与双人轮换。“解析设置”可以开关模组，词典页可以按符号、词形、释义或助记来源检索，也可登记实词。符号与简式仅供查阅，点选时插入词形。CLI 和底层 API 在未指定时使用空模组集。自定义词条取自当前浏览器存储，不自动写回项目。要在另一对话或设备继续使用这些词条，另附导出的 JSON。

~~~sh
node cli.js --syntax "wi kupo yu bobe"
node cli.js --syntax --json "wi poda yu ni febi ni goko"
node cli.js --empty --json "wi kupo yu bobe"
node cli.js --strict --mod logic,math --full "na fagi sado kayo ni losa musa"
node cli.js --strict --mod logic --discourse "wi poda na gatu liyu hoti ne hoti biye."
node cli.js --strict --mod logic --discourse "nane wi poda na gatu liyu hoti ne hoti biye neni"
node cli.js --dialogue --json "na na yu biye ni goko ni pepu. lewe."
node cli.js --dict math-demo.json --mod math "fagi lapu kayo musa"
node cli.js --empty --dict data/words.json --mod logic,math "ye tehu biye"
~~~

- 输入取命令行剩余文字或标准输入。`--syntax` 只加载 syntax.js。`--empty` 不加载内置词典。`--dict 文件` 可重复，`--mod` 或 `--mods` 可重复或用逗号连接。`--strict` 与 `--fragment` 的边界见 §3。
- 默认按 records 每行一条独立记录，`--discourse` 改为一个语篇，不能和 `--fragment` 同用。`--dialogue` 含语篇、speech、logic、alternate，可另开 math。`--mod speech,logic --discourse` 保留未指定的参与者。
- 默认显示简写，`--compact` 同默认，`--full` 显示完整式。`--oral` 输出口语转写。`--json` 每条记录一行，包含 source、ast、tree、full、oral 及语义结果。语篇的 ast 是数组。词典配置或句法、严格语义错误导致非零退出，批处理按可分出的记录继续，warnings 和 diagnostics 本身不等同于进程失败。

~~~js
const S = require('./syntax'), L = require('./semantics');
const words = require('./lexicon');
const rows = L.unpack(require('./speech-demo.json'));
const d = L.dictionary([...words, ...rows], {mods:['logic','math','speech'], strict:true});
const ast = S.parse('biye paka');
const single = L.translate(ast,d,{fragment:false});
const seq = S.sentences('biye paka. muwi.').map(S.parse);
const r = L.discourse(seq,d,{participants:[['甲','乙'],['乙','甲']]});
console.log(S.tree(ast), S.spell(ast,false,'oral'), single.compact);
console.log(L.render(r.logic,false), r.turns[1].replyTo, L.render(r.turns[1].undertaking,true));
~~~

`S.tokenize(source)`、`S.parse(source)`、`S.tree(ast)`、`S.spell(ast,nested=false,mode='written')`、`S.quoted(value)`、`S.spoken(value)`、`S.sentences(text)`、`S.records(text)`。独立感叹短式在 S.sentences 中保留末标点，在 S.tokenize 中还原为对应的长式。AST 的 start、end 是相对当前输入的 UTF-16 半开区间 [start,end)，起点从零计。单项组折叠后取子项范围。错误 offset 从零计，报错位置显示为 offset+1。规范写回按参数一、中心、其余参数排序，嵌套 apply 显式包 na…ni。比较改写前后的树时忽略偏移和原空白。

可直接把原文交给 `L.discourse(text,d,options)`。只分析句法时用 `S.passage(text)`，返回不含段界的 lines，有段界时另附 layout，按顺序列出 na、ni 和从零开始的句子索引。对 lines 逐句调用 S.parse 得到 asts 后，将 layout 传给 `L.discourse(asts,d,{layout})` 或 `S.spellPassage(asts,layout,mode)`。S.sentences 只作一般分句。语篇 JSON 的 layout 与 ast 分开，段落最多嵌套 64 层。

`L.signature(s)` 返回 flat 数组。`L.codes` 提供解释码及可用模板。`L.unpack(pack)` 展开词包。`L.dictionary(entries,{mods,strict})` 产生 Map，含 mods、strict、available，各记录有 entry、sig、enabled、instances、template、value。value 是可调用值，交换数据用词条本身。`L.translate(ast,dict,options)`、`L.discourse(asts,dict,options)`、`L.render(logic,compact=false)` 用法如上。`L.counting(ast,d)` 只规整数词中心。`L.elaborate(ast,d)` 自底向上处理各组，按 fold 归并同组实参，给连续比较和共享主项分配参数位置，并根据登记签名补入存在量词和目标描述。网页与 CLI JSON 在分组变化时另列 semanticTree，展示该树的前缀表示。补入词取原参数末端的零宽位置，原文、口语和句法树不变。运行参数不改变原 AST。API 的 alternate 只分配角色，模组另由 d 明确启用。

语义预处理 L.elaborate 在性质受一元命题算子修饰的组上标记 pointwise: true。它不改动源码位置或句法树。

`S.parseDetails(source)` 返回 {ast,brackets}。ast 与 `S.parse(source)` 相同。brackets.prefix 依次列出触发句首回括的 ni 起点，brackets.suffix 按从内向外的闭合次序列出在句末补闭的 na 起点。位置均相对于输入分句，按 UTF-16 从零计。brackets.restored 只补两端的分组标记，保留原有的紧缩、名字和引文。补出的 na 不占用原文偏移。回括组从首个记号开始，到触发的 ni 结束。网页、CLI 的 JSON 和逐词用例数据在有省略时包含按句排列的 brackets 数组。

**文本转换**　S.spell 的 mode 取 written 或 oral。S.frameOf(value,role,oral=true) 接受 text、name、loan。书写模式把名称展开为 famo，规范拼写借词可用 nua「…」。口语模式在能逐字还原时优先使用两拍短式，其余合音系的词体用 no 长式。值中实际含有空格时走原样引用。原样引文界标不足时保留书面引文。

### 8.2　可机读结构

~~~text
AST ::= {kind:"word",text,start,end,[loan]}
      | {kind:"text",value,start,end}
      | {kind:"apply",head:AST,args:AST[],start,end}

Result ::= {type, logic, formula, compact, referents,
            [status,general,inferred,expanded,mods,warnings],
            [turns,diagnostics]}
Turn ::= {id,kind,[speaker,addressee,content,question,replyTo,answeredBy,
          commitment,undertaking,pending]}
~~~

`logic` 是解析后结构，`formula=L.render(logic,false)`，`compact=L.render(logic,true)`。树以 op 判别，子节点按 args 顺序存储。以下是字段和构造约定，精确样例见 data/examples.jsonl、data/usage.jsonl。JSON 序列化后可重新渲染。

| op | 结构 |
| --- | --- |
| name、variable、participant、text、numeral | value，类型标记 sort 按节点提供。numeral.value 为字符串，非十进制有 radix |
| call | symbol、args、sort。普通关系原子可带 instance=true。原子首项 r，图关系另有末项 v |
| notation、custom | notation 有 code、args。custom 有 mod、symbol、style、sort、args，具名词可有 word |
| all、some、one、iota、lambda、set | args=[变量,体]，分别为 ∀、∃、∃!、ι、λ、集合抽象。普通值词的 iota 带 lexicalTerm |
| eq、and、or、if、iff、not、content | 分别为 =、∧、∨、→、↔、¬、⟨ ⟩。后两种一元，其余二元 |
| app、application | 高阶变量的应用，或无法类型化时保留的原始应用。首项为被应用者 |
| at、presuppose、mayOn | 参数依次为 [时间,p]、[背景,p]、[依据,p] |
| act、reply | kind、sort=a、sorts、args=[说者,听者,…内容,可选显式目标]，可附 explicit、replyTo、pending |
| manner、topic、focus、aside、history | 方式名 kind 加主行为、被标记项、[旁注,行为] 或带 query/local 的历史查询。可消解的历史查询替换成 name |
| dialogue、sequence | 有序 args。dialogue 另有共享变量 bindings。sequence 不主张行为之间存在逻辑合取 |
| intro、ref、weakEvery、scope 及 forward 标记 | 动态解释节点与正文接续标记，按 §4.3 消解 |

简写只折叠局部实例、图关系输出和规定的记号。`∃r P(r,ā)` 在原子标有 instance 且 r 未在其余参数出现时显示 P°(ā)。共享实例的合取仍保留 r。`¬◇[B]¬P` 可显示为 □[B]P，通用、认识、规范、情境依据的简写标签依次为空、ᴱ、ᴰ、ᶜ。省略信息时以 logic 树为准。语篇承诺在 turns，不能只读 compact 判断回应的全部含义。

### 8.3　维护入口与一致性

| 工作 | 编辑源 |
| --- | --- |
| 词法、引用、分组、写回 | syntax.js，保持独立 |
| 词形、类型、释义、用例与助记 | lexicon.js、frames.js、mnemonics.js，普通词与特殊词使用同一入口 |
| 类型、最简推断、实例、量化、组合、渲染 | terms.js · kernel.js · semantics.js |
| 签名与实例槽由 terms.js 提供，kernel.js 负责通用组合。semantics.js 装配标准定义。评价维度、参照点与范围由数据声明，裸命题不自动定位现在。 | domains.js · tam.js |
| 词包、模板编译、中缀、语境及拼写 | registry.js、infix.js、metalanguage.js |
| 逻辑、数学、时间情态、言语行为、动态回指 | operators.js、domains.js、tam.js、speech.js、anaphora.js, discourse.js |
| 例句和测试 | examples.js、各 *.test.js、context-fixtures.json、spec/reading.json |
| 前端 | cli.js、index.html、style.css、app.js、editor.js |
| 现行材料和生成 | spec/01…05 为正文，spec/native.json 为引擎操作释义，spec/levels.json 为词汇分层，分组以 lexicon.js 为准。build.js 生成 symbols.js（词典显示用的符号与简式）、spec/topics.json、合订本、分类词表、数据、例句和单文件网页 |

生成步骤为 `node build.js`，验证用 `node --test` 和 `node build.js --check`。派生件由同一套本地源重建，禁止把派生词典再次追加到已加载的内置词典。若输入只有本文件，可据下列附录复原词条、查所有操作、推演或设计新定义。实际运行和源代码级改动需工作包。规格不含版本演化、待实现的候选语法或个人浏览器私有词库。
