# Suli 素理语

[首页](../README.md) · [English](../en/README.md) · [中文版网站](https://hydro-cyanide.github.io/Suli/?lang=zh)

[互动教材](textbook/README.md) · [教材 PDF](textbook/Suli-Story.pdf) · [速查表](cheatsheet.html) · [速查表 PDF](cheatsheet.pdf)

[核心语义 · 四页](core.html) · [语义 PDF](Suli-core.pdf) · [关系从句与量化练习](relative.html)

![Suli · 用之简，解之严](assets/Suli.png)

Suli 以同一套组合法表达日常陈述、问答、叙事和形式推理。读一个句子时，先找每一组的第二项，再把其余各项依次交给它。

~~~text
wi poda yu                    我看见你。
wi poda gatu                  我看见至少一只猫。
gatu lufu fisa                有猫吃鱼。
wi hiso habiufagi             我画了两只蝴蝶。
wi poda yu ni febi            我曾见过你。
~~~

打开 [Suli.html](Suli.html) 即可离线输入、查词和查看解析结果。页面从“我看见你”开始。选择“日常短句”可练习读书、吃饭、感知和动作等表达。选例后可继续改写，切换模组，比较词序、分组和解释的变化。在“词典”页按词形、数学与逻辑符号、释义或助记来源搜索，可勾选“仅看有助记的词”。点选词条即插入原来的光标位置。

“分词与词义”只显示基本义。点击已登记的词可在词典中查看完整释义和论元顺序。点“返回解析”可回到原句。

ni 先关闭最近的 na。若没有待闭组，它把本句此前的全部项收成一组，前面至少两项，后面还须有新项。句末可省 ni。展开“解析细节”可查看补全的分组。

“解析设置”收纳模组、严格检查与话轮选项。多句时勾选“语篇”，可用句号、叹号、换行或 ne 分句。“语法速查”收录常用结构及示例。

## 阅读与使用

[日常与网络用语](DAILY.md) 归纳常用搭配。[基础概念对照](FOUNDATIONS.md) 可按场景查找词形和例句。

| 目的 | 入口 |
|---|---|
| 从例句开始学习 | [入门](GUIDE.md) 从一个动作读到一段对话 |
| 查阅完整语言设定 | [SULI.md](SULI.md) 自含音系、词法、句法、形式语义、语言领域、元语言、解析器接口与定义附录 |
| 了解一个词怎样用 | [分类词典](LEXICON.md) 按主题并列相关词，给出签名、符号或简式、义项、参数顺序和助记来源。逐词用例与结果见 [用例表](USAGE.md) |
| 排序或筛选词汇 | [LEXICON.tsv](LEXICON.tsv) 按用途、学习分层和解释机制检索 |
| 对照完整推导 | [例句集](EXAMPLES.md) 含 312 组例句、语篇与对话，编号与网页一致 |
| 运行或扩展 | [命令行](cli.js)、[源码页面](index.html) 和规范 §7–8 |

语言规范与词典均以当前实际拼写为准。逻辑式中的普通词符号直接使用词形。解释码用于登记和定义，不用在句中读出。一般模式保留普通组合。logic 展开逻辑、量化、时体、转述和回指，math 展开数学，speech 处理交际人称、言语行为与回应。网页示例启用逻辑和数学，交际例另开双人轮换。命令行和 API 由调用者选择模组。

## 命令行

在解压后的本目录使用 Node.js 24，无需安装依赖。以下命令分别查看应用树、量词作用域、跨句回指和对话。

~~~sh
node cli.js --syntax "wi poda yu"
node cli.js --strict --mod logic,math --full "na ye tehu ni soma na buku tomi"
node cli.js --strict --mod logic --discourse "wi poda na gatu liyu hoti ne hoti biye."
node cli.js --dialogue "na ye fupe biye ni pahe. oLuma dola."
~~~

## 文件与数据

标志与字标在 [assets](assets/) 中。网页使用青花配色，底色 #F1F5FC、字色 #193876、点色 #356CDF。

自定义模组导出为 suli-mod/1，导入仍接受旧版模组格式。

## 数据与维护

- [data/words.json](data/words.json) 为可导入的全词典。重载全表时用 `--empty --dict data/words.json`。根目录的示例词包在附录 D 中说明，切勿同时叠加同名定义。浏览器的自定义词条需另行导出保存。
- [data/rules.json](data/rules.json) 收录解释码和语义模板。直接写在词条上的模板见词典的 expand 字段。[data/usage.jsonl](data/usage.jsonl) 每个实词一条，[data/examples.jsonl](data/examples.jsonl) 每个编号一条，包含原文、参数、树与结果。机器可读的参照数据不作词包载入。
- 修改规范正文使用 spec/01–05。内置词定义在 lexicon.js，助记提示在 mnemonics.js，来源及署名见 [助记说明](SOURCES.md)，分层在 spec/levels.json，逐词例在 frames.js，成组用例在 examples.js。程序模块分工见规范 §8.3。
- 运行 `node build.js` 生成规范、词典、例句集、数据和离线单文件。再执行 `node --test` 与 `node build.js --check`。测试覆盖逐词与整句复算、词典重建、分组与作用域、模组定义、话轮和离线页面交互。

单独阅读 SULI.md 即可了解规范。要独立运行、验证或继续开发，请保留整个目录。
