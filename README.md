<p align="center"><img src="zh/assets/Suli-logo.svg" width="215" alt="Suli"></p>

<p align="center"><strong>用之简，解之严</strong><br>Simple in Use, Logical in Interpretation</p>

<p align="center">素理语是一门句法极简、语序自然的逻辑语言，配有模块化的语义解析器。<br>Suli is a loglang with minimal syntax, natural word order and a modular semantic parser.</p>

<p align="center">
  <a href="https://hydro-cyanide.github.io/Suli/?lang=zh"><img src="zh/language.svg" width="142" alt="简体中文"></a>
  &nbsp;
  <a href="https://hydro-cyanide.github.io/Suli/?lang=en"><img src="en/language.svg" width="142" alt="English"></a>
</p>

| [中文材料](zh/README.md) | [English materials](en/README.md) |
| --- | --- |
| [在线解析器](https://hydro-cyanide.github.io/Suli/zh/) · [分类词典](zh/LEXICON.md) | [Parser](https://hydro-cyanide.github.io/Suli/en/) · [Dictionary](en/LEXICON.md) |
| [雾港的第四盏灯](https://hydro-cyanide.github.io/Suli/zh/textbook/) · [教材 PDF](zh/textbook/Suli-Story.pdf) | [The Fourth Light in Fog Harbor](https://hydro-cyanide.github.io/Suli/en/textbook/) · [Textbook PDF](en/textbook/Suli-Story.pdf) |
| [入门指南](zh/GUIDE.md) · [速查表 PDF](zh/cheatsheet.pdf) | [Getting started](en/GUIDE.md) · [Quick reference PDF](en/cheatsheet.pdf) |
| [四页核心语义](zh/core.html) · [PDF](zh/Suli-core.pdf) · [关系从句与量化](zh/relative.html) | [Core semantics](en/core.html) · [PDF](en/Suli-core.pdf) · [Relative clauses and quantifiers](en/relative.html) |
| [语言规范与形式语义](zh/SULI.md) · [例句集](zh/EXAMPLES.md) | [Specification and formal semantics](en/SULI.md) · [Examples](en/EXAMPLES.md) |
| [基础概念](zh/FOUNDATIONS.md) · [日常与网络](zh/DAILY.md) | [Basic concepts](en/FOUNDATIONS.md) · [Everyday life online](en/DAILY.md) |

[下载完整双语包 · Download both editions](https://github.com/Hydro-CyaNide/Suli/archive/refs/heads/main.zip)

打开 [版本选择页](index.html) 后可进入 [原版 Suli](classic.html) 或 [记形差分](m/index.html)。差分的简明教材、设定、语义、词典及解析器均在 `m/` 中，可离线使用。

原版中英文材料分别放在 `zh/` 和 `en/`，每版都可独立使用。自定义词典与教材学习记录按语言分开保存在本机。

Open `index.html` after extracting the archive. Each language directory works independently. Custom dictionaries and reading progress are stored locally and separately for each language.

## 构建与检查 · Build and verify

在仓库根目录使用 Node.js 24。仅阅读或使用解析器无需安装工具。

Run from the repository root with Node.js 24. Reading and parsing require only a browser.

```sh
node zh/build.js
node en/build.js
node zh/textbook/source/make.cjs
node en/textbook/source/make.cjs
node build-site.cjs
node verify.cjs
```

