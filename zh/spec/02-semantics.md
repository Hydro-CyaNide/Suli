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
