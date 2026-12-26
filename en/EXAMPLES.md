# Suli · Examples

Strict mode, with logic and math. Conversations add speech and alternate. Numbers match the web interface. See data/examples.jsonl for raw trees and parameters.

## Basics

### 1　Everyone reads at least one book, possibly different books

~~~text
na ye tehu ni soma na buku tomi
(soma (tehu ye) (tomi buku))
∀x1:e.((ye°(x1) → ∃x2:e.((buku°(x2) ∧ soma°(x1, x2)))))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃x2:e.((∃r2:e.(buku(r2, x2)) ∧ ∃r3:e.(soma(r3, x1, x2))))))
~~~

### 2　There is a book everyone reads

~~~text
na buku tomi ni na soma tife ni na ye tehu
((tife soma) (tomi buku) (tehu ye))
∃x1:e.((buku°(x1) ∧ ∀x2:e.((ye°(x2) → soma°(x2, x1)))))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∀x2:e.((∃r2:e.(ye(r2, x2)) → ∃r3:e.(soma(r3, x2, x1))))))
~~~

### 3　One book everyone reads, with explicit binding

~~~text
buku tomi na hoti tete na na ye tehu ni soma hoti
(tomi buku (tete hoti (soma (tehu ye) hoti)))
∃x1:e.((buku°(x1) ∧ ∀x2:e.((ye°(x2) → soma°(x2, x1)))))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∀x2:e.((∃r2:e.(ye(r2, x2)) → ∃r3:e.(soma(r3, x2, x1))))))
~~~

### 4　I see you

~~~text
wi poda yu
(poda wi yu)
poda°(wi°, yu°)
∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))
~~~

### 5　I give you this

~~~text
wi dati bobe yu
(dati wi bobe yu)
dati°(wi°, bobe°, yu°)
∃r1:e.(dati(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))), ιv3:e.(∃r4:e.(yu(r4, v3)))))
~~~

### 6　Luma is a teacher

~~~text
oLuma pifi
(pifi (famo Text("Luma")))
pifi°(famo°(Text("Luma")))
∃r1:e.(pifi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1)))))
Written · na 「Luma」 famo ni pifi
Spoken · oLuma pifi
~~~

### 7　A cat is asleep

~~~text
gatu tomi biye
(tomi gatu biye)
∃x1:e.((gatu°(x1) ∧ biye°(x1)))
∃x1:e.((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(biye(r2, x1))))
~~~

### 8　Every happy child is laughing

~~~text
na bala fupe huho ni tehu lafi
(tehu (fupe bala huho) lafi)
∀x1:e.(((bala°(x1) ∧ huho°(x1)) → lafi°(x1)))
∀x1:e.(((∃r1:e.(bala(r1, x1)) ∧ ∃r2:e.(huho(r2, x1))) → ∃r3:e.(lafi(r3, x1))))
~~~

### 9　I see at least one cat

~~~text
gatu tomi na wi poda
(tomi gatu (poda wi))
∃x1:e.((gatu°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 10　I read the unique book

~~~text
wi soma na buku gaya
(soma wi (gaya buku))
soma°(wi°, ιx1:e.(buku°(x1)))
∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιx1:e.(∃r3:e.(buku(r3, x1)))))
~~~

### 11　Everyone loves themselves

~~~text
ye tehu na hoti tete na hoti puti hoti
(tehu ye (tete hoti (puti hoti hoti)))
∀x1:e.((ye°(x1) → puti°(x1, x1)))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃r2:e.(puti(r2, x1, x1))))
~~~

### 12　Every child likes someone who loves them

~~~text
bala tehu na hoti tete na ye tomi na hofu tete na na hoti balu hofu ni sala na hofu puti hoti
(tehu bala (tete hoti (tomi ye (tete hofu (sala (balu hoti hofu) (puti hofu hoti))))))
∀x1:e.((bala°(x1) → ∃x2:e.((ye°(x2) ∧ (balu°(x1, x2) ∧ puti°(x2, x1))))))
∀x1:e.((∃r1:e.(bala(r1, x1)) → ∃x2:e.((∃r2:e.(ye(r2, x2)) ∧ (∃r3:e.(balu(r3, x1, x2)) ∧ ∃r4:e.(puti(r4, x2, x1)))))))
~~~

### 13　I have seen you before

~~~text
wi poda yu ni febi
Restored groups · na wi poda yu ni febi
(febi (poda wi yu))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](poda°(wi°, yu°))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2))))))))
~~~

### 14　I have never seen you

~~~text
wi poda yu ni febi ni goko
Restored groups · na na wi poda yu ni febi ni goko
(goko (febi (poda wi yu)))
¬(∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](poda°(wi°, yu°)))))
¬(∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))))))
~~~

### 15　There was a time when I did not see you

~~~text
wi poda yu ni goko ni febi
Restored groups · na na wi poda yu ni goko ni febi
(febi (goko (poda wi yu)))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](¬(poda°(wi°, yu°)))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](¬(∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))))))
~~~

### 16　Luma was asleep at a given time yesterday

~~~text
fiwa pele na na 「Luma」 famo ni biye
(pele fiwa (biye (famo Text("Luma"))))
@[fiwa°](biye°(famo°(Text("Luma"))))
@[ιv1:e.(∃r1:e.(fiwa(r1, v1)))](∃r2:e.(biye(r2, ιv2:e.(∃r3:e.(famo(r3, Text("Luma"), v2))))))
Written · fiwa pele na na 「Luma」 famo ni biye ni
Spoken · fiwa pele na oLuma biye ni
~~~

### 17　I believe you are asleep

~~~text
wi luda na yu biye
(luda wi (biye yu))
luda°(wi°, ⟨biye°(yu°)⟩)
∃r1:e.(luda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(yu(r4, v2)))))⟩))
~~~

### 18　If it rains, I am in the unique house

~~~text
mifu tufa na wi kamu na buwo gaya
(tufa mifu (kamu wi (gaya buwo)))
(mifu°() → kamu°(wi°, ιx1:e.(buwo°(x1))))
(∃r1:e.(mifu(r1)) → ∃r2:e.(kamu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), ιx1:e.(∃r4:e.(buwo(r4, x1))))))
~~~

### 19　No student is crying

~~~text
fuge sole haya
(sole fuge haya)
¬(∃x1:e.((fuge°(x1) ∧ haya°(x1))))
¬(∃x1:e.((∃r1:e.(fuge(r1, x1)) ∧ ∃r2:e.(haya(r2, x1)))))
~~~

### 20　Exactly one teacher is working

~~~text
pifi fako mamo
(fako pifi mamo)
∃!x1:e.((pifi°(x1) ∧ mamo°(x1)))
∃!x1:e.((∃r1:e.(pifi(r1, x1)) ∧ ∃r2:e.(mamo(r2, x1))))
~~~

### 21　I go to the unique school at a given time tomorrow

~~~text
lifa pele na wi meka na fetu gaya
(pele lifa (meka wi (gaya fetu)))
@[lifa°](meka°(wi°, ιx1:e.(fetu°(x1))))
@[ιv1:e.(∃r1:e.(lifa(r1, v1)))](∃r2:e.(meka(r2, ιv2:e.(∃r3:e.(wi(r3, v2))), ιx1:e.(∃r4:e.(fetu(r4, x1))))))
~~~

### 22　I study Suli, written without spaces

~~~text
wikupioSuli
(kupi wi (famo Text("Suli")))
kupi°(wi°, famo°(Text("Suli")))
∃r1:e.(kupi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Suli"), v2)))))
Written · wi kupi na 「Suli」 famo ni
Spoken · wi kupi oSuli
~~~

### 23　I ask whether you need me

~~~text
wi mema na yu puha wi
(mema wi (puha yu wi))
mema°(wi°, ⟨puha°(yu°, wi°)⟩)
∃r1:e.(mema(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨∃r3:e.(puha(r3, ιv2:e.(∃r4:e.(yu(r4, v2))), ιv3:e.(∃r5:e.(wi(r5, v3)))))⟩))
~~~

### 24　I ask you to help me

~~~text
wi tawo na yu hife wi
(tawo wi (hife yu wi))
tawo°(wi°, ⟨hife°(yu°, wi°)⟩)
∃r1:e.(tawo(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨∃r3:e.(hife(r3, ιv2:e.(∃r4:e.(yu(r4, v2))), ιv3:e.(∃r5:e.(wi(r5, v3)))))⟩))
~~~

### 25　I thank you

~~~text
wi dawi yu
(dawi wi yu)
dawi°(wi°, yu°)
∃r1:e.(dawi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))
~~~

### 26　This is an apple. Even apple has a relation instance

~~~text
bobe mela
(mela bobe)
mela°(bobe°)
∃r1:e.(mela(r1, ιv1:e.(∃r2:e.(bobe(r2, v1)))))
~~~

### 27　There is a red apple, quantifying over objects

~~~text
mela tomi pame
(tomi mela pame)
∃x1:e.((mela°(x1) ∧ pame°(x1)))
∃x1:e.((∃r1:e.(mela(r1, x1)) ∧ ∃r2:e.(pame(r2, x1))))
~~~

### 28　This was an apple yesterday

~~~text
na bobe mela ni fohi pabi
(fohi (mela bobe) pabi)
∃r1:e.((mela(r1, bobe°) ∧ pabi°(r1)))
∃r1:e.((mela(r1, ιv1:e.(∃r2:e.(bobe(r2, v1)))) ∧ ∃r3:e.(pabi(r3, r1))))
~~~

### 29　I cut this with that, here

~~~text
wi koti bobe ni meba fubu belo ni meba fudo kowa
Restored groups · na na wi koti bobe ni meba fubu belo ni meba fudo kowa
(meba (meba (koti wi bobe) fubu belo) fudo kowa)
∃r1:e.(((koti(r1, wi°, bobe°) ∧ fubu°(r1, belo°)) ∧ fudo°(r1, kowa°)))
∃r1:e.(((koti(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ∃r4:e.(fubu(r4, r1, ιv3:e.(∃r5:e.(belo(r5, v3)))))) ∧ ∃r6:e.(fudo(r6, r1, ιv4:e.(∃r7:e.(kowa(r7, v4)))))))
~~~

### 30　I cut an apple with a knife here

~~~text
na na na wi koti na mela tomi ni ni meba fubu na hele tomi ni ni meba fudo kowa
(meba (meba (koti wi (tomi mela)) fubu (tomi hele)) fudo kowa)
∃x1:e.((hele°(x1) ∧ ∃x2:e.((mela°(x2) ∧ ∃r3:e.(((koti(r3, wi°, x2) ∧ fubu°(r3, x1)) ∧ fudo°(r3, kowa°)))))))
∃x1:e.((∃r1:e.(hele(r1, x1)) ∧ ∃x2:e.((∃r2:e.(mela(r2, x2)) ∧ ∃r3:e.(((koti(r3, ιv1:e.(∃r4:e.(wi(r4, v1))), x2) ∧ ∃r5:e.(fubu(r5, r3, x1))) ∧ ∃r6:e.(fudo(r6, r3, ιv2:e.(∃r7:e.(kowa(r7, v2)))))))))))
~~~

### 31　I did not cut this yesterday

~~~text
na na wi koti bobe ni fohi pabi ni goko
(goko (fohi (koti wi bobe) pabi))
¬(∃r1:e.((koti(r1, wi°, bobe°) ∧ pabi°(r1))))
¬(∃r1:e.((koti(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ∃r4:e.(pabi(r4, r1)))))
~~~

### 32　I cut this on an occasion other than yesterday

~~~text
na wi koti bobe ni fohi na pabi sise
(fohi (koti wi bobe) (sise pabi))
∃r1:e.((koti(r1, wi°, bobe°) ∧ ¬(pabi°(r1))))
∃r1:e.((koti(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ¬(∃r4:e.(pabi(r4, r1)))))
~~~

### 33　I cut this exactly once yesterday

~~~text
na na wi koti bobe ni gami ni fako pabi
(fako (gami (koti wi bobe)) pabi)
∃!x1:e.((koti(x1, wi°, bobe°) ∧ pabi°(x1)))
∃!x1:e.((koti(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ ∃r3:e.(pabi(r3, x1))))
~~~

### 34　I may eat this

~~~text
wi lufu bobe ni migi
Restored groups · na wi lufu bobe ni migi
(migi (lufu wi bobe))
◇(lufu°(wi°, bobe°))
◇[Generic](∃r1:e.(lufu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))))))
~~~

### 35　I may not have eaten this

~~~text
wi lufu bobe ni goko ni migi
Restored groups · na na wi lufu bobe ni goko ni migi
(migi (goko (lufu wi bobe)))
◇(¬(lufu°(wi°, bobe°)))
◇[Generic](¬(∃r1:e.(lufu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))))
~~~

### 36　It is impossible for me to eat this

~~~text
wi lufu bobe ni migi ni goko
Restored groups · na na wi lufu bobe ni migi ni goko
(goko (migi (lufu wi bobe)))
¬(◇(lufu°(wi°, bobe°)))
¬(◇[Generic](∃r1:e.(lufu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))))
~~~

### 37　I necessarily eat this

~~~text
na wi lufu bobe ni lohu
(lohu (lufu wi bobe))
□(lufu°(wi°, bobe°))
¬(◇[Generic](¬(∃r1:e.(lufu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))))))))
~~~

### 38　I believe you may be asleep

~~~text
wi luda na na yu biye ni migi
(luda wi (migi (biye yu)))
luda°(wi°, ⟨◇(biye°(yu°))⟩)
∃r1:e.(luda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨◇[Generic](∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(yu(r4, v2))))))⟩))
~~~

### 39　Everyone reads a book here

~~~text
na na ye tehu ni soma na buku tomi ni ni meba fudo kowa
(meba (soma (tehu ye) (tomi buku)) fudo kowa)
∀x1:e.((ye°(x1) → ∃x2:e.((buku°(x2) ∧ ∃r3:e.((soma(r3, x1, x2) ∧ fudo°(r3, kowa°)))))))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃x2:e.((∃r2:e.(buku(r2, x2)) ∧ ∃r3:e.((soma(r3, x1, x2) ∧ ∃r4:e.(fudo(r4, r3, ιv1:e.(∃r5:e.(kowa(r5, v1)))))))))))
~~~

### 40　Cutting at a specified time, with time as a relation

~~~text
wi koti bobe ni meba feye fiwa
Restored groups · na wi koti bobe ni meba feye fiwa
(meba (koti wi bobe) feye fiwa)
∃r1:e.((koti(r1, wi°, bobe°) ∧ feye°(r1, fiwa°)))
∃r1:e.((koti(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ∃r4:e.(feye(r4, r1, ιv3:e.(∃r5:e.(fiwa(r5, v3)))))))
~~~

### 41　An act of cutting causes an episode of crying

~~~text
na na na wi koti bobe ni gami ni tomi ni sago na na na yu haya ni gami ni tomi
(sago (tomi (gami (koti wi bobe))) (tomi (gami (haya yu))))
∃x1:e.((koti(x1, wi°, bobe°) ∧ ∃x2:e.((haya(x2, yu°) ∧ sago°(x1, x2)))))
∃x1:e.((koti(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ ∃x2:e.((haya(x2, ιv3:e.(∃r3:e.(yu(r3, v3)))) ∧ ∃r4:e.(sago(r4, x1, x2))))))
~~~

### 159　A cat eats a fish

~~~text
gatu lufu fisa
(lufu gatu fisa)
Semantic input · (lufu (tomi gatu) (tomi fisa))
∃x1:e.((gatu°(x1) ∧ ∃x2:e.((fisa°(x2) ∧ lufu°(x1, x2)))))
∃x1:e.((∃r1:e.(gatu(r1, x1)) ∧ ∃x2:e.((∃r2:e.(fisa(r2, x2)) ∧ ∃r3:e.(lufu(r3, x1, x2))))))
~~~

### 170　I intend to buy a vehicle

~~~text
wi pedo na wi bowo tukendoye
(pedo wi (bowo wi tukendoye))
Semantic input · (pedo wi (bowo wi (tomi tukendoye)))
pedo°(wi°, ⟨∃x1:e.((tukendoye°(x1) ∧ bowo°(wi°, x1)))⟩)
∃r1:e.(pedo(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨∃x1:e.((∃r3:e.(tukendoye(r3, x1)) ∧ ∃r4:e.(bowo(r4, ιv2:e.(∃r5:e.(wi(r5, v2))), x1))))⟩))
~~~

### 171　I am building a computer

~~~text
wi hada mapunwe ni dofu
Restored groups · na wi hada mapunwe ni dofu
(dofu (hada wi mapunwe))
Semantic input · (dofu (hada wi (tomi mapunwe)))
PROG(∃x1:e.((mapunwe°(x1) ∧ hada°(wi°, x1))))
PROG(∃x1:e.((∃r1:e.(mapunwe(r1, x1)) ∧ ∃r2:e.(hada(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1)))))
~~~

## Anaphora

### 42　Every farmer feeds every donkey they own

~~~text
na fama fike dofi na dagi liyu hofu ni ni tehu na hofu na fibo tife
(tehu (fike fama dofi (liyu dagi hofu)) ((tife fibo) hofu))
∀x1:e.(∀x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) → fibo°(x1, x2))))
∀x1:e.(∀x2:e.(((∃r1:e.(fama(r1, x1)) ∧ (∃r2:e.(dagi(r2, x2)) ∧ ∃r3:e.(dofi(r3, x1, x2)))) → ∃r4:e.(fibo(r4, x1, x2)))))
~~~

### 43　Each donkey owner who farms feeds at least one of their donkeys

~~~text
na fama fike dofi na dagi liyu hofu ni ni mufo na hofu na fibo tife
(mufo (fike fama dofi (liyu dagi hofu)) ((tife fibo) hofu))
∀x1:e.((∃x2:e.((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2)))) → ∃x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) ∧ fibo°(x1, x2)))))
∀x1:e.((∃x2:e.((∃r1:e.(fama(r1, x1)) ∧ (∃r2:e.(dagi(r2, x2)) ∧ ∃r3:e.(dofi(r3, x1, x2))))) → ∃x2:e.(((∃r1:e.(fama(r1, x1)) ∧ (∃r2:e.(dagi(r2, x2)) ∧ ∃r3:e.(dofi(r3, x1, x2)))) ∧ ∃r4:e.(fibo(r4, x1, x2))))))
~~~

### 44　If a farmer owns a donkey, the farmer feeds it

~~~text
na na fama liyu hoti ni dofi na dagi liyu hofu ni ni tufa na hoti fibo hofu
(tufa (dofi (liyu fama hoti) (liyu dagi hofu)) (fibo hoti hofu))
∀x1:e.(∀x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) → fibo°(x1, x2))))
∀x1:e.(∀x2:e.(((∃r1:e.(fama(r1, x1)) ∧ (∃r2:e.(dagi(r2, x2)) ∧ ∃r3:e.(dofi(r3, x1, x2)))) → ∃r4:e.(fibo(r4, x1, x2)))))
~~~

### 45　Introduce a cat and say it is asleep

~~~text
na wi poda na gatu liyu hoti ni ni sala na hoti biye
(sala (poda wi (liyu gatu hoti)) (biye hoti))
∃x1:e.(((gatu°(x1) ∧ poda°(wi°, x1)) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ∃r4:e.(biye(r4, x1))))
Γ = {"hoti":"x1"}
~~~

### 46　An antecedent remains accessible inside negation

~~~text
na wi poda na gatu liyu hoti ni ni sala na na hoti biye ni goko
(sala (poda wi (liyu gatu hoti)) (goko (biye hoti)))
∃x1:e.(((gatu°(x1) ∧ poda°(wi°, x1)) ∧ ¬(biye°(x1))))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ¬(∃r4:e.(biye(r4, x1)))))
Γ = {"hoti":"x1"}
~~~

### 47　Extract an instance of cutting and refer to its location

~~~text
na na na wi koti bobe ni gami ni liyu hoti pabi ni sala na hoti fudo kowa
(sala (liyu (gami (koti wi bobe)) hoti pabi) (fudo hoti kowa))
∃x1:e.(((koti(x1, wi°, bobe°) ∧ pabi°(x1)) ∧ fudo°(x1, kowa°)))
∃x1:e.(((koti(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ ∃r3:e.(pabi(r3, x1))) ∧ ∃r4:e.(fudo(r4, x1, ιv3:e.(∃r5:e.(kowa(r5, v3)))))))
Γ = {"hoti":"x1"}
~~~

## Logic

### 48　Some students are not asleep

~~~text
fuge tomi na biye sise
(tomi fuge (sise biye))
∃x1:e.((fuge°(x1) ∧ ¬(biye°(x1))))
∃x1:e.((∃r1:e.(fuge(r1, x1)) ∧ ¬(∃r2:e.(biye(r2, x1)))))
~~~

### 49　Not all students are asleep

~~~text
na fuge tehu biye ni goko
(goko (tehu fuge biye))
¬(∀x1:e.((fuge°(x1) → biye°(x1))))
¬(∀x1:e.((∃r1:e.(fuge(r1, x1)) → ∃r2:e.(biye(r2, x1)))))
~~~

### 50　At least three students each read a book

~~~text
fuge fida kayo na hoti tete na hoti soma na buku tomi
(fida fuge kayo (tete hoti (soma hoti (tomi buku))))
(card({x1 | (fuge°(x1) ∧ ∃x2:e.((buku°(x2) ∧ soma°(x1, x2))))}) ≥ 3)
(card({x1 | (∃r1:e.(fuge(r1, x1)) ∧ ∃x2:e.((∃r2:e.(buku(r2, x2)) ∧ ∃r3:e.(soma(r3, x1, x2)))))}) ≥ 3)
~~~

### 51　At most two children are crying

~~~text
bala sowa fagi haya
(sowa bala fagi haya)
(card({x1 | (bala°(x1) ∧ haya°(x1))}) ≤ 2)
(card({x1 | (∃r1:e.(bala(r1, x1)) ∧ ∃r2:e.(haya(r2, x1)))}) ≤ 2)
~~~

### 52　Strictly more than half the people like themselves

~~~text
ye fuyu na balu lule
(fuyu ye (lule balu))
(card({x1 | (ye°(x1) ∧ balu°(x1, x1))}) > card({x2 | (ye°(x2) ∧ ¬(balu°(x2, x2)))}))
(card({x1 | (∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(balu(r2, x1, x1)))}) > card({x2 | (∃r3:e.(ye(r3, x2)) ∧ ¬(∃r4:e.(balu(r4, x2, x2))))}))
~~~

### 53　Every person who is not a teacher is a person

~~~text
na ye bewi pifi ni tehu ye
(tehu (bewi ye pifi) ye)
∀x1:e.(((ye°(x1) ∧ ¬(pifi°(x1))) → ye°(x1)))
∀x1:e.(((∃r1:e.(ye(r1, x1)) ∧ ¬(∃r2:e.(pifi(r2, x1)))) → ∃r3:e.(ye(r3, x1))))
~~~

### 54　Someone knows someone who loves you

~~~text
ye tomi na yu na na guhe mudu puti ni tife
(tomi ye ((tife (mudu guhe puti)) yu))
∃x1:e.((ye°(x1) ∧ ∃x2:e.((guhe°(x1, x2) ∧ puti°(x2, yu°)))))
∃x1:e.((∃r1:e.(ye(r1, x1)) ∧ ∃x2:e.((∃r2:e.(guhe(r2, x1, x2)) ∧ ∃r3:e.(puti(r3, x2, ιv1:e.(∃r4:e.(yu(r4, v1)))))))))
~~~

### 55　Exactly one of Luma and Toma is asleep

~~~text
na na 「Luma」 famo ni biye ni liwa na na 「Toma」 famo ni biye
(liwa (biye (famo Text("Luma"))) (biye (famo Text("Toma"))))
(biye°(famo°(Text("Luma"))) ⊕ biye°(famo°(Text("Toma"))))
(∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))))) ⊕ ∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(famo(r4, Text("Toma"), v2))))))
Written · na na 「Luma」 famo ni biye ni liwa na na 「Toma」 famo ni biye ni
Spoken · na oLuma biye ni liwa na oToma biye ni
~~~

### 56　I go here unless it rains

~~~text
na wi meka kowa ni sude mifu
(sude (meka wi kowa) mifu)
(¬(mifu°()) → meka°(wi°, kowa°))
(¬(∃r1:e.(mifu(r1))) → ∃r2:e.(meka(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), ιv2:e.(∃r4:e.(kowa(r4, v2))))))
~~~

### 57　If it were raining I would be here

~~~text
mifu muli na wi fudo kowa
(muli mifu (fudo wi kowa))
(mifu°() □→ fudo°(wi°, kowa°))
(∃r1:e.(mifu(r1)) □→ ∃r2:e.(fudo(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), ιv2:e.(∃r4:e.(kowa(r4, v2))))))
~~~

### 58　Everyone has a book they might read

~~~text
ye tehu na hoti tete na buku tomi na hofu tete na na hoti soma hofu ni migi
(tehu ye (tete hoti (tomi buku (tete hofu (migi (soma hoti hofu))))))
∀x1:e.((ye°(x1) → ∃x2:e.((buku°(x2) ∧ ◇(soma°(x1, x2))))))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃x2:e.((∃r2:e.(buku(r2, x2)) ∧ ◇[Generic](∃r3:e.(soma(r3, x1, x2)))))))
~~~

### 59　There might be a book everyone reads

~~~text
na na buku tomi ni na soma tife ni na ye tehu ni ni migi
(migi ((tife soma) (tomi buku) (tehu ye)))
◇(∃x1:e.((buku°(x1) ∧ ∀x2:e.((ye°(x2) → soma°(x2, x1))))))
◇[Generic](∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∀x2:e.((∃r2:e.(ye(r2, x2)) → ∃r3:e.(soma(r3, x2, x1)))))))
~~~

## Tense, aspect and modality

### 60　I was reading this at the time

~~~text
na na wi soma bobe ni dofu ni febi
(febi (dofu (soma wi bobe)))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](PROG(soma°(wi°, bobe°)))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](PROG(∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))))))
~~~

### 61　By then I will have read this

~~~text
na na wi soma bobe ni fawi ni gegu
(gegu (fawi (soma wi bobe)))
∃t1:e.(((IsTime(t1) ∧ Before(S, t1)) ∧ @[t1](PERF(soma°(wi°, bobe°)))))
∃t1:e.(((IsTime(t1) ∧ Before(S, t1)) ∧ @[t1](PERF(∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))))))
~~~

### 62　I had read this by a given time yesterday

~~~text
fiwa pele na na wi soma bobe ni fawi
(pele fiwa (fawi (soma wi bobe)))
@[fiwa°](PERF(soma°(wi°, bobe°)))
@[ιv1:e.(∃r1:e.(fiwa(r1, v1)))](PERF(∃r2:e.(soma(r2, ιv2:e.(∃r3:e.(wi(r3, v2))), ιv3:e.(∃r4:e.(bobe(r4, v3)))))))
~~~

### 63　Past habit · I used to swim

~~~text
na na wi taha ni lopo ni febi
(febi (lopo (taha wi)))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](HAB(taha°(wi°)))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](HAB(∃r1:e.(taha(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))))
~~~

### 64　I am about to leave for there

~~~text
na wi meka suho ni lise
(lise (meka wi suho))
PROSP(meka°(wi°, suho°))
PROSP(∃r1:e.(meka(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(suho(r3, v2))))))
~~~

### 65　I stopped reading, possibly before the end

~~~text
na wi soma bobe ni gaka
(gaka (soma wi bobe))
STOP(soma°(wi°, bobe°))
STOP(∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))))))
~~~

### 66　I finished reading this

~~~text
na wi soma bobe ni fomu
(fomu (soma wi bobe))
FINISH(soma°(wi°, bobe°))
FINISH(∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))))))
~~~

### 67　I waited for you until you got here

~~~text
na wi tosu yu ni sibo na yu fudo kowa
(sibo (tosu wi yu) (fudo yu kowa))
∃x1:e.(((IsTime(x1) ∧ ¬(Before(x1, S))) ∧ (@[x1](fudo°(yu°, kowa°)) ∧ ∀t1:e.(((IsTime(t1) ∧ (¬(Before(t1, S)) ∧ Before(t1, x1))) → @[t1](tosu°(wi°, yu°)))))))
∃x1:e.(((IsTime(x1) ∧ ¬(Before(x1, S))) ∧ (@[x1](∃r1:e.(fudo(r1, ιv1:e.(∃r2:e.(yu(r2, v1))), ιv2:e.(∃r3:e.(kowa(r3, v2)))))) ∧ ∀t1:e.(((IsTime(t1) ∧ (¬(Before(t1, S)) ∧ Before(t1, x1))) → @[t1](∃r4:e.(tosu(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(yu(r6, v4)))))))))))
~~~

### 68　I am obliged to help you

~~~text
na wi hife yu ni lutu
(lutu (hife wi yu))
□ᴰ(hife°(wi°, yu°))
¬(◇[Norms](¬(∃r1:e.(hife(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2))))))))
~~~

### 69　I am under no obligation to leave here

~~~text
na na wi haye kowa ni lutu ni goko
(goko (lutu (haye wi kowa)))
¬(□ᴰ(haye°(wi°, kowa°)))
¬(¬(◇[Norms](¬(∃r1:e.(haye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(kowa(r3, v2)))))))))
~~~

### 70　I am forbidden to leave here

~~~text
na wi haye kowa ni mito
(mito (haye wi kowa))
□ᴰ(¬(haye°(wi°, kowa°)))
¬(◇[Norms](¬(¬(∃r1:e.(haye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(kowa(r3, v2)))))))))
~~~

### 71　I hear that you may be working

~~~text
na na na yu mamo ni dofu ni tafi ni luma
(luma (tafi (dofu (mamo yu))))
REPORT(◇ᴱ(PROG(mamo°(yu°))))
REPORT(◇[Knowledge](PROG(∃r1:e.(mamo(r1, ιv1:e.(∃r2:e.(yu(r2, v1))))))))
~~~

### 72　I can swim

~~~text
wi libi na wi taha
(libi wi (taha wi))
libi°(wi°, ⟨taha°(wi°)⟩)
∃r1:e.(libi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨∃r3:e.(taha(r3, ιv2:e.(∃r4:e.(wi(r4, v2)))))⟩))
~~~

### 73　I plan to work at that time tomorrow

~~~text
wi pedo na lifa pele na wi mamo
(pedo wi (pele lifa (mamo wi)))
pedo°(wi°, ⟨@[lifa°](mamo°(wi°))⟩)
∃r1:e.(pedo(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ⟨@[ιv2:e.(∃r3:e.(lifa(r3, v2)))](∃r4:e.(mamo(r4, ιv3:e.(∃r5:e.(wi(r5, v3))))))⟩))
~~~

## Events

### 74　This work lasted three hours

~~~text
na wi mamo ni meba seda na kayo dili
(meba (mamo wi) seda (dili kayo))
∃r1:e.((mamo(r1, wi°) ∧ seda°(r1, hours(3))))
∃r1:e.((mamo(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ ∃r3:e.(seda(r3, r1, hours(3)))))
~~~

### 75　I swim twice a week, as a frequency

~~~text
na wi taha ni meba fayo na fagi suha na tame kade
(meba (taha wi) fayo (suha fagi (kade tame)))
∃r1:e.((taha(r1, wi°) ∧ fayo°(r1, freq(2, weeks(1)))))
∃r1:e.((taha(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ ∃r3:e.(fayo(r3, r1, freq(2, weeks(1))))))
~~~

### 76　I cut this exactly three times yesterday

~~~text
na na wi koti bobe ni gami ni leye kayo pabi
(leye (gami (koti wi bobe)) kayo pabi)
(card({x1 | (koti(x1, wi°, bobe°) ∧ pabi°(x1))}) = 3)
(card({x1 | (koti(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ ∃r3:e.(pabi(r3, x1)))}) = 3)
~~~

### 77　I saw you here at least twice

~~~text
na na wi poda yu ni gami ni fida fagi na kowa na fudo tife
(fida (gami (poda wi yu)) fagi ((tife fudo) kowa))
(card({x1 | (poda(x1, wi°, yu°) ∧ fudo°(x1, kowa°))}) ≥ 2)
(card({x1 | (poda(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(yu(r2, v2)))) ∧ ∃r3:e.(fudo(r3, x1, ιv3:e.(∃r4:e.(kowa(r4, v3))))))}) ≥ 2)
~~~

### 78　I walked from here via Nina to there

~~~text
na na na wi fiti ni meba soyu kowa ni meba fika na 「Nina」 famo ni ni meba lomo suho
(meba (meba (meba (fiti wi) soyu kowa) fika (famo Text("Nina"))) lomo suho)
∃r1:e.((((fiti(r1, wi°) ∧ soyu°(r1, kowa°)) ∧ fika°(r1, famo°(Text("Nina")))) ∧ lomo°(r1, suho°)))
∃r1:e.((((fiti(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ ∃r3:e.(soyu(r3, r1, ιv2:e.(∃r4:e.(kowa(r4, v2)))))) ∧ ∃r5:e.(fika(r5, r1, ιv3:e.(∃r6:e.(famo(r6, Text("Nina"), v3)))))) ∧ ∃r7:e.(lomo(r7, r1, ιv4:e.(∃r8:e.(suho(r8, v4)))))))
Written · na na na wi fiti ni meba soyu kowa ni meba fika na 「Nina」 famo ni ni meba lomo suho
Spoken · na na na wi fiti ni meba soyu kowa ni meba fika oNina ni meba lomo suho
~~~

### 79　I deliberately give you this for Luma’s benefit

~~~text
na na wi dati bobe yu ni fohi mumo ni meba fehu na 「Luma」 famo ni
(meba (fohi (dati wi bobe yu) mumo) fehu (famo Text("Luma")))
∃r1:e.(((dati(r1, wi°, bobe°, yu°) ∧ mumo°(r1)) ∧ fehu°(r1, famo°(Text("Luma")))))
∃r1:e.(((dati(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))), ιv3:e.(∃r4:e.(yu(r4, v3)))) ∧ ∃r5:e.(mumo(r5, r1))) ∧ ∃r6:e.(fehu(r6, r1, ιv4:e.(∃r7:e.(famo(r7, Text("Luma"), v4)))))))
Written · na na wi dati bobe yu ni fohi mumo ni meba fehu na 「Luma」 famo ni
Spoken · na na wi dati bobe yu ni fohi mumo ni meba fehu oLuma
~~~

### 80　I make that with this, using material from the unique tree

~~~text
na na wi hada belo ni meba fubu bobe ni meba misu na tumu gaya
(meba (meba (hada wi belo) fubu bobe) misu (gaya tumu))
∃r1:e.(((hada(r1, wi°, belo°) ∧ fubu°(r1, bobe°)) ∧ misu°(r1, ιx1:e.(tumu°(x1)))))
∃r1:e.(((hada(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(belo(r3, v2)))) ∧ ∃r4:e.(fubu(r4, r1, ιv3:e.(∃r5:e.(bobe(r5, v3)))))) ∧ ∃r6:e.(misu(r6, r1, ιx1:e.(∃r7:e.(tumu(r7, x1)))))))
~~~

### 81　One episode of work overlaps a rain shower

~~~text
na na na wi mamo ni gami ni tomi ni bami na na mifu gami ni tomi
(bami (tomi (gami (mamo wi))) (tomi (gami mifu)))
∃x1:e.((mamo(x1, wi°) ∧ ∃x2:e.((mifu(x2) ∧ bami°(x1, x2)))))
∃x1:e.((mamo(x1, ιv1:e.(∃r1:e.(wi(r1, v1)))) ∧ ∃x2:e.((mifu(x2) ∧ ∃r2:e.(bami(r2, x1, x2))))))
~~~

## Numerals

### 82　305 = 300 + 5

~~~text
na kayo lali na lata lali musa ni ni losa na na kayo guge gobi ni sado musa
(losa (lali kayo (lali lata musa)) (sado (guge kayo gobi) musa))
(305 = ((3 × 100) + 5))
~~~

### 83　3.05 = 305 divided by 100

~~~text
na kayo bepa na lata lali musa ni ni losa na na kayo lali na lata lali musa ni ni sidi gobi
(losa (bepa kayo (lali lata musa)) (sidi (lali kayo (lali lata musa)) gobi))
(3.05 = (305 / 100))
~~~

### 84　Negative three is less than zero

~~~text
na kayo fiyu ni dasi lata
(dasi (fiyu kayo) lata)
(−(3) < 0)
~~~

### 85　One quarter equals 25%

~~~text
na tame sidi sahu ni losa na na fagi lali musa ni todo
(losa (sidi tame sahu) (todo (lali fagi musa)))
((1 / 4) = pct(25))
~~~

### 86　Add first · (2 + 3) × 4 = 20

~~~text
na na fagi sado kayo ni guge sahu ni losa na fagi lali lata
(losa (guge (sado fagi kayo) sahu) (lali fagi lata))
(((2 + 3) × 4) = 20)
~~~

### 87　Multiply first · 2 + (3 × 4) = 14

~~~text
na fagi sado na kayo guge sahu ni ni losa na tame lali sahu
(losa (sado fagi (guge kayo sahu)) (lali tame sahu))
((2 + (3 × 4)) = 14)
~~~

### 88　Two cubed is eight

~~~text
na fagi fofo kayo ni losa lugo
(losa (fofo fagi kayo) lugo)
((2 ^ 3) = 8)
~~~

### 89　One hour equals sixty minutes

~~~text
na tame dili ni losa na na buwe lali lata ni fise
(losa (dili tame) (fise (lali buwe lata)))
(hours(1) = minutes(60))
~~~

### 90　The absolute value of negative two is two

~~~text
na na fagi fiyu ni sopu ni losa fagi
(losa (sopu (fiyu fagi)) fagi)
(abs(−(2)) = 2)
~~~

## Math

### 91　Every real number has a nonnegative square

~~~text
na sefo bohu ni tehu na hoti tete na na hoti fofo fagi ni piyo lata
(tehu (bohu sefo) (tete hoti (piyo (fofo hoti fagi) lata)))
∀x1:e.(((x1 ∈ ℝ) → ((x1 ^ 2) ≥ 0)))
~~~

### 92　Every natural number has a greater natural number

~~~text
na depi bohu ni tehu na hoti tete na na depi bohu ni tomi na hofu tete na hofu paso hoti
(tehu (bohu depi) (tete hoti (tomi (bohu depi) (tete hofu (paso hofu hoti)))))
∀x1:e.(((x1 ∈ ℕ) → ∃x2:e.(((x2 ∈ ℕ) ∧ (x2 > x1)))))
~~~

### 93　The naturals are a proper subset of the integers

~~~text
depi pose feli
(pose depi feli)
(ℕ ⊊ ℤ)
~~~

### 94　Two belongs to the set of even numbers

~~~text
fagi teha na kipe huko
(teha fagi (huko kipe))
(2 ∈ {x1 | even(x1)})
~~~

### 95　Two is an even prime

~~~text
fagi na kipe fupe lige
((fupe kipe lige) fagi)
(even(2) ∧ prime(2))
~~~

### 96　The square function at three yields nine

~~~text
na na hoti sefi na hoti fofo fagi ni ni mobe kayo ni losa dulu
(losa (mobe (sefi hoti (fofo hoti fagi)) kayo) dulu)
((3 ^ 2) = 9)
~~~

### 97　Composition · sine of the square root of zero

~~~text
na na bido pamu feme ni mobe lata ni losa lata
(losa (mobe (pamu bido feme) lata) lata)
(sin(√(0)) = 0)
~~~

### 98　The sum of squares from one to three is fourteen

~~~text
na tame lubi kayo na hoti sefi na hoti fofo fagi ni ni ni losa na tame lali sahu
(losa (lubi tame kayo (sefi hoti (fofo hoti fagi))) (lali tame sahu))
(Σ(1, 3, λx1:e.((x1 ^ 2))) = 14)
~~~

### 99　The product from one to five equals five factorial

~~~text
na tame leka musa na hoti sefi hoti ni ni losa na musa pesa
(losa (leka tame musa (sefi hoti hoti)) (pesa musa))
(Π(1, 5, λx1:e.(x1)) = fact(5))
~~~

### 100　The derivative of the square function at three is six

~~~text
na na hoti sefi na hoti fofo fagi ni ni tesi kayo ni losa buwe
(losa (tesi (sefi hoti (fofo hoti fagi)) kayo) buwe)
(D_at(λx1:e.((x1 ^ 2)), 3) = 6)
~~~

### 101　Integrating x from zero to one yields one half

~~~text
na lata mita tame na hoti sefi hoti ni ni losa na tame sidi fagi
(losa (mita lata tame (sefi hoti hoti)) (sidi tame fagi))
(∫(0, 1, λx1:e.(x1)) = (1 / 2))
~~~

### 102　The limit of sin(x)/x at zero is one

~~~text
na na hoti sefi na na hoti bido ni sidi hoti ni ni lefo lata ni losa tame
(losa (lefo (sefi hoti (sidi (bido hoti) hoti)) lata) tame)
(lim(λx1:e.((sin(x1) / x1)), 0) = 1)
~~~

### 103　The probability of rain exceeds one half

~~~text
na mifu gemu ni paso na tame sidi fagi
(paso (gemu mifu) (sidi tame fagi))
(Pr(mifu°()) > (1 / 2))
(Pr(∃r1:e.(mifu(r1))) > (1 / 2))
~~~

### 104　The first coordinate of the ordered pair is two

~~~text
na na fagi fusu kayo ni dipa ni losa fagi
(losa (dipa (fusu fagi kayo)) fagi)
(fst(pair(2, 3)) = 2)
~~~

## Text and names

### 105　Direct quotation · Luma says “I am asleep”

~~~text
oLuma lume 「wi biye」
(lume (famo Text("Luma")) Text("wi biye"))
lume°(famo°(Text("Luma")), Text("wi biye"))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("wi biye")))
Written · na 「Luma」 famo ni lume 「wi biye」
Spoken · oLuma lume nue wa wi biye wa
~~~

### 106　The same passage with spoken delimiters

~~~text
oLuma lume nue wa wi biye wa
(lume (famo Text("Luma")) Text("wi biye"))
lume°(famo°(Text("Luma")), Text("wi biye"))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("wi biye")))
Written · na 「Luma」 famo ni lume 「wi biye」
Spoken · oLuma lume nue wa wi biye wa
~~~

### 107　Nested quotation preserves internal punctuation

~~~text
oLuma lume 「oToma lume 「wi biye.」」
(lume (famo Text("Luma")) Text("oToma lume 「wi biye.」"))
lume°(famo°(Text("Luma")), Text("oToma lume 「wi biye.」"))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("oToma lume 「wi biye.」")))
Written · na 「Luma」 famo ni lume 「oToma lume 「wi biye.」」
Spoken · oLuma lume nue wa oToma lume 「wi biye.」 wa
~~~

### 108　Multiline text stays in one quotation

~~~text
na 「Luma」 famo ni lume 「Line one. Second sentence!
Hello, world.」
(lume (famo Text("Luma")) Text("Line one. Second sentence!\nHello, world."))
lume°(famo°(Text("Luma")), Text("Line one. Second sentence!\nHello, world."))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("Line one. Second sentence!\nHello, world.")))
Written · na 「Luma」 famo ni lume 「Line one. Second sentence!
Hello, world.」
Spoken · oLuma lume nue wa Line one. Second sentence!
Hello, world. wa
~~~

### 109　Escaping two unmatched quotation marks

~~~text
「right\」 and left\「」 pima
(pima Text("right」 and left「"))
pima°(Text("right」 and left「"))
∃r1:e.(pima(r1, Text("right」 and left「")))
Written · 「right\」 and left\「」 pima
Spoken · nue wa right」 and left「 wa pima
~~~

### 110　Counting text · fefo has four code points

~~~text
na 「fefo」 saba ni losa sahu
(losa (saba Text("fefo")) sahu)
(saba°(Text("fefo")) = 4)
(ιv1:e.(∃r1:e.(saba(r1, Text("fefo"), v1))) = 4)
Written · na 「fefo」 saba ni losa sahu
Spoken · na efefo saba ni losa sahu
~~~

### 111　One spoken word as text, including unregistered forms

~~~text
ekupo pima
(pima Text("kupo"))
pima°(Text("kupo"))
∃r1:e.(pima(r1, Text("kupo")))
Written · 「kupo」 pima
Spoken · ekupo pima
~~~

### 112　The one named Pome is asleep

~~~text
na 「Pome」 famo ni biye
(biye (famo Text("Pome")))
biye°(famo°(Text("Pome")))
∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Pome"), v1)))))
Written · na 「Pome」 famo ni biye
Spoken · oPome biye
~~~

### 113　Foreign place name · I go to Beijing

~~~text
wi meka na 「北京」 famo
(meka wi (famo Text("北京")))
meka°(wi°, famo°(Text("北京")))
∃r1:e.(meka(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(famo(r3, Text("北京"), v2)))))
Written · wi meka na 「北京」 famo ni
Spoken · wi meka nuo wa 北京 wa
~~~

### 114　This object is called Luma

~~~text
bobe fusa 「Luma」
(fusa bobe Text("Luma"))
fusa°(bobe°, Text("Luma"))
∃r1:e.(fusa(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), Text("Luma")))
Written · bobe fusa 「Luma」
Spoken · bobe fusa eLuma
~~~

### 115　A person named Pome is asleep

~~~text
na ye fupe na 「Pome」 na fusa tife ni ni ni tomi biye
(tomi (fupe ye ((tife fusa) Text("Pome"))) biye)
∃x1:e.(((ye°(x1) ∧ fusa°(x1, Text("Pome"))) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(fusa(r2, x1, Text("Pome")))) ∧ ∃r3:e.(biye(r3, x1))))
Written · na ye fupe na 「Pome」 na fusa tife ni ni ni tomi biye
Spoken · na ye fupe na ePome na fusa tife ni ni ni tomi biye
~~~

### 116　I understand the property of being an apple

~~~text
wi mefi na mela sila
(mefi wi (sila mela))
mefi°(wi°, sila°(λx1:e.(⟨mela°(x1)⟩)))
∃r1:e.(mefi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(sila(r3, λx1:e.(⟨∃r4:e.(mela(r4, x1))⟩), v2)))))
~~~

### 117　I understand the proposition that you are asleep

~~~text
wi mefi na na yu biye ni kahe
(mefi wi (kahe (biye yu)))
mefi°(wi°, kahe°(⟨biye°(yu°)⟩))
∃r1:e.(mefi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(kahe(r3, ⟨∃r4:e.(biye(r4, ιv3:e.(∃r5:e.(yu(r5, v3)))))⟩, v2)))))
~~~

## Indirect speech

### 118　Luma says she herself is asleep

~~~text
oLuma sewi na fami biye
(sewi (famo Text("Luma")) (biye fami))
sewi°(famo°(Text("Luma")), ⟨biye°(famo°(Text("Luma")))⟩)
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨∃r3:e.(biye(r3, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1)))))⟩))
Written · na 「Luma」 famo ni sewi na fami biye ni
Spoken · oLuma sewi na fami biye ni
~~~

### 119　Luma says I, the narrator, am asleep

~~~text
na 「Luma」 famo ni sewi na wi biye
(sewi (famo Text("Luma")) (biye wi))
sewi°(famo°(Text("Luma")), ⟨biye°(wi°)⟩)
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(wi(r4, v2)))))⟩))
Written · na 「Luma」 famo ni sewi na wi biye ni
Spoken · oLuma sewi na wi biye ni
~~~

### 120　Luma tells Toma she sees him

~~~text
oLuma somo oToma na fami poda fahu
(somo (famo Text("Luma")) (famo Text("Toma")) (poda fami fahu))
somo°(famo°(Text("Luma")), famo°(Text("Toma")), ⟨poda°(famo°(Text("Luma")), famo°(Text("Toma")))⟩)
∃r1:e.(somo(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))), ⟨∃r4:e.(poda(r4, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2)))))⟩))
Written · na 「Luma」 famo ni somo na 「Toma」 famo ni na fami poda fahu ni
Spoken · oLuma somo oToma na fami poda fahu ni
~~~

### 121　Unknown original listener · retain the listener argument

~~~text
na 「Luma」 famo ni sewi na fami poda fahu
(sewi (famo Text("Luma")) (poda fami fahu))
∃r1:e.(sewi(r1, famo°(Text("Luma")), ⟨poda°(famo°(Text("Luma")), Addressee(r1))⟩))
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨∃r3:e.(poda(r3, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Addressee(r1)))⟩))
Written · na 「Luma」 famo ni sewi na fami poda fahu ni
Spoken · oLuma sewi na fami poda fahu ni
~~~

### 122　Luma says she will go to the original location the next day

~~~text
na 「Luma」 famo ni sewi na na fami meka fawa ni feso
(sewi (famo Text("Luma")) (feso (meka fami fawa)))
∃r1:e.(sewi(r1, famo°(Text("Luma")), ⟨∃t1:e.(((IsTime(t1) ∧ In(t1, DayAfter(Time(r1)))) ∧ @[t1](meka°(famo°(Text("Luma")), Place(r1)))))⟩))
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨∃t1:e.(((IsTime(t1) ∧ In(t1, DayAfter(Time(r1)))) ∧ @[t1](∃r3:e.(meka(r3, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Place(r1))))))⟩))
Written · na 「Luma」 famo ni sewi na na fami meka fawa ni feso ni
Spoken · oLuma sewi na na fami meka fawa ni feso ni
~~~

### 123　Evaluate the past relative to the reported utterance

~~~text
na 「Luma」 famo ni sewi na fata pele na na fami poda wi ni febi
(sewi (famo Text("Luma")) (pele fata (febi (poda fami wi))))
∃r1:e.(sewi(r1, famo°(Text("Luma")), ⟨@[Time(r1)](∃t1:e.(((IsTime(t1) ∧ Before(t1, Time(r1))) ∧ @[t1](poda°(famo°(Text("Luma")), wi°)))))⟩))
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨@[Time(r1)](∃t1:e.(((IsTime(t1) ∧ Before(t1, Time(r1))) ∧ @[t1](∃r3:e.(poda(r3, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r4:e.(wi(r4, v2)))))))))⟩))
Written · na 「Luma」 famo ni sewi na fata pele na na fami poda wi ni febi ni ni
Spoken · oLuma sewi na fata pele na na fami poda wi ni febi ni ni
~~~

### 124　Nested report · Toma says he saw Luma

~~~text
na 「Luma」 famo ni somo na 「Toma」 famo ni na fahu sewi na fami poda na fami beho
(somo (famo Text("Luma")) (famo Text("Toma")) (sewi fahu (poda fami (beho fami))))
somo°(famo°(Text("Luma")), famo°(Text("Toma")), ⟨sewi°(famo°(Text("Toma")), ⟨poda°(famo°(Text("Toma")), famo°(Text("Luma")))⟩)⟩)
∃r1:e.(somo(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))), ⟨∃r4:e.(sewi(r4, ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))), ⟨∃r5:e.(poda(r5, ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))), ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1)))))⟩))⟩))
Written · na 「Luma」 famo ni somo na 「Toma」 famo ni na fahu sewi na fami poda na fami beho ni ni ni
Spoken · oLuma somo oToma na fahu sewi na fami poda na fami beho ni ni ni
~~~

### 125　Quoted text inside a report stays literal

~~~text
na 「Luma」 famo ni sewi na na 「Toma」 famo ni lume 「wi beke yu.」
(sewi (famo Text("Luma")) (lume (famo Text("Toma")) Text("wi beke yu.")))
sewi°(famo°(Text("Luma")), ⟨lume°(famo°(Text("Toma")), Text("wi beke yu."))⟩)
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨∃r3:e.(lume(r3, ιv2:e.(∃r4:e.(famo(r4, Text("Toma"), v2))), Text("wi beke yu.")))⟩))
Written · na 「Luma」 famo ni sewi na na 「Toma」 famo ni lume 「wi beke yu.」 ni
Spoken · oLuma sewi na oToma lume nue wa wi beke yu. wa ni
~~~

### 126　Pronouns in quotations stay literal

~~~text
na 「Luma」 famo ni lume 「hoti biye. ekupo」
(lume (famo Text("Luma")) Text("hoti biye. ekupo"))
lume°(famo°(Text("Luma")), Text("hoti biye. ekupo"))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("hoti biye. ekupo")))
Written · na 「Luma」 famo ni lume 「hoti biye. ekupo」
Spoken · oLuma lume nue wa hoti biye. ekupo wa
~~~

### 127　Everyone says they like apples

~~~text
na ye tehu ni sewi na fami balu na mela tomi
(sewi (tehu ye) (balu fami (tomi mela)))
∀x1:e.((ye°(x1) → sewi°(x1, ⟨∃x2:e.((mela°(x2) ∧ balu°(x1, x2)))⟩)))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃r2:e.(sewi(r2, x1, ⟨∃x2:e.((∃r3:e.(mela(r3, x2)) ∧ ∃r4:e.(balu(r4, x1, x2))))⟩))))
~~~

## TAM · time and scope

### 128　Each was once ill, with time inside the quantifier

~~~text
ye tehu na hoti tete na na hoti bimu ni febi
(tehu ye (tete hoti (febi (bimu hoti))))
∀x1:e.((ye°(x1) → ∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](bimu°(x1))))))
∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r2:e.(bimu(r2, x1)))))))
~~~

### 129　At some time everyone was ill, with time outermost

~~~text
ye tehu bimu ni febi
Restored groups · na ye tehu bimu ni febi
(febi (tehu ye bimu))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∀x1:e.((ye°(x1) → bimu°(x1))))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∀x1:e.((∃r1:e.(ye(r1, x1)) → ∃r2:e.(bimu(r2, x1)))))))
~~~

### 130　At one moment yesterday nobody was asleep

~~~text
na ye sole biye ni malo
(malo (sole ye biye))
∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1](¬(∃x1:e.((ye°(x1) ∧ biye°(x1)))))))
∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1](¬(∃x1:e.((∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(biye(r2, x1))))))))
~~~

### 131　Nobody slept at any point yesterday

~~~text
na na ye tomi biye ni malo ni goko
(goko (malo (tomi ye biye)))
¬(∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1](∃x1:e.((ye°(x1) ∧ biye°(x1)))))))
¬(∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1](∃x1:e.((∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(biye(r2, x1))))))))
~~~

### 132　I was swimming three days ago

~~~text
na kayo daya ni fabe na na wi taha ni dofu
(fabe (daya kayo) (dofu (taha wi)))
@[Shift(S, NegDuration(days(3)))](PROG(taha°(wi°)))
@[Shift(S, NegDuration(days(3)))](PROG(∃r1:e.(taha(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))
~~~

### 133　Two hours after that time I am working

~~~text
fiwa pele na na fagi dili ni tala na wi mamo
(pele fiwa (tala (dili fagi) (mamo wi)))
@[fiwa°](@[Shift(fiwa°, hours(2))](mamo°(wi°)))
@[ιv1:e.(∃r1:e.(fiwa(r1, v1)))](@[Shift(ιv1:e.(∃r1:e.(fiwa(r1, v1))), hours(2))](∃r2:e.(mamo(r2, ιv2:e.(∃r3:e.(wi(r3, v2)))))))
~~~

### 134　Working throughout the interval from a time yesterday to now

~~~text
na fiwa kawo mufe ni mepo na wi mamo
(mepo (kawo fiwa mufe) (mamo wi))
∀t1:e.(((IsTime(t1) ∧ In(t1, Interval(fiwa°, S))) → @[t1](mamo°(wi°))))
∀t1:e.(((IsTime(t1) ∧ In(t1, Interval(ιv1:e.(∃r1:e.(fiwa(r1, v1))), S))) → @[t1](∃r2:e.(mamo(r2, ιv2:e.(∃r3:e.(wi(r3, v2))))))))
~~~

### 135　That work had lasted three hours by then

~~~text
fiwa pele na na wi mamo ni bule na kayo dili
(pele fiwa (bule (mamo wi) (dili kayo)))
@[fiwa°](∃r2:e.((mamo(r2, wi°) ∧ Elapsed(r2, fiwa°, hours(3)))))
@[ιv1:e.(∃r1:e.(fiwa(r1, v1)))](∃r2:e.((mamo(r2, ιv2:e.(∃r3:e.(wi(r3, v2)))) ∧ Elapsed(r2, ιv1:e.(∃r1:e.(fiwa(r1, v1))), hours(3)))))
~~~

### 136　The whole swim falls within today

~~~text
na wi taha ni kuga na mufe meha
(kuga (taha wi) (meha mufe))
∃r1:e.((taha(r1, wi°) ∧ In(τ(r1), SameDay(S))))
∃r1:e.((taha(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ In(τ(r1), SameDay(S))))
~~~

### 137　Two days before the reported utterance

~~~text
na 「Luma」 famo ni sewi na na fagi daya ni fabe na fami taha
(sewi (famo Text("Luma")) (fabe (daya fagi) (taha fami)))
∃r1:e.(sewi(r1, famo°(Text("Luma")), ⟨@[Shift(Time(r1), NegDuration(days(2)))](taha°(famo°(Text("Luma"))))⟩))
∃r1:e.(sewi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ⟨@[Shift(Time(r1), NegDuration(days(2)))](∃r3:e.(taha(r3, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))))))⟩))
Written · na 「Luma」 famo ni sewi na na fagi daya ni fabe na fami taha ni ni
Spoken · oLuma sewi na na fagi daya ni fabe na fami taha ni ni
~~~

## TAM · stages and frequency

### 138　Asleep now, previously awake

~~~text
wi biye ni mage
Restored groups · na wi biye ni mage
(mage (biye wi))
PRE[@[Prior(S)](¬(biye°(wi°)))](@[S](biye°(wi°)))
PRE[@[Prior(S)](¬(∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))](@[S](∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(wi(r4, v2)))))))
~~~

### 139　Still asleep

~~~text
na wi biye ni seko
(seko (biye wi))
PRE[@[Prior(S)](biye°(wi°))](@[S](biye°(wi°)))
PRE[@[Prior(S)](∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))))))](@[S](∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(wi(r4, v2)))))))
~~~

### 140　No longer asleep

~~~text
na wi biye ni mese
(mese (biye wi))
PRE[@[Prior(S)](biye°(wi°))](@[S](¬(biye°(wi°))))
PRE[@[Prior(S)](∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))))))](@[S](¬(∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(wi(r4, v2))))))))
~~~

### 141　Not asleep yet

~~~text
na wi biye ni gewo
(gewo (biye wi))
PRE[@[Prior(S)](¬(biye°(wi°)))](@[S](¬(biye°(wi°))))
PRE[@[Prior(S)](¬(∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))](@[S](¬(∃r3:e.(biye(r3, ιv2:e.(∃r4:e.(wi(r4, v2))))))))
~~~

### 142　Seeing Toma again

~~~text
na wi poda na 「Toma」 famo ni ni maya
(maya (poda wi (famo Text("Toma"))))
PRE[∃t1:e.(((IsTime(t1) ∧ (Before(t1, S) ∧ OtherOccasion(t1, S))) ∧ @[t1](poda°(wi°, famo°(Text("Toma"))))))](@[S](poda°(wi°, famo°(Text("Toma")))))
PRE[∃t1:e.(((IsTime(t1) ∧ (Before(t1, S) ∧ OtherOccasion(t1, S))) ∧ @[t1](∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))))))))](@[S](∃r4:e.(poda(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(famo(r6, Text("Toma"), v4)))))))
Written · na wi poda na 「Toma」 famo ni ni maya
Spoken · na wi poda oToma ni maya
~~~

### 143　Almost finished reading this

~~~text
na na wi soma bobe ni fomu ni fimi
(fimi (fomu (soma wi bobe)))
(NearRealization(FINISH(soma°(wi°, bobe°))) ∧ ¬(FINISH(soma°(wi°, bobe°))))
(NearRealization(FINISH(∃r1:e.(soma(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2))))))) ∧ ¬(FINISH(∃r4:e.(soma(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(bobe(r6, v4))))))))
~~~

### 144　I rarely swim on relevant occasions

~~~text
na wi taha ni soto
(soto (taha wi))
LowPositiveRate(OccRate(taha°(wi°)))
LowPositiveRate(OccRate(∃r1:e.(taha(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))
~~~

## TAM · modal bases

### 145　For all Luma knows, Toma may be asleep

~~~text
na na 「Luma」 famo ni lofi ni bali na na 「Toma」 famo ni biye
(bali (lofi (famo Text("Luma"))) (biye (famo Text("Toma"))))
◇[KnowledgeOf(famo°(Text("Luma")))](biye°(famo°(Text("Toma"))))
◇[KnowledgeOf(ιv1:e.(∃r1:e.(famo(r1, Text("Luma"), v1))))](∃r2:e.(biye(r2, ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))))))
Written · na na 「Luma」 famo ni lofi ni bali na na 「Toma」 famo ni biye ni
Spoken · na oLuma lofi ni bali na oToma biye ni
~~~

### 146　Required to leave under a specified norm

~~~text
bobe paku na wi haye kowa
(paku bobe (haye wi kowa))
□[bobe°](haye°(wi°, kowa°))
¬(◇[ιv1:e.(∃r1:e.(bobe(r1, v1)))](¬(∃r2:e.(haye(r2, ιv2:e.(∃r3:e.(wi(r3, v2))), ιv3:e.(∃r4:e.(kowa(r4, v3))))))))
~~~

### 147　To leave here I must have worked first

~~~text
na na wi haye kowa ni dake ni paku na na wi mamo ni febi
(paku (dake (haye wi kowa)) (febi (mamo wi)))
□[Goal(haye°(wi°, kowa°))](∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](mamo°(wi°)))))
¬(◇[Goal(∃r1:e.(haye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(kowa(r3, v2))))))](¬(∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r4:e.(mamo(r4, ιv3:e.(∃r5:e.(wi(r5, v3)))))))))))
~~~

### 148　Both action and inaction are permitted

~~~text
na wi haye kowa ni pide
(pide (haye wi kowa))
(◇ᴰ(haye°(wi°, kowa°)) ∧ ◇ᴰ(¬(haye°(wi°, kowa°))))
(◇[Norms](∃r1:e.(haye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(kowa(r3, v2)))))) ∧ ◇[Norms](¬(∃r4:e.(haye(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(kowa(r6, v4))))))))
~~~

### 149　According to Luma’s evidence Toma may be working

~~~text
na 「Luma」 famo ni fuwa na na na 「Toma」 famo ni mamo ni tafi
(fuwa (famo Text("Luma")) (tafi (mamo (famo Text("Toma")))))
Evidence(famo°(Text("Luma")), ◇ᴱ(mamo°(famo°(Text("Toma")))))
Evidence(ιv1:e.(∃r1:e.(famo(r1, Text("Luma"), v1))), ◇[Knowledge](∃r2:e.(mamo(r2, ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2)))))))
Written · na 「Luma」 famo ni fuwa na na na 「Toma」 famo ni mamo ni tafi ni
Spoken · oLuma fuwa na na oToma mamo ni tafi ni
~~~

### 150　Sleeping was possible at that time

~~~text
na na wi biye ni migi ni febi
(febi (migi (biye wi)))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](◇(biye°(wi°)))))
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](◇[Generic](∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))))
~~~

### 151　It is possible now that I slept before

~~~text
na na wi biye ni febi ni migi
(migi (febi (biye wi)))
◇(∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](biye°(wi°)))))
◇[Generic](∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))))))
~~~

## Quantification

### 152　Subject and object scope

~~~text
gatuikayo lufu fisaifagi
(lufu (kayo gatu) (fagi fisa))
Semantic input · (lufu (leye gatu kayo) (leye fisa fagi))
(card({x1 | (gatu°(x1) ∧ (card({x2 | (fisa°(x2) ∧ lufu°(x1, x2))}) = 2))}) = 3)
(card({x1 | (∃r1:e.(gatu(r1, x1)) ∧ (card({x2 | (∃r2:e.(fisa(r2, x2)) ∧ ∃r3:e.(lufu(r3, x1, x2)))}) = 2))}) = 3)
~~~

### 153　A given number of members each meet a condition

~~~text
gatu dela kayo na biye kitu ni
(dela gatu kayo (kitu biye))
∃x1:e.((((x1 ⊆ {x2 | gatu°(x2)}) ∧ (card(x1) = 3)) ∧ ∀x3:e.(((x3 ∈ x1) → biye°(x3)))))
∃x1:e.((((x1 ⊆ {x2 | ∃r1:e.(gatu(r1, x2))}) ∧ (card(x1) = 3)) ∧ ∀x3:e.(((x3 ∈ x1) → ∃r2:e.(biye(r2, x3))))))
~~~

### 154　Participant totals for a relation

~~~text
gatu dumo kayo lufu fisa fagi
(dumo gatu kayo lufu fisa fagi)
((card({x1 | (gatu°(x1) ∧ ∃x2:e.((fisa°(x2) ∧ lufu°(x1, x2))))}) = 3) ∧ (card({x3 | (fisa°(x3) ∧ ∃x4:e.((gatu°(x4) ∧ lufu°(x4, x3))))}) = 2))
((card({x1 | (∃r1:e.(gatu(r1, x1)) ∧ ∃x2:e.((∃r2:e.(fisa(r2, x2)) ∧ ∃r3:e.(lufu(r3, x1, x2)))))}) = 3) ∧ (card({x3 | (∃r4:e.(fisa(r4, x3)) ∧ ∃x4:e.((∃r5:e.(gatu(r5, x4)) ∧ ∃r6:e.(lufu(r6, x4, x3)))))}) = 2))
~~~

### 155　Participants in one instance

~~~text
gatu sosu kayo lufu fisa fagi
(sosu gatu kayo lufu fisa fagi)
∃x1:e.(((card({x2 | (gatu°(x2) ∧ ∃x3:e.((fisa°(x3) ∧ lufu(x1, x2, x3))))}) = 3) ∧ (card({x4 | (fisa°(x4) ∧ ∃x5:e.((gatu°(x5) ∧ lufu(x1, x5, x4))))}) = 2)))
∃x1:e.(((card({x2 | (∃r1:e.(gatu(r1, x2)) ∧ ∃x3:e.((∃r2:e.(fisa(r2, x3)) ∧ lufu(x1, x2, x3))))}) = 3) ∧ (card({x4 | (∃r3:e.(fisa(r3, x4)) ∧ ∃x5:e.((∃r4:e.(gatu(r4, x5)) ∧ lufu(x1, x5, x4))))}) = 2)))
~~~

### 160　Cats eat fish, allowing exceptions

~~~text
gatuigefa lufu fisa
(lufu (gefa gatu) fisa)
Semantic input · (lufu (gefa gatu) (tomi fisa))
gefa°(λx1:e.(⟨gatu°(x1)⟩), λx2:e.(⟨∃x3:e.((fisa°(x3) ∧ lufu°(x2, x3)))⟩))
∃r1:e.(gefa(r1, λx1:e.(⟨∃r2:e.(gatu(r2, x1))⟩), λx2:e.(⟨∃x3:e.((∃r3:e.(fisa(r3, x3)) ∧ ∃r4:e.(lufu(r4, x2, x3))))⟩)))
~~~

### 161　Every cat eats fish, possibly different fish

~~~text
gatuitehu lufu fisa
(lufu (tehu gatu) fisa)
Semantic input · (lufu (tehu gatu) (tomi fisa))
∀x1:e.((gatu°(x1) → ∃x2:e.((fisa°(x2) ∧ lufu°(x1, x2)))))
∀x1:e.((∃r1:e.(gatu(r1, x1)) → ∃x2:e.((∃r2:e.(fisa(r2, x2)) ∧ ∃r3:e.(lufu(r3, x1, x2))))))
~~~

### 162　I see two butterflies

~~~text
wi poda habiufagi
(poda wi (fagi habi))
Semantic input · (poda wi (leye habi fagi))
(card({x1 | (habi°(x1) ∧ poda°(wi°, x1))}) = 2)
(card({x1 | (∃r1:e.(habi(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1)))}) = 2)
~~~

### 163　I drew two butterflies, counted in the image

~~~text
wi hiso habiufagi
(hiso wi (fagi habi))
Semantic input · (hiso wi (hefa (leye habi fagi)))
∃r1:e.((miso(r1, wi°) ∧ sehe°(r1, hefa°(λH1:N.(⟨(card({x1 | (habi°(x1) ∧ H1(x1))}) = 2)⟩)))))
∃r1:e.((miso(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ ∃r3:e.(sehe(r3, r1, ιv2:e.(∃r4:e.(hefa(r4, λH1:N.(⟨(card({x1 | (∃r5:e.(habi(r5, x1)) ∧ H1(x1))}) = 2)⟩), v2)))))))
~~~

### 164　Two actual butterflies were my models

~~~text
habi fagi na wi hiso
(fagi habi (hiso wi))
Semantic input · (leye habi fagi (hiso wi))
(card({x1 | (habi°(x1) ∧ ∃r2:e.((miso(r2, wi°) ∧ sehe°(r2, x1))))}) = 2)
(card({x1 | (∃r1:e.(habi(r1, x1)) ∧ ∃r2:e.((miso(r2, ιv1:e.(∃r3:e.(wi(r3, v1)))) ∧ ∃r4:e.(sehe(r4, r2, x1)))))}) = 2)
~~~

### 165　I draw two dragons, explicitly describing the picture

~~~text
wi miso ni meba sehe na hobiufagi hefa
Restored groups · na wi miso ni meba sehe na hobiufagi hefa ni
(meba (miso wi) sehe (hefa (fagi hobi)))
Semantic input · (meba (miso wi) sehe (hefa (leye hobi fagi)))
∃r1:e.((miso(r1, wi°) ∧ sehe°(r1, hefa°(λH1:N.(⟨(card({x1 | (hobi°(x1) ∧ H1(x1))}) = 2)⟩)))))
∃r1:e.((miso(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))) ∧ ∃r3:e.(sehe(r3, r1, ιv2:e.(∃r4:e.(hefa(r4, λH1:N.(⟨(card({x1 | (∃r5:e.(hobi(r5, x1)) ∧ H1(x1))}) = 2)⟩), v2)))))))
~~~

### 166　I seek a unicorn by description

~~~text
wi kimi hoka
(kimi wi hoka)
Semantic input · (kimi wi (hefa (tomi hoka)))
kimi°(wi°, hefa°(λH1:N.(⟨∃x1:e.((hoka°(x1) ∧ H1(x1)))⟩)))
∃r1:e.(kimi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(hefa(r3, λH1:N.(⟨∃x1:e.((∃r4:e.(hoka(r4, x1)) ∧ H1(x1)))⟩), v2)))))
~~~

### 167　There exists a butterfly I seek

~~~text
habi tomi na wi kimi
(tomi habi (kimi wi))
∃x1:e.((habi°(x1) ∧ kimi°(wi°, x1)))
∃x1:e.((∃r1:e.(habi(r1, x1)) ∧ ∃r2:e.(kimi(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 168　I need two tools

~~~text
wi puha yaifagi
(puha wi (fagi ya))
Semantic input · (puha wi (hefa (leye ya fagi)))
puha°(wi°, hefa°(λH1:N.(⟨(card({x1 | (ya°(x1) ∧ H1(x1))}) = 2)⟩)))
∃r1:e.(puha(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(hefa(r3, λH1:N.(⟨(card({x1 | (∃r4:e.(ya(r4, x1)) ∧ H1(x1))}) = 2)⟩), v2)))))
~~~

### 169　I design a bridge

~~~text
wi faga gumiutame
(faga wi (tame gumi))
Semantic input · (faga wi (hefa (leye gumi tame)))
faga°(wi°, hefa°(λH1:N.(⟨(card({x1 | (gumi°(x1) ∧ H1(x1))}) = 1)⟩)))
∃r1:e.(faga(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(hefa(r3, λH1:N.(⟨(card({x1 | (∃r4:e.(gumi(r4, x1)) ∧ H1(x1))}) = 1)⟩), v2)))))
~~~

## Words and combinations

### 156　Luma eats sushi, borrowing Sushi as a property

~~~text
oLuma lufu na aSushi tomi ni
(lufu (famo Text("Luma")) (tomi loan["Sushi"]))
∃x1:e.((loan["Sushi"]°(x1) ∧ lufu°(famo°(Text("Luma")), x1)))
∃x1:e.((∃r1:e.(loan["Sushi"](r1, x1)) ∧ ∃r2:e.(lufu(r2, ιv1:e.(∃r3:e.(famo(r3, Text("Luma"), v1))), x1))))
Written · na 「Luma」 famo ni lufu na nua「Sushi」 tomi ni
Spoken · oLuma lufu na aSushi tomi ni
~~~

### 157　Referent of a multi-part name

~~~text
noLuma Tomao pifi
(pifi (famo Text("LumaToma")))
pifi°(famo°(Text("LumaToma")))
∃r1:e.(pifi(r1, ιv1:e.(∃r2:e.(famo(r2, Text("LumaToma"), v1)))))
Written · na 「LumaToma」 famo ni pifi
Spoken · noLumaTomao pifi
~~~

### 158　A contracted pair and an ordinary predication

~~~text
gatuitomi biye
(biye (tomi gatu))
∃x1:e.((gatu°(x1) ∧ biye°(x1)))
∃x1:e.((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(biye(r2, x1))))
~~~

## Discourse

### 172　A farmer owns a donkey and feeds it

~~~text
na fama liyu hoti ni dofi na dagi liyu hofu. hoti fibo hofu.
(dofi (liyu fama hoti) (liyu dagi hofu))
(fibo hoti hofu)
∃x1:e.(∃x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) ∧ fibo°(x1, x2))))
∃x1:e.(∃x2:e.(((∃r1:e.(fama(r1, x1)) ∧ (∃r2:e.(dagi(r2, x2)) ∧ ∃r3:e.(dofi(r3, x1, x2)))) ∧ ∃r4:e.(fibo(r4, x1, x2)))))
Γ = {"hoti":"x1","hofu":"x2"}
~~~

### 173　I see a cat. It is awake and happy.

~~~text
wi poda na gatu liyu hoti ne hoti biye ni goko. hoti huho.
Restored groups · wi poda na gatu liyu hoti ni. na hoti biye ni goko. hoti huho
(poda wi (liyu gatu hoti))
(goko (biye hoti))
(huho hoti)
∃x1:e.((((gatu°(x1) ∧ poda°(wi°, x1)) ∧ ¬(biye°(x1))) ∧ huho°(x1)))
∃x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ¬(∃r4:e.(biye(r4, x1)))) ∧ ∃r5:e.(huho(r5, x1))))
Γ = {"hoti":"x1"}
~~~

### 174　Refer to a cutting event and add its tool and location

~~~text
na na wi koti bobe ni gami ni liyu hoti pabi. hoti fubu belo. hoti fudo kowa.
(liyu (gami (koti wi bobe)) hoti pabi)
(fubu hoti belo)
(fudo hoti kowa)
∃x1:e.((((koti(x1, wi°, bobe°) ∧ pabi°(x1)) ∧ fubu°(x1, belo°)) ∧ fudo°(x1, kowa°)))
∃x1:e.((((koti(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ ∃r3:e.(pabi(r3, x1))) ∧ ∃r4:e.(fubu(r4, x1, ιv3:e.(∃r5:e.(belo(r5, v3)))))) ∧ ∃r6:e.(fudo(r6, x1, ιv4:e.(∃r7:e.(kowa(r7, v4)))))))
Γ = {"hoti":"x1"}
~~~

### 175　A quotation neither reads nor changes outer labels

~~~text
wi poda na gatu liyu hoti. na 「Luma」 famo ni lume 「hoti biye. na ye liyu hofu ni biye.」. hoti huho.
(poda wi (liyu gatu hoti))
(lume (famo Text("Luma")) Text("hoti biye. na ye liyu hofu ni biye."))
(huho hoti)
∃x1:e.((((gatu°(x1) ∧ poda°(wi°, x1)) ∧ lume°(famo°(Text("Luma")), Text("hoti biye. na ye liyu hofu ni biye."))) ∧ huho°(x1)))
∃x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ∃r4:e.(lume(r4, ιv2:e.(∃r5:e.(famo(r5, Text("Luma"), v2))), Text("hoti biye. na ye liyu hofu ni biye.")))) ∧ ∃r6:e.(huho(r6, x1))))
Written · wi poda na gatu liyu hoti ni. na 「Luma」 famo ni lume 「hoti biye. na ye liyu hofu ni biye.」. hoti huho
Spoken · wi poda na gatu liyu hoti ni. oLuma lume nue wa hoti biye. na ye liyu hofu ni biye. wa. hoti huho
Γ = {"hoti":"x1"}
~~~

### 176　The report sees the outer cat but keeps its dog local

~~~text
wi poda na gatu liyu hoti. na 「Luma」 famo ni sewi na na hoti poda na foyo liyu hofu ni ni sala na hofu biye. hoti huho.
(poda wi (liyu gatu hoti))
(sewi (famo Text("Luma")) (sala (poda hoti (liyu foyo hofu)) (biye hofu)))
(huho hoti)
∃x1:e.((((gatu°(x1) ∧ poda°(wi°, x1)) ∧ sewi°(famo°(Text("Luma")), ⟨∃x2:e.(((foyo°(x2) ∧ poda°(x1, x2)) ∧ biye°(x2)))⟩)) ∧ huho°(x1)))
∃x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ∃r4:e.(sewi(r4, ιv2:e.(∃r5:e.(famo(r5, Text("Luma"), v2))), ⟨∃x2:e.(((∃r6:e.(foyo(r6, x2)) ∧ ∃r7:e.(poda(r7, x1, x2))) ∧ ∃r8:e.(biye(r8, x2))))⟩))) ∧ ∃r9:e.(huho(r9, x1))))
Written · wi poda na gatu liyu hoti ni. na 「Luma」 famo ni sewi na na hoti poda na foyo liyu hofu ni ni sala na hofu biye ni ni. hoti huho
Spoken · wi poda na gatu liyu hoti ni. oLuma sewi na na hoti poda na foyo liyu hofu ni ni sala na hofu biye ni ni. hoti huho
Γ = {"hoti":"x1"}
~~~

### 177　Refer to a speech event and its speaker

~~~text
na na oLuma lume 「Hello.」 ni gami ni liyu hoti pabi. na hoti hemi ni losa oLuma.
(liyu (gami (lume (famo Text("Luma")) Text("Hello."))) hoti pabi)
(losa (hemi hoti) (famo Text("Luma")))
∃x1:e.(((lume(x1, famo°(Text("Luma")), Text("Hello.")) ∧ pabi°(x1)) ∧ (Speaker(x1) = famo°(Text("Luma")))))
∃x1:e.(((lume(x1, ιv1:e.(∃r1:e.(famo(r1, Text("Luma"), v1))), Text("Hello.")) ∧ ∃r2:e.(pabi(r2, x1))) ∧ (Speaker(x1) = ιv2:e.(∃r3:e.(famo(r3, Text("Luma"), v2))))))
Written · na na na 「Luma」 famo ni lume 「Hello.」 ni gami ni liyu hoti pabi. na hoti hemi ni losa na 「Luma」 famo ni
Spoken · na na oLuma lume nue wa Hello. wa ni gami ni liyu hoti pabi. na hoti hemi ni losa oLuma
Γ = {"hoti":"x1"}
~~~

### 178　A cat seen yesterday is asleep today

~~~text
na wi poda na gatu liyu hoti ni ni malo. na hoti biye ni luhe.
(malo (poda wi (liyu gatu hoti)))
(luhe (biye hoti))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1]((gatu°(x1) ∧ poda°(wi°, x1))))) ∧ ∃t2:e.(((IsTime(t2) ∧ In(t2, SameDay(S))) ∧ @[t2](biye°(x1))))))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1]((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1)))))) ∧ ∃t2:e.(((IsTime(t2) ∧ In(t2, SameDay(S))) ∧ @[t2](∃r4:e.(biye(r4, x1)))))))
Γ = {"hoti":"x1"}
~~~

### 313　Local labels · a cat in one block and a dog in the next

~~~text
Na. Wi poda na gatu liyu hoti. Hoti biye. Ni. Na. Wi poda na foyo liyu hoti. Hoti taye. Ni.
(poda wi (liyu gatu hoti))
(biye hoti)
(poda wi (liyu foyo hoti))
(taye hoti)
(∃x1:e.(((gatu°(x1) ∧ poda°(wi°, x1)) ∧ biye°(x1))) ∧ ∃x2:e.(((foyo°(x2) ∧ poda°(wi°, x2)) ∧ taye°(x2))))
(∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ∃r4:e.(biye(r4, x1)))) ∧ ∃x2:e.(((∃r5:e.(foyo(r5, x2)) ∧ ∃r6:e.(poda(r6, ιv2:e.(∃r7:e.(wi(r7, v2))), x2))) ∧ ∃r8:e.(taye(r8, x2)))))
Written · Na. wi poda na gatu liyu hoti ni. hoti biye. Ni. Na. wi poda na foyo liyu hoti ni. hoti taye. Ni
Spoken · na ne wi poda na gatu liyu hoti ni ne hoti biye ne ni na ne wi poda na foyo liyu hoti ni ne hoti taye ne ni
~~~

### 314　Continuing a reference · I see a cat. It is asleep. It is happy.

~~~text
Wi poda gatu. Hupu biye. Hupu huho.
(poda wi gatu)
(biye hupu)
(huho hupu)
Semantic input · (poda wi (tomi gatu)) / (biye hupu) / (huho hupu)
∃x1:e.((((gatu°(x1) ∧ poda°(wi°, x1)) ∧ biye°(x1)) ∧ huho°(x1)))
∃x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ ∃r4:e.(biye(r4, x1))) ∧ ∃r5:e.(huho(r5, x1))))
~~~

### 317　Derived labels · I see a cat and then a dog. The cat is asleep.

~~~text
Wi poda gatunliyu. Wi poda foyonliyu. Gatunhoti biye.
(poda wi gatunliyu)
(poda wi foyonliyu)
(biye gatunhoti)
∃x1:e.(∃x2:e.((((gatu°(x1) ∧ poda°(wi°, x1)) ∧ (foyo°(x2) ∧ poda°(wi°, x2))) ∧ biye°(x1))))
∃x1:e.(∃x2:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))) ∧ (∃r4:e.(foyo(r4, x2)) ∧ ∃r5:e.(poda(r5, ιv2:e.(∃r6:e.(wi(r6, v2))), x2)))) ∧ ∃r7:e.(biye(r7, x1)))))
Γ = {"gatunhoti":"x1","foyonhoti":"x2"}
~~~

### 318　Two labels · two distinct cats see each other

~~~text
Gatunliyu poda na gatu liyu gatunhofu. Gatunhoti losa gatunhofu ni goko. Gatunhofu poda gatunhoti.
Restored groups · Gatunliyu poda na gatu liyu gatunhofu ni. na Gatunhoti losa gatunhofu ni goko. Gatunhofu poda gatunhoti
(poda gatunliyu (liyu gatu gatunhofu))
(goko (losa gatunhoti gatunhofu))
(poda gatunhofu gatunhoti)
∃x1:e.(∃x2:e.((((gatu°(x1) ∧ (gatu°(x2) ∧ poda°(x1, x2))) ∧ ¬((x1 = x2))) ∧ poda°(x2, x1))))
∃x1:e.(∃x2:e.((((∃r1:e.(gatu(r1, x1)) ∧ (∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(poda(r3, x1, x2)))) ∧ ¬((x1 = x2))) ∧ ∃r4:e.(poda(r4, x2, x1)))))
Γ = {"gatunhoti":"x1","gatunhofu":"x2"}
~~~

## Conversation

### 179　Acknowledge first, accept only after repetition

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

### 180　Affirm an entire negative proposition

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

### 181　Who is asleep?

~~~text
na ye fupe biye ni pahe. na 「Luma」 famo ni dola.
(pahe (fupe ye biye))
(dola (famo Text("Luma")))
u1 Ask(A, B, λx1:e.(⟨(ye°(x1) ∧ biye°(x1))⟩))
u2 Answer→u1(B, A, famo°(Text("Luma")))
u1 Ask(A, B, λx1:e.(⟨(∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(biye(r2, x1)))⟩))
u2 Answer→u1(B, A, ιv1:e.(∃r3:e.(famo(r3, Text("Luma"), v1))))
Written · na ye fupe biye ni pahe. na 「Luma」 famo ni dola
Spoken · na ye fupe biye ni pahe. oLuma dola
u2 → u1
u2 commitment = (ye°(famo°(Text("Luma"))) ∧ biye°(famo°(Text("Luma"))))
~~~

### 182　Who did you see? Preserve the original listener

~~~text
na na yu poda ni fupe ye ni pahe. na 「Toma」 famo ni dola.
(pahe (fupe (poda yu) ye))
(dola (famo Text("Toma")))
u1 Ask(A, B, λx1:e.(⟨(poda°(B, x1) ∧ ye°(x1))⟩))
u2 Answer→u1(B, A, famo°(Text("Toma")))
u1 Ask(A, B, λx1:e.(⟨(∃r1:e.(poda(r1, B, x1)) ∧ ∃r2:e.(ye(r2, x1)))⟩))
u2 Answer→u1(B, A, ιv1:e.(∃r3:e.(famo(r3, Text("Toma"), v1))))
Written · na na yu poda ni fupe ye ni pahe. na 「Toma」 famo ni dola
Spoken · na na yu poda ni fupe ye ni pahe. oToma dola
u2 → u1
u2 commitment = (poda°(B, famo°(Text("Toma"))) ∧ ye°(famo°(Text("Toma"))))
~~~

### 183　Who loves whom?

~~~text
puti miye. na 「Luma」 famo ni situ na 「Toma」 famo ni.
(miye puti)
(situ (famo Text("Luma")) (famo Text("Toma")))
u1 Ask(A, B, λx1:e.(λx2:e.(⟨puti°(x1, x2)⟩)))
u2 Answer→u1(B, A, famo°(Text("Luma")), famo°(Text("Toma")))
u1 Ask(A, B, λx1:e.(λx2:e.(⟨∃r1:e.(puti(r1, x1, x2))⟩)))
u2 Answer→u1(B, A, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))))
Written · puti miye. na 「Luma」 famo ni situ na 「Toma」 famo ni
Spoken · puti miye. oLuma situ oToma
u2 → u1
u2 commitment = puti°(famo°(Text("Luma")), famo°(Text("Toma")))
~~~

### 184　Choice · sleep or work?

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

### 185　Yes or no · sleeping or working?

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

### 186　Toma, go to sleep!

~~~text
na 「Toma」 famo ni sufe na biye duwo
(sufe (famo Text("Toma")) (duwo biye))
Command(A, famo°(Text("Toma")), biye°(famo°(Text("Toma"))))
Command(A, ιv1:e.(∃r1:e.(famo(r1, Text("Toma"), v1))), ∃r2:e.(biye(r2, ιv1:e.(∃r1:e.(famo(r1, Text("Toma"), v1))))))
Written · na 「Toma」 famo ni sufe na biye duwo ni
Spoken · oToma sufe na biye duwo ni
~~~

### 187　Luma told Toma to sleep

~~~text
na 「Luma」 famo ni bumi na na 「Toma」 famo ni sufe na biye duwo
(bumi (famo Text("Luma")) (sufe (famo Text("Toma")) (duwo biye)))
Perform°(Command(famo°(Text("Luma")), famo°(Text("Toma")), biye°(famo°(Text("Toma")))))
∃r1:e.(Perform(r1, Command(ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))), ∃r4:e.(biye(r4, ιv2:e.(∃r3:e.(famo(r3, Text("Toma"), v2))))))))
Written · na 「Luma」 famo ni bumi na na 「Toma」 famo ni sufe na biye duwo ni ni
Spoken · oLuma bumi na oToma sufe na biye duwo ni ni
~~~

### 188　Preserve just the words

~~~text
na 「Luma」 famo ni lume 「biye duwo」
(lume (famo Text("Luma")) Text("biye duwo"))
lume°(famo°(Text("Luma")), Text("biye duwo"))
∃r1:e.(lume(r1, ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Text("biye duwo")))
Written · na 「Luma」 famo ni lume 「biye duwo」
Spoken · oLuma lume nue wa biye duwo wa
~~~

### 189　Luma asks who is asleep

~~~text
na 「Luma」 famo ni bumi na na ye fupe biye ni pahe
(bumi (famo Text("Luma")) (pahe (fupe ye biye)))
∃r1:e.(Perform(r1, Ask(famo°(Text("Luma")), Addressee(r1), λx1:e.(⟨(ye°(x1) ∧ biye°(x1))⟩))))
∃r1:e.(Perform(r1, Ask(ιv1:e.(∃r2:e.(famo(r2, Text("Luma"), v1))), Addressee(r1), λx1:e.(⟨(∃r3:e.(ye(r3, x1)) ∧ ∃r4:e.(biye(r4, x1)))⟩))))
Written · na 「Luma」 famo ni bumi na na ye fupe biye ni pahe ni
Spoken · oLuma bumi na na ye fupe biye ni pahe ni
~~~

### 190　Please do not sleep

~~~text
na na biye sise ni suya ni puye
(puye (suya (sise biye)))
Polite(Request(A, B, ¬(biye°(B))))
Polite(Request(A, B, ¬(∃r1:e.(biye(r1, B)))))
~~~

### 191　I promise to work

~~~text
mamo goda
(goda mamo)
Promise(A, B, mamo°(A))
Promise(A, B, ∃r1:e.(mamo(r1, A)))
u1 undertaking = mamo°(A)
~~~

### 192　Let’s walk together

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

### 193　May you be happy

~~~text
na yu huho ni feku
(feku (huho yu))
Wish(A, B, huho°(B))
Wish(A, B, ∃r1:e.(huho(r1, B)))
~~~

### 194　Greeting, thanks and response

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

### 195　Surprise and realization

~~~text
felu. biha.
felu
biha
u1 Surprise(A, B)
u2 Realization(B, A)
~~~

### 196　Answer the first question explicitly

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

### 197　A question refers back to a cat from an assertion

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

### 198　Topic, focus and aside

~~~text
na bobe mamo ni maha na na na bobe moma ni poda na belo letu ni ni dabo
(maha (mamo bobe) (dabo (poda (moma bobe) (letu belo))))
Aside(mamo°(bobe°), Assert(A, B, poda°(Topic(bobe°), Focus(belo°))))
Aside(∃r1:e.(mamo(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))))), Assert(A, B, ∃r3:e.(poda(r3, Topic(ιv2:e.(∃r4:e.(bobe(r4, v2)))), Focus(ιv3:e.(∃r5:e.(belo(r5, v3))))))))
~~~

### 199　Repeat a question before answering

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

### 200　The other person believes the previous assertion

~~~text
mawo. wi luda na foka fasu.
mawo
(luda wi (fasu foka))
u1 Assert(A, B, mawo°())
u2 Assert(B, A, luda°(B, ⟨ContentOf(u1)⟩))
u1 Assert(A, B, ∃r1:e.(mawo(r1)))
u2 Assert(B, A, ∃r2:e.(luda(r2, B, ⟨ContentOf(u1)⟩)))
~~~

### 201　Exclusive we and plural you after a turn change

~~~text
hiwi poda huyu. hiwi poda huyu.
(poda hiwi huyu)
(poda hiwi huyu)
u1 Assert(A, B, poda°(Exclusive(A, B), YouPlural(B)))
u2 Assert(B, A, poda°(Exclusive(B, A), YouPlural(A)))
u1 Assert(A, B, ∃r1:e.(poda(r1, Exclusive(A, B), YouPlural(B))))
u2 Assert(B, A, ∃r2:e.(poda(r2, Exclusive(B, A), YouPlural(A))))
~~~

### 202　Inclusive and exclusive we with the same participants

~~~text
na hiyu mamo ni sala na hiwi biye
(sala (mamo hiyu) (biye hiwi))
(mamo°(Inclusive(A, B)) ∧ biye°(Exclusive(A, B)))
(∃r1:e.(mamo(r1, Inclusive(A, B))) ∧ ∃r2:e.(biye(r2, Exclusive(A, B))))
~~~

### 203　Plural you centered on a specified addressee

~~~text
na 「Toma」 famo ni sufe na na huyu mamo ni pepu
(sufe (famo Text("Toma")) (pepu (mamo huyu)))
Ask(A, famo°(Text("Toma")), mamo°(YouPlural(famo°(Text("Toma")))))
Ask(A, ιv1:e.(∃r1:e.(famo(r1, Text("Toma"), v1))), ∃r2:e.(mamo(r2, YouPlural(ιv1:e.(∃r1:e.(famo(r1, Text("Toma"), v1)))))))
Written · na 「Toma」 famo ni sufe na na huyu mamo ni pepu ni
Spoken · oToma sufe na na huyu mamo ni pepu ni
~~~

### 204　Introduce someone named Luma and refer back

~~~text
na na ye fupe na 「Luma」 na fusa tife ni ni ni liyu hoti ni pifi. hoti biye.
(pifi (liyu (fupe ye ((tife fusa) Text("Luma"))) hoti))
(biye hoti)
⟦x1⟧ u1 Assert(A, B, ((ye°(x1) ∧ fusa°(x1, Text("Luma"))) ∧ pifi°(x1)))
u2 Assert(B, A, biye°(x1))
⟦x1⟧ u1 Assert(A, B, ((∃r1:e.(ye(r1, x1)) ∧ ∃r2:e.(fusa(r2, x1, Text("Luma")))) ∧ ∃r3:e.(pifi(r3, x1))))
u2 Assert(B, A, ∃r4:e.(biye(r4, x1)))
Written · na na ye fupe na 「Luma」 na fusa tife ni ni ni liyu hoti ni pifi. hoti biye
Spoken · na na ye fupe na eLuma na fusa tife ni ni ni liyu hoti ni pifi. hoti biye
Γ = {"hoti":"x1"}
~~~

### 205　This is called Luma in Suli

~~~text
bobe defo 「Luma」 na 「Suli」 famo
(defo bobe Text("Luma") (famo Text("Suli")))
defo°(bobe°, Text("Luma"), famo°(Text("Suli")))
∃r1:e.(defo(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), Text("Luma"), ιv2:e.(∃r3:e.(famo(r3, Text("Suli"), v2)))))
Written · bobe defo 「Luma」 na 「Suli」 famo ni
Spoken · bobe defo eLuma oSuli
~~~

### 315　Selecting the cat · A cat chases a dog. The cat is running.

~~~text
Gatuimoma hole foyo. Hupu taye.
(hole (moma gatu) foyo)
(taye hupu)
Semantic input · (hole (moma gatu) (tomi foyo)) / (taye hupu)
⟦x1⟧ u1 Assert(A, B, (gatu°(x1) ∧ ∃x2:e.((foyo°(x2) ∧ hole°(Topic(x1), x2)))))
u2 Assert(B, A, taye°(x1))
⟦x1⟧ u1 Assert(A, B, (∃r1:e.(gatu(r1, x1)) ∧ ∃x2:e.((∃r2:e.(foyo(r2, x2)) ∧ ∃r3:e.(hole(r3, Topic(x1), x2))))))
u2 Assert(B, A, ∃r4:e.(taye(r4, x1)))
~~~

### 316　Selecting the dog · A cat chases a dog. The dog is running.

~~~text
Gatu hole foyoimoma. Hupu taye.
(hole gatu (moma foyo))
(taye hupu)
Semantic input · (hole (tomi gatu) (moma foyo)) / (taye hupu)
⟦x1⟧ u1 Assert(A, B, (foyo°(x1) ∧ ∃x2:e.((gatu°(x2) ∧ hole°(x2, Topic(x1))))))
u2 Assert(B, A, taye°(x1))
⟦x1⟧ u1 Assert(A, B, (∃r1:e.(foyo(r1, x1)) ∧ ∃x2:e.((∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(hole(r3, x2, Topic(x1)))))))
u2 Assert(B, A, ∃r4:e.(taye(r4, x1)))
~~~

## Everyday life online

### 206　I study artificial intelligence

~~~text
wi hufa wenmoga
(hufa wi wenmoga)
Semantic input · (hufa wi (tomi wenmoga))
∃x1:e.((wenmoga°(x1) ∧ hufa°(wi°, x1)))
∃x1:e.((∃r1:e.(wenmoga(r1, x1)) ∧ ∃r2:e.(hufa(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 207　I use an AI system

~~~text
wi gula moganwe
(gula wi moganwe)
Semantic input · (gula wi (tomi moganwe))
∃x1:e.((moganwe°(x1) ∧ gula°(wi°, x1)))
∃x1:e.((∃r1:e.(moganwe(r1, x1)) ∧ ∃r2:e.(gula(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 208　An AI system generated two images

~~~text
moganwe wenpohe tuhaifagi
(wenpohe moganwe (fagi tuha))
Semantic input · (wenpohe (tomi moganwe) (leye tuha fagi))
∃x1:e.((moganwe°(x1) ∧ (card({x2 | (tuha°(x2) ∧ wenpohe°(x1, x2))}) = 2)))
∃x1:e.((∃r1:e.(moganwe(r1, x1)) ∧ (card({x2 | (∃r2:e.(tuha(r2, x2)) ∧ ∃r3:e.(wenpohe(r3, x1, x2)))}) = 2)))
~~~

### 209　I trained a language model with a dataset

~~~text
wi hemonhuhi fumanhemo bifonpihu
(hemonhuhi wi fumanhemo bifonpihu)
Semantic input · (hemonhuhi wi (tomi fumanhemo) (tomi bifonpihu))
∃x1:e.((fumanhemo°(x1) ∧ ∃x2:e.((bifonpihu°(x2) ∧ hemonhuhi°(wi°, x1, x2)))))
∃x1:e.((∃r1:e.(fumanhemo(r1, x1)) ∧ ∃x2:e.((∃r2:e.(bifonpihu(r2, x2)) ∧ ∃r3:e.(hemonhuhi(r3, ιv1:e.(∃r4:e.(wi(r4, v1))), x1, x2))))))
~~~

### 210　I ran a language model with a prompt

~~~text
wi hemongula fumanhemo hemonmeki
(hemongula wi fumanhemo hemonmeki)
Semantic input · (hemongula wi (tomi fumanhemo) (tomi hemonmeki))
∃x1:e.((fumanhemo°(x1) ∧ ∃x2:e.((hemonmeki°(x2) ∧ hemongula°(wi°, x1, x2)))))
∃x1:e.((∃r1:e.(fumanhemo(r1, x1)) ∧ ∃x2:e.((∃r2:e.(hemonmeki(r2, x2)) ∧ ∃r3:e.(hemongula(r3, ιv1:e.(∃r4:e.(wi(r4, v1))), x1, x2))))))
~~~

### 211　A chatbot sent me a private message

~~~text
degunwe pofa hidenmeki wi
(pofa degunwe hidenmeki wi)
Semantic input · (pofa (tomi degunwe) (tomi hidenmeki) wi)
∃x1:e.((degunwe°(x1) ∧ ∃x2:e.((hidenmeki°(x2) ∧ pofa°(x1, x2, wi°)))))
∃x1:e.((∃r1:e.(degunwe(r1, x1)) ∧ ∃x2:e.((∃r2:e.(hidenmeki(r2, x2)) ∧ ∃r3:e.(pofa(r3, x1, x2, ιv1:e.(∃r4:e.(wi(r4, v1)))))))))
~~~

### 212　I want a phone

~~~text
wi hawi polinwe
(hawi wi polinwe)
Semantic input · (hawi wi (hefa (tomi polinwe)))
hawi°(wi°, hefa°(λH1:N.(⟨∃x1:e.((polinwe°(x1) ∧ H1(x1)))⟩)))
∃r1:e.(hawi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(hefa(r3, λH1:N.(⟨∃x1:e.((∃r4:e.(polinwe(r4, x1)) ∧ H1(x1)))⟩), v2)))))
~~~

### 213　A phone is offline

~~~text
polinwe hubanheto
(hubanheto polinwe)
Semantic input · (hubanheto (tomi polinwe))
∃x1:e.((polinwe°(x1) ∧ hubanheto°(x1)))
∃x1:e.((∃r1:e.(polinwe(r1, x1)) ∧ ∃r2:e.(hubanheto(r2, x1))))
~~~

### 214　I logged into an account

~~~text
wi hubanmumu hubanpowa
(hubanmumu wi hubanpowa)
Semantic input · (hubanmumu wi (tomi hubanpowa))
∃x1:e.((hubanpowa°(x1) ∧ hubanmumu°(wi°, x1)))
∃x1:e.((∃r1:e.(hubanpowa(r1, x1)) ∧ ∃r2:e.(hubanmumu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 215　I search online for two files that may not exist

~~~text
wi hubankimi filaifagi
(hubankimi wi (fagi fila))
Semantic input · (hubankimi wi (hefa (leye fila fagi)))
hubankimi°(wi°, hefa°(λH1:N.(⟨(card({x1 | (fila°(x1) ∧ H1(x1))}) = 2)⟩)))
∃r1:e.(hubankimi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(hefa(r3, λH1:N.(⟨(card({x1 | (∃r4:e.(fila(r4, x1)) ∧ H1(x1))}) = 2)⟩), v2)))))
~~~

### 216　I downloaded an app

~~~text
wi hubanpati hekonya
(hubanpati wi hekonya)
Semantic input · (hubanpati wi (tomi hekonya))
∃x1:e.((hekonya°(x1) ∧ hubanpati°(wi°, x1)))
∃x1:e.((∃r1:e.(hekonya(r1, x1)) ∧ ∃r2:e.(hubanpati(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 217　I shared a photo with you

~~~text
wi hubandati posantuha yu
(hubandati wi posantuha yu)
Semantic input · (hubandati wi (tomi posantuha) yu)
∃x1:e.((posantuha°(x1) ∧ hubandati°(wi°, x1, yu°)))
∃x1:e.((∃r1:e.(posantuha(r1, x1)) ∧ ∃r2:e.(hubandati(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1, ιv2:e.(∃r4:e.(yu(r4, v2)))))))
~~~

### 218　I liked a post

~~~text
wi hubanbalu hubanmeki
(hubanbalu wi hubanmeki)
Semantic input · (hubanbalu wi (tomi hubanmeki))
∃x1:e.((hubanmeki°(x1) ∧ hubanbalu°(wi°, x1)))
∃x1:e.((∃r1:e.(hubanmeki(r1, x1)) ∧ ∃r2:e.(hubanbalu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 219　I attach a file

~~~text
wi filankihi fila
(filankihi wi fila)
Semantic input · (filankihi wi (tomi fila))
∃x1:e.((fila°(x1) ∧ filankihi°(wi°, x1)))
∃x1:e.((∃r1:e.(fila(r1, x1)) ∧ ∃r2:e.(filankihi(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 220　I sent you an email

~~~text
wi pofa hubanduhe yu
(pofa wi hubanduhe yu)
Semantic input · (pofa wi (tomi hubanduhe) yu)
∃x1:e.((hubanduhe°(x1) ∧ pofa°(wi°, x1, yu°)))
∃x1:e.((∃r1:e.(hubanduhe(r1, x1)) ∧ ∃r2:e.(pofa(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1, ιv2:e.(∃r4:e.(yu(r4, v2)))))))
~~~

### 221　I received a parcel

~~~text
wi pawa pofangafi
(pawa wi pofangafi)
Semantic input · (pawa wi (tomi pofangafi))
∃x1:e.((pofangafi°(x1) ∧ pawa°(wi°, x1)))
∃x1:e.((∃r1:e.(pofangafi(r1, x1)) ∧ ∃r2:e.(pawa(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 222　I rented a bicycle

~~~text
wi kalangula kakindoye
(kalangula wi kakindoye)
Semantic input · (kalangula wi (tomi kakindoye))
∃x1:e.((kakindoye°(x1) ∧ kalangula°(wi°, x1)))
∃x1:e.((∃r1:e.(kakindoye(r1, x1)) ∧ ∃r2:e.(kalangula(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 223　I am tired

~~~text
luhi fefe wi
(fefe luhi wi)
fefe°(λx1:e.(⟨luhi°(x1)⟩), wi°)
∃r1:e.(fefe(r1, λx1:e.(⟨∃r2:e.(luhi(r2, x1))⟩), ιv1:e.(∃r3:e.(wi(r3, v1)))))
~~~

### 224　You allow me to leave here

~~~text
yu pafa na wi haye kowa
(pafa yu (haye wi kowa))
pafa°(yu°, ⟨haye°(wi°, kowa°)⟩)
∃r1:e.(pafa(r1, ιv1:e.(∃r2:e.(yu(r2, v1))), ⟨∃r3:e.(haye(r3, ιv2:e.(∃r4:e.(wi(r4, v2))), ιv3:e.(∃r5:e.(kowa(r5, v3)))))⟩))
~~~

### 225　This is ten meters long

~~~text
bobe meyunbama na sihi mula
(meyunbama bobe (mula sihi))
meyunbama°(bobe°, meters(10))
∃r1:e.(meyunbama(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), meters(10)))
~~~

### 226　This is better than that

~~~text
bobe kasundesa belo
(kasundesa bobe belo)
kasundesa°(bobe°, belo°)
∃r1:e.(kasundesa(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), ιv2:e.(∃r3:e.(belo(r3, v2)))))
~~~

## Everyday phrases

### 227　I eat rice

~~~text
wi lufu mifa
(lufu wi mifa)
Semantic input · (lufu wi (tomi mifa))
∃x1:e.((mifa°(x1) ∧ lufu°(wi°, x1)))
∃x1:e.((∃r1:e.(mifa(r1, x1)) ∧ ∃r2:e.(lufu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 228　I eat fish

~~~text
wi lufu fisa
(lufu wi fisa)
Semantic input · (lufu wi (tomi fisa))
∃x1:e.((fisa°(x1) ∧ lufu°(wi°, x1)))
∃x1:e.((∃r1:e.(fisa(r1, x1)) ∧ ∃r2:e.(lufu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 229　I see a fork

~~~text
wi poda foku
(poda wi foku)
Semantic input · (poda wi (tomi foku))
∃x1:e.((foku°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(foku(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 230　I see food

~~~text
wi poda fude
(poda wi fude)
Semantic input · (poda wi (tomi fude))
∃x1:e.((fude°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(fude(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 231　A baby is asleep

~~~text
bebi biye
(biye bebi)
Semantic input · (biye (tomi bebi))
∃x1:e.((bebi°(x1) ∧ biye°(x1)))
∃x1:e.((∃r1:e.(bebi(r1, x1)) ∧ ∃r2:e.(biye(r2, x1))))
~~~

### 232　A bird is flying

~~~text
fuli fula
(fula fuli)
Semantic input · (fula (tomi fuli))
∃x1:e.((fuli°(x1) ∧ fula°(x1)))
∃x1:e.((∃r1:e.(fuli(r1, x1)) ∧ ∃r2:e.(fula(r2, x1))))
~~~

### 233　I see fire

~~~text
wi poda huwo
(poda wi huwo)
Semantic input · (poda wi (tomi huwo))
∃x1:e.((huwo°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(huwo(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 234　I am afraid of fire

~~~text
wi hapa huwo
(hapa wi huwo)
Semantic input · (hapa wi (tomi huwo))
∃x1:e.((huwo°(x1) ∧ hapa°(wi°, x1)))
∃x1:e.((∃r1:e.(huwo(r1, x1)) ∧ ∃r2:e.(hapa(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 235　I am ill

~~~text
wi bimu
(bimu wi)
bimu°(wi°)
∃r1:e.(bimu(r1, ιv1:e.(∃r2:e.(wi(r2, v1)))))
~~~

### 236　I imitate you

~~~text
wi mofa yu
(mofa wi yu)
mofa°(wi°, yu°)
∃r1:e.(mofa(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))
~~~

### 237　I see an image

~~~text
wi poda tuha
(poda wi tuha)
Semantic input · (poda wi (tomi tuha))
∃x1:e.((tuha°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(tuha(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 238　I read a law

~~~text
wi soma fali
(soma wi fali)
Semantic input · (soma wi (tomi fali))
∃x1:e.((fali°(x1) ∧ soma°(wi°, x1)))
∃x1:e.((∃r1:e.(fali(r1, x1)) ∧ ∃r2:e.(soma(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 239　I read a book

~~~text
wi soma buku
(soma wi buku)
Semantic input · (soma wi (tomi buku))
∃x1:e.((buku°(x1) ∧ soma°(wi°, x1)))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(soma(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 240　I read a dictionary

~~~text
wi soma katanbuku
(soma wi katanbuku)
Semantic input · (soma wi (tomi katanbuku))
∃x1:e.((katanbuku°(x1) ∧ soma°(wi°, x1)))
∃x1:e.((∃r1:e.(katanbuku(r1, x1)) ∧ ∃r2:e.(soma(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 241　I eat an apple

~~~text
wi lufu mela
(lufu wi mela)
Semantic input · (lufu wi (tomi mela))
∃x1:e.((mela°(x1) ∧ lufu°(wi°, x1)))
∃x1:e.((∃r1:e.(mela(r1, x1)) ∧ ∃r2:e.(lufu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 242　I hug you

~~~text
wi hufi yu
(hufi wi yu)
hufi°(wi°, yu°)
∃r1:e.(hufi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))
~~~

### 243　I see a wall

~~~text
wi poda kabe
(poda wi kabe)
Semantic input · (poda wi (tomi kabe))
∃x1:e.((kabe°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(kabe(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 244　A book is heavy

~~~text
buku hebi
(hebi buku)
Semantic input · (hebi (tomi buku))
∃x1:e.((buku°(x1) ∧ hebi°(x1)))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(hebi(r2, x1))))
~~~

### 245　I hear the wind

~~~text
wi gumo huwa
(gumo wi huwa)
Semantic input · (gumo wi (tomi huwa))
∃x1:e.((huwa°(x1) ∧ gumo°(wi°, x1)))
∃x1:e.((∃r1:e.(huwa(r1, x1)) ∧ ∃r2:e.(gumo(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 246　I see a leaf

~~~text
wi poda hulu
(poda wi hulu)
Semantic input · (poda wi (tomi hulu))
∃x1:e.((hulu°(x1) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(hulu(r1, x1)) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

## Combining properties

### 247　A beautiful black cat eats a small yellow fish

~~~text
gatu beke kuma desu ni lufu na fisa beke gelo tila
Restored groups · na gatu beke kuma desu ni lufu na fisa beke gelo tila ni
(lufu (beke gatu kuma desu) (beke fisa gelo tila))
Semantic input · (lufu (tomi (beke (beke gatu kuma) desu)) (tomi (beke (beke fisa gelo) tila)))
∃x1:e.((((gatu°(x1) ∧ kuma°(x1)) ∧ desu°(x1)) ∧ ∃x2:e.((((fisa°(x2) ∧ gelo°(x2)) ∧ tila°(x2)) ∧ lufu°(x1, x2)))))
∃x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kuma(r2, x1))) ∧ ∃r3:e.(desu(r3, x1))) ∧ ∃x2:e.((((∃r4:e.(fisa(r4, x2)) ∧ ∃r5:e.(gelo(r5, x2))) ∧ ∃r6:e.(tila(r6, x2))) ∧ ∃r7:e.(lufu(r7, x1, x2))))))
~~~

### 248　A black cat is asleep with two properties joined by beke

~~~text
gatu beke kuma ni biye
Restored groups · na gatu beke kuma ni biye
(biye (beke gatu kuma))
Semantic input · (biye (tomi (beke gatu kuma)))
∃x1:e.(((gatu°(x1) ∧ kuma°(x1)) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kuma(r2, x1))) ∧ ∃r3:e.(biye(r3, x1))))
~~~

### 249　A black cat is asleep with the same properties joined by fupe

~~~text
gatu fupe kuma ni biye
Restored groups · na gatu fupe kuma ni biye
(biye (fupe gatu kuma))
Semantic input · (biye (tomi (fupe gatu kuma)))
∃x1:e.(((gatu°(x1) ∧ kuma°(x1)) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kuma(r2, x1))) ∧ ∃r3:e.(biye(r3, x1))))
~~~

### 250　A beautiful black cat I see is asleep

~~~text
gatu beke kuma desu na wi poda ni ni biye
Restored groups · na gatu beke kuma desu na wi poda ni ni biye
(biye (beke gatu kuma desu (poda wi)))
Semantic input · (biye (tomi (beke (beke (beke gatu kuma) desu) (poda wi))))
∃x1:e.(((((gatu°(x1) ∧ kuma°(x1)) ∧ desu°(x1)) ∧ poda°(wi°, x1)) ∧ biye°(x1)))
∃x1:e.(((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kuma(r2, x1))) ∧ ∃r3:e.(desu(r3, x1))) ∧ ∃r4:e.(poda(r4, ιv1:e.(∃r5:e.(wi(r5, v1))), x1))) ∧ ∃r6:e.(biye(r6, x1))))
~~~

### 251　Every beautiful black cat is asleep

~~~text
gatu beke kuma desu ni tehu biye
Restored groups · na gatu beke kuma desu ni tehu biye
(tehu (beke gatu kuma desu) biye)
Semantic input · (tehu (beke (beke gatu kuma) desu) biye)
∀x1:e.((((gatu°(x1) ∧ kuma°(x1)) ∧ desu°(x1)) → biye°(x1)))
∀x1:e.((((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kuma(r2, x1))) ∧ ∃r3:e.(desu(r3, x1))) → ∃r4:e.(biye(r4, x1))))
~~~

## Multiple arguments

### 252　One subject with three objects

~~~text
wi bupu lufu mela puse wo soma buku
(bupu wi lufu mela puse wo soma buku)
Semantic input · (bupu wi lufu (tomi mela) puse (tomi wo) soma (tomi buku))
((∃x1:e.((mela°(x1) ∧ lufu°(wi°, x1))) ∧ ∃x2:e.((wo°(x2) ∧ puse°(wi°, x2)))) ∧ ∃x3:e.((buku°(x3) ∧ soma°(wi°, x3))))
((∃x1:e.((∃r1:e.(mela(r1, x1)) ∧ ∃r2:e.(lufu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1)))) ∧ ∃x2:e.((∃r4:e.(wo(r4, x2)) ∧ ∃r5:e.(puse(r5, ιv2:e.(∃r6:e.(wi(r6, v2))), x2))))) ∧ ∃x3:e.((∃r7:e.(buku(r7, x3)) ∧ ∃r8:e.(soma(r8, ιv3:e.(∃r9:e.(wi(r9, v3))), x3)))))
~~~

### 253　Exactly one person both reads a book and drinks water

~~~text
yeufako bupu soma buku puse wo
(bupu (fako ye) soma buku puse wo)
Semantic input · (bupu (fako ye) soma (tomi buku) puse (tomi wo))
∃!x1:e.((ye°(x1) ∧ (∃x2:e.((buku°(x2) ∧ soma°(x1, x2))) ∧ ∃x3:e.((wo°(x3) ∧ puse°(x1, x3))))))
∃!x1:e.((∃r1:e.(ye(r1, x1)) ∧ (∃x2:e.((∃r2:e.(buku(r2, x2)) ∧ ∃r3:e.(soma(r3, x1, x2)))) ∧ ∃x3:e.((∃r4:e.(wo(r4, x3)) ∧ ∃r5:e.(puse(r5, x1, x3)))))))
~~~

### 254　Three relations between the same two people

~~~text
wi na poda bigu hufi mofa ni yu
((bigu poda hufi mofa) wi yu)
Semantic input · ((bigu (bigu poda hufi) mofa) wi yu)
((poda°(wi°, yu°) ∧ hufi°(wi°, yu°)) ∧ mofa°(wi°, yu°))
((∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2))))) ∧ ∃r4:e.(hufi(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(yu(r6, v4)))))) ∧ ∃r7:e.(mofa(r7, ιv5:e.(∃r8:e.(wi(r8, v5))), ιv6:e.(∃r9:e.(yu(r9, v6))))))
~~~

### 255　I see or hug you

~~~text
wi na poda bife hufi ni yu
((bife poda hufi) wi yu)
(poda°(wi°, yu°) ∨ hufi°(wi°, yu°))
(∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2))))) ∨ ∃r4:e.(hufi(r4, ιv3:e.(∃r5:e.(wi(r5, v3))), ιv4:e.(∃r6:e.(yu(r6, v4))))))
~~~

### 256　This is a cat, fish or bird

~~~text
bobe na gatu befu fisa fuli
((befu gatu fisa fuli) bobe)
Semantic input · ((befu (befu gatu fisa) fuli) bobe)
((gatu°(bobe°) ∨ fisa°(bobe°)) ∨ fuli°(bobe°))
((∃r1:e.(gatu(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))))) ∨ ∃r3:e.(fisa(r3, ιv2:e.(∃r4:e.(bobe(r4, v2)))))) ∨ ∃r5:e.(fuli(r5, ιv3:e.(∃r6:e.(bobe(r6, v3))))))
~~~

### 257　Three propositions hold together

~~~text
wi biye ni sala na yu lafi ni na bobe mamo
Restored groups · na wi biye ni sala na yu lafi ni na bobe mamo ni
(sala (biye wi) (lafi yu) (mamo bobe))
Semantic input · (sala (sala (biye wi) (lafi yu)) (mamo bobe))
((biye°(wi°) ∧ lafi°(yu°)) ∧ mamo°(bobe°))
((∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))))) ∧ ∃r3:e.(lafi(r3, ιv2:e.(∃r4:e.(yu(r4, v2)))))) ∧ ∃r5:e.(mamo(r5, ιv3:e.(∃r6:e.(bobe(r6, v3))))))
~~~

### 258　At least one proposition holds

~~~text
wi biye ni boma na yu lafi ni na bobe mamo
Restored groups · na wi biye ni boma na yu lafi ni na bobe mamo ni
(boma (biye wi) (lafi yu) (mamo bobe))
Semantic input · (boma (boma (biye wi) (lafi yu)) (mamo bobe))
((biye°(wi°) ∨ lafi°(yu°)) ∨ mamo°(bobe°))
((∃r1:e.(biye(r1, ιv1:e.(∃r2:e.(wi(r2, v1))))) ∨ ∃r3:e.(lafi(r3, ιv2:e.(∃r4:e.(yu(r4, v2)))))) ∨ ∃r5:e.(mamo(r5, ιv3:e.(∃r6:e.(bobe(r6, v3))))))
~~~

### 259　Adding three numbers

~~~text
tame sado fagi kayo ni losa na fagi guge kayo
Restored groups · na tame sado fagi kayo ni losa na fagi guge kayo ni
(losa (sado tame fagi kayo) (guge fagi kayo))
Semantic input · (losa (sado (sado tame fagi) kayo) (guge fagi kayo))
(((1 + 2) + 3) = (2 × 3))
~~~

### 260　Multiplying three numbers

~~~text
fagi guge kayo sahu ni losa na fagi lali sahu
Restored groups · na fagi guge kayo sahu ni losa na fagi lali sahu ni
(losa (guge fagi kayo sahu) (lali fagi sahu))
Semantic input · (losa (guge (guge fagi kayo) sahu) (lali fagi sahu))
(((2 × 3) × 4) = 24)
~~~

### 261　Three numbers in increasing order

~~~text
tame dasi fagi kayo
(dasi tame fagi kayo)
((1 < 2) ∧ (2 < 3))
~~~

### 262　Mixed adjacent comparisons

~~~text
tame seyu fagi dasi kayo
(seyu tame fagi dasi kayo)
((1 ≤ 2) ∧ (2 < 3))
~~~

### 263　Three pairwise distinct values

~~~text
tame teyo fagi kayo
(teyo tame fagi kayo)
(((1 ≠ 2) ∧ (1 ≠ 3)) ∧ (2 ≠ 3))
~~~

### 264　Enumerate a set and count its elements

~~~text
tame sayo fagi kayo ni sulo ni losa kayo
Restored groups · na na tame sayo fagi kayo ni sulo ni losa kayo
(losa (sulo (sayo tame fagi kayo)) kayo)
Semantic input · (losa (sulo (mewe (mewe (sayo tame) (sayo fagi)) (sayo kayo))) kayo)
(card(((singleton(1) ∪ singleton(2)) ∪ singleton(3))) = 3)
~~~

### 265　Three equal values

~~~text
fagi losa na tame sado tame ni na sahu tayu fagi
(losa fagi (sado tame tame) (tayu sahu fagi))
((2 = (1 + 1)) ∧ ((1 + 1) = (4 − 2)))
~~~

## Instances and counting

### 266　The tool and place of one opening

~~~text
wi mumu bobe ni meba fubu belo ni meba fudo kowa
Restored groups · na na wi mumu bobe ni meba fubu belo ni meba fudo kowa
(meba (meba (mumu wi bobe) fubu belo) fudo kowa)
∃r1:e.(((mumu(r1, wi°, bobe°) ∧ fubu°(r1, belo°)) ∧ fudo°(r1, kowa°)))
∃r1:e.(((mumu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ∃r4:e.(fubu(r4, r1, ιv3:e.(∃r5:e.(belo(r5, v3)))))) ∧ ∃r6:e.(fudo(r6, r1, ιv4:e.(∃r7:e.(kowa(r7, v4)))))))
~~~

### 267　Opening a box deliberately

~~~text
wi mumu bobe ni fohi mumo
Restored groups · na wi mumu bobe ni fohi mumo
(fohi (mumu wi bobe) mumo)
∃r1:e.((mumu(r1, wi°, bobe°) ∧ mumo°(r1)))
∃r1:e.((mumu(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))) ∧ ∃r4:e.(mumo(r4, r1))))
~~~

### 268　Opening a box exactly twice

~~~text
wi mumu bobe ni gami ni fagi mahe
Restored groups · na na wi mumu bobe ni gami ni fagi mahe
(fagi (gami (mumu wi bobe)) mahe)
Semantic input · (leye (gami (mumu wi bobe)) fagi mahe)
(card({x1 | (mumu(x1, wi°, bobe°) ∧ (x1 = x1))}) = 2)
(card({x1 | (mumu(x1, ιv1:e.(∃r1:e.(wi(r1, v1))), ιv2:e.(∃r2:e.(bobe(r2, v2)))) ∧ (x1 = x1))}) = 2)
~~~

## Modifiers and comparison

### 269　I see a former president

~~~text
wi poda bopiumese
(poda wi (mese bopi))
Semantic input · (poda wi (tomi (mese bopi)))
∃x1:e.((PRE[@[Prior(S)](bopi°(x1))](@[S](¬(bopi°(x1)))) ∧ poda°(wi°, x1)))
∃x1:e.((PRE[@[Prior(S)](∃r1:e.(bopi(r1, x1)))](@[S](¬(∃r2:e.(bopi(r2, x1))))) ∧ ∃r3:e.(poda(r3, ιv1:e.(∃r4:e.(wi(r4, v1))), x1))))
~~~

### 270　A former president is asleep

~~~text
bopi mese ni biye
Restored groups · na bopi mese ni biye
(biye (mese bopi))
Semantic input · (biye (tomi (mese bopi)))
∃x1:e.((PRE[@[Prior(S)](bopi°(x1))](@[S](¬(bopi°(x1)))) ∧ biye°(x1)))
∃x1:e.((PRE[@[Prior(S)](∃r1:e.(bopi(r1, x1)))](@[S](¬(∃r2:e.(bopi(r2, x1))))) ∧ ∃r3:e.(biye(r3, x1))))
~~~

### 271　It is no longer the case that a president is asleep

~~~text
bopi biye ni mese
Restored groups · na bopi biye ni mese
(mese (biye bopi))
Semantic input · (mese (biye (tomi bopi)))
PRE[@[Prior(S)](∃x1:e.((bopi°(x1) ∧ biye°(x1))))](@[S](¬(∃x2:e.((bopi°(x2) ∧ biye°(x2))))))
PRE[@[Prior(S)](∃x1:e.((∃r1:e.(bopi(r1, x1)) ∧ ∃r2:e.(biye(r2, x1)))))](@[S](¬(∃x2:e.((∃r3:e.(bopi(r3, x2)) ∧ ∃r4:e.(biye(r4, x2)))))))
~~~

### 272　I see someone who has been president

~~~text
wi poda na bopi febi
(poda wi (febi bopi))
Semantic input · (poda wi (tomi (febi bopi)))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](bopi°(x1)))) ∧ poda°(wi°, x1)))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r1:e.(bopi(r1, x1))))) ∧ ∃r2:e.(poda(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 273　I see someone you believe to be president

~~~text
wi poda na bopi na yu luda
(poda wi ((luda yu) bopi))
Semantic input · (poda wi (tomi ((luda yu) bopi)))
∃x1:e.((luda°(yu°, ⟨bopi°(x1)⟩) ∧ poda°(wi°, x1)))
∃x1:e.((∃r1:e.(luda(r1, ιv1:e.(∃r2:e.(yu(r2, v1))), ⟨∃r3:e.(bopi(r3, x1))⟩)) ∧ ∃r4:e.(poda(r4, ιv2:e.(∃r5:e.(wi(r5, v2))), x1))))
~~~

### 274　Someone or something I once saw is asleep

~~~text
wi poda ni febi ni biye
Restored groups · na na wi poda ni febi ni biye
(biye (febi (poda wi)))
Semantic input · (biye (tomi (febi (poda wi))))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](poda°(wi°, x1)))) ∧ biye°(x1)))
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∃r1:e.(poda(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), x1))))) ∧ ∃r3:e.(biye(r3, x1))))
~~~

### 275　A cat that is small for a cat is asleep

~~~text
gatu kapi tila ni biye
Restored groups · na gatu kapi tila ni biye
(biye (kapi gatu tila))
Semantic input · (biye (tomi (kapi gatu tila)))
∃x1:e.(((gatu°(x1) ∧ kado°(λx2:e.(⟨gatu°(x2)⟩), λx3:e.(⟨tila°(x3)⟩), x1)) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ∃r2:e.(kado(r2, λx2:e.(⟨∃r3:e.(gatu(r3, x2))⟩), λx3:e.(⟨∃r4:e.(tila(r4, x3))⟩), x1))) ∧ ∃r5:e.(biye(r5, x1))))
~~~

### 276　This person does well by a doctor’s standards

~~~text
bobe na mopa kado kasu
((kado mopa kasu) bobe)
kado°(λx1:e.(⟨mopa°(x1)⟩), λx2:e.(⟨kasu°(x2)⟩), bobe°)
∃r1:e.(kado(r1, λx1:e.(⟨∃r2:e.(mopa(r2, x1))⟩), λx2:e.(⟨∃r3:e.(kasu(r3, x2))⟩), ιv1:e.(∃r4:e.(bobe(r4, v1)))))
~~~

### 277　This is an excellent doctor

~~~text
bobe na mopa kapi na kasu fefe
((kapi mopa (fefe kasu)) bobe)
(mopa°(bobe°) ∧ kado°(λx1:e.(⟨mopa°(x1)⟩), λx2:e.(⟨fefe°(λx3:e.(⟨kasu°(x3)⟩), x2)⟩), bobe°))
(∃r1:e.(mopa(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))))) ∧ ∃r3:e.(kado(r3, λx1:e.(⟨∃r4:e.(mopa(r4, x1))⟩), λx2:e.(⟨∃r5:e.(fefe(r5, λx3:e.(⟨∃r6:e.(kasu(r6, x3))⟩), x2))⟩), ιv2:e.(∃r7:e.(bobe(r7, v2))))))
~~~

### 278　This one is smaller than that one

~~~text
bobe na tila degi ni belo
((degi tila) bobe belo)
degi°(λx1:e.(⟨tila°(x1)⟩), bobe°, belo°)
∃r1:e.(degi(r1, λx1:e.(⟨∃r2:e.(tila(r2, x1))⟩), ιv1:e.(∃r3:e.(bobe(r3, v1))), ιv2:e.(∃r4:e.(belo(r4, v2)))))
~~~

### 279　Exactly one cat ranks first in size

~~~text
gatu depo desa ni fako mahe
Restored groups · na gatu depo desa ni fako mahe
(fako (depo gatu desa) mahe)
∃!x1:e.(((gatu°(x1) ∧ ¬(∃x2:e.((gatu°(x2) ∧ desa°(x2, x1))))) ∧ (x1 = x1)))
∃!x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ¬(∃x2:e.((∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(desa(r3, x2, x1)))))) ∧ (x1 = x1)))
~~~

### 280　Exactly one of the largest cats is asleep

~~~text
gatu depo desa ni fako ni biye
Restored groups · na na gatu depo desa ni fako ni biye
(biye (fako (depo gatu desa)))
∃!x1:e.(((gatu°(x1) ∧ ¬(∃x2:e.((gatu°(x2) ∧ desa°(x2, x1))))) ∧ biye°(x1)))
∃!x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ¬(∃x2:e.((∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(desa(r3, x2, x1)))))) ∧ ∃r4:e.(biye(r4, x1))))
~~~

### 281　One of the smallest cats is asleep

~~~text
gatu depo na tila degi ni ni biye
Restored groups · na gatu depo na tila degi ni ni biye
(biye (depo gatu (degi tila)))
Semantic input · (biye (tomi (depo gatu (degi tila))))
∃x1:e.(((gatu°(x1) ∧ ¬(∃x2:e.((gatu°(x2) ∧ degi°(λx3:e.(⟨tila°(x3)⟩), x2, x1))))) ∧ biye°(x1)))
∃x1:e.(((∃r1:e.(gatu(r1, x1)) ∧ ¬(∃x2:e.((∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(degi(r3, λx3:e.(⟨∃r4:e.(tila(r4, x3))⟩), x2, x1)))))) ∧ ∃r5:e.(biye(r5, x1))))
~~~

### 282　People call this person a doctor

~~~text
bobe na mopa piba
((piba mopa) bobe)
piba°(λx1:e.(⟨mopa°(x1)⟩), bobe°)
∃r1:e.(piba(r1, λx1:e.(⟨∃r2:e.(mopa(r2, x1))⟩), ιv1:e.(∃r3:e.(bobe(r3, v1)))))
~~~

### 283　This person holds the title of doctor

~~~text
bobe na mopa titu
((titu mopa) bobe)
titu°(λx1:e.(⟨mopa°(x1)⟩), bobe°)
∃r1:e.(titu(r1, λx1:e.(⟨∃r2:e.(mopa(r2, x1))⟩), ιv1:e.(∃r3:e.(bobe(r3, v1)))))
~~~

### 284　This person poses as a doctor

~~~text
bobe na mopa boga
((boga mopa) bobe)
boga°(λx1:e.(⟨mopa°(x1)⟩), bobe°)
∃r1:e.(boga(r1, λx1:e.(⟨∃r2:e.(mopa(r2, x1))⟩), ιv1:e.(∃r3:e.(bobe(r3, v1)))))
~~~

### 285　This person is suspected of murder

~~~text
bobe na kosanpehi duba
((duba kosanpehi) bobe)
duba°(⟨kosanpehi°(bobe°)⟩)
∃r2:e.(duba(r2, ⟨∃r3:e.(kosanpehi(r3, ιv1:e.(∃r1:e.(bobe(r1, v1)))))⟩))
~~~

### 286　I see a replica that is not a real gun

~~~text
wi poda na na gike kipo ni bewi gike
(poda wi (bewi (kipo gike) gike))
Semantic input · (poda wi (tomi (bewi (kipo gike) gike)))
∃x1:e.(((kipo°(λx2:e.(⟨gike°(x2)⟩), x1) ∧ ¬(gike°(x1))) ∧ poda°(wi°, x1)))
∃x1:e.(((∃r1:e.(kipo(r1, λx2:e.(⟨∃r2:e.(gike(r2, x2))⟩), x1)) ∧ ¬(∃r3:e.(gike(r3, x1)))) ∧ ∃r4:e.(poda(r4, ιv1:e.(∃r5:e.(wi(r5, v1))), x1))))
~~~

### 287　In this story a cat is asleep

~~~text
bobe fobi na gatu biye
(fobi bobe (biye gatu))
Semantic input · (fobi bobe (biye (tomi gatu)))
fobi°(bobe°, ⟨∃x1:e.((gatu°(x1) ∧ biye°(x1)))⟩)
∃r1:e.(fobi(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), ⟨∃x1:e.((∃r3:e.(gatu(r3, x1)) ∧ ∃r4:e.(biye(r4, x1))))⟩))
~~~

### 288　I am a doctor in this story

~~~text
wi na mopa na bobe fobi
(((fobi bobe) mopa) wi)
fobi°(bobe°, ⟨mopa°(wi°)⟩)
∃r2:e.(fobi(r2, ιv2:e.(∃r3:e.(bobe(r3, v2))), ⟨∃r4:e.(mopa(r4, ιv1:e.(∃r1:e.(wi(r1, v1)))))⟩))
~~~

## Abstract relations

### 289　A letter has something to do with you

~~~text
duhe gahi yu
(gahi duhe yu)
Semantic input · (gahi (tomi duhe) yu)
∃x1:e.((duhe°(x1) ∧ gahi°(x1, yu°)))
∃x1:e.((∃r1:e.(duhe(r1, x1)) ∧ ∃r2:e.(gahi(r2, x1, ιv1:e.(∃r3:e.(yu(r3, v1)))))))
~~~

### 290　A letter is about you

~~~text
duhe topo yu
(topo duhe yu)
Semantic input · (topo (tomi duhe) yu)
∃x1:e.((duhe°(x1) ∧ topo°(x1, yu°)))
∃x1:e.((∃r1:e.(duhe(r1, x1)) ∧ ∃r2:e.(topo(r2, x1, ιv1:e.(∃r3:e.(yu(r3, v1)))))))
~~~

### 291　A book is about cats

~~~text
buku topo na gatu sila
(topo buku (sila gatu))
Semantic input · (topo (tomi buku) (sila gatu))
∃x1:e.((buku°(x1) ∧ topo°(x1, sila°(λx2:e.(⟨gatu°(x2)⟩)))))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(topo(r2, x1, ιv1:e.(∃r3:e.(sila(r3, λx2:e.(⟨∃r4:e.(gatu(r4, x2))⟩), v1)))))))
~~~

### 292　I read a book about a particular cat

~~~text
wi soma na buku fike topo na gatu tomi
(soma wi (fike buku topo (tomi gatu)))
Semantic input · (soma wi (tomi (fike buku topo (tomi gatu))))
∃x1:e.(((buku°(x1) ∧ ∃x2:e.((gatu°(x2) ∧ topo°(x1, x2)))) ∧ soma°(wi°, x1)))
∃x1:e.(((∃r1:e.(buku(r1, x1)) ∧ ∃x2:e.((∃r2:e.(gatu(r2, x2)) ∧ ∃r3:e.(topo(r3, x1, x2))))) ∧ ∃r4:e.(soma(r4, ιv1:e.(∃r5:e.(wi(r5, v1))), x1))))
~~~

### 293　I read a book related to you

~~~text
wi soma na buku beke na yu gahi
(soma wi (beke buku (gahi yu)))
Semantic input · (soma wi (tomi (beke buku (gahi yu))))
∃x1:e.(((buku°(x1) ∧ gahi°(yu°, x1)) ∧ soma°(wi°, x1)))
∃x1:e.(((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(gahi(r2, ιv1:e.(∃r3:e.(yu(r3, v1))), x1))) ∧ ∃r4:e.(soma(r4, ιv2:e.(∃r5:e.(wi(r5, v2))), x1))))
~~~

### 294　This entry corresponds to that one

~~~text
bobe pewe belo
(pewe bobe belo)
pewe°(bobe°, belo°)
∃r1:e.(pewe(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), ιv2:e.(∃r3:e.(belo(r3, v2)))))
~~~

### 295　A key is paired with a lock

~~~text
lokanya pewe loka
(pewe lokanya loka)
Semantic input · (pewe (tomi lokanya) (tomi loka))
∃x1:e.((lokanya°(x1) ∧ ∃x2:e.((loka°(x2) ∧ pewe°(x1, x2)))))
∃x1:e.((∃r1:e.(lokanya(r1, x1)) ∧ ∃x2:e.((∃r2:e.(loka(r2, x2)) ∧ ∃r3:e.(pewe(r3, x1, x2))))))
~~~

### 296　A lamp depends on a battery

~~~text
lilu dipe kube
(dipe lilu kube)
Semantic input · (dipe (tomi lilu) (tomi kube))
∃x1:e.((lilu°(x1) ∧ ∃x2:e.((kube°(x2) ∧ dipe°(x1, x2)))))
∃x1:e.((∃r1:e.(lilu(r1, x1)) ∧ ∃x2:e.((∃r2:e.(kube(r2, x2)) ∧ ∃r3:e.(dipe(r3, x1, x2))))))
~~~

### 297　The weather affects me

~~~text
dimo feta wi
(feta dimo wi)
Semantic input · (feta (tomi dimo) wi)
∃x1:e.((dimo°(x1) ∧ feta°(x1, wi°)))
∃x1:e.((∃r1:e.(dimo(r1, x1)) ∧ ∃r2:e.(feta(r2, x1, ιv1:e.(∃r3:e.(wi(r3, v1)))))))
~~~

### 298　I belong to a group

~~~text
wi mebu pihu
(mebu wi pihu)
Semantic input · (mebu wi (tomi pihu))
∃x1:e.((pihu°(x1) ∧ mebu°(wi°, x1)))
∃x1:e.((∃r1:e.(pihu(r1, x1)) ∧ ∃r2:e.(mebu(r2, ιv1:e.(∃r3:e.(wi(r3, v1))), x1))))
~~~

### 299　I represent you

~~~text
wi dele yu
(dele wi yu)
dele°(wi°, yu°)
∃r1:e.(dele(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(yu(r3, v2)))))
~~~

### 300　The form gatu denotes the concept of a cat

~~~text
egatu lebe na gatu sila
(lebe Text("gatu") (sila gatu))
lebe°(Text("gatu"), sila°(λx1:e.(⟨gatu°(x1)⟩)))
∃r1:e.(lebe(r1, Text("gatu"), ιv1:e.(∃r2:e.(sila(r2, λx1:e.(⟨∃r3:e.(gatu(r3, x1))⟩), v1)))))
Written · 「gatu」 lebe na gatu sila ni
Spoken · egatu lebe na gatu sila ni
~~~

### 301　This belongs to me

~~~text
bobe na dofi tife ni wi
((tife dofi) bobe wi)
dofi°(wi°, bobe°)
∃r1:e.(dofi(r1, ιv1:e.(∃r2:e.(wi(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))
~~~

### 302　This is a cat

~~~text
bobe gatu
(gatu bobe)
gatu°(bobe°)
∃r1:e.(gatu(r1, ιv1:e.(∃r2:e.(bobe(r2, v1)))))
~~~

### 303　The set of cats is a subset of the set of animals

~~~text
gatu huko ni toho na luwo huko
Restored groups · na gatu huko ni toho na luwo huko ni
(toho (huko gatu) (huko luwo))
({x1 | gatu°(x1)} ⊆ {x2 | luwo°(x2)})
({x1 | ∃r1:e.(gatu(r1, x1))} ⊆ {x2 | ∃r2:e.(luwo(r2, x2))})
~~~

### 304　The set {1, 2} contains the element 2

~~~text
tame sayo fagi ni na teha tife ni fagi
Restored groups · na tame sayo fagi ni na teha tife ni fagi
((tife teha) (sayo tame fagi) fagi)
Semantic input · ((tife teha) (mewe (sayo tame) (sayo fagi)) fagi)
(2 ∈ (singleton(1) ∪ singleton(2)))
~~~

### 305　This set includes that set, possibly as an equal

~~~text
bobe na toho tife ni belo
((tife toho) bobe belo)
(belo° ⊆ bobe°)
(ιv1:e.(∃r1:e.(belo(r1, v1))) ⊆ ιv2:e.(∃r2:e.(bobe(r2, v2))))
~~~

### 306　This contains a book

~~~text
bobe na kamu tife ni buku
((tife kamu) bobe buku)
Semantic input · ((tife kamu) bobe (tomi buku))
∃x1:e.((buku°(x1) ∧ kamu°(x1, bobe°)))
∃x1:e.((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(kamu(r2, x1, ιv1:e.(∃r3:e.(bobe(r3, v1)))))))
~~~

### 307　This whole includes that component

~~~text
bobe na suwi tife ni belo
((tife suwi) bobe belo)
suwi°(belo°, bobe°)
∃r1:e.(suwi(r1, ιv1:e.(∃r2:e.(belo(r2, v1))), ιv2:e.(∃r3:e.(bobe(r3, v2)))))
~~~

### 308　This is made mainly of wood

~~~text
bobe na lida mahi
((mahi lida) bobe)
mahi°(λx1:e.(⟨lida°(x1)⟩), bobe°)
∃r1:e.(mahi(r1, λx1:e.(⟨∃r2:e.(lida(r2, x1))⟩), ιv1:e.(∃r3:e.(bobe(r3, v1)))))
~~~

### 309　This group consists of you and me

~~~text
bobe na mebu tife ni ni huko ni losa na wi sayo yu
Restored groups · na na bobe na mebu tife ni ni huko ni losa na wi sayo yu ni
(losa (huko ((tife mebu) bobe)) (sayo wi yu))
Semantic input · (losa (huko ((tife mebu) bobe)) (mewe (sayo wi) (sayo yu)))
({x1 | mebu°(x1, bobe°)} = (singleton(wi°) ∪ singleton(yu°)))
({x1 | ∃r1:e.(mebu(r1, x1, ιv1:e.(∃r2:e.(bobe(r2, v1)))))} = (singleton(ιv2:e.(∃r3:e.(wi(r3, v2)))) ∪ singleton(ιv3:e.(∃r4:e.(yu(r4, v3))))))
~~~

### 310　At this level the unit consists of just the lamp and the battery

~~~text
bobe na suwi tife ni ni huko ni losa na na lilu gaya ni sayo na kube gaya
Restored groups · na na bobe na suwi tife ni ni huko ni losa na na lilu gaya ni sayo na kube gaya ni ni
(losa (huko ((tife suwi) bobe)) (sayo (gaya lilu) (gaya kube)))
Semantic input · (losa (huko ((tife suwi) bobe)) (mewe (sayo (gaya lilu)) (sayo (gaya kube))))
({x1 | suwi°(x1, bobe°)} = (singleton(ιx2:e.(lilu°(x2))) ∪ singleton(ιx3:e.(kube°(x3)))))
({x1 | ∃r1:e.(suwi(r1, x1, ιv1:e.(∃r2:e.(bobe(r2, v1)))))} = (singleton(ιx2:e.(∃r3:e.(lilu(r3, x2)))) ∪ singleton(ιx3:e.(∃r4:e.(kube(r4, x3))))))
~~~

### 311　I read a book about you

~~~text
wi soma na buku beke na yu na topo tife
(soma wi (beke buku ((tife topo) yu)))
Semantic input · (soma wi (tomi (beke buku ((tife topo) yu))))
∃x1:e.(((buku°(x1) ∧ topo°(x1, yu°)) ∧ soma°(wi°, x1)))
∃x1:e.(((∃r1:e.(buku(r1, x1)) ∧ ∃r2:e.(topo(r2, x1, ιv1:e.(∃r3:e.(yu(r3, v1)))))) ∧ ∃r4:e.(soma(r4, ιv2:e.(∃r5:e.(wi(r5, v2))), x1))))
~~~

### 312　This concerns the claim that I am asleep and leaves it open

~~~text
bobe topo na na wi biye ni kahe
(topo bobe (kahe (biye wi)))
topo°(bobe°, kahe°(⟨biye°(wi°)⟩))
∃r1:e.(topo(r1, ιv1:e.(∃r2:e.(bobe(r2, v1))), ιv2:e.(∃r3:e.(kahe(r3, ⟨∃r4:e.(biye(r4, ιv3:e.(∃r5:e.(wi(r5, v3)))))⟩, v2)))))
~~~
