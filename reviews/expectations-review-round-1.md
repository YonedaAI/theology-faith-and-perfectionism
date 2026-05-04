---
reviewer: gemini-3-pro-preview
paper: expectations
round: 1
date: 2026-05-04T03:37:49Z
---

Ripgrep is not available. Falling back to GrepTool.
Here is the peer review for the submitted manuscript:

**Overview**
This is an exceptional piece of constructive and pastoral theology. The central thesis—distinguishing between hope ($\hat{H}$) and demand-expectation ($\hat{D}$)—is deeply grounded in the Christian tradition and profoundly relevant to contemporary pastoral care. The interdisciplinary synthesis bridging the historic theology of waiting with the empirical psychology of hedonic adaptation and cognitive therapy is both elegant and highly illuminating. The prose is brilliant, evocative, and marked by a mature academic register. 

There are, however, a few areas regarding biblical exegesis and primary source engagement that require revision before publication.

**CRITICAL**
- None. The manuscript’s structure, orthodoxy, and overall theological coherence are outstanding.

**MAJOR**
- **Exegesis of Psalm 62:5 (Section 2.4 and Proposition 2.2):** You place significant theological weight ("the load-bearing preposition") on the distinction between expectation "*from* God" versus expectation "*of* God." While this is a highly effective pastoral diagnostic in English, it relies heavily on English semantic nuances. The Hebrew word here is *mimmennu* (מִמֶּנּוּ), which simply means "from him." There is no competing Hebrew preposition denoting "of" that the Psalmist is actively avoiding. To prevent charges of eisegesis from biblical scholars, please add a brief qualification acknowledging that the "from/of" contrast is primarily a linguistic diagnostic afforded by English translation, rather than a strictly structural feature of the underlying Hebrew grammar.
- **Primary Source Engagement (Sections 5.3 and 6.3):** The historical engagement is conceptually strong but textually thin in a couple of places. 
  - In Section 5.3 on Bernard of Clairvaux, you mention the *Sermones super Cantica* and the distinction between *cupiditas* and *caritas*, but you do not cite a specific sermon or quote Bernard directly. 
  - In Section 6.3 on the Puritans, you reference John Owen and Richard Baxter by name and book title but do not engage their texts, instead moving straight to a Rutherford quote and a John Newton aphorism. Including a direct quotation or targeted textual analysis from Owen’s *Mortification* or Bernard’s *Sermones* will anchor these sections more firmly in the primary literature.

**MINOR**
- **Idiosyncratic Notation:** The use of logical and quasi-mathematical notation (e.g., $\hat{H}$, $\hat{D}$, $\bigwedge_i \neg G_i$, $\Delta t$) is highly unusual for a systematic theology journal. It is deployed effectively and provides excellent structural clarity (especially Proposition 3.2), but you should be aware that it might appear jarring to traditional theological readers. I recommend retaining it, as it gives the paper a unique analytical rigor, but ensure the prose surrounding the notation fully explains the formalisms for non-mathematical readers.
- **William Carey Citation:** The opening sentence of the introduction quotes William Carey ("Expect great things from God, attempt great things for God") but lacks a citation. Please add a footnote or bibliographic entry (typically referencing his 1792 sermon in Nottingham on Isaiah 54:2-3).
- **Categorization of John Newton:** In Section 6.3, you transition well by noting Newton is "two centuries downstream" of the high Puritans, but housing him strictly under the "Puritan 'weaned heart'" heading might draw pedantic criticism, given his 18th-century Evangelical Anglican context. A minor heading tweak (e.g., "The Puritan and Evangelical 'Weaned Heart'") could preempt this.
- **LaTeX Formatting (`everypage` package):** The `everypage` package you are using for the GrokRxiv sidebar overlay has been officially deprecated since late 2020, as LaTeX now natively supports page hooks. While the document compiles fine via legacy support, it is recommended to replace `\usepackage{everypage}` and `\AddEverypageHook` with the native LaTeX hook `\AddToHook{shipout/background}` for future-proofing your manuscript files.

VERDICT: MINOR REVISIONS
