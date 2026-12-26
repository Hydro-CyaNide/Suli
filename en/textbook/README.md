# The Fourth Light in Fog Harbor

A story course in Suli for complete beginners. Six acts of four lessons each, nineteen optional labs, a final case and a 226-item word index.

- The [interactive book](index.html) is a standalone web page. Open it locally or on a static site. Its parser works offline.
- The [print edition](Suli-Story.pdf) has 91 pages in A4 format. The contents, answers and index include internal links.
- Import [trial.json](trial.json) into the book’s dictionary for the optional exercise on page 70. The trial word bupi is outside the official vocabulary.

Lesson 13 and [Lab 7](index.html#x7) use a log of box openings to explain the hidden instance r. [Labs 8–12](index.html#x8) explore tense, comparison, roles, replicas and fiction through a photo, a weigh-in and a play.

[Labs 13–15](index.html#x13) use a letter, a delegation and a repair box to explore topics, connections, membership and composition.

[Labs 16–19](index.html#x16) cover shared subjects and predicates, dependent quantification, relative clauses and negation. See [Core semantics](../core.html) and the [interactive exercises](../relative.html).

## Interactive Reading

Start on page 4. Click a Suli example for segmentation, tree and logical form. Dialogue opens with its context. Select a word from a lesson or the index for a definition. Flashcards lets you review by act, reverse the prompt or study missed words. Progress and position are stored locally without an account. If storage is disabled you can still read, but progress may be lost after a refresh.

Hide translations temporarily hides glosses, translations and formulas. Choices give immediate feedback. For open exercises, try your answer in the parser and compare it with the review page. The parser checks structure. You still decide what the evidence proves.

## Editing and rebuilding

The existing HTML and PDF need no special tools. To rebuild the interactive book, run `node textbook/source/make.cjs` from the English directory with Node.js 24. It uses the local dictionary, syntax, semantics and Suli.html, validates examples, vocabulary and answers and embeds the parser with a separate local dictionary key. For the PDF, print the generated page in Edge or Chrome using CSS page size, backgrounds on and headers and footers off.

- source/lessons.txt contains the main course and source/extras.txt the labs. Example fields give the speaker, Suli, aligned glosses and a translation. A quotation counts as one unit. Use word:meaning in vocabulary lists with underscores inside multiword definitions.
- source/extra.cjs contains act openings and reviews. source/data.cjs connects the parser. source/make.cjs builds the pages and the final case.
- source/art.cjs draws the cast and scenes. source/book.css and source/reader.js control layout and interaction.
