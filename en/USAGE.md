# Suli · Usage by word

[Dictionary](LEXICON.md) · [Parser](Suli.html)

Strict checking with fragments allowed. Examples use logic and math. Conversations add speech and alternate speakers. ° suppresses a local instance.

## Personal pronouns

| Word | Code or template | Input | Output |
|---|---|---|---|
| wi | hereI | wi | A |
| yu | hereYou | yu | B |
| hiyu | hereWe | hiyu | Inclusive(A, B) |
| hiwi | hereExclusive | hiwi | Exclusive(A, B) |
| huyu | hereYouPlural | huyu | YouPlural(B) |

## Variables, binding and anaphora

| Word | Code or template | Input | Output |
|---|---|---|---|
| hupu | previous | wi poda gatu. hupu biye. | ∃x1:e.(((gatu°(x1) ∧ poda°(wi°, x1)) ∧ biye°(x1))) |
| hoti | var | ye tehu na hoti tete na hoti biye | ∀x1:e.((ye°(x1) → biye°(x1))) |
| hofu | var | ye tehu na hofu tete na hofu biye | ∀x1:e.((ye°(x1) → biye°(x1))) |
| hoki | var | ye tehu na hoki tete na hoki biye | ∀x1:e.((ye°(x1) → biye°(x1))) |
| hosu | var | ye tehu na hosu tete na hosu biye | ∀x1:e.((ye°(x1) → biye°(x1))) |
| homi | var | ye tehu na homi tete na homi biye | ∀x1:e.((ye°(x1) → biye°(x1))) |
| hobu | var | ye tehu na hobu tete na hobu biye | ∀x1:e.((ye°(x1) → biye°(x1))) |
| tete | bind | ye tehu na hoti tete na hoti biye | ∀x1:e.((ye°(x1) → biye°(x1))) |
| liyu | mark | na gatu liyu hoti ni biye | ∃x1:e.((gatu°(x1) ∧ biye°(x1))) |

## Quantification and definiteness

| Word | Code or template | Input | Output |
|---|---|---|---|
| tehu | all | ye tehu biye | ∀x1:e.((ye°(x1) → biye°(x1))) |
| gefa | - | gatuigefa lufu fisa | gefa°(λx1:e.(⟨gatu°(x1)⟩), λx2:e.(⟨∃x3:e.((fisa°(x3) ∧ lufu°(x2, x3)))⟩)) |
| fuyu | most | fuge fuyu mamo | (card({x1 &#124; (fuge°(x1) ∧ mamo°(x1))}) > card({x2 &#124; (fuge°(x2) ∧ ¬(mamo°(x2)))})) |
| tomi | some | ye tomi biye | ∃x1:e.((ye°(x1) ∧ biye°(x1))) |
| sole | none | ye sole biye | ¬(∃x1:e.((ye°(x1) ∧ biye°(x1)))) |
| fako | one | ye fako biye | ∃!x1:e.((ye°(x1) ∧ biye°(x1))) |
| mufo | weakAll | na fama fike dofi na dagi liyu hofu ni ni mufo na hofu na fibo tife | ∀x1:e.((∃x2:e.((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2)))) → ∃x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) ∧ fibo°(x1, x2))))) |
| gaya | the | gatu gaya | ιx1:e.(gatu°(x1)) |
| mahe | universe | mahe tehu na losa lule | ∀x1:e.(((x1 = x1) → (x1 = x1))) |
| silo | some(universe,$1) | wi lufu silo | ∃x1:e.(lufu°(wi°, x1)) |
| leye | exact | fuge leye kayo mamo | (card({x1 &#124; (fuge°(x1) ∧ mamo°(x1))}) = 3) |
| fida | atLeast | fuge fida kayo mamo | (card({x1 &#124; (fuge°(x1) ∧ mamo°(x1))}) ≥ 3) |
| sowa | atMost | fuge sowa kayo mamo | (card({x1 &#124; (fuge°(x1) ∧ mamo°(x1))}) ≤ 3) |
| gile | more | fuge gile kayo mamo | (card({x1 &#124; (fuge°(x1) ∧ mamo°(x1))}) > 3) |
| foke | fewer | fuge foke kayo mamo | (card({x1 &#124; (fuge°(x1) ∧ mamo°(x1))}) &lt; 3) |
| mayu | @biga(sizeOf(lambda(x,and($1(x),$2(x))))) | gatu mayu biye | biga°(card({x1 &#124; (gatu°(x1) ∧ biye°(x1))})) |
| lisi | and(some($1,$2),@tila(sizeOf(lambda(x,and($1(x),$2(x)))))) | gatu lisi biye | (∃x1:e.((gatu°(x1) ∧ biye°(x1))) ∧ tila°(card({x2 &#124; (gatu°(x2) ∧ biye°(x2))}))) |
| dumo | and(exact($1,$2,lambda(x,some($4,lambda(y,$3(x,y))))),exact($4,$5,lambda(y,some($1,lambda(x,$3(x,y)))))) | gatu dumo kayo lufu fisa fagi | ((card({x1 &#124; (gatu°(x1) ∧ ∃x2:e.((fisa°(x2) ∧ lufu°(x1, x2))))}) = 3) ∧ (card({x3 &#124; (fisa°(x3) ∧ ∃x4:e.((gatu°(x4) ∧ lufu°(x4, x3))))}) = 2)) |
| sosu | exists(r,and(exact($1,$2,lambda(x,some($4,lambda(y,expose($3(x,y),r))))),exact($4,$5,lambda(y,some($1,lambda(x,expose($3(x,y),r))))))) | gatu sosu kayo lufu fisa fagi | ∃x1:e.(((card({x2 &#124; (gatu°(x2) ∧ ∃x3:e.((fisa°(x3) ∧ lufu(x1, x2, x3))))}) = 3) ∧ (card({x4 &#124; (fisa°(x4) ∧ ∃x5:e.((gatu°(x5) ∧ lufu(x1, x5, x4))))}) = 2))) |

## Truth and identity

| Word | Code or template | Input | Output |
|---|---|---|---|
| losa | eq | tame losa na fagi tayu tame | (1 = (2 − 1)) |
| goko | not | na wi soma bobe ni goko | ¬(soma°(wi°, bobe°)) |
| sala | and | mawo sala mifu | (mawo°() ∧ mifu°()) |
| boma | or | mawo boma mifu | (mawo°() ∨ mifu°()) |
| tufa | if | mawo tufa mifu | (mawo°() → mifu°()) |
| mipe | iff | mawo mipe mifu | (mawo°() ↔ mifu°()) |
| komi | truth | komi | ⊤ |
| sewa | falsehood | sewa | ⊥ |
| liwa | xor | mawo liwa mifu | (mawo°() ⊕ mifu°()) |
| faye | nand | mawo faye mifu | (mawo°() ↑ mifu°()) |
| dose | nor | mawo dose mifu | (mawo°() ↓ mifu°()) |
| sude | unless | mawo sude mifu | (¬(mifu°()) → mawo°()) |
| muli | counter | mawo muli mifu | (mawo°() □→ mifu°()) |

## Operations on properties and relations

| Word | Code or template | Input | Output |
|---|---|---|---|
| fupe | intersect | wi na ye fupe pifi | (ye°(wi°) ∧ pifi°(wi°)) |
| beke | intersect | gatu beke kuma desu ni biye | ∃x1:e.((((gatu°(x1) ∧ kuma°(x1)) ∧ desu°(x1)) ∧ biye°(x1))) |
| befu | unionProp | bobe na gatu befu fisa ye | ((gatu°(bobe°) ∨ fisa°(bobe°)) ∨ ye°(bobe°)) |
| bigu | relAnd | wi na poda bigu hufi mofa ni yu | ((poda°(wi°, yu°) ∧ hufi°(wi°, yu°)) ∧ mofa°(wi°, yu°)) |
| bife | relOr | wi na poda bife hufi mofa ni yu | ((poda°(wi°, yu°) ∨ hufi°(wi°, yu°)) ∨ mofa°(wi°, yu°)) |
| bupu | share | wi bupu lufu mela puse wo soma buku | ((∃x1:e.((mela°(x1) ∧ lufu°(wi°, x1))) ∧ ∃x2:e.((wo°(x2) ∧ puse°(wi°, x2)))) ∧ ∃x3:e.((buku°(x3) ∧ soma°(wi°, x3)))) |
| tife | flip | wi na poda tife ni yu | poda°(yu°, wi°) |
| sise | complement | bobe na mela sise | ¬(mela°(bobe°)) |
| fike | restrictRel | na fama fike dofi na dagi tomi ni ni tehu mamo | ∀x1:e.(((fama°(x1) ∧ ∃x2:e.((dagi°(x2) ∧ dofi°(x1, x2)))) → mamo°(x1))) |
| fipe | all(intersect($2,$1($4)),$3($4)) | yeutehu na liya fipe fewe sata | ∀x1:e.((ye°(x1) → ∀x2:e.(((fewe°(x2) ∧ liya°(x1, x2)) → sata°(x1, x2))))) |
| kapi | and($1($3),@kado($1,$2,$3)) | gatu kapi tila ni biye | ∃x1:e.(((gatu°(x1) ∧ kado°(λx2:e.(⟨gatu°(x2)⟩), λx3:e.(⟨tila°(x3)⟩), x1)) ∧ biye°(x1))) |
| depo | restrictRel($1,flip($2),none($1),$3) | gatu depo desa ni biye | ∃x1:e.(((gatu°(x1) ∧ ¬(∃x2:e.((gatu°(x2) ∧ desa°(x2, x1))))) ∧ biye°(x1))) |
| taso | unionProp | wi na ye taso pifi | (ye°(wi°) ∨ pifi°(wi°)) |
| bewi | diffProp | wi na ye bewi pifi | (ye°(wi°) ∧ ¬(pifi°(wi°))) |
| kahu | relAnd | wi na guhe kahu puti ni yu | (guhe°(wi°, yu°) ∧ puti°(wi°, yu°)) |
| mudu | relThen | wi na guhe mudu puti ni yu | ∃x1:e.((guhe°(wi°, x1) ∧ puti°(x1, yu°))) |
| lule | self | wi na puti lule | puti°(wi°, wi°) |

## Instance operations

| Word | Code or template | Input | Output |
|---|---|---|---|
| fohi | modify | na wi fiti ni fohi dayo | ∃r1:e.((fiti(r1, wi°) ∧ dayo°(r1))) |
| meba | relate | na wi mamo ni meba fudo kowa | ∃r1:e.((mamo(r1, wi°) ∧ fudo°(r1, kowa°))) |
| gami | expose | na mifu gami ni tomi pabi | ∃x1:e.((mifu(x1) ∧ pabi°(x1))) |

## Propositional reports

| Word | Code or template | Input | Output |
|---|---|---|---|
| sewi | report | bobe sewi na fami biye | sewi°(bobe°, ⟨biye°(bobe°)⟩) |
| somo | tell | bobe somo belo na fami poda fahu | somo°(bobe°, belo°, ⟨poda°(bobe°, belo°)⟩) |
| mema | report | bobe mema na fami biye | mema°(bobe°, ⟨biye°(bobe°)⟩) |
| tawo | report | bobe tawo na fami biye | tawo°(bobe°, ⟨biye°(bobe°)⟩) |
| godu | report | bobe godu na fami biye | godu°(bobe°, ⟨biye°(bobe°)⟩) |
| sugu | tell | bobe sugu belo na fami poda fahu | sugu°(bobe°, belo°, ⟨poda°(bobe°, belo°)⟩) |

## Reference in reported speech

| Word | Code or template | Input | Output |
|---|---|---|---|
| fami | speaker | bobe sewi na fami biye | sewi°(bobe°, ⟨biye°(bobe°)⟩) |
| fahu | listener | bobe somo belo na fahu biye | somo°(bobe°, belo°, ⟨biye°(belo°)⟩) |
| fata | speechTime | bobe sewi na fata pele na bobe biye | ∃r1:e.(sewi(r1, bobe°, ⟨@&#91;Time(r1)](biye°(bobe°))⟩)) |
| fawa | speechPlace | bobe sewi na fami fudo fawa | ∃r1:e.(sewi(r1, bobe°, ⟨fudo°(bobe°, Place(r1))⟩)) |
| keki | speechEvent | bobe sewi na keki fudo kowa | ∃r1:e.(sewi(r1, bobe°, ⟨fudo°(r1, kowa°)⟩)) |
| beho | outerSpeech | bobe sewi na belo sewi na na fami beho ni biye | sewi°(bobe°, ⟨sewi°(belo°, ⟨biye°(bobe°)⟩)⟩) |
| kali | onDayBefore | bobe sewi na mawo kali | ∃r1:e.(sewi(r1, bobe°, ⟨∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(Time(r1)))) ∧ @&#91;t1](mawo°())))⟩)) |
| lihi | onSameDay | bobe sewi na mawo lihi | ∃r1:e.(sewi(r1, bobe°, ⟨∃t1:e.(((IsTime(t1) ∧ In(t1, SameDay(Time(r1)))) ∧ @&#91;t1](mawo°())))⟩)) |
| feso | onDayAfter | bobe sewi na mawo feso | ∃r1:e.(sewi(r1, bobe°, ⟨∃t1:e.(((IsTime(t1) ∧ In(t1, DayAfter(Time(r1)))) ∧ @&#91;t1](mawo°())))⟩)) |
| hemi | ofSpeaker | na na na bobe lume 「hi」 ni gami ni gaya ni hemi | Speaker(ιx1:e.(lume(x1, bobe°, Text("hi")))) |
| hehu | ofAddressee | na na na bobe lume 「hi」 ni gami ni gaya ni hehu | Addressee(ιx1:e.(lume(x1, bobe°, Text("hi")))) |
| heta | ofTime | na na na bobe lume 「hi」 ni gami ni gaya ni heta | Time(ιx1:e.(lume(x1, bobe°, Text("hi")))) |
| hewa | ofPlace | na na na bobe lume 「hi」 ni gami ni gaya ni hewa | Place(ιx1:e.(lume(x1, bobe°, Text("hi")))) |

## Time objects and instances

| Word | Code or template | Input | Output |
|---|---|---|---|
| telo | spanOf | na na na wi mamo ni gami ni gaya ni telo | τ(ιx1:e.(mamo(x1, wi°))) |
| kawo | interval | fiwa kawo lifa | Interval(fiwa°, lifa°) |
| meha | sameDay | mufe meha | SameDay(S) |
| doga | shiftBack | saka doga na kayo daya | Shift(S, NegDuration(days(3))) |
| miyo | shift | mufe miyo na fagi dili | Shift(S, hours(2)) |
| kuga | inInterval | na wi taha ni kuga na mufe meha | ∃r1:e.((taha(r1, wi°) ∧ In(τ(r1), SameDay(S)))) |
| bule | elapsed | na wi mamo ni bule na kayo dili | ∃r1:e.((mamo(r1, wi°) ∧ Elapsed(r1, S, hours(3)))) |
| fiwa | - | fiwa | fiwa° |
| lifa | - | lifa | lifa° |
| mowa | - | bobe mowa belo | mowa°(bobe°, belo°) |
| pabi | - | bobe pabi | pabi°(bobe°) |
| milu | - | bobe milu | milu°(bobe°) |
| luye | - | bobe luye | luye°(bobe°) |
| sawa | - | bobe sawa | sawa°(bobe°) |
| gale | - | bobe gale | gale°(bobe°) |
| masa | - | bobe masa | masa°(bobe°) |
| sahe | - | bobe sahe | sahe°(bobe°) |
| diha | - | bobe diha | diha°(bobe°) |

## Tense and temporal order

| Word | Code or template | Input | Output |
|---|---|---|---|
| febi | past | na wi soma bobe ni febi | ∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @&#91;t1](soma°(wi°, bobe°)))) |
| gegu | future | na wi soma bobe ni gegu | ∃t1:e.(((IsTime(t1) ∧ Before(S, t1)) ∧ @&#91;t1](soma°(wi°, bobe°)))) |
| moti | now | na wi soma bobe ni moti | @&#91;S](soma°(wi°, bobe°)) |
| pele | at | fiwa pele na wi mamo | @&#91;fiwa°](mamo°(wi°)) |
| mufe | origin | mufe | S |
| saka | refTime | saka | S |
| pufi | alwaysPast | na wi soma bobe ni pufi | ∀t1:e.(((IsTime(t1) ∧ Before(t1, S)) → @&#91;t1](soma°(wi°, bobe°)))) |
| luso | alwaysFuture | na wi soma bobe ni luso | ∀t1:e.(((IsTime(t1) ∧ Before(S, t1)) → @&#91;t1](soma°(wi°, bobe°)))) |
| mugo | recent | na wi soma bobe ni mugo | ∃t1:e.(((IsTime(t1) ∧ (Before(t1, S) ∧ Near(t1, S))) ∧ @&#91;t1](soma°(wi°, bobe°)))) |
| padu | soon | na wi soma bobe ni padu | ∃t1:e.(((IsTime(t1) ∧ (Before(S, t1) ∧ Near(t1, S))) ∧ @&#91;t1](soma°(wi°, bobe°)))) |
| tisa | remotePast | na wi soma bobe ni tisa | ∃t1:e.(((IsTime(t1) ∧ (Before(t1, S) ∧ Far(t1, S))) ∧ @&#91;t1](soma°(wi°, bobe°)))) |
| kiye | remoteFuture | na wi soma bobe ni kiye | ∃t1:e.(((IsTime(t1) ∧ (Before(S, t1) ∧ Far(t1, S))) ∧ @&#91;t1](soma°(wi°, bobe°)))) |
| malo | yesterday | na wi soma bobe ni malo | ∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @&#91;t1](soma°(wi°, bobe°)))) |
| luhe | today | na wi soma bobe ni luhe | ∃t1:e.(((IsTime(t1) ∧ In(t1, SameDay(S))) ∧ @&#91;t1](soma°(wi°, bobe°)))) |
| sasi | tomorrow | na wi soma bobe ni sasi | ∃t1:e.(((IsTime(t1) ∧ In(t1, DayAfter(S))) ∧ @&#91;t1](soma°(wi°, bobe°)))) |
| fabe | ago | na kayo daya ni fabe na wi taha | @&#91;Shift(S, NegDuration(days(3)))](taha°(wi°)) |
| tala | hence | na fagi dili ni tala na wi mamo | @&#91;Shift(S, hours(2))](mamo°(wi°)) |
| tuya | during | na mufe meha ni tuya na wi biye | ∃t1:e.(((IsTime(t1) ∧ In(t1, SameDay(S))) ∧ @&#91;t1](biye°(wi°)))) |
| mepo | throughout | na fiwa kawo lifa ni mepo na wi mamo | ∀t1:e.(((IsTime(t1) ∧ In(t1, Interval(fiwa°, lifa°))) → @&#91;t1](mamo°(wi°)))) |
| sibo | until | na wi tosu yu ni sibo mawo | ∃x1:e.(((IsTime(x1) ∧ ¬(Before(x1, S))) ∧ (@&#91;x1](mawo°()) ∧ ∀t1:e.(((IsTime(t1) ∧ (¬(Before(t1, S)) ∧ Before(t1, x1))) → @&#91;t1](tosu°(wi°, yu°))))))) |
| laho | since | mawo laho mifu | ∃x1:e.(((IsTime(x1) ∧ ¬(Before(S, x1))) ∧ (@&#91;x1](mifu°()) ∧ ∀t1:e.(((IsTime(t1) ∧ (Before(x1, t1) ∧ ¬(Before(S, t1)))) → @&#91;t1](mawo°())))))) |

## Aspect and phases

| Word | Code or template | Input | Output |
|---|---|---|---|
| sohe | perfective | na wi soma bobe ni sohe | PFV(soma°(wi°, bobe°)) |
| diwe | imperfective | na wi soma bobe ni diwe | IPFV(soma°(wi°, bobe°)) |
| dofu | progressive | na wi soma bobe ni dofu | PROG(soma°(wi°, bobe°)) |
| fawi | perfect | na wi soma bobe ni fawi | PERF(soma°(wi°, bobe°)) |
| gubo | experiential | na wi soma bobe ni gubo | EXPER(soma°(wi°, bobe°)) |
| lape | resultative | na wi soma bobe ni lape | RES(soma°(wi°, bobe°)) |
| lopo | habitual | na wi soma bobe ni lopo | HAB(soma°(wi°, bobe°)) |
| lesa | iterative | na wi soma bobe ni lesa | ITER(soma°(wi°, bobe°)) |
| lise | prospective | na wi soma bobe ni lise | PROSP(soma°(wi°, bobe°)) |
| soki | onset | na wi mamo ni soki | BEGIN(mamo°(wi°)) |
| mome | continue | na wi soma bobe ni mome | CONT(soma°(wi°, bobe°)) |
| gaka | cease | na wi soma bobe ni gaka | STOP(soma°(wi°, bobe°)) |
| fomu | complete | na wi soma bobe ni fomu | FINISH(soma°(wi°, bobe°)) |
| guwi | resume | na wi soma bobe ni guwi | RESUME(soma°(wi°, bobe°)) |
| seko | still | na wi soma bobe ni seko | PRE&#91;@&#91;Prior(S)](soma°(wi°, bobe°))](@&#91;S](soma°(wi°, bobe°))) |
| gewo | notYet | na wi soma bobe ni gewo | PRE&#91;@&#91;Prior(S)](¬(soma°(wi°, bobe°)))](@&#91;S](¬(soma°(wi°, bobe°)))) |
| mage | already | na wi soma bobe ni mage | PRE&#91;@&#91;Prior(S)](¬(soma°(wi°, bobe°)))](@&#91;S](soma°(wi°, bobe°))) |
| mese | noLonger | na wi soma bobe ni mese | PRE&#91;@&#91;Prior(S)](soma°(wi°, bobe°))](@&#91;S](¬(soma°(wi°, bobe°)))) |
| maya | again | na wi soma bobe ni maya | PRE&#91;∃t1:e.(((IsTime(t1) ∧ (Before(t1, S) ∧ OtherOccasion(t1, S))) ∧ @&#91;t1](soma°(wi°, bobe°))))](@&#91;S](soma°(wi°, bobe°))) |
| fimi | almost | na wi soma bobe ni fimi | (NearRealization(soma°(wi°, bobe°)) ∧ ¬(soma°(wi°, bobe°))) |
| deme | often | na wi soma bobe ni deme | HighRate(OccRate(soma°(wi°, bobe°))) |
| soto | rarely | na wi soma bobe ni soto | LowPositiveRate(OccRate(soma°(wi°, bobe°))) |
| liho | occasionRate | na wi taha ni liho | OccRate(taha°(wi°)) |

## Modality and evidence

| Word | Code or template | Input | Output |
|---|---|---|---|
| migi | possible | na wi soma bobe ni migi | ◇(soma°(wi°, bobe°)) |
| lohu | necessary | na wi soma bobe ni lohu | □(soma°(wi°, bobe°)) |
| bali | mayOn | na bobe lofi ni bali mawo | ◇&#91;KnowledgeOf(bobe°)](mawo°()) |
| paku | mustOn | na na wi haye kowa ni dake ni paku na wi mamo | □&#91;Goal(haye°(wi°, kowa°))](mamo°(wi°)) |
| lofi | knowledgeOf | bobe lofi | KnowledgeOf(bobe°) |
| dake | goalBase | na wi haye kowa ni dake | Goal(haye°(wi°, kowa°)) |
| tafi | epistemic | na wi soma bobe ni tafi | ◇ᴱ(soma°(wi°, bobe°)) |
| kafu | certain | na wi soma bobe ni kafu | □ᴱ(soma°(wi°, bobe°)) |
| koyu | probable | na wi soma bobe ni koyu | PROBABLE(soma°(wi°, bobe°)) |
| lutu | oblige | na wi soma bobe ni lutu | □ᴰ(soma°(wi°, bobe°)) |
| sawe | permit | na wi soma bobe ni sawe | ◇ᴰ(soma°(wi°, bobe°)) |
| mito | forbid | na wi haye kowa ni mito | □ᴰ(¬(haye°(wi°, kowa°))) |
| liwo | recommend | na wi soma bobe ni liwo | OUGHT(soma°(wi°, bobe°)) |
| tuye | circumstantial | na wi soma bobe ni tuye | ◇ᶜ(soma°(wi°, bobe°)) |
| geya | unavoidable | na wi soma bobe ni geya | □ᶜ(soma°(wi°, bobe°)) |
| pide | optional | na wi soma bobe ni pide | (◇ᴰ(soma°(wi°, bobe°)) ∧ ◇ᴰ(¬(soma°(wi°, bobe°)))) |
| fuwa | evidenceFrom | bobe fuwa mawo | Evidence(bobe°, mawo°()) |
| luma | reported | na wi soma bobe ni luma | REPORT(soma°(wi°, bobe°)) |
| tudi | inferred | na wi soma bobe ni tudi | INFER(soma°(wi°, bobe°)) |
| suwo | witnessed | na wi soma bobe ni suwo | WITNESS(soma°(wi°, bobe°)) |

## Digits and number formation

| Word | Code or template | Input | Output |
|---|---|---|---|
| lata | d0 | lata | 0 |
| tame | d1 | tame | 1 |
| fagi | d2 | fagi | 2 |
| kayo | d3 | kayo | 3 |
| sahu | d4 | sahu | 4 |
| musa | d5 | musa | 5 |
| buwe | d6 | buwe | 6 |
| sumi | d7 | sumi | 7 |
| lugo | d8 | lugo | 8 |
| dulu | d9 | dulu | 9 |
| lali | concat | kayo lali lata | 30 |
| bepa | decimal | kayo bepa musa | 3.5 |
| sihi | ten | sihi | 10 |
| gobi | hundred | gobi | 100 |
| lemu | thousand | lemu | 1000 |
| gema | million | gema | 1000000 |
| kolo | ordinal | kayo kolo | ord(3) |
| todo | percent | kayo todo | pct(3) |

## Arithmetic and comparison

| Word | Code or template | Input | Output |
|---|---|---|---|
| sado | add | fagi sado kayo | (2 + 3) |
| tayu | sub | fagi tayu kayo | (2 − 3) |
| guge | mul | fagi guge kayo | (2 × 3) |
| sidi | div | fagi sidi kayo | (2 / 3) |
| fofo | pow | fagi fofo kayo | (2 ^ 3) |
| fiyu | neg | kayo fiyu | −(3) |
| labu | recip | kayo labu | recip(3) |
| feme | sqrt | kayo feme | √(3) |
| keha | root | fagi keha kayo | root(2, 3) |
| sopu | abs | kayo sopu | abs(3) |
| pesa | factorial | kayo pesa | fact(3) |
| male | floor | kayo male | floor(3) |
| mowo | ceil | kayo mowo | ceil(3) |
| moya | mod | fagi moya kayo | (2 mod 3) |
| tiku | ratio | fagi tiku kayo | (2 : 3) |
| loye | min | fagi loye kayo | min(2, 3) |
| mili | max | fagi mili kayo | max(2, 3) |
| maku | gcd | fagi maku kayo | gcd(2, 3) |
| luka | lcm | fagi luka kayo | lcm(2, 3) |
| tiya | choose | musa tiya fagi | choose(5, 2) |
| teyo | neq | fagi teyo kayo | (2 ≠ 3) |
| dasi | lt | fagi dasi kayo | (2 &lt; 3) |
| paso | gt | kayo paso fagi | (3 > 2) |
| seyu | le | fagi seyu kayo | (2 ≤ 3) |
| piyo | ge | kayo piyo fagi | (3 ≥ 2) |
| kuhi | approx | lihe kuhi na kayo bepa na tame lali sahu | (π ≈ 3.14) |
| sake | divides | fagi sake sahu | (2 ∣ 4) |
| kipe | even | fagi kipe | even(2) |
| gomo | odd | kayo gomo | odd(3) |
| lige | prime | fagi lige | prime(2) |
| sawi | finite | depi sawi | finite(ℕ) |

## Sets and number systems

| Word | Code or template | Input | Output |
|---|---|---|---|
| lase | empty | lase | ∅ |
| depi | naturals | depi | ℕ |
| feli | integers | feli | ℤ |
| keso | rationals | keso | ℚ |
| sefo | reals | sefo | ℝ |
| tido | complex | tido | ℂ |
| teha | member | fagi teha depi | (2 ∈ ℕ) |
| toho | subset | depi toho feli | (ℕ ⊆ ℤ) |
| pose | proper | depi pose feli | (ℕ ⊊ ℤ) |
| mewe | union | depi mewe feli | (ℕ ∪ ℤ) |
| kimu | intersection | depi kimu feli | (ℕ ∩ ℤ) |
| lolu | difference | feli lolu depi | (ℤ ∖ ℕ) |
| seya | cartesian | depi seya feli | (ℕ ×ₛ ℤ) |
| laha | powerSet | depi laha | 𝒫(ℕ) |
| sayo | singleton | fagi sayo | singleton(2) |
| sulo | card | depi sulo | card(ℕ) |
| huko | setOf | kipe huko | {x1 &#124; even(x1)} |
| bohu | members | fagi na depi bohu | (2 ∈ ℕ) |
| loma | sizeOf | mela loma | card({x1 &#124; mela°(x1)}) |
| fusu | pair | fagi fusu kayo | pair(2, 3) |
| dipa | first | na fagi fusu kayo ni dipa | fst(pair(2, 3)) |
| kuto | second | na fagi fusu kayo ni kuto | snd(pair(2, 3)) |
| logi | closedInterval | fagi logi kayo | closed(2, 3) |
| keyu | openInterval | fagi keyu kayo | open(2, 3) |
| maso | range | fagi maso kayo | range(2, 3) |

## Functions and analysis

| Word | Code or template | Input | Output |
|---|---|---|---|
| sefi | abstract | hoti sefi na hoti fofo fagi | λx1:e.((x1 ^ 2)) |
| mobe | apply | bido mobe lata | sin(0) |
| pamu | compose | na bido pamu feme ni mobe lata | sin(√(0)) |
| same | ite | mawo same tame lata | if(mawo°(), 1, 0) |
| lihe | pi | lihe | π |
| moku | euler | moku | ℯ |
| mehe | imag | mehe | ⅈ |
| mego | infinity | mego | ∞ |
| bido | sin | kayo bido | sin(3) |
| semo | cos | kayo semo | cos(3) |
| mume | tan | kayo mume | tan(3) |
| lisu | ln | kayo lisu | ln(3) |
| dadu | exp | kayo dadu | exp(3) |
| susi | log | fagi susi kayo | log(2, 3) |
| lubi | sum | tame lubi kayo na hoti sefi na hoti fofo fagi | Σ(1, 3, λx1:e.((x1 ^ 2))) |
| leka | product | tame leka kayo na hoti sefi na hoti fofo fagi | Π(1, 3, λx1:e.((x1 ^ 2))) |
| mita | integral | tame mita kayo na hoti sefi na hoti fofo fagi | ∫(1, 3, λx1:e.((x1 ^ 2))) |
| lefo | limit | bido lefo lata | lim(λx1:e.(sin(x1)), 0) |
| salu | derivative | na bido salu ni mobe lata | D_at(λx1:e.(sin(x1)), 0) |
| tesi | diffAt | bido tesi lata | D_at(λx1:e.(sin(x1)), 0) |

## Linear algebra and statistics

| Word | Code or template | Input | Output |
|---|---|---|---|
| soku | index | bobe soku fagi | index(bobe°, 2) |
| toli | dot | bobe toli belo | (bobe° · belo°) |
| susa | norm | bobe susa | norm(bobe°) |
| melu | matrixMul | bobe melu belo | (bobe° ×ₘ belo°) |
| muki | transpose | bobe muki | transpose(bobe°) |
| gipi | det | bobe gipi | det(bobe°) |
| mawe | parallel | bobe mawe belo | (bobe° ∥ belo°) |
| sola | perpendicular | bobe sola belo | (bobe° ⊥ belo°) |
| muyu | distance | bobe muyu belo | dist(bobe°, belo°) |
| giso | mean | bobe giso | mean(bobe°) |
| liga | median | bobe liga | median(bobe°) |
| lemi | variance | bobe lemi | var(bobe°) |
| lado | sd | bobe lado | sd(bobe°) |
| gemu | probability | mifu gemu | Pr(mifu°()) |
| mami | conditionalProb | mifu mami mawo | PrGiven(mifu°(), mawo°()) |

## Measures and units

| Word | Code or template | Input | Output |
|---|---|---|---|
| sifa | secondUnit | kayo sifa | seconds(3) |
| fise | minuteUnit | kayo fise | minutes(3) |
| dili | hourUnit | kayo dili | hours(3) |
| daya | dayUnit | kayo daya | days(3) |
| kade | weekUnit | kayo kade | weeks(3) |
| lawi | monthUnit | kayo lawi | months(3) |
| mafo | yearUnit | kayo mafo | years(3) |
| mula | meterUnit | kayo mula | meters(3) |
| limo | kilogramUnit | kayo limo | kilograms(3) |
| soso | degreeUnit | kayo soso | degrees(3) |
| maga | radianUnit | kayo maga | radians(3) |
| suha | frequency | fagi suha na tame kade | freq(2, weeks(1)) |

## Questions and speech acts

| Word | Code or template | Input | Output |
|---|---|---|---|
| pepu | askWhether | na yu biye ni pepu | Ask(A, B, biye°(B)) |
| pahe | askWhich | biye pahe | Ask(A, B, λx1:e.(⟨biye°(x1)⟩)) |
| miye | askPair | puti miye | Ask(A, B, λx1:e.(λx2:e.(⟨puti°(x1, x2)⟩))) |
| fuho | askChoice | na yu biye ni fuho na yu mamo | Ask(A, B, biye°(B), mamo°(B)) |
| suya | request | biye suya | Request(A, B, biye°(B)) |
| duwo | command | biye duwo | Command(A, B, biye°(B)) |
| goda | promise | biye goda | Promise(A, B, biye°(A)) |
| meti | propose | biye meti | Propose(A, B, biye°(Inclusive(A, B))) |
| feku | wish | na yu biye ni feku | Wish(A, B, biye°(B)) |
| sufe | address | belo sufe na biye duwo | Command(A, belo°, biye°(belo°)) |
| bumi | reportAct | bobe bumi na belo sufe na biye duwo | Perform°(Command(bobe°, belo°, biye°(belo°))) |

## Conversation and responses

| Word | Code or template | Input | Output |
|---|---|---|---|
| hola | greet | hola | Greet(A, B) |
| bayo | farewell | bayo | Farewell(A, B) |
| bumo | thank | bumo | Thank(A, B) |
| molo | apologize | molo | Apologize(A, B) |
| giga | congratulate | giga | Congratulate(A, B) |
| dama | welcomeReply | dama | WelcomeReply(A, B) |
| sawo | reassure | sawo | Reassure(A, B) |
| fimo | acknowledge | biye suya. fimo | u1 Request(A, B, biye°(B))<br>u2 Acknowledge→u1(B, A) |
| lewe | affirm | mawo pepu. lewe | u1 Ask(A, B, mawo°())<br>u2 Affirm→u1(B, A) |
| gihu | deny | mawo pepu. gihu | u1 Ask(A, B, mawo°())<br>u2 Deny→u1(B, A) |
| muwi | accept | biye suya. muwi | u1 Request(A, B, biye°(B))<br>u2 Accept→u1(B, A) |
| lagu | decline | biye suya. lagu | u1 Request(A, B, biye°(B))<br>u2 Decline→u1(B, A) |
| dola | answer | biye pahe. bobe dola | u1 Ask(A, B, λx1:e.(⟨biye°(x1)⟩))<br>u2 Answer→u1(B, A, bobe°) |
| situ | answerPair | puti miye. bobe situ belo | u1 Ask(A, B, λx1:e.(λx2:e.(⟨puti°(x1, x2)⟩)))<br>u2 Answer→u1(B, A, bobe°, belo°) |
| guyu | firstChoice | mawo fuho mifu. guyu | u1 Ask(A, B, mawo°(), mifu°())<br>u2 FirstChoice→u1(B, A) |
| foso | secondChoice | mawo fuho mifu. foso | u1 Ask(A, B, mawo°(), mifu°())<br>u2 SecondChoice→u1(B, A) |
| dube | unknown | mawo pepu. dube | u1 Ask(A, B, mawo°())<br>u2 Unknown→u1(B, A) |
| piwi | repeatRequest | mawo pepu. piwi | u1 Ask(A, B, mawo°())<br>u2 RepeatRequest→u1(B, A) |

## Discourse and modifiers

| Word | Code or template | Input | Output |
|---|---|---|---|
| gasa | respondTo | mawo pepu. gume gasa lewe | u1 Ask(A, B, mawo°())<br>u2 Affirm→u1(B, A) |
| pada | turnNumber | mawo pepu. na tame pada ni gasa lewe | u1 Ask(A, B, mawo°())<br>u2 Affirm→u1(B, A) |
| masi | previousTurn | mawo. masi gasa fimo | u1 Assert(A, B, mawo°())<br>u2 Acknowledge→u1(B, A) |
| gume | previousQuestion | mawo pepu. gume gasa lewe | u1 Ask(A, B, mawo°())<br>u2 Affirm→u1(B, A) |
| foka | previousAssertion | mawo. foka gasa gihu | u1 Assert(A, B, mawo°())<br>u2 Deny→u1(B, A) |
| sati | previousRequest | biye suya. sati gasa muwi | u1 Request(A, B, biye°(B))<br>u2 Accept→u1(B, A) |
| fasu | contentOf | mawo. wi luda na foka fasu | u1 Assert(A, B, mawo°())<br>u2 Assert(B, A, luda°(B, ⟨ContentOf(u1)⟩)) |
| dabo | state | na yu biye ni dabo | Assert(A, B, biye°(B)) |
| puye | polite | hola puye | Polite(Greet(A, B)) |
| loya | urgent | hola loya | Urgent(Greet(A, B)) |
| lewo | formal | hola lewo | Formal(Greet(A, B)) |
| tiwi | respectful | hola tiwi | Respectful(Greet(A, B)) |
| miho | joking | hola miho | Joking(Greet(A, B)) |
| moma | topic | bobe moma | Topic(bobe°) |
| letu | focus | bobe letu | Focus(bobe°) |
| maha | aside | na bobe mamo ni maha hola | Aside(mamo°(bobe°), Greet(A, B)) |

## Exclamations

| Word | Code or template | Input | Output |
|---|---|---|---|
| felu | surprise | felu | Surprise(A, B) |
| biha | realization | biha | Realization(A, B) |
| gesi | pain | gesi | Pain(A, B) |
| kege | disgust | kege | Disgust(A, B) |
| haha | amusement | haha | Amusement(A, B) |
| lite | hesitation | lite | Hesitation(A, B) |
| saye | doubt | saye | Doubt(A, B) |
| lamo | relief | lamo | Relief(A, B) |
| galu | admiration | galu | Admiration(A, B) |
| tiwo | expressSurprise | na yu biye ni tiwo | Surprise(A, B, biye°(B)) |

## Pointing to objects and places

| Word | Code or template | Input | Output |
|---|---|---|---|
| bobe | - | bobe | bobe° |
| belo | - | belo | belo° |
| kowa | - | kowa | kowa° |
| suho | - | suho | suho° |

## Quotation, names and concepts

| Word | Code or template | Input | Output |
|---|---|---|---|
| powa | - | bobe powa | powa°(bobe°) |
| lume | - | bobe lume 「Hi!」 | lume°(bobe°, Text("Hi!")) |
| pima | - | 「fefo」 pima | pima°(Text("fefo")) |
| saba | - | 「fefo」 saba | saba°(Text("fefo")) |
| famo | - | 「Pome」 famo | famo°(Text("Pome")) |
| fusa | - | bobe fusa 「Luma」 | fusa°(bobe°, Text("Luma")) |
| piba | - | bobe na mopa piba | piba°(λx1:e.(⟨mopa°(x1)⟩), bobe°) |
| defo | - | bobe defo 「Luma」 na 「Suli」 famo | defo°(bobe°, Text("Luma"), famo°(Text("Suli"))) |
| sila | - | mela sila | sila°(λx1:e.(⟨mela°(x1)⟩)) |
| moyu | - | poda moyu | moyu°(λx1:e.(λx2:e.(⟨poda°(x1, x2)⟩))) |
| kahe | - | na wi biye ni kahe | kahe°(⟨biye°(wi°)⟩) |
| hefa | - | wi kimi na habiufagi hefa | kimi°(wi°, hefa°(λH1:N.(⟨(card({x1 &#124; (habi°(x1) ∧ H1(x1))}) = 2)⟩))) |
| mule | - | na 「cat」 mule ni tomi biye | ∃x1:e.((mule°(Text("cat"), x1) ∧ biye°(x1))) |
| loto | - | wi na 「eat」 loto ni bobe | loto°(Text("eat"), wi°, bobe°) |

## Objects, tools and buildings

| Word | Code or template | Input | Output |
|---|---|---|---|
| hele | - | bobe hele | hele°(bobe°) |
| fetu | - | bobe fetu | fetu°(bobe°) |
| fetunmupi | - | bobe fetunmupi | fetunmupi°(bobe°) |
| haka | - | bobe haka | haka°(bobe°) |
| buku | - | bobe buku | buku°(bobe°) |
| mowi | - | bobe mowi | mowi°(bobe°) |
| lapi | - | bobe lapi | lapi°(bobe°) |
| mesa | - | bobe mesa | mesa°(bobe°) |
| siya | - | bobe siya | siya°(bobe°) |
| kopo | - | bobe kopo | kopo°(bobe°) |
| gapu | - | bobe gapu | gapu°(bobe°) |
| mado | - | bobe mado | mado°(bobe°) |
| gafi | - | bobe gafi | gafi°(bobe°) |
| loyo | - | bobe loyo | loyo°(bobe°) |
| ya | - | bobe ya | ya°(bobe°) |
| we | - | bobe we | we°(bobe°) |
| mapunwe | - | bobe mapunwe | mapunwe°(bobe°) |
| dowensemanwe | - | bobe dowensemanwe | dowensemanwe°(bobe°) |
| suwi | - | bobe suwi wi | suwi°(bobe°, wi°) |
| mayo | - | bobe mayo | mayo°(bobe°) |
| gumi | - | bobe gumi | gumi°(bobe°) |
| bawe | - | bobe bawe | bawe°(bobe°) |
| kaye | - | bobe kaye | kaye°(bobe°) |
| koya | - | bobe koya | koya°(bobe°) |
| gike | - | bobe gike | gike°(bobe°) |
| loka | - | bobe loka | loka°(bobe°) |
| tepa | - | bobe tepa | tepa°(bobe°) |
| kama | - | bobe kama | kama°(bobe°) |
| bola | - | bobe bola | bola°(bobe°) |
| lopa | - | bobe lopa | lopa°(bobe°) |
| mupi | - | bobe mupi | mupi°(bobe°) |
| buwo | - | bobe buwo | buwo°(bobe°) |
| yo | - | bobe yo | yo°(bobe°) |
| tima | - | bobe tima | tima°(bobe°) |
| hosi | - | bobe hosi | hosi°(bobe°) |
| sewo | - | bobe sewo | sewo°(bobe°) |
| sula | - | bobe sula | sula°(bobe°) |
| soye | - | bobe soye | soye°(bobe°) |
| kabe | - | bobe kabe | kabe°(bobe°) |
| palo | - | bobe palo | palo°(bobe°) |
| kago | - | bobe kago | kago°(bobe°) |
| sagu | - | bobe sagu | sagu°(bobe°) |
| tasa | - | bobe tasa | tasa°(bobe°) |
| lepu | - | bobe lepu | lepu°(bobe°) |
| sihe | - | bobe sihe | sihe°(bobe°) |
| lasu | - | bobe lasu | lasu°(bobe°) |
| hilu | - | bobe hilu | hilu°(bobe°) |
| pihe | - | bobe pihe | pihe°(bobe°) |
| lomu | - | bobe lomu | lomu°(bobe°) |

## Actions, trade and social interaction

| Word | Code or template | Input | Output |
|---|---|---|---|
| koti | - | bobe koti belo | koti°(bobe°, belo°) |
| dofi | - | bobe dofi belo | dofi°(bobe°, belo°) |
| kimi | - | bobe kimi belo | kimi°(bobe°, belo°) |
| topa | - | bobe topa belo | topa°(bobe°, belo°) |
| gula | - | bobe gula belo | gula°(bobe°, belo°) |
| hada | - | bobe hada belo | hada°(bobe°, belo°) |
| falo | - | wi falo bobe | falo°(wi°, bobe°) |
| hide | - | wi hide bobe | hide°(wi°, bobe°) |
| mumu | - | bobe mumu belo | mumu°(bobe°, belo°) |
| hawa | - | bobe hawa | hawa°(bobe°) |
| loke | - | bobe loke belo | loke°(bobe°, belo°) |
| heto | - | bobe heto | heto°(bobe°) |
| bowo | - | bobe bowo belo | bowo°(bobe°, belo°) |
| lusi | - | bobe lusi belo | lusi°(bobe°, belo°) |
| defa | - | bobe defa belo | defa°(bobe°, belo°) |
| dati | - | wi dati bobe yu | dati°(wi°, bobe°, yu°) |
| paye | - | wi paye bobe | paye°(wi°, bobe°) |
| hife | - | bobe hife belo | hife°(bobe°, belo°) |
| safa | - | wi safa bobe | safa°(wi°, bobe°) |
| hiki | - | bobe hiki belo | hiki°(bobe°, belo°) |
| hoye | - | wi hoye bobe | hoye°(wi°, bobe°) |
| huhi | - | wi huhi bobe yu | huhi°(wi°, bobe°, yu°) |
| pafa | - | wi pafa na yu hehi bobe | pafa°(wi°, ⟨hehi°(yu°, bobe°)⟩) |

## Event roles

| Word | Code or template | Input | Output |
|---|---|---|---|
| fubu | - | bobe fubu belo | fubu°(bobe°, belo°) |
| sago | - | bobe sago belo | sago°(bobe°, belo°) |
| duhu | - | bobe duhu belo | duhu°(bobe°, belo°) |
| lelo | - | bobe lelo belo | lelo°(bobe°, belo°) |
| sehe | - | bobe sehe belo | sehe°(bobe°, belo°) |
| mohu | - | bobe mohu belo | mohu°(bobe°, belo°) |
| sali | - | bobe sali belo | sali°(bobe°, belo°) |
| koka | - | bobe koka belo | koka°(bobe°, belo°) |
| megu | - | bobe megu belo | megu°(bobe°, belo°) |
| tabi | - | bobe tabi belo | tabi°(bobe°, belo°) |
| fehu | - | bobe fehu belo | fehu°(bobe°, belo°) |
| misu | - | bobe misu belo | misu°(bobe°, belo°) |
| medo | - | bobe medo belo | medo°(bobe°, belo°) |
| muke | - | bobe muke belo | muke°(bobe°, belo°) |
| kisa | - | bobe kisa belo | kisa°(bobe°, belo°) |
| maye | - | bobe maye belo | maye°(bobe°, belo°) |
| toyo | - | bobe toyo belo | toyo°(bobe°, belo°) |
| kilu | - | bobe kilu belo | kilu°(bobe°, belo°) |
| tugi | - | bobe tugi belo | tugi°(bobe°, belo°) |
| miwi | - | bobe miwi belo | miwi°(bobe°, belo°) |
| sose | - | bobe sose belo | sose°(bobe°, belo°) |
| mode | - | bobe mode belo | mode°(bobe°, belo°) |

## Space, time and event structure

| Word | Code or template | Input | Output |
|---|---|---|---|
| feye | - | bobe feye belo | feye°(bobe°, belo°) |
| soyu | - | bobe soyu belo | soyu°(bobe°, belo°) |
| lomo | - | bobe lomo belo | lomo°(bobe°, belo°) |
| fika | - | bobe fika belo | fika°(bobe°, belo°) |
| tahe | - | bobe tahe belo | tahe°(bobe°, belo°) |
| keba | - | bobe keba belo | keba°(bobe°, belo°) |
| lama | - | bobe lama belo | lama°(bobe°, belo°) |
| sulu | - | bobe sulu belo | sulu°(bobe°, belo°) |
| kewi | - | bobe kewi belo | kewi°(bobe°, belo°) |
| seda | - | bobe seda belo | seda°(bobe°, belo°) |
| fayo | - | bobe fayo belo | fayo°(bobe°, belo°) |
| bami | - | bobe bami belo | bami°(bobe°, belo°) |
| dude | - | bobe dude belo | dude°(bobe°, belo°) |
| gese | - | bobe gese belo | gese°(bobe°, belo°) |
| sasa | - | bobe sasa belo | sasa°(bobe°, belo°) |
| siwo | - | bobe siwo belo | siwo°(bobe°, belo°) |
| daku | - | bobe daku belo | daku°(bobe°, belo°) |
| goma | - | bobe goma belo | goma°(bobe°, belo°) |
| molu | - | bobe molu belo | molu°(bobe°, belo°) |
| gohu | - | bobe gohu | gohu°(bobe°) |
| mugu | - | bobe mugu | mugu°(bobe°) |
| hade | - | bobe hade | hade°(bobe°) |
| giyu | - | bobe giyu | giyu°(bobe°) |
| mohe | - | bobe mohe | mohe°(bobe°) |
| mumo | - | bobe mumo | mumo°(bobe°) |
| medu | - | bobe medu | medu°(bobe°) |
| bato | - | bobe bato | bato°(bobe°) |
| lowa | - | bobe lowa | lowa°(bobe°) |

## People, family and social relations

| Word | Code or template | Input | Output |
|---|---|---|---|
| ye | - | bobe ye | ye°(bobe°) |
| bala | - | bobe bala | bala°(bobe°) |
| sate | - | bobe sate | sate°(bobe°) |
| mala | - | bobe mala | mala°(bobe°) |
| papa | - | bobe papa | papa°(bobe°) |
| mama | - | bobe mama | mama°(bobe°) |
| ladi | - | bobe ladi | ladi°(bobe°) |
| fuge | - | bobe fuge | fuge°(bobe°) |
| pifi | - | bobe pifi | pifi°(bobe°) |
| mopa | - | bobe mopa | mopa°(bobe°) |
| boga | - | bobe na mopa boga | boga°(λx1:e.(⟨mopa°(x1)⟩), bobe°) |
| titu | - | bobe na bopi titu | titu°(λx1:e.(⟨bopi°(x1)⟩), bobe°) |
| kaho | - | bobe kaho | kaho°(bobe°) |
| lese | - | bobe lese | lese°(bobe°) |
| lesenye | - | bobe lesenye | lesenye°(bobe°) |
| leli | - | bobe leli | leli°(bobe°) |
| miya | - | bobe miya | miya°(bobe°) |
| lema | - | bobe lema | lema°(bobe°) |
| muda | - | bobe muda belo | muda°(bobe°, belo°) |
| dilu | - | bobe dilu belo | dilu°(bobe°, belo°) |
| gowe | - | wi gowe | gowe°(wi°) |
| sahi | - | wi sahi | sahi°(wi°) |
| fama | - | bobe fama | fama°(bobe°) |
| kala | - | bobe kala | kala°(bobe°) |
| pihu | - | bobe pihu | pihu°(bobe°) |
| sudi | - | bobe sudi | sudi°(bobe°) |
| bebi | - | bobe bebi | bebi°(bobe°) |
| buhe | - | bobe buhe | buhe°(bobe°) |
| lilo | - | bobe lilo | lilo°(bobe°) |
| lodu | - | bobe lodu wi | lodu°(bobe°, wi°) |
| damu | - | bobe damu | damu°(bobe°) |
| fufi | - | bobe fufi wi | fufi°(bobe°, wi°) |
| bila | - | bobe bila | bila°(bobe°) |
| dalo | - | bobe dalo wi | dalo°(bobe°, wi°) |
| gufu | - | bobe gufu wi | gufu°(bobe°, wi°) |
| sima | - | bobe sima wi | sima°(bobe°, wi°) |
| simanlema | - | bobe simanlema | simanlema°(bobe°) |
| simanmiya | - | bobe simanmiya | simanmiya°(bobe°) |
| mudanlema | - | bobe mudanlema | mudanlema°(bobe°) |
| mudanmiya | - | bobe mudanmiya | mudanmiya°(bobe°) |
| mudanladi | - | bobe mudanladi | mudanladi°(bobe°) |
| gufunlema | - | bobe gufunlema | gufunlema°(bobe°) |
| gufunmiya | - | bobe gufunmiya | gufunmiya°(bobe°) |

## Animals and plants

| Word | Code or template | Input | Output |
|---|---|---|---|
| luwo | - | bobe luwo | luwo°(bobe°) |
| gatu | - | bobe gatu | gatu°(bobe°) |
| foyo | - | bobe foyo | foyo°(bobe°) |
| fuli | - | bobe fuli | fuli°(bobe°) |
| fisa | - | bobe fisa | fisa°(bobe°) |
| tumu | - | bobe tumu | tumu°(bobe°) |
| lawo | - | bobe lawo | lawo°(bobe°) |
| luki | - | bobe luki | luki°(bobe°) |
| bime | - | bobe bime | bime°(bobe°) |
| dagi | - | bobe dagi | dagi°(bobe°) |
| hulu | - | bobe hulu | hulu°(bobe°) |
| kuso | - | bobe kuso | kuso°(bobe°) |
| sapi | - | bobe sapi | sapi°(bobe°) |
| kesa | - | bobe kesa | kesa°(bobe°) |
| hiha | - | bobe hiha | hiha°(bobe°) |
| dimi | - | bobe dimi | dimi°(bobe°) |
| dasu | - | bobe dasu | dasu°(bobe°) |
| tawe | - | bobe tawe | tawe°(bobe°) |
| sase | - | bobe sase | sase°(bobe°) |
| tupu | - | bobe tupu | tupu°(bobe°) |
| sisu | - | bobe sisu | sisu°(bobe°) |
| kuda | - | bobe kuda | kuda°(bobe°) |
| filu | - | bobe filu | filu°(bobe°) |
| malu | - | bobe malu | malu°(bobe°) |
| luha | - | bobe luha | luha°(bobe°) |
| hase | - | bobe hase | hase°(bobe°) |
| habi | - | bobe habi | habi°(bobe°) |
| muha | - | bobe muha | muha°(bobe°) |
| kemi | - | bobe kemi | kemi°(bobe°) |
| lewi | - | bobe lewi | lewi°(bobe°) |
| hagu | - | bobe hagu | hagu°(bobe°) |
| mewa | - | bobe mewa | mewa°(bobe°) |
| halo | - | bobe halo | halo°(bobe°) |
| faha | - | bobe faha | faha°(bobe°) |
| koto | - | bobe koto | koto°(bobe°) |
| bole | - | bobe bole | bole°(bobe°) |
| moko | - | bobe moko | moko°(bobe°) |
| gohi | - | bobe gohi | gohi°(bobe°) |
| lose | - | bobe lose | lose°(bobe°) |
| hoka | - | bobe hoka | hoka°(bobe°) |
| hobi | - | bobe hobi | hobi°(bobe°) |
| kebu | - | bobe kebu | kebu°(bobe°) |
| lehe | - | bobe lehe | lehe°(bobe°) |
| babo | - | bobe babo | babo°(bobe°) |
| dowi | - | bobe dowi | dowi°(bobe°) |
| libe | - | bobe libe | libe°(bobe°) |
| luwonmoho | - | bobe luwonmoho | luwonmoho°(bobe°) |
| tumunmiponluwo | - | bobe tumunmiponluwo | tumunmiponluwo°(bobe°) |
| wonhiha | - | bobe wonhiha | wonhiha°(bobe°) |
| tuwinmewa | - | bobe tuwinmewa | tuwinmewa°(bobe°) |
| tilangiwi | - | bobe tilangiwi | tilangiwi°(bobe°) |
| tilangiwinloyo | - | bobe tilangiwinloyo | tilangiwinloyo°(bobe°) |
| lawanbime | - | bobe lawanbime | lawanbime°(bobe°) |
| tusindehi | - | bobe tusindehi | tusindehi°(bobe°) |
| giwinteye | - | bobe giwinteye | giwinteye°(bobe°) |
| fulansuwi | - | bobe fulansuwi | fulansuwi°(bobe°) |
| tumungide | - | bobe tumungide | tumungide°(bobe°) |

## Food and drink

| Word | Code or template | Input | Output |
|---|---|---|---|
| dehi | - | bobe dehi | dehi°(bobe°) |
| mela | - | bobe mela | mela°(bobe°) |
| loti | - | bobe loti | loti°(bobe°) |
| mifa | - | bobe mifa | mifa°(bobe°) |
| fude | - | bobe fude | fude°(bobe°) |
| fawo | - | bobe fawo | fawo°(bobe°) |
| muya | - | bobe muya | muya°(bobe°) |
| sami | - | bobe sami | sami°(bobe°) |
| husa | - | bobe husa | husa°(bobe°) |
| kufa | - | bobe kufa | kufa°(bobe°) |
| hafi | - | bobe hafi | hafi°(bobe°) |
| huma | - | bobe huma | huma°(bobe°) |
| soya | - | bobe soya | soya°(bobe°) |
| sayu | - | bobe sayu | sayu°(bobe°) |
| wo | - | bobe wo | wo°(bobe°) |
| dite | - | bobe dite | dite°(bobe°) |
| gamo | - | bobe gamo | gamo°(bobe°) |
| supo | - | bobe supo | supo°(bobe°) |
| lufu | - | bobe lufu belo | lufu°(bobe°, belo°) |
| puse | - | bobe puse belo | puse°(bobe°, belo°) |
| fibo | - | bobe fibo belo | fibo°(bobe°, belo°) |
| suwe | - | bobe suwe | suwe°(bobe°) |
| lola | - | bobe lola wi | lola°(bobe°, wi°) |
| kofe | - | bobe kofe | kofe°(bobe°) |
| tapa | - | bobe tapa wi | tapa°(bobe°, wi°) |
| sowo | - | bobe sowo | sowo°(bobe°) |
| hafa | - | bobe hafa | hafa°(bobe°) |
| bahu | - | bobe bahu | bahu°(bobe°) |
| bahunlusinwa | - | bobe bahunlusinwa | bahunlusinwa°(bobe°) |
| fafe | - | bobe fafe | fafe°(bobe°) |
| kogi | - | bobe kogi | kogi°(bobe°) |
| meli | - | bobe meli | meli°(bobe°) |
| suka | - | bobe suka | suka°(bobe°) |
| hatu | - | bobe hatu | hatu°(bobe°) |
| kumansami | - | bobe kumansami | kumansami°(bobe°) |
| lolanfato | - | bobe lolanfato | lolanfato°(bobe°) |
| fudenfuhu | - | bobe fudenfuhu | fudenfuhu°(bobe°) |
| fudenlola | - | bobe fudenlola | fudenlola°(bobe°) |

## Geography, nature and weather

| Word | Code or template | Input | Output |
|---|---|---|---|
| hala | - | bobe hala | hala°(bobe°) |
| wa | - | bobe wa | wa°(bobe°) |
| hiwo | - | bobe hiwo | hiwo°(bobe°) |
| site | - | bobe site | site°(bobe°) |
| fewe | - | bobe fewe | fewe°(bobe°) |
| biso | - | bobe biso | biso°(bobe°) |
| kawa | - | bobe kawa | kawa°(bobe°) |
| tahi | - | bobe tahi | tahi°(bobe°) |
| fehe | - | bobe fehe | fehe°(bobe°) |
| file | - | bobe file | file°(bobe°) |
| telu | - | bobe telu | telu°(bobe°) |
| huya | - | bobe huya | huya°(bobe°) |
| huwo | - | bobe huwo | huwo°(bobe°) |
| lala | - | bobe lala | lala°(bobe°) |
| mifu | - | mifu | mifu°() |
| mawo | - | mawo | mawo°() |
| siha | - | bobe siha | siha°(bobe°) |
| miwe | - | bobe miwe | miwe°(bobe°) |
| sule | - | bobe sule | sule°(bobe°) |
| huwa | - | bobe huwa | huwa°(bobe°) |
| tipi | - | bobe tipi | tipi°(bobe°) |
| geye | - | bobe geye | geye°(bobe°) |
| duli | - | bobe duli | duli°(bobe°) |
| tise | - | bobe tise | tise°(bobe°) |
| tuho | - | bobe tuho | tuho°(bobe°) |
| lole | - | bobe lole | lole°(bobe°) |
| lago | - | bobe lago | lago°(bobe°) |
| posa | - | bobe posa | posa°(bobe°) |
| gebo | - | bobe gebo | gebo°(bobe°) |
| lumi | - | bobe lumi | lumi°(bobe°) |
| feya | - | bobe feya | feya°(bobe°) |
| sili | - | bobe sili | sili°(bobe°) |
| dimo | - | bobe dimo | dimo°(bobe°) |
| sumu | - | bobe sumu | sumu°(bobe°) |
| moda | - | bobe moda | moda°(bobe°) |
| motu | - | bobe motu | motu°(bobe°) |
| muwo | - | bobe muwo | muwo°(bobe°) |
| lefe | - | bobe lefe | lefe°(bobe°) |
| hiye | - | bobe hiye | hiye°(bobe°) |
| tuga | - | bobe tuga | tuga°(bobe°) |
| sosi | - | bobe sosi | sosi°(bobe°) |
| kudu | - | bobe kudu | kudu°(bobe°) |
| kita | - | bobe kita | kita°(bobe°) |
| meda | - | bobe meda | meda°(bobe°) |
| busi | - | bobe busi | busi°(bobe°) |
| fowe | - | bobe fowe | fowe°(bobe°) |
| mimu | - | bobe mimu | mimu°(bobe°) |
| lumo | - | bobe lumo | lumo°(bobe°) |
| kuko | - | bobe kuko | kuko°(bobe°) |
| lahi | - | bobe lahi | lahi°(bobe°) |
| tifo | - | bobe tifo | tifo°(bobe°) |
| laba | - | bobe laba | laba°(bobe°) |
| gesu | - | bobe gesu | gesu°(bobe°) |
| silinloyo | - | bobe silinloyo | silinloyo°(bobe°) |
| tumunhiwo | - | bobe tumunhiwo | tumunhiwo°(bobe°) |
| wondesa | - | bobe wondesa | wondesa°(bobe°) |
| huwanhuya | - | bobe huwanhuya | huwanhuya°(bobe°) |

## Language, signs and communication

| Word | Code or template | Input | Output |
|---|---|---|---|
| kata | - | bobe kata | kata°(bobe°) |
| fuma | - | bobe fuma | fuma°(bobe°) |
| tope | - | bobe tope | tope°(bobe°) |
| hila | - | bobe hila | hila°(bobe°) |
| mihi | - | bobe mihi | mihi°(bobe°) |
| dewonmihi | - | wi kobuntowa dewonmihi | ∃x1:e.((dewonmihi°(x1) ∧ kobuntowa°(wi°, x1))) |
| piki | - | bobe piki | piki°(bobe°) |
| samo | - | bobe samo | samo°(bobe°) |
| soma | - | bobe soma belo | soma°(bobe°, belo°) |
| fafu | - | bobe fafu belo | fafu°(bobe°, belo°) |
| meki | - | bobe meki | meki°(bobe°) |
| dawi | - | bobe dawi belo | dawi°(bobe°, belo°) |
| tubo | - | bobe tubo belo | tubo°(bobe°, belo°) |
| demi | - | bobe demi belo | demi°(bobe°, belo°) |
| hahe | - | bobe hahe | hahe°(bobe°) |
| humu | - | bobe humu | humu°(bobe°) |
| folu | - | bobe folu | folu°(bobe°) |
| keho | - | bobe keho | keho°(bobe°) |
| heya | - | na wi biye ni kahe ni heya | heya°(kahe°(⟨biye°(wi°)⟩)) |
| katanpihu | - | bobe katanpihu | katanpihu°(bobe°) |
| katanbuku | - | bobe katanbuku | katanbuku°(bobe°) |
| muwenpihu | - | wi soma muwenpihu | ∃x1:e.((muwenpihu°(x1) ∧ soma°(wi°, x1))) |
| katandudo | - | bobe katandudo | katandudo°(bobe°) |
| katanmemo | - | bobe katanmemo | katanmemo°(bobe°) |
| katantila | - | bobe katantila | katantila°(bobe°) |
| katantope | - | kata katantope tope | ∃x1:e.((kata°(x1) ∧ ∃x2:e.((tope°(x2) ∧ katantope°(x1, x2))))) |
| fumanmiwo | - | wi fumanmiwo pima oSuli | ∃x1:e.((pima°(x1) ∧ fumanmiwo°(wi°, x1, famo°(Text("Suli"))))) |
| fidunheya | - | wi fidunheya na yu biye | fidunheya°(wi°, ⟨biye°(yu°)⟩) |
| kilunmihi | - | bobe kilunmihi | kilunmihi°(bobe°) |
| katanlihu | - | bobe katanlihu | katanlihu°(bobe°) |
| katanfati | - | bobe katanfati | katanfati°(bobe°) |
| katanhumu | - | bobe katanhumu | katanhumu°(bobe°) |
| katankihi | - | bobe katankihi | katankihi°(bobe°) |
| katanfafu | - | wi katanfafu bobe | katanfafu°(wi°, bobe°) |
| katanteye | - | bobe katanteye | katanteye°(bobe°) |
| katanfusa | - | bobe katanfusa | katanfusa°(bobe°) |
| katanpima | - | bobe katanpima | katanpima°(bobe°) |
| fihanya | - | bobe fihanya | fihanya°(bobe°) |
| bifonheya | - | bobe bifonheya | bifonheya°(bobe°) |
| bifonmemo | - | bobe bifonmemo | bifonmemo°(bobe°) |
| muwensoma | - | wi muwensoma fila | ∃x1:e.((fila°(x1) ∧ muwensoma°(wi°, x1))) |
| heyanfiha | - | wi heyanfiha na na fagi paso tame ni kahe ni bifo | ∃x1:e.((bifo°(x1) ∧ heyanfiha°(wi°, kahe°(⟨(2 > 1)⟩), x1))) |
| kobunmoye | - | wi kobunmoye toya | ∃x1:e.((toya°(x1) ∧ kobunmoye°(wi°, x1))) |
| kobuntowa | - | wi kobuntowa mihi | ∃x1:e.((mihi°(x1) ∧ kobuntowa°(wi°, x1))) |
| kobunfahi | - | bobe kobunfahi | kobunfahi°(bobe°) |

## Attributes, scales and colors

| Word | Code or template | Input | Output |
|---|---|---|---|
| biga | - | bobe biga | biga°(bobe°) |
| tila | - | bobe tila | tila°(bobe°) |
| meyu | - | bobe meyu | meyu°(bobe°) |
| poto | - | bobe poto | poto°(bobe°) |
| hamo | - | bobe hamo | hamo°(bobe°) |
| doso | - | bobe doso | doso°(bobe°) |
| kasu | - | bobe kasu | kasu°(bobe°) |
| leso | - | bobe leso | leso°(bobe°) |
| fuhu | - | bobe fuhu | fuhu°(bobe°) |
| saha | - | bobe saha | saha°(bobe°) |
| hoto | - | bobe hoto | hoto°(bobe°) |
| sebe | - | bobe sebe | sebe°(bobe°) |
| mabi | - | bobe mabi | mabi°(bobe°) |
| dayo | - | bobe dayo | dayo°(bobe°) |
| boso | - | bobe boso | boso°(bobe°) |
| pame | - | bobe pame | pame°(bobe°) |
| foya | - | bobe foya | foya°(bobe°) |
| gelo | - | bobe gelo | gelo°(bobe°) |
| saso | - | bobe saso | saso°(bobe°) |
| subi | - | bobe subi | subi°(bobe°) |
| pafu | - | bobe pafu | pafu°(bobe°) |
| pifa | - | bobe pifa | pifa°(bobe°) |
| mahu | - | bobe mahu | mahu°(bobe°) |
| sogo | - | bobe sogo | sogo°(bobe°) |
| huwe | - | bobe huwe | huwe°(bobe°) |
| kuma | - | bobe kuma | kuma°(bobe°) |
| desa | - | bobe desa belo | desa°(bobe°, belo°) |
| degi | - | wi na tila degi ni yu | degi°(λx1:e.(⟨tila°(x1)⟩), wi°, yu°) |
| dowe | - | bobe dowe wi | dowe°(bobe°, wi°) |
| siho | - | bobe siho | siho°(bobe°) |
| miwa | - | bobe miwa | miwa°(bobe°) |
| lisa | - | bobe lisa | lisa°(bobe°) |
| pawo | - | bobe pawo | pawo°(bobe°) |
| hebi | - | bobe hebi | hebi°(bobe°) |
| lafa | - | bobe lafa | lafa°(bobe°) |
| salo | - | bobe salo | salo°(bobe°) |
| leba | - | bobe leba | leba°(bobe°) |
| lede | - | bobe lede | lede°(bobe°) |
| moga | - | bobe moga | moga°(bobe°) |
| hipa | - | bobe hipa | hipa°(bobe°) |
| desu | - | bobe desu | desu°(bobe°) |
| leyo | - | bobe leyo | leyo°(bobe°) |
| faba | - | bobe faba | faba°(bobe°) |
| muye | - | bobe muye | muye°(bobe°) |
| mali | - | bobe mali | mali°(bobe°) |
| luya | - | bobe luya | luya°(bobe°) |
| moho | - | bobe moho | moho°(bobe°) |
| dewo | - | bobe dewo | dewo°(bobe°) |
| segi | - | bobe segi | segi°(bobe°) |
| kiku | - | bobe kiku | kiku°(bobe°) |
| mole | - | bobe mole | mole°(bobe°) |
| safu | - | bobe safu | safu°(bobe°) |
| kaha | - | bobe kaha | kaha°(bobe°) |
| mafa | - | bobe mafa | mafa°(bobe°) |
| lihu | - | bobe lihu | lihu°(bobe°) |
| teye | - | bobe teye | teye°(bobe°) |
| tuwi | - | bobe tuwi | tuwi°(bobe°) |
| lame | - | bobe lame | lame°(bobe°) |
| kafa | - | bobe kafa | kafa°(bobe°) |
| masu | - | bobe masu | masu°(bobe°) |
| saki | - | bobe saki | saki°(bobe°) |
| duyu | - | bobe duyu | duyu°(bobe°) |
| deda | - | bobe deda | deda°(bobe°) |
| muwa | - | bobe muwa | muwa°(bobe°) |
| siwe | - | bobe siwe | siwe°(bobe°) |
| dale | - | bobe dale | dale°(bobe°) |
| hesi | - | bobe hesi | hesi°(bobe°) |
| kifo | - | bobe kifo wi | kifo°(bobe°, wi°) |
| leha | - | bobe leha | leha°(bobe°) |
| hema | - | bobe hema | hema°(bobe°) |
| dudo | - | bobe dudo | dudo°(bobe°) |
| halu | - | bobe halu | halu°(bobe°) |
| foye | - | bobe foye | foye°(bobe°) |
| lawa | - | bobe lawa | lawa°(bobe°) |
| sota | - | bobe sota | sota°(bobe°) |
| tihu | - | bobe tihu | tihu°(bobe°) |
| bili | - | bobe bili | bili°(bobe°) |
| baha | - | bobe baha | baha°(bobe°) |
| mopu | - | bobe mopu | mopu°(bobe°) |
| meho | - | bobe meho | meho°(bobe°) |
| dade | - | bobe dade | dade°(bobe°) |
| gihe | - | bobe gihe | gihe°(bobe°) |
| mitu | - | bobe mitu | mitu°(bobe°) |
| sesi | - | bobe sesi | sesi°(bobe°) |
| hati | - | bobe hati | hati°(bobe°) |
| tusi | - | bobe tusi | tusi°(bobe°) |
| tuyo | - | bobe tuyo | tuyo°(bobe°) |
| fime | - | bobe fime | fime°(bobe°) |
| somu | - | bobe somu | somu°(bobe°) |
| sope | - | bobe sope | sope°(bobe°) |
| lofa | - | bobe lofa | lofa°(bobe°) |
| hefo | - | bobe hefo | hefo°(bobe°) |
| popa | - | bobe popa | popa°(bobe°) |
| feyu | - | bobe feyu | feyu°(bobe°) |
| sale | - | bobe sale | sale°(bobe°) |
| seme | - | bobe seme | seme°(bobe°) |
| suse | - | bobe suse | suse°(bobe°) |
| melo | - | bobe melo | melo°(bobe°) |
| kase | - | bobe kase | kase°(bobe°) |
| layo | - | bobe layo | layo°(bobe°) |
| biwo | - | bobe biwo | biwo°(bobe°) |
| fefe | - | luhi fefe wi | fefe°(λx1:e.(⟨luhi°(x1)⟩), wi°) |
| kado | - | bobe na mopa kado kasu | kado°(λx1:e.(⟨mopa°(x1)⟩), λx2:e.(⟨kasu°(x2)⟩), bobe°) |
| bama | - | wo bama na fagi limo | ∃x1:e.((wo°(x1) ∧ bama°(x1, kilograms(2)))) |
| safe | - | wi safe gumi | ∃x1:e.((gumi°(x1) ∧ safe°(wi°, x1))) |
| meyunbama | - | gumi meyunbama na sihi mula | ∃x1:e.((gumi°(x1) ∧ meyunbama°(x1, meters(10)))) |
| dowenbama | - | kowa dowenbama suho na sihi mula | dowenbama°(kowa°, suho°, meters(10)) |
| hebinbama | - | bobe hebinbama na fagi limo | hebinbama°(bobe°, kilograms(2)) |
| lehanbama | - | lago lehanbama na sihi mula | ∃x1:e.((lago°(x1) ∧ lehanbama°(x1, meters(10)))) |
| lebanbama | - | gapu lebanbama na tame mula | ∃x1:e.((gapu°(x1) ∧ lebanbama°(x1, meters(1)))) |
| hamonbama | - | tumu hamonbama na sihi mula | ∃x1:e.((tumu°(x1) ∧ hamonbama°(x1, meters(10)))) |
| mabinbama | - | bobe mabinbama belo | mabinbama°(bobe°, belo°) |
| kasundesa | - | bobe kasundesa belo | kasundesa°(bobe°, belo°) |
| lesondesa | - | bobe lesondesa belo | lesondesa°(bobe°, belo°) |
| kasunmegu | - | bobe kasunmegu wi | kasunmegu°(bobe°, wi°) |
| lesontabi | - | bobe lesontabi wi | lesontabi°(bobe°, wi°) |

## Feelings, life and health

| Word | Code or template | Input | Output |
|---|---|---|---|
| huho | - | bobe huho | huho°(bobe°) |
| gima | - | bobe gima | gima°(bobe°) |
| luhi | - | bobe luhi | luhi°(bobe°) |
| lake | - | bobe lake | lake°(bobe°) |
| gusa | - | bobe gusa | gusa°(bobe°) |
| togu | - | bobe togu | togu°(bobe°) |
| biye | - | bobe biye | biye°(bobe°) |
| simu | - | bobe simu | simu°(bobe°) |
| giwi | - | bobe giwi | giwi°(bobe°) |
| mati | - | bobe mati | mati°(bobe°) |
| bimu | - | bobe bimu | bimu°(bobe°) |
| dodi | - | bobe dodi | dodi°(bobe°) |
| kobu | - | bobe kobu wi | kobu°(bobe°, wi°) |
| fafa | - | bobe fafa wi | fafa°(bobe°, wi°) |
| hapa | - | bobe hapa wi | hapa°(bobe°, wi°) |
| tule | - | bobe tule wi | tule°(bobe°, wi°) |
| dogo | - | bobe dogo wi | dogo°(bobe°, wi°) |
| dita | - | bobe dita wi | dita°(bobe°, wi°) |
| diso | - | bobe diso wi | diso°(bobe°, wi°) |
| toya | - | bobe toya | toya°(bobe°) |
| gito | - | bobe gito | gito°(bobe°) |
| mawi | - | bobe mawi | mawi°(bobe°) |
| mose | - | bobe mose | mose°(bobe°) |
| seyo | - | bobe seyo wi | seyo°(bobe°, wi°) |
| laye | - | bobe laye | laye°(bobe°) |
| golunhasa | - | bobe golunhasa | golunhasa°(bobe°) |
| tulenmawi | - | bobe tulenmawi | tulenmawi°(bobe°) |
| kobunmuhi | - | bobe kobunmuhi | kobunmuhi°(bobe°) |
| moganmafa | - | bobe moganmafa | moganmafa°(bobe°) |
| gimangoha | - | bobe gimangoha | gimangoha°(bobe°) |
| fasanlafi | - | bobe fasanlafi | fasanlafi°(bobe°) |
| topentila | - | bobe topentila | topentila°(bobe°) |
| labonhehi | - | bobe labonhehi | labonhehi°(bobe°) |
| labonmeka | - | wi labonmeka yu | labonmeka°(wi°, yu°) |
| giwinsulu | - | bobe giwinsulu | giwinsulu°(bobe°) |
| giwinguyo | - | bobe giwinguyo | giwinguyo°(bobe°) |
| fudenfalo | - | bobe fudenfalo | fudenfalo°(bobe°) |
| kamanfudo | - | bobe kamanfudo | kamanfudo°(bobe°) |
| famanwa | - | bobe famanwa | famanwa°(bobe°) |

## Activities and posture

| Word | Code or template | Input | Output |
|---|---|---|---|
| fiti | - | bobe fiti | fiti°(bobe°) |
| taye | - | bobe taye | taye°(bobe°) |
| lafi | - | bobe lafi | lafi°(bobe°) |
| haya | - | bobe haya | haya°(bobe°) |
| kode | - | bobe kode | kode°(bobe°) |
| hami | - | bobe hami | hami°(bobe°) |
| taha | - | bobe taha | taha°(bobe°) |
| peya | - | bobe peya | peya°(bobe°) |
| mamo | - | bobe mamo | mamo°(bobe°) |
| diki | - | bobe diki wi | diki°(bobe°, wi°) |
| pilo | - | bobe pilo wi | pilo°(bobe°, wi°) |
| kefe | - | bobe kefe wi | kefe°(bobe°, wi°) |
| sofo | - | bobe sofo wi | sofo°(bobe°, wi°) |
| liya | - | bobe liya wi | liya°(bobe°, wi°) |
| giwa | - | bobe giwa wi | giwa°(bobe°, wi°) |

## Perception, cognition and attitudes

| Word | Code or template | Input | Output |
|---|---|---|---|
| lowi | - | bobe lowi wi | lowi°(bobe°, wi°) |
| poda | - | bobe poda belo | poda°(bobe°, belo°) |
| lile | - | bobe lile wi | lile°(bobe°, wi°) |
| gumo | - | bobe gumo belo | gumo°(bobe°, belo°) |
| kasi | - | bobe kasi wi | kasi°(bobe°, wi°) |
| fasi | - | wi fasi bobe | fasi°(wi°, bobe°) |
| fapo | - | wi fapo bobe | fapo°(wi°, bobe°) |
| gapo | - | bobe gapo wi | gapo°(bobe°, wi°) |
| puti | - | bobe puti belo | puti°(bobe°, belo°) |
| balu | - | bobe balu belo | balu°(bobe°, belo°) |
| puha | - | bobe puha belo | puha°(bobe°, belo°) |
| kupi | - | bobe kupi belo | kupi°(bobe°, belo°) |
| guhe | - | bobe guhe belo | guhe°(bobe°, belo°) |
| tosu | - | bobe tosu belo | tosu°(bobe°, belo°) |
| luda | - | wi luda na wi mamo | luda°(wi°, ⟨mamo°(wi°)⟩) |
| duba | - | bobe na kosanpehi duba | duba°(⟨kosanpehi°(bobe°)⟩) |
| ludanfolo | - | wi ludanfolo yu | ludanfolo°(wi°, yu°) |
| tahu | - | wi tahu na wi mamo | tahu°(wi°, ⟨mamo°(wi°)⟩) |
| temo | - | wi temo na wi mamo | temo°(wi°, ⟨mamo°(wi°)⟩) |
| mefi | - | bobe mefi belo | mefi°(bobe°, belo°) |
| libi | - | wi libi na wi mamo | libi°(wi°, ⟨mamo°(wi°)⟩) |
| tigo | - | wi tigo na wi mamo | tigo°(wi°, ⟨mamo°(wi°)⟩) |
| pedo | - | wi pedo na wi mamo | pedo°(wi°, ⟨mamo°(wi°)⟩) |
| seye | - | wi seye na wi mamo | seye°(wi°, ⟨mamo°(wi°)⟩) |
| goha | - | wi goha na wi mamo | goha°(wi°, ⟨mamo°(wi°)⟩) |
| hawi | - | wi hawi polinwe | hawi°(wi°, hefa°(λH1:N.(⟨∃x1:e.((polinwe°(x1) ∧ H1(x1)))⟩))) |

## Motion, routes and position

| Word | Code or template | Input | Output |
|---|---|---|---|
| diye | - | bobe diye belo | diye°(bobe°, belo°) |
| meka | - | bobe meka belo | meka°(bobe°, belo°) |
| kuwo | - | bobe kuwo belo | kuwo°(bobe°, belo°) |
| fudo | - | bobe fudo belo | fudo°(bobe°, belo°) |
| buyo | - | bobe buyo belo | buyo°(bobe°, belo°) |
| gide | - | bobe gide belo | gide°(bobe°, belo°) |
| luwa | - | bobe luwa belo | luwa°(bobe°, belo°) |
| kamu | - | bobe kamu belo | kamu°(bobe°, belo°) |
| lela | - | wi lela bobe yu | lela°(wi°, bobe°, yu°) |
| haye | - | bobe haye belo | haye°(bobe°, belo°) |
| bogi | - | bobe bogi wi | bogi°(bobe°, wi°) |
| fula | - | bobe fula | fula°(bobe°) |
| satu | - | bobe satu wi | satu°(bobe°, wi°) |
| taka | - | bobe taka | taka°(bobe°) |
| kila | - | bobe kila | kila°(bobe°) |
| baya | - | bobe baya | baya°(bobe°) |
| hehi | - | bobe hehi wi | hehi°(bobe°, wi°) |
| dape | - | bobe dape | dape°(bobe°) |
| deyu | - | bobe deyu wi | deyu°(bobe°, wi°) |
| laso | - | bobe laso wi | laso°(bobe°, wi°) |
| late | - | wi late bobe yu | late°(wi°, bobe°, yu°) |
| kehu | - | bobe kehu | kehu°(bobe°) |
| fega | - | bobe fega | fega°(bobe°) |
| piko | - | bobe piko | piko°(bobe°) |
| kapa | - | bobe kapa | kapa°(bobe°) |
| suye | - | bobe suye wi | suye°(bobe°, wi°) |
| mele | - | bobe mele wi | mele°(bobe°, wi°) |
| legi | - | bobe legi wi | legi°(bobe°, wi°) |
| fofa | - | bobe fofa wi | fofa°(bobe°, wi°) |
| tewi | - | bobe tewi | tewi°(bobe°) |
| pasa | - | bobe pasa | pasa°(bobe°) |
| liki | - | bobe liki | liki°(bobe°) |
| hake | - | bobe hake | hake°(bobe°) |
| mile | - | bobe mile | mile°(bobe°) |
| dema | - | bobe dema | dema°(bobe°) |
| sepa | - | bobe sepa | sepa°(bobe°) |
| puhi | - | bobe puhi | puhi°(bobe°) |
| fesi | - | bobe fesi | fesi°(bobe°) |
| sosa | - | bobe sosa | sosa°(bobe°) |
| musu | - | bobe musu | musu°(bobe°) |
| loyu | - | bobe loyu | loyu°(bobe°) |
| piwa | - | bobe piwa | piwa°(bobe°) |
| mete | - | bobe mete | mete°(bobe°) |
| gilo | - | bobe gilo | gilo°(bobe°) |
| duse | - | bobe duse | duse°(bobe°) |
| tewinbopo | - | bobe tewinbopo | tewinbopo°(bobe°) |
| tewinpati | - | bobe tewinpati | tewinpati°(bobe°) |
| tewinmeka | - | bobe tewinmeka kowa | tewinmeka°(bobe°, kowa°) |
| kapansegi | - | bobe kapansegi | kapansegi°(bobe°) |
| lasonsegi | - | bobe lasonsegi | lasonsegi°(bobe°) |
| suwinloyo | - | bobe suwinloyo | suwinloyo°(bobe°) |
| feganfudo | - | bobe feganfudo mesa | ∃x1:e.((mesa°(x1) ∧ feganfudo°(bobe°, x1))) |
| pikonfudo | - | bobe pikonfudo buwo | ∃x1:e.((buwo°(x1) ∧ pikonfudo°(bobe°, x1))) |
| seginfudo | - | bobe seginfudo hala | ∃x1:e.((hala°(x1) ∧ seginfudo°(bobe°, x1))) |

## The body

| Word | Code or template | Input | Output |
|---|---|---|---|
| laga | - | bobe laga | laga°(bobe°) |
| poli | - | bobe poli | poli°(bobe°) |
| kaki | - | bobe kaki | kaki°(bobe°) |
| mipo | - | bobe mipo | mipo°(bobe°) |
| fasa | - | bobe fasa | fasa°(bobe°) |
| kaku | - | bobe kaku | kaku°(bobe°) |
| mata | - | bobe mata | mata°(bobe°) |
| mimi | - | bobe mimi | mimi°(bobe°) |
| midi | - | bobe midi | midi°(bobe°) |
| buka | - | bobe buka | buka°(bobe°) |
| buya | - | bobe buya | buya°(bobe°) |
| buyandisi | - | bobe buyandisi | buyandisi°(bobe°) |
| lafo | - | bobe lafo | lafo°(bobe°) |
| lufo | - | bobe lufo | lufo°(bobe°) |
| fala | - | bobe fala | fala°(bobe°) |
| lasi | - | bobe lasi | lasi°(bobe°) |
| moyo | - | bobe moyo | moyo°(bobe°) |
| kimo | - | bobe kimo | kimo°(bobe°) |
| hota | - | bobe hota | hota°(bobe°) |
| teko | - | bobe teko | teko°(bobe°) |
| mape | - | bobe mape | mape°(bobe°) |
| talu | - | bobe talu | talu°(bobe°) |
| kuwe | - | bobe kuwe | kuwe°(bobe°) |
| golu | - | bobe golu | golu°(bobe°) |
| hisa | - | bobe hisa | hisa°(bobe°) |
| keme | - | bobe keme | keme°(bobe°) |
| meye | - | bobe meye | meye°(bobe°) |
| dada | - | bobe dada | dada°(bobe°) |
| dosa | - | bobe dosa | dosa°(bobe°) |
| toma | - | bobe toma | toma°(bobe°) |
| lalu | - | bobe lalu | lalu°(bobe°) |
| soke | - | bobe soke | soke°(bobe°) |
| peha | - | bobe peha | peha°(bobe°) |
| goba | - | bobe goba | goba°(bobe°) |
| mubu | - | bobe mubu | mubu°(bobe°) |
| polinmubu | - | bobe polinmubu | polinmubu°(bobe°) |
| kakinmubu | - | bobe kakinmubu | kakinmubu°(bobe°) |
| lula | - | bobe lula | lula°(bobe°) |
| moge | - | bobe moge | moge°(bobe°) |
| laya | - | bobe laya | laya°(bobe°) |
| hayo | - | bobe hayo | hayo°(bobe°) |
| simi | - | bobe simi | simi°(bobe°) |
| kawi | - | bobe kawi | kawi°(bobe°) |
| limu | - | bobe limu | limu°(bobe°) |
| lale | - | bobe lale | lale°(bobe°) |
| dafo | - | bobe dafo | dafo°(bobe°) |
| suwa | - | bobe suwa | suwa°(bobe°) |
| hipu | - | bobe hipu | hipu°(bobe°) |
| tume | - | bobe tume | tume°(bobe°) |
| kiba | - | bobe kiba | kiba°(bobe°) |
| komu | - | bobe komu | komu°(bobe°) |
| bugi | - | bobe bugi | bugi°(bobe°) |

## Time and cycles

| Word | Code or template | Input | Output |
|---|---|---|---|
| guyo | - | bobe guyo | guyo°(bobe°) |
| hali | - | bobe hali | hali°(bobe°) |
| kose | - | bobe kose | kose°(bobe°) |
| pagi | - | bobe pagi | pagi°(bobe°) |
| fulo | - | bobe fulo | fulo°(bobe°) |
| mesi | - | bobe mesi | mesi°(bobe°) |
| liwi | - | bobe liwi | liwi°(bobe°) |
| sipu | - | bobe sipu | sipu°(bobe°) |
| pulu | - | bobe pulu | pulu°(bobe°) |
| towo | - | bobe towo | towo°(bobe°) |
| faya | - | bobe faya | faya°(bobe°) |
| leto | - | bobe leto | leto°(bobe°) |
| fowo | - | bobe fowo | fowo°(bobe°) |
| dibu | - | bobe dibu | dibu°(bobe°) |
| lomunseda | - | bobe lomunseda | lomunseda°(bobe°) |
| fulonmesi | - | bobe fulonmesi | fulonmesi°(bobe°) |
| guyondudo | - | bobe guyondudo | guyondudo°(bobe°) |
| tilanseda | - | bobe tilanseda | tilanseda°(bobe°) |
| meyunseda | - | wi mamo ni fohi meyunseda | ∃r1:e.((mamo(r1, wi°) ∧ meyunseda°(r1))) |
| potonseda | - | wi mamo ni fohi potonseda | ∃r1:e.((mamo(r1, wi°) ∧ potonseda°(r1))) |
| sedanlama | - | bobe sedanlama | sedanlama°(bobe°) |

## Actions and changes

| Word | Code or template | Input | Output |
|---|---|---|---|
| paho | - | bobe paho wi | paho°(bobe°, wi°) |
| sika | - | bobe sika wi | sika°(bobe°, wi°) |
| tuku | - | wi tuku bobe yu | tuku°(wi°, bobe°, yu°) |
| tawa | - | bobe tawa wi | tawa°(bobe°, wi°) |
| maba | - | wi maba bobe yu | maba°(wi°, bobe°, yu°) |
| duwa | - | bobe duwa | duwa°(bobe°) |
| laki | - | bobe laki wi | laki°(bobe°, wi°) |
| koho | - | bobe koho wi | koho°(bobe°, wi°) |
| pela | - | bobe pela wi | pela°(bobe°, wi°) |
| tebu | - | bobe tebu wi | tebu°(bobe°, wi°) |
| hasa | - | bobe hasa | hasa°(bobe°) |
| fedi | - | bobe fedi wi | fedi°(bobe°, wi°) |
| pehi | - | bobe pehi wi | pehi°(bobe°, wi°) |
| kosanpehi | - | bobe na kosanpehi duba | duba°(⟨kosanpehi°(bobe°)⟩) |
| kewa | - | bobe kewa | kewa°(bobe°) |
| hika | - | bobe hika wi | hika°(bobe°, wi°) |
| layu | - | bobe layu wi | layu°(bobe°, wi°) |
| mobo | - | bobe mobo wi | mobo°(bobe°, wi°) |
| kusu | - | bobe kusu wi | kusu°(bobe°, wi°) |
| futa | - | bobe futa wi | futa°(bobe°, wi°) |
| tihi | - | bobe tihi wi | tihi°(bobe°, wi°) |
| folo | - | bobe folo wi | folo°(bobe°, wi°) |
| liti | - | bobe liti wi | liti°(bobe°, wi°) |
| muhi | - | bobe muhi wi | muhi°(bobe°, wi°) |
| bita | - | bobe bita wi | bita°(bobe°, wi°) |
| lulu | - | bobe lulu | lulu°(bobe°) |
| sele | - | bobe sele wi | sele°(bobe°, wi°) |
| kuli | - | bobe kuli | kuli°(bobe°) |
| fifu | - | bobe fifu wi | fifu°(bobe°, wi°) |
| kego | - | bobe kego wi | kego°(bobe°, wi°) |
| mehu | - | bobe mehu | mehu°(bobe°) |
| domu | - | bobe domu wi | domu°(bobe°, wi°) |
| fema | - | bobe fema wi | fema°(bobe°, wi°) |
| mawa | - | bobe mawa wi | mawa°(bobe°, wi°) |
| liko | - | bobe liko wi | liko°(bobe°, wi°) |
| lasa | - | bobe lasa wi | lasa°(bobe°, wi°) |
| kuya | - | bobe kuya wi | kuya°(bobe°, wi°) |
| lipu | - | bobe lipu wi | lipu°(bobe°, wi°) |
| suba | - | bobe suba wi | suba°(bobe°, wi°) |
| fiwe | - | bobe fiwe wi | fiwe°(bobe°, wi°) |
| lofe | - | bobe lofe wi | lofe°(bobe°, wi°) |
| pohe | - | bobe pohe wi | pohe°(bobe°, wi°) |
| bafi | - | bobe bafi | bafi°(bobe°) |
| tega | - | bobe tega wi | tega°(bobe°, wi°) |
| meya | - | bobe meya wi | meya°(bobe°, wi°) |
| tamo | - | bobe tamo wi | tamo°(bobe°, wi°) |
| hasu | - | bobe hasu wi | hasu°(bobe°, wi°) |
| kihi | - | wi kihi bobe yu | kihi°(wi°, bobe°, yu°) |
| sape | - | bobe sape wi | sape°(bobe°, wi°) |
| deto | - | bobe deto wi | deto°(bobe°, wi°) |
| sopi | - | bobe sopi wi | sopi°(bobe°, wi°) |
| semu | - | bobe semu wi | semu°(bobe°, wi°) |
| sama | - | wi sama bobe yu | sama°(wi°, bobe°, yu°) |
| muso | - | bobe muso wi | muso°(bobe°, wi°) |
| hama | - | bobe hama wi | hama°(bobe°, wi°) |
| lebe | - | bobe lebe wi | lebe°(bobe°, wi°) |
| fiha | - | wi fiha bobe yu | fiha°(wi°, bobe°, yu°) |
| paga | - | wi paga bobe yu | paga°(wi°, bobe°, yu°) |
| fidu | - | bobe fidu wi | fidu°(bobe°, wi°) |
| foba | - | bobe foba wi | foba°(bobe°, wi°) |
| sata | - | bobe sata wi | sata°(bobe°, wi°) |
| sige | - | bobe sige wi | sige°(bobe°, wi°) |
| fahi | - | bobe fahi wi | fahi°(bobe°, wi°) |
| bopo | - | bobe bopo | bopo°(bobe°) |
| pati | - | bobe pati | pati°(bobe°) |
| fumu | - | bobe fumu | fumu°(bobe°) |
| suki | - | bobe suki wi | suki°(bobe°, wi°) |
| hufi | - | bobe hufi wi | hufi°(bobe°, wi°) |
| lahe | - | bobe lahe wi | lahe°(bobe°, wi°) |
| gela | - | bobe gela wi | gela°(bobe°, wi°) |
| lehu | - | bobe lehu wi | lehu°(bobe°, wi°) |
| tudu | - | bobe tudu | tudu°(bobe°) |
| fusi | - | bobe fusi wi | fusi°(bobe°, wi°) |
| hole | - | bobe hole wi | hole°(bobe°, wi°) |
| mame | - | bobe mame wi | mame°(bobe°, wi°) |
| mofa | - | bobe mofa wi | mofa°(bobe°, wi°) |
| kipo | - | wi poda na gike kipo | ∃x1:e.((kipo°(λx2:e.(⟨gike°(x2)⟩), x1) ∧ poda°(wi°, x1))) |
| toki | - | bobe toki | toki°(bobe°) |
| seso | - | bobe seso wi | seso°(bobe°, wi°) |
| dali | - | bobe dali wi | dali°(bobe°, wi°) |
| tohe | - | bobe tohe | tohe°(bobe°) |
| fuwi | - | bobe fuwi | fuwi°(bobe°) |
| sede | - | wi sede bobe yu | sede°(wi°, bobe°, yu°) |
| moha | - | bobe moha wi | moha°(bobe°, wi°) |
| muhu | - | wi muhu bobe yu | muhu°(wi°, bobe°, yu°) |
| miwo | - | wi miwo bobe yu | miwo°(wi°, bobe°, yu°) |
| sasu | - | bobe sasu wi | sasu°(bobe°, wi°) |
| liha | - | bobe liha wi | liha°(bobe°, wi°) |
| fati | - | wi fati bobe | fati°(wi°, bobe°) |
| fatinleso | - | wi topa fatinleso | ∃x1:e.((fatinleso°(x1) ∧ topa°(wi°, x1))) |
| pedonfati | - | wi pedonfati fude | ∃x1:e.((fude°(x1) ∧ pedonfati°(wi°, x1))) |
| duwangohu | - | bobe duwangohu | duwangohu°(bobe°) |
| lakingohu | - | pifi lakingohu wi | lakingohu°(λx1:e.(⟨pifi°(x1)⟩), wi°) |
| duwansehe | - | duwangohu duwansehe wi | ∃x1:e.((duwangohu°(x1) ∧ duwansehe°(x1, wi°))) |

## Language, knowledge and culture

| Word | Code or template | Input | Output |
|---|---|---|---|
| pofu | - | wi pofu bobe yu | pofu°(wi°, bobe°, yu°) |
| pofa | - | wi pofa bobe yu | pofa°(wi°, bobe°, yu°) |
| duhe | - | bobe duhe | duhe°(bobe°) |
| sema | - | bobe sema | sema°(bobe°) |
| miso | - | bobe miso | miso°(bobe°) |
| hiso | relate(@miso($1),@sehe,$2) | wi hiso habiufagi | ∃r1:e.((miso(r1, wi°) ∧ sehe°(r1, hefa°(λH1:N.(⟨(card({x1 &#124; (habi°(x1) ∧ H1(x1))}) = 2)⟩))))) |
| tuha | - | bobe tuha | tuha°(bobe°) |
| guku | - | bobe guku | guku°(bobe°) |
| fisu | - | bobe fisu | fisu°(bobe°) |
| fobi | - | bobe fobi na gatu biye | fobi°(bobe°, ⟨∃x1:e.((gatu°(x1) ∧ biye°(x1)))⟩) |
| kisi | - | bobe kisi | kisi°(bobe°) |
| suso | - | bobe suso | suso°(bobe°) |
| lupe | - | bobe lupe | lupe°(bobe°) |
| mosu | - | bobe mosu | mosu°(bobe°) |
| siko | - | bobe siko | siko°(bobe°) |
| peyo | - | bobe peyo | peyo°(bobe°) |
| fifa | - | bobe fifa | fifa°(bobe°) |
| hufa | - | wi hufa bobe | hufa°(wi°, bobe°) |
| pume | - | bobe pume | pume°(bobe°) |
| mapu | - | bobe mapu wi | mapu°(bobe°, wi°) |
| pawa | - | bobe pawa wi | pawa°(bobe°, wi°) |
| dewa | - | bobe dewa | dewa°(bobe°) |
| loho | - | bobe loho | loho°(bobe°) |
| sita | - | bobe sita | sita°(bobe°) |
| mibi | - | bobe mibi | mibi°(bobe°) |
| dobo | - | bobe dobo | dobo°(bobe°) |
| diyo | - | bobe diyo | diyo°(bobe°) |
| sowe | - | bobe sowe | sowe°(bobe°) |
| fuso | - | bobe fuso | fuso°(bobe°) |
| habu | - | bobe habu | habu°(bobe°) |
| degu | - | bobe degu | degu°(bobe°) |
| ladu | - | bobe ladu | ladu°(bobe°) |
| duta | - | bobe duta | duta°(bobe°) |
| sabu | - | wi sabu bobe yu | sabu°(wi°, bobe°, yu°) |
| moye | - | wi moye bobe yu | moye°(wi°, bobe°, yu°) |
| dase | - | bobe dase wi | dase°(bobe°, wi°) |
| soga | - | bobe soga wi | soga°(bobe°, wi°) |
| miyu | - | bobe miyu wi | miyu°(bobe°, wi°) |
| mihe | - | bobe mihe wi | mihe°(bobe°, wi°) |
| towa | - | wi towa bobe yu | towa°(wi°, bobe°, yu°) |
| samonfifa | - | bobe samonfifa | samonfifa°(bobe°) |
| sahanmuwe | - | bobe sahanmuwe | sahanmuwe°(bobe°) |
| peyonmesa | - | bobe peyonmesa | peyonmesa°(bobe°) |
| peyonye | - | bobe peyonye | peyonye°(bobe°) |
| peyonfufi | - | bobe peyonfufi | peyonfufi°(bobe°) |
| sitanye | - | bobe sitanye | sitanye°(bobe°) |
| tuhanyo | - | bobe tuhanyo | tuhanyo°(bobe°) |
| kobuntuha | - | wi kobuntuha hobiufagi | kobuntuha°(wi°, hefa°(λH1:N.(⟨(card({x1 &#124; (hobi°(x1) ∧ H1(x1))}) = 2)⟩))) |
| toyanmoho | - | bobe toyanmoho | toyanmoho°(bobe°) |
| toyanye | - | bobe toyanye | toyanye°(bobe°) |
| hulundewa | - | bobe hulundewa | hulundewa°(bobe°) |
| lesondewa | - | bobe lesondewa | lesondewa°(bobe°) |
| kakinbola | - | bobe kakinbola | kakinbola°(bobe°) |
| kihinbola | - | bobe kihinbola | kihinbola°(bobe°) |
| lidanbola | - | bobe lidanbola | lidanbola°(bobe°) |
| lagansuso | - | bobe lagansuso | lagansuso°(bobe°) |
| susonfiwe | - | bobe susonfiwe | susonfiwe°(bobe°) |

## Materials

| Word | Code or template | Input | Output |
|---|---|---|---|
| lida | - | bobe lida | lida°(bobe°) |
| pasi | - | bobe pasi | pasi°(bobe°) |
| mafe | - | bobe mafe | mafe°(bobe°) |
| mute | - | bobe mute | mute°(bobe°) |
| besi | - | bobe besi | besi°(bobe°) |
| seke | - | bobe seke | seke°(bobe°) |
| deya | - | bobe deya | deya°(bobe°) |
| gowo | - | bobe gowo | gowo°(bobe°) |
| mola | - | bobe mola | mola°(bobe°) |
| fato | - | bobe fato | fato°(bobe°) |
| hoha | - | bobe hoha | hoha°(bobe°) |
| disi | - | bobe disi | disi°(bobe°) |
| mepe | - | bobe mepe | mepe°(bobe°) |
| feki | - | bobe feki | feki°(bobe°) |
| hawo | - | bobe hawo | hawo°(bobe°) |
| lusa | - | bobe lusa | lusa°(bobe°) |
| suhi | - | bobe suhi | suhi°(bobe°) |
| hasandeya | - | bobe hasandeya | hasandeya°(bobe°) |
| hatinpasi | - | bobe hatinpasi | hatinpasi°(bobe°) |
| luyansiha | - | bobe luyansiha | luyansiha°(bobe°) |
| pamenmafe | - | bobe pamenmafe | pamenmafe°(bobe°) |
| sogonmafe | - | bobe sogonmafe | sogonmafe°(bobe°) |
| gelonmafe | - | bobe gelonmafe | gelonmafe°(bobe°) |
| molanmafe | - | bobe molanmafe | molanmafe°(bobe°) |
| molandeya | - | bobe molandeya | molandeya°(bobe°) |
| lusanhusa | - | bobe lusanhusa | lusanhusa°(bobe°) |
| domunlusa | - | bobe domunlusa | domunlusa°(bobe°) |
| sulenduli | - | bobe sulenduli | sulenduli°(bobe°) |
| mayenbama | - | bobe mayenbama | mayenbama°(bobe°) |

## Transportation

| Word | Code or template | Input | Output |
|---|---|---|---|
| sodu | - | bobe sodu | sodu°(bobe°) |
| doye | - | bobe doye | doye°(bobe°) |
| tukendoye | - | bobe tukendoye | tukendoye°(bobe°) |
| lowe | - | bobe lowe | lowe°(bobe°) |
| bote | - | bobe bote | bote°(bobe°) |
| fulansodu | - | bobe fulansodu | fulansodu°(bobe°) |
| fulansodunwa | - | bobe fulansodunwa | fulansodunwa°(bobe°) |
| didu | - | bobe didu | didu°(bobe°) |
| kedu | - | bobe kedu wi | kedu°(bobe°, wi°) |
| sihu | - | bobe sihu wi | sihu°(bobe°, wi°) |
| guha | - | bobe guha | guha°(bobe°) |
| tuke | - | bobe tuke | tuke°(bobe°) |

## Care

| Word | Code or template | Input | Output |
|---|---|---|---|
| leku | - | bobe leku | leku°(bobe°) |
| femanhife | - | wi femanhife bebi | ∃x1:e.((bebi°(x1) ∧ femanhife°(wi°, x1))) |

## Uses, materials and occupations

| Word | Code or template | Input | Output |
|---|---|---|---|
| giyo | - | biye giyo bobe | giyo°(λx1:e.(⟨biye°(x1)⟩), bobe°) |
| suta | - | wo suta bobe | suta°(λx1:e.(⟨wo°(x1)⟩), bobe°) |
| mahi | - | lida mahi bobe | mahi°(λx1:e.(⟨lida°(x1)⟩), bobe°) |
| gupa | - | peya gupa wi | gupa°(λx1:e.(⟨peya°(x1)⟩), wi°) |

## Society

| Word | Code or template | Input | Output |
|---|---|---|---|
| memo | - | bobe memo | memo°(bobe°) |
| fali | - | bobe fali | fali°(bobe°) |
| lusu | - | bobe lusu | lusu°(bobe°) |
| figo | - | bobe figo | figo°(bobe°) |
| gehi | - | bobe gehi | gehi°(bobe°) |
| labo | - | bobe labo | labo°(bobe°) |
| mase | - | bobe mase | mase°(bobe°) |
| losi | - | bobe losi | losi°(bobe°) |
| siwa | - | bobe siwa | siwa°(bobe°) |
| miku | - | bobe miku | miku°(bobe°) |
| sofa | - | bobe sofa | sofa°(bobe°) |
| kosa | - | bobe kosa | kosa°(bobe°) |
| lolo | - | bobe lolo | lolo°(bobe°) |
| keyo | - | bobe keyo | keyo°(bobe°) |
| dike | - | bobe dike | dike°(bobe°) |
| giya | - | bobe giya | giya°(bobe°) |
| teli | - | bobe teli | teli°(bobe°) |
| mofi | - | bobe mofi | mofi°(bobe°) |
| poyu | - | bobe poyu | poyu°(bobe°) |
| sedo | - | bobe sedo | sedo°(bobe°) |
| falinye | - | bobe falinye | falinye°(bobe°) |
| falinpihu | - | bobe falinpihu | falinpihu°(bobe°) |
| falinsudi | - | bobe falinsudi | falinsudi°(bobe°) |
| lelinluwa | - | bobe lelinluwa | lelinluwa°(bobe°) |
| fetunbala | - | bobe fetunbala | fetunbala°(bobe°) |
| mamonye | - | bobe mamonye | mamonye°(bobe°) |
| sasunye | - | bobe sasunye | sasunye°(bobe°) |
| bimunhifenye | - | bobe bimunhifenye | bimunhifenye°(bobe°) |
| pilonyo | - | bobe pilonyo | pilonyo°(bobe°) |
| fetunyo | - | bobe fetunyo | fetunyo°(bobe°) |
| bukunwa | - | bobe bukunwa | bukunwa°(bobe°) |
| sodunye | - | bobe sodunye | sodunye°(bobe°) |
| fulanye | - | bobe fulanye | fulanye°(bobe°) |
| halankihi | - | bobe halankihi | halankihi°(bobe°) |
| halanposa | - | bobe halanposa | halanposa°(bobe°) |
| sodunwa | - | bobe sodunwa | sodunwa°(bobe°) |
| satanyo | - | bobe satanyo | satanyo°(bobe°) |
| mupanwa | - | bobe mupanwa | mupanwa°(bobe°) |
| haminpihu | - | bobe haminpihu | haminpihu°(bobe°) |

## Institutions

| Word | Code or template | Input | Output |
|---|---|---|---|
| dafa | - | bobe dafa | dafa°(bobe°) |
| foha | - | bobe foha | foha°(bobe°) |
| fipa | - | bobe fipa | fipa°(bobe°) |
| koso | - | bobe koso | koso°(bobe°) |
| fofu | - | bobe fofu | fofu°(bobe°) |
| bopi | - | bobe bopi | bopi°(bobe°) |
| femo | - | bobe femo | femo°(bobe°) |
| fume | - | bobe fume | fume°(bobe°) |
| pete | - | bobe pete | pete°(bobe°) |
| goye | - | bobe goye | goye°(bobe°) |
| lamu | - | bobe lamu | lamu°(bobe°) |
| ludi | - | bobe ludi | ludi°(bobe°) |
| liye | - | bobe liye | liye°(bobe°) |
| hapo | - | bobe hapo | hapo°(bobe°) |
| sefu | - | bobe sefu | sefu°(bobe°) |
| fofunlusu | - | bobe fofunlusu | fofunlusu°(bobe°) |
| figonpihu | - | bobe figonpihu | figonpihu°(bobe°) |
| fumenlema | - | bobe fumenlema | fumenlema°(bobe°) |
| fumenmiya | - | bobe fumenmiya | fumenmiya°(bobe°) |
| fumenbuwo | - | bobe fumenbuwo | fumenbuwo°(bobe°) |
| sudinye | - | bobe sudinye | sudinye°(bobe°) |
| falinhifenye | - | bobe falinhifenye | falinhifenye°(bobe°) |
| poyunwa | - | bobe poyunwa | poyunwa°(bobe°) |
| poyunye | - | bobe poyunye | poyunye°(bobe°) |
| lusunfewe | - | bobe lusunfewe | lusunfewe°(bobe°) |
| satansite | - | bobe satansite | satansite°(bobe°) |
| kosonye | - | bobe kosonye | kosonye°(bobe°) |

## Household items

| Word | Code or template | Input | Output |
|---|---|---|---|
| kadi | - | bobe kadi | kadi°(bobe°) |
| lilu | - | bobe lilu | lilu°(bobe°) |
| saya | - | bobe saya | saya°(bobe°) |
| soti | - | bobe soti | soti°(bobe°) |
| gute | - | bobe gute | gute°(bobe°) |
| tefe | - | bobe tefe | tefe°(bobe°) |
| lota | - | bobe lota | lota°(bobe°) |
| migo | - | bobe migo | migo°(bobe°) |
| kola | - | bobe kola | kola°(bobe°) |
| tula | - | bobe tula | tula°(bobe°) |
| dubi | - | bobe dubi | dubi°(bobe°) |
| dotu | - | bobe dotu | dotu°(bobe°) |
| boho | - | bobe boho | boho°(bobe°) |
| hame | - | bobe hame | hame°(bobe°) |
| dilo | - | bobe dilo | dilo°(bobe°) |
| teso | - | bobe teso | teso°(bobe°) |
| mupa | - | bobe mupa | mupa°(bobe°) |
| somanmowi | - | bobe somanmowi | somanmowi°(bobe°) |
| bukantula | - | bobe bukantula | bukantula°(bobe°) |
| lagangesu | - | bobe lagangesu | lagangesu°(bobe°) |
| sesingafi | - | bobe sesingafi | sesingafi°(bobe°) |
| kusunwe | - | bobe kusunwe | kusunwe°(bobe°) |
| lomunya | - | bobe lomunya | lomunya°(bobe°) |
| lokanya | - | bobe lokanya | lokanya°(bobe°) |
| lalanposa | - | bobe lalanposa | lalanposa°(bobe°) |
| lalantope | - | bobe lalantope | lalantope°(bobe°) |

## Crafts and technology

| Word | Code or template | Input | Output |
|---|---|---|---|
| kube | - | bobe kube | kube°(bobe°) |
| fowi | - | bobe fowi | fowi°(bobe°) |
| bipu | - | bobe bipu | bipu°(bobe°) |
| fihi | - | bobe fihi | fihi°(bobe°) |
| gulu | - | bobe gulu | gulu°(bobe°) |
| goli | - | bobe goli | goli°(bobe°) |
| liso | - | bobe liso | liso°(bobe°) |
| lawe | - | bobe lawe wi | lawe°(bobe°, wi°) |
| hafo | - | bobe hafo wi | hafo°(bobe°, wi°) |
| sote | - | bobe sote wi | sote°(bobe°, wi°) |
| muwe | - | bobe muwe wi | muwe°(bobe°, wi°) |
| sisa | - | wi sisa bobe yu | sisa°(wi°, bobe°, yu°) |
| kome | - | bobe kome wi | kome°(bobe°, wi°) |
| tewe | - | bobe tewe wi | tewe°(bobe°, wi°) |
| sibi | - | bobe sibi wi | sibi°(bobe°, wi°) |
| sudu | - | bobe sudu wi | sudu°(bobe°, wi°) |
| faga | - | wi faga gumiutame | faga°(wi°, hefa°(λH1:N.(⟨(card({x1 &#124; (gumi°(x1) ∧ H1(x1))}) = 1)⟩))) |
| fodo | - | bobe fodo | fodo°(bobe°) |
| labanwe | - | bobe labanwe | labanwe°(bobe°) |
| labantope | - | bobe labantope | labantope°(bobe°) |
| posantuha | - | wi hubandati posantuha yu | ∃x1:e.((posantuha°(x1) ∧ hubandati°(wi°, x1, yu°))) |
| tuhanya | - | bobe tuhanya | tuhanya°(bobe°) |
| tuhanfati | - | wi tuhanfati biso | ∃x1:e.((biso°(x1) ∧ tuhanfati°(wi°, x1))) |
| posanwe | - | bobe posanwe | posanwe°(bobe°) |
| lusanloyo | - | bobe lusanloyo | lusanloyo°(bobe°) |
| tisenya | - | bobe tisenya | tisenya°(bobe°) |
| kubenfalo | - | wi kubenfalo polinwe | ∃x1:e.((polinwe°(x1) ∧ kubenfalo°(wi°, x1))) |
| tisenmaye | - | bobe tisenmaye | tisenmaye°(bobe°) |
| tisenlaba | - | bobe tisenlaba | tisenlaba°(bobe°) |
| dikinya | - | bobe dikinya | dikinya°(bobe°) |
| kotinya | - | bobe kotinya | kotinya°(bobe°) |
| bitanya | - | bobe bitanya | bitanya°(bobe°) |
| satunya | - | bobe satunya | satunya°(bobe°) |
| meyunya | - | bobe meyunya | meyunya°(bobe°) |
| tilanmatanya | - | bobe tilanmatanya | tilanmatanya°(bobe°) |
| molanbama | - | bawe molanbama belo | ∃x1:e.((bawe°(x1) ∧ molanbama°(x1, belo°))) |
| molanbamanloyo | - | bobe molanbamanloyo | molanbamanloyo°(bobe°) |
| dowenhala | - | bobe dowenhala | dowenhala°(bobe°) |

## Meals and daily routines

| Word | Code or template | Input | Output |
|---|---|---|---|
| sisi | - | bobe sisi | sisi°(bobe°) |
| muka | - | bobe muka | muka°(bobe°) |
| lomi | - | bobe lomi | lomi°(bobe°) |
| kisu | - | bobe kisu | kisu°(bobe°) |
| leya | - | bobe leya | leya°(bobe°) |
| sugo | - | bobe sugo | sugo°(bobe°) |
| kigi | - | bobe kigi | kigi°(bobe°) |
| sohu | - | bobe sohu | sohu°(bobe°) |
| lipo | - | bobe lipo | lipo°(bobe°) |
| haho | - | bobe haho | haho°(bobe°) |
| tako | - | bobe tako | tako°(bobe°) |
| fewo | - | bobe fewo | fewo°(bobe°) |
| fiho | - | bobe fiho | fiho°(bobe°) |
| gewe | - | bobe gewe | gewe°(bobe°) |
| gepi | - | bobe gepi | gepi°(bobe°) |
| hasi | - | bobe hasi | hasi°(bobe°) |
| tedi | - | bobe tedi | tedi°(bobe°) |
| lahu | - | bobe lahu | lahu°(bobe°) |
| guho | - | bobe guho | guho°(bobe°) |
| foku | - | bobe foku | foku°(bobe°) |
| paginbahu | - | bobe paginbahu | paginbahu°(bobe°) |
| fulonbahu | - | bobe fulonbahu | fulonbahu°(bobe°) |
| mesinbahu | - | bobe mesinbahu | mesinbahu°(bobe°) |
| lolanbime | - | bobe lolanbime | lolanbime°(bobe°) |
| saminloti | - | bobe saminloti | saminloti°(bobe°) |
| dehinmepe | - | bobe dehinmepe | dehinmepe°(bobe°) |
| hatunmepe | - | bobe hatunmepe | hatunmepe°(bobe°) |
| lolengamo | - | bobe lolengamo | lolengamo°(bobe°) |
| gamonfato | - | bobe gamonfato | gamonfato°(bobe°) |
| lagankusu | - | bobe lagankusu | lagankusu°(bobe°) |
| kakinlopa | - | bobe kakinlopa | kakinlopa°(bobe°) |
| kakintepa | - | bobe kakintepa | kakintepa°(bobe°) |
| talunlopa | - | bobe talunlopa | talunlopa°(bobe°) |
| matanya | - | bobe matanya | matanya°(bobe°) |
| kusunya | - | bobe kusunya | kusunya°(bobe°) |

## Information and computing

| Word | Code or template | Input | Output |
|---|---|---|---|
| bifo | - | bobe bifo | bifo°(bobe°) |
| heko | - | bobe heko | heko°(bobe°) |
| hemo | - | bobe hemo | hemo°(bobe°) |
| fila | - | wi hubankimi filaifagi | hubankimi°(wi°, hefa°(λH1:N.(⟨(card({x1 &#124; (fila°(x1) ∧ H1(x1))}) = 2)⟩))) |
| bifonsamo | - | bobe bifonsamo | bifonsamo°(bobe°) |
| bifonpihu | - | wi hemonhuhi fumanhemo bifonpihu | ∃x1:e.((fumanhemo°(x1) ∧ ∃x2:e.((bifonpihu°(x2) ∧ hemonhuhi°(wi°, x1, x2))))) |
| bifongafi | - | bobe bifongafi | bifongafi°(bobe°) |
| hekonloho | - | bobe hekonloho | hekonloho°(bobe°) |
| hekonya | - | wi hubanpati hekonya | ∃x1:e.((hekonya°(x1) ∧ hubanpati°(wi°, x1))) |
| hekonmemo | - | bobe hekonmemo | hekonmemo°(bobe°) |
| hekonfafu | - | wi hekonfafu hekonya | ∃x1:e.((hekonya°(x1) ∧ hekonfafu°(wi°, x1))) |
| hekonseye | - | wi hekonseye hekonya | ∃x1:e.((hekonya°(x1) ∧ hekonseye°(wi°, x1))) |
| hekonleso | - | bobe hekonleso | hekonleso°(bobe°) |
| filanyo | - | bobe filanyo | filanyo°(bobe°) |
| filanteye | - | bobe filanteye | filanteye°(bobe°) |
| filankihi | - | wi filankihi fila | ∃x1:e.((fila°(x1) ∧ filankihi°(wi°, x1))) |
| filanfolo | - | wi filanfolo tuha | ∃x1:e.((tuha°(x1) ∧ filanfolo°(wi°, x1))) |
| filanhafo | - | wi filanhafo fila | ∃x1:e.((fila°(x1) ∧ filanhafo°(wi°, x1))) |
| filanfahi | - | wi filanfahi fila | ∃x1:e.((fila°(x1) ∧ filanfahi°(wi°, x1))) |
| filanfuhu | - | wi filanfuhu hekonya | ∃x1:e.((hekonya°(x1) ∧ filanfuhu°(wi°, x1))) |
| filantuku | - | wi filantuku hekonya | ∃x1:e.((hekonya°(x1) ∧ filantuku°(wi°, x1))) |
| pimanfafu | - | wi pimanfafu pima | ∃x1:e.((pima°(x1) ∧ pimanfafu°(wi°, x1))) |
| hekonguhe | - | moganwe hekonguhe tuha | ∃x1:e.((moganwe°(x1) ∧ ∃x2:e.((tuha°(x2) ∧ hekonguhe°(x1, x2))))) |
| hekondudo | - | bobe hekondudo | hekondudo°(bobe°) |
| hekonsoma | - | wi hekonsoma hekondudo | ∃x1:e.((hekondudo°(x1) ∧ hekonsoma°(wi°, x1))) |
| fatinmemo | - | bobe fatinmemo | fatinmemo°(bobe°) |

## Intelligence and automation

| Word | Code or template | Input | Output |
|---|---|---|---|
| wenmoga | - | wi hufa wenmoga | ∃x1:e.((wenmoga°(x1) ∧ hufa°(wi°, x1))) |
| moganwe | - | wi gula moganwe | ∃x1:e.((moganwe°(x1) ∧ gula°(wi°, x1))) |
| wenkupi | - | bobe wenkupi | wenkupi°(bobe°) |
| kupinhemo | - | bobe kupinhemo | kupinhemo°(bobe°) |
| fumanhemo | - | wi hemonhuhi fumanhemo bifonpihu | ∃x1:e.((fumanhemo°(x1) ∧ ∃x2:e.((bifonpihu°(x2) ∧ hemonhuhi°(wi°, x1, x2))))) |
| biganfumanhemo | - | bobe biganfumanhemo | biganfumanhemo°(bobe°) |
| hemonhuhi | - | wi hemonhuhi fumanhemo bifonpihu | ∃x1:e.((fumanhemo°(x1) ∧ ∃x2:e.((bifonpihu°(x2) ∧ hemonhuhi°(wi°, x1, x2))))) |
| hemongula | - | wi hemongula fumanhemo hemonmeki | ∃x1:e.((fumanhemo°(x1) ∧ ∃x2:e.((hemonmeki°(x2) ∧ hemongula°(wi°, x1, x2))))) |
| hemonmeki | - | wi hemongula fumanhemo hemonmeki | ∃x1:e.((fumanhemo°(x1) ∧ ∃x2:e.((hemonmeki°(x2) ∧ hemongula°(wi°, x1, x2))))) |
| hemonmedo | - | bobe hemonmedo | hemonmedo°(bobe°) |
| wenpohe | - | moganwe wenpohe tuhaifagi | ∃x1:e.((moganwe°(x1) ∧ (card({x2 &#124; (tuha°(x2) ∧ wenpohe°(x1, x2))}) = 2))) |
| wenhife | - | bobe wenhife | wenhife°(bobe°) |
| degunwe | - | degunwe pofa hidenmeki wi | ∃x1:e.((degunwe°(x1) ∧ ∃x2:e.((hidenmeki°(x2) ∧ pofa°(x1, x2, wi°))))) |
| laganwe | - | bobe laganwe | laganwe°(bobe°) |
| wenfati | - | bobe wenfati | wenfati°(bobe°) |

## Devices and networks

| Word | Code or template | Input | Output |
|---|---|---|---|
| huba | - | bobe huba | huba°(bobe°) |
| feyanhuba | - | bobe feyanhuba | feyanhuba°(bobe°) |
| hubanwa | - | bobe hubanwa | hubanwa°(bobe°) |
| hubanmowi | - | bobe hubanmowi | hubanmowi°(bobe°) |
| hubankihi | - | bobe hubankihi | hubankihi°(bobe°) |
| hubanfudo | - | bobe hubanfudo | hubanfudo°(bobe°) |
| hubanwe | - | bobe hubanwe | hubanwe°(bobe°) |
| hubanya | - | bobe hubanya | hubanya°(bobe°) |
| hubanloho | - | bobe hubanloho | hubanloho°(bobe°) |
| hubanfolo | - | bobe hubanfolo | hubanfolo°(bobe°) |
| hubanlaba | - | bobe hubanlaba | hubanlaba°(bobe°) |
| hubanhehi | - | polinwe hubanhehi hubanlaba | ∃x1:e.((polinwe°(x1) ∧ ∃x2:e.((hubanlaba°(x2) ∧ hubanhehi°(x1, x2))))) |
| hubanfahi | - | polinwe hubanfahi huba | ∃x1:e.((polinwe°(x1) ∧ ∃x2:e.((huba°(x2) ∧ hubanfahi°(x1, x2))))) |
| hubanhawa | - | bobe hubanhawa | hubanhawa°(bobe°) |
| hubanheto | - | polinwe hubanheto | ∃x1:e.((polinwe°(x1) ∧ hubanheto°(x1))) |
| hubanbopo | - | wi hubanbopo fila | ∃x1:e.((fila°(x1) ∧ hubanbopo°(wi°, x1))) |
| hubanpati | - | wi hubanpati hekonya | ∃x1:e.((hekonya°(x1) ∧ hubanpati°(wi°, x1))) |
| hubankimi | - | wi hubankimi filaifagi | hubankimi°(wi°, hefa°(λH1:N.(⟨(card({x1 &#124; (fila°(x1) ∧ H1(x1))}) = 2)⟩))) |
| hubandiye | - | wi hubandiye hubanwa | ∃x1:e.((hubanwa°(x1) ∧ hubandiye°(wi°, x1))) |
| polinwe | - | wi hawi polinwe | hawi°(wi°, hefa°(λH1:N.(⟨∃x1:e.((polinwe°(x1) ∧ H1(x1)))⟩))) |
| hikinwe | - | bobe hikinwe | hikinwe°(bobe°) |
| tuhanwa | - | bobe tuhanwa | tuhanwa°(bobe°) |
| fafunya | - | bobe fafunya | fafunya°(bobe°) |
| polinya | - | bobe polinya | polinya°(bobe°) |
| miminya | - | bobe miminya | miminya°(bobe°) |
| humunya | - | bobe humunya | humunya°(bobe°) |
| matanwe | - | bobe matanwe | matanwe°(bobe°) |
| tisenliso | - | bobe tisenliso | tisenliso°(bobe°) |

## Accounts and communication

| Word | Code or template | Input | Output |
|---|---|---|---|
| hubanpowa | - | wi hubanmumu hubanpowa | ∃x1:e.((hubanpowa°(x1) ∧ hubanmumu°(wi°, x1))) |
| hubanye | - | bobe hubanye | hubanye°(bobe°) |
| powanheko | - | bobe powanheko | powanheko°(bobe°) |
| lokanheko | - | bobe lokanheko | lokanheko°(bobe°) |
| guhenheko | - | bobe guhenheko | guhenheko°(bobe°) |
| hubanfasa | - | bobe hubanfasa | hubanfasa°(bobe°) |
| hubanpohe | - | wi hubanpohe hubanpowa | ∃x1:e.((hubanpowa°(x1) ∧ hubanpohe°(wi°, x1))) |
| hubanmumu | - | wi hubanmumu hubanpowa | ∃x1:e.((hubanpowa°(x1) ∧ hubanmumu°(wi°, x1))) |
| hubanloke | - | wi hubanloke hubanpowa | ∃x1:e.((hubanpowa°(x1) ∧ hubanloke°(wi°, x1))) |
| bifonhide | - | bobe bifonhide | bifonhide°(bobe°) |
| hubanduhe | - | wi pofa hubanduhe yu | ∃x1:e.((hubanduhe°(x1) ∧ pofa°(wi°, x1, yu°))) |
| duhenfudo | - | bobe duhenfudo | duhenfudo°(bobe°) |
| hubandegu | - | wi hubandegu yu | hubandegu°(wi°, yu°) |
| hubanpihu | - | bobe hubanpihu | hubanpihu°(bobe°) |
| hubanmeki | - | wi hubanbalu hubanmeki | ∃x1:e.((hubanmeki°(x1) ∧ hubanbalu°(wi°, x1))) |
| hidenmeki | - | degunwe pofa hidenmeki wi | ∃x1:e.((degunwe°(x1) ∧ ∃x2:e.((hidenmeki°(x2) ∧ pofa°(x1, x2, wi°))))) |
| hubanpofu | - | wi hubanpofu tuhanduwa | ∃x1:e.((tuhanduwa°(x1) ∧ hubanpofu°(wi°, x1))) |
| hubandati | - | wi hubandati posantuha yu | ∃x1:e.((posantuha°(x1) ∧ hubandati°(wi°, x1, yu°))) |
| mekinpiki | - | wi mekinpiki piki meki | ∃x1:e.((piki°(x1) ∧ ∃x2:e.((meki°(x2) ∧ mekinpiki°(wi°, x1, x2))))) |
| mekinladu | - | wi mekinladu ladu hubanmeki | ∃x1:e.((ladu°(x1) ∧ ∃x2:e.((hubanmeki°(x2) ∧ mekinladu°(wi°, x1, x2))))) |
| hubanbalu | - | wi hubanbalu hubanmeki | ∃x1:e.((hubanmeki°(x1) ∧ hubanbalu°(wi°, x1))) |
| hubansige | - | wi hubansige hubanpowa | ∃x1:e.((hubanpowa°(x1) ∧ hubansige°(wi°, x1))) |
| hubansape | - | wi hubansape hubanpowa | ∃x1:e.((hubanpowa°(x1) ∧ hubansape°(wi°, x1))) |
| mekinkadi | - | bobe mekinkadi | mekinkadi°(bobe°) |
| tuhanduwa | - | bobe tuhanduwa | tuhanduwa°(bobe°) |
| topenmuwe | - | bobe topenmuwe | topenmuwe°(bobe°) |
| hubansema | - | wi hubansema yu | hubansema°(wi°, yu°) |
| hubanfufi | - | bobe hubanfufi | hubanfufi°(bobe°) |
| hubanposa | - | bobe hubanposa | hubanposa°(bobe°) |
| tuhanfafa | - | bobe tuhanfafa | tuhanfafa°(bobe°) |
| mekinpofa | - | wi mekinpofa yu | mekinpofa°(wi°, yu°) |
| hubanhuhi | - | bobe hubanhuhi | hubanhuhi°(bobe°) |
| hubanlusi | - | bobe hubanlusi | hubanlusi°(bobe°) |
| hubansuso | - | bobe hubansuso | hubansuso°(bobe°) |
| sigenkewi | - | wi sigenkewi hubanpowa | ∃x1:e.((hubanpowa°(x1) ∧ sigenkewi°(wi°, x1))) |

## Travel and shopping

| Word | Code or template | Input | Output |
|---|---|---|---|
| lusinwa | - | bobe lusinwa | lusinwa°(bobe°) |
| lusinloyo | - | bobe lusinloyo | lusinloyo°(bobe°) |
| bowonmeki | - | bobe bowonmeki | bowonmeki°(bobe°) |
| hubanbowo | - | wi hubanbowo polinwe | ∃x1:e.((polinwe°(x1) ∧ hubanbowo°(wi°, x1))) |
| mabanbahu | - | bobe mabanbahu | mabanbahu°(bobe°) |
| pofangafi | - | wi pawa pofangafi | ∃x1:e.((pofangafi°(x1) ∧ pawa°(wi°, x1))) |
| pofanye | - | bobe pofanye | pofanye°(bobe°) |
| mabankila | - | wi mabankila pofangafi yu | ∃x1:e.((pofangafi°(x1) ∧ mabankila°(wi°, x1, yu°))) |
| paganmowi | - | bobe paganmowi | paganmowi°(bobe°) |
| pawanmowi | - | bobe pawanmowi | pawanmowi°(bobe°) |
| kalanya | - | bobe kalanya | kalanya°(bobe°) |
| paganpawa | - | wi paganpawa kala yu | ∃x1:e.((kala°(x1) ∧ paganpawa°(wi°, x1, yu°))) |
| mekanmowi | - | bobe mekanmowi | mekanmowi°(bobe°) |
| mekanwa | - | bobe mekanwa | mekanwa°(bobe°) |
| pihundoye | - | bobe pihundoye | pihundoye°(bobe°) |
| pagandoye | - | bobe pagandoye | pagandoye°(bobe°) |
| kakindoye | - | wi kalangula kakindoye | ∃x1:e.((kakindoye°(x1) ∧ kalangula°(wi°, x1))) |
| gidenlowe | - | bobe gidenlowe | gidenlowe°(bobe°) |
| doyenpihu | - | bobe doyenpihu | doyenpihu°(bobe°) |
| doyensape | - | bobe doyensape | doyensape°(bobe°) |
| mamonwa | - | bobe mamonwa | mamonwa°(bobe°) |
| mamonyo | - | bobe mamonyo | mamonyo°(bobe°) |
| mamonfufi | - | bobe mamonfufi | mamonfufi°(bobe°) |
| lelinmamo | - | bobe lelinmamo | lelinmamo°(bobe°) |
| luhinsofo | - | bobe luhinsofo | luhinsofo°(bobe°) |
| lomunmeki | - | bobe lomunmeki | lomunmeki°(bobe°) |
| gulankala | - | bobe gulankala | gulankala°(bobe°) |
| kalangula | - | wi kalangula kakindoye | ∃x1:e.((kakindoye°(x1) ∧ kalangula°(wi°, x1))) |
| mamonguyo | - | bobe mamonguyo | mamonguyo°(bobe°) |
| luhinguyo | - | bobe luhinguyo | luhinguyo°(bobe°) |
| pagansatanwa | - | bobe pagansatanwa | pagansatanwa°(bobe°) |
| lolanyo | - | bobe lolanyo | lolanyo°(bobe°) |
| mamonkala | - | bobe mamonkala | mamonkala°(bobe°) |
| mohankala | - | bobe mohankala | mohankala°(bobe°) |
| kalanfolo | - | wi kalanfolo kala | ∃x1:e.((kala°(x1) ∧ kalanfolo°(wi°, x1))) |
| kalansefu | - | bobe kalansefu | kalansefu°(bobe°) |
| femansefu | - | bobe femansefu | femansefu°(bobe°) |
| mamonhada | - | bobe mamonhada | mamonhada°(bobe°) |
| hadanwa | - | bobe hadanwa | hadanwa°(bobe°) |

## Groups and distribution

| Word | Code or template | Input | Output |
|---|---|---|---|
| dela | exists(g,and(and(subset(g,setOf($1)),eq(card(g),$2)),$3(g))) | gatu dela kayo na biye kitu ni | ∃x1:e.((((x1 ⊆ {x2 &#124; gatu°(x2)}) ∧ (card(x1) = 3)) ∧ ∀x3:e.(((x3 ∈ x1) → biye°(x3))))) |
| kitu | all(members($2),$1) | gatu guwa na biye kitu ni | ∃x1:e.((((x1 ⊆ {x2 &#124; gatu°(x2)}) ∧ (card(x1) ≥ 2)) ∧ ∀x3:e.(((x3 ∈ x1) → biye°(x3))))) |
| guwa | exists(g,and(and(subset(g,setOf($1)),ge(card(g),d2)),$2(g))) | gatu guwa na biye kitu ni | ∃x1:e.((((x1 ⊆ {x2 &#124; gatu°(x2)}) ∧ (card(x1) ≥ 2)) ∧ ∀x3:e.(((x3 ∈ x1) → biye°(x3))))) |

## Abstract relations

| Word | Code or template | Input | Output |
|---|---|---|---|
| gahi | - | duhe gahi yu | ∃x1:e.((duhe°(x1) ∧ gahi°(x1, yu°))) |
| topo | - | buku topo na gatu sila | ∃x1:e.((buku°(x1) ∧ topo°(x1, sila°(λx2:e.(⟨gatu°(x2)⟩))))) |
| pewe | - | bobe pewe belo | pewe°(bobe°, belo°) |
| dipe | - | lilu dipe kube | ∃x1:e.((lilu°(x1) ∧ ∃x2:e.((kube°(x2) ∧ dipe°(x1, x2))))) |
| feta | - | dimo feta wi | ∃x1:e.((dimo°(x1) ∧ feta°(x1, wi°))) |
| mebu | - | wi mebu pihu | ∃x1:e.((pihu°(x1) ∧ mebu°(wi°, x1))) |
| dele | - | wi dele yu | dele°(wi°, yu°) |
