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
