# Suli 素理语｜语言规范与形式语义

**Simple in Use, Logical in Interpretation**　用之简，解之严。

Suli 是一门以日常交际和确定性逻辑表达为目标的先验逻辑语言。整句和句中短语都按同一条规则组合。单项可以独立成组。两项以上的组以第二项为中心，其余各项依原序作参数。

~~~text
wi poda yu                       我看见你。
wi poda na gatu tomi ni          我看见至少一只猫。
wi poda na gatu liyu hoti.       我看见一只猫。
hoti biye.                       它在睡觉。
~~~

名称 Suli 与汉语「素理」相应，Su 和 Li 分别呼应 Simple in Use 与 Logical in Interpretation 的首字母。语言名在句中写作 oSuli，如 wi kupi oSuli（我学习素理语）。标志可简写为 (∴)，外侧的括号呼应分组，三点代表推理。标志不属于句法记号。

从第一句读起。wi 和 yu 提供两个对象，poda 表示看见。第二句用 na … ni 把“至少一只猫”放在同一个宾语位置。第三句给一只猫留下可回指的标记，最后一句再用它。后两句需放在同一语篇中解释。这里的量化和回指启用 logic。

**阅读路线**　§1–2 声音、词与组，§3–4 类型、实例、量化和语篇，§5–6 时体情态、数学、转述和交际，§7 语义元语言与词汇登记，§8 解析器和数据格式。附录 A 收录解释码，B 收录全部内置词，C 给出可复算例句，D 收录可选定义包。下文的规则、词典和输出约定构成同一系统。

| 层次 | 输入与输出 | 边界 |
|---|---|---|
| 词法 | 字符流 → 实词、组界、连接、原文与专用读法 | 词界由形式确定，引文内部保持原样 |
| 句法 | 记号流 → 应用树 AST | 根据位置分组，不查词义与类型 |
| 类型 | AST、词典 Δ、模组 M → 规范化的语义输入与签名 | 已声明类型优先，允许部分应用 |
| 组合 | 有类型表达式、局部语境 c → 逻辑树 | 依次应用参数，普通词使用一个关系实例接口 |
| 语篇 | 逻辑树序列 → 绑定结果、可及标签 Γ、话轮 | 变量和承诺各有自己的作用域 |
| 解释 | 逻辑树与模型 → 指称或真值 | 解析器负责构造表达式。世界知识、语境选取与求值由模型提供 |

**记法**　w 为词形，id 为解释码或元语言标识符。φ、ψ 为命题，A、B 常为性质，H 为中心项，D 为实例描述。≔ 给出定义，≡ 表示释义等价，⇒ 表示构造步骤。逻辑式供阅读，登记时使用 §7 的输入语法。模板中的 X、Y、Z 对应展平后的前三项。绑定变量按 α 改名等价。

内置实词 1562，普通 1227，特殊 335，解释码 335，例句与语篇 318。 可选词包不计入内置词表。

## 1　音系与词形

### 1.1　音位与读法

Suli /ˈsu.li/。本土音系有五个元音 a e i o u，十四个辅音 p b t d k g m n s f h l w y。无词汇声调或元音长短对立。本土词每个元音自成一拍。实词首拍重读，组界助词通常轻读。非重读元音仍保留音质。

| 部位或类别 | 字母 | 读法 |
|---|---|---|
| 塞音 | p b · t d · k g | 三组区分清浊，清音送气强弱可变 |
| 鼻音 | m n | 双唇和齿龈鼻音 |
| 擦音 | s f h | s 在 i 前可略腭化，h 保留可辨气流 |
| 流音 | l | 允许闪音 [ɾ] 的实现，本土词无独立 r 音位 |
| 近音 | w y | [w]、[j]，不取 wu、yi |
| 元音 | a e i o u | e、o 可略开为 [ɛ]、[ɔ]，维持与 i、u 的区别 |

单个词根由开音节构成。复合词和音译词中，辅音前的 n 可读 [n]、[ŋ] 或 [ɲ]，统一写 n，如 oShanhai。nm 不读作 mm。本土词相邻元音分别计拍，口说可用短暂间断或轻微喉塞标明边界。语调不决定分组。句末可用停顿、句界标记 ne 或标点标明。本土词只用上述字母，读音变体不自动成为别拼。

### 1.2　词根、结构标记和组合

~~~ebnf
C       ::= p | b | t | d | k | g | m | n | s | f | h | l | w | y
V       ::= a | e | i | o | u
CV      ::= C V  除去 wu、yi
Short   ::= wa | we | wi | wo | ya | ye | yo | yu
First   ::= CV  起首辅音不取 n、w、y
Last    ::= CV  起首辅音不取 n
Root    ::= Short | First Last
Word    ::= Root ("n" Root)*
Open    ::= na
Close   ::= ni
Boundary ::= ne
Pair    ::= Word Link Word
~~~

共有 68 种 CV，长根可用 55 × 63 = 3,465 种组合，加上 8 个短根共 3,473 个符合音系的根形。可用形与已登记词的数量不同。词形本身不决定词类、类型或模组。常用的短根优先用于高频指称和多种复合构词。八个短根是 wi 我、yu 你、ye 人、wa 地方、yo 房间、ya 工具、we 机器、wo 水。除结构位置外，n 不作普通根的声母。ne 标记句界，no 引入音译长式，nu 引入原样引用。

笑声感叹用 haha，陈述某人笑用 lafi。其余同元音 hVhV 形式 hehe、hihi、hoho、huhu 保留，词典暂不接受这些独立词形的登记。名字、引文和显式借词不受影响。

**独立感叹短式**　ha（笑）、a（惊讶）、ya（恍然）、wa（赞叹）可以单独成句，须直接跟句号或叹号，半角和全角均可。解析时分别还原为 haha、felu、biha、galu。长停顿对应口语中的独立句界。书写时空格、换行和 ne 都不能代替短式末尾的标点。句内的 ya、wa 保留工具和地方义。单查这两个词时不加标点。Ha! Wi lafi. 的第一句是笑声，第二句是“我笑”。引文内容不作转换。

| 组合方式 | 读法 | 语法与语义 |
|---|---|---|
| 复合实词 | 根与根之间加 n，无额外元音 | 整体占一个词位，按完整词形登记和取义。未登记时按 §3.2 处理 |
| 两词紧缩 | 前词末元音为 a、o、u 时加 i，为 e、i 时加 u | 两词形成一个组，后词作中心，等价于 na A B ni |
| 分组 | na … ni | 可嵌套，第二项作中心。句首 na 和句末 ni 的省略见 §2.2 |

例如 yanwe 的结构为 ya + n + we。它展示合法词形，单凭构件不能确定词义。gatu 表示猫，tomi 表示存在量化。gatuitomi 与 na gatu tomi ni 有相同句法树，接 biye 表示有猫睡觉。yeutehu 相当于 na ye tehu ni。i、u 不作多层连缀，更多层次用显式组。紧缩两侧各须是一个实词，不能直接连接引文或组。

固定复合义可以作为一个 Word 登记。可由句法推出的释义优先用常规组合。表达用途、容纳对象、材料或从业关系时，可分别查 giyo、suta、mahi、gupa。它们各接性质和对象，遵循普通词的实例规则。例如 wo suta bobe 说明这个容器设计用来盛水，lida mahi bobe 说明这个成品主要用木材制成，peya gupa wi 表示唱歌是我的职业职责。没有通用的“把两个根义相交”操作。

## 2　切分与句法

### 2.1　从声音读到词

登记形用小写，普通词和标记允许大小写混写，文本、名字和借词保留大小写，长式分读空格见 §2.3。可在完整词项之间插入空白。不要在实词或专用短式内部拆开书写。

1. 在词界先识别书面引文和 §2.3 的标记串。其内容不触发递归分词。
2. na、ni、ne 各占一拍。遇 w 或 y 读一个短根，其他合法普通起首读两拍。若根末之后是 n 加辅音，继续读下一个根。若是 n 加元音，则回到新词界。
3. 句法层把两个 Word 之间匹配的 i 或 u 还原为一个二项组。未配对的连接、连缀和错误选音均报错。
4. 在名字、借词和引文外，语篇以 ne、句号、叹号或换行分句。ne 是可选的显式句界，与句号或口语中的长停顿等效，补齐所有未闭组，无逻辑连接义，不指定说者。相邻句界合并。普通单句接口允许句尾加 ne 和可选句号或叹号。独立感叹短式按上文先还原再分组。批处理按引文外的换行分记录。书面引文和已进入的界定引文允许包含句点及换行。

**语篇段界**　在语篇中，独立的 `Na.` 开段，`Ni.` 收段。口语读 `na ne … ne ni`（连写 `nane … neni`），两端的 ne 都在段内一侧。普通句不能以 na 结束，也不能以 ni 起头，所以只在完整记号之间识别这两种组合，段外一侧可直接接前后句。段内各句仍按普通规则分开。两端必须成对，允许嵌套，不允许空段或省去一端。段界不占句中位置，不构成话轮。段内标签的范围见 §4.3。

wipodayu → wi poda yu。wipodanagatutomineyubiye → wi poda na gatu tomi. yu biye.　ne 后开始新句，前句的 ni 自动补足。oNene 内的两个 ne 均属于名字。普通根、边界 n、组界和专用标记的选择均能在当前位置确定。原样口引需要可辨的独立界标。切分唯一性针对符合约定的输入，不保证漏音、换音后还能恢复原句。

### 2.2　组与应用

~~~text
Sentence ::= Group EOF
Group    ::= Item+
Item     ::= Word | Text | Name | Loan | Pair | na Group ni
T([x])                = T(x)
T([x₁,h,x₃,…,xₙ])    = Apply(T(h),[T(x₁),T(x₃),…,T(xₙ)])   n≥2
T(na G ni)            = T(G)
T(A Link B)           = Apply(Word(B),[Word(A)])
T(w)                  = Word(w)
T(Text(s))            = Text(s)
T(Name(s))            = Apply(Word(famo),[Text(s)])
T(Loan(s))            = Word(借[JSON(s)])
~~~

根组不需要外括号。上式描述补全后的结构。显式组必须非空，只有一项时折叠为该项。分组允许省略句首连续的 na 和句末连续的 ni，句中不能任意选择省略位置。

**从左向右分组**　每读到 na 就开启一组。读到 ni 时，若有未闭合的 na，先结束最近的一组并把它当作一项。若没有未闭合的 na，就把本句从开头到此处的全部顶层项收为一组，称为句首回括。这一组作为第一项，后面接着读。已经合成的组、两词紧缩、名字、借词和引文各占一项。到句界时，依次闭合尚未结束的组。

回括前必须已有至少两个顶层项，回括后本句还须有新项。每次回括都从当前句首算起，可以重复。连续两个 ni 可以先闭合显式内组、再回括外层。两个 ni 不能连续执行两次句首回括，因为第一次之后仅剩一项。显式单项组仍然合法。括号补全后的嵌套上限为 128 层，根深度为零。

|输入|完整分组|解读|
|---|---|---|
|`wi poda yu ni febi`|`na wi poda yu ni febi`|我曾见过你。|
|`wi poda yu ni febi ni goko`|`na na wi poda yu ni febi ni goko`|我从未见过你。|
|`wi poda yu ni goko ni febi`|`na na wi poda yu ni goko ni febi`|过去有一刻我没看见你。|
|`wi poda yu ni sala na yu poda wi`|`na wi poda yu ni sala na yu poda wi ni`|我看见你，你也看见我。|
|`wi luda na wi poda yu ni ni goko`|`na wi luda na wi poda yu ni ni goko`|我并不相信自己看见了你。|

`wi ni goko` 回括前只有一项。`wi poda yu ni` 回括后没有新项。两者均不成立。若直接说完整的 `na wi poda yu ni`，末尾 ni 有显式 na 配对，句子成立。句界清空分组记录，`wi poda yu ne ni goko` 的第二句不能取得前一句作参数。引文内部的 na、ni、ne 不参与外层分组。

~~~text
wi poda yu                      (poda wi yu)
wi poda na gatu tomi            (poda wi (tomi gatu))
na gatu tomi ni biye            (biye (tomi gatu))
na buku tomi ni na soma tife ni na ye tehu
                                ((tife soma) (tomi buku) (tehu ye))
~~~

括号内的树把中心显示在最前。中心本身也能是组。给定句界和记号流，最近的显式组优先，句首回括只收起当前根组的全部项，因而每个组的子项序列唯一。按树高归纳，应用树唯一。语义解释另依赖 Δ、M 和语境。

**等价的计数方法**　从零开始，na 加一，ni 减一，只计分组助词。若所有前缀（含空前缀）的最低值为 −k，末值为 b，则句首补 k 个 na，句尾补 b+k 个 ni。这是使所有前缀不为负且末值为零的最少补充。仍须检查组非空、回括前的项数和回括后的新项。无需先推断类型。

### 2.3　文本、名称、借词与概念

| 内容 | 名称取指 | 借作实词 | 引用文本 |
|---|---|---|---|
| 两拍短式 | oAnna | aSushi | eShanhai |
| 一拍或更多 | noMalikao | noMalikaa | noMalikae |
| 长式分段 | noHali Potao | noHali Potaa | noHali Potae |
| 原样口引 | nuo wa New York wa | nua wa New York wa | nue wa New York wa |
| 原样书写 | nuo「New York」 | nua「New York」 | 「New York」 |

- 音译词体可从元音或辅音起，以音节核收尾。核为单元音或 ai、au、ei、eu、iu、oi、ou、ui，双元音首音为主，合计一拍。两核间至少一个辅音，允许连缀。y、w 后须紧接音节核，禁 yi、wu。区分 iu 和 yu、ui 和 wi。末辅音后可补 e，如 aSporte。
- 音译另用 z [z]、r（颤音、闪音或近音，与 l 分清）、v [v]、ts [ts]、ch [tʃ]、sh [ʃ]、j [dʒ]。从左到右优先读二合字母，分读写 t-s、s-h，如 t-sh。c 只用于 ch。连字符和辅音间的轻微过渡音不占拍。nn 要与单个 n 区分。
- 短式在用途元音后读满两核，oLumaibiye 切为 oLumai biye。长式以 no 起，读一核或更多，遇独立的 o、a、e 收尾。元音起首时在前标记后读喉塞音，如 oAnna。用途元音单独读一拍，同音相邻或接在 i、u 后可用喉塞音隔开。长式在核与下一组辅音间可留分读空格，noHali Potao 与 noHaliPotao 都取 HaliPota。保留空格用 nuo「Hali Pota」。
- nu 后立即接用途元音时读取原样内容。书面「…」按配对深度切分，内层引号保留。反斜线只转义反斜线和两种引号。nue「…」与「…」等义。文本可空，名称和借词需有内容。
- 口引使用成对的独立短根 D。起始 D 后和结束 D 前各去一个分隔空白，其余原文保留。结束 D 的右边须为空白、句号、叹号或输入终点。接 ne 时仍须留空白。大小写不参与界标匹配。自动转写从八短根中择一避开正文，全部占用时保留书面形式。原样口引需要停顿，不能从声音恢复文字大小写等全部细节。
- 文本本身是 e。oLuma 展开为 na 「Luma」 famo ni，按 §3.4 取语境中唯一确定的所指。bobe fusa eLuma 断言这个对象名叫 Luma。bobe defo eLuma oSuli 还指明语言。lume 报告原话，pima 表示文本性质，saba 给出码点数。
- 借词在独立的符号空间内按位置推断类型。wi aLuma 得一元性质，wi aLuma yu 得二元关系。明确使用术语键取性质或关系时用 mule、loto。解释器不自动翻译、执行或登记引文。
- mela 是苹果的性质，emela 是它的拼写，mela gaya 取唯一满足者，mela huko 构造集合，mela sila 取性质概念。moyu 和 kahe 分别将二元关系和命题内容对象化。

## 3　类型、推断、应用与实例

### 3.1　声明与值

~~~text
b ∈ {e,p,a}                   e 实体，p 命题，a 言语行为
N ≔ e→p     R ≔ e→e→p     Q ≔ N→p     U ≔ e→e
atom ::= e | p | a | N | R | Q | U
sig  ::= atom (">" atom)*                箭头右结合
flat(t₁>…>tₙ>B) = [t₁,…,tₙ] ++ tail(B)
tail(N)=[e,p]    tail(R)=[e,e,p]    tail(Q)=[N,p]    tail(U)=[e,e]
tail(b)=[b]      arity(σ)=|flat(σ)|−1
~~~

登记时 `>`、`->`、`→` 均可，归一化为 `>`，展开末项前最多 32 段。输入位置保留别名整体，末项展开为剩余参数和最终基本返回类型。`N>Q` 和 `N>N>p` 等签名。`R>R` 实际有 R、e、e 三个参数。不能在签名中任意加括号引入未命名的函数参数类型。类型相同按规范化签名比较。通过部分应用可以得到剩余函数。

e 容纳实体、实例、时空对象、数、集合、文本、概念、依据和话轮指针。e 的子域不在类型层自动检查。用 x 表示一般对象，r 实例，t 时间，v 输出，均按需要新取变量。变量名不同不蕴含所指不同。p 可嵌入内涵算子，a 不按真值判断。`dialogue`、`sequence` 和 `?` 为输出标签，不能用作词条类型。

### 3.2　最简推断与诊断

先在原句法树的副本上规整数词中心，再按 §3.3 补齐已知位置的量化和目标描述。随后给每个**出现位置**单独分配默认签名，不跨位置统一未知词的类型。推断时只沿中心链收集参数，实际组合仍按原 AST 分层执行。

~~~text
infer(H(A₁…Aₙ), want):
  沿 H 的 apply 链得到最终中心 h 和全部实参，内层参数排在前
  K ← Text 时 [e]，否则 Δ(h).sig，缺声明时 ⊥
  对 i=1…n:
    tᵢ ← infer(Aᵢ,K[i] 若有)
    若 K=⊥ 且 want∈{未定,p} 且 tᵢ=Q，令 tᵢ=e，供实际量词提升
  若 K=⊥:
    ρ ← want 若有，否则 n>0 时 p，否则 e
    K ← [t₁,…,tₙ] ++ tail(ρ)
  返回 K 去掉已收参数后的剩余类型，过量时记 ?
infer(root,p)      已声明的根类型优先，包括 a
~~~

例如 `wi kupo yu bobe` 在没有 kupo 条目时推得 e>e>e>p。要求 N 的位置可使未知词成为性质。文本始终为 e。缺少类型与完全未登记采用相同推断。关闭模组只取消特殊展开，保留声明类型。

1. 默认先按全部词的一般意义合成，允许单项或函数片段。若一般式类型不合，保留所有原词和论元，返回 `type=?`、`status=unresolved`、application 或 sequence 树及 warnings。
2. 若有启用的特殊词或开启 speech，再对整段作专门组合。若专门解释失败，返回已成立的整个一般式及 warnings。成功且有展开词时 status=expanded，其他成功情况为 general。`general` 是一般简写，`expanded` 是展开的词形集合，`inferred` 含所在句、起点、词形和推断类型。
3. strict 直接使用选定解释。拒绝无类型的普通拼写、配价错、未绑定引用等。显式借词已标出边界，允许按所在位置推断并在 inferred 中列出。通常整句必须 p 或 a，单句 fragment 可允许片段。多句必须逐句完整。strict 输出没有默认模式的状态包装。回应缺前文属于话语诊断，可保留待定。句法错误、词典错误不走语义回退。
4. 没有启用行为解释且全为 p 时，多句按左结合 and 合并。多句中有 a 时以 sequence 保留次序。启用话轮解释见 §6。独立的多次 API 调用不共享状态。

### 3.3　唯一的应用顺序

~~~text
Γ ⊢ h : α→β      Γ ⊢ x : α
───────────────────────────
Γ ⊢ h(x) : β

C(h,[a₁,…,aₙ]) = (((h a₁) a₂)… aₙ)
C(h,[…,Qᵢ,…]) = Qᵢ(λx.C(h,[…,x,…]))    槽 e，实际 Q，本组填完后为 p
~~~

依次检查每个槽。匹配则用普通应用，缺参数形成部分应用。e 槽量词提升仅在本组剩余签名恰为 [p] 时允许，按参数序号由小到大套在外层，第一个量词辖域最大。提升不越过已组成的内层命题。显式换序用 `tife` 或 `tete`。元语言内部直接按声明精确匹配，不自动提升。另一个受限转换是 §3.4 的实例槽。

**命题算子修饰性质**　同一组恰有一个参数 P 和一个中心 F。若两项的剩余签名在未登记词推断前已能分别确定为 N 与 p→p，P F 得到性质 λx.F(P(x))。P 和 F 均可为组。对对象求值时先在外层固定 x，再进入 F 的时间或转述语境。绑定使用独立的内部位置，不能被词典中的语境键覆盖。此转换只在表层组使用，不改变句法树，不从待推断的借词倒猜类型，不能把所得 N 单独当作完整陈述。

~~~text
bopi mese                 λx.NoLonger(President(x))
bopi na wi luda           λx.Believe(I, President(x))
wi poda ni febi           λx.Past(See(I,x))
wi poda bopiumese         ∃x(NoLonger(President(x)) ∧ See(I,x))
~~~

bopi febi 容许现在仍在任。bopi mese 以先前在任为背景，断言现已不在任。bopi febi ni bewi bopi 明说曾任且现不任。bopi mese ni biye 修饰身份，bopi biye ni mese 作用于整个睡觉命题。对未知类型的借词可以显式写 hoti tete na na hoti aSushi ni mese。

**评价与排序**　C kado D 按类别 C 的相关标准以 D 评价对象。C kapi D 还要求属于 C。类内评价可改变尺度阈值或评价方面。D degi 比较两项在 D 方向上的程度，不断言任一项满足 D。fefe 提高正级标准。尺度和可比性由模型提供。C depo R 选出 C 中没有同类 y 按严格关系 R 排在它前面的成员，等价于 C fike na R tife ni na C sole。允许同分。偏序只保证极大，唯一指称另用 gaya。

**身份与叙事**　piba 表示称呼，titu 表示名分，boga 要求无该身份且有意冒充。仿制品 P kipo 可以也是 P，严格排除用 P kipo ni bewi P。duba 表示有具体理由怀疑，未断言内容的真假。fobi 的第二项是故事内的命题，内部量词不对现实作相同的存在承诺。这些普通词的语义约束由模型给出。

**同组多项。** 只合并本组直接中心收到的参数。A V B C 按 A、B、C 的次序处理。外组可以继续应用所得的性质或关系。sala 要求所有命题成立，boma 要求至少一个成立。合取按语序传递回指，析取的分支互相隔离。

| 共享的参数 | 全部成立 | 至少一项成立 | 结果 |
|---|---|---|---|
| 同一个 x | beke | befu | N |
| 同一对 x、y | bigu | bife | R |

~~~text
gatu beke kuma desu        λx.(猫(x) ∧ 黑(x) ∧ 美(x))
gatu befu fisa fuli        λx.(猫(x) ∨ 鱼(x) ∨ 鸟(x))
wi na poda bigu hufi ni yu 我看见你，也拥抱你
~~~

四词均需至少两项。每项可为组，如 gatu beke kuma na wi poda。共享对象不要求各谓述指向同一个实例。fupe、taso 和 kahu 在组合两项后可以直接接受对象。比较性质 gatu beke kuma desu 和命题 gatu fupe kuma desu，后者的 desu 在实体位置触发存在量化。

**主项相同，宾语各异。** X bupu R₁ Y₁ R₂ Y₂ … 依次接一对或多对二元关系和宾语。对给定 x 形成 R₁(x,Y₁) ∧ R₂(x,Y₂) ∧ …。主项量词只作用一次，辖域覆盖整个合取。每个宾语的量化和目标描述只由自己的关系决定。yeufako bupu soma buku puse wo 表示恰有一个人既读书又喝水。各动作的实例独立。关系和宾语不能缺项。要在不同项中更换论元位置，可显式换位或用 tete 绑定。

**同一主项重复使用同一关系。** 以整个 (R bupu) 为中心的 X (R bupu) Y₁ Y₂ … 至少接两个宾语。括号在句中写作 na … ni，也可按两词紧缩规则写成 podaibupu 等。关系只分析一次，每个宾语各配一次该关系。Wi podaibupu yu bobe. 等于 Wi bupu poda yu poda bobe. 若只有一个宾语，直接用 X R Y。若两个论元都相同而关系不同，用 bigu。共享参与者不合并实例，合取外不能提取共同的 r。

**关系从句与关联量化。** 留下一个 e 位置得到 N。Buku beke wiusoma 指我读的书。要保留主项并量化另一项，用 A fike R Q = λx.[A(x) ∧ Q(λy.R(x,y))]。Buku fike somaitife yeutehu 指每个人都读过的书。先填三项关系的第一项，再用 tife 交换剩余两项，也可以留下中间位置。

R fipe B S 的类型是 N，展开为 λx.∀y[(B(y) ∧ R(x,y)) → S(x,y)]。Yeutehu na fibo fipe gatu balu. 对每个人分别检查他喂的每只猫。没有喂猫的人也满足这个条件。对结果附加实例修饰时，修饰 S 的每次实例。若只要求每个喂猫者至少喜欢其中一只，用 Ye fike fibo na gatu liyu hoti ni ni mufo na balu tife hoti. Yeutehu na fibo bigu balu ni gatuifagi. 数同时满足两项关系的对象，每人恰好两只。全称与多数对限制域敏感，不能一概改成数交集。

**运算与集合。** sado、guge、mewe、kimu 依次合并同组各项，分别表示加、乘、并集、交集。tame sado fagi kayo 表示 (1+2)+3。sayo 对每项先取单元素集再求并，tame sayo fagi kayo 表示 {1,2,3}。集合参数仍作一个元素，na tame sayo ni sayo fagi 表示 {{1},2}。空集用 lase。

**连续比较。** losa、dasi、paso、seyu、piyo 依次比较相邻项。同一比较词只写一次，如 tame dasi fagi kayo 表示 1 < 2 < 3。混用时每一段都写出比较词，如 tame seyu fagi dasi kayo 表示 1 ≤ 2 < 3。teyo 单独使用，比较所有 i < j 的位置对，因此 tame teyo fagi tame 为假。每个量化项按出现顺序提升一次，中间项在两次比较中取同一对象。解析器构造逻辑式，真值由模型决定。

**实体位置上的性质**　在作为中心的词或词组签名已知、本组恰好得到 p 时，要求 e 的位置若实际给出 N，先在原位置补 `tomi`。它和显式存在量词有相同辖域。此处只补量化，不补空缺论元。需要 N 或 Q 的位置本身不作此转换。未给类型的借词仍按出现位置推断。比较 `wi poda aSushi`（借入实体）和 `wi poda na aSushi tomi`（把借词用作性质）。按语义类型检查，形容性质和复杂性质不例外。例如 `biga lufu fisa` 说某个大的东西吃鱼，没有提供猫的限制。

**目标位置**　二元关系可在词典登记 `target`。例如 hiso 画出题材、kimi 寻找、puha 需要、faga 设计、hawi 想要、kobuntuha 想象和 hubankimi 网络搜索，第二项都可给出目标描述。同一条量化短语用在普通实体位置，数当前评价域中的对象。用在目标位置，数描述中的对象。已给出的 e 直接传入，因而可以指定实物、原型或已封装的描述。

在数字中心规整之后、自底向上根据已声明的剩余签名处理。下列步骤只作用于填完本组得到 p 的 e 槽。词形与分组的句法树保持原样。

~~~text
N → tomi(N) : Q                   在该位置补存在量词
Q → hefa(Q) : e                   仅登记了 hefa 的目标位置
Q → 按本组参数次序提升             其余实体位置
e → e                             保留原项，不重复封装
~~~

部分应用保留未用的目标位置。tife 调换关系的两项时，目标也换到另一侧。将关系送入其他高阶操作时，按该操作自己的参数签名处理，不按词形猜测。要直接交付一个量化描述，可显式写 `hefa`。分组内若给出显式的定指、名称或代词，仍以所指为准。

|输入|所数对象|
|---|---|
|`gatu lufu fisa`|有猫吃鱼，等同 `gatuitomi lufu fisaitomi`。两项都不限定上限。|
|`wi poda habiufagi`|我看见的蝴蝶恰有两只。|
|`wi hiso habiufagi`|我画了两只蝴蝶。计数在画面中，允许无实物原型。|
|`habi fagi na wi hiso`|外层先数蝴蝶，恰有两只是我画的对象。画面里的形象数另定。|
|`wi kimi hoka`|搜寻目标至少一只独角兽，不保证存在或找到。|
|`habi tomi na wi kimi`|有一只实际的蝴蝶是我的搜寻对象。|
|`wi puha yaifagi`|需求为两件工具，未必已有现货。|
|`wi faga gumiutame`|设计目标为一座桥，未保证建成。|

**描述和实物**　hefa 的类型为 Q>e。它给出量化条件的描述对象，保留 §3.3 的 Q 封装。记它为 D(Q)。在相应内容中，满足条件意为 Q 作用于该内容中担当相关角色的对象性质。数量限制及其类别都在这一内容域内解释。绘画取画中形象，设计取方案中的目标，寻找和需要取满足相应要求时的匹配物。对搜寻或需求的断言只给出条件，不断言已经满足条件。D(Q) 的存在不推出外层有任何符合限制的实物。描述内部的标记不向外层提供可回指的实物。模型须保留描述内容，不能仅按现实中符合条件的对象集合判定两个描述相同。

以画为例，下列三句在 logic 下同式，画者和题材涉及同一个绘画实例。裸句不指定时间，也不保证作品已经完成。加 `febi` 可以显式定位过去。若要同时说有图像产出，可用 `na wi hiso habiufagi ni meba medo tuha`。这不规定画有几幅。

~~~text
wi hiso habiufagi
wi hiso na habiufagi hefa
na wi miso ni meba sehe na habiufagi hefa
~~~

`habi sila` 是蝴蝶这个性质概念，适合谈题材或类别本身，不含只数。hefa 则保留数量。sila 不自动把概念变成个体。外层显式量词如 `habi fagi na wi hiso` 把整个 `wi hiso` 当作性质应用于实物，因此不会把同一个量词再送回目标位置。

**未填项**　gatu 单独是性质 N，wi lufu 仍是等待宾语的性质，均不产生默认存在量词。若断言我吃了某物，可说 wi lufu silo。若限定为鱼，用 wi lufu fisa 或 wi lufu na fisa tomi ni。两种量化均在所在辖域内生效。silo 是以 mahe 为限制域的存在量化，输出时略去恒真的限制 x = x。它和 maheutomi 一样可把 meba 的修饰传至主述实例。例如 na wi koti silo ni meba fubu bobe 表示我用这件东西切了某物。

**作为参数的封装**　记 q 为向非逻辑符号传值时的表示。qₑ(x)=x，qₐ(a)=a，qₚ(φ)=⟨φ⟩。q_{α→β}(f)=λx:α.q_{β}(f(x))，高阶变量按其签名反映为可应用的项。N 得 λx:e.⟨φ(x)⟩，R 得 λx:e.λy:e.⟨φ(x,y)⟩，Q 得 λH:N.⟨φ(H)⟩，U 得 λx:e.t(x)。裸 p 根直接显示公式。逻辑算子、交际行为、notation 和 custom 的 p 内容按各算子规定直接取树。普通关系的命题补语用 ⟨φ⟩ 隔开。不存在从“相信 φ”直接推出 φ 的步骤。

### 3.4　一个实例接口

对饱和普通词 w:α₁→…→αₙ→b，令 ā=(q_{α₁}(a₁),…,q_{αₙ}(aₙ))。零元词同样适用。

~~~text
b=p       D_w(r)  ≔ w(r,ā)
          w°(ā)   ≔ Close(D_w) = ∃r:e.D_w(r)
b=e 或 a  G_w(r,v)≔ w(r,ā,v)
          w°(ā)   ≔ ιv:b.∃r:e.G_w(r,v)
          D_out(r)≔ ∃v:b.G_w(r,v)
~~~

图关系的定描述预设输出值唯一，允许多个 r 对应同一输出。零元 p 简写为 w°()，零元值词为 w°。生成的底层原子不再次实例化。苹果、动作、状态、角色关系、普通数词、未展开的算子一律适用。没有默认 t₀、世界、地点、工具、证据等隐含核心槽。特殊词按启用定义组合，定义中显式使用的普通关系仍保留 r。

~~~text
modify(D,B)         ≔ λr.[D(r) ∧ B(r)]      使用为命题时 Close
relate(D,H,z)       ≔ modify(D,λr.H(r,z))
expose(D)           ≔ λx.D(x)                x:e
modify(Q(A)(B),F)   ≔ Q(A)(λx.modify(B(x),F))    量词开放主述时
~~~

`fohi`、`meba`、`gami` 分别对应这三个接口。对带局部实例槽的普通 e 值，仅当目标 p 槽声明为实例槽时可使用 D_out。模板编译会把直接槽传递给 modify 或 expose 的位置标记为实例槽。一般的 e 不能提升为 p。展开为数码的词没有普通实例接口。对 a 没有这项自动转换。

~~~text
na na wi koti bobe ni meba fubu belo ni meba fudo kowa
≡ ∃r [koti(r,wi°,bobe°) ∧ fubu°(r,belo°) ∧ fudo°(r,kowa°)]
fubu°(r,z) ≡ ∃s fubu(s,r,z)
~~~

实例槽有两种。局部槽 local 可以反复修饰并用 gami 提取。量词的 bound 槽把修饰传给主述的每个实例，限制域不变，整句不能提取一个共同实例。需要计数事件时先在量词内部提取。with 和 outer 保留可用的槽，外加修饰仍在外层语境解释。fupe 和 beke 只共享对象。普通合取、否定、模态与等式都没有单一实例。要谈命题、性质或关系本身，用相应概念词。一次施为用 §6 的报告关系。

tehu、mufo、tomi、fako、sole、fuyu、leye、fida、sowa、gile、foke、liyu、silo、mayu、lisi、dela 和 guwa 均按主述规则传递修饰。Gatu mayu biye ni meba fudo kowa. 数的是在这里睡觉的猫。dela 和 guwa 将主述用于所选群体，是否逐个分配由 kitu 等决定。只有签名以 N>p 结尾不足以认定为量词。

## 4　逻辑、量化、绑定与动态语义

### 4.1　命题与数量

~~~text
all(A,B)  = ∀x(Ax → Bx)         some(A,B) = ∃x(Ax ∧ Bx)
none(A,B) = ¬∃x(Ax ∧ Bx)        one(A,B)  = ∃!x(Ax ∧ Bx)
the(A)    = ιx.Ax               eq(x,y)   = (x=y)
C(A,B)    = card({x | Ax ∧ Bx})
exact / atLeast / atMost / more / fewer (A,n,B) = C(A,B) (= / ≥ / ≤ / > / <) n
most(A,B) = C(A,B) > C(A,λx.¬Bx)
~~~

most 的严格过半按有限限制域理解。计数按集合中的不同个体。计事件须把 A 或 B 换成实例性质。and、or、if、iff、not 分别为 ∧、包容 ∨、→、↔、¬。xor、nand、nor、counter 分别保留 ⊕、↑、↓、反事实 □→，不在输出阶段以经典等价式消去。保留组合顺序，动态合取不能任意交换。性质补、交、并、差，关系换位、交、串接、自反施用及限制的确切模板见附录 A。

**类指**　gefa 的类型为 N>Q。gefa(A,B) 断言 B 是语境相关的 A 类典型特征，允许例外。模型为相关类别和性质给出典型性关系，不能仅由一次事件、频次或固定比例算出。例如 gatuigefa lufu fisa 谈猫类的食性，gatuitehu lufu fisa 要求每只相关的猫都吃鱼，gatuifuyu lufu fisa 要求严格过半，gatu lufu fisa 只要求有相应实例。lopo 描述事件的习惯性，不自动指定某个种类。

**数量与群体**　数码作组中心并带一个或两个参数时，语义输入先还原为精确计数。形式为 H(A[,B]) ⇒ leye(A,H[,B])，H 是 d0…d9 的一个数码或完全由这些数码用 lali 拼成的二叉串。改写以登记的解释码和 leye 的 exact 定义为条件，在类型检查前进行。语法树仍保留输入形式。计数解释启用 logic，数值记号启用 math。数码作普通参数、单位的倍数或引文内容时不发生这种改写。

| 输入 | 解释 |
|---|---|
| gatu kayo biye | 恰有三只猫睡觉，等价于 gatu leye kayo biye |
| gatu na tame lali fagi ni biye | 恰有十二只猫睡觉 |
| gatu fida kayo biye / gatu sowa kayo biye | 至少三只 / 至多三只。严格超过或不足用 gile / foke |
| gatu mayu biye / gatu lisi biye | 睡觉的猫多 / 数量小而非零，比较标准由语境给出 |
| gatu fuyu biye | 睡觉的猫占猫的过半数 |
| gatu dela kayo na biye kitu ni | 可以选出三只猫，每一只都在睡，允许另有猫在睡 |
| gatu guwa na biye kitu ni | 可以选出至少两只猫，每一只都在睡 |

dela(A,n,P) 断言存在集合 g ⊆ {x | A(x)}，满足 card(g)=n 和 P(g)。guwa(A,P) 把大小条件换为 card(g)≥2。kitu(P,g) 要求每个成员都满足 P。整体述谓与逐个分配分别组合。空集上的逐成员全称为真，表达“没有猫睡觉”用 gatu lata biye 或 gatu sole biye。集合如何满足普通关系由模型解释。把性质直接转为整个外延用 huko，取集合的成员性质用 bohu。

gatuikayo lufu fisaifagi 逐猫计数，恰好三只猫各自吃了恰好两条鱼。鱼可以重合，其他猫也可能吃过不同数目的鱼。gatu dumo kayo lufu fisa fagi 对猫吃鱼关系的两端分别去重，参与的猫共三只、鱼共两条。改用 sosu 时两端在同一实例 r 内计数，要求关系能提取实例。若事件模型不允许一次实例涉及多对参与者，这个条件就可能无法满足。以上结构都不会自动引入跨句标签。

### 4.2　三套名称

| 机制 | 域 | 读写 |
| --- | --- | --- |
| 元语言局部变量 | lambda、forall、exists 的词典表达式体 | 编译期检查作用域，实体参数，运行时捕获安全 |
| 局部语境 c | 有序帧栈，静态键内部为 :k，动态键为代词词形 | get、with、outer、tete、sefi、时间定位和转述 |
| 可及标签 Γ | 同一次语篇编译，标签 → 已引入变量 | liyu 显式引入，按动态结构传播，referents 只输出仍可及者 |

`hoti hofu hoki hosu homi hobu` 均为 var:e。额外标签可登记为同类型 var。词法绑定优先，同名局部帧遮蔽外层。没有局部绑定时，通常生成 ref(label) 交给 Γ。仅开 math 未开 logic 时，无词法绑定的 var 作为具名数学项。`tete` 将标签与命题构成 N，`sefi` 将标签与项构成 U，均以 with 实现。`tomi` 存在量化不留下标签。`liyu` 产生带标签见证，不允许覆盖可及的同名见证或本处已有的同名词法绑定。

记忆甲到己时，先念 ho，再取一至六的首辅音 t、f、k、s、m、b。奇数收 i，偶数收 u。这六个标签没有固定的使用次序，单独用丁也完全可以。

**按词形派生标签。** 令 X 为已登记且有类型的普通实词，可以是复合词。H 取上述六个标签之一。X-n-H 连写为一个词，整个词形是 var 的键。例如 `gatunhoti` 与 `hoti` 相互独立。X 只帮助记忆，标签本身不增加性质断言，也不自动寻找最近的 X。若 X 为 N，`Xnliyu` 是 Q，等价于 `X liyu Xnhoti`。其他标签须明确给出，如 `gatu liyu gatunhofu`。不同标签不保证对象不同。不得在派生结果上继续派生，或登记与可派生词形重名的词条。

**接续上句。** 开启 logic 时，`hupu` 为 e，只读紧邻上句选出的对象。它不能充当绑定键。同句的多次使用都读同一来源。新句重新选取，段首和段尾清空接续。连续的 `Hupu biye. Hupu huho.` 可以逐句接力，不能越过无候选的句子。

在普通谓词填满且各项均要求 e 的直接陈述中，略过五个人称词。已知标签、名称、带标签的存在项、按 tomi 解释的性质或接续的 hupu 可作候选。其他参数无法判定时不猜测。一个明确话题优先，否则须恰有一个候选位置。即使两个位置可能同指，也不合并。这里的唯一性只涉及位置，不要求全世界只有一个满足性质的对象。

**指定话题。** 同时开启 speech 时，`e moma` 保持指称。对上述不含目标位的直接谓述，还可用单个普通性质词 `N moma`。把该项写为外层存在量化，原位置放入带 moma 的同一对象。如 `Gatu hole foyoimoma.` 对应 ∃y [Dog(y) ∧ ∃x (Cat(x) ∧ Chase(x,Topic(y)))]。其余位置限简单存在项、人称、已知标签、hupu 或名称，不跨越全称、计数或其他复杂量化。话题优先权仅供下一句使用。

上句普通存在项只有被 hupu 读取时才使用私有见证。这些键不会进入公开的 referents。可及性仍按 §4.3 判断。一元命题算子包住直接陈述时，只允许接续实际导出的单一普通存在项，例如 febi 下的见证。否定、问句、转述、引文和寻找目标内部的对象不能据此引出。名称复用同一名称表达式，前后须在相同命名语境下理解。

### 4.3　消解算法

设 V(n,Γ)=(F,X,Γ′)，F 为尚未闭合的测试，X 为按引入顺序排列的新变量。Cl(F,X)=∃X.F，W(n,Γ)=Cl(V(n,Γ))。未显式说明时新变量不向父节点导出。普通命题语篇最外层作 Cl。下列规则中的 fresh 变量不与现有变量冲突。

对纯命题段，把段内各句按顺序合取为 P，再用下表的 `scope(P)`。进入时可读外层标签，不能覆盖仍可及的同名标签。退出时闭合段内新引入的变量，恢复原来的 Γ。段后可重新使用同一标签，这不要求两次所指相同或不同。对话中同样恢复标签表，保留话轮、承诺和问答记录。段界本身不会切换说者。

~~~text
ref(k)       ↦ (Γ[k], [], Γ)                           未定义时报错
mark(A,k,B)  ↦ and(introₖ(x,A(x)),B(x))                x fresh
introₖ(x,A)  ↦ (W(A,Γ), [x], Γ[k↦x])                  k∉dom Γ
and(L,R)     ↦ (F∧G, X++Y, Γ₂)
                (F,X,Γ₁)=V(L,Γ)    (G,Y,Γ₂)=V(R,Γ₁)
if(L,R)      ↦ (∀X.(F→W(R,Γ₁)), [], Γ)                 (F,X,Γ₁)=V(L,Γ)
weakEvery(x,A,B)
             ↦ (∀x.((∃X.F) → ∃X.(F∧W(B,Γ₁))), [], Γ)  (F,X,Γ₁)=V(A,Γ)
scope(P)     ↦ (W(P,Γ), [], Γ)
F(u,P) [forward] ↦ (F(W(u,Γ),φ), X, Γ₁)                (φ,X,Γ₁)=V(P,Γ)
例　@[t]、PRE[B] 与存在范围的绑定层和条件层只转交正文中的新标签
其他节点 op(n₁,…,nₖ) ↦ (op(W(n₁,Γ),…,W(nₖ,Γ)), [], Γ)
~~~

因此否定、析取、等价、普通量化的外边界、模态、集合、内容、转述、普通角色和多数体算子都只读且局部闭合。量词内部的 ∧ 或 → 仍按上表传递。由结构决定可及性，不能凭未来日期推理是否真实。对话根另按 §6.3 处理。没有自动桥接、逆向回指、析取分支合并、模态从属或自由省略恢复。

**驴句**　令 F(x,y)=农夫°(x)∧驴°(y)∧拥有°(x,y)，G(x,y)=喂养°(x,y)。

~~~text
na fama fike dofi na dagi liyu hofu ni ni tehu na hofu na fibo tife
∀x∀y(F(x,y) → G(x,y))

na fama fike dofi na dagi liyu hofu ni ni mufo na hofu na fibo tife
∀x((∃y F(x,y)) → ∃z(F(x,z) ∧ G(x,z)))
~~~

强读由全称限制中的 → 引出。弱读在后件重复限制，要求同一农夫拥有且喂养至少一头驴。多个标签按见证元组处理。两个不重叠的量词可能打印相同编号，作用域各自独立。

## 5　时体情态、事件与数学

### 5.1　评价点与实例

裸命题时间中立，时间由语境决定。根参照点供显式时间词读取，不给裸句自动加上 @[S]。对同一次工作加地点和速度时，共享实例 r。把命题放到某个时间评价时，改变的是内层的参照点。两种操作的辖域可以不同。

S 表示当前叙述者发话时间，T=c[time] 表示当前参照时间。不开 speech 时根 T=S，开启时每轮根 Sᵢ=Time(uᵢ)。T 是解释命题的参数，不附着在每个原子上。`mufe` 取 S，`saka` 读 T，`moti` 回到 S。时间定位可嵌套，退出即复原，下一句不自动继承上一句的局部时间。

~~~text
at(t,P)(c)      = @[t](P(c[time↦t]))
someTime(A,P)   = ∃t[(IsTime(t) ∧ A(t)) ∧ @[t]P]
everyTime(A,P)  = ∀t[(IsTime(t) ∧ A(t)) → @[t]P]
past(P)         = someTime(λt.t<T, P)
future(P)       = scope(someTime(λt.T<t, P))
during(I,P)     = someTime(λt.In(t,I),P)
throughout(I,P) = everyTime(λt.In(t,I),P)
until(P,Q)      = ∃t∈Time[t≥T ∧ @[t]Q ∧ ∀u∈Time(T≤u<t → @[u]P)]
since(P,Q)      = ∃t∈Time[t≤T ∧ @[t]Q ∧ ∀u∈Time(t<u≤T → @[u]P)]
~~~

比较符是 Before 及其否定的时间简写。A 在原环境求结构，P 在 t 下构造。kawo 构造左闭右开区间 [起点,终点)。强直到、强自从必须有端点，允许 t=T。with(time,t,P) 只改变读值环境，at 还保留定位节点。`febi` 与 `gegu` 量化时间，`pele` 定位整命题，`fabe/tala` 相对于 T 偏移时长，`malo/luhe/sasi` 相对于 S 取日历日。`kali/lihi/feso` 相对于转述实例的 Time(r) 取日历日。近、远、日历、时区和参照区间由模型解释。预测式 gegu、padu、kiye、sasi、tala、feso 由 scope 关闭见证。时间全称、否定等还按 §4.3 关闭。

~~~text
ye tehu na hoti tete na na hoti bimu ni febi       ∀x(人°(x) → ∃t(t<T ∧ @[t]病°(x)))
na ye tehu bimu ni febi                             ∃t(t<T ∧ @[t]∀x(人°(x) → 病°(x)))
~~~

实例时间用 feye(r,t)、lama(r,I)、sulu(r,t)、kewi(r,t)、seda(r,d) 等普通 R 附加，各自有隐含见证。kuga 将 In(τ(r),I) 施加于原实例，bule 将 Elapsed(r,T,d) 施加于同一实例。已历时长与总时长可同时约束。施事、工具、地点、原因、材料、结果、频率和实例间关系都可照 §3.4 任意叠加。gohu、mugu、hade、giyu、mohe 区分状态、活动、有终点的过程、瞬时达成和单次瞬时动作。lowa 另述终点已达。事件同一性必须通过变量共享显式表达。

### 5.2　体貌、情态与证据

完整体 PFV、非完整体 IPFV、进行 PROG、完成关联 PERF、经历 EXPER、结果 RES、习惯 HAB、反复 ITER、前瞻 PROSP、BEGIN、CONT、STOP、FINISH、RESUME 都保留内涵记号。没有 PROG(P)⇒FINISH(P) 规则。PRE[B](A) 单独保存背景 B 和断言 A，只有 A 能导出标记，不自动投射或容纳预设。

| 词 | 背景，先前阶段 Prior(T) | 断言，当前 T |
| --- | --- | --- |
| mage 已经 | ¬P | P |
| seko 仍然 | P | P |
| gewo 尚未 | ¬P | ¬P |
| mese 不再 | P | ¬P |

again 要求不同的较早场合，almost(P)=NearRealization(P)∧¬P。often 和 rarely 分别约束 OccRate 的高比例、低但非零比例。相关场合和阈值由模型确定。无相关场合不擅自补零。

~~~text
mayOn(B,P)  ≔ ◇[B]P
mustOn(B,P) ≔ ¬◇[B]¬P
permit(P)   ≔ ◇[Norms]P         oblige(P)   ≔ □[Norms]P
forbid(P)   ≔ □[Norms]¬P        optional(P) ≔ permit(P)∧permit(¬P)
~~~

**制作与量化**　描述有预期制品的活动时，要区分当前过程和完成条件。以 `hada` 为例，第二项仍取实体。开启 logic 和 math 后，`na wi hada mapunweutame ni dofu` 表示“我正在制造一台电脑”，简写为 `PROG(∃=1 x [电脑(x) ∧ 制作(我,x)])`。一般说“在造电脑”可直接说 `na wi hada mapunwe ni dofu`，也可把 `tame` 换成 `tomi`，只要求完成条件中至少有一台，不规定上限。

hada、liya、seso 仍接制品实体。目标尚未实现的解读来自进行体的作用域，未给这些谓词固定添加目标描述。进行中的制作须已有实际动工的阶段。对这类读法，从当前阶段出发，在保持这项活动的目标、按正常方式延续至完成的情形中评价内层制品条件。这些延续须非空，各延续可有不同的制品。计数限于谈论的这项制作，数制品而非步骤、零件或制作事件。恰一台要求完成条件中满足描述的电脑恰为一台，不限制其他种类的产物。单有计划不够，现实中途报废也不推翻先前的进行断言。此为制作类进行读法的解释条件，解析器保存作用域，不计算可能的延续。

`PROG(∃x P(x))` 不普遍推出 `∃x PROG(P(x))`，也不保证现在或将来有满足 P 的对象。比较 `mapunwe tomi na hoti tete na na wi hada hoti ni dofu`，它从外层先取一台电脑，因而要求外层已有这样的对象。若要明说达到终点，`na wi hada mapunweutomi ni fohi lowa` 把终点条件加在制作实例上。若还要指定实际产物，可以说 `mapunwe tomi na hoti tete na na wi hada hoti ni meba medo hoti`，同一台电脑既是制作的第二项，也是同一次制作的产物。时点另行指定。建造房屋、编织成品可作同样区分。修理已有设备时，若要强调设备已存在，可先指明设备或用外层量词。

| 依据 | 可能 ◇ | 必然 □ | 参数 |
|---|---|---|---|
| 一般 | migi | lohu | 命题 |
| 显式给定 | bali | paku | 依据、命题 |
| 已知信息 | tafi | kafu | 命题 |

表内 i 收尾提示可能，u 收尾提示必然。oToma biye ni kafu 说根据已知信息托玛一定在睡觉。oToma biye ni lutu 说托玛有义务睡觉。na oLuma lofi ni bali na oToma biye 则把依据限定为露玛所知道的情况。

一般、认识、规范、情境依据为 Generic、Knowledge、Norms、Facts。KnowledgeOf(x)、Goal(P) 或给定 e 也可作依据。只在同一依据内应用对偶。建议、概率性判断、转述证据、推断、亲见、证据来源独立表示。能力、意愿、打算、尝试、预期、信念、知识和希望可用 e>p>p 的普通关系表达，保留态度持有者和态度实例。义务、禁止、请求和命令分别见附录的模态词与交际词。

### 5.3　数码与数学

`lata tame fagi kayo sahu musa buwe sumi lugo dulu` 依次为 0…9。`sihi gobi lemu gema` 为 10、100、1000、1000000。`lali` 拼接整数数码串，`bepa` 插入小数点，`kayo bepa na lata lali musa` → 3.05。前导和末尾零保留。负数用 neg 包裹，分数用 div。自然语言输入中只依据组界，登记时的中缀优先级见 §7。

~~~text
setOf(A) = {x | A(x)}         members(S) = λx.x∈S
sizeOf(A) = card(setOf(A))    ℕ 包含 0
abstract(k,t) = λx:e.t[k↦x]   apply(f,x)=f(x)
compose(f,g)=λx.f(g(x))       derivative(f)=λx.diffAt(f,x)
sum(l,h,f)   ↦ Σ(l,h,λx.f(x))
product(l,h,f) ↦ Π(l,h,λx.f(x))
integral(l,h,f) ↦ ∫(l,h,λx.f(x))
~~~

离散和、积取含两端的整数范围。函数应用做形式代入。集合、数域、线性代数、总体统计量、概率、单位等保留带类型记号。次数与时长可组成频率。集合构造在给定模型允许的域内，不赋予无限制概括公理。不校验除数非零、量纲、矩阵形状、极限或积分存在性，不对任意高阶变量作量化。e 的符号项可在同一推导中表示不同数学对象。

## 6　转述、a 与对话

### 6.1　语境和报告

根话轮 uᵢ 取参与者 (Iᵢ,Yᵢ)。优先读 options.participants[i−1] 中的两个非空字符串，其次 alternate=true 时按 A→B、B→A 逐句交替，否则保留 Speaker(uᵢ)、Addressee(uᵢ)。参与者标签、名称文本和按名称所取的对象分别表示。actor、addressee 为本层行为参与者。

交际人称均为 e。定义 I = Iᵢ，Y 在直接行为中取当前 addressee（可由 sufe 指定），在嵌入的转述帧中取 Yᵢ。下表仅在 speech 开启时展开，关闭时五词均按 §3.4 处理。

| 词 | speech 解释 | 指称约定 |
| --- | --- | --- |
| wi | I | 根话轮说者 |
| yu | Y | 上述听者 |
| hiyu | Inclusive(I,Y) | 包含双方的我们 |
| hiwi | Exclusive(I,Y) | 包含 I、排除 Y 的我们 |
| huyu | YouPlural(Y) | 以 Y 为中心的你们 |

hiwi、hiyu、huyu 的第一元音依次为 i、i、u，词尾保留 wi 或 yu。hiwi 说的是我方，hiyu 把你也算进去，huyu 说的是你们。这是三个整词的助记。

群体项是 e 型符号项，成员、人数与群体同一性由模型解释。解析器不枚举成员，也不把群体谓述自动分配给成员。meti 使用本层行为的两个参与者，嵌入时可与 hiyu 不同。命题转述需启用 logic 才建立报告帧。bobe、belo、kowa、suho 由语境确定对象或地点，在各模组下均为普通词。它们不读取话轮，也不自动回指。绑定和可及性另见 §4.2。

~~~text
cᵣ = push(c,{speechEvent:r, speaker:s, listener:y, time:Time(r)}, embedded=true)
report_w(s,P) = ∃r.w(r,s,⟨P(cᵣ)⟩)                       y = Addressee(r)
tell_w(s,y,P) = ∃r.w(r,s,y,⟨P(cᵣ)⟩)
cᵣᵃ = 同一报告帧再含 {actor:s,addressee:Addressee(r),target:空}
reportAct(s,a) = ∃r.Perform(r,a(cᵣᵃ))
~~~

报告者及明示的听者先在外层解释。report 用于 sewi、mema、tawo、godu，tell 用于 somo、sugu。bumi 接 e 和 a，sufe 指定行为的受话者。bumi 内原听者随 sufe 同步，普通命题转述有自己的 listener。keki 取本层发话实例。beho 通过 outer(speechEvent,…) 移除最近的报告帧，需要确实存在更外层报告。裸补语只改变参照环境，不增添时间断言。一般信念关系 luda 不创建转述环境。

| 取指方式 | 说者 | 听者 | 时刻 | 地点 |
|---|---|---|---|---|
| 直接读本层转述，e | fami | fahu | fata | fawa |
| 给出发话实例，e>e | hemi | hehu | heta | hewa |

oLuma somo oToma na fami poda fahu 表示露玛告诉托玛自己看见了对方。若用 hoti 标记一次发话，hoti hemi 就取那次发话的说者。显式说者可在转述里直接取得，给出事件则产生 Speaker(r) 项。首音节 fa、he 仅作系列助记，四对词都按整词登记。

~~~text
belo sufe na biye duwo                Command(A,belo°,biye°(belo°))                  : a
bobe bumi na belo sufe na biye duwo   ∃r.Perform(r,Command(bobe°,belo°,biye°(belo°))) : p
bobe lume 「biye duwo」             ∃r.lume(r,bobe°,Text("biye duwo"))            : p
na biye sise ni duwo                  Command(A,B,¬biye°(B))                          : a
na biye duwo ni goko                  类型不合，not 需要 p
~~~

### 6.2　行为构造与回应

行为是结构化值。act(kind,…) 的语义参数依次为 actor、addressee、内容。p 内容保留原树，N/R 保留函数空位。reply 同样包含参与者和可选目标。manner、aside 包裹主行为，topic、focus 标记项。suya、duwo 对性质填受话者，goda 填行为者，meti 填 Inclusive(actor,addressee)。feku 接任意 p。dabo 把 p 包成显式断言以供修饰或报告。

| 先行类型 | 可用回应 | 对应结果 |
| --- | --- | --- |
| pepu(p) 是非问或 assert(p) | lewe / gihu | commitment = p / ¬p，保留原否定 |
| pahe(N) 特指问 | x dola | commitment = N(x) |
| miye(R) 双项问 | x situ y | commitment = R(x,y)，按原次序 |
| fuho(p,q) 选择问 | guyu / foso | commitment = p / q，无另一项为假的推论 |
| 任意问题 | dube | unknown，关闭该问题，不作命题承诺 |
| request、command、propose | muwi / lagu | 接受时 undertaking 为原行动内容，拒绝无此项 |
| 任意已解释话轮 | fimo / piwi | 收到 / 请重复，允许已答，不关闭先行话轮 |

问题中的人称、时间、指称在提问时确定。回答仅对所绑定的变量作代入，原有的限制性质也保留。命题承诺 commitment 记录说者表态，undertaking 记录行动承诺，不蕴含外部事实或实际完成。断言直接给出 commitment，承诺直接给出 undertaking。焦点和话题保留在话轮树中，在承诺中擦除。旁注不生成额外话轮。

### 6.3　话轮解释顺序

1. speech 开启，或组合后出现顶层 act、reply、manner、aside，且各句为 p 或 a 时，逐句将裸 p 提升为 Assert(Iᵢ,Yᵢ,p)。a 原样保留。只登记最外层，任何嵌入行为均不作用于当前对话。
2. 先执行 §4.3。穿过 manner 和 aside，只有主 assert 的内容可更新 Γ。旁注、提问、指令、报告内容等可读取但不能导出新标记。单句内部闭合，多轮共享见证列入 dialogue.bindings，显示为 ⟦x₁,…⟧。接受或回答所得的承诺不另行运行一次个体引入。
3. 再按 u₁…uₙ 的顺序解析 history。last、question、assertion、request 按类别取最近话轮，分别对应 masi、gume、foka、sati。pada 要求已展开的无前导零十进制正整数序号，第一轮为 1。内嵌报告保留 LocalHistory。fasu 生成 ContentOf(u)，不还原或执行所指内容。
4. 默认取最近、类型相容、未回答且无已知参与者冲突的先行话轮。两个方向均检查，同种显式参与者标签或同种 name 的值不同视为冲突，符号投射、定描述和按名称所取的对象不自动做身份推理。fimo、piwi 可指已答话轮。`目标 gasa 回应` 显式指定既往话轮，覆盖距离、方向和已答限制，仍检查回应类型。缺少目标时保留 pending 和 diagnostics，未指定目标的 fimo 可独立使用。未展开的 a 只作 opaque 记录，不当作可答行为。
5. 写入 replyTo，实质回答、接受、拒绝与 unknown 在目标上写 answeredBy。问候、感叹和自定义行为仅记录其结构，任意新标签不会自动产生承诺推理。单个 p 仍以 p 返回，单个 a 仍为 a。多句 dialogue 是有序容器。JSON 中 turns 记录各轮结果。身份判定、隐含意图、讽刺、礼貌效应、对话真值修订均不做额外推断。

## 7　统一语义元语言与词汇登记

### 7.1　词与解释

普通词提供性质、关系或输出值，特殊词由定义改变绑定、作用域、语境或表示方式。判别依据是组合语义。以代词为例，bobe 和 belo 由模型给出语境近指和远指对象，按普通 e 词处理。wi 和 yu 在交际中读取话轮角色，hoti 等读取局部绑定或语篇先行词，分别有专门定义。同为 e 并不要求相同的取值过程。

词典按语义领域编排，学习索引将普通词分为基础、扩展与术语接口。基础 600 项、扩展 625 项、术语接口 2 项。所有层都能独立进入相同的组和实例构造。未登记的合法形不自动取得任何义项。

**数据合同**

外部输入是词条数组，或下列单模组包。UTF-8 JSON。CLI 的多个 `--dict` 都向同一个名字空间追加，不能覆盖已存在词形。

~~~json
{
  "format":"suli-mod/1",
  "mod":"demo",
  "entries":[
    {"word":"kupa","type":"e>e>e","symbol":"⊛","style":"infix","gloss":"二元运算"},
    {"word":"papi","type":"e>e>e>p","formula":"@kupa(X,Y)=Z","gloss":"第三项为运算结果"}
  ]
}
~~~

包只接受 format、mod、entries，entries 必须非空。包内条目继承 mod，重写时必须同名。数组允许不同模组和普通词同时出现。内置词条为 lexicon.js 中的对象数组。每一行的释义注明参数次序。独立登记时传 JSON 对象数组，不传简表文本或附录的派生字段。

| 字段 | 规则 |
| --- | --- |
| word | 必填，小写单个 Word，不得为 na、ni、Text、多个词或带空白的拼写。预留感叹词形不得登记。全局唯一 |
| type | §3.1。普通词可缺省，推断仅作用于当次出现。特殊定义必填 |
| gloss、group | 可选字符串，分别为释义和分类。释义不参与求值或翻译 |
| target | 可选。只用于签名为 R 的词，值须为已登记 Q>e 词形。第二项为目标位置，内置使用 hefa。它只规定类型转换，不决定普通或特殊分类。 |
| mod | `^[a-z][a-z0-9_-]{0,39}$`。op 可继承解释码的默认模组，formula、expand、symbol 需明确所属模组或从包继承 |
| op | 附录 A 中的解释码。须与词条有相同展平签名。省略或 `-` 表示此字段不提供特殊定义 |
| expand | 前缀表达式，按 §7.3 组合 |
| formula | 中缀表达式，先降为 expand，再作相同校验 |
| symbol、style | 未解释符号，symbol 为非空白字符串，长度 1…64，无 U+0000…001F。style 缺省 call，constant 要求零元，infix 要求二元，call 接任意已声明元数 |
| fold | 特殊词可选。true 表示同组内左结合，{"min":2} 要求至少两项。{"by":"mewe"} 表示先逐项应用本词再用 mewe 合并 |
| chain | 特殊关系 R 可选。adjacent 比较相邻项，pairwise 比较所有位置对。不能与 fold 或 target 同用 |
| nuclear | 量词模板可填 true。须有 expand 或 formula，签名展平后以 N>p 结尾。将实例修饰传给末项性质，整句无共同实例。省略时沿用展开式本身的行为。 |

直接 fold 要求签名 T>T>T，按 §3.1 展开末项校验。只给一项时沿用部分应用，min 为 2 时拒绝。by 要求本词为 A>T，合并词为同模组的 T>T>T 特殊词，不能再次指定 by。配置作用于表层组，模板内部按声明签名调用。关闭模组保留参数结构，按普通词读。share 的单步为 e>R>e>p，后续重复 R、e。以 (R bupu) 为中心时，先把同一 R 配给每个宾语，见 §3.3。混合比较仅允许直接登记为 adjacent 的词。两两比较单组至多展开 4096 对。例见 §3.3。

词典允许前向声明目标封装词，未声明或签名错误时拒绝登记。内置 tomi 的解释码为 some，只有相应登记存在时才自动补此词。所有补出的词和明写时遵循相同模组开关。元语言模板中的参数不自动插词。

拒绝未知字段。有效 op、expand、formula、symbol 至多选一，均无则普通。style 仅随 symbol。普通词即使附有 mod 也无特殊展开。包名不限定词形或语法。

~~~text
Special(w) ≔ (op≠"-") ∨ has(expand) ∨ has(formula) ∨ has(symbol)
Enabled(w,M) ≔ Special(w) ∧
    [mod(w)∈M ∨ (mod(w)=logic ∧ op(w)∈{eq,var,bind} ∧ math∈M)]
meaning(w,M) ≔ Enabled(w,M) ? compiled(w) : ordinary(w,flat(type(w)))
~~~

内置 logic 管逻辑、动态、实例、转述和 TAM，math 管数码及数学，speech 管交际人称、行为和话轮。默认 M=∅。math 不自动开启全部 logic，speech 也不自动开启 logic。`--dialogue` 作为前端快捷方式同时开启 logic、speech 和双人语篇。M 中的其他名字须由已登记词条提供。

**依赖与开关**　先读取整个词典和签名，再编译全部有类型的定义，允许前向引用，拒绝环、无类型依赖或签名错，即使对应模组未开。开关选择的是句中词形的解释。模板内部引用解释码或 `@word` 直接组合已编译含义，即使被引词在输入串里处于关闭状态。传给模板的实际 Suli 论元仍按自身开关解释。引用使用编译后的语义值，不做字符串宏替换。

### 7.2　登记步骤与最小范式

内置实词分开记录用途（group）、组合类型（type）和解释方式（op 及其模组）。主题相同可以使用不同的类型或解释方式。仅靠关系、性质或输出值即可表达的词采用普通登记。需要读取帧、绑定、改变作用域、构造行为或生成专用记号时，才登记相应的特殊定义。开放的名称数据用 §2.3 表达。组名和释义均不改变逻辑树。

1. 定核心论元次序和返回类型。以“向某人借宿”为例，可把普通实例关系登记为 `{"word":"kupo","type":"R","gloss":"向某人借宿，借宿者／接待者"}`。新增实例角色同样用 R 或 N，然后以 meba 或 fohi 组合。
2. 需要专门语义时，已有操作可用 op，已有操作的组合用 expand 或 formula，独立形式记号用 symbol。新角色、转述视角、数制、话语行为等优先组合现有构造。
3. 写出 flat(type)，把每个实参标成 $1…$n，含末端别名展开而来的参数。可省、重用、换序或作为函数调用，整式类型须为最终 b。例 `R>R` 的 flip 是 `$1($3,$2)`。
4. 先编译全词典，再用模块关、开两组例子比较一般式、逻辑树和诊断。有作用域的词需测嵌套、缺环境和越界。更改内置词典时同步 frames.js 的逐词用例，执行 §8 的检查。

~~~json
[
  {"word":"pape","type":"e>e>p","mod":"math","formula":"(X+1)*3=Y"},
  {"word":"lapu","type":"e>e>e>p","mod":"math","formula":"X#Y=Z"},
  {"word":"lupo","type":"p>p>p","mod":"logic","expand":"and($1,not($2))"},
  {"word":"paka","type":"N>a","mod":"speech","expand":"manner(polite,act(request,$1(get(addressee))))"}
]
~~~

`(X+1)*3=Y` → `eq(mul(add($1,d1),d3),$2)`。`X#Y=Z` → `eq([#]($1,$2),$3)`。# 为该模组下新二元函数。若新运算需要在 Suli 句中单独出现，再给它定义词形，如 math-demo.json 中的 pupa。外部名称仅是示例，不能和附录 D 的同名词重复导入。

### 7.3　前缀语言 expand

~~~ebnf
expr     ::= atom [ "(" [ expr ("," expr)* ] ")" ]
atom     ::= slot | id | "@" id | "[" sign "]" | JSON-string
slot     ::= "$" [1-9] [0-9]*
id       ::= [A-Za-z] [A-Za-z0-9_]*
keyName  ::= [a-z] [a-zA-Z0-9_]*
local    ::= [a-z] [0-9]*
sign     ::= '#' | '%' | '&' | '@' | '~' | '|' | Unicode_Sm
~~~

标识符区分大小写。空参数括号在规范化时省略。JSON 字符串只供 spell 的字面片段。先识别下述专用构造，再查局部变量、槽和方括号符号，普通名称优先解释码，然后有类型词形，`@word` 强制词形。`[σ]` 构造模组内 e>e>e 的 custom 中缀符号。可部分应用函数，不能超元或越界。模板中 `$1($2)` 要求第一个槽本身为相应函数，不会自动把 e 当谓词。

| 形式 | 类型与定义 |
| --- | --- |
| `lambda(x,E)` | x:e，E 最终类型 b，结果 e→b。局部名匹配 local，不能是已有解释码，作用域中不能重复绑定同名局部变量 |
| `forall(x,P)`、`exists(x,P)` | x:e，P:p，构造 ∀x.P 或 ∃x.P。局部名只在体内有效 |
| `get(k)` | e，读最近含 k 的帧，无绑定报错 |
| `with(k₁,v₁,…,kₙ,vₙ,E)` | n≥1，vᵢ:e 在外层同时解释，键互异，压入单帧，仅在 E:b 中生效，返回 b |
| `outer(k,E)` | E:b，移除最近含 k 的整帧，须有再外一帧含同键。其他无关帧保留 |
| `scope(P)` | p→p，读取外层可及标签，内部新标签闭合，消解后不留 scope |
| `spell(mode,z₁,…,zₙ)` | n≥1，返回 e，每片为 JSON 字符串或 e。静态片段可在编译期合并，动态片段在调用时检查 |
| `act(k,…)` | a，行为名 k 为 keyName。可带 e、p、N、R 内容。ask 仅接 p、p 与 p、N 或 R。assert、command、request、promise、propose、wish 各接一个 p |
| `manner(k,A)` | A:a，结果 a，保存方式名及原行为 |
| `reply(k,…)` | a。answer 接一个或两个 e，其余回应零内容。由 with(target,u,…) 指定显式目标 |
| `history(k)` | e。k 为 last、question、assertion、request，或返回 e 的序号表达式 |

act、manner、reply 的 k 是标签，无需另行登记。affirm、deny、answer、firstChoice、secondChoice、accept、decline、unknown、acknowledge、repeatRequest 作为回应保留，不能交给 act。ask、assert、command、request、promise、propose、wish 不能交给 reply。opaque 是引擎保留名。新 reply 名按一般可回应话轮匹配，不自动填写承诺或关闭先行话轮。

**键与拼写**　get、with、outer 的 k 是静态 keyName 或传入带 key 的 var 的 e 槽（如 $1）。静态名称跨模组共享，必要时加自有前缀。内置 time、speaker、listener、speechEvent、actor、addressee、target 的含义见 §5–6。动态键使用代词的词形。局部环境值只承载 e。读取原说者等仍需要合法转述语境。

`spell(text,…)` 接文本项、数字串、JSON 字面片段，按序直接拼接。`spell(baseN,…)` 的 N=2…36，接字面片段、同进制整数串或合法的单个十进制数码。最终匹配 `[0-9A-Z]+(\.[0-9A-Z]+)?` 且每一位小于基数。不能再次把含小数点的数字节点当拼数输入。不转换进制。文本和数码均保留前导零。示例 `spell(base16,"A")` 与 `spell(text,$1,"-",$2)`。写进 JSON 时须再转义双引号。

### 7.4　中缀输入 formula

X、Y、Z 是 $1、$2、$3 的别写。函数、@word、$n、局部变量和字符串使用相同语义。无符号十进制整数逐位降为 d0…d9 与左结合 concat，保留前导零。小数用 decimal，量词用 forall、exists，乘法必须明写。圆括号覆盖优先级。

~~~text
低 → 高        内置中缀 → 解释码
1               ↔ iff       → if
2               ∨ or
3               ∧ and
4               = eq        ≠ != neq     < lt       > gt
                ≤ <= le     ≥ >= ge      ∈ member   ⊆ subset
5               + add       - − sub
6               * × · mul   / ÷ div      新符号 σ → [σ]
7               ^ pow
~~~

^ 与 → 右结合，其他二元符号左结合。前缀 ¬ 的操作数读到优先级 ≥4，负号读到 ≥7。未占用的新中缀限 `# % & ~ |` 或单个 Unicode Sm，排除 ¬、∀、∃。@ 用作强制词形前缀。显示式不保证是合法 formula。例如向量点积用 dot(X,Y)，公式中的 `·` 解释为乘法。赋予新谓词、其他元数、不同返回类型用 symbol 或已有模板。

### 7.5　编译与运行限制

| 项目 | 当前实现 |
| --- | --- |
| 词条表达式 | formula 输入及转换后的 expand 各不超过 2048 个 UTF-16 单元，递归深度检查 48 |
| 编译依赖 | 最多 64 层，静态成本上限 4096，按编译时引用的目标累计 |
| 运行模板 | 每次组合阶段共享 32768 次结果调用预算，用过模板时动态消解最多访问 131072 个节点 |
| 转写 | 每个 spell 结果最多 8192 个 UTF-16 单元 |
| 扩展边界 | 数据词包可定义有限组合、符号、局部语境、转写及行为。基础类型、全新绑定和传播算法、全新对话更新规则、新字形切分或求值器需要相应引擎支持 |

没有递归词义、外部代码执行或求值回调。结构、依赖、类型、静态字面片段在登记时校验。具体代词身份、实例可用性、动态片段、环境、可及性与回应关系在相应运行阶段检查。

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

## 附录 A　解释码全集

每行依次为解释码、签名、默认模组、定义。字段以制表符分隔。logic+math 表示两个模组任开一个均激活，登记时默认所属为 logic。取词形见附录 B。无直属词形的内部操作同样可在模板中引用，共 24 个。

~~~text
presuppose intersectMany generalBase epistemicBase normBase circumstanceBase closeTo highRate lowPositiveRate isTime timeBefore timeIn nearTime farTime otherOccasion priorStage negativeDuration elapsedAt dayBefore dayAfter previously someTime everyTime joint
~~~

### A.1　引擎定义，右侧为形式释义，w 表示当前词形（53）

~~~text
all	N>Q	logic	∀x.(X(x) → Y(x))
and	p>p>p	logic	X ∧ Y · 环境从左传至右
aside	p>a>a	speech	Aside(X,Y) · 旁注 X，主行为 Y
at	e>p>p	logic	@[X](Y[time↦X])
atLeast	N>e>Q	logic	card({x | X(x) ∧ Z(x)}) ≥ Y
atMost	N>e>Q	logic	card({x | X(x) ∧ Z(x)}) ≤ Y
contentOf	e>p	speech	ContentOf(X) · 符号投射
dayAfter	e>e	logic	DayAfter(X)
dayBefore	e>e	logic	DayBefore(X)
derivative	U>U	math	diffAt(X,Y) · U>U 展平为 U,e→e
eq	e>e>p	logic+math	X = Y
everyTime	N>p>p	logic	∀t.((IsTime(t) ∧ X(t)) → @[t]Y)
exact	N>e>Q	logic	card({x | X(x) ∧ Z(x)}) = Y
expose	p>N	logic	λr.D_X(r) · 需单一实例接口
fewer	N>e>Q	logic	card({x | X(x) ∧ Z(x)}) < Y
focus	e>e	speech	Focus(X) · 保持指称
hereExclusive	e	speech	Exclusive(hereI,hereYou)
hereI	e	speech	Iᵢ
hereWe	e	speech	Inclusive(hereI,hereYou)
hereYou	e	speech	非嵌入取当前 addressee，嵌入取 Yᵢ
hereYouPlural	e	speech	YouPlural(hereYou)
if	p>p>p	logic	X → Y · 前件标记在条件内全称闭合
iff	p>p>p	logic	X ↔ Y
joint	e	speech	Inclusive(get(actor),get(addressee))
mark	N>e>Q	logic	intro_Y(x,X(x)) ∧ Z(x) · Y 须有代词键
mayOn	e>p>p	logic	◇[X](Y)
members	e>N	math	Y ∈ X
modify	p>N>p	logic	D′(r)=D_X(r)∧Y(r) · 允许进入量词主述 §3.4
more	N>e>Q	logic	card({x | X(x) ∧ Z(x)}) > Y
most	N>Q	logic	card({x | X(x) ∧ Y(x)}) > card({x | X(x) ∧ ¬Y(x)})
none	N>Q	logic	¬∃x.(X(x) ∧ Y(x))
not	p>p	logic	¬X
ofAddressee	e>e	logic	Addressee(X)
ofPlace	e>e	logic	Place(X)
ofSpeaker	e>e	logic	Speaker(X)
ofTime	e>e	logic	Time(X)
one	N>Q	logic	∃!x.(X(x) ∧ Y(x))
or	p>p>p	logic	X ∨ Y
origin	e	logic	S 或 Time(uᵢ)
presuppose	p>p>p	logic	PRE[X](Y)
previous	e	logic	读取上句唯一可及候选或指定话题 §4.2
report	e>p>p	logic	∃r.w(r,X,⟨Y⟩ᵣ) · 听者 Addressee(r)，报告帧 §6.1
reportAct	e>a>p	speech	∃r.Perform(r,Yᵣ) · 行为者 X，内层行为帧 §6.1
sameDay	e>e	logic	SameDay(X)
setOf	N>e	math	{x | X(x)}
sizeOf	N>e	math	card({x | X(x)})
some	N>Q	logic	∃x.(X(x) ∧ Y(x))
someTime	N>p>p	logic	∃t.((IsTime(t) ∧ X(t)) ∧ @[t]Y) · §4.3
tell	e>e>p>p	logic	∃r.w(r,X,Y,⟨Z⟩ᵣ) · X 说者，Y 听者，报告帧 §6.1
the	N>e	logic	ιx.X(x)
topic	e>e	speech	Topic(X) · 保持指称
var	e	logic+math	以词形 w 为键，词法帧优先，其次 ref(w) 或数学名称 §4.2
weakAll	N>Q	logic	weakEvery(x,X(x),Y(x)) · §4.3
~~~

### A.2　记号节点，右侧为渲染形，保留 code 和参数（146）

~~~text
abs	e>e	math	abs(X)
add	e>e>e	math	(X + Y)
approx	e>e>p	math	(X ≈ Y)
card	e>e	math	card(X)
cartesian	e>e>e	math	(X ×ₛ Y)
cease	p>p	logic	STOP(X)
ceil	e>e	math	ceil(X)
choose	e>e>e	math	choose(X, Y)
circumstanceBase	e	logic	Facts
closeTo	p>p	logic	NearRealization(X)
closedInterval	e>e>e	math	closed(X, Y)
complete	p>p	logic	FINISH(X)
complex	e	math	ℂ
conditionalProb	p>p>e	math	PrGiven(X, Y)
continue	p>p	logic	CONT(X)
cos	e>e	math	cos(X)
counter	p>p>p	logic	(X □→ Y)
dayUnit	e>e	math	days(X)
degreeUnit	e>e	math	degrees(X)
det	e>e	math	det(X)
diffAt	U>e>e	math	D_at(X, Y)
difference	e>e>e	math	(X ∖ Y)
distance	e>e>e	math	dist(X, Y)
div	e>e>e	math	(X / Y)
divides	e>e>p	math	(X ∣ Y)
dot	e>e>e	math	(X · Y)
elapsedAt	e>e>e>p	logic	Elapsed(X, Y, Z)
empty	e	math	∅
epistemicBase	e	logic	Knowledge
euler	e	math	ℯ
even	N	math	even(X)
evidenceFrom	e>p>p	logic	Evidence(X, Y)
exp	e>e	math	exp(X)
experiential	p>p	logic	EXPER(X)
factorial	e>e	math	fact(X)
falsehood	p	logic	⊥
farTime	R	logic	Far(X, Y)
finite	N	math	finite(X)
first	e>e	math	fst(X)
floor	e>e	math	floor(X)
frequency	e>e>e	math	freq(X, Y)
gcd	e>e>e	math	gcd(X, Y)
ge	e>e>p	math	(X ≥ Y)
generalBase	e	logic	Generic
goalBase	p>e	logic	Goal(X)
gt	e>e>p	math	(X > Y)
habitual	p>p	logic	HAB(X)
highRate	N	logic	HighRate(X)
hourUnit	e>e	math	hours(X)
imag	e	math	ⅈ
imperfective	p>p	logic	IPFV(X)
index	e>e>e	math	index(X, Y)
inferred	p>p	logic	INFER(X)
infinity	e	math	∞
integers	e	math	ℤ
integral	e>e>U>e	math	∫(X, Y, Z)
intersection	e>e>e	math	(X ∩ Y)
interval	e>e>e	logic	Interval(X, Y)
isTime	N	logic	IsTime(X)
ite	p>e>e>e	math	if(X, Y, Z)
iterative	p>p	logic	ITER(X)
kilogramUnit	e>e	math	kilograms(X)
knowledgeOf	e>e	logic	KnowledgeOf(X)
lcm	e>e>e	math	lcm(X, Y)
le	e>e>p	math	(X ≤ Y)
limit	U>e>e	math	lim(X, Y)
ln	e>e	math	ln(X)
log	e>e>e	math	log(X, Y)
lowPositiveRate	N	logic	LowPositiveRate(X)
lt	e>e>p	math	(X < Y)
matrixMul	e>e>e	math	(X ×ₘ Y)
max	e>e>e	math	max(X, Y)
mean	e>e	math	mean(X)
median	e>e	math	median(X)
member	e>e>p	math	(X ∈ Y)
meterUnit	e>e	math	meters(X)
min	e>e>e	math	min(X, Y)
minuteUnit	e>e	math	minutes(X)
mod	e>e>e	math	(X mod Y)
monthUnit	e>e	math	months(X)
mul	e>e>e	math	(X × Y)
nand	p>p>p	logic	(X ↑ Y)
naturals	e	math	ℕ
nearTime	R	logic	Near(X, Y)
neg	e>e	math	−(X)
negativeDuration	e>e	logic	NegDuration(X)
neq	e>e>p	math	(X ≠ Y)
nor	p>p>p	logic	(X ↓ Y)
norm	e>e	math	norm(X)
normBase	e	logic	Norms
occasionRate	p>e	logic	OccRate(X)
odd	N	math	odd(X)
onset	p>p	logic	BEGIN(X)
openInterval	e>e>e	math	open(X, Y)
ordinal	e>e	math	ord(X)
otherOccasion	R	logic	OtherOccasion(X, Y)
pair	e>e>e	math	pair(X, Y)
parallel	e>e>p	math	(X ∥ Y)
percent	e>e	math	pct(X)
perfect	p>p	logic	PERF(X)
perfective	p>p	logic	PFV(X)
perpendicular	e>e>p	math	(X ⊥ Y)
pi	e	math	π
pow	e>e>e	math	(X ^ Y)
powerSet	e>e	math	𝒫(X)
prime	N	math	prime(X)
priorStage	e>e	logic	Prior(X)
probability	p>e	math	Pr(X)
probable	p>p	logic	PROBABLE(X)
product	e>e>U>e	math	Π(X, Y, Z)
progressive	p>p	logic	PROG(X)
proper	e>e>p	math	(X ⊊ Y)
prospective	p>p	logic	PROSP(X)
radianUnit	e>e	math	radians(X)
range	e>e>e	math	range(X, Y)
ratio	e>e>e	math	(X : Y)
rationals	e	math	ℚ
reals	e	math	ℝ
recip	e>e	math	recip(X)
recommend	p>p	logic	OUGHT(X)
reported	p>p	logic	REPORT(X)
resultative	p>p	logic	RES(X)
resume	p>p	logic	RESUME(X)
root	e>e>e	math	root(X, Y)
sd	e>e	math	sd(X)
second	e>e	math	snd(X)
secondUnit	e>e	math	seconds(X)
shift	e>e>e	logic	Shift(X, Y)
sin	e>e	math	sin(X)
singleton	e>e	math	singleton(X)
spanOf	e>e	logic	τ(X)
sqrt	e>e	math	√(X)
sub	e>e>e	math	(X − Y)
subset	e>e>p	math	(X ⊆ Y)
sum	e>e>U>e	math	Σ(X, Y, Z)
tan	e>e	math	tan(X)
timeBefore	R	logic	Before(X, Y)
timeIn	R	logic	In(X, Y)
transpose	e>e	math	transpose(X)
truth	p	logic	⊤
union	e>e>e	math	(X ∪ Y)
variance	e>e	math	var(X)
weekUnit	e>e	math	weeks(X)
witnessed	p>p	logic	WITNESS(X)
xor	p>p>p	logic	(X ⊕ Y)
yearUnit	e>e	math	years(X)
~~~

### A.3　展开式，右侧是可直接登记的模板（136）

~~~text
abstract	e>e>U	math	with($1,$3,$2)
accept	a	speech	reply(accept)
acknowledge	a	speech	reply(acknowledge)
address	e>a>a	speech	with(addressee,$1,$2)
admiration	a	speech	act(admiration)
affirm	a	speech	reply(affirm)
again	p>p	logic	presuppose(someTime(lambda(t,and(timeBefore(t,refTime),otherOccasion(t,refTime))),$1),at(refTime,$1))
ago	e>p>p	logic	at(shiftBack(refTime,$1),$2)
almost	p>p	logic	and(closeTo($1),not($1))
already	p>p	logic	presuppose(previously(not($1)),at(refTime,$1))
alwaysFuture	p>p	logic	everyTime(lambda(t,timeBefore(refTime,t)),$1)
alwaysPast	p>p	logic	everyTime(lambda(t,timeBefore(t,refTime)),$1)
amusement	a	speech	act(amusement)
answer	e>a	speech	reply(answer,$1)
answerPair	e>e>a	speech	reply(answer,$1,$2)
apologize	a	speech	act(apologize)
apply	U>e>e	math	$1($2)
askChoice	p>p>a	speech	act(ask,$1,$2)
askPair	R>a	speech	act(ask,$1)
askWhether	p>a	speech	act(ask,$1)
askWhich	N>a	speech	act(ask,$1)
bind	e>p>N	logic+math	with($1,$3,$2)
certain	p>p	logic	mustOn(epistemicBase,$1)
circumstantial	p>p	logic	mayOn(circumstanceBase,$1)
command	N>a	speech	act(command,$1(get(addressee)))
complement	N>N	logic	not($1($2))
compose	U>U>U	math	$1($2($3))
concat	e>e>e	math	spell(base10,$1,$2)
congratulate	a	speech	act(congratulate)
d0	e	math	spell(base10,"0")
d1	e	math	spell(base10,"1")
d2	e	math	spell(base10,"2")
d3	e	math	spell(base10,"3")
d4	e	math	spell(base10,"4")
d5	e	math	spell(base10,"5")
d6	e	math	spell(base10,"6")
d7	e	math	spell(base10,"7")
d8	e	math	spell(base10,"8")
d9	e	math	spell(base10,"9")
decimal	e>e>e	math	spell(base10,$1,".",$2)
decline	a	speech	reply(decline)
deny	a	speech	reply(deny)
diffProp	N>N>N	logic	and($1($3),not($2($3)))
disgust	a	speech	act(disgust)
doubt	a	speech	act(doubt)
during	e>p>p	logic	someTime(lambda(t,timeIn(t,$1)),$2)
elapsed	p>e>p	logic	modify($1,lambda(r,elapsedAt(r,refTime,$2)))
epistemic	p>p	logic	mayOn(epistemicBase,$1)
expressSurprise	p>a	speech	act(surprise,$1)
farewell	a	speech	act(farewell)
firstChoice	a	speech	reply(firstChoice)
flip	R>R	logic	$1($3,$2)
forbid	p>p	logic	oblige(not($1))
formal	a>a	speech	manner(formal,$1)
future	p>p	logic	scope(someTime(lambda(t,timeBefore(refTime,t)),$1))
greet	a	speech	act(greet)
hence	e>p>p	logic	scope(at(shift(refTime,$1),$2))
hesitation	a	speech	act(hesitation)
hundred	e	math	spell(base10,"100")
inInterval	p>e>p	logic	modify($1,lambda(r,timeIn(spanOf(r),$2)))
intersect	N>N>N	logic	and($1($3),$2($3))
intersectMany	N>N>N	logic	intersect($1,$2,$3)
joking	a>a	speech	manner(joking,$1)
listener	e	logic	get(listener)
million	e	math	spell(base10,"1000000")
mustOn	e>p>p	logic	not(mayOn($1,not($2)))
necessary	p>p	logic	mustOn(generalBase,$1)
noLonger	p>p	logic	presuppose(previously($1),at(refTime,not($1)))
notYet	p>p	logic	presuppose(previously(not($1)),at(refTime,not($1)))
now	p>p	logic	at(origin,$1)
oblige	p>p	logic	mustOn(normBase,$1)
often	p>p	logic	highRate(occasionRate($1))
onDayAfter	p>p	logic	scope(during(dayAfter(speechTime),$1))
onDayBefore	p>p	logic	during(dayBefore(speechTime),$1)
onSameDay	p>p	logic	during(sameDay(speechTime),$1)
optional	p>p	logic	and(permit($1),permit(not($1)))
outerSpeech	e>e	logic	outer(speechEvent,$1)
pain	a	speech	act(pain)
past	p>p	logic	someTime(lambda(t,timeBefore(t,refTime)),$1)
permit	p>p	logic	mayOn(normBase,$1)
polite	a>a	speech	manner(polite,$1)
possible	p>p	logic	mayOn(generalBase,$1)
previousAssertion	e	speech	history(assertion)
previousQuestion	e	speech	history(question)
previousRequest	e	speech	history(request)
previousTurn	e	speech	history(last)
previously	p>p	logic	at(priorStage(refTime),$1)
promise	N>a	speech	act(promise,$1(get(actor)))
propose	N>a	speech	act(propose,$1(joint))
rarely	p>p	logic	lowPositiveRate(occasionRate($1))
realization	a	speech	act(realization)
reassure	a	speech	act(reassure)
recent	p>p	logic	someTime(lambda(t,and(timeBefore(t,refTime),nearTime(t,refTime))),$1)
refTime	e	logic	get(time)
relAnd	R>R>R	logic	and($1($3,$4),$2($3,$4))
relOr	R>R>R	logic	or($1($3,$4),$2($3,$4))
relThen	R>R>R	logic	exists(z,and($1($3,z),$2(z,$4)))
relate	p>R>e>p	logic	modify($1,lambda(r,$2(r,$3)))
relief	a	speech	act(relief)
remoteFuture	p>p	logic	scope(someTime(lambda(t,and(timeBefore(refTime,t),farTime(t,refTime))),$1))
remotePast	p>p	logic	someTime(lambda(t,and(timeBefore(t,refTime),farTime(t,refTime))),$1)
repeatRequest	a	speech	reply(repeatRequest)
request	N>a	speech	act(request,$1(get(addressee)))
respectful	a>a	speech	manner(respectful,$1)
respondTo	e>a>a	speech	with(target,$1,$2)
restrictRel	N>R>Q>N	logic	and($1($4),$3($2($4)))
secondChoice	a	speech	reply(secondChoice)
self	R>N	logic	$1($2,$2)
share	e>R>e>p	logic	$2($1,$3)
shiftBack	e>e>e	logic	shift($1,negativeDuration($2))
since	p>p>p	logic	exists(t,and(and(isTime(t),not(timeBefore(refTime,t))),and(at(t,$2),everyTime(lambda(u,and(timeBefore(t,u),not(timeBefore(refTime,u)))),$1))))
soon	p>p	logic	scope(someTime(lambda(t,and(timeBefore(refTime,t),nearTime(t,refTime))),$1))
speaker	e	logic	get(speaker)
speechEvent	e	logic	get(speechEvent)
speechPlace	e	logic	ofPlace(get(speechEvent))
speechTime	e	logic	ofTime(get(speechEvent))
state	p>a	speech	act(assert,$1)
still	p>p	logic	presuppose(previously($1),at(refTime,$1))
surprise	a	speech	act(surprise)
ten	e	math	spell(base10,"10")
thank	a	speech	act(thank)
thousand	e	math	spell(base10,"1000")
throughout	e>p>p	logic	everyTime(lambda(t,timeIn(t,$1)),$2)
today	p>p	logic	during(sameDay(origin),$1)
tomorrow	p>p	logic	scope(during(dayAfter(origin),$1))
turnNumber	e>e	speech	history($1)
unavoidable	p>p	logic	mustOn(circumstanceBase,$1)
unionProp	N>N>N	logic	or($1($3),$2($3))
universe	N	logic	eq($1,$1)
unknown	a	speech	reply(unknown)
unless	p>p>p	logic	if(not($2),$1)
until	p>p>p	logic	exists(t,and(and(isTime(t),not(timeBefore(t,refTime))),and(at(t,$2),everyTime(lambda(u,and(not(timeBefore(u,refTime)),timeBefore(u,t))),$1))))
urgent	a>a	speech	manner(urgent,$1)
welcomeReply	a	speech	act(welcomeReply)
wish	p>a	speech	act(wish,$1)
yesterday	p>p	logic	during(dayBefore(origin),$1)
~~~

## 附录 B　全部内置实词

按主题列出，同一系列相邻排列。各行依次为 word、type、op、group、gloss、mod、expand、target、fold（JSON）、chain、nuclear、助记来源，以制表符分隔。助记来源仅供学习，— 表示未记录。语言名与源形表示音义比对，系列标记提示词形规律，联想不主张历史词源。op 为 - 且无模板的词按 §3.4 解释。其他词通过附录 A 的解释码或本行定义展开。词义中的斜线按论元顺序排列。

普通词的学习分层不参与语义解释。基础表包括下列两组以外的全部普通词。

扩展层

~~~text
gefa hefa fetunmupi mapunwe dowensemanwe pihe falo hide hawa heto defa paye safa hoye pafa lesenye
simanlema simanmiya mudanlema mudanmiya mudanladi gufunlema gufunmiya habi kemi lewi mewa halo faha
koto bole moko gohi lose hoka hobi kebu lehe babo dowi libe luwonmoho tumunmiponluwo wonhiha
tuwinmewa tilangiwi tilangiwinloyo lawanbime tusindehi giwinteye fulansuwi tumungide fawo husa kufa
hafi huma soya bahunlusinwa kumansami lolanfato fudenfuhu fudenlola hiwo lefe hiye meda busi fowe
mimu lumo kuko lahi tifo silinloyo tumunhiwo wondesa huwanhuya dewonmihi folu keho heya katanpihu
katanbuku muwenpihu katandudo katanmemo katantila katantope fumanmiwo fidunheya kilunmihi katanlihu
katanfati katanhumu katankihi katanfafu katanteye katanfusa katanpima fihanya bifonheya bifonmemo
muwensoma heyanfiha kobunmoye kobuntowa kobunfahi foya pafu pifa huwe pawo lafa faba mafa kafa hesi
hema tihu bili baha mopu meho dade gihe mitu hati tusi tuyo fime somu sope lofa hefo popa feyu sale
seme suse melo kase layo biwo fefe bama safe meyunbama dowenbama hebinbama lehanbama lebanbama
hamonbama mabinbama kasundesa lesondesa kasunmegu lesontabi golunhasa tulenmawi kobunmuhi moganmafa
gimangoha fasanlafi topentila labonhehi labonmeka giwinsulu giwinguyo fudenfalo kamanfudo famanwa
fasi fapo ludanfolo hawi pasa liki hake mile dema sepa puhi fesi sosa musu loyu piwa mete gilo duse
tewinbopo tewinpati tewinmeka kapansegi lasonsegi suwinloyo feganfudo pikonfudo seginfudo fasa kaku
buyandisi lafo lufo hota mape dosa lalu polinmubu kakinmubu lale dafo suwa hipu tume kiba komu bugi
fulo faya fowo lomunseda fulonmesi guyondudo tilanseda meyunseda potonseda sedanlama fumu suki hufi
lahe gela lehu tudu fusi hole mame mofa toki seso dali tohe fuwi moha muhu miwo sasu liha fati
fatinleso pedonfati duwangohu lakingohu duwansehe hufa pume dewa sita mibi dobo diyo sowe fuso habu
degu duta sabu moye dase soga miyu mihe towa samonfifa sahanmuwe peyonmesa peyonye peyonfufi sitanye
tuhanyo kobuntuha toyanmoho toyanye hulundewa lesondewa kakinbola kihinbola lidanbola lagansuso
susonfiwe mafe seke disi mepe feki hawo lusa suhi hasandeya hatinpasi luyansiha pamenmafe sogonmafe
gelonmafe molanmafe molandeya lusanhusa domunlusa sulenduli mayenbama tukendoye fulansodu
fulansodunwa guha femanhife kosa lolo keyo dike giya teli mofi poyu falinye falinpihu falinsudi
lelinluwa fetunbala mamonye sasunye bimunhifenye pilonyo fetunyo bukunwa sodunye fulanye halankihi
halanposa sodunwa satanyo mupanwa haminpihu fipa koso fofu bopi femo fume pete goye lamu ludi liye
sefu fofunlusu figonpihu fumenlema fumenmiya fumenbuwo sudinye falinhifenye poyunwa poyunye
lusunfewe satansite kosonye kadi lilu saya soti gute tefe lota migo kola tula dubi dotu boho hame
dilo teso mupa somanmowi bukantula lagangesu sesingafi kusunwe lomunya lokanya lalanposa lalantope
kube fowi bipu fihi gulu goli liso lawe hafo sote muwe sisa kome tewe sibi sudu faga fodo labanwe
labantope posantuha tuhanya tuhanfati posanwe lusanloyo tisenya kubenfalo tisenmaye tisenlaba
dikinya kotinya bitanya satunya meyunya tilanmatanya molanbama molanbamanloyo dowenhala sisi muka
lomi kisu leya sugo kigi sohu lipo haho tako fewo fiho gewe gepi hasi tedi guho foku paginbahu
fulonbahu mesinbahu lolanbime saminloti dehinmepe hatunmepe lolengamo gamonfato lagankusu kakinlopa
kakintepa talunlopa matanya kusunya bifo heko hemo fila bifonsamo bifonpihu bifongafi hekonloho
hekonya hekonmemo hekonfafu hekonseye hekonleso filanyo filanteye filankihi filanfolo filanhafo
filanfahi filanfuhu filantuku pimanfafu hekonguhe hekondudo hekonsoma fatinmemo wenmoga moganwe
wenkupi kupinhemo fumanhemo biganfumanhemo hemonhuhi hemongula hemonmeki hemonmedo wenpohe wenhife
degunwe laganwe wenfati huba feyanhuba hubanwa hubanmowi hubankihi hubanfudo hubanwe hubanya
hubanloho hubanfolo hubanlaba hubanhehi hubanfahi hubanhawa hubanheto hubanbopo hubanpati hubankimi
hubandiye polinwe hikinwe tuhanwa fafunya polinya miminya humunya matanwe tisenliso hubanpowa
hubanye powanheko lokanheko guhenheko hubanfasa hubanpohe hubanmumu hubanloke bifonhide hubanduhe
duhenfudo hubandegu hubanpihu hubanmeki hidenmeki hubanpofu hubandati mekinpiki mekinladu hubanbalu
hubansige hubansape mekinkadi tuhanduwa topenmuwe hubansema hubanfufi hubanposa tuhanfafa mekinpofa
hubanhuhi hubanlusi hubansuso sigenkewi lusinwa lusinloyo bowonmeki hubanbowo mabanbahu pofangafi
pofanye mabankila paganmowi pawanmowi kalanya paganpawa mekanmowi mekanwa pihundoye pagandoye
kakindoye gidenlowe doyenpihu doyensape mamonwa mamonyo mamonfufi lelinmamo luhinsofo lomunmeki
gulankala kalangula mamonguyo luhinguyo pagansatanwa lolanyo mamonkala mohankala kalanfolo kalansefu
femansefu mamonhada hadanwa kado degi duba kipo boga piba titu fobi kosanpehi gahi topo pewe dipe
feta mebu dele
~~~

术语接口

~~~text
mule loto
~~~

### B.1　交际人称（5）

~~~text
wi	e	hereI	交际人称	我，根话轮说者							联想 · 汉语「我」
yu	e	hereYou	交际人称	你，直接行为的受话者，转述中取根听者							联想 · 英语 you
hiyu	e	hereWe	交际人称	我们，包含说者和听者							i＋yu · 我方也有你，包含听者
hiwi	e	hereExclusive	交际人称	我们，包含说者，排除听者							i＋wi · 我方，不含听者
huyu	e	hereYouPlural	交际人称	你们，以听者为中心的复数群体							u＋yu · 你方，以听者为中心
~~~

### B.2　变量、绑定与回指（9）

~~~text
hupu	e	previous	变量、绑定与回指	它／其人（接续上句唯一候选或明确话题，不能作绑定标签）							联想 · hu 接上句，ho 系标签可多句复用
hoti	e	var	变量、绑定与回指	绑定或回指代词甲							回指甲 · ho 加 tame（1）的首辅音 t，奇数收 i
hofu	e	var	变量、绑定与回指	绑定或回指代词乙							回指乙 · ho 加 fagi（2）的首辅音 f，偶数收 u
hoki	e	var	变量、绑定与回指	绑定或回指代词丙							回指丙 · ho 加 kayo（3）的首辅音 k，奇数收 i
hosu	e	var	变量、绑定与回指	绑定或回指代词丁							回指丁 · ho 加 sahu（4）的首辅音 s，偶数收 u
homi	e	var	变量、绑定与回指	绑定或回指代词戊							回指戊 · ho 加 musa（5）的首辅音 m，奇数收 i
hobu	e	var	变量、绑定与回指	绑定或回指代词己							回指己 · ho 加 buwe（6）的首辅音 b，偶数收 u
tete	e>p>N	bind	变量、绑定与回指	把第一项代词绑定到第二项命题，构成性质							性质抽象 · 与函数抽象 sefi 对照，代词在前，命题在后
liyu	N>e>Q	mark	变量、绑定与回指	引入一个满足性质的对象，第二项给出回指标记							引入对象 · 先说性质，再放回指代词。与 tete 的代词位置不同
~~~

### B.3　量化与定指（19）

~~~text
tehu	N>Q	all	量化与定指	每个…都…							—
gefa	N>Q	-	量化与定指	类指。后一性质是前一类的典型特征，允许例外，不要求全称或固定比例。							联想 · generic 类指
fuyu	N>Q	most	量化与定指	严格过半的 A 满足 B，限有限域							—
tomi	N>Q	some	量化与定指	至少一个…满足…							—
sole	N>Q	none	量化与定指	没有任何…满足…							—
fako	N>Q	one	量化与定指	恰有一个…满足…							—
mufo	N>Q	weakAll	量化与定指	每个满足限制的对象都有一组见证使主述成立							—
gaya	N>e	the	量化与定指	唯一的…，有唯一性预设							—
mahe	N	universe	量化与定指	任意实体，无限制域							—
silo	Q	-	量化与定指	某个实体，不指定类别	logic	some(universe,$1)					—
leye	N>e>Q	exact	量化与定指	恰好 n 个 A 满足 B							恰好 e–e
fida	N>e>Q	atLeast	量化与定指	至少 n 个 A 满足 B							下限 i，含界 a
sowa	N>e>Q	atMost	量化与定指	至多 n 个 A 满足 B							上限 o，含界 a
gile	N>e>Q	more	量化与定指	多于 n 个 A 满足 B							下限 i，不含界 e
foke	N>e>Q	fewer	量化与定指	少于 n 个 A 满足 B							上限 o，不含界 e
mayu	N>Q	-	量化与定指	数量多，比较尺度由上下文给出	logic	@biga(sizeOf(lambda(x,and($1(x),$2(x)))))				true	—
lisi	N>Q	-	量化与定指	有少量，非空且数量小	logic	and(some($1,$2),@tila(sizeOf(lambda(x,and($1(x),$2(x))))))				true	—
dumo	N>e>R>N>e>p	-	量化与定指	参与指定关系的两端分别计数	logic	and(exact($1,$2,lambda(x,some($4,lambda(y,$3(x,y))))),exact($4,$5,lambda(y,some($1,lambda(x,$3(x,y))))))					—
sosu	N>e>R>N>e>p	-	量化与定指	同一实例内按指定关系的两端分别计数	logic	exists(r,and(exact($1,$2,lambda(x,some($4,lambda(y,expose($3(x,y),r))))),exact($4,$5,lambda(y,some($1,lambda(x,expose($3(x,y),r)))))))					—
~~~

### B.4　真值与同一性（13）

~~~text
losa	e>e>p	eq	真值与同一性	与…是同一个体					adjacent		—
goko	p>p	not	真值与同一性	并非							—
sala	p>p>p	and	真值与同一性	所列命题全部成立				true			且 a–a，与 faye 配对
boma	p>p>p	or	真值与同一性	所列命题至少一项成立				true			或 o–a，与 dose 配对
tufa	p>p>p	if	真值与同一性	若前项则后项							条件组 u–a
mipe	p>p>p	iff	真值与同一性	当且仅当							等价 i–e，与 liwa 配对
komi	p	truth	真值与同一性	恒真							—
sewa	p	falsehood	真值与同一性	恒假							—
liwa	p>p>p	xor	真值与同一性	异或，恰好一项成立							异或 i–a，与 mipe 配对
faye	p>p>p	nand	真值与同一性	与非，二者不全为真							与非 a–e，与 sala 配对
dose	p>p>p	nor	真值与同一性	或非，两项都不成立							或非 o–e，与 boma 配对
sude	p>p>p	unless	真值与同一性	A 除非 B，若非 B 则 A							条件组 u–e
muli	p>p>p	counter	真值与同一性	反事实条件，若 A 本会 B							条件组 u–i
~~~

### B.5　性质与关系操作（17）

~~~text
fupe	N>N>N	intersect	性质与关系操作	同时具有两种性质							—
beke	N>N>N	intersect	性质与关系操作	同一对象兼具两项或更多性质。A beke B C 表示同时满足 A、B、C。二项时与 fupe 等义。				{"min":2}			be 提示性质，k 或 g 提示全部
befu	N>N>N	unionProp	性质与关系操作	同一对象至少满足所列性质之一				{"min":2}			be 提示性质，f 提示至少一项
bigu	R>R>R	relAnd	性质与关系操作	同一对对象满足所列全部关系				{"min":2}			bi 提示关系，k 或 g 提示全部
bife	R>R>R	relOr	性质与关系操作	同一对对象至少满足所列关系之一				{"min":2}			bi 提示关系，f 提示至少一项
bupu	e>R>e>p	share	性质与关系操作	共享主项。X bupu R Y S Z 依次给出关系和宾语。X (R bupu) Y Z 共用一个关系，至少接两个宾语							—
tife	R>R	flip	性质与关系操作	互换二元关系的两个论元							—
sise	N>N	complement	性质与关系操作	性质的补集							—
fike	N>R>Q>N	restrictRel	性质与关系操作	限定 A，A 与量化对象存在指定关系							—
fipe	R>N>R>N	-	性质与关系操作	对每个同时满足 B(y) 和 R(x,y) 的 y，S(x,y) 都成立	logic	all(intersect($2,$1($4)),$3($4))					—
kapi	N>N>N	-	性质与关系操作	类内评价（类别／评价性质／对象）。属于该类，并按该类标准符合给定性质。	logic	and($1($3),@kado($1,$2,$3))					ka 同 kado，另要求属于该类
depo	N>R>N	-	性质与关系操作	类内居首（类别／严格优先关系／对象）。属于该类，且该类中没有排在它前面的成员。允许并列。	logic	restrictRel($1,flip($2),none($1),$3)					de 同 desa、degi，取居首者
taso	N>N>N	unionProp	性质与关系操作	两种性质至少满足一种							—
bewi	N>N>N	diffProp	性质与关系操作	满足前一性质但不满足后一性质							—
kahu	R>R>R	relAnd	性质与关系操作	同一对对象同时满足两个关系							—
mudu	R>R>R	relThen	性质与关系操作	关系顺接，先满足前一关系再满足后一关系							—
lule	R>N	self	性质与关系操作	关系作用于自身							—
~~~

### B.6　实例操作（3）

~~~text
fohi	p>N>p	modify	实例操作	用一个性质限定同一实例							—
meba	p>R>e>p	relate	实例操作	把同一实例作为关系的第一项							—
gami	p>N	expose	实例操作	取原谓述的实例作为量化或指称对象							—
~~~

### B.7　命题报告（6）

~~~text
sewi	e>p>p	report	命题报告	转述，说者／命题							—
somo	e>e>p>p	tell	命题报告	告诉，说者／听者／命题							—
mema	e>p>p	report	命题报告	询问是否成立，说者／命题							—
tawo	e>p>p	report	命题报告	请求使之成立，说者／命题							—
godu	e>p>p	report	命题报告	承诺使之成立，说者／命题							转述承诺 · 与直接承诺 goda 同用 god 开头
sugu	e>e>p>p	tell	命题报告	命令，命令者／受命者／命题							—
~~~

### B.8　转述与指称（13）

~~~text
fami	e	speaker	转述与指称	原说话者							转述 · fa 读本层原话，mi 取说者，i 呼应 wi
fahu	e	listener	转述与指称	原听者，未明说时保留听者项							转述 · fa 读本层原话，hu 取听者，u 呼应 yu
fata	e	speechTime	转述与指称	原发话时刻							转述 · fa 读本层原话，ta 取时刻，t 联想时间 T
fawa	e	speechPlace	转述与指称	原发话地点							转述 · fa 读本层原话，wa 取地点，wa 地方
keki	e	speechEvent	转述与指称	原发话实例							—
beho	e>e	outerSpeech	转述与指称	在上一级转述语境中取该项							—
kali	p>p	onDayBefore	转述与指称	原发话前一天某时							第二辅音 l 提示前一天，从原话看。与 malo 配对
lihi	p>p	onSameDay	转述与指称	原发话当天某时							第二辅音 h 提示当天，从原话看。与 luhe 配对
feso	p>p	onDayAfter	转述与指称	原发话后一天某时							第二辅音 s 提示后一天，从原话看。与 sasi 配对
hemi	e>e	ofSpeaker	转述与指称	取指定发话实例的说者							转述 · he 查给定发话，mi 取说者，i 呼应 wi
hehu	e>e	ofAddressee	转述与指称	取指定发话实例的听者							转述 · he 查给定发话，hu 取听者，u 呼应 yu
heta	e>e	ofTime	转述与指称	取指定发话实例的时刻							转述 · he 查给定发话，ta 取时刻，t 联想时间 T
hewa	e>e	ofPlace	转述与指称	取指定发话实例的地点							转述 · he 查给定发话，wa 取地点，wa 地方
~~~

### B.9　时间对象与实例（18）

~~~text
telo	e>e	spanOf	时间对象与实例	取给定关系实例的时间范围							—
kawo	e>e>e	interval	时间对象与实例	由起点与终点构成左闭右开区间							—
meha	e>e	sameDay	时间对象与实例	取给定时刻所在的日历日							—
doga	e>e>e	shiftBack	时间对象与实例	从第一项时间向前回溯第二项时长							—
miyo	e>e>e	shift	时间对象与实例	从第一项时间向后推移第二项时长							—
kuga	p>e>p	inInterval	时间对象与实例	同一实例的整个时间范围在给定区间内							—
bule	p>e>p	elapsed	时间对象与实例	同一实例截至参照时已持续给定时长							—
fiwa	e	-	时间对象与实例	昨日某时，语境指定的昨日某一时刻							—
lifa	e	-	时间对象与实例	明日某时，语境指定的明日某一时刻							—
mowa	R	-	时间对象与实例	早于（时间参照甲／时间参照乙）。甲早于乙。区别实例次序。							—
pabi	N	-	时间对象与实例	在昨天，实例发生或成立于昨天							—
milu	N	-	时间对象与实例	在今天，实例发生或成立于今天							—
luye	N	-	时间对象与实例	在明天，实例发生或成立于明天							—
sawa	N	-	时间对象与实例	在前天，实例发生或成立于前天							—
gale	N	-	时间对象与实例	在后天，实例发生或成立于后天							—
masa	N	-	时间对象与实例	时间点，不带持续长度的时刻							印尼语 masa · 此处指时间点
sahe	N	-	时间对象与实例	时间区间，按两端及开闭条件区分							—
diha	N	-	时间对象与实例	参照时刻，用作参照的时间点，不必等于发话时							—
~~~

### B.10　时态与时序（21）

~~~text
febi	p>p	past	时态与时序	早于当前参照时间的某时							f 起头，和 fabe 一样向过去看。与 gegu 配对
gegu	p>p	future	时态与时序	晚于当前参照时间的某时							—
moti	p>p	now	时态与时序	在叙述者发话时刻判断命题							—
pele	e>p>p	at	时态与时序	在指定时间判断整个命题，局部切换参照时间							—
mufe	e	origin	时态与时序	叙述者发话时间 S							—
saka	e	refTime	时态与时序	当前层的参照时间 T，最外层默认 S							—
pufi	p>p	alwaysPast	时态与时序	过去一切时刻							保留 pu，f 呼应 febi 过去某时
luso	p>p	alwaysFuture	时态与时序	未来一切时刻							—
mugo	p>p	recent	时态与时序	最近的过去某时							—
padu	p>p	soon	时态与时序	不久的将来某时							—
tisa	p>p	remotePast	时态与时序	很久以前某时							—
kiye	p>p	remoteFuture	时态与时序	遥远将来某时							—
malo	p>p	yesterday	时态与时序	昨天某时，整句定位							第二辅音 l 提示前一天，从现在说。转述用 kali
luhe	p>p	today	时态与时序	今天某时，整句定位							第二辅音 h 提示当天，从现在说。转述用 lihi
sasi	p>p	tomorrow	时态与时序	明天某时，整句定位							第二辅音 s 提示后一天，从现在说。转述用 feso
fabe	e>p>p	ago	时态与时序	给定时长之前，参照点取当前层							f 起头，和 febi 一样向过去看。与 tala 配对
tala	e>p>p	hence	时态与时序	给定时长之后，参照点取当前层							—
tuya	e>p>p	during	时态与时序	指定区间内某时							—
mepo	e>p>p	throughout	时态与时序	指定区间内每一时刻							—
sibo	p>p>p	until	时态与时序	前项持续到后项成立，强直到							—
laho	p>p>p	since	时态与时序	自后项曾成立以来前项持续，强自从							—
~~~

### B.11　体与阶段（23）

~~~text
sohe	p>p	perfective	体与阶段	完整体，将情状整体呈现							—
diwe	p>p	imperfective	体与阶段	未完整体，从内部看情状							—
dofu	p>p	progressive	体与阶段	进行体，处在过程之中							—
fawi	p>p	perfect	体与阶段	完成时，先前情状与参照时刻有关							—
gubo	p>p	experiential	体与阶段	经历体，参照时刻之前曾有过							—
lape	p>p	resultative	体与阶段	结果体，结果状态仍成立							—
lopo	p>p	habitual	体与阶段	习惯体，常规倾向							—
lesa	p>p	iterative	体与阶段	反复体，多次实现							—
lise	p>p	prospective	体与阶段	将行体，处于事前准备或临近阶段							—
soki	p>p	onset	体与阶段	开始							—
mome	p>p	continue	体与阶段	继续							—
gaka	p>p	cease	体与阶段	停止，不保证达到终点							—
fomu	p>p	complete	体与阶段	完成，达到内在终点							—
guwi	p>p	resume	体与阶段	中断后恢复							—
seko	p>p	still	体与阶段	仍然，先前成立且当前成立							—
gewo	p>p	notYet	体与阶段	尚未，先前不成立且当前不成立							—
mage	p>p	already	体与阶段	已经，先前不成立而当前成立							—
mese	p>p	noLonger	体与阶段	不再，先前成立而当前不成立							—
maya	p>p	again	体与阶段	又、再次，预设有较早一次							—
fimi	p>p	almost	体与阶段	差点，接近实现但没有实现							—
deme	p>p	often	体与阶段	经常，在相关场合中占比高							—
soto	p>p	rarely	体与阶段	很少，在相关场合中占比低但非零							—
liho	p>e	occasionRate	体与阶段	相关场合中命题成立的比例							—
~~~

### B.12　情态与证据（20）

~~~text
migi	p>p	possible	情态与证据	一般可能							情态 · 一般。i 收尾表可能，与 lohu 配对
lohu	p>p	necessary	情态与证据	一般必然							情态 · 一般。u 收尾表必然，与 migi 配对
bali	e>p>p	mayOn	情态与证据	在给定依据下可能							情态 · 明说依据。i 收尾表可能，与 paku 配对
paku	e>p>p	mustOn	情态与证据	在给定依据下必然							情态 · 明说依据。u 收尾表必然，与 bali 配对
lofi	e>e	knowledgeOf	情态与证据	给定主体的知识所限定的情态依据							—
dake	p>e	goalBase	情态与证据	以给定命题为目标的情态依据							—
tafi	p>p	epistemic	情态与证据	据已知信息可能							情态 · 已知信息，中间共用 af。i 收尾表可能，与 kafu 配对
kafu	p>p	certain	情态与证据	据已知信息必然							情态 · 已知信息，中间共用 af。u 收尾表必然，与 tafi 配对
koyu	p>p	probable	情态与证据	很可能，依语境阈值							—
lutu	p>p	oblige	情态与证据	依规范有义务							—
sawe	p>p	permit	情态与证据	依规范获准							—
mito	p>p	forbid	情态与证据	依规范禁止							—
liwo	p>p	recommend	情态与证据	应当，建议							—
tuye	p>p	circumstantial	情态与证据	条件允许							—
geya	p>p	unavoidable	情态与证据	条件所迫、客观上不可避免							—
pide	p>p	optional	情态与证据	做和不做都获准							—
fuwa	e>p>p	evidenceFrom	情态与证据	据给定来源，来源／内容							—
luma	p>p	reported	情态与证据	据转述							—
tudi	p>p	inferred	情态与证据	据迹象推断							—
suwo	p>p	witnessed	情态与证据	据直接观察							—
~~~

### B.13　数字与数制（18）

~~~text
lata	e	d0	数字与数制	零							数字 a 组，第 1 位
tame	e	d1	数字与数制	一							数字 a 组，第 2 位
fagi	e	d2	数字与数制	二							数字 a 组，第 3 位
kayo	e	d3	数字与数制	三							数字 a 组，第 4 位
sahu	e	d4	数字与数制	四							数字 a 组，第 5 位
musa	e	d5	数字与数制	五							数字 u 组，第 1 位
buwe	e	d6	数字与数制	六							数字 u 组，第 2 位
sumi	e	d7	数字与数制	七							数字 u 组，第 3 位
lugo	e	d8	数字与数制	八							数字 u 组，第 4 位
dulu	e	d9	数字与数制	九							数字 u 组，第 5 位
lali	e>e>e	concat	数字与数制	按书写顺序拼接两个数字串							—
bepa	e>e>e	decimal	数字与数制	小数点，整数部分／小数部分							—
sihi	e	ten	数字与数制	十							—
gobi	e	hundred	数字与数制	一百							—
lemu	e	thousand	数字与数制	一千							—
gema	e	million	数字与数制	一百万							—
kolo	e>e	ordinal	数字与数制	序数，第 n							—
todo	e>e	percent	数字与数制	百分数，n 除以一百							—
~~~

### B.14　算术与比较（31）

~~~text
sado	e>e>e	add	算术与比较	加				true			—
tayu	e>e>e	sub	算术与比较	减							—
guge	e>e>e	mul	算术与比较	乘				true			—
sidi	e>e>e	div	算术与比较	除，亦作分数线							—
fofo	e>e>e	pow	算术与比较	幂，底数／指数							—
fiyu	e>e	neg	算术与比较	取相反数							—
labu	e>e	recip	算术与比较	取倒数							—
feme	e>e	sqrt	算术与比较	平方根，非负实主值							—
keha	e>e>e	root	算术与比较	n 次根，次数／被开方数							—
sopu	e>e	abs	算术与比较	绝对值							—
pesa	e>e	factorial	算术与比较	阶乘							—
male	e>e	floor	算术与比较	向下取整							—
mowo	e>e	ceil	算术与比较	向上取整							—
moya	e>e>e	mod	算术与比较	模，非负余数							—
tiku	e>e>e	ratio	算术与比较	比							—
loye	e>e>e	min	算术与比较	较小值							—
mili	e>e>e	max	算术与比较	较大值							—
maku	e>e>e	gcd	算术与比较	最大公因数							—
luka	e>e>e	lcm	算术与比较	最小公倍数							—
tiya	e>e>e	choose	算术与比较	组合数，从 n 中选 k							—
teyo	e>e>p	neq	算术与比较	不等于，多项时两两不同					pairwise		—
dasi	e>e>p	lt	算术与比较	严格小于					adjacent		比较组 · s 严格，末尾 i 对应较小，与 paso 配对
paso	e>e>p	gt	算术与比较	数学比较，前项严格大于后项					adjacent		比较组 · s 严格，末尾 o 对应较大，与 dasi 配对
seyu	e>e>p	le	算术与比较	小于或等于					adjacent		比较组 · y 含等号，和 piyo 配对。大于一侧用 p 起头
piyo	e>e>p	ge	算术与比较	大于或等于					adjacent		比较组 · y 含等号，和 paso 同为 p 起头、o 收尾
kuhi	e>e>p	approx	算术与比较	约等于，容差依语境							—
sake	e>e>p	divides	算术与比较	前项整除后项							—
kipe	N	even	算术与比较	偶整数							—
gomo	N	odd	算术与比较	奇整数							—
lige	N	prime	算术与比较	素数							—
sawi	N	finite	算术与比较	有限集							—
~~~

### B.15　集合与数域（25）

~~~text
lase	e	empty	集合与数域	空集							—
depi	e	naturals	集合与数域	自然数集，含零							—
feli	e	integers	集合与数域	整数集							—
keso	e	rationals	集合与数域	有理数集							—
sefo	e	reals	集合与数域	实数集							—
tido	e	complex	集合与数域	复数集							—
teha	e>e>p	member	集合与数域	属于集合（元素／集合）。反向表示集合含有该元素。团体成员用 mebu。							—
toho	e>e>p	subset	集合与数域	子集（子集／包含它的集合）。允许相等。真子集用 pose。							—
pose	e>e>p	proper	集合与数域	真子集							—
mewe	e>e>e	union	集合与数域	并集				true			—
kimu	e>e>e	intersection	集合与数域	交集				true			—
lolu	e>e>e	difference	集合与数域	集合差							—
seya	e>e>e	cartesian	集合与数域	笛卡尔积							—
laha	e>e	powerSet	集合与数域	幂集							—
sayo	e>e	singleton	集合与数域	列举一个或多个元素构成集合				{"by":"mewe"}			—
sulo	e>e	card	集合与数域	集合基数							—
huko	N>e	setOf	集合与数域	用性质构造集合							和 bohu 从集合取成员性质配对
bohu	e>N	members	集合与数域	集合变为成员性质							—
loma	N>e	sizeOf	集合与数域	满足性质的对象数							—
fusu	e>e>e	pair	集合与数域	有序对							—
dipa	e>e	first	集合与数域	有序对的第一项							—
kuto	e>e	second	集合与数域	有序对的第二项							—
logi	e>e>e	closedInterval	集合与数域	闭区间							—
keyu	e>e>e	openInterval	集合与数域	开区间							—
maso	e>e>e	range	集合与数域	整数闭区间							—
~~~

### B.16　函数与分析（20）

~~~text
sefi	e>e>U	abstract	函数与分析	以首项代词对实体表达式作函数抽象							函数抽象 · 与性质抽象 tete 对照，代词在前，表达式在后
mobe	U>e>e	apply	函数与分析	函数应用，函数／输入							—
pamu	U>U>U	compose	函数与分析	函数复合，先右后左							—
same	p>e>e>e	ite	函数与分析	条件选值，条件／真值分支／假值分支							—
lihe	e	pi	函数与分析	圆周率							—
moku	e	euler	函数与分析	自然对数的底							—
mehe	e	imag	函数与分析	虚数单位							—
mego	e	infinity	函数与分析	正无穷							—
bido	e>e	sin	函数与分析	正弦，默认弧度							—
semo	e>e	cos	函数与分析	余弦，默认弧度							—
mume	e>e	tan	函数与分析	正切，默认弧度							—
lisu	e>e	ln	函数与分析	自然对数							—
dadu	e>e	exp	函数与分析	自然指数函数							—
susi	e>e>e	log	函数与分析	对数，底数／真数							—
lubi	e>e>U>e	sum	函数与分析	有限求和，整数下界／上界／函数							—
leka	e>e>U>e	product	函数与分析	有限连乘，整数下界／上界／函数							—
mita	e>e>U>e	integral	函数与分析	定积分，下界／上界／函数							—
lefo	U>e>e	limit	函数与分析	极限，函数／趋近点							—
salu	U>U	derivative	函数与分析	导函数							—
tesi	U>e>e	diffAt	函数与分析	某点导数，函数／点							—
~~~

### B.17　线性代数与统计（15）

~~~text
soku	e>e>e	index	线性代数与统计	索引，序列／从一开始的位置							—
toli	e>e>e	dot	线性代数与统计	向量内积							—
susa	e>e	norm	线性代数与统计	范数							—
melu	e>e>e	matrixMul	线性代数与统计	矩阵乘法							—
muki	e>e	transpose	线性代数与统计	矩阵转置							—
gipi	e>e	det	线性代数与统计	行列式							—
mawe	e>e>p	parallel	线性代数与统计	平行							—
sola	e>e>p	perpendicular	线性代数与统计	垂直							—
muyu	e>e>e	distance	线性代数与统计	两点距离							—
giso	e>e	mean	线性代数与统计	算术平均数							—
liga	e>e	median	线性代数与统计	中位数							—
lemi	e>e	variance	线性代数与统计	总体方差							—
lado	e>e	sd	线性代数与统计	总体标准差							—
gemu	p>e	probability	线性代数与统计	命题的概率							—
mami	p>p>e	conditionalProb	线性代数与统计	条件概率，事件／条件							—
~~~

### B.18　量与单位（12）

~~~text
sifa	e>e	secondUnit	量与单位	秒数转时长							短时长组 i–a
fise	e>e	minuteUnit	量与单位	分钟数转时长							短时长组 i–e
dili	e>e	hourUnit	量与单位	小时数转时长							短时长组 i–i
daya	e>e	dayUnit	量与单位	日数转时长							日历组 a–a
kade	e>e	weekUnit	量与单位	周数转时长							日历组 a–e
lawi	e>e	monthUnit	量与单位	月数转日历时长							日历组 a–i
mafo	e>e	yearUnit	量与单位	年数转日历时长							日历组 a–o
mula	e>e	meterUnit	量与单位	米数转长度							—
limo	e>e	kilogramUnit	量与单位	千克数转质量							—
soso	e>e	degreeUnit	量与单位	度数转角度							—
maga	e>e	radianUnit	量与单位	弧度数转角度							—
suha	e>e>e	frequency	量与单位	频率，次数／时长							—
~~~

### B.19　询问与施为（11）

~~~text
pepu	p>a	askWhether	询问与施为	询问命题是否成立							问句组 · 与 pahe 同用 p 起头。pepu 问真假，pahe 问是谁或是什么
pahe	N>a	askWhich	询问与施为	询问满足性质的对象							问句组 · 与 pepu 同用 p 起头。pahe 问对象，miye 问对象对
miye	R>a	askPair	询问与施为	询问满足关系的有序对							—
fuho	p>p>a	askChoice	询问与施为	在两个命题间提问							—
suya	N>a	request	询问与施为	请求听者做							—
duwo	N>a	command	询问与施为	指令听者做							—
goda	N>a	promise	询问与施为	说者承诺做							直接承诺 · 与转述承诺 godu 同用 god 开头
meti	N>a	propose	询问与施为	提议说者和听者一起做							—
feku	p>a	wish	询问与施为	祝愿命题成真							—
sufe	e>a>a	address	询问与施为	指定受话者，听者／行为							—
bumi	e>a>p	reportAct	询问与施为	报告某人实施言语行为，说者／行为							—
~~~

### B.20　交际与回应（18）

~~~text
hola	a	greet	交际与回应	你好							联想 · 西班牙语 hola 的拼写，素理语读出 h
bayo	a	farewell	交际与回应	再见							联想 · 英语 bye，读作 ba-yo
bumo	a	thank	交际与回应	谢谢							—
molo	a	apologize	交际与回应	对不起							—
giga	a	congratulate	交际与回应	恭喜							—
dama	a	welcomeReply	交际与回应	不客气							—
sawo	a	reassure	交际与回应	没关系							—
fimo	a	acknowledge	交际与回应	嗯、收到，不判断真假也不接受安排							—
lewe	a	affirm	交际与回应	肯定问题的完整命题或赞同断言							—
gihu	a	deny	交际与回应	否定问题的完整命题或反驳断言							—
muwi	a	accept	交际与回应	接受请求、指令或提议							—
lagu	a	decline	交际与回应	拒绝请求、指令或提议							—
dola	e>a	answer	交际与回应	回答特指问题							—
situ	e>e>a	answerPair	交际与回应	回答双项问题，按关系论元顺序							—
guyu	a	firstChoice	交际与回应	选择前项							—
foso	a	secondChoice	交际与回应	选择后项							—
dube	a	unknown	交际与回应	不知道答案							—
piwi	a	repeatRequest	交际与回应	请重复上一句话							—
~~~

### B.21　话语与修饰（16）

~~~text
gasa	e>a>a	respondTo	话语与修饰	指定所回应的话语							—
pada	e>e	turnNumber	话语与修饰	取本段中给定序号的话语							—
masi	e	previousTurn	话语与修饰	上一句话							—
gume	e	previousQuestion	话语与修饰	最近的一次提问							—
foka	e	previousAssertion	话语与修饰	最近的一次断言							—
sati	e	previousRequest	话语与修饰	最近的一次请求							—
fasu	e>p	contentOf	话语与修饰	取所指发话的命题内容							—
dabo	p>a	state	话语与修饰	显式断言，供语力修饰和报告							—
puye	a>a	polite	话语与修饰	礼貌地							—
loya	a>a	urgent	话语与修饰	紧急地							—
lewo	a>a	formal	话语与修饰	正式地							—
tiwi	a>a	respectful	话语与修饰	恭敬地							—
miho	a>a	joking	话语与修饰	开玩笑地							—
moma	e>e	topic	话语与修饰	标出话题（保持指称，优先供下句 hupu 接续）							—
letu	e>e	focus	话语与修饰	焦点，保持原项指称							—
maha	p>a>a	aside	话语与修饰	顺带说明，旁注命题／主行为							—
~~~

### B.22　感叹（10）

~~~text
felu	a	surprise	感叹	惊讶							—
biha	a	realization	感叹	恍然							—
gesi	a	pain	感叹	痛苦							—
kege	a	disgust	感叹	厌恶							—
haha	a	amusement	感叹	发笑							拟声 · 哈哈笑
lite	a	hesitation	感叹	迟疑							—
saye	a	doubt	感叹	疑惑							—
lamo	a	relief	感叹	松了一口气							—
galu	a	admiration	感叹	赞叹							—
tiwo	p>a	expressSurprise	感叹	对某内容表示惊讶							—
~~~

### B.23　对象与处所指示（4）

~~~text
bobe	e	-	对象与处所指示	近指对象，按当前指示确定，不限人或物							对照 · bobe 两个 b 指近处，belo 一个 b 指远处
belo	e	-	对象与处所指示	远指对象，与 bobe 共用指示中心							对照 · belo 远指，bobe 近指。两词元音顺序相反
kowa	e	-	对象与处所指示	此地，取当前近指地点，非说者身份							联想 · 此地就在眼前，末尾 wa 也是「地方」
suho	e	-	对象与处所指示	彼地，取当前远指地点，非运动目标							对照 · kowa 这里，suho 那里
~~~

### B.24　引用、名称与概念（14）

~~~text
powa	N	-	引用、名称与概念	名称，作为名称使用的符号形式，与所指分开							同根 · hubanpowa 账号，powanheko 用户名
lume	R	-	引用、名称与概念	说出原话（说者／文本）。要求说出所给文本。不保证说者相信内容。							—
pima	N	-	引用、名称与概念	文本，符号序列，按内容分辨，区别载体							同根 · katanpima 文章，pimanfafu 编辑
saba	e>e	-	引用、名称与概念	文本码点数，文本 → Unicode 码点数，不按字形计							—
famo	e>e	-	引用、名称与概念	名称所指，名称文本 → 语境唯一所指，重名须先消歧							—
fusa	R	-	引用、名称与概念	名为（对象／名称文本）。具有名称。不表示命名事件。							—
piba	N>N	-	引用、名称与概念	被称作（类别／对象）。被人以该类别称呼或介绍，不承诺分类正确，也不自带讽刺。							pi 联想 pima（文本），留意称呼
defo	e>e>e>p	-	引用、名称与概念	在某语言中名为（对象／名称文本／语言）。指定语言下成立。与fusa保持前两项一致。							—
sila	N>e	-	引用、名称与概念	性质概念，性质 → 概念对象，不给出该性质的实例							—
moyu	R>e	-	引用、名称与概念	关系概念，二元关系 → 概念对象，不断言关系成立							—
kahe	p>e	-	引用、名称与概念	命题内容，命题 → 内容对象，不断言该命题							—
hefa	Q>e	-	引用、名称与概念	量化描述，把量词保留为目标或内容的条件。数量在描述中解释，不引入外层实物。							—
mule	e>N	-	引用、名称与概念	术语性质，术语键、对象 → 命题，键不占对象槽							—
loto	e>R	-	引用、名称与概念	术语关系，术语键、第一项、第二项 → 命题，保持术语规定的方向							—
~~~

### B.25　实物、工具与建筑（49）

~~~text
hele	N	-	实物、工具与建筑	刀，带刃的切削器具，区别刃本身 bipu							汤加语 hele
fetu	N	-	实物、工具与建筑	学校，教育机构，不以校舍为单位							同根 · fetunyo 教室，fetunmupi 校舍
fetunmupi	N	-	实物、工具与建筑	校舍，供学校使用的建筑，区别学校机构							fetu学校＋mupi建筑
haka	N	-	实物、工具与建筑	医院，诊疗机构，不以病房为单位							—
buku	N	-	实物、工具与建筑	书，一部书或一册书须依语境统一口径，载体不等于文本							印尼语 buku · Saramaccan búku · 同根 · katanbuku 词典 · 联想英语 book
mowi	N	-	实物、工具与建筑	纸							同根 · somanmowi 书页，hubanmowi 网页
lapi	N	-	实物、工具与建筑	笔，手持书写或绘图工具							Mapudungun lapi
mesa	N	-	实物、工具与建筑	桌子，有支承台面的家具							西班牙语 mesa
siya	N	-	实物、工具与建筑	椅子，通常供一人坐的座具							Otomi siya
kopo	N	-	实物、工具与建筑	杯子，饮用器皿，一只杯不必盛有饮料							Macushi kopo
gapu	N	-	实物、工具与建筑	门，供出入或启闭的门，区别开闭动作							Azerbaijani (Terekeme dialect) gapu
mado	N	-	实物、工具与建筑	窗，供采光、通风或观察的窗							日语 mado
gafi	N	-	实物、工具与建筑	箱子，具有相对定形外壁的箱状容器							容纳组，首元音 a
loyo	N	-	实物、工具与建筑	物件，可作为一个整体辨认的具体物，区别任意实体							—
ya	N	-	实物、工具与建筑	工具，为执行任务制成或特意改造的器具，临时借用石头不改变其类别							同根 · lokanya 钥匙，tuhanya 相机
we	N	-	实物、工具与建筑	机器，部件配合运行，转换运动、能量或处理信号的装置，不要求用电							同根 · mapunwe 电脑，kusunwe 洗衣机
mapunwe	N	-	实物、工具与建筑	电脑，可编程的信息处理设备，按独立设备计							mapu计算＋we机器
dowensemanwe	N	-	实物、工具与建筑	电话，供远距离双向语音通话的设备							dowe远＋sema说话＋we机器
suwi	R	-	实物、工具与建筑	是组成部分（部分／整体）。按当前划分计部件或内容部分，不要求列尽。事件部分用 mode，空间位置用 kamu。							同根 · fulansuwi 翅膀，suwinloyo 一块
mayo	N	-	实物、工具与建筑	容器，设计成可在内部盛放并约束内容物的器物，允许开口							容纳组，首元音 a
gumi	N	-	实物、工具与建筑	桥，跨越障碍的通行构筑物							Dargwa gumi
bawe	N	-	实物、工具与建筑	瓶子，通常有收窄瓶口的容器							容纳组，首元音 a
kaye	N	-	实物、工具与建筑	街道，聚落中的街路							Otomi kaye
koya	N	-	实物、工具与建筑	戒指，戴在指上的环形饰物							Northern Selkup koja
gike	N	-	实物、工具与建筑	枪，枪类武器，区别上位 sula							—
loka	N	-	实物、工具与建筑	锁具，限制开启的装置，区别锁住的状态							汤加语 loka · 夏威夷语 laka（a→o）
tepa	N	-	实物、工具与建筑	布料							Hokkaido Ainu tepa · 西班牙语 tela（l→p）
kama	N	-	实物、工具与建筑	床，供躺卧的家具，区别卧室							西班牙语 kama
bola	N	-	实物、工具与建筑	球，球状物或球类器具，区别球赛							印尼语 bola · 联想 英语 ball
lopa	N	-	实物、工具与建筑	衣服，穿着用的衣物							西班牙语 ɾopa（ɾ→l）
mupi	N	-	实物、工具与建筑	建筑物，人工建成且可供人进入利用的建筑实体，含房屋							建筑组，首元音 u
buwo	N	-	实物、工具与建筑	房屋，以居住等为用途的房屋实体，区别家庭和家园							建筑组，首元音 u
yo	N	-	实物、工具与建筑	房间，由相对持久边界分出的可进入使用的室内空间，包括舱室							同根 · fetunyo 教室，pilonyo 诊室
tima	N	-	实物、工具与建筑	屋顶，覆盖建筑上部的结构							Sanapaná (Angaité dialect) tima
hosi	N	-	实物、工具与建筑	帽子，头部穿戴物							Trinitario -hosi
sewo	N	-	实物、工具与建筑	腰带，束腰用带，区别带状物和携带							—
sula	N	-	实物、工具与建筑	武器，攻击或防御用器械，不要求已经使用							—
soye	N	-	实物、工具与建筑	刷子，以刷毛等刷拭的器具							—
kabe	N	-	实物、工具与建筑	墙，划界或支承的立面，围墙未必属于房间							日语 kabe
palo	N	-	实物、工具与建筑	地板，室内供站立的底面，不指楼层序号							Selice Romani paló
kago	N	-	实物、工具与建筑	篮子，以盛载为主的篮状器物							日语 kago
sagu	N	-	实物、工具与建筑	袋子，由柔性材料制成，可装物的袋状容器							容纳组，首元音 a · 葡萄牙语 saco，转写 ˈsaku（k→g）
tasa	N	-	实物、工具与建筑	碗，敞口凹形的盛放器皿							斯瓦希里语 tasa · 容纳组，首元音 a
lepu	N	-	实物、工具与建筑	勺子，以凹形前端舀取的器具							Negerhollands lepu
sihe	N	-	实物、工具与建筑	缝针，缝合用细长穿刺器具，区别注射针							—
lasu	N	-	实物、工具与建筑	绳，可牵拉或捆绑的长条柔性物							Páez lasu
hilu	N	-	实物、工具与建筑	线，缝织用细线，区别几何线条							Cayapa 'hilu
pihe	N	-	实物、工具与建筑	塔，高耸的塔状构筑物							—
lomu	N	-	实物、工具与建筑	钟，指示时间的器具，区别时刻或时长							同根 · lomunya 手表，lomunseda 小时
~~~

### B.26　操作、交易与人际行为（23）

~~~text
koti	R	-	操作、交易与人际行为	切（切割者／被切物）。发生切割，不保证完全分开。刀具用fubu，切出物用medo。							Tuamotuan koti
dofi	R	-	操作、交易与人际行为	拥有（所有者／所有物）。持有或借来不保证拥有。用 dofi tife 表示物品属于谁。							—
kimi	R	-	操作、交易与人际行为	寻找（搜寻者／目标）。量化目标在搜寻条件内解释，给定对象可直接指明。不保证找到。			hefa				Maori kimi
topa	R	-	操作、交易与人际行为	找到（发现者／对象）。定位或发现成功。不要求此前有意找。							Guaraní topa
gula	R	-	操作、交易与人际行为	使用（使用者／所用物）。不保证奏效。和事件的工具角色fubu分开。							同根 · hemongula 运行模型，gulankala 租金
hada	R	-	操作、交易与人际行为	制作（制作者／制品）。用进行体描述尚未成形的制品时，把制品量词放在进行体内。实际产出用 medo 明示。							韩语 hada · 同根 · hadanwa 工厂 · 仅取制作义
falo	R	-	操作、交易与人际行为	填满（施事／容器）。达到语境中的满，所填材料用 misu							联想 · 英语full
hide	R	-	操作、交易与人际行为	藏起（藏匿者／被藏物）。采取藏置行动，未承诺无人找到							联想 · 英语hide的拼写
mumu	R	-	操作、交易与人际行为	打开（操作者／对象）。对象进入打开状态，区别静态 hawa。							联想 · 两个「目」一起睁开，记打开的动作
hawa	N	-	操作、交易与人际行为	开着（可开闭的对象）。开启状态，不断言开启者或先前动作							同根 · hubanhawa 在线
loke	R	-	操作、交易与人际行为	关闭（操作者／对象）。对象进入关闭状态，区别静态 heto。							Seychelles Creole loke · 联想 英语 lock
heto	N	-	操作、交易与人际行为	关着（可开闭的对象）。关闭状态。半开容许另判							同根 · hubanheto 离线
bowo	R	-	操作、交易与人际行为	买（买方／标的物）。成立购买关系，不保证已收货。不能只换位得到卖。							同根 · bowonmeki 订单，hubanbowo 网购
lusi	R	-	操作、交易与人际行为	卖（卖方／标的物）。成立出售关系，不保证已收款。与买共用标的槽。							同根 · lusinwa 商店，hubanlusi 网店
defa	R	-	操作、交易与人际行为	有标价（商品或服务／金额对象）。给定币种与计量条件下的报价，不表示实付							—
dati	e>e>e>p	-	操作、交易与人际行为	给予（给予者／转交物／接收者）。交接成功。不自动推出所有权永久改变。							Serbo-Croatian dati
paye	R	-	操作、交易与人际行为	提供（提供者／可得物或服务）。使之可供取用，不保证接收或转移							—
hife	R	-	操作、交易与人际行为	帮助（帮助者／受助者）。有帮助行为，不保证任务成功。不把受助者当受损者。							德语 Hilfe（ɪ→i，ə→e，合并 lf→f） · 同根 · wenhife 智能助手
safa	R	-	操作、交易与人际行为	服务，提供服务者／接受服务者							联想 · 英语serve
hiki	R	-	操作、交易与人际行为	携带（携带者／携带物）。随身移动，不指定终点。lomo补目的地。							汤加语 hiki · 同根 · hikinwe 笔记本电脑
hoye	R	-	操作、交易与人际行为	投掷（投掷者／被掷物）。物体已被抛出，目标非必填，不保证命中							荷兰语 gooien（x→h，j→y，ə→e）
huhi	e>e>e>p	-	操作、交易与人际行为	教授（教师／内容／学生）。实施教学。不保证学会。							同根 · hemonhuhi 训练模型，hubanhuhi 网课
pafa	e>p>p	-	操作、交易与人际行为	允许（授权者／获准的事）。表明给予许可，不推出实际发生。							联想 · 英语 pass 放行
~~~

### B.27　事件角色（22）

~~~text
fubu	R	-	事件角色	工具（实例／实用工具）。本次实际用到。不要求专门设计。							—
sago	R	-	事件角色	导致（致因／结果实例）。实际因果关系。区别使能。							—
duhu	R	-	事件角色	施事（实例／主动实施者）。有主动实施关系。非所有第一项。							—
lelo	R	-	事件角色	受事（实例／受影响者）。直接受到影响。非所有第二项。							—
sehe	R	-	事件角色	主题角色（实例／主题物）。该次事件涉及或移动的对象，不要求受损。作品或话语的题材用 topo。							—
mohu	R	-	事件角色	经历者（实例／经历者）。主体具有该体验。不要求主动。							—
sali	R	-	事件角色	刺激（实例／刺激源）。引发感知或体验。区别具体感知到的内容。							—
koka	R	-	事件角色	接收角色（实例／接收者）。接收端角色。实际取得由具体动词决定。							—
megu	R	-	事件角色	受益（实例／受益者）。存在受益关系。不必是接收者。							对照 · megu 受益，tabi 受损，都先说事件
tabi	R	-	事件角色	受损（实例／受损者）。受到损害。比受事更窄。							对照 · tabi 受损，megu 受益，都先说事件
fehu	R	-	事件角色	伴随（实例／同行参与者）。有伴随关系。不表示对手。							—
misu	R	-	事件角色	材料（实例／原料）。作为本次投入。区别成品主要材质mahi。							—
medo	R	-	事件角色	产物（实例／输出物）。有对象产生。区别结果状态。							对照 · 做出的东西用 medo，造成的状态用 miwi
muke	R	-	事件角色	手段（实例／方式）。采用该方法。不限实物。							—
kisa	R	-	事件角色	媒介（实例／媒介）。通过该媒介。区别动力。							—
maye	R	-	事件角色	动力（实例／能源）。由该来源供能。区别源地点。							同根 · mayenbama 能量，tisenmaye 电能
toyo	R	-	事件角色	观察者（实例／观察者）。观察这次事件。不等于所见物。							—
kilu	R	-	事件角色	理由（实例／依据）。作为理由。不自动推出因果。							—
tugi	R	-	事件角色	目的（实例／目的对象）。有目的。不预设达成。							—
miwi	R	-	事件角色	结果状态（实例／状态实例）。该状态是结果。不能直接填性质N。							对照 · 造成的状态用 miwi，做出的东西用 medo
sose	R	-	事件角色	使能（条件／目标实例）。提供可能性。不能直接用已发生实例表示未实现的可能。							—
mode	R	-	事件角色	事件部分（局部实例／整体实例）。事件组成。对象部分用suwi。							—
~~~

### B.28　时间空间与事件结构（28）

~~~text
feye	R	-	时间空间与事件结构	发生于（实例／时刻）。在该时刻成立。不改整句参照时间。							—
soyu	R	-	时间空间与事件结构	起点（运动实例／来源地点）。路径起始。不等于对象原产地。							—
lomo	R	-	时间空间与事件结构	终点（运动实例／路径终点）。作为路径终端。未实现目标不宜直接等同实际终点。							—
fika	R	-	时间空间与事件结构	途经（运动实例／途经地）。经过此地。区别目的地。							—
tahe	R	-	时间空间与事件结构	线路（运动实例／路线）。行经路线。区别单点。							—
keba	R	-	时间空间与事件结构	方向（运动实例／方向）。具该方向。不保证抵达。							—
lama	R	-	时间空间与事件结构	发生区间（实例／区间）。在该区间内。区别整个命题的时间限定。							—
sulu	R	-	时间空间与事件结构	起始（实例／时刻）。给出起点。区别soki。							对照 · 和 soki 开始同用 s，sulu 给出起始时刻
kewi	R	-	时间空间与事件结构	结束（实例／时刻）。给出终点。不保证完成。							对照 · sulu 给起点，kewi 给终点
seda	R	-	时间空间与事件结构	时长（实例／时长）。持续给定时间。不等于时刻。							同根 · lomunseda 小时，tilanseda 片刻
fayo	R	-	时间空间与事件结构	频率（实例／频率）。有相应频率。需给重复的观察范围。							对照 · fayo 记频率，seda 记时长
bami	R	-	时间空间与事件结构	重叠（实例甲／实例乙）。时间有交集。允许部分重叠。							—
dude	R	-	时间空间与事件结构	接续（实例甲／实例乙）。甲结束时乙开始。先甲后乙。							联想 · du 接 de，前事一结束，后事就开始
gese	R	-	时间空间与事件结构	同起（实例甲／实例乙）。起点相同。终点可异。							对照 · gese 同起，sasa 同止，第二辅音均为 s
sasa	R	-	时间空间与事件结构	同止（实例甲／实例乙）。终点相同。起点可异。							叠音 · 两个事件，各念一个 sa，记终点相同
siwo	R	-	时间空间与事件结构	同区间（实例甲／实例乙）。时间区间相同。不等于同一事件。							对照 · 同起 gese 又同止 sasa，时间区间相同
daku	R	-	时间空间与事件结构	晚于（实例甲／实例乙）。按约定的时间定位，甲在乙之后。							—
goma	R	-	时间空间与事件结构	紧接（实例甲／实例乙）。甲在乙结束时开始。							—
molu	R	-	时间空间与事件结构	严格期间（实例甲／实例乙）。甲时间严格内含于乙。不允许相同端点。							—
gohu	N	-	时间空间与事件结构	状态，在一段时间成立，不要求内在变化							同根 · duwangohu 事态，lakingohu 变得
mugu	N	-	时间空间与事件结构	活动，无内在终点的过程，仍可停止							—
hade	N	-	时间空间与事件结构	有终点过程，具有内在完成条件，不保证已经达到							—
giyu	N	-	时间空间与事件结构	瞬时达成，瞬时达到终点的变化							—
mohe	N	-	时间空间与事件结构	单次瞬时动作，一次短促动作，不要求结果状态							—
mumo	N	-	时间空间与事件结构	有意实施，实例具有相关行动者的意图							—
medu	N	-	时间空间与事件结构	非故意发生，就相关行动者而言非故意							对照 · mumo 有意，medu 非故意
bato	N	-	时间空间与事件结构	共同实施，同一活动中有协同参与，区别分别做							—
lowa	N	-	时间空间与事件结构	终点已达，同一实例实际达到其内在终点							—
~~~

### B.29　人物、亲属与社会关系（43）

~~~text
ye	N	-	人物、亲属与社会关系	人，按个体计，区别群体							同根 · lesenye 家人，peyonye 音乐家
bala	N	-	人物、亲属与社会关系	儿童，按年龄或发展阶段分类，不表示某人的子女							阿塞拜疆语 bala · 同根 · fetunbala 学童
sate	N	-	人物、亲属与社会关系	成人，达到相关成年标准的人							—
mala	N	-	人物、亲属与社会关系	朋友，具朋友身份的人，交往另一方依语境							毛利语 mara（r→l）
papa	N	-	人物、亲属与社会关系	父亲，具有父亲身份的人，未指定子女							印尼语 papa
mama	N	-	人物、亲属与社会关系	母亲，具有母亲身份的人，未指定子女							斯瓦希里语 mama
ladi	N	-	人物、亲属与社会关系	家长，有家长身份的人，含承担养育职责者							同根 · mudanladi 祖辈
fuge	N	-	人物、亲属与社会关系	学生，具有学习者身份的人							—
pifi	N	-	人物、亲属与社会关系	教师，以教学为职责的人							—
mopa	N	-	人物、亲属与社会关系	医生，以诊疗为职业的人							—
boga	N>N	-	人物、亲属与社会关系	冒充（身份／冒充者）。没有该身份却有意使人误认自己具有它。不要求欺骗成功。							联想 · 英语 bogus
titu	N>N	-	人物、亲属与社会关系	名义上（身份／持有者）。依制度或声明有该名分或头衔，履职情况另述。							联想 · 拉丁语 titulus
kaho	N	-	人物、亲属与社会关系	工人，从事相关生产劳动的人							—
lese	N	-	人物、亲属与社会关系	家庭，由家庭关系联结的成员整体，区别单个家人							同根 · lesenye 家人
lesenye	N	-	人物、亲属与社会关系	家人，按家庭成员个体计，区别家庭整体							lese家庭＋ye人
leli	N	-	人物、亲属与社会关系	家，具有居住或生活归属的家，区别实体房屋 buwo							同根 · lelinluwa 邻居，lelinmamo 居家办公
miya	N	-	人物、亲属与社会关系	女性，女性身份的人，不指非人动物的雌性							对照 · miya 女性，lema 男性。姐妹 simanmiya
lema	N	-	人物、亲属与社会关系	男性，男性身份的人，不指非人动物的雄性							对照 · lema 男性，miya 女性。兄弟 simanlema
muda	R	-	人物、亲属与社会关系	亲子（家长／子女）。亲子关系成立。反向表示子女，与儿童年龄义区分。							同根 · mudanlema 儿子，mudanmiya 女儿
dilu	R	-	人物、亲属与社会关系	是朋友（关系人／对方）。指明交往对象，区别朋友身份 mala。							—
gowe	e>e	-	人物、亲属与社会关系	唯一母亲，子女 → 语境唯一确定的母亲							—
sahi	e>e	-	人物、亲属与社会关系	唯一父亲，子女 → 语境唯一确定的父亲							—
fama	N	-	人物、亲属与社会关系	农夫，以农业生产为业的人							Takia fama
kala	N	-	人物、亲属与社会关系	钱，金额或货币资源，数额须定币种							夏威夷语 kālā
pihu	N	-	人物、亲属与社会关系	团体，具有集体身份或组织联系的实体，不自动作为集合							同根 · katanpihu 短语，muwenpihu 清单
sudi	N	-	人物、亲属与社会关系	法庭，审理案件的司法机构，区别场地							Andi sudi
bebi	N	-	人物、亲属与社会关系	婴儿，处于婴儿期的人							英语 baby（eɪ→e，ɪ→i）
buhe	N	-	人物、亲属与社会关系	和平（指定群体或局势）。和平状态。需限定关系范围。							—
lilo	N	-	人物、亲属与社会关系	军队，以军事组织计，区别士兵 bila							—
lodu	R	-	人物、亲属与社会关系	加入（加入者／团体）。表示取得成员身份的事件。当前成员身份用 mebu。							—
damu	N	-	人物、亲属与社会关系	宾客，在相关场合以客人身份出现的人							印尼语 tamu（t→d）
fufi	R	-	人物、亲属与社会关系	相遇（参与者甲／参与者乙）。在同一场合相遇。不要求相识。							同根 · peyonfufi 音乐会，hubanfufi 线上会议
bila	N	-	人物、亲属与社会关系	士兵，军队中的士兵个体							—
dalo	R	-	人物、亲属与社会关系	结婚（配偶甲／配偶乙）。发生缔结关系事件。不保证现在仍为配偶。							Chechen (Akkin dialect) dālo
gufu	R	-	人物、亲属与社会关系	是配偶（配偶甲／配偶乙）。同一制度与时点下对称。不预设唯一。							同根 · gufunlema 丈夫，gufunmiya 妻子
sima	R	-	人物、亲属与社会关系	手足关系（手足甲／手足乙）。亲缘或家庭认定标准依语境，性别和长幼另述。							同根 · simanlema 兄弟，simanmiya 姐妹
simanlema	N	-	人物、亲属与社会关系	兄弟，作为某人男性手足的人，不分长幼。							sima手足关系＋lema男性
simanmiya	N	-	人物、亲属与社会关系	姐妹，作为某人女性手足的人，不分长幼。							sima手足关系＋miya女性
mudanlema	N	-	人物、亲属与社会关系	儿子，亲子关系中的男性子女，不限年龄。							muda亲子＋lema男性
mudanmiya	N	-	人物、亲属与社会关系	女儿，亲子关系中的女性子女，不限年龄。							muda亲子＋miya女性
mudanladi	N	-	人物、亲属与社会关系	祖辈，父母的父母之一。							muda亲子＋ladi家长
gufunlema	N	-	人物、亲属与社会关系	丈夫，男性配偶。							gufu是配偶＋lema男性
gufunmiya	N	-	人物、亲属与社会关系	妻子，女性配偶。							gufu是配偶＋miya女性
~~~

### B.30　动物与植物（57）

~~~text
luwo	N	-	动物与植物	动物，动物个体，具体分类标准依语境							Tocharian B luwo
gatu	N	-	动物与植物	猫							阿尔奇语 gatu · 西班牙语 gato（o→u）
foyo	N	-	动物与植物	狗							—
fuli	N	-	动物与植物	鸟							丹麦语 fugl（uː→u，略喉塞，补尾 i） · 对照 fula 飞行
fisa	N	-	动物与植物	鱼							英语 fish · 德语 Fisch（ɪ→i，ʃ→s，补尾 a）
tumu	N	-	动物与植物	树							Rapa Nui tumu · 夏威夷语 kumu（k→t）
lawo	N	-	动物与植物	花，按花朵计，不指整株							Chorote lawo
luki	N	-	动物与植物	种子，按粒计，不限谷物							—
bime	N	-	动物与植物	植物							阿尔巴尼亚语（托斯克） 'bimə（ə→e） · 同根 · lawanbime 洋葱
dagi	N	-	动物与植物	驴							Aghul dagi
hulu	N	-	动物与植物	叶，按叶片计，不限树木							汤加语 hulu
kuso	N	-	动物与植物	兔							—
sapi	N	-	动物与植物	家牛							印尼语 sapi
kesa	N	-	动物与植物	尾巴							—
hiha	N	-	动物与植物	鸡							Khwarshi hiha
dimi	N	-	动物与植物	绵羊							Kanuri dímì
dasu	N	-	动物与植物	山羊							—
tawe	N	-	动物与植物	猴							Mundurukú tawe
sase	N	-	动物与植物	鼠							—
tupu	N	-	动物与植物	生长（生物）。发生生长。不等于有人栽培。							汤加语 tupu · 夏威夷语 kupu（k→t）
sisu	N	-	动物与植物	草							拟声联想 · 草丛里传来「窸窣」声
kuda	N	-	动物与植物	马							印尼语 kuda
filu	N	-	动物与植物	蛇							Mapudungun filu
malu	N	-	动物与植物	雌性动物，限非人动物，与 luha 对称							—
luha	N	-	动物与植物	雄性动物，限非人动物，与 malu 对称							—
hase	N	-	动物与植物	昆虫，昆虫个体，区别蠕虫 koto							—
habi	N	-	动物与植物	蝴蝶							Puinave habi
muha	N	-	动物与植物	苍蝇							Serbo-Croatian muha
kemi	N	-	动物与植物	蜂							Embera ke'mi
lewi	N	-	动物与植物	蚂蚁							—
hagu	N	-	动物与植物	猪							Saramaccan hágu
mewa	N	-	动物与植物	狮							Lengua mewa
halo	N	-	动物与植物	象							—
faha	N	-	动物与植物	狐							—
koto	N	-	动物与植物	蠕虫							—
bole	N	-	动物与植物	鹰							Yuwana bole
moko	N	-	动物与植物	蜥蜴							拉帕努伊语 moko
gohi	N	-	动物与植物	鳄鱼							Manange 1gohi
lose	N	-	动物与植物	鲸							—
hoka	N	-	动物与植物	独角兽，传说中具有独角的兽类。							—
hobi	N	-	动物与植物	龙，神话或传说中的龙，形态依相关传统。							—
kebu	N	-	动物与植物	灌木							—
lehe	N	-	动物与植物	小麦							—
babo	N	-	动物与植物	豆类							Selice Romani babo
dowi	N	-	动物与植物	马铃薯							—
libe	N	-	动物与植物	棉花							—
luwonmoho	N	-	动物与植物	熊，熊科动物，包含不常爬树的成员。							luwo动物＋moho力量
tumunmiponluwo	N	-	动物与植物	鹿，鹿科动物，词形以树枝状的角作提示，非个体条件。							tumu树＋mipo头＋luwo动物
wonhiha	N	-	动物与植物	鸭，水禽中的鸭类，含家鸭及野鸭。							wo水＋hiha鸡
tuwinmewa	N	-	动物与植物	虎，有条纹的大型猫科动物，词首以条纹提示。							tuwi线状物＋mewa狮
tilangiwi	N	-	动物与植物	微生物，通常须借助放大设备才看得清的生物。							tila小＋giwi活着
tilangiwinloyo	N	-	动物与植物	细菌，细菌域中的单细胞生物，区别病毒。							tila小＋giwi活着＋loyo物件
lawanbime	N	-	动物与植物	洋葱，具多层鳞茎的蔬菜。							lawa圆形＋bime植物
tusindehi	N	-	动物与植物	香蕉，包括果形较直的品种。							tusi弯曲＋dehi水果
giwinteye	N	-	动物与植物	物种，生物分类中的一个种。							giwi活着＋teye类别
fulansuwi	N	-	动物与植物	翅膀，动物的翼，退化的翼也算。							fula飞行＋suwi是组成部分
tumungide	N	-	动物与植物	树根，树木的根部。							tumu树＋gide在下方
~~~

### B.31　饮食（38）

~~~text
dehi	N	-	饮食	水果							同根 · tusindehi 香蕉，dehinmepe 果酒
mela	N	-	饮食	苹果							意大利语 mela
loti	N	-	饮食	面包							印尼语 roti（r→l）
mifa	N	-	饮食	米饭							汉语 米饭（略尾 n）
fude	N	-	饮食	食物，可作为食物的东西，不要求已吃							英语 food（uː→u，补尾 e） · 同根 · fudenfuhu 生食
fawo	N	-	饮食	味道，味觉中可辨的味质，区别味道的来源							—
muya	N	-	饮食	酸味，味质对象，区别有酸味的食物							—
sami	N	-	饮食	甜（味源或味觉性质）。有甜味。不保证含糖。							同根 · kumansami 巧克力，saminloti 蛋糕
husa	N	-	饮食	酸（样品）。有酸味，区别味质对象muya							—
kufa	N	-	饮食	苦（样品）。有苦味，不指处境							联想 · 汉语苦
hafi	N	-	饮食	咸（样品）。有咸味，不要求特定配方							联想 · sayu食盐
huma	N	-	饮食	有鲜味（样品）。味觉上的鲜，区别新鲜sesi							联想 · 日语umami
soya	N	-	饮食	辛辣（味源）。有辛辣感。不等于温度高。							—
sayu	N	-	饮食	食盐							De'kwana sayu
wo	N	-	饮食	水							同根 · wondesa 洪水，wonhiha 鸭
dite	N	-	饮食	茶							Malagasy dite
gamo	N	-	饮食	牛奶							Tsimshian gamo
supo	N	-	饮食	汤							汤加语 supo · 斯瓦希里语 supu（u→o） · 联想 英语 soup
lufu	R	-	饮食	吃（进食者／食物）。有摄入，不保证吃尽。食物种类和一次进食的对象分开。							—
puse	R	-	饮食	喝（饮用者／饮用物）。有饮用，不保证喝完。不限定饮料类别。							—
fibo	R	-	饮食	喂养（喂养者／被喂者）。不保证吃完。第二项是接受照料者，食物可加sehe。							—
suwe	N	-	饮食	蛋，按枚计，不限鸡蛋							Chatino (Zacatepec variety) suwe
lola	R	-	饮食	烹调（烹调者／食材）。实施烹调，不保证熟透。菜品用medo。							Khwarshi (Kwantlada dialect) lola
kofe	N	-	饮食	咖啡							萨哈语 kofe · 夏威夷语 kope（p→f） · 联想 英语 coffee
tapa	R	-	饮食	咬（咬者／被咬物）。发生牙齿接触。不要求吞咽。							Chong tap.A
sowo	N	-	饮食	醉（酒醉者）。以醉态为核心。醉起来另取变化。							—
hafa	N	-	饮食	果汁							—
bahu	N	-	饮食	餐，一次用餐，区别食物和菜品份数							同根 · paginbahu 早餐，fulonbahu 午餐
bahunlusinwa	N	-	饮食	餐馆，经营现制餐饮的场所							bahu餐＋lusi卖＋wa地方
fafe	N	-	饮食	玉米							—
kogi	N	-	饮食	肉							韩语 koɡi
meli	N	-	饮食	蜂蜜							夏威夷语 meli
suka	N	-	饮食	食用糖							汤加语 suka
hatu	N	-	饮食	谷粒，谷物的籽粒，区别磨成的粉							越南语 hạt（补 u）
kumansami	N	-	饮食	巧克力，以可可制成的食品，含无糖品种。							kuma黑＋sami甜
lolanfato	N	-	饮食	食用油，用于烹调的油脂。							lola烹调＋fato脂肪
fudenfuhu	N	-	饮食	生食，未烹熟即供食用的食品。							fude食物＋fuhu新
fudenlola	N	-	饮食	熟食，已经加工熟制的食物。							fude食物＋lola烹调
~~~

### B.32　地理、自然与天气（57）

~~~text
hala	N	-	地理、自然与天气	道路，供通行的道路实体							汤加语 hala · 同根 · halankihi 路口
wa	N	-	地理、自然与天气	地方，可辨的空间区域，区别房间或建筑							同根 · bukunwa 图书馆。和 yo 房间、ya 工具分开记
hiwo	N	-	地理、自然与天气	地区，依地理或行政等标准划出的空间范围							同根 · tumunhiwo 森林
site	N	-	地理、自然与天气	城镇，按聚落计，规模界线依当地制度							法语 siˈte
fewe	N	-	地理、自然与天气	城市，城市聚落，不强制和城镇互斥							同根 · lusunfewe 首都
biso	N	-	地理、自然与天气	山							Bezhta bizo（z→s）
kawa	N	-	地理、自然与天气	河							日语 käwä
tahi	N	-	地理、自然与天气	海							汤加语 tahi
fehe	N	-	地理、自然与天气	太阳，语境中的太阳，不是白天							—
file	N	-	地理、自然与天气	月亮，天体，区别日历月 sipu							—
telu	N	-	地理、自然与天气	星，天体，区别星形							Selknam telu
huya	N	-	地理、自然与天气	雨，降雨现象，断言下雨用 mifu							Goajiro huya · 同根 · huwanhuya 风暴
huwo	N	-	地理、自然与天气	火							汉语 火（x→h，ɔ→o，插 u）
lala	N	-	地理、自然与天气	天空，观察位置上方可见的天空区域							同根 · lalanposa 闪电，lalantope 雷声
mifu	p	-	地理、自然与天气	下雨（零元）。气象事件。地点用fudo，不增加虚主语。							—
mawo	p	-	地理、自然与天气	天亮（零元）。光照阶段开始。不要求日出可见。							斯瓦希里语 mawio（略介音 i）
siha	N	-	地理、自然与天气	石头，按独立石块计，作材料时须限定用量							Yavitero siha
miwe	N	-	地理、自然与天气	土壤							—
sule	N	-	地理、自然与天气	空气							—
huwa	N	-	地理、自然与天气	风							阿尔奇语 huwa
tipi	N	-	地理、自然与天气	云							Upper Chehalis ti'pi-
geye	N	-	地理、自然与天气	洞							—
duli	N	-	地理、自然与天气	灰尘							印尼语 duli
tise	N	-	地理、自然与天气	电，电现象，电量和能量另给尺度及单位							同根 · tisenya 充电器，tisenmaye 电能
tuho	N	-	地理、自然与天气	玻璃							—
lole	N	-	地理、自然与天气	冰							—
lago	N	-	地理、自然与天气	湖							意大利语 laɡo
posa	N	-	地理、自然与天气	光							古希腊语 phōs（pʰ→p，补尾 a） · 同根 · posanwe 电视机
gebo	N	-	地理、自然与天气	沙子							Khwarshi (Khwarshi dialect) gebo
lumi	N	-	地理、自然与天气	雪，雪或降雪现象，积雪量另给单位							芬兰语 lumi
feya	N	-	地理、自然与天气	世界，语境中的世界整体，非模态算子							—
sili	N	-	地理、自然与天气	陆地，相对于水域的陆地，区别土壤 miwe							—
dimo	N	-	地理、自然与天气	天气，一地某段时间的大气状况							—
sumu	N	-	地理、自然与天气	雾，近地悬浮水滴等造成的低能见度现象							芬兰语 sumu
moda	N	-	地理、自然与天气	泥							Chechen moda
motu	N	-	地理、自然与天气	岛屿							汤加语 motu · 夏威夷语 moku（k→t）
muwo	N	-	地理、自然与天气	地震							—
lefe	N	-	地理、自然与天气	火山							—
hiye	N	-	地理、自然与天气	阴影							阿尔巴尼亚语（托斯克） 'hiye
tuga	N	-	地理、自然与天气	东方							—
sosi	N	-	地理、自然与天气	西方							—
kudu	N	-	地理、自然与天气	南方							豪萨语 kudu
kita	N	-	地理、自然与天气	北方							日语 kita
meda	N	-	地理、自然与天气	山谷							Akhvakh mēda
busi	N	-	地理、自然与天气	岸，陆地与水体交接的地带							—
fowe	N	-	地理、自然与天气	海滩，沿海滩地，区别一般岸边							—
mimu	N	-	地理、自然与天气	湿地							—
lumo	N	-	地理、自然与天气	小山							—
kuko	N	-	地理、自然与天气	陡崖							—
lahi	N	-	地理、自然与天气	小溪							—
tifo	N	-	地理、自然与天气	沙漠							—
laba	N	-	地理、自然与天气	波浪							Hinuq laba · 同根 · labanwe 收音机
gesu	N	-	地理、自然与天气	温度，温度值，区别冷热性质							—
silinloyo	N	-	地理、自然与天气	地面，脚下或物体承托处的地表，不限土壤。							sili陆地＋loyo物件
tumunhiwo	N	-	地理、自然与天气	森林，树木连片生长的区域。							tumu树＋hiwo地区
wondesa	N	-	地理、自然与天气	洪水，水流漫出常态范围造成的淹没。							wo水＋desa更大
huwanhuya	N	-	地理、自然与天气	风暴，强风等造成的剧烈天气，未必降雨。							huwa风＋huya雨
~~~

### B.33　语言、符号与交流（45）

~~~text
kata	N	-	语言、符号与交流	词，一个词汇单位，区别一次书写							印尼语 kata · 同根 · katanbuku 词典
fuma	N	-	语言、符号与交流	语言，语言系统，不是单次发话							同根 · fumanmiwo 翻译，fumanhemo 语言模型
tope	N	-	语言、符号与交流	声音，可辨听觉现象，区别声源							同根 · katantope 发音为，topentila 安静
hila	N	-	语言、符号与交流	歌曲							马达加斯加语 hìra（r→l）
mihi	N	-	语言、符号与交流	问题，有待回答的问题，区别发问动作							同根 · dewonmihi 难题，kilunmihi 原因问题
dewonmihi	N	-	语言、符号与交流	难题，需要处理的困难情况，不要求有人提出疑问。							dewo困难＋mihi问题
piki	N	-	语言、符号与交流	回答，针对问题给出的答复，不保证正确							Saramaccan píki
samo	N	-	语言、符号与交流	数，数对象，区别数词、数量限定和序数关系							Selice Romani sámo
soma	R	-	语言、符号与交流	阅读（阅读者／读物）。发生阅读。不要求读完或理解。							斯瓦希里语 -soma · 同根 · muwensoma 核查
fafu	R	-	语言、符号与交流	写下（书写者／所写内容）。有文字呈现，不要求完成整篇。纸张不占第二项。							同根 · fafunya 键盘，katanfafu 拼写
meki	N	-	语言、符号与交流	消息							同根 · hemonmeki 提示词，hubanmeki 帖子
dawi	R	-	语言、符号与交流	感谢（致谢者／被感谢者）。已致谢。原因可加kilu。							—
tubo	R	-	语言、符号与交流	问候（问候者／被问候者）。无须对方回应。独立问候行为另查交际词。							—
demi	R	-	语言、符号与交流	呼叫（呼叫者／被呼叫者）。不保证听见。区别说出名称。							—
hahe	N	-	语言、符号与交流	地图							—
humu	N	-	语言、符号与交流	嗓音，发声器官产生的声音，区别任意声响							联想 · 英语 hum，哼出声音
folu	N	-	语言、符号与交流	名词，被描述语言中的名词类单位							—
keho	N	-	语言、符号与交流	动词，被描述语言中的动词类单位							—
heya	N	-	语言、符号与交流	属实（陈述或内容）。所述与事实符合。命题先用 kahe 取内容，区别恒真。							联想 · 英语 yes 的起音
katanpihu	N	-	语言、符号与交流	短语，作为一个单位使用的词组。							kata词＋pihu团体
katanbuku	N	-	语言、符号与交流	词典，按词目提供释义等信息的工具书，包括电子版。							kata词＋buku书
muwenpihu	N	-	语言、符号与交流	清单，逐项列出的记录，可有次序，并非任意一堆记录。							muwe记录＋pihu团体
katandudo	N	-	语言、符号与交流	字母，字母文字中的基本书写符号。							kata词＋dudo标记物
katanmemo	N	-	语言、符号与交流	语法，一种语言中词和句的组织规则。							kata词＋memo社会规则
katantila	N	-	语言、符号与交流	缩写，替代较长表达的简短记号。							kata词＋tila小
katantope	R	-	语言、符号与交流	发音为（词或表达／读音），区别词形和书写。							kata词＋tope声音
fumanmiwo	e>e>e>p	-	语言、符号与交流	翻译（译者／原文或原话／目标语言），译文用 medo，允许口译。							fuma语言＋miwo交换
fidunheya	e>p>p	-	语言、符号与交流	判定是否（判断者／待定命题），对命题真假作出判断，不指定判断结果。							fidu决定＋heya属实
kilunmihi	N	-	语言、符号与交流	原因问题，以某件事的缘由为待答内容。							kilu理由＋mihi问题
katanlihu	N	-	语言、符号与交流	形容词，主要用来描述性质的词类，供谈论有该分类的语言。							kata词＋lihu形状
katanfati	N	-	语言、符号与交流	副词，常修饰谓词、性质或整句的词类。							kata词＋fati做
katanhumu	N	-	语言、符号与交流	元音，可独立构成音节核心的语音类别。							kata词＋humu嗓音
katankihi	N	-	语言、符号与交流	辅音，与元音相对的语音类别，含滑音。							kata词＋kihi连接
katanfafu	R	-	语言、符号与交流	拼写（书写者／词），用字母或其他符号写出词形。							kata词＋fafu写下
katanteye	N	-	语言、符号与交流	术语，在特定领域内约定指称概念的词或短语。							kata词＋teye类别
katanfusa	N	-	语言、符号与交流	标题，置于作品、章节或消息前的名称。							kata词＋fusa名为
katanpima	N	-	语言、符号与交流	文章，围绕某一主题写成的文本。							kata词＋pima文本
fihanya	N	-	语言、符号与交流	例子，用以说明某个概念或规则的具体情形。							fiha解释＋ya工具
bifonheya	N	-	语言、符号与交流	事实，有实际依据且成立的事，不以说者相信为准。							bifo信息＋heya属实
bifonmemo	N	-	语言、符号与交流	证据，用来支持或反驳判断的资料或事物。							bifo信息＋memo社会规则
muwensoma	R	-	语言、符号与交流	核查（核查者／待核事项或对象），对照依据核实，不保证结果正确。							muwe记录＋soma阅读
heyanfiha	e>e>e>p	-	语言、符号与交流	证明（论证者／命题内容／论证依据），给出足以确立结论的论证。							heya属实＋fiha解释
kobunmoye	R	-	语言、符号与交流	建议（提出者／建议内容），给出可供对方考虑的做法，不要求采纳。							kobu思考＋moye说服
kobuntowa	R	-	语言、符号与交流	讨论（参与者／议题），交换意见，不预设意见相左。							kobu思考＋towa争论
kobunfahi	N	-	语言、符号与交流	意见分歧，对同一问题持有不相容意见的情况。							kobu思考＋fahi分开
~~~

### B.34　属性、尺度与颜色（116）

~~~text
biga	N	-	属性、尺度与颜色	大（对象）。尺度高于语境基准。不直接表示多数。							英语 big（ɪ→i，补 a）
tila	N	-	属性、尺度与颜色	小（对象）。尺度低于语境基准。不直接表示少数。							Elamite tila
meyu	N	-	属性、尺度与颜色	长（延展物）。空间长度大。							同根 · meyunya 尺，meyunbama 长度为
poto	N	-	属性、尺度与颜色	短（延展物）。长度小。不等于不长。							毛利语 poto
hamo	N	-	属性、尺度与颜色	高（对象）。高度或身高高。需固定基准面。							Colorado ha'mo
doso	N	-	属性、尺度与颜色	低（对象）。按约定的高度或身高尺度衡量，含身材矮。							对照 · doso 低，hamo 高。低处两拍都收 o
kasu	N	-	属性、尺度与颜色	好（评价对象）。评价正面。需说明评价准则。							吐火罗语 A kāsu · 同根 · kasundesa 更好
leso	N	-	属性、尺度与颜色	坏（评价对象）。评价负面。不等于损坏。							同根 · lesondesa 更差，lesontabi 有害于
fuhu	N	-	属性、尺度与颜色	新（对象）。产生或投入使用不久。和刚取得分开。							同根 · fudenfuhu 生食，filanfuhu 更新
saha	N	-	属性、尺度与颜色	旧（对象）。存续或使用时间长。年老另设。							巴斯克语 'sahar（略尾 r）
hoto	N	-	属性、尺度与颜色	热（受测物）。温度高。觉得热由经历者另述。							英语 hot（ɒ→o，补 o）
sebe	N	-	属性、尺度与颜色	冷（受测物）。温度低。							Yaqui sebe
mabi	N	-	属性、尺度与颜色	快（运动物或过程）。速度高。事件本身用fohi。							Sirionó mabi̯
dayo	N	-	属性、尺度与颜色	慢（运动物或过程）。速度低。区别迟到。							—
boso	N	-	属性、尺度与颜色	颜色							Andi boso
pame	N	-	属性、尺度与颜色	红（对象）。呈红色。色名概念用sila。							—
foya	N	-	属性、尺度与颜色	橙色（物体）。呈橙色，区别柑橘							—
gelo	N	-	属性、尺度与颜色	黄（对象）。呈黄色。色名概念用sila。							Old High German gelo
saso	N	-	属性、尺度与颜色	绿（对象）。呈绿色。色名概念用sila。							—
subi	N	-	属性、尺度与颜色	蓝（对象）。呈蓝色。色名概念用sila。							—
pafu	N	-	属性、尺度与颜色	紫色（物体）。呈紫色							联想 · 英语purple
pifa	N	-	属性、尺度与颜色	粉色（物体）。呈粉红色							联想 · 英语pink
mahu	N	-	属性、尺度与颜色	棕（对象）。呈棕色。从物质组转入颜色组。							—
sogo	N	-	属性、尺度与颜色	白（对象）。呈白色。不等于明亮。							—
huwe	N	-	属性、尺度与颜色	灰色（物体）。呈灰色							联想 · 汉语灰
kuma	N	-	属性、尺度与颜色	黑（对象）。呈黑色。不等于黑暗。							Gawwada kuma
desa	R	-	属性、尺度与颜色	更大（较大者／较小者）。同一尺度严格超过。两者都高也可能不等高。							同根 · wondesa 洪水，kasundesa 更好
degi	N>R	-	属性、尺度与颜色	更（可分程度的性质／前项／后项）。沿该性质的方向前项严格超过后项。两者都可未达到通常标准。							de 同 desa，比较程度
dowe	R	-	属性、尺度与颜色	远（对象甲／对象乙）。距离高于语境标准。中间距离可两者皆非。							同根 · dowenbama 距离为，dowenhala 英里
siho	N	-	属性、尺度与颜色	干燥（对象）。含水量低。干燥过程用变干。							—
miwa	N	-	属性、尺度与颜色	圆的（对象）。轮廓近圆。不要求是数学圆。							—
lisa	N	-	属性、尺度与颜色	年轻（生物）。相对年龄低。不等同儿童。							—
pawo	N	-	属性、尺度与颜色	年老（生物）。相对年龄高，区别旧物							—
hebi	N	-	属性、尺度与颜色	重（受测物）。重量大。							Saramaccan hébi · 联想英语 heavy
lafa	N	-	属性、尺度与颜色	轻（受测物）。重量小							对照 · lafa 轻，hebi 重
salo	N	-	属性、尺度与颜色	脏（对象）。有污物。与清洁之间可有中间状态。							Old High German salo
leba	N	-	属性、尺度与颜色	宽（对象）。横向尺寸大。和泛指大分开。							印尼语 lébar（r→l，略尾 r）
lede	N	-	属性、尺度与颜色	重要（对象）。对语境目标有显著影响。不等同大。							—
moga	N	-	属性、尺度与颜色	机灵（人或动物）。有机敏表现。不等于有知识。							同根 · wenmoga 人工智能，moganwe 人工智能系统
hipa	N	-	属性、尺度与颜色	直（线或对象）。方向不弯曲。不限竖直。							Embera hi'pa
desu	N	-	属性、尺度与颜色	美（对象）。审美评价正面。不等于一般好。							—
leyo	N	-	属性、尺度与颜色	贫穷（人或群体）。可支配资源少。不等于缺某一物。							—
faba	N	-	属性、尺度与颜色	富裕（人或群体）。可支配资源丰足							—
muye	N	-	属性、尺度与颜色	湿（对象）。带有水分或液体。不要求彻底浸透。							法语 muˈje
mali	N	-	属性、尺度与颜色	危险（对象）。风险达到语境阈值。不保证伤害已经发生。							—
luya	N	-	属性、尺度与颜色	硬（材料）。硬度高。区别困难、僵硬。							芬兰语 luya
moho	N	-	属性、尺度与颜色	力量，力量或强度，需约定比较维度							同根 · luwonmoho 熊，toyanmoho 魔法
dewo	N	-	属性、尺度与颜色	困难（任务）。完成难度高。不推出无法完成。							—
segi	N	-	属性、尺度与颜色	侧面，实体侧部，区别在某物左边或右边							印尼语 segi
kiku	N	-	属性、尺度与颜色	容易（任务）。完成难度低。不保证完成。							Hunzib kiku
mole	N	-	属性、尺度与颜色	底部，实体下部，区别在某物下方							夏威夷语 mole
safu	N	-	属性、尺度与颜色	清洁（对象）。满足清洁标准。区别洗涤动作。							印地语 sāf（aː→a，补 u）
kaha	N	-	属性、尺度与颜色	强壮（生物）。体力强。不泛化为所有强度。							毛利语 kaha
mafa	N	-	属性、尺度与颜色	体弱（生物）。体力弱，不保证患病							—
lihu	N	-	属性、尺度与颜色	形状							—
teye	N	-	属性、尺度与颜色	类别，可分类的类目，不自动执行集合运算							同根 · giwinteye 物种，katanteye 术语
tuwi	N	-	属性、尺度与颜色	线状物，按可区分的线形计，不预设材料或用途							—
lame	N	-	属性、尺度与颜色	平坦（表面）。整体近似平面。不要求光滑。							爱沙尼亚语 lame
kafa	N	-	属性、尺度与颜色	厚（受测物）。厚度大							—
masu	N	-	属性、尺度与颜色	薄（对象）。厚度小。区别稀疏。							—
saki	N	-	属性、尺度与颜色	窄（对象）。横向尺寸小。和薄分开。							对照 · saki 窄，leba 宽。厚薄用 kafa、masu
duyu	N	-	属性、尺度与颜色	软（材料）。易受压变形。区别易弯。							Evenki duju
deda	N	-	属性、尺度与颜色	平滑（表面）。局部起伏小。不要求整体为平面。							—
muwa	N	-	属性、尺度与颜色	粗糙（表面）。局部起伏大。不推出不平整。							—
siwe	N	-	属性、尺度与颜色	锋利（边刃或尖端）。易切入。与sale配对。							—
dale	N	-	属性、尺度与颜色	响亮（声音）。声强高。主体为声音，不是说话者。							—
hesi	N	-	属性、尺度与颜色	声弱（声音）。声强低但可听见							—
kifo	R	-	属性、尺度与颜色	相似（对象甲／对象乙）。共享语境相关特征。不等同。							—
leha	N	-	属性、尺度与颜色	深（对象）。深度大。区别高。							对照 · leha 深，hema 浅。深度用 lehanbama
hema	N	-	属性、尺度与颜色	浅（受测物）。深度小							对照 · 由深到浅，leha 和 hema 都用 e、a
dudo	N	-	属性、尺度与颜色	标记物							同根 · katandudo 字母，guyondudo 日期
halu	N	-	属性、尺度与颜色	尺寸，相关维度上的尺寸值							—
foye	N	-	属性、尺度与颜色	年龄，相对参照时刻的年龄值							对照 · 年龄用 foye，年轻用 lisa，年老用 pawo
lawa	N	-	属性、尺度与颜色	圆形（几何图形）。限几何圆。不泛指圆形实物。							—
sota	N	-	属性、尺度与颜色	正方形（几何图形）。满足正方形条件。和大致方正分开。							—
tihu	N	-	属性、尺度与颜色	与性有关（对象）。与性有关系。不给出具体性别。							—
bili	N	-	属性、尺度与颜色	便宜（商品或服务）。相对价格低。数值价格另述。							丹麦语 ˈbili
baha	N	-	属性、尺度与颜色	昂贵（商品或服务）。相对价格高。不推出已经付款。							阿塞拜疆语 baha
mopu	N	-	属性、尺度与颜色	自豪（感受者）。感到自豪。缘由另述。							—
meho	N	-	属性、尺度与颜色	害羞（感受者）。感到羞怯。区分长期性格。							—
dade	N	-	属性、尺度与颜色	懒惰（人）。有回避努力倾向。不等于当下休息。							Tuyuca da'de
gihe	N	-	属性、尺度与颜色	诚实（人）。有如实表达的倾向。不保证从不犯错。							—
mitu	N	-	属性、尺度与颜色	忙碌（忙碌者）。事务占用精力。不保证有成果。							—
sesi	N	-	属性、尺度与颜色	新鲜（对象）。保持新鲜状态。区别新制品。							—
hati	N	-	属性、尺度与颜色	易弯（材料）。有易弯曲倾向。不说明已经弯曲。							—
tusi	N	-	属性、尺度与颜色	弯曲（对象）。形状弯曲。不说明易于变形。							—
tuyo	N	-	属性、尺度与颜色	黏（对象）。表面有黏着性。不表示已粘到特定东西。							—
fime	N	-	属性、尺度与颜色	松动（结合部或物体）。连接不紧密。已松动和松开动作分开。							—
somu	N	-	属性、尺度与颜色	僵硬（对象）。难活动或弯折。和硬度不同。							—
sope	N	-	属性、尺度与颜色	稠密（分布对象）。单位范围内密度大。不与稀有配对。							—
lofa	N	-	属性、尺度与颜色	稀疏（分布对象）。单位范围内分布密度低，不表示罕见							—
hefo	N	-	属性、尺度与颜色	稀有（类别或现象）。出现率低。不与稠密配对。							—
popa	N	-	属性、尺度与颜色	常见（类别或现象）。相关范围内出现率高							联想 · 英语popular
feyu	N	-	属性、尺度与颜色	纯净（物质）。杂质少。不等于外表干净。							—
sale	N	-	属性、尺度与颜色	钝（边刃或尖端）。不易切入。不表示迟钝性格。							—
seme	N	-	属性、尺度与颜色	礼貌（人）。有礼貌的倾向。一次礼貌由行为说明。							—
suse	N	-	属性、尺度与颜色	粗鲁（人）。有粗鲁倾向。不等于不使用敬语。							—
melo	N	-	属性、尺度与颜色	固执（人）。不易改变立场。与坚持某次决定分开。							—
kase	N	-	属性、尺度与颜色	慷慨（人）。有乐于给予的倾向。不限定受赠人。							—
layo	N	-	属性、尺度与颜色	残忍（人）。有施加痛苦的倾向。不要求此刻正在伤害。							—
biwo	N	-	属性、尺度与颜色	孤独（感受者）。感到孤独。不要求独处。							—
fefe	N>e>p	-	属性、尺度与颜色	很（可分程度的性质／对象）。对象具备该性质且程度显著超过语境标准。							联想 · 汉语「非常」的起音重叠
kado	N>N>N	-	属性、尺度与颜色	按类别评价（参照类别／评价性质／对象）。按该类相关方面和标准符合该性质，不要求对象属于该类。							ka 提示类别，与 kapi 成对
bama	R	-	属性、尺度与颜色	量值为（被量对象／数值或带单位的量）。尺度由语境或量纲指定，成员个数优先用 loma。							联想 · 汉语「码」作计量单位
safe	R	-	属性、尺度与颜色	测量（测量者／测量对象）。按尺度测定，不保证准确，量值另述。							联想 · 汉语「算」和「分」的起音
meyunbama	R	-	属性、尺度与颜色	长度为（对象／长度量）。测量空间延展，区别时间长短。							meyu长＋bama量值为
dowenbama	e>e>e>p	-	属性、尺度与颜色	距离为（地点甲／地点乙／距离量）。采用同一约定路径或度量。							dowe远＋bama量值为
hebinbama	R	-	属性、尺度与颜色	重量为（对象／量值）。日常按质量报数，科学语境须区分质量和力。							hebi重＋bama量值为
lehanbama	R	-	属性、尺度与颜色	深度为（对象／深度量），按指定基准面计算。							leha深＋bama量值为
lebanbama	R	-	属性、尺度与颜色	宽度为（对象／宽度量），区别长度或厚度。							leba宽＋bama量值为
hamonbama	R	-	属性、尺度与颜色	高度为（对象／高度量），须有共同基准。							hamo高＋bama量值为
mabinbama	R	-	属性、尺度与颜色	速度为（移动者／速率），不含方向。							mabi快＋bama量值为
kasundesa	R	-	属性、尺度与颜色	更好（较优者／比较对象），按当前评价标准，不预设任一方合格。							kasu好＋desa更大
lesondesa	R	-	属性、尺度与颜色	更差（较差者／比较对象），按当前评价标准。							leso坏＋desa更大
kasunmegu	R	-	属性、尺度与颜色	有益于（条件或事物／受益者），有改善作用，不要求已经受益。							kasu好＋megu受益
lesontabi	R	-	属性、尺度与颜色	有害于（条件或事物／受害者），有致损作用，不要求已经受伤。							leso坏＋tabi受损
~~~

### B.35　感受、生命与健康（39）

~~~text
huho	N	-	感受、生命与健康	开心（感受者）。快乐状态。刺激来源可加sali。							联想 · 开心时欢呼「呼嗬」
gima	N	-	感受、生命与健康	悲伤（感受者）。悲伤状态。不保证哭。							同根 · gimangoha 失望
luhi	N	-	感受、生命与健康	疲累（疲劳者）。有疲劳感。不直接推出睡眠。							夏威夷语 luhi
lake	N	-	感受、生命与健康	饥饿（饥饿者）。有饥饿感。不直接推出缺食。							—
gusa	N	-	感受、生命与健康	口渴（口渴者）。有渴感。不直接推出缺水。							—
togu	N	-	感受、生命与健康	健康（生物）。健康状态。不等同于否定某一疾病。							—
biye	N	-	感受、生命与健康	睡觉（睡者）。已在睡。入睡可用soki。							联想 · 想象闭上双眼入睡，bi 呼应「闭」
simu	N	-	感受、生命与健康	醒着（清醒者）。处于醒态。醒来可用soki。							联想 · 睡醒后「四目」相对，和 biye 睡觉成对记
giwi	N	-	感受、生命与健康	活着（生物）。处于生存状态。不表示居住。							同根 · tilangiwi 微生物，giwinteye 物种
mati	N	-	感受、生命与健康	死亡（生物）。生命终止事件，不限死因。死后的状态与过程分开。							印尼语 mati
bimu	N	-	感受、生命与健康	生病（患病者）。处于患病状态。不要求已诊断。							汉语 病（p→b，ŋ→m，补尾 u）
dodi	N	-	感受、生命与健康	安全（对象）。语境风险低。不要求绝对无危险。							—
kobu	R	-	感受、生命与健康	思考（思考者／话题）。正在思考。不要求持特定立场。							同根 · kobunmoye 建议，kobuntowa 讨论
fafa	R	-	感受、生命与健康	感受到（经历者／感受对象）。体验成立。不表示证据模态。							Tuamotuan fāfā
hapa	R	-	感受、生命与健康	害怕（体验者／畏惧对象）。恐惧成立。使害怕可用poka，刺激对象与致因可能不同。							汉语 害怕（x→h，ai→a，pʰ→p）
tule	R	-	感受、生命与健康	担心（主体／所忧对象）。有忧虑。不断言坏事发生。							—
dogo	R	-	感受、生命与健康	忘记（遗忘者／内容）。曾掌握而后失去可提取性。不同于从未知晓。							—
dita	R	-	感受、生命与健康	原谅（原谅者／被原谅者）。原谅成立。不保证恢复关系。							Chechen dita
diso	R	-	感受、生命与健康	讨厌（体验者／厌恶对象）。反感成立。不等于不喜欢。							—
toya	N	-	感受、生命与健康	主意							同根 · toyanye 魔法师，toyanmoho 魔法
gito	N	-	感受、生命与健康	躯体疼痛这一感受状态的性质							Yaruro gito
mawi	N	-	感受、生命与健康	生气（感受者）。愤怒状态。对象另述。							—
mose	N	-	感受、生命与健康	做梦（梦者）。不断言梦境成真。梦中内容可用kahe封装。							Rotuman mose
seyo	R	-	感受、生命与健康	记得（记忆者／内容）。内容能被记起。不保证内容为真。							对照 · seyo 记得，dogo 忘记，都收 o
laye	N	-	感受、生命与健康	发烧（发热者）。处于发热状态。不等同环境热。							Chorote -laye
golunhasa	N	-	感受、生命与健康	咳嗽（咳嗽者），由呼吸道的反射或主动动作引发。							golu喉咙＋hasa呼吸
tulenmawi	N	-	感受、生命与健康	嫉妒（感受者），因他人的优势或担心失去关系而生的不快。							tule担心＋mawi生气
kobunmuhi	N	-	感受、生命与健康	失去理智（经历者），一时无法理性判断，非临床诊断。							kobu思考＋muhi失去
moganmafa	N	-	感受、生命与健康	愚笨，在相关事情上欠缺判断力。							moga机灵＋mafa体弱
gimangoha	N	-	感受、生命与健康	失望（感受者），因期待落空而难过。							gima悲伤＋goha预期
fasanlafi	N	-	感受、生命与健康	微笑（表情发出者），不要求发声。							fasa脸＋lafi笑
topentila	N	-	感受、生命与健康	安静，声音很小或没有明显声响。							tope声音＋tila小
labonhehi	N	-	感受、生命与健康	感染（生物体），病原体已侵入并开始繁殖，不一定发病。							labo疾病类别＋hehi进入
labonmeka	R	-	感受、生命与健康	传染（传染源／被传染者），已使另一方感染。							labo疾病类别＋meka前往
giwinsulu	N	-	感受、生命与健康	出生（新生者），由母体分娩或孵化等开始独立生活。							giwi活着＋sulu起始
giwinguyo	N	-	感受、生命与健康	生日，每年对应出生日期的一天。							giwi活着＋guyo日
fudenfalo	N	-	感受、生命与健康	饱（进食者），已经吃够，不再需要继续进食。							fude食物＋falo填满
kamanfudo	N	-	感受、生命与健康	躺着（身体主体），躯干横卧，不限地点或睡眠状态。							kama床＋fudo位于
famanwa	N	-	感受、生命与健康	农场，用于种植或养殖生产的场所。							fama农夫＋wa地方
~~~

### B.36　活动与姿态（15）

~~~text
fiti	N	-	活动与姿态	步行（行走者）。不要求抵达。另加路径或目的地。							联想 · 英语 feet，双脚步行
taye	N	-	活动与姿态	跑（跑者）。不要求奔向目标。和快速移动分开。							Seychelles Creole taye
lafi	N	-	活动与姿态	笑（发笑者）。出现发笑行为，不必觉得好笑。区别直接发出的感叹。							英语 laugh（ɑː→a，补 i） · 表示发笑的动作
haya	N	-	活动与姿态	哭（哭者）。不限定原因。可以因喜悦而哭。							Yavitero haya
kode	N	-	活动与姿态	坐着（坐者）。姿势已成立。坐下可用soki。							—
hami	N	-	活动与姿态	站立（站立者）。姿势已成立。站起来另表起始。							同根 · haminpihu 队列
taha	N	-	活动与姿态	游泳（游泳者）。不要求到岸。可派生游泳者与指定泳场。							Gawwada taaha（aː→a）
peya	N	-	活动与姿态	唱歌（歌唱者）。不要求唱完整首。职业歌手用gupa，所唱曲目可用sehe。							保加利亚语 péja
mamo	N	-	活动与姿态	工作（工作者）。不保证完成任务。雇主、地点和产物另述。							Nuu-chah-nulth mamo- · 同根 · mamonye 雇员
diki	R	-	活动与姿态	挖（挖掘者／地面或材料）。不保证形成坑。孔穴用medo。							Saramaccan díki · 联想 英语 dig
pilo	R	-	活动与姿态	治疗（治疗者／患者）。不保证治愈。疾病另述。							同根 · pilonyo 诊室
kefe	R	-	活动与姿态	栽培（栽培者／植物）。不保证成活。植物自己生长用tupu。							—
sofo	R	-	活动与姿态	维修（维修者／待修物）。已维修，不保证修好。修好另加恢复状态。							—
liya	R	-	活动与姿态	建造（建造者／所建对象）。结构性营造。尚未建成时可在进行体内限定制品，建材另述。							Khwarshi (Inkhokvari dialect) liya
giwa	R	-	活动与姿态	借入（借入者／借入物）。暂时取得，负有归还义务。							—
~~~

### B.37　感知、认知与态度（26）

~~~text
lowi	R	-	感知、认知与态度	看向（观察者／目标）。有主动定向行为，不保证看见。目标不一定可见。							联想 · 英语 look 开头的 lo，眼睛看向目标
poda	R	-	感知、认知与态度	看见（感知者／所见物）。视觉感知成立。不要求主动注视。							韩语 poda · 对照 lowi 看向
lile	R	-	感知、认知与态度	听（聆听者／声音或声源）。主动聆听，不保证听见或听懂。							联想 · 英语 listen 的 li，主动听
gumo	R	-	感知、认知与态度	听见（感知者／所听见的声音或声源）。听觉成立。不要求听懂。							联想 · 声音传到「鼓膜」gǔmó
kasi	R	-	感知、认知与态度	嗅闻（嗅闻者／对象）。主动嗅探，不保证闻到。							同尾音节 · kasi 嗅闻，fasi 闻到
fasi	R	-	感知、认知与态度	闻到（感知者／气味来源）。嗅觉感知成立，不要求主动嗅闻							同尾音节·kasi
fapo	R	-	感知、认知与态度	主动尝（品尝者／食物或样品）。主动品尝，不保证尝出味道							同尾音节·gapo
gapo	R	-	感知、认知与态度	尝出（品尝者／感知到的味道）。味觉成立。食物来源与味道不混用。							同尾音节 · fapo 尝一尝，gapo 尝出滋味
puti	R	-	感知、认知与态度	爱（爱者／所爱对象）。情感成立。不要求互爱。							—
balu	R	-	感知、认知与态度	喜欢（喜欢者／对象）。偏好成立。不等于最喜欢。							同根 · hubanbalu 点赞
puha	R	-	感知、认知与态度	需要（需要者／所需对象）。量化目标在需求条件内解释，给定对象可直接指明。不保证已有或已取得。			hefa				—
kupi	R	-	感知、认知与态度	学习（学习者／内容）。有学习过程。不保证掌握。							同根 · wenkupi 机器学习，kupinhemo 学习模型
guhe	R	-	感知、认知与态度	认识（认识者／人）。具有人际熟识。不等于知道关于此人的命题。							同根 · hekonguhe 识别，guhenheko 验证码
tosu	R	-	感知、认知与态度	等待（等候者／所等对象）。不保证出现。和等候时长分开。							哈萨克语 tosu
luda	e>p>p	-	感知、认知与态度	相信（相信者／所信命题）。不保证命题为真。不等于有证据。							—
duba	p>p	-	感知、认知与态度	疑似（命题）。语境中的判断者有具体理由怀疑该命题成立，不承诺其真假。							联想 · 英语 dubious
ludanfolo	R	-	感知、认知与态度	信赖（信赖者／依靠的人或系统），期待对方可靠，不等于相信一句话。							luda相信＋folo保管
tahu	e>p>p	-	感知、认知与态度	知道（知情者／所知命题）。真值为词义要求，解析器未强制。区别认识某人。							印尼语 tahu
temo	e>p>p	-	感知、认知与态度	希望（希望者／期望内容）。不保证有实现意愿。区别预期。							—
mefi	R	-	感知、认知与态度	理解（理解者／内容）。理解成立。不保证赞同。							—
libi	e>p>p	-	感知、认知与态度	有能力（能力主体／能实现的命题）。不保证实际实现。区别环境允许。							—
tigo	e>p>p	-	感知、认知与态度	愿意（意愿主体／愿望内容）。不推出已着手。区别承诺行为。							—
pedo	e>p>p	-	感知、认知与态度	打算（计划者／计划内容）。有意图，不保证实施。不推出已尝试。							—
seye	e>p>p	-	感知、认知与态度	尝试（尝试者／拟实现命题）。已作尝试，不保证成功。不按已成事实提取结果。							Seychelles Creole seye
goha	e>p>p	-	感知、认知与态度	预期（预期者／预期内容）。不保证为真或合心意。区别希望。							同根 · gimangoha 失望
hawi	R	-	感知、认知与态度	想要（意愿者／目标）。量化目标在愿望内解释，不要求实物存在。愿意做某事用带命题的 tigo。			hefa				联想 · 汉语「好想」和 wi 我
~~~

### B.38　运动、路径与位置（54）

~~~text
diye	R	-	运动、路径与位置	访问（访问者／到访地点）。实际到访。不以计划前往代替。							—
meka	R	-	运动、路径与位置	前往（移动者／目标地点）。不保证到达。目标已入槽。							Khwarshi (Kwantlada dialect) mek'a · 同根 · mekanwa 车站
kuwo	R	-	运动、路径与位置	来自（对象／来源地）。标记来源。不要求当下正在移动。							—
fudo	R	-	运动、路径与位置	位于（对象或实例／地点）。只断言位置。事件地点也用它。							同根 · kamanfudo 躺着，feganfudo 在表面上
buyo	R	-	运动、路径与位置	在上方（定位物／参照物）。沿约定的上下轴定位，不保证接触。							—
gide	R	-	运动、路径与位置	在下方（定位物／参照物）。沿约定的上下轴定位，不保证接触。							同根 · tumungide 树根，gidenlowe 地铁
luwa	R	-	运动、路径与位置	近（对象甲／对象乙）。距离低于语境标准。不与远互为逻辑否定。							同根 · lelinluwa 邻居
kamu	R	-	运动、路径与位置	在里面（定位物／容纳物）。表示空间位置。部件用 suwi，集合成员用 teha。							—
lela	e>e>e>p	-	运动、路径与位置	移动（使动者／移动物／目标地）。发生位移，不保证抵达。无目标用路径另述。							车臣语 lela
haye	R	-	运动、路径与位置	离开（移动者／来源地）。已离开。不指定目的地。							Cofán haye
bogi	R	-	运动、路径与位置	向目标靠来（移动者／目标地点）。具有朝向参照点的视角，不保证抵达。不自动取说者位置。							—
fula	N	-	运动、路径与位置	飞行（飞行者）。不保证抵达。飞行器类别另定。							英语 fly（aɪ→a，插 u） · 同根 · fulanye 飞行员 · 对照 fuli 鸟
satu	R	-	运动、路径与位置	攀爬（攀爬者／所攀物）。不保证登顶。目标顶点另述。							同根 · satunya 梯子
taka	N	-	运动、路径与位置	坠落（坠落物）。发生非支撑性下落。不要求触地。							Maori taka
kila	N	-	运动、路径与位置	到达（到达者）。到达语境中的终点。lomo补显式目标。							Chatino (Zacatepec variety) kila
baya	N	-	运动、路径与位置	旅行（旅行者）。不要求往返。旅行者和职业导游分开。							—
hehi	R	-	运动、路径与位置	进入（移动者／目标区域）。跨入内部。未必最终停留在那里。							Siona hehi · 同根 · labonhehi 感染
dape	N	-	运动、路径与位置	小径，可沿行的小路，区别抽象路径角色							—
deyu	R	-	运动、路径与位置	在前方（定位物／参照物）。依约定的朝向。							—
laso	R	-	运动、路径与位置	在后方（定位物／参照物）。依约定的朝向。							—
late	e>e>e>p	-	运动、路径与位置	在两者之间（定位物／端点甲／端点乙）。两端点在同一参照下可换。不等同正中点。							—
kehu	N	-	运动、路径与位置	中心，按约定标准确定的中心区域							—
fega	N	-	运动、路径与位置	表面，实体外表区域							—
piko	N	-	运动、路径与位置	顶部，实体上部，区别在某物上方							夏威夷语 piko
kapa	N	-	运动、路径与位置	界线，分隔区域的边界							夏威夷语 kapa
suye	R	-	运动、路径与位置	在左侧（定位物／参照物）。依约定的观察视点。							—
mele	R	-	运动、路径与位置	在右侧（定位物／参照物）。依约定的观察视点。							—
legi	R	-	运动、路径与位置	在外面（定位物／参照物）。位于边界外。边界点未必在外。							—
fofa	R	-	运动、路径与位置	围绕（围绕者／中心物）。形成环绕布局。表示位置，不要求运动。							联想 · 两个 f 绕着圆形 o
tewi	N	-	运动、路径与位置	方向，空间方向类别，区别位置和运动							同根 · tewinbopo 朝上，tewinpati 朝下
pasa	N	-	运动、路径与位置	漂浮（漂浮物）。在介质中保持悬浮。介质另述。							Tuyuca pa'sa
liki	N	-	运动、路径与位置	漫游（漫游者）。不以确定终点为必要条件。区别按路线旅行。							—
hake	N	-	运动、路径与位置	爬行（爬行者）。不要求攀上对象。区别攀爬。							—
mile	N	-	运动、路径与位置	跳跃（跳跃者）。发生跃起。不要求越过障碍。							—
dema	N	-	运动、路径与位置	滑动（滑动物）。不保证失控。区别绊倒。							—
sepa	N	-	运动、路径与位置	绊倒（经历者）。因受阻失衡倒下。区别单纯绊一下。							—
puhi	N	-	运动、路径与位置	溺水（经历者）。因浸没呼吸受阻，不蕴涵死亡。区别落水。							—
fesi	N	-	运动、路径与位置	呼吸受阻（经历者）。受阻状态。不蕴涵死亡。							联想 · 肺部发出「嘶」声，记呼吸受阻
sosa	N	-	运动、路径与位置	颤抖（经历者）。身体发抖。不限受寒。							拟声联想 · 冷得「哆嗦」，牙齿打颤
musu	N	-	运动、路径与位置	低声说话（说者）。不指定内容。可用fohi与lume约束同一次发话。							罗图马语 musu
loyu	N	-	运动、路径与位置	尖叫（发声者）。发出尖厉的叫声，不指定对象。							—
piwa	N	-	运动、路径与位置	吹口哨（吹哨者）。不要求传递信号。和用哨子发声分开。							泰语 phǐw (2)（pʰ→p，补尾 a）
mete	N	-	运动、路径与位置	打喷嚏（经历者）。发生喷嚏。不要求患病。							—
gilo	N	-	运动、路径与位置	呕吐（经历者）。实际呕吐。区分恶心感。							—
duse	N	-	运动、路径与位置	打呵欠（经历者）。发生呵欠。不保证困倦。							—
tewinbopo	N	-	运动、路径与位置	朝上，面向较高方向，不要求已经移动。							tewi方向＋bopo上升
tewinpati	N	-	运动、路径与位置	朝下，面向较低方向，不要求已经移动。							tewi方向＋pati下降
tewinmeka	R	-	运动、路径与位置	朝向（定向物／目标），不要求抵达或移动。							tewi方向＋meka前往
kapansegi	N	-	运动、路径与位置	末端，线状或延伸物的尽头。							kapa界线＋segi侧面
lasonsegi	N	-	运动、路径与位置	背面，物体朝后的一面，区别身体的背部。							laso在后方＋segi侧面
suwinloyo	N	-	运动、路径与位置	一块，从整体分出或可辨的一份实体，不要求是功能部件。							suwi是组成部分＋loyo物件
feganfudo	R	-	运动、路径与位置	在表面上（物体／承载物），接触其表面，不要求位于其上方。							fega表面＋fudo位于
pikonfudo	R	-	运动、路径与位置	在顶上（物体／承载物），位于顶部并接触，区别仅在上方。							piko顶部＋fudo位于
seginfudo	R	-	运动、路径与位置	在一侧（物体／参照物），沿其某一侧，不要求接触。							segi侧面＋fudo位于
~~~

### B.39　身体（52）

~~~text
laga	N	-	身体	身体，生物躯体整体，不含正文或组织义							Hinuq laga
poli	N	-	身体	手，上肢末端，不含前臂							同根 · polinwe 手机，polinya 鼠标
kaki	N	-	身体	脚							印尼语 kaki · 同根 · kakinmubu 脚趾
mipo	N	-	身体	头							—
fasa	N	-	身体	脸，头部正面的面部区域，区别脸颊							联想 · 英语face
kaku	N	-	身体	脸颊							Yavitero kaku
mata	N	-	身体	眼睛							汤加语 mata · 夏威夷语 maka（k→t）
mimi	N	-	身体	耳朵							日语 mimi
midi	N	-	身体	鼻子							—
buka	N	-	身体	嘴							Saramaccan búka · 西班牙语 boca，转写 boka（o→u）
buya	N	-	身体	血液							Forest Enets buja
buyandisi	N	-	身体	血管，血液在体内流经的管道							buya血液＋disi管
lafo	N	-	身体	动脉，沿血流离开心脏方向的血管							对应·lufo静脉
lufo	N	-	身体	静脉，回流至心脏方向的血管，不按血色区分							—
fala	N	-	身体	骨							Iraqw fara（ɾ→l）
lasi	N	-	身体	舌头							Kunza lasi
moyo	N	-	身体	心脏							斯瓦希里语 moyo
kimo	N	-	身体	肝							日语 kimo
hota	N	-	身体	胃，消化器官，区别腹部toma							—
teko	N	-	身体	肺							—
mape	N	-	身体	肾脏							拉帕努伊语 māpē
talu	N	-	身体	腿							—
kuwe	N	-	身体	颈部							—
golu	N	-	身体	喉咙							波斯语 golu · 意大利语 gola（a→u）
hisa	N	-	身体	膝盖							日语 hiza（z→s）
keme	N	-	身体	牙							Tocharian B keme
meye	N	-	身体	大脑							Bashkir meje
dada	N	-	身体	胸部							印尼语 dada
dosa	N	-	身体	背部，躯干背侧区域，区别后方							罗马尼亚语 dos（补尾 a）
toma	N	-	身体	腹部							Yaqui toma
lalu	N	-	身体	腰							Lak laˁlu
soke	N	-	身体	手臂							Kunza soke
peha	N	-	身体	皮肤							Maori peha
goba	N	-	身体	手腕							—
mubu	N	-	身体	指趾，手指或脚趾的上位词，按单指或单趾计							同根 · polinmubu 手指，kakinmubu 脚趾
polinmubu	N	-	身体	手指，含拇指							poli手＋mubu指趾
kakinmubu	N	-	身体	脚趾，含大脚趾							kaki脚＋mubu指趾
lula	N	-	身体	拇指，手的大指，区别大脚趾							—
moge	N	-	身体	踝部							—
laya	N	-	身体	肩部							Gurindji laja
hayo	N	-	身体	肘部							Bezhta hāyo
simi	N	-	身体	嘴唇							Karata (Tokitin dialect) simi
kawi	N	-	身体	泪液							—
limu	N	-	身体	汗液							—
lale	N	-	身体	伤口，按受损区域计，区别受伤事件							—
dafo	N	-	身体	手掌							—
suwa	N	-	身体	肌肉							—
hipu	N	-	身体	髋部							英语 hip（ɪ→i，补 u）
tume	N	-	身体	脊柱							—
kiba	N	-	身体	颌							—
komu	N	-	身体	神经							—
bugi	N	-	身体	兽毛皮							Chamalal bugi
~~~

### B.40　时间与周期（21）

~~~text
guyo	N	-	时间与周期	日，日夜周期或日历日对象，日界由模型约定							同根 · giwinguyo 生日，guyondudo 日期
hali	N	-	时间与周期	白天，当地日间时段，不含整个昼夜							印尼语 hari（r→l） · 对照 kose 夜晚
kose	N	-	时间与周期	夜晚，当地夜间时段							Cofán kose
pagi	N	-	时间与周期	早晨，一日较早的时段							印尼语 pagi
fulo	N	-	时间与周期	正午，按当地约定确定的中午							同根 · fulonmesi 下午，fulonbahu 午餐
mesi	N	-	时间与周期	傍晚，白昼转入夜晚前后的时段							同根 · fulonmesi 下午，mesinbahu 晚餐
liwi	N	-	时间与周期	周，日历周，区别任意连续七日							联想 · 「礼」拜的 li，加英语 week 的 w
sipu	N	-	时间与周期	月，日历月份，区别月亮 file							对照 · sipu 月，pulu 年。两个词都收 u
pulu	N	-	时间与周期	年，历法中的年份对象，不表示任意一年时长							对照 · 月 sipu 的末拍 pu，接到年 pulu 的开头
towo	N	-	时间与周期	季节，当地年周期中可辨的时段，不要求四季制							—
faya	N	-	时间与周期	春季，当地季节系统中的春季，不预设月份							联想 · 春天「发芽」fāyá
leto	N	-	时间与周期	夏季，当地季节系统中的夏季，不预设月份							Serbo-Croatian leto
fowo	N	-	时间与周期	秋季，当地季节系统中的秋季，不预设月份							对照 · 春季 faya，秋季 fowo，共用 f 起头
dibu	N	-	时间与周期	冬季，当地季节系统中的冬季，不预设有雪							—
lomunseda	N	-	时间与周期	小时，长为一小时的时段。时长数值用 dili。							lomu钟＋seda时长
fulonmesi	N	-	时间与周期	下午，正午之后至傍晚之前的一段时间。							fulo正午＋mesi傍晚
guyondudo	N	-	时间与周期	日期，历法中标识某一日的值。							guyo日＋dudo标记物
tilanseda	N	-	时间与周期	片刻，极短的一段时间。							tila小＋seda时长
meyunseda	N	-	时间与周期	持续很久（实例），按该类事态的通常时间衡量。							meyu长＋seda时长
potonseda	N	-	时间与周期	持续很短（实例），相对于语境中的时间尺度。							poto短＋seda时长
sedanlama	N	-	时间与周期	时段，起止之间的一段时间，不指其中某一点。							seda时长＋lama发生区间
~~~

### B.41　动作与变化（94）

~~~text
paho	R	-	动作与变化	接触（接触者／所触物）。已发生接触。不要求有意或感知。							—
sika	R	-	动作与变化	握持（握持者／所持物）。持续控制。不保证所有权。							斯瓦希里语 -shika（ʃ→s）
tuku	e>e>e>p	-	动作与变化	放置（放置者／放置物／目标位置）。放置到位。不要求永久留在原处。							汤加语 tuku
tawa	R	-	动作与变化	拿取（拿取者／物品）。主动取得控制。不保证所有权。							斯瓦希里语 -twaa（插 a）
maba	e>e>e>p	-	动作与变化	带来（带来者／所带物／目标地）。到达目标地。与hiki加方向区别。							同根 · mabanbahu 外卖，mabankila 送达
duwa	N	-	动作与变化	变化（变化物）。发生变化，方向未定。目标性质须另给。							Aché duwa
laki	R	-	动作与变化	取得身份（主体／新身份或状态对象）。获得可指称的身份或状态。性质变化用 lakingohu，获得物品用 lasa。							对照 · 取得新状态，lakingohu 变得
koho	R	-	动作与变化	选中（选择者／所选项）。作出实际选择。备选集另述。							夏威夷语 koho
pela	R	-	动作与变化	放开（放开者／原受控对象）。主动解除控制。不等于丧失所有权。							—
tebu	R	-	动作与变化	踢（踢者／被踢物）。要求脚部触及对象。踢向目标但未触及另述。							哈萨克语 tebu
hasa	N	-	动作与变化	呼吸（呼吸者）。不要求一次完整周期。一次吸气或呼气须另说。							拟声联想 · 张口哈气，吸气时轻轻嘶一声
fedi	R	-	动作与变化	玩（参与者／游戏）。不保证结束。不指定游戏可填silo。							—
pehi	R	-	动作与变化	杀死（致死者／死亡者）。死亡成立。死因不自动等于故意杀害。							Marquesan pehi
kosanpehi	N	-	动作与变化	凶手，实施相关故意非法杀人行为的人。区别一般的致死者。							kosa 罪行 + pehi 杀死
kewa	N	-	动作与变化	搏斗（参战者）。不保证获胜。对手不同于同伴。							Mapudungun kewa
hika	R	-	动作与变化	击中（命中者或物／目标）。必须命中。不要求有意。							Modern Hebrew hika
layu	R	-	动作与变化	狩猎（猎取者／猎物目标）。不保证捕获。针对尚未找到的种类可用概念项。							—
mobo	R	-	动作与变化	推（施力者／被推物）。不保证位移。方向可加keba。							Aché mobo
kusu	R	-	动作与变化	洗（洗涤者／被洗物）。不保证干净。结果可加safu。							Wayampi -kusu
futa	R	-	动作与变化	擦（拭擦者／表面或物体）。不保证除尽污迹。被除去物不占第二项。							斯瓦希里语 -futa
tihi	R	-	动作与变化	拉（施力者／被拉物）。不保证位移。不预设工具。							—
folo	R	-	动作与变化	保管（保管者／所管物）。承担保管。不推出所有。							同根 · ludanfolo 信赖，filanfolo 保存
liti	R	-	动作与变化	倾倒（倾倒者／所倒物质）。物质被倒出，不要求装满容器。目标另用lomo。							Serbo-Croatian liti
muhi	R	-	动作与变化	失去（丧失者／原有对象）。原有关系终止。不要求知道去向。							—
bita	R	-	动作与变化	打击（击打者／被打对象）。发生主动击打，不保证损伤。区分击中与殴打过程。							英语 biːt（iː→i，补 a）
lulu	N	-	动作与变化	摇动（摇动物）。往复运动。使摇用使动。							汤加语 lulu
sele	R	-	动作与变化	绑（捆绑者／被绑物）。形成束缚或连接。绳具另加fubu。							Seychelles Creole sele
kuli	N	-	动作与变化	流（流动物）。发生流动。不保证流到终点。							巴斯克语 'kuri（r→l）
fifu	R	-	动作与变化	救援（救援者／救援对象）。不保证脱险。职业和一次施救分开。							—
kego	R	-	动作与变化	混合（混合者／材料总体）。开始混合，不要求均匀。混合物用medo。							Chechen kēgo
mehu	N	-	动作与变化	燃烧（燃烧物）。燃烧发生。不保证烧尽。							—
domu	R	-	动作与变化	伤害（致害者／受害者）。受到损害。范围广于器物损坏。							—
fema	R	-	动作与变化	保护（保护者／保护对象）。有防护，不保证免受损害。泛防护。							同根 · femanhife 照料，femansefu 保险
mawa	R	-	动作与变化	挂（悬挂者／悬挂物）。使物处于悬挂状态。挂靠位置另述。							—
liko	R	-	动作与变化	打破（破坏者／被破物）。结构破裂。不限完全毁坏。							—
lasa	R	-	动作与变化	获得（获得者／所得物）。获得成立，来源开放。包括非交接途径。							Khwarshi lasa
kuya	R	-	动作与变化	抓住（捕捉者／所抓对象）。取得控制。不保证长期保有。							—
lipu	R	-	动作与变化	偷取（偷取者／被偷物）。未经许可取走。原持有人另述。							—
suba	R	-	动作与变化	攻击（攻击者／攻击目标）。不保证击中。区别造成伤害。							—
fiwe	R	-	动作与变化	获胜（获胜者／比赛）。胜出成立。对手不占第二项。							—
lofe	R	-	动作与变化	穿着（穿着者／衣物）。处于穿戴关系。进入该状态另述。							—
pohe	R	-	动作与变化	创建（创建者／被创立事物）。要求开始存在。区别制作过程，可创立组织。							同根 · wenpohe 生成，hubanpohe 注册
bafi	N	-	动作与变化	转动（旋转物）。发生旋转。不要求滚动位移。							—
tega	R	-	动作与变化	缝制（缝制者／所缝物）。对衣物或部件加工，不保证制成。							Ingush tega
meya	R	-	动作与变化	举起（举起者／被举物）。被举物上移，含支承动作。区别任意使上升。							—
tamo	R	-	动作与变化	按压（施力者／被按物）。不保证形变。区别推移。							—
hasu	R	-	动作与变化	遮盖（覆盖者／被覆盖物）。形成遮盖。不保证全部遮住。							Kannada haːsu（aː→a）
kihi	e>e>e>p	-	动作与变化	连接（连接者／端点甲／端点乙）。已形成连接。两端点平行，方向另述。							同根 · katankihi 辅音，kihinbola 网球
sape	R	-	动作与变化	阻止（阻止者／拟发生事项）。指定事项未发生。用事项描述或kahe内容，不提取未发生实例。							同根 · hubansape 屏蔽，doyensape 堵车
deto	R	-	动作与变化	摩擦（摩擦者／被摩擦物）。不保证表面改变。接触媒介另加。							—
sopi	R	-	动作与变化	扭转（操作者／被扭物）。施加扭转，不保证断裂。不限旋转角度。							—
semu	R	-	动作与变化	点数（计数者／待点对象总体）。进行清点。不直接返回基数。							—
sama	e>e>e>p	-	动作与变化	比较（比较者／对象甲／对象乙）。进行对照。不推出任何大小次序。							联想 · 英语 same，比较是否相同
muso	R	-	动作与变化	操控（操作者／受控物）。有操作行为，不保证预期结果。区别单纯使用。							—
hama	R	-	动作与变化	损坏（致损者／物件）。完整性或功能受损。未必破裂。							英语 harm（ɑː→a，补 a）
lebe	R	-	动作与变化	表示、意指（表达式或符号／所表达的意义）。不承诺所述为真。代表他人用 dele。							—
fiha	e>e>e>p	-	动作与变化	解释（解释者／说明内容／受众）。说明成立。不保证听懂，命题转述另用somo。							同根 · fihanya 例子，heyanfiha 证明
paga	e>e>e>p	-	动作与变化	支付（付款人／支付款项／收款人）。付款成立，不保证全额结清。价格另述。							Yavitero paga · 联想 英语 pay
fidu	R	-	动作与变化	决定（决策者／事项）。达成决定。不保证执行。							—
foba	R	-	动作与变化	带领（带领者／被带领者）。不保证到达。目标地点另加。							—
sata	R	-	动作与变化	居住（居住者／居住地）。有生活居所，不要求当下在场。区别一次停留。							罗马尼亚语 sta（插 a） · 同根 · satanyo 公寓
sige	R	-	动作与变化	跟随（跟随者／跟随对象）。不保证追上。路线另述。							Otomi sige
fahi	R	-	动作与变化	分开（分离者／待分整体或群体）。至少部分分离。产出各部分另述。							汤加语 fahi
bopo	N	-	动作与变化	上升（上升物）。高度增加。不要求有举起者。							联想 · 英语 pop up，向上弹起
pati	N	-	动作与变化	下降（下降物）。高度减小。不限自由落体。							Colorado paʰ'ti-
fumu	N	-	动作与变化	爆炸（爆炸物）。爆炸发生。不保证目标受损。							—
suki	R	-	动作与变化	拾取（拾取者／被拾物）。从原位置拿起。不等于取得所有权。							—
hufi	R	-	动作与变化	拥抱（拥抱者／被抱者）。不保证对方回抱。不自动互换。							Otomi hu̲fi
lahe	R	-	动作与变化	拒收（拒收者／被提供物）。拒绝这次接收。不推出以后不取得。							—
gela	R	-	动作与变化	吞下（吞咽者／吞入物）。吞入成立。不限食物。							孟加拉语 ɡela
lehu	R	-	动作与变化	挤压（施力者／被挤物）。不保证挤出东西。产出物另述。							—
tudu	N	-	动作与变化	赶忙（行动者）。有急迫性，不保证速度快。区别mabi。							Páez tudu-
fusi	R	-	动作与变化	逃离（逃离者／来源地点）。离开来源，不保证最终安全。与haye相比含逃避动机。							Saramaccan fusí
hole	R	-	动作与变化	追逐（追逐者／追逐目标）。不保证追上。区别跟随。							Yuwana hole
mame	R	-	动作与变化	保卫（防守者／防守对象）。针对威胁采取防御，不保证守住。							—
mofa	R	-	动作与变化	模仿（模仿者／原型）。不保证逼真。复制成品另用hafo。							汉语 模仿（略尾 ŋ）
kipo	N>N	-	动作与变化	仿制（原型类别／物件）。按该类仿造或模拟，不要求有特定原件，也不排除属于该类。							联想 · 英语 copy
toki	N	-	动作与变化	潜入水中（潜入者）。进入水下。不要求长期停留。							—
seso	R	-	动作与变化	编织（编织者／织物）。尚未成形的织物可在进行体内量化，纱线另用 misu。							—
dali	R	-	动作与变化	烘烤（烘烤者／受热食材）。实施烘烤，不保证熟透。区别一般烹调。							Takia -dali
tohe	N	-	动作与变化	融化（融化物）。发生固液变化。不要求全部融完。							—
fuwi	N	-	动作与变化	沸腾（沸腾物）。处于沸腾过程。不要求烧干。							—
sede	e>e>e>p	-	动作与变化	借出（出借者／出借物／借入者）。限成功交接并预期返还。许可借用不一定已交付。							Seychelles Creole sede
moha	R	-	动作与变化	挣得（获得者／所得报酬）。已取得报酬资格。不保证到账。							—
muhu	e>e>e>p	-	动作与变化	欠（债务人／所欠物或金额／债权人）。未清偿义务。不推出已支付。							—
miwo	e>e>e>p	-	动作与变化	交换（交换者／对方／交出物）。本次交换已成立，第三项从第一人视角给出。换入物要能独立表达。							—
sasu	R	-	动作与变化	雇用（雇用者／受雇者）。雇佣关系建立。不保证已支付工资。							同根 · sasunye 雇主
liha	R	-	动作与变化	警告（警告者／受警告者）。不保证听从。风险内容另述。							—
fati	R	-	动作与变化	做（行动者／所作用的对象）。实施某种行为，不指定方法或结果。							联想 · 英语 fact 中的 fa 与 t，做过的事
fatinleso	N	-	动作与变化	差错，不合当前目标或规范的做法或结果，不暗示恶意。							fati做＋leso坏
pedonfati	R	-	动作与变化	准备（准备者／所准备的对象），为随后使用而采取行动，不要求已就绪。							pedo打算＋fati做
duwangohu	N	-	动作与变化	事态，实际发生或成立的事情，包括非人为事件。							duwa变化＋gohu状态
lakingohu	N>e>p	-	动作与变化	变得（性质／经历者），从不具备该性质转为具备，区别取得物品。							laki取得身份＋gohu状态
duwansehe	R	-	动作与变化	发生在…身上（事态／涉及者），不预设受损或有意。							duwa变化＋sehe主题
~~~

### B.42　语言知识与文化（57）

~~~text
pofu	e>e>e>p	-	语言知识与文化	展示（展示者／展示物／受众）。使对象可供观察。不保证看见。							同根 · hubanpofu 发布
pofa	e>e>e>p	-	语言知识与文化	发送（发送者／发送物／预定接收者）。发出成立，不保证送达。不自动推出pawa。							同根 · pofanye 配送员，mekinpofa 发消息
duhe	N	-	语言知识与文化	信件							同根 · hubanduhe 电子邮件，duhenfudo 邮箱地址
sema	N	-	语言知识与文化	说话（说者）。不指定内容。原话用lume，转述用sewi。							斯瓦希里语 -sema · 联想 汉语「说嘛」
miso	N	-	语言知识与文化	绘画（画者）。画什么用 hiso 或给原实例加主题 sehe，实际画作用 medo。							—
hiso	R	-	语言知识与文化	画出题材（画者／所画内容）。量化目标在画面内解释，给定对象可用作具体原型。与 miso 共享绘画实例，不保证已完稿。	logic	relate(@miso($1),@sehe,$2)	hefa				同尾音节 · miso 绘画
tuha	N	-	语言知识与文化	图像							汉语 图画（tʰ→t，x→h，ua→a） · 同根 · tuhanyo 电影院
guku	N	-	语言知识与文化	雕像，按独立造像计，区别表现对象							—
fisu	N	-	语言知识与文化	故事							—
fobi	e>p>p	-	语言知识与文化	故事中成立（叙事／内容）。内容在该叙事中成立，不断言它在现实中成立或不成立。							联想 · 英语 fable
kisi	N	-	语言知识与文化	祈祷（祈祷者）。不保证应验。对象和愿望另述。							—
suso	N	-	语言知识与文化	游戏，游戏活动，游戏规则体系另辨							同根 · lagansuso 体育运动，susonfiwe 比赛
lupe	N	-	语言知识与文化	新闻							—
mosu	N	-	语言知识与文化	跳舞（舞者）。不要求表演。舞蹈作品须另取概念。							—
siko	N	-	语言知识与文化	说谎（说者）。说者有误导意图，不保证对方相信。无意说错另述。							Rotuman siko
peyo	N	-	语言知识与文化	音乐							同根 · peyonye 音乐家，peyonmesa 钢琴
fifa	N	-	语言知识与文化	科学							—
hufa	R	-	语言知识与文化	研究（研究者／课题对象）。系统调查，不保证得出结论							—
pume	N	-	语言知识与文化	理论							—
mapu	R	-	语言知识与文化	计算（计算者／题项）。执行计算。不保证正确，数值函数另用数学模组。							同根 · mapunwe 电脑
pawa	R	-	语言知识与文化	接收（接收者／所收物）。要求来自一次传递。区别计划接收角色koka。							同根 · pawanmowi 收据，paganpawa 退款
dewa	N	-	语言知识与文化	神祇，按相关信仰体系中的个体计，词典不作存在断言							印尼语 déwa · 同根 · hulundewa 仙子
loho	N	-	语言知识与文化	系统							同根 · hekonloho 软件，hubanloho 平台
sita	N	-	语言知识与文化	诗							—
mibi	N	-	语言知识与文化	旋律							—
dobo	N	-	语言知识与文化	鼓							Selice Romani dobo
diyo	N	-	语言知识与文化	长笛							联想 · 「笛」声「悠」扬，di 加 yo
sowe	N	-	语言知识与文化	小提琴							—
fuso	N	-	语言知识与文化	吉他							—
habu	N	-	语言知识与文化	笑话							—
degu	N	-	语言知识与文化	闲谈（说者）。不要求就题达成共识。不限定消息可信度。							同根 · degunwe 聊天机器人，hubandegu 网聊
ladu	N	-	语言知识与文化	观点							同根 · mekinladu 评论
duta	N	-	语言知识与文化	警示标识							—
sabu	e>e>e>p	-	语言知识与文化	指控（指控者／被指控者／所指行为）。不承诺指控为真。命题内容作对象时用kahe。							—
moye	e>e>e>p	-	语言知识与文化	说服（说服者／对方／行动内容）。对方已同意，不保证执行。劝说未成功不可直接用。							—
dase	R	-	语言知识与文化	惩罚（惩罚者／受罚者）。已实施惩罚。不预设有罪。							—
soga	R	-	语言知识与文化	欺骗（欺骗者／欺骗对象）。采取误导行为，不自动推出信以为真。可不用语言。							—
miyu	R	-	语言知识与文化	忽视（主体／事项）。未给予应有注意。不等于未感知。							—
mihe	R	-	语言知识与文化	抱怨（抱怨者／所怨事项）。不要求对方处理。听者另述。							—
towa	e>e>e>p	-	语言知识与文化	争论（争论者／对方／议题）。不保证达成共识。限定同一争论时参与者可互换视角。							—
samonfifa	N	-	语言知识与文化	数学，研究数、结构、空间等的学科。							samo数＋fifa科学
sahanmuwe	N	-	语言知识与文化	历史，过去发生的事及相关记述。							saha旧＋muwe记录
peyonmesa	N	-	语言知识与文化	钢琴，通过键盘击弦发声的乐器，含模拟这一乐器的电钢琴。							peyo音乐＋mesa桌子
peyonye	N	-	语言知识与文化	音乐家，从事音乐创作或演奏的人。							peyo音乐＋ye人
peyonfufi	N	-	语言知识与文化	音乐会，供听众欣赏现场音乐的活动。							peyo音乐＋fufi相遇
sitanye	N	-	语言知识与文化	诗人，创作诗歌的人。							sita诗＋ye人
tuhanyo	N	-	语言知识与文化	电影院，向观众放映影片的场所。							tuha图像＋yo房间
kobuntuha	R	-	语言知识与文化	想象（想象者／想象内容），目标可不实际存在。			hefa				kobu思考＋tuha图像
toyanmoho	N	-	语言知识与文化	魔法，叙事中超出通常自然规律的力量或技艺。							toya主意＋moho力量
toyanye	N	-	语言知识与文化	魔法师，故事中施行魔法的人物。							toya主意＋ye人
hulundewa	N	-	语言知识与文化	仙子，故事中常与自然有关的精灵。							hulu叶＋dewa神祇
lesondewa	N	-	语言知识与文化	恶魔，宗教或故事中的邪恶超自然存在。							leso坏＋dewa神祇
kakinbola	N	-	语言知识与文化	足球，以脚踢球为主的团队运动。							kaki脚＋bola球
kihinbola	N	-	语言知识与文化	网球，隔网用球拍击球的运动。							kihi连接＋bola球
lidanbola	N	-	语言知识与文化	板球，持球板击球、在两端跑动得分的团队运动。							lida木材＋bola球
lagansuso	N	-	语言知识与文化	体育运动，以锻炼、竞技或娱乐为目的的身体活动。							laga身体＋suso游戏
susonfiwe	N	-	语言知识与文化	比赛，按约定规则争夺胜负的活动。							suso游戏＋fiwe获胜
~~~

### B.43　物质（29）

~~~text
lida	N	-	物质	木材，木质材料，不要求已加工							Khwarshi (Khwarshi dialect) lida
pasi	N	-	物质	材料类别，按材料种类计，区别一份原料							—
mafe	N	-	物质	金属，金属材料，区别一般材料类别pasi							联想 · 金属的一个例子是铁，铁的符号 Fe
mute	N	-	物质	金							Dargwa (Kubachi dialect) mute
besi	N	-	物质	铁							印尼语 besi
seke	N	-	物质	钢材							—
deya	N	-	物质	气体							同根 · hasandeya 氧气，molandeya 蒸气
gowo	N	-	物质	固态物							—
mola	N	-	物质	液态物质							同根 · molanmafe 锡，molandeya 蒸气
fato	N	-	物质	脂肪							英语 fat（æ→a，补尾 o） · 同根 · lolanfato 食用油
hoha	N	-	物质	毛发							Bagvalal hoha
disi	N	-	物质	管，管状物，区别管中物							同根 · buyandisi 血管
mepe	N	-	物质	醇类							同根 · dehinmepe 果酒，hatunmepe 谷物酒
feki	N	-	物质	煤炭							—
hawo	N	-	物质	原子，按粒子计，区别元素种类							—
lusa	N	-	物质	化学物质，按物质种类或样本分别计							同根 · lusanhusa 酸，domunlusa 毒物
suhi	N	-	物质	黏土							—
hasandeya	N	-	物质	氧气，通常供呼吸的分子氧，并非空气的全部。							hasa呼吸＋deya气体
hatinpasi	N	-	物质	橡胶，具橡胶弹性的天然或合成材料。							hati易弯＋pasi材料类别
luyansiha	N	-	物质	金刚石，宝石级的称钻石，不泛指一切硬石。							luya硬＋siha石头
pamenmafe	N	-	物质	铜，金属元素 Cu。							pame红＋mafe金属
sogonmafe	N	-	物质	银，金属元素 Ag。							sogo白＋mafe金属
gelonmafe	N	-	物质	黄铜，以铜和锌为主的合金。							gelo黄＋mafe金属
molanmafe	N	-	物质	锡，金属元素 Sn。							mola液态物质＋mafe金属
molandeya	N	-	物质	蒸气，物质在特定条件下的气态，如水蒸气。							mola液态物质＋deya气体
lusanhusa	N	-	物质	酸，具有酸的化学性质的物质，不要求能入口或有可觉察的酸味。							lusa化学物质＋husa酸
domunlusa	N	-	物质	毒物，能在有关剂量和接触条件下使生物中毒的物质。							domu伤害＋lusa化学物质
sulenduli	N	-	物质	烟，燃烧等过程产生的悬浮颗粒混合物。							sule空气＋duli灰尘
mayenbama	N	-	物质	能量，物理量，不限于推动某次运动的动力来源。							maye动力＋bama量值为
~~~

### B.44　交通与运输（12）

~~~text
sodu	N	-	交通与运输	载具，专为运送人货制成，运行时与载荷同行							交通组，首元音 o
doye	N	-	交通与运输	车，陆上车辆，不限汽车							交通组，首元音 o
tukendoye	N	-	交通与运输	汽车，道路用自驱机动车，区别一般车							tuke发动机＋doye车
lowe	N	-	交通与运输	火车，按列车整体计，区别车厢							同根 · gidenlowe 地铁
bote	N	-	交通与运输	船，供水面航行的船类实体，不要求发动机							西班牙语 bote · 交通组，首元音 o · 联想 英语 boat
fulansodu	N	-	交通与运输	航空器，设计用于空中运载的飞行器							fula飞行＋sodu载具
fulansodunwa	N	-	交通与运输	机场，供航空器起降并配有相应设施的场所							fulansodu航空器＋wa地方
didu	N	-	交通与运输	轮子，能绕轴转动的轮形部件							Karata didu
kedu	R	-	交通与运输	驾驶（驾驶者／载具）。实施驾驶，不保证抵达。职业用gupa。							—
sihu	R	-	交通与运输	骑乘（骑乘者／所骑对象）。不要求驾驶。不限动物。							—
guha	N	-	交通与运输	轨道，导引载具沿线行进的设施							—
tuke	N	-	交通与运输	发动机，把能量转为机械动力的装置							同根 · tukendoye 汽车
~~~

### B.45　照护（2）

~~~text
leku	N	-	照护	药物，以预防或治疗为用途的物质或制剂，不保证奏效							Old Church Slavonic lěkŭ
femanhife	R	-	照护	照料（照料者／被照料者），承担对方生活或健康所需的照顾。							fema保护＋hife帮助
~~~

### B.46　用途、材料与职业（4）

~~~text
giyo	N>e>p	-	用途、材料与职业	指定用途（活动性质／器具或设施）。具有设计或指定用途。不保证实际使用。							对照 · giyo 看器具做什么，suta 看容器装什么
suta	N>e>p	-	用途、材料与职业	指定容纳（内容物性质／容器）。有指定容纳用途。不保证现在装有。							对照 · suta 看容器装什么，giyo 看器具做什么
mahi	N>e>p	-	用途、材料与职业	主要材质（材料性质／制成品）。主要由该类材料构成。不指定来源地。							联想 · 英语 material 的 ma，先放材料，再说制品
gupa	N>e>p	-	用途、材料与职业	以某活动为业（活动性质／从业者）。具有职业职责。不保证此刻在做。							—
~~~

### B.47　社会（39）

~~~text
memo	N	-	社会	社会规则							同根 · katanmemo 语法，bifonmemo 证据
fali	N	-	社会	法律							汉语 法律（y→i） · 同根 · falinye 警察
lusu	N	-	社会	国家，政治共同体，区别国土或政府							同根 · fofunlusu 共和国，lusunfewe 首都
figo	N	-	社会	政府，行使治理职能的机构整体							同根 · figonpihu 议会
gehi	N	-	社会	经营（经营者）。不保证盈利。公司是组织，经营是活动。							—
labo	N	-	社会	疾病类别，按病种计，区别病例和患病者							—
mase	N	-	社会	句子，语言单位，区别命题内容							—
losi	N	-	社会	一节课							—
siwa	N	-	社会	厕所，便溺设施或专用处所，不要求独立房间							—
miku	N	-	社会	谨慎（行动者）。有审慎倾向。不保证安全。							—
sofa	N	-	社会	礼物，按赠送物计，区别赠送事件							—
kosa	N	-	社会	罪行							Iraqw kosa
lolo	N	-	社会	薪酬							—
keyo	N	-	社会	税款							—
dike	N	-	社会	传统							—
giya	N	-	社会	意外事故							—
teli	N	-	社会	人群，在一处聚集的人构成的群体，不要求组织身份							Bezhta teli
mofi	N	-	社会	战役，战争中的一次作战行动							—
poyu	N	-	社会	宗教							同根 · poyunwa 宗教场所，poyunye 神职人员
sedo	N	-	社会	社会，具有持续社会联系的人群整体							—
falinye	N	-	社会	警察，依法履行公共治安职务的人，不泛指法律职业。							fali法律＋ye人
falinpihu	N	-	社会	警方，承担公共治安职能的机构。							fali法律＋pihu团体
falinsudi	N	-	社会	司法程序，依法审理案件的程序。							fali法律＋sudi法庭
lelinluwa	N	-	社会	邻居，住处相近的人。							leli家＋luwa近
fetunbala	N	-	社会	学童，接受学校教育的儿童。							fetu学校＋bala儿童
mamonye	N	-	社会	雇员，受雇为雇主工作的人。							mamo工作＋ye人
sasunye	N	-	社会	雇主，雇用他人工作的一方。							sasu雇用＋ye人
bimunhifenye	N	-	社会	护理人员，以照料病人为职责的人，包括护士。							bimu生病＋hife帮助＋ye人
pilonyo	N	-	社会	诊室，医护人员为病人看诊的房间。							pilo治疗＋yo房间
fetunyo	N	-	社会	教室，进行课堂教学的房间。							fetu学校＋yo房间
bukunwa	N	-	社会	图书馆，组织藏书并提供阅览或借阅服务的机构或场所。							buku书＋wa地方
sodunye	N	-	社会	乘客，乘交通工具出行的人，不含当班驾驶者。							sodu载具＋ye人
fulanye	N	-	社会	飞行员，驾驶航空器的人。							fula飞行＋ye人
halankihi	N	-	社会	路口，两条或更多道路相交或相接的地点。							hala道路＋kihi连接
halanposa	N	-	社会	交通信号灯，用灯光指示通行或停止的设施。							hala道路＋posa光
sodunwa	N	-	社会	停车场，为停放车辆划定的场地。							sodu载具＋wa地方
satanyo	N	-	社会	公寓，建筑内可独立居住的一套住房。							sata居住＋yo房间
mupanwa	N	-	社会	营地，为暂时驻留或露营使用的场地。							mupa帐篷＋wa地方
haminpihu	N	-	社会	队列，为依次通行或接受服务排成的行列。							hami站立＋pihu团体
~~~

### B.48　制度（27）

~~~text
dafa	N	-	制度	大学，高等教育机构							联想 · 上「大」学，学「法」律
foha	N	-	制度	银行，金融机构，区别营业网点							—
fipa	N	-	制度	公司，按制度组织经营的企业实体							—
koso	N	-	制度	监狱，执行监禁的机构，区别单间牢房							卡努里语 kósò
fofu	N	-	制度	选举							—
bopi	N	-	制度	总统，任总统职务的人，区别职务本身							—
femo	N	-	制度	部长，任部长职务的人，区别所辖部门							—
fume	N	-	制度	皇帝，居皇帝之位的人							同根 · fumenlema 国王，fumenmiya 女王
pete	N	-	制度	公平正义，评价原则，计数须给出具体准则							—
goye	N	-	制度	奖章，按授予的实物计，区别荣誉本身							—
lamu	N	-	制度	奖赏							—
ludi	N	-	制度	盗窃行为							—
liye	N	-	制度	欺诈行为							—
hapo	N	-	制度	战争，按持续的冲突整体计，区别单场战役							—
sefu	N	-	制度	条约							同根 · kalansefu 合同，femansefu 保险
fofunlusu	N	-	制度	共和国，国家元首职位不按君主世袭方式产生的政体。							fofu选举＋lusu国家
figonpihu	N	-	制度	议会，依法行使立法或审议职能的机构。							figo政府＋pihu团体
fumenlema	N	-	制度	国王，男性君主。							fume皇帝＋lema男性
fumenmiya	N	-	制度	女王，女性君主。							fume皇帝＋miya女性
fumenbuwo	N	-	制度	王宫，君主办公或居住的宫殿。							fume皇帝＋buwo房屋
sudinye	N	-	制度	法官，依法审理、裁判案件的人。							sudi法庭＋ye人
falinhifenye	N	-	制度	律师，依法为当事人提供法律服务的人。							fali法律＋hife帮助＋ye人
poyunwa	N	-	制度	宗教场所，用于集体礼拜、祈祷或举行宗教仪式的地点。							poyu宗教＋wa地方
poyunye	N	-	制度	神职人员，担任宗教职务的人。							poyu宗教＋ye人
lusunfewe	N	-	制度	首都，国家法定或实际的中央政府所在地。							lusu国家＋fewe城市
satansite	N	-	制度	村庄，通常规模较小的乡村聚落。							sata居住＋site城镇
kosonye	N	-	制度	囚犯，被关押在监狱中的人。							koso监狱＋ye人
~~~

### B.49　日用物品（26）

~~~text
kadi	N	-	日用物品	铃，能发出铃声的器物，区别声音							同根 · mekinkadi 通知
lilu	N	-	日用物品	灯，照明器具，区别光 posa							—
saya	N	-	日用物品	裙子，裙类衣物							Negerhollands saya
soti	N	-	日用物品	衬衫，衬衫类上衣							罗图马语 soti
gute	N	-	日用物品	外套，穿于其他衣物外的衣服							—
tefe	N	-	日用物品	盘子，较浅而宽的盛放器皿							—
lota	N	-	日用物品	毯子，覆盖或保暖用的织物制品							—
migo	N	-	日用物品	砖，按成形砌块计							—
kola	N	-	日用物品	围栏，分隔或围护区域的栏状设施							瓜拉尼语 kora（r→l）
tula	N	-	日用物品	面具，遮盖或装饰面部的制品							同根 · bukantula 口罩
dubi	N	-	日用物品	金属丝，按连续一段计，材质限金属							—
dotu	N	-	日用物品	衣扣，扣合衣物的部件							—
boho	N	-	日用物品	头盔，保护头部的装备							Otomi boho
hame	N	-	日用物品	硬币，按枚计，无论面值							—
dilo	N	-	日用物品	旗							—
teso	N	-	日用物品	日历							—
mupa	N	-	日用物品	帐篷，可架设和拆收的遮蔽设施							同根 · mupanwa 营地
somanmowi	N	-	日用物品	书页，书本中单独一面的版面。							soma阅读＋mowi纸
bukantula	N	-	日用物品	口罩，覆盖口鼻用于防护或卫生的用品。							buka嘴＋tula面具
lagangesu	N	-	日用物品	体温，身体的温度。							laga身体＋gesu温度
sesingafi	N	-	日用物品	冰箱，利用低温保存食品等物的设备。							sesi新鲜＋gafi箱子
kusunwe	N	-	日用物品	洗衣机，用于清洗衣物的机器。							kusu洗＋we机器
lomunya	N	-	日用物品	手表，戴在手腕上的计时器。							lomu钟＋ya工具
lokanya	N	-	日用物品	钥匙，专门用于开锁的物件。							loka锁具＋ya工具
lalanposa	N	-	日用物品	闪电，雷暴放电产生的光。							lala天空＋posa光
lalantope	N	-	日用物品	雷声，雷暴放电引起的声响。							lala天空＋tope声音
~~~

### B.50　工艺与技术（38）

~~~text
kube	N	-	工艺与技术	电池，以一个供电单元计，电池组另定边界							同根 · kubenfalo 充电
fowi	N	-	工艺与技术	螺钉，带外螺纹的紧固件							—
bipu	N	-	工艺与技术	刃，刀具等的切削边缘，不指整把刀							—
fihi	N	-	工艺与技术	船帆，利用风力推进船的部件							—
gulu	N	-	工艺与技术	铰链，允许绕轴转动的连接件							—
goli	N	-	工艺与技术	泵，输送流体的机械装置							—
liso	N	-	工艺与技术	缆线，按独立连接或承力缆段计							同根 · tisenliso 电源线
lawe	R	-	工艺与技术	印刷（印刷者／原稿或内容）。进行印制，不保证印完。印张用medo。							—
hafo	R	-	工艺与技术	复制（复制者／原件）。要求得到副本。副本用medo。							同根 · filanhafo 备份
sote	R	-	工艺与技术	扫描（扫描者／扫描源）。执行扫描，不保证生成文件。扫描件用medo。							—
muwe	R	-	工艺与技术	记录（记录者／所记内容）。留下记录，不保证内容属实。保存的记录物用medo。							同根 · muwenpihu 清单，muwensoma 核查
sisa	e>e>e>p	-	工艺与技术	注入（注入者／注入物／目标体）。有内容进入目标体。不保证全部注完。							—
kome	R	-	工艺与技术	打磨（打磨者／工件）。表面加工，不保证光滑。砂石用fubu。							—
tewe	R	-	工艺与技术	雕刻（雕刻者／被刻基材）。对基材加工，不保证成品。雕像用medo。							—
sibi	R	-	工艺与技术	磨碎（研磨者／原料）。发生碎化，不限定粒度。粉末用medo。							—
sudu	R	-	工艺与技术	钻孔（钻孔者／基材）。钻进加工，不要求贯穿。孔用medo。							—
faga	R	-	工艺与技术	设计（设计者／设计目标）。量化目标在设计方案内解释，不要求实物已经或终将制成。			hefa				—
fodo	N	-	工艺与技术	实验							—
labanwe	N	-	工艺与技术	收音机，接收无线电广播并还原声音的设备。							laba波浪＋we机器
labantope	N	-	工艺与技术	无线电广播，以无线电向公众传送的音频节目或活动。							laba波浪＋tope声音
posantuha	N	-	工艺与技术	照片，以光学成像记录的静态画面，包括数码照片。							posa光＋tuha图像
tuhanya	N	-	工艺与技术	相机，拍摄静态或活动影像的器具。							tuha图像＋ya工具
tuhanfati	R	-	工艺与技术	拍摄（拍摄者／实际取景对象），成像结果用 medo。							tuha图像＋fati做
posanwe	N	-	工艺与技术	电视机，接收和播放电视节目的设备。							posa光＋we机器
lusanloyo	N	-	工艺与技术	塑料，可塑成形的聚合物材料。							lusa化学物质＋loyo物件
tisenya	N	-	工艺与技术	充电器，向电池或设备供给充电电力的器具。							tise电＋ya工具
kubenfalo	R	-	工艺与技术	充电（操作者／设备或电池），向其补充电能，不保证充满。							kube电池＋falo填满
tisenmaye	N	-	工艺与技术	电能，可由电源供给的能量。							tise电＋maye动力
tisenlaba	N	-	工艺与技术	电磁波，含无线电波等，区别水波。							tise电＋laba波浪
dikinya	N	-	工艺与技术	铲子，挖掘或铲移材料的工具。							diki挖＋ya工具
kotinya	N	-	工艺与技术	剪刀，以相对运动的两刃剪切的工具。							koti切＋ya工具
bitanya	N	-	工艺与技术	锤子，用于锤击的工具。							bita打击＋ya工具
satunya	N	-	工艺与技术	梯子，供人攀爬的带横档工具。							satu攀爬＋ya工具
meyunya	N	-	工艺与技术	尺，测量长度或画直线的工具。							meyu长＋ya工具
tilanmatanya	N	-	工艺与技术	显微镜，观察微小物体的光学或其他仪器。							tila小＋mata眼睛＋ya工具
molanbama	R	-	工艺与技术	容积为（容器或空间／体积量），以约定的体积单位表示。							mola液态物质＋bama量值为
molanbamanloyo	N	-	工艺与技术	升，容积单位，一升等于一立方分米。以单位对象计，非数词算子。							mola液态物质＋bama量值为＋loyo物件
dowenhala	N	-	工艺与技术	英里，国际英里这一长度单位，数值可另折合为米。							dowe远＋hala道路
~~~

### B.51　饮食与起居（35）

~~~text
sisi	N	-	饮食与起居	黄油							—
muka	N	-	饮食与起居	面粉							下索布语 muka
lomi	N	-	饮食与起居	调味汁							—
kisu	N	-	饮食与起居	奶酪							Tarifiyt Berber kisu
leya	N	-	饮食与起居	柠檬							—
sugo	N	-	饮食与起居	柑橘							—
kigi	N	-	饮食与起居	醋							—
sohu	N	-	饮食与起居	樱桃							—
lipo	N	-	饮食与起居	菠萝							—
haho	N	-	饮食与起居	蘑菇，以可辨的菌类子实体计，不归入植物							—
tako	N	-	饮食与起居	烟草							Colorado tako
fewo	N	-	饮食与起居	糖果，成件甜食，区别糖料 suka							—
fiho	N	-	饮食与起居	炊锅，烹调时盛放并加热食材的器具							—
gewe	N	-	饮食与起居	抽屉，可抽拉的储物部件，区别整柜							—
gepi	N	-	饮食与起居	窗帘，遮蔽窗户的帘状物							—
hasi	N	-	饮食与起居	地毯，铺在地面的毯状制品							—
tedi	N	-	饮食与起居	长凳，长条座具，不规定就座人数							—
lahu	N	-	饮食与起居	镜子，以反射成像的器物							—
guho	N	-	饮食与起居	梳子，以齿整理毛发的器具							—
foku	N	-	饮食与起居	餐叉，以叉齿取食的器具							日语 フォーク · 英语 fork（o̞ː→o，ɯ→u）
paginbahu	N	-	饮食与起居	早餐，起床后通常在早上吃的一餐。							pagi早晨＋bahu餐
fulonbahu	N	-	饮食与起居	午餐，中午前后的一餐。							fulo正午＋bahu餐
mesinbahu	N	-	饮食与起居	晚餐，傍晚或晚上吃的一餐。							mesi傍晚＋bahu餐
lolanbime	N	-	饮食与起居	蔬菜，作为菜食使用的植物或其部分。							lola烹调＋bime植物
saminloti	N	-	饮食与起居	蛋糕，以面糊等烘制的糕点。							sami甜＋loti面包
dehinmepe	N	-	饮食与起居	果酒，水果发酵制成的含酒精饮料。							dehi水果＋mepe醇类
hatunmepe	N	-	饮食与起居	谷物酒，以谷物酿成的含酒精饮料。							hatu谷粒＋mepe醇类
lolengamo	N	-	饮食与起居	冰淇淋，冷冻搅制的甜食，含非乳制品。							lole冰＋gamo牛奶
gamonfato	N	-	饮食与起居	奶油，从乳中分出的富脂部分。							gamo牛奶＋fato脂肪
lagankusu	N	-	饮食与起居	洗浴，清洗身体的活动。							laga身体＋kusu洗
kakinlopa	N	-	饮食与起居	鞋，保护脚部的外穿物。							kaki脚＋lopa衣服
kakintepa	N	-	饮食与起居	袜子，贴脚穿的针织或织物用品。							kaki脚＋tepa布料
talunlopa	N	-	饮食与起居	裤子，分腿穿着的下装。							talu腿＋lopa衣服
matanya	N	-	饮食与起居	眼镜，佩戴在眼前用于矫正或防护的镜片装置。							mata眼睛＋ya工具
kusunya	N	-	饮食与起居	肥皂，供清洗使用的皂类用品。							kusu洗＋ya工具
~~~

### B.52　信息与计算（26）

~~~text
bifo	N	-	信息与计算	信息，可被传递、解释的内容。按一项信息计，不预设真实。							联想 · 英语 info 的尾音
heko	N	-	信息与计算	代码，按约定编码或表示指令的符号序列，也可指一段源代码。							联想 · 英语 code 的起音
hemo	N	-	信息与计算	模型，用来表示、推断或生成的结构，包括实物模型和计算模型。							联想 · 汉语「模型」的首音节
fila	N	-	信息与计算	文件，作为一个单位保存、传送或读取的数字内容。							联想 · 英语 file
bifonsamo	N	-	信息与计算	数据，用于记录或处理的表示，可为文字、图像等，按一份数据计。							bifo信息＋samo数
bifonpihu	N	-	信息与计算	数据集，按一定范围汇集、组织的数据集合。							bifo信息＋pihu团体
bifongafi	N	-	信息与计算	数据库，按结构存取和查询数据的集合。							bifo信息＋gafi箱子
hekonloho	N	-	信息与计算	软件，供计算系统运行的一套程序及相关资源。							heko代码＋loho系统
hekonya	N	-	信息与计算	应用程序，面向用户任务的软件，简称应用或 App。							heko代码＋ya工具
hekonmemo	N	-	信息与计算	算法，为解决一类问题而规定的可执行步骤。							heko代码＋memo社会规则
hekonfafu	R	-	信息与计算	编程（编写者／所写程序），不保证程序运行正确。							heko代码＋fafu写下
hekonseye	R	-	信息与计算	测试（测试者／被测系统或程序），按预定情形检查表现。							heko代码＋seye尝试
hekonleso	N	-	信息与计算	程序缺陷，可能导致实际行为偏离预期的错误，即 bug。							heko代码＋leso坏
filanyo	N	-	信息与计算	文件夹，组织文件及子目录的逻辑容器。							fila文件＋yo房间
filanteye	N	-	信息与计算	文件格式，数据在文件中的编码和组织约定。							fila文件＋teye类别
filankihi	R	-	信息与计算	附加文件（发送者／附件），使文件随消息附送，不表示已经送达。							fila文件＋kihi连接
filanfolo	R	-	信息与计算	保存（操作者／数字内容），写入可再次取用的存储。							fila文件＋folo保管
filanhafo	R	-	信息与计算	备份（操作者／数据），另存可用于恢复的副本。							fila文件＋hafo复制
filanfahi	R	-	信息与计算	删除（操作者／所删内容），从当前存储或列表移除，不保证无法恢复。							fila文件＋fahi分开
filanfuhu	R	-	信息与计算	更新（操作者／数字内容或软件），使之成为较新的版本。							fila文件＋fuhu新
filantuku	R	-	信息与计算	安装（操作者／软件），使程序可在目标设备上运行。							fila文件＋tuku放置
pimanfafu	R	-	信息与计算	编辑（编辑者／文本），修改已有内容。							pima文本＋fafu写下
hekonguhe	R	-	信息与计算	识别（系统或人／输入对象），判定其类别或身份，可有误。							heko代码＋guhe认识
hekondudo	N	-	信息与计算	二维码，用二维图案编码信息的标识，如 QR 码。							heko代码＋dudo标记物
hekonsoma	R	-	信息与计算	读码（读取者／编码标识），扫描并识读条码或二维码。							heko代码＋soma阅读
fatinmemo	N	-	信息与计算	操作规程，规定如何执行任务的一套步骤。							fati做＋memo社会规则
~~~

### B.53　智能与自动化（15）

~~~text
wenmoga	N	-	智能与自动化	人工智能，机器实现识别、推理、生成或决策等能力的技术，简称 AI。具体系统用 moganwe。							we机器＋moga机灵
moganwe	N	-	智能与自动化	人工智能系统，能执行智能任务的系统或智能体，可仅以软件运行，不要求意识。							moga机灵＋we机器
wenkupi	N	-	智能与自动化	机器学习，利用数据改进模型表现的方法或过程。							we机器＋kupi学习
kupinhemo	N	-	智能与自动化	学习模型，由训练获得行为参数或规则的模型。							kupi学习＋hemo模型
fumanhemo	N	-	智能与自动化	语言模型，对语言序列建模、预测或生成的模型。							fuma语言＋hemo模型
biganfumanhemo	N	-	智能与自动化	大语言模型，规模较大的语言模型，简称 LLM。							biga大＋fuma语言＋hemo模型
hemonhuhi	e>e>e>p	-	智能与自动化	训练模型（训练者／模型／训练数据），不保证达到预期性能。							hemo模型＋huhi教授
hemongula	e>e>e>p	-	智能与自动化	运行模型（操作者／模型／输入），在给定输入上执行推断或生成。							hemo模型＋gula使用
hemonmeki	N	-	智能与自动化	提示词，引导模型工作的输入或指令，可含图像等非文字内容。							hemo模型＋meki消息
hemonmedo	N	-	智能与自动化	模型输出，模型针对输入产生的结果，不预设正确。							hemo模型＋medo产物
wenpohe	R	-	智能与自动化	生成（系统／生成物），已产生所述数字内容，不蕴涵内容所描写的事物存在。							we机器＋pohe创建
wenhife	N	-	智能与自动化	智能助手，协助用户完成任务的软件代理。							we机器＋hife帮助
degunwe	N	-	智能与自动化	聊天机器人，通过对话交互的程序，可基于规则。							degu闲谈＋we机器
laganwe	N	-	智能与自动化	机器人，能在物理环境中执行任务的机器，不要求人形。							laga身体＋we机器
wenfati	N	-	智能与自动化	自动运行（系统），在规定条件下无需逐步人工操作。							we机器＋fati做
~~~

### B.54　设备与网络（28）

~~~text
huba	N	-	设备与网络	网络，由节点和连接组成的通信网络，包括局域网。							联想 · 英语 hub
feyanhuba	N	-	设备与网络	互联网，按共同协议互联的全球计算机网络。							feya世界＋huba网络
hubanwa	N	-	设备与网络	网站，按同一服务或发布主体组织的网页集合。							huba网络＋wa地方
hubanmowi	N	-	设备与网络	网页，可单独查看的网络页面。							huba网络＋mowi纸
hubankihi	N	-	设备与网络	链接，指向资源的可激活引用，不保证目标可达。							huba网络＋kihi连接
hubanfudo	N	-	设备与网络	网址，网络资源的地址，与可点击的链接相区别。							huba网络＋fudo位于
hubanwe	N	-	设备与网络	服务器，为其他设备或程序提供网络服务的系统。							huba网络＋we机器
hubanya	N	-	设备与网络	浏览器，访问和显示网页的应用。							huba网络＋ya工具
hubanloho	N	-	设备与网络	平台，供多个用户或服务提供者交互的网络系统。							huba网络＋loho系统
hubanfolo	N	-	设备与网络	云存储，经网络访问的远程存储服务。							huba网络＋folo保管
hubanlaba	N	-	设备与网络	无线网络，使用无线链路的接入网络，如 Wi-Fi。							huba网络＋laba波浪
hubanhehi	R	-	设备与网络	接入网络（用户或设备／网络），已建立可用连接。							huba网络＋hehi进入
hubanfahi	R	-	设备与网络	断开网络（用户或设备／网络），连接已中断，含意外掉线。							huba网络＋fahi分开
hubanhawa	N	-	设备与网络	在线（用户或设备），当前已连接到相关网络或服务。							huba网络＋hawa开着
hubanheto	N	-	设备与网络	离线（用户或设备），当前未接入相关网络或服务。							huba网络＋heto关着
hubanbopo	R	-	设备与网络	上传（发送方／所传内容），从本地向远端传输。目的地用 lomo。							huba网络＋bopo上升
hubanpati	R	-	设备与网络	下载（接收方／所取内容），从远端向本地传输。来源用 soyu。							huba网络＋pati下降
hubankimi	R	-	设备与网络	搜索（使用者／检索目标），在网络中查找，目标可不存在，不保证命中。			hefa				huba网络＋kimi寻找
hubandiye	R	-	设备与网络	访问网站（访问者／站点或资源），请求已抵达，不保证获得所需内容。							huba网络＋diye访问
polinwe	N	-	设备与网络	手机，可手持使用的移动电话，包括智能手机。							poli手＋we机器
hikinwe	N	-	设备与网络	笔记本电脑，便携、通常带可合盖屏幕的电脑。							hiki携带＋we机器
tuhanwa	N	-	设备与网络	屏幕，供设备显示图像或文字的表面。							tuha图像＋wa地方
fafunya	N	-	设备与网络	键盘，以按键输入字符或指令的装置。							fafu写下＋ya工具
polinya	N	-	设备与网络	鼠标，控制指针的手动输入设备，区别动物 sase。							poli手＋ya工具
miminya	N	-	设备与网络	耳机，贴耳使用的声音输出设备。							mimi耳朵＋ya工具
humunya	N	-	设备与网络	麦克风，将声音转换为信号的装置。							humu嗓音＋ya工具
matanwe	N	-	设备与网络	摄像头，供系统取得影像的摄像组件。							mata眼睛＋we机器
tisenliso	N	-	设备与网络	电源线，给设备供电的线缆。							tise电＋liso缆线
~~~

### B.55　账号与交流（35）

~~~text
hubanpowa	N	-	账号与交流	账号，用户在特定服务中持有的身份记录，区别显示名称。							huba网络＋powa名称
hubanye	N	-	账号与交流	用户，使用某项网络服务的人。							huba网络＋ye人
powanheko	N	-	账号与交流	用户名，标识账号的名称或字符串。							powa名称＋heko代码
lokanheko	N	-	账号与交流	密码，用于验证身份的秘密字符串。							loka锁具＋heko代码
guhenheko	N	-	账号与交流	验证码，用来完成一次验证的代码。							guhe认识＋heko代码
hubanfasa	N	-	账号与交流	头像，用户展示身份的图像。							huba网络＋fasa脸
hubanpohe	R	-	账号与交流	注册（注册者／账号），完成新账号登记。							huba网络＋pohe创建
hubanmumu	R	-	账号与交流	登录（使用者／账号），已建立登录会话，区别仅接入网络。							huba网络＋mumu打开
hubanloke	R	-	账号与交流	退出登录（使用者／账号），结束当前会话，不删除账号。							huba网络＋loke关闭
bifonhide	N	-	账号与交流	隐私，个人有权控制披露范围的信息或生活领域。							bifo信息＋hide藏起
hubanduhe	N	-	账号与交流	电子邮件，按一封邮件计，简称邮件。							huba网络＋duhe信件
duhenfudo	N	-	账号与交流	邮箱地址，用于收发电子邮件的地址标识。							duhe信件＋fudo位于
hubandegu	R	-	账号与交流	网聊（交谈者／对方），通过网络进行双向交谈。							huba网络＋degu闲谈
hubanpihu	N	-	账号与交流	群组，供多名成员通信的线上群体，简称群。							huba网络＋pihu团体
hubanmeki	N	-	账号与交流	帖子，在网络空间发布的一则内容，不限文字。							huba网络＋meki消息
hidenmeki	N	-	账号与交流	私信，仅发给特定接收方的非公开消息。							hide藏起＋meki消息
hubanpofu	R	-	账号与交流	发布（发布者／所发内容），使目标受众可访问，不保证已有人看到。							huba网络＋pofu展示
hubandati	e>e>e>p	-	账号与交流	分享（分享者／资源／接收方），给出访问途径或副本，原件仍可保留。							huba网络＋dati给予
mekinpiki	e>e>e>p	-	账号与交流	回复（回复者／回复内容／所回应的消息），面向原消息作答。							meki消息＋piki回答
mekinladu	e>e>e>p	-	账号与交流	评论（评论者／评论内容／所评对象），针对对象发表意见。							meki消息＋ladu观点
hubanbalu	R	-	账号与交流	点赞（操作者／对象），记录一次认可标记，不保证内心喜欢。							huba网络＋balu喜欢
hubansige	R	-	账号与交流	关注（关注者／账号或频道），建立持续接收更新的关系。							huba网络＋sige跟随
hubansape	R	-	账号与交流	屏蔽（操作者／来源或对象），限制其信息或交互，不删除对方账号。							huba网络＋sape阻止
mekinkadi	N	-	账号与交流	通知，系统向用户发出的提醒或提示。							meki消息＋kadi铃
tuhanduwa	N	-	账号与交流	视频，可播放的连续影像内容，不要求有声音。							tuha图像＋duwa变化
topenmuwe	N	-	账号与交流	录音，已记录、可播放的音频内容。							tope声音＋muwe记录
hubansema	R	-	账号与交流	通话（通话者／对方），通过通信设备实时进行语音交谈。							huba网络＋sema说话
hubanfufi	N	-	账号与交流	线上会议，经网络实时进行的会议。							huba网络＋fufi相遇
hubanposa	N	-	账号与交流	直播，制作与传播近乎同时的网络节目。							huba网络＋posa光
tuhanfafa	N	-	账号与交流	表情图，用图像传达情绪或反应的符号，如表情包。							tuha图像＋fafa感受到
mekinpofa	R	-	账号与交流	发消息（发送者／收件方），已发出消息。指定消息内容时用 pofa。							meki消息＋pofa发送
hubanhuhi	N	-	账号与交流	网课，在线进行的课程或课次。							huba网络＋huhi教授
hubanlusi	N	-	账号与交流	网店，经网络提供商品或服务的商户。							huba网络＋lusi卖
hubansuso	N	-	账号与交流	网络游戏，需通过网络与服务器或其他玩家交互的游戏。							huba网络＋suso游戏
sigenkewi	R	-	账号与交流	取消关注（关注者／账号或频道），终止持续接收其更新的关系。							sige跟随＋kewi结束
~~~

### B.56　出行与消费（39）

~~~text
lusinwa	N	-	出行与消费	商店，销售商品的店铺，包括网店。							lusi卖＋wa地方
lusinloyo	N	-	出行与消费	商品，作为交易标的的物品。							lusi卖＋loyo物件
bowonmeki	N	-	出行与消费	订单，记载所订商品或服务与约定的交易记录。							bowo买＋meki消息
hubanbowo	R	-	出行与消费	网购（买方／商品），通过网络达成购买，不保证已经收货。							huba网络＋bowo买
mabanbahu	N	-	出行与消费	外卖，按订购后由店家备好供送取的一份餐食计。							maba带来＋bahu餐
pofangafi	N	-	出行与消费	包裹，作为一个寄递单位打包的物品。							pofa发送＋gafi箱子
pofanye	N	-	出行与消费	配送员，负责向收件方递送物品的人。							pofa发送＋ye人
mabankila	e>e>e>p	-	出行与消费	送达（递送者／所送物／接收方），已交到接收方或其指定地点。							maba带来＋kila到达
paganmowi	N	-	出行与消费	账单，列明应付款项的单据或电子记录。							paga支付＋mowi纸
pawanmowi	N	-	出行与消费	收据，证明已收到款项或物品的凭证。							pawa接收＋mowi纸
kalanya	N	-	出行与消费	支付卡，绑定资金账户用于付款的卡片。							kala钱＋ya工具
paganpawa	e>e>e>p	-	出行与消费	退款（退款方／退回款项／收款方），返还已经支付的钱款。							paga支付＋pawa接收
mekanmowi	N	-	出行与消费	票，允许乘坐交通工具或入场的凭证。							meka前往＋mowi纸
mekanwa	N	-	出行与消费	车站，公共陆路交通的上下客地点。							meka前往＋wa地方
pihundoye	N	-	出行与消费	公交车，按公共线路载客的车辆。							pihu团体＋doye车
pagandoye	N	-	出行与消费	出租车，按次付费载客的车辆，含网约车。							paga支付＋doye车
kakindoye	N	-	出行与消费	自行车，以人力踩踏为主要动力的两轮车。							kaki脚＋doye车
gidenlowe	N	-	出行与消费	地铁，城市快速轨道交通系统或列车，不要求全程地下。							gide在下方＋lowe火车
doyenpihu	N	-	出行与消费	车流，在同一道路区域通行的车辆集合。							doye车＋pihu团体
doyensape	N	-	出行与消费	堵车，道路交通因拥挤受阻的状态。							doye车＋sape阻止
mamonwa	N	-	出行与消费	工作场所，开展职业工作的地点。							mamo工作＋wa地方
mamonyo	N	-	出行与消费	办公室，供办公使用的房间。							mamo工作＋yo房间
mamonfufi	N	-	出行与消费	工作会议，为协商或安排事务召开的会议。							mamo工作＋fufi相遇
lelinmamo	N	-	出行与消费	居家办公，在家履行职业工作的活动。							leli家＋mamo工作
luhinsofo	N	-	出行与消费	休息，暂时停下活动以恢复精力。							luhi疲累＋sofo维修
lomunmeki	N	-	出行与消费	预约，预先安排在特定时段办理事务或会面的约定。							lomu钟＋meki消息
gulankala	N	-	出行与消费	租金，按约定取得物品或房屋使用权而付的款项。							gula使用＋kala钱
kalangula	R	-	出行与消费	租用（租用人／租用物），付费取得一段时间的使用权，不转移所有权。							kala钱＋gula使用
mamonguyo	N	-	出行与消费	工作日，按当地或个人安排通常工作的日子。							mamo工作＋guyo日
luhinguyo	N	-	出行与消费	假日，依约定放假或休假的一天。							luhi疲累＋guyo日
pagansatanwa	N	-	出行与消费	旅馆，提供付费短期住宿的场所。							paga支付＋sata居住＋wa地方
lolanyo	N	-	出行与消费	厨房，用于烹调的空间。							lola烹调＋yo房间
mamonkala	N	-	出行与消费	收入，在一段时间内获得的钱款或财物。							mamo工作＋kala钱
mohankala	N	-	出行与消费	利润，收入扣除相关成本后的结余。							moha挣得＋kala钱
kalanfolo	R	-	出行与消费	存钱（储蓄者／所存款项），保留钱款供以后使用。							kala钱＋folo保管
kalansefu	N	-	出行与消费	合同，具有约束力的协议，不限定为金钱交易。							kala钱＋sefu条约
femansefu	N	-	出行与消费	保险，按约定为风险提供损失补偿或给付的制度或服务。							fema保护＋sefu条约
mamonhada	N	-	出行与消费	生产，按计划制造产品的活动。							mamo工作＋hada制作
hadanwa	N	-	出行与消费	工厂，组织化生产产品的场地。							hada制作＋wa地方
~~~

### B.57　群体与分配（3）

~~~text
dela	N>e>Q	-	群体与分配	选出一个恰有指定数量成员的子集	logic	exists(g,and(and(subset(g,setOf($1)),eq(card(g),$2)),$3(g)))				true	—
kitu	N>N	-	群体与分配	群体中每一成员均满足给定性质	logic	all(members($2),$1)					—
guwa	N>Q	-	群体与分配	选出一个至少有两名成员的子集，数量未指定	logic	exists(g,and(and(subset(g,setOf($1)),ge(card(g),d2)),$2(g)))				true	—
~~~

### B.58　抽象关系（7）

~~~text
gahi	R	-	抽象关系	有关（对象甲／对象乙）。在当前话题下有实质联系。同一语境下对称，不保证传递，也不说明因果。							联想 · 汉语“关系”
topo	R	-	抽象关系	关于（作品、话语或议论／话题）。以第二项为话题之一。谈一类事物时可用 sila，谈命题内容用 kahe。							联想 · 英语 topic
pewe	R	-	抽象关系	对应（待配项／对应项）。按给定规则或对照表配到一起。可多对一或一对多，不要求相似或相等。							联想 · 英语 pair
dipe	R	-	抽象关系	依赖（依赖方／所依条件、资源或对象）。前项的运作、成立或取值有赖于后项，后项未必是唯一条件。							联想 · 英语 depend
feta	R	-	抽象关系	影响（影响源／受影响者）。对后者的状态、行为或结果产生实际作用，不要求独自决定结果。							联想 · 英语 affect
mebu	R	-	抽象关系	是成员（成员／团体或组织）。在参照时刻具有成员身份。加入用 lodu，集合成员用 teha。							联想 · 英语 member
dele	R	-	抽象关系	代表（代表者／所代表的人或团体）。在相关事务中代其发言或行事，不要求具有成员身份。符号表示意义用 lebe。							联想 · 英语 delegate
~~~

## 附录 C　判别用例

严格模式。非交际例启用 logic、math，交际例再启用 speech 和 alternate。编号对应网页。全部原始树与参数见 data/examples.jsonl。

### 1　每个人都读至少一本书，书可以不同

~~~text
na ye tehu ni soma na buku tomi
∀x1:e.((ye°(x1) → ∃x2:e.((buku°(x2) ∧ soma°(x1, x2)))))
~~~

### 2　有一本书，人人都读它

~~~text
na buku tomi ni na soma tife ni na ye tehu
∃x1:e.((buku°(x1) ∧ ∀x2:e.((ye°(x2) → soma°(x2, x1)))))
~~~

### 3　有一本书人人都读，显式绑定

~~~text
buku tomi na hoti tete na na ye tehu ni soma hoti
∃x1:e.((buku°(x1) ∧ ∀x2:e.((ye°(x2) → soma°(x2, x1)))))
~~~

### 13　我曾见过你

~~~text
wi poda yu ni febi
补全分组　na wi poda yu ni febi
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](poda°(wi°, yu°))))
~~~

### 14　我从没见过你

~~~text
wi poda yu ni febi ni goko
补全分组　na na wi poda yu ni febi ni goko
¬(∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](poda°(wi°, yu°)))))
~~~

### 15　过去有一刻我没看见你

~~~text
wi poda yu ni goko ni febi
补全分组　na na wi poda yu ni goko ni febi
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](¬(poda°(wi°, yu°)))))
~~~

### 42　驴句 · 每个农夫喂他拥有的每一头驴

~~~text
na fama fike dofi na dagi liyu hofu ni ni tehu na hofu na fibo tife
∀x1:e.(∀x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) → fibo°(x1, x2))))
~~~

### 43　驴句 · 每个有驴的农夫至少喂其中一头

~~~text
na fama fike dofi na dagi liyu hofu ni ni mufo na hofu na fibo tife
∀x1:e.((∃x2:e.((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2)))) → ∃x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) ∧ fibo°(x1, x2)))))
~~~

### 44　条件句 · 如果农夫有驴，他就喂它

~~~text
na na fama liyu hoti ni dofi na dagi liyu hofu ni ni tufa na hoti fibo hofu
∀x1:e.(∀x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) → fibo°(x1, x2))))
~~~

### 98　从一到三的平方和为十四

~~~text
na tame lubi kayo na hoti sefi na hoti fofo fagi ni ni ni losa na tame lali sahu
(Σ(1, 3, λx1:e.((x1 ^ 2))) = 14)
~~~

### 107　嵌套原话 · 保留内层引号与句号

~~~text
oLuma lume 「oToma lume 「wi biye.」」
lume°(famo°(Text("Luma")), Text("oToma lume 「wi biye.」"))
~~~

### 124　嵌套转述 · 托玛说自己看见了露玛

~~~text
na 「Luma」 famo ni somo na 「Toma」 famo ni na fahu sewi na fami poda na fami beho
somo°(famo°(Text("Luma")), famo°(Text("Toma")), ⟨sewi°(famo°(Text("Toma")), ⟨poda°(famo°(Text("Toma")), famo°(Text("Luma")))⟩)⟩)
~~~

### 128　各自曾经生病 · 时间在个体量词内

~~~text
ye tehu na hoti tete na na hoti bimu ni febi
∀x1:e.((ye°(x1) → ∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](bimu°(x1))))))
~~~

### 129　曾有一刻所有人都生病 · 时间在最外层

~~~text
ye tehu bimu ni febi
补全分组　na ye tehu bimu ni febi
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∀x1:e.((ye°(x1) → bimu°(x1))))))
~~~

### 138　先前不在睡，现在已经在睡

~~~text
wi biye ni mage
补全分组　na wi biye ni mage
PRE[@[Prior(S)](¬(biye°(wi°)))](@[S](biye°(wi°)))
~~~

### 145　根据露玛所知，托玛可能在睡觉

~~~text
na na 「Luma」 famo ni lofi ni bali na na 「Toma」 famo ni biye
◇[KnowledgeOf(famo°(Text("Luma")))](biye°(famo°(Text("Toma"))))
~~~

### 152　主语和宾语的作用域

~~~text
gatuikayo lufu fisaifagi
(card({x1 | (gatu°(x1) ∧ (card({x2 | (fisa°(x2) ∧ lufu°(x1, x2))}) = 2))}) = 3)
~~~

### 156　露玛吃寿司，借用性质 Sushi

~~~text
oLuma lufu na aSushi tomi ni
∃x1:e.((借["Sushi"]°(x1) ∧ lufu°(famo°(Text("Luma")), x1)))
~~~

### 158　两项紧缩和普通谓述

~~~text
gatuitomi biye
∃x1:e.((gatu°(x1) ∧ biye°(x1)))
~~~

### 159　有猫吃鱼

~~~text
gatu lufu fisa
∃x1:e.((gatu°(x1) ∧ ∃x2:e.((fisa°(x2) ∧ lufu°(x1, x2)))))
~~~

### 160　猫以鱼为食，类指容许例外

~~~text
gatuigefa lufu fisa
gefa°(λx1:e.(⟨gatu°(x1)⟩), λx2:e.(⟨∃x3:e.((fisa°(x3) ∧ lufu°(x2, x3)))⟩))
~~~

### 162　我看见两只蝴蝶

~~~text
wi poda habiufagi
(card({x1 | (habi°(x1) ∧ poda°(wi°, x1))}) = 2)
~~~

### 163　我画了两只蝴蝶，画面计数

~~~text
wi hiso habiufagi
∃r1:e.((miso(r1, wi°) ∧ sehe°(r1, hefa°(λH1:N.(⟨(card({x1 | (habi°(x1) ∧ H1(x1))}) = 2)⟩)))))
~~~

### 164　我以两只实际的蝴蝶为原型

~~~text
habi fagi na wi hiso
(card({x1 | (habi°(x1) ∧ ∃r2:e.((miso(r2, wi°) ∧ sehe°(r2, x1))))}) = 2)
~~~

### 178　跨时回指 · 昨天见到一只猫，今天它在睡觉

~~~text
na wi poda na gatu liyu hoti ni ni malo. na hoti biye ni luhe.
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1]((gatu°(x1) ∧ poda°(wi°, x1))))) ∧ ∃t2:e.(((IsTime(t2) ∧ In(t2, SameDay(S))) ∧ @[t2](biye°(x1))))))
Γ = {"hoti":"x1"}
~~~

### 180　否定问 · 肯定整个否定命题

~~~text
na na yu biye ni goko ni pepu. lewe.
u1 Ask(A, B, ¬(biye°(B)))
u2 Affirm→u1(B, A)
u2 → u1
u2 commitment = ¬(biye°(B))
~~~

### 181　特指问 · 谁在睡觉

~~~text
na ye fupe biye ni pahe. na 「Luma」 famo ni dola.
u1 Ask(A, B, λx1:e.(⟨(ye°(x1) ∧ biye°(x1))⟩))
u2 Answer→u1(B, A, famo°(Text("Luma")))
u2 → u1
u2 commitment = (ye°(famo°(Text("Luma"))) ∧ biye°(famo°(Text("Luma"))))
~~~

### 186　发出指令 · 托玛，睡觉！

~~~text
na 「Toma」 famo ni sufe na biye duwo
Command(A, famo°(Text("Toma")), biye°(famo°(Text("Toma"))))
~~~

### 187　报告指令 · 露玛叫托玛睡觉

~~~text
na 「Luma」 famo ni bumi na na 「Toma」 famo ni sufe na biye duwo
Perform°(Command(famo°(Text("Luma")), famo°(Text("Toma")), biye°(famo°(Text("Toma")))))
~~~

### 188　引用原话 · 只保留文字

~~~text
na 「Luma」 famo ni lume 「biye duwo」
lume°(famo°(Text("Luma")), Text("biye duwo"))
~~~

### 197　跨句 · 猫来自断言，问句读取它

~~~text
wi poda na gatu liyu hoti. na hoti biye ni pepu. gihu.
⟦x1⟧ u1 Assert(A, B, (gatu°(x1) ∧ poda°(A, x1)))
u2 Ask(B, A, biye°(x1))
u3 Deny→u2(A, B)
u3 → u2
u3 commitment = ¬(biye°(x1))
Γ = {"hoti":"x1"}
~~~

### 200　命题回指 · 对方相信刚才的断言

~~~text
mawo. wi luda na foka fasu.
u1 Assert(A, B, mawo°())
u2 Assert(B, A, luda°(B, ⟨ContentOf(u1)⟩))
~~~

### 201　排除式与第二人称复数 · 轮换后重新取指

~~~text
hiwi poda huyu. hiwi poda huyu.
u1 Assert(A, B, poda°(Exclusive(A, B), YouPlural(B)))
u2 Assert(B, A, poda°(Exclusive(B, A), YouPlural(A)))
~~~

### 202　包含式与排除式 · 同一说者、同一听者

~~~text
na hiyu mamo ni sala na hiwi biye
(mamo°(Inclusive(A, B)) ∧ biye°(Exclusive(A, B)))
~~~

### 203　指定受话者 · 你们以这位受话者为中心

~~~text
na 「Toma」 famo ni sufe na na huyu mamo ni pepu
Ask(A, famo°(Text("Toma")), mamo°(YouPlural(famo°(Text("Toma")))))
~~~

### 204　重名 · 引入一位名叫 Luma 的人，再回指

~~~text
na na ye fupe na 「Luma」 na fusa tife ni ni ni liyu hoti ni pifi. hoti biye.
⟦x1⟧ u1 Assert(A, B, ((ye°(x1) ∧ fusa°(x1, Text("Luma"))) ∧ pifi°(x1)))
u2 Assert(B, A, biye°(x1))
Γ = {"hoti":"x1"}
~~~

### 205　指定语言 · 这个对象在素理语里叫 Luma

~~~text
bobe defo 「Luma」 na 「Suli」 famo
defo°(bobe°, Text("Luma"), famo°(Text("Suli")))
~~~

### 一般模式与诊断

~~~text
wi kupo yu bobe
M={}   general   p   kupo°(wi°, yu°, bobe°)

na fagi sado kayo ni losa musa
M={}   general   p   losa°(sado°(fagi°, kayo°), musa°)

na fagi sado kayo ni losa musa
M={math}   expanded   p   ((2 + 3) = 5)

na biye duwo ni goko
M={logic,math,speech}   unresolved   ?   goko(duwo(biye))
goko 的第 1 项需要 p，实际为 a

biye suya. lewe.
M={logic,math,speech}   expanded   dialogue   u1 Request(A, B, biye°(B))
u2 Affirm→?(B, A)
u2 affirm 没有可匹配的先行话语，回应保留待定

na wi poda na gatu liyu hoti ni ni pepu. hoti biye.
M={logic,math,speech}   unresolved   sequence   pepu°(⟨liyu°(λx1:e.(⟨gatu°(x1)⟩), hoti°, λx2:e.(⟨poda°(wi°, x2)⟩))⟩). biye°(hoti°)
代词 hoti 没有绑定者，或先行词已超出可及范围
~~~

## 附录 D　可选词包与定义样本

下列文件各自可叠加到内置词典。每个代码块是完整 JSON，独立可用。模板词不计入内置词表。选包时避免全局同名。

- kupo 在 extra.json、operators.json 中重名，须选一或改名并同步引用。
- lupo 在 extra.json、operators.json 中重名，须选一或改名并同步引用。
- pape 在 linear.json、math-demo.json 中重名，须选一或改名并同步引用。

### extra.json

~~~json
[
  {
    "word": "kupo",
    "type": "R",
    "gloss": "向某人借宿，借宿者／接待者"
  },
  {
    "word": "lupo",
    "type": "N",
    "gloss": "旅行者"
  }
]
~~~

### operators.json

~~~json
[
  {
    "word": "kupo",
    "type": "e>e",
    "mod": "math",
    "gloss": "平方",
    "expand": "mul($1,$1)"
  },
  {
    "word": "lupo",
    "type": "p>p>p",
    "mod": "logic",
    "gloss": "且非",
    "expand": "and($1,not($2))"
  },
  {
    "word": "puku",
    "type": "e>e",
    "mod": "math",
    "gloss": "平方加一",
    "expand": "add(kupo($1),d1)"
  },
  {
    "word": "kuki",
    "type": "e>e>e",
    "mod": "chem",
    "gloss": "键",
    "symbol": "Bond",
    "style": "call"
  }
]
~~~

### linear.json

~~~json
[
  {
    "word": "pape",
    "type": "e>e>p",
    "mod": "math",
    "gloss": "第二项等于第一项加一后乘三",
    "expand": "eq(mul(add($1,d1),d3),$2)"
  }
]
~~~

### template.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "demo",
  "entries": [
    {
      "word": "kupa",
      "type": "e>e>e",
      "style": "infix",
      "symbol": "⊛",
      "gloss": "自定义二元运算"
    },
    {
      "word": "papi",
      "type": "e>e>e>p",
      "formula": "@kupa(X,Y)=Z",
      "gloss": "前两项运算结果等于第三项"
    },
    {
      "word": "kupe",
      "type": "e>p",
      "symbol": "Valid",
      "style": "call",
      "gloss": "有效"
    },
    {
      "word": "papo",
      "type": "N>R>p",
      "formula": "forall(x,X(x) → exists(y,Y(x,y)))",
      "gloss": "每个满足第一项的对象都与某对象满足第二项关系"
    },
    {
      "word": "tusa",
      "type": "p>p>p",
      "expand": "and($1,not($2))",
      "gloss": "且非"
    },
    {
      "word": "lipa",
      "type": "e>e>p",
      "formula": "exists(x,@kupe(x) ∧ @kupa(X,x)=Y)",
      "gloss": "存在有效的右操作数使运算成立"
    }
  ]
}
~~~

### math-demo.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "math",
  "entries": [
    {
      "word": "lapu",
      "type": "e>e>e>p",
      "formula": "X#Y=Z",
      "gloss": "第一项与第二项经 # 运算得到第三项"
    },
    {
      "word": "pape",
      "type": "e>e>p",
      "formula": "(X+1)*3=Y",
      "gloss": "第二项等于第一项加一后乘三"
    },
    {
      "word": "pupa",
      "type": "e>e>e",
      "formula": "X#Y",
      "gloss": "二元运算 #"
    },
    {
      "word": "kiki",
      "type": "e>e",
      "formula": "sum(1,X,lambda(x,x*x))",
      "gloss": "从一到第一项的平方和"
    },
    {
      "word": "mapa",
      "type": "e>e>e",
      "formula": "sqrt(X^2+Y^2)",
      "gloss": "两项平方和的平方根"
    }
  ]
}
~~~

### meta-demo.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "view",
  "entries": [
    {
      "word": "siso",
      "type": "e",
      "expand": "get(view)",
      "gloss": "当前视角的持有者"
    },
    {
      "word": "sopo",
      "type": "e>p>p",
      "expand": "with(view,$1,$2)",
      "gloss": "在第一项的视角下解释第二项"
    },
    {
      "word": "pepa",
      "type": "e",
      "expand": "outer(view,get(view))",
      "gloss": "上一层的视角持有者"
    },
    {
      "word": "papu",
      "type": "e>p>p",
      "expand": "with(view,$1,@luda(get(view),$2))",
      "gloss": "第一项相信第二项，内容中的视角指向信念持有者"
    },
    {
      "word": "kupu",
      "type": "N>p>p",
      "formula": "forall(x,X(x) → with(view,x,Y))",
      "gloss": "对每个满足第一项的个体，从其视角解释第二项"
    },
    {
      "word": "pate",
      "type": "p>p",
      "expand": "scope($1)",
      "gloss": "把新引入的先行词限制在这个命题内"
    },
    {
      "word": "supa",
      "type": "e>p>p",
      "expand": "exists(x,with($1,x,$2))",
      "gloss": "存在一个个体，用第一项代指它来解释第二项"
    }
  ]
}
~~~

### spell-demo.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "glyph",
  "entries": [
    {
      "word": "teta",
      "type": "e",
      "expand": "spell(base16,\"A\")",
      "gloss": "十六进制数码 A"
    },
    {
      "word": "pipa",
      "type": "e>e>e",
      "expand": "spell(base16,$1,$2)",
      "gloss": "拼成十六进制数字串"
    },
    {
      "word": "laka",
      "type": "e>e>e",
      "expand": "spell(text,$1,\"-\",$2)",
      "gloss": "用连字符拼写两段原文"
    }
  ]
}
~~~

### tam-demo.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "tamdemo",
  "entries": [
    {
      "word": "tipa",
      "type": "p>p>p",
      "expand": "or(until($1,$2),and($1,alwaysFuture($1)))",
      "gloss": "弱直到，允许第二项始终不发生"
    },
    {
      "word": "tipe",
      "type": "p>p>p",
      "expand": "or(since($1,$2),and($1,alwaysPast($1)))",
      "gloss": "弱自从，允许第二项从未发生"
    },
    {
      "word": "tipo",
      "type": "e>p>p",
      "expand": "someTime(lambda(t,and(timeBefore(t,refTime),not(timeBefore(t,shiftBack(refTime,$1))))),$2)",
      "gloss": "过去给定时长内某时，含左端不含当前参照时刻"
    },
    {
      "word": "tipu",
      "type": "p>e>p",
      "expand": "modify($1,lambda(r,timeIn($2,spanOf(r))))",
      "gloss": "给定时刻或区间落在这个实例的时间范围内"
    },
    {
      "word": "kepe",
      "type": "e>p>p",
      "expand": "not(mustOn($1,$2))",
      "gloss": "按给定依据不必如此"
    },
    {
      "word": "kepi",
      "type": "e>p>p",
      "expand": "mustOn($1,not($2))",
      "gloss": "按给定依据不得如此"
    },
    {
      "word": "mipi",
      "type": "p>p",
      "expand": "almost(complete($1))",
      "gloss": "差一点完成"
    }
  ]
}
~~~

### speech-demo.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "speech",
  "entries": [
    {
      "word": "pato",
      "type": "a",
      "expand": "act(welcomeBack)",
      "gloss": "欢迎回来"
    },
    {
      "word": "patu",
      "type": "p>a",
      "expand": "act(request,$1)",
      "gloss": "请求对方使这一命题成立"
    },
    {
      "word": "paka",
      "type": "N>a",
      "expand": "manner(polite,act(request,$1(get(addressee))))",
      "gloss": "礼貌地请听者做某事"
    },
    {
      "word": "tapi",
      "type": "a",
      "expand": "reply(acknowledge)",
      "gloss": "已阅"
    }
  ]
}
~~~
