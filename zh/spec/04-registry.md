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
