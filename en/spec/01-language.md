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
