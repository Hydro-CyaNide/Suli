# Learning Suli one sentence at a time

Open the [parser](Suli.html) and keep logic and math enabled in Settings. Copy any gray box below into the input area. Select Discourse for multiple sentences and alternate speakers for dialogue.

## 1　Who Sees Whom

~~~text
wi poda yu
~~~

wi means I, yu means you, and poda means to see. Swapping the first and third items gives yu poda wi, meaning you see me. The center of both sentences is poda. The parser writes the center at the beginning of the tree, so the first sentence is displayed as (poda wi yu).

Shrinking the sentence to wi poda leaves the property "that I saw", awaiting an object. To explicitly say "I saw something", you can place silo at the end. In strict mode, to view unfilled expressions, select "Allow fragments".

## 2　Placing a Group in One Position

~~~text
wi poda na gatu tomi ni
~~~

Read the group first. gatu means cat, and tomi means at least one. The entire group is in the original position of yu, resulting in "I saw at least one cat". This group can also be placed at the beginning of the sentence.

~~~text
na gatu tomi ni biye
~~~

biye means to sleep. Here, the entire group gatu tomi is at the beginning of the sentence, so the initial na can be omitted, written as `gatu tomi ni biye`. It can also be contracted to `gatuitomi biye`, or directly stated as `gatu biye` according to the existence quantification rules in the next section.

### Grouping back to the start

~~~text
wi poda yu ni febi
~~~

Read wi poda yu (I see you). When ni has no open na to close, it gathers all the preceding items into one group. Now febi applies to the whole group, giving “I once saw you.” This is backward grouping. The second item is still the head.

~~~text
wi poda yu ni febi ni goko
wi poda yu ni goko ni febi
~~~

The first sentence negates “I saw you at some time”, giving “I have never seen you.” The second puts “I did not see you” at some past time. Compare examples 14 and 15 in the parser and locate the negation sign.

~~~text
wi poda yu ni sala na yu poda wi
~~~

This sentence omits one marker at each end. It means “I see you and you see me.” The middle na starts the second group. A ni must close any open na first. Only backward grouping requires at least two preceding items and a fresh item afterward. A complete group counts as one item.

Long sentences can also retain the initial na to prompt the listener. To check grouping, you can expand "Parsing Details" to compare with the complement form. To rewrite the input into a complete canonical form, select "Canonical Writing" in the "Writing Tools".

### Several properties of one cat

Both `gatu fupe kuma` and `gatu beke kuma` describe a black cat. To add another property, keep beke in second position and append desu (beautiful).

~~~text
gatu beke kuma desu ni biye
gatu beke kuma desu ni lufu na fisa beke gelo tila
~~~

A beautiful black cat is asleep in the first sentence. In the second, a beautiful black cat eats a small yellow fish. The ni closes the description of the cat. The na opens the description of the fish, which is both yellow (gelo) and small (tila). Replace biye in the first sentence with tehu biye to say that every beautiful black cat is asleep.

### A former president and the largest cat

~~~text
Wi poda bopiumese.
Bopi mese ni biye.
Bopi biye ni mese.
~~~

In bopi mese the presidency has ended. Join the words with u in the first example, “I see a former president.” The second says a former president is asleep. In the third, the claim that a president is asleep no longer holds. A known property can combine directly with a known unary proposition operator. Try bopi na wi luda for a person I believe to be president.

gatu kapi tila means small for a cat. bobe na tila degi ni belo compares two objects in size. gatu depo desa selects all cats that no cat outranks in size, including ties. mopa piba reports a label, while mopa boga asserts impersonation. See Labs 8–12 in the story course.

## 3　Understanding quantifier scope

~~~text
na ye tehu ni soma na buku tomi
~~~

ye is person, tehu means each, soma is read, buku is book. Every person reads at least one book. The books chosen by each person can be different.

~~~text
na buku tomi ni na soma tife ni na ye tehu
~~~

tife reverses the two slots of the reading relation. Put “there is a book” first to get “There’s a book that everyone reads.” Compare ∀ and ∃ in parser examples 1 and 2, reading from the outside in.

### Short Sentences and Scenes

~~~text
fuli fula
~~~

fuli means bird, fula means fly. Combining them means "There are birds flying." If you want to say "Every bird flies," you can write `fuliutehu fula`.

~~~text
gatu lufu fisa                A cat eats a fish.
gatuigefa lufu fisa           Cats have the habit of eating fish.
gatuitehu lufu fisa           Every cat eats fish.
~~~

The cat and fish in the first sentence can both be supplemented with tomi, still indicating the same thing. The second sentence uses gefa to describe the characteristic of a type of thing, allowing for exceptions. The third sentence uses tehu, requiring every cat to conform. Saying wi lufu alone does not provide food, so the whole sentence requires an additional item. For example, wi lufu fisa means I eat fish.

~~~text
wi poda habiufagi             I see two butterflies.
wi hiso habiufagi             I drew two butterflies.
habi fagi na wi hiso          There are two butterflies that are the prototype I depict.
~~~

The same real butterfly can appear twice in a drawing. The second sentence counts the images in the scene. The third sentence counts the actual objects. If you want to say that the drawing is this one in front of you, use wi hiso bobe. miso can still separately indicate the activity of drawing. If you want to specify that two dragons were drawn, you can use wi hiso hobiufagi.

Searching, needing, and designing can also directly take a quantity object. wi kimi habiufagi says the goal is to find two butterflies. habi fagi na wi kimi, however, first points out that there are actually two butterflies that I am looking for. The former does not imply that there are truly any in reality, while the latter does not guarantee finding them. Generally, the goal is written after the verb, and the given object directly uses a name or pronoun. To specify the quantity in the outer layer, place the classifier before the entire property.

When expanding the "compositional definition" in parsing details, you can view the inserted tomi and hefa. The former indicates at least one, while the latter places the quantity into the description. Loanwords that are not registered, if to be used as properties, must retain the word that explicitly gives the type.

### One subject, several actions

~~~text
Wi bupu lufu mela puse wo soma buku.
Wi na poda bigu hufi ni yu.
~~~

The first sentence says “I eat an apple, drink water and read a book.” After bupu read three pairs, each with its own object. The second says “I see you and hug you.” Both actions involve the same two people, so use bigu. With bife at least one action must hold. Use befu for alternatives describing one entity, as in bobe na gatu befu fisa.

### Association, membership and composition

Choose a relation by identifying both arguments. A and B each stand for one entity.

| Form | Reading | What to check |
|---|---|---|
| A gahi B | A is related to B | Symmetric in context. No causal claim |
| A topo B | A is about B | A is a work, utterance or discussion. For the theme of an event use sehe |
| A pewe B | A corresponds to B | A pairing scheme need not be one-to-one |
| A dipe B | A depends on B | The dependent comes first. Use ludanfolo for trust and puha for need |
| A feta B | A affects B | The factor comes first. Use sago to specify the resulting event it causes |
| A mebu B | A belongs to group B | For joining use lodu |
| A dele B | A acts for B | For a sign or expression conveying meaning use lebe |

~~~text
Duhe gahi yu.
Duhe topo yu.
Buku topo na gatu sila.
Wi soma na buku fike topo na gatu tomi.
~~~

The first letter could concern a lamp you must fix. The second has you as a topic. The third example uses sila for cats as a kind. In the fourth I read a book about a particular cat. For the content of a proposition use kahe.

**Belonging and inclusion.** Classify something directly with bobe gatu. For ownership, bobe na dofi tife ni wi means “This belongs to me.” Use tife to reverse the two arguments in each row.

| From the part or member | From the other end |
|---|---|
| A suwi B · A is part of B | B na suwi tife ni A · B includes A as a part |
| A kamu B · A is inside B | B na kamu tife ni A · B contains A |
| A mebu B · A belongs to group B | B na mebu tife ni A · B has A as a member |
| A teha B · A is an element of set B | B na teha tife ni A · B contains element A |
| A toho B · A is a subset of B | B na toho tife ni A · B includes subset A |

Enable math for sets and logic for reversal and identity. toho allows equality. Use pose for a proper subset and mode for part of an event. In bobe na lida mahi the object is mainly made of wood. Distinguish materials from contents and components.

**Exhaustive composition.** Equate the set of members with an explicit list.

~~~text
Bobe na mebu tife ni ni huko ni losa na wi sayo yu.
~~~

The group consists of just you and me. For a complete inventory of parts, replace mebu with suwi and keep the level of detail fixed. Sets ignore order and repetitions. See Labs 13–15.

## 4　Adding details to the same action

~~~text
na wi koti bobe ni meba fubu belo
~~~

Let I and b stand for the speaker and the object. Read koti°(I,b) as ∃r koti(r,I,b). There is at least one cut r by me on this object. meba links the tool to that cut. Clear Compact to find fubu(s,r,tool), where s belongs to the tool relation itself. Add meba fudo kowa to locate the same cut here. Use gami to count cuts.

## 5　Letting the listener know who the next sentence refers to

~~~text
wi poda na gatu liyu hoti ne hoti biye.
~~~

ne marks the sentence boundary, with the same effect as a period. In spoken language, a long pause can also end a sentence. Here, ne also completes the ni omitted in the previous group.

liyu introduces an individual that meets the condition, and marks it with hoti. The hoti in the next sentence refers to the same cat. If the first sentence is changed to gatu tomi, quantification still holds, but this mark is not left for the second sentence. The strict mode will point out that no binder is found. See specification §4 for more scope boundaries.

**Use hupu to pick up the previous sentence.** `Wi poda gatu. Hupu biye.` I see a cat. It is asleep. Add `Hupu huho.` and you are still talking about that cat. You cannot skip an intervening topic or cross a block edge.

**Use moma to choose between two candidates.** Enable logic and speech. Both examples start with a cat chasing a dog. Move the topic marker to change who runs.

~~~text
Gatuimoma hole foyo. Hupu taye.    The cat is running.
Gatu hole foyoimoma. Hupu taye.    The dog is running.
~~~

**Use a descriptive label to return to an earlier participant.** `Wi poda gatunliyu. Wi poda foyonliyu. Gatunhoti biye.` I see a cat, then a dog. The cat is asleep. Here `gatunliyu` means `gatu liyu gatunhoti`. To label another cat, use `gatu liyu gatunhofu`. All six labels can follow an ordinary word this way.

**Reuse a label in a new block.** Choose Discourse in the parser and try these two blocks. In the first, hoti refers to the cat. In the second, it refers to the dog.

~~~text
Na. Wi poda na gatu liyu hoti. Hoti biye. Ni.
Na. Wi poda na foyo liyu hoti. Hoti taye. Ni.
~~~

I see a cat. It is asleep. I see a dog. It is running. Say `na ne` at the start and `ne ni` at the end. The first block can be spoken as `nane wi poda na gatu liyu hoti ne hoti biye neni`. To keep talking about the cat later, introduce it outside the block.

There are six anaphora tags. First, say ho, followed by the initial consonants t, f, k, s, m, b of the previous one to six. Odd numbers end with i, and even numbers end with u. The tag only distinguishes the object, and can be used directly at any time with hosu. 

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| hoti | hofu | hoki | hosu | homi | hobu |

~~~text
wi poda na gatu liyu hoti. I see a cat.
wi poda na fisa liyu hofu. I see a fish.
hoti lufu hofu. The cat eats the fish.
~~~

Regarding the two parties in conversation, single number uses wi, yu. After opening the communication module, hiwi refers to me, excluding you. hiyu includes you. huyu refers to you (plural). For example, hiwi poda huyu means "We see you all". These personal pronouns take their value from the conversation turn and do not require prior introduction with liyu.

## 6　Names, quotations and reported speech

### Names, loans and exact wording

~~~text
oAnna poda noMalikao.
oAnna lufu na aSushi tomi.
oAnna lume eShanhai.
~~~

Anna sees Malika, eats sushi and says “Shanhai”. With two beats, put the marker first. Use o for the referent, a to borrow a word and e for the text. In oAnna, put a glottal stop between o and A. In Shanhai, ai takes one beat. For any length, put no first and the marker last. Reading spaces in the long form do not enter the name. Use nuo「Anna Lee」 for the exact spelling.

### Distinguishing direct speech and reported speech

~~~text
oLuma lume 「wi biye」
~~~

Luma said the direct speech "wi biye". The personal pronouns in the quotation are retained in the text.

~~~text
oLuma sewi na fami biye
~~~

Luma said that she was sleeping. Here, a proposition is reported, and fami takes the original speaker in the report. By examining the tree and formula, we can see that the first sentence retains Text, while the second sentence combines a proposition of sleeping.

The speaker, listener, time, and place in the direct speech are sequentially represented by fami, fahu, fata, and fawa. To check a known utterance, replace the first syllable with he. For example, to mark an utterance from yesterday, and then take its speaker.

~~~text
na na oLuma lume 「hi」 ni gami ni liyu hoti pabi.
na hoti hemi ni losa oLuma.
~~~

The content of the reported speech can also include speculation. oLuma somo oToma na na fami poda fahu ni tafi means Luma told Toma that, according to known information, she might have seen the other person. If tafi is changed to kafu, it becomes that she must have seen the other person based on the same information.

## 7　Asking and Answering

~~~text
na ye fupe biye ni pahe. oLuma dola.
~~~

Activate "two-person turn-taking". The first person asks who is sleeping, and the other person answers Luma. fupe requires the same object to be both a person and sleeping. pahe asks with this property, and dola provides an object to answer. Expand the "discourse record" to check which turn the second response addressed, and the proposition promised by the respondent.

## 8　Applying the same rule to mathematics

Try tame sado fagi kayo for 1 + 2 + 3 and tame sayo fagi kayo for the set {1,2,3}. Read tame dasi fagi kayo as 1 < 2 < 3. Change dasi to teyo to require all three numbers to be distinct.

~~~text
na fagi sado kayo ni losa musa
~~~

The left group is two plus three, losa means equal, and musa means five. The second item still determines how to combine, and parentheses determine the order of operations. The parser prints the equation without calculating or proving it. Close the math module and observe how numerals and addition return to general interpretation.

For further reading, try types and instances in §3 of the [specification](SULI.md), or choose a topic in the [example collection](EXAMPLES.md).

## Laughter and Exclamations

`Haha!` indicates laughter, and `Wi lafi.` means I laugh. Independent exclamations can also be written as `Ha!` (laughter), `A!` (surprise), `Ya!` (sudden realization), and `Wa!` (admiration). Short forms are followed immediately by a period or an exclamation mark. Compare `Wa!` and `Bobe wa.`, where the latter sentence states that it is a place.

## 9　The same person, the same book

Wi podaibupu yu bobe. I see you and this person. The contraction podaibupu stands for na poda bupu ni and takes two or more objects. Yeutomi podaibupu wi yu. chooses one witness. Two different people seeing one of us each would not suffice.

Leave the object of Wi soma open to get “what I read”. Buku beke wiusoma means “books I read”. For “books everyone read” use Buku fike somaitife yeutehu. Swap reader and book, then quantify over readers with yeutehu.

Yeutehu na fibo fipe gatu balu. Everyone likes every cat they feed. Fix one person, collect the cats they feed, then ask whether they like each. Someone feeding none qualifies. To count cats both fed and liked use fibo bigu balu.

Gatu mayu biye ni meba fudo kowa. Many cats sleep here. Place modifies each sleep and the count is of cats. To specify time, add an outer time word. Mifu goko ni malo. At some point yesterday it was not raining. Mifu malo ni goko. It never rained yesterday. A bare sentence leaves time to context.

[Core semantics in four pages](core.html) · [Semantics PDF](Suli-core.pdf) · [Relative clauses and quantifiers](relative.html)
