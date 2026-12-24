(function(root){
  const examples = [
    ["每个人都读至少一本书，书可以不同","na ye tehu ni soma na buku tomi","基础"],
    ["有一本书，人人都读它","na buku tomi ni na soma tife ni na ye tehu","基础"],
    ["有一本书人人都读，显式绑定","buku tomi na hoti tete na na ye tehu ni soma hoti","基础"],
    ["我看见你","wi poda yu","基础"],
    ["我把这个给你","wi dati bobe yu","基础"],
    ["露玛是老师","oLuma pifi","基础"],
    ["有一只猫在睡觉","gatu tomi biye","基础"],
    ["每个开心的孩子都在笑","na bala fupe huho ni tehu lafi","基础"],
    ["我看见至少一只猫","gatu tomi na wi poda","基础"],
    ["我读那本唯一的书","wi soma na buku gaya","基础"],
    ["每个人都爱自己","ye tehu na hoti tete na hoti puti hoti","基础"],
    ["每个孩子都喜欢某个爱他的人","bala tehu na hoti tete na ye tomi na hofu tete na na hoti balu hofu ni sala na hofu puti hoti","基础"],
    ["我曾见过你","wi poda yu ni febi","基础"],
    ["我从没见过你","wi poda yu ni febi ni goko","基础"],
    ["过去有一刻我没看见你","wi poda yu ni goko ni febi","基础"],
    ["昨天指定的时刻，露玛在睡觉","fiwa pele na na 「Luma」 famo ni biye","基础"],
    ["我相信你正在睡觉","wi luda na yu biye","基础"],
    ["如果下雨，我就在那座唯一的房子里","mifu tufa na wi kamu na buwo gaya","基础"],
    ["没有学生在哭","fuge sole haya","基础"],
    ["恰有一位老师在工作","pifi fako mamo","基础"],
    ["明天指定的时刻，我去那所唯一的学校","lifa pele na wi meka na fetu gaya","基础"],
    ["我学习素理语，连续拼写","wikupioSuli","基础"],
    ["我问你是否需要我","wi mema na yu puha wi","基础"],
    ["我请求你帮助我","wi tawo na yu hife wi","基础"],
    ["我谢谢你","wi dawi yu","基础"],
    ["这是苹果，苹果也有关系实例","bobe mela","基础"],
    ["有一个红苹果，量化的是物体","mela tomi pame","基础"],
    ["这个东西是苹果，这一关系在昨天成立","na bobe mela ni fohi pabi","基础"],
    ["我用那个东西切这个，地点在这里","wi koti bobe ni meba fubu belo ni meba fudo kowa","基础"],
    ["我在这里用一把刀切一个苹果","na na na wi koti na mela tomi ni ni meba fubu na hele tomi ni ni meba fudo kowa","基础"],
    ["我昨天没有切这个","na na wi koti bobe ni fohi pabi ni goko","基础"],
    ["我切过这个，有一次不在昨天","na wi koti bobe ni fohi na pabi sise","基础"],
    ["昨天我切这个恰好一次","na na wi koti bobe ni gami ni fako pabi","基础"],
    ["我可能吃这个","wi lufu bobe ni migi","基础"],
    ["我可能没吃这个","wi lufu bobe ni goko ni migi","基础"],
    ["我不可能吃这个","wi lufu bobe ni migi ni goko","基础"],
    ["我必然吃这个","na wi lufu bobe ni lohu","基础"],
    ["我相信你可能在睡觉","wi luda na na yu biye ni migi","基础"],
    ["每个人都在这里读某本书","na na ye tehu ni soma na buku tomi ni ni meba fudo kowa","基础"],
    ["给定时刻发生的切割，时间作为关系","wi koti bobe ni meba feye fiwa","基础"],
    ["一次切割导致一次哭泣","na na na wi koti bobe ni gami ni tomi ni sago na na na yu haya ni gami ni tomi","基础"],
    ["驴句 · 每个农夫喂他拥有的每一头驴","na fama fike dofi na dagi liyu hofu ni ni tehu na hofu na fibo tife","回指"],
    ["驴句 · 每个有驴的农夫至少喂其中一头","na fama fike dofi na dagi liyu hofu ni ni mufo na hofu na fibo tife","回指"],
    ["条件句 · 如果农夫有驴，他就喂它","na na fama liyu hoti ni dofi na dagi liyu hofu ni ni tufa na hoti fibo hofu","回指"],
    ["引入一只猫，后续陈述它在睡觉","na wi poda na gatu liyu hoti ni ni sala na hoti biye","回指"],
    ["先行词可以在否定内使用","na wi poda na gatu liyu hoti ni ni sala na na hoti biye ni goko","回指"],
    ["从切割中提取一次实例，并回指它的地点","na na na wi koti bobe ni gami ni liyu hoti pabi ni sala na hoti fudo kowa","回指"],
    ["有些学生并没有睡觉","fuge tomi na biye sise","逻辑"],
    ["并非所有学生都在睡觉","na fuge tehu biye ni goko","逻辑"],
    ["至少三名学生各读一本书","fuge fida kayo na hoti tete na hoti soma na buku tomi","逻辑"],
    ["至多两个孩子在哭","bala sowa fagi haya","逻辑"],
    ["严格过半的人喜欢自己","ye fuyu na balu lule","逻辑"],
    ["凡是人且不是教师的，都是人","na ye bewi pifi ni tehu ye","逻辑"],
    ["有一个人认识某个爱你的人","ye tomi na yu na na guhe mudu puti ni tife","逻辑"],
    ["露玛和托玛恰有一人在睡觉","na na 「Luma」 famo ni biye ni liwa na na 「Toma」 famo ni biye","逻辑"],
    ["除非下雨，否则我去这里","na wi meka kowa ni sude mifu","逻辑"],
    ["要是下雨，我就会在这里","mifu muli na wi fudo kowa","逻辑"],
    ["每个人都有一本可能会读的书","ye tehu na hoti tete na buku tomi na hofu tete na na hoti soma hofu ni migi","逻辑"],
    ["可能存在一本人人都读的书","na na buku tomi ni na soma tife ni na ye tehu ni ni migi","逻辑"],
    ["我当时正在读这个","na na wi soma bobe ni dofu ni febi","时体情态"],
    ["到那时我将已经读过这个","na na wi soma bobe ni fawi ni gegu","时体情态"],
    ["到昨天指定时刻我已读过这个","fiwa pele na na wi soma bobe ni fawi","时体情态"],
    ["过去的习惯 · 我以前常常游泳","na na wi taha ni lopo ni febi","时体情态"],
    ["我正准备出发去那儿","na wi meka suho ni lise","时体情态"],
    ["我停止了阅读，不保证读完","na wi soma bobe ni gaka","时体情态"],
    ["我把这个读完了","na wi soma bobe ni fomu","时体情态"],
    ["我一直等待你，直到你到这里","na wi tosu yu ni sibo na yu fudo kowa","时体情态"],
    ["我有义务帮助你","na wi hife yu ni lutu","时体情态"],
    ["我没有义务离开这里","na na wi haye kowa ni lutu ni goko","时体情态"],
    ["我被禁止离开这里","na wi haye kowa ni mito","时体情态"],
    ["听说你可能正在工作","na na na yu mamo ni dofu ni tafi ni luma","时体情态"],
    ["我有能力游泳","wi libi na wi taha","时体情态"],
    ["我打算明天那个时刻工作","wi pedo na lifa pele na wi mamo","时体情态"],
    ["这次工作持续了三小时","na wi mamo ni meba seda na kayo dili","事件"],
    ["我每周游泳两次，频率条件","na wi taha ni meba fayo na fagi suha na tame kade","事件"],
    ["昨天我恰好切了三次这个","na na wi koti bobe ni gami ni leye kayo pabi","事件"],
    ["我在这里至少两次见到你","na na wi poda yu ni gami ni fida fagi na kowa na fudo tife","事件"],
    ["我从这里出发，途经尼纳，走到那里","na na na wi fiti ni meba soyu kowa ni meba fika na 「Nina」 famo ni ni meba lomo suho","事件"],
    ["我有意把这个给你，受益人是露玛","na na wi dati bobe yu ni fohi mumo ni meba fehu na 「Luma」 famo ni","事件"],
    ["我用这个制作那个，材料是那棵唯一的树","na na wi hada belo ni meba fubu bobe ni meba misu na tumu gaya","事件"],
    ["我的一次工作与一次降雨在时间上重叠","na na na wi mamo ni gami ni tomi ni bami na na mifu gami ni tomi","事件"],
    ["三百零五等于三百加五","na kayo lali na lata lali musa ni ni losa na na kayo guge gobi ni sado musa","数字"],
    ["三点零五等于三百零五除以一百","na kayo bepa na lata lali musa ni ni losa na na kayo lali na lata lali musa ni ni sidi gobi","数字"],
    ["负三小于零","na kayo fiyu ni dasi lata","数字"],
    ["四分之一等于百分之二十五","na tame sidi sahu ni losa na na fagi lali musa ni todo","数字"],
    ["先加再乘 · (2 + 3) × 4 = 20","na na fagi sado kayo ni guge sahu ni losa na fagi lali lata","数字"],
    ["先乘再加 · 2 + (3 × 4) = 14","na fagi sado na kayo guge sahu ni ni losa na tame lali sahu","数字"],
    ["二的三次方等于八","na fagi fofo kayo ni losa lugo","数字"],
    ["一小时等于六十分钟","na tame dili ni losa na na buwe lali lata ni fise","数字"],
    ["负二的绝对值为二","na na fagi fiyu ni sopu ni losa fagi","数字"],
    ["每个实数的平方非负","na sefo bohu ni tehu na hoti tete na na hoti fofo fagi ni piyo lata","数学"],
    ["每个自然数都有一个更大的自然数","na depi bohu ni tehu na hoti tete na na depi bohu ni tomi na hofu tete na hofu paso hoti","数学"],
    ["自然数集是整数集的真子集","depi pose feli","数学"],
    ["二属于偶数集合","fagi teha na kipe huko","数学"],
    ["二是偶素数","fagi na kipe fupe lige","数学"],
    ["平方函数作用于三等于九","na na hoti sefi na hoti fofo fagi ni ni mobe kayo ni losa dulu","数学"],
    ["复合函数 · 正弦作用于零的平方根","na na bido pamu feme ni mobe lata ni losa lata","数学"],
    ["从一到三的平方和为十四","na tame lubi kayo na hoti sefi na hoti fofo fagi ni ni ni losa na tame lali sahu","数学"],
    ["一到五的连乘等于五的阶乘","na tame leka musa na hoti sefi hoti ni ni losa na musa pesa","数学"],
    ["平方函数在三处的导数为六","na na hoti sefi na hoti fofo fagi ni ni tesi kayo ni losa buwe","数学"],
    ["从零到一对 x 积分得到二分之一","na lata mita tame na hoti sefi hoti ni ni losa na tame sidi fagi","数学"],
    ["x 趋于零时 sin(x)/x 的极限为一","na na hoti sefi na na hoti bido ni sidi hoti ni ni lefo lata ni losa tame","数学"],
    ["降雨的概率大于二分之一","na mifu gemu ni paso na tame sidi fagi","数学"],
    ["有序对的第一项是二","na na fagi fusu kayo ni dipa ni losa fagi","数学"],
    ["直接引语 · 露玛说“我在睡觉”","oLuma lume 「wi biye」","原文与名称"],
    ["口语长引文 · 与上例相同","oLuma lume nue wa wi biye wa","原文与名称"],
    ["嵌套原话 · 保留内层引号与句号","oLuma lume 「oToma lume 「wi biye.」」","原文与名称"],
    ["多行原文 · 引文内不切句","na 「Luma」 famo ni lume 「第一行。第二句！\nHello, world.」","原文与名称"],
    ["转义 · 两个不配对的引号","「右\\」与左\\「」 pima","原文与名称"],
    ["原文计数 · fefo 有四个码点","na 「fefo」 saba ni losa sahu","原文与名称"],
    ["口语单词引用 · 未登录词也可以作文本","ekupo pima","原文与名称"],
    ["名称 · 叫 Pome 的那位在睡觉","na 「Pome」 famo ni biye","原文与名称"],
    ["外来地名 · 我去北京","wi meka na 「北京」 famo","原文与名称"],
    ["命名关系 · 这个对象名叫 Luma","bobe fusa 「Luma」","原文与名称"],
    ["有一位名叫 Pome 的人在睡觉","na ye fupe na 「Pome」 na fusa tife ni ni ni tomi biye","原文与名称"],
    ["概念 · 我理解“苹果”这一性质","wi mefi na mela sila","原文与名称"],
    ["内容对象 · 我理解你在睡觉这个命题","wi mefi na na yu biye ni kahe","原文与名称"],
    ["露玛说自己在睡觉","oLuma sewi na fami biye","间接引语"],
    ["露玛说我在睡觉，我是叙述者","na 「Luma」 famo ni sewi na wi biye","间接引语"],
    ["露玛告诉托玛，自己看见了对方","oLuma somo oToma na fami poda fahu","间接引语"],
    ["原听者未知 · 保留听者项","na 「Luma」 famo ni sewi na fami poda fahu","间接引语"],
    ["露玛说自己在发话次日去原发话地","na 「Luma」 famo ni sewi na na fami meka fawa ni feso","间接引语"],
    ["以原发话时刻为参照，判断之前的事","na 「Luma」 famo ni sewi na fata pele na na fami poda wi ni febi","间接引语"],
    ["嵌套转述 · 托玛说自己看见了露玛","na 「Luma」 famo ni somo na 「Toma」 famo ni na fahu sewi na fami poda na fami beho","间接引语"],
    ["间接引语内的直接引语保持原文","na 「Luma」 famo ni sewi na na 「Toma」 famo ni lume 「wi beke yu.」","间接引语"],
    ["原话中的代词保持字面形式","na 「Luma」 famo ni lume 「hoti biye. ekupo」","间接引语"],
    ["每个人都说自己喜欢苹果","na ye tehu ni sewi na fami balu na mela tomi","间接引语"],
    ["各自曾经生病 · 时间在个体量词内","ye tehu na hoti tete na na hoti bimu ni febi","TAM · 时间与辖域"],
    ["曾有一刻所有人都生病 · 时间在最外层","ye tehu bimu ni febi","TAM · 时间与辖域"],
    ["昨天有一刻没有人在睡觉","na ye sole biye ni malo","TAM · 时间与辖域"],
    ["昨天从没有人睡觉","na na ye tomi biye ni malo ni goko","TAM · 时间与辖域"],
    ["三天前我在游泳","na kayo daya ni fabe na na wi taha ni dofu","TAM · 时间与辖域"],
    ["从那时再过两小时，我在工作","fiwa pele na na fagi dili ni tala na wi mamo","TAM · 时间与辖域"],
    ["从昨天指定时刻到现在，每一刻都在工作","na fiwa kawo mufe ni mepo na wi mamo","TAM · 时间与辖域"],
    ["到那时，这次工作已经持续三小时","fiwa pele na na wi mamo ni bule na kayo dili","TAM · 时间与辖域"],
    ["这次游泳的整个时间范围落在今天","na wi taha ni kuga na mufe meha","TAM · 时间与辖域"],
    ["从原发话时刻回溯两天","na 「Luma」 famo ni sewi na na fagi daya ni fabe na fami taha","TAM · 时间与辖域"],
    ["先前不在睡，现在已经在睡","wi biye ni mage","TAM · 阶段与频率"],
    ["先前在睡，现在仍在睡","na wi biye ni seko","TAM · 阶段与频率"],
    ["先前在睡，现在不再睡","na wi biye ni mese","TAM · 阶段与频率"],
    ["先前没睡，现在尚未睡","na wi biye ni gewo","TAM · 阶段与频率"],
    ["又一次见到托玛","na wi poda na 「Toma」 famo ni ni maya","TAM · 阶段与频率"],
    ["差点读完这个","na na wi soma bobe ni fomu ni fimi","TAM · 阶段与频率"],
    ["在相关场合我很少游泳","na wi taha ni soto","TAM · 阶段与频率"],
    ["根据露玛所知，托玛可能在睡觉","na na 「Luma」 famo ni lofi ni bali na na 「Toma」 famo ni biye","TAM · 情态依据"],
    ["按给定规范必须离开","bobe paku na wi haye kowa","TAM · 情态依据"],
    ["为了离开此地，必须先工作过","na na wi haye kowa ni dake ni paku na na wi mamo ni febi","TAM · 情态依据"],
    ["做与不做都许可","na wi haye kowa ni pide","TAM · 情态依据"],
    ["据露玛提供的证据，托玛可能在工作","na 「Luma」 famo ni fuwa na na na 「Toma」 famo ni mamo ni tafi","TAM · 情态依据"],
    ["当时有可能睡觉","na na wi biye ni migi ni febi","TAM · 情态依据"],
    ["现在判断，过去可能睡过","na na wi biye ni febi ni migi","TAM · 情态依据"],
    ["主语和宾语的作用域","gatuikayo lufu fisaifagi","量化"],
    ["给定数量的成员分别满足性质","gatu dela kayo na biye kitu ni","量化"],
    ["同一关系的参与者总数","gatu dumo kayo lufu fisa fagi","量化"],
    ["同一实例内的参与者","gatu sosu kayo lufu fisa fagi","量化"],
    ["露玛吃寿司，借用性质 Sushi","oLuma lufu na aSushi tomi ni","词汇与组合"],
    ["多段名称的所指","noLuma Tomao pifi","词汇与组合"],
    ["两项紧缩和普通谓述","gatuitomi biye","词汇与组合"],
    ["有猫吃鱼","gatu lufu fisa","基础"],
    ["猫以鱼为食，类指容许例外","gatuigefa lufu fisa","量化"],
    ["每只猫都吃鱼，鱼可以不同","gatuitehu lufu fisa","量化"],
    ["我看见两只蝴蝶","wi poda habiufagi","量化"],
    ["我画了两只蝴蝶，画面计数","wi hiso habiufagi","量化"],
    ["我以两只实际的蝴蝶为原型","habi fagi na wi hiso","量化"],
    ["我画两条龙，显式给出画面描述","wi miso ni meba sehe na hobiufagi hefa","量化"],
    ["我在寻找独角兽，按描述寻找","wi kimi hoka","量化"],
    ["有只蝴蝶是我寻找的对象","habi tomi na wi kimi","量化"],
    ["我需要两件工具","wi puha yaifagi","量化"],
    ["我设计一座桥","wi faga gumiutame","量化"],
    ["我打算买车","wi pedo na wi bowo tukendoye","基础"],
    ["我正在造电脑","wi hada mapunwe ni dofu","基础"]
  ];
  examples.passages=[
 [
  "跨句 · 一名农夫有一头驴。他喂它。",
  "na fama liyu hoti ni dofi na dagi liyu hofu. hoti fibo hofu.",
  "语篇"
 ],
 [
  "跨句 · 我看见一只猫。它没睡。它很开心。",
  "wi poda na gatu liyu hoti ne hoti biye ni goko. hoti huho.",
  "语篇"
 ],
 [
  "跨句 · 提取一次切割，补充工具和地点",
  "na na wi koti bobe ni gami ni liyu hoti pabi. hoti fubu belo. hoti fudo kowa.",
  "语篇"
 ],
 [
  "跨句 · 原文不读写外层标记",
  "wi poda na gatu liyu hoti. na 「Luma」 famo ni lume 「hoti biye. na ye liyu hofu ni biye.」. hoti huho.",
  "语篇"
 ],
 [
  "跨句 · 转述读取外层的猫，内层的狗留在内容中",
  "wi poda na gatu liyu hoti. na 「Luma」 famo ni sewi na na hoti poda na foyo liyu hofu ni ni sala na hofu biye. hoti huho.",
  "语篇"
 ],
 [
  "跨句 · 回指一段话的发话实例和说者",
  "na na oLuma lume 「你好。」 ni gami ni liyu hoti pabi. na hoti hemi ni losa oLuma.",
  "语篇"
 ],
 [
  "跨时回指 · 昨天见到一只猫，今天它在睡觉",
  "na wi poda na gatu liyu hoti ni ni malo. na hoti biye ni luhe.",
  "语篇"
 ]
];
  examples.speech=[
 [
  "收到与接受 · 先确认听到，重提后才接受",
  "biye suya. fimo. biye suya. muwi.",
  "交际"
 ],
 [
  "否定问 · 肯定整个否定命题",
  "na na yu biye ni goko ni pepu. lewe.",
  "交际"
 ],
 [
  "特指问 · 谁在睡觉",
  "na ye fupe biye ni pahe. na 「Luma」 famo ni dola.",
  "交际"
 ],
 [
  "保留听者身份 · 你看见了谁",
  "na na yu poda ni fupe ye ni pahe. na 「Toma」 famo ni dola.",
  "交际"
 ],
 [
  "双项问 · 谁爱谁",
  "puti miye. na 「Luma」 famo ni situ na 「Toma」 famo ni.",
  "交际"
 ],
 [
  "选择问 · 睡觉还是工作",
  "na yu biye ni fuho na yu mamo. foso.",
  "交际"
 ],
 [
  "是非问 · 是否睡觉或工作",
  "na na yu biye ni boma na yu mamo ni ni pepu. gihu.",
  "交际"
 ],
 [
  "发出指令 · 托玛，睡觉！",
  "na 「Toma」 famo ni sufe na biye duwo",
  "交际"
 ],
 [
  "报告指令 · 露玛叫托玛睡觉",
  "na 「Luma」 famo ni bumi na na 「Toma」 famo ni sufe na biye duwo",
  "交际"
 ],
 [
  "引用原话 · 只保留文字",
  "na 「Luma」 famo ni lume 「biye duwo」",
  "交际"
 ],
 [
  "报告疑问 · 露玛问谁在睡觉",
  "na 「Luma」 famo ni bumi na na ye fupe biye ni pahe",
  "交际"
 ],
 [
  "制止 · 请不要睡觉",
  "na na biye sise ni suya ni puye",
  "交际"
 ],
 [
  "承诺 · 我保证工作",
  "mamo goda",
  "交际"
 ],
 [
  "共同提议 · 一起走吧",
  "fiti meti. muwi.",
  "交际"
 ],
 [
  "祝愿 · 愿你开心",
  "na yu huho ni feku",
  "交际"
 ],
 [
  "交际 · 问候、感谢和回应",
  "hola. hola. bumo. dama. bayo. bayo.",
  "交际"
 ],
 [
  "感叹 · 惊讶与恍然",
  "felu. biha.",
  "交际"
 ],
 [
  "显式回指 · 回答第一个问题",
  "mawo pepu. fimo. mifu pepu. na tame pada ni gasa lewe.",
  "交际"
 ],
 [
  "跨句 · 猫来自断言，问句读取它",
  "wi poda na gatu liyu hoti. na hoti biye ni pepu. gihu.",
  "交际"
 ],
 [
  "话题、焦点与旁注",
  "na bobe mamo ni maha na na na bobe moma ni poda na belo letu ni ni dabo",
  "交际"
 ],
 [
  "回复与修复 · 重复问题再作答",
  "mawo pepu. piwi. mawo pepu. dube.",
  "交际"
 ],
 [
  "命题回指 · 对方相信刚才的断言",
  "mawo. wi luda na foka fasu.",
  "交际"
 ],
 [
  "排除式与第二人称复数 · 轮换后重新取指",
  "hiwi poda huyu. hiwi poda huyu.",
  "交际"
 ],
 [
  "包含式与排除式 · 同一说者、同一听者",
  "na hiyu mamo ni sala na hiwi biye",
  "交际"
 ],
 [
  "指定受话者 · 你们以这位受话者为中心",
  "na 「Toma」 famo ni sufe na na huyu mamo ni pepu",
  "交际"
 ],
 [
  "重名 · 引入一位名叫 Luma 的人，再回指",
  "na na ye fupe na 「Luma」 na fusa tife ni ni ni liyu hoti ni pifi. hoti biye.",
  "交际"
 ],
 [
  "指定语言 · 这个对象在素理语里叫 Luma",
  "bobe defo 「Luma」 na 「Suli」 famo",
  "交际"
 ]
];
  examples.daily=[
    ["我研究人工智能","wi hufa wenmoga","日常与网络"],
    ["我使用一个人工智能系统","wi gula moganwe","日常与网络"],
    ["一个人工智能系统生成了两幅图像","moganwe wenpohe tuhaifagi","日常与网络"],
    ["我用一份数据集训练一个语言模型","wi hemonhuhi fumanhemo bifonpihu","日常与网络"],
    ["我用一条提示词运行一个语言模型","wi hemongula fumanhemo hemonmeki","日常与网络"],
    ["一个聊天机器人给我发了一条私信","degunwe pofa hidenmeki wi","日常与网络"],
    ["我想要一台手机","wi hawi polinwe","日常与网络"],
    ["有台手机处于离线状态","polinwe hubanheto","日常与网络"],
    ["我登录了一个账号","wi hubanmumu hubanpowa","日常与网络"],
    ["我在网上搜索两份文件，不保证存在","wi hubankimi filaifagi","日常与网络"],
    ["我下载了一个应用","wi hubanpati hekonya","日常与网络"],
    ["我把一张照片分享给你","wi hubandati posantuha yu","日常与网络"],
    ["我给一条帖子点了赞","wi hubanbalu hubanmeki","日常与网络"],
    ["我附上一份文件","wi filankihi fila","日常与网络"],
    ["我给你发了一封邮件","wi pofa hubanduhe yu","日常与网络"],
    ["我收到了一个包裹","wi pawa pofangafi","日常与网络"],
    ["我租了一辆自行车","wi kalangula kakindoye","日常与网络"],
    ["我很累","luhi fefe wi","日常与网络"],
    ["你允许我离开这里","yu pafa na wi haye kowa","日常与网络"],
    ["这个长十米","bobe meyunbama na sihi mula","日常与网络"],
    ["这个比那个好","bobe kasundesa belo","日常与网络"],
    ["我吃米饭","wi lufu mifa","日常短句"],
    ["我吃鱼","wi lufu fisa","日常短句"],
    ["我看见餐叉","wi poda foku","日常短句"],
    ["我看见食物","wi poda fude","日常短句"],
    ["有婴儿在睡觉","bebi biye","日常短句"],
    ["有鸟在飞","fuli fula","日常短句"],
    ["我看见火","wi poda huwo","日常短句"],
    ["我怕火","wi hapa huwo","日常短句"],
    ["我生病了","wi bimu","日常短句"],
    ["我模仿你","wi mofa yu","日常短句"],
    ["我看见图像","wi poda tuha","日常短句"],
    ["我读法律","wi soma fali","日常短句"],
    ["我读书","wi soma buku","日常短句"],
    ["我读词典","wi soma katanbuku","日常短句"],
    ["我吃苹果","wi lufu mela","日常短句"],
    ["我拥抱你","wi hufi yu","日常短句"],
    ["我看见墙","wi poda kabe","日常短句"],
    ["有书很重","buku hebi","日常短句"],
    ["我听见风声","wi gumo huwa","日常短句"],
    ["我看见叶子","wi poda hulu","日常短句"],
    ["漂亮的黑猫吃黄色的小鱼","gatu beke kuma desu ni lufu na fisa beke gelo tila","多项性质"],
    ["有只黑猫在睡觉，二项用 beke","gatu beke kuma ni biye","多项性质"],
    ["有只黑猫在睡觉，二项用 fupe","gatu fupe kuma ni biye","多项性质"],
    ["我看见的漂亮黑猫中有一只在睡觉","gatu beke kuma desu na wi poda ni ni biye","多项性质"],
    ["每只漂亮的黑猫都在睡觉","gatu beke kuma desu ni tehu biye","多项性质"],
    ["主体相同，宾语各异","wi bupu lufu mela puse wo soma buku","多项组合"],
    ["恰好一人既读书又喝水","yeufako bupu soma buku puse wo","多项组合"],
    ["两人之间的三个关系","wi na poda bigu hufi mofa ni yu","多项组合"],
    ["我看见或拥抱了你","wi na poda bife hufi ni yu","多项组合"],
    ["这是猫、鱼或鸟","bobe na gatu befu fisa fuli","多项组合"],
    ["三个命题同时成立","wi biye ni sala na yu lafi ni na bobe mamo","多项组合"],
    ["至少一个命题为真","wi biye ni boma na yu lafi ni na bobe mamo","多项组合"],
    ["连续加法","tame sado fagi kayo ni losa na fagi guge kayo","多项组合"],
    ["连续乘法","fagi guge kayo sahu ni losa na fagi lali sahu","多项组合"],
    ["三个数从小到大","tame dasi fagi kayo","多项组合"],
    ["相邻比较，先小于等于再小于","tame seyu fagi dasi kayo","多项组合"],
    ["三项两两不同","tame teyo fagi kayo","多项组合"],
    ["列举集合并数元素","tame sayo fagi kayo ni sulo ni losa kayo","多项组合"],
    ["三项相等","fagi losa na tame sado tame ni na sahu tayu fagi","多项组合"]
  ];
  if(typeof module==='object') module.exports=examples;
  else root.SuliExamples=examples;
})(globalThis);
