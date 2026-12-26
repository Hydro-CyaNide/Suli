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
