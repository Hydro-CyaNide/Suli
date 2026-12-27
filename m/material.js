'use strict';
const Material={
learn:`#从一句话开始
把词分开写，先找第二项。学会这两个动作，就能读第一句。每课一道练习，先试着写，再打开答案。选中绿色例句可以查看推导。
##一　谁对谁做什么
>yu migu wi | 你听见我。
wi 是我，yu 是你。migu（听见）放在第二位，左边是听者，右边是听见的对象。把双方交换，关系的方向也随之改变。
>wi leki tule yu | 我把一封信给你。
leki 需要三项。先读中心左边的给予者，再往右依次读物品、接收者。换一个词，先查它要几个位置。
?写出“你把一本书给我”。书是 tuhe。|yu leki tuhe wi|依次填入给予者、物品、接收者。
##二　一组只占一个位置
>na yu mifepi ni bafe | 你唱歌吗？
na 到 ni 相当于一对括号。先组成“你唱歌”，再把整个命题交给 bafe 提问。外面那一组只有两项，第二项依然是中心。
>yu mifepi ni bafe | 你唱歌吗？
句首开始的组可省去开头的 na。读到没有对应开头的 ni，就把前面已经读完的内容合为一项。
?把“我听见你”变成问题。|wi migu yu ni bafe|先写陈述，在后面补 ni bafe。
##三　还缺几个位置
>geka mifepi | 有鸟在唱歌。
geka 和 mifepi 都是性质，分别表示“是鸟”和“在唱歌”。把鸟放在唱歌者的位置，读作有某个对象兼具两种性质。写成逻辑式就是 ∃x(鸟(x) ∧ 唱歌(x))。
>geka i dagi mifepi | 每只鸟都唱歌。
两词之间的 i 把它们合成一组。geka 末尾是 a，所以选 i。
?怎样明确说“没有一只鸟唱歌”？|na geka puti ni mifepi|puti 把符合条件的数量限定为零。
##四　哪一个量词管哪一段
>na lehiye dagi ni gado na tuhe doti | 每位教师都带着一本书。
先选一位教师，再给这位教师找一本书。换教师时，可以换书。写成 ∀x ∃y。
>na tuhe doti ni na gado luhu ni na lehiye dagi | 有一本书，每位教师都带着它。
先定一本书，再看所有教师。luhu 交换携带者与物品的位置，量词次序变成 ∃y ∀x。
?若两位教师各带一本不同的书，哪句为真？|na lehiye dagi ni gado na tuhe doti|只有第一句为真。第二句需要一本共同的书。
##五　从关系得到性质
>na wi migu ni mifepi | 我听见的某个对象在唱歌。
wi migu 还差一个宾语，整体可以看成“被我听见的”。它已经可以像一个性质那样使用。
>na geka gidahe na wi migu ni ni mifepi | 有只被我听见的鸟在唱歌。
gidahe 把“是鸟”和“被我听见”加在同一个对象上。填完宾语就得到可判断真假的命题。
?怎样说“有只黑鸟在唱歌”？黑是 pupote。|na geka gidahe pupote ni mifepi|颜色和类别共享一个对象。
##六　否定放在哪里
>yu mifepi ni suse ni pufe | 过去没有一刻你在唱歌。
>yu mifepi ni pufe ni suse | 过去有一刻你没有唱歌。
从内往外读。第一句否定“曾经唱过”，即 ¬∃t。第二句寻找一个没唱歌的时刻，即 ∃t ¬。把 suse 换为 fupi（可能），同样要分清“可能不”和“不可能”。
?怎样表达“我不可能听见你”？|wi migu yu ni fupi ni pufe|否定包住可能。
##七　跨句还说同一个
>wi migu gekankiho. gekanhoti mifepi. | 我听见一只鸟。那只鸟在唱歌。
geka 是鸟。接上 nkiho 会引入一个对象，留给后文的标签是 gekanhoti。单说 hoti 是另一个标签。重复类别词只会再次提出存在要求。
>wi migu geka. suho mifepi. | 我听见一只鸟。它在唱歌。
上句只留下一个明显候选时，可以用 suho。若出现两只鸟，最好直接绑定两个标签。
?第一句明确使用第二个标签，下一句怎么写？|wi migu na geka kiho gekanhopa. gekanhopa mifepi.|引入时给出完整标签，后面照写。
##八　名字、原话与转述
>oMira lasatu 「yu mifepi」 | 米拉说出了“yu mifepi”这句话。
>oMira lahu na howi mifepi | 米拉说自己唱歌。
引号保存字面，转述则把一个命题作为内容。howi 回到被转述的说者，wi 始终指当前说话的人。报告说法不保证内容为真。
?怎样问“米拉说她自己唱歌吗”？|oMira lahu na howi mifepi ni ni bafe|第一个 ni 结束被引内容，第二个 ni 回括整个报告。
##速记
|读到|先做什么
|一个组|找第二项，再从左到右填位置
|缺一个对象的关系|当作性质
|实体位置上的性质|整组得到命题时补存在量化
|两个量词|先出现的管得更宽
|句尾接 ni 和算子|把算子作用到前面的整组
|需要再次提到同一对象|引入并复用同一个标签`,
spec:`#语音、词形与句法
素理语·记形差分以重音标记口语词首，以空白标记书面词界。词汇取义、规则派生、句法分组分别处理。以下规定以小写拼写示例。
##音段和读法
|拼写|推荐音值
|a e i o u|/a e i o u/，各自清晰，非重读拍不省元音
|p b　t d　k g|/p b　t d　k ɡ/，成对区分清浊
|m n　s f h l|/m n　s f h l/，l 为边音
|w y|/w j/，只放在元音前
|外来 z r v j|/z r v dʒ/，r 可以闪音或近音实现
|外来 ts sh ch|/ts ʃ tʃ/，优先读为一个音
本土音节为辅音加元音。wu 和 yi 不用。n 起首的五拍留给结构层，余下 63 拍见部件表。辅音前的 n 可随发音部位读成 [n]、[ŋ] 或 [ɲ]。紧邻的元音分别读出，必要时以轻微喉塞分开。
每个词首拍重读，其余各拍完整轻读。结构标记轻读。相邻词如容易听混，可在词间短停。ˈwi.yu 表示包括听者的我们，ˈwi ˈyu 是两个位置。教学用的点与重音号不输入解析器。
##词与部件
词典里的词长一至四拍。只有 wa 地方、we 机器、wi 我、wo 水、ya 工具、ye 人、yo 房间、yu 你可以单拍出现。多拍词连写，整词取义。每一拍有核心概念，词条另给出一字提示。部件组合不自动赋予一个新词资格。
|通道|主动 pi|结果 gu|器官 de
|po 光|popi 看向|pogu 看见|pode 眼睛
|mi 声|mipi 聆听|migu 听见|mide 耳朵
|fa 气|fapi 嗅闻|fagu 闻到|fade 鼻子
|bu 口|bupi 品尝|bugu 尝出|bude 嘴
具象联想只帮助回忆。例如 poya 眼镜、lopoya 显微镜、lupoya 浏览器共享视觉和器具这两拍。词义与论元顺序查整词。看见不要求有意注视。
##有规则的词内派生
普通登记词 X 可接 n 和一个标签。n 贴着前词读，后缀不另起重音。派生结果可以超过四拍。结构词、专用算子、借词与派生结果不再接后缀。词典详情列出每个词可用的派生。
|序位|一|二|三|四|五|六
|标签|hoti|hopa|homu|hofo|hodo|hohe
|数词|duti|dupa|dumu|dufo|dudo|duhe
Xnhoti 是完整的标签名。X 若为性质，可以用 Xnkiho 代替 na X kiho Xnhoti ni。只有这条引入规则会自动选择第一标签。Xnhopa 等须显式引入。两个标签不蕴含两个对象互异。
>wi pogu na geka kiho gekanhomu. gekanhomu gafuta. | 我看见一只鸟。它跳了起来。
##音译与引用
|前缀|用途|音译|原样
|o|由名取指|oMira|nuo「Mira Lee」
|a|借作实词|aLumi|nua「lumi+」
|e|指向字面文本|eMira|nue「Mira」 或 「Mira」
用途元音占一拍并重读，后面的音译体至少有一个音节核，不设拍数上限，整词连续写到词界。首核前可无辅音。两核之间至少一个辅音，允许辅音连缀，y、w 只紧邻核。核为单元音或 ai、au、ei、eu、iu、oi、ou、ui。双元音算一拍。尾辅音可补 e。t-s、s-h 用短横分读。n 在音译中属于词体。
>oMalika gado tule | 马莉卡带着一封信。
>wi aLumi yu | 在句中借用一个二元关系。
空格有意义。wi aLumiyu 会借入另一项一元性质。需要保留拼写、空白和标点时用 nu 系列。普通词不分大小写，专用串保留大小写。引号按层配对，反斜线转义引号和反斜线本身。只有文本可空。
口引把八个单拍词之一独立读两次作界标，选择正文中未独立出现的词。每边只去掉一个分隔空白。界标匹配忽略大小写。正文中的句号、ne 和换行都不切句。
>nuo wo Mina Lin wo mifepi | 用 wo 围出含空格的名字。
##组合程序
|形式|作用
|A B C D|以 B 为中心，依次接受 A、C、D
|na A B ni|显式组，算一个位置
|A B ni F|回括为 na A B ni F
|A i B|A 收 a、o 或 u 时紧缩
|A u B|A 收 e 或 i 时紧缩
分组从左至右。na 开一层，ni 先闭最近一层。无层可闭时收拢句首至此的全部顶层项，至少两项，且后面必须有新项。到句末自动闭合尚开的组。显式组容许一项，空组非法。组的结果可以再作另一组的中心。紧缩元音单独写，只接两个本土实词，不能连用或连接引文。
>na geka dagi ni mifepi | 显式分组。
>geka i dagi mifepi | 紧缩得到同一组。
>wi gado tule ni kese | 先合成命题，再标将来。
##句界、段界与感叹
句号、叹号、换行和独立的 ne 切句。问句用疑问算子，输入时不用问号。单独成句的 Na. 开一段，Ni. 结束一段。段内可以读取外层仍可见的标签，离段即收回本段标签。段界自身不增加话轮。
ha! 笑，a! 惊讶，ya! 恍然，wa! 赞叹。只有紧跟句号或叹号且独立成句才取短式义。句中 ya 与 wa 仍是工具与地点。
>Na. gekankiho gafuta. gekanhoti mifepi. Ni. | 离开这一段后可复用标签。
##形式速查
|单位|允许的构成
|本土词|登记词，或一次合格的 n 派生
|原子|本土词、音译词、原样串、紧缩或显式组
|组|一个或多个原子，依回括规则补全
|句|组加可选句界，结果为 p 或 a
|篇|一句以上，允许嵌套段落
解释时先确定词界与分组，再查签名和作用域。语调、联想、世界知识都不能改写分组。`,
logic:`#从分组到逻辑式
解析器输出带类型的组合结果。公式里的词形按词典解释。字母 x、r、t 后的数码只负责区分变量。这里约定单独写“鸟(x)”时，省略了它所依附的实例。
##类型和应用
|记号|定义|例
|e|对象，也包括文本、数、集合、事件实例等|yu
|p|可判断真假的命题|wolo
|a|一次交际行为|hale
|N|e → p，性质|geka
|R|e → e → p，二元关系|migu
|Q|N → p，广义量词|geka i doti
|U|e → e，单参函数|tudu
箭头向右结合。中心先接左侧项，再按书写顺序接右侧各项。每接一次，删去签名最左边的参数位。缺参时保留后面的函数，参数过多或类型不合时报错。实体的细分类别由词义约束，类型检查不会替你判定一条鱼能否读书。
>wi migu | 片段，R 接受 wi 后剩 N。|片段
>na wi migu ni gafuta | 有一个我听见的对象在跳。
如果性质被一元命题算子 F 修饰，所得性质为 λx.F(P(x))。例如“曾经是教师”仍可用于指人。这个规则要求两边已能定型。
##量词与辖域
只有本组填完得到 p 时，e 位才会接纳 N 或 Q。把 N 转为“某个 N”，把 Q 放到接收它的谓述之外。按参数次序从外到内套入，已经封闭的组不会被稍后加入的量词重新排序。
|词|A 为限制，B 为主述
|dagi|∀x(A(x) → B(x))，A 为空也成立
|doti|∃x(A(x) ∧ B(x))
|puti|¬∃x(A(x) ∧ B(x))
|titi|恰有一个 x 同时满足 A 和 B
|tapa|满足 B 的 A 比不满足的 A 多
|gida|对该类作概括，容许例外
|tiho|ιx.A(x)，要求语境能确定唯一对象
|medu / loli / tali|交集的大小等于、至少、至多指定数量
|tadu / lodu|交集的大小严格大于、小于给定数
|tahe / lohe|语境标准下数量大、非零且数量小
|dutihe / taheso|把恰有 n 个或至少两个 A 组成的子集作为一个对象
数词在中心位置可直接表达精确数量。tidegi 不限制对象的种类。damaye 对域中的任何对象都真。
>na geka dupa ni mifepi | 恰好两只鸟唱歌。
>wi bapo na geka dupa | 我在找两只鸟。计数留在目标描述中。
bapo、bado、maba、tebegi、hite、besuhi、baluhi 的目标位把量词封装成 dula 描述。这里的对象可以只存在于设想中。直接给 e 时按该项取指。luhu 调序时目标位随之移动。
##逻辑连接与缺位
|词|读法
|pufe|¬P
|dafe / sofe|各项全真 / 至少一项真
|suke / mefe|P → Q / P ↔ Q
|tiso / hepu / sopu|异或 / 与非 / 或非
|pukeko / soko|¬Q → P / 反事实条件
|gidahe / gidaso|同一对象具备全部 / 至少一种性质
|ludahe / ludaso|同一对对象满足全部 / 至少一种关系
|luhu / luwi|R(y,x) / R(x,x)
|lufolu|∃z(R(x,z) ∧ S(z,y))
|giluli|A(x) ∧ Q(λy.R(x,y))
|daluko|∀y((B(y) ∧ R(x,y)) → S(x,y))
heho 令一个主项统管多组关系和宾语。只有主项共享，动作的实例各自独立。holugi 以一个局部标签标出要留空的位置。同名的外层标签在局部暂时不可见。
>na ye titi ni heho gado tule migu geka | 恰有一个人既带着信又听见鸟。
>ye u dagi na hoti holugi na hoti safu hoti | 人人都帮助自己。
##谓述与实例
普通谓述包含一次由 r 标记的成立实例。wi dosa kiya 可读作 ∃x(门(x) ∧ ∃r 打开(r,我,x))。两个谓述共享参与者并不保证共享 r。
>wi dosa togi ni pisalu dowafi yo | 我打开了这个东西，动作发生在某个房间。
gipili 给同一个 r 加性质。pisalu 把 r 填入角色关系的首位。piho 把谓述变成以 r 为参数的性质，便于计数、引入或定指。否定与普通合取本身没有可取出的单一实例。helidu 分别统计关系两端，ludupi 额外要求共享 r。
##绑定、条件与段落
kiho 把满足限制的对象绑定到标签。公式可写成 ∃x(A(x) ∧ B(x) ∧ …)，后续可及范围内该标签均读为 x。不得覆盖仍然有效的标签。普通 doti 不分配公开标签。suho 只尝试接续上句直接谓述的单一候选，人称项不参与竞争。可用 lataho 选定话题，段界清空候选。
>na geka kiho hoti ni mifepi ni suke na wi migu hoti | 若一只鸟唱歌，我就听见它。
合取从左向右传递标签。条件前件引入的对象可在后件使用，离开条件后失效。若前件引入 x，整句读作 ∀x(前件 → 后件)。否定、析取、模态、转述和普通量词的内部标签在各自边界收回。全称限制里引入的见证在强读法下逐一检验。dahedo 允许为每个限制对象选择一组使主述成立的见证。语篇最外层用存在量词闭合留下的引入项。
##时间、体与情态
发话基点为 S，当前参照点为 T。lase 和 tose 分别取二者。suse 与 kese 在 T 之前或之后引入一刻，并在该刻评价正文。dasuse、dakese 要求每一刻成立。tiseso 指定时点，sefoti 和 sefoda 分别取区间中某时与所有时刻。存在时间内可引入标签到下文。
>na yu mifepi ni pifo ni suse | 过去有一刻你正在唱歌。
体算子区分事件的观察方式。pidade 整体观察，pifo 观察其过程，guse 关心已有完成，gukepi 关心结果延续。pubo 表示先前成立、现在不成立。用嵌套顺序区分观察点和事件。
fupi 与 koti 读作 ◇ 和 □。kosafu 与 kosako 显式指定依据。知识、规范、愿望与环境提供不同的可能情况。来源标记只说明依据。其余具名算子以词典的意义作为解释条件，保留在公式中。
##名称、转述与话轮
oMira 指 tutiho 作用于文本 Mira 的结果。eMira 只取这串字符。a 前缀在应用时按位置获得签名。借词和本土词分开取义。引号中的内容不作句法分析。
lahu 开一层转述，lale 还指明听者。howi、hoyu、hose、hositi、hosapi 在最近一层取说者、听者、时间、地点和发话实例。hotabo 外移一层。转述不直接改变本轮的 wi 和 yu。
>oMira lale yu na howi gado tule | 米拉告诉你，她带着一封信。
bafe 问真假，bagi 问对象，bahelu 问一对对象，baso 问选择。bayu 请求，koyu 命令，wiko 承诺。a 的结果作为话轮排列，不能直接当真值合取。解析器提示常见应答的对应轮次。勾选轮换时，双人对话的偶数轮互换 wi 和 yu 的解释。
>yu gado tule ni bafe. fefe. | 你带信了吗？带了。
##数量、集合和函数
十进数字依次是 duge、duti、dupa、dumu、dufo、dudo、duhe、duku、dusa、dubi。dulufi 顺序拼接，tutidu 插入小数点。heta、hegu 可接多项。比较链共享相邻项，pume 检查任意两个不同位置。figihe 枚举集合，gikihe 从性质建集，hegi 把集合转回成员性质。
>dupa heta dumu ni meti dudo | 二加三等于五。
>duti dulo dupa lome dufo | 一小于二，二不大于四。
>na hoti hohu na hoti heta duti ni ni hudomo dupa ni meti dumu | 把加一函数用于二。
hohu 把表达式中标签的位置抽成 U，hudomo 执行函数应用，keluhu 复合函数。公式展示组合和辖域，数值、真值与现实指称留给模型判定。`
};
if(typeof module!=='undefined')module.exports=Material;
