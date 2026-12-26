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
