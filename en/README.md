# Suli

[Home](../README.md) · [简体中文](../zh/README.md) · [English site](https://hydro-cyanide.github.io/Suli/?lang=en)

[Interactive textbook](textbook/README.md) · [Textbook PDF](textbook/Suli-Story.pdf) · [Quick reference](cheatsheet.html) · [Quick reference PDF](cheatsheet.pdf)

[Core semantics in four pages](core.html) · [Semantics PDF](Suli-core.pdf) · [Relative clauses and quantifiers](relative.html)

![Suli · Simple in Use, Logical in Interpretation](assets/Suli.png)

Suli expresses daily statements, questions, narratives, and formal inferences using the same combination method. When reading a sentence, first find the second item of each **group**, and then pass the remaining items to it sequentially.

~~~text
wi poda yu                    I see you.
wi poda gatu                  I see at least one cat.
gatu lufu fisa                A cat eats a fish.
wi hiso habiufagi             I drew two butterflies.
wi poda yu ni febi            I once saw you.
~~~

Open [Suli.html](Suli.html) to write, look up words and inspect the analysis offline. Start with “I see you”. Choose an everyday example, edit it, toggle a module and compare the resulting word order, groups and interpretation.

The token view shows short meanings. Select a registered word for its complete definition and argument order. Return to the parser to resume editing.

ni closes the nearest na. With no open group it gathers all preceding items of this sentence. It requires at least two items before it and another item after it. At the end of a sentence ni may be left out. Expand the analysis details for restored groups.

Settings contains module, strict-checking and speaker options. Select Discourse to enter multiple sentences separated by periods, exclamation marks, line breaks or ne. The quick reference gives structures and examples.

## Reading and Usage

[Daily and Online Usage](DAILY.md) Compiles common collocations. [Foundations Comparison](FOUNDATIONS.md) Allows searching for word forms and examples by scenario.

| Purpose | Entry |
|---|---|
| Learn from examples | [Getting Started](GUIDE.md) Reads a dialogue from an action |
| Consult full language specifications | [SULI.md](SULI.md) Contains phonology, lexicon, syntax, formal semantics, language domains, metalanguage, parser interface, and definition appendix |
| How to use a word | [Lexicon](LEXICON.md) Lists related words by theme, providing signatures, symbols, or abbreviations, entries, parameter order, and mnemonic sources. See [Usage Table](USAGE.md) for word-by-word examples and results |
| Sort or filter vocabulary | [LEXICON.tsv](LEXICON.tsv) Search by usage, learning level, and interpretation mechanism |
| Compare full derivations | [Example Set](EXAMPLES.md) Contains 312 groups of examples, discourses, and dialogues, numbered consistent with the web page |
| Run or extend | [Command Line](cli.js), [Source Code Page](index.html), and Specification §7–8 |

Both language specifications and lexicons adhere to the current actual spelling. Ordinary word symbols in logical formulas use the word form directly. Operator codes are used for registration and definition and are not read aloud in a sentence. The general mode retains ordinary combinations. logic expands logic, quantification, tense, narration, and anaphora. Math expands mathematics. Speech processes communicative person, speech act, and response. Web page examples enable logic and math, while communicative examples use separate two-person turn-taking. The command line and API are module choices for the caller.

## Command Line

Use Node.js 24 in the unzipped directory. No dependencies need to be installed. The following commands check the application tree, quantifier scope, cross-sentence anaphora, and discourse, respectively.

~~~sh
node cli.js --syntax "wi poda yu"
node cli.js --strict --mod logic,math --full "na ye tehu ni soma na buku tomi"
node cli.js --strict --mod logic --discourse "wi poda na gatu liyu hoti ne hoti biye."
node cli.js --dialogue "na ye fupe biye ni pahe. oLuma dola."
~~~

## Files and Data

Flags and character marks are in [assets](assets/). The webpage uses a blue and white color scheme, with a background color of #F1F5FC, text color of #193876, and accent color of #356CDF.

Custom modules are exported to suli-mod/1, and importing still accepts the old module format.

## Data and Maintenance

- [data/words.json](data/words.json) is the importable full dictionary. Use `--empty --dict data/words.json` when reloading the entire table. Example word packages in the root directory are described in Appendix D. Never stack definitions with the same name. Custom entries in the browser must be exported and saved separately.
- [data/rules.json](data/rules.json) contains operator codes and semantic templates. Templates written directly on entries can be seen in the dictionary's expand field. [data/usage.jsonl](data/usage.jsonl) has one line per content word, and [data/examples.jsonl](data/examples.jsonl) has one line per number, containing the original text, parameters, tree, and result. Machine-readable reference data is not loaded with word packages.
- For modification specifications, use spec/01–05. Built-in word definitions are in lexicon.js, mnemonic hints are in mnemonics.js, and sources and credits are in [Mnemonic Guide](SOURCES.md). Layering is in spec/levels.json, word-by-word examples are in frames.js, group usage examples are in examples.js. See Specification §8.3 for program module division of labor.
- Run `node build.js` to generate the specification, dictionary, example set, data, and offline single file. Then execute `node --test` and `node build.js --check`. Testing covers word-by-word and full-sentence recalculation, dictionary rebuilding, grouping and scope, module definition, turn-taking, and offline page interaction.

Reading SULI.md alone is sufficient to understand the specification. To run, validate, or continue development independently, please keep the entire directory.
