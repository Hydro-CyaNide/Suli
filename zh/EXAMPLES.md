# Suli｜全部对照例句

严格模式。非交际例启用 logic、math，交际例再启用 speech 和 alternate。编号对应网页。全部原始树与参数见 data/examples.jsonl。

## 基础

### 1　每个人都读至少一本书，书可以不同

~~~text
na ye tehu ni soma na buku tomi
(soma (tehu ye) (tomi buku))
∀x1:e.((ye°(x1) → ∃x2:e.((buku°(x2) ∧ soma°(x1, x2)))))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃x2:e.((∃r2:e.(buku(r2, x2)) ∧ ∃r3:e.(soma(r3, x1, x2))))))
~~~

### 2　有一本书，人人都读它

~~~text
na buku tomi ni na soma tife ni na ye tehu
((tife soma) (tomi buku) (tehu ye))
∃x1:e.((buku°(x1) ∧ ∀x2:e.((ye°(x2) → soma°(x2, x1)))))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∀x2:e.((∃r2:e.(ye(r2, x2)) → ∃r3:e.(soma(r3, x2, x1))))))
~~~

### 3　有一本书人人都读，显式绑定

~~~text
buku tomi na hoti tete na na ye tehu ni soma hoti
(tomi buku (tete hoti (soma (tehu ye) hoti)))
∃x1:e.((buku°(x1) ∧ ∀x2:e.((ye°(x2) → soma°(x2, x1)))))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∀x2:e.((∃r2:e.(ye(r2, x2)) → ∃r3:e.(soma(r3, x2, x1))))))
~~~

### 4　我看见你

~~~text
wi poda yu
(poda wi yu)
poda°(wi°, yu°)
∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))
~~~

### 5　我把这个给你

~~~text
wi dati bobe yu
(dati wi bobe yu)
dati°(wi°, bobe°, yu°)
∃r1:e.(dati(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))), ιv3:e.(∃r4:e.(yu(r4, v3)))))
~~~

### 6　露玛是老师

~~~text
oLuma pifi
(pifi (famo Text("Luma")))
pifi°(famo°(Text("Luma")))
∃r1:e.(pifi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1)))))
书面　na 「Luma」 famo ni pifi
口语　oLuma pifi
~~~

### 7　有一只猫在睡觉

~~~text
gatu tomi biye
(tomi gatu biye)
∃x1:e.((gatu°(x1) ∧ biye°(x1)))
∃x1:e.((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(biye(r2, x1))))
~~~

### 8　每个开心的孩子都在笑

~~~text
na bala fupe huho ni tehu lafi
(tehu (fupe bala huho) lafi)
∀x1:e.(((bala°(x1) ∧ huho°(x1)) → lafi°(x1)))
∀x1:e.(((∃r1:e.(bala(r1, x1)) ∧ ∃r2:e.(huho(r2, x1))) → ∃r3:e.(lafi(r3, x1))))
~~~

### 9　我看见至少一只猫

~~~text
gatu tomi na wi poda
(tomi gatu (poda wi))
∃x1:e.((gatu°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 10　我读那本唯一的书

~~~text
wi soma na buku gaya
(soma wi (gaya buku))
soma°(wi°, ιx1:e.(buku°(x1)))
∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιx1:e.(∃r3:e.(buku(r3, x1)))))
~~~

### 11　每个人都爱自己

~~~text
ye tehu na hoti tete na hoti puti hoti
(tehu ye (tete hoti (puti hoti hoti)))
∀x1:e.((ye°(x1) → puti°(x1, x1)))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃r2:e.(puti(r2, x1, x1))))
~~~

### 12　每个孩子都喜欢某个爱他的人

~~~text
bala tehu na hoti tete na ye tomi na hofu tete na na hoti balu hofu ni sala na hofu puti hoti
(tehu bala (tete hoti (tomi ye (tete hofu (sala (balu hoti hofu) (puti hofu hoti))))))
∀x1:e.((bala°(x1) → ∃x2:e.((ye°(x2) ∧ (balu°(x1, x2) ∧ puti°(x2, x1))))))
∀x1:e.((∃r1:e.(bala(r1, x1)) → ∃x2:e.((∃r2:e.(ye(r2, x2)) ∧ (∃r3:e.(balu(r3, x1, x2)) ∧ ∃r4:e.(puti(r4, x2, x1)))))))
~~~

### 13　我曾见过你

~~~text
wi poda yu ni febi
补全分组　na wi poda yu ni febi
(febi (poda wi yu))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](poda°(wi°, yu°))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2))))))))
~~~

### 14　我从没见过你

~~~text
wi poda yu ni febi ni goko
补全分组　na na wi poda yu ni febi ni goko
(goko (febi (poda wi yu)))
¬(∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](poda°(wi°, yu°)))))
¬(∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))))))
~~~

### 15　过去有一刻我没看见你

~~~text
wi poda yu ni goko ni febi
补全分组　na na wi poda yu ni goko ni febi
(febi (goko (poda wi yu)))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](¬(poda°(wi°, yu°)))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](¬(∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))))))
~~~

### 16　昨天指定的时刻，露玛在睡觉

~~~text
fiwa pele na na 「Luma」 famo ni biye
(pele fiwa (biye (famo Text("Luma"))))
@[fiwa°](biye°(famo°(Text("Luma"))))
@[ιv1:e.(∃r1:e.(fiwa(r1, v1)))](∃r2:e.(biye(r2, ιv2:e.(∃r3:e.(famo(r3, Text("Luma"), v2))))))
书面　fiwa pele na na 「Luma」 famo ni biye ni
口语　fiwa pele na oLuma biye ni
~~~

### 17　我相信你正在睡觉

~~~text
wi luda na yu biye
(luda wi (biye yu))
luda°(wi°, ⟨biye°(yu°)⟩)
∃r1:e.(luda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(yu(r4, v2)))))⟩))
~~~

### 18　如果下雨，我就在那座唯一的房子里

~~~text
mifu tufa na wi kamu na buwo gaya
(tufa mifu (kamu wi (gaya buwo)))
(mifu°() → kamu°(wi°, ιx1:e.(buwo°(x1))))
(∃r1:e.(mifu(r1)) → ∃r2:e.(kamu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), ιx1:e.(∃r4:e.(buwo(r4, x1))))))
~~~

### 19　没有学生在哭

~~~text
fuge sole haya
(sole fuge haya)
¬(∃x1:e.((fuge°(x1) ∧ haya°(x1))))
¬(∃x1:e.((∃r1:e.(fuge(r1, x1)) ∧ ∃r2:e.(haya(r2, x1)))))
~~~

### 20　恰有一位老师在工作

~~~text
pifi fako mamo
(fako pifi mamo)
∃!x1:e.((pifi°(x1) ∧ mamo°(x1)))
∃!x1:e.((∃r1:e.(pifi(r1, x1)) ∧ ∃r2:e.(mamo(r2, x1))))
~~~

### 21　明天指定的时刻，我去那所唯一的学校

~~~text
lifa pele na wi meka na fetu gaya
(pele lifa (meka wi (gaya fetu)))
@[lifa°](meka°(wi°, ιx1:e.(fetu°(x1))))
@[ιv1:e.(∃r1:e.(lifa(r1, v1)))](∃r2:e.(meka(r2, ιv2:e.(∃r3:e.(wi(r3, v2))), ιx1:e.(∃r4:e.(fetu(r4, x1))))))
~~~

### 22　我学习素理语，连续拼写

~~~text
wikupioSuli
(kupi wi (famo Text("Suli")))
kupi°(wi°, famo°(Text("Suli")))
∃r1:e.(kupi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Suli"), v2)))))
书面　wi kupi na 「Suli」 famo ni
口语　wi kupi oSuli
~~~

### 23　我问你是否需要我

~~~text
wi mema na yu puha wi
(mema wi (puha yu wi))
mema°(wi°, ⟨puha°(yu°, wi°)⟩)
∃r1:e.(mema(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨∃r3:e.(puha(r3, ιv2:e.(∃r4:e.(yu(r4, v2))), ιv3:e.(∃r5:e.(wi(r5, v3)))))⟩))
~~~

### 24　我请求你帮助我

~~~text
wi tawo na yu hife wi
(tawo wi (hife yu wi))
tawo°(wi°, ⟨hife°(yu°, wi°)⟩)
∃r1:e.(tawo(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨∃r3:e.(hife(r3, ιv2:e.(∃r4:e.(yu(r4, v2))), ιv3:e.(∃r5:e.(wi(r5, v3)))))⟩))
~~~

### 25　我谢谢你

~~~text
wi dawi yu
(dawi wi yu)
dawi°(wi°, yu°)
∃r1:e.(dawi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))
~~~

### 26　这是苹果，苹果也有关系实例

~~~text
bobe mela
(mela bobe)
mela°(bobe°)
∃r1:e.(mela(r1, ιv1:e.(∃r2:e.(bobe(r2, v1)))))
~~~

### 27　有一个红苹果，量化的是物体

~~~text
mela tomi pame
(tomi mela pame)
∃x1:e.((mela°(x1) ∧ pame°(x1)))
∃x1:e.((∃r1:e.(mela(r1, x1)) ∧ ∃r2:e.(pame(r2, x1))))
~~~

### 28　这个东西是苹果，这一关系在昨天成立

~~~text
na bobe mela ni fohi pabi
(fohi (mela bobe) pabi)
∃r1:e.((mela(r1, bobe°) ∧ pabi°(r1)))
∃r1:e.((mela(r1, ιv1:e.(∃r2:e.(bobe(r2, v1)))) ∧ ∃r3:e.(pabi(r3, r1))))
~~~

### 29　我用那个东西切这个，地点在这里

~~~text
wi koti bobe ni meba fubu belo ni meba fudo kowa
补全分组　na na wi koti bobe ni meba fubu belo ni meba fudo kowa
(meba (meba (koti wi bobe) fubu belo) fudo kowa)
∃r1:e.(((koti(r1, wi°, bobe°) ∧ fubu°(r1, belo°)) ∧ fudo°(r1, kowa°)))
∃r1:e.(((koti(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ∃r4:e.(fubu(r4, r1, ιv3:e.(∃r5:e.(belo(r5, v3)))))) ∧ ∃r6:e.(fudo(r6, r1, ιv4:e.(∃r7:e.(kowa(r7, v4)))))))
~~~

### 30　我在这里用一把刀切一个苹果

~~~text
na na na wi koti na mela tomi ni ni meba fubu na hele tomi ni ni meba fudo kowa
(meba (meba (koti wi (tomi mela)) fubu (tomi hele)) fudo kowa)
∃x1:e.((hele°(x1) ∧ ∃x2:e.((mela°(x2) ∧ ∃r3:e.(((koti(r3, wi°, x2) ∧ fubu°(r3, x1)) ∧ fudo°(r3, kowa°)))))))
∃x1:e.((∃r1:e.(hele(r1, x1)) ∧ ∃x2:e.((∃r2:e.(mela(r2, x2)) ∧ ∃r3:e.(((koti(r3, ιv1:e.(∃r4:e.(wi(r4, v1))), x2) ∧ ∃r5:e.(fubu(r5, r3, x1))) ∧ ∃r6:e.(fudo(r6, r3, ιv2:e.(∃r7:e.(kowa(r7, v2)))))))))))
~~~

### 31　我昨天没有切这个

~~~text
na na wi koti bobe ni fohi pabi ni goko
(goko (fohi (koti wi bobe) pabi))
¬(∃r1:e.((koti(r1, wi°, bobe°) ∧ pabi°(r1))))
¬(∃r1:e.((koti(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ∃r4:e.(pabi(r4, r1)))))
~~~

### 32　我切过这个，有一次不在昨天

~~~text
na wi koti bobe ni fohi na pabi sise
(fohi (koti wi bobe) (sise pabi))
∃r1:e.((koti(r1, wi°, bobe°) ∧ ¬(pabi°(r1))))
∃r1:e.((koti(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ¬(∃r4:e.(pabi(r4, r1)))))
~~~

### 33　昨天我切这个恰好一次

~~~text
na na wi koti bobe ni gami ni fako pabi
(fako (gami (koti wi bobe)) pabi)
∃!x1:e.((koti(x1, wi°, bobe°) ∧ pabi°(x1)))
∃!x1:e.((koti(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ ∃r3:e.(pabi(r3, x1))))
~~~

### 34　我可能吃这个

~~~text
wi lufu bobe ni migi
补全分组　na wi lufu bobe ni migi
(migi (lufu wi bobe))
◇(lufu°(wi°, bobe°))
◇[Generic](∃r1:e.(lufu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))))))
~~~

### 35　我可能没吃这个

~~~text
wi lufu bobe ni goko ni migi
补全分组　na na wi lufu bobe ni goko ni migi
(migi (goko (lufu wi bobe)))
◇(¬(lufu°(wi°, bobe°)))
◇[Generic](¬(∃r1:e.(lufu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))))
~~~

### 36　我不可能吃这个

~~~text
wi lufu bobe ni migi ni goko
补全分组　na na wi lufu bobe ni migi ni goko
(goko (migi (lufu wi bobe)))
¬(◇(lufu°(wi°, bobe°)))
¬(◇[Generic](∃r1:e.(lufu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))))
~~~

### 37　我必然吃这个

~~~text
na wi lufu bobe ni lohu
(lohu (lufu wi bobe))
□(lufu°(wi°, bobe°))
¬(◇[Generic](¬(∃r1:e.(lufu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))))))))
~~~

### 38　我相信你可能在睡觉

~~~text
wi luda na na yu biye ni migi
(luda wi (migi (biye yu)))
luda°(wi°, ⟨◇(biye°(yu°))⟩)
∃r1:e.(luda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨◇[Generic](∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(yu(r4, v2))))))⟩))
~~~

### 39　每个人都在这里读某本书

~~~text
na na ye tehu ni soma na buku tomi ni ni meba fudo kowa
(meba (soma (tehu ye) (tomi buku)) fudo kowa)
∀x1:e.((ye°(x1) → ∃x2:e.((buku°(x2) ∧ ∃r3:e.((soma(r3, x1, x2) ∧ fudo°(r3, kowa°)))))))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃x2:e.((∃r2:e.(buku(r2, x2)) ∧ ∃r3:e.((soma(r3, x1, x2) ∧ ∃r4:e.(fudo(r4, r3, ιv1:e.(∃r5:e.(kowa(r5, v1)))))))))))
~~~

### 40　给定时刻发生的切割，时间作为关系

~~~text
wi koti bobe ni meba feye fiwa
补全分组　na wi koti bobe ni meba feye fiwa
(meba (koti wi bobe) feye fiwa)
∃r1:e.((koti(r1, wi°, bobe°) ∧ feye°(r1, fiwa°)))
∃r1:e.((koti(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ∃r4:e.(feye(r4, r1, ιv3:e.(∃r5:e.(fiwa(r5, v3)))))))
~~~

### 41　一次切割导致一次哭泣

~~~text
na na na wi koti bobe ni gami ni tomi ni sago na na na yu haya ni gami ni tomi
(sago (tomi (gami (koti wi bobe))) (tomi (gami (haya yu))))
∃x1:e.((koti(x1, wi°, bobe°) ∧ ∃x2:e.((haya(x2, yu°) ∧ sago°(x1, x2)))))
∃x1:e.((koti(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ ∃x2:e.((haya(x2, ιv3:e.(∃r3:e.(yu(r3, v3)))) ∧ ∃r4:e.(sago(r4, x1, x2))))))
~~~

### 159　有猫吃鱼

~~~text
gatu lufu fisa
(lufu gatu fisa)
语义输入　(lufu (tomi gatu) (tomi fisa))
∃x1:e.((gatu°(x1) ∧ ∃x2:e.((fisa°(x2) ∧ lufu°(x1, x2)))))
∃x1:e.((∃r1:e.(gatu(r1, x1)) ∧ ∃x2:e.((∃r2:e.(fisa(r2, x2)) ∧ ∃r3:e.(lufu(r3, x1, x2))))))
~~~

### 170　我打算买车

~~~text
wi pedo na wi bowo tukendoye
(pedo wi (bowo wi tukendoye))
语义输入　(pedo wi (bowo wi (tomi tukendoye)))
pedo°(wi°, ⟨∃x1:e.((tukendoye°(x1) ∧ bowo°(wi°, x1)))⟩)
∃r1:e.(pedo(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨∃x1:e.((∃r3:e.(tukendoye(r3, x1)) ∧ ∃r4:e.(bowo(r4, ιv2:e.(∃r5:e.(wi(r5, v2))), x1))))⟩))
~~~

### 171　我正在造电脑

~~~text
wi hada mapunwe ni dofu
补全分组　na wi hada mapunwe ni dofu
(dofu (hada wi mapunwe))
语义输入　(dofu (hada wi (tomi mapunwe)))
PROG(∃x1:e.((mapunwe°(x1) ∧ hada°(wi°, x1))))
PROG(∃x1:e.((∃r1:e.(mapunwe(r1, x1)) ∧ ∃r2:e.(hada(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1)))))
~~~

## 回指

### 42　驴句 · 每个农夫喂他拥有的每一头驴

~~~text
na fama fike dofi na dagi liyu hofu ni ni tehu na hofu na fibo tife
(tehu (fike fama dofi (liyu dagi hofu)) ((tife fibo) hofu))
∀x1:e.(∀x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) → fibo°(x1, x2))))
∀x1:e.(∀x2:e.(((∃r1:e.(fama(r1, x1)) ∧ (∃r2:e.(dagi(r2, x2)) ∧ ∃r3:e.(dofi(r3, x1, x2)))) → ∃r4:e.(fibo(r4, x1, x2)))))
~~~

### 43　驴句 · 每个有驴的农夫至少喂其中一头

~~~text
na fama fike dofi na dagi liyu hofu ni ni mufo na hofu na fibo tife
(mufo (fike fama dofi (liyu dagi hofu)) ((tife fibo) hofu))
∀x1:e.((∃x2:e.((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2)))) → ∃x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) ∧ fibo°(x1, x2)))))
∀x1:e.((∃x2:e.((∃r1:e.(fama(r1, x1)) ∧ (∃r2:e.(dagi(r2, x2)) ∧ ∃r3:e.(dofi(r3, x1, x2))))) → ∃x2:e.(((∃r1:e.(fama(r1, x1)) ∧ (∃r2:e.(dagi(r2, x2)) ∧ ∃r3:e.(dofi(r3, x1, x2)))) ∧ ∃r4:e.(fibo(r4, x1, x2))))))
~~~

### 44　条件句 · 如果农夫有驴，他就喂它

~~~text
na na fama liyu hoti ni dofi na dagi liyu hofu ni ni tufa na hoti fibo hofu
(tufa (dofi (liyu fama hoti) (liyu dagi hofu)) (fibo hoti hofu))
∀x1:e.(∀x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) → fibo°(x1, x2))))
∀x1:e.(∀x2:e.(((∃r1:e.(fama(r1, x1)) ∧ (∃r2:e.(dagi(r2, x2)) ∧ ∃r3:e.(dofi(r3, x1, x2)))) → ∃r4:e.(fibo(r4, x1, x2)))))
~~~

### 45　引入一只猫，后续陈述它在睡觉

~~~text
na wi poda na gatu liyu hoti ni ni sala na hoti biye
(sala (poda wi (liyu gatu hoti)) (biye hoti))
∃x1:e.(((gatu°(x1) ∧ poda°(wi°, x1)) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ∃r4:e.(biye(r4, x1))))
Γ = {"hoti":"x1"}
~~~

### 46　先行词可以在否定内使用

~~~text
na wi poda na gatu liyu hoti ni ni sala na na hoti biye ni goko
(sala (poda wi (liyu gatu hoti)) (goko (biye hoti)))
∃x1:e.(((gatu°(x1) ∧ poda°(wi°, x1)) ∧ ¬(biye°(x1))))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ¬(∃r4:e.(biye(r4, x1)))))
Γ = {"hoti":"x1"}
~~~

### 47　从切割中提取一次实例，并回指它的地点

~~~text
na na na wi koti bobe ni gami ni liyu hoti pabi ni sala na hoti fudo kowa
(sala (liyu (gami (koti wi bobe)) hoti pabi) (fudo hoti kowa))
∃x1:e.(((koti(x1, wi°, bobe°) ∧ pabi°(x1)) ∧ fudo°(x1, kowa°)))
∃x1:e.(((koti(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ ∃r3:e.(pabi(r3, x1))) ∧ ∃r4:e.(fudo(r4, x1, ιv3:e.(∃r5:e.(kowa(r5, v3)))))))
Γ = {"hoti":"x1"}
~~~

## 逻辑

### 48　有些学生并没有睡觉

~~~text
fuge tomi na biye sise
(tomi fuge (sise biye))
∃x1:e.((fuge°(x1) ∧ ¬(biye°(x1))))
∃x1:e.((∃r1:e.(fuge(r1, x1)) ∧ ¬(∃r2:e.(biye(r2, x1)))))
~~~

### 49　并非所有学生都在睡觉

~~~text
na fuge tehu biye ni goko
(goko (tehu fuge biye))
¬(∀x1:e.((fuge°(x1) → biye°(x1))))
¬(∀x1:e.((∃r1:e.(fuge(r1, x1)) → ∃r2:e.(biye(r2, x1)))))
~~~

### 50　至少三名学生各读一本书

~~~text
fuge fida kayo na hoti tete na hoti soma na buku tomi
(fida fuge kayo (tete hoti (soma hoti (tomi buku))))
(card({x1 | (fuge°(x1) ∧ ∃x2:e.((buku°(x2) ∧ soma°(x1, x2))))}) ≥ 3)
(card({x1 | (∃r1:e.(fuge(r1, x1)) ∧ ∃x2:e.((∃r2:e.(buku(r2, x2)) ∧ ∃r3:e.(soma(r3, x1, x2)))))}) ≥ 3)
~~~

### 51　至多两个孩子在哭

~~~text
bala sowa fagi haya
(sowa bala fagi haya)
(card({x1 | (bala°(x1) ∧ haya°(x1))}) ≤ 2)
(card({x1 | (∃r1:e.(bala(r1, x1)) ∧ ∃r2:e.(haya(r2, x1)))}) ≤ 2)
~~~

### 52　严格过半的人喜欢自己

~~~text
ye fuyu na balu lule
(fuyu ye (lule balu))
(card({x1 | (ye°(x1) ∧ balu°(x1, x1))}) > card({x2 | (ye°(x2) ∧ ¬(balu°(x2, x2)))}))
(card({x1 | (∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(balu(r2, x1, x1)))}) > card({x2 | (∃r3:e.(ye(r3, x2)) ∧ ¬(∃r4:e.(balu(r4, x2, x2))))}))
~~~

### 53　凡是人且不是教师的，都是人

~~~text
na ye bewi pifi ni tehu ye
(tehu (bewi ye pifi) ye)
∀x1:e.(((ye°(x1) ∧ ¬(pifi°(x1))) → ye°(x1)))
∀x1:e.(((∃r1:e.(ye(r1, x1)) ∧ ¬(∃r2:e.(pifi(r2, x1)))) → ∃r3:e.(ye(r3, x1))))
~~~

### 54　有一个人认识某个爱你的人

~~~text
ye tomi na yu na na guhe mudu puti ni tife
(tomi ye ((tife (mudu guhe puti)) yu))
∃x1:e.((ye°(x1) ∧ ∃x2:e.((guhe°(x1, x2) ∧ puti°(x2, yu°)))))
∃x1:e.((∃r1:e.(ye(r1, x1)) ∧ ∃x2:e.((∃r2:e.(guhe(r2, x1, x2)) ∧ ∃r3:e.(puti(r3, x2, ιv1:e.(∃r4:e.(yu(r4, v1)))))))))
~~~

### 55　露玛和托玛恰有一人在睡觉

~~~text
na na 「Luma」 famo ni biye ni liwa na na 「Toma」 famo ni biye
(liwa (biye (famo Text("Luma"))) (biye (famo Text("Toma"))))
(biye°(famo°(Text("Luma"))) ⊕ biye°(famo°(Text("Toma"))))
(∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))))) ⊕ ∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(famo(r4, Text("Toma"), v2))))))
书面　na na 「Luma」 famo ni biye ni liwa na na 「Toma」 famo ni biye ni
口语　na oLuma biye ni liwa na oToma biye ni
~~~

### 56　除非下雨，否则我去这里

~~~text
na wi meka kowa ni sude mifu
(sude (meka wi kowa) mifu)
(¬(mifu°()) → meka°(wi°, kowa°))
(¬(∃r1:e.(mifu(r1))) → ∃r2:e.(meka(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), ιv2:e.(∃r4:e.(kowa(r4, v2))))))
~~~

### 57　要是下雨，我就会在这里

~~~text
mifu muli na wi fudo kowa
(muli mifu (fudo wi kowa))
(mifu°() □→ fudo°(wi°, kowa°))
(∃r1:e.(mifu(r1)) □→ ∃r2:e.(fudo(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), ιv2:e.(∃r4:e.(kowa(r4, v2))))))
~~~

### 58　每个人都有一本可能会读的书

~~~text
ye tehu na hoti tete na buku tomi na hofu tete na na hoti soma hofu ni migi
(tehu ye (tete hoti (tomi buku (tete hofu (migi (soma hoti hofu))))))
∀x1:e.((ye°(x1) → ∃x2:e.((buku°(x2) ∧ ◇(soma°(x1, x2))))))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃x2:e.((∃r2:e.(buku(r2, x2)) ∧ ◇[Generic](∃r3:e.(soma(r3, x1, x2)))))))
~~~

### 59　可能存在一本人人都读的书

~~~text
na na buku tomi ni na soma tife ni na ye tehu ni ni migi
(migi ((tife soma) (tomi buku) (tehu ye)))
◇(∃x1:e.((buku°(x1) ∧ ∀x2:e.((ye°(x2) → soma°(x2, x1))))))
◇[Generic](∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∀x2:e.((∃r2:e.(ye(r2, x2)) → ∃r3:e.(soma(r3, x2, x1)))))))
~~~

## 时体情态

### 60　我当时正在读这个

~~~text
na na wi soma bobe ni dofu ni febi
(febi (dofu (soma wi bobe)))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](PROG(soma°(wi°, bobe°)))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](PROG(∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))))))
~~~

### 61　到那时我将已经读过这个

~~~text
na na wi soma bobe ni fawi ni gegu
(gegu (fawi (soma wi bobe)))
∃t1:e.(((IsTime(t1) ∧ Before(S, t1)) ∧ @[t1](PERF(soma°(wi°, bobe°)))))
∃t1:e.(((IsTime(t1) ∧ Before(S, t1)) ∧ @[t1](PERF(∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))))))
~~~

### 62　到昨天指定时刻我已读过这个

~~~text
fiwa pele na na wi soma bobe ni fawi
(pele fiwa (fawi (soma wi bobe)))
@[fiwa°](PERF(soma°(wi°, bobe°)))
@[ιv1:e.(∃r1:e.(fiwa(r1, v1)))](PERF(∃r2:e.(soma(r2, ιv2:e.(∃r3:e.(wi(r3, v2))), ιv3:e.(∃r4:e.(bobe(r4, v3)))))))
~~~

### 63　过去的习惯 · 我以前常常游泳

~~~text
na na wi taha ni lopo ni febi
(febi (lopo (taha wi)))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](HAB(taha°(wi°)))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](HAB(∃r1:e.(taha(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))))
~~~

### 64　我正准备出发去那儿

~~~text
na wi meka suho ni lise
(lise (meka wi suho))
PROSP(meka°(wi°, suho°))
PROSP(∃r1:e.(meka(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(suho(r3, v2))))))
~~~

### 65　我停止了阅读，不保证读完

~~~text
na wi soma bobe ni gaka
(gaka (soma wi bobe))
STOP(soma°(wi°, bobe°))
STOP(∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))))))
~~~

### 66　我把这个读完了

~~~text
na wi soma bobe ni fomu
(fomu (soma wi bobe))
FINISH(soma°(wi°, bobe°))
FINISH(∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))))))
~~~

### 67　我一直等待你，直到你到这里

~~~text
na wi tosu yu ni sibo na yu fudo kowa
(sibo (tosu wi yu) (fudo yu kowa))
∃x1:e.(((IsTime(x1) ∧ ¬(Before(x1, S))) ∧ (@[x1](fudo°(yu°, kowa°)) ∧ ∀t1:e.(((IsTime(t1) ∧ (¬(Before(t1, S)) ∧ Before(t1, x1))) → @[t1](tosu°(wi°, yu°)))))))
∃x1:e.(((IsTime(x1) ∧ ¬(Before(x1, S))) ∧ (@[x1](∃r1:e.(fudo(r1, ιv1:e.(∃r2:e.(yu(r2, v1))), ιv2:e.(∃r3:e.(kowa(r3, v2)))))) ∧ ∀t1:e.(((IsTime(t1) ∧ (¬(Before(t1, S)) ∧ Before(t1, x1))) → @[t1](∃r4:e.(tosu(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(yu(r6, v4)))))))))))
~~~

### 68　我有义务帮助你

~~~text
na wi hife yu ni lutu
(lutu (hife wi yu))
□ᴰ(hife°(wi°, yu°))
¬(◇[Norms](¬(∃r1:e.(hife(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2))))))))
~~~

### 69　我没有义务离开这里

~~~text
na na wi haye kowa ni lutu ni goko
(goko (lutu (haye wi kowa)))
¬(□ᴰ(haye°(wi°, kowa°)))
¬(¬(◇[Norms](¬(∃r1:e.(haye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(kowa(r3, v2)))))))))
~~~

### 70　我被禁止离开这里

~~~text
na wi haye kowa ni mito
(mito (haye wi kowa))
□ᴰ(¬(haye°(wi°, kowa°)))
¬(◇[Norms](¬(¬(∃r1:e.(haye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(kowa(r3, v2)))))))))
~~~

### 71　听说你可能正在工作

~~~text
na na na yu mamo ni dofu ni tafi ni luma
(luma (tafi (dofu (mamo yu))))
REPORT(◇ᴱ(PROG(mamo°(yu°))))
REPORT(◇[Knowledge](PROG(∃r1:e.(mamo(r1, ιv1:e.(∃r2:e.(yu(r2, v1))))))))
~~~

### 72　我有能力游泳

~~~text
wi libi na wi taha
(libi wi (taha wi))
libi°(wi°, ⟨taha°(wi°)⟩)
∃r1:e.(libi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨∃r3:e.(taha(r3, ιv2:e.(∃r4:e.(wi(r4, v2)))))⟩))
~~~

### 73　我打算明天那个时刻工作

~~~text
wi pedo na lifa pele na wi mamo
(pedo wi (pele lifa (mamo wi)))
pedo°(wi°, ⟨@[lifa°](mamo°(wi°))⟩)
∃r1:e.(pedo(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨@[ιv2:e.(∃r3:e.(lifa(r3, v2)))](∃r4:e.(mamo(r4, ιv3:e.(∃r5:e.(wi(r5, v3))))))⟩))
~~~

## 事件

### 74　这次工作持续了三小时

~~~text
na wi mamo ni meba seda na kayo dili
(meba (mamo wi) seda (dili kayo))
∃r1:e.((mamo(r1, wi°) ∧ seda°(r1, hours(3))))
∃r1:e.((mamo(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ ∃r3:e.(seda(r3, r1, hours(3)))))
~~~

### 75　我每周游泳两次，频率条件

~~~text
na wi taha ni meba fayo na fagi suha na tame kade
(meba (taha wi) fayo (suha fagi (kade tame)))
∃r1:e.((taha(r1, wi°) ∧ fayo°(r1, freq(2, weeks(1)))))
∃r1:e.((taha(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ ∃r3:e.(fayo(r3, r1, freq(2, weeks(1))))))
~~~

### 76　昨天我恰好切了三次这个

~~~text
na na wi koti bobe ni gami ni leye kayo pabi
(leye (gami (koti wi bobe)) kayo pabi)
(card({x1 | (koti(x1, wi°, bobe°) ∧ pabi°(x1))}) = 3)
(card({x1 | (koti(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ ∃r3:e.(pabi(r3, x1)))}) = 3)
~~~

### 77　我在这里至少两次见到你

~~~text
na na wi poda yu ni gami ni fida fagi na kowa na fudo tife
(fida (gami (poda wi yu)) fagi ((tife fudo) kowa))
(card({x1 | (poda(x1, wi°, yu°) ∧ fudo°(x1, kowa°))}) ≥ 2)
(card({x1 | (poda(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(yu(r2, v2)))) ∧ ∃r3:e.(fudo(r3, x1, ιv3:e.(∃r4:e.(kowa(r4, v3))))))}) ≥ 2)
~~~

### 78　我从这里出发，途经尼纳，走到那里

~~~text
na na na wi fiti ni meba soyu kowa ni meba fika na 「Nina」 famo ni ni meba lomo suho
(meba (meba (meba (fiti wi) soyu kowa) fika (famo Text("Nina"))) lomo suho)
∃r1:e.((((fiti(r1, wi°) ∧ soyu°(r1, kowa°)) ∧ fika°(r1, famo°(Text("Nina")))) ∧ lomo°(r1, suho°)))
∃r1:e.((((fiti(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ ∃r3:e.(soyu(r3, r1, ιv2:e.(∃r4:e.(kowa(r4, v2)))))) ∧ ∃r5:e.(fika(r5, r1, ιv3:e.(∃r6:e.(famo(r6, Text("Nina"), v3)))))) ∧ ∃r7:e.(lomo(r7, r1, ιv4:e.(∃r8:e.(suho(r8, v4)))))))
书面　na na na wi fiti ni meba soyu kowa ni meba fika na 「Nina」 famo ni ni meba lomo suho
口语　na na na wi fiti ni meba soyu kowa ni meba fika oNina ni meba lomo suho
~~~

### 79　我有意把这个给你，受益人是露玛

~~~text
na na wi dati bobe yu ni fohi mumo ni meba fehu na 「Luma」 famo ni
(meba (fohi (dati wi bobe yu) mumo) fehu (famo Text("Luma")))
∃r1:e.(((dati(r1, wi°, bobe°, yu°) ∧ mumo°(r1)) ∧ fehu°(r1, famo°(Text("Luma")))))
∃r1:e.(((dati(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))), ιv3:e.(∃r4:e.(yu(r4, v3)))) ∧ ∃r5:e.(mumo(r5, r1))) ∧ ∃r6:e.(fehu(r6, r1, ιv4:e.(∃r7:e.(famo(r7, Text("Luma"), v4)))))))
书面　na na wi dati bobe yu ni fohi mumo ni meba fehu na 「Luma」 famo ni
口语　na na wi dati bobe yu ni fohi mumo ni meba fehu oLuma
~~~

### 80　我用这个制作那个，材料是那棵唯一的树

~~~text
na na wi hada belo ni meba fubu bobe ni meba misu na tumu gaya
(meba (meba (hada wi belo) fubu bobe) misu (gaya tumu))
∃r1:e.(((hada(r1, wi°, belo°) ∧ fubu°(r1, bobe°)) ∧ misu°(r1, ιx1:e.(tumu°(x1)))))
∃r1:e.(((hada(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(belo(r3, v2)))) ∧ ∃r4:e.(fubu(r4, r1, ιv3:e.(∃r5:e.(bobe(r5, v3)))))) ∧ ∃r6:e.(misu(r6, r1, ιx1:e.(∃r7:e.(tumu(r7, x1)))))))
~~~

### 81　我的一次工作与一次降雨在时间上重叠

~~~text
na na na wi mamo ni gami ni tomi ni bami na na mifu gami ni tomi
(bami (tomi (gami (mamo wi))) (tomi (gami mifu)))
∃x1:e.((mamo(x1, wi°) ∧ ∃x2:e.((mifu(x2) ∧ bami°(x1, x2)))))
∃x1:e.((mamo(x1, ιv1:e.(∃r1:e.(wi(r1, v1)))) ∧ ∃x2:e.((mifu(x2) ∧ ∃r2:e.(bami(r2, x1, x2))))))
~~~

## 数字

### 82　三百零五等于三百加五

~~~text
na kayo lali na lata lali musa ni ni losa na na kayo guge gobi ni sado musa
(losa (lali kayo (lali lata musa)) (sado (guge kayo gobi) musa))
(305 = ((3 × 100) + 5))
~~~

### 83　三点零五等于三百零五除以一百

~~~text
na kayo bepa na lata lali musa ni ni losa na na kayo lali na lata lali musa ni ni sidi gobi
(losa (bepa kayo (lali lata musa)) (sidi (lali kayo (lali lata musa)) gobi))
(3.05 = (305 / 100))
~~~

### 84　负三小于零

~~~text
na kayo fiyu ni dasi lata
(dasi (fiyu kayo) lata)
(−(3) < 0)
~~~

### 85　四分之一等于百分之二十五

~~~text
na tame sidi sahu ni losa na na fagi lali musa ni todo
(losa (sidi tame sahu) (todo (lali fagi musa)))
((1 / 4) = pct(25))
~~~

### 86　先加再乘 · (2 + 3) × 4 = 20

~~~text
na na fagi sado kayo ni guge sahu ni losa na fagi lali lata
(losa (guge (sado fagi kayo) sahu) (lali fagi lata))
(((2 + 3) × 4) = 20)
~~~

### 87　先乘再加 · 2 + (3 × 4) = 14

~~~text
na fagi sado na kayo guge sahu ni ni losa na tame lali sahu
(losa (sado fagi (guge kayo sahu)) (lali tame sahu))
((2 + (3 × 4)) = 14)
~~~

### 88　二的三次方等于八

~~~text
na fagi fofo kayo ni losa lugo
(losa (fofo fagi kayo) lugo)
((2 ^ 3) = 8)
~~~

### 89　一小时等于六十分钟

~~~text
na tame dili ni losa na na buwe lali lata ni fise
(losa (dili tame) (fise (lali buwe lata)))
(hours(1) = minutes(60))
~~~

### 90　负二的绝对值为二

~~~text
na na fagi fiyu ni sopu ni losa fagi
(losa (sopu (fiyu fagi)) fagi)
(abs(−(2)) = 2)
~~~

## 数学

### 91　每个实数的平方非负

~~~text
na sefo bohu ni tehu na hoti tete na na hoti fofo fagi ni piyo lata
(tehu (bohu sefo) (tete hoti (piyo (fofo hoti fagi) lata)))
∀x1:e.(((x1 ∈ ℝ) → ((x1 ^ 2) ≥ 0)))
~~~

### 92　每个自然数都有一个更大的自然数

~~~text
na depi bohu ni tehu na hoti tete na na depi bohu ni tomi na hofu tete na hofu paso hoti
(tehu (bohu depi) (tete hoti (tomi (bohu depi) (tete hofu (paso hofu hoti)))))
∀x1:e.(((x1 ∈ ℕ) → ∃x2:e.(((x2 ∈ ℕ) ∧ (x2 > x1)))))
~~~

### 93　自然数集是整数集的真子集

~~~text
depi pose feli
(pose depi feli)
(ℕ ⊊ ℤ)
~~~

### 94　二属于偶数集合

~~~text
fagi teha na kipe huko
(teha fagi (huko kipe))
(2 ∈ {x1 | even(x1)})
~~~

### 95　二是偶素数

~~~text
fagi na kipe fupe lige
((fupe kipe lige) fagi)
(even(2) ∧ prime(2))
~~~

### 96　平方函数作用于三等于九

~~~text
na na hoti sefi na hoti fofo fagi ni ni mobe kayo ni losa dulu
(losa (mobe (sefi hoti (fofo hoti fagi)) kayo) dulu)
((3 ^ 2) = 9)
~~~

### 97　复合函数 · 正弦作用于零的平方根

~~~text
na na bido pamu feme ni mobe lata ni losa lata
(losa (mobe (pamu bido feme) lata) lata)
(sin(√(0)) = 0)
~~~

### 98　从一到三的平方和为十四

~~~text
na tame lubi kayo na hoti sefi na hoti fofo fagi ni ni ni losa na tame lali sahu
(losa (lubi tame kayo (sefi hoti (fofo hoti fagi))) (lali tame sahu))
(Σ(1, 3, λx1:e.((x1 ^ 2))) = 14)
~~~

### 99　一到五的连乘等于五的阶乘

~~~text
na tame leka musa na hoti sefi hoti ni ni losa na musa pesa
(losa (leka tame musa (sefi hoti hoti)) (pesa musa))
(Π(1, 5, λx1:e.(x1)) = fact(5))
~~~

### 100　平方函数在三处的导数为六

~~~text
na na hoti sefi na hoti fofo fagi ni ni tesi kayo ni losa buwe
(losa (tesi (sefi hoti (fofo hoti fagi)) kayo) buwe)
(D_at(λx1:e.((x1 ^ 2)), 3) = 6)
~~~

### 101　从零到一对 x 积分得到二分之一

~~~text
na lata mita tame na hoti sefi hoti ni ni losa na tame sidi fagi
(losa (mita lata tame (sefi hoti hoti)) (sidi tame fagi))
(∫(0, 1, λx1:e.(x1)) = (1 / 2))
~~~

### 102　x 趋于零时 sin(x)/x 的极限为一

~~~text
na na hoti sefi na na hoti bido ni sidi hoti ni ni lefo lata ni losa tame
(losa (lefo (sefi hoti (sidi (bido hoti) hoti)) lata) tame)
(lim(λx1:e.((sin(x1) / x1)), 0) = 1)
~~~

### 103　降雨的概率大于二分之一

~~~text
na mifu gemu ni paso na tame sidi fagi
(paso (gemu mifu) (sidi tame fagi))
(Pr(mifu°()) > (1 / 2))
(Pr(∃r1:e.(mifu(r1))) > (1 / 2))
~~~

### 104　有序对的第一项是二

~~~text
na na fagi fusu kayo ni dipa ni losa fagi
(losa (dipa (fusu fagi kayo)) fagi)
(fst(pair(2, 3)) = 2)
~~~

## 原文与名称

### 105　直接引语 · 露玛说“我在睡觉”

~~~text
oLuma lume 「wi biye」
(lume (famo Text("Luma")) Text("wi biye"))
lume°(famo°(Text("Luma")), Text("wi biye"))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("wi biye")))
书面　na 「Luma」 famo ni lume 「wi biye」
口语　oLuma lume nue wa wi biye wa
~~~

### 106　口语长引文 · 与上例相同

~~~text
oLuma lume nue wa wi biye wa
(lume (famo Text("Luma")) Text("wi biye"))
lume°(famo°(Text("Luma")), Text("wi biye"))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("wi biye")))
书面　na 「Luma」 famo ni lume 「wi biye」
口语　oLuma lume nue wa wi biye wa
~~~

### 107　嵌套原话 · 保留内层引号与句号

~~~text
oLuma lume 「oToma lume 「wi biye.」」
(lume (famo Text("Luma")) Text("oToma lume 「wi biye.」"))
lume°(famo°(Text("Luma")), Text("oToma lume 「wi biye.」"))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("oToma lume 「wi biye.」")))
书面　na 「Luma」 famo ni lume 「oToma lume 「wi biye.」」
口语　oLuma lume nue wa oToma lume 「wi biye.」 wa
~~~

### 108　多行原文 · 引文内不切句

~~~text
na 「Luma」 famo ni lume 「第一行。第二句！
Hello, world.」
(lume (famo Text("Luma")) Text("第一行。第二句！\nHello, world."))
lume°(famo°(Text("Luma")), Text("第一行。第二句！\nHello, world."))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("第一行。第二句！\nHello, world.")))
书面　na 「Luma」 famo ni lume 「第一行。第二句！
Hello, world.」
口语　oLuma lume nue wa 第一行。第二句！
Hello, world. wa
~~~

### 109　转义 · 两个不配对的引号

~~~text
「右\」与左\「」 pima
(pima Text("右」与左「"))
pima°(Text("右」与左「"))
∃r1:e.(pima(r1, Text("右」与左「")))
书面　「右\」与左\「」 pima
口语　nue wa 右」与左「 wa pima
~~~

### 110　原文计数 · fefo 有四个码点

~~~text
na 「fefo」 saba ni losa sahu
(losa (saba Text("fefo")) sahu)
(saba°(Text("fefo")) = 4)
(ιv1:e.(∃r1:e.(saba(r1, Text("fefo"), v1))) = 4)
书面　na 「fefo」 saba ni losa sahu
口语　na efefo saba ni losa sahu
~~~

### 111　口语单词引用 · 未登录词也可以作文本

~~~text
ekupo pima
(pima Text("kupo"))
pima°(Text("kupo"))
∃r1:e.(pima(r1, Text("kupo")))
书面　「kupo」 pima
口语　ekupo pima
~~~

### 112　名称 · 叫 Pome 的那位在睡觉

~~~text
na 「Pome」 famo ni biye
(biye (famo Text("Pome")))
biye°(famo°(Text("Pome")))
∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Pome"), v1)))))
书面　na 「Pome」 famo ni biye
口语　oPome biye
~~~

### 113　外来地名 · 我去北京

~~~text
wi meka na 「北京」 famo
(meka wi (famo Text("北京")))
meka°(wi°, famo°(Text("北京")))
∃r1:e.(meka(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(famo(r3, Text("北京"), v2)))))
书面　wi meka na 「北京」 famo ni
口语　wi meka nuo wa 北京 wa
~~~

### 114　命名关系 · 这个对象名叫 Luma

~~~text
bobe fusa 「Luma」
(fusa bobe Text("Luma"))
fusa°(bobe°, Text("Luma"))
∃r1:e.(fusa(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), Text("Luma")))
书面　bobe fusa 「Luma」
口语　bobe fusa eLuma
~~~

### 115　有一位名叫 Pome 的人在睡觉

~~~text
na ye fupe na 「Pome」 na fusa tife ni ni ni tomi biye
(tomi (fupe ye ((tife fusa) Text("Pome"))) biye)
∃x1:e.(((ye°(x1) ∧ fusa°(x1, Text("Pome"))) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(fusa(r2, x1, Text("Pome")))) ∧ ∃r3:e.(biye(r3, x1))))
书面　na ye fupe na 「Pome」 na fusa tife ni ni ni tomi biye
口语　na ye fupe na ePome na fusa tife ni ni ni tomi biye
~~~

### 116　概念 · 我理解“苹果”这一性质

~~~text
wi mefi na mela sila
(mefi wi (sila mela))
mefi°(wi°, sila°(λx1:e.(⟨mela°(x1)⟩)))
∃r1:e.(mefi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(sila(r3, λx1:e.(⟨∃r4:e.(mela(r4, x1))⟩), v2)))))
~~~

### 117　内容对象 · 我理解你在睡觉这个命题

~~~text
wi mefi na na yu biye ni kahe
(mefi wi (kahe (biye yu)))
mefi°(wi°, kahe°(⟨biye°(yu°)⟩))
∃r1:e.(mefi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(kahe(r3, ⟨∃r4:e.(biye(r4, ιv3:e.(∃r5:e.(yu(r5, v3)))))⟩, v2)))))
~~~

## 间接引语

### 118　露玛说自己在睡觉

~~~text
oLuma sewi na fami biye
(sewi (famo Text("Luma")) (biye fami))
sewi°(famo°(Text("Luma")), ⟨biye°(famo°(Text("Luma")))⟩)
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨∃r3:e.(biye(r3, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1)))))⟩))
书面　na 「Luma」 famo ni sewi na fami biye ni
口语　oLuma sewi na fami biye ni
~~~

### 119　露玛说我在睡觉，我是叙述者

~~~text
na 「Luma」 famo ni sewi na wi biye
(sewi (famo Text("Luma")) (biye wi))
sewi°(famo°(Text("Luma")), ⟨biye°(wi°)⟩)
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(wi(r4, v2)))))⟩))
书面　na 「Luma」 famo ni sewi na wi biye ni
口语　oLuma sewi na wi biye ni
~~~

### 120　露玛告诉托玛，自己看见了对方

~~~text
oLuma somo oToma na fami poda fahu
(somo (famo Text("Luma")) (famo Text("Toma")) (poda fami fahu))
somo°(famo°(Text("Luma")), famo°(Text("Toma")), ⟨poda°(famo°(Text("Luma")), famo°(Text("Toma")))⟩)
∃r1:e.(somo(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))), ⟨∃r4:e.(poda(r4, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2)))))⟩))
书面　na 「Luma」 famo ni somo na 「Toma」 famo ni na fami poda fahu ni
口语　oLuma somo oToma na fami poda fahu ni
~~~

### 121　原听者未知 · 保留听者项

~~~text
na 「Luma」 famo ni sewi na fami poda fahu
(sewi (famo Text("Luma")) (poda fami fahu))
∃r1:e.(sewi(r1, famo°(Text("Luma")), ⟨poda°(famo°(Text("Luma")), Addressee(r1))⟩))
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨∃r3:e.(poda(r3, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Addressee(r1)))⟩))
书面　na 「Luma」 famo ni sewi na fami poda fahu ni
口语　oLuma sewi na fami poda fahu ni
~~~

### 122　露玛说自己在发话次日去原发话地

~~~text
na 「Luma」 famo ni sewi na na fami meka fawa ni feso
(sewi (famo Text("Luma")) (feso (meka fami fawa)))
∃r1:e.(sewi(r1, famo°(Text("Luma")), ⟨∃t1:e.(((IsTime(t1) ∧ In(t1, DayAfter(Time(r1)))) ∧ @[t1](meka°(famo°(Text("Luma")), Place(r1)))))⟩))
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨∃t1:e.(((IsTime(t1) ∧ In(t1, DayAfter(Time(r1)))) ∧ @[t1](∃r3:e.(meka(r3, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Place(r1))))))⟩))
书面　na 「Luma」 famo ni sewi na na fami meka fawa ni feso ni
口语　oLuma sewi na na fami meka fawa ni feso ni
~~~

### 123　以原发话时刻为参照，判断之前的事

~~~text
na 「Luma」 famo ni sewi na fata pele na na fami poda wi ni febi
(sewi (famo Text("Luma")) (pele fata (febi (poda fami wi))))
∃r1:e.(sewi(r1, famo°(Text("Luma")), ⟨@[Time(r1)](∃t1:e.(((IsTime(t1) ∧ Before(t1, Time(r1))) ∧ @[t1](poda°(famo°(Text("Luma")), wi°)))))⟩))
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨@[Time(r1)](∃t1:e.(((IsTime(t1) ∧ Before(t1, Time(r1))) ∧ @[t1](∃r3:e.(poda(r3, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r4:e.(wi(r4, v2)))))))))⟩))
书面　na 「Luma」 famo ni sewi na fata pele na na fami poda wi ni febi ni ni
口语　oLuma sewi na fata pele na na fami poda wi ni febi ni ni
~~~

### 124　嵌套转述 · 托玛说自己看见了露玛

~~~text
na 「Luma」 famo ni somo na 「Toma」 famo ni na fahu sewi na fami poda na fami beho
(somo (famo Text("Luma")) (famo Text("Toma")) (sewi fahu (poda fami (beho fami))))
somo°(famo°(Text("Luma")), famo°(Text("Toma")), ⟨sewi°(famo°(Text("Toma")), ⟨poda°(famo°(Text("Toma")), famo°(Text("Luma")))⟩)⟩)
∃r1:e.(somo(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))), ⟨∃r4:e.(sewi(r4, ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))), ⟨∃r5:e.(poda(r5, ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))), ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1)))))⟩))⟩))
书面　na 「Luma」 famo ni somo na 「Toma」 famo ni na fahu sewi na fami poda na fami beho ni ni ni
口语　oLuma somo oToma na fahu sewi na fami poda na fami beho ni ni ni
~~~

### 125　间接引语内的直接引语保持原文

~~~text
na 「Luma」 famo ni sewi na na 「Toma」 famo ni lume 「wi beke yu.」
(sewi (famo Text("Luma")) (lume (famo Text("Toma")) Text("wi beke yu.")))
sewi°(famo°(Text("Luma")), ⟨lume°(famo°(Text("Toma")), Text("wi beke yu."))⟩)
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨∃r3:e.(lume(r3, ιv2:e.(∃r4:e.(famo(r4, Text("Toma"), v2))), Text("wi beke yu.")))⟩))
书面　na 「Luma」 famo ni sewi na na 「Toma」 famo ni lume 「wi beke yu.」 ni
口语　oLuma sewi na oToma lume nue wa wi beke yu. wa ni
~~~

### 126　原话中的代词保持字面形式

~~~text
na 「Luma」 famo ni lume 「hoti biye. ekupo」
(lume (famo Text("Luma")) Text("hoti biye. ekupo"))
lume°(famo°(Text("Luma")), Text("hoti biye. ekupo"))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("hoti biye. ekupo")))
书面　na 「Luma」 famo ni lume 「hoti biye. ekupo」
口语　oLuma lume nue wa hoti biye. ekupo wa
~~~

### 127　每个人都说自己喜欢苹果

~~~text
na ye tehu ni sewi na fami balu na mela tomi
(sewi (tehu ye) (balu fami (tomi mela)))
∀x1:e.((ye°(x1) → sewi°(x1, ⟨∃x2:e.((mela°(x2) ∧ balu°(x1, x2)))⟩)))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃r2:e.(sewi(r2, x1, ⟨∃x2:e.((∃r3:e.(mela(r3, x2)) ∧ ∃r4:e.(balu(r4, x1, x2))))⟩))))
~~~

## TAM · 时间与辖域

### 128　各自曾经生病 · 时间在个体量词内

~~~text
ye tehu na hoti tete na na hoti bimu ni febi
(tehu ye (tete hoti (febi (bimu hoti))))
∀x1:e.((ye°(x1) → ∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](bimu°(x1))))))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r2:e.(bimu(r2, x1)))))))
~~~

### 129　曾有一刻所有人都生病 · 时间在最外层

~~~text
ye tehu bimu ni febi
补全分组　na ye tehu bimu ni febi
(febi (tehu ye bimu))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∀x1:e.((ye°(x1) → bimu°(x1))))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃r2:e.(bimu(r2, x1)))))))
~~~

### 130　昨天有一刻没有人在睡觉

~~~text
na ye sole biye ni malo
(malo (sole ye biye))
∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1](¬(∃x1:e.((ye°(x1) ∧ biye°(x1)))))))
∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1](¬(∃x1:e.((∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(biye(r2, x1))))))))
~~~

### 131　昨天从没有人睡觉

~~~text
na na ye tomi biye ni malo ni goko
(goko (malo (tomi ye biye)))
¬(∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1](∃x1:e.((ye°(x1) ∧ biye°(x1)))))))
¬(∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1](∃x1:e.((∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(biye(r2, x1))))))))
~~~

### 132　三天前我在游泳

~~~text
na kayo daya ni fabe na na wi taha ni dofu
(fabe (daya kayo) (dofu (taha wi)))
@[Shift(S, NegDuration(days(3)))](PROG(taha°(wi°)))
@[Shift(S, NegDuration(days(3)))](PROG(∃r1:e.(taha(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))
~~~

### 133　从那时再过两小时，我在工作

~~~text
fiwa pele na na fagi dili ni tala na wi mamo
(pele fiwa (tala (dili fagi) (mamo wi)))
@[fiwa°](@[Shift(fiwa°, hours(2))](mamo°(wi°)))
@[ιv1:e.(∃r1:e.(fiwa(r1, v1)))](@[Shift(ιv1:e.(∃r1:e.(fiwa(r1, v1))), hours(2))](∃r2:e.(mamo(r2, ιv2:e.(∃r3:e.(wi(r3, v2)))))))
~~~

### 134　从昨天指定时刻到现在，每一刻都在工作

~~~text
na fiwa kawo mufe ni mepo na wi mamo
(mepo (kawo fiwa mufe) (mamo wi))
∀t1:e.(((IsTime(t1) ∧ In(t1, Interval(fiwa°, S))) → @[t1](mamo°(wi°))))
∀t1:e.(((IsTime(t1) ∧ In(t1, Interval(ιv1:e.(∃r1:e.(fiwa(r1, v1))), S))) → @[t1](∃r2:e.(mamo(r2, ιv2:e.(∃r3:e.(wi(r3, v2))))))))
~~~

### 135　到那时，这次工作已经持续三小时

~~~text
fiwa pele na na wi mamo ni bule na kayo dili
(pele fiwa (bule (mamo wi) (dili kayo)))
@[fiwa°](∃r2:e.((mamo(r2, wi°) ∧ Elapsed(r2, fiwa°, hours(3)))))
@[ιv1:e.(∃r1:e.(fiwa(r1, v1)))](∃r2:e.((mamo(r2, ιv2:e.(∃r3:e.(wi(r3, v2)))) ∧ Elapsed(r2, ιv1:e.(∃r1:e.(fiwa(r1, v1))), hours(3)))))
~~~

### 136　这次游泳的整个时间范围落在今天

~~~text
na wi taha ni kuga na mufe meha
(kuga (taha wi) (meha mufe))
∃r1:e.((taha(r1, wi°) ∧ In(τ(r1), SameDay(S))))
∃r1:e.((taha(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ In(τ(r1), SameDay(S))))
~~~

### 137　从原发话时刻回溯两天

~~~text
na 「Luma」 famo ni sewi na na fagi daya ni fabe na fami taha
(sewi (famo Text("Luma")) (fabe (daya fagi) (taha fami)))
∃r1:e.(sewi(r1, famo°(Text("Luma")), ⟨@[Shift(Time(r1), NegDuration(days(2)))](taha°(famo°(Text("Luma"))))⟩))
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨@[Shift(Time(r1), NegDuration(days(2)))](∃r3:e.(taha(r3, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))))))⟩))
书面　na 「Luma」 famo ni sewi na na fagi daya ni fabe na fami taha ni ni
口语　oLuma sewi na na fagi daya ni fabe na fami taha ni ni
~~~

## TAM · 阶段与频率

### 138　先前不在睡，现在已经在睡

~~~text
wi biye ni mage
补全分组　na wi biye ni mage
(mage (biye wi))
PRE[@[Prior(S)](¬(biye°(wi°)))](@[S](biye°(wi°)))
PRE[@[Prior(S)](¬(∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))](@[S](∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(wi(r4, v2)))))))
~~~

### 139　先前在睡，现在仍在睡

~~~text
na wi biye ni seko
(seko (biye wi))
PRE[@[Prior(S)](biye°(wi°))](@[S](biye°(wi°)))
PRE[@[Prior(S)](∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))))))](@[S](∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(wi(r4, v2)))))))
~~~

### 140　先前在睡，现在不再睡

~~~text
na wi biye ni mese
(mese (biye wi))
PRE[@[Prior(S)](biye°(wi°))](@[S](¬(biye°(wi°))))
PRE[@[Prior(S)](∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))))))](@[S](¬(∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(wi(r4, v2))))))))
~~~

### 141　先前没睡，现在尚未睡

~~~text
na wi biye ni gewo
(gewo (biye wi))
PRE[@[Prior(S)](¬(biye°(wi°)))](@[S](¬(biye°(wi°))))
PRE[@[Prior(S)](¬(∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))](@[S](¬(∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(wi(r4, v2))))))))
~~~

### 142　又一次见到托玛

~~~text
na wi poda na 「Toma」 famo ni ni maya
(maya (poda wi (famo Text("Toma"))))
PRE[∃t1:e.(((IsTime(t1) ∧ (Before(t1, S) ∧ OtherOccasion(t1, S))) ∧ @[t1](poda°(wi°, famo°(Text("Toma"))))))](@[S](poda°(wi°, famo°(Text("Toma")))))
PRE[∃t1:e.(((IsTime(t1) ∧ (Before(t1, S) ∧ OtherOccasion(t1, S))) ∧ @[t1](∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))))))))](@[S](∃r4:e.(poda(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(famo(r6, Text("Toma"), v4)))))))
书面　na wi poda na 「Toma」 famo ni ni maya
口语　na wi poda oToma ni maya
~~~

### 143　差点读完这个

~~~text
na na wi soma bobe ni fomu ni fimi
(fimi (fomu (soma wi bobe)))
(NearRealization(FINISH(soma°(wi°, bobe°))) ∧ ¬(FINISH(soma°(wi°, bobe°))))
(NearRealization(FINISH(∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))))))) ∧ ¬(FINISH(∃r4:e.(soma(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(bobe(r6, v4))))))))
~~~

### 144　在相关场合我很少游泳

~~~text
na wi taha ni soto
(soto (taha wi))
LowPositiveRate(OccRate(taha°(wi°)))
LowPositiveRate(OccRate(∃r1:e.(taha(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))
~~~

## TAM · 情态依据

### 145　根据露玛所知，托玛可能在睡觉

~~~text
na na 「Luma」 famo ni lofi ni bali na na 「Toma」 famo ni biye
(bali (lofi (famo Text("Luma"))) (biye (famo Text("Toma"))))
◇[KnowledgeOf(famo°(Text("Luma")))](biye°(famo°(Text("Toma"))))
◇[KnowledgeOf(ιv1:e.(∃r1:e.(famo(r1, Text("Luma"), v1))))](∃r2:e.(biye(r2, ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))))))
书面　na na 「Luma」 famo ni lofi ni bali na na 「Toma」 famo ni biye ni
口语　na oLuma lofi ni bali na oToma biye ni
~~~

### 146　按给定规范必须离开

~~~text
bobe paku na wi haye kowa
(paku bobe (haye wi kowa))
□[bobe°](haye°(wi°, kowa°))
¬(◇[ιv1:e.(∃r1:e.(bobe(r1, v1)))](¬(∃r2:e.(haye(r2, ιv2:e.(∃r3:e.(wi(r3, v2))), ιv3:e.(∃r4:e.(kowa(r4, v3))))))))
~~~

### 147　为了离开此地，必须先工作过

~~~text
na na wi haye kowa ni dake ni paku na na wi mamo ni febi
(paku (dake (haye wi kowa)) (febi (mamo wi)))
□[Goal(haye°(wi°, kowa°))](∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](mamo°(wi°)))))
¬(◇[Goal(∃r1:e.(haye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(kowa(r3, v2))))))](¬(∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r4:e.(mamo(r4, ιv3:e.(∃r5:e.(wi(r5, v3)))))))))))
~~~

### 148　做与不做都许可

~~~text
na wi haye kowa ni pide
(pide (haye wi kowa))
(◇ᴰ(haye°(wi°, kowa°)) ∧ ◇ᴰ(¬(haye°(wi°, kowa°))))
(◇[Norms](∃r1:e.(haye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(kowa(r3, v2)))))) ∧ ◇[Norms](¬(∃r4:e.(haye(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(kowa(r6, v4))))))))
~~~

### 149　据露玛提供的证据，托玛可能在工作

~~~text
na 「Luma」 famo ni fuwa na na na 「Toma」 famo ni mamo ni tafi
(fuwa (famo Text("Luma")) (tafi (mamo (famo Text("Toma")))))
Evidence(famo°(Text("Luma")), ◇ᴱ(mamo°(famo°(Text("Toma")))))
Evidence(ιv1:e.(∃r1:e.(famo(r1, Text("Luma"), v1))), ◇[Knowledge](∃r2:e.(mamo(r2, ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2)))))))
书面　na 「Luma」 famo ni fuwa na na na 「Toma」 famo ni mamo ni tafi ni
口语　oLuma fuwa na na oToma mamo ni tafi ni
~~~

### 150　当时有可能睡觉

~~~text
na na wi biye ni migi ni febi
(febi (migi (biye wi)))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](◇(biye°(wi°)))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](◇[Generic](∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))))
~~~

### 151　现在判断，过去可能睡过

~~~text
na na wi biye ni febi ni migi
(migi (febi (biye wi)))
◇(∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](biye°(wi°)))))
◇[Generic](∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))))
~~~

## 量化

### 152　主语和宾语的作用域

~~~text
gatuikayo lufu fisaifagi
(lufu (kayo gatu) (fagi fisa))
语义输入　(lufu (leye gatu kayo) (leye fisa fagi))
(card({x1 | (gatu°(x1) ∧ (card({x2 | (fisa°(x2) ∧ lufu°(x1, x2))}) = 2))}) = 3)
(card({x1 | (∃r1:e.(gatu(r1, x1)) ∧ (card({x2 | (∃r2:e.(fisa(r2, x2)) ∧ ∃r3:e.(lufu(r3, x1, x2)))}) = 2))}) = 3)
~~~

### 153　给定数量的成员分别满足性质

~~~text
gatu dela kayo na biye kitu ni
(dela gatu kayo (kitu biye))
∃x1:e.((((x1 ⊆ {x2 | gatu°(x2)}) ∧ (card(x1) = 3)) ∧ ∀x3:e.(((x3 ∈ x1) → biye°(x3)))))
∃x1:e.((((x1 ⊆ {x2 | ∃r1:e.(gatu(r1, x2))}) ∧ (card(x1) = 3)) ∧ ∀x3:e.(((x3 ∈ x1) → ∃r2:e.(biye(r2, x3))))))
~~~

### 154　同一关系的参与者总数

~~~text
gatu dumo kayo lufu fisa fagi
(dumo gatu kayo lufu fisa fagi)
((card({x1 | (gatu°(x1) ∧ ∃x2:e.((fisa°(x2) ∧ lufu°(x1, x2))))}) = 3) ∧ (card({x3 | (fisa°(x3) ∧ ∃x4:e.((gatu°(x4) ∧ lufu°(x4, x3))))}) = 2))
((card({x1 | (∃r1:e.(gatu(r1, x1)) ∧ ∃x2:e.((∃r2:e.(fisa(r2, x2)) ∧ ∃r3:e.(lufu(r3, x1, x2)))))}) = 3) ∧ (card({x3 | (∃r4:e.(fisa(r4, x3)) ∧ ∃x4:e.((∃r5:e.(gatu(r5, x4)) ∧ ∃r6:e.(lufu(r6, x4, x3)))))}) = 2))
~~~

### 155　同一实例内的参与者

~~~text
gatu sosu kayo lufu fisa fagi
(sosu gatu kayo lufu fisa fagi)
∃x1:e.(((card({x2 | (gatu°(x2) ∧ ∃x3:e.((fisa°(x3) ∧ lufu(x1, x2, x3))))}) = 3) ∧ (card({x4 | (fisa°(x4) ∧ ∃x5:e.((gatu°(x5) ∧ lufu(x1, x5, x4))))}) = 2)))
∃x1:e.(((card({x2 | (∃r1:e.(gatu(r1, x2)) ∧ ∃x3:e.((∃r2:e.(fisa(r2, x3)) ∧ lufu(x1, x2, x3))))}) = 3) ∧ (card({x4 | (∃r3:e.(fisa(r3, x4)) ∧ ∃x5:e.((∃r4:e.(gatu(r4, x5)) ∧ lufu(x1, x5, x4))))}) = 2)))
~~~

### 160　猫以鱼为食，类指容许例外

~~~text
gatuigefa lufu fisa
(lufu (gefa gatu) fisa)
语义输入　(lufu (gefa gatu) (tomi fisa))
gefa°(λx1:e.(⟨gatu°(x1)⟩), λx2:e.(⟨∃x3:e.((fisa°(x3) ∧ lufu°(x2, x3)))⟩))
∃r1:e.(gefa(r1, λx1:e.(⟨∃r2:e.(gatu(r2, x1))⟩), λx2:e.(⟨∃x3:e.((∃r3:e.(fisa(r3, x3)) ∧ ∃r4:e.(lufu(r4, x2, x3))))⟩)))
~~~

### 161　每只猫都吃鱼，鱼可以不同

~~~text
gatuitehu lufu fisa
(lufu (tehu gatu) fisa)
语义输入　(lufu (tehu gatu) (tomi fisa))
∀x1:e.((gatu°(x1) → ∃x2:e.((fisa°(x2) ∧ lufu°(x1, x2)))))
∀x1:e.((∃r1:e.(gatu(r1, x1)) → ∃x2:e.((∃r2:e.(fisa(r2, x2)) ∧ ∃r3:e.(lufu(r3, x1, x2))))))
~~~

### 162　我看见两只蝴蝶

~~~text
wi poda habiufagi
(poda wi (fagi habi))
语义输入　(poda wi (leye habi fagi))
(card({x1 | (habi°(x1) ∧ poda°(wi°, x1))}) = 2)
(card({x1 | (∃r1:e.(habi(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1)))}) = 2)
~~~

### 163　我画了两只蝴蝶，画面计数

~~~text
wi hiso habiufagi
(hiso wi (fagi habi))
语义输入　(hiso wi (hefa (leye habi fagi)))
∃r1:e.((miso(r1, wi°) ∧ sehe°(r1, hefa°(λH1:N.(⟨(card({x1 | (habi°(x1) ∧ H1(x1))}) = 2)⟩)))))
∃r1:e.((miso(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ ∃r3:e.(sehe(r3, r1, ιv2:e.(∃r4:e.(hefa(r4, λH1:N.(⟨(card({x1 | (∃r5:e.(habi(r5, x1)) ∧ H1(x1))}) = 2)⟩), v2)))))))
~~~

### 164　我以两只实际的蝴蝶为原型

~~~text
habi fagi na wi hiso
(fagi habi (hiso wi))
语义输入　(leye habi fagi (hiso wi))
(card({x1 | (habi°(x1) ∧ ∃r2:e.((miso(r2, wi°) ∧ sehe°(r2, x1))))}) = 2)
(card({x1 | (∃r1:e.(habi(r1, x1)) ∧ ∃r2:e.((miso(r2, ιv1:e.(∃r3:e.(wi(r3, v1)))) ∧ ∃r4:e.(sehe(r4, r2, x1)))))}) = 2)
~~~

### 165　我画两条龙，显式给出画面描述

~~~text
wi miso ni meba sehe na hobiufagi hefa
补全分组　na wi miso ni meba sehe na hobiufagi hefa ni
(meba (miso wi) sehe (hefa (fagi hobi)))
语义输入　(meba (miso wi) sehe (hefa (leye hobi fagi)))
∃r1:e.((miso(r1, wi°) ∧ sehe°(r1, hefa°(λH1:N.(⟨(card({x1 | (hobi°(x1) ∧ H1(x1))}) = 2)⟩)))))
∃r1:e.((miso(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ ∃r3:e.(sehe(r3, r1, ιv2:e.(∃r4:e.(hefa(r4, λH1:N.(⟨(card({x1 | (∃r5:e.(hobi(r5, x1)) ∧ H1(x1))}) = 2)⟩), v2)))))))
~~~

### 166　我在寻找独角兽，按描述寻找

~~~text
wi kimi hoka
(kimi wi hoka)
语义输入　(kimi wi (hefa (tomi hoka)))
kimi°(wi°, hefa°(λH1:N.(⟨∃x1:e.((hoka°(x1) ∧ H1(x1)))⟩)))
∃r1:e.(kimi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(hefa(r3, λH1:N.(⟨∃x1:e.((∃r4:e.(hoka(r4, x1)) ∧ H1(x1)))⟩), v2)))))
~~~

### 167　有只蝴蝶是我寻找的对象

~~~text
habi tomi na wi kimi
(tomi habi (kimi wi))
∃x1:e.((habi°(x1) ∧ kimi°(wi°, x1)))
∃x1:e.((∃r1:e.(habi(r1, x1)) ∧ ∃r2:e.(kimi(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 168　我需要两件工具

~~~text
wi puha yaifagi
(puha wi (fagi ya))
语义输入　(puha wi (hefa (leye ya fagi)))
puha°(wi°, hefa°(λH1:N.(⟨(card({x1 | (ya°(x1) ∧ H1(x1))}) = 2)⟩)))
∃r1:e.(puha(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(hefa(r3, λH1:N.(⟨(card({x1 | (∃r4:e.(ya(r4, x1)) ∧ H1(x1))}) = 2)⟩), v2)))))
~~~

### 169　我设计一座桥

~~~text
wi faga gumiutame
(faga wi (tame gumi))
语义输入　(faga wi (hefa (leye gumi tame)))
faga°(wi°, hefa°(λH1:N.(⟨(card({x1 | (gumi°(x1) ∧ H1(x1))}) = 1)⟩)))
∃r1:e.(faga(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(hefa(r3, λH1:N.(⟨(card({x1 | (∃r4:e.(gumi(r4, x1)) ∧ H1(x1))}) = 1)⟩), v2)))))
~~~

## 词汇与组合

### 156　露玛吃寿司，借用性质 Sushi

~~~text
oLuma lufu na aSushi tomi ni
(lufu (famo Text("Luma")) (tomi 借["Sushi"]))
∃x1:e.((借["Sushi"]°(x1) ∧ lufu°(famo°(Text("Luma")), x1)))
∃x1:e.((∃r1:e.(借["Sushi"](r1, x1)) ∧ ∃r2:e.(lufu(r2, ιv1:e.(∃r3:e.(famo(r3, Text("Luma"), v1))), x1))))
书面　na 「Luma」 famo ni lufu na nua「Sushi」 tomi ni
口语　oLuma lufu na aSushi tomi ni
~~~

### 157　多段名称的所指

~~~text
noLuma Tomao pifi
(pifi (famo Text("LumaToma")))
pifi°(famo°(Text("LumaToma")))
∃r1:e.(pifi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("LumaToma"), v1)))))
书面　na 「LumaToma」 famo ni pifi
口语　noLumaTomao pifi
~~~

### 158　两项紧缩和普通谓述

~~~text
gatuitomi biye
(biye (tomi gatu))
∃x1:e.((gatu°(x1) ∧ biye°(x1)))
∃x1:e.((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(biye(r2, x1))))
~~~

## 语篇

### 172　跨句 · 一名农夫有一头驴。他喂它。

~~~text
na fama liyu hoti ni dofi na dagi liyu hofu. hoti fibo hofu.
(dofi (liyu fama hoti) (liyu dagi hofu))
(fibo hoti hofu)
∃x1:e.(∃x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) ∧ fibo°(x1, x2))))
∃x1:e.(∃x2:e.(((∃r1:e.(fama(r1, x1)) ∧ (∃r2:e.(dagi(r2, x2)) ∧ ∃r3:e.(dofi(r3, x1, x2)))) ∧ ∃r4:e.(fibo(r4, x1, x2)))))
Γ = {"hoti":"x1","hofu":"x2"}
~~~

### 173　跨句 · 我看见一只猫。它没睡。它很开心。

~~~text
wi poda na gatu liyu hoti ne hoti biye ni goko. hoti huho.
补全分组　wi poda na gatu liyu hoti ni. na hoti biye ni goko. hoti huho
(poda wi (liyu gatu hoti))
(goko (biye hoti))
(huho hoti)
∃x1:e.((((gatu°(x1) ∧ poda°(wi°, x1)) ∧ ¬(biye°(x1))) ∧ huho°(x1)))
∃x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ¬(∃r4:e.(biye(r4, x1)))) ∧ ∃r5:e.(huho(r5, x1))))
Γ = {"hoti":"x1"}
~~~

### 174　跨句 · 提取一次切割，补充工具和地点

~~~text
na na wi koti bobe ni gami ni liyu hoti pabi. hoti fubu belo. hoti fudo kowa.
(liyu (gami (koti wi bobe)) hoti pabi)
(fubu hoti belo)
(fudo hoti kowa)
∃x1:e.((((koti(x1, wi°, bobe°) ∧ pabi°(x1)) ∧ fubu°(x1, belo°)) ∧ fudo°(x1, kowa°)))
∃x1:e.((((koti(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ ∃r3:e.(pabi(r3, x1))) ∧ ∃r4:e.(fubu(r4, x1, ιv3:e.(∃r5:e.(belo(r5, v3)))))) ∧ ∃r6:e.(fudo(r6, x1, ιv4:e.(∃r7:e.(kowa(r7, v4)))))))
Γ = {"hoti":"x1"}
~~~

### 175　跨句 · 原文不读写外层标记

~~~text
wi poda na gatu liyu hoti. na 「Luma」 famo ni lume 「hoti biye. na ye liyu hofu ni biye.」. hoti huho.
(poda wi (liyu gatu hoti))
(lume (famo Text("Luma")) Text("hoti biye. na ye liyu hofu ni biye."))
(huho hoti)
∃x1:e.((((gatu°(x1) ∧ poda°(wi°, x1)) ∧ lume°(famo°(Text("Luma")), Text("hoti biye. na ye liyu hofu ni biye."))) ∧ huho°(x1)))
∃x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ∃r4:e.(lume(r4, ιv2:e.(∃r5:e.(famo(r5, Text("Luma"), v2))), Text("hoti biye. na ye liyu hofu ni biye.")))) ∧ ∃r6:e.(huho(r6, x1))))
书面　wi poda na gatu liyu hoti ni. na 「Luma」 famo ni lume 「hoti biye. na ye liyu hofu ni biye.」. hoti huho
口语　wi poda na gatu liyu hoti ni. oLuma lume nue wa hoti biye. na ye liyu hofu ni biye. wa. hoti huho
Γ = {"hoti":"x1"}
~~~

### 176　跨句 · 转述读取外层的猫，内层的狗留在内容中

~~~text
wi poda na gatu liyu hoti. na 「Luma」 famo ni sewi na na hoti poda na foyo liyu hofu ni ni sala na hofu biye. hoti huho.
(poda wi (liyu gatu hoti))
(sewi (famo Text("Luma")) (sala (poda hoti (liyu foyo hofu)) (biye hofu)))
(huho hoti)
∃x1:e.((((gatu°(x1) ∧ poda°(wi°, x1)) ∧ sewi°(famo°(Text("Luma")), ⟨∃x2:e.(((foyo°(x2) ∧ poda°(x1, x2)) ∧ biye°(x2)))⟩)) ∧ huho°(x1)))
∃x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ∃r4:e.(sewi(r4, ιv2:e.(∃r5:e.(famo(r5, Text("Luma"), v2))), ⟨∃x2:e.(((∃r6:e.(foyo(r6, x2)) ∧ ∃r7:e.(poda(r7, x1, x2))) ∧ ∃r8:e.(biye(r8, x2))))⟩))) ∧ ∃r9:e.(huho(r9, x1))))
书面　wi poda na gatu liyu hoti ni. na 「Luma」 famo ni sewi na na hoti poda na foyo liyu hofu ni ni sala na hofu biye ni ni. hoti huho
口语　wi poda na gatu liyu hoti ni. oLuma sewi na na hoti poda na foyo liyu hofu ni ni sala na hofu biye ni ni. hoti huho
Γ = {"hoti":"x1"}
~~~

### 177　跨句 · 回指一段话的发话实例和说者

~~~text
na na oLuma lume 「你好。」 ni gami ni liyu hoti pabi. na hoti hemi ni losa oLuma.
(liyu (gami (lume (famo Text("Luma")) Text("你好。"))) hoti pabi)
(losa (hemi hoti) (famo Text("Luma")))
∃x1:e.(((lume(x1, famo°(Text("Luma")), Text("你好。")) ∧ pabi°(x1)) ∧ (Speaker(x1) = famo°(Text("Luma")))))
∃x1:e.(((lume(x1, ιv1:e.(∃r1:e.(famo(r1, Text("Luma"), v1))), Text("你好。")) ∧ ∃r2:e.(pabi(r2, x1))) ∧ (Speaker(x1) = ιv2:e.(∃r3:e.(famo(r3, Text("Luma"), v2))))))
书面　na na na 「Luma」 famo ni lume 「你好。」 ni gami ni liyu hoti pabi. na hoti hemi ni losa na 「Luma」 famo ni
口语　na na oLuma lume nue wa 你好。 wa ni gami ni liyu hoti pabi. na hoti hemi ni losa oLuma
Γ = {"hoti":"x1"}
~~~

### 178　跨时回指 · 昨天见到一只猫，今天它在睡觉

~~~text
na wi poda na gatu liyu hoti ni ni malo. na hoti biye ni luhe.
(malo (poda wi (liyu gatu hoti)))
(luhe (biye hoti))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1]((gatu°(x1) ∧ poda°(wi°, x1))))) ∧ ∃t2:e.(((IsTime(t2) ∧ In(t2, SameDay(S))) ∧ @[t2](biye°(x1))))))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1]((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1)))))) ∧ ∃t2:e.(((IsTime(t2) ∧ In(t2, SameDay(S))) ∧ @[t2](∃r4:e.(biye(r4, x1)))))))
Γ = {"hoti":"x1"}
~~~

### 313　段落 · 两段中的甲分别指猫和狗

~~~text
Na. Wi poda na gatu liyu hoti. Hoti biye. Ni. Na. Wi poda na foyo liyu hoti. Hoti taye. Ni.
(poda wi (liyu gatu hoti))
(biye hoti)
(poda wi (liyu foyo hoti))
(taye hoti)
(∃x1:e.(((gatu°(x1) ∧ poda°(wi°, x1)) ∧ biye°(x1))) ∧ ∃x2:e.(((foyo°(x2) ∧ poda°(wi°, x2)) ∧ taye°(x2))))
(∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ∃r4:e.(biye(r4, x1)))) ∧ ∃x2:e.(((∃r5:e.(foyo(r5, x2)) ∧ ∃r6:e.(poda(r6, ιv2:e.(∃r7:e.(wi(r7, v2))), x2))) ∧ ∃r8:e.(taye(r8, x2)))))
书面　Na. wi poda na gatu liyu hoti ni. hoti biye. Ni. Na. wi poda na foyo liyu hoti ni. hoti taye. Ni
口语　na ne wi poda na gatu liyu hoti ni ne hoti biye ne ni na ne wi poda na foyo liyu hoti ni ne hoti taye ne ni
~~~

### 314　接续上句 · 我看见一只猫。它在睡觉。它很开心。

~~~text
Wi poda gatu. Hupu biye. Hupu huho.
(poda wi gatu)
(biye hupu)
(huho hupu)
语义输入　(poda wi (tomi gatu)) / (biye hupu) / (huho hupu)
∃x1:e.((((gatu°(x1) ∧ poda°(wi°, x1)) ∧ biye°(x1)) ∧ huho°(x1)))
∃x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ∃r4:e.(biye(r4, x1))) ∧ ∃r5:e.(huho(r5, x1))))
~~~

### 317　派生回指 · 看见猫，随后看见狗，再提那只猫

~~~text
Wi poda gatunliyu. Wi poda foyonliyu. Gatunhoti biye.
(poda wi gatunliyu)
(poda wi foyonliyu)
(biye gatunhoti)
∃x1:e.(∃x2:e.((((gatu°(x1) ∧ poda°(wi°, x1)) ∧ (foyo°(x2) ∧ poda°(wi°, x2))) ∧ biye°(x1))))
∃x1:e.(∃x2:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ (∃r4:e.(foyo(r4, x2)) ∧ ∃r5:e.(poda(r5, ιv2:e.(∃r6:e.(wi(r6, v2))), x2)))) ∧ ∃r7:e.(biye(r7, x1)))))
Γ = {"gatunhoti":"x1","foyonhoti":"x2"}
~~~

### 318　同类标签 · 两只不同的猫互相看见

~~~text
Gatunliyu poda na gatu liyu gatunhofu. Gatunhoti losa gatunhofu ni goko. Gatunhofu poda gatunhoti.
补全分组　Gatunliyu poda na gatu liyu gatunhofu ni. na Gatunhoti losa gatunhofu ni goko. Gatunhofu poda gatunhoti
(poda gatunliyu (liyu gatu gatunhofu))
(goko (losa gatunhoti gatunhofu))
(poda gatunhofu gatunhoti)
∃x1:e.(∃x2:e.((((gatu°(x1) ∧ (gatu°(x2) ∧ poda°(x1, x2))) ∧ ¬((x1 = x2))) ∧ poda°(x2, x1))))
∃x1:e.(∃x2:e.((((∃r1:e.(gatu(r1, x1)) ∧ (∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(poda(r3, x1, x2)))) ∧ ¬((x1 = x2))) ∧ ∃r4:e.(poda(r4, x2, x1)))))
Γ = {"gatunhoti":"x1","gatunhofu":"x2"}
~~~

## 交际

### 179　收到与接受 · 先确认听到，重提后才接受

~~~text
biye suya. fimo. biye suya. muwi.
(suya biye)
fimo
(suya biye)
muwi
u1 Request(A, B, biye°(B))
u2 Acknowledge→u1(B, A)
u3 Request(A, B, biye°(B))
u4 Accept→u3(B, A)
u1 Request(A, B, ∃r1:e.(biye(r1, B)))
u2 Acknowledge→u1(B, A)
u3 Request(A, B, ∃r2:e.(biye(r2, B)))
u4 Accept→u3(B, A)
u2 → u1
u4 → u3
u4 undertaking = biye°(B)
~~~

### 180　否定问 · 肯定整个否定命题

~~~text
na na yu biye ni goko ni pepu. lewe.
(pepu (goko (biye yu)))
lewe
u1 Ask(A, B, ¬(biye°(B)))
u2 Affirm→u1(B, A)
u1 Ask(A, B, ¬(∃r1:e.(biye(r1, B))))
u2 Affirm→u1(B, A)
u2 → u1
u2 commitment = ¬(biye°(B))
~~~

### 181　特指问 · 谁在睡觉

~~~text
na ye fupe biye ni pahe. na 「Luma」 famo ni dola.
(pahe (fupe ye biye))
(dola (famo Text("Luma")))
u1 Ask(A, B, λx1:e.(⟨(ye°(x1) ∧ biye°(x1))⟩))
u2 Answer→u1(B, A, famo°(Text("Luma")))
u1 Ask(A, B, λx1:e.(⟨(∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(biye(r2, x1)))⟩))
u2 Answer→u1(B, A, ιv1:e.(∃r3:e.(famo(r3, Text("Luma"), v1))))
书面　na ye fupe biye ni pahe. na 「Luma」 famo ni dola
口语　na ye fupe biye ni pahe. oLuma dola
u2 → u1
u2 commitment = (ye°(famo°(Text("Luma"))) ∧ biye°(famo°(Text("Luma"))))
~~~

### 182　保留听者身份 · 你看见了谁

~~~text
na na yu poda ni fupe ye ni pahe. na 「Toma」 famo ni dola.
(pahe (fupe (poda yu) ye))
(dola (famo Text("Toma")))
u1 Ask(A, B, λx1:e.(⟨(poda°(B, x1) ∧ ye°(x1))⟩))
u2 Answer→u1(B, A, famo°(Text("Toma")))
u1 Ask(A, B, λx1:e.(⟨(∃r1:e.(poda(r1, B, x1)) ∧ ∃r2:e.(ye(r2, x1)))⟩))
u2 Answer→u1(B, A, ιv1:e.(∃r3:e.(famo(r3, Text("Toma"), v1))))
书面　na na yu poda ni fupe ye ni pahe. na 「Toma」 famo ni dola
口语　na na yu poda ni fupe ye ni pahe. oToma dola
u2 → u1
u2 commitment = (poda°(B, famo°(Text("Toma"))) ∧ ye°(famo°(Text("Toma"))))
~~~

### 183　双项问 · 谁爱谁

~~~text
puti miye. na 「Luma」 famo ni situ na 「Toma」 famo ni.
(miye puti)
(situ (famo Text("Luma")) (famo Text("Toma")))
u1 Ask(A, B, λx1:e.(λx2:e.(⟨puti°(x1, x2)⟩)))
u2 Answer→u1(B, A, famo°(Text("Luma")), famo°(Text("Toma")))
u1 Ask(A, B, λx1:e.(λx2:e.(⟨∃r1:e.(puti(r1, x1, x2))⟩)))
u2 Answer→u1(B, A, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))))
书面　puti miye. na 「Luma」 famo ni situ na 「Toma」 famo ni
口语　puti miye. oLuma situ oToma
u2 → u1
u2 commitment = puti°(famo°(Text("Luma")), famo°(Text("Toma")))
~~~

### 184　选择问 · 睡觉还是工作

~~~text
na yu biye ni fuho na yu mamo. foso.
(fuho (biye yu) (mamo yu))
foso
u1 Ask(A, B, biye°(B), mamo°(B))
u2 SecondChoice→u1(B, A)
u1 Ask(A, B, ∃r1:e.(biye(r1, B)), ∃r2:e.(mamo(r2, B)))
u2 SecondChoice→u1(B, A)
u2 → u1
u2 commitment = mamo°(B)
~~~

### 185　是非问 · 是否睡觉或工作

~~~text
na na yu biye ni boma na yu mamo ni ni pepu. gihu.
(pepu (boma (biye yu) (mamo yu)))
gihu
u1 Ask(A, B, (biye°(B) ∨ mamo°(B)))
u2 Deny→u1(B, A)
u1 Ask(A, B, (∃r1:e.(biye(r1, B)) ∨ ∃r2:e.(mamo(r2, B))))
u2 Deny→u1(B, A)
u2 → u1
u2 commitment = ¬((biye°(B) ∨ mamo°(B)))
~~~

### 186　发出指令 · 托玛，睡觉！

~~~text
na 「Toma」 famo ni sufe na biye duwo
(sufe (famo Text("Toma")) (duwo biye))
Command(A, famo°(Text("Toma")), biye°(famo°(Text("Toma"))))
Command(A, ιv1:e.(∃r1:e.(famo(r1, Text("Toma"), v1))), ∃r2:e.(biye(r2, ιv1:e.(∃r1:e.(famo(r1, Text("Toma"), v1))))))
书面　na 「Toma」 famo ni sufe na biye duwo ni
口语　oToma sufe na biye duwo ni
~~~

### 187　报告指令 · 露玛叫托玛睡觉

~~~text
na 「Luma」 famo ni bumi na na 「Toma」 famo ni sufe na biye duwo
(bumi (famo Text("Luma")) (sufe (famo Text("Toma")) (duwo biye)))
Perform°(Command(famo°(Text("Luma")), famo°(Text("Toma")), biye°(famo°(Text("Toma")))))
∃r1:e.(Perform(r1, Command(ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))), ∃r4:e.(biye(r4, ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))))))))
书面　na 「Luma」 famo ni bumi na na 「Toma」 famo ni sufe na biye duwo ni ni
口语　oLuma bumi na oToma sufe na biye duwo ni ni
~~~

### 188　引用原话 · 只保留文字

~~~text
na 「Luma」 famo ni lume 「biye duwo」
(lume (famo Text("Luma")) Text("biye duwo"))
lume°(famo°(Text("Luma")), Text("biye duwo"))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("biye duwo")))
书面　na 「Luma」 famo ni lume 「biye duwo」
口语　oLuma lume nue wa biye duwo wa
~~~

### 189　报告疑问 · 露玛问谁在睡觉

~~~text
na 「Luma」 famo ni bumi na na ye fupe biye ni pahe
(bumi (famo Text("Luma")) (pahe (fupe ye biye)))
∃r1:e.(Perform(r1, Ask(famo°(Text("Luma")), Addressee(r1), λx1:e.(⟨(ye°(x1) ∧ biye°(x1))⟩))))
∃r1:e.(Perform(r1, Ask(ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Addressee(r1), λx1:e.(⟨(∃r3:e.(ye(r3, x1)) ∧ ∃r4:e.(biye(r4, x1)))⟩))))
书面　na 「Luma」 famo ni bumi na na ye fupe biye ni pahe ni
口语　oLuma bumi na na ye fupe biye ni pahe ni
~~~

### 190　制止 · 请不要睡觉

~~~text
na na biye sise ni suya ni puye
(puye (suya (sise biye)))
Polite(Request(A, B, ¬(biye°(B))))
Polite(Request(A, B, ¬(∃r1:e.(biye(r1, B)))))
~~~

### 191　承诺 · 我保证工作

~~~text
mamo goda
(goda mamo)
Promise(A, B, mamo°(A))
Promise(A, B, ∃r1:e.(mamo(r1, A)))
u1 undertaking = mamo°(A)
~~~

### 192　共同提议 · 一起走吧

~~~text
fiti meti. muwi.
(meti fiti)
muwi
u1 Propose(A, B, fiti°(Inclusive(A, B)))
u2 Accept→u1(B, A)
u1 Propose(A, B, ∃r1:e.(fiti(r1, Inclusive(A, B))))
u2 Accept→u1(B, A)
u2 → u1
u2 undertaking = fiti°(Inclusive(A, B))
~~~

### 193　祝愿 · 愿你开心

~~~text
na yu huho ni feku
(feku (huho yu))
Wish(A, B, huho°(B))
Wish(A, B, ∃r1:e.(huho(r1, B)))
~~~

### 194　交际 · 问候、感谢和回应

~~~text
hola. hola. bumo. dama. bayo. bayo.
hola
hola
bumo
dama
bayo
bayo
u1 Greet(A, B)
u2 Greet(B, A)
u3 Thank(A, B)
u4 WelcomeReply(B, A)
u5 Farewell(A, B)
u6 Farewell(B, A)
~~~

### 195　感叹 · 惊讶与恍然

~~~text
felu. biha.
felu
biha
u1 Surprise(A, B)
u2 Realization(B, A)
~~~

### 196　显式回指 · 回答第一个问题

~~~text
mawo pepu. fimo. mifu pepu. na tame pada ni gasa lewe.
(pepu mawo)
fimo
(pepu mifu)
(gasa (pada tame) lewe)
u1 Ask(A, B, mawo°())
u2 Acknowledge→u1(B, A)
u3 Ask(A, B, mifu°())
u4 Affirm→u1(B, A)
u1 Ask(A, B, ∃r1:e.(mawo(r1)))
u2 Acknowledge→u1(B, A)
u3 Ask(A, B, ∃r2:e.(mifu(r2)))
u4 Affirm→u1(B, A)
u2 → u1
u4 → u1
u4 commitment = mawo°()
~~~

### 197　跨句 · 猫来自断言，问句读取它

~~~text
wi poda na gatu liyu hoti. na hoti biye ni pepu. gihu.
(poda wi (liyu gatu hoti))
(pepu (biye hoti))
gihu
⟦x1⟧ u1 Assert(A, B, (gatu°(x1) ∧ poda°(A, x1)))
u2 Ask(B, A, biye°(x1))
u3 Deny→u2(A, B)
⟦x1⟧ u1 Assert(A, B, (∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, A, x1))))
u2 Ask(B, A, ∃r3:e.(biye(r3, x1)))
u3 Deny→u2(A, B)
u3 → u2
u3 commitment = ¬(biye°(x1))
Γ = {"hoti":"x1"}
~~~

### 198　话题、焦点与旁注

~~~text
na bobe mamo ni maha na na na bobe moma ni poda na belo letu ni ni dabo
(maha (mamo bobe) (dabo (poda (moma bobe) (letu belo))))
Aside(mamo°(bobe°), Assert(A, B, poda°(Topic(bobe°), Focus(belo°))))
Aside(∃r1:e.(mamo(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))))), Assert(A, B, ∃r3:e.(poda(r3, Topic(ιv2:e.(∃r4:e.(bobe(r4, v2)))), Focus(ιv3:e.(∃r5:e.(belo(r5, v3))))))))
~~~

### 199　回复与修复 · 重复问题再作答

~~~text
mawo pepu. piwi. mawo pepu. dube.
(pepu mawo)
piwi
(pepu mawo)
dube
u1 Ask(A, B, mawo°())
u2 RepeatRequest→u1(B, A)
u3 Ask(A, B, mawo°())
u4 Unknown→u3(B, A)
u1 Ask(A, B, ∃r1:e.(mawo(r1)))
u2 RepeatRequest→u1(B, A)
u3 Ask(A, B, ∃r2:e.(mawo(r2)))
u4 Unknown→u3(B, A)
u2 → u1
u4 → u3
~~~

### 200　命题回指 · 对方相信刚才的断言

~~~text
mawo. wi luda na foka fasu.
mawo
(luda wi (fasu foka))
u1 Assert(A, B, mawo°())
u2 Assert(B, A, luda°(B, ⟨ContentOf(u1)⟩))
u1 Assert(A, B, ∃r1:e.(mawo(r1)))
u2 Assert(B, A, ∃r2:e.(luda(r2, B, ⟨ContentOf(u1)⟩)))
~~~

### 201　排除式与第二人称复数 · 轮换后重新取指

~~~text
hiwi poda huyu. hiwi poda huyu.
(poda hiwi huyu)
(poda hiwi huyu)
u1 Assert(A, B, poda°(Exclusive(A, B), YouPlural(B)))
u2 Assert(B, A, poda°(Exclusive(B, A), YouPlural(A)))
u1 Assert(A, B, ∃r1:e.(poda(r1, Exclusive(A, B), YouPlural(B))))
u2 Assert(B, A, ∃r2:e.(poda(r2, Exclusive(B, A), YouPlural(A))))
~~~

### 202　包含式与排除式 · 同一说者、同一听者

~~~text
na hiyu mamo ni sala na hiwi biye
(sala (mamo hiyu) (biye hiwi))
(mamo°(Inclusive(A, B)) ∧ biye°(Exclusive(A, B)))
(∃r1:e.(mamo(r1, Inclusive(A, B))) ∧ ∃r2:e.(biye(r2, Exclusive(A, B))))
~~~

### 203　指定受话者 · 你们以这位受话者为中心

~~~text
na 「Toma」 famo ni sufe na na huyu mamo ni pepu
(sufe (famo Text("Toma")) (pepu (mamo huyu)))
Ask(A, famo°(Text("Toma")), mamo°(YouPlural(famo°(Text("Toma")))))
Ask(A, ιv1:e.(∃r1:e.(famo(r1, Text("Toma"), v1))), ∃r2:e.(mamo(r2, YouPlural(ιv1:e.(∃r1:e.(famo(r1, Text("Toma"), v1)))))))
书面　na 「Toma」 famo ni sufe na na huyu mamo ni pepu ni
口语　oToma sufe na na huyu mamo ni pepu ni
~~~

### 204　重名 · 引入一位名叫 Luma 的人，再回指

~~~text
na na ye fupe na 「Luma」 na fusa tife ni ni ni liyu hoti ni pifi. hoti biye.
(pifi (liyu (fupe ye ((tife fusa) Text("Luma"))) hoti))
(biye hoti)
⟦x1⟧ u1 Assert(A, B, ((ye°(x1) ∧ fusa°(x1, Text("Luma"))) ∧ pifi°(x1)))
u2 Assert(B, A, biye°(x1))
⟦x1⟧ u1 Assert(A, B, ((∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(fusa(r2, x1, Text("Luma")))) ∧ ∃r3:e.(pifi(r3, x1))))
u2 Assert(B, A, ∃r4:e.(biye(r4, x1)))
书面　na na ye fupe na 「Luma」 na fusa tife ni ni ni liyu hoti ni pifi. hoti biye
口语　na na ye fupe na eLuma na fusa tife ni ni ni liyu hoti ni pifi. hoti biye
Γ = {"hoti":"x1"}
~~~

### 205　指定语言 · 这个对象在素理语里叫 Luma

~~~text
bobe defo 「Luma」 na 「Suli」 famo
(defo bobe Text("Luma") (famo Text("Suli")))
defo°(bobe°, Text("Luma"), famo°(Text("Suli")))
∃r1:e.(defo(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), Text("Luma"), ιv2:e.(∃r3:e.(famo(r3, Text("Suli"), v2)))))
书面　bobe defo 「Luma」 na 「Suli」 famo ni
口语　bobe defo eLuma oSuli
~~~

### 315　选定话题 · 猫追狗。猫在跑。

~~~text
Gatuimoma hole foyo. Hupu taye.
(hole (moma gatu) foyo)
(taye hupu)
语义输入　(hole (moma gatu) (tomi foyo)) / (taye hupu)
⟦x1⟧ u1 Assert(A, B, (gatu°(x1) ∧ ∃x2:e.((foyo°(x2) ∧ hole°(Topic(x1), x2)))))
u2 Assert(B, A, taye°(x1))
⟦x1⟧ u1 Assert(A, B, (∃r1:e.(gatu(r1, x1)) ∧ ∃x2:e.((∃r2:e.(foyo(r2, x2)) ∧ ∃r3:e.(hole(r3, Topic(x1), x2))))))
u2 Assert(B, A, ∃r4:e.(taye(r4, x1)))
~~~

### 316　选定话题 · 猫追狗。狗在跑。

~~~text
Gatu hole foyoimoma. Hupu taye.
(hole gatu (moma foyo))
(taye hupu)
语义输入　(hole (tomi gatu) (moma foyo)) / (taye hupu)
⟦x1⟧ u1 Assert(A, B, (foyo°(x1) ∧ ∃x2:e.((gatu°(x2) ∧ hole°(x2, Topic(x1))))))
u2 Assert(B, A, taye°(x1))
⟦x1⟧ u1 Assert(A, B, (∃r1:e.(foyo(r1, x1)) ∧ ∃x2:e.((∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(hole(r3, x2, Topic(x1)))))))
u2 Assert(B, A, ∃r4:e.(taye(r4, x1)))
~~~

## 日常与网络

### 206　我研究人工智能

~~~text
wi hufa wenmoga
(hufa wi wenmoga)
语义输入　(hufa wi (tomi wenmoga))
∃x1:e.((wenmoga°(x1) ∧ hufa°(wi°, x1)))
∃x1:e.((∃r1:e.(wenmoga(r1, x1)) ∧ ∃r2:e.(hufa(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 207　我使用一个人工智能系统

~~~text
wi gula moganwe
(gula wi moganwe)
语义输入　(gula wi (tomi moganwe))
∃x1:e.((moganwe°(x1) ∧ gula°(wi°, x1)))
∃x1:e.((∃r1:e.(moganwe(r1, x1)) ∧ ∃r2:e.(gula(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 208　一个人工智能系统生成了两幅图像

~~~text
moganwe wenpohe tuhaifagi
(wenpohe moganwe (fagi tuha))
语义输入　(wenpohe (tomi moganwe) (leye tuha fagi))
∃x1:e.((moganwe°(x1) ∧ (card({x2 | (tuha°(x2) ∧ wenpohe°(x1, x2))}) = 2)))
∃x1:e.((∃r1:e.(moganwe(r1, x1)) ∧ (card({x2 | (∃r2:e.(tuha(r2, x2)) ∧ ∃r3:e.(wenpohe(r3, x1, x2)))}) = 2)))
~~~

### 209　我用一份数据集训练一个语言模型

~~~text
wi hemonhuhi fumanhemo bifonpihu
(hemonhuhi wi fumanhemo bifonpihu)
语义输入　(hemonhuhi wi (tomi fumanhemo) (tomi bifonpihu))
∃x1:e.((fumanhemo°(x1) ∧ ∃x2:e.((bifonpihu°(x2) ∧ hemonhuhi°(wi°, x1, x2)))))
∃x1:e.((∃r1:e.(fumanhemo(r1, x1)) ∧ ∃x2:e.((∃r2:e.(bifonpihu(r2, x2)) ∧ ∃r3:e.(hemonhuhi(r3, ιv1:e.(∃r4:e.(wi(r4, v1))), x1, x2))))))
~~~

### 210　我用一条提示词运行一个语言模型

~~~text
wi hemongula fumanhemo hemonmeki
(hemongula wi fumanhemo hemonmeki)
语义输入　(hemongula wi (tomi fumanhemo) (tomi hemonmeki))
∃x1:e.((fumanhemo°(x1) ∧ ∃x2:e.((hemonmeki°(x2) ∧ hemongula°(wi°, x1, x2)))))
∃x1:e.((∃r1:e.(fumanhemo(r1, x1)) ∧ ∃x2:e.((∃r2:e.(hemonmeki(r2, x2)) ∧ ∃r3:e.(hemongula(r3, ιv1:e.(∃r4:e.(wi(r4, v1))), x1, x2))))))
~~~

### 211　一个聊天机器人给我发了一条私信

~~~text
degunwe pofa hidenmeki wi
(pofa degunwe hidenmeki wi)
语义输入　(pofa (tomi degunwe) (tomi hidenmeki) wi)
∃x1:e.((degunwe°(x1) ∧ ∃x2:e.((hidenmeki°(x2) ∧ pofa°(x1, x2, wi°)))))
∃x1:e.((∃r1:e.(degunwe(r1, x1)) ∧ ∃x2:e.((∃r2:e.(hidenmeki(r2, x2)) ∧ ∃r3:e.(pofa(r3, x1, x2, ιv1:e.(∃r4:e.(wi(r4, v1)))))))))
~~~

### 212　我想要一台手机

~~~text
wi hawi polinwe
(hawi wi polinwe)
语义输入　(hawi wi (hefa (tomi polinwe)))
hawi°(wi°, hefa°(λH1:N.(⟨∃x1:e.((polinwe°(x1) ∧ H1(x1)))⟩)))
∃r1:e.(hawi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(hefa(r3, λH1:N.(⟨∃x1:e.((∃r4:e.(polinwe(r4, x1)) ∧ H1(x1)))⟩), v2)))))
~~~

### 213　有台手机处于离线状态

~~~text
polinwe hubanheto
(hubanheto polinwe)
语义输入　(hubanheto (tomi polinwe))
∃x1:e.((polinwe°(x1) ∧ hubanheto°(x1)))
∃x1:e.((∃r1:e.(polinwe(r1, x1)) ∧ ∃r2:e.(hubanheto(r2, x1))))
~~~

### 214　我登录了一个账号

~~~text
wi hubanmumu hubanpowa
(hubanmumu wi hubanpowa)
语义输入　(hubanmumu wi (tomi hubanpowa))
∃x1:e.((hubanpowa°(x1) ∧ hubanmumu°(wi°, x1)))
∃x1:e.((∃r1:e.(hubanpowa(r1, x1)) ∧ ∃r2:e.(hubanmumu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 215　我在网上搜索两份文件，不保证存在

~~~text
wi hubankimi filaifagi
(hubankimi wi (fagi fila))
语义输入　(hubankimi wi (hefa (leye fila fagi)))
hubankimi°(wi°, hefa°(λH1:N.(⟨(card({x1 | (fila°(x1) ∧ H1(x1))}) = 2)⟩)))
∃r1:e.(hubankimi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(hefa(r3, λH1:N.(⟨(card({x1 | (∃r4:e.(fila(r4, x1)) ∧ H1(x1))}) = 2)⟩), v2)))))
~~~

### 216　我下载了一个应用

~~~text
wi hubanpati hekonya
(hubanpati wi hekonya)
语义输入　(hubanpati wi (tomi hekonya))
∃x1:e.((hekonya°(x1) ∧ hubanpati°(wi°, x1)))
∃x1:e.((∃r1:e.(hekonya(r1, x1)) ∧ ∃r2:e.(hubanpati(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 217　我把一张照片分享给你

~~~text
wi hubandati posantuha yu
(hubandati wi posantuha yu)
语义输入　(hubandati wi (tomi posantuha) yu)
∃x1:e.((posantuha°(x1) ∧ hubandati°(wi°, x1, yu°)))
∃x1:e.((∃r1:e.(posantuha(r1, x1)) ∧ ∃r2:e.(hubandati(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1, ιv2:e.(∃r4:e.(yu(r4, v2)))))))
~~~

### 218　我给一条帖子点了赞

~~~text
wi hubanbalu hubanmeki
(hubanbalu wi hubanmeki)
语义输入　(hubanbalu wi (tomi hubanmeki))
∃x1:e.((hubanmeki°(x1) ∧ hubanbalu°(wi°, x1)))
∃x1:e.((∃r1:e.(hubanmeki(r1, x1)) ∧ ∃r2:e.(hubanbalu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 219　我附上一份文件

~~~text
wi filankihi fila
(filankihi wi fila)
语义输入　(filankihi wi (tomi fila))
∃x1:e.((fila°(x1) ∧ filankihi°(wi°, x1)))
∃x1:e.((∃r1:e.(fila(r1, x1)) ∧ ∃r2:e.(filankihi(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 220　我给你发了一封邮件

~~~text
wi pofa hubanduhe yu
(pofa wi hubanduhe yu)
语义输入　(pofa wi (tomi hubanduhe) yu)
∃x1:e.((hubanduhe°(x1) ∧ pofa°(wi°, x1, yu°)))
∃x1:e.((∃r1:e.(hubanduhe(r1, x1)) ∧ ∃r2:e.(pofa(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1, ιv2:e.(∃r4:e.(yu(r4, v2)))))))
~~~

### 221　我收到了一个包裹

~~~text
wi pawa pofangafi
(pawa wi pofangafi)
语义输入　(pawa wi (tomi pofangafi))
∃x1:e.((pofangafi°(x1) ∧ pawa°(wi°, x1)))
∃x1:e.((∃r1:e.(pofangafi(r1, x1)) ∧ ∃r2:e.(pawa(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 222　我租了一辆自行车

~~~text
wi kalangula kakindoye
(kalangula wi kakindoye)
语义输入　(kalangula wi (tomi kakindoye))
∃x1:e.((kakindoye°(x1) ∧ kalangula°(wi°, x1)))
∃x1:e.((∃r1:e.(kakindoye(r1, x1)) ∧ ∃r2:e.(kalangula(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 223　我很累

~~~text
luhi fefe wi
(fefe luhi wi)
fefe°(λx1:e.(⟨luhi°(x1)⟩), wi°)
∃r1:e.(fefe(r1, λx1:e.(⟨∃r2:e.(luhi(r2, x1))⟩), ιv1:e.(∃r3:e.(wi(r3, v1)))))
~~~

### 224　你允许我离开这里

~~~text
yu pafa na wi haye kowa
(pafa yu (haye wi kowa))
pafa°(yu°, ⟨haye°(wi°, kowa°)⟩)
∃r1:e.(pafa(r1, ιv1:e.(∃r2:e.(yu(r2, v1))), ⟨∃r3:e.(haye(r3, ιv2:e.(∃r4:e.(wi(r4, v2))), ιv3:e.(∃r5:e.(kowa(r5, v3)))))⟩))
~~~

### 225　这个长十米

~~~text
bobe meyunbama na sihi mula
(meyunbama bobe (mula sihi))
meyunbama°(bobe°, meters(10))
∃r1:e.(meyunbama(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), meters(10)))
~~~

### 226　这个比那个好

~~~text
bobe kasundesa belo
(kasundesa bobe belo)
kasundesa°(bobe°, belo°)
∃r1:e.(kasundesa(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), ιv2:e.(∃r3:e.(belo(r3, v2)))))
~~~

## 日常短句

### 227　我吃米饭

~~~text
wi lufu mifa
(lufu wi mifa)
语义输入　(lufu wi (tomi mifa))
∃x1:e.((mifa°(x1) ∧ lufu°(wi°, x1)))
∃x1:e.((∃r1:e.(mifa(r1, x1)) ∧ ∃r2:e.(lufu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 228　我吃鱼

~~~text
wi lufu fisa
(lufu wi fisa)
语义输入　(lufu wi (tomi fisa))
∃x1:e.((fisa°(x1) ∧ lufu°(wi°, x1)))
∃x1:e.((∃r1:e.(fisa(r1, x1)) ∧ ∃r2:e.(lufu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 229　我看见餐叉

~~~text
wi poda foku
(poda wi foku)
语义输入　(poda wi (tomi foku))
∃x1:e.((foku°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(foku(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 230　我看见食物

~~~text
wi poda fude
(poda wi fude)
语义输入　(poda wi (tomi fude))
∃x1:e.((fude°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(fude(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 231　有婴儿在睡觉

~~~text
bebi biye
(biye bebi)
语义输入　(biye (tomi bebi))
∃x1:e.((bebi°(x1) ∧ biye°(x1)))
∃x1:e.((∃r1:e.(bebi(r1, x1)) ∧ ∃r2:e.(biye(r2, x1))))
~~~

### 232　有鸟在飞

~~~text
fuli fula
(fula fuli)
语义输入　(fula (tomi fuli))
∃x1:e.((fuli°(x1) ∧ fula°(x1)))
∃x1:e.((∃r1:e.(fuli(r1, x1)) ∧ ∃r2:e.(fula(r2, x1))))
~~~

### 233　我看见火

~~~text
wi poda huwo
(poda wi huwo)
语义输入　(poda wi (tomi huwo))
∃x1:e.((huwo°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(huwo(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 234　我怕火

~~~text
wi hapa huwo
(hapa wi huwo)
语义输入　(hapa wi (tomi huwo))
∃x1:e.((huwo°(x1) ∧ hapa°(wi°, x1)))
∃x1:e.((∃r1:e.(huwo(r1, x1)) ∧ ∃r2:e.(hapa(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 235　我生病了

~~~text
wi bimu
(bimu wi)
bimu°(wi°)
∃r1:e.(bimu(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))
~~~

### 236　我模仿你

~~~text
wi mofa yu
(mofa wi yu)
mofa°(wi°, yu°)
∃r1:e.(mofa(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))
~~~

### 237　我看见图像

~~~text
wi poda tuha
(poda wi tuha)
语义输入　(poda wi (tomi tuha))
∃x1:e.((tuha°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(tuha(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 238　我读法律

~~~text
wi soma fali
(soma wi fali)
语义输入　(soma wi (tomi fali))
∃x1:e.((fali°(x1) ∧ soma°(wi°, x1)))
∃x1:e.((∃r1:e.(fali(r1, x1)) ∧ ∃r2:e.(soma(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 239　我读书

~~~text
wi soma buku
(soma wi buku)
语义输入　(soma wi (tomi buku))
∃x1:e.((buku°(x1) ∧ soma°(wi°, x1)))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(soma(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 240　我读词典

~~~text
wi soma katanbuku
(soma wi katanbuku)
语义输入　(soma wi (tomi katanbuku))
∃x1:e.((katanbuku°(x1) ∧ soma°(wi°, x1)))
∃x1:e.((∃r1:e.(katanbuku(r1, x1)) ∧ ∃r2:e.(soma(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 241　我吃苹果

~~~text
wi lufu mela
(lufu wi mela)
语义输入　(lufu wi (tomi mela))
∃x1:e.((mela°(x1) ∧ lufu°(wi°, x1)))
∃x1:e.((∃r1:e.(mela(r1, x1)) ∧ ∃r2:e.(lufu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 242　我拥抱你

~~~text
wi hufi yu
(hufi wi yu)
hufi°(wi°, yu°)
∃r1:e.(hufi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))
~~~

### 243　我看见墙

~~~text
wi poda kabe
(poda wi kabe)
语义输入　(poda wi (tomi kabe))
∃x1:e.((kabe°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(kabe(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 244　有书很重

~~~text
buku hebi
(hebi buku)
语义输入　(hebi (tomi buku))
∃x1:e.((buku°(x1) ∧ hebi°(x1)))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(hebi(r2, x1))))
~~~

### 245　我听见风声

~~~text
wi gumo huwa
(gumo wi huwa)
语义输入　(gumo wi (tomi huwa))
∃x1:e.((huwa°(x1) ∧ gumo°(wi°, x1)))
∃x1:e.((∃r1:e.(huwa(r1, x1)) ∧ ∃r2:e.(gumo(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 246　我看见叶子

~~~text
wi poda hulu
(poda wi hulu)
语义输入　(poda wi (tomi hulu))
∃x1:e.((hulu°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(hulu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

## 多项性质

### 247　漂亮的黑猫吃黄色的小鱼

~~~text
gatu beke kuma desu ni lufu na fisa beke gelo tila
补全分组　na gatu beke kuma desu ni lufu na fisa beke gelo tila ni
(lufu (beke gatu kuma desu) (beke fisa gelo tila))
语义输入　(lufu (tomi (beke (beke gatu kuma) desu)) (tomi (beke (beke fisa gelo) tila)))
∃x1:e.((((gatu°(x1) ∧ kuma°(x1)) ∧ desu°(x1)) ∧ ∃x2:e.((((fisa°(x2) ∧ gelo°(x2)) ∧ tila°(x2)) ∧ lufu°(x1, x2)))))
∃x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kuma(r2, x1))) ∧ ∃r3:e.(desu(r3, x1))) ∧ ∃x2:e.((((∃r4:e.(fisa(r4, x2)) ∧ ∃r5:e.(gelo(r5, x2))) ∧ ∃r6:e.(tila(r6, x2))) ∧ ∃r7:e.(lufu(r7, x1, x2))))))
~~~

### 248　有只黑猫在睡觉，二项用 beke

~~~text
gatu beke kuma ni biye
补全分组　na gatu beke kuma ni biye
(biye (beke gatu kuma))
语义输入　(biye (tomi (beke gatu kuma)))
∃x1:e.(((gatu°(x1) ∧ kuma°(x1)) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kuma(r2, x1))) ∧ ∃r3:e.(biye(r3, x1))))
~~~

### 249　有只黑猫在睡觉，二项用 fupe

~~~text
gatu fupe kuma ni biye
补全分组　na gatu fupe kuma ni biye
(biye (fupe gatu kuma))
语义输入　(biye (tomi (fupe gatu kuma)))
∃x1:e.(((gatu°(x1) ∧ kuma°(x1)) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kuma(r2, x1))) ∧ ∃r3:e.(biye(r3, x1))))
~~~

### 250　我看见的漂亮黑猫中有一只在睡觉

~~~text
gatu beke kuma desu na wi poda ni ni biye
补全分组　na gatu beke kuma desu na wi poda ni ni biye
(biye (beke gatu kuma desu (poda wi)))
语义输入　(biye (tomi (beke (beke (beke gatu kuma) desu) (poda wi))))
∃x1:e.(((((gatu°(x1) ∧ kuma°(x1)) ∧ desu°(x1)) ∧ poda°(wi°, x1)) ∧ biye°(x1)))
∃x1:e.(((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kuma(r2, x1))) ∧ ∃r3:e.(desu(r3, x1))) ∧ ∃r4:e.(poda(r4, ιv1:e.(∃r5:e.(wi(r5, v1))), x1))) ∧ ∃r6:e.(biye(r6, x1))))
~~~

### 251　每只漂亮的黑猫都在睡觉

~~~text
gatu beke kuma desu ni tehu biye
补全分组　na gatu beke kuma desu ni tehu biye
(tehu (beke gatu kuma desu) biye)
语义输入　(tehu (beke (beke gatu kuma) desu) biye)
∀x1:e.((((gatu°(x1) ∧ kuma°(x1)) ∧ desu°(x1)) → biye°(x1)))
∀x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kuma(r2, x1))) ∧ ∃r3:e.(desu(r3, x1))) → ∃r4:e.(biye(r4, x1))))
~~~

## 多项组合

### 252　主体相同，宾语各异

~~~text
wi bupu lufu mela puse wo soma buku
(bupu wi lufu mela puse wo soma buku)
语义输入　(bupu wi lufu (tomi mela) puse (tomi wo) soma (tomi buku))
((∃x1:e.((mela°(x1) ∧ lufu°(wi°, x1))) ∧ ∃x2:e.((wo°(x2) ∧ puse°(wi°, x2)))) ∧ ∃x3:e.((buku°(x3) ∧ soma°(wi°, x3))))
((∃x1:e.((∃r1:e.(mela(r1, x1)) ∧ ∃r2:e.(lufu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1)))) ∧ ∃x2:e.((∃r4:e.(wo(r4, x2)) ∧ ∃r5:e.(puse(r5, ιv2:e.(∃r6:e.(wi(r6, v2))), x2))))) ∧ ∃x3:e.((∃r7:e.(buku(r7, x3)) ∧ ∃r8:e.(soma(r8, ιv3:e.(∃r9:e.(wi(r9, v3))), x3)))))
~~~

### 253　恰好一人既读书又喝水

~~~text
yeufako bupu soma buku puse wo
(bupu (fako ye) soma buku puse wo)
语义输入　(bupu (fako ye) soma (tomi buku) puse (tomi wo))
∃!x1:e.((ye°(x1) ∧ (∃x2:e.((buku°(x2) ∧ soma°(x1, x2))) ∧ ∃x3:e.((wo°(x3) ∧ puse°(x1, x3))))))
∃!x1:e.((∃r1:e.(ye(r1, x1)) ∧ (∃x2:e.((∃r2:e.(buku(r2, x2)) ∧ ∃r3:e.(soma(r3, x1, x2)))) ∧ ∃x3:e.((∃r4:e.(wo(r4, x3)) ∧ ∃r5:e.(puse(r5, x1, x3)))))))
~~~

### 254　两人之间的三个关系

~~~text
wi na poda bigu hufi mofa ni yu
((bigu poda hufi mofa) wi yu)
语义输入　((bigu (bigu poda hufi) mofa) wi yu)
((poda°(wi°, yu°) ∧ hufi°(wi°, yu°)) ∧ mofa°(wi°, yu°))
((∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2))))) ∧ ∃r4:e.(hufi(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(yu(r6, v4)))))) ∧ ∃r7:e.(mofa(r7, ιv5:e.(∃r8:e.(wi(r8, v5))), ιv6:e.(∃r9:e.(yu(r9, v6))))))
~~~

### 255　我看见或拥抱了你

~~~text
wi na poda bife hufi ni yu
((bife poda hufi) wi yu)
(poda°(wi°, yu°) ∨ hufi°(wi°, yu°))
(∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2))))) ∨ ∃r4:e.(hufi(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(yu(r6, v4))))))
~~~

### 256　这是猫、鱼或鸟

~~~text
bobe na gatu befu fisa fuli
((befu gatu fisa fuli) bobe)
语义输入　((befu (befu gatu fisa) fuli) bobe)
((gatu°(bobe°) ∨ fisa°(bobe°)) ∨ fuli°(bobe°))
((∃r1:e.(gatu(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))))) ∨ ∃r3:e.(fisa(r3, ιv2:e.(∃r4:e.(bobe(r4, v2)))))) ∨ ∃r5:e.(fuli(r5, ιv3:e.(∃r6:e.(bobe(r6, v3))))))
~~~

### 257　三个命题同时成立

~~~text
wi biye ni sala na yu lafi ni na bobe mamo
补全分组　na wi biye ni sala na yu lafi ni na bobe mamo ni
(sala (biye wi) (lafi yu) (mamo bobe))
语义输入　(sala (sala (biye wi) (lafi yu)) (mamo bobe))
((biye°(wi°) ∧ lafi°(yu°)) ∧ mamo°(bobe°))
((∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))))) ∧ ∃r3:e.(lafi(r3, ιv2:e.(∃r4:e.(yu(r4, v2)))))) ∧ ∃r5:e.(mamo(r5, ιv3:e.(∃r6:e.(bobe(r6, v3))))))
~~~

### 258　至少一个命题为真

~~~text
wi biye ni boma na yu lafi ni na bobe mamo
补全分组　na wi biye ni boma na yu lafi ni na bobe mamo ni
(boma (biye wi) (lafi yu) (mamo bobe))
语义输入　(boma (boma (biye wi) (lafi yu)) (mamo bobe))
((biye°(wi°) ∨ lafi°(yu°)) ∨ mamo°(bobe°))
((∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))))) ∨ ∃r3:e.(lafi(r3, ιv2:e.(∃r4:e.(yu(r4, v2)))))) ∨ ∃r5:e.(mamo(r5, ιv3:e.(∃r6:e.(bobe(r6, v3))))))
~~~

### 259　连续加法

~~~text
tame sado fagi kayo ni losa na fagi guge kayo
补全分组　na tame sado fagi kayo ni losa na fagi guge kayo ni
(losa (sado tame fagi kayo) (guge fagi kayo))
语义输入　(losa (sado (sado tame fagi) kayo) (guge fagi kayo))
(((1 + 2) + 3) = (2 × 3))
~~~

### 260　连续乘法

~~~text
fagi guge kayo sahu ni losa na fagi lali sahu
补全分组　na fagi guge kayo sahu ni losa na fagi lali sahu ni
(losa (guge fagi kayo sahu) (lali fagi sahu))
语义输入　(losa (guge (guge fagi kayo) sahu) (lali fagi sahu))
(((2 × 3) × 4) = 24)
~~~

### 261　三个数从小到大

~~~text
tame dasi fagi kayo
(dasi tame fagi kayo)
((1 < 2) ∧ (2 < 3))
~~~

### 262　相邻比较，先小于等于再小于

~~~text
tame seyu fagi dasi kayo
(seyu tame fagi dasi kayo)
((1 ≤ 2) ∧ (2 < 3))
~~~

### 263　三项两两不同

~~~text
tame teyo fagi kayo
(teyo tame fagi kayo)
(((1 ≠ 2) ∧ (1 ≠ 3)) ∧ (2 ≠ 3))
~~~

### 264　列举集合并数元素

~~~text
tame sayo fagi kayo ni sulo ni losa kayo
补全分组　na na tame sayo fagi kayo ni sulo ni losa kayo
(losa (sulo (sayo tame fagi kayo)) kayo)
语义输入　(losa (sulo (mewe (mewe (sayo tame) (sayo fagi)) (sayo kayo))) kayo)
(card(((singleton(1) ∪ singleton(2)) ∪ singleton(3))) = 3)
~~~

### 265　三项相等

~~~text
fagi losa na tame sado tame ni na sahu tayu fagi
(losa fagi (sado tame tame) (tayu sahu fagi))
((2 = (1 + 1)) ∧ ((1 + 1) = (4 − 2)))
~~~

## 实例与计数

### 266　同一次开箱的工具和地点

~~~text
wi mumu bobe ni meba fubu belo ni meba fudo kowa
补全分组　na na wi mumu bobe ni meba fubu belo ni meba fudo kowa
(meba (meba (mumu wi bobe) fubu belo) fudo kowa)
∃r1:e.(((mumu(r1, wi°, bobe°) ∧ fubu°(r1, belo°)) ∧ fudo°(r1, kowa°)))
∃r1:e.(((mumu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ∃r4:e.(fubu(r4, r1, ιv3:e.(∃r5:e.(belo(r5, v3)))))) ∧ ∃r6:e.(fudo(r6, r1, ιv4:e.(∃r7:e.(kowa(r7, v4)))))))
~~~

### 267　有意开箱

~~~text
wi mumu bobe ni fohi mumo
补全分组　na wi mumu bobe ni fohi mumo
(fohi (mumu wi bobe) mumo)
∃r1:e.((mumu(r1, wi°, bobe°) ∧ mumo°(r1)))
∃r1:e.((mumu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ∃r4:e.(mumo(r4, r1))))
~~~

### 268　开箱恰好两次

~~~text
wi mumu bobe ni gami ni fagi mahe
补全分组　na na wi mumu bobe ni gami ni fagi mahe
(fagi (gami (mumu wi bobe)) mahe)
语义输入　(leye (gami (mumu wi bobe)) fagi mahe)
(card({x1 | (mumu(x1, wi°, bobe°) ∧ (x1 = x1))}) = 2)
(card({x1 | (mumu(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ (x1 = x1))}) = 2)
~~~

## 修饰与比较

### 269　我看见一位前总统

~~~text
wi poda bopiumese
(poda wi (mese bopi))
语义输入　(poda wi (tomi (mese bopi)))
∃x1:e.((PRE[@[Prior(S)](bopi°(x1))](@[S](¬(bopi°(x1)))) ∧ poda°(wi°, x1)))
∃x1:e.((PRE[@[Prior(S)](∃r1:e.(bopi(r1, x1)))](@[S](¬(∃r2:e.(bopi(r2, x1))))) ∧ ∃r3:e.(poda(r3, ιv1:e.(∃r4:e.(wi(r4, v1))), x1))))
~~~

### 270　有位前总统在睡觉

~~~text
bopi mese ni biye
补全分组　na bopi mese ni biye
(biye (mese bopi))
语义输入　(biye (tomi (mese bopi)))
∃x1:e.((PRE[@[Prior(S)](bopi°(x1))](@[S](¬(bopi°(x1)))) ∧ biye°(x1)))
∃x1:e.((PRE[@[Prior(S)](∃r1:e.(bopi(r1, x1)))](@[S](¬(∃r2:e.(bopi(r2, x1))))) ∧ ∃r3:e.(biye(r3, x1))))
~~~

### 271　现在没有总统在睡觉了

~~~text
bopi biye ni mese
补全分组　na bopi biye ni mese
(mese (biye bopi))
语义输入　(mese (biye (tomi bopi)))
PRE[@[Prior(S)](∃x1:e.((bopi°(x1) ∧ biye°(x1))))](@[S](¬(∃x2:e.((bopi°(x2) ∧ biye°(x2))))))
PRE[@[Prior(S)](∃x1:e.((∃r1:e.(bopi(r1, x1)) ∧ ∃r2:e.(biye(r2, x1)))))](@[S](¬(∃x2:e.((∃r3:e.(bopi(r3, x2)) ∧ ∃r4:e.(biye(r4, x2)))))))
~~~

### 272　我看见一位曾任总统的人

~~~text
wi poda na bopi febi
(poda wi (febi bopi))
语义输入　(poda wi (tomi (febi bopi)))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](bopi°(x1)))) ∧ poda°(wi°, x1)))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r1:e.(bopi(r1, x1))))) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 273　我看见你认为是总统的人

~~~text
wi poda na bopi na yu luda
(poda wi ((luda yu) bopi))
语义输入　(poda wi (tomi ((luda yu) bopi)))
∃x1:e.((luda°(yu°, ⟨bopi°(x1)⟩) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(luda(r1, ιv1:e.(∃r2:e.(yu(r2, v1))), ⟨∃r3:e.(bopi(r3, x1))⟩)) ∧ ∃r4:e.(poda(r4, ιv2:e.(∃r5:e.(wi(r5, v2))), x1))))
~~~

### 274　我曾看见的一个对象正在睡觉

~~~text
wi poda ni febi ni biye
补全分组　na na wi poda ni febi ni biye
(biye (febi (poda wi)))
语义输入　(biye (tomi (febi (poda wi))))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](poda°(wi°, x1)))) ∧ biye°(x1)))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), x1))))) ∧ ∃r3:e.(biye(r3, x1))))
~~~

### 275　有一只猫按猫的标准算小，正在睡觉

~~~text
gatu kapi tila ni biye
补全分组　na gatu kapi tila ni biye
(biye (kapi gatu tila))
语义输入　(biye (tomi (kapi gatu tila)))
∃x1:e.(((gatu°(x1) ∧ kado°(λx2:e.(⟨gatu°(x2)⟩), λx3:e.(⟨tila°(x3)⟩), x1)) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kado(r2, λx2:e.(⟨∃r3:e.(gatu(r3, x2))⟩), λx3:e.(⟨∃r4:e.(tila(r4, x3))⟩), x1))) ∧ ∃r5:e.(biye(r5, x1))))
~~~

### 276　这人按医生的标准表现得好

~~~text
bobe na mopa kado kasu
((kado mopa kasu) bobe)
kado°(λx1:e.(⟨mopa°(x1)⟩), λx2:e.(⟨kasu°(x2)⟩), bobe°)
∃r1:e.(kado(r1, λx1:e.(⟨∃r2:e.(mopa(r2, x1))⟩), λx2:e.(⟨∃r3:e.(kasu(r3, x2))⟩), ιv1:e.(∃r4:e.(bobe(r4, v1)))))
~~~

### 277　这是一位优秀的医生

~~~text
bobe na mopa kapi na kasu fefe
((kapi mopa (fefe kasu)) bobe)
(mopa°(bobe°) ∧ kado°(λx1:e.(⟨mopa°(x1)⟩), λx2:e.(⟨fefe°(λx3:e.(⟨kasu°(x3)⟩), x2)⟩), bobe°))
(∃r1:e.(mopa(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))))) ∧ ∃r3:e.(kado(r3, λx1:e.(⟨∃r4:e.(mopa(r4, x1))⟩), λx2:e.(⟨∃r5:e.(fefe(r5, λx3:e.(⟨∃r6:e.(kasu(r6, x3))⟩), x2))⟩), ιv2:e.(∃r7:e.(bobe(r7, v2))))))
~~~

### 278　这个比那个小

~~~text
bobe na tila degi ni belo
((degi tila) bobe belo)
degi°(λx1:e.(⟨tila°(x1)⟩), bobe°, belo°)
∃r1:e.(degi(r1, λx1:e.(⟨∃r2:e.(tila(r2, x1))⟩), ιv1:e.(∃r3:e.(bobe(r3, v1))), ιv2:e.(∃r4:e.(belo(r4, v2)))))
~~~

### 279　最大者只有一只

~~~text
gatu depo desa ni fako mahe
补全分组　na gatu depo desa ni fako mahe
(fako (depo gatu desa) mahe)
∃!x1:e.(((gatu°(x1) ∧ ¬(∃x2:e.((gatu°(x2) ∧ desa°(x2, x1))))) ∧ (x1 = x1)))
∃!x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ¬(∃x2:e.((∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(desa(r3, x2, x1)))))) ∧ (x1 = x1)))
~~~

### 280　最大者中恰有一只在睡觉

~~~text
gatu depo desa ni fako ni biye
补全分组　na na gatu depo desa ni fako ni biye
(biye (fako (depo gatu desa)))
∃!x1:e.(((gatu°(x1) ∧ ¬(∃x2:e.((gatu°(x2) ∧ desa°(x2, x1))))) ∧ biye°(x1)))
∃!x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ¬(∃x2:e.((∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(desa(r3, x2, x1)))))) ∧ ∃r4:e.(biye(r4, x1))))
~~~

### 281　有只最小的猫在睡觉

~~~text
gatu depo na tila degi ni ni biye
补全分组　na gatu depo na tila degi ni ni biye
(biye (depo gatu (degi tila)))
语义输入　(biye (tomi (depo gatu (degi tila))))
∃x1:e.(((gatu°(x1) ∧ ¬(∃x2:e.((gatu°(x2) ∧ degi°(λx3:e.(⟨tila°(x3)⟩), x2, x1))))) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ¬(∃x2:e.((∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(degi(r3, λx3:e.(⟨∃r4:e.(tila(r4, x3))⟩), x2, x1)))))) ∧ ∃r5:e.(biye(r5, x1))))
~~~

### 282　人们称这人为医生

~~~text
bobe na mopa piba
((piba mopa) bobe)
piba°(λx1:e.(⟨mopa°(x1)⟩), bobe°)
∃r1:e.(piba(r1, λx1:e.(⟨∃r2:e.(mopa(r2, x1))⟩), ιv1:e.(∃r3:e.(bobe(r3, v1)))))
~~~

### 283　这人有医生的正式头衔

~~~text
bobe na mopa titu
((titu mopa) bobe)
titu°(λx1:e.(⟨mopa°(x1)⟩), bobe°)
∃r1:e.(titu(r1, λx1:e.(⟨∃r2:e.(mopa(r2, x1))⟩), ιv1:e.(∃r3:e.(bobe(r3, v1)))))
~~~

### 284　这人冒充医生

~~~text
bobe na mopa boga
((boga mopa) bobe)
boga°(λx1:e.(⟨mopa°(x1)⟩), bobe°)
∃r1:e.(boga(r1, λx1:e.(⟨∃r2:e.(mopa(r2, x1))⟩), ιv1:e.(∃r3:e.(bobe(r3, v1)))))
~~~

### 285　这人是疑似凶手

~~~text
bobe na kosanpehi duba
((duba kosanpehi) bobe)
duba°(⟨kosanpehi°(bobe°)⟩)
∃r2:e.(duba(r2, ⟨∃r3:e.(kosanpehi(r3, ιv1:e.(∃r1:e.(bobe(r1, v1)))))⟩))
~~~

### 286　我看见一把不是真枪的仿制枪

~~~text
wi poda na na gike kipo ni bewi gike
(poda wi (bewi (kipo gike) gike))
语义输入　(poda wi (tomi (bewi (kipo gike) gike)))
∃x1:e.(((kipo°(λx2:e.(⟨gike°(x2)⟩), x1) ∧ ¬(gike°(x1))) ∧ poda°(wi°, x1)))
∃x1:e.(((∃r1:e.(kipo(r1, λx2:e.(⟨∃r2:e.(gike(r2, x2))⟩), x1)) ∧ ¬(∃r3:e.(gike(r3, x1)))) ∧ ∃r4:e.(poda(r4, ιv1:e.(∃r5:e.(wi(r5, v1))), x1))))
~~~

### 287　这个故事里有猫睡觉

~~~text
bobe fobi na gatu biye
(fobi bobe (biye gatu))
语义输入　(fobi bobe (biye (tomi gatu)))
fobi°(bobe°, ⟨∃x1:e.((gatu°(x1) ∧ biye°(x1)))⟩)
∃r1:e.(fobi(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), ⟨∃x1:e.((∃r3:e.(gatu(r3, x1)) ∧ ∃r4:e.(biye(r4, x1))))⟩))
~~~

### 288　在这个故事里我是医生

~~~text
wi na mopa na bobe fobi
(((fobi bobe) mopa) wi)
fobi°(bobe°, ⟨mopa°(wi°)⟩)
∃r2:e.(fobi(r2, ιv2:e.(∃r3:e.(bobe(r3, v2))), ⟨∃r4:e.(mopa(r4, ιv1:e.(∃r1:e.(wi(r1, v1)))))⟩))
~~~

## 抽象关系

### 289　有封信与你有关

~~~text
duhe gahi yu
(gahi duhe yu)
语义输入　(gahi (tomi duhe) yu)
∃x1:e.((duhe°(x1) ∧ gahi°(x1, yu°)))
∃x1:e.((∃r1:e.(duhe(r1, x1)) ∧ ∃r2:e.(gahi(r2, x1, ιv1:e.(∃r3:e.(yu(r3, v1)))))))
~~~

### 290　有封信谈到你这个人

~~~text
duhe topo yu
(topo duhe yu)
语义输入　(topo (tomi duhe) yu)
∃x1:e.((duhe°(x1) ∧ topo°(x1, yu°)))
∃x1:e.((∃r1:e.(duhe(r1, x1)) ∧ ∃r2:e.(topo(r2, x1, ιv1:e.(∃r3:e.(yu(r3, v1)))))))
~~~

### 291　有一本关于猫的书

~~~text
buku topo na gatu sila
(topo buku (sila gatu))
语义输入　(topo (tomi buku) (sila gatu))
∃x1:e.((buku°(x1) ∧ topo°(x1, sila°(λx2:e.(⟨gatu°(x2)⟩)))))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(topo(r2, x1, ιv1:e.(∃r3:e.(sila(r3, λx2:e.(⟨∃r4:e.(gatu(r4, x2))⟩), v1)))))))
~~~

### 292　我读一本关于某只猫的书

~~~text
wi soma na buku fike topo na gatu tomi
(soma wi (fike buku topo (tomi gatu)))
语义输入　(soma wi (tomi (fike buku topo (tomi gatu))))
∃x1:e.(((buku°(x1) ∧ ∃x2:e.((gatu°(x2) ∧ topo°(x1, x2)))) ∧ soma°(wi°, x1)))
∃x1:e.(((∃r1:e.(buku(r1, x1)) ∧ ∃x2:e.((∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(topo(r3, x1, x2))))) ∧ ∃r4:e.(soma(r4, ιv1:e.(∃r5:e.(wi(r5, v1))), x1))))
~~~

### 293　我读一本与你有关的书

~~~text
wi soma na buku beke na yu gahi
(soma wi (beke buku (gahi yu)))
语义输入　(soma wi (tomi (beke buku (gahi yu))))
∃x1:e.(((buku°(x1) ∧ gahi°(yu°, x1)) ∧ soma°(wi°, x1)))
∃x1:e.(((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(gahi(r2, ιv1:e.(∃r3:e.(yu(r3, v1))), x1))) ∧ ∃r4:e.(soma(r4, ιv2:e.(∃r5:e.(wi(r5, v2))), x1))))
~~~

### 294　这项对应那项

~~~text
bobe pewe belo
(pewe bobe belo)
pewe°(bobe°, belo°)
∃r1:e.(pewe(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), ιv2:e.(∃r3:e.(belo(r3, v2)))))
~~~

### 295　有把钥匙对应一把锁

~~~text
lokanya pewe loka
(pewe lokanya loka)
语义输入　(pewe (tomi lokanya) (tomi loka))
∃x1:e.((lokanya°(x1) ∧ ∃x2:e.((loka°(x2) ∧ pewe°(x1, x2)))))
∃x1:e.((∃r1:e.(lokanya(r1, x1)) ∧ ∃x2:e.((∃r2:e.(loka(r2, x2)) ∧ ∃r3:e.(pewe(r3, x1, x2))))))
~~~

### 296　有盏灯依赖电池

~~~text
lilu dipe kube
(dipe lilu kube)
语义输入　(dipe (tomi lilu) (tomi kube))
∃x1:e.((lilu°(x1) ∧ ∃x2:e.((kube°(x2) ∧ dipe°(x1, x2)))))
∃x1:e.((∃r1:e.(lilu(r1, x1)) ∧ ∃x2:e.((∃r2:e.(kube(r2, x2)) ∧ ∃r3:e.(dipe(r3, x1, x2))))))
~~~

### 297　天气影响我

~~~text
dimo feta wi
(feta dimo wi)
语义输入　(feta (tomi dimo) wi)
∃x1:e.((dimo°(x1) ∧ feta°(x1, wi°)))
∃x1:e.((∃r1:e.(dimo(r1, x1)) ∧ ∃r2:e.(feta(r2, x1, ιv1:e.(∃r3:e.(wi(r3, v1)))))))
~~~

### 298　我是某个团体的成员

~~~text
wi mebu pihu
(mebu wi pihu)
语义输入　(mebu wi (tomi pihu))
∃x1:e.((pihu°(x1) ∧ mebu°(wi°, x1)))
∃x1:e.((∃r1:e.(pihu(r1, x1)) ∧ ∃r2:e.(mebu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 299　我代表你

~~~text
wi dele yu
(dele wi yu)
dele°(wi°, yu°)
∃r1:e.(dele(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))
~~~

### 300　词形 gatu 表示猫这个概念

~~~text
egatu lebe na gatu sila
(lebe Text("gatu") (sila gatu))
lebe°(Text("gatu"), sila°(λx1:e.(⟨gatu°(x1)⟩)))
∃r1:e.(lebe(r1, Text("gatu"), ιv1:e.(∃r2:e.(sila(r2, λx1:e.(⟨∃r3:e.(gatu(r3, x1))⟩), v1)))))
书面　「gatu」 lebe na gatu sila ni
口语　egatu lebe na gatu sila ni
~~~

### 301　这个属于我

~~~text
bobe na dofi tife ni wi
((tife dofi) bobe wi)
dofi°(wi°, bobe°)
∃r1:e.(dofi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))
~~~

### 302　这个属于猫这一类

~~~text
bobe gatu
(gatu bobe)
gatu°(bobe°)
∃r1:e.(gatu(r1, ιv1:e.(∃r2:e.(bobe(r2, v1)))))
~~~

### 303　猫的集合是动物集合的子集

~~~text
gatu huko ni toho na luwo huko
补全分组　na gatu huko ni toho na luwo huko ni
(toho (huko gatu) (huko luwo))
({x1 | gatu°(x1)} ⊆ {x2 | luwo°(x2)})
({x1 | ∃r1:e.(gatu(r1, x1))} ⊆ {x2 | ∃r2:e.(luwo(r2, x2))})
~~~

### 304　集合 {1, 2} 含有元素 2

~~~text
tame sayo fagi ni na teha tife ni fagi
补全分组　na tame sayo fagi ni na teha tife ni fagi
((tife teha) (sayo tame fagi) fagi)
语义输入　((tife teha) (mewe (sayo tame) (sayo fagi)) fagi)
(2 ∈ (singleton(1) ∪ singleton(2)))
~~~

### 305　这个集合包含那个集合，允许相等

~~~text
bobe na toho tife ni belo
((tife toho) bobe belo)
(belo° ⊆ bobe°)
(ιv1:e.(∃r1:e.(belo(r1, v1))) ⊆ ιv2:e.(∃r2:e.(bobe(r2, v2))))
~~~

### 306　这里面有一本书

~~~text
bobe na kamu tife ni buku
((tife kamu) bobe buku)
语义输入　((tife kamu) bobe (tomi buku))
∃x1:e.((buku°(x1) ∧ kamu°(x1, bobe°)))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(kamu(r2, x1, ιv1:e.(∃r3:e.(bobe(r3, v1)))))))
~~~

### 307　这个整体包含那个部件

~~~text
bobe na suwi tife ni belo
((tife suwi) bobe belo)
suwi°(belo°, bobe°)
∃r1:e.(suwi(r1, ιv1:e.(∃r2:e.(belo(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))
~~~

### 308　这个主要由木材制成

~~~text
bobe na lida mahi
((mahi lida) bobe)
mahi°(λx1:e.(⟨lida°(x1)⟩), bobe°)
∃r1:e.(mahi(r1, λx1:e.(⟨∃r2:e.(lida(r2, x1))⟩), ιv1:e.(∃r3:e.(bobe(r3, v1)))))
~~~

### 309　这个团体恰由我和你组成

~~~text
bobe na mebu tife ni ni huko ni losa na wi sayo yu
补全分组　na na bobe na mebu tife ni ni huko ni losa na wi sayo yu ni
(losa (huko ((tife mebu) bobe)) (sayo wi yu))
语义输入　(losa (huko ((tife mebu) bobe)) (mewe (sayo wi) (sayo yu)))
({x1 | mebu°(x1, bobe°)} = (singleton(wi°) ∪ singleton(yu°)))
({x1 | ∃r1:e.(mebu(r1, x1, ιv1:e.(∃r2:e.(bobe(r2, v1)))))} = (singleton(ιv2:e.(∃r3:e.(wi(r3, v2)))) ∪ singleton(ιv3:e.(∃r4:e.(yu(r4, v3))))))
~~~

### 310　按当前划分，这个装置恰由那盏灯和那块电池组成

~~~text
bobe na suwi tife ni ni huko ni losa na na lilu gaya ni sayo na kube gaya
补全分组　na na bobe na suwi tife ni ni huko ni losa na na lilu gaya ni sayo na kube gaya ni ni
(losa (huko ((tife suwi) bobe)) (sayo (gaya lilu) (gaya kube)))
语义输入　(losa (huko ((tife suwi) bobe)) (mewe (sayo (gaya lilu)) (sayo (gaya kube))))
({x1 | suwi°(x1, bobe°)} = (singleton(ιx2:e.(lilu°(x2))) ∪ singleton(ιx3:e.(kube°(x3)))))
({x1 | ∃r1:e.(suwi(r1, x1, ιv1:e.(∃r2:e.(bobe(r2, v1)))))} = (singleton(ιx2:e.(∃r3:e.(lilu(r3, x2)))) ∪ singleton(ιx3:e.(∃r4:e.(kube(r4, x3))))))
~~~

### 311　我读一本关于你的书

~~~text
wi soma na buku beke na yu na topo tife
(soma wi (beke buku ((tife topo) yu)))
语义输入　(soma wi (tomi (beke buku ((tife topo) yu))))
∃x1:e.(((buku°(x1) ∧ topo°(x1, yu°)) ∧ soma°(wi°, x1)))
∃x1:e.(((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(topo(r2, x1, ιv1:e.(∃r3:e.(yu(r3, v1)))))) ∧ ∃r4:e.(soma(r4, ιv2:e.(∃r5:e.(wi(r5, v2))), x1))))
~~~

### 312　这谈的是我睡觉这件事，不断言其真假

~~~text
bobe topo na na wi biye ni kahe
(topo bobe (kahe (biye wi)))
topo°(bobe°, kahe°(⟨biye°(wi°)⟩))
∃r1:e.(topo(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), ιv2:e.(∃r3:e.(kahe(r3, ⟨∃r4:e.(biye(r4, ιv3:e.(∃r5:e.(wi(r5, v3)))))⟩, v2)))))
~~~
