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
