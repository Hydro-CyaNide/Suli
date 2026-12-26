# Suli · Language specification and formal semantics

**Simple in Use, Logical in Interpretation**

Suli is an a priori loglang designed for everyday conversation and unambiguous logical expression. A phrase and a full sentence follow the same rule. One item can form a group on its own. In any larger group, item two is the head. All the other items supply its arguments in their original order.

~~~text
wi poda yu                       I see you.
wi poda na gatu tomi ni          I see at least one cat.
wi poda na gatu liyu hoti.       I see a cat.
hoti biye.                       It is sleeping.
~~~

The name Suli echoes the Chinese name 素理. Its two syllables also recall the initials of Simple in Use and Logical in Interpretation. In a sentence the name takes the form oSuli, as in wi kupi oSuli (I am learning Suli). The mark can be typed as (∴). Its parentheses suggest grouping and its three dots suggest inference. It has no syntactic function.

Starting from the first sentence. wi and yu provide two objects, and poda means 'to see'. The second sentence uses na … ni to place 'at least one cat' in the same object position. The third sentence leaves a referential marker for a cat, which is then used in the last sentence. The last two sentences must be explained within the same discourse. Quantification and anaphora are enabled here. The logic is enabled here.

**Reading Path**　§1–2 Sound, Word, and Group, §3–4 Type, Instance, Quantification, and Discourse, §5–6 Tense/Aspect/Mood, Mathematics, Reported Speech, and Communication, §7 Semantic Metalanguage and Lexical Register, §8 Parser and Data Format. Appendix A contains operator codes, B contains all built-in words, C provides computable examples, and D contains optional definition packages. The rules, dictionary, and output conventions in the following constitute a single system.

| Level | Input and Output | Boundary |
|---|---|---|
| Morphological | Character stream → Content word, Group boundary, Connection, Original text, and Special pronunciation | Word boundaries are determined by form. Content within quotations remains as is |
| Syntactic | Token stream → Application tree AST | Grouped by position. Does not check meaning or type |
| Type | AST, Dictionary Δ, Module M → Normalized semantic input and signature | Declared types take precedence. Partial application is allowed |
| Combination | Typed expression, Local context c → Logical tree | Parameters are applied sequentially. Ordinary words use a single relation instance interface |
| Discourse | Sequence of logical trees → Binding result, Accessible labels Γ, Utterance | Variables and commitments each have their own scope |
| Interpretation | Logical tree and model → Reference or truth value | The parser is responsible for constructing expressions. World knowledge, context selection, and evaluation are provided by the model |

**Notation**　w is a word form, id an operator code or metalanguage identifier. φ and ψ denote propositions, A and B usually properties, H the head and D an instance description. ≔ introduces a definition, ≡ an equivalence of interpretation and ⇒ a construction step. Use §7 input syntax to register the formulas shown here. X, Y and Z stand for the first three arguments after flattening. Bound variables are equivalent up to α-renaming.

Built-in words 1562, ordinary 1227, special 335, operator codes 335, examples and discourses 318. Optional packages are excluded.

## 1　Sounds and word forms

### 1.1　Phonemes and Pronunciation

Suli /ˈsu.li/. The native inventory has five vowels a e i o u, fourteen consonants p b t d k g m n s f h l w y. There is no lexical tone or vowel length opposition. In native words each vowel takes one beat. The first vowel of a content word is stressed. Group boundary particles are usually lightly pronounced. Unstressed vowels retain their quality.

| Part or Category | Letter | Pronunciation |
|---|---|---|
| Plosive | p b · t d · k g | Three groups distinguish voiced/voiceless. Aspiration strength of voiceless sounds is variable |
| Nasal | m n | Bilabial and alveolar nasal sounds |
| Fricative | s f h | s can be slightly palatalized before i. H retains discernible airflow |
| Liquid | l | A tap [ɾ] is possible. Native roots have no separate r. |
| Near sound | w y | [w], [j], not taking *wu*, *yi* |
| Vowel | a e i o u | e, o can optionally be realized as [ɛ], [ɔ], maintaining distinction from i, u |

Native roots consist of open syllables. In compounds and adapted forms, n before a consonant can be [n], [ŋ] or [ɲ]. Always write n, as in oShanhai. Keep nm distinct from mm. In native words adjacent vowels take separate beats. In speech, boundaries can be marked by a brief pause or a slight glottal stop. Tone does not determine grouping. Sentence endings can be marked by a pause, a sentence boundary marker *ne*, or punctuation. Native words use only the letters above. Pronunciation variations do not automatically become separate spellings.

### 1.2　Roots, Structure Markers, and Combination

~~~ebnf
C       ::= p | b | t | d | k | g | m | n | s | f | h | l | w | y
V       ::= a | e | i | o | u
CV      ::= C V  except wu and yi
Short   ::= wa | we | wi | wo | ya | ye | yo | yu
First   ::= CV  onset other than n, w or y
Last    ::= CV  onset other than n
Root    ::= Short | First Last
Word    ::= Root ("n" Root)*
Open    ::= na
Close   ::= ni
Boundary ::= ne
Pair    ::= Word Link Word
~~~

There are 68 CV combinations. Long roots allow for 55 × 63 = 3,465 combinations, plus 8 short roots, totaling 3,473 phonologically valid root forms. The available forms may differ from the number of registered words. The form itself does not determine the word class, type, or module. Commonly used short roots are prioritized for high-frequency references and various compound constructions. The eight short roots are *wi* (I), *yu* (you), *ye* (person), *wa* (place), *yo* (room), *ya* (tool), *we* (machine), and *wo* (water). Besides structural position, n does not function as the initial consonant of a regular root. *ne* marks a sentence boundary. *no* introduces an adapted long form and *nu* introduces verbatim material.

Laughter exclamations use *haha*. Stating that someone is laughing uses *lafi*. Other forms following the vowel pattern hVhV, such as *hehe*, *hihi*, *hoho*, *huhu*, are retained, but the dictionary temporarily does not accept registration of these independent word forms. Names, quotations, and explicitly borrowed words are unaffected.

**Independent Exclamatory Short Forms** *ha* (laughter), *a* (surprise), *ya* (sudden realization), *wa* (admiration) can stand alone as sentences and must be followed directly by a period or exclamation mark, either half-width or full-width. During parsing, they are restored as *haha*, *felu*, *biha*, and *galu*, respectively. A long pause corresponds to an independent sentence boundary in spoken language. When writing, spaces, line breaks, and *ne* cannot replace the punctuation at the end of a short form. *ya* and *wa* within a sentence retain their meanings of tool and place, respectively. When checking these two words individually, no punctuation is added. The first sentence of *Ha! Wi lafi.* is laughter, and the second sentence is 

| Combination Type | Pronunciation | Grammar and Semantics |
|---|---|---|
| Compound Content Word | Add n between roots, no extra vowels | Occupies one word slot, registered and interpreted as a whole word form. If not registered, process according to §3.2 |
| Two-word Contraction | Add i if the final vowel of the first word is a, o, or u. Add u if it is e or i | The two words form a group, with the second word as the head, equivalent to na A B ni |
| Grouping | na … ni | Can be nested, with the second item as the head. Omission of na at the beginning and ni at the end of a clause is seen in §2.2 |

For example, the structure of yanwe is ya + n + we. It shows a legal form, and the meaning cannot be determined solely from its components. gatu means cat, and tomi means existence quantification. gatuitomi has the same syntactic tree as na gatu tomi ni, and adding biye means 'to sleep with a cat'. yeutehu is equivalent to na ye tehu ni. i and u do not function as multi-layered affixes. For more layers, use explicit grouping. Both sides of the contraction must be a content word and cannot directly connect quotations or groups.

Fixed compound meanings can be registered as a Word. The interpretation derived from syntax takes precedence over conventional combination. When expressing usage, contained object, material, or occupational relationship, check giyo, suta, mahi, or gupa respectively. Each takes a property and an object, following the instance rules for ordinary words. For example, wo suta bobe indicates that this container is designed to hold water, lida mahi bobe indicates that this finished product is mainly made of wood, and peya gupa wi indicates that singing is my occupation/duty. There is no general operation for 'intersecting two root meanings.'

## 2　Segmentation and Syntax

### 2.1　From Sound to Word

Registered forms use lowercase. Ordinary words and markers allow mixed case, preserving the case of text, names and loans (see §2.3 for reading spaces). Spaces can be inserted between complete word items. Do not split writing within content words or specialized short forms.

1. First, identify written citations and the marker strings of §2.3 at the word boundary. Their content does not trigger recursive tokenization.
2. na, ni, and ne each take one beat. Encountering w or y reads a single root. Other legal ordinary initial sounds read two beats. If the root is followed by n plus a consonant, continue reading the next root. If it is n plus a vowel, return to a new word boundary.
3. At the syntactic level, the matching i or u between two Words is restored to a binary group. Unmatched connections, affixes, and erroneous pronunciations all report errors.
4. Outside of names, loanwords, and citations, the discourse segments sentences using ne, period, exclamation mark, or line break. ne is an optional explicit sentence boundary, equivalent to a period or a long pause in spoken language, completing all unclosed groups, having no logical connective meaning, and not specifying the speaker. Adjacent sentence boundaries merge. Ordinary single-sentence interfaces allow ne and an optional period or exclamation mark at the end. Independent exclamatory short forms are first restored and then grouped according to the preceding text. Batch processing segments records by line breaks outside of citations. Written citations and already entered delimited citations allow the inclusion of periods and line breaks.

**Discourse blocks**　A standalone `Na.` opens a block and `Ni.` closes it. Say `na ne … ne ni` (also written `nane … neni`), with ne on the inside of each edge. An ordinary sentence cannot end in na or begin with ni, so the outer sides of the markers may touch the surrounding sentences. Only complete tokens count. Separate sentences inside a block as usual. Blocks can nest, must contain a sentence and require both edges. An edge takes no argument position or dialogue turn. See §4.3 for label scope.

wipodayu → wi poda yu. wipodanagatutomineyubiye → wi poda na gatu tomi. yu biye. ne starts a new sentence, and the ni of the preceding sentence is automatically supplied. Both ne within oNene belong to names. The selection of ordinary roots, boundary n, groups, and special markers can all be determined at the current position. Oral citations require a discernible independent boundary marker. The uniqueness of segmentation does not guarantee that the original sentence can be recovered after omissions or substitutions, even for inputs that conform to the conventions.

### 2.2　Group and Application

~~~text
Sentence ::= Group EOF
Group    ::= Item+
Item     ::= Word | Text | Name | Loan | Pair | na Group ni
T([x])                = T(x)
T([x₁,h,x₃,…,xₙ])    = Apply(T(h),[T(x₁),T(x₃),…,T(xₙ)])   n≥2
T(na G ni)            = T(G)
T(A Link B)           = Apply(Word(B),[Word(A)])
T(w)                  = Word(w)
T(Text(s))            = Text(s)
T(Name(s))            = Apply(Word(famo),[Text(s)])
T(Loan(s))            = Word(loan[JSON(s)])
~~~

Root groups do not require outer parentheses. The formula describes the structure after completion. Explicit groups must be non-empty. If there is only one item, it is collapsed to that item. Grouping allows the omission of consecutive na at the beginning of a sentence and consecutive ni at the end of a sentence, but the omission position cannot be chosen arbitrarily within a sentence. 

**Left to right**　na opens a group. If a na is open, ni closes the innermost group, which becomes a single item. Otherwise ni gathers every top-level item since the start of this sentence. Call this backward grouping. Continue with the result as item one. A completed group, fused pair, name, loanword or quotation counts as one item. At a sentence boundary close the remaining groups from the inside out.

Backward grouping needs at least two top-level items before ni and a fresh item after it. You may repeat the operation, always starting at the current sentence boundary. Two consecutive ni may close an explicit group and then group backward, but two consecutive backward groupings are impossible because the first leaves just one item. Explicit one-item groups are legal. After restoration the depth limit is 128, with the root at zero.

|`wi poda yu ni febi`|`na wi poda yu ni febi`|I once saw you.|
|---|---|---|
|`wi poda yu ni febi ni goko`|`na na wi poda yu ni febi ni goko`|I never saw you.|
|`wi poda yu ni goko ni febi`|`na na wi poda yu ni goko ni febi`|There was a time I didn't see you.|
|`wi poda yu ni goko ni febi`|`na na wi poda yu ni goko ni febi`|At some time in the past I did not see you.|
|`wi poda yu ni sala na yu poda wi`|`na wi poda yu ni sala na yu poda wi ni`|I see you and you see me.|
|`wi luda na wi poda yu ni ni goko`|`na wi luda na wi poda yu ni ni goko`|I do not believe that I see you.|

In `wi ni goko`, only one item precedes the backward grouping marker. In `wi poda yu ni`, no new item follows it. Both are invalid. In the complete `na wi poda yu ni`, the final ni has an explicit opening na, so the sentence is valid. A sentence boundary resets grouping. In `wi poda yu ne ni goko`, the second sentence cannot use the first as an argument. Inside quotations, na, ni and ne have no effect on outer grouping.

~~~text
wi poda yu                      (poda wi yu)
wi poda na gatu tomi            (poda wi (tomi gatu))
na gatu tomi ni biye            (biye (tomi gatu))
na buku tomi ni na soma tife ni na ye tehu
                                ((tife soma) (tomi buku) (tehu ye))
~~~

The tree in parentheses displays the head at the beginning. The head itself can also be a group. Given sentence boundaries and a sequence of markers, the nearest explicit group takes precedence, and the initial backward grouping only enclose all items of the current root group, thus the sequence of sub-items for each group is unique. By induction on tree height, the tree is unique. Semantic interpretation also depends on Δ, M, and context.

**Counting the missing markers**　Start at zero. Count only group markers, adding one for na and subtracting one for ni. If the lowest prefix balance (including the empty prefix) is −k and the final balance is b, prepend k copies of na and append b+k copies of ni. This is the smallest repair that makes all prefixes nonnegative and the final balance zero. Still check for empty groups, enough preceding items and a fresh item after backward grouping. No type inference is needed.

### 2.3　Text, Names, Borrowings, and Concepts

| Content | Name Indexing | Borrowed as Content Word | Quoted Text |
|---|---|---|---|
| Two-beat short form | oAnna | aSushi | eShanhai |
| One or more beats | noMalikao | noMalikaa | noMalikae |
| Long form with a reading space | noHali Potao | noHali Potaa | noHali Potae |
| Direct quotation | nuo wa New York wa | nua wa New York wa | nue wa New York wa |
| Written quotation | nuo「New York」 | nua「New York」 | 「New York」 |

- An adapted form may start with a vowel or a consonant and must end in a nucleus. A nucleus takes one beat. Use a single vowel or a falling diphthong (ai, au, ei, eu, iu, oi, ou, ui). Separate nuclei with one or more consonants. Place y and w only directly before a nucleus, excluding yi and wu. Distinguish iu from yu and ui from wi. A final consonant can take e, as in aSporte.
- Adapted forms also allow z [z], r (a trill, tap or approximant distinct from l), v [v], ts [ts], ch [tʃ], sh [ʃ] and j [dʒ]. Scan left to right, taking digraphs first. Write t-s or s-h to separate sounds, as in t-sh. The letter c occurs only in ch. Neither a hyphen nor a faint transition between consonants adds a beat. Keep nn distinct from n.
- Read two full nuclei after a short-form marker. Thus oLumaibiye splits into oLumai biye. After no read one or more nuclei, ending at a bare o, a or e. Use a glottal stop after the prefix before an initial vowel, as in oAnna. Give the role vowel its own beat. A glottal stop helps separate identical vowels or a marker after i or u. In long forms a reading space may separate a nucleus from the next consonant group. Both noHali Potao and noHaliPotao give HaliPota. Use nuo「Hali Pota」 to keep the space.
- When nu is immediately followed by a functional vowel, the content is read literally. Written 「…」 is delimited by matching pairs, with inner quotation marks preserved. The backslash only escapes backslashes and the two types of quotes. nue「...」 is synonymous with 「...」. Text can be empty, but names and borrowed words must have content.
- In speech, choose a short root D absent from the content and repeat it as an independent delimiter. Remove one space after the first D and one before the last. Keep everything between them. The closing D requires whitespace, sentence punctuation or end of input on its right. Leave a space before ne. Delimiters ignore case. If all eight are taken, automatic transcription keeps the written quotation. Pause at the delimiters. Speech alone cannot convey every detail of spelling or case.
- Text itself has type e. oLuma expands to na 「Luma」 famo ni and picks the unique referent in context under §3.4. bobe fusa eLuma asserts that this object is called Luma. bobe defo eLuma oSuli also specifies the language. lume quotes the exact words, pima is the property of being text and saba counts code points.
- Borrowed words infer type by position within an independent symbol space. wi aLuma gets a unary property, wi aLuma yu gets a binary relation. Use mule or loto when explicitly taking a property or relation using a term key. The interpreter does not automatically translate, execute, or register citations.
- mela is a property of apple, emela is its spelling. mela gaya takes the unique satisfier, mela huko constructs a set, and mela sila takes the property concept. moyu and kahe respectively objectify binary relations and propositional content.

## 3　Type, Inference, Application, and Instance

### 3.1　Declaration and Value

~~~text
b ∈ {e,p,a}                   e entity, p proposition, a speech act
N ≔ e→p     R ≔ e→e→p     Q ≔ N→p     U ≔ e→e
atom ::= e | p | a | N | R | Q | U
sig  ::= atom (">" atom)*                arrows associate to the right
flat(t₁>…>tₙ>B) = [t₁,…,tₙ] ++ tail(B)
tail(N)=[e,p]    tail(R)=[e,e,p]    tail(Q)=[N,p]    tail(U)=[e,e]
tail(b)=[b]      arity(σ)=|flat(σ)|−1
~~~

When registering, `>` , `->` , and `→` are all acceptable, normalized to `>`. At most 32 segments can be expanded before the last term. The input position retains the entire alias, and the last term expands to the remaining parameters and the final basic return type. Signatures like `N>Q` and `N>N>p`. `R>R` actually has three parameters: R, e, and e. Parentheses cannot be arbitrarily added in a signature to introduce unnamed function parameter types. Types are compared by normalized signature. Partial application can yield the remaining function.

e accommodates entities, instances, spatio-temporal objects, numbers, sets, texts, concepts, evidence, and discourse pointers. The subdomains of e are not automatically checked at the type level. x denotes a general object, r an instance, t time, v output. New variables are taken as needed. Different variable names do not imply different referents. p can embed intensional operators, and a is not judged by truth value. `dialogue`, `sequence`, and `?` are output labels and cannot be used as lexical types.

### 3.2　Minimal Inference and Diagnosis

First, center the quantification in a copy of the original syntactic tree, and then complete the quantification and target descriptions at known positions according to §3.3. Subsequently, assign a default signature to each **occurrence position**, and do not unify the type of unknown words across positions. During inference, only collect parameters along the center chain. The actual combination is still executed according to the original AST structure. 

~~~text
infer(H(A₁…Aₙ), want):
  Follow the apply chain of H to the ultimate head h and collect all arguments, inner ones first
  K ← [e] for Text, otherwise Δ(h).sig, or ⊥ if undeclared
  for i=1…n:
    tᵢ ← infer(Aᵢ,K[i] if present)
    if K=⊥ and want∈{unspecified,p} and tᵢ=Q, set tᵢ=e to allow quantifier lifting
  if K=⊥:
    ρ ← want if supplied, otherwise p if n>0, else e
    K ← [t₁,…,tₙ] ++ tail(ρ)
  Return the residual type of K after the supplied arguments, or ? on overflow
infer(root,p)      Declared root types take priority, including a
~~~

For example, `wi kupo yu bobe` infers e>e>e>p when there is no kupo entry. The position of N must allow the unknown word to become a property. Text is always e. Missing type and completely unregistered adopt the same inference. Closing a module only cancels special expansion, retaining declared types.

1. By default, synthesize based on the general meaning of all words, allowing single items or function fragments. If the general type is incompatible, retain all original words and arguments, and return `type=?`, `status=unresolved`, application, or sequence tree, and warnings.
2. If a special word is enabled or speech is enabled, a dedicated combination is performed on the entire segment. If the dedicated interpretation fails, the previously established general form and warnings are returned. If successful and there are expanded words, status=expanded. Otherwise, the success status is general. `general` is a general abbreviation, `expanded` is a set of expanded word forms, and `inferred` includes the sentence, start, word form, and inference type.
3. `strict` directly uses the selected interpretation. It rejects ordinary spellings without types, incorrect valuations, unbound references, etc. Explicitly borrowed words are marked with boundaries and allow inference based on their position, which is listed in `inferred`. Usually, the entire sentence must be p or a. A single sentence fragment may allow fragments. Multiple sentences must be complete sentence by sentence. `strict` output has no default mode status wrapping. Responding to missing preceding context is discourse diagnosis and can be retained as pending. Syntactic errors and dictionary errors do not trigger semantic fallback.
4. If behavior interpretation is not enabled and all are p, multiple sentences are combined by left association. If there are a in multiple sentences, the order is preserved by sequence. See §6 for discourse role interpretation. Independent multiple API calls do not share state.

### 3.3　Unique Order of Application

~~~text
Γ ⊢ h : α→β      Γ ⊢ x : α
───────────────────────────
Γ ⊢ h(x) : β

C(h,[a₁,…,aₙ]) = (((h a₁) a₂)… aₙ)
C(h,[…,Qᵢ,…]) = Qᵢ(λx.C(h,[…,x,…]))    expected e, received Q, group yields p after application
~~~

Check each slot in order. A match gives ordinary application. Missing arguments leave a partial application. Lift a quantifier in an e slot only if the remaining signature of the group is exactly [p]. Nest quantifiers in argument order, with the first outermost. Lifting never crosses an already formed inner proposition. Use `tife` or `tete` to reorder explicitly. The metalanguage requires exact declared types with no automatic lifting. See §3.4 for the separate instance-slot conversion.

**Proposition operators on properties.** A group with exactly one argument P and head F yields λx.F(P(x)) of type N when their remaining signatures are known as N and p→p before inference for unregistered words. Either constituent can be a group. Fix x in the outer context before evaluating F under a time shift or report. The internal binding is private to this application. This surface rule preserves syntax and does not guess the type of a loan. A bare N remains a fragment.

~~~text
bopi mese                 λx.NoLonger(President(x))
bopi na wi luda           λx.Believe(I, President(x))
wi poda ni febi           λx.Past(See(I,x))
wi poda bopiumese         ∃x(NoLonger(President(x)) ∧ See(I,x))
~~~

bopi febi leaves current service open. bopi mese takes prior service for granted and asserts present nonmembership. bopi febi ni bewi bopi asserts both facts. In bopi mese ni biye the title changes. In bopi biye ni mese the operator scopes over the claim that a president sleeps. For an untyped loan use explicit binding, as in hoti tete na na hoti aSushi ni mese.

**Standards and ranking.** C kado D evaluates an object by D in the respect or on the scale supplied by C. C kapi D also requires membership in C. D degi compares degrees in the direction of D. Neither object has to meet the threshold for D. fefe raises that threshold. The model supplies the scale and comparability. C depo R selects members of C that no member outranks under strict R. It equals C fike na R tife ni na C sole. Ties are possible. A partial order yields maximal elements. Use gaya for unique reference.

**Roles and narratives.** piba describes a label, titu a formal title. boga requires a false identity and intent to deceive. A replica P kipo can be a P. P kipo ni bewi P rules out membership. duba signals grounds for suspicion and leaves the claim open. The second argument of fobi is a proposition within a narrative. Existentials inside it carry no corresponding commitment outside the story. The model supplies these lexical constraints.

**Multiple arguments in one group.** A V B C combines A, B and C in that order only when V directly heads this group. The outer group may apply the resulting property or relation. With sala all propositions must hold. With boma at least one must hold. Conjunction passes referents from left to right. Disjuncts have separate scopes.

| Shared arguments | All hold | At least one holds | Result |
|---|---|---|---|
| One x | beke | befu | N |
| One ordered pair x, y | bigu | bife | R |

~~~text
gatu beke kuma desu        λx.(cat(x) ∧ black(x) ∧ beautiful(x))
gatu befu fisa fuli        λx.(cat(x) ∨ fish(x) ∨ bird(x))
wi na poda bigu hufi ni yu I see you and hug you.
~~~

All four words require at least two inputs. Each can itself be a group, as in gatu beke kuma na wi poda. Sharing arguments leaves the instances independent. After combining two inputs, fupe, taso and kahu can take entity arguments directly. Compare the property gatu beke kuma desu with the proposition gatu fupe kuma desu, where desu triggers existential quantification in an entity slot.

**One subject, separate objects.** In X bupu R₁ Y₁ R₂ Y₂ … supply one or more complete pairs of a binary relation and its object. For a given x the result is R₁(x,Y₁) ∧ R₂(x,Y₂) ∧ … . A subject quantifier scopes over the whole conjunction once. Each object has its own local quantification and target interpretation. Thus yeufako bupu soma buku puse wo says exactly one person both reads a book and drinks water. The actions have separate instances. For different argument positions, use an explicit flip or bind a variable with tete.

**One subject with a repeated relation.** In X (R bupu) Y₁ Y₂ … the entire group (R bupu) is the head and takes at least two objects. Write the group with na … ni or use the two-word contraction, as in podaibupu. Infer R once, then pair it with each object independently. Wi podaibupu yu bobe. is equivalent to Wi bupu poda yu poda bobe. For one object use X R Y. For multiple relations sharing both participants use bigu. The instances remain separate, so the conjunction provides no common r.

**Relative clauses and dependent quantification.** Leaving one entity position open yields N. Buku beke wiusoma denotes books I read. To keep the subject open and quantify the other position use A fike R Q = λx.[A(x) ∧ Q(λy.R(x,y))]. Buku fike somaitife yeutehu denotes books everyone read. To leave the middle position of a three-place relation open, supply the first argument and swap the remaining positions with tife.

R fipe B S yields N and expands to λx.∀y[(B(y) ∧ R(x,y)) → S(x,y)]. Yeutehu na fibo fipe gatu balu. checks each person against every cat they feed. Anyone feeding none qualifies. An instance modifier on the result reaches each S instance. For the weaker claim that each cat feeder likes at least one cat they feed, use Ye fike fibo na gatu liyu hoti ni ni mufo na balu tife hoti. To count the intersection instead, Yeutehu na fibo bigu balu ni gatuifagi. requires exactly two cats per person. Universal and majority claims depend on the restriction and cannot generally be reduced to counting the intersection.

**Operations and sets.** Combine the arguments in order with sado for addition, guge for multiplication, mewe for union and kimu for intersection. Read tame sado fagi kayo as (1+2)+3. The word sayo takes the union of the singleton sets of its arguments. Thus tame sayo fagi kayo gives {1,2,3}. A set counts as one element in na tame sayo ni sayo fagi, giving {{1},2}. Use lase for the empty set.

**Comparison chains.** Use losa, dasi, paso, seyu or piyo to compare adjacent terms. Give a repeated comparison once, as in tame dasi fagi kayo for 1 < 2 < 3. When mixing comparisons, spell out every link, as in tame seyu fagi dasi kayo for 1 ≤ 2 < 3. Use teyo on its own to compare every pair of positions i < j. This makes tame teyo fagi tame false. Each quantifier takes scope once in argument order. A middle operand denotes the same object in both comparisons. The parser builds the formula and the model determines truth.

**Property on Entity Position** When the signature of the head word or phrase is known, and this group yields exactly p, if the position of e is actually given N, first fill the original position with `tomi`. It has the same scope as an explicit existence quantifier. Only quantification is filled here, not empty arguments. This conversion is not performed for positions that are themselves N or Q. Borrowed words of unspecified type are still inferred based on their appearance position. Compare `wi poda aSushi` (borrowed entity) and `wi poda na aSushi tomi` (using the borrowed word as a property). Check by semantic type. This does not exclude adjectives or complex properties. For example, `biga lufu fisa` means some big thing eats fish, without providing a restriction on the cat.

**Target Position** A binary relation can be registered in the dictionary as `target`. For example, `hiso` draws a subject, `kimi` searches for, `puha` needs, `faga` designs, `hawi` wants, `kobuntuha` imagines, and `hubankimi` searches online. The second item can provide the target description. The same quantified phrase is used in the ordinary entity position to count objects in the current evaluation domain. When used in the target position, it counts objects in the description. The given `e` is passed directly, so it can specify a physical object, a prototype, or an already encapsulated description.

After the numerical head is regularized, it is processed from bottom to top according to the declared remaining signature. The following steps only apply to the `e` slot that yields `p` after filling this group. The syntax tree of the form and the group remains unchanged.

~~~text
N → tomi(N) : Q                   supply an existential quantifier here
Q → hefa(Q) : e                   only for target slots registered with hefa
Q → lift in group argument order   other entity positions
e → e                             keep the original term, without wrapping it again
~~~

Partial application retains unused target positions. When `tife` swaps the two items of a relation, the target also moves to the other side. When passing the relation to other higher-order operations, it is processed according to that operation's own parameter signature, not by guessing the form. To directly deliver a quantified description, `hefa` can be explicitly written. If an explicit determiner, name, or pronoun is given within a group, the reference remains based on what is pointed to.

|Input|Counted Object|
|---|---|
|`gatu lufu fisa`|There are cats eating fish, equivalent to `gatuitomi lufu fisaitomi`. Neither item limits the upper bound.|
|`wi poda habiufagi`|The butterflies I saw are exactly two.|
|`wi hiso habiufagi`|I drew two butterflies. Counting is done in the picture, allowing for no physical prototype.|
|`habi fagi na wi hiso`|Outer layer counts butterflies, exactly two are the objects of my drawing. The number of images in the picture is determined separately.|
|`wi kimi hoka`|Search for at least one unicorn as a target, existence or finding is not guaranteed.|
|`habi tomi na wi kimi`|There is an actual butterfly that is my search target.|
|`wi puha yaifagi`|The requirement is for two tools, which may not be in stock.|
|`wi faga gumiutame`|The design objective is a bridge, construction is not guaranteed.|

**Descriptions and physical objects**　hefa has type Q>e. It returns a description object D(Q), preserving the representation of Q in §3.3. To check satisfaction, apply Q to the property of filling the relevant role in the content. Interpret the count and its restriction within that domain. For a drawing count depicted figures, for a design the intended objects in the plan, and for a search or a need whatever would meet the requirements. A search or need specifies conditions without asserting their fulfillment. D(Q) does not entail an external physical object satisfying the restriction. Labels inside it supply no such object for later anaphora. The model must retain the descriptive content. Two descriptions cannot be identified solely by their actual extensions.

For drawing, the three sentences below yield the same formula with logic enabled. Artist and subject share one drawing instance. The bare clause leaves time and completion open. Add `febi` for past time. Use `na wi hiso habiufagi ni meba medo tuha` to assert that the event also produced an image, leaving the number of pictures open.

~~~text
wi hiso habiufagi
wi hiso na habiufagi hefa
na wi miso ni meba sehe na habiufagi hefa
~~~

`habi sila` is the property concept of butterfly, suitable for talking about the subject or category itself, and does not include a count. `hefa` retains the quantity. `sila` does not automatically turn a concept into an individual. Explicit quantifiers in the outer layer, such as `habi fagi na wi hiso`, treat the entire `wi hiso` as a property applied to the physical object, so they will not send the same quantifier back to the target position.

**Unfilled item** gatu is a property N, and wi lufu is still a property awaiting an object, neither produces a default existential quantifier. If one asserts that I ate something, one can say wi lufu silo. If it is specified as fish, use wi lufu fisa or wi lufu na fisa tomi ni. Both quantifications take effect within their respective scope. silo is an existential quantification with mahe as the restriction domain, and the restriction x = x is omitted during output. Like maheutomi, it can pass the modification of meba to the main predicate instance. For example, na wi koti silo ni meba fubu bobe means I cut something with this thing.

**Packaging arguments**　Let q represent a value passed to a nonlogical symbol. qₑ(x)=x, qₐ(a)=a, qₚ(φ)=⟨φ⟩. q_{α→β}(f)=λx:α.q_{β}(f(x)). Higher-order variables become applicable terms according to their signatures. N gives λx:e.⟨φ(x)⟩, R gives λx:e.λy:e.⟨φ(x,y)⟩, Q gives λH:N.⟨φ(H)⟩ and U gives λx:e.t(x). A bare p root displays the formula directly. Logical operators, speech acts, notation and custom take p content directly as trees where specified. Propositional complements of ordinary relations are delimited by ⟨φ⟩. Believing φ does not entail φ.

### 3.4　An Instance Interface

For a saturated ordinary word w:α₁→…→αₙ→b, put ā=(q_{α₁}(a₁),…,q_{αₙ}(aₙ)). This also covers zero arguments.

~~~text
b=p       D_w(r)  ≔ w(r,ā)
          w°(ā)   ≔ Close(D_w) = ∃r:e.D_w(r)
b=e or a  G_w(r,v)≔ w(r,ā,v)
          w°(ā)   ≔ ιv:b.∃r:e.G_w(r,v)
          D_out(r)≔ ∃v:b.G_w(r,v)
~~~

The definite description for a graph relation presupposes a unique output. Several instances r may give the same output. Write w°() for a zero-place proposition and w° for a zero-place value. Never instantiate the underlying atoms a second time. This applies to apples, actions, states, roles, ordinary numerals and unexpanded operators. There are no implicit core slots for t₀, world, place, tool, evidence or the like. Special words compose by their enabled definitions. Ordinary relations explicitly used in those definitions still retain r.

~~~text
modify(D,B)         ≔ λr.[D(r) ∧ B(r)]      apply Close in propositional use
relate(D,H,z)       ≔ modify(D,λr.H(r,z))
expose(D)           ≔ λx.D(x)                x:e
modify(Q(A)(B),F)   ≔ Q(A)(λx.modify(B(x),F))    for a quantifier with an accessible nuclear scope
~~~

``fohi``, ``meba``, and ``gami`` correspond to these three interfaces. For ordinary e values with a local instance slot, D_out can only be used when the target p slot is declared as an instance slot. Template compilation will mark slots passed directly to modify or expose as instance slots. General e cannot be promoted to p. Words expanded to numerals do not have an ordinary instance interface. There is no such automatic conversion for a.

~~~text
na na wi koti bobe ni meba fubu belo ni meba fudo kowa
≡ ∃r [koti(r,wi°,bobe°) ∧ fubu°(r,belo°) ∧ fudo°(r,kowa°)]
fubu°(r,z) ≡ ∃s fubu(s,r,z)
~~~

There are two instance slots. A local slot supports repeated modification and extraction with gami. A bound slot passes the modifier into each instance in the nuclear scope, leaving the restriction unchanged. The quantified result offers no single instance for extraction. To count events, extract inside the quantifier. with and outer preserve available slots. Added modifiers use the outer context. fupe and beke share only an entity. Ordinary conjunction, negation, modality and equality have no single instance. For propositions, properties or relations themselves, use concept words. For an act use the reporting relation in §6.

tehu, mufo, tomi, fako, sole, fuyu, leye, fida, sowa, gile, foke, liyu, silo, mayu, lisi, dela and guwa pass modifiers into the nuclear scope. Gatu mayu biye ni meba fudo kowa. counts cats sleeping here. With dela and guwa the main predicate applies to the selected group. Distribution depends on words such as kitu. A signature ending in N>p alone does not establish this behavior.

## 4　Logic, Quantification, Binding, and Dynamic Semantics

### 4.1　Propositions and Quantification

~~~text
all(A,B)  = ∀x(Ax → Bx)         some(A,B) = ∃x(Ax ∧ Bx)
none(A,B) = ¬∃x(Ax ∧ Bx)        one(A,B)  = ∃!x(Ax ∧ Bx)
the(A)    = ιx.Ax               eq(x,y)   = (x=y)
C(A,B)    = card({x | Ax ∧ Bx})
exact / atLeast / atMost / more / fewer (A,n,B) = C(A,B) (= / ≥ / ≤ / > / <) n
most(A,B) = C(A,B) > C(A,λx.¬Bx)
~~~

Most is understood as strict majority over a finite restricted domain. Counting is over distinct individuals in a set. Counting events requires replacing A or B with an instance property. and, or, if, iff, and not correspond to ∧, inclusive ∨, →, ↔, ¬, respectively. xor, nand, nor, and counter retain ⊕, ↑, ↓, and counterfactual □→, and are not eliminated by classical equivalence in the output stage. The order of combination is retained. Dynamic conjunction cannot be arbitrarily swapped. For property complement, intersection, union, difference, relation transposition, intersection, concatenation, reflexive application, and restriction, see Appendix A for the exact templates.

**Class reference** The type of `gefa` is N>Q. `gefa(A,B)` asserts that B is a typical characteristic of class A relevant to the context, allowing for exceptions. The model provides a typicality relation for related classes and properties, which cannot be calculated solely from a single event, frequency, or fixed proportion. For example, `gatuigefa lufu fisa` discusses the diet of cat-like creatures, `gatuitehu lufu fisa` requires every related cat to eat fish, `gatuifuyu lufu fisa` requires strictly over half, and `gatu lufu fisa` only requires the existence of corresponding instances. `lopo` describes the habituality of an event, without automatically specifying a particular kind.

**Counts and groups**　A digit heading a group with one or two arguments is normalized in semantic input to an exact count. H(A[,B]) ⇒ leye(A,H[,B]), where H is a digit d0…d9 or a binary tree built solely from digits with lali. The rewrite depends on registered operator codes and the exact definition of leye. It precedes type checking. The syntax tree keeps the original input. Enable logic for counting and math for numeric notation. Digits used as ordinary arguments, unit multipliers or quoted text are unaffected.

| Input | Interpretation |
|---|---|
| gatu kayo biye | Exactly three cats are sleeping, equivalent to gatu leye kayo biye |
| gatu na tame lali fagi ni biye | Exactly twelve cats are sleeping |
| gatu fida kayo biye / gatu sowa kayo biye | At least three / At most three. Use `gile` / `foke` for strictly more or less |
| gatu mayu biye / gatu lisi biye | Many sleeping cats / Few, but not zero, sleeping cats. The comparison standard is given by the context |
| gatu fuyu biye | The number of sleeping cats is more than half the number of cats. |
| gatu dela kayo na biye kitu ni | It is possible to select three cats, and every cat is sleeping, allowing other cats to be sleeping. |
| gatu guwa na biye kitu ni | It is possible to select at least two cats, and every cat is sleeping. |

dela(A,n,P) asserts the existence of a set g ⊆ {x | A(x)}, such that card(g)=n and P(g). guwa(A,P) changes the size condition to card(g)≥2. kitu(P,g) requires every member to satisfy P. The whole predicate and individual assignment are combined separately. The universal quantification over the empty set is always true, and expressing "no cats are sleeping" uses gatu lata biye or gatu sole biye. The model explains how a set satisfies an ordinary relation. Use huko to directly convert a property into the whole extension, and bohu for the property of the set's members.

gatuikayo lufu fisaifagi Counts per cat, exactly three cats each ate exactly two fish. Fish can overlap, and other cats might have eaten a different number of fish. gatu dumo kayo lufu fisa fagi De-duplicates on both sides of the cat-eating-fish relation, resulting in three cats and two fish. When using sosu, counting is done within the same instance r on both sides, requiring the relation to extract instances. If the event model does not allow one instance to involve multiple pairs of participants, this condition may not be satisfiable. None of the above structures automatically introduce cross-sentence labels.

### 4.2　Three Sets of Names

| Mechanism | Domain | Read/Write |
| --- | --- | --- |
| Meta-language local variable | Dictionary expressions for lambda, forall, exists | Compile-time checking of scope, entity parameters, and run-time capture safety |
| Local context c | Ordered frame stack, static keys are :k, dynamic keys are pronoun forms | get, with, outer, tete, sefi, temporal location, and report |
| Accessible Label Γ | In a single discourse compilation, Label → Introduced Variable | `liyu` explicitly introduces, propagates according to dynamic structure, referents only output what is still accessible |

`hoti hofu hoki hosu homi hobu` are all var:e. Additional labels can be registered as the same type of var. Lexical binding takes precedence. Local frames with the same name shadow outer ones. When there is no local binding, `ref(label)` is usually generated and given to Γ. Only when opening math without opening logic, a var without lexical binding becomes a named mathematical term. `tete` forms N by combining a label and a proposition, and `sefi` forms U by combining a label and a term, both using `with`. `tomi` does not leave a label when quantifying. `liyu` produces labeled witnesses and does not allow overwriting an accessible witness with the same name or an existing named grammatical binding at this location. |

When remembering from A to F, first say 'ho', then take the initial consonants t, f, k, s, m, b from one to six. Odd numbers end with i, and even numbers end with u. These six labels have no fixed order of use. Using 'ding' alone is also perfectly fine. |

**Derived labels.** Let X be a registered, typed ordinary word, including a compound. Let H be one of the six labels above. Write X-n-H as a single word. Its entire spelling is the var key, so `gatunhoti` and `hoti` are independent. X is a memory aid. It asserts no property and triggers no search for the nearest X. For X of type N, `Xnliyu` is a Q equivalent to `X liyu Xnhoti`. Supply other labels explicitly, as in `gatu liyu gatunhofu`. Different labels need not denote distinct entities. Derivation cannot iterate. A dictionary entry cannot occupy a derivable form.

**Adjacent reference.** With logic enabled, `hupu` has type e and reads the participant selected in the immediately preceding sentence. It cannot serve as a binding key. All occurrences in one sentence read the same source. Selection starts afresh after each sentence and resets at both edges of a block. A chain such as `Hupu biye. Hupu huho.` can continue one sentence at a time. It cannot skip a sentence without a candidate.

Consider direct assertions with a fully applied ordinary predicate taking entity arguments only. Ignore the five personal pronouns. Eligible positions include accessible labels, names, marked existentials, properties quantified by tomi and a continuing hupu. If any other argument cannot be classified, selection fails. Prefer a single marked topic, otherwise require exactly one eligible position. Two positions count separately even if they might denote the same entity. This condition imposes no uniqueness requirement on the world.

**Selecting a topic.** With speech also enabled, `e moma` preserves reference. In the direct assertions above, excluding predicates with a target slot, a single ordinary property word can appear as `N moma`. Bind its witness with an outer existential and put that same entity, marked with moma, in the original position. For example, `Gatu hole foyoimoma.` gives ∃y [Dog(y) ∧ ∃x (Cat(x) ∧ Chase(x,Topic(y)))]. Other positions must contain simple existentials, personal pronouns, known labels, hupu or names. This form cannot cross universals, counts or other complex quantifiers. Topic priority lasts for the next sentence only.

An ordinary existential gets a private witness only when hupu reads it. Private keys never enter the public referents. Accessibility still follows §4.3. Under a unary propositional operator only a single ordinary existential that actually projects can be resumed, as with febi. Objects internal to negations, questions, reports, quotations or search targets cannot escape this way. Names reuse the same naming expression and require a stable naming context.

### 4.3　Resolution Algorithm

Let V(n,Γ)=(F,X,Γ′), where F is an unclosed test, and X is a new variable ordered by introduction. Cl(F,X)=∃X.F, and W(n,Γ)=Cl(V(n,Γ)). Unless explicitly stated, new variables do not propagate to the parent node. The outermost layer of a normal propositional discourse acts as Cl. The fresh variable in the following rules does not conflict with existing variables.

For a block of propositions, conjoin its sentences in order as P and apply `scope(P)` below. Outer labels remain accessible and cannot be rebound inside the block. On exit, close new witnesses and restore the incoming Γ. A label can then be reused without implying identity or difference between the two referents. In dialogue, restore label access while preserving turns, commitments and replies. Block edges do not switch speakers.

~~~text
ref(k)       ↦ (Γ[k], [], Γ)                           error if undefined
mark(A,k,B)  ↦ and(introₖ(x,A(x)),B(x))                x fresh
introₖ(x,A)  ↦ (W(A,Γ), [x], Γ[k↦x])                  k∉dom Γ
and(L,R)     ↦ (F∧G, X++Y, Γ₂)
                (F,X,Γ₁)=V(L,Γ)    (G,Y,Γ₂)=V(R,Γ₁)
if(L,R)      ↦ (∀X.(F→W(R,Γ₁)), [], Γ)                 (F,X,Γ₁)=V(L,Γ)
weakEvery(x,A,B)
             ↦ (∀x.((∃X.F) → ∃X.(F∧W(B,Γ₁))), [], Γ)  (F,X,Γ₁)=V(A,Γ)
scope(P)     ↦ (W(P,Γ), [], Γ)
F(u,P) [forward] ↦ (F(W(u,Γ),φ), X, Γ₁)                (φ,X,Γ₁)=V(P,Γ)
Examples include @[t], PRE[B] and both layers of a restricted existential. Only the body passes on new labels.
other nodes op(n₁,…,nₖ) ↦ (op(W(n₁,Γ),…,W(nₖ,Γ)), [], Γ)
~~~

Negation, disjunction, equivalence, the outer boundaries of ordinary quantifiers, modalities, sets, content, reports, ordinary roles and most aspect operators therefore read the environment and close their local bindings. Internal ∧ and → still pass bindings as shown above. Accessibility follows from structure. Never infer truth from a future date. See §6.3 for dialogue roots. There is no automatic bridging, backward reference, merging of disjuncts, modal subordination or unrestricted recovery of omissions.

**Donkey sentences**　Let F(x,y)=farmer°(x)∧donkey°(y)∧own°(x,y), G(x,y)=feed°(x,y).

~~~text
na fama fike dofi na dagi liyu hofu ni ni tehu na hofu na fibo tife
∀x∀y(F(x,y) → G(x,y))

na fama fike dofi na dagi liyu hofu ni ni mufo na hofu na fibo tife
∀x((∃y F(x,y)) → ∃z(F(x,z) ∧ G(x,z)))
~~~

The → in the universal restriction gives the strong reading. The weak reading repeats the restriction in the consequent and requires at least one donkey that the same farmer both owns and feeds. Treat several labels as a tuple of witnesses. Disjoint quantifiers may print the same number while retaining independent scopes.

## 5　Tense, aspect, modality, events and mathematics

### 5.1　Evaluation Points and Instances

A bare proposition leaves time to context. Explicit time words can read the root reference point. A bare assertion acquires no automatic @[S]. Place and speed can constrain one work instance r. Evaluating a proposition at a time changes the inner reference point. The two operations can have different scopes.

S denotes the time of the current speaker's utterance, and T=c[time] denotes the current reference time. With speech disabled, the initial T equals S. With speech enabled, each turn starts with Sᵢ=Time(uᵢ). T is a parameter for interpreting the proposition, not attached to every atom. `mufe` takes S, `saka` reads T, and `moti` returns to S. Temporal positioning can be nested, and exiting restores the state. The next sentence does not automatically inherit the local time of the previous one.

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

The comparative operator is a temporal abbreviation for Before and its negation. A constructs structure in the original environment, and P constructs under t. `kawo` constructs a left-closed, right-open interval [start, end). Strong until and strong since must have endpoints, allowing t=T. with(time,t,P) only changes the reading environment, and at retains the positioning node. `febi` and `gegu` quantify time, `pele` positions an entire proposition, `fabe/tala` denotes a duration offset relative to T, and `malo/luhe/sasi` denotes a calendar day relative to S. `kali/lihi/feso` denotes a calendar day relative to the Time(r) of a report instance. Near, far, calendar, time zone, and reference intervals are interpreted by the model. Predictive gegu, padu, kiye, sasi, tala, and feso are closed by scope witnesses. Universal quantification, negation, etc., are also closed according to §4.3.

~~~text
ye tehu na hoti tete na na hoti bimu ni febi       ∀x(person°(x) → ∃t(t<T ∧ @[t]ill°(x)))
na ye tehu bimu ni febi                             ∃t(t<T ∧ @[t]∀x(person°(x) → ill°(x)))
~~~

For instance, time uses ordinary R additions such as feye(r,t), lama(r,I), sulu(r,t), kewi(r,t), seda(r,d), each with implicit evidence. Kuga applies In(τ(r),I) to the original instance, and bule applies Elapsed(r,T,d) to the same instance. Elapsed duration and total duration can be constrained simultaneously. Relationships such as agent, instrument, location, cause, material, result, frequency, and inter-instance relations can be arbitrarily superimposed according to §3.4. Gohu, mugu, hade, giyu, mohe distinguish between state, activity, process with an endpoint, instantaneous achievement, and single instantaneous action. Lowa separately states the achievement of an endpoint. Event identity must be explicitly expressed through variable sharing.

### 5.2　Aspect, Mood, and Evidentiality

Perfective Aspect (PFV), Imperfective Aspect (IPFV), Progressive (PROG), Perfective Association (PERF), Experiential (EXPER), Resultative (RES), Habitual (HAB), Iterative (ITER), Prospective (PROSP), BEGIN, CONT, STOP, FINISH, RESUME all retain inherent markers. There is no PROG(P)⇒FINISH(P) rule. PRE[B](A) separately preserves background B and assertion A. Only A can derive a marker, and it does not automatically project or contain presets.

| Word | Background, Previous Stage Prior(T) | Assertion, Current T |
| --- | --- | --- |
| mage already | ¬P | P |
| seko still | P | P |
| gewo not yet | ¬P | ¬P |
| mese no longer | P | ¬P |

again requires different earlier contexts, almost(P)=NearRealization(P)∧¬P. often and rarely constrain OccRate to high proportion, low but non-zero proportion respectively. The relevant contexts and thresholds are determined by the model. If there are no relevant contexts, do not arbitrarily zero-pad. 

~~~text
mayOn(B,P)  ≔ ◇[B]P
mustOn(B,P) ≔ ¬◇[B]¬P
permit(P)   ≔ ◇[Norms]P         oblige(P)   ≔ □[Norms]P
forbid(P)   ≔ □[Norms]¬P        optional(P) ≔ permit(P)∧permit(¬P)
~~~

**Production and Quantification** When describing activities with expected products, it is necessary to distinguish between the current process and the completion condition. Taking `hada` as an example, the second item still takes an entity. After enabling logic and math, `na wi hada mapunweutame ni dofu` means "I am manufacturing a computer," which is abbreviated as `PROG(∃=1 x [computer(x) ∧ produce(me,x)])`. Generally, saying "making a computer" can be directly stated as `na wi hada mapunwe ni dofu`, or `tame` can be replaced with `tomi`, only requiring at least one in the completion condition, without specifying an upper limit. 

hada, liya and seso still take product entities. The reading with an unrealized goal comes from progressive scope. These predicates have no fixed description slot. Work must have begun. Evaluate the inner product condition in normal continuations from the current stage that preserve the goal and reach completion. There must be at least one such continuation. The products may differ across continuations. Count the products of this project, excluding steps, parts and production events. Exactly one computer requires exactly one matching computer at completion, leaving other kinds of products unrestricted. A plan alone is insufficient. Scrapping the project later does not invalidate the earlier progressive claim. The parser preserves this scope. It does not compute possible continuations.

`PROG(∃x P(x))` does not universally imply `∃x PROG(P(x))`, nor does it guarantee that there is an object satisfying P now or in the future. Compare `mapunwe tomi na hoti tete na na wi hada hoti ni dofu`, which takes one computer from the outer scope, thus requiring that such an object already exists in the outer scope. If it is necessary to specify reaching the end point, `na wi hada mapunweutomi ni fohi lowa` adds the endpoint condition to the production instance. If the actual product also needs to be specified, one can say `mapunwe tomi na hoti tete na na wi hada hoti ni meba medo hoti`, where the same computer is both the second item of the production and the product of the same production. The time point is specified separately. Building a house or weaving a product can be distinguished in the same way. When repairing existing equipment, if it is necessary to emphasize that the equipment already exists, one can first specify the equipment or use an outer quantifier.

| Basis | Possible ◇ | Necessary □ | Parameter |
|---|---|---|---|
| General | migi | lohu | Proposition |
| Explicitly given | bali | paku | Basis, Proposition |
| Known information | tafi | kafu | Proposition |

In the table, 'i' ending indicates possibility, and 'u' ending indicates necessity. oToma biye ni kafu says that according to known information, Toma must be sleeping. oToma biye ni lutu says that Toma has an obligation to sleep. na oLuma lofi ni bali na oToma biye restricts the basis to the situation known by Luma.

Generic, Knowledge, Norms and Facts give general, epistemic, normative and circumstantial bases. KnowledgeOf(x), Goal(P) or a given e may also supply a basis. Apply duality only within the same basis. Advice, probability judgments, hearsay, inference, direct observation and sources of evidence have distinct expressions. Ability, willingness, intention, attempts, expectation, belief, knowledge and hope can be ordinary e>p>p relations retaining the attitude holder and instance. See the modal and speech entries for obligation, prohibition, requests and commands.

### 5.3　Numerals and Mathematics

`lata tame fagi kayo sahu musa buwe sumi lugo dulu` are 0…9 in order. `sihi gobi lemu gema` are 10, 100, 1000 and 1000000. `lali` joins integers by digit, `bepa` inserts a decimal point and `kayo bepa na lata lali musa` → 3.05. Leading and trailing zeros survive. Use neg for negative numbers and div for fractions. Suli input follows group boundaries. Infix precedence applies during registration (§7).

~~~text
setOf(A) = {x | A(x)}         members(S) = λx.x∈S
sizeOf(A) = card(setOf(A))    ℕ includes 0
abstract(k,t) = λx:e.t[k↦x]   apply(f,x)=f(x)
compose(f,g)=λx.f(g(x))       derivative(f)=λx.diffAt(f,x)
sum(l,h,f)   ↦ Σ(l,h,λx.f(x))
product(l,h,f) ↦ Π(l,h,λx.f(x))
integral(l,h,f) ↦ ∫(l,h,λx.f(x))
~~~

A discrete range of integers including both ends. Function application uses formal substitution. Sets, number fields, linear algebra, population statistics, probability, and units retain type symbols. Degree and duration can form frequency. Set construction is within the domain allowed by the given model, and does not assign unrestricted generalization axioms. It does not check for non-zero divisors, dimensions, matrix shapes, or the existence of limits or integrals, nor does it quantify over arbitrary higher-order variables. The symbol 'e' can represent different mathematical objects in the same derivation.

## 6　Reported speech, acts of type a and dialogue

### 6.1　Context and Report

A root turn uᵢ takes participants (Iᵢ,Yᵢ). First use two nonempty strings from options.participants[i−1]. Otherwise alternate A→B and B→A by sentence when alternate=true. The fallback is Speaker(uᵢ), Addressee(uᵢ). Participant labels, name texts and referents of names are represented separately. actor and addressee identify participants in the current act.

Personal pronouns have type e. Set I = Iᵢ. In direct acts Y is the current addressee, which sufe can specify. In embedded reports Y is Yᵢ. The following table applies with speech enabled. Otherwise all five words follow §3.4.

| Word | speech interpretation | Reference convention |
| --- | --- | --- |
| wi | I | Speaker of the root turn |
| yu | Y | Listener as defined above |
| hiyu | Inclusive(I,Y) | We including both participants |
| hiwi | Exclusive(I,Y) | We including I and excluding Y |
| huyu | YouPlural(Y) | Plural you centered on Y |

The first vowels of hiwi, hiyu, and huyu are in sequence i, i, u, and the endings retain wi or yu. hiwi refers to our side, hiyu includes you too, and huyu refers to you all. This is a mnemonic for three whole words.

A group item is an e-type symbolic item, and membership, number, and group identity are explained by the model. The parser does not enumerate members, nor does it automatically assign group predicates to members. meti uses two participants of this layer's behavior, and it can differ from hiyu when embedded. Propositional restatement requires enabling logic to establish a report frame. bobe, belo, kowa, and suho determine the object or location from the context, and in all modules, they are ordinary words. They do not read the turn, nor do they automatically anaphorize. Binding and accessibility are see in §4.2.

~~~text
cᵣ = push(c,{speechEvent:r, speaker:s, listener:y, time:Time(r)}, embedded=true)
report_w(s,P) = ∃r.w(r,s,⟨P(cᵣ)⟩)                       y = Addressee(r)
tell_w(s,y,P) = ∃r.w(r,s,y,⟨P(cᵣ)⟩)
cᵣᵃ = same report frame extended with {actor:s,addressee:Addressee(r),target:empty}
reportAct(s,a) = ∃r.Perform(r,a(cᵣᵃ))
~~~

The reporter and the explicitly mentioned addressee are first explained in the outer layer. report is used for sewi, mema, tawo, and godu, and tell is used for somo and sugu. bumi takes e and a, and sufe specifies the addressee of the behavior. The original addressee inside bumi synchronizes with sufe, and ordinary propositional restatement has its own listener. keki takes the speaking instance of this layer. beho removes the nearest report frame through outer(speechEvent, …) and requires the existence of a more outer report. Bare complement only changes the reference environment and does not add temporal assertions. The general belief relation luda does not create a restatement environment.

| Reference method | Speaker | Addressee | Time | Location |
|---|---|---|---|---|
| Direct reading of this layer's restatement, e | fami | fahu | fata | fawa |
| Giving the speaking instance, e>e | hemi | hehu | heta | hewa |

oLuma somo oToma na fami poda fahu means that Luma told Toma that she saw the other person. If hoti is used to mark a single utterance, hoti hemi takes the speaker of that utterance. The explicit speaker can be directly obtained in the restatement, and giving an event produces the Speaker(r) item. The initial syllables fa and he only serve as mnemonic aids. All four pairs of words are registered as whole words.

~~~text
belo sufe na biye duwo                Command(A,belo°,biye°(belo°))                  : a
bobe bumi na belo sufe na biye duwo   ∃r.Perform(r,Command(bobe°,belo°,biye°(belo°))) : p
bobe lume 「biye duwo」             ∃r.lume(r,bobe°,Text("biye duwo"))            : p
na biye sise ni duwo                  Command(A,B,¬biye°(B))                          : a
na biye duwo ni goko                  type mismatch, not requires p
~~~

### 6.2　Building and answering speech acts

Behavior is a structured value. The semantic arguments of act(kind,…) are in order: actor, addressee, content. p retains the original tree, N/R retains the function slot. reply also includes participants and an optional target. manner, aside wrap the main behavior, and topic, focus mark items. suya, duwo fill the recipient for property, goda fills the actor, and meti fills Inclusive(actor,addressee). feku takes any p. dabo wraps p into an explicit assertion for modification or reporting.

| Preceding Type | Available Response | Corresponding Result |
| --- | --- | --- |
| pepu(p) is non-interrogative or assert(p) | lewe / gihu | commitment = p / ¬p, retaining original negation |
| pahe(N) specifically asks | x dola | commitment = N(x) |
| miye(R) binary question | x situ y | commitment = R(x,y), in original order |
| fuho(p,q) choice question | guyu / foso | commitment = p / q, inference that the other item is false |
| Any question | dube | unknown, closes the question, no propositional commitment |
| request, command, propose | muwi / lagu | If accepted, undertaking is the original action content. If rejected, there is no such item |
| Any previously interpreted turn | fimo / piwi | Received / Please repeat, allows already answered, does not close the preceding turn |

Person, tense, and deictics in the question are determined at the time of questioning. The answer only substitutes the bound variables, and the original restrictive properties are also retained. Propositional commitment records the speaker's statement, undertaking records the action commitment, and does not entail external facts or actual completion. Assertion directly gives the commitment, and commitment directly gives the undertaking. Focus and topic are retained in the turn-taking tree and erased in commitment. Parenthetical remarks do not generate extra turns.

### 6.3　Turn Interpretation Order

1. If the top-level act, reply, manner, or aside appears after `speech` starts, or after combination, and each sentence is p or a, then sequentially elevate the bare p to Assert(Iᵢ,Yᵢ,p). a is retained as is. Only the outermost layer is registered. Any embedded behavior does not affect the current dialogue.
2. First, execute §4.3. Passing through manner and aside, only the content of the main assert can update Γ. Parenthetical remarks, questions, directives, and reported content can be read but cannot export new markings. Single-sentence closure, and multi-turn sharing are listed in dialogue.bindings as ⟦x₁,…⟧. Commitments received or answered do not run an individual introduction separately.
3. Then, parse history in the order of u₁…uₙ. last, question, assertion, and request take the most recent turn according to their category, corresponding to masi, gume, foka, and sati, respectively. pada requires a fully expanded non-leading zero decimal integer sequence number, with the first turn being 1. Embedded reports retain LocalHistory. fasu generates ContentOf(u), without restoring or executing the referenced content.
4. By default, choose the nearest earlier unanswered turn with a compatible type and no known participant conflict. Check both directions. Unequal explicit participant labels of the same kind or distinct values of the same kind of name conflict. Symbolic projections, definite descriptions and referents of names do not trigger automatic identity inference. fimo and piwi can target answered turns. `target gasa reply` overrides distance, direction and answered status but still checks response type. With no target retain pending and diagnostics. An untargeted fimo can stand alone. Unexpanded a is recorded as opaque and cannot be answered.
5. Writing to replyTo, substantive answers, acceptances, rejections, and unknown are written to the target as answeredBy. Greetings, exclamations, and custom behaviors only record their structure. Arbitrary new labels will not automatically generate commitment inference. A single p still returns as p, and a single a remains a. Multi-sentence dialogue is an ordered container. The turns in the JSON record the results of each turn. Identity determination, implicit intent, irony, politeness effect, and discourse truth revision do not perform additional inference.

## 7　Semantic metalanguage and lexical registration

### 7.1　Words and Interpretations

Ordinary words provide properties, relations, or output values, while special words change bindings, scopes, contexts, or representations by definition. The basis for discrimination is compositional semantics. Taking pronouns as an example, bobe and belo take context-near and context-far objects from the model, and are processed as ordinary e words. wi and yu read the turn role in communication, and hoti et al. read local bindings or discourse anaphors, each with specific definitions. Even if they are all e, they do not require the same value derivation process.

The dictionary is organized by semantic domain, and the learning index divides ordinary words into basic, extended, and technical interface. There are 600 basic items, 625 extended items, and 2 technical interface items. All layers can independently enter the same group and instance construction. Legal forms that are not registered do not automatically acquire any semantic entries.

**Data Contract**

External input is an array of entries, or one of the following single module packages. UTF-8 JSON. Multiple `--dict` in the CLI append to the same namespace and cannot overwrite existing word forms.

~~~json
{
  "format":"suli-mod/1",
  "mod":"demo",
  "entries":[
    {"word":"kupa","type":"e>e>e","symbol":"⊛","style":"infix","gloss":"binary operation"},
    {"word":"papi","type":"e>e>e>p","formula":"@kupa(X,Y)=Z","gloss":"the third argument is the result"}
  ]
}
~~~

Packages accept only format, mod and entries. The entries array must be nonempty. Entries inherit mod and any override must match it. Arrays can mix modules and ordinary words. The built-ins form an object array in lexicon.js. Glosses give argument order. Register standalone entries as a JSON array of objects. Omit abbreviated tables and derived appendix fields.

| Field | Rule |
| --- | --- |
| word | Required, single lowercase Word, cannot be na, ni, Text, multiple words, or spelling with spaces. Reserved interjection forms shall not be registered. Globally unique |
| type | §3.1. Ordinary word is optional, and inference only applies to the current occurrence. Special definition is required |
| gloss, group | Optional strings, for gloss and group, respectively. The gloss does not participate in evaluation or translation |
| target | Optional. Only used for words with signature R, and the value must be an already registered Q>e form. The second item is the target position, and built-in uses hefa. It only specifies type conversion and does not determine ordinary or special classification. |
| mod | `^[a-z][a-z0-9_-]{0,39}$`. op can inherit the default module of the operator code, while formula, expand, and symbol must belong to a specified module or inherit from the package |
| op | Operator codes in Appendix A. Must have the same flattened signature as the entry. Omission or '-' indicates that this field does not provide a special definition |
| expand | Prefix expression, combined according to §7.3 |
| formula | Infix expression, first lowered to expand, and then subjected to the same validation |
| symbol, style | Uninterpreted symbol. symbol is a nonempty string of length 1…64 excluding U+0000…001F. style defaults to call. constant requires zero arguments, infix two and call any declared arity. |
| fold | Optional for special words. true folds left in one group. {"min":2} requires at least two inputs. {"by":"mewe"} applies this word to each item and joins the results with mewe |
| chain | Optional for special relations R. adjacent compares neighbors and pairwise compares all position pairs. Incompatible with fold and target |
| nuclear | Optional true on an expand or formula template whose flattened signature ends in N>p. Pass instance modifiers to the final property and block extraction from the quantified whole. Omit to inherit the expansion’s behavior. |

Direct fold requires T>T>T, checked after expanding the final type as in §3.1. One argument gives partial application unless min is 2. With by the word takes A>T and the named special word takes T>T>T in the same module. The latter cannot itself specify by. These settings govern surface groups. Templates still use the declared signature. Disabled modules preserve argument structure with ordinary lexical readings. The first step of share takes e>R>e>p and further pairs repeat R and e. When (R bupu) heads a group, pair that R with each object as in §3.3. Mixed chains accept only direct adjacent entries as links. The parser permits up to 4096 pairwise comparisons in a group. See §3.3.

The dictionary allows forward declaration of target encapsulated words, and refuses registration if not declared or if the signature is incorrect. The built-in operator code for `tomi` is `some`, and this word is automatically filled only when the corresponding registration exists. All filled words and explicitly written words follow the same module switch. Parameters in the metalanguage template are not automatically inserted.

Unknown fields are rejected. At most one of `op`, `expand`, `formula`, or `symbol` is valid. If none are valid, it is ordinary. `style` only follows `symbol`. Ordinary words do not have special expansion even if they have a `mod`. Package names do not restrict morphology or grammar.

~~~text
Special(w) ≔ (op≠"-") ∨ has(expand) ∨ has(formula) ∨ has(symbol)
Enabled(w,M) ≔ Special(w) ∧
    [mod(w)∈M ∨ (mod(w)=logic ∧ op(w)∈{eq,var,bind} ∧ math∈M)]
meaning(w,M) ≔ Enabled(w,M) ? compiled(w) : ordinary(w,flat(type(w)))
~~~

The built-in logic module covers logic, dynamics, instances, reports and TAM. math covers numerals and mathematics. speech handles personal pronouns, acts and turns. Default M=∅. Neither math nor speech enables all of logic. The front-end shortcut `--dialogue` enables logic, speech and two-person discourse. Other names in M must come from registered entries.

**Dependencies and Switches** First, read the entire dictionary and signature, then compile all typed definitions, allowing forward references, and rejecting cycles, untyped dependencies, or signature mismatches, even if the corresponding module is not enabled. The switch selects the interpretation of word forms in the sentence. References inside the template directly combine operator codes or `@word` with already compiled meanings, even if the referenced word is in a disabled state in the input string. Actual Suli arguments passed to the template are still interpreted according to their own switches. References use compiled semantic values and do not perform string macro replacement.

### 7.2　Registration Steps and Minimal Paradigm

Built-in content words record their usage (group), combination type (type), and interpretation method (op and its module) separately. Words with the same theme can use different types or interpretation methods. Words that can be expressed solely by relation, property, or output value are registered as ordinary. Corresponding special definitions are only registered when reading frames, bindings, changing scope, constructing behaviors, or generating dedicated symbols. Open name data is expressed using §2.3. Neither group names nor definitions change the logical tree.

1. Define core argument order and return type. Taking "to stay at someone's place" as an example, the ordinary instance relation can be registered as `{"word":"kupo","type":"R","gloss":"to stay at someone's place, stayer/host"}`. Newly added instance roles also use R or N, and are then combined with meba or fohi.
2. For specialized semantics, existing operations can use op, combinations of existing operations use expand or formula, and independent form notations use symbol. New roles, discourse perspectives, number systems, and speech acts should prioritize combining existing constructions.
3. Write flat(type), marking each argument as $1…$n, including parameters expanded from terminal aliases. Can be omitted, reused, reordered, or used as a function call. The formal type must be the final b. For example, the flip of `R>R` is `$1($3,$2)`.

4. First compile the entire dictionary, then compare general forms, logic trees, and diagnostics using module open and close. Words with scope must test nesting, missing environment, and out-of-bounds. When changing the built-in dictionary, synchronize the word-by-word examples in frames.js and execute the checks in §8.

~~~json
[
  {"word":"pape","type":"e>e>p","mod":"math","formula":"(X+1)*3=Y"},
  {"word":"lapu","type":"e>e>e>p","mod":"math","formula":"X#Y=Z"},
  {"word":"lupo","type":"p>p>p","mod":"logic","expand":"and($1,not($2))"},
  {"word":"paka","type":"N>a","mod":"speech","expand":"manner(polite,act(request,$1(get(addressee))))"}
]
~~~

`X+1)*3=Y` → `eq(mul(add($1,d1),d3),$2)`.
`X#Y=Z` → `eq([#]($1,$2),$3)`.
# is a new binary function in this module. If a new operation needs to appear independently in a Suli sentence, define a word form for it, such as pupa in math-demo.json. External names are only examples and cannot be imported with the same name as in Appendix D.

### 7.3　Prefix Language expand

~~~ebnf
expr     ::= atom [ "(" [ expr ("," expr)* ] ")" ]
atom     ::= slot | id | "@" id | "[" sign "]" | JSON-string
slot     ::= "$" [1-9] [0-9]*
id       ::= [A-Za-z] [A-Za-z0-9_]*
keyName  ::= [a-z] [a-zA-Z0-9_]*
local    ::= [a-z] [0-9]*
sign     ::= '#' | '%' | '&' | '@' | '~' | '|' | Unicode_Sm
~~~

Identifiers are case-sensitive. Empty parameter parentheses are omitted during normalization. JSON strings are for literal fragments in spell only. First, recognize the following special constructions, then check local variables, slots, and bracket symbols. Ordinary names prioritize operator codes, followed by typed forms, and `@word` forces a form. The `[σ]` construct is a custom infix symbol within a module's e>e>e. Functions can be partially applied, but cannot exceed meta or go out of bounds. In a template, `$1($2)` requires the first slot itself to be the corresponding function, and e will not automatically be treated as a predicate.

| Form | Type and Definition |
| --- | --- |
| `lambda(x,E)` | x:e, E has final type b, result is e→b. Local name matching local, cannot be an existing operator code, cannot bind the same name of local variable in the scope |
| `forall(x,P)`、`exists(x,P)` | x:e, P:p, constructs ∀x.P or ∃x.P. Local names are only valid inside the body |
| `get(k)` | e, reads the nearest frame containing k, reports error if no binding |
| `with(k₁,v₁,…,kₙ,vₙ,E)` | n≥1, vᵢ:e are interpreted simultaneously in the outer scope, keys must be distinct, pushes a single frame, only effective in E:b, returns b |
| `outer(k,E)` | E:b, removes the nearest frame containing k, requires an outer frame with the same key. Other unrelated frames are preserved |
| `scope(P)` | p→p, reads accessible labels from the outer scope, closes new internal labels, leaves no scope after resolution |
| `spell(mode,z₁,…,zₙ)` | n≥1, returns e, each part is a JSON string or e. Static fragments can be merged at compile time, dynamic fragments are checked at call time |
| `act(k,…)` | a, action name k is keyName. Can take content of e, p, N, R. ask only accepts p, p with p, N or R. assert, command, request, promise, propose, wish each accept one p |
| `manner(k,A)` | A:a, result a, saves the manner name and the original action |
| `reply(k,…)` | a. answer accepts one or two e, remaining responses are zero content. Explicit target specified by with(target,u,…) |
| `history(k)` | e. k is last, question, assertion, request, or a sequence number expression that returns e |

The 'k' in act, manner, and reply is a tag and does not require separate registration. affirm, deny, answer, firstChoice, secondChoice, accept, decline, unknown, acknowledge, and repeatRequest are reserved as responses and cannot be assigned to act. ask, assert, command, request, promise, propose, and wish cannot be assigned to reply. opaque is a reserved engine name. New reply names match general response turns and do not automatically fill or close preceding turns.

**Keys and Spelling** The 'k' in get, with, and outer is the static keyName or the 'e' slot of a var passed with a key (e.g., $1). Static names are shared across modules, with an optional self-prefix when necessary. The meanings of built-in time, speaker, listener, speechEvent, actor, addressee, and target are in §5–6. Dynamic keys use the form of pronouns. Local environment values only carry 'e'. Reading the original speaker, etc., still requires a valid reported context.

`spell(text,…)` accepts text items, numeric strings, and JSON literal fragments, which are concatenated in order. For `spell(baseN,…)` where N=2…36, it accepts literal fragments, same-base integer strings, or valid single decimal numbers. The final match is `[0-9A-Z]+(\.[0-9A-Z]+)?` and each digit must be less than the base. A number node containing a decimal point cannot be input as a spell number again. No base conversion is performed. Both text and numeric codes retain leading zeros. Examples: `spell(base16,"A")` and `spell(text,$1,"-",$2)`. When written into JSON, double quotes must be escaped again.

### 7.4　Inline Input formula

X, Y, Z are the alternatives of $1, $2, $3. Functions, @word, $n, local variables, and strings use the same semantics. Unsigned decimal integers are converted bit by bit to d0...d9 with left-associative concat, preserving leading zeros. Decimals use decimal, and quantifiers use forall, exists. Multiplication must be explicitly written. Parentheses override precedence.

~~~text
Low → high        Built-in infix → operator code
1               ↔ iff       → if
2               ∨ or
3               ∧ and
4               = eq        ≠ != neq     < lt       > gt
                ≤ <= le     ≥ >= ge      ∈ member   ⊆ subset
5               + add       - − sub
6               * × · mul   / ÷ div      new symbol σ → [σ]
7               ^ pow
~~~

^ and → associate to the right. Other binary symbols associate to the left. Prefix ¬ reads its operand through precedence ≥4 and unary minus through ≥7. New unused infixes are limited to `# % & ~ |` or one Unicode Sm symbol except ¬, ∀ and ∃. @ forces a word form. A displayed expression need not be valid formula input. For example use dot(X,Y) for the vector dot product. In a formula `·` means multiplication. Use symbol or existing templates for new predicates, other arities or different result types.

### 7.5　Compilation and Runtime Limits

| Item | Current Implementation |
| --- | --- |
| Term Expression | formula input and expanded form do not exceed 2048 UTF-16 units, recursive depth check 48 |
| Compilation Dependency | At most 64 levels, static cost limit 4096, accumulated by target referenced at compile time |
| Runtime Template | Each combination phase shares a result call budget of 32768, dynamically deallocating up to 131072 nodes when a template is used |
| Transliteration | Each spell result does not exceed 8192 UTF-16 units |
| Extension Boundaries | Data word packages can define finite combinations, symbols, local contexts, transliterations, and behaviors. Basic types, novel bindings and propagation algorithms, novel discourse update rules, new grapheme segmentation, or evaluators require corresponding engine support |

No recursive semantics, external code execution, or evaluation callbacks. Structure, dependency, type, and static literal fragments are validated at registration. Specific pronoun identity, instance availability, dynamic fragments, environment, accessibility, and anaphoric relations are checked at the corresponding runtime stage.

## 8　Parser and Data Interface

### 8.1　Executable Entry Point

The running directory takes the root directory of the work package, UTF-8. It only depends on modern Node.js built-in modules and is validated with Node.js 24 upon delivery. `Suli.html` is an offline webpage with embedded dictionary, parser, styles, and examples. `index.html` directly references source files. The parsing page displays tokenization, semantics, syntactic tree, and logical formulas. "Parsing Details" displays completed groups when omitted, and also allows viewing general forms, definitions, and JSON. The dictionary page allows template filling, import, and export. The initial example sentence on the web page is wi poda yu. When selecting examples, logic and math are enabled, and the discourse group also enables speech and two-person turn-taking. "Parsing Settings" can toggle modules, and the dictionary page can search by symbol, lemma, definition, or mnemonic source, and also register content words. Symbols and simplified forms are for viewing only. Selecting them inserts the lemma. CLI and underlying APIs use an empty module set if not specified. Custom entries are taken from the current browser storage and are not automatically written back to the project. To continue using these entries in another conversation or device, attach an exported JSON.

~~~sh
node cli.js --syntax "wi kupo yu bobe"
node cli.js --syntax --json "wi poda yu ni febi ni goko"
node cli.js --empty --json "wi kupo yu bobe"
node cli.js --strict --mod logic,math --full "na fagi sado kayo ni losa musa"
node cli.js --strict --mod logic --discourse "wi poda na gatu liyu hoti ne hoti biye."
node cli.js --strict --mod logic --discourse "nane wi poda na gatu liyu hoti ne hoti biye neni"
node cli.js --dialogue --json "na na yu biye ni goko ni pepu. lewe."
node cli.js --dict math-demo.json --mod math "fagi lapu kayo musa"
node cli.js --empty --dict data/words.json --mod logic,math "ye tehu biye"
~~~

- Input takes the remaining text from the command line or standard input. `--syntax` only loads syntax.js. `--empty` does not load the built-in dictionary. `--dict file` can be repeated, and `--mod` or `--mods` can be repeated or comma-separated. The boundary between `--strict` and `--fragment` is in §3.
- By default, it processes one independent record per line in records. `--discourse` changes it to a discourse, and cannot be used with `--fragment`. `--dialogue` includes discourse, speech, logic, and alternate, and math can be opened separately. `--mod speech,logic --discourse` retains unspecified participants.
- Default displays the abbreviated form; `--compact` is the default, and `--full` displays the full form. `--oral` outputs the spoken transcription. `--json` outputs one record per line, including source, ast, tree, full, oral, and semantic results. The ast for discourse is an array. Dictionary configuration or syntactic, strict semantic errors cause a non-zero exit. Batch processing continues with separable records, and warnings and diagnostics themselves are not equivalent to process failure.

~~~js
const S = require('./syntax'), L = require('./semantics');
const words = require('./lexicon');
const rows = L.unpack(require('./speech-demo.json'));
const d = L.dictionary([...words, ...rows], {mods:['logic','math','speech'], strict:true});
const ast = S.parse('biye paka');
const single = L.translate(ast,d,{fragment:false});
const seq = S.sentences('biye paka. muwi.').map(S.parse);
const r = L.discourse(seq,d,{participants:[['A','B'],['B','A']]});
console.log(S.tree(ast), S.spell(ast,false,'oral'), single.compact);
console.log(L.render(r.logic,false), r.turns[1].replyTo, L.render(r.turns[1].undertaking,true));
~~~

`S.tokenize(source)`、`S.parse(source)`、`S.tree(ast)`、`S.spell(ast,nested=false,mode='written')`、`S.quoted(value)`、`S.spoken(value)`、`S.sentences(text)`、`S.records(text)`.
Independent exclamation short forms retain terminal punctuation in S.sentences, which is restored to the corresponding long form in S.tokenize. The start and end of the AST are relative to the current input's UTF-16 half-open interval [start,end), with the start counted from zero. For a group of single items, the range of sub-items is taken after folding. The error offset is counted from zero, and the reported error position is displayed as offset+1. Standard rewriting sorts by parameter one, head, and other parameters. Nested apply explicitly wraps na…ni. When comparing trees before and after modification, offsets and original whitespace are ignored.

Pass the full text to `L.discourse(text,d,options)`. For syntax alone, `S.passage(text)` returns lines without block markers and, for blocks, a layout of na, ni and zero-based sentence indices in order. Parse each line with S.parse and pass the layout to `L.discourse(asts,d,{layout})` or `S.spellPassage(asts,layout,mode)`. S.sentences only splits ordinary sentences. Discourse JSON keeps layout separate from ast. Blocks can nest up to 64 levels.

`L.signature(s)` returns a flat array. `L.codes` provides operator codes and available templates. `L.unpack(pack)` expands a word package. `L.dictionary(entries,{mods,strict})` generates a Map containing mods, strict, and available. Each record has an entry, sig, enabled, instances, template, and value. The value is a callable value, and the entry itself is used for data exchange. `L.translate(ast,dict,options)`、`L.discourse(asts,dict,options)`、`L.render(logic,compact=false)` are used as described above. `L.counting(ast,d)` only counts integer word heads. `L.elaborate(ast,d)` processes groups from the inside out, folding registered groups and assigning slots for comparisons and shared subjects and inserting existential quantifiers and target descriptions according to declared signatures. For web and CLI JSON, a separate semanticTree is listed when grouping changes, displaying the prefix representation of this tree. Filled-in words take the zero-width position at the end of the original parameters. The original text, spoken form, and syntactic tree remain unchanged. Running parameters do not change the original AST. The API's alternate only assigns roles. The module is explicitly enabled by d.

L.elaborate marks a unary proposition operator applied to a property with pointwise: true. Source positions and the syntax tree are preserved.

`S.parseDetails(source)` returns {ast,brackets}. ast is the same as `S.parse(source)`. brackets.prefix lists the starting positions of the ni brackets triggering sentence-initial brackets in order, and brackets.suffix lists the ending positions of the na brackets needing closing in reverse order from inside to outside. Positions are relative to the input segment, counted from zero using UTF-16. brackets.restored only fills in the grouping markers at both ends, preserving existing contractions, names, and citations. Filled na do not occupy original offsets. A bracket group starts from the first marker and ends at the triggering ni. For web, CLI, JSON, and word-by-word example data, the brackets array contains brackets arranged by sentence when there are omissions.

**Text Transformation** S.spell's mode takes written or oral. S.frameOf(value,role,oral=true) accepts text, name, loan. In written mode, names are expanded to famo, and standardized spellings/loanwords can use nua「…」. Oral mode uses a short form for two nuclei and a no form for other adapted lengths if the value can be recovered exactly. A value containing spaces uses verbatim quotation. If the boundary markers for direct quotes are insufficient, the written quote is retained.

### 8.2　Machine-Readable Structure

~~~text
AST ::= {kind:"word",text,start,end,[loan]}
      | {kind:"text",value,start,end}
      | {kind:"apply",head:AST,args:AST[],start,end}

Result ::= {type, logic, formula, compact, referents,
            [status,general,inferred,expanded,mods,warnings],
            [turns,diagnostics]}
Turn ::= {id,kind,[speaker,addressee,content,question,replyTo,answeredBy,
          commitment,undertaking,pending]}
~~~

`logic` is the parsed structure, `formula=L.render(logic,false)`, `compact=L.render(logic,true)`. The tree is determined by op, and child nodes are stored in the order of args. The following are field and construction conventions. Precise examples can be found in data/examples.jsonl and data/usage.jsonl. It can be re-rendered after JSON serialization.

| op | Structure |
| --- | --- |
| name, variable, participant, text, numeral | value, type marker sort provided by node. numeral.value is a string, and non-decimal has a radix |
| call | symbol, args, sort. Ordinary relation atoms can have instance=true. The head of the atom is r, and graph relations may have a tail v |
| notation, custom | notation has code, args. custom has mod, symbol, style, sort, args, and nouns can have word |
| all, some, one, iota, lambda, set | args=[variable,body], respectively ∀, ∃, ∃!, ι, λ and set abstraction. The iota of an ordinary value word carries lexicalTerm |
| eq, and, or, if, iff, not, content | Respectively =, ∧, ∨, →, ↔, ¬, ⟨ ⟩. The last two are unary, the rest binary |
| app, application | Application of higher-order variables, or raw application retained when type inference fails. The head is the argument being applied to |
| at, presuppose, mayOn | Parameters are sequentially [time, p], [background, p], and [basis, p] |
| act, reply | kind, sort=a, sorts, args=[speaker, hearer, ..., content, optional explicit target], can attach explicit, replyTo, or pending |
| manner, topic, focus, aside, history | manner name kind with main action, marked item, [aside, action], or history query with query/local. A history query that can be resolved can be replaced by name |
| dialogue, sequence | Ordered args. dialogue also has shared variable bindings. sequence does not assume logical conjunction between actions |
| intro, ref, weakEvery, scope and the forward flag | Intermediate nodes and continuation through the body, resolved according to §4.3 |

Abbreviations only fold local instances, graph relation output, and specified notations. `∃r P(r,ā)` displays P°(ā) when the atomic is marked as instance and r does not appear in other arguments. Conjunction of shared instances still retains r. `¬◇[B]¬P` can be displayed as □[B]P, where the abbreviations for general, epistemic, normative, and situational basis are sequentially empty, ᴱ, ᴰ, ᶜ. When omitting information, the logic tree takes precedence. Discourse commitment in turns, cannot read the entire meaning of a compact judgment response.

### 8.3　Maintaining Entry and Consistency

| Task | Edit Source |
| --- | --- |
| Lexical, Reference, Grouping, Writeback | syntax.js, maintain independence |
| Morphology, Type, Definition, Example, and Mnemonic | lexicon.js, frames.js, mnemonics.js, ordinary and special words use the same entry |
| Type, Minimal Inference, Instance, Quantification, Combination, Rendering | terms.js · kernel.js · semantics.js |
| terms.js supplies types and instance slots. kernel.js composes expressions. semantics.js installs standard definitions. Data specify evaluation dimensions, reference points and ranges. Bare propositions have no automatic present tense. | domains.js · tam.js |
| Wordpack, Template Compilation, Infix, Context, and Spelling | registry.js, infix.js, metalanguage.js |
| Logic, Mathematics, Temporal Modality, Speech Act, Dynamic Anaphora | operators.js, domains.js, tam.js, speech.js, anaphora.js, discourse.js |
| Examples and Tests | examples.js, each *.test.js, context-fixtures.json, spec/reading.json |
| Frontend | cli.js, index.html, style.css, app.js, editor.js |
| Current Material and Generation | spec/01…05 are the main text, spec/native.json is the engine operation explanation, spec/levels.json is the vocabulary stratification, grouping follows lexicon.js. build.js generates symbols.js (symbols and abbreviations for dictionary display), spec/topics.json, compiled book, classification vocabulary, data, examples, and single-file web pages |

The generation step is `node build.js`, and verification uses `node --test` and `node build.js --check`. Derived components are rebuilt from the same set of local sources. Do not append derived dictionaries to already loaded built-in dictionaries. If the input is only this file, entries, all operations, derivations, or new definitions can be restored according to the following appendix. Actual running and source code level modifications require a working package. Specifications do not include version evolution, candidate grammars yet to be implemented, or personal browser private word lists.

## Appendix A　Operator codes

Tab-separated fields give code, signature, default module and definition. logic+math means either module enables the code, with logic as its default registration. See Appendix B for words. Internal operators without a dedicated word can also be used in templates. Count 24.

~~~text
presuppose intersectMany generalBase epistemicBase normBase circumstanceBase closeTo highRate lowPositiveRate isTime timeBefore timeIn nearTime farTime otherOccasion priorStage negativeDuration elapsedAt dayBefore dayAfter previously someTime everyTime joint
~~~

### A.1　Native definitions. The right column describes their interpretation, with w denoting the current word.（53）

~~~text
all	N>Q	logic	∀x.(X(x) → Y(x))
and	p>p>p	logic	X ∧ Y · environment passes left to right
aside	p>a>a	speech	Aside(X,Y) · aside X, main act Y
at	e>p>p	logic	@[X](Y[time↦X])
atLeast	N>e>Q	logic	card({x | X(x) ∧ Z(x)}) ≥ Y
atMost	N>e>Q	logic	card({x | X(x) ∧ Z(x)}) ≤ Y
contentOf	e>p	speech	ContentOf(X) · symbolic projection
dayAfter	e>e	logic	DayAfter(X)
dayBefore	e>e	logic	DayBefore(X)
derivative	U>U	math	diffAt(X,Y) · U>U flattens to U,e→e
eq	e>e>p	logic+math	X = Y
everyTime	N>p>p	logic	∀t.((IsTime(t) ∧ X(t)) → @[t]Y)
exact	N>e>Q	logic	card({x | X(x) ∧ Z(x)}) = Y
expose	p>N	logic	λr.D_X(r) · requires a single instance interface
fewer	N>e>Q	logic	card({x | X(x) ∧ Z(x)}) < Y
focus	e>e	speech	Focus(X) · preserves reference
hereExclusive	e	speech	Exclusive(hereI,hereYou)
hereI	e	speech	Iᵢ
hereWe	e	speech	Inclusive(hereI,hereYou)
hereYou	e	speech	current addressee at root, Yᵢ when embedded
hereYouPlural	e	speech	YouPlural(hereYou)
if	p>p>p	logic	X → Y · antecedent labels close universally inside the conditional
iff	p>p>p	logic	X ↔ Y
joint	e	speech	Inclusive(get(actor),get(addressee))
mark	N>e>Q	logic	intro_Y(x,X(x)) ∧ Z(x) · Y needs a pronoun key
mayOn	e>p>p	logic	◇[X](Y)
members	e>N	math	Y ∈ X
modify	p>N>p	logic	D′(r)=D_X(r)∧Y(r) · can enter a quantifier’s nuclear scope §3.4
more	N>e>Q	logic	card({x | X(x) ∧ Z(x)}) > Y
most	N>Q	logic	card({x | X(x) ∧ Y(x)}) > card({x | X(x) ∧ ¬Y(x)})
none	N>Q	logic	¬∃x.(X(x) ∧ Y(x))
not	p>p	logic	¬X
ofAddressee	e>e	logic	Addressee(X)
ofPlace	e>e	logic	Place(X)
ofSpeaker	e>e	logic	Speaker(X)
ofTime	e>e	logic	Time(X)
one	N>Q	logic	∃!x.(X(x) ∧ Y(x))
or	p>p>p	logic	X ∨ Y
origin	e	logic	S or Time(uᵢ)
presuppose	p>p>p	logic	PRE[X](Y)
previous	e	logic	read the sole eligible antecedent or selected topic from the preceding sentence §4.2
report	e>p>p	logic	∃r.w(r,X,⟨Y⟩ᵣ) · listener Addressee(r), report frame §6.1
reportAct	e>a>p	speech	∃r.Perform(r,Yᵣ) · actor X, inner act frame §6.1
sameDay	e>e	logic	SameDay(X)
setOf	N>e	math	{x | X(x)}
sizeOf	N>e	math	card({x | X(x)})
some	N>Q	logic	∃x.(X(x) ∧ Y(x))
someTime	N>p>p	logic	∃t.((IsTime(t) ∧ X(t)) ∧ @[t]Y) · §4.3
tell	e>e>p>p	logic	∃r.w(r,X,Y,⟨Z⟩ᵣ) · speaker X, listener Y, report frame §6.1
the	N>e	logic	ιx.X(x)
topic	e>e	speech	Topic(X) · preserves reference
var	e	logic+math	keyed by word w, lexical frame first, then ref(w) or a mathematical name §4.2
weakAll	N>Q	logic	weakEvery(x,X(x),Y(x)) · §4.3
~~~

### A.2　Notation nodes. The display preserves the code and arguments.（146）

~~~text
abs	e>e	math	abs(X)
add	e>e>e	math	(X + Y)
approx	e>e>p	math	(X ≈ Y)
card	e>e	math	card(X)
cartesian	e>e>e	math	(X ×ₛ Y)
cease	p>p	logic	STOP(X)
ceil	e>e	math	ceil(X)
choose	e>e>e	math	choose(X, Y)
circumstanceBase	e	logic	Facts
closeTo	p>p	logic	NearRealization(X)
closedInterval	e>e>e	math	closed(X, Y)
complete	p>p	logic	FINISH(X)
complex	e	math	ℂ
conditionalProb	p>p>e	math	PrGiven(X, Y)
continue	p>p	logic	CONT(X)
cos	e>e	math	cos(X)
counter	p>p>p	logic	(X □→ Y)
dayUnit	e>e	math	days(X)
degreeUnit	e>e	math	degrees(X)
det	e>e	math	det(X)
diffAt	U>e>e	math	D_at(X, Y)
difference	e>e>e	math	(X ∖ Y)
distance	e>e>e	math	dist(X, Y)
div	e>e>e	math	(X / Y)
divides	e>e>p	math	(X ∣ Y)
dot	e>e>e	math	(X · Y)
elapsedAt	e>e>e>p	logic	Elapsed(X, Y, Z)
empty	e	math	∅
epistemicBase	e	logic	Knowledge
euler	e	math	ℯ
even	N	math	even(X)
evidenceFrom	e>p>p	logic	Evidence(X, Y)
exp	e>e	math	exp(X)
experiential	p>p	logic	EXPER(X)
factorial	e>e	math	fact(X)
falsehood	p	logic	⊥
farTime	R	logic	Far(X, Y)
finite	N	math	finite(X)
first	e>e	math	fst(X)
floor	e>e	math	floor(X)
frequency	e>e>e	math	freq(X, Y)
gcd	e>e>e	math	gcd(X, Y)
ge	e>e>p	math	(X ≥ Y)
generalBase	e	logic	Generic
goalBase	p>e	logic	Goal(X)
gt	e>e>p	math	(X > Y)
habitual	p>p	logic	HAB(X)
highRate	N	logic	HighRate(X)
hourUnit	e>e	math	hours(X)
imag	e	math	ⅈ
imperfective	p>p	logic	IPFV(X)
index	e>e>e	math	index(X, Y)
inferred	p>p	logic	INFER(X)
infinity	e	math	∞
integers	e	math	ℤ
integral	e>e>U>e	math	∫(X, Y, Z)
intersection	e>e>e	math	(X ∩ Y)
interval	e>e>e	logic	Interval(X, Y)
isTime	N	logic	IsTime(X)
ite	p>e>e>e	math	if(X, Y, Z)
iterative	p>p	logic	ITER(X)
kilogramUnit	e>e	math	kilograms(X)
knowledgeOf	e>e	logic	KnowledgeOf(X)
lcm	e>e>e	math	lcm(X, Y)
le	e>e>p	math	(X ≤ Y)
limit	U>e>e	math	lim(X, Y)
ln	e>e	math	ln(X)
log	e>e>e	math	log(X, Y)
lowPositiveRate	N	logic	LowPositiveRate(X)
lt	e>e>p	math	(X < Y)
matrixMul	e>e>e	math	(X ×ₘ Y)
max	e>e>e	math	max(X, Y)
mean	e>e	math	mean(X)
median	e>e	math	median(X)
member	e>e>p	math	(X ∈ Y)
meterUnit	e>e	math	meters(X)
min	e>e>e	math	min(X, Y)
minuteUnit	e>e	math	minutes(X)
mod	e>e>e	math	(X mod Y)
monthUnit	e>e	math	months(X)
mul	e>e>e	math	(X × Y)
nand	p>p>p	logic	(X ↑ Y)
naturals	e	math	ℕ
nearTime	R	logic	Near(X, Y)
neg	e>e	math	−(X)
negativeDuration	e>e	logic	NegDuration(X)
neq	e>e>p	math	(X ≠ Y)
nor	p>p>p	logic	(X ↓ Y)
norm	e>e	math	norm(X)
normBase	e	logic	Norms
occasionRate	p>e	logic	OccRate(X)
odd	N	math	odd(X)
onset	p>p	logic	BEGIN(X)
openInterval	e>e>e	math	open(X, Y)
ordinal	e>e	math	ord(X)
otherOccasion	R	logic	OtherOccasion(X, Y)
pair	e>e>e	math	pair(X, Y)
parallel	e>e>p	math	(X ∥ Y)
percent	e>e	math	pct(X)
perfect	p>p	logic	PERF(X)
perfective	p>p	logic	PFV(X)
perpendicular	e>e>p	math	(X ⊥ Y)
pi	e	math	π
pow	e>e>e	math	(X ^ Y)
powerSet	e>e	math	𝒫(X)
prime	N	math	prime(X)
priorStage	e>e	logic	Prior(X)
probability	p>e	math	Pr(X)
probable	p>p	logic	PROBABLE(X)
product	e>e>U>e	math	Π(X, Y, Z)
progressive	p>p	logic	PROG(X)
proper	e>e>p	math	(X ⊊ Y)
prospective	p>p	logic	PROSP(X)
radianUnit	e>e	math	radians(X)
range	e>e>e	math	range(X, Y)
ratio	e>e>e	math	(X : Y)
rationals	e	math	ℚ
reals	e	math	ℝ
recip	e>e	math	recip(X)
recommend	p>p	logic	OUGHT(X)
reported	p>p	logic	REPORT(X)
resultative	p>p	logic	RES(X)
resume	p>p	logic	RESUME(X)
root	e>e>e	math	root(X, Y)
sd	e>e	math	sd(X)
second	e>e	math	snd(X)
secondUnit	e>e	math	seconds(X)
shift	e>e>e	logic	Shift(X, Y)
sin	e>e	math	sin(X)
singleton	e>e	math	singleton(X)
spanOf	e>e	logic	τ(X)
sqrt	e>e	math	√(X)
sub	e>e>e	math	(X − Y)
subset	e>e>p	math	(X ⊆ Y)
sum	e>e>U>e	math	Σ(X, Y, Z)
tan	e>e	math	tan(X)
timeBefore	R	logic	Before(X, Y)
timeIn	R	logic	In(X, Y)
transpose	e>e	math	transpose(X)
truth	p	logic	⊤
union	e>e>e	math	(X ∪ Y)
variance	e>e	math	var(X)
weekUnit	e>e	math	weeks(X)
witnessed	p>p	logic	WITNESS(X)
xor	p>p>p	logic	(X ⊕ Y)
yearUnit	e>e	math	years(X)
~~~

### A.3　Expansions. The right column gives a reusable template.（136）

~~~text
abstract	e>e>U	math	with($1,$3,$2)
accept	a	speech	reply(accept)
acknowledge	a	speech	reply(acknowledge)
address	e>a>a	speech	with(addressee,$1,$2)
admiration	a	speech	act(admiration)
affirm	a	speech	reply(affirm)
again	p>p	logic	presuppose(someTime(lambda(t,and(timeBefore(t,refTime),otherOccasion(t,refTime))),$1),at(refTime,$1))
ago	e>p>p	logic	at(shiftBack(refTime,$1),$2)
almost	p>p	logic	and(closeTo($1),not($1))
already	p>p	logic	presuppose(previously(not($1)),at(refTime,$1))
alwaysFuture	p>p	logic	everyTime(lambda(t,timeBefore(refTime,t)),$1)
alwaysPast	p>p	logic	everyTime(lambda(t,timeBefore(t,refTime)),$1)
amusement	a	speech	act(amusement)
answer	e>a	speech	reply(answer,$1)
answerPair	e>e>a	speech	reply(answer,$1,$2)
apologize	a	speech	act(apologize)
apply	U>e>e	math	$1($2)
askChoice	p>p>a	speech	act(ask,$1,$2)
askPair	R>a	speech	act(ask,$1)
askWhether	p>a	speech	act(ask,$1)
askWhich	N>a	speech	act(ask,$1)
bind	e>p>N	logic+math	with($1,$3,$2)
certain	p>p	logic	mustOn(epistemicBase,$1)
circumstantial	p>p	logic	mayOn(circumstanceBase,$1)
command	N>a	speech	act(command,$1(get(addressee)))
complement	N>N	logic	not($1($2))
compose	U>U>U	math	$1($2($3))
concat	e>e>e	math	spell(base10,$1,$2)
congratulate	a	speech	act(congratulate)
d0	e	math	spell(base10,"0")
d1	e	math	spell(base10,"1")
d2	e	math	spell(base10,"2")
d3	e	math	spell(base10,"3")
d4	e	math	spell(base10,"4")
d5	e	math	spell(base10,"5")
d6	e	math	spell(base10,"6")
d7	e	math	spell(base10,"7")
d8	e	math	spell(base10,"8")
d9	e	math	spell(base10,"9")
decimal	e>e>e	math	spell(base10,$1,".",$2)
decline	a	speech	reply(decline)
deny	a	speech	reply(deny)
diffProp	N>N>N	logic	and($1($3),not($2($3)))
disgust	a	speech	act(disgust)
doubt	a	speech	act(doubt)
during	e>p>p	logic	someTime(lambda(t,timeIn(t,$1)),$2)
elapsed	p>e>p	logic	modify($1,lambda(r,elapsedAt(r,refTime,$2)))
epistemic	p>p	logic	mayOn(epistemicBase,$1)
expressSurprise	p>a	speech	act(surprise,$1)
farewell	a	speech	act(farewell)
firstChoice	a	speech	reply(firstChoice)
flip	R>R	logic	$1($3,$2)
forbid	p>p	logic	oblige(not($1))
formal	a>a	speech	manner(formal,$1)
future	p>p	logic	scope(someTime(lambda(t,timeBefore(refTime,t)),$1))
greet	a	speech	act(greet)
hence	e>p>p	logic	scope(at(shift(refTime,$1),$2))
hesitation	a	speech	act(hesitation)
hundred	e	math	spell(base10,"100")
inInterval	p>e>p	logic	modify($1,lambda(r,timeIn(spanOf(r),$2)))
intersect	N>N>N	logic	and($1($3),$2($3))
intersectMany	N>N>N	logic	intersect($1,$2,$3)
joking	a>a	speech	manner(joking,$1)
listener	e	logic	get(listener)
million	e	math	spell(base10,"1000000")
mustOn	e>p>p	logic	not(mayOn($1,not($2)))
necessary	p>p	logic	mustOn(generalBase,$1)
noLonger	p>p	logic	presuppose(previously($1),at(refTime,not($1)))
notYet	p>p	logic	presuppose(previously(not($1)),at(refTime,not($1)))
now	p>p	logic	at(origin,$1)
oblige	p>p	logic	mustOn(normBase,$1)
often	p>p	logic	highRate(occasionRate($1))
onDayAfter	p>p	logic	scope(during(dayAfter(speechTime),$1))
onDayBefore	p>p	logic	during(dayBefore(speechTime),$1)
onSameDay	p>p	logic	during(sameDay(speechTime),$1)
optional	p>p	logic	and(permit($1),permit(not($1)))
outerSpeech	e>e	logic	outer(speechEvent,$1)
pain	a	speech	act(pain)
past	p>p	logic	someTime(lambda(t,timeBefore(t,refTime)),$1)
permit	p>p	logic	mayOn(normBase,$1)
polite	a>a	speech	manner(polite,$1)
possible	p>p	logic	mayOn(generalBase,$1)
previousAssertion	e	speech	history(assertion)
previousQuestion	e	speech	history(question)
previousRequest	e	speech	history(request)
previousTurn	e	speech	history(last)
previously	p>p	logic	at(priorStage(refTime),$1)
promise	N>a	speech	act(promise,$1(get(actor)))
propose	N>a	speech	act(propose,$1(joint))
rarely	p>p	logic	lowPositiveRate(occasionRate($1))
realization	a	speech	act(realization)
reassure	a	speech	act(reassure)
recent	p>p	logic	someTime(lambda(t,and(timeBefore(t,refTime),nearTime(t,refTime))),$1)
refTime	e	logic	get(time)
relAnd	R>R>R	logic	and($1($3,$4),$2($3,$4))
relOr	R>R>R	logic	or($1($3,$4),$2($3,$4))
relThen	R>R>R	logic	exists(z,and($1($3,z),$2(z,$4)))
relate	p>R>e>p	logic	modify($1,lambda(r,$2(r,$3)))
relief	a	speech	act(relief)
remoteFuture	p>p	logic	scope(someTime(lambda(t,and(timeBefore(refTime,t),farTime(t,refTime))),$1))
remotePast	p>p	logic	someTime(lambda(t,and(timeBefore(t,refTime),farTime(t,refTime))),$1)
repeatRequest	a	speech	reply(repeatRequest)
request	N>a	speech	act(request,$1(get(addressee)))
respectful	a>a	speech	manner(respectful,$1)
respondTo	e>a>a	speech	with(target,$1,$2)
restrictRel	N>R>Q>N	logic	and($1($4),$3($2($4)))
secondChoice	a	speech	reply(secondChoice)
self	R>N	logic	$1($2,$2)
share	e>R>e>p	logic	$2($1,$3)
shiftBack	e>e>e	logic	shift($1,negativeDuration($2))
since	p>p>p	logic	exists(t,and(and(isTime(t),not(timeBefore(refTime,t))),and(at(t,$2),everyTime(lambda(u,and(timeBefore(t,u),not(timeBefore(refTime,u)))),$1))))
soon	p>p	logic	scope(someTime(lambda(t,and(timeBefore(refTime,t),nearTime(t,refTime))),$1))
speaker	e	logic	get(speaker)
speechEvent	e	logic	get(speechEvent)
speechPlace	e	logic	ofPlace(get(speechEvent))
speechTime	e	logic	ofTime(get(speechEvent))
state	p>a	speech	act(assert,$1)
still	p>p	logic	presuppose(previously($1),at(refTime,$1))
surprise	a	speech	act(surprise)
ten	e	math	spell(base10,"10")
thank	a	speech	act(thank)
thousand	e	math	spell(base10,"1000")
throughout	e>p>p	logic	everyTime(lambda(t,timeIn(t,$1)),$2)
today	p>p	logic	during(sameDay(origin),$1)
tomorrow	p>p	logic	scope(during(dayAfter(origin),$1))
turnNumber	e>e	speech	history($1)
unavoidable	p>p	logic	mustOn(circumstanceBase,$1)
unionProp	N>N>N	logic	or($1($3),$2($3))
universe	N	logic	eq($1,$1)
unknown	a	speech	reply(unknown)
unless	p>p>p	logic	if(not($2),$1)
until	p>p>p	logic	exists(t,and(and(isTime(t),not(timeBefore(t,refTime))),and(at(t,$2),everyTime(lambda(u,and(not(timeBefore(u,refTime)),timeBefore(u,t))),$1))))
urgent	a>a	speech	manner(urgent,$1)
welcomeReply	a	speech	act(welcomeReply)
wish	p>a	speech	act(wish,$1)
yesterday	p>p	logic	during(dayBefore(origin),$1)
~~~

## Appendix B　All built-in words

Entries are grouped by topic, with related forms together. Fields are word, type, op, group, gloss, mod, expand, target, fold (JSON), chain, nuclear and mnemonic, separated by tabs. A dash marks a missing mnemonic. Hints record similarities of sound and meaning, form patterns or associations without asserting historical origins. Interpret words with op - and no expansion by §3.4. Others expand via Appendix A or their definitions here. Slashes in glosses follow argument order.

Learning levels do not affect interpretation. The core comprises all ordinary entries except the following two groups.

Extended vocabulary

~~~text
gefa hefa fetunmupi mapunwe dowensemanwe pihe falo hide hawa heto defa paye safa hoye pafa lesenye
simanlema simanmiya mudanlema mudanmiya mudanladi gufunlema gufunmiya habi kemi lewi mewa halo faha
koto bole moko gohi lose hoka hobi kebu lehe babo dowi libe luwonmoho tumunmiponluwo wonhiha
tuwinmewa tilangiwi tilangiwinloyo lawanbime tusindehi giwinteye fulansuwi tumungide fawo husa kufa
hafi huma soya bahunlusinwa kumansami lolanfato fudenfuhu fudenlola hiwo lefe hiye meda busi fowe
mimu lumo kuko lahi tifo silinloyo tumunhiwo wondesa huwanhuya dewonmihi folu keho heya katanpihu
katanbuku muwenpihu katandudo katanmemo katantila katantope fumanmiwo fidunheya kilunmihi katanlihu
katanfati katanhumu katankihi katanfafu katanteye katanfusa katanpima fihanya bifonheya bifonmemo
muwensoma heyanfiha kobunmoye kobuntowa kobunfahi foya pafu pifa huwe pawo lafa faba mafa kafa hesi
hema tihu bili baha mopu meho dade gihe mitu hati tusi tuyo fime somu sope lofa hefo popa feyu sale
seme suse melo kase layo biwo fefe bama safe meyunbama dowenbama hebinbama lehanbama lebanbama
hamonbama mabinbama kasundesa lesondesa kasunmegu lesontabi golunhasa tulenmawi kobunmuhi moganmafa
gimangoha fasanlafi topentila labonhehi labonmeka giwinsulu giwinguyo fudenfalo kamanfudo famanwa
fasi fapo ludanfolo hawi pasa liki hake mile dema sepa puhi fesi sosa musu loyu piwa mete gilo duse
tewinbopo tewinpati tewinmeka kapansegi lasonsegi suwinloyo feganfudo pikonfudo seginfudo fasa kaku
buyandisi lafo lufo hota mape dosa lalu polinmubu kakinmubu lale dafo suwa hipu tume kiba komu bugi
fulo faya fowo lomunseda fulonmesi guyondudo tilanseda meyunseda potonseda sedanlama fumu suki hufi
lahe gela lehu tudu fusi hole mame mofa toki seso dali tohe fuwi moha muhu miwo sasu liha fati
fatinleso pedonfati duwangohu lakingohu duwansehe hufa pume dewa sita mibi dobo diyo sowe fuso habu
degu duta sabu moye dase soga miyu mihe towa samonfifa sahanmuwe peyonmesa peyonye peyonfufi sitanye
tuhanyo kobuntuha toyanmoho toyanye hulundewa lesondewa kakinbola kihinbola lidanbola lagansuso
susonfiwe mafe seke disi mepe feki hawo lusa suhi hasandeya hatinpasi luyansiha pamenmafe sogonmafe
gelonmafe molanmafe molandeya lusanhusa domunlusa sulenduli mayenbama tukendoye fulansodu
fulansodunwa guha femanhife kosa lolo keyo dike giya teli mofi poyu falinye falinpihu falinsudi
lelinluwa fetunbala mamonye sasunye bimunhifenye pilonyo fetunyo bukunwa sodunye fulanye halankihi
halanposa sodunwa satanyo mupanwa haminpihu fipa koso fofu bopi femo fume pete goye lamu ludi liye
sefu fofunlusu figonpihu fumenlema fumenmiya fumenbuwo sudinye falinhifenye poyunwa poyunye
lusunfewe satansite kosonye kadi lilu saya soti gute tefe lota migo kola tula dubi dotu boho hame
dilo teso mupa somanmowi bukantula lagangesu sesingafi kusunwe lomunya lokanya lalanposa lalantope
kube fowi bipu fihi gulu goli liso lawe hafo sote muwe sisa kome tewe sibi sudu faga fodo labanwe
labantope posantuha tuhanya tuhanfati posanwe lusanloyo tisenya kubenfalo tisenmaye tisenlaba
dikinya kotinya bitanya satunya meyunya tilanmatanya molanbama molanbamanloyo dowenhala sisi muka
lomi kisu leya sugo kigi sohu lipo haho tako fewo fiho gewe gepi hasi tedi guho foku paginbahu
fulonbahu mesinbahu lolanbime saminloti dehinmepe hatunmepe lolengamo gamonfato lagankusu kakinlopa
kakintepa talunlopa matanya kusunya bifo heko hemo fila bifonsamo bifonpihu bifongafi hekonloho
hekonya hekonmemo hekonfafu hekonseye hekonleso filanyo filanteye filankihi filanfolo filanhafo
filanfahi filanfuhu filantuku pimanfafu hekonguhe hekondudo hekonsoma fatinmemo wenmoga moganwe
wenkupi kupinhemo fumanhemo biganfumanhemo hemonhuhi hemongula hemonmeki hemonmedo wenpohe wenhife
degunwe laganwe wenfati huba feyanhuba hubanwa hubanmowi hubankihi hubanfudo hubanwe hubanya
hubanloho hubanfolo hubanlaba hubanhehi hubanfahi hubanhawa hubanheto hubanbopo hubanpati hubankimi
hubandiye polinwe hikinwe tuhanwa fafunya polinya miminya humunya matanwe tisenliso hubanpowa
hubanye powanheko lokanheko guhenheko hubanfasa hubanpohe hubanmumu hubanloke bifonhide hubanduhe
duhenfudo hubandegu hubanpihu hubanmeki hidenmeki hubanpofu hubandati mekinpiki mekinladu hubanbalu
hubansige hubansape mekinkadi tuhanduwa topenmuwe hubansema hubanfufi hubanposa tuhanfafa mekinpofa
hubanhuhi hubanlusi hubansuso sigenkewi lusinwa lusinloyo bowonmeki hubanbowo mabanbahu pofangafi
pofanye mabankila paganmowi pawanmowi kalanya paganpawa mekanmowi mekanwa pihundoye pagandoye
kakindoye gidenlowe doyenpihu doyensape mamonwa mamonyo mamonfufi lelinmamo luhinsofo lomunmeki
gulankala kalangula mamonguyo luhinguyo pagansatanwa lolanyo mamonkala mohankala kalanfolo kalansefu
femansefu mamonhada hadanwa kado degi duba kipo boga piba titu fobi kosanpehi gahi topo pewe dipe
feta mebu dele
~~~

Term interfaces

~~~text
mule loto
~~~

### B.1　Personal pronouns（5）

~~~text
wi	e	hereI	Personal pronouns	I, speaker of the root turn							Mandarin wǒ 我
yu	e	hereYou	Personal pronouns	you, addressee of the root turn even inside a report							English you
hiyu	e	hereWe	Personal pronouns	we, including the addressee							i + yu · our side including you
hiwi	e	hereExclusive	Personal pronouns	we, excluding the addressee							i + wi · our side excluding you
huyu	e	hereYouPlural	Personal pronouns	you, plural group centered on the addressee							u + yu · your side, centered on the addressee
~~~

### B.2　Variables, binding and anaphora（9）

~~~text
hupu	e	previous	Variables, binding and anaphora	it or they (the selected topic or sole eligible participant in the preceding sentence, never a binding label)							Memory cue · hu picks up the last sentence, ho labels can last longer
hoti	e	var	Variables, binding and anaphora	bound or anaphoric pronoun A							Pronoun A. ho + initial of tame (1) + i for odd
hofu	e	var	Variables, binding and anaphora	bound or anaphoric pronoun B							Pronoun B. ho + initial of fagi (2) + u for even
hoki	e	var	Variables, binding and anaphora	bound or anaphoric pronoun C							Pronoun C. ho + initial of kayo (3) + i for odd
hosu	e	var	Variables, binding and anaphora	bound or anaphoric pronoun D							Pronoun D. ho + initial of sahu (4) + u for even
homi	e	var	Variables, binding and anaphora	bound or anaphoric pronoun E							Pronoun E. ho + initial of musa (5) + i for odd
hobu	e	var	Variables, binding and anaphora	bound or anaphoric pronoun F							Pronoun F. ho + initial of buwe (6) + u for even
tete	e>p>N	bind	Variables, binding and anaphora	bind the first pronoun in the following proposition to form a property							Property abstraction. Pronoun then proposition. Compare sefi
liyu	N>e>Q	mark	Variables, binding and anaphora	introduce an entity satisfying the property and label it with the second argument							Introduce an entity, property before pronoun. Compare tete
~~~

### B.3　Quantification and definiteness（19）

~~~text
tehu	N>Q	all	Quantification and definiteness	every A satisfies B							—
gefa	N>Q	-	Quantification and definiteness	generic. The second property is typical of the first class. Exceptions are allowed and no fixed proportion is required.							English generic
fuyu	N>Q	most	Quantification and definiteness	strictly more than half the A satisfy B, for a finite domain							—
tomi	N>Q	some	Quantification and definiteness	at least one A satisfies B							—
sole	N>Q	none	Quantification and definiteness	no A satisfies B							—
fako	N>Q	one	Quantification and definiteness	exactly one A satisfies B							—
mufo	N>Q	weakAll	Quantification and definiteness	for every entity meeting the restriction, some assignment of witnesses satisfies the main predicate							—
gaya	N>e	the	Quantification and definiteness	the unique A (presupposes uniqueness)							—
mahe	N	universe	Quantification and definiteness	every entity, without a restriction							—
silo	Q	-	Quantification and definiteness	some entity, of unspecified kind	logic	some(universe,$1)					—
leye	N>e>Q	exact	Quantification and definiteness	exactly n of the A satisfy B							Exactly e–e
fida	N>e>Q	atLeast	Quantification and definiteness	at least n of the A satisfy B							Lower bound i, inclusive a
sowa	N>e>Q	atMost	Quantification and definiteness	at most n of the A satisfy B							Upper bound o, inclusive a
gile	N>e>Q	more	Quantification and definiteness	more than n of the A satisfy B							Lower bound i, exclusive e
foke	N>e>Q	fewer	Quantification and definiteness	fewer than n of the A satisfy B							Upper bound o, exclusive e
mayu	N>Q	-	Quantification and definiteness	many, relative to a contextual standard	logic	@biga(sizeOf(lambda(x,and($1(x),$2(x)))))				true	—
lisi	N>Q	-	Quantification and definiteness	a few, a small nonzero number	logic	and(some($1,$2),@tila(sizeOf(lambda(x,and($1(x),$2(x))))))				true	—
dumo	N>e>R>N>e>p	-	Quantification and definiteness	count distinct participants on each side of a relation separately	logic	and(exact($1,$2,lambda(x,some($4,lambda(y,$3(x,y))))),exact($4,$5,lambda(y,some($1,lambda(x,$3(x,y))))))					—
sosu	N>e>R>N>e>p	-	Quantification and definiteness	count both sides of a relation within the same instance	logic	exists(r,and(exact($1,$2,lambda(x,some($4,lambda(y,expose($3(x,y),r))))),exact($4,$5,lambda(y,some($1,lambda(x,expose($3(x,y),r)))))))					—
~~~

### B.4　Truth and identity（13）

~~~text
losa	e>e>p	eq	Truth and identity	identical to, equal to					adjacent		—
goko	p>p	not	Truth and identity	it is not the case that							—
sala	p>p>p	and	Truth and identity	all listed propositions hold				true			AND a–a, paired with faye
boma	p>p>p	or	Truth and identity	at least one listed proposition holds				true			OR o–a, paired with dose
tufa	p>p>p	if	Truth and identity	if the first then the second							Conditionals u–a
mipe	p>p>p	iff	Truth and identity	if and only if							Equivalence i–e, paired with liwa
komi	p	truth	Truth and identity	always true							—
sewa	p	falsehood	Truth and identity	always false							—
liwa	p>p>p	xor	Truth and identity	exclusive or, exactly one							XOR i–a, paired with mipe
faye	p>p>p	nand	Truth and identity	not both							NAND a–e, paired with sala
dose	p>p>p	nor	Truth and identity	neither … nor							NOR o–e, paired with boma
sude	p>p>p	unless	Truth and identity	A unless B							Conditionals u–e
muli	p>p>p	counter	Truth and identity	counterfactual conditional							Conditionals u–i
~~~

### B.5　Operations on properties and relations（17）

~~~text
fupe	N>N>N	intersect	Operations on properties and relations	satisfy both properties							—
beke	N>N>N	intersect	Operations on properties and relations	Two or more properties of the same entity. A beke B C requires all three. With two properties it means the same as fupe.				{"min":2}			be for properties, k or g for all
befu	N>N>N	unionProp	Operations on properties and relations	at least one of the listed properties holds of the same entity				{"min":2}			be for properties, f for at least one
bigu	R>R>R	relAnd	Operations on properties and relations	the same ordered pair satisfies all listed relations				{"min":2}			bi for relations, k or g for all
bife	R>R>R	relOr	Operations on properties and relations	the same ordered pair satisfies at least one listed relation				{"min":2}			bi for relations, f for at least one
bupu	e>R>e>p	share	Operations on properties and relations	share one subject across relation–object pairs, or use (R bupu) as the head with at least two objects of R							—
tife	R>R	flip	Operations on properties and relations	reverse the two arguments of a binary relation							—
sise	N>N	complement	Operations on properties and relations	complement of a property							—
fike	N>R>Q>N	restrictRel	Operations on properties and relations	restrict A to those bearing the given relation to quantified objects							—
fipe	R>N>R>N	-	Operations on properties and relations	for every y satisfying B and R(x,y), the same x also satisfies S(x,y)	logic	all(intersect($2,$1($4)),$3($4))					—
kapi	N>N>N	-	Operations on properties and relations	Class-relative property (class / quality / object). The object belongs to the class and meets its standard for the quality.	logic	and($1($3),@kado($1,$2,$3))					ka as in kado, with membership
depo	N>R>N	-	Operations on properties and relations	Top of a class (class / strict precedence relation / object). A member with no other member ahead of it. Ties are allowed.	logic	restrictRel($1,flip($2),none($1),$3)					de as in desa and degi, top rank
taso	N>N>N	unionProp	Operations on properties and relations	satisfy either property or both							—
bewi	N>N>N	diffProp	Operations on properties and relations	have the first property but lack the second							—
kahu	R>R>R	relAnd	Operations on properties and relations	same pair satisfies both relations							—
mudu	R>R>R	relThen	Operations on properties and relations	relational composition via an intermediate object, first relation then second							—
lule	R>N	self	Operations on properties and relations	stand in the relation to oneself							—
~~~

### B.6　Instance operations（3）

~~~text
fohi	p>N>p	modify	Instance operations	require an additional property of the same instance							—
meba	p>R>e>p	relate	Instance operations	apply a relation to the same instance and another entity							—
gami	p>N	expose	Instance operations	form a property of the instances of a predication							—
~~~

### B.7　Propositional reports（6）

~~~text
sewi	e>p>p	report	Propositional reports	report (speaker / proposition)							—
somo	e>e>p>p	tell	Propositional reports	tell (speaker / addressee / proposition)							—
mema	e>p>p	report	Propositional reports	ask whether (speaker / proposition)							—
tawo	e>p>p	report	Propositional reports	request that something be the case (speaker / proposition)							—
godu	e>p>p	report	Propositional reports	promise (speaker / proposition)							Reported commitment shares god with direct goda
sugu	e>e>p>p	tell	Propositional reports	order (speaker / addressee / proposition)							—
~~~

### B.8　Reference in reported speech（13）

~~~text
fami	e	speaker	Reference in reported speech	speaker of the reported utterance							fa current report, mi speaker as in wi
fahu	e	listener	Reference in reported speech	addressee of the reported utterance							fa current report, hu listener as in yu
fata	e	speechTime	Reference in reported speech	time of the reported utterance							fa current report, ta time as in T
fawa	e	speechPlace	Reference in reported speech	place of the reported utterance							fa current report, wa place
keki	e	speechEvent	Reference in reported speech	reported speech event							—
beho	e>e	outerSpeech	Reference in reported speech	evaluate one report frame outward							—
kali	p>p	onDayBefore	Reference in reported speech	sometime on the day before the reported utterance							Medial l for previous day in a report. Pair with malo
lihi	p>p	onSameDay	Reference in reported speech	sometime on the day of the reported utterance							Medial h for same day in a report. Pair with luhe
feso	p>p	onDayAfter	Reference in reported speech	sometime on the day after the reported utterance							Medial s for next day in a report. Pair with sasi
hemi	e>e	ofSpeaker	Reference in reported speech	speaker of a specified speech event							he specified utterance, mi speaker as in wi
hehu	e>e	ofAddressee	Reference in reported speech	addressee of a specified speech event							he specified utterance, hu listener as in yu
heta	e>e	ofTime	Reference in reported speech	time of a specified speech event							he specified utterance, ta time as in T
hewa	e>e	ofPlace	Reference in reported speech	place of a specified speech event							he specified utterance, wa place
~~~

### B.9　Time objects and instances（18）

~~~text
telo	e>e	spanOf	Time objects and instances	temporal extent of a relation instance							—
kawo	e>e>e	interval	Time objects and instances	interval including its start and excluding its end							—
meha	e>e	sameDay	Time objects and instances	on the same calendar day							—
doga	e>e>e	shiftBack	Time objects and instances	move a time back by a duration							—
miyo	e>e>e	shift	Time objects and instances	move a time forward by a duration							—
kuga	p>e>p	inInterval	Time objects and instances	the whole instance lies within this interval							—
bule	p>e>p	elapsed	Time objects and instances	this instance has lasted the specified duration by the reference time							—
fiwa	e	-	Time objects and instances	a time yesterday, an instant fixed by context							—
lifa	e	-	Time objects and instances	a time tomorrow, an instant fixed by context							—
mowa	R	-	Time objects and instances	earlier than (time A / time B). Compare ordering of instances.							—
pabi	N	-	Time objects and instances	yesterday, the instance occurs or holds on that day							—
milu	N	-	Time objects and instances	today, the instance occurs or holds on that day							—
luye	N	-	Time objects and instances	tomorrow, the instance occurs or holds on that day							—
sawa	N	-	Time objects and instances	two days ago, the instance occurs or holds on that day							—
gale	N	-	Time objects and instances	the day after tomorrow, the instance occurs or holds on that day							—
masa	N	-	Time objects and instances	instant, a point without duration							Indonesian masa · here a point in time
sahe	N	-	Time objects and instances	time interval, distinguished by endpoints and whether they are included							—
diha	N	-	Time objects and instances	reference time, which need not be the utterance time							—
~~~

### B.10　Tense and temporal order（21）

~~~text
febi	p>p	past	Tense and temporal order	sometime before the reference time							f for the past as in fabe, paired with gegu
gegu	p>p	future	Tense and temporal order	sometime after the reference time							—
moti	p>p	now	Tense and temporal order	evaluate at the narrator’s utterance time							—
pele	e>p>p	at	Tense and temporal order	evaluate the proposition at a specified time							—
mufe	e	origin	Tense and temporal order	narrator’s speech time S							—
saka	e	refTime	Tense and temporal order	current reference time T							—
pufi	p>p	alwaysPast	Tense and temporal order	at every past time							Keep pu, with f as in febi, a past time
luso	p>p	alwaysFuture	Tense and temporal order	at every future time							—
mugo	p>p	recent	Tense and temporal order	in the recent past							—
padu	p>p	soon	Tense and temporal order	in the near future							—
tisa	p>p	remotePast	Tense and temporal order	in the distant past							—
kiye	p>p	remoteFuture	Tense and temporal order	in the distant future							—
malo	p>p	yesterday	Tense and temporal order	sometime yesterday							Medial l for previous day relative to now. Pair with kali
luhe	p>p	today	Tense and temporal order	sometime today							Medial h for same day relative to now. Pair with lihi
sasi	p>p	tomorrow	Tense and temporal order	sometime tomorrow							Medial s for next day relative to now. Pair with feso
fabe	e>p>p	ago	Tense and temporal order	a given duration before the reference time							f for the past as in febi, paired with tala
tala	e>p>p	hence	Tense and temporal order	a given duration after the reference time							—
tuya	e>p>p	during	Tense and temporal order	sometime in the interval							—
mepo	e>p>p	throughout	Tense and temporal order	throughout the interval							—
sibo	p>p>p	until	Tense and temporal order	the first holds until the second becomes true							—
laho	p>p>p	since	Tense and temporal order	the first has held since the second held							—
~~~

### B.11　Aspect and phases（23）

~~~text
sohe	p>p	perfective	Aspect and phases	perfective, viewed as a whole							—
diwe	p>p	imperfective	Aspect and phases	imperfective, viewed from within							—
dofu	p>p	progressive	Aspect and phases	progressive, in progress							—
fawi	p>p	perfect	Aspect and phases	perfect, a prior situation relevant at the reference time							—
gubo	p>p	experiential	Aspect and phases	experiential, has occurred before							—
lape	p>p	resultative	Aspect and phases	resultative, the resulting state persists							—
lopo	p>p	habitual	Aspect and phases	habitual							—
lesa	p>p	iterative	Aspect and phases	iterative, repeated occurrences							—
lise	p>p	prospective	Aspect and phases	prospective, about to							—
soki	p>p	onset	Aspect and phases	begin							—
mome	p>p	continue	Aspect and phases	continue							—
gaka	p>p	cease	Aspect and phases	stop, without necessarily reaching the endpoint							—
fomu	p>p	complete	Aspect and phases	finish							—
guwi	p>p	resume	Aspect and phases	resume after an interruption							—
seko	p>p	still	Aspect and phases	still, true before and now							—
gewo	p>p	notYet	Aspect and phases	not yet, false before and now							—
mage	p>p	already	Aspect and phases	already, false before and true now							—
mese	p>p	noLonger	Aspect and phases	no longer, true before and false now							—
maya	p>p	again	Aspect and phases	again, on a distinct later occasion							—
fimi	p>p	almost	Aspect and phases	almost, close to realization but false							—
deme	p>p	often	Aspect and phases	often							—
soto	p>p	rarely	Aspect and phases	rarely, with a low nonzero rate							—
liho	p>e	occasionRate	Aspect and phases	proportion of relevant occasions on which a proposition holds							—
~~~

### B.12　Modality and evidence（20）

~~~text
migi	p>p	possible	Modality and evidence	possible							General, final i for possibility. Pair with lohu
lohu	p>p	necessary	Modality and evidence	necessary							General, final u for necessity. Pair with migi
bali	e>p>p	mayOn	Modality and evidence	possible on the given basis							Explicit basis, final i for possibility. Pair with paku
paku	e>p>p	mustOn	Modality and evidence	necessary on the given basis							Explicit basis, final u for necessity. Pair with bali
lofi	e>e	knowledgeOf	Modality and evidence	what a specified individual knows, as a modal basis							—
dake	p>e	goalBase	Modality and evidence	modal basis for achieving a stated goal							—
tafi	p>p	epistemic	Modality and evidence	possible given the available information							Known information, shared af, final i for possibility. Pair with kafu
kafu	p>p	certain	Modality and evidence	certain given the available information							Known information, shared af, final u for necessity. Pair with tafi
koyu	p>p	probable	Modality and evidence	probable							—
lutu	p>p	oblige	Modality and evidence	required by a norm							—
sawe	p>p	permit	Modality and evidence	permitted by a norm							—
mito	p>p	forbid	Modality and evidence	forbidden by a norm							—
liwo	p>p	recommend	Modality and evidence	ought to							—
tuye	p>p	circumstantial	Modality and evidence	circumstances allow it							—
geya	p>p	unavoidable	Modality and evidence	circumstances make it unavoidable							—
pide	p>p	optional	Modality and evidence	optional, both doing and refraining are permitted							—
fuwa	e>p>p	evidenceFrom	Modality and evidence	according to a specified source							—
luma	p>p	reported	Modality and evidence	reportedly							—
tudi	p>p	inferred	Modality and evidence	inferred from signs							—
suwo	p>p	witnessed	Modality and evidence	directly observed							—
~~~

### B.13　Digits and number formation（18）

~~~text
lata	e	d0	Digits and number formation	zero							Digit series a, position 1
tame	e	d1	Digits and number formation	one							Digit series a, position 2
fagi	e	d2	Digits and number formation	two							Digit series a, position 3
kayo	e	d3	Digits and number formation	three							Digit series a, position 4
sahu	e	d4	Digits and number formation	four							Digit series a, position 5
musa	e	d5	Digits and number formation	five							Digit series u, position 1
buwe	e	d6	Digits and number formation	six							Digit series u, position 2
sumi	e	d7	Digits and number formation	seven							Digit series u, position 3
lugo	e	d8	Digits and number formation	eight							Digit series u, position 4
dulu	e	d9	Digits and number formation	nine							Digit series u, position 5
lali	e>e>e	concat	Digits and number formation	concatenate two strings of digits in written order							—
bepa	e>e>e	decimal	Digits and number formation	decimal point							—
sihi	e	ten	Digits and number formation	ten							—
gobi	e	hundred	Digits and number formation	one hundred							—
lemu	e	thousand	Digits and number formation	one thousand							—
gema	e	million	Digits and number formation	one million							—
kolo	e>e	ordinal	Digits and number formation	ordinal, nth							—
todo	e>e	percent	Digits and number formation	percent							—
~~~

### B.14　Arithmetic and comparison（31）

~~~text
sado	e>e>e	add	Arithmetic and comparison	add				true			—
tayu	e>e>e	sub	Arithmetic and comparison	subtract							—
guge	e>e>e	mul	Arithmetic and comparison	multiply				true			—
sidi	e>e>e	div	Arithmetic and comparison	divide							—
fofo	e>e>e	pow	Arithmetic and comparison	raise to a power							—
fiyu	e>e	neg	Arithmetic and comparison	additive inverse							—
labu	e>e	recip	Arithmetic and comparison	reciprocal							—
feme	e>e	sqrt	Arithmetic and comparison	square root							—
keha	e>e>e	root	Arithmetic and comparison	nth root (index / radicand)							—
sopu	e>e	abs	Arithmetic and comparison	absolute value							—
pesa	e>e	factorial	Arithmetic and comparison	factorial							—
male	e>e	floor	Arithmetic and comparison	floor							—
mowo	e>e	ceil	Arithmetic and comparison	ceiling							—
moya	e>e>e	mod	Arithmetic and comparison	remainder modulo							—
tiku	e>e>e	ratio	Arithmetic and comparison	ratio							—
loye	e>e>e	min	Arithmetic and comparison	smaller value							—
mili	e>e>e	max	Arithmetic and comparison	larger value							—
maku	e>e>e	gcd	Arithmetic and comparison	greatest common divisor							—
luka	e>e>e	lcm	Arithmetic and comparison	least common multiple							—
tiya	e>e>e	choose	Arithmetic and comparison	binomial coefficient, n choose k							—
teyo	e>e>p	neq	Arithmetic and comparison	unequal, pairwise distinct for multiple terms					pairwise		—
dasi	e>e>p	lt	Arithmetic and comparison	strictly less than					adjacent		Strict s, smaller i. Pair with paso
paso	e>e>p	gt	Arithmetic and comparison	strictly greater than					adjacent		Strict s, larger o. Pair with dasi
seyu	e>e>p	le	Arithmetic and comparison	less than or equal to					adjacent		Inclusive y. Pair with piyo, with p for the greater side
piyo	e>e>p	ge	Arithmetic and comparison	greater than or equal to					adjacent		Inclusive y. Shares p and o with paso
kuhi	e>e>p	approx	Arithmetic and comparison	approximately equal to							—
sake	e>e>p	divides	Arithmetic and comparison	the first divides the second							—
kipe	N	even	Arithmetic and comparison	even integer							—
gomo	N	odd	Arithmetic and comparison	odd integer							—
lige	N	prime	Arithmetic and comparison	prime number							—
sawi	N	finite	Arithmetic and comparison	finite set							—
~~~

### B.15　Sets and number systems（25）

~~~text
lase	e	empty	Sets and number systems	empty set							—
depi	e	naturals	Sets and number systems	natural numbers							—
feli	e	integers	Sets and number systems	integers							—
keso	e	rationals	Sets and number systems	rational numbers							—
sefo	e	reals	Sets and number systems	real numbers							—
tido	e	complex	Sets and number systems	complex numbers							—
teha	e>e>p	member	Sets and number systems	Set membership (element / set). The reverse says that a set contains an element. Use mebu for membership in a group.							—
toho	e>e>p	subset	Sets and number systems	Subset (subset / superset). Equality is allowed. Use pose for a proper subset.							—
pose	e>e>p	proper	Sets and number systems	proper subset of							—
mewe	e>e>e	union	Sets and number systems	set union				true			—
kimu	e>e>e	intersection	Sets and number systems	set intersection				true			—
lolu	e>e>e	difference	Sets and number systems	set difference							—
seya	e>e>e	cartesian	Sets and number systems	Cartesian product							—
laha	e>e	powerSet	Sets and number systems	power set							—
sayo	e>e	singleton	Sets and number systems	set of one or more listed elements				{"by":"mewe"}			—
sulo	e>e	card	Sets and number systems	cardinality							—
huko	N>e	setOf	Sets and number systems	build a set from a property							Pair with bohu, the membership property of a set
bohu	e>N	members	Sets and number systems	membership property of a set							—
loma	N>e	sizeOf	Sets and number systems	count entities satisfying a property							—
fusu	e>e>e	pair	Sets and number systems	ordered pair							—
dipa	e>e	first	Sets and number systems	first coordinate							—
kuto	e>e	second	Sets and number systems	second coordinate							—
logi	e>e>e	closedInterval	Sets and number systems	closed interval							—
keyu	e>e>e	openInterval	Sets and number systems	open interval							—
maso	e>e>e	range	Sets and number systems	inclusive integer interval							—
~~~

### B.16　Functions and analysis（20）

~~~text
sefi	e>e>U	abstract	Functions and analysis	abstract a function from a pronoun and an entity expression							Function abstraction. Pronoun then expression. Compare tete
mobe	U>e>e	apply	Functions and analysis	apply a function to an argument							—
pamu	U>U>U	compose	Functions and analysis	compose functions, right first							—
same	p>e>e>e	ite	Functions and analysis	select a value (condition / true branch / false branch)							—
lihe	e	pi	Functions and analysis	pi							—
moku	e	euler	Functions and analysis	Euler’s number							—
mehe	e	imag	Functions and analysis	imaginary unit							—
mego	e	infinity	Functions and analysis	infinity							—
bido	e>e	sin	Functions and analysis	sine							—
semo	e>e	cos	Functions and analysis	cosine							—
mume	e>e	tan	Functions and analysis	tangent							—
lisu	e>e	ln	Functions and analysis	natural logarithm							—
dadu	e>e	exp	Functions and analysis	exponential							—
susi	e>e>e	log	Functions and analysis	logarithm (base / argument)							—
lubi	e>e>U>e	sum	Functions and analysis	finite sum (lower integer / upper integer / function)							—
leka	e>e>U>e	product	Functions and analysis	finite product (lower integer / upper integer / function)							—
mita	e>e>U>e	integral	Functions and analysis	definite integral (lower bound / upper bound / function)							—
lefo	U>e>e	limit	Functions and analysis	limit (function / point approached)							—
salu	U>U	derivative	Functions and analysis	derivative function							—
tesi	U>e>e	diffAt	Functions and analysis	derivative at a point (function / point)							—
~~~

### B.17　Linear algebra and statistics（15）

~~~text
soku	e>e>e	index	Linear algebra and statistics	index (sequence / one-based position)							—
toli	e>e>e	dot	Linear algebra and statistics	dot product							—
susa	e>e	norm	Linear algebra and statistics	norm							—
melu	e>e>e	matrixMul	Linear algebra and statistics	matrix product							—
muki	e>e	transpose	Linear algebra and statistics	transpose							—
gipi	e>e	det	Linear algebra and statistics	determinant							—
mawe	e>e>p	parallel	Linear algebra and statistics	parallel to							—
sola	e>e>p	perpendicular	Linear algebra and statistics	perpendicular to							—
muyu	e>e>e	distance	Linear algebra and statistics	distance							—
giso	e>e	mean	Linear algebra and statistics	arithmetic mean							—
liga	e>e	median	Linear algebra and statistics	median							—
lemi	e>e	variance	Linear algebra and statistics	population variance							—
lado	e>e	sd	Linear algebra and statistics	standard deviation							—
gemu	p>e	probability	Linear algebra and statistics	probability							—
mami	p>p>e	conditionalProb	Linear algebra and statistics	conditional probability (event / condition)							—
~~~

### B.18　Measures and units（12）

~~~text
sifa	e>e	secondUnit	Measures and units	seconds							Short intervals i–a
fise	e>e	minuteUnit	Measures and units	minutes							Short intervals i–e
dili	e>e	hourUnit	Measures and units	hours							Short intervals i–i
daya	e>e	dayUnit	Measures and units	days							Calendar a–a
kade	e>e	weekUnit	Measures and units	weeks							Calendar a–e
lawi	e>e	monthUnit	Measures and units	months							Calendar a–i
mafo	e>e	yearUnit	Measures and units	years							Calendar a–o
mula	e>e	meterUnit	Measures and units	meters							—
limo	e>e	kilogramUnit	Measures and units	kilograms							—
soso	e>e	degreeUnit	Measures and units	degrees of angle							—
maga	e>e	radianUnit	Measures and units	radians							—
suha	e>e>e	frequency	Measures and units	frequency (count / duration)							—
~~~

### B.19　Questions and speech acts（11）

~~~text
pepu	p>a	askWhether	Questions and speech acts	ask whether a proposition holds							p for questions. pepu asks whether, pahe asks who or what
pahe	N>a	askWhich	Questions and speech acts	ask which entity satisfies a property							p for questions. pahe asks for one entity, miye for a pair
miye	R>a	askPair	Questions and speech acts	ask which ordered pair satisfies a relation							—
fuho	p>p>a	askChoice	Questions and speech acts	ask which of two propositions holds							—
suya	N>a	request	Questions and speech acts	request that the listener do something							—
duwo	N>a	command	Questions and speech acts	direct the listener to do something							—
goda	N>a	promise	Questions and speech acts	commit the speaker to doing something							Direct commitment shares god with reported godu
meti	N>a	propose	Questions and speech acts	propose that speaker and listener do something together							—
feku	p>a	wish	Questions and speech acts	wish for a proposition to hold							—
sufe	e>a>a	address	Questions and speech acts	specify the addressee (listener / act)							—
bumi	e>a>p	reportAct	Questions and speech acts	report a speech act (speaker / act)							—
~~~

### B.20　Conversation and responses（18）

~~~text
hola	a	greet	Conversation and responses	hello							Spanish hola, with audible h in Suli
bayo	a	farewell	Conversation and responses	goodbye							English bye, pronounced ba-yo
bumo	a	thank	Conversation and responses	thank you							—
molo	a	apologize	Conversation and responses	sorry							—
giga	a	congratulate	Conversation and responses	congratulations							—
dama	a	welcomeReply	Conversation and responses	you’re welcome							—
sawo	a	reassure	Conversation and responses	no problem							—
fimo	a	acknowledge	Conversation and responses	got it, acknowledgement without agreement or acceptance							—
lewe	a	affirm	Conversation and responses	affirm the whole proposition at issue							—
gihu	a	deny	Conversation and responses	deny the whole proposition at issue							—
muwi	a	accept	Conversation and responses	accept a request, directive or proposal							—
lagu	a	decline	Conversation and responses	decline a request, directive or proposal							—
dola	e>a	answer	Conversation and responses	give an entity as an answer							—
situ	e>e>a	answerPair	Conversation and responses	give an ordered pair as an answer							—
guyu	a	firstChoice	Conversation and responses	choose the first option							—
foso	a	secondChoice	Conversation and responses	choose the second option							—
dube	a	unknown	Conversation and responses	I don’t know the answer							—
piwi	a	repeatRequest	Conversation and responses	please repeat the previous utterance							—
~~~

### B.21　Discourse and modifiers（16）

~~~text
gasa	e>a>a	respondTo	Discourse and modifiers	identify the utterance being answered							—
pada	e>e	turnNumber	Discourse and modifiers	turn with a given index in this discourse							—
masi	e	previousTurn	Discourse and modifiers	previous utterance							—
gume	e	previousQuestion	Discourse and modifiers	most recent question							—
foka	e	previousAssertion	Discourse and modifiers	most recent assertion							—
sati	e	previousRequest	Discourse and modifiers	most recent request							—
fasu	e>p	contentOf	Discourse and modifiers	propositional content of an utterance							—
dabo	p>a	state	Discourse and modifiers	make an explicit assertion							—
puye	a>a	polite	Discourse and modifiers	politely							—
loya	a>a	urgent	Discourse and modifiers	urgently							—
lewo	a>a	formal	Discourse and modifiers	formally							—
tiwi	a>a	respectful	Discourse and modifiers	respectfully							—
miho	a>a	joking	Discourse and modifiers	in jest							—
moma	e>e	topic	Discourse and modifiers	mark a topic (preserve reference and give it priority for the next hupu)							—
letu	e>e	focus	Discourse and modifiers	mark focus							—
maha	p>a>a	aside	Discourse and modifiers	as an aside							—
~~~

### B.22　Exclamations（10）

~~~text
felu	a	surprise	Exclamations	surprise							—
biha	a	realization	Exclamations	sudden realization							—
gesi	a	pain	Exclamations	pain							—
kege	a	disgust	Exclamations	disgust							—
haha	a	amusement	Exclamations	laughter							Sound of laughter
lite	a	hesitation	Exclamations	hesitation							—
saye	a	doubt	Exclamations	doubt							—
lamo	a	relief	Exclamations	relief							—
galu	a	admiration	Exclamations	admiration							—
tiwo	p>a	expressSurprise	Exclamations	express surprise about a given proposition							—
~~~

### B.23　Pointing to objects and places（4）

~~~text
bobe	e	-	Pointing to objects and places	this, nearby person or thing indicated in context							Two b sounds for near, one in belo for far
belo	e	-	Pointing to objects and places	that, distant referent with the same deictic center as bobe							belo far, bobe near, with vowels in reverse order
kowa	e	-	Pointing to objects and places	here, the place indicated nearby, independent of speaker identity							This place ends in wa, place
suho	e	-	Pointing to objects and places	there, the distant place indicated, independent of any motion							kowa here, suho there
~~~

### B.24　Quotation, names and concepts（14）

~~~text
powa	N	-	Quotation, names and concepts	name, a symbolic form distinct from its referent							Related · hubanpowa account, powanheko username
lume	R	-	Quotation, names and concepts	quote (speaker / text). Requires uttering the exact text, regardless of belief.							—
pima	N	-	Quotation, names and concepts	text, a sequence of symbols identified by content independently of its medium							Related · katanpima article, pimanfafu edit
saba	e>e	-	Quotation, names and concepts	code point count, text → number of Unicode code points, independent of glyph count							—
famo	e>e	-	Quotation, names and concepts	referent of a name, name text → unique referent in context. Resolve any ambiguity first.							—
fusa	R	-	Quotation, names and concepts	be called (entity / name text). Describes having a name, distinct from the act of naming.							—
piba	N>N	-	Quotation, names and concepts	Called (class / object). Referred to as a member of this class, with no commitment to correctness or irony.							pi recalls pima (text), a label
defo	e>e>e>p	-	Quotation, names and concepts	be called in a language (entity / name text / language). First two slots as in fusa.							—
sila	N>e	-	Quotation, names and concepts	property concept, property → concept object. Supplies no instance.							—
moyu	R>e	-	Quotation, names and concepts	relation concept, binary relation → concept object. Does not assert the relation.							—
kahe	p>e	-	Quotation, names and concepts	propositional content, proposition → content object. Does not assert the proposition.							—
hefa	Q>e	-	Quotation, names and concepts	quantified description, a quantifier retained as a condition on a goal or content. Its count is internal to the description and introduces no external object.							—
mule	e>N	-	Quotation, names and concepts	term as property, term key and entity → proposition. The key leaves the entity slot free.							—
loto	e>R	-	Quotation, names and concepts	term as relation, term key and two entities → proposition, in the order specified by the term.							—
~~~

### B.25　Objects, tools and buildings（49）

~~~text
hele	N	-	Objects, tools and buildings	knife (cutting tool with blade, distinguish from blade itself bipu)							Tongan hele
fetu	N	-	Objects, tools and buildings	school (educational institution, not based on school building)							Related · fetunyo classroom, fetunmupi school building
fetunmupi	N	-	Objects, tools and buildings	school building (building used by school, distinguish from school institution)							fetu school + mupi building
haka	N	-	Objects, tools and buildings	hospital (clinic / treatment institution, not based on patient room)							—
buku	N	-	Objects, tools and buildings	book, a single work or volume as fixed by context. Distinguish the physical medium from the text.							Indonesian buku · Saramaccan búku · Related · katanbuku dictionary · Recall English book
mowi	N	-	Objects, tools and buildings	paper							Related · somanmowi page, hubanmowi web page
lapi	N	-	Objects, tools and buildings	pen (handheld writing or drawing tool)							Mapudungun lapi
mesa	N	-	Objects, tools and buildings	table (furniture with a supporting surface)							Spanish mesa
siya	N	-	Objects, tools and buildings	chair (seating furniture usually for one person)							Otomi siya
kopo	N	-	Objects, tools and buildings	cup (drinking vessel, a cup does not need to contain liquid)							Macushi kopo
gapu	N	-	Objects, tools and buildings	door (door for entry or exit, distinguish from the action of opening / closing)							Azerbaijani (Terekeme dialect) gapu
mado	N	-	Objects, tools and buildings	window (window for admitting light, ventilation, or observation)							Japanese mado
gafi	N	-	Objects, tools and buildings	box (box-shaped container with relatively fixed outer walls)							Containers, first vowel a
loyo	N	-	Objects, tools and buildings	object (a specific thing recognizable as a whole, distinguish from arbitrary entity)							—
ya	N	-	Objects, tools and buildings	tool (implement made or specially modified for performing a task, temporarily borrowing a stone does not change its category)							Related · lokanya key, tuhanya camera
we	N	-	Objects, tools and buildings	machine (device where components work together to convert motion, energy, or process signals, no electricity required)							Related · mapunwe computer, kusunwe washing machine
mapunwe	N	-	Objects, tools and buildings	computer (programmable information processing device, counted as an independent device)							mapu calculate + we machine
dowensemanwe	N	-	Objects, tools and buildings	telephone (device for two-way voice communication over a distance)							dowe far from + sema speak + we machine
suwi	R	-	Objects, tools and buildings	Part of (component / whole). Covers structural parts and parts of a work at the relevant level. No exhaustive list is implied. Use mode for parts of events and kamu for spatial containment.							Related · fulansuwi wing, suwinloyo piece
mayo	N	-	Objects, tools and buildings	container (vessel designed to hold and constrain contents, allowing an opening)							Containers, first vowel a
gumi	N	-	Objects, tools and buildings	bridge (structure for crossing an obstacle)							Dargwa gumi
bawe	N	-	Objects, tools and buildings	bottle (container usually with a narrowed mouth)							Containers, first vowel a
kaye	N	-	Objects, tools and buildings	street (street in a settlement)							Otomi kaye
koya	N	-	Objects, tools and buildings	ring (ring-shaped ornament worn on a finger)							Northern Selkup koja
gike	N	-	Objects, tools and buildings	gun (gun type weapon, distinguish from superior sula)							—
loka	N	-	Objects, tools and buildings	lock (device restricting opening, distinguish from the state of being locked)							Tongan loka · Hawaiian laka (a→o)
tepa	N	-	Objects, tools and buildings	cloth							Hokkaido Ainu tepa · Spanish tela (l→p)
kama	N	-	Objects, tools and buildings	bed, distinct from bedroom							Spanish kama
bola	N	-	Objects, tools and buildings	ball, distinct from ball game							Indonesian bola · Recall English ball
lopa	N	-	Objects, tools and buildings	clothing, garments worn on the body							Spanish ɾopa (ɾ→l)
mupi	N	-	Objects, tools and buildings	building, including houses							Buildings, first vowel u
buwo	N	-	Objects, tools and buildings	house, distinct from family and homestead							Buildings, first vowel u
yo	N	-	Objects, tools and buildings	room, including cabin							Related · fetunyo classroom, pilonyo examination room
tima	N	-	Objects, tools and buildings	roof, the structure covering the top of a building							Sanapaná (Angaité dialect) tima
hosi	N	-	Objects, tools and buildings	hat or other headwear							Trinitario -hosi
sewo	N	-	Objects, tools and buildings	belt, distinct from strap-like object and carrying							—
sula	N	-	Objects, tools and buildings	weapon, not requiring prior use							—
soye	N	-	Objects, tools and buildings	brush, an implement with bristles or similar parts							—
kabe	N	-	Objects, tools and buildings	wall, enclosure wall is not necessarily a room							Japanese kabe
palo	N	-	Objects, tools and buildings	floor, does not refer to floor number							Selice Romani paló
kago	N	-	Objects, tools and buildings	basket, primarily a container							Japanese kago
sagu	N	-	Objects, tools and buildings	bag, capable of holding things							containers, first vowel a · Portuguese saco, transcribed ˈsaku (k→g)
tasa	N	-	Objects, tools and buildings	bowl, concave container for holding							Swahili tasa · containers, first vowel a
lepu	N	-	Objects, tools and buildings	spoon, a utensil with a hollow end for scooping							Negerhollands lepu
sihe	N	-	Objects, tools and buildings	sewing needle, long piercing implement for sewing, distinct from injection needle							—
lasu	N	-	Objects, tools and buildings	rope, flexible material for pulling or tying							Páez lasu
hilu	N	-	Objects, tools and buildings	thread, distinct from geometric line							Cayapa 'hilu
pihe	N	-	Objects, tools and buildings	tower, tower-shaped structure							—
lomu	N	-	Objects, tools and buildings	clock, distinct from moment or duration							Related · lomunya wristwatch, lomunseda hour
~~~

### B.26　Actions, trade and social interaction（23）

~~~text
koti	R	-	Actions, trade and social interaction	cut (cutter / object). Separation need not be complete. Use fubu for the implement and medo for the product.							Tuamotuan koti
dofi	R	-	Actions, trade and social interaction	Own (owner / possession). Holding or borrowing an item does not establish ownership. Reverse with dofi tife to say who an item belongs to.							—
kimi	R	-	Actions, trade and social interaction	look for (seeker / target). Interpret a quantified target within the search. A known target can be specified directly. Success remains open.			hefa				Maori kimi
topa	R	-	Actions, trade and social interaction	find (finder / object). Successful discovery, with or without a prior search.							Guaraní topa
gula	R	-	Actions, trade and social interaction	use (User / Object used). Does not guarantee effectiveness. Separate from the tool role of an event, fubu.							Related · hemongula run a model, gulankala rent payment
hada	R	-	Actions, trade and social interaction	make (maker / product). For an unfinished product, place the product quantifier within the progressive. Use medo for actual output.							Korean hada · Related · hadanwa factory · making sense only
falo	R	-	Actions, trade and social interaction	fill (agent / container). Reach full capacity in context. Material filled is misu.							English full
hide	R	-	Actions, trade and social interaction	hide (hider / hidden object). Perform hiding action. Does not guarantee no one finds it.							Spelling of English hide
mumu	R	-	Actions, trade and social interaction	open (operator / object). Object enters open state, distinct from static hawa.							Two eyes, mù 目, opening at once
hawa	N	-	Actions, trade and social interaction	be open (openable object). Open state, continuously implies opener or prior action.							Related · hubanhawa online
loke	R	-	Actions, trade and social interaction	close (operator / object). Object enters closed state, distinct from static heto.							Seychelles Creole loke · Recall English lock
heto	N	-	Actions, trade and social interaction	be closed (openable object). Closed state. Half-open allows for separate judgment.							Related · hubanheto offline
bowo	R	-	Actions, trade and social interaction	buy (buyer / item). Establishes a buying relationship. Does not guarantee receipt of goods. Cannot become sell by mere transposition.							Related · bowonmeki order, hubanbowo shop online
lusi	R	-	Actions, trade and social interaction	sell (seller / item). Establishes a selling relationship. Does not guarantee receipt of payment. Shares the item slot with buy.							Related · lusinwa shop, hubanlusi online store
defa	R	-	Actions, trade and social interaction	have a listed price (good or service / amount object). Quotation given under specified currency and measurement conditions. Does not imply actual payment.							—
dati	e>e>e>p	-	Actions, trade and social interaction	give (giver / gift / recipient). The handover takes place. A permanent transfer of ownership need not follow.							Serbo-Croatian dati
paye	R	-	Actions, trade and social interaction	offer (provider / obtainable thing or service). Make available for use. Does not guarantee reception or transfer.							—
hife	R	-	Actions, trade and social interaction	help (helper / beneficiary). The helper acts to help. Success is not guaranteed. The beneficiary need not suffer any harm.							German Hilfe (ɪ→i, ə→e, merge lf→f) · Related · wenhife intelligent assistant
safa	R	-	Actions, trade and social interaction	serve (service provider / service receiver).							English serve
hiki	R	-	Actions, trade and social interaction	carry (carrier / carried object). Move with the body. Does not specify destination. Lomo supplements destination.							Tongan hiki · Related · hikinwe laptop
hoye	R	-	Actions, trade and social interaction	throw (thrower / thrown object). Object has been thrown. Target is optional, does not guarantee hit.							Dutch gooien (x→h, j→y, ə→e)
huhi	e>e>e>p	-	Actions, trade and social interaction	teach (teacher / content / student). Implement teaching. Does not guarantee learning.							Related · hemonhuhi train a model, hubanhuhi online class
pafa	e>p>p	-	Actions, trade and social interaction	allow (authorizer / permitted thing). Indicates granting permission. Does not imply actual occurrence.							English pass, let through
~~~

### B.27　Event roles（22）

~~~text
fubu	R	-	Event roles	instrument (instance / implement). Actually used in this instance, regardless of design.							—
sago	R	-	Event roles	cause (cause / result instance). Actual causal relationship. Distinct from enable.							—
duhu	R	-	Event roles	agent (instance / active implementer). Has an active implementation relationship. Not all first item.							—
lelo	R	-	Event roles	patient (instance / affected person). Directly affected. Not all second item.							—
sehe	R	-	Event roles	Theme role (instance / theme). The entity involved or moved in this event. It need not be harmed. Use topo for what a work or utterance is about.							—
mohu	R	-	Event roles	experiencer (instance / experiencer). Subject having the experience. No requirement for active participation.							—
sali	R	-	Event roles	stimulus (instance / stimulus source). Causing perception or experience. Distinguishes the content perceived.							—
koka	R	-	Event roles	intended recipient (instance / recipient). Receiving role. The actual acquisition is determined by the specific verb.							—
megu	R	-	Event roles	beneficiary (instance / beneficiary). Existence of a beneficiary relationship. Not necessarily the recipient.							megu benefits, tabi harms. Event first
tabi	R	-	Event roles	harm (instance / party harmed). Actual harm, a narrower role than patient.							tabi harms, megu benefits. Event first
fehu	R	-	Event roles	companion (instance / companion participant). Having a companion relationship. Does not indicate an opponent.							—
misu	R	-	Event roles	material (instance / raw material). As the input for this instance. Distinguishes from the main material of the finished product, *mahi*.							—
medo	R	-	Event roles	product (instance / output object). Having an object produced. Distinguishes from the resulting state.							medo for a product, miwi for a resulting state
muke	R	-	Event roles	means (instance / method). Adopting this method. Not limited to physical objects.							—
kisa	R	-	Event roles	medium (instance / medium). Through this medium. Distinguishes from motive force.							—
maye	R	-	Event roles	driving force (instance / energy source). Supplying energy from this source. Distinguishes from the source location.							Related · mayenbama energy, tisenmaye electrical energy
toyo	R	-	Event roles	observer (instance / observer). Observing this event. Not equal to the thing seen.							—
kilu	R	-	Event roles	reason (instance / basis). As a reason. Does not automatically imply causality.							—
tugi	R	-	Event roles	purpose (instance / purpose object). Having a purpose. Does not pre-assume achievement.							—
miwi	R	-	Event roles	resulting state (instance / state instance). This state is the result. Cannot directly fill with a property N.							miwi for a resulting state, medo for a product
sose	R	-	Event roles	enable (condition / goal instance). Providing possibility. Cannot directly use an already happened instance to represent an unrealized possibility.							—
mode	R	-	Event roles	subevent (local instance / overall instance). Component of an event. Object part uses *suwi*.							—
~~~

### B.28　Space, time and event structure（28）

~~~text
feye	R	-	Space, time and event structure	occur at (instance / moment). Established at this moment. Does not change the reference time of the whole sentence.							—
soyu	R	-	Space, time and event structure	origin (motion instance / source location). Beginning of a path. Not equal to the object's original location.							—
lomo	R	-	Space, time and event structure	destination (motion instance / path end point). As the terminal of a path. Unachieved goals should not be directly equated with the actual end point.							—
fika	R	-	Space, time and event structure	via (motion instance / passing place). Passing through this place. Distinguishes from the destination.							—
tahe	R	-	Space, time and event structure	route (motion instance / route). The route traveled. Distinguishes from a single point.							—
keba	R	-	Space, time and event structure	direction (motion instance / direction). Having this direction. Does not guarantee arrival.							—
lama	R	-	Space, time and event structure	time interval (instance / interval). Within this interval. Distinguishes from the time limitation of the entire proposition.							—
sulu	R	-	Space, time and event structure	start time (instance / moment). Gives the starting point. Different from soki.							s as in soki begin, for the starting time
kewi	R	-	Space, time and event structure	end time (instance / moment). Gives the ending point. Completion is not guaranteed.							sulu start time, kewi end time
seda	R	-	Space, time and event structure	duration (instance / duration). Continues for a given time. Not equal to a moment.							Related · lomunseda hour, tilanseda moment
fayo	R	-	Space, time and event structure	frequency (instance / frequency). Has a corresponding frequency. Requires a range of repeated observation.							fayo frequency, seda duration
bami	R	-	Space, time and event structure	overlap (instance A / instance B). Time has an intersection. Partial overlap is allowed.							—
dude	R	-	Space, time and event structure	follow in time (instance A / instance B). B starts when A ends. A before B.							du then de, one event immediately after another
gese	R	-	Space, time and event structure	start together (instance A / instance B). Starting points are the same. Ending points can differ.							gese start together, sasa end together. Both share medial s
sasa	R	-	Space, time and event structure	end together (instance A / instance B). Ending points are the same. Starting points can differ.							One sa per event, both ending together
siwo	R	-	Space, time and event structure	span the same interval (instance A / instance B). Time intervals are the same. Not equal to the same event.							Both gese and sasa, identical intervals
daku	R	-	Space, time and event structure	later than (instance A / instance B). By the designated time, A is after B.							—
goma	R	-	Space, time and event structure	immediately follow (instance A / instance B). A starts when B ends.							—
molu	R	-	Space, time and event structure	strictly during (instance A / instance B). A is strictly contained within B. Identical endpoints are not allowed.							—
gohu	N	-	Space, time and event structure	state, established for a period of time, no inherent change required.							Related · duwangohu situation, lakingohu become
mugu	N	-	Space, time and event structure	activity, a process without an inherent end point, but can still stop.							—
hade	N	-	Space, time and event structure	accomplishment, having inherent completion conditions, but not guaranteed to have been reached.							—
giyu	N	-	Space, time and event structure	achievement, a change that reaches an end point instantly.							—
mohe	N	-	Space, time and event structure	single punctual act, a brief action, no required resulting state.							—
mumo	N	-	Space, time and event structure	intentional, the instance has the intention of a related agent.							—
medu	N	-	Space, time and event structure	unintentional, not intentional for the related agent.							mumo intentional, medu unintentional
bato	N	-	Space, time and event structure	joint action, collaborative participation in the same activity, different from separate actions.							—
lowa	N	-	Space, time and event structure	endpoint reached, the same instance has actually reached its inherent end point.							—
~~~

### B.29　People, family and social relations（43）

~~~text
ye	N	-	People, family and social relations	person, counted by individual, different from group.							Related · lesenye family member, peyonye musician
bala	N	-	People, family and social relations	child, classified by age or developmental stage, does not mean someone's offspring.							Azerbaijani bala · Related · fetunbala schoolchild
sate	N	-	People, family and social relations	adult, a person who has reached a related standard of adulthood.							—
mala	N	-	People, family and social relations	friend, a person with the status of a friend, interacting with the other party according to context.							Māori mara (r→l)
papa	N	-	People, family and social relations	father, a person with the status of a father, not specifying a child.							Indonesian papa
mama	N	-	People, family and social relations	mother, a person with the status of a mother, not specifying a child.							Swahili mama
ladi	N	-	People, family and social relations	parent, a person with the status of a guardian, including those who bear the responsibility of raising.							Related · mudanladi grandparent
fuge	N	-	People, family and social relations	student (learner)							—
pifi	N	-	People, family and social relations	teacher (person responsible for teaching)							—
mopa	N	-	People, family and social relations	doctor (person whose profession is diagnosis and treatment)							—
boga	N>N	-	People, family and social relations	Impostor (role / person). Falsely and deliberately presents themself as holding the role. Success is not required.							Cue · English bogus
titu	N>N	-	People, family and social relations	In title (role / holder). Formally holds the title or designation. Actual performance is a separate question.							Cue · Latin titulus
kaho	N	-	People, family and social relations	worker (person engaged in related production labor)							—
lese	N	-	People, family and social relations	family (a whole of members connected by family relations, distinct from individual family members)							Related · lesenye family member
lesenye	N	-	People, family and social relations	family member (individual counted as a family member, distinct from the whole family)							lese family + ye person
leli	N	-	People, family and social relations	home (a place of residence or life belonging, distinct from a physical building buwo)							Related · lelinluwa neighbor, lelinmamo work from home
miya	N	-	People, family and social relations	woman (person with female identity, does not refer to the female sex of non-human animals)							miya female, lema male, simanmiya sister
lema	N	-	People, family and social relations	man (person with male identity, does not refer to the male sex of non-human animals)							lema male, miya female, simanlema brother
muda	R	-	People, family and social relations	parent of (parent / child) (Parent-child relationship established. Reverse indicates child, distinct from child age.)							Related · mudanlema son, mudanmiya daughter
dilu	R	-	People, family and social relations	friend of (person / other) (Indicates the object of interaction, distinct from friend identity mala.)							—
gowe	e>e	-	People, family and social relations	unique mother (child → mother uniquely determined by context)							—
sahi	e>e	-	People, family and social relations	unique father (child → father uniquely determined by context)							—
fama	N	-	People, family and social relations	farmer (person whose occupation is agricultural production)							Takia fama
kala	N	-	People, family and social relations	money (amount or monetary resource, the denomination must be specified)							Hawaiian kālā
pihu	N	-	People, family and social relations	group (entity with collective identity or organizational connection, not automatically a collection)							Related · katanpihu phrase, muwenpihu list
sudi	N	-	People, family and social relations	court (judicial institution for handling cases, distinct from venue)							Andi sudi
bebi	N	-	People, family and social relations	baby (person in the infant stage)							English baby (eɪ→e, ɪ→i)
buhe	N	-	People, family and social relations	peace (specified group or situation) (State of peace. Requires specification of the scope of the relationship.)							—
lilo	N	-	People, family and social relations	army (counted as a military organization, distinct from soldier bila)							—
lodu	R	-	People, family and social relations	Join (new member / group). The event of becoming a member. Use mebu for membership at the reference time.							—
damu	N	-	People, family and social relations	guest (person appearing as a guest at a related occasion)							Indonesian tamu (t→d)
fufi	R	-	People, family and social relations	meet (participant A / participant B) (Meet at the same occasion. Does not require acquaintance.)							Related · peyonfufi concert, hubanfufi online meeting
bila	N	-	People, family and social relations	soldier (individual soldier in the army)							—
dalo	R	-	People, family and social relations	marry (spouse A / spouse B) (Occurs an event of establishing a relationship. Does not guarantee current spousal status.)							Chechen (Akkin dialect) dālo
gufu	R	-	People, family and social relations	spouse of (spouse A / spouse B) (Symmetrical under the same system and time point. Does not presuppose uniqueness.)							Related · gufunlema husband, gufunmiya wife
sima	R	-	People, family and social relations	sibling of (sibling A / sibling B) (Kinship or family recognition standard depends on context. Gender and seniority are stated separately.)							Related · simanlema brother, simanmiya sister
simanlema	N	-	People, family and social relations	brother (male sibling of someone, regardless of seniority)							sima sibling of + lema man
simanmiya	N	-	People, family and social relations	sister, a female sibling of a person, regardless of age difference.							sima sibling of + miya woman
mudanlema	N	-	People, family and social relations	son, a male child in a parent-child relationship, no age limit.							muda parent of + lema man
mudanmiya	N	-	People, family and social relations	daughter, a female child in a parent-child relationship, no age limit.							muda parent of + miya woman
mudanladi	N	-	People, family and social relations	grandparent, one of the parents' parents.							muda parent of + ladi parent
gufunlema	N	-	People, family and social relations	husband, a male spouse.							gufu spouse of + lema man
gufunmiya	N	-	People, family and social relations	wife, a female spouse.							gufu spouse of + miya woman
~~~

### B.30　Animals and plants（57）

~~~text
luwo	N	-	Animals and plants	animal, an individual animal, specific classification standard depends on context.							Tocharian B luwo
gatu	N	-	Animals and plants	cat							Archi gatu · Spanish gato (o→u)
foyo	N	-	Animals and plants	dog							—
fuli	N	-	Animals and plants	bird							Danish fugl (uː→u, omit glottal stop, append i) · Compare fula fly
fisa	N	-	Animals and plants	fish							English fish · German Fisch (ɪ→i, ʃ→s, append a)
tumu	N	-	Animals and plants	tree							Rapa Nui tumu · Hawaiian kumu (k→t)
lawo	N	-	Animals and plants	flower, counted by bloom, does not refer to the entire plant.							Chorote lawo
luki	N	-	Animals and plants	seed, counted by grain, no limit on grain type.							—
bime	N	-	Animals and plants	plant							Albanian (Tosk) 'bimə (ə→e) · Related · lawanbime onion
dagi	N	-	Animals and plants	donkey							Aghul dagi
hulu	N	-	Animals and plants	leaf, counted by leaf blade, no limit on trees.							Tongan hulu
kuso	N	-	Animals and plants	rabbit							—
sapi	N	-	Animals and plants	cattle							Indonesian sapi
kesa	N	-	Animals and plants	tail							—
hiha	N	-	Animals and plants	chicken							Khwarshi hiha
dimi	N	-	Animals and plants	sheep							Kanuri dímì
dasu	N	-	Animals and plants	goat							—
tawe	N	-	Animals and plants	monkey							Mundurukú tawe
sase	N	-	Animals and plants	mouse or rat							—
tupu	N	-	Animals and plants	grow (biology). Undergo growth. Not equivalent to being cultivated by humans.							Tongan tupu · Hawaiian kupu (k→t)
sisu	N	-	Animals and plants	grass							Rustling grass, Mandarin xī sū 窸窣
kuda	N	-	Animals and plants	horse							Indonesian kuda
filu	N	-	Animals and plants	snake							Mapudungun filu
malu	N	-	Animals and plants	female animal, nonhuman. Compare luha.							—
luha	N	-	Animals and plants	male animal, nonhuman. Compare malu.							—
hase	N	-	Animals and plants	insect, an individual insect. Compare koto worm.							—
habi	N	-	Animals and plants	butterfly							Puinave habi
muha	N	-	Animals and plants	fly (insect)							Serbo-Croatian muha
kemi	N	-	Animals and plants	bee							Embera ke'mi
lewi	N	-	Animals and plants	ant							—
hagu	N	-	Animals and plants	pig							Saramaccan hágu
mewa	N	-	Animals and plants	lion							Lengua mewa
halo	N	-	Animals and plants	elephant							—
faha	N	-	Animals and plants	fox							—
koto	N	-	Animals and plants	worm							—
bole	N	-	Animals and plants	eagle							Yuwana bole
moko	N	-	Animals and plants	lizard							Rapa Nui moko
gohi	N	-	Animals and plants	crocodile							Manange 1gohi
lose	N	-	Animals and plants	whale							—
hoka	N	-	Animals and plants	unicorn, a legendary one-horned beast							—
hobi	N	-	Animals and plants	dragon, form depends on relevant tradition.							—
kebu	N	-	Animals and plants	shrub							—
lehe	N	-	Animals and plants	wheat							—
babo	N	-	Animals and plants	beans							Selice Romani babo
dowi	N	-	Animals and plants	potato							—
libe	N	-	Animals and plants	cotton							—
luwonmoho	N	-	Animals and plants	bear, includes members that do not often climb trees.							luwo animal + moho strength
tumunmiponluwo	N	-	Animals and plants	deer, form suggested by branch-like antlers, non-individual condition.							tumu tree + mipo head + luwo animal
wonhiha	N	-	Animals and plants	duck, includes domestic and wild ducks.							wo water + hiha chicken
tuwinmewa	N	-	Animals and plants	tiger, initial suggests stripes.							tuwi line + mewa lion
tilangiwi	N	-	Animals and plants	microorganism, usually requiring magnification							tila small + giwi alive
tilangiwinloyo	N	-	Animals and plants	bacterium, distinct from virus.							tila small + giwi alive + loyo object
lawanbime	N	-	Animals and plants	onion, a vegetable with a layered bulb							lawa circle + bime plant
tusindehi	N	-	Animals and plants	banana, including straight varieties							tusi bent + dehi fruit
giwinteye	N	-	Animals and plants	species, a unit of biological classification							giwi alive + teye kind
fulansuwi	N	-	Animals and plants	wing. Also includes vestigial wings.							fula fly + suwi part of
tumungide	N	-	Animals and plants	tree root							tumu tree + gide below
~~~

### B.31　Food and drink（38）

~~~text
dehi	N	-	Food and drink	fruit							Related · tusindehi banana, dehinmepe fruit wine
mela	N	-	Food and drink	apple							Italian mela
loti	N	-	Food and drink	bread							Indonesian roti (r→l)
mifa	N	-	Food and drink	cooked rice							Mandarin 米饭 (drop final n)
fude	N	-	Food and drink	food, not necessarily eaten.							English food (uː→u, append e) · Related · fudenfuhu raw food
fawo	N	-	Food and drink	flavor, distinct from the source of the taste.							—
muya	N	-	Food and drink	sour taste, distinguishing food with sour taste.							—
sami	N	-	Food and drink	sweet (Taste source or taste quality) Has a sweet taste. Does not guarantee sugar content.							Related · kumansami chocolate, saminloti cake
husa	N	-	Food and drink	sour (Sample) Has a sour taste, distinguishing taste quality object muya.							—
kufa	N	-	Food and drink	bitter (Sample) Has a bitter taste, does not refer to situation.							Mandarin kǔ 苦
hafi	N	-	Food and drink	salty (Sample) Has a salty taste, does not require specific formula.							sayu salt
huma	N	-	Food and drink	savory (Sample) Umami taste, distinguishing fresh sesi.							Japanese umami
soya	N	-	Food and drink	spicy (Taste source) Has a spicy sensation. Not equal to high temperature.							—
sayu	N	-	Food and drink	salt							De'kwana sayu
wo	N	-	Food and drink	water							Related · wondesa flood, wonhiha duck
dite	N	-	Food and drink	tea							Malagasy dite
gamo	N	-	Food and drink	milk							Tsimshian gamo
supo	N	-	Food and drink	soup							Tongan supo · Swahili supu (u→o) · Recall English soup
lufu	R	-	Food and drink	eat (eater / food) - To ingest. Does not guarantee finishing. Food type and object of one meal are separate.							—
puse	R	-	Food and drink	drink (drinker / drink) - To consume by drinking. Does not guarantee finishing. Does not limit beverage category.							—
fibo	R	-	Food and drink	feed (feeder / fed) - Does not guarantee finishing. The second item is the recipient of care. Food can include sehe.							—
suwe	N	-	Food and drink	egg, counted individually, including eggs of species other than chickens							Chatino (Zacatepec variety) suwe
lola	R	-	Food and drink	cook (cooker / ingredient). Perform cooking, no guarantee of doneness. Use medo for dish.							Khwarshi (Kwantlada dialect) lola
kofe	N	-	Food and drink	coffee							Sakha kofe · Hawaiian kope (p→f) · Recall English coffee
tapa	R	-	Food and drink	bite (biter / bitten object). Occur tooth contact. Swallowing not required.							Chong tap.A
sowo	N	-	Food and drink	drunk (drunk person). Focus on the state of intoxication. Use separate variation for becoming drunk.							—
hafa	N	-	Food and drink	fruit juice							—
bahu	N	-	Food and drink	meal (one meal, distinguishing food from dish portion).							Related · paginbahu breakfast, fulonbahu lunch
bahunlusinwa	N	-	Food and drink	restaurant (place that operates ready-made catering).							bahu meal + lusi sell + wa place
fafe	N	-	Food and drink	maize							—
kogi	N	-	Food and drink	meat							Korean koɡi
meli	N	-	Food and drink	honey							Hawaiian meli
suka	N	-	Food and drink	sugar							Tongan suka
hatu	N	-	Food and drink	grain (seed of grain, distinguishing from ground powder).							Vietnamese hạt (add u)
kumansami	N	-	Food and drink	chocolate (food made from cocoa, including sugar-free varieties).							kuma black + sami sweet
lolanfato	N	-	Food and drink	cooking oil (fat used for cooking).							lola cook + fato fat
fudenfuhu	N	-	Food and drink	raw food (food served uncooked).							fude food + fuhu new
fudenlola	N	-	Food and drink	cooked food (food that has been processed and cooked).							fude food + lola cook
~~~

### B.32　Geography, nature and weather（57）

~~~text
hala	N	-	Geography, nature and weather	road (physical structure for passage).							Tongan hala · Related · halankihi intersection
wa	N	-	Geography, nature and weather	place (discernible spatial area, distinguishing from room or building).							bukunwa library. Compare yo room, ya tool
hiwo	N	-	Geography, nature and weather	area (spatial scope demarcated by geographical or administrative standards).							Related · tumunhiwo forest
site	N	-	Geography, nature and weather	town (counted by settlement, scale boundary according to local system).							French siˈte
fewe	N	-	Geography, nature and weather	city (urban settlement, not necessarily mutually exclusive with town).							Related · lusunfewe capital city
biso	N	-	Geography, nature and weather	mountain							Bezhta bizo (z→s)
kawa	N	-	Geography, nature and weather	river							Japanese käwä
tahi	N	-	Geography, nature and weather	sea							Tongan tahi
fehe	N	-	Geography, nature and weather	sun (sun in context, not daytime).							—
file	N	-	Geography, nature and weather	moon (celestial body, distinguishing from calendar month sipu).							—
telu	N	-	Geography, nature and weather	star (celestial body, distinguishing from star shape)							Selknam telu
huya	N	-	Geography, nature and weather	rain, rainfall phenomenon. Asserting rain uses mifu.							Goajiro huya · Related · huwanhuya storm
huwo	N	-	Geography, nature and weather	fire							Mandarin 火 (x→h, ɔ→o, insert u)
lala	N	-	Geography, nature and weather	sky, the visible area above the observation location.							Related · lalanposa lightning, lalantope thunder
mifu	p	-	Geography, nature and weather	it rains (zero argument). Meteorological event. Location uses fudo, no need to add an expletive subject.							—
mawo	p	-	Geography, nature and weather	dawn breaks (zero argument). Start of illumination period. Does not require visible sunrise.							Swahili mawio (omit glide i)
siha	N	-	Geography, nature and weather	stone, counted as an independent block, must specify quantity when used as material.							Yavitero siha
miwe	N	-	Geography, nature and weather	soil							—
sule	N	-	Geography, nature and weather	air							—
huwa	N	-	Geography, nature and weather	wind							Archi huwa
tipi	N	-	Geography, nature and weather	cloud							Upper Chehalis ti'pi-
geye	N	-	Geography, nature and weather	hole							—
duli	N	-	Geography, nature and weather	dust							Indonesian duli
tise	N	-	Geography, nature and weather	electricity, electrical phenomena, electric charge and energy (no scale and unit provided)							Related · tisenya charger, tisenmaye electrical energy
tuho	N	-	Geography, nature and weather	glass							—
lole	N	-	Geography, nature and weather	ice							—
lago	N	-	Geography, nature and weather	lake							Italian laɡo
posa	N	-	Geography, nature and weather	light							Ancient Greek phōs (pʰ→p, append a) · Related · posanwe television set
gebo	N	-	Geography, nature and weather	sand							Khwarshi (Khwarshi dialect) gebo
lumi	N	-	Geography, nature and weather	snow, snowy or snowfall phenomena (unit for accumulated snow provided separately)							Finnish lumi
feya	N	-	Geography, nature and weather	world, the overall world in a context, non-modal operator							—
sili	N	-	Geography, nature and weather	land, land relative to water, distinct from soil miwe							—
dimo	N	-	Geography, nature and weather	weather, atmospheric condition in a place during a period of time							—
sumu	N	-	Geography, nature and weather	fog, low visibility phenomenon caused by suspended water droplets near the ground							Finnish sumu
moda	N	-	Geography, nature and weather	mud							Chechen moda
motu	N	-	Geography, nature and weather	island							Tongan motu · Hawaiian moku (k→t)
muwo	N	-	Geography, nature and weather	earthquake							—
lefe	N	-	Geography, nature and weather	volcano							—
hiye	N	-	Geography, nature and weather	shadow							Albanian (Tosk) 'hiye
tuga	N	-	Geography, nature and weather	east							—
sosi	N	-	Geography, nature and weather	west							—
kudu	N	-	Geography, nature and weather	south							Hausa kudu
kita	N	-	Geography, nature and weather	north							Japanese kita
meda	N	-	Geography, nature and weather	valley							Akhvakh mēda
busi	N	-	Geography, nature and weather	shore, area where land meets water body							—
fowe	N	-	Geography, nature and weather	beach, coastal area, distinct from general shoreline							—
mimu	N	-	Geography, nature and weather	wetland							—
lumo	N	-	Geography, nature and weather	hill							—
kuko	N	-	Geography, nature and weather	cliff							—
lahi	N	-	Geography, nature and weather	stream							—
tifo	N	-	Geography, nature and weather	desert							—
laba	N	-	Geography, nature and weather	wave							Hinuq laba · Related · labanwe radio receiver
gesu	N	-	Geography, nature and weather	temperature, temperature value, distinguishing cold/hot property							—
silinloyo	N	-	Geography, nature and weather	ground, the surface supporting the feet or object, not limited to soil.							sili land + loyo object
tumunhiwo	N	-	Geography, nature and weather	forest, an area where trees grow in clusters.							tumu tree + hiwo area
wondesa	N	-	Geography, nature and weather	flood, inundation caused by water flowing beyond its normal range.							wo water + desa larger than
huwanhuya	N	-	Geography, nature and weather	storm, severe weather caused by strong winds, etc., not necessarily involving rain.							huwa wind + huya rain
~~~

### B.33　Language, signs and communication（45）

~~~text
kata	N	-	Language, signs and communication	word, a lexical unit, distinguished from a single writing instance							Indonesian kata · Related · katanbuku dictionary
fuma	N	-	Language, signs and communication	language, a linguistic system, not a single utterance							Related · fumanmiwo translate, fumanhemo language model
tope	N	-	Language, signs and communication	sound, a discernible auditory phenomenon, distinguished from a sound source							Related · katantope be pronounced, topentila quiet
hila	N	-	Language, signs and communication	song							Malagasy hìra (r→l)
mihi	N	-	Language, signs and communication	question, a question to be answered, distinguished from the act of questioning							Related · dewonmihi problem, kilunmihi why-question
dewonmihi	N	-	Language, signs and communication	problem, a difficult situation requiring handling, not requiring someone to raise a question.							dewo difficult + mihi question
piki	N	-	Language, signs and communication	answer, a reply given to a question, not guaranteed to be correct							Saramaccan píki
samo	N	-	Language, signs and communication	number, a countable object, distinguishing numeral, quantity limitation, and ordinal relationship							Selice Romani sámo
soma	R	-	Language, signs and communication	read (reader / material). The act of reading. Does not require completion or understanding.							Swahili -soma · Related · muwensoma verify
fafu	R	-	Language, signs and communication	write (writer / written content). Has a textual presentation, does not require completion of the whole piece. Paper does not occupy the second slot.							Related · fafunya keyboard, katanfafu spelling
meki	N	-	Language, signs and communication	message							Related · hemonmeki prompt, hubanmeki post
dawi	R	-	Language, signs and communication	thank (giver of thanks / recipient of thanks). Already thanked. Reason can add kilu.							—
tubo	R	-	Language, signs and communication	greet (greeter / greeted). No response required from the other party. Independent greeting action check communication words.							—
demi	R	-	Language, signs and communication	call out to (caller / called). Hearing is not guaranteed. Distinguish by saying the name.							—
hahe	N	-	Language, signs and communication	map							—
humu	N	-	Language, signs and communication	voice, sound produced by vocal organs, distinguish from any sound.							English hum
folu	N	-	Language, signs and communication	noun, noun class unit in the described language.							—
keho	N	-	Language, signs and communication	verb, verb class unit in the described language.							—
heya	N	-	Language, signs and communication	be true (statement or content). Conforms to the fact stated. Proposition first use kahe to take content, distinguish constant truth.							Onset of English yes
katanpihu	N	-	Language, signs and communication	phrase, a word group used as a unit.							kata word + pihu group
katanbuku	N	-	Language, signs and communication	dictionary, a reference book providing definitions and other information by entry, including electronic versions.							kata word + buku book
muwenpihu	N	-	Language, signs and communication	list, a record listed item by item, which may have an order, and is not an arbitrary pile of records.							muwe record + pihu group
katandudo	N	-	Language, signs and communication	letter of the alphabet, basic writing symbol in the alphabet.							kata word + dudo marker
katanmemo	N	-	Language, signs and communication	grammar, the rules for organizing words and sentences in a language.							kata word + memo social rule
katantila	N	-	Language, signs and communication	abbreviation, a short symbol replacing a longer expression.							kata word + tila small
katantope	R	-	Language, signs and communication	be pronounced (word or expression / pronunciation), distinguish from word form and writing.							kata word + tope sound
fumanmiwo	e>e>e>p	-	Language, signs and communication	translate (translator / original text or speech / target language), use medo for translation, oral interpretation is allowed.							fuma language + miwo exchange
fidunheya	e>p>p	-	Language, signs and communication	determine whether (judge / proposition to be determined), make a judgment on the truth or falsehood of a proposition, without specifying the result of the judgment.							fidu decide + heya be true
kilunmihi	N	-	Language, signs and communication	why-question, a content to be answered regarding the reason for something.							kilu reason + mihi question
katanlihu	N	-	Language, signs and communication	adjective, a word class mainly used to describe properties, for discussing languages that have this classification.							kata word + lihu shape
katanfati	N	-	Language, signs and communication	adverb, a word class often modifying predicates, properties, or entire sentences.							kata word + fati do
katanhumu	N	-	Language, signs and communication	vowel, a phonetic category that can independently form a syllable core.							kata word + humu voice
katankihi	N	-	Language, signs and communication	consonant, a phonetic category relative to vowels, including approximants.							kata word + kihi connect
katanfafu	R	-	Language, signs and communication	spelling (writer / word), writing out the word form using letters or other symbols.							kata word + fafu write
katanteye	N	-	Language, signs and communication	term, a word or phrase agreed to refer to a concept within a specific field.							kata word + teye kind
katanfusa	N	-	Language, signs and communication	title, a name placed before a work, chapter, or message.							kata word + fusa be called
katanpima	N	-	Language, signs and communication	article, a text written around a certain theme.							kata word + pima text
fihanya	N	-	Language, signs and communication	example, a specific case used to illustrate a concept or rule.							fiha explain + ya tool
bifonheya	N	-	Language, signs and communication	fact (basis / subject) - A fact that has actual basis and is established, not based on belief.							bifo information + heya be true
bifonmemo	N	-	Language, signs and communication	evidence (support / refute) - Material or things used to support or refute a judgment.							bifo information + memo social rule
muwensoma	R	-	Language, signs and communication	verify (verifier / item or object to be verified) - To check against a basis, does not guarantee the result is correct.							muwe record + soma read
heyanfiha	e>e>e>p	-	Language, signs and communication	prove (arguer / proposition / basis for argument) - To provide an argument sufficient to establish a conclusion.							heya be true + fiha explain
kobunmoye	R	-	Language, signs and communication	suggest (proposer / suggested content) - To give a course of action for the other party to consider, without requiring adoption.							kobu think + moye persuade
kobuntowa	R	-	Language, signs and communication	discuss (participants / topic) - To exchange opinions, without presupposing disagreement.							kobu think + towa argue
kobunfahi	N	-	Language, signs and communication	disagreement, incompatible views of the same issue							kobu think + fahi separate
~~~

### B.34　Attributes, scales and colors（116）

~~~text
biga	N	-	Attributes, scales and colors	big (object) - Scale higher than the contextual standard. Does not directly indicate majority.							English big (ɪ→i, add a)
tila	N	-	Attributes, scales and colors	small (object) - Scale lower than the contextual standard. Does not directly indicate minority.							Elamite tila
meyu	N	-	Attributes, scales and colors	long (extended object) - Large spatial length.							Related · meyunya ruler, meyunbama has a length of
poto	N	-	Attributes, scales and colors	short (extended object) - Small length. Not equal to not long.							Māori poto
hamo	N	-	Attributes, scales and colors	high (object) - High height or stature. Requires a fixed reference plane.							Colorado ha'mo
doso	N	-	Attributes, scales and colors	low (object) - Measured by a stipulated height or stature scale, includes short stature.							doso low, hamo high. Two o sounds down low
kasu	N	-	Attributes, scales and colors	good (evaluatable object) - Positive evaluation. Requires stating the evaluation criteria.							Tocharian A kāsu · Related · kasundesa better than
leso	N	-	Attributes, scales and colors	bad (evaluatable object) - Negative evaluation. Not equal to damaged.							Related · lesondesa worse than, lesontabi harmful to
fuhu	N	-	Attributes, scales and colors	new (object) - Recently produced or put into use. Separate from newly acquired.							Related · fudenfuhu raw food, filanfuhu update
saha	N	-	Attributes, scales and colors	old (object) - Long existing or in use. Elderly is set separately.							Basque 'sahar (drop final r)
hoto	N	-	Attributes, scales and colors	hot (tested object) - High temperature. Feeling hot is stated separately by the experiencer.							English hot (ɒ→o, add o)
sebe	N	-	Attributes, scales and colors	cold (tested object) - Low temperature.							Yaqui sebe
mabi	N	-	Attributes, scales and colors	fast (moving object or process) - High speed. The event itself uses *fohi*.							Sirionó mabi̯
dayo	N	-	Attributes, scales and colors	slow (moving object or process) - Low speed. Differentiates from late arrival.							—
boso	N	-	Attributes, scales and colors	color							Andi boso
pame	N	-	Attributes, scales and colors	red (object) - Having a red color. Color name concept uses *sila*.							—
foya	N	-	Attributes, scales and colors	orange (object) - Having an orange color, different from citrus.							—
gelo	N	-	Attributes, scales and colors	yellow (object) - Having a yellow color. Color name concept uses *sila*.							Old High German gelo
saso	N	-	Attributes, scales and colors	green (object) - Having a green color. Color name concept uses *sila*.							—
subi	N	-	Attributes, scales and colors	blue (object) - Having a blue color. Color name concept uses *sila*.							—
pafu	N	-	Attributes, scales and colors	purple (object) - Having a purple color.							English purple
pifa	N	-	Attributes, scales and colors	pink (object). Be pink.							English pink
mahu	N	-	Attributes, scales and colors	brown (object). Be brown. From material group to color group.							—
sogo	N	-	Attributes, scales and colors	white (object). Be white. Not equal to bright.							—
huwe	N	-	Attributes, scales and colors	gray (object). Be gray.							Mandarin huī 灰
kuma	N	-	Attributes, scales and colors	black (object). Be black. Not equal to dark.							Gawwada kuma
desa	R	-	Attributes, scales and colors	larger than (larger thing / smaller thing). Strictly exceeds on the same scale. Both may or may not be high.							Related · wondesa flood, kasundesa better than
degi	N>R	-	Attributes, scales and colors	More (gradable property / first object / second object). The first ranks strictly higher in the given direction. Both may fall below the usual standard.							de as in desa, compare degrees
dowe	R	-	Attributes, scales and colors	far from (object A / object B). Distance higher than context standard. Intermediate distance may be neither.							Related · dowenbama distance between, dowenhala mile
siho	N	-	Attributes, scales and colors	dry (object). Low moisture content. Express drying as a change of state.							—
miwa	N	-	Attributes, scales and colors	round (object). Outline nearly round. Does not require to be a mathematical circle.							—
lisa	N	-	Attributes, scales and colors	young (organism). Relatively low age. Not equivalent to child.							—
pawo	N	-	Attributes, scales and colors	old in age (organism). Relatively high age, distinguishing from old objects.							—
hebi	N	-	Attributes, scales and colors	heavy (tested object). Large weight.							Saramaccan hébi · Recall English heavy
lafa	N	-	Attributes, scales and colors	light in weight (tested object). Small weight.							lafa light, hebi heavy
salo	N	-	Attributes, scales and colors	dirty (object). Has dirt. May have an intermediate state between dirty and clean.							Old High German salo
leba	N	-	Attributes, scales and colors	wide (object). Large horizontal dimension. Separated from general large.							Indonesian lébar (r→l, drop final r)
lede	N	-	Attributes, scales and colors	important (object). Has significant influence on the context goal. Not equivalent to large.							—
moga	N	-	Attributes, scales and colors	clever (person or animal). Organic sensitivity performance. Not equivalent to having knowledge.							Related · wenmoga artificial intelligence, moganwe AI system
hipa	N	-	Attributes, scales and colors	straight (line or object). Direction not curved. Not limited to vertical.							Embera hi'pa
desu	N	-	Attributes, scales and colors	beautiful (object). Positive aesthetic evaluation. Not equivalent to generally good.							—
leyo	N	-	Attributes, scales and colors	poor (person or group). Few disposable resources. Not equivalent to lacking a certain thing.							—
faba	N	-	Attributes, scales and colors	rich (person or group). Abundant disposable resources.							—
muye	N	-	Attributes, scales and colors	wet (object). Carrying water or liquid. Does not require complete saturation.							French muˈje
mali	N	-	Attributes, scales and colors	dangerous (object). Risk reaches context threshold. Does not guarantee that harm has occurred.							—
luya	N	-	Attributes, scales and colors	hard (material). High hardness. Distinguishes from difficult or stiff.							Finnish luya
moho	N	-	Attributes, scales and colors	strength, power, or intensity, requires agreement on the comparison dimension.							Related · luwonmoho bear, toyanmoho magic
dewo	N	-	Attributes, scales and colors	difficult (task). High completion difficulty. Does not imply impossible to complete.							—
segi	N	-	Attributes, scales and colors	side, physical side, distinguishes from on the left or right side of something.							Indonesian segi
kiku	N	-	Attributes, scales and colors	easy (task). Low completion difficulty. Does not guarantee completion.							Hunzib kiku
mole	N	-	Attributes, scales and colors	bottom, distinction below something							Hawaiian mole
safu	N	-	Attributes, scales and colors	clean (Object). Satisfy clean standard, distinction from washing action							Hindi sāf (aː→a, add u)
kaha	N	-	Attributes, scales and colors	strong (Organism). Strong physical strength, not generalized to all strength							Māori kaha
mafa	N	-	Attributes, scales and colors	weak (Organism). Weak physical strength, does not guarantee illness							—
lihu	N	-	Attributes, scales and colors	shape							—
teye	N	-	Attributes, scales and colors	kind, does not automatically perform set operation							Related · giwinteye species, katanteye term
tuwi	N	-	Attributes, scales and colors	line, does not preset material or use							—
lame	N	-	Attributes, scales and colors	flat (Surface). Overall approximately planar, does not require smooth							Estonian lame
kafa	N	-	Attributes, scales and colors	thick (Tested object). Large thickness							—
masu	N	-	Attributes, scales and colors	thin (Object). Small thickness, distinction from sparse							—
saki	N	-	Attributes, scales and colors	narrow (Object). Small lateral dimension, separate from thin							saki narrow, leba wide. Compare kafa and masu for thickness
duyu	N	-	Attributes, scales and colors	soft (Material). Easily deformed by pressure, distinction from bendable							Evenki duju
deda	N	-	Attributes, scales and colors	smooth (Surface). Small local undulation, does not require overall to be planar							—
muwa	N	-	Attributes, scales and colors	rough (Surface). Large local undulation, does not imply uneven							—
siwe	N	-	Attributes, scales and colors	sharp (Edge or tip). Easily cut into, pairs with sale							—
dale	N	-	Attributes, scales and colors	loud (Sound). High sound intensity, subject is sound, not speaker							—
hesi	N	-	Attributes, scales and colors	quiet in volume (Sound). Low but audible sound intensity							—
kifo	R	-	Attributes, scales and colors	similar to (Object A / Object B). Share context-related features, not identical							—
leha	N	-	Attributes, scales and colors	deep (Object). Large depth, distinction from high							leha deep, hema shallow, lehanbama depth
hema	N	-	Attributes, scales and colors	shallow (Tested object). Small depth							From deep to shallow, leha and hema share e and a
dudo	N	-	Attributes, scales and colors	marker							Related · katandudo letter of the alphabet, guyondudo date
halu	N	-	Attributes, scales and colors	size, a value along the relevant dimension							—
foye	N	-	Attributes, scales and colors	age at the reference time							foye age, lisa young, pawo old
lawa	N	-	Attributes, scales and colors	circle (Geometric shape). Limited to geometric circle, does not generalize to round object							—
sota	N	-	Attributes, scales and colors	square (Geometric shape). Satisfies square condition, separate from roughly square							—
tihu	N	-	Attributes, scales and colors	sexual (Object). Related to sex, does not specify concrete gender							—
bili	N	-	Attributes, scales and colors	cheap (Commodity or service). Relatively low price, numerical price stated separately							Danish ˈbili
baha	N	-	Attributes, scales and colors	expensive (Commodity or service). Relatively high price, does not imply already paid							Azerbaijani baha
mopu	N	-	Attributes, scales and colors	proud (experiencer). Feel proud. Reason stated elsewhere.							—
meho	N	-	Attributes, scales and colors	shy (experiencer). Feel timid. Distinguishes long-term personality.							—
dade	N	-	Attributes, scales and colors	lazy (person). Tendency to avoid effort. Not equal to current rest.							Tuyuca da'de
gihe	N	-	Attributes, scales and colors	honest (person). Tendency to express truthfully. Does not guarantee never making mistakes.							—
mitu	N	-	Attributes, scales and colors	busy (busy person). Occupies energy with affairs. Does not guarantee results.							—
sesi	N	-	Attributes, scales and colors	fresh (object). Maintains a fresh state. Distinguishes from new products.							—
hati	N	-	Attributes, scales and colors	flexible (material). Has a tendency to bend. Does not mean it has already bent.							—
tusi	N	-	Attributes, scales and colors	bent (object). Shape is curved. Does not mean it is easily deformed.							—
tuyo	N	-	Attributes, scales and colors	sticky (object). Surface has adhesive property. Does not mean it has stuck to a specific thing.							—
fime	N	-	Attributes, scales and colors	loose (joint or object). Connection is not tight. Already loose and the action of loosening are separate.							—
somu	N	-	Attributes, scales and colors	stiff (object). Difficult to move or bend. Different from hardness.							—
sope	N	-	Attributes, scales and colors	dense (distributed object). High density within a unit area. Does not pair with sparse.							—
lofa	N	-	Attributes, scales and colors	sparse (distributed object). Low distribution density within a unit area, does not mean rare.							—
hefo	N	-	Attributes, scales and colors	rare (category or phenomenon). Low rate of occurrence. Does not pair with dense.							—
popa	N	-	Attributes, scales and colors	common (category or phenomenon). High rate of occurrence within a related scope.							English popular
feyu	N	-	Attributes, scales and colors	pure (substance). Few impurities. Not equal to outwardly clean.							—
sale	N	-	Attributes, scales and colors	blunt (edge or tip). Not easy to cut into. Does not mean dull personality.							—
seme	N	-	Attributes, scales and colors	polite (person). Tendency to be polite. Politeness is shown by action.							—
suse	N	-	Attributes, scales and colors	rude (person). Tendency to be rude. Not equal to not using honorifics.							—
melo	N	-	Attributes, scales and colors	stubborn (person). Not easy to change one's position. Separate from insisting on a decision.							—
kase	N	-	Attributes, scales and colors	generous (person). Tendency to give readily. Does not limit the recipient.							—
layo	N	-	Attributes, scales and colors	cruel (person). Tendency to inflict pain. Does not require currently harming.							—
biwo	N	-	Attributes, scales and colors	lonely (experiencer). Feel lonely. Does not require solitude.							—
fefe	N>e>p	-	Attributes, scales and colors	very (divisible property / object). Object possesses the property and the degree significantly exceeds the context standard.							Repeated onset of Mandarin fēicháng 非常
kado	N>N>N	-	Attributes, scales and colors	Evaluate by class (reference class / quality / object). The object meets the standard in the relevant respect, without a membership requirement.							ka cues a class, paired with kapi
bama	R	-	Attributes, scales and colors	has a magnitude of (measured object / value or quantity with unit). Scale specified by context or dimension, number of members preferably use loma.							Mandarin mǎ 码, a unit of measure
safe	R	-	Attributes, scales and colors	measure (measurer / measured object). Measured according to scale, does not guarantee accuracy, value stated separately.							Initials of Mandarin suàn 算 and fēn 分
meyunbama	R	-	Attributes, scales and colors	has a length of (object / length unit). Measures spatial extension, distinguishes time duration.							meyu long + bama has a magnitude of
dowenbama	e>e>e>p	-	Attributes, scales and colors	distance between (location A / location B / distance unit). Uses the same agreed path or measure.							dowe far from + bama has a magnitude of
hebinbama	R	-	Attributes, scales and colors	has a weight of (object / value). Counted by mass in daily life. Must distinguish mass and force in scientific contexts.							hebi heavy + bama has a magnitude of
lehanbama	R	-	Attributes, scales and colors	has a depth of (object / depth unit), calculated based on a specified reference plane.							leha deep + bama has a magnitude of
lebanbama	R	-	Attributes, scales and colors	has a width of (object / width unit), distinguishes from length or thickness.							leba wide + bama has a magnitude of
hamonbama	R	-	Attributes, scales and colors	has a height of (object / height unit), requires a common reference.							hamo high + bama has a magnitude of
mabinbama	R	-	Attributes, scales and colors	has a speed of (mover / rate), excludes direction.							mabi fast + bama has a magnitude of
kasundesa	R	-	Attributes, scales and colors	better than (better one / comparison object), according to current evaluation standards, does not presuppose the qualification of either side.							kasu good + desa larger than
lesondesa	R	-	Attributes, scales and colors	worse than (worse one / comparison object), according to current evaluation standards.							leso bad + desa larger than
kasunmegu	R	-	Attributes, scales and colors	beneficial to (condition or thing / beneficiary), has a improving effect, does not require prior benefit.							kasu good + megu beneficiary
lesontabi	R	-	Attributes, scales and colors	harmful to (condition or thing / victim), has a damaging effect, does not require prior injury.							leso bad + tabi affected party
~~~

### B.35　Feelings, life and health（39）

~~~text
huho	N	-	Feelings, life and health	happy (experiencer). State of joy. Stimulus source can add sali.							A joyful shout of hu-ho
gima	N	-	Feelings, life and health	sad (experiencer). State of sadness. Does not guarantee crying.							Related · gimangoha disappointed
luhi	N	-	Feelings, life and health	tired (fatigued person). Has a feeling of fatigue. Does not directly imply sleep.							Hawaiian luhi
lake	N	-	Feelings, life and health	hungry (hungry person). Has a feeling of hunger. Does not directly imply starvation.							—
gusa	N	-	Feelings, life and health	thirsty (thirsty person). Has a feeling of thirst. Does not directly imply dehydration.							—
togu	N	-	Feelings, life and health	healthy (organism). State of health. Not equivalent to negating a specific disease.							—
biye	N	-	Feelings, life and health	sleep (sleeper). Is currently sleeping. Can use soki for falling asleep.							Close both eyes to sleep. bi echoes Mandarin bì 闭
simu	N	-	Feelings, life and health	awake (awake person). Is in an awake state. Can use soki for waking up.							Wake up and meet someone’s eyes, sì mù 四目. Pair with biye
giwi	N	-	Feelings, life and health	alive (organism). Is in a state of existence. Does not imply residence.							Related · tilangiwi microorganism, giwinteye species
mati	N	-	Feelings, life and health	die (organism). Event of life termination, not limited by cause of death. Post-mortem state and process are separate.							Indonesian mati
bimu	N	-	Feelings, life and health	ill (sick person). Is in a state of illness. Does not require diagnosis.							Mandarin 病 (p→b, ŋ→m, append u)
dodi	N	-	Feelings, life and health	safe (object). Low risk context. Does not require absolute absence of danger.							—
kobu	R	-	Feelings, life and health	think (thinker / topic). Is currently thinking. Does not require holding a specific stance.							Related · kobunmoye suggest, kobuntowa discuss
fafa	R	-	Feelings, life and health	feel (experiencer / felt object). Experience is established. Does not indicate evidential modality.							Tuamotuan fāfā
hapa	R	-	Feelings, life and health	fear (experiencer / feared object). Fear is established. Can use poka for causing fear. The stimulus object and cause may differ.							Mandarin 害怕 (x→h, ai→a, pʰ→p)
tule	R	-	Feelings, life and health	worry (worrier / object of worry). Feel anxious. To constantly speak of bad things happening.							—
dogo	R	-	Feelings, life and health	forget (forgetter / content). Lose extractability after once knowing. Different from not knowing.							—
dita	R	-	Feelings, life and health	forgive (forgiver / forgiven). Forgiveness is established. Does not guarantee restoration of relationship.							Chechen dita
diso	R	-	Feelings, life and health	dislike (experiencer / object of dislike). A feeling of aversion is established. Not equal to not liking.							—
toya	N	-	Feelings, life and health	idea							Related · toyanye magician, toyanmoho magic
gito	N	-	Feelings, life and health	physical pain, the state of experiencing it							Yaruro gito
mawi	N	-	Feelings, life and health	angry (experiencer). State of anger. Object stated separately.							—
mose	N	-	Feelings, life and health	dream (dreamer). Constantly speak of dreams coming true. Dream content can be encapsulated by kahe.							Rotuman mose
seyo	R	-	Feelings, life and health	remember (rememberer / content). Content can be recalled. Does not guarantee content is true.							seyo remember and dogo forget both end in o
laye	N	-	Feelings, life and health	have a fever (feverer). Be in a state of fever. Not equivalent to environmental heat.							Chorote -laye
golunhasa	N	-	Feelings, life and health	cough (cougher), triggered by respiratory reflex or voluntary action.							golu throat + hasa breathe
tulenmawi	N	-	Feelings, life and health	jealous (jealous person), unhappiness arising from another's advantage or fear of losing a relationship.							tule worry + mawi angry
kobunmuhi	N	-	Feelings, life and health	lose reason (experiencer), temporarily unable to judge rationally, not a clinical diagnosis.							kobu think + muhi lose
moganmafa	N	-	Feelings, life and health	foolish, lacking judgment in related matters.							moga clever + mafa weak
gimangoha	N	-	Feelings, life and health	disappointed (disappointed person), to feel sad because expectations were unmet.							gima sad + goha expect
fasanlafi	N	-	Feelings, life and health	smile (smiler), does not require vocalization.							fasa face + lafi laugh
topentila	N	-	Feelings, life and health	quiet, very little sound or no obvious sound.							tope sound + tila small
labonhehi	N	-	Feelings, life and health	infected (organism), pathogen has invaded and started to multiply, not necessarily resulting in illness.							labo disease category + hehi enter
labonmeka	R	-	Feelings, life and health	transmit an infection (source of infection / infected person), has caused another party to become infected.							labo disease category + meka go to
giwinsulu	N	-	Feelings, life and health	be born (newborn), to start independent life by delivery from mother or hatching.							giwi alive + sulu start time
giwinguyo	N	-	Feelings, life and health	birthday, the day corresponding to the birth date every year.							giwi alive + guyo day
fudenfalo	N	-	Feelings, life and health	full after eating (eater), has eaten enough, no longer needs to continue eating.							fude food + falo fill
kamanfudo	N	-	Feelings, life and health	lie down (body subject), lying horizontally on the torso, not limited by location or sleep state.							kama bed + fudo be located at
famanwa	N	-	Feelings, life and health	farm, a place used for planting or raising livestock for production.							fama farmer + wa place
~~~

### B.36　Activities and posture（15）

~~~text
fiti	N	-	Activities and posture	walk (walker). Does not require arrival. Requires path or destination.							English feet
taye	N	-	Activities and posture	run (runner). Does not require running towards a goal. Separate from fast movement.							Seychelles Creole taye
lafi	N	-	Activities and posture	laugh (laugher). Exhibit laughing behavior, not necessarily feeling amused. Different from directly emitted exclamation.							English laugh (ɑː→a, add i) · act of laughing
haya	N	-	Activities and posture	cry (crier). Not limited by cause. Can cry from joy.							Yavitero haya
kode	N	-	Activities and posture	sit (sitter). The posture is established. Sitting down can use soki.							—
hami	N	-	Activities and posture	stand (person standing). A posture. Express standing up by marking its onset.							Related · haminpihu queue
taha	N	-	Activities and posture	swim (swimmer). Reaching shore is optional. Derive a swimmer or a designated swimming area.							Gawwada taaha (aː→a)
peya	N	-	Activities and posture	sing (singer). No need to finish the song. Use gupa for a professional and sehe for the song.							Bulgarian péja
mamo	N	-	Activities and posture	work (worker). Completion is open. Specify employer, place and product separately.							Nuu-chah-nulth mamo- · Related · mamonye employee
diki	R	-	Activities and posture	dig (digger / ground or material). A hole need not result. Use medo for the hole.							Saramaccan díki · Recall English dig
pilo	R	-	Activities and posture	treat (caregiver / patient). No guarantee of a cure. Specify the illness separately.							Related · pilonyo examination room
kefe	R	-	Activities and posture	cultivate (grower / plant). Survival is open. Use tupu for the plant’s growth.							—
sofo	R	-	Activities and posture	repair (repairer / item). Work has been done. Add restoration to specify success.							—
liya	R	-	Activities and posture	build (builder / structure). In the progressive the product can be quantified within the process before completion. Specify materials separately.							Khwarshi (Inkhokvari dialect) liya
giwa	R	-	Activities and posture	borrow (borrower / item). Temporary possession with an obligation to return.							—
~~~

### B.37　Perception, cognition and attitudes（26）

~~~text
lowi	R	-	Perception, cognition and attitudes	look at (observer / target). Deliberate orientation. The target may be invisible and seeing is not entailed.							lo in English look, directing your gaze
poda	R	-	Perception, cognition and attitudes	see (perceiver / thing seen). Successful perception with or without deliberate looking.							Korean poda · Compare lowi look toward
lile	R	-	Perception, cognition and attitudes	listen to (listener / sound or source). Deliberate. Hearing and understanding remain open.							li in English listen, the deliberate action
gumo	R	-	Perception, cognition and attitudes	hear (perceiver / sound or source). Successful perception without any requirement of understanding.							Mandarin gǔmó 鼓膜, eardrum
kasi	R	-	Perception, cognition and attitudes	sniff (person sniffing / object). Deliberate, with no guarantee of smelling anything.							kasi sniff, fasi smell
fasi	R	-	Perception, cognition and attitudes	smell (perceiver / odor source). Successful perception with or without deliberate sniffing.							Shares its last syllable with kasi
fapo	R	-	Perception, cognition and attitudes	sample (taster / food or sample). Deliberate, with no guarantee of discerning a flavor.							Shares its last syllable with gapo
gapo	R	-	Perception, cognition and attitudes	taste (taster / flavor perceived). Successful perception. Keep the flavor distinct from its source.							fapo sample, gapo taste
puti	R	-	Perception, cognition and attitudes	love (lover / beloved). The feeling need not be mutual.							—
balu	R	-	Perception, cognition and attitudes	like (person / object). A preference, possibly one of many.							Related · hubanbalu like a post
puha	R	-	Perception, cognition and attitudes	need (person in need / object needed). Interpret a quantified target within the need. A given object can be named directly. Neither possession nor acquisition follows.			hefa				—
kupi	R	-	Perception, cognition and attitudes	learn (learner / content). Learning takes place. Mastery remains open.							Related · wenkupi machine learning, kupinhemo learned model
guhe	R	-	Perception, cognition and attitudes	be acquainted with (knower / person). Has interpersonal familiarity. Not equal to knowing a proposition about this person.							Related · hekonguhe recognize, guhenheko verification code
tosu	R	-	Perception, cognition and attitudes	wait for (waiter / object waited for). Does not guarantee appearance. Separated from waiting duration.							Kazakh tosu
luda	e>p>p	-	Perception, cognition and attitudes	believe (believer / proposition believed). Does not guarantee the proposition is true. Not equal to having evidence.							—
duba	p>p	-	Perception, cognition and attitudes	Suspected (proposition). The context supplies a person with specific grounds for suspicion. Truth is left open.							Cue · English dubious
ludanfolo	R	-	Perception, cognition and attitudes	trust (trustor / person or system relied on), expects the other party to be reliable, not equal to believing a sentence.							luda believe + folo keep safe
tahu	e>p>p	-	Perception, cognition and attitudes	know (knower / proposition known). Truth value required by semantics, not enforced by parser. Distinguishes from knowing a person.							Indonesian tahu
temo	e>p>p	-	Perception, cognition and attitudes	hope (hoper / content hoped for). Does not guarantee intention to realize. Distinguishes from expectation.							—
mefi	R	-	Perception, cognition and attitudes	understand (understander / content). Understanding is established. Does not guarantee agreement.							—
libi	e>p>p	-	Perception, cognition and attitudes	be able (capability subject / proposition achievable). Does not guarantee actual realization. Distinguishes from environment allowing.							—
tigo	e>p>p	-	Perception, cognition and attitudes	be willing (willing subject / content desired). Does not imply having started. Distinguishes from committed action.							—
pedo	e>p>p	-	Perception, cognition and attitudes	intend (planner / content planned). Has intention, does not guarantee implementation. Does not imply having tried.							—
seye	e>p>p	-	Perception, cognition and attitudes	try (tryer / proposition intended to be realized). Has made an attempt, does not guarantee success. Does not extract results based on established fact.							Seychelles Creole seye
goha	e>p>p	-	Perception, cognition and attitudes	expect (expecter / content expected). Does not guarantee truth or satisfaction. Distinguishes from hope.							Related · gimangoha disappointed
hawi	R	-	Perception, cognition and attitudes	want (wisher / goal). Quantified goals are explained within the desire, do not require physical existence. For wanting to do something, use tigo with a proposition.			hefa				Mandarin hǎo xiǎng 好想 and wi I
~~~

### B.38　Motion, routes and position（54）

~~~text
diye	R	-	Motion, routes and position	visit (visitor / place visited). Actually visits. Does not substitute for planning to go.							—
meka	R	-	Motion, routes and position	go to (mover / destination). Does not guarantee arrival. Destination is already in the slot.							Khwarshi (Kwantlada dialect) mek'a · Related · mekanwa station
kuwo	R	-	Motion, routes and position	come from (object / source location). Marks the source. Does not require current movement.							—
fudo	R	-	Motion, routes and position	be located at (object or instance / location). Only asserts position. Also used for event location.							Related · kamanfudo lie down, feganfudo on the surface of
buyo	R	-	Motion, routes and position	above (located object / reference object). Positions along the designated vertical axis, does not guarantee contact.							—
gide	R	-	Motion, routes and position	below (located object / reference object). Positions along the designated vertical axis, does not guarantee contact.							Related · tumungide plant root, gidenlowe subway
luwa	R	-	Motion, routes and position	near (object A / object B). Distance is below the context standard. Not a logical negation of far.							Related · lelinluwa neighbor
kamu	R	-	Motion, routes and position	Inside (item / container). Spatial containment. Use suwi for a component and teha for set membership.							—
lela	e>e>e>p	-	Motion, routes and position	move (agent / object / destination). Involves displacement, arrival not guaranteed. Use separate path for destination.							Chechen lela
haye	R	-	Motion, routes and position	leave (mover / source). Has departed. Does not specify destination.							Cofán haye
bogi	R	-	Motion, routes and position	approach (mover / destination). Has a perspective towards a reference point, arrival not guaranteed. Does not automatically take speaker's position.							—
fula	N	-	Motion, routes and position	fly (flyer). Arrival not guaranteed. Aircraft type specified separately.							English fly (aɪ→a, insert u) · Related · fulanye pilot · Compare fuli bird
satu	R	-	Motion, routes and position	climb (climber / object climbed). Summit not guaranteed. Target apex specified separately.							Related · satunya ladder
taka	N	-	Motion, routes and position	fall (falling object). Involves non-supportive descent. Does not require touching ground.							Maori taka
kila	N	-	Motion, routes and position	arrive (arriver). Endpoint in the context of arrival. Lomo supplements explicit destination.							Chatino (Zacatepec variety) kila
baya	N	-	Motion, routes and position	travel (traveler). Round trip not required. Separated from professional guide.							—
hehi	R	-	Motion, routes and position	enter (mover / target area). Crosses into an interior. Not necessarily staying there permanently.							Siona hehi · Related · labonhehi infected
dape	N	-	Motion, routes and position	path. A small path that can be walked along, distinguished from abstract path role.							—
deyu	R	-	Motion, routes and position	in front of (object / reference). According to the designated direction.							—
laso	R	-	Motion, routes and position	behind (object / reference). According to the designated direction.							—
late	e>e>e>p	-	Motion, routes and position	between (object / endpoint A / endpoint B). The two endpoints can be swapped under the same reference. Not necessarily the midpoint.							—
kehu	N	-	Motion, routes and position	center. The central area determined by a conventional standard.							—
fega	N	-	Motion, routes and position	surface. The outer area of an object.							—
piko	N	-	Motion, routes and position	top. The upper part of an object, distinguished from above an object.							Hawaiian piko
kapa	N	-	Motion, routes and position	boundary. The border of a separating area.							Hawaiian kapa
suye	R	-	Motion, routes and position	to the left of (object / reference). According to the designated observation viewpoint.							—
mele	R	-	Motion, routes and position	to the right of (object / reference). According to the designated observation viewpoint.							—
legi	R	-	Motion, routes and position	outside (object / reference). Located outside the boundary. The boundary point is not necessarily outside.							—
fofa	R	-	Motion, routes and position	surround (surrounder / central object). Forms a surrounding layout. Indicates position, does not require movement.							Two f sounds around a round o
tewi	N	-	Motion, routes and position	direction. A category of spatial direction, distinguished from position and movement.							Related · tewinbopo face up, tewinpati face down
pasa	N	-	Motion, routes and position	float (floating object). Remains suspended in a medium. Medium specified separately.							Tuyuca pa'sa
liki	N	-	Motion, routes and position	wander (roamer). Does not require a definite endpoint. Distinguished from traveling by route.							—
hake	N	-	Motion, routes and position	crawl (crawler). Does not require climbing onto an object. Distinguished from climbing.							—
mile	N	-	Motion, routes and position	jump (jumper). Spring up. Does not require overcoming an obstacle.							—
dema	N	-	Motion, routes and position	slide (slider). Not guaranteeing loss of control. Different from tripping.							—
sepa	N	-	Motion, routes and position	trip (experiencer). Fall due to imbalance from obstruction. Different from a simple trip.							—
puhi	N	-	Motion, routes and position	drown (experiencer). Have breathing obstructed due to immersion, does not imply death. Different from falling into water.							—
fesi	N	-	Motion, routes and position	choke (experiencer). State of obstruction. Does not imply death.							The hiss of obstructed breathing, Mandarin sī 嘶
sosa	N	-	Motion, routes and position	tremble (experiencer). Body shaking. Not limited to cold.							Teeth chattering, Mandarin duōsuo 哆嗦
musu	N	-	Motion, routes and position	speak softly (speaker). For the content of the same utterance use fohi with lume.							Rotuman musu
loyu	N	-	Motion, routes and position	scream (vocalizer). Emit a shrill cry, not specifying object.							—
piwa	N	-	Motion, routes and position	whistle (whistler). Does not require transmitting a signal. Separate from making sound with a whistle.							Thai phǐw (2) (pʰ→p, append a)
mete	N	-	Motion, routes and position	sneeze (experiencer). Have a sneeze. Does not require illness.							—
gilo	N	-	Motion, routes and position	vomit (experiencer). Actual vomiting. Distinguishing from feeling nauseous.							—
duse	N	-	Motion, routes and position	yawn (experiencer). Have a yawn. Does not guarantee drowsiness.							—
tewinbopo	N	-	Motion, routes and position	face up (direction). Facing a higher direction, does not require movement.							tewi direction + bopo rise
tewinpati	N	-	Motion, routes and position	face down (direction). Facing a lower direction, does not require movement.							tewi direction + pati descend
tewinmeka	R	-	Motion, routes and position	face toward (directional object / goal). Does not require arrival or movement.							tewi direction + meka go to
kapansegi	N	-	Motion, routes and position	end (terminus). The end of a linear or extended object.							kapa boundary + segi side
lasonsegi	N	-	Motion, routes and position	back side (surface). The side of an object facing backward, different from the back of a body.							laso behind + segi side
suwinloyo	N	-	Motion, routes and position	piece (part). A separable or discernible part from a whole, does not require being a functional component.							suwi part of + loyo object
feganfudo	R	-	Motion, routes and position	on the surface of (object / support). Touching its surface, does not require being located above it.							fega surface + fudo be located at
pikonfudo	R	-	Motion, routes and position	on top of (object / support). Located on the top and touching, different from just above.							piko top + fudo be located at
seginfudo	R	-	Motion, routes and position	to one side of (object / reference). Along one side of it, does not require contact.							segi side + fudo be located at
~~~

### B.39　The body（52）

~~~text
laga	N	-	The body	body (body). The entire biological body, not including text or organ meaning.							Hinuq laga
poli	N	-	The body	hand (hand). The distal end of the upper limb, not including the forearm.							Related · polinwe mobile phone, polinya computer mouse
kaki	N	-	The body	foot							Indonesian kaki · Related · kakinmubu toe
mipo	N	-	The body	head							—
fasa	N	-	The body	face (face). The facial area of the head, different from cheek.							English face
kaku	N	-	The body	cheek							Yavitero kaku
mata	N	-	The body	eye							Tongan mata · Hawaiian maka (k→t)
mimi	N	-	The body	ear							Japanese mimi
midi	N	-	The body	nose							—
buka	N	-	The body	mouth							Saramaccan búka · Spanish boca, transcribed boka (o→u)
buya	N	-	The body	blood							Forest Enets buja
buyandisi	N	-	The body	blood vessel, a channel for blood in the body							buya blood + disi tube
lafo	N	-	The body	artery, a vessel carrying blood away from the heart							Compare lufo vein
lufo	N	-	The body	vein, a vessel returning blood to the heart regardless of color							—
fala	N	-	The body	bone							Iraqw fara (ɾ→l)
lasi	N	-	The body	tongue							Kunza lasi
moyo	N	-	The body	heart							Swahili moyo
kimo	N	-	The body	liver							Japanese kimo
hota	N	-	The body	stomach, the digestive organ. Compare toma abdomen.							—
teko	N	-	The body	lung							—
mape	N	-	The body	kidney							Rapa Nui māpē
talu	N	-	The body	leg							—
kuwe	N	-	The body	neck							—
golu	N	-	The body	throat							Persian golu · Italian gola (a→u)
hisa	N	-	The body	knee							Japanese hiza (z→s)
keme	N	-	The body	tooth							Tocharian B keme
meye	N	-	The body	brain							Bashkir meje
dada	N	-	The body	chest							Indonesian dada
dosa	N	-	The body	back, the rear of the torso, distinct from the direction behind							Romanian dos (append a)
toma	N	-	The body	abdomen							Yaqui toma
lalu	N	-	The body	waist							Lak laˁlu
soke	N	-	The body	arm							Kunza soke
peha	N	-	The body	skin							Maori peha
goba	N	-	The body	wrist							—
mubu	N	-	The body	digit, one finger or toe							Related · polinmubu finger, kakinmubu toe
polinmubu	N	-	The body	finger (thumb / included)							poli hand + mubu digit of a limb
kakinmubu	N	-	The body	toe (big toe / included)							kaki foot + mubu digit of a limb
lula	N	-	The body	thumb (hand's big finger, distinct from big toe)							—
moge	N	-	The body	ankle							—
laya	N	-	The body	shoulder							Gurindji laja
hayo	N	-	The body	elbow							Bezhta hāyo
simi	N	-	The body	lip							Karata (Tokitin dialect) simi
kawi	N	-	The body	tears							—
limu	N	-	The body	sweat							—
lale	N	-	The body	wound (area of damage, distinct from injury event)							—
dafo	N	-	The body	palm							—
suwa	N	-	The body	muscle							—
hipu	N	-	The body	hip							English hip (ɪ→i, add u)
tume	N	-	The body	spine							—
kiba	N	-	The body	jaw							—
komu	N	-	The body	nerve							—
bugi	N	-	The body	fur							Chamalal bugi
~~~

### B.40　Time and cycles（21）

~~~text
guyo	N	-	Time and cycles	day (day / night cycle or calendar day object, boundary set by model convention)							Related · giwinguyo birthday, guyondudo date
hali	N	-	Time and cycles	daytime (local daytime period, not including the entire day / night cycle)							Indonesian hari (r→l) · Compare kose night
kose	N	-	Time and cycles	night (local nighttime period)							Cofán kose
pagi	N	-	Time and cycles	morning (period earlier in the day)							Indonesian pagi
fulo	N	-	Time and cycles	noon (noon determined by local convention)							Related · fulonmesi afternoon, fulonbahu lunch
mesi	N	-	Time and cycles	evening (period between day and night)							Related · fulonmesi afternoon, mesinbahu dinner
liwi	N	-	Time and cycles	week (calendar week, distinct from any continuous seven days)							li in Mandarin lǐbài and w in English week
sipu	N	-	Time and cycles	month (calendar month, distinct from moon file)							sipu month, pulu year. Both end in u
pulu	N	-	Time and cycles	year (year object in calendar, does not represent an arbitrary year duration)							The last beat of sipu month starts pulu year
towo	N	-	Time and cycles	season (discernible period in local annual cycle, does not require four seasons system)							—
faya	N	-	Time and cycles	spring (spring in local seasonal system, does not predetermine months)							Mandarin fāyá 发芽, sprout in spring
leto	N	-	Time and cycles	summer, / Local seasonal system's summer, no preset month							Serbo-Croatian leto
fowo	N	-	Time and cycles	autumn, / Local seasonal system's autumn, no preset month							faya spring and fowo autumn start with f
dibu	N	-	Time and cycles	winter, / Local seasonal system's winter, no preset snow							—
lomunseda	N	-	Time and cycles	hour, / A period of time lasting one hour. Duration value uses dili.							lomu clock + seda duration
fulonmesi	N	-	Time and cycles	afternoon, / A period of time from noon until before evening.							fulo noon + mesi evening
guyondudo	N	-	Time and cycles	date, / Value identifying a day in a calendar.							guyo day + dudo marker
tilanseda	N	-	Time and cycles	moment, / A very short period of time.							tila small + seda duration
meyunseda	N	-	Time and cycles	last a long time (example), / Measured by the usual time for this type of event.							meyu long + seda duration
potonseda	N	-	Time and cycles	last a short time (example), / Relative to the time scale in the context.							poto short + seda duration
sedanlama	N	-	Time and cycles	period, / A period of time between a start and end, not referring to a specific point within it.							seda duration + lama time interval
~~~

### B.41　Actions and changes（94）

~~~text
paho	R	-	Actions and changes	touch (contactee / object contacted). Contact has occurred. Does not require intention or perception.							—
sika	R	-	Actions and changes	hold (gripper / object held). Sustained control. Does not guarantee ownership.							Swahili -shika (ʃ→s)
tuku	e>e>e>p	-	Actions and changes	put (placer / object placed / target location). Placed in position. Does not require permanent staying in place.							Tongan tuku
tawa	R	-	Actions and changes	take (taker / item). Actively gaining control. Does not guarantee ownership.							Swahili -twaa (insert a)
maba	e>e>e>p	-	Actions and changes	bring (bringer / object brought / destination). Arriving at the destination. Different from hiki with direction.							Related · mabanbahu delivered meal, mabankila deliver
duwa	N	-	Actions and changes	change (thing changed). Undergoing change, direction unspecified. Target nature must be specified separately.							Aché duwa
laki	R	-	Actions and changes	acquire a status (subject / new identity or state object). Obtaining a referable identity or state. Nature change uses lakingohu, acquiring object uses lasa.							Acquire a new state, lakingohu become
koho	R	-	Actions and changes	select (selector / option selected). Making an actual choice. The set of alternatives is stated separately.							Hawaiian koho
pela	R	-	Actions and changes	release (releaser / originally controlled object). Actively ceasing control. Not equal to losing ownership.							—
tebu	R	-	Actions and changes	kick (kicker / object kicked). Requiring foot contact with an object. Kicking towards a target but not touching is stated separately.							Kazakh tebu
hasa	N	-	Actions and changes	breathe (breather). Does not require one complete cycle. One inhalation or exhalation must be stated separately.							An open-mouthed ha and a hiss of indrawn breath
fedi	R	-	Actions and changes	play (participant / game). Does not guarantee ending. If the game is not specified, silo can be filled.							—
pehi	R	-	Actions and changes	kill (killer / deceased). Death is established. Cause of death does not automatically equal intentional killing.							Marquesan pehi
kosanpehi	N	-	Actions and changes	Murderer in the case at hand, a person who intentionally and unlawfully killed someone.							kosa crime + pehi kill
kewa	N	-	Actions and changes	fight (combatant). Does not guarantee winning. Opponent is different from companion.							Mapudungun kewa
hika	R	-	Actions and changes	hit (striker or object hit / target). Must hit. Does not require intention.							Modern Hebrew hika
layu	R	-	Actions and changes	hunt (hunter / prey target). Does not guarantee capture. Concept item usable for species not yet found.							—
mobo	R	-	Actions and changes	push (pusher / pushed object). Does not guarantee displacement. Direction can add keba.							Aché mobo
kusu	R	-	Actions and changes	wash (washer / object to be washed). Does not guarantee cleanliness. Result can add safu.							Wayampi -kusu
futa	R	-	Actions and changes	wipe (wiper / surface or object). Does not guarantee stain removal. Removed item does not occupy the second slot.							Swahili -futa
tihi	R	-	Actions and changes	pull (puller / object to be pulled). Does not guarantee displacement. Tool is not preset.							—
folo	R	-	Actions and changes	keep safe (keeper / object kept). Assumes custody. Does not imply all items.							Related · ludanfolo trust, filanfolo save
liti	R	-	Actions and changes	pour (pourer / substance to be poured). Substance is poured out, no requirement for a full container. Target uses lomo.							Serbo-Croatian liti
muhi	R	-	Actions and changes	lose (loser / original object). Original relationship terminates. No requirement to know the whereabouts.							—
bita	R	-	Actions and changes	strike (striker / object struck). Active striking occurs, does not guarantee injury. Distinguishes hitting from the process of beating.							English biːt (iː→i, add a)
lulu	N	-	Actions and changes	shake (shaker / object to be shaken). Reciprocating motion. To make shake can be used as causative.							Tongan lulu
sele	R	-	Actions and changes	tie (tier / object to be tied). Forms restraint or connection. Rope tool adds fubu.							Seychelles Creole sele
kuli	N	-	Actions and changes	flow (flow animal). Flow occurs. Does not guarantee reaching the end point.							Basque 'kuri (r→l)
fifu	R	-	Actions and changes	rescue (rescuer / object to be rescued). Does not guarantee escape. Profession and single rescue are separate.							—
kego	R	-	Actions and changes	mix (mixer / overall material). Mixing begins, no requirement for uniformity. Mixture uses medo.							Chechen kēgo
mehu	N	-	Actions and changes	burn (burning object). Burning occurs. Does not guarantee complete burning.							—
domu	R	-	Actions and changes	hurt (harmer / victim). Suffers damage. Scope is broader than object damage.							—
fema	R	-	Actions and changes	protect (protector / object to be protected). Has defense, does not guarantee immunity from damage. General protection.							Related · femanhife care for, femansefu insurance
mawa	R	-	Actions and changes	hang (hanger / object to be hung). Puts the object in a suspended state. Hanging location is stated separately.							—
liko	R	-	Actions and changes	break (breaker / object to be broken). Structure fractures. Not limited to complete destruction.							—
lasa	R	-	Actions and changes	obtain (obainer / object obtained). Acquisition is established, source is open. Includes non-transfer methods.							Khwarshi lasa
kuya	R	-	Actions and changes	catch (catcher / object caught). Gains control. Does not guarantee long-term possession.							—
lipu	R	-	Actions and changes	steal (thief / object stolen). Takes without permission. Original owner is stated separately.							—
suba	R	-	Actions and changes	attack (attacker / attack target). Does not guarantee hitting. Distinguishes from causing harm.							—
fiwe	R	-	Actions and changes	win (winner / competition). Victory established. Opponent does not occupy second place.							—
lofe	R	-	Actions and changes	wear (wearer / clothing). In a state of wearing. Entering this state is described elsewhere.							—
pohe	R	-	Actions and changes	create (creator / created thing). Requires beginning to exist. Differs from making process. Can create organizations.							Related · wenpohe generate, hubanpohe register
bafi	N	-	Actions and changes	turn (rotating object). Undergoes rotation. Does not require rolling displacement.							—
tega	R	-	Actions and changes	sew (sewer / sewn object). Processes clothing or parts. Does not guarantee completion.							Ingush tega
meya	R	-	Actions and changes	lift (raiser / raised object). The raised object moves upwards, including supporting action. Differs from arbitrary upward movement.							—
tamo	R	-	Actions and changes	press (presser / pressed object). Does not guarantee deformation. Differs from sliding.							—
hasu	R	-	Actions and changes	cover (coverer / covered object). Forms a covering. Does not guarantee complete coverage.							Kannada haːsu (aː→a)
kihi	e>e>e>p	-	Actions and changes	connect (connector / endpoint A / endpoint B). A connection has been formed. The two endpoints are parallel. Direction is described elsewhere.							Related · katankihi consonant, kihinbola tennis
sape	R	-	Actions and changes	prevent (preventer / intended event). The intended event did not happen. Use the event description or kahe content. Do not extract the unhappened instance.							Related · hubansape block, doyensape traffic jam
deto	R	-	Actions and changes	rub (rubber / rubbed object). Does not guarantee surface change. Add contact medium separately.							—
sopi	R	-	Actions and changes	twist (operator / twisted object). Applies twisting. Does not guarantee breakage. Not limited by rotation angle.							—
semu	R	-	Actions and changes	count (counter / object set to be counted). Performs counting. Does not directly return a cardinal number.							—
sama	e>e>e>p	-	Actions and changes	compare (comparator / object A / object B). Performs comparison. Does not deduce any size or order.							English same
muso	R	-	Actions and changes	control (manipulator / controlled object). Has an operation behavior. Does not guarantee expected result. Differs from mere use.							—
hama	R	-	Actions and changes	damage (damager / object). Integrity or function is damaged. Does not necessarily break.							English harm (ɑː→a, add a)
lebe	R	-	Actions and changes	Mean or stand for (expression or sign / meaning). Makes no claim of truth. Use dele for acting on someone’s behalf.							—
fiha	e>e>e>p	-	Actions and changes	explain (explainer / explanation content / audience). Explanation is established. Does not guarantee understanding. Proposition restatement uses somo.							Related · fihanya example, heyanfiha prove
paga	e>e>e>p	-	Actions and changes	pay (payer / paid amount / recipient). Payment is established. Does not guarantee full settlement. Price is described elsewhere.							Yavitero paga · Recall English pay
fidu	R	-	Actions and changes	decide (decider / matter). A decision is reached. Does not guarantee execution.							—
foba	R	-	Actions and changes	lead (leader / led object). Does not guarantee arrival. The destination is described elsewhere.							—
sata	R	-	Actions and changes	reside (resident / residence). Having a living place, no requirement for current presence. Different from a temporary stay.							Romanian sta (insert a) · Related · satanyo apartment
sige	R	-	Actions and changes	follow (follower / object followed). No guarantee of catching up. Route is stated separately.							Otomi sige
fahi	R	-	Actions and changes	separate (separator / whole or group to be separated). At least partial separation. Output of each part is stated separately.							Tongan fahi
bopo	N	-	Actions and changes	rise (ascending object). Increase in altitude. No requirement for a lifter.							English pop up
pati	N	-	Actions and changes	descend (descending object). Decrease in altitude. Not limited to free fall.							Colorado paʰ'ti-
fumu	N	-	Actions and changes	explode (exploding object). Explosion occurs. No guarantee of target damage.							—
suki	R	-	Actions and changes	pick up (picker / picked object). Picking up from original location. Not equal to acquiring ownership.							—
hufi	R	-	Actions and changes	hug (hugger / huggable object). No guarantee of reciprocal hug. Not automatically exchanged.							Otomi hu̲fi
lahe	R	-	Actions and changes	refuse (refuser / offered object). Refusing this reception. Not acquired if not offered later.							—
gela	R	-	Actions and changes	swallow (swallower / swallowed object). Swallowing is established. Not limited to food.							Bengali ɡela
lehu	R	-	Actions and changes	squeeze (presser / squeezed object). No guarantee of something being squeezed out. Output object is stated separately.							—
tudu	N	-	Actions and changes	hurry (actor). Has urgency, no guarantee of fast speed. Different from mabi.							Páez tudu-
fusi	R	-	Actions and changes	flee (escapee / source location). Leaving the source, no guarantee of final safety. Compared to haye, includes motive of evasion.							Saramaccan fusí
hole	R	-	Actions and changes	chase (chaser / chased object). No guarantee of catching up. Different from follow.							Yuwana hole
mame	R	-	Actions and changes	defend (defender / object defended). Taking defensive action against a threat, no guarantee of holding.							—
mofa	R	-	Actions and changes	imitate (imitator / prototype). No guarantee of realism. Copying finished product uses hafo.							Mandarin 模仿 (drop final ŋ)
kipo	N>N	-	Actions and changes	Imitation (model class / item). Made to imitate that kind. No particular original is required. It may also be a member of the class.							Cue · English copy
toki	N	-	Actions and changes	dive (diver). Entering underwater. No requirement for long stay.							—
seso	R	-	Actions and changes	weave (weaver / fabric). Quantify unfinished fabric inside the progressive. Use misu for the yarn.							—
dali	R	-	Actions and changes	bake (baker / heat-exposed ingredient). Implementing baking, no guarantee of being fully cooked. Different from general cooking.							Takia -dali
tohe	N	-	Actions and changes	melt (melting object). Undergoing solid-liquid change. No requirement for complete melting.							—
fuwi	N	-	Actions and changes	boil (boiling object). Undergoing boiling process. No requirement for drying out.							—
sede	e>e>e>p	-	Actions and changes	lend (lender / lent object / borrower). Limited to successful handover and expected return. Permission to borrow does not necessarily mean delivery.							Seychelles Creole sede
moha	R	-	Actions and changes	earn (earner / earned reward). Having acquired qualification for reward. No guarantee of account credit.							—
muhu	e>e>e>p	-	Actions and changes	owe (debtor / debt / creditor). Unfulfilled obligation. Does not imply payment.							—
miwo	e>e>e>p	-	Actions and changes	exchange (exchanger / other party / item given). This exchange is established, third item from first person perspective. The received item must be independently expressible.							—
sasu	R	-	Actions and changes	employ (employer / employee). Employment relationship established. Does not guarantee paid wages.							Related · sasunye employer
liha	R	-	Actions and changes	warn (warner / warned party). Does not guarantee compliance. Risk content stated separately.							—
fati	R	-	Actions and changes	do (actor / object acted upon). Perform a certain action, without specifying method or result.							fa and t in English fact, something done
fatinleso	N	-	Actions and changes	mistake. Action or result that does not meet the current goal or standard, does not imply malice.							fati do + leso bad
pedonfati	R	-	Actions and changes	prepare (preparer / object prepared). Take action for subsequent use, does not require readiness.							pedo intend + fati do
duwangohu	N	-	Actions and changes	situation. Something that actually happens or is established, including non-human events.							duwa change + gohu state
lakingohu	N>e>p	-	Actions and changes	become (property / experiencer). Change from not having a property to having it, distinct from acquiring an object.							laki acquire a status + gohu state
duwansehe	R	-	Actions and changes	happen to (event / subject). Does not presuppose damage or intent.							duwa change + sehe theme
~~~

### B.42　Language, knowledge and culture（57）

~~~text
pofu	e>e>e>p	-	Language, knowledge and culture	show (displayer / object displayed / audience). Make an object observable. Does not guarantee being seen.							Related · hubanpofu publish
pofa	e>e>e>p	-	Language, knowledge and culture	send (sender / item sent / intended recipient). Sending is established, does not guarantee delivery. Does not automatically imply pawa.							Related · pofanye courier, mekinpofa send a message
duhe	N	-	Language, knowledge and culture	letter							Related · hubanduhe email, duhenfudo email address
sema	N	-	Language, knowledge and culture	speak (speaker). Does not specify content. Use lume for direct speech, sewi for reported speech.							Swahili -sema · Recall Mandarin「说嘛」
miso	N	-	Language, knowledge and culture	draw (painter). Use hiso or add theme sehe to the original instance for what is painted, use medo for the actual act of painting.							—
hiso	R	-	Language, knowledge and culture	depict (artist / subject). Count quantified subjects inside the depiction. An identified object can be a model. Shares a drawing instance with miso. Completion is not required.	logic	relate(@miso($1),@sehe,$2)	hefa				Shares its last syllable with miso draw
tuha	N	-	Language, knowledge and culture	image							Mandarin 图画 (tʰ→t, x→h, ua→a) · Related · tuhanyo cinema
guku	N	-	Language, knowledge and culture	statue. Counted as an independent sculpture, distinct from the object depicted.							—
fisu	N	-	Language, knowledge and culture	story							—
fobi	e>p>p	-	Language, knowledge and culture	In the story (narrative / content). The content holds within the narrative. Its truth outside the story is left open.							Cue · English fable
kisi	N	-	Language, knowledge and culture	pray (prayer). Does not guarantee fulfillment. Object and wish stated separately.							—
suso	N	-	Language, knowledge and culture	game. Game activity, game rule system specified separately.							Related · lagansuso sport, susonfiwe competition
lupe	N	-	Language, knowledge and culture	news							—
mosu	N	-	Language, knowledge and culture	dance (dancer). Does not require performance. Dance work requires a separate concept.							—
siko	N	-	Language, knowledge and culture	lie (speaker). Speaker has intent to mislead, does not guarantee belief from the other party. Unintentional mistake stated separately.							Rotuman siko
peyo	N	-	Language, knowledge and culture	music							Related · peyonye musician, peyonmesa piano
fifa	N	-	Language, knowledge and culture	science							—
hufa	R	-	Language, knowledge and culture	study (researcher / subject of research). Systematic investigation, does not guarantee conclusion.							—
pume	N	-	Language, knowledge and culture	theory							—
mapu	R	-	Language, knowledge and culture	calculate (calculator / item). Perform calculation. Does not guarantee correctness, use the math module for numerical functions.							Related · mapunwe computer
pawa	R	-	Language, knowledge and culture	receive (receiver / received object). Requires reception from a single transmission. Differentiates from planned reception role koka.							Related · pawanmowi receipt, paganpawa refund
dewa	N	-	Language, knowledge and culture	deity, counted as an individual within relevant belief systems. Dictionary does not assert existence.							Indonesian déwa · Related · hulundewa fairy
loho	N	-	Language, knowledge and culture	system							Related · hekonloho software, hubanloho platform
sita	N	-	Language, knowledge and culture	poem							—
mibi	N	-	Language, knowledge and culture	melody							—
dobo	N	-	Language, knowledge and culture	drum							Selice Romani dobo
diyo	N	-	Language, knowledge and culture	flute							Mandarin dí 笛, flute, and yōu 悠, lingering
sowe	N	-	Language, knowledge and culture	violin							—
fuso	N	-	Language, knowledge and culture	guitar							—
habu	N	-	Language, knowledge and culture	joke							—
degu	N	-	Language, knowledge and culture	chat (speaker). Does not require consensus on the topic. Does not limit message credibility.							Related · degunwe chatbot, hubandegu chat online
ladu	N	-	Language, knowledge and culture	opinion							Related · mekinladu comment
duta	N	-	Language, knowledge and culture	warning sign							—
sabu	e>e>e>p	-	Language, knowledge and culture	accuse (accuser / accused / accused action). Does not guarantee accusation truth. Use kahe when the proposition content is the object.							—
moye	e>e>e>p	-	Language, knowledge and culture	persuade (persuader / opponent / action content). Opponent has agreed, execution is not guaranteed. Cannot be used directly if persuasion fails.							—
dase	R	-	Language, knowledge and culture	punish (punisher / punished). Punishment has been implemented. No presumption of guilt.							—
soga	R	-	Language, knowledge and culture	deceive (deceiver / deception object). Takes misleading action, does not automatically imply belief. Can be non-verbal.							—
miyu	R	-	Language, knowledge and culture	ignore (subject / matter). Did not give due attention. Not equal to not perceiving.							—
mihe	R	-	Language, knowledge and culture	complain (complainant / object of complaint). Does not require the other party to handle. The listener states otherwise.							—
towa	e>e>e>p	-	Language, knowledge and culture	argue (arguer / opponent / topic). Does not guarantee consensus. When limited to the same argument, participants can interchange perspectives.							—
samonfifa	N	-	Language, knowledge and culture	mathematics, the discipline studying numbers, structures, space, etc.							samo number + fifa science
sahanmuwe	N	-	Language, knowledge and culture	history, events that happened in the past and related accounts.							saha old + muwe record
peyonmesa	N	-	Language, knowledge and culture	piano, an instrument that produces sound by striking strings via a keyboard, including electric pianos simulating this instrument.							peyo music + mesa table
peyonye	N	-	Language, knowledge and culture	musician, a person who creates or performs music.							peyo music + ye person
peyonfufi	N	-	Language, knowledge and culture	concert, an activity for the audience to appreciate live music.							peyo music + fufi meet
sitanye	N	-	Language, knowledge and culture	poet, a person who creates poetry.							sita poem + ye person
tuhanyo	N	-	Language, knowledge and culture	cinema, a place where films are projected to an audience.							tuha image + yo room
kobuntuha	R	-	Language, knowledge and culture	imagine (imaginer / imagined content), the target may not exist in reality.			hefa				kobu think + tuha image
toyanmoho	N	-	Language, knowledge and culture	magic, a power or art beyond ordinary natural laws in a story							toya idea + moho strength
toyanye	N	-	Language, knowledge and culture	magician, a character who practices magic							toya idea + ye person
hulundewa	N	-	Language, knowledge and culture	fairy, a spirit in tales often associated with nature							hulu leaf + dewa deity
lesondewa	N	-	Language, knowledge and culture	demon, an evil supernatural being in religion or fiction							leso bad + dewa deity
kakinbola	N	-	Language, knowledge and culture	football (soccer), a team sport played mainly by kicking a ball							kaki foot + bola ball
kihinbola	N	-	Language, knowledge and culture	tennis, a racket sport played across a net							kihi connect + bola ball
lidanbola	N	-	Language, knowledge and culture	cricket, a team sport involving batting and runs between wickets							lida wood + bola ball
lagansuso	N	-	Language, knowledge and culture	sport, physical activity for exercise, competition or recreation							laga body + suso game
susonfiwe	N	-	Language, knowledge and culture	contest under agreed rules							suso game + fiwe win
~~~

### B.43　Materials（29）

~~~text
lida	N	-	Materials	wood, processed or unprocessed							Khwarshi (Khwarshi dialect) lida
pasi	N	-	Materials	kind of material. Count kinds separately from portions.							—
mafe	N	-	Materials	metal, distinguished from the general category pasi							Fe, the symbol for iron
mute	N	-	Materials	gold							Dargwa (Kubachi dialect) mute
besi	N	-	Materials	iron							Indonesian besi
seke	N	-	Materials	steel							—
deya	N	-	Materials	gas							Related · hasandeya oxygen, molandeya vapor
gowo	N	-	Materials	solid							—
mola	N	-	Materials	liquid							Related · molanmafe tin, molandeya vapor
fato	N	-	Materials	fat							English fat (æ→a, append o) · Related · lolanfato cooking oil
hoha	N	-	Materials	hair							Bagvalal hoha
disi	N	-	Materials	tube, tubular object, distinguish tube contents							Related · buyandisi blood vessel
mepe	N	-	Materials	alcohol							Related · dehinmepe fruit wine, hatunmepe grain liquor
feki	N	-	Materials	coal							—
hawo	N	-	Materials	atom, counted as particles, distinguish element type							—
lusa	N	-	Materials	chemical substance, counted by substance type or sample							Related · lusanhusa acid, domunlusa poison
suhi	N	-	Materials	clay							—
hasandeya	N	-	Materials	oxygen, molecular oxygen usually supplied for respiration, not all of the air.							hasa breathe + deya gas
hatinpasi	N	-	Materials	rubber, natural or synthetic material with rubber elasticity.							hati flexible + pasi material category
luyansiha	N	-	Materials	diamond (gemstone). Not a general term for all hard stones.							luya hard + siha stone
pamenmafe	N	-	Materials	copper (metal element). Cu.							pame red + mafe metal
sogonmafe	N	-	Materials	silver (metal element). Ag.							sogo white + mafe metal
gelonmafe	N	-	Materials	brass (alloy). Primarily an alloy of copper and zinc.							gelo yellow + mafe metal
molanmafe	N	-	Materials	tin (metal element). Sn.							mola liquid + mafe metal
molandeya	N	-	Materials	vapor (gas state of matter). e.g., water vapor.							mola liquid + deya gas
lusanhusa	N	-	Materials	acid (substance with acidic properties). Does not require edibility or perceptible sour taste.							lusa chemical substance + husa sour
domunlusa	N	-	Materials	poison (substance). Substance capable of poisoning a biological organism under certain doses and exposure conditions.							domu hurt + lusa chemical substance
sulenduli	N	-	Materials	smoke (mixture of suspended particles). Mixture of suspended particles produced by processes like combustion.							sule air + duli dust
mayenbama	N	-	Materials	energy (physical quantity). Not limited to the motive source for a certain movement.							maye driving force + bama has a magnitude of
~~~

### B.44　Transportation（12）

~~~text
sodu	N	-	Transportation	vehicle (conveyance). Designed for transporting people and goods, accompanying the load during operation.							Transport, first vowel o
doye	N	-	Transportation	land vehicle (land vehicle). Land vehicle, not limited to automobiles.							Transport, first vowel o
tukendoye	N	-	Transportation	car (self-propelled road vehicle). Self-propelled vehicle for roads, distinct from general carts.							tuke engine + doye land vehicle
lowe	N	-	Transportation	train (entire train). Counted as the whole train, distinct from carriages.							Related · gidenlowe subway
bote	N	-	Transportation	boat (watercraft). Type of vessel for navigating on water, no engine required.							Spanish bote · transport, first vowel o · Recall English boat
fulansodu	N	-	Transportation	aircraft (flying apparatus). Flying apparatus designed for aerial transport.							fula fly + sodu vehicle
fulansodunwa	N	-	Transportation	airport (place). Place equipped for aircraft take-off and landing, with corresponding facilities.							fulansodu aircraft + wa place
didu	N	-	Transportation	wheel (wheel-shaped component). Wheel-shaped component that can rotate around an axle.							Karata didu
kedu	R	-	Transportation	drive or pilot (driver / vehicle). Arrival remains open. Use gupa for the occupation.							—
sihu	R	-	Transportation	ride (rider / mount or vehicle). The rider need not control it.							—
guha	N	-	Transportation	track (facility). Facility for guiding a vehicle along a line.							—
tuke	N	-	Transportation	engine (device). Device that converts energy into mechanical power.							Related · tukendoye car
~~~

### B.45　Care（2）

~~~text
leku	N	-	Care	medicine (substance or preparation). Substance or preparation used for prevention or treatment, effectiveness not guaranteed.							Old Church Slavonic lěkŭ
femanhife	R	-	Care	care for (caregiver / person cared for). Attend to everyday or health needs.							fema protect + hife help
~~~

### B.46　Uses, materials and occupations（4）

~~~text
giyo	N>e>p	-	Uses, materials and occupations	designed for (activity property / implement or facility). Intended use, whether or not actually used.							giyo for what a tool does, suta for what a container holds
suta	N>e>p	-	Uses, materials and occupations	designed to hold (content property / container). The container may be empty.							suta for what a container holds, giyo for what a tool does
mahi	N>e>p	-	Uses, materials and occupations	main material (material property / product). The product is made primarily of this material. Origin is unspecified.							ma in material. Name the material before the product
gupa	N>e>p	-	Uses, materials and occupations	practice professionally (activity property / practitioner). Describes a professional duty, independent of current activity.							—
~~~

### B.47　Society（39）

~~~text
memo	N	-	Society	social rule							Related · katanmemo grammar, bifonmemo evidence
fali	N	-	Society	law							Mandarin 法律 (y→i) · Related · falinye police officer
lusu	N	-	Society	country, political community, distinct from territory or government (N)							Related · fofunlusu republic, lusunfewe capital city
figo	N	-	Society	government, the entire institution exercising governance functions (N)							Related · figonpihu parliament
gehi	N	-	Society	run a business (operator). Profit remains open. Specify the company separately.							—
labo	N	-	Society	disease category, Counted by disease type, distinct from case and patient.							—
mase	N	-	Society	sentence, Language unit, distinct from propositional content.							—
losi	N	-	Society	lesson							—
siwa	N	-	Society	toilet, Excremental facility or dedicated place, not requiring a private room.							—
miku	N	-	Society	careful (actor). A tendency to exercise caution, without a guarantee of safety.							—
sofa	N	-	Society	gift, Counted by gifted item, distinct from gifting event.							—
kosa	N	-	Society	crime							Iraqw kosa
lolo	N	-	Society	pay							—
keyo	N	-	Society	tax							—
dike	N	-	Society	tradition							—
giya	N	-	Society	accident							—
teli	N	-	Society	crowd, A group of people gathered in one place, not requiring organizational status.							Bezhta teli
mofi	N	-	Society	battle, A single military operation in a war.							—
poyu	N	-	Society	religion							Related · poyunwa place of worship, poyunye clergy member
sedo	N	-	Society	society, The entire group of people with continuous social ties.							—
falinye	N	-	Society	police officer, Person performing public security duties according to law, not general legal profession.							fali law + ye person
falinpihu	N	-	Society	police force, Institution undertaking public security functions.							fali law + pihu group
falinsudi	N	-	Society	legal proceedings, Procedure for handling cases according to law.							fali law + sudi court
lelinluwa	N	-	Society	neighbor, Person living near one's residence.							leli home + luwa near
fetunbala	N	-	Society	schoolchild, Child receiving school education.							fetu school + bala child
mamonye	N	-	Society	employee, Person working for an employer.							mamo work + ye person
sasunye	N	-	Society	employer, Party employing others to work.							sasu employ + ye person
bimunhifenye	N	-	Society	nurse, Person whose duty is to care for patients, including nurses.							bimu ill + hife help + ye person
pilonyo	N	-	Society	examination room, where medical staff see patients							pilo treat + yo room
fetunyo	N	-	Society	classroom, a room for teaching							fetu school + yo room
bukunwa	N	-	Society	library, an institution or place organizing books for reading or borrowing							buku book + wa place
sodunye	N	-	Society	passenger, excluding the driver on duty							sodu vehicle + ye person
fulanye	N	-	Society	pilot, a person who flies an aircraft							fula fly + ye person
halankihi	N	-	Society	intersection, where two or more roads meet or cross							hala road + kihi connect
halanposa	N	-	Society	traffic light, signaling whether to proceed or stop							hala road + posa light
sodunwa	N	-	Society	parking lot, an area designated for parking							sodu vehicle + wa place
satanyo	N	-	Society	apartment, a self-contained home within a building							sata reside + yo room
mupanwa	N	-	Society	campsite, a place for temporary stays							mupa tent + wa place
haminpihu	N	-	Society	queue, a line of people waiting for passage or service in turn							hami stand + pihu group
~~~

### B.48　Institutions（27）

~~~text
dafa	N	-	Institutions	university, an institution of higher education							Mandarin dà 大 in university and fǎ 法 in law
foha	N	-	Institutions	bank, the financial institution as distinct from its branches							—
fipa	N	-	Institutions	company, a formally organized business entity							—
koso	N	-	Institutions	prison, the institution as distinct from a cell							Kanuri kósò
fofu	N	-	Institutions	election							—
bopi	N	-	Institutions	president, the person holding the office							—
femo	N	-	Institutions	minister, the person in charge of a department							—
fume	N	-	Institutions	emperor, the holder of imperial office							Related · fumenlema king, fumenmiya queen
pete	N	-	Institutions	justice, an evaluative principle requiring explicit criteria for counting							—
goye	N	-	Institutions	medal, the physical award as distinct from the honor							—
lamu	N	-	Institutions	reward							—
ludi	N	-	Institutions	theft							—
liye	N	-	Institutions	fraud							—
hapo	N	-	Institutions	war, the entire conflict as distinct from a single battle							—
sefu	N	-	Institutions	treaty							Related · kalansefu contract, femansefu insurance
fofunlusu	N	-	Institutions	republic, a polity whose head of state does not succeed by hereditary monarchy							fofu election + lusu country
figonpihu	N	-	Institutions	parliament, a legally constituted legislative or deliberative body							figo government + pihu group
fumenlema	N	-	Institutions	king, male monarch.							fume emperor + lema man
fumenmiya	N	-	Institutions	queen, female monarch.							fume emperor + miya woman
fumenbuwo	N	-	Institutions	palace, a palace where a monarch works or resides.							fume emperor + buwo house
sudinye	N	-	Institutions	judge, a person who tries and rules on cases according to law.							sudi court + ye person
falinhifenye	N	-	Institutions	lawyer, a person who provides legal services to parties according to law.							fali law + hife help + ye person
poyunwa	N	-	Institutions	place of worship, a place used for collective worship, prayer, or religious ceremonies.							poyu religion + wa place
poyunye	N	-	Institutions	clergy member, a person who holds a religious office.							poyu religion + ye person
lusunfewe	N	-	Institutions	capital city, the legally or practically central government location of a country.							lusu country + fewe city
satansite	N	-	Institutions	village, a rural settlement usually of a smaller scale.							sata reside + site town
kosonye	N	-	Institutions	prisoner, a person confined in a prison.							koso prison + ye person
~~~

### B.49　Household items（26）

~~~text
kadi	N	-	Household items	bell, an object that can make a ringing sound, distinguish sound							Related · mekinkadi notification
lilu	N	-	Household items	lamp, lighting fixture, distinguish light posa							—
saya	N	-	Household items	skirt, skirt-type clothing							Negerhollands saya
soti	N	-	Household items	shirt, shirt-type upper garment							Rotuman soti
gute	N	-	Household items	coat, clothing worn over other clothes							—
tefe	N	-	Household items	plate. A shallow and wide container for holding things.							—
lota	N	-	Household items	blanket. Woven goods used for covering or keeping warm.							—
migo	N	-	Household items	brick. A molded building block.							—
kola	N	-	Household items	fence. A barrier or railing structure used to separate or enclose an area.							Guaraní kora (r→l)
tula	N	-	Household items	mask. An item used to cover or decorate the face.							Related · bukantula face mask
dubi	N	-	Household items	wire. A continuous piece of metal material.							—
dotu	N	-	Household items	button. A component used to fasten clothing.							—
boho	N	-	Household items	helmet. Equipment used to protect the head.							Otomi boho
hame	N	-	Household items	coin. A unit counted by piece, regardless of face value.							—
dilo	N	-	Household items	flag							—
teso	N	-	Household items	calendar							—
mupa	N	-	Household items	tent. A shelter that can be set up and taken down.							Related · mupanwa campsite
somanmowi	N	-	Household items	page. A single sheet of a book.							soma read + mowi paper
bukantula	N	-	Household items	face mask, covering mouth and nose for protection or hygiene.							buka mouth + tula mask
lagangesu	N	-	Household items	body temperature, the temperature of the body.							laga body + gesu temperature
sesingafi	N	-	Household items	refrigerator, equipment used to preserve food and other items using low temperature.							sesi fresh + gafi box
kusunwe	N	-	Household items	washing machine, machine used for washing clothes.							kusu wash + we machine
lomunya	N	-	Household items	wristwatch, timer worn on the wrist.							lomu clock + ya tool
lokanya	N	-	Household items	key, object specifically used for opening locks.							loka lock + ya tool
lalanposa	N	-	Household items	lightning, light produced by discharge during a thunderstorm.							lala sky + posa light
lalantope	N	-	Household items	thunder, sound caused by discharge during a thunderstorm.							lala sky + tope sound
~~~

### B.50　Crafts and technology（38）

~~~text
kube	N	-	Crafts and technology	battery, unit of power supply. Battery group has separate boundaries.							Related · kubenfalo charge
fowi	N	-	Crafts and technology	screw, fastener with external threads.							—
bipu	N	-	Crafts and technology	blade, cutting edge of a tool, not referring to the entire tool.							—
fihi	N	-	Crafts and technology	sail, component used to propel a boat using wind power.							—
gulu	N	-	Crafts and technology	hinge, connecting piece that allows rotation around an axis.							—
goli	N	-	Crafts and technology	pump, mechanical device for transporting fluid.							—
liso	N	-	Crafts and technology	cable, counted as an independent connection or load-bearing cable section.							Related · tisenliso power cord
lawe	R	-	Crafts and technology	print (printer / original manuscript or content). Print. Does not guarantee completion. Printed sheets use medo.							—
hafo	R	-	Crafts and technology	copy (copier / original document). Requires obtaining a duplicate. Duplicates use medo.							Related · filanhafo back up
sote	R	-	Crafts and technology	scan (scanner / scanning source). Perform scanning. Does not guarantee file generation. Scanned items use medo.							—
muwe	R	-	Crafts and technology	record (recorder / recorded content). Leave a record. Does not guarantee the truthfulness of the content. Saved records use medo.							Related · muwenpihu list, muwensoma verify
sisa	e>e>e>p	-	Crafts and technology	inject (injector / injecting substance / target body). Content enters the target body. Does not guarantee complete injection.							—
kome	R	-	Crafts and technology	polish (grinder / workpiece). Surface processing. Does not guarantee smoothness. Sand and stone use fubu.							—
tewe	R	-	Crafts and technology	carve (sculptor / base material). Processing the base material. Does not guarantee the finished product. Statues use medo.							—
sibi	R	-	Crafts and technology	grind (grinder / raw material). Undergoing pulverization. Does not limit particle size. Powders use medo.							—
sudu	R	-	Crafts and technology	drill (driller / base material). Drilling process. Does not require penetration. Holes use medo.							—
faga	R	-	Crafts and technology	design (designer / design goal). Quantifying the goal within the design plan. Does not require the physical object to exist or be completed.			hefa				—
fodo	N	-	Crafts and technology	experiment							—
labanwe	N	-	Crafts and technology	radio receiver, equipment that receives radio broadcasts and restores sound.							laba wave + we machine
labantope	N	-	Crafts and technology	radio broadcast, audio program or activity transmitted to the public via radio waves.							laba wave + tope sound
posantuha	N	-	Crafts and technology	photograph, including digital photos.							posa light + tuha image
tuhanya	N	-	Crafts and technology	camera, a device for still or moving images							tuha image + ya tool
tuhanfati	R	-	Crafts and technology	take a picture (Photographer / Subject). The resulting image using medo.							tuha image + fati do
posanwe	N	-	Crafts and technology	television set, a device for receiving and playing programs							posa light + we machine
lusanloyo	N	-	Crafts and technology	plastic, a moldable polymer material							lusa chemical substance + loyo object
tisenya	N	-	Crafts and technology	charger, a device for supplying power to recharge a battery or device							tise electricity + ya tool
kubenfalo	R	-	Crafts and technology	charge (Operator / Device or battery). Supplement electrical energy to it, not guaranteeing a full charge.							kube battery + falo fill
tisenmaye	N	-	Crafts and technology	electrical energy, as supplied by a power source							tise electricity + maye driving force
tisenlaba	N	-	Crafts and technology	electromagnetic wave, distinct from water waves.							tise electricity + laba wave
dikinya	N	-	Crafts and technology	shovel, for digging or moving material							diki dig + ya tool
kotinya	N	-	Crafts and technology	scissors, with two blades moving against each other							koti cut + ya tool
bitanya	N	-	Crafts and technology	hammer, a tool for striking							bita strike + ya tool
satunya	N	-	Crafts and technology	ladder, a climbing device with rungs							satu climb + ya tool
meyunya	N	-	Crafts and technology	ruler, for measuring length or drawing straight lines							meyu long + ya tool
tilanmatanya	N	-	Crafts and technology	microscope, optical or otherwise							tila small + mata eye + ya tool
molanbama	R	-	Crafts and technology	has a capacity of (Container or space / Volume quantity). Expressed in a designated unit of volume.							mola liquid + bama has a magnitude of
molanbamanloyo	N	-	Crafts and technology	liter, one liter equals one cubic decimeter. Counted as a unit object, not a numeral operator.							mola liquid + bama has a magnitude of + loyo object
dowenhala	N	-	Crafts and technology	mile, the international mile, whose value can be converted to meters.							dowe far from + hala road
~~~

### B.51　Meals and daily routines（35）

~~~text
sisi	N	-	Meals and daily routines	butter							—
muka	N	-	Meals and daily routines	flour							Lower Sorbian muka
lomi	N	-	Meals and daily routines	sauce							—
kisu	N	-	Meals and daily routines	cheese							Tarifiyt Berber kisu
leya	N	-	Meals and daily routines	lemon							—
sugo	N	-	Meals and daily routines	citrus fruit							—
kigi	N	-	Meals and daily routines	vinegar							—
sohu	N	-	Meals and daily routines	cherry							—
lipo	N	-	Meals and daily routines	pineapple							—
haho	N	-	Meals and daily routines	mushroom, not classified as a plant.							—
tako	N	-	Meals and daily routines	tobacco							Colorado tako
fewo	N	-	Meals and daily routines	candy, confection, distinct from sugar material suka							—
fiho	N	-	Meals and daily routines	cooking pot, utensil for holding and heating ingredients during cooking							—
gewe	N	-	Meals and daily routines	drawer, pull-out storage component, distinct from whole cabinet							—
gepi	N	-	Meals and daily routines	curtain, curtain-like object covering a window							—
hasi	N	-	Meals and daily routines	carpet, carpet-like product laid on the floor							—
tedi	N	-	Meals and daily routines	bench, long seating furniture, without specified number of occupants							—
lahu	N	-	Meals and daily routines	mirror, object that reflects images							—
guho	N	-	Meals and daily routines	comb, utensil for arranging hair with teeth							—
foku	N	-	Meals and daily routines	fork, utensil for picking up food with tines							Japanese フォーク · English fork (o̞ː→o, ɯ→u)
paginbahu	N	-	Meals and daily routines	breakfast, meal usually eaten in the morning after waking up.							pagi morning + bahu meal
fulonbahu	N	-	Meals and daily routines	lunch, meal around noon.							fulo noon + bahu meal
mesinbahu	N	-	Meals and daily routines	dinner, meal eaten in the evening or at night.							mesi evening + bahu meal
lolanbime	N	-	Meals and daily routines	vegetable, plant or part of a plant used as food.							lola cook + bime plant
saminloti	N	-	Meals and daily routines	cake, pastry baked from batter, etc.							sami sweet + loti bread
dehinmepe	N	-	Meals and daily routines	fruit wine, alcoholic beverage made from fermented fruit.							dehi fruit + mepe alcohol
hatunmepe	N	-	Meals and daily routines	grain liquor, alcoholic beverage brewed from grains.							hatu grain + mepe alcohol
lolengamo	N	-	Meals and daily routines	ice cream, frozen and churned sweet food, containing non-dairy products.							lole ice + gamo milk
gamonfato	N	-	Meals and daily routines	cream, fatty part separated from milk.							gamo milk + fato fat
lagankusu	N	-	Meals and daily routines	bathe, activity of washing the body.							laga body + kusu wash
kakinlopa	N	-	Meals and daily routines	shoe, outer covering worn to protect the feet.							kaki foot + lopa clothing
kakintepa	N	-	Meals and daily routines	sock, knitted or woven item worn on the feet.							kaki foot + tepa cloth
talunlopa	N	-	Meals and daily routines	trousers, lower garment worn covering the legs.							talu leg + lopa clothing
matanya	N	-	Meals and daily routines	eyeglasses, lens device worn in front of the eyes for correction or protection.							mata eye + ya tool
kusunya	N	-	Meals and daily routines	soap, soap-like product used for cleaning.							kusu wash + ya tool
~~~

### B.52　Information and computing（26）

~~~text
bifo	N	-	Information and computing	information, content that can be transmitted or interpreted. Counted as one piece of information, not necessarily true.							End of English info
heko	N	-	Information and computing	code, sequence of symbols representing agreed-upon encoding or instructions, can also refer to a segment of source code.							Onset of English code
hemo	N	-	Information and computing	model, structure used to represent, infer, or generate, including physical models and computational models.							First syllable of Mandarin móxíng 模型
fila	N	-	Information and computing	file. A unit of digital content saved, transmitted, or read.							English file
bifonsamo	N	-	Information and computing	data, image, etc. A representation used for recording or processing, counted as one data item.							bifo information + samo number
bifonpihu	N	-	Information and computing	dataset. A collection of data gathered and organized within a certain scope.							bifo information + pihu group
bifongafi	N	-	Information and computing	database. A collection of data stored and retrieved according to a structure.							bifo information + gafi box
hekonloho	N	-	Information and computing	software, resources. A set of programs and related resources for running a computing system.							heko code + loho system
hekonya	N	-	Information and computing	application. Software oriented towards user tasks, abbreviated as App.							heko code + ya tool
hekonmemo	N	-	Information and computing	algorithm. Executable steps specified for solving a class of problems.							heko code + memo social rule
hekonfafu	R	-	Information and computing	program (author / program). Correct operation remains open.							heko code + fafu write
hekonseye	R	-	Information and computing	test (tester / system or program). Check performance under specified conditions.							heko code + seye try
hekonleso	N	-	Information and computing	software bug. An error that may cause actual behavior to deviate from expected behavior.							heko code + leso bad
filanyo	N	-	Information and computing	folder, subdirectory. A logical container for organizing files and subdirectories.							fila file + yo room
filanteye	N	-	Information and computing	file format. The encoding and organizational convention of data within a file.							fila file + teye kind
filankihi	R	-	Information and computing	attach (sender / file). Include with a message. Delivery remains open.							fila file + kihi connect
filanfolo	R	-	Information and computing	save (user / digital content). Write to storage for later retrieval.							fila file + folo keep safe
filanhafo	R	-	Information and computing	back up (user / data). Save a separate copy for recovery.							fila file + hafo copy
filanfahi	R	-	Information and computing	delete (user / content). Remove from current storage or list. Recovery may be possible.							fila file + fahi separate
filanfuhu	R	-	Information and computing	update (user / content or software). Bring to a newer version.							fila file + fuhu new
filantuku	R	-	Information and computing	install (user / software). Make runnable on the target device.							fila file + tuku put
pimanfafu	R	-	Information and computing	edit (editor / text). Revise existing content.							pima text + fafu write
hekonguhe	R	-	Information and computing	recognize (system or person / input). Determine class or identity, possibly in error.							heko code + guhe be acquainted with
hekondudo	N	-	Information and computing	QR code. An identifier encoding information using a two-dimensional pattern, such as a QR code.							heko code + dudo marker
hekonsoma	R	-	Information and computing	read a code (reader / encoded identifier). Scan and recognize a barcode or QR code.							heko code + soma read
fatinmemo	N	-	Information and computing	procedure. A set of steps specifying how to perform a task.							fati do + memo social rule
~~~

### B.53　Intelligence and automation（15）

~~~text
wenmoga	N	-	Intelligence and automation	artificial intelligence. Technology enabling machines to achieve capabilities such as recognition, inference, generation, or decision-making, abbreviated as AI. Specific system uses moganwe.							we machine + moga clever
moganwe	N	-	Intelligence and automation	AI system. A system or agent capable of performing intelligent tasks, can run only as software, and does not require consciousness.							moga clever + we machine
wenkupi	N	-	Intelligence and automation	machine learning (method / process). Method or process of improving model performance using data.							we machine + kupi learn
kupinhemo	N	-	Intelligence and automation	learned model, with parameters or rules obtained through training							kupi learn + hemo model
fumanhemo	N	-	Intelligence and automation	language model, predicting, or generating language sequences.							fuma language + hemo model
biganfumanhemo	N	-	Intelligence and automation	large language model, abbreviated as LLM.							biga big + fuma language + hemo model
hemonhuhi	e>e>e>p	-	Intelligence and automation	train a model (trainer / model / training data). Does not guarantee achieving expected performance.							hemo model + huhi teach
hemongula	e>e>e>p	-	Intelligence and automation	run a model (operator / model / input). Executes inference or generation on given input.							hemo model + gula use
hemonmeki	N	-	Intelligence and automation	prompt, may include non-text content like images.							hemo model + meki message
hemonmedo	N	-	Intelligence and automation	model output, not pre-set as correct.							hemo model + medo product
wenpohe	R	-	Intelligence and automation	generate (system / generation). The said digital content has been produced, does not imply the existence of what is depicted in the content.							we machine + pohe create
wenhife	N	-	Intelligence and automation	intelligent assistant, a software agent helping a user perform tasks							we machine + hife help
degunwe	N	-	Intelligence and automation	chatbot, may be rule-based.							degu chat + we machine
laganwe	N	-	Intelligence and automation	robot, does not require humanoid form.							laga body + we machine
wenfati	N	-	Intelligence and automation	operate automatically (system). Operates without step-by-step manual operation under specified conditions.							we machine + fati do
~~~

### B.54　Devices and networks（28）

~~~text
huba	N	-	Devices and networks	network, including local area networks.							English hub
feyanhuba	N	-	Devices and networks	internet, the global computer network connected by common protocols							feya world + huba network
hubanwa	N	-	Devices and networks	website, a collection of pages under one service or publisher							huba network + wa place
hubanmowi	N	-	Devices and networks	web page, individually viewable online							huba network + mowi paper
hubankihi	N	-	Devices and networks	link, does not guarantee target accessibility.							huba network + kihi connect
hubanfudo	N	-	Devices and networks	web address, distinct from a clickable link.							huba network + fudo be located at
hubanwe	N	-	Devices and networks	server, a system supplying network services to other devices or programs							huba network + we machine
hubanya	N	-	Devices and networks	browser, an application for accessing and displaying web pages							huba network + ya tool
hubanloho	N	-	Devices and networks	platform, a network system for interactions among users or service providers							huba network + loho system
hubanfolo	N	-	Devices and networks	cloud storage, a remote storage service accessed over a network							huba network + folo keep safe
hubanlaba	N	-	Devices and networks	wireless network, such as Wi-Fi.							huba network + laba wave
hubanhehi	R	-	Devices and networks	connect to a network (user or device / network). A usable connection has been established.							huba network + hehi enter
hubanfahi	R	-	Devices and networks	disconnect (user or device / network). Connection has been interrupted, including accidental disconnection.							huba network + fahi separate
hubanhawa	N	-	Devices and networks	online (user or device). Currently connected to the relevant network or service.							huba network + hawa be open
hubanheto	N	-	Devices and networks	offline (user or device), currently not connected to relevant network or service.							huba network + heto be closed
hubanbopo	R	-	Devices and networks	upload (sender / content transmitted), transmit from local to remote. Destination uses lomo.							huba network + bopo rise
hubanpati	R	-	Devices and networks	download (receiver / content retrieved), transmit from remote to local. Source uses soyu.							huba network + pati descend
hubankimi	R	-	Devices and networks	search online (user / target retrieved), search in network, target may not exist, no guarantee of hit.			hefa				huba network + kimi look for
hubandiye	R	-	Devices and networks	visit a website (visitor / site or resource), request arrived, no guarantee of obtaining required content.							huba network + diye visit
polinwe	N	-	Devices and networks	mobile phone, portable telephone that can be held, including smartphone.							poli hand + we machine
hikinwe	N	-	Devices and networks	laptop, portable computer, usually with a foldable screen.							hiki carry + we machine
tuhanwa	N	-	Devices and networks	screen, surface for device to display image or text.							tuha image + wa place
fafunya	N	-	Devices and networks	keyboard, device for inputting characters or commands by pressing keys.							fafu write + ya tool
polinya	N	-	Devices and networks	computer mouse, manual input device for controlling pointer, different from animal sase.							poli hand + ya tool
miminya	N	-	Devices and networks	headphones, sound output device worn on the ears.							mimi ear + ya tool
humunya	N	-	Devices and networks	microphone, device that converts sound into signal.							humu voice + ya tool
matanwe	N	-	Devices and networks	video camera, component for system to acquire image.							mata eye + we machine
tisenliso	N	-	Devices and networks	power cord, cable for supplying power to device.							tise electricity + liso cable
~~~

### B.55　Accounts and communication（35）

~~~text
hubanpowa	N	-	Accounts and communication	account, identity record held by user in specific service, different from display name.							huba network + powa name
hubanye	N	-	Accounts and communication	user, person who uses some network service.							huba network + ye person
powanheko	N	-	Accounts and communication	username, name or string identifying account.							powa name + heko code
lokanheko	N	-	Accounts and communication	password, secret string used for identity verification.							loka lock + heko code
guhenheko	N	-	Accounts and communication	verification code, code used to complete a verification.							guhe be acquainted with + heko code
hubanfasa	N	-	Accounts and communication	profile picture, image used by user to display identity.							huba network + fasa face
hubanpohe	R	-	Accounts and communication	register (registrant / account), complete new account registration.							huba network + pohe create
hubanmumu	R	-	Accounts and communication	log in (user / account), established login session, different from only connecting to network.							huba network + mumu open
hubanloke	R	-	Accounts and communication	log out (user / account), end current session, does not delete account.							huba network + loke close
bifonhide	N	-	Accounts and communication	privacy, information or life domain that an individual has the right to control the scope of disclosure.							bifo information + hide hide
hubanduhe	N	-	Accounts and communication	email, counted as one message, abbreviation for mail.							huba network + duhe letter
duhenfudo	N	-	Accounts and communication	email address, address identifier used for sending and receiving email.							duhe letter + fudo be located at
hubandegu	R	-	Accounts and communication	chat online (converser / other party), two-way conversation conducted through network.							huba network + degu chat
hubanpihu	N	-	Accounts and communication	online group, online group for communication among multiple members, abbreviation for group.							huba network + pihu group
hubanmeki	N	-	Accounts and communication	post. Content published in a network space, not limited to text.							huba network + meki message
hidenmeki	N	-	Accounts and communication	private message. A non-public message sent only to a specific recipient.							hide hide + meki message
hubanpofu	R	-	Accounts and communication	publish (publisher / content). Make accessible to a target audience, without guaranteeing that anyone has seen it.							huba network + pofu show
hubandati	e>e>e>p	-	Accounts and communication	share (sharer / resource / recipient). Provide a means of access or a copy, while the original remains available.							huba network + dati give
mekinpiki	e>e>e>p	-	Accounts and communication	reply (replier / reply content / original message). Respond to an original message.							meki message + piki answer
mekinladu	e>e>e>p	-	Accounts and communication	comment (commenter / comment content / object of comment). Express an opinion about an object.							meki message + ladu opinion
hubanbalu	R	-	Accounts and communication	like a post (operator / object). Record a mark of approval, without guaranteeing inner liking.							huba network + balu like
hubansige	R	-	Accounts and communication	follow an account (follower / account or channel). Establish a relationship for continuous updates.							huba network + sige follow
hubansape	R	-	Accounts and communication	block (operator / source or object). Restrict its information or interaction, without deleting the other person's account.							huba network + sape prevent
mekinkadi	N	-	Accounts and communication	notification. A reminder or prompt sent by the system to the user.							meki message + kadi bell
tuhanduwa	N	-	Accounts and communication	video, continuous visual content that can be played, not requiring sound.							tuha image + duwa change
topenmuwe	N	-	Accounts and communication	audio recording, recorded and playable audio content.							tope sound + muwe record
hubansema	R	-	Accounts and communication	call (caller / recipient), real-time voice conversation conducted through a communication device.							huba network + sema speak
hubanfufi	N	-	Accounts and communication	online meeting, a meeting conducted in real-time over a network.							huba network + fufi meet
hubanposa	N	-	Accounts and communication	live stream, a network program whose creation and dissemination are nearly simultaneous.							huba network + posa light
tuhanfafa	N	-	Accounts and communication	emoji, a symbol used to convey emotion or reaction through images, such as an emoji pack.							tuha image + fafa feel
mekinpofa	R	-	Accounts and communication	send a message (sender / recipient), a message that has been sent. Use pofa when specifying message content.							meki message + pofa send
hubanhuhi	N	-	Accounts and communication	online class, a course or class session conducted online.							huba network + huhi teach
hubanlusi	N	-	Accounts and communication	online store, a merchant that provides goods or services over the network.							huba network + lusi sell
hubansuso	N	-	Accounts and communication	online game, a game that requires interaction with a network and server or other players.							huba network + suso game
sigenkewi	R	-	Accounts and communication	unfollow (follower / account or channel), to terminate the relationship of continuously receiving updates from it.							sige follow + kewi end time
~~~

### B.56　Travel and shopping（39）

~~~text
lusinwa	N	-	Travel and shopping	shop, a shop that sells goods, including online stores.							lusi sell + wa place
lusinloyo	N	-	Travel and shopping	product, an item that serves as the object of a transaction.							lusi sell + loyo object
bowonmeki	N	-	Travel and shopping	order, a record of ordered goods or services and the agreed transaction.							bowo buy + meki message
hubanbowo	R	-	Travel and shopping	shop online (buyer / commodity), making a purchase through the network, without guaranteeing receipt of goods.							huba network + bowo buy
mabanbahu	N	-	Travel and shopping	delivered meal, a meal prepared by the store and available for pickup after ordering.							maba bring + bahu meal
pofangafi	N	-	Travel and shopping	parcel, an item packed as a unit for mailing.							pofa send + gafi box
pofanye	N	-	Travel and shopping	courier (person delivering goods to recipient)							pofa send + ye person
mabankila	e>e>e>p	-	Travel and shopping	deliver (deliverer / item delivered / recipient), has been handed over to the recipient or their designated location.							maba bring + kila arrive
paganmowi	N	-	Travel and shopping	bill (document or electronic record listing amounts payable)							paga pay + mowi paper
pawanmowi	N	-	Travel and shopping	receipt (proof of receiving payment or goods)							pawa receive + mowi paper
kalanya	N	-	Travel and shopping	payment card (card linked to a fund account for payment)							kala money + ya tool
paganpawa	e>e>e>p	-	Travel and shopping	refund (refundee / refunded money / recipient), returning money that has already been paid.							paga pay + pawa receive
mekanmowi	N	-	Travel and shopping	ticket (voucher allowing travel by public transport or entry)							meka go to + mowi paper
mekanwa	N	-	Travel and shopping	station (boarding and alighting point for public land transport)							meka go to + wa place
pihundoye	N	-	Travel and shopping	bus (vehicle carrying passengers along a public route)							pihu group + doye land vehicle
pagandoye	N	-	Travel and shopping	taxi (vehicle carrying passengers for pay-per-ride, including ride-hailing cars)							paga pay + doye land vehicle
kakindoye	N	-	Travel and shopping	bicycle (two-wheeled vehicle primarily powered by human pedaling)							kaki foot + doye land vehicle
gidenlowe	N	-	Travel and shopping	subway (urban rapid rail transit system or train, not requiring full underground operation)							gide below + lowe train
doyenpihu	N	-	Travel and shopping	traffic (collection of vehicles traveling in the same road area)							doye land vehicle + pihu group
doyensape	N	-	Travel and shopping	traffic jam (state of road traffic obstructed due to congestion)							doye land vehicle + sape prevent
mamonwa	N	-	Travel and shopping	workplace (place where professional work is carried out)							mamo work + wa place
mamonyo	N	-	Travel and shopping	office (room used for office work)							mamo work + yo room
mamonfufi	N	-	Travel and shopping	work meeting (meeting held to discuss or arrange matters)							mamo work + fufi meet
lelinmamo	N	-	Travel and shopping	work from home (activity of performing professional work at home)							leli home + mamo work
luhinsofo	N	-	Travel and shopping	rest (temporarily stopping activity to recover energy)							luhi tired + sofo repair
lomunmeki	N	-	Travel and shopping	appointment (agreement to handle matters or meet at a specific time)							lomu clock + meki message
gulankala	N	-	Travel and shopping	rent payment (payment for the right to use goods or housing according to agreement)							gula use + kala money
kalangula	R	-	Travel and shopping	rent (renter / item rented), obtaining the right to use for a period of time for a fee, without transferring ownership.							kala money + gula use
mamonguyo	N	-	Travel and shopping	workday (day usually worked according to local or personal arrangement)							mamo work + guyo day
luhinguyo	N	-	Travel and shopping	holiday (day off or day of rest according to agreement)							luhi tired + guyo day
pagansatanwa	N	-	Travel and shopping	hotel (place providing paid short-term accommodation)							paga pay + sata reside + wa place
lolanyo	N	-	Travel and shopping	kitchen (space used for cooking)							lola cook + yo room
mamonkala	N	-	Travel and shopping	income (money or property obtained within a period of time)							mamo work + kala money
mohankala	N	-	Travel and shopping	profit (surplus after deducting relevant costs from income)							moha earn + kala money
kalanfolo	R	-	Travel and shopping	save money (saver / deposited item), to keep money for future use.							kala money + folo keep safe
kalansefu	N	-	Travel and shopping	contract, a binding agreement, not limited to monetary transactions.							kala money + sefu treaty
femansefu	N	-	Travel and shopping	insurance, a system or service that provides loss compensation or payment for agreed risks.							fema protect + sefu treaty
mamonhada	N	-	Travel and shopping	produce, the activity of manufacturing products according to a plan.							mamo work + hada make
hadanwa	N	-	Travel and shopping	factory, a site for organized production of products.							hada make + wa place
~~~

### B.57　Groups and distribution（3）

~~~text
dela	N>e>Q	-	Groups and distribution	select a subset with exactly the specified number of members	logic	exists(g,and(and(subset(g,setOf($1)),eq(card(g),$2)),$3(g)))				true	—
kitu	N>N	-	Groups and distribution	each member of the group satisfies the property	logic	all(members($2),$1)					—
guwa	N>Q	-	Groups and distribution	select a subset of at least two members, with no exact size specified	logic	exists(g,and(and(subset(g,setOf($1)),ge(card(g),d2)),$2(g)))				true	—
~~~

### B.58　Abstract relations（7）

~~~text
gahi	R	-	Abstract relations	Related to (one item / another). A relevant connection in context. Symmetric in the same context. It need not be transitive or causal.							Cue · Mandarin guānxi (connection)
topo	R	-	Abstract relations	About (work, utterance or discussion / topic). The second item is one of its subjects. Use sila for a kind or kahe for propositional content.							Cue · English topic
pewe	R	-	Abstract relations	Correspond to (item / counterpart). Paired under a given scheme or key. The pairing need not be unique, and the items need not be similar or equal.							Cue · English pair
dipe	R	-	Abstract relations	Depend on (dependent / condition, resource or support). The first relies on the second for its operation, viability or value. Other factors may also matter.							Cue · English depend
feta	R	-	Abstract relations	Affect (factor / affected entity). Makes a difference to the state, behavior or outcome of the second item. Other causes may contribute.							Cue · English affect
mebu	R	-	Abstract relations	Belong to (member / group or organization). Membership holds at the reference time. Use lodu for joining and teha for set membership.							Cue · English member
dele	R	-	Abstract relations	Represent (representative / person or group represented). Speaks or acts on their behalf in the matter at hand. Membership is optional. For a sign conveying meaning use lebe.							Cue · English delegate
~~~

## Appendix C　Diagnostic examples

Strict mode, with logic and math. Conversations add speech and alternate. Numbers match the web interface. See data/examples.jsonl for raw trees and parameters.

### 1　Everyone reads at least one book, possibly different books

~~~text
na ye tehu ni soma na buku tomi
∀x1:e.((ye°(x1) → ∃x2:e.((buku°(x2) ∧ soma°(x1, x2)))))
~~~

### 2　There is a book everyone reads

~~~text
na buku tomi ni na soma tife ni na ye tehu
∃x1:e.((buku°(x1) ∧ ∀x2:e.((ye°(x2) → soma°(x2, x1)))))
~~~

### 3　One book everyone reads, with explicit binding

~~~text
buku tomi na hoti tete na na ye tehu ni soma hoti
∃x1:e.((buku°(x1) ∧ ∀x2:e.((ye°(x2) → soma°(x2, x1)))))
~~~

### 13　I have seen you before

~~~text
wi poda yu ni febi
Restored groups · na wi poda yu ni febi
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](poda°(wi°, yu°))))
~~~

### 14　I have never seen you

~~~text
wi poda yu ni febi ni goko
Restored groups · na na wi poda yu ni febi ni goko
¬(∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](poda°(wi°, yu°)))))
~~~

### 15　There was a time when I did not see you

~~~text
wi poda yu ni goko ni febi
Restored groups · na na wi poda yu ni goko ni febi
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](¬(poda°(wi°, yu°)))))
~~~

### 42　Every farmer feeds every donkey they own

~~~text
na fama fike dofi na dagi liyu hofu ni ni tehu na hofu na fibo tife
∀x1:e.(∀x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) → fibo°(x1, x2))))
~~~

### 43　Each donkey owner who farms feeds at least one of their donkeys

~~~text
na fama fike dofi na dagi liyu hofu ni ni mufo na hofu na fibo tife
∀x1:e.((∃x2:e.((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2)))) → ∃x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) ∧ fibo°(x1, x2)))))
~~~

### 44　If a farmer owns a donkey, the farmer feeds it

~~~text
na na fama liyu hoti ni dofi na dagi liyu hofu ni ni tufa na hoti fibo hofu
∀x1:e.(∀x2:e.(((fama°(x1) ∧ (dagi°(x2) ∧ dofi°(x1, x2))) → fibo°(x1, x2))))
~~~

### 98　The sum of squares from one to three is fourteen

~~~text
na tame lubi kayo na hoti sefi na hoti fofo fagi ni ni ni losa na tame lali sahu
(Σ(1, 3, λx1:e.((x1 ^ 2))) = 14)
~~~

### 107　Nested quotation preserves internal punctuation

~~~text
oLuma lume 「oToma lume 「wi biye.」」
lume°(famo°(Text("Luma")), Text("oToma lume 「wi biye.」"))
~~~

### 124　Nested report · Toma says he saw Luma

~~~text
na 「Luma」 famo ni somo na 「Toma」 famo ni na fahu sewi na fami poda na fami beho
somo°(famo°(Text("Luma")), famo°(Text("Toma")), ⟨sewi°(famo°(Text("Toma")), ⟨poda°(famo°(Text("Toma")), famo°(Text("Luma")))⟩)⟩)
~~~

### 128　Each was once ill, with time inside the quantifier

~~~text
ye tehu na hoti tete na na hoti bimu ni febi
∀x1:e.((ye°(x1) → ∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](bimu°(x1))))))
~~~

### 129　At some time everyone was ill, with time outermost

~~~text
ye tehu bimu ni febi
Restored groups · na ye tehu bimu ni febi
∃t1:e.(((IsTime(t1) ∧ Before(t1, S)) ∧ @[t1](∀x1:e.((ye°(x1) → bimu°(x1))))))
~~~

### 138　Asleep now, previously awake

~~~text
wi biye ni mage
Restored groups · na wi biye ni mage
PRE[@[Prior(S)](¬(biye°(wi°)))](@[S](biye°(wi°)))
~~~

### 145　For all Luma knows, Toma may be asleep

~~~text
na na 「Luma」 famo ni lofi ni bali na na 「Toma」 famo ni biye
◇[KnowledgeOf(famo°(Text("Luma")))](biye°(famo°(Text("Toma"))))
~~~

### 152　Subject and object scope

~~~text
gatuikayo lufu fisaifagi
(card({x1 | (gatu°(x1) ∧ (card({x2 | (fisa°(x2) ∧ lufu°(x1, x2))}) = 2))}) = 3)
~~~

### 156　Luma eats sushi, borrowing Sushi as a property

~~~text
oLuma lufu na aSushi tomi ni
∃x1:e.((loan["Sushi"]°(x1) ∧ lufu°(famo°(Text("Luma")), x1)))
~~~

### 158　A contracted pair and an ordinary predication

~~~text
gatuitomi biye
∃x1:e.((gatu°(x1) ∧ biye°(x1)))
~~~

### 159　A cat eats a fish

~~~text
gatu lufu fisa
∃x1:e.((gatu°(x1) ∧ ∃x2:e.((fisa°(x2) ∧ lufu°(x1, x2)))))
~~~

### 160　Cats eat fish, allowing exceptions

~~~text
gatuigefa lufu fisa
gefa°(λx1:e.(⟨gatu°(x1)⟩), λx2:e.(⟨∃x3:e.((fisa°(x3) ∧ lufu°(x2, x3)))⟩))
~~~

### 162　I see two butterflies

~~~text
wi poda habiufagi
(card({x1 | (habi°(x1) ∧ poda°(wi°, x1))}) = 2)
~~~

### 163　I drew two butterflies, counted in the image

~~~text
wi hiso habiufagi
∃r1:e.((miso(r1, wi°) ∧ sehe°(r1, hefa°(λH1:N.(⟨(card({x1 | (habi°(x1) ∧ H1(x1))}) = 2)⟩)))))
~~~

### 164　Two actual butterflies were my models

~~~text
habi fagi na wi hiso
(card({x1 | (habi°(x1) ∧ ∃r2:e.((miso(r2, wi°) ∧ sehe°(r2, x1))))}) = 2)
~~~

### 178　A cat seen yesterday is asleep today

~~~text
na wi poda na gatu liyu hoti ni ni malo. na hoti biye ni luhe.
∃x1:e.((∃t1:e.(((IsTime(t1) ∧ In(t1, DayBefore(S))) ∧ @[t1]((gatu°(x1) ∧ poda°(wi°, x1))))) ∧ ∃t2:e.(((IsTime(t2) ∧ In(t2, SameDay(S))) ∧ @[t2](biye°(x1))))))
Γ = {"hoti":"x1"}
~~~

### 180　Affirm an entire negative proposition

~~~text
na na yu biye ni goko ni pepu. lewe.
u1 Ask(A, B, ¬(biye°(B)))
u2 Affirm→u1(B, A)
u2 → u1
u2 commitment = ¬(biye°(B))
~~~

### 181　Who is asleep?

~~~text
na ye fupe biye ni pahe. na 「Luma」 famo ni dola.
u1 Ask(A, B, λx1:e.(⟨(ye°(x1) ∧ biye°(x1))⟩))
u2 Answer→u1(B, A, famo°(Text("Luma")))
u2 → u1
u2 commitment = (ye°(famo°(Text("Luma"))) ∧ biye°(famo°(Text("Luma"))))
~~~

### 186　Toma, go to sleep!

~~~text
na 「Toma」 famo ni sufe na biye duwo
Command(A, famo°(Text("Toma")), biye°(famo°(Text("Toma"))))
~~~

### 187　Luma told Toma to sleep

~~~text
na 「Luma」 famo ni bumi na na 「Toma」 famo ni sufe na biye duwo
Perform°(Command(famo°(Text("Luma")), famo°(Text("Toma")), biye°(famo°(Text("Toma")))))
~~~

### 188　Preserve just the words

~~~text
na 「Luma」 famo ni lume 「biye duwo」
lume°(famo°(Text("Luma")), Text("biye duwo"))
~~~

### 197　A question refers back to a cat from an assertion

~~~text
wi poda na gatu liyu hoti. na hoti biye ni pepu. gihu.
⟦x1⟧ u1 Assert(A, B, (gatu°(x1) ∧ poda°(A, x1)))
u2 Ask(B, A, biye°(x1))
u3 Deny→u2(A, B)
u3 → u2
u3 commitment = ¬(biye°(x1))
Γ = {"hoti":"x1"}
~~~

### 200　The other person believes the previous assertion

~~~text
mawo. wi luda na foka fasu.
u1 Assert(A, B, mawo°())
u2 Assert(B, A, luda°(B, ⟨ContentOf(u1)⟩))
~~~

### 201　Exclusive we and plural you after a turn change

~~~text
hiwi poda huyu. hiwi poda huyu.
u1 Assert(A, B, poda°(Exclusive(A, B), YouPlural(B)))
u2 Assert(B, A, poda°(Exclusive(B, A), YouPlural(A)))
~~~

### 202　Inclusive and exclusive we with the same participants

~~~text
na hiyu mamo ni sala na hiwi biye
(mamo°(Inclusive(A, B)) ∧ biye°(Exclusive(A, B)))
~~~

### 203　Plural you centered on a specified addressee

~~~text
na 「Toma」 famo ni sufe na na huyu mamo ni pepu
Ask(A, famo°(Text("Toma")), mamo°(YouPlural(famo°(Text("Toma")))))
~~~

### 204　Introduce someone named Luma and refer back

~~~text
na na ye fupe na 「Luma」 na fusa tife ni ni ni liyu hoti ni pifi. hoti biye.
⟦x1⟧ u1 Assert(A, B, ((ye°(x1) ∧ fusa°(x1, Text("Luma"))) ∧ pifi°(x1)))
u2 Assert(B, A, biye°(x1))
Γ = {"hoti":"x1"}
~~~

### 205　This is called Luma in Suli

~~~text
bobe defo 「Luma」 na 「Suli」 famo
defo°(bobe°, Text("Luma"), famo°(Text("Suli")))
~~~

### General mode and diagnostics

~~~text
wi kupo yu bobe
M={}   general   p   kupo°(wi°, yu°, bobe°)

na fagi sado kayo ni losa musa
M={}   general   p   losa°(sado°(fagi°, kayo°), musa°)

na fagi sado kayo ni losa musa
M={math}   expanded   p   ((2 + 3) = 5)

na biye duwo ni goko
M={logic,math,speech}   unresolved   ?   goko(duwo(biye))
goko argument 1 requires p, got a

biye suya. lewe.
M={logic,math,speech}   expanded   dialogue   u1 Request(A, B, biye°(B))
u2 Affirm→?(B, A)
u2 affirm has no matching prior turn. Response pending

na wi poda na gatu liyu hoti ni ni pepu. hoti biye.
M={logic,math,speech}   unresolved   sequence   pepu°(⟨liyu°(λx1:e.(⟨gatu°(x1)⟩), hoti°, λx2:e.(⟨poda°(wi°, x2)⟩))⟩). biye°(hoti°)
Pronoun hoti has no accessible binder or antecedent
~~~

## Appendix D　Optional word packs and definitions

Load each package separately on top of the built-in dictionary. Each block is a complete JSON file. Template entries do not count as built-ins. Avoid name collisions across packages.

- kupo occurs in extra.json, operators.json. Choose one definition or rename the others along with their references.
- lupo occurs in extra.json, operators.json. Choose one definition or rename the others along with their references.
- pape occurs in linear.json, math-demo.json. Choose one definition or rename the others along with their references.

### extra.json

~~~json
[
  {
    "word": "kupo",
    "type": "R",
    "gloss": "stay with someone (guest / host)"
  },
  {
    "word": "lupo",
    "type": "N",
    "gloss": "traveler"
  }
]
~~~

### operators.json

~~~json
[
  {
    "word": "kupo",
    "type": "e>e",
    "mod": "math",
    "gloss": "square",
    "expand": "mul($1,$1)"
  },
  {
    "word": "lupo",
    "type": "p>p>p",
    "mod": "logic",
    "gloss": "and not",
    "expand": "and($1,not($2))"
  },
  {
    "word": "puku",
    "type": "e>e",
    "mod": "math",
    "gloss": "square plus one",
    "expand": "add(kupo($1),d1)"
  },
  {
    "word": "kuki",
    "type": "e>e>e",
    "mod": "chem",
    "gloss": "bond",
    "symbol": "Bond",
    "style": "call"
  }
]
~~~

### linear.json

~~~json
[
  {
    "word": "pape",
    "type": "e>e>p",
    "mod": "math",
    "gloss": "the second equals three times the first plus three",
    "expand": "eq(mul(add($1,d1),d3),$2)"
  }
]
~~~

### template.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "demo",
  "entries": [
    {
      "word": "kupa",
      "type": "e>e>e",
      "style": "infix",
      "symbol": "⊛",
      "gloss": "custom binary operation"
    },
    {
      "word": "papi",
      "type": "e>e>e>p",
      "formula": "@kupa(X,Y)=Z",
      "gloss": "applying the operation to the first two yields the third"
    },
    {
      "word": "kupe",
      "type": "e>p",
      "symbol": "Valid",
      "style": "call",
      "gloss": "valid"
    },
    {
      "word": "papo",
      "type": "N>R>p",
      "formula": "forall(x,X(x) → exists(y,Y(x,y)))",
      "gloss": "each entity satisfying the first bears the second relation to some entity"
    },
    {
      "word": "tusa",
      "type": "p>p>p",
      "expand": "and($1,not($2))",
      "gloss": "and not"
    },
    {
      "word": "lipa",
      "type": "e>e>p",
      "formula": "exists(x,@kupe(x) ∧ @kupa(X,x)=Y)",
      "gloss": "there is a valid right operand making the operation hold"
    }
  ]
}
~~~

### math-demo.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "math",
  "entries": [
    {
      "word": "lapu",
      "type": "e>e>e>p",
      "formula": "X#Y=Z",
      "gloss": "applying # to the first two yields the third"
    },
    {
      "word": "pape",
      "type": "e>e>p",
      "formula": "(X+1)*3=Y",
      "gloss": "the second equals three times the first plus three"
    },
    {
      "word": "pupa",
      "type": "e>e>e",
      "formula": "X#Y",
      "gloss": "binary operator #"
    },
    {
      "word": "kiki",
      "type": "e>e",
      "formula": "sum(1,X,lambda(x,x*x))",
      "gloss": "sum of squares from one through the first argument"
    },
    {
      "word": "mapa",
      "type": "e>e>e",
      "formula": "sqrt(X^2+Y^2)",
      "gloss": "square root of the sum of two squares"
    }
  ]
}
~~~

### meta-demo.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "view",
  "entries": [
    {
      "word": "siso",
      "type": "e",
      "expand": "get(view)",
      "gloss": "current perspective holder"
    },
    {
      "word": "sopo",
      "type": "e>p>p",
      "expand": "with(view,$1,$2)",
      "gloss": "evaluate the second from the perspective of the first"
    },
    {
      "word": "pepa",
      "type": "e",
      "expand": "outer(view,get(view))",
      "gloss": "perspective holder one level out"
    },
    {
      "word": "papu",
      "type": "e>p>p",
      "expand": "with(view,$1,@luda(get(view),$2))",
      "gloss": "the first believes the second, with the perspective set to the believer"
    },
    {
      "word": "kupu",
      "type": "N>p>p",
      "formula": "forall(x,X(x) → with(view,x,Y))",
      "gloss": "evaluate the second from each matching individual’s perspective"
    },
    {
      "word": "pate",
      "type": "p>p",
      "expand": "scope($1)",
      "gloss": "keep new referents local to this proposition"
    },
    {
      "word": "supa",
      "type": "e>p>p",
      "expand": "exists(x,with($1,x,$2))",
      "gloss": "some entity, named by the first argument while evaluating the second"
    }
  ]
}
~~~

### spell-demo.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "glyph",
  "entries": [
    {
      "word": "teta",
      "type": "e",
      "expand": "spell(base16,\"A\")",
      "gloss": "hexadecimal digit A"
    },
    {
      "word": "pipa",
      "type": "e>e>e",
      "expand": "spell(base16,$1,$2)",
      "gloss": "join hexadecimal digits"
    },
    {
      "word": "laka",
      "type": "e>e>e",
      "expand": "spell(text,$1,\"-\",$2)",
      "gloss": "join texts with a hyphen"
    }
  ]
}
~~~

### tam-demo.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "tamdemo",
  "entries": [
    {
      "word": "tipa",
      "type": "p>p>p",
      "expand": "or(until($1,$2),and($1,alwaysFuture($1)))",
      "gloss": "weak until, allowing the second to never happen"
    },
    {
      "word": "tipe",
      "type": "p>p>p",
      "expand": "or(since($1,$2),and($1,alwaysPast($1)))",
      "gloss": "weak since, allowing the second to have never happened"
    },
    {
      "word": "tipo",
      "type": "e>p>p",
      "expand": "someTime(lambda(t,and(timeBefore(t,refTime),not(timeBefore(t,shiftBack(refTime,$1))))),$2)",
      "gloss": "sometime within a preceding duration, including the start but excluding the reference time"
    },
    {
      "word": "tipu",
      "type": "p>e>p",
      "expand": "modify($1,lambda(r,timeIn($2,spanOf(r))))",
      "gloss": "the supplied time or interval lies in the instance span"
    },
    {
      "word": "kepe",
      "type": "e>p>p",
      "expand": "not(mustOn($1,$2))",
      "gloss": "unnecessary on the given basis"
    },
    {
      "word": "kepi",
      "type": "e>p>p",
      "expand": "mustOn($1,not($2))",
      "gloss": "prohibited on the given basis"
    },
    {
      "word": "mipi",
      "type": "p>p",
      "expand": "almost(complete($1))",
      "gloss": "almost finish"
    }
  ]
}
~~~

### speech-demo.json

~~~json
{
  "format": "suli-mod/1",
  "mod": "speech",
  "entries": [
    {
      "word": "pato",
      "type": "a",
      "expand": "act(welcomeBack)",
      "gloss": "welcome back"
    },
    {
      "word": "patu",
      "type": "p>a",
      "expand": "act(request,$1)",
      "gloss": "request that the addressee make this proposition true"
    },
    {
      "word": "paka",
      "type": "N>a",
      "expand": "manner(polite,act(request,$1(get(addressee))))",
      "gloss": "politely request an action by the listener"
    },
    {
      "word": "tapi",
      "type": "a",
      "expand": "reply(acknowledge)",
      "gloss": "read and acknowledged"
    }
  ]
}
~~~
