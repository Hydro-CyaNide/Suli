# 从一句话读懂 Suli

打开 [解析器](Suli.html)，在“解析设置”中保留逻辑和数学两个模组。下列每个灰框都可以复制到输入区。多句时选择“语篇”，对话时再到“解析设置”选“双人轮换”。

## 1　谁看见谁

~~~text
wi poda yu
~~~

wi 表示我，yu 表示你，poda 表示看见。把第一项和第三项交换，得到 yu poda wi，表示你看见我。两句的中心都是 poda。解析器把中心写在树的最前面，所以第一句显示为 (poda wi yu)。

把句子缩到 wi poda，剩下的是“我看见的”这一性质，等待一个对象。要明确说“我看见了某物”，可以把 silo 放到最后。严格模式下查看未填满的表达式，需选“允许片段”。

## 2　把一组放到一个位置上

~~~text
wi poda na gatu tomi ni
~~~

先读组内。gatu 表示猫，tomi 表示至少有一个。整个组在原来 yu 的位置，得到“我看见至少一只猫”。这组也可以放在句首。

~~~text
na gatu tomi ni biye
~~~

biye 表示睡觉。这里整组 gatu tomi 在句首，可以省去开头的 na，写成 `gatu tomi ni biye`。也可以紧缩为 `gatuitomi biye`，或按下一节的存在量化规则直接说 `gatu biye`。

### 从句首收起一组

~~~text
wi poda yu ni febi
~~~

先读 wi poda yu（我看见你）。读到 ni 时没有待闭的 na，就把前面这一整段收为一项。后面的 febi 作用于整段，得到“我曾见过你”。这种读法叫句首回括。它保留原有的第二项作中心规则。

~~~text
wi poda yu ni febi ni goko
wi poda yu ni goko ni febi
~~~

第 1 句先说“曾见过”，再否定，意思是“我从没见过你”。第 2 句先说“没看见”，再放到过去某一时刻。比较解析器的第 14、15 例，留意否定号的位置。

~~~text
wi poda yu ni sala na yu poda wi
~~~

这句话两端各省了一个括号，意思是“我看见你，你也看见我”。中间的 na 标出后半组从哪里开始。ni 遇到未闭的 na 要先关闭它。只有回括时才要求前面至少有两项，后面还要有新项。一个已经收好的组算一项。

长句也可以保留开头的 na 来提示听者。想检查分组，可展开“解析细节”对照补全形式。要把输入改写为完整的规范形式，选择“书写工具”里的“规范书写”。

### 同一只猫，几个性质

`gatu fupe kuma` 和 `gatu beke kuma` 都表示黑猫。要再加一个条件，把 beke 留在第二项，直接接上 desu（美）。

~~~text
gatu beke kuma desu ni biye
gatu beke kuma desu ni lufu na fisa beke gelo tila
~~~

第一句说有只漂亮的黑猫在睡觉。第二句说有只漂亮的黑猫吃黄色的小鱼。ni 收起对猫的描述，na 开始对鱼的描述。gelo 和 tila 说明这条鱼又黄又小。把第一句的 biye 换成 tehu biye，就成了“每只漂亮的黑猫都在睡觉”。

### 前总统和最大的猫

~~~text
Wi poda bopiumese.
Bopi mese ni biye.
Bopi biye ni mese.
~~~

bopi mese 把“不再”用在身份上。第一句用 u 把两词收成一组，说我看见一位前总统。第二句有位前总统在睡觉。第三句先说有总统在睡觉，再说现在不再如此。性质和一元命题算子的类型都确定时，两项可直接这样组合。bopi na wi luda 表示我相信是总统的人。

gatu kapi tila 是在猫中算小的猫。bobe na tila degi ni belo 比较两个对象谁更小。gatu depo desa 找没有同类比它大的猫，允许并列。mopa piba 只说被称作医生，mopa boga 才断定冒充。更多例子见教材选修 8–12。

## 3　看懂量词的范围

~~~text
na ye tehu ni soma na buku tomi
~~~

ye 是人，tehu 表示每一个，soma 是阅读，buku 是书。每个人都读至少一本书。每个人选的书可以不同。

~~~text
na buku tomi ni na soma tife ni na ye tehu
~~~

tife 交换阅读关系的两个位置。把“有一本书”放在前面，得到“有一本书，人人都读它”。可以在解析器中对照第 1、2 例的 ∀ 与 ∃，从最外层向里读。

### 短句与画面

~~~text
fuli fula
~~~

fuli 表示鸟，fula 表示飞行。两者合起来说“有鸟在飞”。若想说“每只鸟都飞”，可写成 `fuliutehu fula`。

~~~text
gatu lufu fisa                有猫吃鱼。
gatuigefa lufu fisa           猫这一类有吃鱼的习性。
gatuitehu lufu fisa           每只猫都吃鱼。
~~~

第一句的猫和鱼都可以补上 tomi，仍表示同一件事。第二句用 gefa 说一类事物的特征，允许有例外。第三句用 tehu，要求每只猫都符合。单独说 wi lufu 还没有给出食物，整句需要另加一项。比如 wi lufu fisa 表示我吃鱼。

~~~text
wi poda habiufagi             我看见两只蝴蝶。
wi hiso habiufagi             我画了两只蝴蝶。
habi fagi na wi hiso          有两只蝴蝶是我描绘的原型。
~~~

同一只真实蝴蝶可以在画上出现两次。第二句数画面中的形象。第三句数实际对象。若想说画的就是眼前这只，用 wi hiso bobe。miso 仍可单独表示绘画活动。要明说画了两条龙，可以用 wi hiso hobiufagi。

寻找、需要和设计也能直接接数量目标。wi kimi habiufagi 说目标是找到两只蝴蝶。habi fagi na wi kimi 则先指出实际有两只被我寻找的蝴蝶。前者不推出现实中真有，后者不保证找到。一般目标写在动词后，给定对象直接用名字或代词。要指定数量在外层算，把量词放在整个性质前面。

在解析细节中展开“组合定义”可以查看补入的 tomi 和 hefa。前者表示至少有一个，后者把数量放进描述。未登记的借词如要用作性质，要保留明确给出类型的词。

### 一个主语，几个动作

~~~text
Wi bupu lufu mela puse wo soma buku.
Wi na poda bigu hufi ni yu.
~~~

第一句说“我吃苹果、喝水、读书”。读到 bupu，就把后面分成三对，分别是吃什么、喝什么、读什么。第二句说“我看见你，也拥抱你”。两件事的双方都相同，用 bigu。把 bigu 换成 bife，至少一件成立就够了。说同一个对象至少有一种性质用 befu，例如 bobe na gatu befu fisa。

### 关联、归属与组成

先看两端各是什么，再选关系。下表中 A、B 各占一个对象位置。

| 写法 | 读法 | 注意 |
|---|---|---|
| A gahi B | A 与 B 有关 | 同一语境下可对调，不推出因果 |
| A topo B | A 以 B 为话题 | A 是作品、话语或讨论。事件角色用 sehe |
| A pewe B | A 对应 B | 看配对规则，不保证一一对应 |
| A dipe B | A 依赖 B | 依赖方在前。信赖用 ludanfolo，需要用 puha |
| A feta B | A 影响 B | 影响源在前。直接指定导致的结果实例用 sago |
| A mebu B | A 是 B 的成员 | 团体可有成员。加入的事件用 lodu |
| A dele B | A 代表 B 行事 | 表达式或符号表示的意义用 lebe |

~~~text
Duhe gahi yu.
Duhe topo yu.
Buku topo na gatu sila.
Wi soma na buku fike topo na gatu tomi.
~~~

第一封信可以只写你要修的灯，第二句把你列为话题。第三句用 sila 谈猫这一类，第四句是我读一本关于某只猫的书。谈命题内容可用 kahe。

**“属于”和“包含”**　bobe gatu 直接分类。物品属于我说 bobe na dofi tife ni wi。tife 调换关系的两端，所以下列关系都可以反过来说。

| 从部分或成员说起 | 从另一端说起 |
|---|---|
| A suwi B　A 是 B 的部件或内容部分 | B na suwi tife ni A　B 包含 A 这一部分 |
| A kamu B　A 在 B 里面 | B na kamu tife ni A　B 里面有 A |
| A mebu B　A 是 B 的成员 | B na mebu tife ni A　B 有成员 A |
| A teha B　元素 A 属于集合 B | B na teha tife ni A　集合 B 含元素 A |
| A toho B　集合 A 是 B 的子集 | B na toho tife ni A　集合 B 包含子集 A |

集合运算启用 math，换位和等同启用 logic。toho 允许相等，真子集用 pose。事件的部分用 mode。bobe na lida mahi 说主要材质为木材。材料、容器里装的东西和构件是三种关系。

**完整组成**　要明确列尽，把全部成员的集合与列举集合相等同。

~~~text
Bobe na mebu tife ni ni huko ni losa na wi sayo yu.
~~~

左边是这个团体的全体成员，右边是我和你。列出全部部件时把 mebu 换为 suwi，并保持相同的划分层次。集合不保存次序和重复次数。见教材选修 13–15。

## 4　在同一次动作上添加细节

~~~text
na wi koti bobe ni meba fubu belo
~~~

把人和物简写成 I、b。koti°(I,b) 展开为 ∃r koti(r,I,b)，表示至少有一次我切这个物件。r 指这次切割。meba 把工具关系接到同一个 r 上。取消“简写”可看到 fubu(s,r,工具)，其中 s 是工具关系自身的实例。继续加 meba fudo kowa，地点也限定这次切割。要数切了几次，用 gami 取出实例。

## 5　让听者知道下一句指谁

~~~text
wi poda na gatu liyu hoti ne hoti biye.
~~~

ne 标明句界，效果与句号相同。口语也可以用长停顿结束一句。这里 ne 同时补齐上一组省去的 ni。

liyu 引入满足条件的个体，并用 hoti 标记它。下一句的 hoti 取回同一只猫。若第一句改用 gatu tomi，存在量化仍然成立，但没有给第二句留下这个标记。严格模式会指出找不到绑定者。更多作用域边界见规范 §4。

**只接着说一句，用 hupu。** `Wi poda gatu. Hupu biye.` 我看见一只猫。它在睡觉。再说 `Hupu huho.` 仍指这只猫。插入其他话题或跨过段界，就不能跳回去找它。

**有两个候选，用 moma 指定。** 开启 logic 和 speech。两句都说猫追狗，换个位置就能换掉跑者。

~~~text
Gatuimoma hole foyo. Hupu taye.    猫在跑。
Gatu hole foyoimoma. Hupu taye.    狗在跑。
~~~

**隔几句再提，用带提示的标签。** `Wi poda gatunliyu. Wi poda foyonliyu. Gatunhoti biye.` 我看见一只猫，又看见一条狗。那只猫在睡觉。这里的 `gatunliyu` 等于 `gatu liyu gatunhoti`。要标记另一只猫，可说 `gatu liyu gatunhofu`。六个标签都能这样接在普通实词后面。

**讲完一段，收回标签。** 在解析器里选“语篇”，试读下面两段。第一段的甲是猫，第二段的甲是狗。

~~~text
Na. Wi poda na gatu liyu hoti. Hoti biye. Ni.
Na. Wi poda na foyo liyu hoti. Hoti taye. Ni.
~~~

我看见一只猫。它在睡觉。我看见一条狗。它在跑。口语把段首读作 `na ne`，段尾读作 `ne ni`。例如第一段可连读为 `nane wi poda na gatu liyu hoti ne hoti biye neni`。如果后面还要接着说那只猫，就在段外引入它。

回指标签有六个。先念 ho，接上一至六的首辅音 t、f、k、s、m、b，奇数收 i，偶数收 u。标签只区分对象，随时可以直接用丁 hosu。

| 甲 | 乙 | 丙 | 丁 | 戊 | 己 |
|---|---|---|---|---|---|
| hoti | hofu | hoki | hosu | homi | hobu |

~~~text
wi poda na gatu liyu hoti.    我看见一只猫。
wi poda na fisa liyu hofu.    我看见一条鱼。
hoti lufu hofu.               那只猫吃那条鱼。
~~~

说到交谈双方，单数用 wi、yu。打开交际模组后，hiwi 指我方，不含你。hiyu 把你也算进来。huyu 指你们。例如 hiwi poda huyu 表示“我们看见你们”。这些人称词随话轮取值，不需要先用 liyu 引入。

## 6　名字、原话与转述

### 名字、借词与原文

~~~text
oAnna poda noMalikao.
oAnna lufu na aSushi tomi.
oAnna lume eShanhai.
~~~

安娜看见玛莉卡，吃寿司，说出“Shanhai”。两拍的词体把用途写在前面，o 取所指，a 借作实词，e 取文字。oAnna 的 o 和 A 之间读一个喉塞音。Shanhai 中的 ai 合一拍。任意长度都可用 no 开头，末尾标用途。长式里的分读空格不计入名字，保留原拼写可用 nuo「Anna Lee」。

### 区别原话和转述

~~~text
oLuma lume 「wi biye」
~~~

露玛说出了“wi biye”这段原话。引文里的人称保留在文本中。

~~~text
oLuma sewi na fami biye
~~~

露玛说她自己在睡觉。这里报告的是一个命题，fami 在报告内部取原说者。查看树和公式，可以看到第一句保留 Text，第二句则组合了一个睡觉的命题。

原话中的说者、听者、时刻、地点依次用 fami、fahu、fata、fawa。要查一次已知的发话，把第一音节换成 he。例如给昨天的一次发话留下标记，再取它的说者。

~~~text
na na oLuma lume 「hi」 ni gami ni liyu hoti pabi.
na hoti hemi ni losa oLuma.
~~~

转述的内容也可以包含推测。oLuma somo oToma na na fami poda fahu ni tafi 意为露玛告诉托玛，据已知信息，自己可能看见了对方。把 tafi 改成 kafu，就变成根据同样的信息判断自己一定看见了对方。

## 7　问一句，接一句

~~~text
na ye fupe biye ni pahe. oLuma dola.
~~~

开启“双人轮换”。第一人问谁在睡觉，另一人回答露玛。fupe 要求同一个对象既是人又在睡觉。pahe 用这一性质提问，dola 提供一个对象作答。展开“话语记录”，检查第二轮回应了哪一轮，以及答话人承诺的命题。

## 8　把同一规则用于数学

同一种运算可以连说。tame sado fagi kayo 表示 1 + 2 + 3，tame sayo fagi kayo 表示集合 {1,2,3}。tame dasi fagi kayo 读作 1 < 2 < 3，换成 teyo 则要求三个数两两不同。

~~~text
na fagi sado kayo ni losa musa
~~~

左组是二加三，losa 表示相等，musa 表示五。仍旧由第二项决定如何组合，括号决定运算顺序。解析器打印等式，不计算或证明等式。关闭数学模组，再观察数词和加法怎样回到一般解释。

进一步阅读可从 [规范](SULI.md) §3 的类型与实例入手，或在 [例句集](EXAMPLES.md) 中选择对应主题。

## 笑声和感叹

`Haha!` 表示笑声，`Wi lafi.` 表示我笑。独立感叹也可写成 `Ha!`（笑）、`A!`（惊讶）、`Ya!`（恍然）和 `Wa!`（赞叹）。短式后紧接句号或叹号。比较 `Wa!` 和 `Bobe wa.`，后一句说这是一个地方。

## 9　同一个人，同一本书

Wi podaibupu yu bobe. 我看见你，也看见这位。podaibupu 是 na poda bupu ni 的紧缩式，可以接两个或更多宾语。Yeutomi podaibupu wi yu. 只选一次见证人。即使你我各有人看见，也未必有一个人同时看见了我们俩。

把 Wi soma 的宾语留空，就得到“我读的”。Buku beke wiusoma 是“我读的书”。如果要说“人人都读过的书”，用 Buku fike somaitife yeutehu。先交换读者和读物，再用 yeutehu 给读者量化。

Yeutehu na fibo fipe gatu balu. 每个人都喜欢自己喂养的每只猫。把一个人固定下来，先找他喂的猫，再逐只问他是否喜欢。没喂猫的人也符合这个条件。若只数他既喂又喜欢的猫，用 fibo bigu balu。

Gatu mayu biye ni meba fudo kowa. 很多猫在这里睡觉。地点限定睡眠，数量统计猫。若要指定时间，可以用外层的时间词。Mifu goko ni malo. 表示昨天有时没下雨。Mifu malo ni goko. 表示昨天一次雨都没下。裸句的时间由语境决定。

[核心语义 · 四页](core.html) · [语义 PDF](Suli-core.pdf) · [关系从句与量化练习](relative.html)
