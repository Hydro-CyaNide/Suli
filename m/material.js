'use strict';
const Material={
learn:`#从一句话开始
本土两词紧缩时连写，其他词间留空格。本土实词的第一拍重读，结构标记轻读。先读绿色例句，再对照下方的规则。点例句可以查看推导，点练习可以展开答案。
##一　谁对谁做什么
>yu migu wi | 你听见我。
wi 是我，yu 是你。两项以上的组以第二项为中心。先读中心 migu（听见），再把左边的 yu 放进“谁听见”，把右边的 wi 放进“听见谁”。
>wi migu yu | 我听见你。
migu 要两个对象。词典记作 R，即 e → e → p。e 表示一个对象，p 表示可以判断真假的命题。每填一个位置，就沿箭头前进一步。
>wi leki tule yu | 我把一封信给你。
leki（给）要三个对象，依次是给予者、物品、接收者。中心仍在第二位，三个对象按从左到右的顺序填入。tule 表示信件，这里读成“一封信”，第三课会说明原因。
?写出“你把一本书给我”。书是 tuhe。|yu leki tuhe wi|先填 yu，再依次填 tuhe 和 wi。把后两项交换就改变了谁收到什么。
##二　一组只占一个位置
>na yu mifepi ni bafe | 你唱歌吗？
mifepi 是唱歌。na 开组，ni 闭合最近一层。里面的 yu mifepi 是一个命题，外面只剩两项。中心 bafe 把这个命题变成是非问，结果属于交际行为 a。问句也用句号收尾。
>yu mifepi ni bafe | 你唱歌吗？
没有未闭合的 na 时，ni 把句首到这里的全部顶层项收为一组。这个动作叫回括，前面至少要有两项，后面还要有新项。
>wi hido na yu mifepi | 我知道你唱歌。
hido（知道）接知情者和命题。到句末，未闭合的组自动收尾，所以上句末尾可补 ni。句号、换行、独立的 ne 都能结束一句话。
?把“我听见你”变成问题。|wi migu yu ni bafe|先写陈述，再回括提问。完整写法为 na wi migu yu ni bafe。
##三　性质、量词与两词紧缩
>geka mifepi | 有鸟在唱歌。
geka（是鸟）和 mifepi（唱歌）都属于性质 N，即 e → p。这里唱歌者的位置要求一个对象，填完又正好得到命题，便给 geka 补上表示存在的 doti。读作 ∃x(鸟(x) ∧ 唱歌(x))。∃ 表示至少有一个，∧ 表示两项都成立。
>na geka dagi ni mifepi | 每只鸟都唱歌。
dagi 表示每个。geka dagi 得到量词 Q，接一个性质便成为命题。这里读作 ∀x(鸟(x) → 唱歌(x))，即任取一个对象，只要它是鸟，它就唱歌。
>gekaidagi mifepi | 每只鸟都唱歌。与上句完全同义。
两词组 na A B ni 可缩写为 AiB 或 AuB。B 仍是中心。只看前词 A 最后一个元音，后词的读音和意思都不影响选择。
|A 的词尾|连接元音|紧缩写法|展开写法
|a、o、u|i|gekaidagi|na geka dagi ni
|e、i|u|tuheudoti|na tuhe doti ni
>wi gado tuheudoti | 我带着一本书。tuhe 以 e 结尾，选 u。
连接元音和两词连写，独占一拍，永不重读。前后两个词各自保留首拍重音。gekaidagi 读 ˈge.ka.i.ˈda.gi，yeudagi 读 ˈye.u.ˈda.gi。相邻元音分读，不合成双元音。A、B 必须各是一个本土实词，可以是合规的派生词。不能直接接名字、借词、引文或整组。左项为音译词时另用分写的 i，见第八课，不能把同一个词夹在两个连接元音之间。要收三项就用 na … ni。
?教师是 lehiye。用紧缩写“每位教师都唱歌”。|lehiyeudagi mifepi|lehiye 以 e 结尾，选 u。展开就是 na lehiye dagi ni mifepi。换成 puti 则表示没有一位教师唱歌。
##四　哪一个量词管哪一段
>na lehiye dagi ni gado na tuhe doti | 每位教师都带着至少一本书。
gado（携带）先接携带者，再接物品。第一个量词管得最宽。先选教师，再给这位教师找书，换人时可以换书。用 x 指教师、y 指书，量词顺序为 ∀x ∃y。
>na tuhe doti ni na gado luhu ni na lehiye dagi | 有一本书，每位教师都带着它。
luhu 交换二元关系的两个位置。中心现在是整组 gado luhu，先接物品，再接携带者。于是先定一本书，再看所有教师，得到 ∃y ∀x。
doti 允许多于一个。puti 表示零个，titi 表示恰好一个。把“没有人唱歌”和“并非每人都唱歌”分开，后一句仍容许有人唱歌。
?若恰有两位教师，各只带一本书且两本不同，哪句为真？|na lehiye dagi ni gado na tuhe doti|只有第一句为真。第二句需要一本共同的书。
##五　从关系得到性质
>wi migu | 我听见的……（片段）|片段
migu 需要两个对象。填入 wi 后只剩宾语位置，得到性质 λx.听见(我,x)。λx 表示留下一个位置，稍后把传入的对象放到每个 x 处。
>na wi migu ni mifepi | 我听见的某个对象在唱歌。
>wiumigu mifepi | 和上一句相同。wi 以 i 结尾，选 u。
也可以用轻读的 no 标出空位。把 no 放到想问的位置，ni 收起整组，bagi 问哪个对象能填进去。
>no safu wi ni bagi | 谁帮我？
>wi safu no ni bagi | 我帮谁？
>no safu wi ni bayu | 请帮我。
换掉末尾的算子，就能把问句改成请求。bayu 请听者做，hema 邀双方一起做，wiko 表示说话人答应做。no 本身不指定人称。
>no tube tule ni wiko | 我答应写信。
>yeudagi na no safu no | 人人都帮助自己。同一组的两个 no 指同一个人。
>na geka gime na wi migu ni ni mifepi | 有只被我听见的鸟在唱歌。
gime 让两个或更多性质共用同一个对象。这里要求同一个 x 是鸟、被我听见、正在唱歌。两个 ni 分别关闭 wi migu 和外面的性质组。
?怎样说“有只黑鸟在唱歌”？黑是 pupote。|na geka gime pupote ni mifepi|黑和鸟共同描述唱歌者。这里组内有三项，不能用一个连接元音包住整组。
##六　否定放在哪里
>yu mifepi ni suse ni pufe | 过去没有一刻你在唱歌。
>yu mifepi ni pufe ni suse | 过去有一刻你没有唱歌。
suse 表示在参照时间以前的某一刻成立，pufe 否定它接到的命题。每个 ni 都把已经读完的部分收起来。第一句是 ¬∃t，第二句是 ∃t ¬。如果昨天你上午唱歌、下午没唱，第一句假，第二句真。
>wi migu yu ni pufe ni fupi | 我有可能没听见你。
fupi 表示可能，koti 表示必然。和时间一样，最后套上的算子管到整个内层。先否定再说可能，得到 ◇¬P。
?怎样表达“我不可能听见你”？|wi migu yu ni fupi ni pufe|否定包住可能，得到 ¬◇P。两句都用了同样的词，区别在作用次序。
##七　跨句还说同一个
>wi migu geka. suho mifepi. | 我听见一只鸟。它在唱歌。
suho 只接续紧邻上句。这里跳过人称词 wi，留下鸟。若有多个候选，给想继续谈的对象加 lataho，或用明确标签。段界会清空接续。
>geka kegato dogekailataho. suho gafuta. | 鸟追猫。猫跳了起来。
>wi migu gekankiho. gekanhoti mifepi. | 我听见一只鸟。那只鸟在唱歌。
普通性质 X 接 nkiho 会引入一个对象。Xnkiho 等于 na X kiho Xnhoti ni。词干、n 和后缀连写，整个 Xnhoti 是标签。单说 hoti 指另一个标签。
>wi poguiheho dogekankiho folikankiho. dogekanhoti geyo. folikanhoti tagapi. | 我看见一只猫和一只狗。那只猫在睡觉，那只狗在跑。
poguiheho 展开为 na pogu heho ni。heho 在这里让两个宾语共用“我看见”。猫和狗都能接着讲，用带词干的标签就能分清它们。
六个内置标签依次为 hoti、hopa、homu、hofo、hodo、hohe。只有第一个有上述引入简写。不同标签可以碰巧指向同一对象。用 nane 开段、neni 收段。na 和 ni 只在句内分组。段内新标签在段尾失效。
多段本土词用 -n- 连写。n 贴前段，后一段首拍有次重音。wopade-n-dipugi 表示肾脏疾病，读 ˈwo.pa.den.ˌdi.pu.gi。作为一个词，它也能在末尾加标签，后缀本身不重读。
>wi pogu wopade-n-dipuginkiho. wopade-n-dipuginhoti dipugi. | 引入复合词所指的对象，再用完整标签回指。
>nane. wi migu gekankiho. gekanhoti mifepi. neni. | 我听见一只鸟。它在唱歌。段落结束后，不能再用这个标签接着指它。
?为鸟明确使用第二个标签，再说它唱歌。|wi migu na geka kiho gekanhopa. gekanhopa mifepi.|引入时写 kiho 和完整标签。第二句照写标签，不能简写成 hopa。
##八　名字、原话与转述
o、e、a 和 i、u 一样永远轻读。前缀和音译词体连写，重音落在词体第一拍。oMira 读 oˈmi.ra，eMira 读 eˈmi.ra，aMira 读 aˈmi.ra。oMira 指名叫米拉的对象，eMira 指文本 Mira，aMira 把 Mira 借作实词，由所在位置决定用法。
音译名有几段，就用 -u- 在一个词内分开。oMira-u-Li 读 oˈmi.ra.ʔu.ˌli，只在开头加一次 o。要把整个名字与后面的动词收成一组，单独写 i，轻读 ʔi。
>oMira-u-Li i pogu mifepi | 米拉·李看到的某个对象在唱歌。
简称和编号放在方括号中。[DNA] 是文本，o[WHO] 用名称指对象，a[PCR] 在句中借作实词。一个纯大写简称可短读，如 dei nei aha。完整拼读用 nau 开头、noi 收尾。
>[A] tuti | A 是字母。
>[pH] pume [PH] | pH 读 nau li pei hei noi，li 只让下一个字母小写。
>[A01] tudu ni meti 3 | A01 有三个字符。0 不省略，读 nau aha ge ti noi。
>oMira lasatu 「yu mifepi」 | 米拉说出了“yu mifepi”这句话。
lasatu 直接接原话。引号里的词不作语法分析。需要保留空格和拼写时，用 nuo「Mira Lin」取名、nua「Mira Lin」借用、nue「Mira Lin」取文本，最后一种也可只写引号。
>oMira lahu na howi mifepi | 米拉说自己唱歌。
>oMira lahu na wi mifepi | 米拉说我唱歌。
lahu 接说者和命题。howi 回到最近一层被转述的说者，hoyu 指该层听者。wi、yu 仍指当前话轮的双方。报告某人说过一句话，不保证话的内容为真。
?怎样问“米拉说她自己唱歌吗”？|oMira lahu na howi mifepi ni ni bafe|第一个 ni 结束被引内容，第二个 ni 回括整个报告，再用 bafe 提问。
##九　领属、性质与动作
>wiububu ta tagase | 我吃饭很快。
wiububu 是 wi bubu（我吃饭）的紧缩式。把这一整项交给第二项 ta，再填 tagase（快）。ta 把程度提高到“很”。不用紧缩时，先用 ni 收起吃饭这件事。
>wi bubu ni ta tagase ni mase | 我平时吃饭很快。mase 表示习惯。
>wi bubu ni me tosupo ni ta tagase | 我昨天吃饭很快。me 只给这次动作加上“在昨天”，ta 只加强“快”。
do、me、ta 都是单独重读的实词。先按平常的规则分组，再看左边是什么。me 和 ta 左边是性质，就描述同一个对象。左边是一件事，就描述那次动作。连续写几个性质时，ta 会让每一项都带上“很”。
>dogeka ta lote fepo ni geyo | 一只很小又很漂亮的猫在睡觉。
>wi papi togi ni me mapi tosupo | 我昨天故意切了这个。两个性质都描述同一次切割。
?怎样说“黑猫快速地吃鱼”？黑是 pupote，吃是 buki，鱼是 woka。|dogeka me pupote ni buki woka ni me tagase|第一个 me 限定猫，第二个 me 描述吃鱼这件事。后一个 ni 收起前面的整个谓述。
>dogeka do wi ni gafu na folika do yu ni ni suse | 我的猫踢了你的狗。
do 左边写被领属物，右边写所有者。dogeka do wi 是我的猫，folika do yu 是你的狗。末尾第一个 ni 关闭宾语组，第二个 ni 收起整个踢狗事件，suse 指明事情发生在过去。
>wi pogu ye. dogeka do suho ni geyo. | 我看见一个人。他的猫在睡觉。suho 接续前一句的那个人。
>wi pogu na folika do nuo「小明」 | 我看见小明的狗。用 nuo 引入原样书写的名字。
>wi pogu na tuhe do wiufeluye | 我看见我朋友的书。
wiufeluye 展开为 na wi feluye ni，表示和我是朋友的人。朋友关系用 feluye，书的归属用 do。这里的朋友可以是我的某一位朋友。
>wi pogu na tuhe do na wiufeluye dagi | 我看见一本我的每位朋友都拥有的书。dagi 只管所有者。
>dogeka do wi ni gafu na folika do yu ni ni me mapi ni suse | 我的猫故意踢了你的狗。mapi 修饰踢的动作。
需要同时给对象加关系和值时用 gime。给动作加工具、地点等角色时用 pime。
>dogeka gime pupote fepo ni geyo | 有一只漂亮的黑猫在睡觉。
把 gi 想成对象，pi 想成一次动作，me 表示“同一个”。gime 在说哪一个对象。这里先说猫，再加黑、漂亮，三个性质共用一个对象。
>wi tupo na tuhe gime lataga yu dowafi towa | 我读一本关于你、放在这里的书。
也可以两两一组。lataga yu 是“关于你”，dowafi towa 是“位于这里”。先说关系，再说它连接的对象。两组都在说这本书。
>wi delofi ni pime lomeya sigisi | 我拿一块石头当椅子坐。
lomeya 是“椅子”，sigisi 是“石头”。两个词都是性质。放在 pime 后面，前一个说充当什么，后一个说由什么来充当。石头只在这次坐的时候充当椅子，平时仍可以是块石头。
>wi papi togi ni pime ya paya wa towa | 我在这里用一把刀切这个。
ni 收起 wi papi togi。pime 后面每两项读成一对。ya 是工具，paya 是刀，合起来说“一把刀充当工具”。wa 是地方，towa 是这里，合起来说“这里是地点”。两对都属于同一次切割。
>no tupo tuhe ni pime wa towa ni hema | 咱们在这里读书吧！
先把地点加到读书的动作上，再让 hema 提议大家一起做。只说“一起走吧”时，hegapi 已经是性质，直接说 hegapi hema 即可。
>wi papi togi ni pime paya ya | 我拿一件工具当刀切这个。顺序调换后，只断言它是工具，在这次切割中当刀用。
>wi papi togi ni pigi mapi tosupo | 我昨天有意切了这个。
pigi 专门修饰实例。把上句的 pigi 换成 me，意思一样。用 ni 收好一组，再接 pime，就能给同一次动作补角色。
>wi papi togi ni pigi mapi ni pime ya paya wa towa | 我有意用一把刀在这里切这个。
>wi papi togi ni pigi mapi ni pufe | 我没有故意切这个。先说明什么叫故意切，再否定整件事。
?怎样说“我在这里用那个东西打开这个”？打开是 dosa，那个东西是 pegi。|wi dosa togi ni pime ya pegi wa towa|ya pegi 说明工具是那个东西，wa towa 说明地点是这里。只有一个打开实例。
##十　数数、读数与排名
>geka 12 mifepi | 恰好十二只鸟唱歌。
>geka duntipa mifepi | 同一句的拼读。十二读作 ˈdun·ti·pa。
一个数占一个位置。写 12 或 duntipa 都可以。dun 是一拍，n 收在韵尾。后面逐位读，ti 是一，pa 是二。整词只重读开头，分拍点不用写。单个数字用 du 加一拍。
|数值|0|1|2|3|4|5|6|7|8|9
|数字拍|ge|ti|pa|mu|fo|do|he|ku|sa|bi
|单独读|duge|duti|dupa|dumu|dufo|dudo|duhe|duku|dusa|dubi
>2026 meti dunpagepahe | 二〇二六。中间的零也读出来。
十、百、千、百万常用 taki、tapaku、tamuku、taheku。把非负整数放在两个性质之间，就是“恰好有这么多个”。在数前加 loli 表示至少，tali 表示至多。
>geka taki mifepi | 恰好十只鸟唱歌。
>geka loli 12 mifepi | 至少十二只鸟唱歌。
>3.05 meti na 305 mepa 100 | 三点零五等于三百零五除以一百。3.05 读 dun·mu·tu·ge·do。
>3/4 meti na 75 padu | 四分之三等于百分之七十五。3/4 按分子、me、分母读。
>-3.05 dulo 0 | 负三点零五小于零。so 放在 dun 后面。
>2e8 meti na 2 hegu na 10 duguku 8 | 二亿读 dun·pa·ta·sa。ta 后面是十的指数。
把“有三个”和“排第三”分开。第3 读 dunfimu。已知序列用 fiki 取项。要从一类对象中排名，则用 gifi，依次给出类别、名次和“谁排在谁前面”的关系。
>togi fiki 3 | 这个序列的第三项，下标从一开始。|片段
>wi pogu na geka gifi 3 na lote tafidu | 我看见一只按从小到大排第三的鸟。恰有两只鸟比它小。
若两只鸟并列第二，下一只排第四。找第三名时可能一只也找不到。
?恰好二十六只鸟唱歌，用数词怎样写？|geka dunpahe mifepi|也可以写 geka 26 mifepi。dun·pa·he 中的 n 必须保留，dupahe 是有理数集。
##速记
|读到|先做什么
|两项以上的组|找第二项，再从左到右填位置
|na 和 ni|先闭最近一层，无层可闭时才回括
|字母串|[A01] 按字符拼读，保留大小写、符号和前导零
|词内分段|本土用 -n-，音译用 -u-。音译左项与后词紧缩用独立的 i
|本土紧缩|前词尾 a、o、u 用 i，尾 e、i 用 u。连写分读，连接元音轻读
|no|轻读，留出实体位。同组同指，跨组共指用显式标签
|缺一个对象的关系|当作性质
|实体位置上的性质|整组得到命题时补存在量化，目标位保留描述
|两个量词|同组中先出现的管得更宽
|句尾接 ni 和算子|把算子作用到前面的整组
|nane 和 neni|开始和结束一段，收回本段新标签
|a、o、e 加音译词体|前缀轻读，词体第一拍重读
|dun|多位数逐位读。fi 第，so 负，tu 小数点，me 分数线，ta 乘十的幂
|gifi|类别、名次、先后关系，得到按此排位的性质
|X do Y|Y 拥有的 X，所有者可用实体、性质或量词
|X me A B|左项为性质时修饰对象，为谓述时修饰实例
|X ta A B|与 me 同样分组，每项都加“很”
|bubu|进餐，只填进餐者
|gime|给同一对象连续加性质，或成对加关系和值
|pigi|给同一次动作逐项加性质
|pime|给同一次动作逐对加角色和值。任意性质都可充当角色
|pilu|显式把角色性质变成关系，供已知实例使用
|需要接续对象|上句唯一候选用 suho，跨多句用标签
|转述中的人称|wi、yu 看当前话轮，howi、hoyu 看最近一次转述`,
spec:`#语音、词形与句法
素理语·记形差分以重音标记口语实词的词体起点，以空白标记书面词界。词汇取义、规则派生、句法分组分别处理。以下规定以小写拼写示例。
##音段和读法
|拼写|推荐音值
|a e i o u|/a e i o u/，各自清晰，非重读拍不省元音
|p b　t d　k g|/p b　t d　k ɡ/，成对区分清浊
|m n　s f h l|/m n　s f h l/，l 为边音
|w y|/w j/，只放在元音前
|外来 z r v j|/z r v dʒ/，r 可以闪音或近音实现
|外来 ts sh ch|/ts ʃ tʃ/，优先读为一个音
本土实词的基本音节为辅音加元音。wu 和 yi 不用。n 起首的五拍留给结构层，余下 63 拍见部件表。辅音前的 n 可随发音部位读成 [n]、[ŋ] 或 [ɲ]。本土紧缩时相邻的元音分别读出，必要时以轻微喉塞分开。
do、me、ta 独立成词时各重读一拍。wiububu ta tagase 读 ˈwi.u.ˈbu.bu ˈta ˈta.ga.se。数词内部的 do、me、ta 仍分别表示数字五、分数线和指数标记。完整拼读界标内依拼读表解读。
本土实词首拍重读，其余各拍完整轻读。结构标记和 a、o、e 前缀永不重读。相邻词如容易听混，可在词间短停。ˈwi.yu 表示包括听者的我们，ˈwi ˈyu 是两个位置。教学用的点与重音号不输入解析器。
##词与部件
单段本土词长一至四拍。可单独成词的十一拍为 do 领属、me 修饰、ta 高程度、wa 地方、we 机器、wi 我、wo 水、ya 工具、ye 人、yo 房间、yu 你。多拍词连写，整词取义。每一拍有核心概念，词条另给出一字提示。部件组合不自动赋予一个新词资格。
|通道|主动 pi|结果 gu|器官 de
|po 光|popi 看向|pogu 看见|pode 眼睛
|mi 声|mipi 聆听|migu 听见|mide 耳朵
|fa 气|fapi 嗅闻|fagu 闻到|fade 鼻子
|bu 口|bupi 品尝|bugu 尝出|bude 嘴
具象联想只帮助回忆。例如 poya 眼镜、lopoya 显微镜、lupoya 浏览器共享视觉和器具这两拍。词义与论元顺序查整词。看见不要求有意注视。
##有规则的词内派生
本土复合词用 -n- 连接两个或更多已登记的普通单段实词，不能使用数词、标签或专用算子作词段。n 作前段韵尾，不另占拍。第一段首拍主重读，其余各段首拍次重读。整词只有一个类型和一套论元，不自动解释成各段性质的交集。一般术语可先限定后类别，物种名称可按属名、种加词排列。只有登记后的整词才可直接使用。
>wopade-n-dipugi | 肾脏疾病。wopade 和 dipugi 分别提示肾脏和疾病类别。|片段
wopade-n-dipugi 读 ˈwo.pa.den.ˌdi.pu.gi。引入式 wopade-n-dipuginkiho 读 ˈwo.pa.den.ˌdi.pu.gin.ki.ho。词内分段符带横线，标签后缀直接连写在整个词干末尾。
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
a、o、e 各占一拍，和 i、u 一样永不重读。重音落在紧随其后的音译词体第一拍。词体至少有一个音节核，不设拍数上限。仅首音节可无声母。非首音节仍可以单元音作韵核，但核前必须有辅音。oAmi 读 oˈa.mi，轻读的 o 与重读的 a 各自成拍，不合并为双元音。oMira 读 oˈmi.ra，aLumi 读 aˈlu.mi，eMira 读 eˈmi.ra。允许辅音连缀，y、w 只紧邻核。核为单元音或 ai、au、ei、eu、iu、oi、ou、ui。双元音算一拍。尾辅音可补 e。t-s、s-h 用短横分读。n 在音译中属于词体。
多段音译只在开头写一次 a、o 或 e。用 -u- 连接各段，读轻拍 ʔu，喉塞起音不能省。各段独立满足音译规则，可以元音起首。首段首拍主重读，其余各段首拍次重读。整个词占一个位置。每个 -u- 表示名称中的一个空格，需保留其他分隔符时用 nu。
>eMira-u-Li meti 「Mira Li」 | 多段文本和原样文本相同。
>oMalika gado tule | 马莉卡带着一封信。
>wi aLumi yu | 在句中借用一个二元关系。
空格有意义。wi aLumiyu 会借入另一项一元性质。需要保留拼写、空白和标点时用 nu 系列。普通词不分大小写，专用串保留大小写。引号按层配对，反斜线转义引号和反斜线本身。只有文本可空。
口引把十一个单拍词之一独立读两次作界标，选择正文中未独立出现的词。每边只去掉一个分隔空白。界标匹配忽略大小写。正文中的句号、ne 和换行都不切句。
>nuo wo Mina Lin wo mifepi | 用 wo 围出含空格的名字。
##组合程序
|形式|作用
|A B C D|以 B 为中心，依次接受 A、C、D
|na A B ni|显式组，算一个位置
|A B ni F|回括为 na A B ni F
|AiB|A 收 a、o 或 u 时紧缩
|AuB|A 收 e 或 i 时紧缩
|no R B 或 A R no|给二元关系留出主项或宾语，整组得到性质
分组从左至右。na 开一层，ni 先闭最近一层。无层可闭时收拢句首至此的全部顶层项，至少两项，且后面必须有新项。到句末自动闭合尚开的组。显式组容许一项，空组非法。组的结果可以再作另一组的中心。本土紧缩元音与两词连写，单独轻读一拍。两端各保留原重音，如 wiumigu，读 ˈwi.u.ˈmi.gu。只接两个本土实词（含数词和合规派生词），不能连用或连接引文、音译词、整组。解析器也接受本土紧缩的旧分写。
左项若是音译词，紧缩只用分写的 i，读轻拍 ʔi，与前词保持喉塞分隔。右项可为一个本土实词或音译词。若只有右项是音译词，或任何一项是字母串、原样串、引文或组，使用 na … ni。紧缩不能连锁。
>oMira-u-Li i pogu mifepi | -u- 在名字内部，i 把名字和 pogu 收成一组。
>aLumi i dagi geyo | 音译词以 i 结尾仍用独立 i。
>na geka dagi ni mifepi | 显式分组。
>gekaidagi mifepi | 紧缩得到同一组。
>wi gado tule ni kese | 先合成命题，再标将来。
no 单写、轻读，只能填实体位。它不能单独成组、作中心、作绑定标签或参加两词紧缩。每组只看直接属于本组的 no。同组多个 no 共用一个空位，子组的 no 独立绑定。填入同一个局部变量后，这一组须构成命题。抽象后的性质要继续使用才能成句。
>no doliki kiyaitiho ni bayu | 请关上那扇门。
>no dogaki togi towa ni koyu | 把这个带到这里来！
>wi pogu na dogeka gime na no safu yu | 我看到一只帮你的猫。空位所在的子组修饰猫。
##领属与连续修饰
do、me、ta 和其他中心词一样占第二项。左项可以是一个词、紧缩式或完整子组。把左边的动作收成一项再加状语。三个词都能参与两词紧缩。
|形式|左项与结果|含义
|X do Y|N → N|所有者 Y 只占一项，可为实体 e、性质 N 或量词 Q
|X me A B …|N → N|使同一对象同时满足所列性质
|P me A B …|p → p|给 P 的同一实例增加性质
|X ta A B … / P ta A B …|同 me|每项先用 taduta 加强，再按 me 合并
>dogeka do wi ni dagi ni geyo | 我所有的猫都在睡觉。先限定猫，再加全称量词。
>wi pogu na wi dogekaido | 我看见我的猫。dogekaido 先给 do 填入 dogeka，留下所有者位。
>wi pogu na budogi do na folika do wiufeluye | 我看见我朋友的狗的食物。内层先确定狗，外层再说明食物归谁。
do 表示拥有。朋友、亲属、部分与整体等关系用各自的谓词。do 本身不表示唯一，需要唯一性时在整个描述外加 tiho。
>dogeka me pupote ni buki woka ni me tagase | 黑猫快速地吃鱼。两个 me 的左项类型依次是 N 和 p。
>wiububu ta tagase ni pime wa towa | 我在这里吃饭很快。地点仍属于这次进餐。
>no bubu ni ta tagase ni bagi | 谁吃饭很快？沿用实例修饰的空位规则，先修饰进餐，再抽象出进餐者。
me 和 ta 的右项都是性质。每项可用单词、紧缩式或子组。ta 适用于可分程度的性质，具体是否合适由语义判断。要单独加强某项，可分组或用 taduta。否定、习惯和时态仍在外层处理。命题没有可提取的单一实例时不能直接用这两个词修饰。
gime 从一个性质出发，结果仍是性质。pigi 和 pime 从可取实例的谓述出发，结果仍是谓述。一个括起的组只占一个位置。
|结构|读法
|X gime N₁ N₂ …|同一个对象逐一满足所有性质
|X gime R₁ V₁ R₂ V₂ …|把同一对象填进各关系的第一位
|A pigi N₁ N₂ …|各性质直接描述 A 的实例
|A pime K₁ V₁ K₂ V₂ …|每两项一对。K 表示角色或关系，V 表示值
|A pigi N ni pime K V|先加性质，再给同一个实例加角色
gime 由第一项定模式，组内不混排。pigi 至少接一个性质。pime 至少接一整对，永远按位置配对。两个相邻的性质在 pigi 后各自修饰实例，在 pime 后是角色和值。早期写成 pime mapi tosupo 的“昨天有意”现写 pigi mapi tosupo。
K 是性质 N 时，pime 自动把它转成角色关系。K 已是二元关系 R 时直接使用，不再转换。每对各自判断，两类可以连用。V 可为实体 e、性质 N 或量词 Q。裸 a 借词在 pime 的角色位按 N 读，在值位按 e 读。gime 的第一项仍须能明确区分 N 和 R。
>wi bebe ni pime na meya gime lote ni pegi | 我工作时把那个当小桌子。“小桌子”这一整个性质占一个角色位。
>wi papi togi ni pime ya paya sebodu na dumu setabo | 用一把刀切这个，历时三小时。ya 是性质，sebodu 已是时长关系。
pilu 把 N 转成 R。在 pime 内，ya 和 yaipilu 等效。若已用 hoti 指明实例，可写 hoti yaipilu pegi，意思是那个东西在那次充当工具。
角色关系的第一位由被修饰项填入。若已有的关系方向相反，可先用 luhu。角色可以重复，每对都增加条件，后项不覆盖前项。若必须是两个不同对象，另行表达不等关系。
giluhe 固定合并两个性质，还可在同一组接对象。gime 连续接收性质时，第三个性质仍是修饰项。要把所得性质用于对象，可写 togi na dogeka gime pupote。giluli 固定接性质、关系和量词，可以先填前两项，留下量词位。
##句界、段界与感叹
句号、叹号、换行和独立的 ne 切句。问句用疑问算子，输入时不用问号。nane 开段，neni 收段。两者各自划出边界，可带句号，也可用空格与前后句分开。段落可嵌套，必须配对且内容非空。na 和 ni 只用于句内分组。段内可以读取外层仍可见的标签，离段即收回本段标签。段界自身不增加话轮。
ha! 笑，a! 惊讶，ya! 恍然，wa! 赞叹。只有紧跟句号或叹号且独立成句才取短式义。句中 ya 与 wa 仍是工具与地点。
>nane. gekankiho gafuta. gekanhoti mifepi. neni. | 离开这一段后可复用标签。
##数字与序数的词形
数字既可写作数词，也可用阿拉伯数字输入。解析时先还原读法，再按普通词分组。因此 12 和 duntipa 的紧缩元音同为 i，16 和 duntihe 的紧缩元音同为 u。
|数字|0|1|2|3|4|5|6|7|8|9
|拍|ge|ti|pa|mu|fo|do|he|ku|sa|bi
单个数字读 du 加数字拍。10、100、1000、1000000 优先读 taki、tapaku、tamuku、taheku，也可用 dun 逐位拼写。其他多位整数在 dun 后逐位读。dun 是带韵尾的重读首拍，不是可单用的词。生成的数词不受四拍限制，不能再接 -n- 派生。
|词内结构|书写|读音示例
|dun 加多位整数|305|dunmugedo
|fi 加正整数|第12 或 #12|dunfitipa
|so 加数值|−3 或 -3|dunsomu
|tu 隔开整数和小数部分|3.05|dunmutugedo
|me 隔开整数分子和正整数分母|3/4|dunmumefo
|ta 后接十的整数指数|1.2e-5|duntitupatasodo
除普通单个数字外，表中各结构共用一个 dun 头。序数独立成词。其余可先标负号，后接整数、有限小数或分数。科学记数只允许整数或小数作系数，指数为负时在 ta 后再加 so。e 也可大写。正指数可省略加号。百分数在数值后另写 padu。
整数部分至少一位，多位整数不写前导零。小数点两侧须紧邻数字，小数部分保留所有零。句末的点仍分句。两句连写时，如 3.05 meti 3.05. 2 dulo 3. 仍按两句读。斜线两边不留空格，分母不能是零。序数从 1 开始。编号、版本号等原样串可用「007」或「1.2.3」。
>12isodu dulo 0 | 按 duntipa 的尾音选 i。
>16usodu dulo 0 | 按 duntihe 的尾音选 u。dutihe 是指定数量的群体。
##形式速查
|单位|允许的构成
|本土词|登记词，或一次合格的 n 派生
|原子|本土词、音译词、字母串、原样串、实体空位 no、紧缩或显式组
|组|一个或多个原子，依回括规则补全
|句|组加可选句界，结果为 p 或 a
|段落|nane 加非空内容，再接 neni，内部允许嵌套
|篇|一个或多个句子或段落
解释时先确定词界与分组，再查签名和作用域。语调、联想、世界知识都不能改写分组。
##字母、简称与编号
方括号内的大小写、前导零和符号都是内容。[A] 表示字母 A，读 aha。句中直接写 aha 会按 a 加 ha 音译。单个字母也要写方括号。两个字母串之间留空格。
|形式|所指|完整拼读
|[DNA] 或 e[DNA]|文本「DNA」|nau dei nei aha noi
|o[WHO]|以 WHO 为名的对象|nuo nau wei hei oho noi
|a[PCR]|借作实词，由所在位置定类型|nua nau pei tsei rei noi
完整拼读以 nau [nau̯] 开始，noi [noi̯] 结束。两者各轻读一拍。N 读 nei [nei̯]。名称和借词在 nau 前加 nuo 或 nua，口引另按十一种单拍界标分隔。解析器接受方括号或按拍分写的完整拼读。用拼读页可把无空格的读音转写还原成方括号。
>nau li pei hei noi meti [pH] | 拼读还原同一个文本。
只有独立的纯大写文本串可在口语中短读。如 [DNA] 可直接说 dei nei aha。相邻字母名连成一串，不依停顿区分两个简称。连续说 [DNA] [RNA] 时，用 nau dei nei aha noi nau rei nei aha noi。边界可能混淆时一律完整拼读。
|字母|读法|字母|读法|字母|读法
|A|aha|J|jei|S|sei
|B|bei|K|kei|T|tei
|C|tsei|L|lei|U|uhu
|D|dei|M|mei|V|vei
|E|ehe|N|nei|W|wei
|F|fei|O|oho|X|ksei
|G|gei|P|pei|Y|yei
|H|hei|Q|kwei|Z|zei
|I|ihi|R|rei||
字母名保留首拍重音。元音名读两拍，如 ˈa.ha。辅音名的 ei 合读一拍。C、Q、X 分别起于 /ts/、/kw/、/ks/，J 起于 /dʒ/，Y 起于 /j/。这些读音只用于拼读，不加入 63 个部件。
|标记|作用|例子（略去 nau 与 noi）
|li|下一字母小写|pH → li pei hei
|lo|开始连续小写|ph → lo pei hei
|ta|恢复大写|abC → lo aha bei ta tsei
进入一串时默认大写，离开时重置。三个标记都要紧接字母名。大写时不能再切到大写，连续小写中不能加 li 或 lo。数字、符号和上下标保持当前状态。规范拼读只看字母顺序，单个小写用 li，连续两个以上用 lo，下个大写前用 ta。
|字符|0|1|2|3|4|5|6|7|8|9
|读法|ge|ti|pa|mu|fo|do|he|ku|sa|bi
在界标内逐位读，不加 du 或 dun，不用十、百、千的缩读。点在括号内表示字符。a01bC 读 lo aha ge ti bei ta tsei，不计两端界标。
|符号|读法|符号|读法
|-|so|+|ha
|.|tu|/|me
|#|fi|_|lu
|:|ko|上下标|si 下、pu 上
si、pu 只管下一位数字或正负号。连续多位要逐位标。整套拼读支持 52 个拉丁字母、10 个数字、7 个标点和 24 个上下标字符。不合并不同的横线或全角字符。空白、汉字和其他表外字符用 nu 原样引用。方括号不可为空或嵌套。
>[01] pume [1] | 两个编号文本不同。
>[H₂O] pume [H2O] | 下标 ₂ 读 si pa，普通 2 读 pa。
>[Ca²⁺] meti 「Ca²⁺」 | 完整读法为 nau tsei li aha pu pa pu ha noi。
>[3.05] tudu ni meti 4 | 三个数字和一个点，共四个字符。`,
logic:`#从分组到逻辑式
解析器输出带类型的组合结果。公式里的词形按词典解释。字母 x、r、t 后的数码只负责区分变量。这里约定单独写“鸟(x)”时，省略了它所依附的实例。
##类型和应用
|记号|定义|例
|e|对象，也包括文本、数、集合、事件实例等|yu
|p|可判断真假的命题|wolo
|a|一次交际行为|hale
|N|e → p，性质|geka
|R|e → e → p，二元关系|migu
|Q|N → p，广义量词|gekaidoti
|U|e → e，单参函数|tudu
箭头向右结合。中心先接左侧项，再按书写顺序接右侧各项。每接一次，删去签名最左边的参数位。缺参时保留后面的函数，参数过多或类型不合时报错。实体的细分类别由词义约束，类型检查不会替你判定一条鱼能否读书。
>wi migu | 片段，R 接受 wi 后剩 N。|片段
>na wi migu ni gafuta | 有一个我听见的对象在跳。
如果性质被一元命题算子 F 修饰，所得性质为 λx.F(P(x))。例如“曾经是教师”仍可用于指人。这个规则要求两边已能定型。
##量词与辖域
普通应用中，只有本组填完得到 p 时，e 位才会接纳 N 或 Q。gime 和 pime 内部的角色值由每一对单独处理。把 N 转为“某个 N”，把 Q 放到接收它的谓述之外。按参数次序从外到内套入，已经封闭的组不会被稍后加入的量词重新排序。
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
非负整数字面量在中心位置可直接表达精确数量。tidegi 不限制对象的种类。damaye 对域中的任何对象都真。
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
|gime / gidaso|同一对象具备全部 / 至少一种性质
|ludahe / ludaso|同一对对象满足全部 / 至少一种关系
|luhu / luwi|R(y,x) / R(x,x)
|lufolu|∃z(R(x,z) ∧ S(z,y))
|giluli|A(x) ∧ Q(λy.R(x,y))
|daluko|∀y((B(y) ∧ R(x,y)) → S(x,y))
heho 令一个主项统管多组关系和宾语。只有主项共享，普通动作的实例各自独立。holugi 以一个局部标签标出要留空的位置。同名的外层标签在局部暂时不可见。
>na ye titi ni heho gado tule migu geka | 恰有一个人既带着信又听见鸟。
>yeudagi na hoti holugi na hoti safu hoti | 人人都帮助自己。
>yeudagi na no safu no | 与上句等义。两个空位都取本组的同一个变量。
组内直接出现 no 时，取一个新变量 x 替换本层所有 no，将所得命题 P 抽象成 λx.P，类型为 N。解析树以 no1、no2 等标出局部变量的作用域，编号不写入句子。已有的标签不受影响。若要从另一组引用同一个变量，应在外层用 holugi 显式绑定。
>yeudagi na hoti holugi na tuhe doti na hoti tupo no | 每人都读某本书。hoti 从外层指读者，内层 no 留给书。
实例修饰 me、ta、pime、pigi、dasefo、libose 直接接在空位组后，且修饰层本身没有新的直接空位时，先将修饰加到命题内部，再抽象。可以连续添加。其他算子按通常的组界处理。heho 中多次动作仍各有实例，不能把整组当成一次动作加工具。
>no papi togi ni pime ya paya ni bayu | 请用一把刀切这个。工具限定切割实例。
>hoti holugi na na hoti papi togi ni pime ya paya ni ni bayu | 显式抽象与上句同义。
##谓述与实例
do 将所有者限制在被领属物的描述内部。等价展开为 X gime dogiuluhu Y，其中 dogiuluhu 调换 dogi 的两个位置。以下各式用 ° 省略局部实例。
|所有者|X do Y 的解释
|实体 b|λx.(X(x) ∧ dogi°(b,x))
|性质 B|λx.(X(x) ∧ ∃y.(B(y) ∧ dogi°(y,x)))
|量词 Q|λx.(X(x) ∧ Q(λy.dogi°(y,x)))
>tuhe do wiufeluye | 我的某位朋友拥有的书。先在描述内给朋友补 doti。|片段
>tuhe do na wiufeluye dagi | 每位朋友都拥有的书。外层仍然只得到书的性质。|片段
me 和 ta 有 N → N → N 与 p → N → p 两种基本签名，均可连续接收性质。先按组界填入左项，再按其类型选择读法。X me A B 得 λx.(X(x) ∧ A(x) ∧ B(x))。P me A B 等价于 P pigi A B，A(r) 和 B(r) 在 P 的参与者量词内部约束同一个 r。ta 把每项 A 先映为 λz.taduta°(A,z)。多层修饰保留各自作用域。
bubu(r,x) ≡ ∃y.(buse°(y) ∧ buki(r,x,y))。它沿用进食的实例 r。
>wiububu ta tagase ni mase | mase 管整个命题。进餐者是 wi，速度高的是 buki 的 r。每次可以吃不同的一餐。
>wi buki buse ni pigi tagaseutaduta ni mase | 完整写法和上一句得到同一个逻辑式。
>dogeka do wi ni gafu na folika do yu ni ni suse | 过去某时存在 x 和 y，猫 x 属于我，狗 y 属于你，x 踢了 y。
>wiububu ta tagase ni piho ni kiho hoti tosupo | 用 hoti 取出吃得很快的那次进餐，说明它发生在昨天。
解析器默认勾选「用 ° 简写 r」。wi migu yu 显示为 migu°(wi, yu)，取消勾选就能看到 ∃r1.migu(r1, wi, yu)。° 表示这里有一个只供当前谓述使用的实例。简写不改变变量编号或量词范围。
>wi papi togi ni pigi mapi | 切和有意说的是同一次动作。简写为 ∃r1.(papi(r1, wi, togi) ∧ mapi°(r1))。这里省略的是 mapi 自己的实例。
提取、修饰或回指实例时，公式仍保留相应的参数。转述内容若用到原发话的时间或地点，也要保留发话实例。
普通谓述包含一次由 r 标记的成立实例。wi dosa kiya 可读作 ∃x(门(x) ∧ ∃r 打开(r,我,x))。两个谓述共享参与者并不保证共享 r。
gime 保留同一个 x。以性质 X 开始，读到性质 N 时把 N(x) 合取进去，读到 R 与 V 时把 R(x,V) 合取进去。返回 λx.所有条件的合取。
>wi tupo na tuhe gime lataga yu | 书的限制为 λx.(书(x) ∧ 关于(x,你))。
设 F(r) 是核心谓述在实例 r 上的条件。pigi 每读到一个性质 B，就追加 B(r)。pime 每读一对 K V，就追加 L(K)(r,V)。两词连用时共享 r，只在主谓述量词内闭合一次 ∃r。
|K 的类型|L(K)
|性质 N|pilu(N) = λr.λv.角色(r, ⟨N⟩, v)
|二元关系 R|R
角色(r, ⟨N⟩, v) 断言 v 在 r 中充当 N。⟨N⟩ 取性质所表达的概念，保留它内部的参数和绑定。两个性质碰巧适用于同一批对象，角色也未必相同。这里把“充当”作为基本语义关系，不从 N(v) 和 v 参与 r 两条事实推出。反过来也不要求 v 平时属于 N 类。取工具概念时，角色指这次实际使用的工具。取地方概念时，角色指该实例发生的地点。角色条件直接附在 r 上，不另造一次“充当”的实例。
>wi delofi ni pime lomeya sigisi | ∃r(坐(r,我) ∧ ∃b(石头(b) ∧ 角色(r,⟨椅子⟩,b)))。石头在这次充当椅子。
>wi papi togi ni pime ya paya wa towa | ∃r(切(r,我,这个) ∧ ∃b(刀(b) ∧ 角色(r,⟨工具⟩,b)) ∧ 角色(r,⟨地方⟩,这里))。
>wi papi togi ni pime yaipilu paya waipilu towa | 写出两处隐含的 pilu，逻辑式相同。
下表中 R 代表转换后的 L(K)，z 是实例 r。gime 的关系模式直接使用 R，z 是对象 x。
|值 V 的类型|对共享项 z 增加的条件
|实体 b|R(z,b)
|性质 B|∃b(B(b) ∧ R(z,b))
|显式量词 Q|Q(λb.R(z,b))
既有目标位的描述规则继续适用。普通角色值的量词只管本对。主谓述中已提升的量词在实例量词之外，实例量词在各角色值的量词之外。
>yeudagi tupo tuhe ni pime wa towa | 每人都在这里读某本书。∀人 ∃书 ∃阅读实例，各自可以不同。
>wi papi togi ni pime ya na paya dagi | 有一次切割用到了每把刀。内层全称本身不保证刀存在。
>paya dagi na hoti holugi na na wi papi togi ni pime ya hoti | 每把刀我都用来切过这个。不同的刀可对应不同次切割。
piho 把修饰后的谓述转成以 r 为参数的性质，供计数、引入或定指。已有实例标签时，可直接以标签作主项，用 heho 接多对关系。否定、一般合取等本身没有可单独提取的实例，应先修饰内部谓述。helidu 分别统计关系两端，ludupi 额外要求共享 r，故后者还可以接 pime。
>dogeka ludupi dumu buki woka dupa ni pime wa towa | 在这里发生的同一次进食中，吃鱼的是三只猫，被吃的是两条鱼。
>wi papi togi ni pigi mapi ni piho ni kiho hoti tosupo. hoti heho yaipilu pegi waipilu towa. | 昨天曾有意切这个。那次使用那个东西，地点在这里。
##绑定、条件与段落
nane 与 neni 成对建立局部语篇。段内新标签在 neni 处闭合，外层标签仍可使用。段界本身不计入话轮。
kiho 把满足限制的对象绑定到标签。公式可写成 ∃x(A(x) ∧ B(x) ∧ …)，后续可及范围内该标签均读为 x。不得覆盖仍然有效的标签。普通 doti 不分配公开标签。suho 只尝试接续上句直接谓述的单一候选，人称项不参与竞争。可用 lataho 选定话题，段界清空候选。
>na geka kiho hoti ni mifepi ni suke na wi migu hoti | 若一只鸟唱歌，我就听见它。
合取从左向右传递标签。条件前件引入的对象可在后件使用，离开条件后失效。若前件引入 x，整句读作 ∀x(前件 → 后件)。否定、析取、模态、转述和普通量词的内部标签在各自边界收回。全称限制里引入的见证在强读法下逐一检验。dahedo 允许为每个限制对象选择一组使主述成立的见证。语篇最外层用存在量词闭合留下的引入项。
##时间、体与情态
发话基点为 S，当前参照点为 T。lase 和 tose 分别取二者。suse 与 kese 在 T 之前或之后引入一刻，并在该刻评价正文。dasuse、dakese 要求每一刻成立。tiseso 指定时点，sefoti 和 sefoda 分别取区间中某时与所有时刻。存在时间内可引入标签到下文。
>na yu mifepi ni pifo ni suse | 过去有一刻你正在唱歌。
体算子区分事件的观察方式。pidade 整体观察，pifo 观察其过程，guse 关心已有完成，gukepi 关心结果延续。pubo 表示先前成立、现在不成立。用嵌套顺序区分观察点和事件。
fupi 与 koti 读作 ◇ 和 □。kosafu 与 kosako 显式指定依据。知识、规范、愿望与环境提供不同的可能情况。来源标记只说明依据。其余具名算子以词典的意义作为解释条件，保留在公式中。
##名称、转述与话轮
[A] 和 e[A] 都是精确文本「A」，类型 e。[X] 不会绑定变量。o[WHO] 等价于 nuo「WHO」，a[PCR] 等价于 nua「PCR」。音译名称的 -u- 在取指前还原为空格。拼读标记只决定文本，不会额外引入量词、数值或关系。
>[DNA] kogi | 以文本 DNA 为键建立性质，类型 N。|片段
>[PCR] kolu | 以文本 PCR 为键建立二元关系，类型 R。|片段
>wi a[PCR] togi | 临时借词在这里占二元关系的位置。
同形简称可以按领域分别登记，如 [BIO:ABC]、[IT:ABC]。kogi 和 kolu 确定签名，具体词义与论元顺序需要另行约定。
oMira 指 tutiho 作用于文本 Mira 的结果。eMira 只取这串字符。a 前缀在应用时按位置获得签名。借词和本土词分开取义。引号中的内容不作句法分析。
lahu 开一层转述，lale 还指明听者。howi、hoyu、hose、hositi、hosapi 在最近一层取说者、听者、时间、地点和发话实例。hotabo 外移一层。转述不直接改变本轮的 wi 和 yu。
>oMira lale yu na howi gado tule | 米拉告诉你，她带着一封信。
bafe 问真假，bagi 问对象，bahelu 问一对对象，baso 问选择。bayu 请求，koyu 命令，wiko 承诺。a 的结果作为话轮排列，不能直接当真值合取。解析器提示常见应答的对应轮次。勾选轮换时，双人对话的偶数轮互换 wi 和 yu 的解释。
>yu gado tule ni bafe. fefe. | 你带信了吗？带了。
##数量、集合和函数
数值词的类型是 e。非负整数字面量 n 作中心时，A n 等价于 A medu n，类型为 Q。A n B 断言 |{x | A(x) ∧ B(x)}| = n。十、百、千、百万也适用。负数、小数、分数、科学记数和序数不作计数中心。用计算式给出数量时请显式用 medu。
>geka 12 mifepi | 恰有十二只鸟唱歌，并不限制没有唱歌的鸟有多少只。
>geka medu na 3 hegu 4 ni mifepi | 也可以用三乘四作数量。
>geka 0 mifepi | 没有鸟唱歌，即使一只鸟也没有，整句仍然成立。
基数 n 经 fidu 变为次序项。第12 与 12 fidu 同义。fiki 取序列第 n 项。gifi 按给定的严格关系在类别内排位，类型为 N → e → R → N。名次取正整数，也可用第 n 的数词写法。R(y,x) 表示 y 领先 x。
|结构|意义
|A gifi n R|λx.(A(x) ∧ #{y ∈ A，R(y,x)} = n−1)
|A gisa R|类内没有对象领先，相当于第一名
若严格关系允许并列，多个对象可以同时符合第 n 名，也可能无人符合。选出唯一一人还需给出打破并列的规则。解析器展开计数条件，不推断现实排序。
>geka gifi 3 na lote tafidu ni ni 2 damaye | 恰有两只鸟并列第三。前一个 3 指名次，后一个 2 数对象。
负号相当于对整个值取 sodu。分数按分子 mepa 分母解释。科学记数 aeb 表示 a × (10 ^ b)。小数点后按位解释，0.05 和 0.5 不同。数字串可沿用 dulufi、tutidu 成组构造。
>1/2 heta 1/3 ni meti 5/6 | 半数加三分之一等于六分之五。
heta、hegu 可接多项。比较链共享相邻项，pume 检查任意两个不同位置。figihe 枚举集合，gikihe 从性质建集，hegi 把集合转回成员性质。
>dupa heta dumu ni meti dudo | 二加三等于五。
>duti dulo dupa lome dufo | 一小于二，二不大于四。
>na hoti hohu na hoti heta duti ni ni hudomo dupa ni meti dumu | 把加一函数用于二。
hohu 把表达式中标签的位置抽成 U，hudomo 执行函数应用，keluhu 复合函数。公式展示组合和辖域，数值、真值与现实指称留给模型判定。`,
guide:`#给新词写语义脚本
##先决定要填几个位置
在词典里点「添加词条」。普通单段词用 2 至 4 个部件连写，联想字每拍一个，留空就沿用部件的核心字。释义给人读，类型告诉解析器这个词接几项。位置说明按顺序写，例如“听者 → 声源”。
|所选类型|填写顺序|结果
|N|$1 实体|命题，例如“正在睡觉”
|R|$1 实体，$2 实体|命题，例如“听见”
|e>e>e>p|$1、$2、$3 都是实体|命题，例如“把某物交给某人”
|e 或 p|不取参数|实体或命题
|e>e 或 e>e>e|一个或两个实体|实体
不写脚本也能用。新词按独立词义解析，命题会有自己的实例变量 r。所有个人词都能派生标签，N 还可用 nkiho 引入对象。
复合词用 -n- 连接已登记的普通实词，如 tuhe-n-yo。先填写整词的类型和释义。联想字只数各段的部件，-n- 不占位。个人词也可作词段，但要先保存它。导入一份备份时段与整词不分先后。删除仍被用作词段的个人词前，先处理依赖它的复合词。
##动手写第一个定义
给 pugeyo 填上“没在睡觉”，选 N。在脚本栏直接写下面这一行，不用写等号、词形定义或分号。
|脚本|意思
|pufe(geyo($1))|否定“第一个对象在睡觉”
先点「检查脚本」，再保存。点词条里的「在解析器试用」，输入 yu pugeyo，结果为 ¬(∃r1.geyo(r1, yu))。否定作用于整个睡觉命题。删除脚本并保存，同一句改为 ∃r1.pugeyo(r1, yu)。
##参数、顺序与组合
句子里中心在第二项，脚本里中心写在括号前。wi pumigu yu 中，wi 填 $1，yu 填 $2。先把最里面的组合读成一个值，再把它放进外层。
|类型|脚本|解释
|R|pufe(migu($1,$2))|第一项没听见第二项
|R|migu($2,$1)|第二项听见第一项
|N|dafe(geka($1),geyo($1))|同一对象是鸟且在睡觉
|N|dogi(wi,$1)|我拥有的。把 wi 换成 yu 就是你拥有的。一般领属直接用 do
|N|buki($1,doti(buse))|bubu，进餐者吃一餐，保留 buki 的实例
|p|geyo(yu)|你在睡觉
|e|wi|当前说话人
每个参数都要出现，可以换序、重复。一个位置上的量词只提升一次。比如把“有鸟”填入第三个示例的 $1，两处指同一只鸟。
##可用词与检查
可用上表类型的内置普通词，以及下列专用词。无参数的词直接写词形。用英文括号和逗号，空格和换行可选。检查从每个参数的类型一直核到最外层的返回值。
|写法|含义
|wi、yu|我、你，返回实体
|dafese、dasepu|恒真、恒假，返回命题
|pufe(P)|否定一个命题
|dafe(P,Q)、sofe(P,Q)、mefe(P,Q)|两个命题的合取、析取、等价
|meti(x,y)、pume(x,y)|两个实体相等、不等
|pilu(N,r,x)|对象 x 在实例 r 中充当 N
|doti(N)|在普通谓述的实体位引入满足 N 的某个对象。括号内只写一个内置普通性质词
P、Q、x、y 只表示上表中的位置，实际要填词、参数或完整表达式。比如 pufe($1) 用在 N 里会报错，因为 $1 是实体，pufe 需要命题。改写成 pufe(geyo($1)) 即可。
组合表达式只表达词义，不运行 JavaScript。每条最多 512 字、嵌套 12 层，不调用个人词、派生标签或绑定算子。doti(N) 引入的对象只在该谓述内取值。需要跨句回指或调整量词范围时，在句子里写。脚本要复用整个领属或修饰规则时，请直接套用下表的范式。新增的普通性质可以直接用作修饰语。
需要在普通脚本中表示“充当”时，写 pilu(ya,$1,$2)。ya 表示工具这一性质，$1 是实例，$2 是工具。第一个位置也能填其他内置普通性质。旧版个人词典中相应的工具关系脚本与已合并的修饰范式，会在读取时转换。
##特殊实词范式
在「词义范式」下拉栏按类别选词，或在《特殊实词详解》里点「套用范式」。系统填好释义、类型和以 @ 开头的指令。换成一个未登记的词形，按需修改联想字、释义和位置说明，再点「检查脚本」。系统将新词放进相应例句，连同必要的上下文一起解析。
|范式|类型与用法
|@rank|N>e>R>N。沿用 gifi，按一个严格关系选出类内第 n 名
|@possess|N>e>N。沿用 do，所有者位也可填性质或量词
|@modify|N>N>N。沿用 me，左项是可取实例的命题时自动切换到 p>N>p
|@intensify|N>N>N。沿用 ta，和 me 一样按左项选类型，每个右项都加上高程度
|@sameObject|N>N>N。沿用 gime 的两种修饰模式，结果为性质
|@sameEvent|p>N>e>p。沿用 pime 的角色配对，N 自动转成角色，已有 R 直接用
|@eventProperties|p>N>p。沿用 pigi，给同一实例连续加性质
|@asRole|N>R。沿用 pilu，把性质显式转成角色关系
|@all|N>Q。沿用 dagi 的全称量化规则
|@var|e。以新词形创建独立的可绑定标签
|@not|p>p。整体否定，也能逐个否定性质
|@add|e>e>e。两个或多个数相加
|@askWhether|p>a。提出是非问，允许后续应答
普通个人词只要类型是 N，就能直接放进 pime 的角色位，无需为它编写第二个关系词。要新建一个行为与 pime 相同的词才选 @sameEvent。类型栏列出一对参数的基本签名，套用后仍能连续配对。旧存档中 @sameEvent 的签名会自动更新，原来用它加性质的句子请改用 pigi。旧存档的 @modify 若标为 p>N>p，则按 @eventProperties 载入。每条 @ 指令单独占满脚本栏，大小写有别。它继承完整的填参、作用域与话轮规则，改中文释义不会改运算。六个内置标签共用 @var，各以自己的词形绑定。范式词不能再接 -n-。要改用普通表达式，先选「普通词或组合脚本」。
##保存与迁移
词条保存在当前浏览器的本站数据中，词典和解析器共用。已打开的页面重新载入后可读到更新。清除网站数据或结束隐私浏览可能丢失词条，本地文件的存储也可能相互隔离。
若旧存档中已有 gime、pime、pigi、pilu、gifi 或 bubu，页面会提示临时加了哪几拍来避开重名。用到这些词段的个人复合词会一起调整。下次保存时才写入新词形。此前写好的句子里，原来的词形将按内置词解释，引用个人词的地方需换用新词形。
用「导出个人词典」保存 JSON 备份，在另一台设备上点「导入」选取文件。导入会逐条检查，同名且内容相同的会跳过，冲突或错误会取消整批导入。TSV 用于阅读和制表。`
};
const escapeBook=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const readURL=(s,f=false)=>'read.html?text='+encodeURIComponent(s)+(f?'&fragment=1':'');
function example(s,label,frag=false){
 return '<a class="example" href="'+escapeBook(readURL(s,frag))+'"><code>'+escapeBook(s)+'</code><small>'+escapeBook(label)+'</small></a>'
}
function renderBook(page){
 const esc=escapeBook;
 const toc=[],body=[];let table=false;
 for(const line of Material[page].split('\n').concat('')){
  const [a,b,c]=line.slice(1).split('|').map(x=>x.trim());
  if(table&&!line.startsWith('|')){body.push('</table></div>');table=false}
  if(line.startsWith('##')){
   const i='s'+(toc.length+1);
   toc.push('<a href="#'+i+'">'+esc(a.slice(1))+'</a>');
   body.push('<h2 id="'+i+'">'+esc(a.slice(1))+'</h2>')
  }else if(line[0]==='#')body.push('<h1>'+esc(a)+'</h1>');
  else if(line[0]==='>')body.push(example(a,b,c==='片段'));
  else if(line[0]==='?')body.push('<details class="exercise"><summary>练习　'+esc(a)+'</summary>'+example(b,c)+'</details>');
  else if(line[0]==='|'){
   const tag=table?'td':'th';
   if(!table)body.push('<div class="wide"><table>');
   body.push('<tr>'+line.slice(1).split('|').map(x=>'<'+tag+'>'+esc(x)+'</'+tag+'>').join('')+'</tr>');table=true
  }else if(line)body.push('<p>'+esc(line)+'</p>')
 }
 const next={learn:['spec','查阅语言设定'],spec:['logic','读懂形式语义'],logic:['read','试写一句话'],guide:['lex','回到词典']}[page];
 return {toc:toc.join('\n'),body:body.join('\n')+'<br><a class="go" href="'+next[0]+'.html">'+next[1]+' →</a>'}
}
if(typeof module!=='undefined'){
 module.exports=Material;
 Object.defineProperties(module.exports,{renderBook:{value:renderBook},escapeBook:{value:escapeBook},example:{value:example}});
}
