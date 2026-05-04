---
reviewer: codex (OpenAI)
type: formatting
paper: expectations
date: 2026-05-04T03:41:55Z
---

Compiled with `pdflatex` through three passes. No malformed commands, missing braces, undefined citations, or undefined `\cref`/`\Cref` references remain.

Issues found:

- Line 81: TOC layout leaves a single orphan TOC entry at top of page 3 before the Introduction.  
  Fix: wrap/compress TOC and force a clean break:
  ```tex
  \begingroup\small
  \tableofcontents
  \endgroup
  \clearpage
  ```
  If still spilling, reduce `tocdepth` or TOC spacing.

- Line 105: Says “Scripture index follow,” but no Scripture index is implemented.  
  Fix: either remove “and Scripture index” or add `makeidx`/`imakeidx`, mark Scripture refs, and print the index.

- Lines 389, 395, 401, 407, 413, 481, 489: Citation style is inconsistent with line 86. These use manual author-year parentheticals while line 86 uses `\cite{carey-1792}`.  
  Fix: either convert all source references to `\cite{...}` or move fully to `biblatex`/`natbib` author-year.

- Lines 521-616: Bibliography entries mix styles: book entries are Chicago-like, psychology articles are APA-like.  
  Fix: normalize all entries to one style, preferably via `biblatex` with a declared style.

- Lines 518 and 521: `Acknowledgments` and `References` are unnumbered and absent from the TOC.  
  Fix, if they should appear:
  ```tex
  \phantomsection
  \addcontentsline{toc}{section}{Acknowledgments}
  \section*{Acknowledgments}
  ...
  \phantomsection
  \addcontentsline{toc}{section}{References}
  \begin{thebibliography}{99}
  ```

- Line 374: Extra space before semicolon: `demands ;`.  
  Fix: `demands;`.

- Lines 450-451: Final log reports `Overfull \hbox (11.16031pt too wide)`.  
  Fix: break the long list item after the label:
  ```tex
  \item \textbf{Depletion of gratitude}:\\
  the actually-given measured against the imagined (against 1 Thess.~5:18).
  ```

- Line 69 / package line 8: Non-fatal `microtype` warning: unable to apply `footnote` patch.  
  Fix if you want a clean log:
  ```tex
  \usepackage[nopatch=footnote]{microtype}
  ```
