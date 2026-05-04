# Theology, Faith, and Perfectionism

A four-paper Christian theological inquiry into how **expectations**,
**perfectionism**, and **pride** can become enemies of grace — and how
**faith and gratitude** untie the knot.

> Why expectations — especially perfectionism — can be the enemy of a happy
> life from a Christian perspective, including how unmet expectations may
> reflect a lack of faith and gratitude and can harm our relationship with God.

## Read the papers

**Website:** [theology-faith-and-perfectionism.vercel.app](https://theology-faith-and-perfectionism.vercel.app)

| # | Paper | Pages | PDF | Site |
|---|-------|-------|-----|------|
| Part I | **Expectations: The Quiet Idolatry of "Should"** | 21 | [PDF](papers/pdf/expectations.pdf) | [Read](https://theology-faith-and-perfectionism.vercel.app/papers/expectations/) |
| Part II | **Perfectionism: The Refusal to Be Saved** | 21 | [PDF](papers/pdf/perfectionism.pdf) | [Read](https://theology-faith-and-perfectionism.vercel.app/papers/perfectionism/) |
| Part III | **Pride: The Closed Heart** | 21 | [PDF](papers/pdf/pride.pdf) | [Read](https://theology-faith-and-perfectionism.vercel.app/papers/pride/) |
| Synthesis | **The Triple Knot: Faith and Gratitude as the Untying of Pride, Expectation, and Perfectionism** | 23 | [PDF](papers/pdf/synthesis.pdf) | [Read](https://theology-faith-and-perfectionism.vercel.app/papers/synthesis/) |

**Total:** 86 pages.

## The argument in one paragraph

Pride generates expectations: an entitlement script in which I, not God, am
the author of my life. Demand-expectation, applied inward, becomes
perfectionism: an unbearable contract that performance must be flawless or
acceptance is forfeit. Perfectionism is religious pride wearing humble
clothes — the refusal to receive the verdict of justification by faith
*today, on this performance*. The loop closes. Faith and gratitude are
the dual antidote: faith breaks pride at its root by relocating
self-confidence onto Christ's righteousness (Phil 3:9); gratitude breaks
demand-expectation by treating life as gift rather than payout
(James 1:17). When faith and gratitude are operative, expectations soften
into hope (Rom 5:3–5), perfectionism dissolves into rest (Heb 4:9–11),
and pride is replaced by self-forgetfulness (Phil 2:5–11).

## Architecture

```
theology-faith-and-perfectionism/
├── papers/
│   ├── latex/          # arxiv-style LaTeX sources, theorem environments adapted
│   │                   #   for theology (Proposition, Definition, Remark, Citation)
│   └── pdf/            # compiled PDFs, GrokRxiv DOI sidebar on page 1
├── reviews/            # Gemini peer-review rounds (final verdict: ACCEPT)
│                       # plus Codex LaTeX formatting reviews
├── images/             # 300 DPI cover images (page 1 of each paper)
├── docs/papers/        # pandoc HTML conversions
├── posts/
│   ├── twitter/        # one post per paper
│   ├── linkedin/
│   ├── facebook/
│   └── bluesky/
├── website/            # Next.js 14 site, KaTeX server-rendered, deployed to Vercel
│   ├── app/            # App Router pages (homepage + paper routes)
│   ├── lib/            # render-math.ts (server-side KaTeX with custom-macro extraction)
│   ├── public/og/      # 1200×630 designed OG cards (gradient + title + accent stripe)
│   ├── theme.json      # contemplative-theology palette and typography spec
│   └── paper-source/   # raw pandoc HTML kept outside public/ (not shipped)
├── .knowledge-base.md  # cross-paper research base (Scripture, theologians, clinical lit)
└── README.md
```

## Pipeline overview

| Phase | Stage | Output |
|------|------|--------|
| 1 | Project scaffolding | Directory tree + git init pinned to author |
| 2 | Knowledge base | `.knowledge-base.md` (5,500 words spanning Augustine, Aquinas, Reformation, modern grace voices, clinical perfectionism literature) |
| 3 | Research workers (×3, parallel) | Each topic → 21-page LaTeX paper → Gemini peer review loop (2–4 rounds, all ACCEPT) → Codex formatting check → PDF + cover |
| 4 | Synthesis | 23-page synthesis paper, same pipeline, MINOR REVISIONS verdict (all addressed) |
| 5 | Haskell verification | Skipped — theology project, no formal mathematical content to verify |
| 6 | Website + Vercel | Pandoc HTML → Next.js with custom-macro KaTeX server-render → Codex review (12 issues found, all 12 fixed) → Vercel deploy |
| 7 | Social posts | Twitter, LinkedIn, Facebook, Bluesky × 4 papers |
| 8 | Finalize | README, git commit, GitHub repo, final Slack summary |

## Tech stack

- **LaTeX** (TeX Live 2026) — paper sources with `amsmath`, `amssymb`, `hyperref`, `cleveref`, `csquotes`, `biblatex`, custom theorem environments
- **Pandoc 3.9** — LaTeX → HTML5 with MathJax-compatible math delimiters
- **Next.js 14** (App Router, static export) — website
- **KaTeX** — server-rendered, with custom `\newcommand` macros extracted from each paper's preamble at build time
- **Cormorant Garamond + Crimson Pro** (display + body) — contemplative-theology typography
- **Vercel** — hosting; project deployed to `theology-faith-and-perfectionism.vercel.app`
- **Gemini CLI** (`gemini-3.1-pro`) — automated peer review
- **Codex** — LaTeX formatting and website code review

## Theme

Deep indigo background (`#0F1226` → `#1A1D38`), illuminated-manuscript gold
accent (`#D4AF6A`), liturgical wine red secondary (`#6E1F2C`), warm parchment
text (`#F2EFE2`). The aesthetic is monastic-restful — the *opposite* of
perfectionist anxiety — gravitas without gloom.

## Build locally

Compile a paper:
```bash
cd papers/latex
pdflatex -interaction=nonstopmode expectations.tex
pdflatex -interaction=nonstopmode expectations.tex
```

Build the site:
```bash
cd website
npm install
npm run build
# Static export in out/
```

Generate cover images from the PDFs:
```bash
pdftoppm -png -f 1 -l 1 -r 300 papers/pdf/expectations.pdf images/expectations
```

## Author

**Matthew Long**
The YonedaAI Collaboration · YonedaAI Research Collective
Chicago, IL
[matthew@yonedaai.com](mailto:matthew@yonedaai.com) · [yonedaai.com](https://yonedaai.com)

## Links

- **Website:** <https://theology-faith-and-perfectionism.vercel.app>
- **GitHub:** <https://github.com/YonedaAI/theology-faith-and-perfectionism>

## License

Research published under academic fair use. Quotations of Scripture and
copyrighted theological literature are made for purposes of scholarly
commentary and criticism.

— *Soli Deo gloria.*
