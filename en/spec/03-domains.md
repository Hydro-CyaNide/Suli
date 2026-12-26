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
