---
reviewer: codex (OpenAI)
type: formatting
paper: synthesis
date: 2026-05-04T04:09:47Z
---

Reading additional input from stdin...
OpenAI Codex v0.125.0 (research preview)
--------
workdir: /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
model: gpt-5.5
provider: openai
approval: never
sandbox: read-only
reasoning effort: high
reasoning summaries: none
session id: 019df12d-915b-7f02-821a-88900fe5c020
--------
user
Review papers/latex/synthesis.tex for LaTeX formatting issues: compilation errors, missing packages, broken references, inconsistent styling. Compile log is at papers/latex/synthesis.log. The PDF compiles successfully (23 pages). List all issues you can find concretely (file:line where possible). Be terse.
codex
I’ll inspect the LaTeX source and the existing compile log, then cross-check warnings against concrete source lines.
exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.tex | sed -n '1,260p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
exec
/usr/local/bin/zsh -lc 'rg -n "(Warning|Error|Undefined|Citation|Reference|Overfull|Underfull|LaTeX Font|Package|Missing|Rerun|multiply defined|undefined|Emergency|Fatal|No file|Label|natbib|hyperref)" papers/latex/synthesis.log' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
     1	\documentclass[11pt]{article}
     2	
     3	% --- Core packages ---
     4	\usepackage[T1]{fontenc}
     5	\usepackage[utf8]{inputenc}
     6	\usepackage{lmodern}
     7	\usepackage{amsmath,amssymb,amsthm}
     8	\usepackage[a4paper,margin=1in]{geometry}
     9	\usepackage[nopatch=footnote]{microtype}
    10	\usepackage{csquotes}
    11	\usepackage{enumitem}
    12	\usepackage{xcolor}
    13	\usepackage{tikz}
    14	\usepackage{setspace}
    15	\usepackage{hyperref}
    16	\usepackage{cleveref}
    17	
    18	\hypersetup{
    19	  colorlinks=true,
    20	  linkcolor=blue!40!black,
    21	  citecolor=blue!40!black,
    22	  urlcolor=blue!40!black
    23	}
    24	
    25	% --- Theorem-style environments adapted for theology ---
    26	\newtheoremstyle{theology}%
    27	  {1.0em}% above
    28	  {1.0em}% below
    29	  {\itshape}% body font
    30	  {}% indent
    31	  {\bfseries}% head font
    32	  {.}% punctuation after head
    33	  { }% space after head
    34	  {\thmname{#1}\thmnumber{ #2}\thmnote{ (#3)}}%
    35	\theoremstyle{theology}
    36	\newtheorem{proposition}{Proposition}[section]
    37	\newtheorem{definition}[proposition]{Definition}
    38	\newtheorem{citepassage}[proposition]{Citation}
    39	\newtheorem{thesis}[proposition]{Thesis}
    40	\theoremstyle{remark}
    41	\newtheorem{remark}[proposition]{Remark}
    42	
    43	% Block-quote style for Scripture
    44	\newenvironment{scripture}[1]
    45	  {\begin{quote}\itshape\small\noindent #1\par\nopagebreak\smallskip\noindent}
    46	  {\end{quote}}
    47	
    48	% --- GrokRxiv sidebar (page 1 only, rotated, like expectations.tex) ---
    49	\definecolor{grokgray}{RGB}{110,110,110}
    50	\AddToHook{shipout/background}{%
    51	  \ifnum\value{page}=1
    52	    \begin{tikzpicture}[remember picture, overlay]
    53	      \node[
    54	        rotate=90,
    55	        anchor=south,
    56	        font=\large\sffamily\bfseries\color{grokgray},
    57	        inner sep=0pt
    58	      ] at ([xshift=38pt, yshift=0.52\paperheight]current page.south west)
    59	      {GrokRxiv:2026.05.synthesis\quad[\,theology.systematic\,]\quad 03 May 2026};
    60	    \end{tikzpicture}
    61	  \fi
    62	}
    63	
    64	\title{\textbf{The Triple Knot: Faith and Gratitude as the Untying\\
    65	of Pride, Expectation, and Perfectionism}\\[0.4em]
    66	{\large A Synthesis of Three Companion Papers in\\
    67	Christian Moral and Pastoral Theology}}
    68	
    69	\author{Matthew Long\\
    70	\textit{The YonedaAI Collaboration}\\
    71	\textit{YonedaAI Research Collective}\\
    72	Chicago, IL\\
    73	\texttt{matthew@yonedaai.com}\, $\cdot$\, \url{https://yonedaai.com}}
    74	
    75	\date{3 May 2026}
    76	
    77	\begin{document}
    78	\maketitle
    79	\thispagestyle{empty}
    80	
    81	\begin{abstract}
    82	\noindent
    83	Three companion papers, here gathered as Parts~I, II, and III of a single
    84	argument, have separately developed the Christian theological diagnosis of
    85	\emph{expectations}, \emph{perfectionism}, and \emph{pride}. This synthesis
    86	contends that the three are not three vices but one disorder seen from
    87	three angles, and that they form a closed loop: pride, the structural refusal
    88	of dependence on God, generates an entitlement-script which expresses
    89	itself as demand-expectation; demand-expectation, applied to the self,
    90	hardens into perfectionism; and perfectionism, in its most religious dress,
    91	is itself the chief form of \emph{spiritual pride}, returning the loop to its
    92	origin. We articulate this loop in the technical vocabulary of the historic
    93	tradition---Augustine on \emph{aversio a Deo} and \emph{conversio ad se},
    94	Aquinas on \emph{spes} and \emph{superbia}, Luther on \emph{simul iustus et
    95	peccator}, Calvin on the binding of hope to faith---and we develop a
    96	constructive thesis: \emph{faith} and \emph{gratitude} together constitute
    97	the dual antidote that unties the knot. Faith breaks pride at its root by
    98	relocating self-confidence onto the character of God and the imputed
    99	righteousness of Christ (Phil 3:8--9; Heb 11:1); gratitude breaks the
   100	demand-form of expectation at its root by treating life as gift rather
   101	than payout (James 1:17; Phil 4:6; 1 Thess 5:18). Where faith and
   102	gratitude operate, expectations soften into hope (Rom 5:3--5),
   103	perfectionism dissolves into the rest of Hebrews 4, and pride is replaced
   104	by what Keller, following Edwards, calls \emph{self-forgetfulness}. We
   105	develop the relational damage---how each disorder misascribes God's
   106	character, providence, and grace---and close with a constructive pastoral
   107	theology: practices, postures, and the gospel's structural answer in the
   108	kenosis of Christ (Phil 2:5--11). The synthesis aims neither to repeat the
   109	companion papers nor to summarize them, but to display the structural
   110	unity which the separate diagnoses presuppose and which makes a single
   111	gospel adequate to all three.
   112	
   113	\smallskip
   114	\noindent\textbf{Keywords:} pride, expectation, perfectionism, faith,
   115	gratitude, hope, rest, self-forgetfulness, kenosis, Augustine, Aquinas,
   116	Luther, Calvin, Lewis, Keller, Niebuhr, pastoral theology.
   117	\end{abstract}
   118	
   119	\begingroup\small
   120	\tableofcontents
   121	\endgroup
   122	\clearpage
   123	
   124	% =====================================================================
   125	\section{Introduction: Three Vices, One Disorder}
   126	\label{sec:intro}
   127	% =====================================================================
   128	
   129	The Christian moral tradition is unusually candid about its enemies. It does
   130	not pretend that the Christian life is endangered chiefly by a roster of
   131	discrete misbehaviors; it teaches, rather, that beneath the visible
   132	catalogue of sins lies a deeper disorder of the heart from which the
   133	catalogue grows. Augustine names this deeper disorder \emph{superbia}.
   134	Calvin calls it the lack of self-knowledge. Pascal calls it \emph{le moi
   135	ha\"issable}. Kierkegaard locates it in despair; Niebuhr in spiritual pride;
   136	Lewis in ``The Great Sin''; Keller in self-regard.\footnote{See
   137	respectively Augustine, \emph{De Civitate Dei} XIV.13; Calvin,
   138	\emph{Institutes} I.1.1--3; Pascal, \emph{Pens\'ees} \S455 (Krailsheimer);
   139	Kierkegaard, \emph{The Sickness Unto Death}; Niebuhr, \emph{The Nature and
   140	Destiny of Man}, vol.\ 1, ch.\ 7; C.\ S.\ Lewis, \emph{Mere Christianity},
   141	III.8 (``The Great Sin''); Timothy Keller, \emph{The Freedom of
   142	Self-Forgetfulness}.} The wager of this paper is that three apparently
   143	distinct disorders---unmet expectations, perfectionism, and pride---are
   144	in fact this one disorder seen at three different focal lengths.
   145	
   146	The three companion papers \cite{long-expectations,long-perfectionism,long-pride},
   147	to which this synthesis refers throughout as Parts~I, II, and III, argue
   148	each in its own register. They are independent papers
   149	issued in the same series and are referenced here as the prior installments
   150	of a four-part project; readers who have not seen them can recover their
   151	core diagnoses from the summaries given below and in \cref{sec:reading},
   152	but the substantive lexical, exegetical, and historical argumentation in
   153	support of those diagnoses lives in the companion papers and is not
   154	reproduced here. Part~I (``Expectations: The Quiet Idolatry of
   155	\emph{Should}'') develops the distinction between biblical hope (NT
   156	\emph{elpis}) and demand-expectation, tracing the heart's shift from
   157	receiving a future to issuing a script. Part~II (``Perfectionism: The
   158	Refusal to Be Saved'') argues that perfectionism, properly defined, is a
   159	structural refusal of grace, and that the New Testament vocabulary of
   160	``perfection''---above all the much-abused \textit{teleios} of Matt
   161	5:48---has been mistranslated and mispreached into a demand for
   162	flawlessness which the Greek itself does not bear. Part~III (``Pride:
   163	The Closed Heart'') develops, through Augustine, Aquinas, Bernard, Luther,
   164	and Lewis, the doctrine of pride as the structural refusal of
   165	dependence on God. Each paper is, on its own terms, a sufficient
   166	diagnosis. None, on its own terms, displays the deeper unity.
   167	
   168	This synthesis displays the unity. We argue four things, which we will
   169	state here in compressed form and unfold in the sections that follow.
   170	
   171	\begin{thesis}[Unity of the disorder]
   172	\label{thesis:unity}
   173	The three vices---pride, demand-expectation, and perfectionism---are not
   174	three independent disorders but one disorder seen from three angles.
   175	\emph{Pride} is the disorder's root structure: the refusal of dependence
   176	on God. \emph{Demand-expectation} is its outward face: the entitlement
   177	script the proud heart writes for reality. \emph{Perfectionism} is its
   178	inward face: the entitlement script the proud heart writes for itself.
   179	\end{thesis}
   180	
   181	\begin{thesis}[Closure of the loop]
   182	\label{thesis:loop}
   183	The three are not merely related; they form a closed loop.
   184	\emph{Pride generates expectations}; \emph{expectations beget
   185	perfectionism}; \emph{perfectionism is itself religious pride}. Each
   186	member of the triple supports and reproduces the others, and so each
   187	local victory tends to be illusory: a perfectionist's redoubled effort
   188	heightens his pride; a proud man's chastened expectations resurface as
   189	self-pity; a humbled person's relinquished self-pity calcifies into a new
   190	script of how God and others should now reward his humility.
   191	\end{thesis}
   192	
   193	\begin{thesis}[Dual antidote]
   194	\label{thesis:antidote}
   195	The remedy adequate to the loop is itself dual. \emph{Faith}---the
   196	relocation of self-confidence onto God's character and Christ's imputed
   197	righteousness (Phil 3:8--9; Heb 11:1)---breaks pride at its root.
   198	\emph{Gratitude}---the treating of life as gift (Jas 1:17;
   199	1 Thess 5:18)---breaks the demand-form of expectation at its root.
   200	Together they constitute the receiving and responding organs of the
   201	gospel-shaped soul. Neither is sufficient alone: faith without gratitude
   202	becomes proud assurance; gratitude without faith becomes sentimental
   203	piety.
   204	\end{thesis}
   205	
   206	\begin{thesis}[Rectification]
   207	\label{thesis:rectification}
   208	When faith and gratitude are operating, the three disordered movements
   209	are not merely suppressed but \emph{rectified} into their proper
   210	counterparts. Demand-expectation is rectified into hope (Rom 5:3--5);
   211	perfectionism is rectified into rest (Heb 4:9--11); pride is rectified
   212	into self-forgetfulness (Phil 2:3; 1 Cor 4:1--7). The Christian life
   213	is, in part, the long apprenticeship to that triple rectification.
   214	\end{thesis}
   215	
   216	We unfold these four theses across the sections that follow.
   217	\Cref{sec:reading} reads the three companion papers structurally,
   218	displaying their shared diagnostic grammar. \Cref{sec:loop} argues the
   219	closure of the loop. \Cref{sec:misascriptions} develops the relational
   220	damage as a triple misascription of God's character, providence, and
   221	grace. \Cref{sec:faith} treats faith as the receiving organ;
   222	\Cref{sec:gratitude} treats gratitude as the responding organ.
   223	\Cref{sec:hope}, \Cref{sec:rest}, and \Cref{sec:selfforget} treat
   224	the three rectified counterparts---hope, rest, and self-forgetfulness.
   225	\Cref{sec:meansofgrace} develops the means of grace as the daily
   226	structure of untying. \Cref{sec:cases} offers four pastoral cases.
   227	\Cref{sec:conclusion} concludes with the kenotic shape of joy.
   228	
   229	A brief methodological remark is in order. This is a work of constructive
   230	synthesis, not of independent investigation. The companion papers
   231	\cite{long-expectations,long-perfectionism,long-pride} are independent,
   232	self-contained articles in the same series; this paper is a capstone
   233	that builds upon them rather than a chapter within a single composite
   234	volume. We assume the conclusions of the three companion papers, and we
   235	cite them by Part rather than by section number where the cross-reference
   236	is structural rather than verbal. We engage primary sources where the
   237	synthesis requires fresh argument and defer to the companion papers where
   238	it does not. The intended reader has either read the three companion
   239	papers or has access to them; the more casual reader can still follow
   240	the argument, since each section restates its core claim before
   241	extending it.
   242	
   243	A note on notation. We make limited use, in \cref{sec:loop} and a few
   244	allied places, of single-letter abbreviations \(P\), \(E\), and \(Q\)
   245	for the three disordered movements named in this paper. The notation is
   246	heuristic, intended only to make the structural claims in
   247	\cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p,prop:closed-loop}
   248	unusually portable: the reader can carry the diagnostic from a
   249	propositional summary back into the prose without re-deriving it. It is
   250	not a covert claim that pastoral theology can be reduced to a calculus,
   251	and the prose around the propositions is self-sufficient for the reader
   252	who prefers the older idiom of theological writing.
   253	
   254	A note on translation. Scripture is cited from the King James Version
   255	throughout, in keeping with the established style of the three companion
   256	papers and for the public-domain availability and the Greek- and
   257	Hebrew-transparency of its rendering at several pivotal points (above
   258	all in \emph{teleios} as ``perfect''). Where the KJV obscures a relevant
   259	nuance, modern translations and the underlying Greek or Hebrew are noted
   260	in line. A reader translating the argument into a confessional setting

 succeeded in 0ms:
27:Package: fontenc 2025/07/18 v2.1d Standard LaTeX package
30:Package: inputenc 2024/02/08 v1.3d Input encoding file
35:Package: lmodern 2015/05/01 v1.6.1 Latin Modern Fonts
36:LaTeX Font Info:    Overwriting symbol font `operators' in version `normal'
38:LaTeX Font Info:    Overwriting symbol font `letters' in version `normal'
40:LaTeX Font Info:    Overwriting symbol font `symbols' in version `normal'
42:LaTeX Font Info:    Overwriting symbol font `largesymbols' in version `normal'
44:LaTeX Font Info:    Overwriting symbol font `operators' in version `bold'
46:LaTeX Font Info:    Overwriting symbol font `letters' in version `bold'
48:LaTeX Font Info:    Overwriting symbol font `symbols' in version `bold'
50:LaTeX Font Info:    Overwriting symbol font `largesymbols' in version `bold'
52:LaTeX Font Info:    Overwriting math alphabet `\mathbf' in version `normal'
54:LaTeX Font Info:    Overwriting math alphabet `\mathsf' in version `normal'
56:LaTeX Font Info:    Overwriting math alphabet `\mathit' in version `normal'
58:LaTeX Font Info:    Overwriting math alphabet `\mathtt' in version `normal'
60:LaTeX Font Info:    Overwriting math alphabet `\mathbf' in version `bold'
62:LaTeX Font Info:    Overwriting math alphabet `\mathsf' in version `bold'
64:LaTeX Font Info:    Overwriting math alphabet `\mathit' in version `bold'
66:LaTeX Font Info:    Overwriting math alphabet `\mathtt' in version `bold'
70:Package: amsmath 2025/07/09 v2.17z AMS math features
75:Package: amstext 2024/11/17 v2.01 AMS text
83:Package: amsbsy 1999/11/29 v1.2d Bold Symbols
87:Package: amsopn 2022/04/08 v2.04 operator names
107:LaTeX Font Info:    Redeclaring font encoding OML on input line 742.
108:LaTeX Font Info:    Redeclaring font encoding OMS on input line 743.
138:Package: amssymb 2013/01/14 v3.01 AMS font symbols
141:Package: amsfonts 2013/01/14 v3.01 Basic AMSFonts support
144:LaTeX Font Info:    Redeclaring math symbol \hbar on input line 98.
145:LaTeX Font Info:    Overwriting math alphabet `\mathfrak' in version `bold'
149:Package: amsthm 2020/05/29 v2.20.6
161:Package: geometry 2026/03/07 v6.0 Page Geometry
164:Package: keyval 2022/05/29 v1.15 key=value parser (DPC)
168:Package: ifvtex 2019/10/25 v1.7 ifvtex legacy package. Use iftex instead.
171:Package: iftex 2024/12/12 v1.0g TeX engine tests
187:Package: microtype 2026/03/01 v3.2d Micro-typographical refinements (RS)
190:Package: etoolbox 2025/10/02 v2.5m e-TeX tools for LaTeX (JAW)
213:Package microtype Info: Loading configuration file microtype.cfg.
221:Package: csquotes 2024-04-04 v5.2o context-sensitive quotations (JAW)
233:Package csquotes Info: Trying to load configuration file 'csquotes.cfg'...
234:Package csquotes Info: ... configuration file loaded successfully.
240:Package: enumitem 2025/02/06 v3.11 Customized lists
249:Package: xcolor 2024/09/29 v3.02 LaTeX color extensions (UK)
254:Package xcolor Info: Driver file: pdftex.def on input line 274.
260:Package xcolor Info: Model `cmy' substituted by `cmy0' on input line 1349.
261:Package xcolor Info: Model `hsb' substituted by `rgb' on input line 1353.
262:Package xcolor Info: Model `RGB' extended on input line 1365.
263:Package xcolor Info: Model `HTML' substituted by `rgb' on input line 1367.
264:Package xcolor Info: Model `Hsb' substituted by `hsb' on input line 1368.
265:Package xcolor Info: Model `tHsb' substituted by `hsb' on input line 1369.
266:Package xcolor Info: Model `HSB' substituted by `hsb' on input line 1370.
267:Package xcolor Info: Model `Gray' substituted by `gray' on input line 1371.
268:Package xcolor Info: Model `wave' substituted by `hsb' on input line 1372.
283:Package: pgfrcs 2025-08-29 v3.1.11a (3.1.11a)
285:Package: pgf 2025-08-29 v3.1.11a (3.1.11a)
289:Package: graphicx 2024/12/31 v1.2e Enhanced LaTeX Graphics (DPC,SPQR)
292:Package: graphics 2024/08/06 v1.4g Standard LaTeX Graphics (DPC,SPQR)
295:Package: trig 2023/12/02 v1.11 sin cos tan (DPC)
300:Package graphics Info: Driver file: pdftex.def on input line 106.
307:Package: pgfsys 2025-08-29 v3.1.11a (3.1.11a)
361:Package: pgfcore 2025-08-29 v3.1.11a (3.1.11a)
504:Package: pgfcomp-version-0-65 2025-08-29 v3.1.11a (3.1.11a)
510:Package: pgfcomp-version-1-18 2025-08-29 v3.1.11a (3.1.11a)
518:Package: pgffor 2025-08-29 v3.1.11a (3.1.11a)
526:Package: tikz 2025-08-29 v3.1.11a (3.1.11a)
565:Package: setspace 2022/12/04 v6.7b set line spacing
567:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
568:Package: hyperref 2026-01-29 v7.01p Hypertext links for LaTeX
571:Package: kvsetkeys 2022-10-05 v1.19 Key value parser (HO)
574:Package: kvdefinekeys 2019-12-19 v1.6 Define keys (HO)
577:Package: pdfescape 2019/12/09 v1.15 Implements pdfTeX's escape features (HO)
580:Package: ltxcmds 2023-12-04 v1.26 LaTeX kernel commands for general use (HO)
583:Package: pdftexcmds 2020-06-27 v0.33 Utility functions of pdfTeX for LuaTeX (HO
587:Package: infwarerr 2019/12/03 v1.5 Providing info/warning/error messages (HO)
589:Package pdftexcmds Info: \pdf@primitive is available.
590:Package pdftexcmds Info: \pdf@ifprimitive is available.
591:Package pdftexcmds Info: \pdfdraftmode found.
594:Package: hycolor 2020-01-27 v1.10 Color options for hyperref/bookmark (HO)
596:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/nameref.sty
597:Package: nameref 2026-01-29 v2.58 Cross-referencing by name of section
600:Package: refcount 2019/12/15 v3.6 Data extraction from label references (HO)
604:Package: gettitlestring 2019/12/15 v1.6 Cleanup title references (HO)
606:Package: kvoptions 2022-06-15 v3.15 Key value format for package options (HO)
611:Package: stringenc 2019/11/29 v1.12 Convert strings between diff. encodings (HO
618:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/pd1enc.def
624:Package: intcalc 2019/12/15 v1.3 Expandable calculations with integers (HO)
628:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def
633:Package hyperref Info: Hyper figures OFF on input line 4201.
634:Package hyperref Info: Link nesting OFF on input line 4206.
635:Package hyperref Info: Hyper index ON on input line 4209.
636:Package hyperref Info: Plain pages OFF on input line 4216.
637:Package hyperref Info: Backreferencing OFF on input line 4221.
638:Package hyperref Info: Implicit mode ON; LaTeX internals redefined.
639:Package hyperref Info: Bookmarks ON on input line 4468.
644:Package: url 2013/09/16  ver 3.4  Verb mode for urls, etc.
650:Package: bitset 2019/12/09 v1.3 Handle bit-vector datatype (HO)
653:Package: bigintcalc 2019/12/15 v1.5 Expandable calculations on big integers (HO
659:Package hyperref Info: Hyper figures OFF on input line 6084.
660:Package hyperref Info: Link nesting OFF on input line 6089.
661:Package hyperref Info: Hyper index ON on input line 6092.
662:Package hyperref Info: backreferencing OFF on input line 6099.
663:Package hyperref Info: Link coloring OFF on input line 6104.
664:Package hyperref Info: Link coloring with OCG OFF on input line 6109.
665:Package hyperref Info: PDF/A mode OFF on input line 6114.
670:Package hyperref Info: Driver (autodetected): hpdftex.
672:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hpdftex.def
678:Package: rerunfilecheck 2025-06-21 v1.11 Rerun checks for auxiliary files (HO)
681:Package: uniquecounter 2019/12/15 v1.4 Provide unlimited unique counter (HO)
683:Package uniquecounter Info: New unique counter `rerunfilecheck' on input line 2
688:Package: cleveref 2018/03/27 v0.21.4 Intelligent cross-referencing
689:Package cleveref Info: `hyperref' support loaded on input line 2370.
700:Package cleveref Info: `amsthm' support loaded on input line 3026.
703:Package hyperref Info: Option `colorlinks' set `true' on input line 23.
705:Package csquotes Info: Checking for multilingual support...
706:Package csquotes Info: ... none found.
707:LaTeX Font Info:    Trying to load font information for T1+lmr on input line 77
719:LaTeX Font Info:    Checking defaults for OML/cmm/m/it on input line 77.
720:LaTeX Font Info:    ... okay on input line 77.
721:LaTeX Font Info:    Checking defaults for OMS/cmsy/m/n on input line 77.
722:LaTeX Font Info:    ... okay on input line 77.
723:LaTeX Font Info:    Checking defaults for OT1/cmr/m/n on input line 77.
724:LaTeX Font Info:    ... okay on input line 77.
725:LaTeX Font Info:    Checking defaults for T1/cmr/m/n on input line 77.
726:LaTeX Font Info:    ... okay on input line 77.
727:LaTeX Font Info:    Checking defaults for TS1/cmr/m/n on input line 77.
728:LaTeX Font Info:    ... okay on input line 77.
729:LaTeX Font Info:    Checking defaults for OMX/cmex/m/n on input line 77.
730:LaTeX Font Info:    ... okay on input line 77.
731:LaTeX Font Info:    Checking defaults for U/cmr/m/n on input line 77.
732:LaTeX Font Info:    ... okay on input line 77.
733:LaTeX Font Info:    Checking defaults for PD1/pdf/m/n on input line 77.
734:LaTeX Font Info:    ... okay on input line 77.
735:LaTeX Font Info:    Checking defaults for PU/pdf/m/n on input line 77.
736:LaTeX Font Info:    ... okay on input line 77.
773:Package microtype Info: Applying patch `item' on input line 77.
774:Package microtype Info: Applying patch `toc' on input line 77.
775:Package microtype Info: Applying patch `eqnum' on input line 77.
776:Package microtype Info: Applying patch `verbatim' on input line 77.
778:Package microtype Info: Generating PDF output.
779:Package microtype Info: Character protrusion enabled (level 2).
780:Package microtype Info: Using default protrusion set `alltext'.
781:Package microtype Info: Automatic font expansion enabled (level 2),
783:Package microtype Info: Using default expansion set `alltext-nott'.
784:Package microtype Info: Patching command `\showhyphens'.
785:Package microtype Info: No adjustment of tracking.
786:Package microtype Info: No adjustment of interword spacing.
787:Package microtype Info: No adjustment of character kerning.
806:Package: epstopdf-base 2020-01-24 v2.11 Base part for package epstopdf
807:Package epstopdf-base Info: Redefining graphics rule for `.eps' on input line 4
814:Package hyperref Info: Link coloring ON on input line 77.
820:LaTeX Font Info:    Trying to load font information for OT1+lmr on input line 7
826:LaTeX Font Info:    Trying to load font information for OML+lmm on input line 7
832:LaTeX Font Info:    Trying to load font information for OMS+lmsy on input line 
838:LaTeX Font Info:    Trying to load font information for OMX+lmex on input line 
844:LaTeX Font Info:    External font `lmex10' loaded for size
846:LaTeX Font Info:    External font `lmex10' loaded for size
848:LaTeX Font Info:    External font `lmex10' loaded for size
850:LaTeX Font Info:    Trying to load font information for U+msa on input line 79.
859:LaTeX Font Info:    Trying to load font information for U+msb on input line 79.
868:LaTeX Font Info:    Trying to load font information for T1+lmtt on input line 7
874:Package microtype Info: Loading generic protrusion settings for font family
879:LaTeX Font Info:    External font `lmex10' loaded for size
881:LaTeX Font Info:    External font `lmex10' loaded for size
883:LaTeX Font Info:    External font `lmex10' loaded for size
885:LaTeX Font Info:    Trying to load font information for T1+lmss on input line 8
891:Package microtype Info: Loading generic protrusion settings for font family
903:LaTeX Font Info:    External font `lmex10' loaded for size
905:LaTeX Font Info:    External font `lmex10' loaded for size
910:LaTeX Font Info:    Trying to load font information for TS1+lmr on input line 3
917:LaTeX Font Info:    External font `lmex10' loaded for size
921:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
922:(hyperref)                removing `math shift' on input line 377.
925:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
926:(hyperref)                removing `\to' on input line 377.
929:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
930:(hyperref)                removing `math shift' on input line 377.
933:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
934:(hyperref)                removing `\to' on input line 377.
937:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
938:(hyperref)                removing `math shift' on input line 377.
941:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
942:(hyperref)                removing `\to' on input line 377.
946:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
947:(hyperref)                removing `\\' on input line 553.
951:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
952:(hyperref)                removing `\\' on input line 797.
960:Package rerunfilecheck Info: File `synthesis.out' has not changed.

exec
/usr/local/bin/zsh -lc "rg -n \"\\\\(usepackage|documentclass|bibliography|bibliographystyle|cite|ref|label|includegraphics|input|chapter|section|subsection|url|href|emph|textit|textbf|begin|end)\" papers/latex/synthesis.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 2 in 0ms:
rg: regex parse error:
    (?:\(usepackage|documentclass|bibliography|bibliographystyle|cite|ref|label|includegraphics|input|chapter|section|subsection|url|href|emph|textit|textbf|begin|end))
                                                                                                                                                                       ^
error: unopened group

codex
The log is clean for hard errors and unresolved refs/citations, but it does report hyperref bookmark warnings. I’m checking the exact source constructs now and scanning for formatting inconsistencies that won’t necessarily appear as compile failures.
exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.tex | sed -n '261,620p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   261	that prefers a modern scholarly translation (e.g.\ ESV or NRSV) will
   262	find that the substance survives the change of cadence without
   263	distortion at any of the load-bearing points; the argument is
   264	exegetical, not translational.
   265	
   266	A note on publication context. This paper, with the three companion
   267	papers, is issued under the GrokRxiv preprint identifier (see the page
   268	sidebar) within the YonedaAI Research Collective. These project-specific
   269	identifiers function here in the manner of a series number; the
   270	substantive argument is independent of the publication frame, and the
   271	reader of a journal-formatted version may freely substitute conventional
   272	institutional metadata.
   273	
   274	% =====================================================================
   275	\section{Reading Parts I, II, and III Together}
   276	\label{sec:reading}
   277	% =====================================================================
   278	
   279	The companion papers are organized along independent axes. Part I traces
   280	expectations through a lexicon of hope (Hebrew \emph{q\=aw\=ah},
   281	\emph{y\=ahal}; Greek \emph{elpis}, \emph{prosdoki\'a}); Part II traces
   282	perfectionism through a lexicon of completion (Greek \emph{teleios},
   283	\emph{katartiz\=o}, \emph{teleiot\=es}; Hebrew \emph{t\=am\^im});
   284	Part III traces pride through a lexicon of altitude (Hebrew \emph{g\=a'\^on},
   285	\emph{r\^um}, \emph{g\=a\d{b}ah}; Greek \emph{hyper\=ephania},
   286	\emph{kenodoxia}, \emph{alazoneia}; Latin \emph{superbia}). Three
   287	independent vocabularies, three independent arguments.
   288	
   289	The synthesis claim is that, beneath the lexical independence, the three
   290	papers describe one structural movement of the heart. The structural
   291	movement is what Augustine calls the \emph{aversio a Deo et conversio ad
   292	se}: the will's turning away from God and turning to itself.\footnote{Augustine, \emph{De Civitate Dei} XIV.13: ``the wicked
   293	will, then, is the first evil... and that wicked will is, in a word,
   294	nothing else than a falling away from the work of God to its own works.''}
   295	The turning is one act with three faces. \emph{Toward the future}, it
   296	appears as demand-expectation: a refusal to receive what God will give,
   297	and a script for what I will accept. \emph{Toward the self}, it appears
   298	as perfectionism: a refusal to receive grace at \emph{this} level of
   299	performance, and a script for what I must achieve before I will accept
   300	myself. \emph{Toward the structure of the soul as such}, it appears as
   301	pride: a refusal of dependence as such, with everything that follows.
   302	
   303	We can summarize the three companion papers in a compressed display.
   304	
   305	\begin{definition}[The disordered triple, summary]
   306	\label{def:triple}
   307	Let \(P\), \(E\), and \(Q\) name the three disordered movements treated
   308	in Parts III, I, and II respectively:
   309	\begin{itemize}
   310	\item \(P\) (\emph{pride}, Part III) --- the disordered love of one's
   311	  own excellence, the structural refusal of dependence on God; Latin
   312	  \emph{superbia}, Greek \emph{hyper\=ephania}.
   313	\item \(E\) (\emph{demand-expectation}, Part I) --- the issuing of a
   314	  script for the future, others, and God to obey; the closed-form
   315	  counterpart of biblical hope.
   316	\item \(Q\) (\emph{perfectionism}, Part II) --- the disposition to
   317	  require flawless performance, by self or others, as a precondition for
   318	  acceptance; the structural refusal of grace at the level of the self.
   319	\end{itemize}
   320	\end{definition}
   321	
   322	The choice of \(Q\) for perfectionism, rather than the more obvious \(F\)
   323	for ``flawlessness'' or \(P_{2}\), is deliberate: it lets us reserve
   324	\(P\) for pride without subscript. The notation is heuristic, not a
   325	covert reduction of the pastoral life to symbol-pushing; it allows the
   326	relational claims that follow to be stated compactly.
   327	
   328	The three vices share four features. We list them, anticipating the
   329	arguments of the next section.
   330	
   331	\begin{enumerate}[label=(\alph*),leftmargin=2em]
   332	\item \emph{They are alike structural, not merely behavioral.} None of
   333	  the three is a particular sin in the act-list sense (a lie, a theft,
   334	  an angry word). All three are dispositional: a settled \emph{stance}
   335	  of the heart that produces particular behaviors as its symptoms.
   336	\item \emph{They are alike forms of unbelief.} Each rejects something
   337	  about who God is and what he is presently doing: pride rejects God's
   338	  sufficiency, demand-expectation rejects his providence, perfectionism
   339	  rejects his grace.
   340	\item \emph{They are alike disguised in piety.} Each presents itself in
   341	  religious dress. The proud heart can call its pride zeal; the
   342	  expectant heart can call its demands faith; the perfectionist can
   343	  call his anxiety holiness. The disguise is part of the structure:
   344	  if the disorder were transparently disordered, it would be too
   345	  obviously self-defeating to persist.
   346	\item \emph{They are alike opaque to the host.} ``The pride of thine
   347	  heart hath deceived thee'' (Obad 1:3). All three vices have, as part
   348	  of their structure, a tendency to hide from the one in whom they
   349	  reside. They are therefore corrected not chiefly by introspection but
   350	  by the external word of Scripture and by the ministry of the body
   351	  of Christ in confession and friendship.
   352	\end{enumerate}
   353	
   354	These four features are what allow the three vices to compose into one
   355	disorder. If they were merely behavioral, they could be enumerated and
   356	treated separately; if they were not all forms of unbelief, they would
   357	not all yield to faith; if they were not all disguised in piety, they
   358	would not require the gospel to expose them; if they were not all
   359	opaque, they would not require an outside word.
   360	
   361	\begin{remark}[The grain of the tradition]
   362	The Christian tradition's habit of speaking of \emph{the} sin (singular),
   363	even where it enumerates seven or eight \emph{logismoi}, reflects the
   364	same intuition. Cassian's eight thoughts and Gregory's seven sins do not
   365	deny their interrelation; they catalogue manifestations of the one
   366	\emph{aversio}. Our synthesis stands, in this respect, in the line of
   367	Augustine, Aquinas (who roots every sin in a turning toward a finite
   368	good as if it were the supreme good), and Bernard of Clairvaux.\footnote{Aquinas, \emph{Summa Theologiae}
   369	II--II q.\ 162 a.\ 7: pride is, in a sense, the root of every sin
   370	because every sin involves a preference for one's own will above God's.
   371	Bernard, \emph{De gradibus humilitatis et superbiae}, charts twelve
   372	descending steps of pride, each of which is recognizably a movement of
   373	the same disorder rather than a new vice.}
   374	\end{remark}
   375	
   376	% =====================================================================
   377	\section{The Closed Loop: Pride \(\to\) Expectation \(\to\) Perfectionism \(\to\) Pride}
   378	\label{sec:loop}
   379	% =====================================================================
   380	
   381	We now argue \cref{thesis:loop} in detail. The argument has three
   382	moments, each of which displays one of the three implications, and a
   383	fourth which displays the closure.
   384	
   385	\subsection{Pride generates expectations}
   386	
   387	\begin{proposition}[\(P \Rightarrow E\)]\label{prop:p-implies-e}
   388	Pride, defined as the structural refusal of dependence on God,
   389	generates demand-expectation as its native output toward the future
   390	and toward others.
   391	\end{proposition}
   392	
   393	\begin{proof}[Argument]
   394	The proud heart, by definition, occupies the position that belongs to
   395	God: it is the author of its own life, the proper recipient of life's
   396	goods, and the arbiter of how things should go. Each of these
   397	self-arrogations has a future-directed entailment. \emph{If I am the
   398	author}, my plot must be respected. \emph{If I am the proper
   399	recipient}, my account must be paid. \emph{If I am the arbiter}, my
   400	verdict must hold. The future is therefore not received from God but
   401	specified by me, with God, providence, and others as the actors expected
   402	to perform on cue. This is the formal structure of demand-expectation,
   403	which Part I distinguishes from biblical hope by its closure: it does
   404	not say ``whatever you give, Lord, will be good,'' but ``\(X\) had
   405	better come, and on \(t\),'' where \(X\) and \(t\) are specified in
   406	advance. The script is the daily output of the prideful self-arrogation.
   407	James 4:13--16 makes the structural point: ``Go to now, ye that say,
   408	To day or to morrow we will go into such a city, and continue there a
   409	year, and buy and sell, and get gain... ye rejoice in your boastings:
   410	all such rejoicing is evil.'' The boast and the script are the same
   411	thing. Hence \(P \Rightarrow E\). \end{proof}
   412	
   413	The proposition has the converse direction as a partial corollary:
   414	where demand-expectations are operative, some structural pride is at
   415	work, even if the host has never described himself as proud. This is
   416	the diagnostic value of unmet expectation that Keller emphasizes in
   417	\emph{Counterfeit Gods}: ``Every disappointment is a window onto an
   418	idol.''\footnote{Timothy Keller, \emph{Counterfeit Gods}, ch.\ 1.} The
   419	window opens, on Keller's analysis, onto a finite good treated as if it
   420	were the supreme good; on our analysis, the same window opens onto the
   421	prideful self-arrogation that licensed the treatment.
   422	
   423	\begin{remark}[Pride and entitlement]
   424	The contemporary moral vocabulary of ``entitlement'' tracks this
   425	proposition closely, though without its theological depth. The
   426	psychologically entitled self is the prideful self in its forensic
   427	posture: it grades reality, others, and God against an interior contract
   428	which only it has signed. The Christian diagnosis goes deeper than the
   429	psychological one because it identifies the contract's signatory, not
   430	merely its breach.
   431	\end{remark}
   432	
   433	\subsection{Expectations beget perfectionism}
   434	
   435	\begin{proposition}[\(E \Rightarrow Q\)]\label{prop:e-implies-q}
   436	Demand-expectation, when its scope is turned upon the self, produces
   437	perfectionism: an absolutized expectation of flawless self-performance.
   438	\end{proposition}
   439	
   440	\begin{proof}[Argument]
   441	Demand-expectation has, in principle, three possible objects: the
   442	unfolding of providence, the behavior of others, and one's own
   443	performance. The first two cases produce, respectively, what Lewis in
   444	\emph{A Grief Observed} calls the ``cheated child'' posture toward God,
   445	and what most marriages and friendships discover sooner or later as
   446	chronic disappointment with the other. The third case is structurally
   447	peculiar. When the script's protagonist is also its scriptwriter, an
   448	absolutization occurs: every failure of performance is also a failure of
   449	the entire production. The performer cannot be detached from the
   450	performance; the verdict on the work \emph{is} the verdict on the self.
   451	This is precisely the constitutive feature of clinical
   452	perfectionism---the \emph{contingency of self-worth on flawlessness}---which
   453	the Hewitt and Flett, Frost, and Shafran literatures
   454	identify.\footnote{Hewitt and Flett, ``Perfectionism in the Self and
   455	Social Contexts'' (1991); Frost et al., ``The Dimensions of
   456	Perfectionism'' (1990); Shafran, Cooper, and Fairburn, ``Clinical
   457	Perfectionism'' (2002). See Part II for the full discussion.} What the
   458	clinical literature names as a cognitive structure, the theological
   459	analysis names as the absolutized self-directed form of demand-expectation.
   460	Hence \(E \Rightarrow Q\) where the object of \(E\) is the self.
   461	\end{proof}
   462	
   463	\begin{remark}[Why ``socially-prescribed'' perfectionism is so
   464	correlated with depression]
   465	The clinical finding that ``socially-prescribed'' perfectionism (the
   466	belief that \emph{others} require flawlessness of you) correlates more
   467	strongly with depression and suicidality than self-oriented
   468	perfectionism\footnote{Hewitt and Flett, op.\ cit.; Smith, Sherry, Chen
   469	et al., ``The Perniciousness of Perfectionism'' (2018), find a robust
   470	longitudinal association.} fits the present analysis: socially-prescribed
   471	perfectionism is the case where the script the self attributes to
   472	\emph{others} (or to God, or to society) has been internalized as the
   473	condition of acceptance. The host carries an exterior script as if it
   474	were his own. The depressive collapse is the collapse of a self that has
   475	no place to stand outside the script, because every available standing
   476	ground has been mortgaged to the script's verdict.
   477	\end{remark}
   478	
   479	\subsection{Perfectionism is religious pride}
   480	
   481	\begin{proposition}[\(Q \Rightarrow P\)]\label{prop:q-implies-p}
   482	Perfectionism is, structurally, a form of pride. It is the refusal to
   483	receive the verdict of justification by faith \emph{in this moment, on
   484	this performance}, and to insist instead that one's standing must be
   485	earned, by oneself, today.
   486	\end{proposition}
   487	
   488	\begin{proof}[Argument]
   489	Pride, in the technical sense (Part III), is the disordered love of
   490	one's own excellence: the will's settled preference for occupying the
   491	position of self-sufficiency rather than receiving life from God. The
   492	perfectionist's silent confession---\emph{If I just try harder, God will
   493	love me more}---is the formal expression of that preference at the
   494	level of justification. It refuses, at \emph{this} location of the soul,
   495	the imputed righteousness of Christ (2 Cor 5:21) and reasserts the
   496	project of \emph{having mine own righteousness, which is of the law}
   497	(Phil 3:9). Niebuhr identifies the move with precision: he calls it
   498	\emph{spiritual pride}, the most dangerous variety because invisible to
   499	its host.\footnote{Niebuhr, \emph{The Nature and Destiny of Man}, vol.\ 1,
   500	ch.\ 7. Lewis makes the same diagnosis in \emph{Mere Christianity}
   501	III.8: pride enters Christianity ``in the very middle of religious life.''}
   502	The disguise is, structurally, what makes the disorder
   503	durable: a perfectionist whose conscience accuses him of pride takes
   504	that accusation as further evidence that he is not yet trying hard
   505	enough, and the redoubled effort is itself the prideful refusal to
   506	receive. Hence \(Q \Rightarrow P\). \end{proof}
   507	
   508	\subsection{Closure of the loop}
   509	
   510	\begin{proposition}[The closed loop]\label{prop:closed-loop}
   511	\(P \Rightarrow E \Rightarrow Q \Rightarrow P\). The three implications
   512	together form a cycle. Pride generates demand-expectation;
   513	demand-expectation, turned upon the self, generates perfectionism;
   514	perfectionism, structurally, is religious pride.
   515	\end{proposition}
   516	
   517	\begin{proof}[Argument]
   518	By \cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p}.
   519	\end{proof}
   520	
   521	The closure has practical consequences. A direct attack on any single
   522	member of the triple tends to fail, because the unconverted other two
   523	quickly reproduce the conquered one. The perfectionist who relinquishes
   524	his harshness toward himself often discovers that his expectations of
   525	others harden in compensation; the proud man who chastens his
   526	expectations finds his perfectionism intensify; the disappointed lover
   527	of God who relinquishes his demand-expectation often acquires a new
   528	form of religious pride about how thoroughly he has now relinquished it.
   529	The loop reproduces.
   530	
   531	What the loop cannot survive is a remedy adequate to all three at once.
   532	That is the burden of \cref{sec:faith,sec:gratitude}: faith and
   533	gratitude, severally and together, address the loop at the level of
   534	its structure rather than at the level of any one of its three faces.
   535	
   536	\begin{remark}[Why \emph{both} faith and gratitude are required]
   537	A first attempt at remedy might propose that faith alone, since pride
   538	is the root, would suffice. The proposal underestimates the
   539	\emph{phenomenology} of the loop. Faith breaks pride at its root by
   540	relocating self-confidence onto God's character. But the proud heart
   541	can entertain a doctrine of justification by faith with the proudest
   542	possible posture: assured, instructed, theologically tidy, and inwardly
   543	unyielding. Without gratitude, the doctrine becomes another script
   544	graded against reality. Gratitude is the responding organ that prevents
   545	faith from calcifying into a new entitlement. Conversely, gratitude
   546	without faith decays into sentimental piety: a thankfulness for
   547	particular gifts unaccompanied by a stable relocation of confidence
   548	onto the Giver. The two are reciprocal and irreducible.
   549	\end{remark}
   550	
   551	% =====================================================================
   552	\section{Three Misascriptions: God-the-Employer, God-the-Betrayer,\\
   553	God-the-Conditional-Father}
   554	\label{sec:misascriptions}
   555	% =====================================================================
   556	
   557	The three vices do not merely fail to receive God; they actively
   558	\emph{misascribe} him. Each one supplies a distorted picture of who God
   559	is, what he is doing, and on what terms he is to be approached. The
   560	present section names the three misascriptions, traces their scriptural
   561	correctives, and shows that the three are not arbitrary distortions but
   562	the precise pictures of God which the three vices require in order to
   563	remain plausible to their host.
   564	
   565	\subsection{Pride and the misascription of character: God-the-Employer}
   566	
   567	The proud heart cannot bear a God who is purely gift. It can bear a God
   568	who is just; it can bear a God who is fair; it can bear, even, a
   569	demanding God---so long as the demand is the kind one might in
   570	principle satisfy. What it cannot bear is a God whose love precedes
   571	performance. The God of pride is therefore the \emph{employer-God}: a
   572	contract-issuing, performance-evaluating, wage-paying figure for whom
   573	piety is the day's work and salvation the day's pay.
   574	
   575	The Pharisee of Luke 18:9--14 prays in this register: ``God, I thank
   576	thee, that I am not as other men are.'' The thanksgiving has the form
   577	of a payslip---an itemization of contributions delivered to a God
   578	imagined as the auditor of the contributing. Jesus' diagnosis is
   579	sharp: the Pharisee \emph{prays with himself} (\emph{pros heauton}, v.
   580	11)---his prayer never reaches God because it is, structurally, a
   581	report he is delivering to himself in God's name. Religious pride
   582	\emph{cannot} pray, because it has misidentified the One to whom prayer
   583	is addressed.
   584	
   585	The scriptural correction comes in 1 Cor 4:7: ``what hast thou that
   586	thou didst not receive? now if thou didst receive it, why dost thou
   587	glory, as if thou hadst not received it?'' The verse does not abolish
   588	contribution; it abolishes the employer-image. Everything that the
   589	proud heart imagines as its contribution is itself a gift that arrived
   590	in the contributor's hand before he ever raised it. Augustine's
   591	favorite verse against pride is Augustine's favorite verse precisely
   592	because it dissolves the contract image at its root.\footnote{Augustine
   593	returns to 1 Cor 4:7 in \emph{De Praedestinatione Sanctorum} 3.7;
   594	\emph{Retractiones} II.1; and elsewhere; see also \emph{Confessions} X
   595	on the difficulty of receiving even one's own virtues as gifts.}
   596	
   597	\subsection{Demand-expectation and the misascription of providence:
   598	God-the-Betrayer}
   599	
   600	The expectant heart cannot bear a providence whose timing and shape
   601	are not its own. It can bear suffering; it can bear delay; what it
   602	cannot bear is the structural fact that what God will give is not
   603	specified in advance by what one has demanded. The God of
   604	demand-expectation is therefore the \emph{betrayer-God}: a figure who
   605	``promised'' the script and is now failing to deliver. Every unmet
   606	expectation is read as a betrayal, and the cumulative effect across
   607	years is the corrosion of trust which Lewis describes in \emph{A Grief
   608	Observed} with painful candor: ``Not that I am (I think) in much danger
   609	of ceasing to believe in God. The real danger is of coming to believe
   610	such dreadful things about Him.''\footnote{C.\ S.\ Lewis, \emph{A Grief
   611	Observed}, ch.\ 1.} Lewis's point is that he never wrote a contract
   612	with God specifying that his wife would not die of cancer. But he had
   613	nonetheless been operating, for decades, with such a contract in his
   614	heart, and the contract's breach is what produced the temptation to
   615	``believe such dreadful things about Him.''
   616	
   617	The scriptural correction is Lamentations 3:21--26 and Habakkuk
   618	3:17--18. Lamentations: ``This I recall to my mind, therefore have I
   619	hope. It is of the LORD's mercies that we are not consumed... It is
   620	good that a man should both hope and quietly wait for the salvation of

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.tex | sed -n '621,980p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   621	the LORD.'' Habakkuk: ``Although the fig tree shall not blossom...
   622	yet I will rejoice in the LORD.'' In each case, the heart is brought
   623	back from a contract-image of providence to a covenant-image: God's
   624	faithfulness is read off his character, not off the present cash-out of
   625	the script. James 1:13--17 makes the same correction in epistolary
   626	form: ``Every good gift and every perfect gift is from above, and
   627	cometh down from the Father of lights.'' The implicit polemic is
   628	against the betrayer-image: bad gifts are not from him, and good gifts
   629	are not extortable from him. He is the \emph{Father of lights} (i.e.,
   630	of the heavenly bodies whose stable order is itself a sign of his
   631	faithfulness), with whom is ``no variableness, neither shadow of
   632	turning'' (Jas 1:17).
   633	
   634	\subsection{Perfectionism and the misascription of grace:
   635	God-the-Conditional-Father}
   636	
   637	The perfectionist heart cannot bear a Father whose love is not
   638	conditioned on performance. It can bear judgment; it can bear
   639	demand; what it cannot bear is the structural fact that the Father's
   640	love precedes the child's record. The God of perfectionism is
   641	therefore the \emph{conditional-Father-God}: a Father whose love must be
   642	earned each day, whose smile is contingent on a present performance
   643	that has not yet failed, and whose displeasure must be feared at the
   644	fall of every sparrow. The condition is the wedge between the
   645	perfectionist and the gospel; even when the gospel is preached to him
   646	directly, he hears it as another performance demand: ``yes, I am
   647	saved by grace; therefore I had better be sure I am
   648	\emph{adequately} grateful, \emph{adequately} repentant,
   649	\emph{adequately} living up to the grace.'' The condition migrates
   650	from the law into the gospel, and the gospel is rendered another law.
   651	
   652	The scriptural correction is Rom 5:6--8: ``while we were yet sinners,
   653	Christ died for us.'' The verse stages a confrontation that the
   654	perfectionist's misascription cannot survive. The cross presupposes the
   655	\emph{absence} of the very performance the perfectionist is trying to
   656	deliver. The cross is not the conclusion of a satisfactory
   657	performance; it is the gift given before the performance ever
   658	began.\footnote{Brennan Manning's expression in \emph{The Ragamuffin
   659	Gospel} is canonical: ``My deepest awareness of myself is that I am
   660	deeply loved by Jesus Christ and I have done nothing to earn it or
   661	deserve it.''} Luke 15's prodigal narrative makes the same point in
   662	parable form: the father runs while the son is yet a great way off (v.\
   663	20). The running father is the death of the conditional-Father image.
   664	He does not ``wait to see whether the son will perform.'' He runs.
   665	
   666	\subsection{The triple misascription as a single false god}
   667	
   668	A pastorally-important observation closes the section. The three
   669	misascriptions---employer, betrayer, conditional Father---are not
   670	three separate idols. They are three faces of a single false god. The
   671	god of the loop is the \emph{contract god}: a deity related to
   672	believers by a contract whose terms the believer has implicitly drafted
   673	and whose performance the believer is implicitly auditing. Pride is
   674	the contract's subject (``\emph{I} contracted, \emph{I} am the active
   675	party''); demand-expectation is the contract's predicate (``\emph{thus}
   676	will the future go''); perfectionism is the contract's reflexive form
   677	(``\emph{I myself} am one of the deliverables''). To dismantle any one
   678	of the three is to dismantle a face of the contract; to dismantle the
   679	contract itself is the work of faith and gratitude.
   680	
   681	\begin{thesis}[The triple misascription]\label{thesis:misascription}
   682	Pride misascribes God's character (he becomes my employer, my judge,
   683	my cosmic vending machine). Demand-expectation misascribes his
   684	providence (every unmet expectation is read as betrayal).
   685	Perfectionism misascribes his grace (it treats grace as conditional on
   686	performance). All three are forms of unbelief about who God is. All
   687	three are addressed by the gospel's structural correction in the
   688	character, providence, and grace of the Triune God.
   689	\end{thesis}
   690	
   691	% =====================================================================
   692	\section{Faith as the Receiving Organ: Phil 3:8--9, Heb 11:1}
   693	\label{sec:faith}
   694	% =====================================================================
   695	
   696	We turn now to the dual antidote. Faith is treated in this section,
   697	gratitude in the next, and the three rectified counterparts (hope,
   698	rest, self-forgetfulness) in the three sections following.
   699	
   700	The Christian tradition has consistently described faith with a verb
   701	(\emph{credere}) before a noun, and with an object (\emph{in deum})
   702	before a content (\emph{deo}). To be faith, the act must be directed,
   703	and its direction is what determines its character. Faith \emph{in
   704	itself}---in one's own faithfulness, one's own assurance, one's own
   705	right doctrine---is not the faith the New Testament names. Faith in
   706	\emph{God}, and specifically in the God who has spoken and acted in
   707	Christ, is.
   708	
   709	\begin{definition}[Faith, biblical]\label{def:faith}
   710	\emph{Faith} (Greek \emph{pistis}) is the receiving organ of the
   711	gospel: the active relocation of self-confidence onto the character of
   712	God, the promises of God, and the imputed righteousness of Christ.
   713	Hebrews 11:1 names its formal structure (``the substance of things hoped
   714	for, the evidence of things not seen''); Phil 3:8--9 names its
   715	material content (``not having mine own righteousness... but that
   716	which is through the faith of Christ'').
   717	\end{definition}
   718	
   719	We argue that faith, so defined, is the sufficient address to pride at
   720	its root. The argument runs as follows.
   721	
   722	\begin{proposition}[Faith breaks pride]\label{prop:faith-breaks-pride}
   723	Faith, by relocating self-confidence onto God's character and Christ's
   724	righteousness, breaks pride at its structural root.
   725	\end{proposition}
   726	
   727	\begin{proof}[Argument]
   728	Pride, by \cref{def:triple}, is the disordered love of one's own
   729	excellence: the will's settled preference for self-sufficiency. Faith,
   730	by \cref{def:faith}, is the active relocation of confidence from the
   731	self to God in Christ. Where faith is operative, the self does not
   732	cease to act, but it acts \emph{from} an already-given righteousness
   733	rather than \emph{toward} a yet-to-be-secured righteousness. The
   734	structural posture of self-sufficiency is replaced by the structural
   735	posture of dependence. Pride is therefore not merely repressed but
   736	displaced: the energy that had been directed toward securing the self's
   737	excellence is freed for love of God and neighbor (Gal 5:6, ``faith
   738	which worketh by love''). \end{proof}
   739	
   740	The proposition is one form of the Reformation's central claim that
   741	justification by faith alone is the death-blow to pride. Luther in the
   742	\emph{Heidelberg Disputation} (theses 19--22) makes the point in his
   743	own register: the theologian of glory calls evil good and good evil;
   744	the theologian of the cross calls the thing what it is. The
   745	\emph{theologia crucis} is the structural humiliation of pride
   746	because it relocates ``glory'' to a place---the cross---where the
   747	proud heart cannot follow without ceasing to be
   748	proud.\footnote{Luther, \emph{Heidelberg Disputation} (1518), theses
   749	19--22; Calvin, \emph{Institutes} III.11--14, on justification as a
   750	forensic act founded on Christ's imputed righteousness, not on the
   751	believer's progress in sanctification.}
   752	
   753	\begin{remark}[Faith and the loop]
   754	Why does faith, addressing pride, suffice to address all three members
   755	of the loop? Because, as \cref{prop:closed-loop} establishes, the
   756	loop is closed: every face of the loop is sustained, in part, by the
   757	prideful self-arrogation. To break that arrogation is to undermine
   758	the loop's reproduction. But faith is not, on its own, the sufficient
   759	phenomenological remedy: the proud heart can entertain a faith
   760	proposition with maximal pride. The companion organ---gratitude---is
   761	required to convert the propositional faith into a stance.
   762	\end{remark}
   763	
   764	The argument has a Christological depth that should not be missed.
   765	Faith's object is not a generic divine character but the specific
   766	character of God revealed in Christ, and especially in the cross.
   767	Phil 2:5--11---the kenosis hymn, the central passage of Part III---is
   768	not a footnote to the doctrine of justification; it is its
   769	structural ground. The God in whom faith is to be placed is the God
   770	who, ``being in the form of God, thought it not robbery to be equal
   771	with God: but made himself of no reputation.'' Faith in such a God
   772	cannot be a posture of pride: the very act of faith assents to the
   773	non-grasping shape of the God who is its object. Hence the proposition
   774	that faith breaks pride is, at depth, the proposition that
   775	participation in Christ's kenosis (by faith) breaks the
   776	\emph{aversio} (which is pride's structural shape).
   777	
   778	\begin{citepassage}[Phil 3:8--9, KJV]
   779	Yea doubtless, and I count all things but loss for the excellency of
   780	the knowledge of Christ Jesus my Lord: for whom I have suffered the
   781	loss of all things, and do count them but dung, that I may win Christ,
   782	and be found in him, not having mine own righteousness, which is of the
   783	law, but that which is through the faith of Christ, the righteousness
   784	which is of God by faith.
   785	\end{citepassage}
   786	
   787	The Pauline cadence---\emph{ouk ech\=on em\=en dikaiosyn\=en}, ``not
   788	having mine own righteousness''---is the formal renunciation of the
   789	performance the perfectionist is trying to deliver, the entitlement
   790	the demand-expectant heart is trying to extract, and the
   791	self-sufficiency the proud heart is trying to maintain. All three
   792	disorders share the same enemy in this verse, because the verse
   793	addresses the structure all three share.
   794	
   795	% =====================================================================
   796	\section{Gratitude as the Responding Organ: James 1:17, 1 Thess 5:18,\\
   797	Phil 4:6}
   798	\label{sec:gratitude}
   799	% =====================================================================
   800	
   801	If faith is the receiving organ, gratitude is the responding organ.
   802	Faith looks to God in Christ as the source; gratitude turns over each
   803	particular gift in the hand and names it as gift. Without gratitude,
   804	faith calcifies into a doctrinal abstraction; without faith, gratitude
   805	decays into a sentimental relation to one's own circumstances. The
   806	two together compose what we will call the \emph{eucharistic shape} of
   807	the rectified soul.
   808	
   809	\begin{definition}[Gratitude, biblical]\label{def:gratitude}
   810	\emph{Gratitude} (Greek \emph{eucharistia}) is the responding organ of
   811	the gospel-shaped soul: the disposition that receives each particular
   812	good as a gift from the Father of lights (Jas 1:17), gives thanks in
   813	all things (1 Thess 5:18), and folds requests into a posture of
   814	already-given thanks (Phil 4:6).
   815	\end{definition}
   816	
   817	\begin{proposition}[Gratitude breaks demand-expectation]
   818	\label{prop:gratitude-breaks-expectation}
   819	Gratitude, by treating life as gift rather than payout, breaks the
   820	demand-form of expectation at its root, leaving the hope-form intact.
   821	\end{proposition}
   822	
   823	\begin{proof}[Argument]
   824	Demand-expectation, by \cref{def:triple}, is the closed-form script
   825	the proud heart hands to reality. Gratitude, by \cref{def:gratitude},
   826	treats every actual outcome as a gift from a Father to be received.
   827	The two stances are formally incompatible: a gift cannot be \emph{both}
   828	extracted (under contract) \emph{and} received (under love); the
   829	mode of reception that constitutes gratitude requires the absence of
   830	the contract that constitutes demand-expectation. Hence the practice
   831	of gratitude empties the demand-form of expectation, leaving the
   832	hope-form---open, trusting, oriented to God's character rather than to
   833	the script's terms---to grow in the space gratitude has cleared.
   834	\end{proof}
   835	
   836	\begin{citepassage}[Phil 4:6--7, KJV]
   837	Be careful for nothing; but in every thing by prayer and supplication
   838	\emph{with thanksgiving} let your requests be made known unto God. And
   839	the peace of God, which passeth all understanding, shall keep your
   840	hearts and minds through Christ Jesus.
   841	\end{citepassage}
   842	
   843	The phrase \emph{with thanksgiving} (\emph{meta eucharistias}) is
   844	load-bearing. Petition without thanksgiving is the prayer the proud
   845	heart can already utter: it is the contractual demand in liturgical
   846	dress. Petition \emph{with thanksgiving} is the prayer the
   847	gospel-shaped soul utters: it asks specifically while already receiving
   848	generally. The peace it produces---\(\eta\, \epsilon\iota\rho\eta\nu\eta\,
   849	\tau\hat{o}\hat{u}\, \theta\epsilon\hat{o}\hat{u}\)---is structurally
   850	unavailable to the prayer that lacks the eucharistic phrase, because
   851	the contractual prayer cannot rest until the contract is performed.
   852	
   853	\begin{remark}[Gratitude as discipline, not affect]
   854	A common misunderstanding treats gratitude as the warm feeling that
   855	follows pleasant outcomes. The biblical sense is more demanding.
   856	``In every thing give thanks: for this is the will of God in Christ
   857	Jesus concerning you'' (1 Thess 5:18). The thanksgiving named here is
   858	not a pleasant feeling but a willed practice: a disciplined naming of
   859	particular goods received, undertaken even (especially) when the
   860	heart's first instinct is to grieve or to grumble. Patristic and
   861	Puritan spirituality prescribed it as such, and Voskamp's
   862	contemporary recovery of the practice (\emph{One Thousand Gifts})
   863	relocates it for the post-evangelical reader.\footnote{Ann Voskamp,
   864	\emph{One Thousand Gifts}; cf.\ also Lewis, \emph{Letters to Malcolm},
   865	on praise as the ``inner health made audible.''}
   866	\end{remark}
   867	
   868	\begin{proposition}[Gratitude indirectly addresses pride]
   869	\label{prop:gratitude-and-pride}
   870	Gratitude, while addressing demand-expectation directly, also addresses
   871	pride indirectly through the same structural movement: it relocates
   872	each particular good from the column of one's own contributions to the
   873	column of received gifts (1 Cor 4:7).
   874	\end{proposition}
   875	
   876	\begin{proof}[Argument]
   877	Pride sustains itself, in part, by an interior accountancy that lists
   878	particular goods (skill, success, virtue, opportunity) as outputs of
   879	the self. Gratitude, practiced as a discipline of explicit naming
   880	(\emph{naming this good as a gift, today, before God}), reverses each
   881	such listing, item by item. ``What hast thou that thou didst not
   882	receive?'' (1 Cor 4:7) is the interrogative form of the gratitude
   883	practice: every item the proud accountant claims as a contribution is
   884	exposed, by a single question, as an inheritance. The accountancy
   885	does not survive the systematic application of the question. Hence
   886	gratitude's structural address to demand-expectation is, at the same
   887	time, an indirect address to pride. \end{proof}
   888	
   889	The dual address is why gratitude and faith function as the
   890	\emph{double} antidote, not as a sum of two unrelated remedies.
   891	Gratitude attacks the demand-script that perpetuates pride toward
   892	the future; faith attacks the prideful self-arrogation that supports
   893	the script. Each presupposes the other to remain itself. A faith that
   894	does not give thanks is not yet faith; a gratitude that does not look
   895	to God in Christ is not yet biblical gratitude. The two are mutually
   896	reciprocal.
   897	
   898	% =====================================================================
   899	\section{Hope as the Rectified Expectation: Rom 5:3--5, Rom 8, 1 Pet 1:3--9}
   900	\label{sec:hope}
   901	% =====================================================================
   902	
   903	We turn now to the three rectified counterparts. The disordered triple
   904	is not abolished by faith and gratitude; it is rectified into its
   905	proper counterpart. Demand-expectation is rectified into hope;
   906	perfectionism into rest; pride into self-forgetfulness. Each rectification
   907	preserves what was good in the original disordered movement (the
   908	human's necessary forward orientation toward the future, his necessary
   909	orientation toward holiness, his necessary self-awareness) and
   910	re-aims it onto its proper object.
   911	
   912	\begin{definition}[Hope, biblical]\label{def:hope}
   913	\emph{Hope} (Greek \emph{elpis}) is rectified expectation: a confident
   914	forward orientation \emph{anchored in God's character and promises},
   915	open in form (it does not specify in advance what God must do), and
   916	patient in tribulation (Rom 5:3--5; 8:24--25). Hope receives a future
   917	from God; demand-expectation issues a script for God to obey.
   918	\end{definition}
   919	
   920	\begin{citepassage}[Rom 5:3--5, KJV]
   921	And not only so, but we glory in tribulations also: knowing that
   922	tribulation worketh patience; and patience, experience; and experience,
   923	hope: and hope maketh not ashamed; because the love of God is shed
   924	abroad in our hearts by the Holy Ghost which is given unto us.
   925	\end{citepassage}
   926	
   927	Two features of the Roman \emph{ladder of hope} should be noted. First,
   928	the upward direction is counter-intuitive. Tribulation does not, on
   929	the demand-expectation analysis, work hope; it works disappointment.
   930	The disappointment is real, and Paul does not deny it. But the
   931	\emph{patience} that tribulation works is the slow loosening of the
   932	script's grip; the \emph{experience} (\emph{dokim\=e}, ``proven
   933	character'') is the recognition, after such loosening, that the
   934	self can survive the script's failure; and \emph{hope} is the
   935	forward-looking confidence that emerges from such recognition,
   936	because the self has discovered that its standing is not, after all,
   937	the script. Second, the ladder's grounding is Trinitarian: ``the
   938	love of God is shed abroad in our hearts by the Holy Ghost.''
   939	Hope is not a temperament; it is a fruit of the Spirit's
   940	indwelling, working through the providential discipline of
   941	tribulation, on the basis of the love of the Father given in
   942	the Son.
   943	
   944	\begin{proposition}[Hope as rectified expectation]
   945	\label{prop:hope-rectified}
   946	Where faith and gratitude are operative, demand-expectation is
   947	rectified, not abolished, into hope. The rectification preserves the
   948	human's forward orientation toward the future and re-aims it onto
   949	the character of God.
   950	\end{proposition}
   951	
   952	\begin{proof}[Argument]
   953	The forward orientation of the soul is constitutive: a human being is,
   954	in Heidegger's overworked phrase, a being-toward; in Augustine's
   955	better phrase, a being whose heart is restless until it rests in
   956	God.\footnote{Augustine, \emph{Confessions} I.1: ``Thou hast made us
   957	for thyself, O Lord, and our heart is restless, until it repose in
   958	thee.''} The forward orientation cannot be neutralized; what can be
   959	re-aimed is its object. Faith and gratitude jointly re-aim it: faith
   960	fixes its object on God's character, gratitude fixes its mode on
   961	reception. The result is what Paul calls \emph{elpis}: an orientation
   962	toward a future not specified by my script but promised by God's
   963	character. Romans 5:3--5 names the path of the rectification (through
   964	tribulation); Romans 8 names its eschatological scope (``we are
   965	saved by hope... we with patience wait for it''); 1 Peter 1:3--9
   966	names its joy (``rejoice with joy unspeakable and full of glory'') in
   967	the midst of present trial. \end{proof}
   968	
   969	\begin{remark}[Hope vs.\ optimism]
   970	Christian hope is not optimism. Optimism is the disposition to expect
   971	favorable outcomes on the basis of trends or temperaments; it is
   972	falsified by sufficient unfavorable outcomes. Hope is the disposition
   973	to expect God's faithful action on the basis of his character; it is
   974	not falsified by unfavorable outcomes, because its object is not a
   975	particular outcome but the agent who governs the outcomes. Habakkuk
   976	3:17--18 enacts the distinction: ``Although the fig tree shall not
   977	blossom...''---a comprehensive failure of every favorable
   978	trend---``\emph{yet} I will rejoice in the LORD.'' The conjunction
   979	\emph{yet} is the hinge between optimism (which would have been
   980	falsified by the comprehensive failure) and hope (which is not).

exec
/usr/local/bin/zsh -lc "rg -n -F \"\\\\\" papers/latex/synthesis.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
1:\documentclass[11pt]{article}
4:\usepackage[T1]{fontenc}
5:\usepackage[utf8]{inputenc}
6:\usepackage{lmodern}
7:\usepackage{amsmath,amssymb,amsthm}
8:\usepackage[a4paper,margin=1in]{geometry}
9:\usepackage[nopatch=footnote]{microtype}
10:\usepackage{csquotes}
11:\usepackage{enumitem}
12:\usepackage{xcolor}
13:\usepackage{tikz}
14:\usepackage{setspace}
15:\usepackage{hyperref}
16:\usepackage{cleveref}
18:\hypersetup{
26:\newtheoremstyle{theology}%
29:  {\itshape}% body font
31:  {\bfseries}% head font
34:  {\thmname{#1}\thmnumber{ #2}\thmnote{ (#3)}}%
35:\theoremstyle{theology}
36:\newtheorem{proposition}{Proposition}[section]
37:\newtheorem{definition}[proposition]{Definition}
38:\newtheorem{citepassage}[proposition]{Citation}
39:\newtheorem{thesis}[proposition]{Thesis}
40:\theoremstyle{remark}
41:\newtheorem{remark}[proposition]{Remark}
44:\newenvironment{scripture}[1]
45:  {\begin{quote}\itshape\small\noindent #1\par\nopagebreak\smallskip\noindent}
46:  {\end{quote}}
49:\definecolor{grokgray}{RGB}{110,110,110}
50:\AddToHook{shipout/background}{%
51:  \ifnum\value{page}=1
52:    \begin{tikzpicture}[remember picture, overlay]
53:      \node[
56:        font=\large\sffamily\bfseries\color{grokgray},
58:      ] at ([xshift=38pt, yshift=0.52\paperheight]current page.south west)
59:      {GrokRxiv:2026.05.synthesis\quad[\,theology.systematic\,]\quad 03 May 2026};
60:    \end{tikzpicture}
61:  \fi
64:\title{\textbf{The Triple Knot: Faith and Gratitude as the Untying\\
65:of Pride, Expectation, and Perfectionism}\\[0.4em]
66:{\large A Synthesis of Three Companion Papers in\\
69:\author{Matthew Long\\
70:\textit{The YonedaAI Collaboration}\\
71:\textit{YonedaAI Research Collective}\\
72:Chicago, IL\\
73:\texttt{matthew@yonedaai.com}\, $\cdot$\, \url{https://yonedaai.com}}
75:\date{3 May 2026}
77:\begin{document}
78:\maketitle
79:\thispagestyle{empty}
81:\begin{abstract}
82:\noindent
85:\emph{expectations}, \emph{perfectionism}, and \emph{pride}. This synthesis
91:is itself the chief form of \emph{spiritual pride}, returning the loop to its
93:tradition---Augustine on \emph{aversio a Deo} and \emph{conversio ad se},
94:Aquinas on \emph{spes} and \emph{superbia}, Luther on \emph{simul iustus et
96:constructive thesis: \emph{faith} and \emph{gratitude} together constitute
104:by what Keller, following Edwards, calls \emph{self-forgetfulness}. We
113:\smallskip
114:\noindent\textbf{Keywords:} pride, expectation, perfectionism, faith,
117:\end{abstract}
119:\begingroup\small
120:\tableofcontents
121:\endgroup
122:\clearpage
125:\section{Introduction: Three Vices, One Disorder}
126:\label{sec:intro}
133:catalogue grows. Augustine names this deeper disorder \emph{superbia}.
134:Calvin calls it the lack of self-knowledge. Pascal calls it \emph{le moi
135:ha\"issable}. Kierkegaard locates it in despair; Niebuhr in spiritual pride;
136:Lewis in ``The Great Sin''; Keller in self-regard.\footnote{See
137:respectively Augustine, \emph{De Civitate Dei} XIV.13; Calvin,
138:\emph{Institutes} I.1.1--3; Pascal, \emph{Pens\'ees} \S455 (Krailsheimer);
139:Kierkegaard, \emph{The Sickness Unto Death}; Niebuhr, \emph{The Nature and
140:Destiny of Man}, vol.\ 1, ch.\ 7; C.\ S.\ Lewis, \emph{Mere Christianity},
141:III.8 (``The Great Sin''); Timothy Keller, \emph{The Freedom of
146:The three companion papers \cite{long-expectations,long-perfectionism,long-pride},
151:core diagnoses from the summaries given below and in \cref{sec:reading},
155:\emph{Should}'') develops the distinction between biblical hope (NT
156:\emph{elpis}) and demand-expectation, tracing the heart's shift from
160:``perfection''---above all the much-abused \textit{teleios} of Matt
171:\begin{thesis}[Unity of the disorder]
172:\label{thesis:unity}
175:\emph{Pride} is the disorder's root structure: the refusal of dependence
176:on God. \emph{Demand-expectation} is its outward face: the entitlement
177:script the proud heart writes for reality. \emph{Perfectionism} is its
179:\end{thesis}
181:\begin{thesis}[Closure of the loop]
182:\label{thesis:loop}
184:\emph{Pride generates expectations}; \emph{expectations beget
185:perfectionism}; \emph{perfectionism is itself religious pride}. Each
191:\end{thesis}
193:\begin{thesis}[Dual antidote]
194:\label{thesis:antidote}
195:The remedy adequate to the loop is itself dual. \emph{Faith}---the
198:\emph{Gratitude}---the treating of life as gift (Jas 1:17;
204:\end{thesis}
206:\begin{thesis}[Rectification]
207:\label{thesis:rectification}
209:are not merely suppressed but \emph{rectified} into their proper
214:\end{thesis}
217:\Cref{sec:reading} reads the three companion papers structurally,
218:displaying their shared diagnostic grammar. \Cref{sec:loop} argues the
219:closure of the loop. \Cref{sec:misascriptions} develops the relational
221:grace. \Cref{sec:faith} treats faith as the receiving organ;
222:\Cref{sec:gratitude} treats gratitude as the responding organ.
223:\Cref{sec:hope}, \Cref{sec:rest}, and \Cref{sec:selfforget} treat
225:\Cref{sec:meansofgrace} develops the means of grace as the daily
226:structure of untying. \Cref{sec:cases} offers four pastoral cases.
227:\Cref{sec:conclusion} concludes with the kenotic shape of joy.
231:\cite{long-expectations,long-perfectionism,long-pride} are independent,
243:A note on notation. We make limited use, in \cref{sec:loop} and a few
244:allied places, of single-letter abbreviations \(P\), \(E\), and \(Q\)
247:\cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p,prop:closed-loop}
258:all in \emph{teleios} as ``perfect''). Where the KJV obscures a relevant
261:that prefers a modern scholarly translation (e.g.\ ESV or NRSV) will
275:\section{Reading Parts I, II, and III Together}
276:\label{sec:reading}
280:expectations through a lexicon of hope (Hebrew \emph{q\=aw\=ah},
281:\emph{y\=ahal}; Greek \emph{elpis}, \emph{prosdoki\'a}); Part II traces
282:perfectionism through a lexicon of completion (Greek \emph{teleios},
283:\emph{katartiz\=o}, \emph{teleiot\=es}; Hebrew \emph{t\=am\^im});
284:Part III traces pride through a lexicon of altitude (Hebrew \emph{g\=a'\^on},
285:\emph{r\^um}, \emph{g\=a\d{b}ah}; Greek \emph{hyper\=ephania},
286:\emph{kenodoxia}, \emph{alazoneia}; Latin \emph{superbia}). Three
291:movement is what Augustine calls the \emph{aversio a Deo et conversio ad
292:se}: the will's turning away from God and turning to itself.\footnote{Augustine, \emph{De Civitate Dei} XIV.13: ``the wicked
295:The turning is one act with three faces. \emph{Toward the future}, it
297:and a script for what I will accept. \emph{Toward the self}, it appears
298:as perfectionism: a refusal to receive grace at \emph{this} level of
300:myself. \emph{Toward the structure of the soul as such}, it appears as
305:\begin{definition}[The disordered triple, summary]
306:\label{def:triple}
307:Let \(P\), \(E\), and \(Q\) name the three disordered movements treated
309:\begin{itemize}
310:\item \(P\) (\emph{pride}, Part III) --- the disordered love of one's
312:  \emph{superbia}, Greek \emph{hyper\=ephania}.
313:\item \(E\) (\emph{demand-expectation}, Part I) --- the issuing of a
316:\item \(Q\) (\emph{perfectionism}, Part II) --- the disposition to
319:\end{itemize}
320:\end{definition}
322:The choice of \(Q\) for perfectionism, rather than the more obvious \(F\)
323:for ``flawlessness'' or \(P_{2}\), is deliberate: it lets us reserve
324:\(P\) for pride without subscript. The notation is heuristic, not a
331:\begin{enumerate}[label=(\alph*),leftmargin=2em]
332:\item \emph{They are alike structural, not merely behavioral.} None of
334:  an angry word). All three are dispositional: a settled \emph{stance}
336:\item \emph{They are alike forms of unbelief.} Each rejects something
340:\item \emph{They are alike disguised in piety.} Each presents itself in
346:\item \emph{They are alike opaque to the host.} ``The pride of thine
352:\end{enumerate}
361:\begin{remark}[The grain of the tradition]
362:The Christian tradition's habit of speaking of \emph{the} sin (singular),
363:even where it enumerates seven or eight \emph{logismoi}, reflects the
366:\emph{aversio}. Our synthesis stands, in this respect, in the line of
368:good as if it were the supreme good), and Bernard of Clairvaux.\footnote{Aquinas, \emph{Summa Theologiae}
369:II--II q.\ 162 a.\ 7: pride is, in a sense, the root of every sin
371:Bernard, \emph{De gradibus humilitatis et superbiae}, charts twelve
374:\end{remark}
377:\section{The Closed Loop: Pride \(\to\) Expectation \(\to\) Perfectionism \(\to\) Pride}
378:\label{sec:loop}
381:We now argue \cref{thesis:loop} in detail. The argument has three
385:\subsection{Pride generates expectations}
387:\begin{proposition}[\(P \Rightarrow E\)]\label{prop:p-implies-e}
391:\end{proposition}
393:\begin{proof}[Argument]
397:self-arrogations has a future-directed entailment. \emph{If I am the
398:author}, my plot must be respected. \emph{If I am the proper
399:recipient}, my account must be paid. \emph{If I am the arbiter}, my
404:not say ``whatever you give, Lord, will be good,'' but ``\(X\) had
405:better come, and on \(t\),'' where \(X\) and \(t\) are specified in
411:thing. Hence \(P \Rightarrow E\). \end{proof}
417:\emph{Counterfeit Gods}: ``Every disappointment is a window onto an
418:idol.''\footnote{Timothy Keller, \emph{Counterfeit Gods}, ch.\ 1.} The
423:\begin{remark}[Pride and entitlement]
431:\end{remark}
433:\subsection{Expectations beget perfectionism}
435:\begin{proposition}[\(E \Rightarrow Q\)]\label{prop:e-implies-q}
438:\end{proposition}
440:\begin{proof}[Argument]
444:\emph{A Grief Observed} calls the ``cheated child'' posture toward God,
450:performance; the verdict on the work \emph{is} the verdict on the self.
452:perfectionism---the \emph{contingency of self-worth on flawlessness}---which
454:identify.\footnote{Hewitt and Flett, ``Perfectionism in the Self and
460:Hence \(E \Rightarrow Q\) where the object of \(E\) is the self.
461:\end{proof}
463:\begin{remark}[Why ``socially-prescribed'' perfectionism is so
466:belief that \emph{others} require flawlessness of you) correlates more
468:perfectionism\footnote{Hewitt and Flett, op.\ cit.; Smith, Sherry, Chen
472:\emph{others} (or to God, or to society) has been internalized as the
477:\end{remark}
479:\subsection{Perfectionism is religious pride}
481:\begin{proposition}[\(Q \Rightarrow P\)]\label{prop:q-implies-p}
483:receive the verdict of justification by faith \emph{in this moment, on
486:\end{proposition}
488:\begin{proof}[Argument]
492:perfectionist's silent confession---\emph{If I just try harder, God will
494:level of justification. It refuses, at \emph{this} location of the soul,
496:project of \emph{having mine own righteousness, which is of the law}
498:\emph{spiritual pride}, the most dangerous variety because invisible to
499:its host.\footnote{Niebuhr, \emph{The Nature and Destiny of Man}, vol.\ 1,
500:ch.\ 7. Lewis makes the same diagnosis in \emph{Mere Christianity}
506:receive. Hence \(Q \Rightarrow P\). \end{proof}
508:\subsection{Closure of the loop}
510:\begin{proposition}[The closed loop]\label{prop:closed-loop}
511:\(P \Rightarrow E \Rightarrow Q \Rightarrow P\). The three implications
515:\end{proposition}
517:\begin{proof}[Argument]
518:By \cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p}.
519:\end{proof}
532:That is the burden of \cref{sec:faith,sec:gratitude}: faith and
536:\begin{remark}[Why \emph{both} faith and gratitude are required]
539:\emph{phenomenology} of the loop. Faith breaks pride at its root by
549:\end{remark}
552:\section{Three Misascriptions: God-the-Employer, God-the-Betrayer,\\
554:\label{sec:misascriptions}
558:\emph{misascribe} him. Each one supplies a distorted picture of who God
565:\subsection{Pride and the misascription of character: God-the-Employer}
571:performance. The God of pride is therefore the \emph{employer-God}: a
579:sharp: the Pharisee \emph{prays with himself} (\emph{pros heauton}, v.
582:\emph{cannot} pray, because it has misidentified the One to whom prayer
592:because it dissolves the contract image at its root.\footnote{Augustine
593:returns to 1 Cor 4:7 in \emph{De Praedestinatione Sanctorum} 3.7;
594:\emph{Retractiones} II.1; and elsewhere; see also \emph{Confessions} X
597:\subsection{Demand-expectation and the misascription of providence:
604:demand-expectation is therefore the \emph{betrayer-God}: a figure who
607:years is the corrosion of trust which Lewis describes in \emph{A Grief
610:such dreadful things about Him.''\footnote{C.\ S.\ Lewis, \emph{A Grief
611:Observed}, ch.\ 1.} Lewis's point is that he never wrote a contract
629:are not extortable from him. He is the \emph{Father of lights} (i.e.,
634:\subsection{Perfectionism and the misascription of grace:
641:therefore the \emph{conditional-Father-God}: a Father whose love must be
648:\emph{adequately} grateful, \emph{adequately} repentant,
649:\emph{adequately} living up to the grace.'' The condition migrates
655:\emph{absence} of the very performance the perfectionist is trying to
658:began.\footnote{Brennan Manning's expression in \emph{The Ragamuffin
662:parable form: the father runs while the son is yet a great way off (v.\
666:\subsection{The triple misascription as a single false god}
671:god of the loop is the \emph{contract god}: a deity related to
674:the contract's subject (``\emph{I} contracted, \emph{I} am the active
675:party''); demand-expectation is the contract's predicate (``\emph{thus}
677:(``\emph{I myself} am one of the deliverables''). To dismantle any one
681:\begin{thesis}[The triple misascription]\label{thesis:misascription}
689:\end{thesis}
692:\section{Faith as the Receiving Organ: Phil 3:8--9, Heb 11:1}
693:\label{sec:faith}
701:(\emph{credere}) before a noun, and with an object (\emph{in deum})
702:before a content (\emph{deo}). To be faith, the act must be directed,
703:and its direction is what determines its character. Faith \emph{in
706:\emph{God}, and specifically in the God who has spoken and acted in
709:\begin{definition}[Faith, biblical]\label{def:faith}
710:\emph{Faith} (Greek \emph{pistis}) is the receiving organ of the
717:\end{definition}
722:\begin{proposition}[Faith breaks pride]\label{prop:faith-breaks-pride}
725:\end{proposition}
727:\begin{proof}[Argument]
728:Pride, by \cref{def:triple}, is the disordered love of one's own
730:by \cref{def:faith}, is the active relocation of confidence from the
732:cease to act, but it acts \emph{from} an already-given righteousness
733:rather than \emph{toward} a yet-to-be-secured righteousness. The
738:which worketh by love''). \end{proof}
742:\emph{Heidelberg Disputation} (theses 19--22) makes the point in his
745:\emph{theologia crucis} is the structural humiliation of pride
748:proud.\footnote{Luther, \emph{Heidelberg Disputation} (1518), theses
749:19--22; Calvin, \emph{Institutes} III.11--14, on justification as a
753:\begin{remark}[Faith and the loop]
755:of the loop? Because, as \cref{prop:closed-loop} establishes, the
762:\end{remark}
776:\emph{aversio} (which is pride's structural shape).
778:\begin{citepassage}[Phil 3:8--9, KJV]
785:\end{citepassage}
787:The Pauline cadence---\emph{ouk ech\=on em\=en dikaiosyn\=en}, ``not
796:\section{Gratitude as the Responding Organ: James 1:17, 1 Thess 5:18,\\
798:\label{sec:gratitude}
806:two together compose what we will call the \emph{eucharistic shape} of
809:\begin{definition}[Gratitude, biblical]\label{def:gratitude}
810:\emph{Gratitude} (Greek \emph{eucharistia}) is the responding organ of
815:\end{definition}
817:\begin{proposition}[Gratitude breaks demand-expectation]
818:\label{prop:gratitude-breaks-expectation}
821:\end{proposition}
823:\begin{proof}[Argument]
824:Demand-expectation, by \cref{def:triple}, is the closed-form script
825:the proud heart hands to reality. Gratitude, by \cref{def:gratitude},
827:The two stances are formally incompatible: a gift cannot be \emph{both}
828:extracted (under contract) \emph{and} received (under love); the
834:\end{proof}
836:\begin{citepassage}[Phil 4:6--7, KJV]
838:\emph{with thanksgiving} let your requests be made known unto God. And
841:\end{citepassage}
843:The phrase \emph{with thanksgiving} (\emph{meta eucharistias}) is
846:dress. Petition \emph{with thanksgiving} is the prayer the
848:generally. The peace it produces---\(\eta\, \epsilon\iota\rho\eta\nu\eta\,
849:\tau\hat{o}\hat{u}\, \theta\epsilon\hat{o}\hat{u}\)---is structurally
853:\begin{remark}[Gratitude as discipline, not affect]
862:contemporary recovery of the practice (\emph{One Thousand Gifts})
863:relocates it for the post-evangelical reader.\footnote{Ann Voskamp,
864:\emph{One Thousand Gifts}; cf.\ also Lewis, \emph{Letters to Malcolm},
866:\end{remark}
868:\begin{proposition}[Gratitude indirectly addresses pride]
869:\label{prop:gratitude-and-pride}
874:\end{proposition}
876:\begin{proof}[Argument]
880:(\emph{naming this good as a gift, today, before God}), reverses each
887:time, an indirect address to pride. \end{proof}
890:\emph{double} antidote, not as a sum of two unrelated remedies.
899:\section{Hope as the Rectified Expectation: Rom 5:3--5, Rom 8, 1 Pet 1:3--9}
900:\label{sec:hope}
912:\begin{definition}[Hope, biblical]\label{def:hope}
913:\emph{Hope} (Greek \emph{elpis}) is rectified expectation: a confident
914:forward orientation \emph{anchored in God's character and promises},
918:\end{definition}
920:\begin{citepassage}[Rom 5:3--5, KJV]
925:\end{citepassage}
927:Two features of the Roman \emph{ladder of hope} should be noted. First,
931:\emph{patience} that tribulation works is the slow loosening of the
932:script's grip; the \emph{experience} (\emph{dokim\=e}, ``proven
934:self can survive the script's failure; and \emph{hope} is the
944:\begin{proposition}[Hope as rectified expectation]
945:\label{prop:hope-rectified}
950:\end{proposition}
952:\begin{proof}[Argument]
956:God.\footnote{Augustine, \emph{Confessions} I.1: ``Thou hast made us
961:reception. The result is what Paul calls \emph{elpis}: an orientation
967:the midst of present trial. \end{proof}
969:\begin{remark}[Hope vs.\ optimism]
978:trend---``\emph{yet} I will rejoice in the LORD.'' The conjunction
979:\emph{yet} is the hinge between optimism (which would have been
981:\end{remark}
984:\section{Rest as the Rectified Striving: Heb 4:9--11, Matt 11:28--30}
985:\label{sec:rest}
988:\begin{definition}[Rest, biblical]\label{def:rest}
989:\emph{Rest} (Greek \emph{katapausis}, \emph{sabbatismos}) is rectified
996:\end{definition}
998:\begin{citepassage}[Heb 4:9--11, KJV]
999:There remaineth therefore a rest (\emph{sabbatismos}) to the people of
1003:\end{citepassage}
1005:\begin{citepassage}[Matt 11:28--30, KJV]
1010:\end{citepassage}
1012:\begin{proposition}[Rest as rectified striving]
1013:\label{prop:rest-rectified}
1016:proper movement toward sanctification (\emph{progress in holiness}) and
1019:\end{proposition}
1021:\begin{proof}[Argument]
1026:\emph{justification}. The perfectionist's seriousness collapses
1032:Hebrews 4 names the structural form of that cooperation: \emph{rest},
1035:Matthew 11 names its lived shape: the \emph{yoke} of Christ, which
1038:believer's yoke is light because Christ wears it with him. \end{proof}
1040:\begin{remark}[Sabbath as therapy]
1041:The weekly Sabbath, as Brueggemann's \emph{Sabbath as Resistance}
1042:recovers it,\footnote{Walter Brueggemann, \emph{Sabbath as
1053:\end{remark}
1055:\begin{remark}[Rest does not mean idleness]
1058:ruled out by Heb 4:11 itself: ``\emph{Let us labour} therefore to
1059:enter into that rest.'' The labor is the labor of \emph{entering}; the
1063:non-anxious laboring of the saved. Owen's \emph{Mortification of
1064:Sin} and Newton's letters describe such laboring at length;\footnote{John
1065:Owen, \emph{The Mortification of Sin in Believers}; John Newton,
1066:\emph{Letters of John Newton}, esp.\ on growth in grace.} the
1069:\end{remark}
1072:\section{Self-Forgetfulness as the Rectified Self: Phil 2:5--11, 1 Cor 4:1--7}
1073:\label{sec:selfforget}
1080:is what Keller, drawing on Edwards's \emph{Religious Affections} and
1081:on a careful reading of 1 Cor 4, names \emph{self-forgetfulness}.\footnote{Timothy
1082:Keller, \emph{The Freedom of Self-Forgetfulness: The Path to True
1085:\begin{definition}[Self-forgetfulness, biblical]
1086:\label{def:selfforget}
1087:\emph{Self-forgetfulness} (cf.\ 1 Cor 4:3, ``with me it is a very small
1093:\end{definition}
1095:\begin{citepassage}[Phil 2:3--11, KJV (selected)]
1103:\end{citepassage}
1105:\begin{proposition}[Self-forgetfulness as rectified self]
1106:\label{prop:self-forget-rectified}
1112:\end{proposition}
1114:\begin{proof}[Argument]
1115:Pride, by \cref{def:triple}, is the disordered love of one's own
1123:4 calls indifference to ``man's judgment'' (\emph{anthr\=opin\=e
1124:h\=emera}). Such indifference is not callousness; it is freedom from
1129:not constituted itself by being served. \end{proof}
1131:\begin{remark}[Self-forgetfulness vs.\ self-loathing]
1135:pride is the cessation of contestation: \emph{a self at rest in being
1137:this distinction; Bonhoeffer in \emph{Life Together} adds that the
1142:\end{remark}
1145:\section{The Means of Grace as the Daily Structure of Untying}
1146:\label{sec:meansofgrace}
1152:the \emph{means of grace}---the practices through which God ordinarily
1164:\subsection{Word}
1180:\subsection{Sacrament}
1190:fed.\footnote{Cranmer's prayer of humble access, retained in the BCP
1200:\subsection{Prayer (with thanksgiving)}
1202:We have already named, in \cref{sec:gratitude}, the structural
1203:significance of \emph{thanksgiving} in Phil 4:6. We extend the
1208:\emph{my} will); ``give us this day our daily bread'' (not the
1213:\subsection{Fellowship and confession}
1215:Bonhoeffer's \emph{Life Together} insists that the Christian who
1218:self.\footnote{Dietrich Bonhoeffer, \emph{Life Together}, ch.\ 5
1220:the loop is broken \emph{interpersonally}: where the proud are loved
1226:\subsection{Sabbath, lament, gratitude practice}
1228:We have already discussed sabbath (\cref{sec:rest}), lament implicit
1229:in the discussion of Job and Lamentations (\cref{sec:hope}), and
1230:gratitude (\cref{sec:gratitude}). We name them here together to
1239:\begin{remark}[The patience of the work]
1241:not work magically; they work \emph{by} grace, over time. The believer
1251:\emph{ouk ech\=on em\=en dikaiosyn\=en}, ``not having mine own
1253:\end{remark}
1256:\section{Pastoral Cases}
1257:\label{sec:cases}
1267:\subsection{The disappointed believer (Part I, demand-expectation
1277:from \emph{Father of lights} to \emph{betrayer-God}.
1281:faith. Lewis's \emph{A Grief Observed} is therapeutically relevant:
1291:\subsection{The exhausted high achiever (Part II, perfectionism
1303:to land at the level of her self-perception: \emph{simul iustus et
1306:properly read (with attention to the \emph{teleios}/\emph{oiktirm\=on}
1315:\subsection{The accomplished elder (Part III, pride foreground)}
1328:in the language of \emph{moral failure}, because he has not failed
1330:\emph{structural dependence}: not what he has done wrong, but
1331:\emph{how he is holding} what he has done right. The verse is
1338:\subsection{The young scrupulous believer (composite of all three)}
1368:\begin{remark}[The non-linearity of the actual work]
1381:\end{remark}
1384:\section{Conclusion: The Kenotic Shape of Joy}
1385:\label{sec:conclusion}
1389:perfectionism are not three vices but one disorder. We showed (\cref{sec:loop}) that
1391:the others. We named (\cref{sec:misascriptions}) the triple
1393:the loop sustains. We argued (\cref{sec:faith,sec:gratitude}) that
1397:(\cref{sec:hope,sec:rest,sec:selfforget}) that the disordered triple
1399:respectively. We sketched (\cref{sec:meansofgrace}) the means of
1400:grace as the daily structure of untying. We illustrated (\cref{sec:cases})
1405:\begin{thesis}[The kenotic shape of joy]\label{thesis:kenotic}
1414:\end{thesis}
1418:made itself the center, and the center cannot bear to be the center.\footnote{Augustine, \emph{Confessions} I.1; cf.\ \emph{De Civitate
1423:looking down, you cannot see something that is above you.''\footnote{C.\ S.\ Lewis, \emph{Mere Christianity}, III.8.} Bonhoeffer: the
1424:brother who insists on his ideal of community destroys community.\footnote{Dietrich Bonhoeffer, \emph{Life Together}, ch.\ 1.} Keller:
1426:stopped watching itself.\footnote{Timothy Keller, \emph{The Freedom of
1428:underlying structural claim is true: \emph{joy is structurally
1436:\emph{therefore} (\(\delta\iota\grave{o}\)) God highly exalted him.
1444:We close with a benediction. \emph{Amor sui usque ad contemptum Dei,
1453:\medskip
1454:\noindent\hfill\emph{Veni, sancte Spiritus.}\hfill
1456:\bigskip
1459:\phantomsection
1460:\section*{Bibliography}
1461:\addcontentsline{toc}{section}{Bibliography}
1471:\begin{thebibliography}{99}
1472:\small
1475:\bibitem{esv} \textit{The Holy Bible}, English Standard Version. Wheaton:
1478:\bibitem{kjv} \textit{The Holy Bible}, King James Version. Cambridge:
1481:\bibitem{na28} \textit{Novum Testamentum Graece}, 28th rev.\ ed., ed.
1482:  B.\ Aland, K.\ Aland, J.\ Karavidopoulos, C.\ M.\ Martini, and B.\
1483:  M.\ Metzger. Stuttgart: Deutsche Bibelgesellschaft, 2012.
1485:\bibitem{bhs} \textit{Biblia Hebraica Stuttgartensia}, ed.\ K.\ Elliger
1486:  and W.\ Rudolph. Stuttgart: Deutsche Bibelgesellschaft, 1997.
1489:\bibitem{augustine-conf} Augustine of Hippo. \textit{Confessions}. Trans.\
1492:\bibitem{augustine-civdei} Augustine of Hippo. \textit{The City of God
1493:  against the Pagans} (\textit{De Civitate Dei}). Trans.\ R.\ W.\
1496:\bibitem{augustine-trinity} Augustine of Hippo. \textit{De Trinitate}.
1497:  Trans.\ Edmund Hill. Hyde Park, NY: New City Press, 1991.
1499:\bibitem{aquinas-summa} Thomas Aquinas. \textit{Summa Theologiae},
1500:  II--II, qq.\ 17--22 (on \emph{spes}); qq.\ 161--162 (on humility and
1501:  pride). Latin and English ed., Blackfriars. London: Eyre \&
1504:\bibitem{bernard-steps} Bernard of Clairvaux. \textit{The Steps of
1505:  Humility and Pride} (\textit{De gradibus humilitatis et superbiae}).
1506:  Trans.\ M.\ Ambrose Conway. Kalamazoo: Cistercian Publications, 1973.
1508:\bibitem{cassian-inst} John Cassian. \textit{The Institutes}. Trans.\
1511:\bibitem{cassian-conf} John Cassian. \textit{The Conferences}. Trans.\
1514:\bibitem{evagrius-prak} Evagrius Ponticus. \textit{The Praktikos and
1515:  Chapters on Prayer}. Trans.\ John Eudes Bamberger. Kalamazoo:
1518:\bibitem{gregory-moralia} Gregory the Great. \textit{Moralia in Job}.
1521:\bibitem{gregorynyssa-beat} Gregory of Nyssa. \textit{Homilies on the
1522:  Beatitudes} (\textit{De Beatitudinibus}). Trans.\ Stuart G.\ Hall.
1525:\bibitem{maximus-amb} Maximus the Confessor. \textit{Ambigua}. Trans.\
1530:\bibitem{luther-heidelberg} Martin Luther. ``Heidelberg Disputation''
1531:  (1518). \textit{Luther's Works}, vol.\ 31, ed.\ Harold J.\ Grimm.
1534:\bibitem{luther-galatians} Martin Luther. \textit{Lectures on Galatians}
1535:  (1535). \textit{Luther's Works}, vols.\ 26--27. St.\ Louis: Concordia,
1538:\bibitem{calvin-institutes} John Calvin. \textit{Institutes of the
1539:  Christian Religion} (1559 ed.). Trans.\ Ford Lewis Battles.
1542:\bibitem{cranmer-bcp} Thomas Cranmer et al. \textit{The Book of Common
1547:\bibitem{sibbes-bruised} Richard Sibbes. \textit{The Bruised Reed}
1550:\bibitem{owen-mortification} John Owen. \textit{The Mortification of
1551:  Sin in Believers} (1656). \textit{Works of John Owen}, vol.\ 6, ed.\
1552:  William H.\ Goold. Edinburgh: Banner of Truth, 1965.
1554:\bibitem{baxter-rest} Richard Baxter. \textit{The Saints' Everlasting
1557:\bibitem{rutherford-letters} Samuel Rutherford. \textit{Letters of
1560:\bibitem{newton-letters} John Newton. \textit{Letters of John Newton}.
1563:\bibitem{edwards-affections} Jonathan Edwards. \textit{A Treatise
1564:  Concerning Religious Affections} (1746). \textit{Works of Jonathan
1565:  Edwards}, vol.\ 2, ed.\ John E.\ Smith. New Haven: Yale University
1568:\bibitem{wesley-perfection} John Wesley. \textit{A Plain Account of
1569:  Christian Perfection} (1766). \textit{Works of John Wesley}, vol.\
1573:\bibitem{pascal-pensees} Blaise Pascal. \textit{Pens\'ees}. Trans.\
1574:  A.\ J.\ Krailsheimer. London: Penguin, 1995.
1576:\bibitem{kierkegaard-sickness} S\o ren Kierkegaard. \textit{The
1577:  Sickness Unto Death}. Trans.\ Howard V.\ Hong and Edna H.\ Hong.
1580:\bibitem{niebuhr-nature} Reinhold Niebuhr. \textit{The Nature and
1584:\bibitem{bonhoeffer-life} Dietrich Bonhoeffer. \textit{Life Together}.
1585:  Trans.\ John W.\ Doberstein. New York: Harper \& Row, 1954.
1587:\bibitem{bonhoeffer-cost} Dietrich Bonhoeffer. \textit{The Cost of
1590:\bibitem{stott-cross} John Stott. \textit{The Cross of Christ}.
1594:\bibitem{murray-humility} Andrew Murray. \textit{Humility: The Beauty
1597:\bibitem{tozer-pursuit} A.\ W.\ Tozer. \textit{The Pursuit of God}.
1600:\bibitem{lewis-mere} C.\ S.\ Lewis. \textit{Mere Christianity}. London:
1603:\bibitem{lewis-pain} C.\ S.\ Lewis. \textit{The Problem of Pain}.
1606:\bibitem{lewis-grief} C.\ S.\ Lewis. \textit{A Grief Observed}. London:
1607:  Faber \& Faber, 1961.
1609:\bibitem{lewis-malcolm} C.\ S.\ Lewis. \textit{Letters to Malcolm:
1612:\bibitem{nouwen-prodigal} Henri J.\ M.\ Nouwen. \textit{The Return of
1615:\bibitem{nouwen-beloved} Henri J.\ M.\ Nouwen. \textit{Life of the
1618:\bibitem{nouwen-inner} Henri J.\ M.\ Nouwen. \textit{The Inner Voice
1621:\bibitem{manning-ragamuffin} Brennan Manning. \textit{The Ragamuffin
1624:\bibitem{manning-abba} Brennan Manning. \textit{Abba's Child}.
1627:\bibitem{keller-counterfeit} Timothy Keller. \textit{Counterfeit Gods}.
1630:\bibitem{keller-prodigal} Timothy Keller. \textit{The Prodigal God}.
1633:\bibitem{keller-walking} Timothy Keller. \textit{Walking with God
1636:\bibitem{keller-selfforget} Timothy Keller. \textit{The Freedom of
1640:\bibitem{welch-people} Edward T.\ Welch. \textit{When People Are Big
1641:  and God Is Small}. Phillipsburg, NJ: P\&R, 1997.
1643:\bibitem{powlison-eyes} David Powlison. \textit{Seeing with New Eyes}.
1644:  Phillipsburg, NJ: P\&R, 2003.
1646:\bibitem{deyoung-glittering} Rebecca Konyndyk DeYoung. \textit{Glittering
1650:\bibitem{bridges-sins} Jerry Bridges. \textit{Respectable Sins:
1653:\bibitem{voskamp-thousand} Ann Voskamp. \textit{One Thousand Gifts}.
1656:\bibitem{brueggemann-sabbath} Walter Brueggemann. \textit{Sabbath as
1660:\bibitem{osborn-ocd} Ian Osborn. \textit{Can Christianity Cure
1665:\bibitem{hewitt-flett-1991} Hewitt, Paul L., and Gordon L.\ Flett.
1666:  ``Perfectionism in the Self and Social Contexts.'' \textit{Journal
1669:\bibitem{flett-hewitt-book} Flett, Gordon L., and Paul L.\ Hewitt,
1670:  eds. \textit{Perfectionism: Theory, Research, and Treatment}.
1673:\bibitem{frost-1990} Frost, Randy O., Patricia Marten, Cathleen Lahart,
1675:  \textit{Cognitive Therapy and Research} 14 (1990): 449--468.
1677:\bibitem{shafran-cooper-fairburn} Shafran, Roz, Zafra Cooper, and
1678:  Christopher G.\ Fairburn. ``Clinical Perfectionism.''
1679:  \textit{Behaviour Research and Therapy} 40 (2002): 773--791.
1681:\bibitem{curran-hill} Curran, Thomas, and Andrew P.\ Hill.
1682:  ``Perfectionism is Increasing Over Time.'' \textit{Psychological
1683:  Bulletin} 145, no.\ 4 (2019): 410--429.
1685:\bibitem{smith-meta} Smith, Martin M., Simon B.\ Sherry, Samantha
1687:  \textit{Journal of Personality} 86 (2018): 522--542.
1689:\bibitem{egan-wade-shafran} Egan, Sarah J., Tracey D.\ Wade, and
1690:  Roz Shafran. \textit{Cognitive-Behavioral Treatment of
1693:\bibitem{stoeber-otto} Stoeber, Joachim, and Kathleen Otto. ``Positive
1694:  Conceptions of Perfectionism.'' \textit{Personality and Social
1695:  Psychology Review} 10, no.\ 4 (2006): 295--319.
1697:\bibitem{tracy-robins} Tracy, Jessica L., and Richard W.\ Robins.
1698:  ``The Psychological Structure of Pride.'' \textit{Journal of
1699:  Personality and Social Psychology} 92, no.\ 3 (2007): 506--525.
1701:\bibitem{baumeister-self} Baumeister, Roy F., Jennifer D.\ Campbell,
1702:  Joachim I.\ Krueger, and Kathleen D.\ Vohs. ``Does High Self-Esteem
1703:  Cause Better Performance...?''  \textit{Psychological Science in the
1704:  Public Interest} 4, no.\ 1 (2003): 1--44.
1706:\bibitem{neff-2003} Neff, Kristin D. ``Self-Compassion: An Alternative
1708:  \textit{Self and Identity} 2, no.\ 2 (2003): 85--101.
1710:\bibitem{neff-2011} Neff, Kristin D. \textit{Self-Compassion: The
1714:\bibitem{brickman-campbell} Brickman, P., and D.\ T.\ Campbell.
1715:  ``Hedonic Relativism and Planning the Good Society.'' In M.\ H.\
1716:  Appley (Ed.), \textit{Adaptation-Level Theory} (pp.\ 287--305). New
1719:\bibitem{wilson-gilbert} Wilson, T.\ D., and D.\ T.\ Gilbert.
1720:  ``Affective Forecasting.'' \textit{Advances in Experimental Social
1721:  Psychology}, vol.\ 35 (pp.\ 345--411). New York: Academic Press, 2003.
1723:\bibitem{kahneman-tversky} Kahneman, D., and A.\ Tversky. ``Prospect
1724:  Theory: An Analysis of Decision under Risk.'' \textit{Econometrica}
1725:  47, no.\ 2 (1979): 263--291.
1727:\bibitem{ellis-1994} Ellis, A. \textit{Reason and Emotion in
1728:  Psychotherapy} (rev.\ ed.). New York: Birch Lane, 1994.
1730:\bibitem{beck-1976} Beck, A.\ T. \textit{Cognitive Therapy and the
1734:\bibitem{burns-feeling} Burns, D.\ D. \textit{Feeling Good: The New
1738:\bibitem{long-expectations} Matthew Long. ``Expectations: The Quiet
1739:  Idolatry of \enquote{Should} --- A Christian Theological Inquiry into
1743:\bibitem{long-perfectionism} Matthew Long. ``Perfectionism: The Refusal
1748:\bibitem{long-pride} Matthew Long. ``Pride: The Closed Heart ---
1752:\end{thebibliography}
1754:\end{document}

codex
I found the concrete warning-backed issues. I’m doing one pass over labels/cites and the later headings so the final list doesn’t miss a silent broken reference or styling mismatch.
exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.tex | sed -n '981,1320p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   981	\end{remark}
   982	
   983	% =====================================================================
   984	\section{Rest as the Rectified Striving: Heb 4:9--11, Matt 11:28--30}
   985	\label{sec:rest}
   986	% =====================================================================
   987	
   988	\begin{definition}[Rest, biblical]\label{def:rest}
   989	\emph{Rest} (Greek \emph{katapausis}, \emph{sabbatismos}) is rectified
   990	striving: the cessation of self-justifying effort that follows from
   991	trust in the finished work of Christ (Heb 4:9--11), and the
   992	yoke-shaped life of learning from him whose burden is light
   993	(Matt 11:28--30). Rest is the perfectionist's repentance: it is the
   994	relinquishment of the audit by which the perfectionist had been
   995	managing his standing.
   996	\end{definition}
   997	
   998	\begin{citepassage}[Heb 4:9--11, KJV]
   999	There remaineth therefore a rest (\emph{sabbatismos}) to the people of
  1000	God. For he that is entered into his rest, he also hath ceased from
  1001	his own works, as God did from his. Let us labour therefore to enter
  1002	into that rest, lest any man fall after the same example of unbelief.
  1003	\end{citepassage}
  1004	
  1005	\begin{citepassage}[Matt 11:28--30, KJV]
  1006	Come unto me, all ye that labour and are heavy laden, and I will give
  1007	you rest. Take my yoke upon you, and learn of me; for I am meek and
  1008	lowly in heart: and ye shall find rest unto your souls. For my yoke is
  1009	easy, and my burden is light.
  1010	\end{citepassage}
  1011	
  1012	\begin{proposition}[Rest as rectified striving]
  1013	\label{prop:rest-rectified}
  1014	Where faith and gratitude are operative, perfectionism is rectified,
  1015	not abolished, into rest. The rectification preserves the human's
  1016	proper movement toward sanctification (\emph{progress in holiness}) and
  1017	relocates it from a self-justifying audit to a Christ-mediated
  1018	cooperation with the Spirit.
  1019	\end{proposition}
  1020	
  1021	\begin{proof}[Argument]
  1022	Perfectionism is not the only structure of moral seriousness. There
  1023	is a moral seriousness which is the soul's proper response to its
  1024	calling: ``be ye holy; for I am holy'' (1 Pet 1:16). What
  1025	distinguishes such seriousness from perfectionism is its relation to
  1026	\emph{justification}. The perfectionist's seriousness collapses
  1027	justification into sanctification: present sin is read as evidence
  1028	of un-justification, and the audit must be passed today or all is
  1029	lost. The believer's seriousness preserves the distinction:
  1030	justification is given once, in Christ; sanctification proceeds from
  1031	that gift, by the Spirit, with the believer's glad cooperation.
  1032	Hebrews 4 names the structural form of that cooperation: \emph{rest},
  1033	which is to say, the cessation of one's own works as the basis for
  1034	one's standing, and the receiving of Christ's work as that basis.
  1035	Matthew 11 names its lived shape: the \emph{yoke} of Christ, which
  1036	yokes the believer to the One whose burden is light. The
  1037	perfectionist's yoke is heavy because he wears it alone; the
  1038	believer's yoke is light because Christ wears it with him. \end{proof}
  1039	
  1040	\begin{remark}[Sabbath as therapy]
  1041	The weekly Sabbath, as Brueggemann's \emph{Sabbath as Resistance}
  1042	recovers it,\footnote{Walter Brueggemann, \emph{Sabbath as
  1043	Resistance: Saying No to the Culture of Now}.} is the embodied
  1044	form of the rest of Hebrews 4 in the believer's calendar. To stop, on
  1045	a regular schedule and against present demand, is to confess
  1046	liturgically what one believes doctrinally: that one is not the
  1047	ultimate author of one's life, that the world will not collapse if
  1048	one ceases to author it for a day, and that the God who keeps the
  1049	universe in being while one sleeps is sufficient for the universe
  1050	while one rests. Sabbath is therefore the perfectionist's most
  1051	practical therapy, because its discipline is structurally
  1052	incompatible with the perfectionist's audit.
  1053	\end{remark}
  1054	
  1055	\begin{remark}[Rest does not mean idleness]
  1056	A common misunderstanding treats rest as idleness or as
  1057	the abandonment of all moral effort. The misreading is decisively
  1058	ruled out by Heb 4:11 itself: ``\emph{Let us labour} therefore to
  1059	enter into that rest.'' The labor is the labor of \emph{entering}; the
  1060	labor is to cease from one's own works as the ground of standing,
  1061	and to receive Christ's work as that ground. The result is not
  1062	torpor but a different shape of effort: the energetic, joyful, but
  1063	non-anxious laboring of the saved. Owen's \emph{Mortification of
  1064	Sin} and Newton's letters describe such laboring at length;\footnote{John
  1065	Owen, \emph{The Mortification of Sin in Believers}; John Newton,
  1066	\emph{Letters of John Newton}, esp.\ on growth in grace.} the
  1067	perfectionist who confuses rest with idleness has not yet
  1068	understood the proposal.
  1069	\end{remark}
  1070	
  1071	% =====================================================================
  1072	\section{Self-Forgetfulness as the Rectified Self: Phil 2:5--11, 1 Cor 4:1--7}
  1073	\label{sec:selfforget}
  1074	% =====================================================================
  1075	
  1076	The third rectification is the most counter-intuitive and the most
  1077	important. Pride, as we have seen, is the structural disordering of
  1078	the self. The corresponding rectification is not, as the popular
  1079	imagination supposes, ``humility'' in the sense of self-deprecation; it
  1080	is what Keller, drawing on Edwards's \emph{Religious Affections} and
  1081	on a careful reading of 1 Cor 4, names \emph{self-forgetfulness}.\footnote{Timothy
  1082	Keller, \emph{The Freedom of Self-Forgetfulness: The Path to True
  1083	Christian Joy}.}
  1084	
  1085	\begin{definition}[Self-forgetfulness, biblical]
  1086	\label{def:selfforget}
  1087	\emph{Self-forgetfulness} (cf.\ 1 Cor 4:3, ``with me it is a very small
  1088	thing that I should be judged of you, or of man's judgment'') is the
  1089	rectified self: a self so secure in being loved by God in Christ that
  1090	it can stop watching itself perform; a self that has discovered that
  1091	its standing is not at stake in each act, and is therefore free to
  1092	attend to the work, the neighbor, and the gift in front of it.
  1093	\end{definition}
  1094	
  1095	\begin{citepassage}[Phil 2:3--11, KJV (selected)]
  1096	Let nothing be done through strife or vainglory; but in lowliness of
  1097	mind let each esteem other better than themselves... Let this mind
  1098	be in you, which was also in Christ Jesus: Who, being in the form of
  1099	God, thought it not robbery to be equal with God: But made himself of
  1100	no reputation, and took upon him the form of a servant... humbled
  1101	himself, and became obedient unto death, even the death of the cross.
  1102	Wherefore God also hath highly exalted him.
  1103	\end{citepassage}
  1104	
  1105	\begin{proposition}[Self-forgetfulness as rectified self]
  1106	\label{prop:self-forget-rectified}
  1107	Where faith and gratitude are operative, pride is rectified, not
  1108	abolished, into self-forgetfulness. The rectification preserves the
  1109	self---a person remains a person, with proper agency and proper joy
  1110	in good work---but relocates the self's center of gravity from the
  1111	self's own audit to God's verdict in Christ.
  1112	\end{proposition}
  1113	
  1114	\begin{proof}[Argument]
  1115	Pride, by \cref{def:triple}, is the disordered love of one's own
  1116	excellence. The proposed rectification is not the love of one's own
  1117	mediocrity (false humility) nor the disappearance of the self
  1118	(self-erasure), but the relocation of the audit-point. In faith, the
  1119	self's verdict is given by God in Christ (Rom 8:1, ``no condemnation
  1120	for them which are in Christ Jesus''). The verdict is settled,
  1121	prior to performance, on the basis of imputed righteousness. With
  1122	the audit settled, the self's attention is liberated for what 1 Cor
  1123	4 calls indifference to ``man's judgment'' (\emph{anthr\=opin\=e
  1124	h\=emera}). Such indifference is not callousness; it is freedom from
  1125	the contestation that pride had required. The result is what Phil 2
  1126	prescribes (``in lowliness of mind let each esteem other better than
  1127	themselves'') and what Christ enacts (``made himself of no
  1128	reputation''): a self that does not need to be served because it has
  1129	not constituted itself by being served. \end{proof}
  1130	
  1131	\begin{remark}[Self-forgetfulness vs.\ self-loathing]
  1132	A pastorally important distinction. The opposite of pride is not
  1133	self-loathing; self-loathing is, structurally, pride inverted (the same
  1134	contestation of standing, now graded as failure). The opposite of
  1135	pride is the cessation of contestation: \emph{a self at rest in being
  1136	loved}. Manning, Nouwen, and Keller in different registers all teach
  1137	this distinction; Bonhoeffer in \emph{Life Together} adds that the
  1138	cessation of contestation is what makes Christian community possible.
  1139	The proud and the self-loathing alike cannot live in honest community,
  1140	because both are still grading themselves; the self-forgetful can,
  1141	because they have stopped.
  1142	\end{remark}
  1143	
  1144	% =====================================================================
  1145	\section{The Means of Grace as the Daily Structure of Untying}
  1146	\label{sec:meansofgrace}
  1147	% =====================================================================
  1148	
  1149	The argument so far has been doctrinal. We turn now to its embodiment.
  1150	Faith and gratitude are not, in the Christian life, abstract postures
  1151	held by an unembodied will; they are postures formed and sustained by
  1152	the \emph{means of grace}---the practices through which God ordinarily
  1153	gives himself to his people, and through which the Spirit forms the
  1154	gospel-shaped soul. We follow the classical Reformed enumeration
  1155	(Word, sacrament, prayer), supplemented by the wider tradition's
  1156	recognition of fellowship, sabbath, lament, and confession.
  1157	
  1158	The pastoral burden of this section is that the loop is undone, in the
  1159	ordinary case, not by a once-for-all act of insight but by years of
  1160	patient participation in the means of grace. The vices we have
  1161	described are deeply embedded in the body and in the imagination;
  1162	their untying is a long work.
  1163	
  1164	\subsection{Word}
  1165	
  1166	The reading and preaching of Scripture is the first means of grace
  1167	because it supplies the external word that the loop's opacity requires.
  1168	Pride hides; demand-expectation hides; perfectionism hides. The hidden
  1169	disorder cannot be exposed by introspection (which it has already
  1170	captured); it must be exposed by an external authority. Scripture's
  1171	word is that authority. The believer who reads daily, and especially
  1172	who reads canonically rather than topically, encounters texts which
  1173	challenge each face of the loop in turn. Job's storm whirlwind speech
  1174	(Job 38--41) addresses the demand-expectant heart; the Sermon on the
  1175	Mount addresses the perfectionist heart; Phil 2 and 1 Cor 4 address
  1176	the proud heart. The cumulative effect, over a year of reading, is the
  1177	gradual displacement of the script the loop had supplied with the
  1178	narrative Scripture supplies.
  1179	
  1180	\subsection{Sacrament}
  1181	
  1182	Baptism and the Lord's Supper enact the gospel in the body. Baptism
  1183	preaches a once-for-all death and resurrection: ``buried with him by
  1184	baptism into death... that like as Christ was raised up from the dead
  1185	by the glory of the Father, even so we also should walk in newness of
  1186	life'' (Rom 6:4). The perfectionist who has been baptized has, in his
  1187	body, a sign that his old self has died and his new self is the gift
  1188	of God. The Supper enacts the gospel weekly: the bread and wine are
  1189	not a reward for performance but a meal at which the unworthy are
  1190	fed.\footnote{Cranmer's prayer of humble access, retained in the BCP
  1191	tradition: ``We do not presume to come to this thy Table, O merciful
  1192	Lord, trusting in our own righteousness, but in thy manifold and great
  1193	mercies.''} The eucharistic shape of the rectified soul is, in
  1194	Anglican and Lutheran ecclesial life, literally rehearsed at the
  1195	Table; in evangelical and Reformed traditions, the same gospel is
  1196	rehearsed less frequently but with no less weight. Both traditions
  1197	agree that the Supper is the body's regular reminder that grace is
  1198	received, not earned.
  1199	
  1200	\subsection{Prayer (with thanksgiving)}
  1201	
  1202	We have already named, in \cref{sec:gratitude}, the structural
  1203	significance of \emph{thanksgiving} in Phil 4:6. We extend the
  1204	observation here. The classical Christian discipline of prayer is not
  1205	a contractual address to a vending machine; it is the daily practice
  1206	of relinquishing the script and receiving the day. The Lord's Prayer
  1207	itself is a curriculum in this: ``Thy will be done'' (not
  1208	\emph{my} will); ``give us this day our daily bread'' (not the
  1209	provisions for the next ten years); ``forgive us our debts'' (the
  1210	already-existing rather than the to-be-avoided)---each clause is a
  1211	quiet structural correction of the loop's grammar.
  1212	
  1213	\subsection{Fellowship and confession}
  1214	
  1215	Bonhoeffer's \emph{Life Together} insists that the Christian who
  1216	refuses confession to a brother also refuses confession in earnest:
  1217	the privacy of the unconfessed sin is the privacy of the prideful
  1218	self.\footnote{Dietrich Bonhoeffer, \emph{Life Together}, ch.\ 5
  1219	(``Confession and Communion'').} The body of Christ is the place where
  1220	the loop is broken \emph{interpersonally}: where the proud are loved
  1221	in their actual rather than their idealized state; where the demand-expectant
  1222	are met with the gentle resistance of those who know their scripts;
  1223	where the perfectionist is offered grace by those who have refused to
  1224	be impressed.
  1225	
  1226	\subsection{Sabbath, lament, gratitude practice}
  1227	
  1228	We have already discussed sabbath (\cref{sec:rest}), lament implicit
  1229	in the discussion of Job and Lamentations (\cref{sec:hope}), and
  1230	gratitude (\cref{sec:gratitude}). We name them here together to
  1231	emphasize that they form a triad of weekly disciplines: the sabbath
  1232	as the systematic interruption of the proud project (one in seven
  1233	days); lament as the structural permission to grieve unmet
  1234	expectation without abandoning hope (the Psalter's pedagogy); and
  1235	gratitude as the daily practice of explicit thanks. Together with
  1236	Word, sacrament, prayer, fellowship, and confession, these
  1237	disciplines form the daily structure of untying.
  1238	
  1239	\begin{remark}[The patience of the work]
  1240	A concluding pastoral observation is in order. The means of grace do
  1241	not work magically; they work \emph{by} grace, over time. The believer
  1242	should not expect the loop to dissolve in a week, a month, or a year.
  1243	The proper expectation is the patience of the parable of the soils
  1244	(Matt 13:1--23) and of the parable of the leaven (Matt 13:33). The
  1245	soil of the heart, broken up by Word and Spirit, gradually receives
  1246	the seed of the gospel; the leaven of grace gradually permeates the
  1247	loaf. The temptation, especially for the perfectionist, is to grade
  1248	the patience itself---to demand to know whether one is making
  1249	sufficient progress and to despair when the progress is slow. The
  1250	proper response is the same response as to all such gradings:
  1251	\emph{ouk ech\=on em\=en dikaiosyn\=en}, ``not having mine own
  1252	righteousness.'' Even the patience is a gift.
  1253	\end{remark}
  1254	
  1255	% =====================================================================
  1256	\section{Pastoral Cases}
  1257	\label{sec:cases}
  1258	% =====================================================================
  1259	
  1260	We close the constructive argument with four pastoral cases. The cases
  1261	are paradigmatic rather than empirical; they are composites intended
  1262	to illustrate the loop's typical presentations and the typical work of
  1263	its untying. The reader who has carried out pastoral counsel for any
  1264	length of time will recognize each. Names and circumstances are
  1265	deliberately generic.
  1266	
  1267	\subsection{The disappointed believer (Part I, demand-expectation
  1268	foreground)}
  1269	
  1270	A is in his late thirties. He has prayed, for fifteen years, for a
  1271	particular outcome---a marriage, a child, a vocation. The outcome has
  1272	not come. He still believes in God; he no longer trusts him. His
  1273	prayers have grown thin, then resentful, then occasional. He has not
  1274	left the church but he no longer hears the sermon. The diagnosis is
  1275	not unbelief in the bare sense (he affirms the creed) but unbelief in
  1276	the operational sense: God has been demoted, in his interior life,
  1277	from \emph{Father of lights} to \emph{betrayer-God}.
  1278	
  1279	The pastoral work is not to defend the unmet outcome (one cannot
  1280	defend what one cannot explain) but to retrieve the right object of
  1281	faith. Lewis's \emph{A Grief Observed} is therapeutically relevant:
  1282	not because it offers an answer, but because it models the move from
  1283	the betrayer-image back to the actual God. Lament is the discipline:
  1284	A must be permitted, indeed encouraged, to bring his grief to God in
  1285	the language of the Psalter, including the angry psalms (Pss 13, 22,
  1286	44, 88). Gratitude is the parallel discipline: A must begin, weekly
  1287	and then daily, to name particular gifts. Hope, in the Roman 5 sense,
  1288	will not be argued; it will grow, slowly, in the soil that lament and
  1289	gratitude together prepare.
  1290	
  1291	\subsection{The exhausted high achiever (Part II, perfectionism
  1292	foreground)}
  1293	
  1294	B is a 32-year-old physician. She is excellent at her work and
  1295	universally praised by her colleagues. She is also, by her own
  1296	admission, miserable. Every clinical decision is rehearsed and
  1297	re-rehearsed in the night; every patient outcome that is less than
  1298	ideal is graded as her failure. She is privately convinced that her
  1299	acceptability before God is contingent on the maintenance of her
  1300	exceptional record, and she is exhausted.
  1301	
  1302	The pastoral work begins with the doctrine she has not yet allowed
  1303	to land at the level of her self-perception: \emph{simul iustus et
  1304	peccator}. B's standing before God was settled at the cross; her
  1305	present performance is not its ground. The Sermon on the Mount,
  1306	properly read (with attention to the \emph{teleios}/\emph{oiktirm\=on}
  1307	parallel between Matt 5:48 and Luke 6:36), addresses her directly: the
  1308	completeness summoned is the completeness of love, not the absence of
  1309	flaw. The Psalm 103:13--14 image---``He knoweth our frame; he
  1310	remembereth that we are dust''---is the image of the Father she has
  1311	been refusing to receive. Sabbath, weekly and undefended against her
  1312	work's intrusion, will be a structural therapy: a regular embodied
  1313	confession that the universe holds together while she rests.
  1314	
  1315	\subsection{The accomplished elder (Part III, pride foreground)}
  1316	
  1317	C is a long-serving elder in a healthy church. He is respected. He is
  1318	generous. He is also subtly in charge of his own holiness in a way
  1319	he cannot quite see. His prayers, when honest, often have the form
  1320	Jesus diagnoses in Luke 18: a thanksgiving that subtly itemizes

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.tex | sed -n '1321,1760p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
  1321	contributions. His judgments of fellow elders are tinged with
  1322	comparison. He hears the sermon as one who is no longer in the
  1323	congregation but is, structurally, on the platform. His soul is
  1324	intact but quietly hardening.
  1325	
  1326	The pastoral work for C is the most delicate of the three, because
  1327	his loop has the deepest religious cover. He cannot be confronted
  1328	in the language of \emph{moral failure}, because he has not failed
  1329	morally in any visible way. He must be addressed in the language of
  1330	\emph{structural dependence}: not what he has done wrong, but
  1331	\emph{how he is holding} what he has done right. The verse is
  1332	1 Cor 4:7. The discipline is, ironically, the restoration of his
  1333	dependence on the means of grace as gifts rather than as
  1334	performances. Particularly important: confession to a peer (in
  1335	Bonhoeffer's sense), which the elder is least likely to seek and
  1336	most needs.
  1337	
  1338	\subsection{The young scrupulous believer (composite of all three)}
  1339	
  1340	D is a college sophomore, recently converted, hungry to grow. Her
  1341	hunger has, however, the wrong shape. She tracks her sins in a
  1342	notebook with quasi-clinical precision. She prays for forgiveness
  1343	multiple times for the same offense, never quite assured. She
  1344	believes in grace as a doctrine; she does not yet receive it as the
  1345	posture of her actual life. Her perfectionism is at the surface; her
  1346	pride---of the spiritual variety---is at the structural depth; her
  1347	demand-expectations of how the Christian life ought to feel
  1348	(constantly assured, constantly progressing, constantly joyful) are
  1349	the frame of her disappointment.
  1350	
  1351	The pastoral work for D is, in some ways, the most hopeful, because
  1352	she is young and the loop is not yet calcified. She needs (a) a
  1353	careful pastoral teacher who can address all three faces at once; (b)
  1354	the assurance of the gospel, not as a doctrine to be checked off but
  1355	as the daily ground she stands on; (c) the embodied means of grace
  1356	(Word, sacrament, prayer, fellowship), unhurried; (d) the company of
  1357	older believers whose lives display the rectifications of hope, rest,
  1358	and self-forgetfulness without theatrical effort. She needs, in
  1359	short, the church.
  1360	
  1361	The four cases are not equivalent, and their pastoral work differs.
  1362	But the underlying diagnosis is the same in each: the loop is at
  1363	work, and the gospel addresses the loop at the level of its
  1364	structure. Faith and gratitude are not denomination-specific
  1365	remedies; they are the doctrinally-rich and pastorally-embodied
  1366	shape of the rectified Christian life.
  1367	
  1368	\begin{remark}[The non-linearity of the actual work]
  1369	A final caveat is owed. Real pastoral counsel does not move in the
  1370	clean arcs the four cases above describe. The proud elder will, more
  1371	often than not, resist his confessor for years; the disappointed
  1372	believer will rebuild his betrayer-image after a year of fragile
  1373	peace; the perfectionist physician will slip back into her
  1374	self-justifying audit after each fresh stress; the young scrupulous
  1375	believer's progress will be punctuated by relapses she will read as
  1376	evidence that the gospel did not, in her case, take. The schematic
  1377	clarity of the cases is a function of the genre, not of the work; the
  1378	work is patient, non-linear, and often hidden from those engaged in
  1379	it. The cases are offered as paradigms of the loop's typical shapes
  1380	and the gospel's structural address, not as prognostic timelines.
  1381	\end{remark}
  1382	
  1383	% =====================================================================
  1384	\section{Conclusion: The Kenotic Shape of Joy}
  1385	\label{sec:conclusion}
  1386	% =====================================================================
  1387	
  1388	We argued, at the outset, that pride, demand-expectation, and
  1389	perfectionism are not three vices but one disorder. We showed (\cref{sec:loop}) that
  1390	they form a closed loop, with each member generating and supporting
  1391	the others. We named (\cref{sec:misascriptions}) the triple
  1392	misascription of God---employer, betrayer, conditional Father---which
  1393	the loop sustains. We argued (\cref{sec:faith,sec:gratitude}) that
  1394	faith and gratitude together constitute the dual antidote: faith
  1395	breaking pride at its root, gratitude breaking demand-expectation at
  1396	its root, each presupposing the other. We argued
  1397	(\cref{sec:hope,sec:rest,sec:selfforget}) that the disordered triple
  1398	is not abolished but rectified into hope, rest, and self-forgetfulness
  1399	respectively. We sketched (\cref{sec:meansofgrace}) the means of
  1400	grace as the daily structure of untying. We illustrated (\cref{sec:cases})
  1401	the work in four pastoral cases.
  1402	
  1403	We conclude with a thesis about joy.
  1404	
  1405	\begin{thesis}[The kenotic shape of joy]\label{thesis:kenotic}
  1406	Christian joy is not the achievement of the ascending self but the
  1407	gift received by the descending self. The shape of joy is therefore
  1408	the shape of the kenosis hymn (Phil 2:5--11): the way down to
  1409	self-forgetfulness is the way up to joy, because joy is what is
  1410	received by a self that is no longer contesting its own standing.
  1411	The loop closes the heart against joy because each of its faces is
  1412	a contestation; the rectification opens the heart to joy because
  1413	each of its rectified faces is a reception.
  1414	\end{thesis}
  1415	
  1416	The thesis is the structural form of an observation made repeatedly in
  1417	the tradition. Augustine: the proud heart is restless because it has
  1418	made itself the center, and the center cannot bear to be the center.\footnote{Augustine, \emph{Confessions} I.1; cf.\ \emph{De Civitate
  1419	Dei} XIV.13--28.} Bernard: the descending steps of pride are themselves
  1420	ascending steps of misery, and the descending steps of humility are
  1421	themselves ascending steps of joy. Lewis: ``A proud man is always
  1422	looking down on things and people: and, of course, as long as you are
  1423	looking down, you cannot see something that is above you.''\footnote{C.\ S.\ Lewis, \emph{Mere Christianity}, III.8.} Bonhoeffer: the
  1424	brother who insists on his ideal of community destroys community.\footnote{Dietrich Bonhoeffer, \emph{Life Together}, ch.\ 1.} Keller:
  1425	the freedom of self-forgetfulness is the freedom of a self that has
  1426	stopped watching itself.\footnote{Timothy Keller, \emph{The Freedom of
  1427	Self-Forgetfulness}, throughout.} The chorus is unanimous because the
  1428	underlying structural claim is true: \emph{joy is structurally
  1429	receptive}, and the loop is structurally non-receptive, and so the
  1430	loop and joy are mutually exclusive at the level of form.
  1431	
  1432	The kenotic shape of joy is, finally, Christological. We do not
  1433	attain it; we participate in it. Christ has gone first: the form of
  1434	God did not cling to its own rights but emptied itself, became a
  1435	servant, was obedient unto death, even the death of the cross---and
  1436	\emph{therefore} (\(\delta\iota\grave{o}\)) God highly exalted him.
  1437	The Christian's union with Christ means that the same shape holds for
  1438	the Christian: ``if so be that we suffer with him, that we may be
  1439	also glorified together'' (Rom 8:17). The way down is the way up. The
  1440	loss of self is the finding of self. The relinquishment of pride,
  1441	expectation, and perfectionism---under faith and gratitude---is
  1442	the entrance into the joy that the kenotic Christ has already won.
  1443	
  1444	We close with a benediction. \emph{Amor sui usque ad contemptum Dei,
  1445	amor Dei usque ad contemptum sui}: Augustine's two cities. May the
  1446	reader of these papers, and their author, be granted, by the patient
  1447	work of the Spirit through Word and sacrament and prayer and
  1448	fellowship, to migrate, by gospel-shaped degrees, from the first city
  1449	to the second; and may the loop, which closes the heart against the
  1450	Father of lights, be untied---knot by knot, day by day---by the faith
  1451	that receives him, and by the gratitude that names every gift as his.
  1452	
  1453	\medskip
  1454	\noindent\hfill\emph{Veni, sancte Spiritus.}\hfill
  1455	
  1456	\bigskip
  1457	
  1458	% =====================================================================
  1459	\phantomsection
  1460	\section*{Bibliography}
  1461	\addcontentsline{toc}{section}{Bibliography}
  1462	% =====================================================================
  1463	
  1464	The bibliography below consolidates and lightly extends the bibliographies
  1465	of Parts I, II, and III. Where a work appears in more than one of the
  1466	companion papers, it is listed once here. The categories follow the
  1467	order of the argument: Scripture and primary sources; patristic and
  1468	scholastic; Reformation; modern theological; pastoral and devotional;
  1469	psychological and clinical; and reference editions.
  1470	
  1471	\begin{thebibliography}{99}
  1472	\small
  1473	
  1474	% --- Scripture ---
  1475	\bibitem{esv} \textit{The Holy Bible}, English Standard Version. Wheaton:
  1476	  Crossway, 2001.
  1477	
  1478	\bibitem{kjv} \textit{The Holy Bible}, King James Version. Cambridge:
  1479	  Cambridge University Press (standard text).
  1480	
  1481	\bibitem{na28} \textit{Novum Testamentum Graece}, 28th rev.\ ed., ed.
  1482	  B.\ Aland, K.\ Aland, J.\ Karavidopoulos, C.\ M.\ Martini, and B.\
  1483	  M.\ Metzger. Stuttgart: Deutsche Bibelgesellschaft, 2012.
  1484	
  1485	\bibitem{bhs} \textit{Biblia Hebraica Stuttgartensia}, ed.\ K.\ Elliger
  1486	  and W.\ Rudolph. Stuttgart: Deutsche Bibelgesellschaft, 1997.
  1487	
  1488	% --- Patristic and Scholastic ---
  1489	\bibitem{augustine-conf} Augustine of Hippo. \textit{Confessions}. Trans.\
  1490	  Henry Chadwick. Oxford: Oxford University Press, 1991.
  1491	
  1492	\bibitem{augustine-civdei} Augustine of Hippo. \textit{The City of God
  1493	  against the Pagans} (\textit{De Civitate Dei}). Trans.\ R.\ W.\
  1494	  Dyson. Cambridge: Cambridge University Press, 1998.
  1495	
  1496	\bibitem{augustine-trinity} Augustine of Hippo. \textit{De Trinitate}.
  1497	  Trans.\ Edmund Hill. Hyde Park, NY: New City Press, 1991.
  1498	
  1499	\bibitem{aquinas-summa} Thomas Aquinas. \textit{Summa Theologiae},
  1500	  II--II, qq.\ 17--22 (on \emph{spes}); qq.\ 161--162 (on humility and
  1501	  pride). Latin and English ed., Blackfriars. London: Eyre \&
  1502	  Spottiswoode, 1964--1981.
  1503	
  1504	\bibitem{bernard-steps} Bernard of Clairvaux. \textit{The Steps of
  1505	  Humility and Pride} (\textit{De gradibus humilitatis et superbiae}).
  1506	  Trans.\ M.\ Ambrose Conway. Kalamazoo: Cistercian Publications, 1973.
  1507	
  1508	\bibitem{cassian-inst} John Cassian. \textit{The Institutes}. Trans.\
  1509	  Boniface Ramsey. New York: Newman Press, 2000.
  1510	
  1511	\bibitem{cassian-conf} John Cassian. \textit{The Conferences}. Trans.\
  1512	  Boniface Ramsey. New York: Paulist Press, 1997.
  1513	
  1514	\bibitem{evagrius-prak} Evagrius Ponticus. \textit{The Praktikos and
  1515	  Chapters on Prayer}. Trans.\ John Eudes Bamberger. Kalamazoo:
  1516	  Cistercian Publications, 1972.
  1517	
  1518	\bibitem{gregory-moralia} Gregory the Great. \textit{Moralia in Job}.
  1519	  PL 75--76.
  1520	
  1521	\bibitem{gregorynyssa-beat} Gregory of Nyssa. \textit{Homilies on the
  1522	  Beatitudes} (\textit{De Beatitudinibus}). Trans.\ Stuart G.\ Hall.
  1523	  Leiden: Brill, 2000.
  1524	
  1525	\bibitem{maximus-amb} Maximus the Confessor. \textit{Ambigua}. Trans.\
  1526	  Nicholas Constas. Dumbarton Oaks Medieval Library. Cambridge, MA:
  1527	  Harvard, 2014.
  1528	
  1529	% --- Reformation ---
  1530	\bibitem{luther-heidelberg} Martin Luther. ``Heidelberg Disputation''
  1531	  (1518). \textit{Luther's Works}, vol.\ 31, ed.\ Harold J.\ Grimm.
  1532	  Philadelphia: Fortress, 1957.
  1533	
  1534	\bibitem{luther-galatians} Martin Luther. \textit{Lectures on Galatians}
  1535	  (1535). \textit{Luther's Works}, vols.\ 26--27. St.\ Louis: Concordia,
  1536	  1963--1964.
  1537	
  1538	\bibitem{calvin-institutes} John Calvin. \textit{Institutes of the
  1539	  Christian Religion} (1559 ed.). Trans.\ Ford Lewis Battles.
  1540	  Philadelphia: Westminster, 1960.
  1541	
  1542	\bibitem{cranmer-bcp} Thomas Cranmer et al. \textit{The Book of Common
  1543	  Prayer} (1662 ed.). Cambridge: Cambridge University Press, standard
  1544	  text.
  1545	
  1546	% --- Puritan and post-Reformation ---
  1547	\bibitem{sibbes-bruised} Richard Sibbes. \textit{The Bruised Reed}
  1548	  (1630). Edinburgh: Banner of Truth, 1998.
  1549	
  1550	\bibitem{owen-mortification} John Owen. \textit{The Mortification of
  1551	  Sin in Believers} (1656). \textit{Works of John Owen}, vol.\ 6, ed.\
  1552	  William H.\ Goold. Edinburgh: Banner of Truth, 1965.
  1553	
  1554	\bibitem{baxter-rest} Richard Baxter. \textit{The Saints' Everlasting
  1555	  Rest} (1650). London: Banner of Truth reprint, 1979.
  1556	
  1557	\bibitem{rutherford-letters} Samuel Rutherford. \textit{Letters of
  1558	  Samuel Rutherford}. Edinburgh: Banner of Truth, 2006 reprint.
  1559	
  1560	\bibitem{newton-letters} John Newton. \textit{Letters of John Newton}.
  1561	  Edinburgh: Banner of Truth, 2007 reprint.
  1562	
  1563	\bibitem{edwards-affections} Jonathan Edwards. \textit{A Treatise
  1564	  Concerning Religious Affections} (1746). \textit{Works of Jonathan
  1565	  Edwards}, vol.\ 2, ed.\ John E.\ Smith. New Haven: Yale University
  1566	  Press, 1959.
  1567	
  1568	\bibitem{wesley-perfection} John Wesley. \textit{A Plain Account of
  1569	  Christian Perfection} (1766). \textit{Works of John Wesley}, vol.\
  1570	  11. Nashville: Abingdon, 1979.
  1571	
  1572	% --- Modern theological ---
  1573	\bibitem{pascal-pensees} Blaise Pascal. \textit{Pens\'ees}. Trans.\
  1574	  A.\ J.\ Krailsheimer. London: Penguin, 1995.
  1575	
  1576	\bibitem{kierkegaard-sickness} S\o ren Kierkegaard. \textit{The
  1577	  Sickness Unto Death}. Trans.\ Howard V.\ Hong and Edna H.\ Hong.
  1578	  Princeton: Princeton University Press, 1980.
  1579	
  1580	\bibitem{niebuhr-nature} Reinhold Niebuhr. \textit{The Nature and
  1581	  Destiny of Man}. 2 vols. New York: Charles Scribner's Sons,
  1582	  1941--1943.
  1583	
  1584	\bibitem{bonhoeffer-life} Dietrich Bonhoeffer. \textit{Life Together}.
  1585	  Trans.\ John W.\ Doberstein. New York: Harper \& Row, 1954.
  1586	
  1587	\bibitem{bonhoeffer-cost} Dietrich Bonhoeffer. \textit{The Cost of
  1588	  Discipleship}. New York: Macmillan, 1959.
  1589	
  1590	\bibitem{stott-cross} John Stott. \textit{The Cross of Christ}.
  1591	  Downers Grove: IVP, 1986.
  1592	
  1593	% --- Pastoral and devotional ---
  1594	\bibitem{murray-humility} Andrew Murray. \textit{Humility: The Beauty
  1595	  of Holiness}. London: James Nisbet, 1895.
  1596	
  1597	\bibitem{tozer-pursuit} A.\ W.\ Tozer. \textit{The Pursuit of God}.
  1598	  Camp Hill, PA: Christian Publications, 1948.
  1599	
  1600	\bibitem{lewis-mere} C.\ S.\ Lewis. \textit{Mere Christianity}. London:
  1601	  Geoffrey Bles, 1952.
  1602	
  1603	\bibitem{lewis-pain} C.\ S.\ Lewis. \textit{The Problem of Pain}.
  1604	  London: Centenary Press, 1940.
  1605	
  1606	\bibitem{lewis-grief} C.\ S.\ Lewis. \textit{A Grief Observed}. London:
  1607	  Faber \& Faber, 1961.
  1608	
  1609	\bibitem{lewis-malcolm} C.\ S.\ Lewis. \textit{Letters to Malcolm:
  1610	  Chiefly on Prayer}. London: Geoffrey Bles, 1964.
  1611	
  1612	\bibitem{nouwen-prodigal} Henri J.\ M.\ Nouwen. \textit{The Return of
  1613	  the Prodigal Son}. New York: Doubleday, 1992.
  1614	
  1615	\bibitem{nouwen-beloved} Henri J.\ M.\ Nouwen. \textit{Life of the
  1616	  Beloved}. New York: Crossroad, 1992.
  1617	
  1618	\bibitem{nouwen-inner} Henri J.\ M.\ Nouwen. \textit{The Inner Voice
  1619	  of Love}. New York: Doubleday, 1996.
  1620	
  1621	\bibitem{manning-ragamuffin} Brennan Manning. \textit{The Ragamuffin
  1622	  Gospel}. Sisters, OR: Multnomah, 1990.
  1623	
  1624	\bibitem{manning-abba} Brennan Manning. \textit{Abba's Child}.
  1625	  Colorado Springs: NavPress, 1994.
  1626	
  1627	\bibitem{keller-counterfeit} Timothy Keller. \textit{Counterfeit Gods}.
  1628	  New York: Dutton, 2009.
  1629	
  1630	\bibitem{keller-prodigal} Timothy Keller. \textit{The Prodigal God}.
  1631	  New York: Dutton, 2008.
  1632	
  1633	\bibitem{keller-walking} Timothy Keller. \textit{Walking with God
  1634	  Through Pain and Suffering}. New York: Dutton, 2013.
  1635	
  1636	\bibitem{keller-selfforget} Timothy Keller. \textit{The Freedom of
  1637	  Self-Forgetfulness: The Path to True Christian Joy}. Chorley:
  1638	  10Publishing, 2012.
  1639	
  1640	\bibitem{welch-people} Edward T.\ Welch. \textit{When People Are Big
  1641	  and God Is Small}. Phillipsburg, NJ: P\&R, 1997.
  1642	
  1643	\bibitem{powlison-eyes} David Powlison. \textit{Seeing with New Eyes}.
  1644	  Phillipsburg, NJ: P\&R, 2003.
  1645	
  1646	\bibitem{deyoung-glittering} Rebecca Konyndyk DeYoung. \textit{Glittering
  1647	  Vices: A New Look at the Seven Deadly Sins and Their Remedies}.
  1648	  Grand Rapids: Brazos, 2009.
  1649	
  1650	\bibitem{bridges-sins} Jerry Bridges. \textit{Respectable Sins:
  1651	  Confronting the Sins We Tolerate}. Colorado Springs: NavPress, 2007.
  1652	
  1653	\bibitem{voskamp-thousand} Ann Voskamp. \textit{One Thousand Gifts}.
  1654	  Grand Rapids: Zondervan, 2010.
  1655	
  1656	\bibitem{brueggemann-sabbath} Walter Brueggemann. \textit{Sabbath as
  1657	  Resistance: Saying No to the Culture of Now}. Louisville: Westminster
  1658	  John Knox, 2014.
  1659	
  1660	\bibitem{osborn-ocd} Ian Osborn. \textit{Can Christianity Cure
  1661	  Obsessive-Compulsive Disorder? A Psychiatrist Explores the Role of
  1662	  Faith in Treatment}. Grand Rapids: Brazos, 2008.
  1663	
  1664	% --- Psychological and clinical ---
  1665	\bibitem{hewitt-flett-1991} Hewitt, Paul L., and Gordon L.\ Flett.
  1666	  ``Perfectionism in the Self and Social Contexts.'' \textit{Journal
  1667	  of Personality and Social Psychology} 60 (1991): 456--470.
  1668	
  1669	\bibitem{flett-hewitt-book} Flett, Gordon L., and Paul L.\ Hewitt,
  1670	  eds. \textit{Perfectionism: Theory, Research, and Treatment}.
  1671	  Washington, DC: APA, 2002.
  1672	
  1673	\bibitem{frost-1990} Frost, Randy O., Patricia Marten, Cathleen Lahart,
  1674	  and Robin Rosenblate. ``The Dimensions of Perfectionism.''
  1675	  \textit{Cognitive Therapy and Research} 14 (1990): 449--468.
  1676	
  1677	\bibitem{shafran-cooper-fairburn} Shafran, Roz, Zafra Cooper, and
  1678	  Christopher G.\ Fairburn. ``Clinical Perfectionism.''
  1679	  \textit{Behaviour Research and Therapy} 40 (2002): 773--791.
  1680	
  1681	\bibitem{curran-hill} Curran, Thomas, and Andrew P.\ Hill.
  1682	  ``Perfectionism is Increasing Over Time.'' \textit{Psychological
  1683	  Bulletin} 145, no.\ 4 (2019): 410--429.
  1684	
  1685	\bibitem{smith-meta} Smith, Martin M., Simon B.\ Sherry, Samantha
  1686	  Chen, et al. ``The Perniciousness of Perfectionism.''
  1687	  \textit{Journal of Personality} 86 (2018): 522--542.
  1688	
  1689	\bibitem{egan-wade-shafran} Egan, Sarah J., Tracey D.\ Wade, and
  1690	  Roz Shafran. \textit{Cognitive-Behavioral Treatment of
  1691	  Perfectionism}. New York: Guilford, 2014.
  1692	
  1693	\bibitem{stoeber-otto} Stoeber, Joachim, and Kathleen Otto. ``Positive
  1694	  Conceptions of Perfectionism.'' \textit{Personality and Social
  1695	  Psychology Review} 10, no.\ 4 (2006): 295--319.
  1696	
  1697	\bibitem{tracy-robins} Tracy, Jessica L., and Richard W.\ Robins.
  1698	  ``The Psychological Structure of Pride.'' \textit{Journal of
  1699	  Personality and Social Psychology} 92, no.\ 3 (2007): 506--525.
  1700	
  1701	\bibitem{baumeister-self} Baumeister, Roy F., Jennifer D.\ Campbell,
  1702	  Joachim I.\ Krueger, and Kathleen D.\ Vohs. ``Does High Self-Esteem
  1703	  Cause Better Performance...?''  \textit{Psychological Science in the
  1704	  Public Interest} 4, no.\ 1 (2003): 1--44.
  1705	
  1706	\bibitem{neff-2003} Neff, Kristin D. ``Self-Compassion: An Alternative
  1707	  Conceptualization of a Healthy Attitude Toward Oneself.''
  1708	  \textit{Self and Identity} 2, no.\ 2 (2003): 85--101.
  1709	
  1710	\bibitem{neff-2011} Neff, Kristin D. \textit{Self-Compassion: The
  1711	  Proven Power of Being Kind to Yourself}. New York: William Morrow,
  1712	  2011.
  1713	
  1714	\bibitem{brickman-campbell} Brickman, P., and D.\ T.\ Campbell.
  1715	  ``Hedonic Relativism and Planning the Good Society.'' In M.\ H.\
  1716	  Appley (Ed.), \textit{Adaptation-Level Theory} (pp.\ 287--305). New
  1717	  York: Academic Press, 1971.
  1718	
  1719	\bibitem{wilson-gilbert} Wilson, T.\ D., and D.\ T.\ Gilbert.
  1720	  ``Affective Forecasting.'' \textit{Advances in Experimental Social
  1721	  Psychology}, vol.\ 35 (pp.\ 345--411). New York: Academic Press, 2003.
  1722	
  1723	\bibitem{kahneman-tversky} Kahneman, D., and A.\ Tversky. ``Prospect
  1724	  Theory: An Analysis of Decision under Risk.'' \textit{Econometrica}
  1725	  47, no.\ 2 (1979): 263--291.
  1726	
  1727	\bibitem{ellis-1994} Ellis, A. \textit{Reason and Emotion in
  1728	  Psychotherapy} (rev.\ ed.). New York: Birch Lane, 1994.
  1729	
  1730	\bibitem{beck-1976} Beck, A.\ T. \textit{Cognitive Therapy and the
  1731	  Emotional Disorders}. New York: International Universities Press,
  1732	  1976.
  1733	
  1734	\bibitem{burns-feeling} Burns, D.\ D. \textit{Feeling Good: The New
  1735	  Mood Therapy}. New York: William Morrow, 1980.
  1736	
  1737	% --- The three companion papers (self-citation) ---
  1738	\bibitem{long-expectations} Matthew Long. ``Expectations: The Quiet
  1739	  Idolatry of \enquote{Should} --- A Christian Theological Inquiry into
  1740	  Hope, Demand, and the Heart's Distance from God.'' YonedaAI Research
  1741	  Collective, GrokRxiv: 2026.05.expectations, 2026.
  1742	
  1743	\bibitem{long-perfectionism} Matthew Long. ``Perfectionism: The Refusal
  1744	  to Be Saved --- Towards a Theology of Grace Against the Performance
  1745	  Trap.'' YonedaAI Research Collective, GrokRxiv:
  1746	  2026.05.perfectionism, 2026.
  1747	
  1748	\bibitem{long-pride} Matthew Long. ``Pride: The Closed Heart ---
  1749	  Augustine, Lewis, and the Anatomy of the Chief Vice.'' YonedaAI
  1750	  Research Collective, GrokRxiv: 2026.05.pride, 2026.
  1751	
  1752	\end{thebibliography}
  1753	
  1754	\end{document}

exec
/usr/local/bin/zsh -lc "rg -n \"\\\\(Cref|cref|ref|cite)\\{|\\\\label\\{|\\\\bibitem\\{\" papers/latex/synthesis.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 2 in 0ms:
rg: regex parse error:
    (?:\(Cref|cref|ref|cite)\{|\label\{|\bibitem\{)
                               ^^
error: unrecognized escape sequence

exec
/usr/local/bin/zsh -lc 'rg -n "''^LaTeX Warning|''^Package .*Warning|''^!|Undefined|undefined|Citation|Reference|Overfull|Underfull|Token not allowed|Output written|Rerun" papers/latex/synthesis.log' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
678:Package: rerunfilecheck 2025-06-21 v1.11 Rerun checks for auxiliary files (HO)
921:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
925:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
929:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
933:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
937:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
941:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
946:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
951:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
984:Output written on synthesis.pdf (23 pages, 440453 bytes).

exec
/usr/local/bin/zsh -lc "rg -n -e '\\\\[Cc]ref\\{' -e '\\\\ref\\{' -e '\\\\cite\\{' -e '\\\\label\\{' -e '\\\\bibitem\\{' papers/latex/synthesis.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
126:\label{sec:intro}
146:The three companion papers \cite{long-expectations,long-perfectionism,long-pride},
151:core diagnoses from the summaries given below and in \cref{sec:reading},
172:\label{thesis:unity}
182:\label{thesis:loop}
194:\label{thesis:antidote}
207:\label{thesis:rectification}
217:\Cref{sec:reading} reads the three companion papers structurally,
218:displaying their shared diagnostic grammar. \Cref{sec:loop} argues the
219:closure of the loop. \Cref{sec:misascriptions} develops the relational
221:grace. \Cref{sec:faith} treats faith as the receiving organ;
222:\Cref{sec:gratitude} treats gratitude as the responding organ.
223:\Cref{sec:hope}, \Cref{sec:rest}, and \Cref{sec:selfforget} treat
225:\Cref{sec:meansofgrace} develops the means of grace as the daily
226:structure of untying. \Cref{sec:cases} offers four pastoral cases.
227:\Cref{sec:conclusion} concludes with the kenotic shape of joy.
231:\cite{long-expectations,long-perfectionism,long-pride} are independent,
243:A note on notation. We make limited use, in \cref{sec:loop} and a few
247:\cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p,prop:closed-loop}
276:\label{sec:reading}
306:\label{def:triple}
378:\label{sec:loop}
381:We now argue \cref{thesis:loop} in detail. The argument has three
387:\begin{proposition}[\(P \Rightarrow E\)]\label{prop:p-implies-e}
435:\begin{proposition}[\(E \Rightarrow Q\)]\label{prop:e-implies-q}
481:\begin{proposition}[\(Q \Rightarrow P\)]\label{prop:q-implies-p}
510:\begin{proposition}[The closed loop]\label{prop:closed-loop}
518:By \cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p}.
532:That is the burden of \cref{sec:faith,sec:gratitude}: faith and
554:\label{sec:misascriptions}
681:\begin{thesis}[The triple misascription]\label{thesis:misascription}
693:\label{sec:faith}
709:\begin{definition}[Faith, biblical]\label{def:faith}
722:\begin{proposition}[Faith breaks pride]\label{prop:faith-breaks-pride}
728:Pride, by \cref{def:triple}, is the disordered love of one's own
730:by \cref{def:faith}, is the active relocation of confidence from the
755:of the loop? Because, as \cref{prop:closed-loop} establishes, the
798:\label{sec:gratitude}
809:\begin{definition}[Gratitude, biblical]\label{def:gratitude}
818:\label{prop:gratitude-breaks-expectation}
824:Demand-expectation, by \cref{def:triple}, is the closed-form script
825:the proud heart hands to reality. Gratitude, by \cref{def:gratitude},
869:\label{prop:gratitude-and-pride}
900:\label{sec:hope}
912:\begin{definition}[Hope, biblical]\label{def:hope}
945:\label{prop:hope-rectified}
985:\label{sec:rest}
988:\begin{definition}[Rest, biblical]\label{def:rest}
1013:\label{prop:rest-rectified}
1073:\label{sec:selfforget}
1086:\label{def:selfforget}
1106:\label{prop:self-forget-rectified}
1115:Pride, by \cref{def:triple}, is the disordered love of one's own
1146:\label{sec:meansofgrace}
1202:We have already named, in \cref{sec:gratitude}, the structural
1228:We have already discussed sabbath (\cref{sec:rest}), lament implicit
1229:in the discussion of Job and Lamentations (\cref{sec:hope}), and
1230:gratitude (\cref{sec:gratitude}). We name them here together to
1257:\label{sec:cases}
1385:\label{sec:conclusion}
1389:perfectionism are not three vices but one disorder. We showed (\cref{sec:loop}) that
1391:the others. We named (\cref{sec:misascriptions}) the triple
1393:the loop sustains. We argued (\cref{sec:faith,sec:gratitude}) that
1397:(\cref{sec:hope,sec:rest,sec:selfforget}) that the disordered triple
1399:respectively. We sketched (\cref{sec:meansofgrace}) the means of
1400:grace as the daily structure of untying. We illustrated (\cref{sec:cases})
1405:\begin{thesis}[The kenotic shape of joy]\label{thesis:kenotic}
1475:\bibitem{esv} \textit{The Holy Bible}, English Standard Version. Wheaton:
1478:\bibitem{kjv} \textit{The Holy Bible}, King James Version. Cambridge:
1481:\bibitem{na28} \textit{Novum Testamentum Graece}, 28th rev.\ ed., ed.
1485:\bibitem{bhs} \textit{Biblia Hebraica Stuttgartensia}, ed.\ K.\ Elliger
1489:\bibitem{augustine-conf} Augustine of Hippo. \textit{Confessions}. Trans.\
1492:\bibitem{augustine-civdei} Augustine of Hippo. \textit{The City of God
1496:\bibitem{augustine-trinity} Augustine of Hippo. \textit{De Trinitate}.
1499:\bibitem{aquinas-summa} Thomas Aquinas. \textit{Summa Theologiae},
1504:\bibitem{bernard-steps} Bernard of Clairvaux. \textit{The Steps of
1508:\bibitem{cassian-inst} John Cassian. \textit{The Institutes}. Trans.\
1511:\bibitem{cassian-conf} John Cassian. \textit{The Conferences}. Trans.\
1514:\bibitem{evagrius-prak} Evagrius Ponticus. \textit{The Praktikos and
1518:\bibitem{gregory-moralia} Gregory the Great. \textit{Moralia in Job}.
1521:\bibitem{gregorynyssa-beat} Gregory of Nyssa. \textit{Homilies on the
1525:\bibitem{maximus-amb} Maximus the Confessor. \textit{Ambigua}. Trans.\
1530:\bibitem{luther-heidelberg} Martin Luther. ``Heidelberg Disputation''
1534:\bibitem{luther-galatians} Martin Luther. \textit{Lectures on Galatians}
1538:\bibitem{calvin-institutes} John Calvin. \textit{Institutes of the
1542:\bibitem{cranmer-bcp} Thomas Cranmer et al. \textit{The Book of Common
1547:\bibitem{sibbes-bruised} Richard Sibbes. \textit{The Bruised Reed}
1550:\bibitem{owen-mortification} John Owen. \textit{The Mortification of
1554:\bibitem{baxter-rest} Richard Baxter. \textit{The Saints' Everlasting
1557:\bibitem{rutherford-letters} Samuel Rutherford. \textit{Letters of
1560:\bibitem{newton-letters} John Newton. \textit{Letters of John Newton}.
1563:\bibitem{edwards-affections} Jonathan Edwards. \textit{A Treatise
1568:\bibitem{wesley-perfection} John Wesley. \textit{A Plain Account of
1573:\bibitem{pascal-pensees} Blaise Pascal. \textit{Pens\'ees}. Trans.\
1576:\bibitem{kierkegaard-sickness} S\o ren Kierkegaard. \textit{The
1580:\bibitem{niebuhr-nature} Reinhold Niebuhr. \textit{The Nature and
1584:\bibitem{bonhoeffer-life} Dietrich Bonhoeffer. \textit{Life Together}.
1587:\bibitem{bonhoeffer-cost} Dietrich Bonhoeffer. \textit{The Cost of
1590:\bibitem{stott-cross} John Stott. \textit{The Cross of Christ}.
1594:\bibitem{murray-humility} Andrew Murray. \textit{Humility: The Beauty
1597:\bibitem{tozer-pursuit} A.\ W.\ Tozer. \textit{The Pursuit of God}.
1600:\bibitem{lewis-mere} C.\ S.\ Lewis. \textit{Mere Christianity}. London:
1603:\bibitem{lewis-pain} C.\ S.\ Lewis. \textit{The Problem of Pain}.
1606:\bibitem{lewis-grief} C.\ S.\ Lewis. \textit{A Grief Observed}. London:
1609:\bibitem{lewis-malcolm} C.\ S.\ Lewis. \textit{Letters to Malcolm:
1612:\bibitem{nouwen-prodigal} Henri J.\ M.\ Nouwen. \textit{The Return of
1615:\bibitem{nouwen-beloved} Henri J.\ M.\ Nouwen. \textit{Life of the
1618:\bibitem{nouwen-inner} Henri J.\ M.\ Nouwen. \textit{The Inner Voice
1621:\bibitem{manning-ragamuffin} Brennan Manning. \textit{The Ragamuffin
1624:\bibitem{manning-abba} Brennan Manning. \textit{Abba's Child}.
1627:\bibitem{keller-counterfeit} Timothy Keller. \textit{Counterfeit Gods}.
1630:\bibitem{keller-prodigal} Timothy Keller. \textit{The Prodigal God}.
1633:\bibitem{keller-walking} Timothy Keller. \textit{Walking with God
1636:\bibitem{keller-selfforget} Timothy Keller. \textit{The Freedom of
1640:\bibitem{welch-people} Edward T.\ Welch. \textit{When People Are Big
1643:\bibitem{powlison-eyes} David Powlison. \textit{Seeing with New Eyes}.
1646:\bibitem{deyoung-glittering} Rebecca Konyndyk DeYoung. \textit{Glittering
1650:\bibitem{bridges-sins} Jerry Bridges. \textit{Respectable Sins:
1653:\bibitem{voskamp-thousand} Ann Voskamp. \textit{One Thousand Gifts}.
1656:\bibitem{brueggemann-sabbath} Walter Brueggemann. \textit{Sabbath as
1660:\bibitem{osborn-ocd} Ian Osborn. \textit{Can Christianity Cure
1665:\bibitem{hewitt-flett-1991} Hewitt, Paul L., and Gordon L.\ Flett.
1669:\bibitem{flett-hewitt-book} Flett, Gordon L., and Paul L.\ Hewitt,
1673:\bibitem{frost-1990} Frost, Randy O., Patricia Marten, Cathleen Lahart,
1677:\bibitem{shafran-cooper-fairburn} Shafran, Roz, Zafra Cooper, and
1681:\bibitem{curran-hill} Curran, Thomas, and Andrew P.\ Hill.
1685:\bibitem{smith-meta} Smith, Martin M., Simon B.\ Sherry, Samantha
1689:\bibitem{egan-wade-shafran} Egan, Sarah J., Tracey D.\ Wade, and
1693:\bibitem{stoeber-otto} Stoeber, Joachim, and Kathleen Otto. ``Positive
1697:\bibitem{tracy-robins} Tracy, Jessica L., and Richard W.\ Robins.
1701:\bibitem{baumeister-self} Baumeister, Roy F., Jennifer D.\ Campbell,
1706:\bibitem{neff-2003} Neff, Kristin D. ``Self-Compassion: An Alternative
1710:\bibitem{neff-2011} Neff, Kristin D. \textit{Self-Compassion: The
1714:\bibitem{brickman-campbell} Brickman, P., and D.\ T.\ Campbell.
1719:\bibitem{wilson-gilbert} Wilson, T.\ D., and D.\ T.\ Gilbert.
1723:\bibitem{kahneman-tversky} Kahneman, D., and A.\ Tversky. ``Prospect
1727:\bibitem{ellis-1994} Ellis, A. \textit{Reason and Emotion in
1730:\bibitem{beck-1976} Beck, A.\ T. \textit{Cognitive Therapy and the
1734:\bibitem{burns-feeling} Burns, D.\ D. \textit{Feeling Good: The New
1738:\bibitem{long-expectations} Matthew Long. ``Expectations: The Quiet
1743:\bibitem{long-perfectionism} Matthew Long. ``Perfectionism: The Refusal
1748:\bibitem{long-pride} Matthew Long. ``Pride: The Closed Heart ---

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.log | sed -n '912,956p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   912	
   913	(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ts1lmr.fd
   914	File: ts1lmr.fd 2015/05/01 v1.6.1 Font defs for Latin Modern
   915	) [5{/usr/local/texlive/2026/texmf-dist/fonts/enc/dvips/lm/lm-ts1.enc}{/usr/loc
   916	al/texlive/2026/texmf-dist/fonts/enc/dvips/lm/lm-rm.enc}]
   917	LaTeX Font Info:    External font `lmex10' loaded for size
   918	(Font)              <14.4> on input line 377.
   919	
   920	
   921	Package hyperref Warning: Token not allowed in a PDF string (Unicode):
   922	(hyperref)                removing `math shift' on input line 377.
   923	
   924	
   925	Package hyperref Warning: Token not allowed in a PDF string (Unicode):
   926	(hyperref)                removing `\to' on input line 377.
   927	
   928	
   929	Package hyperref Warning: Token not allowed in a PDF string (Unicode):
   930	(hyperref)                removing `math shift' on input line 377.
   931	
   932	
   933	Package hyperref Warning: Token not allowed in a PDF string (Unicode):
   934	(hyperref)                removing `\to' on input line 377.
   935	
   936	
   937	Package hyperref Warning: Token not allowed in a PDF string (Unicode):
   938	(hyperref)                removing `math shift' on input line 377.
   939	
   940	
   941	Package hyperref Warning: Token not allowed in a PDF string (Unicode):
   942	(hyperref)                removing `\to' on input line 377.
   943	
   944	[6] [7]
   945	
   946	Package hyperref Warning: Token not allowed in a PDF string (Unicode):
   947	(hyperref)                removing `\\' on input line 553.
   948	
   949	[8] [9] [10]
   950	
   951	Package hyperref Warning: Token not allowed in a PDF string (Unicode):
   952	(hyperref)                removing `\\' on input line 797.
   953	
   954	[11] [12] [13] [14] [15] [16] [17] [18] [19] [20] [21] [22] [23]
   955	(./synthesis.aux)
   956	 ***********

exec
/usr/local/bin/zsh -lc 'rg -n "''^'"\\\\(section|subsection|subsubsection)\" papers/latex/synthesis.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 2 in 0ms:
rg: regex parse error:
    (?:^\(section|subsection|subsubsection))
                                           ^
error: unopened group

exec
/usr/local/bin/zsh -lc "rg -n '"'^'"\\\\section|"'^'"\\\\subsection' papers/latex/synthesis.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
125:\section{Introduction: Three Vices, One Disorder}
275:\section{Reading Parts I, II, and III Together}
377:\section{The Closed Loop: Pride \(\to\) Expectation \(\to\) Perfectionism \(\to\) Pride}
385:\subsection{Pride generates expectations}
433:\subsection{Expectations beget perfectionism}
479:\subsection{Perfectionism is religious pride}
508:\subsection{Closure of the loop}
552:\section{Three Misascriptions: God-the-Employer, God-the-Betrayer,\\
565:\subsection{Pride and the misascription of character: God-the-Employer}
597:\subsection{Demand-expectation and the misascription of providence:
634:\subsection{Perfectionism and the misascription of grace:
666:\subsection{The triple misascription as a single false god}
692:\section{Faith as the Receiving Organ: Phil 3:8--9, Heb 11:1}
796:\section{Gratitude as the Responding Organ: James 1:17, 1 Thess 5:18,\\
899:\section{Hope as the Rectified Expectation: Rom 5:3--5, Rom 8, 1 Pet 1:3--9}
984:\section{Rest as the Rectified Striving: Heb 4:9--11, Matt 11:28--30}
1072:\section{Self-Forgetfulness as the Rectified Self: Phil 2:5--11, 1 Cor 4:1--7}
1145:\section{The Means of Grace as the Daily Structure of Untying}
1164:\subsection{Word}
1180:\subsection{Sacrament}
1200:\subsection{Prayer (with thanksgiving)}
1213:\subsection{Fellowship and confession}
1226:\subsection{Sabbath, lament, gratitude practice}
1256:\section{Pastoral Cases}
1267:\subsection{The disappointed believer (Part I, demand-expectation
1291:\subsection{The exhausted high achiever (Part II, perfectionism
1315:\subsection{The accomplished elder (Part III, pride foreground)}
1338:\subsection{The young scrupulous believer (composite of all three)}
1384:\section{Conclusion: The Kenotic Shape of Joy}
1460:\section*{Bibliography}

exec
/usr/local/bin/zsh -lc "rg -n \"\\\\\\\\"'$|'"\\\\\\\\\\[|\\\\\\\\\" papers/latex/synthesis.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
1:\documentclass[11pt]{article}
4:\usepackage[T1]{fontenc}
5:\usepackage[utf8]{inputenc}
6:\usepackage{lmodern}
7:\usepackage{amsmath,amssymb,amsthm}
8:\usepackage[a4paper,margin=1in]{geometry}
9:\usepackage[nopatch=footnote]{microtype}
10:\usepackage{csquotes}
11:\usepackage{enumitem}
12:\usepackage{xcolor}
13:\usepackage{tikz}
14:\usepackage{setspace}
15:\usepackage{hyperref}
16:\usepackage{cleveref}
18:\hypersetup{
26:\newtheoremstyle{theology}%
29:  {\itshape}% body font
31:  {\bfseries}% head font
34:  {\thmname{#1}\thmnumber{ #2}\thmnote{ (#3)}}%
35:\theoremstyle{theology}
36:\newtheorem{proposition}{Proposition}[section]
37:\newtheorem{definition}[proposition]{Definition}
38:\newtheorem{citepassage}[proposition]{Citation}
39:\newtheorem{thesis}[proposition]{Thesis}
40:\theoremstyle{remark}
41:\newtheorem{remark}[proposition]{Remark}
44:\newenvironment{scripture}[1]
45:  {\begin{quote}\itshape\small\noindent #1\par\nopagebreak\smallskip\noindent}
46:  {\end{quote}}
49:\definecolor{grokgray}{RGB}{110,110,110}
50:\AddToHook{shipout/background}{%
51:  \ifnum\value{page}=1
52:    \begin{tikzpicture}[remember picture, overlay]
53:      \node[
56:        font=\large\sffamily\bfseries\color{grokgray},
58:      ] at ([xshift=38pt, yshift=0.52\paperheight]current page.south west)
59:      {GrokRxiv:2026.05.synthesis\quad[\,theology.systematic\,]\quad 03 May 2026};
60:    \end{tikzpicture}
61:  \fi
64:\title{\textbf{The Triple Knot: Faith and Gratitude as the Untying\\
65:of Pride, Expectation, and Perfectionism}\\[0.4em]
66:{\large A Synthesis of Three Companion Papers in\\
69:\author{Matthew Long\\
70:\textit{The YonedaAI Collaboration}\\
71:\textit{YonedaAI Research Collective}\\
72:Chicago, IL\\
73:\texttt{matthew@yonedaai.com}\, $\cdot$\, \url{https://yonedaai.com}}
75:\date{3 May 2026}
77:\begin{document}
78:\maketitle
79:\thispagestyle{empty}
81:\begin{abstract}
82:\noindent
85:\emph{expectations}, \emph{perfectionism}, and \emph{pride}. This synthesis
91:is itself the chief form of \emph{spiritual pride}, returning the loop to its
93:tradition---Augustine on \emph{aversio a Deo} and \emph{conversio ad se},
94:Aquinas on \emph{spes} and \emph{superbia}, Luther on \emph{simul iustus et
96:constructive thesis: \emph{faith} and \emph{gratitude} together constitute
104:by what Keller, following Edwards, calls \emph{self-forgetfulness}. We
113:\smallskip
114:\noindent\textbf{Keywords:} pride, expectation, perfectionism, faith,
117:\end{abstract}
119:\begingroup\small
120:\tableofcontents
121:\endgroup
122:\clearpage
125:\section{Introduction: Three Vices, One Disorder}
126:\label{sec:intro}
133:catalogue grows. Augustine names this deeper disorder \emph{superbia}.
134:Calvin calls it the lack of self-knowledge. Pascal calls it \emph{le moi
135:ha\"issable}. Kierkegaard locates it in despair; Niebuhr in spiritual pride;
136:Lewis in ``The Great Sin''; Keller in self-regard.\footnote{See
137:respectively Augustine, \emph{De Civitate Dei} XIV.13; Calvin,
138:\emph{Institutes} I.1.1--3; Pascal, \emph{Pens\'ees} \S455 (Krailsheimer);
139:Kierkegaard, \emph{The Sickness Unto Death}; Niebuhr, \emph{The Nature and
140:Destiny of Man}, vol.\ 1, ch.\ 7; C.\ S.\ Lewis, \emph{Mere Christianity},
141:III.8 (``The Great Sin''); Timothy Keller, \emph{The Freedom of
146:The three companion papers \cite{long-expectations,long-perfectionism,long-pride},
151:core diagnoses from the summaries given below and in \cref{sec:reading},
155:\emph{Should}'') develops the distinction between biblical hope (NT
156:\emph{elpis}) and demand-expectation, tracing the heart's shift from
160:``perfection''---above all the much-abused \textit{teleios} of Matt
171:\begin{thesis}[Unity of the disorder]
172:\label{thesis:unity}
175:\emph{Pride} is the disorder's root structure: the refusal of dependence
176:on God. \emph{Demand-expectation} is its outward face: the entitlement
177:script the proud heart writes for reality. \emph{Perfectionism} is its
179:\end{thesis}
181:\begin{thesis}[Closure of the loop]
182:\label{thesis:loop}
184:\emph{Pride generates expectations}; \emph{expectations beget
185:perfectionism}; \emph{perfectionism is itself religious pride}. Each
191:\end{thesis}
193:\begin{thesis}[Dual antidote]
194:\label{thesis:antidote}
195:The remedy adequate to the loop is itself dual. \emph{Faith}---the
198:\emph{Gratitude}---the treating of life as gift (Jas 1:17;
204:\end{thesis}
206:\begin{thesis}[Rectification]
207:\label{thesis:rectification}
209:are not merely suppressed but \emph{rectified} into their proper
214:\end{thesis}
217:\Cref{sec:reading} reads the three companion papers structurally,
218:displaying their shared diagnostic grammar. \Cref{sec:loop} argues the
219:closure of the loop. \Cref{sec:misascriptions} develops the relational
221:grace. \Cref{sec:faith} treats faith as the receiving organ;
222:\Cref{sec:gratitude} treats gratitude as the responding organ.
223:\Cref{sec:hope}, \Cref{sec:rest}, and \Cref{sec:selfforget} treat
225:\Cref{sec:meansofgrace} develops the means of grace as the daily
226:structure of untying. \Cref{sec:cases} offers four pastoral cases.
227:\Cref{sec:conclusion} concludes with the kenotic shape of joy.
231:\cite{long-expectations,long-perfectionism,long-pride} are independent,
243:A note on notation. We make limited use, in \cref{sec:loop} and a few
244:allied places, of single-letter abbreviations \(P\), \(E\), and \(Q\)
247:\cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p,prop:closed-loop}
258:all in \emph{teleios} as ``perfect''). Where the KJV obscures a relevant
261:that prefers a modern scholarly translation (e.g.\ ESV or NRSV) will
275:\section{Reading Parts I, II, and III Together}
276:\label{sec:reading}
280:expectations through a lexicon of hope (Hebrew \emph{q\=aw\=ah},
281:\emph{y\=ahal}; Greek \emph{elpis}, \emph{prosdoki\'a}); Part II traces
282:perfectionism through a lexicon of completion (Greek \emph{teleios},
283:\emph{katartiz\=o}, \emph{teleiot\=es}; Hebrew \emph{t\=am\^im});
284:Part III traces pride through a lexicon of altitude (Hebrew \emph{g\=a'\^on},
285:\emph{r\^um}, \emph{g\=a\d{b}ah}; Greek \emph{hyper\=ephania},
286:\emph{kenodoxia}, \emph{alazoneia}; Latin \emph{superbia}). Three
291:movement is what Augustine calls the \emph{aversio a Deo et conversio ad
292:se}: the will's turning away from God and turning to itself.\footnote{Augustine, \emph{De Civitate Dei} XIV.13: ``the wicked
295:The turning is one act with three faces. \emph{Toward the future}, it
297:and a script for what I will accept. \emph{Toward the self}, it appears
298:as perfectionism: a refusal to receive grace at \emph{this} level of
300:myself. \emph{Toward the structure of the soul as such}, it appears as
305:\begin{definition}[The disordered triple, summary]
306:\label{def:triple}
307:Let \(P\), \(E\), and \(Q\) name the three disordered movements treated
309:\begin{itemize}
310:\item \(P\) (\emph{pride}, Part III) --- the disordered love of one's
312:  \emph{superbia}, Greek \emph{hyper\=ephania}.
313:\item \(E\) (\emph{demand-expectation}, Part I) --- the issuing of a
316:\item \(Q\) (\emph{perfectionism}, Part II) --- the disposition to
319:\end{itemize}
320:\end{definition}
322:The choice of \(Q\) for perfectionism, rather than the more obvious \(F\)
323:for ``flawlessness'' or \(P_{2}\), is deliberate: it lets us reserve
324:\(P\) for pride without subscript. The notation is heuristic, not a
331:\begin{enumerate}[label=(\alph*),leftmargin=2em]
332:\item \emph{They are alike structural, not merely behavioral.} None of
334:  an angry word). All three are dispositional: a settled \emph{stance}
336:\item \emph{They are alike forms of unbelief.} Each rejects something
340:\item \emph{They are alike disguised in piety.} Each presents itself in
346:\item \emph{They are alike opaque to the host.} ``The pride of thine
352:\end{enumerate}
361:\begin{remark}[The grain of the tradition]
362:The Christian tradition's habit of speaking of \emph{the} sin (singular),
363:even where it enumerates seven or eight \emph{logismoi}, reflects the
366:\emph{aversio}. Our synthesis stands, in this respect, in the line of
368:good as if it were the supreme good), and Bernard of Clairvaux.\footnote{Aquinas, \emph{Summa Theologiae}
369:II--II q.\ 162 a.\ 7: pride is, in a sense, the root of every sin
371:Bernard, \emph{De gradibus humilitatis et superbiae}, charts twelve
374:\end{remark}
377:\section{The Closed Loop: Pride \(\to\) Expectation \(\to\) Perfectionism \(\to\) Pride}
378:\label{sec:loop}
381:We now argue \cref{thesis:loop} in detail. The argument has three
385:\subsection{Pride generates expectations}
387:\begin{proposition}[\(P \Rightarrow E\)]\label{prop:p-implies-e}
391:\end{proposition}
393:\begin{proof}[Argument]
397:self-arrogations has a future-directed entailment. \emph{If I am the
398:author}, my plot must be respected. \emph{If I am the proper
399:recipient}, my account must be paid. \emph{If I am the arbiter}, my
404:not say ``whatever you give, Lord, will be good,'' but ``\(X\) had
405:better come, and on \(t\),'' where \(X\) and \(t\) are specified in
411:thing. Hence \(P \Rightarrow E\). \end{proof}
417:\emph{Counterfeit Gods}: ``Every disappointment is a window onto an
418:idol.''\footnote{Timothy Keller, \emph{Counterfeit Gods}, ch.\ 1.} The
423:\begin{remark}[Pride and entitlement]
431:\end{remark}
433:\subsection{Expectations beget perfectionism}
435:\begin{proposition}[\(E \Rightarrow Q\)]\label{prop:e-implies-q}
438:\end{proposition}
440:\begin{proof}[Argument]
444:\emph{A Grief Observed} calls the ``cheated child'' posture toward God,
450:performance; the verdict on the work \emph{is} the verdict on the self.
452:perfectionism---the \emph{contingency of self-worth on flawlessness}---which
454:identify.\footnote{Hewitt and Flett, ``Perfectionism in the Self and
460:Hence \(E \Rightarrow Q\) where the object of \(E\) is the self.
461:\end{proof}
463:\begin{remark}[Why ``socially-prescribed'' perfectionism is so
466:belief that \emph{others} require flawlessness of you) correlates more
468:perfectionism\footnote{Hewitt and Flett, op.\ cit.; Smith, Sherry, Chen
472:\emph{others} (or to God, or to society) has been internalized as the
477:\end{remark}
479:\subsection{Perfectionism is religious pride}
481:\begin{proposition}[\(Q \Rightarrow P\)]\label{prop:q-implies-p}
483:receive the verdict of justification by faith \emph{in this moment, on
486:\end{proposition}
488:\begin{proof}[Argument]
492:perfectionist's silent confession---\emph{If I just try harder, God will
494:level of justification. It refuses, at \emph{this} location of the soul,
496:project of \emph{having mine own righteousness, which is of the law}
498:\emph{spiritual pride}, the most dangerous variety because invisible to
499:its host.\footnote{Niebuhr, \emph{The Nature and Destiny of Man}, vol.\ 1,
500:ch.\ 7. Lewis makes the same diagnosis in \emph{Mere Christianity}
506:receive. Hence \(Q \Rightarrow P\). \end{proof}
508:\subsection{Closure of the loop}
510:\begin{proposition}[The closed loop]\label{prop:closed-loop}
511:\(P \Rightarrow E \Rightarrow Q \Rightarrow P\). The three implications
515:\end{proposition}
517:\begin{proof}[Argument]
518:By \cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p}.
519:\end{proof}
532:That is the burden of \cref{sec:faith,sec:gratitude}: faith and
536:\begin{remark}[Why \emph{both} faith and gratitude are required]
539:\emph{phenomenology} of the loop. Faith breaks pride at its root by
549:\end{remark}
552:\section{Three Misascriptions: God-the-Employer, God-the-Betrayer,\\
554:\label{sec:misascriptions}
558:\emph{misascribe} him. Each one supplies a distorted picture of who God
565:\subsection{Pride and the misascription of character: God-the-Employer}
571:performance. The God of pride is therefore the \emph{employer-God}: a
579:sharp: the Pharisee \emph{prays with himself} (\emph{pros heauton}, v.
582:\emph{cannot} pray, because it has misidentified the One to whom prayer
592:because it dissolves the contract image at its root.\footnote{Augustine
593:returns to 1 Cor 4:7 in \emph{De Praedestinatione Sanctorum} 3.7;
594:\emph{Retractiones} II.1; and elsewhere; see also \emph{Confessions} X
597:\subsection{Demand-expectation and the misascription of providence:
604:demand-expectation is therefore the \emph{betrayer-God}: a figure who
607:years is the corrosion of trust which Lewis describes in \emph{A Grief
610:such dreadful things about Him.''\footnote{C.\ S.\ Lewis, \emph{A Grief
611:Observed}, ch.\ 1.} Lewis's point is that he never wrote a contract
629:are not extortable from him. He is the \emph{Father of lights} (i.e.,
634:\subsection{Perfectionism and the misascription of grace:
641:therefore the \emph{conditional-Father-God}: a Father whose love must be
648:\emph{adequately} grateful, \emph{adequately} repentant,
649:\emph{adequately} living up to the grace.'' The condition migrates
655:\emph{absence} of the very performance the perfectionist is trying to
658:began.\footnote{Brennan Manning's expression in \emph{The Ragamuffin
662:parable form: the father runs while the son is yet a great way off (v.\
666:\subsection{The triple misascription as a single false god}
671:god of the loop is the \emph{contract god}: a deity related to
674:the contract's subject (``\emph{I} contracted, \emph{I} am the active
675:party''); demand-expectation is the contract's predicate (``\emph{thus}
677:(``\emph{I myself} am one of the deliverables''). To dismantle any one
681:\begin{thesis}[The triple misascription]\label{thesis:misascription}
689:\end{thesis}
692:\section{Faith as the Receiving Organ: Phil 3:8--9, Heb 11:1}
693:\label{sec:faith}
701:(\emph{credere}) before a noun, and with an object (\emph{in deum})
702:before a content (\emph{deo}). To be faith, the act must be directed,
703:and its direction is what determines its character. Faith \emph{in
706:\emph{God}, and specifically in the God who has spoken and acted in
709:\begin{definition}[Faith, biblical]\label{def:faith}
710:\emph{Faith} (Greek \emph{pistis}) is the receiving organ of the
717:\end{definition}
722:\begin{proposition}[Faith breaks pride]\label{prop:faith-breaks-pride}
725:\end{proposition}
727:\begin{proof}[Argument]
728:Pride, by \cref{def:triple}, is the disordered love of one's own
730:by \cref{def:faith}, is the active relocation of confidence from the
732:cease to act, but it acts \emph{from} an already-given righteousness
733:rather than \emph{toward} a yet-to-be-secured righteousness. The
738:which worketh by love''). \end{proof}
742:\emph{Heidelberg Disputation} (theses 19--22) makes the point in his
745:\emph{theologia crucis} is the structural humiliation of pride
748:proud.\footnote{Luther, \emph{Heidelberg Disputation} (1518), theses
749:19--22; Calvin, \emph{Institutes} III.11--14, on justification as a
753:\begin{remark}[Faith and the loop]
755:of the loop? Because, as \cref{prop:closed-loop} establishes, the
762:\end{remark}
776:\emph{aversio} (which is pride's structural shape).
778:\begin{citepassage}[Phil 3:8--9, KJV]
785:\end{citepassage}
787:The Pauline cadence---\emph{ouk ech\=on em\=en dikaiosyn\=en}, ``not
796:\section{Gratitude as the Responding Organ: James 1:17, 1 Thess 5:18,\\
798:\label{sec:gratitude}
806:two together compose what we will call the \emph{eucharistic shape} of
809:\begin{definition}[Gratitude, biblical]\label{def:gratitude}
810:\emph{Gratitude} (Greek \emph{eucharistia}) is the responding organ of
815:\end{definition}
817:\begin{proposition}[Gratitude breaks demand-expectation]
818:\label{prop:gratitude-breaks-expectation}
821:\end{proposition}
823:\begin{proof}[Argument]
824:Demand-expectation, by \cref{def:triple}, is the closed-form script
825:the proud heart hands to reality. Gratitude, by \cref{def:gratitude},
827:The two stances are formally incompatible: a gift cannot be \emph{both}
828:extracted (under contract) \emph{and} received (under love); the
834:\end{proof}
836:\begin{citepassage}[Phil 4:6--7, KJV]
838:\emph{with thanksgiving} let your requests be made known unto God. And
841:\end{citepassage}
843:The phrase \emph{with thanksgiving} (\emph{meta eucharistias}) is
846:dress. Petition \emph{with thanksgiving} is the prayer the
848:generally. The peace it produces---\(\eta\, \epsilon\iota\rho\eta\nu\eta\,
849:\tau\hat{o}\hat{u}\, \theta\epsilon\hat{o}\hat{u}\)---is structurally
853:\begin{remark}[Gratitude as discipline, not affect]
862:contemporary recovery of the practice (\emph{One Thousand Gifts})
863:relocates it for the post-evangelical reader.\footnote{Ann Voskamp,
864:\emph{One Thousand Gifts}; cf.\ also Lewis, \emph{Letters to Malcolm},
866:\end{remark}
868:\begin{proposition}[Gratitude indirectly addresses pride]
869:\label{prop:gratitude-and-pride}
874:\end{proposition}
876:\begin{proof}[Argument]
880:(\emph{naming this good as a gift, today, before God}), reverses each
887:time, an indirect address to pride. \end{proof}
890:\emph{double} antidote, not as a sum of two unrelated remedies.
899:\section{Hope as the Rectified Expectation: Rom 5:3--5, Rom 8, 1 Pet 1:3--9}
900:\label{sec:hope}
912:\begin{definition}[Hope, biblical]\label{def:hope}
913:\emph{Hope} (Greek \emph{elpis}) is rectified expectation: a confident
914:forward orientation \emph{anchored in God's character and promises},
918:\end{definition}
920:\begin{citepassage}[Rom 5:3--5, KJV]
925:\end{citepassage}
927:Two features of the Roman \emph{ladder of hope} should be noted. First,
931:\emph{patience} that tribulation works is the slow loosening of the
932:script's grip; the \emph{experience} (\emph{dokim\=e}, ``proven
934:self can survive the script's failure; and \emph{hope} is the
944:\begin{proposition}[Hope as rectified expectation]
945:\label{prop:hope-rectified}
950:\end{proposition}
952:\begin{proof}[Argument]
956:God.\footnote{Augustine, \emph{Confessions} I.1: ``Thou hast made us
961:reception. The result is what Paul calls \emph{elpis}: an orientation
967:the midst of present trial. \end{proof}
969:\begin{remark}[Hope vs.\ optimism]
978:trend---``\emph{yet} I will rejoice in the LORD.'' The conjunction
979:\emph{yet} is the hinge between optimism (which would have been
981:\end{remark}
984:\section{Rest as the Rectified Striving: Heb 4:9--11, Matt 11:28--30}
985:\label{sec:rest}
988:\begin{definition}[Rest, biblical]\label{def:rest}
989:\emph{Rest} (Greek \emph{katapausis}, \emph{sabbatismos}) is rectified
996:\end{definition}
998:\begin{citepassage}[Heb 4:9--11, KJV]
999:There remaineth therefore a rest (\emph{sabbatismos}) to the people of
1003:\end{citepassage}
1005:\begin{citepassage}[Matt 11:28--30, KJV]
1010:\end{citepassage}
1012:\begin{proposition}[Rest as rectified striving]
1013:\label{prop:rest-rectified}
1016:proper movement toward sanctification (\emph{progress in holiness}) and
1019:\end{proposition}
1021:\begin{proof}[Argument]
1026:\emph{justification}. The perfectionist's seriousness collapses
1032:Hebrews 4 names the structural form of that cooperation: \emph{rest},
1035:Matthew 11 names its lived shape: the \emph{yoke} of Christ, which
1038:believer's yoke is light because Christ wears it with him. \end{proof}
1040:\begin{remark}[Sabbath as therapy]
1041:The weekly Sabbath, as Brueggemann's \emph{Sabbath as Resistance}
1042:recovers it,\footnote{Walter Brueggemann, \emph{Sabbath as
1053:\end{remark}
1055:\begin{remark}[Rest does not mean idleness]
1058:ruled out by Heb 4:11 itself: ``\emph{Let us labour} therefore to
1059:enter into that rest.'' The labor is the labor of \emph{entering}; the
1063:non-anxious laboring of the saved. Owen's \emph{Mortification of
1064:Sin} and Newton's letters describe such laboring at length;\footnote{John
1065:Owen, \emph{The Mortification of Sin in Believers}; John Newton,
1066:\emph{Letters of John Newton}, esp.\ on growth in grace.} the
1069:\end{remark}
1072:\section{Self-Forgetfulness as the Rectified Self: Phil 2:5--11, 1 Cor 4:1--7}
1073:\label{sec:selfforget}
1080:is what Keller, drawing on Edwards's \emph{Religious Affections} and
1081:on a careful reading of 1 Cor 4, names \emph{self-forgetfulness}.\footnote{Timothy
1082:Keller, \emph{The Freedom of Self-Forgetfulness: The Path to True
1085:\begin{definition}[Self-forgetfulness, biblical]
1086:\label{def:selfforget}
1087:\emph{Self-forgetfulness} (cf.\ 1 Cor 4:3, ``with me it is a very small
1093:\end{definition}
1095:\begin{citepassage}[Phil 2:3--11, KJV (selected)]
1103:\end{citepassage}
1105:\begin{proposition}[Self-forgetfulness as rectified self]
1106:\label{prop:self-forget-rectified}
1112:\end{proposition}
1114:\begin{proof}[Argument]
1115:Pride, by \cref{def:triple}, is the disordered love of one's own
1123:4 calls indifference to ``man's judgment'' (\emph{anthr\=opin\=e
1124:h\=emera}). Such indifference is not callousness; it is freedom from
1129:not constituted itself by being served. \end{proof}
1131:\begin{remark}[Self-forgetfulness vs.\ self-loathing]
1135:pride is the cessation of contestation: \emph{a self at rest in being
1137:this distinction; Bonhoeffer in \emph{Life Together} adds that the
1142:\end{remark}
1145:\section{The Means of Grace as the Daily Structure of Untying}
1146:\label{sec:meansofgrace}
1152:the \emph{means of grace}---the practices through which God ordinarily
1164:\subsection{Word}
1180:\subsection{Sacrament}
1190:fed.\footnote{Cranmer's prayer of humble access, retained in the BCP
1200:\subsection{Prayer (with thanksgiving)}
1202:We have already named, in \cref{sec:gratitude}, the structural
1203:significance of \emph{thanksgiving} in Phil 4:6. We extend the
1208:\emph{my} will); ``give us this day our daily bread'' (not the
1213:\subsection{Fellowship and confession}
1215:Bonhoeffer's \emph{Life Together} insists that the Christian who
1218:self.\footnote{Dietrich Bonhoeffer, \emph{Life Together}, ch.\ 5
1220:the loop is broken \emph{interpersonally}: where the proud are loved
1226:\subsection{Sabbath, lament, gratitude practice}
1228:We have already discussed sabbath (\cref{sec:rest}), lament implicit
1229:in the discussion of Job and Lamentations (\cref{sec:hope}), and
1230:gratitude (\cref{sec:gratitude}). We name them here together to
1239:\begin{remark}[The patience of the work]
1241:not work magically; they work \emph{by} grace, over time. The believer
1251:\emph{ouk ech\=on em\=en dikaiosyn\=en}, ``not having mine own
1253:\end{remark}
1256:\section{Pastoral Cases}
1257:\label{sec:cases}
1267:\subsection{The disappointed believer (Part I, demand-expectation
1277:from \emph{Father of lights} to \emph{betrayer-God}.
1281:faith. Lewis's \emph{A Grief Observed} is therapeutically relevant:
1291:\subsection{The exhausted high achiever (Part II, perfectionism
1303:to land at the level of her self-perception: \emph{simul iustus et
1306:properly read (with attention to the \emph{teleios}/\emph{oiktirm\=on}
1315:\subsection{The accomplished elder (Part III, pride foreground)}
1328:in the language of \emph{moral failure}, because he has not failed
1330:\emph{structural dependence}: not what he has done wrong, but
1331:\emph{how he is holding} what he has done right. The verse is
1338:\subsection{The young scrupulous believer (composite of all three)}
1368:\begin{remark}[The non-linearity of the actual work]
1381:\end{remark}
1384:\section{Conclusion: The Kenotic Shape of Joy}
1385:\label{sec:conclusion}
1389:perfectionism are not three vices but one disorder. We showed (\cref{sec:loop}) that
1391:the others. We named (\cref{sec:misascriptions}) the triple
1393:the loop sustains. We argued (\cref{sec:faith,sec:gratitude}) that
1397:(\cref{sec:hope,sec:rest,sec:selfforget}) that the disordered triple
1399:respectively. We sketched (\cref{sec:meansofgrace}) the means of
1400:grace as the daily structure of untying. We illustrated (\cref{sec:cases})
1405:\begin{thesis}[The kenotic shape of joy]\label{thesis:kenotic}
1414:\end{thesis}
1418:made itself the center, and the center cannot bear to be the center.\footnote{Augustine, \emph{Confessions} I.1; cf.\ \emph{De Civitate
1423:looking down, you cannot see something that is above you.''\footnote{C.\ S.\ Lewis, \emph{Mere Christianity}, III.8.} Bonhoeffer: the
1424:brother who insists on his ideal of community destroys community.\footnote{Dietrich Bonhoeffer, \emph{Life Together}, ch.\ 1.} Keller:
1426:stopped watching itself.\footnote{Timothy Keller, \emph{The Freedom of
1428:underlying structural claim is true: \emph{joy is structurally
1436:\emph{therefore} (\(\delta\iota\grave{o}\)) God highly exalted him.
1444:We close with a benediction. \emph{Amor sui usque ad contemptum Dei,
1453:\medskip
1454:\noindent\hfill\emph{Veni, sancte Spiritus.}\hfill
1456:\bigskip
1459:\phantomsection
1460:\section*{Bibliography}
1461:\addcontentsline{toc}{section}{Bibliography}
1471:\begin{thebibliography}{99}
1472:\small
1475:\bibitem{esv} \textit{The Holy Bible}, English Standard Version. Wheaton:
1478:\bibitem{kjv} \textit{The Holy Bible}, King James Version. Cambridge:
1481:\bibitem{na28} \textit{Novum Testamentum Graece}, 28th rev.\ ed., ed.
1482:  B.\ Aland, K.\ Aland, J.\ Karavidopoulos, C.\ M.\ Martini, and B.\
1483:  M.\ Metzger. Stuttgart: Deutsche Bibelgesellschaft, 2012.
1485:\bibitem{bhs} \textit{Biblia Hebraica Stuttgartensia}, ed.\ K.\ Elliger
1486:  and W.\ Rudolph. Stuttgart: Deutsche Bibelgesellschaft, 1997.
1489:\bibitem{augustine-conf} Augustine of Hippo. \textit{Confessions}. Trans.\
1492:\bibitem{augustine-civdei} Augustine of Hippo. \textit{The City of God
1493:  against the Pagans} (\textit{De Civitate Dei}). Trans.\ R.\ W.\
1496:\bibitem{augustine-trinity} Augustine of Hippo. \textit{De Trinitate}.
1497:  Trans.\ Edmund Hill. Hyde Park, NY: New City Press, 1991.
1499:\bibitem{aquinas-summa} Thomas Aquinas. \textit{Summa Theologiae},
1500:  II--II, qq.\ 17--22 (on \emph{spes}); qq.\ 161--162 (on humility and
1501:  pride). Latin and English ed., Blackfriars. London: Eyre \&
1504:\bibitem{bernard-steps} Bernard of Clairvaux. \textit{The Steps of
1505:  Humility and Pride} (\textit{De gradibus humilitatis et superbiae}).
1506:  Trans.\ M.\ Ambrose Conway. Kalamazoo: Cistercian Publications, 1973.
1508:\bibitem{cassian-inst} John Cassian. \textit{The Institutes}. Trans.\
1511:\bibitem{cassian-conf} John Cassian. \textit{The Conferences}. Trans.\
1514:\bibitem{evagrius-prak} Evagrius Ponticus. \textit{The Praktikos and
1515:  Chapters on Prayer}. Trans.\ John Eudes Bamberger. Kalamazoo:
1518:\bibitem{gregory-moralia} Gregory the Great. \textit{Moralia in Job}.
1521:\bibitem{gregorynyssa-beat} Gregory of Nyssa. \textit{Homilies on the
1522:  Beatitudes} (\textit{De Beatitudinibus}). Trans.\ Stuart G.\ Hall.
1525:\bibitem{maximus-amb} Maximus the Confessor. \textit{Ambigua}. Trans.\
1530:\bibitem{luther-heidelberg} Martin Luther. ``Heidelberg Disputation''
1531:  (1518). \textit{Luther's Works}, vol.\ 31, ed.\ Harold J.\ Grimm.
1534:\bibitem{luther-galatians} Martin Luther. \textit{Lectures on Galatians}
1535:  (1535). \textit{Luther's Works}, vols.\ 26--27. St.\ Louis: Concordia,
1538:\bibitem{calvin-institutes} John Calvin. \textit{Institutes of the
1539:  Christian Religion} (1559 ed.). Trans.\ Ford Lewis Battles.
1542:\bibitem{cranmer-bcp} Thomas Cranmer et al. \textit{The Book of Common
1547:\bibitem{sibbes-bruised} Richard Sibbes. \textit{The Bruised Reed}
1550:\bibitem{owen-mortification} John Owen. \textit{The Mortification of
1551:  Sin in Believers} (1656). \textit{Works of John Owen}, vol.\ 6, ed.\
1552:  William H.\ Goold. Edinburgh: Banner of Truth, 1965.
1554:\bibitem{baxter-rest} Richard Baxter. \textit{The Saints' Everlasting
1557:\bibitem{rutherford-letters} Samuel Rutherford. \textit{Letters of
1560:\bibitem{newton-letters} John Newton. \textit{Letters of John Newton}.
1563:\bibitem{edwards-affections} Jonathan Edwards. \textit{A Treatise
1564:  Concerning Religious Affections} (1746). \textit{Works of Jonathan
1565:  Edwards}, vol.\ 2, ed.\ John E.\ Smith. New Haven: Yale University
1568:\bibitem{wesley-perfection} John Wesley. \textit{A Plain Account of
1569:  Christian Perfection} (1766). \textit{Works of John Wesley}, vol.\
1573:\bibitem{pascal-pensees} Blaise Pascal. \textit{Pens\'ees}. Trans.\
1574:  A.\ J.\ Krailsheimer. London: Penguin, 1995.
1576:\bibitem{kierkegaard-sickness} S\o ren Kierkegaard. \textit{The
1577:  Sickness Unto Death}. Trans.\ Howard V.\ Hong and Edna H.\ Hong.
1580:\bibitem{niebuhr-nature} Reinhold Niebuhr. \textit{The Nature and
1584:\bibitem{bonhoeffer-life} Dietrich Bonhoeffer. \textit{Life Together}.
1585:  Trans.\ John W.\ Doberstein. New York: Harper \& Row, 1954.
1587:\bibitem{bonhoeffer-cost} Dietrich Bonhoeffer. \textit{The Cost of
1590:\bibitem{stott-cross} John Stott. \textit{The Cross of Christ}.
1594:\bibitem{murray-humility} Andrew Murray. \textit{Humility: The Beauty
1597:\bibitem{tozer-pursuit} A.\ W.\ Tozer. \textit{The Pursuit of God}.
1600:\bibitem{lewis-mere} C.\ S.\ Lewis. \textit{Mere Christianity}. London:
1603:\bibitem{lewis-pain} C.\ S.\ Lewis. \textit{The Problem of Pain}.
1606:\bibitem{lewis-grief} C.\ S.\ Lewis. \textit{A Grief Observed}. London:
1607:  Faber \& Faber, 1961.
1609:\bibitem{lewis-malcolm} C.\ S.\ Lewis. \textit{Letters to Malcolm:
1612:\bibitem{nouwen-prodigal} Henri J.\ M.\ Nouwen. \textit{The Return of
1615:\bibitem{nouwen-beloved} Henri J.\ M.\ Nouwen. \textit{Life of the
1618:\bibitem{nouwen-inner} Henri J.\ M.\ Nouwen. \textit{The Inner Voice
1621:\bibitem{manning-ragamuffin} Brennan Manning. \textit{The Ragamuffin
1624:\bibitem{manning-abba} Brennan Manning. \textit{Abba's Child}.
1627:\bibitem{keller-counterfeit} Timothy Keller. \textit{Counterfeit Gods}.
1630:\bibitem{keller-prodigal} Timothy Keller. \textit{The Prodigal God}.
1633:\bibitem{keller-walking} Timothy Keller. \textit{Walking with God
1636:\bibitem{keller-selfforget} Timothy Keller. \textit{The Freedom of
1640:\bibitem{welch-people} Edward T.\ Welch. \textit{When People Are Big
1641:  and God Is Small}. Phillipsburg, NJ: P\&R, 1997.
1643:\bibitem{powlison-eyes} David Powlison. \textit{Seeing with New Eyes}.
1644:  Phillipsburg, NJ: P\&R, 2003.
1646:\bibitem{deyoung-glittering} Rebecca Konyndyk DeYoung. \textit{Glittering
1650:\bibitem{bridges-sins} Jerry Bridges. \textit{Respectable Sins:
1653:\bibitem{voskamp-thousand} Ann Voskamp. \textit{One Thousand Gifts}.
1656:\bibitem{brueggemann-sabbath} Walter Brueggemann. \textit{Sabbath as
1660:\bibitem{osborn-ocd} Ian Osborn. \textit{Can Christianity Cure
1665:\bibitem{hewitt-flett-1991} Hewitt, Paul L., and Gordon L.\ Flett.
1666:  ``Perfectionism in the Self and Social Contexts.'' \textit{Journal
1669:\bibitem{flett-hewitt-book} Flett, Gordon L., and Paul L.\ Hewitt,
1670:  eds. \textit{Perfectionism: Theory, Research, and Treatment}.
1673:\bibitem{frost-1990} Frost, Randy O., Patricia Marten, Cathleen Lahart,
1675:  \textit{Cognitive Therapy and Research} 14 (1990): 449--468.
1677:\bibitem{shafran-cooper-fairburn} Shafran, Roz, Zafra Cooper, and
1678:  Christopher G.\ Fairburn. ``Clinical Perfectionism.''
1679:  \textit{Behaviour Research and Therapy} 40 (2002): 773--791.
1681:\bibitem{curran-hill} Curran, Thomas, and Andrew P.\ Hill.
1682:  ``Perfectionism is Increasing Over Time.'' \textit{Psychological
1683:  Bulletin} 145, no.\ 4 (2019): 410--429.
1685:\bibitem{smith-meta} Smith, Martin M., Simon B.\ Sherry, Samantha
1687:  \textit{Journal of Personality} 86 (2018): 522--542.
1689:\bibitem{egan-wade-shafran} Egan, Sarah J., Tracey D.\ Wade, and
1690:  Roz Shafran. \textit{Cognitive-Behavioral Treatment of
1693:\bibitem{stoeber-otto} Stoeber, Joachim, and Kathleen Otto. ``Positive
1694:  Conceptions of Perfectionism.'' \textit{Personality and Social
1695:  Psychology Review} 10, no.\ 4 (2006): 295--319.
1697:\bibitem{tracy-robins} Tracy, Jessica L., and Richard W.\ Robins.
1698:  ``The Psychological Structure of Pride.'' \textit{Journal of
1699:  Personality and Social Psychology} 92, no.\ 3 (2007): 506--525.
1701:\bibitem{baumeister-self} Baumeister, Roy F., Jennifer D.\ Campbell,
1702:  Joachim I.\ Krueger, and Kathleen D.\ Vohs. ``Does High Self-Esteem
1703:  Cause Better Performance...?''  \textit{Psychological Science in the
1704:  Public Interest} 4, no.\ 1 (2003): 1--44.
1706:\bibitem{neff-2003} Neff, Kristin D. ``Self-Compassion: An Alternative
1708:  \textit{Self and Identity} 2, no.\ 2 (2003): 85--101.
1710:\bibitem{neff-2011} Neff, Kristin D. \textit{Self-Compassion: The
1714:\bibitem{brickman-campbell} Brickman, P., and D.\ T.\ Campbell.
1715:  ``Hedonic Relativism and Planning the Good Society.'' In M.\ H.\
1716:  Appley (Ed.), \textit{Adaptation-Level Theory} (pp.\ 287--305). New
1719:\bibitem{wilson-gilbert} Wilson, T.\ D., and D.\ T.\ Gilbert.
1720:  ``Affective Forecasting.'' \textit{Advances in Experimental Social
1721:  Psychology}, vol.\ 35 (pp.\ 345--411). New York: Academic Press, 2003.
1723:\bibitem{kahneman-tversky} Kahneman, D., and A.\ Tversky. ``Prospect
1724:  Theory: An Analysis of Decision under Risk.'' \textit{Econometrica}
1725:  47, no.\ 2 (1979): 263--291.
1727:\bibitem{ellis-1994} Ellis, A. \textit{Reason and Emotion in
1728:  Psychotherapy} (rev.\ ed.). New York: Birch Lane, 1994.
1730:\bibitem{beck-1976} Beck, A.\ T. \textit{Cognitive Therapy and the
1734:\bibitem{burns-feeling} Burns, D.\ D. \textit{Feeling Good: The New
1738:\bibitem{long-expectations} Matthew Long. ``Expectations: The Quiet
1739:  Idolatry of \enquote{Should} --- A Christian Theological Inquiry into
1743:\bibitem{long-perfectionism} Matthew Long. ``Perfectionism: The Refusal
1748:\bibitem{long-pride} Matthew Long. ``Pride: The Closed Heart ---
1752:\end{thebibliography}
1754:\end{document}

codex
Found issues:

- [synthesis.tex:377](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:377): section title contains math `\(\to\)`. `hyperref` strips math shifts and `\to` from PDF bookmarks (`synthesis.log:921-942`), so the bookmark loses the arrows. Use `\texorpdfstring{...}{Pride -> Expectation -> ...}` or optional section title.
- [synthesis.tex:552](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:552): section title contains forced `\\`; `hyperref` strips it from bookmarks (`synthesis.log:946-947`). Use optional short title or avoid `\\` in headings.
- [synthesis.tex:796](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:796): same forced-`\\` bookmark warning (`synthesis.log:951-952`).
- [synthesis.tex:38](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:38), [44](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:44): `scripture` quote environment is defined but unused; Scripture passages instead use theorem-style `citepassage`, so they are italicized and numbered in the same counter stream as propositions/definitions. Style mismatch with the declared “Block-quote style for Scripture.”
- [synthesis.tex:136](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:136), [146](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:146): citation style is mixed: most works are cited manually in footnotes, while only the companion papers use `\cite{...}`. Result: most bibliography entries are not linked/backed by LaTeX citation machinery.

No concrete compile errors, missing packages, undefined references, or undefined citations appeared in the log.
2026-05-04T04:11:17.093248Z ERROR codex_core::session: failed to record rollout items: thread 019df12d-915b-7f02-821a-88900fe5c020 not found
tokens used
87,255
Found issues:

- [synthesis.tex:377](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:377): section title contains math `\(\to\)`. `hyperref` strips math shifts and `\to` from PDF bookmarks (`synthesis.log:921-942`), so the bookmark loses the arrows. Use `\texorpdfstring{...}{Pride -> Expectation -> ...}` or optional section title.
- [synthesis.tex:552](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:552): section title contains forced `\\`; `hyperref` strips it from bookmarks (`synthesis.log:946-947`). Use optional short title or avoid `\\` in headings.
- [synthesis.tex:796](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:796): same forced-`\\` bookmark warning (`synthesis.log:951-952`).
- [synthesis.tex:38](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:38), [44](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:44): `scripture` quote environment is defined but unused; Scripture passages instead use theorem-style `citepassage`, so they are italicized and numbered in the same counter stream as propositions/definitions. Style mismatch with the declared “Block-quote style for Scripture.”
- [synthesis.tex:136](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:136), [146](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:146): citation style is mixed: most works are cited manually in footnotes, while only the companion papers use `\cite{...}`. Result: most bibliography entries are not linked/backed by LaTeX citation machinery.

No concrete compile errors, missing packages, undefined references, or undefined citations appeared in the log.


## Pass 2 (post-fix)

Reading additional input from stdin...
OpenAI Codex v0.125.0 (research preview)
--------
workdir: /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
model: gpt-5.5
provider: openai
approval: never
sandbox: read-only
reasoning effort: high
reasoning summaries: none
session id: 019df12f-a13d-7310-ab90-c16d91d3eef5
--------
user
Re-review papers/latex/synthesis.tex for any remaining LaTeX formatting issues. The previous issues were: (1) math \to in section title (fixed via texorpdfstring), (2) and (3) forced \\ in section titles (fixed via optional short titles), (4) unused scripture env (removed), (5) mixed citation style (deferred — matches companion-paper style). Compile log is at papers/latex/synthesis.log. PDF compiles to 23 pages. List any NEW or REMAINING issues. Be terse.
codex
I’ll do a read-only pass over `synthesis.tex` and the compile log, focusing only on LaTeX formatting issues that are new or still present.
exec
/usr/local/bin/zsh -lc "sed -n '1,220p' /Users/mlong/.codex/plugins/cache/claude-plugins-official/superpowers/5.0.7/skills/using-superpowers/SKILL.md" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
---
name: using-superpowers
description: Use when starting any conversation - establishes how to find and use skills, requiring Skill tool invocation before ANY response including clarifying questions
---

<SUBAGENT-STOP>
If you were dispatched as a subagent to execute a specific task, skip this skill.
</SUBAGENT-STOP>

<EXTREMELY-IMPORTANT>
If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill.

IF A SKILL APPLIES TO YOUR TASK, YOU DO NOT HAVE A CHOICE. YOU MUST USE IT.

This is not negotiable. This is not optional. You cannot rationalize your way out of this.
</EXTREMELY-IMPORTANT>

## Instruction Priority

Superpowers skills override default system prompt behavior, but **user instructions always take precedence**:

1. **User's explicit instructions** (CLAUDE.md, GEMINI.md, AGENTS.md, direct requests) — highest priority
2. **Superpowers skills** — override default system behavior where they conflict
3. **Default system prompt** — lowest priority

If CLAUDE.md, GEMINI.md, or AGENTS.md says "don't use TDD" and a skill says "always use TDD," follow the user's instructions. The user is in control.

## How to Access Skills

**In Claude Code:** Use the `Skill` tool. When you invoke a skill, its content is loaded and presented to you—follow it directly. Never use the Read tool on skill files.

**In Copilot CLI:** Use the `skill` tool. Skills are auto-discovered from installed plugins. The `skill` tool works the same as Claude Code's `Skill` tool.

**In Gemini CLI:** Skills activate via the `activate_skill` tool. Gemini loads skill metadata at session start and activates the full content on demand.

**In other environments:** Check your platform's documentation for how skills are loaded.

## Platform Adaptation

Skills use Claude Code tool names. Non-CC platforms: see `references/copilot-tools.md` (Copilot CLI), `references/codex-tools.md` (Codex) for tool equivalents. Gemini CLI users get the tool mapping loaded automatically via GEMINI.md.

# Using Skills

## The Rule

**Invoke relevant or requested skills BEFORE any response or action.** Even a 1% chance a skill might apply means that you should invoke the skill to check. If an invoked skill turns out to be wrong for the situation, you don't need to use it.

```dot
digraph skill_flow {
    "User message received" [shape=doublecircle];
    "About to EnterPlanMode?" [shape=doublecircle];
    "Already brainstormed?" [shape=diamond];
    "Invoke brainstorming skill" [shape=box];
    "Might any skill apply?" [shape=diamond];
    "Invoke Skill tool" [shape=box];
    "Announce: 'Using [skill] to [purpose]'" [shape=box];
    "Has checklist?" [shape=diamond];
    "Create TodoWrite todo per item" [shape=box];
    "Follow skill exactly" [shape=box];
    "Respond (including clarifications)" [shape=doublecircle];

    "About to EnterPlanMode?" -> "Already brainstormed?";
    "Already brainstormed?" -> "Invoke brainstorming skill" [label="no"];
    "Already brainstormed?" -> "Might any skill apply?" [label="yes"];
    "Invoke brainstorming skill" -> "Might any skill apply?";

    "User message received" -> "Might any skill apply?";
    "Might any skill apply?" -> "Invoke Skill tool" [label="yes, even 1%"];
    "Might any skill apply?" -> "Respond (including clarifications)" [label="definitely not"];
    "Invoke Skill tool" -> "Announce: 'Using [skill] to [purpose]'";
    "Announce: 'Using [skill] to [purpose]'" -> "Has checklist?";
    "Has checklist?" -> "Create TodoWrite todo per item" [label="yes"];
    "Has checklist?" -> "Follow skill exactly" [label="no"];
    "Create TodoWrite todo per item" -> "Follow skill exactly";
}
```

## Red Flags

These thoughts mean STOP—you're rationalizing:

| Thought | Reality |
|---------|---------|
| "This is just a simple question" | Questions are tasks. Check for skills. |
| "I need more context first" | Skill check comes BEFORE clarifying questions. |
| "Let me explore the codebase first" | Skills tell you HOW to explore. Check first. |
| "I can check git/files quickly" | Files lack conversation context. Check for skills. |
| "Let me gather information first" | Skills tell you HOW to gather information. |
| "This doesn't need a formal skill" | If a skill exists, use it. |
| "I remember this skill" | Skills evolve. Read current version. |
| "This doesn't count as a task" | Action = task. Check for skills. |
| "The skill is overkill" | Simple things become complex. Use it. |
| "I'll just do this one thing first" | Check BEFORE doing anything. |
| "This feels productive" | Undisciplined action wastes time. Skills prevent this. |
| "I know what that means" | Knowing the concept ≠ using the skill. Invoke it. |

## Skill Priority

When multiple skills could apply, use this order:

1. **Process skills first** (brainstorming, debugging) - these determine HOW to approach the task
2. **Implementation skills second** (frontend-design, mcp-builder) - these guide execution

"Let's build X" → brainstorming first, then implementation skills.
"Fix this bug" → debugging first, then domain-specific skills.

## Skill Types

**Rigid** (TDD, debugging): Follow exactly. Don't adapt away discipline.

**Flexible** (patterns): Adapt principles to context.

The skill itself tells you which.

## User Instructions

Instructions say WHAT, not HOW. "Add X" or "Fix Y" doesn't mean skip workflows.

codex
Using the `superpowers:using-superpowers` skill for the required workflow check. Now I’m reading the TeX and log directly; no file changes.
exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.tex | sed -n '1,260p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
     1	\documentclass[11pt]{article}
     2	
     3	% --- Core packages ---
     4	\usepackage[T1]{fontenc}
     5	\usepackage[utf8]{inputenc}
     6	\usepackage{lmodern}
     7	\usepackage{amsmath,amssymb,amsthm}
     8	\usepackage[a4paper,margin=1in]{geometry}
     9	\usepackage[nopatch=footnote]{microtype}
    10	\usepackage{csquotes}
    11	\usepackage{enumitem}
    12	\usepackage{xcolor}
    13	\usepackage{tikz}
    14	\usepackage{setspace}
    15	\usepackage{hyperref}
    16	\usepackage{cleveref}
    17	
    18	\hypersetup{
    19	  colorlinks=true,
    20	  linkcolor=blue!40!black,
    21	  citecolor=blue!40!black,
    22	  urlcolor=blue!40!black
    23	}
    24	
    25	% --- Theorem-style environments adapted for theology ---
    26	\newtheoremstyle{theology}%
    27	  {1.0em}% above
    28	  {1.0em}% below
    29	  {\itshape}% body font
    30	  {}% indent
    31	  {\bfseries}% head font
    32	  {.}% punctuation after head
    33	  { }% space after head
    34	  {\thmname{#1}\thmnumber{ #2}\thmnote{ (#3)}}%
    35	\theoremstyle{theology}
    36	\newtheorem{proposition}{Proposition}[section]
    37	\newtheorem{definition}[proposition]{Definition}
    38	\newtheorem{citepassage}[proposition]{Citation}
    39	\newtheorem{thesis}[proposition]{Thesis}
    40	\theoremstyle{remark}
    41	\newtheorem{remark}[proposition]{Remark}
    42	
    43	% --- GrokRxiv sidebar (page 1 only, rotated, like expectations.tex) ---
    44	\definecolor{grokgray}{RGB}{110,110,110}
    45	\AddToHook{shipout/background}{%
    46	  \ifnum\value{page}=1
    47	    \begin{tikzpicture}[remember picture, overlay]
    48	      \node[
    49	        rotate=90,
    50	        anchor=south,
    51	        font=\large\sffamily\bfseries\color{grokgray},
    52	        inner sep=0pt
    53	      ] at ([xshift=38pt, yshift=0.52\paperheight]current page.south west)
    54	      {GrokRxiv:2026.05.synthesis\quad[\,theology.systematic\,]\quad 03 May 2026};
    55	    \end{tikzpicture}
    56	  \fi
    57	}
    58	
    59	\title{\textbf{The Triple Knot: Faith and Gratitude as the Untying\\
    60	of Pride, Expectation, and Perfectionism}\\[0.4em]
    61	{\large A Synthesis of Three Companion Papers in\\
    62	Christian Moral and Pastoral Theology}}
    63	
    64	\author{Matthew Long\\
    65	\textit{The YonedaAI Collaboration}\\
    66	\textit{YonedaAI Research Collective}\\
    67	Chicago, IL\\
    68	\texttt{matthew@yonedaai.com}\, $\cdot$\, \url{https://yonedaai.com}}
    69	
    70	\date{3 May 2026}
    71	
    72	\begin{document}
    73	\maketitle
    74	\thispagestyle{empty}
    75	
    76	\begin{abstract}
    77	\noindent
    78	Three companion papers, here gathered as Parts~I, II, and III of a single
    79	argument, have separately developed the Christian theological diagnosis of
    80	\emph{expectations}, \emph{perfectionism}, and \emph{pride}. This synthesis
    81	contends that the three are not three vices but one disorder seen from
    82	three angles, and that they form a closed loop: pride, the structural refusal
    83	of dependence on God, generates an entitlement-script which expresses
    84	itself as demand-expectation; demand-expectation, applied to the self,
    85	hardens into perfectionism; and perfectionism, in its most religious dress,
    86	is itself the chief form of \emph{spiritual pride}, returning the loop to its
    87	origin. We articulate this loop in the technical vocabulary of the historic
    88	tradition---Augustine on \emph{aversio a Deo} and \emph{conversio ad se},
    89	Aquinas on \emph{spes} and \emph{superbia}, Luther on \emph{simul iustus et
    90	peccator}, Calvin on the binding of hope to faith---and we develop a
    91	constructive thesis: \emph{faith} and \emph{gratitude} together constitute
    92	the dual antidote that unties the knot. Faith breaks pride at its root by
    93	relocating self-confidence onto the character of God and the imputed
    94	righteousness of Christ (Phil 3:8--9; Heb 11:1); gratitude breaks the
    95	demand-form of expectation at its root by treating life as gift rather
    96	than payout (James 1:17; Phil 4:6; 1 Thess 5:18). Where faith and
    97	gratitude operate, expectations soften into hope (Rom 5:3--5),
    98	perfectionism dissolves into the rest of Hebrews 4, and pride is replaced
    99	by what Keller, following Edwards, calls \emph{self-forgetfulness}. We
   100	develop the relational damage---how each disorder misascribes God's
   101	character, providence, and grace---and close with a constructive pastoral
   102	theology: practices, postures, and the gospel's structural answer in the
   103	kenosis of Christ (Phil 2:5--11). The synthesis aims neither to repeat the
   104	companion papers nor to summarize them, but to display the structural
   105	unity which the separate diagnoses presuppose and which makes a single
   106	gospel adequate to all three.
   107	
   108	\smallskip
   109	\noindent\textbf{Keywords:} pride, expectation, perfectionism, faith,
   110	gratitude, hope, rest, self-forgetfulness, kenosis, Augustine, Aquinas,
   111	Luther, Calvin, Lewis, Keller, Niebuhr, pastoral theology.
   112	\end{abstract}
   113	
   114	\begingroup\small
   115	\tableofcontents
   116	\endgroup
   117	\clearpage
   118	
   119	% =====================================================================
   120	\section{Introduction: Three Vices, One Disorder}
   121	\label{sec:intro}
   122	% =====================================================================
   123	
   124	The Christian moral tradition is unusually candid about its enemies. It does
   125	not pretend that the Christian life is endangered chiefly by a roster of
   126	discrete misbehaviors; it teaches, rather, that beneath the visible
   127	catalogue of sins lies a deeper disorder of the heart from which the
   128	catalogue grows. Augustine names this deeper disorder \emph{superbia}.
   129	Calvin calls it the lack of self-knowledge. Pascal calls it \emph{le moi
   130	ha\"issable}. Kierkegaard locates it in despair; Niebuhr in spiritual pride;
   131	Lewis in ``The Great Sin''; Keller in self-regard.\footnote{See
   132	respectively Augustine, \emph{De Civitate Dei} XIV.13; Calvin,
   133	\emph{Institutes} I.1.1--3; Pascal, \emph{Pens\'ees} \S455 (Krailsheimer);
   134	Kierkegaard, \emph{The Sickness Unto Death}; Niebuhr, \emph{The Nature and
   135	Destiny of Man}, vol.\ 1, ch.\ 7; C.\ S.\ Lewis, \emph{Mere Christianity},
   136	III.8 (``The Great Sin''); Timothy Keller, \emph{The Freedom of
   137	Self-Forgetfulness}.} The wager of this paper is that three apparently
   138	distinct disorders---unmet expectations, perfectionism, and pride---are
   139	in fact this one disorder seen at three different focal lengths.
   140	
   141	The three companion papers \cite{long-expectations,long-perfectionism,long-pride},
   142	to which this synthesis refers throughout as Parts~I, II, and III, argue
   143	each in its own register. They are independent papers
   144	issued in the same series and are referenced here as the prior installments
   145	of a four-part project; readers who have not seen them can recover their
   146	core diagnoses from the summaries given below and in \cref{sec:reading},
   147	but the substantive lexical, exegetical, and historical argumentation in
   148	support of those diagnoses lives in the companion papers and is not
   149	reproduced here. Part~I (``Expectations: The Quiet Idolatry of
   150	\emph{Should}'') develops the distinction between biblical hope (NT
   151	\emph{elpis}) and demand-expectation, tracing the heart's shift from
   152	receiving a future to issuing a script. Part~II (``Perfectionism: The
   153	Refusal to Be Saved'') argues that perfectionism, properly defined, is a
   154	structural refusal of grace, and that the New Testament vocabulary of
   155	``perfection''---above all the much-abused \textit{teleios} of Matt
   156	5:48---has been mistranslated and mispreached into a demand for
   157	flawlessness which the Greek itself does not bear. Part~III (``Pride:
   158	The Closed Heart'') develops, through Augustine, Aquinas, Bernard, Luther,
   159	and Lewis, the doctrine of pride as the structural refusal of
   160	dependence on God. Each paper is, on its own terms, a sufficient
   161	diagnosis. None, on its own terms, displays the deeper unity.
   162	
   163	This synthesis displays the unity. We argue four things, which we will
   164	state here in compressed form and unfold in the sections that follow.
   165	
   166	\begin{thesis}[Unity of the disorder]
   167	\label{thesis:unity}
   168	The three vices---pride, demand-expectation, and perfectionism---are not
   169	three independent disorders but one disorder seen from three angles.
   170	\emph{Pride} is the disorder's root structure: the refusal of dependence
   171	on God. \emph{Demand-expectation} is its outward face: the entitlement
   172	script the proud heart writes for reality. \emph{Perfectionism} is its
   173	inward face: the entitlement script the proud heart writes for itself.
   174	\end{thesis}
   175	
   176	\begin{thesis}[Closure of the loop]
   177	\label{thesis:loop}
   178	The three are not merely related; they form a closed loop.
   179	\emph{Pride generates expectations}; \emph{expectations beget
   180	perfectionism}; \emph{perfectionism is itself religious pride}. Each
   181	member of the triple supports and reproduces the others, and so each
   182	local victory tends to be illusory: a perfectionist's redoubled effort
   183	heightens his pride; a proud man's chastened expectations resurface as
   184	self-pity; a humbled person's relinquished self-pity calcifies into a new
   185	script of how God and others should now reward his humility.
   186	\end{thesis}
   187	
   188	\begin{thesis}[Dual antidote]
   189	\label{thesis:antidote}
   190	The remedy adequate to the loop is itself dual. \emph{Faith}---the
   191	relocation of self-confidence onto God's character and Christ's imputed
   192	righteousness (Phil 3:8--9; Heb 11:1)---breaks pride at its root.
   193	\emph{Gratitude}---the treating of life as gift (Jas 1:17;
   194	1 Thess 5:18)---breaks the demand-form of expectation at its root.
   195	Together they constitute the receiving and responding organs of the
   196	gospel-shaped soul. Neither is sufficient alone: faith without gratitude
   197	becomes proud assurance; gratitude without faith becomes sentimental
   198	piety.
   199	\end{thesis}
   200	
   201	\begin{thesis}[Rectification]
   202	\label{thesis:rectification}
   203	When faith and gratitude are operating, the three disordered movements
   204	are not merely suppressed but \emph{rectified} into their proper
   205	counterparts. Demand-expectation is rectified into hope (Rom 5:3--5);
   206	perfectionism is rectified into rest (Heb 4:9--11); pride is rectified
   207	into self-forgetfulness (Phil 2:3; 1 Cor 4:1--7). The Christian life
   208	is, in part, the long apprenticeship to that triple rectification.
   209	\end{thesis}
   210	
   211	We unfold these four theses across the sections that follow.
   212	\Cref{sec:reading} reads the three companion papers structurally,
   213	displaying their shared diagnostic grammar. \Cref{sec:loop} argues the
   214	closure of the loop. \Cref{sec:misascriptions} develops the relational
   215	damage as a triple misascription of God's character, providence, and
   216	grace. \Cref{sec:faith} treats faith as the receiving organ;
   217	\Cref{sec:gratitude} treats gratitude as the responding organ.
   218	\Cref{sec:hope}, \Cref{sec:rest}, and \Cref{sec:selfforget} treat
   219	the three rectified counterparts---hope, rest, and self-forgetfulness.
   220	\Cref{sec:meansofgrace} develops the means of grace as the daily
   221	structure of untying. \Cref{sec:cases} offers four pastoral cases.
   222	\Cref{sec:conclusion} concludes with the kenotic shape of joy.
   223	
   224	A brief methodological remark is in order. This is a work of constructive
   225	synthesis, not of independent investigation. The companion papers
   226	\cite{long-expectations,long-perfectionism,long-pride} are independent,
   227	self-contained articles in the same series; this paper is a capstone
   228	that builds upon them rather than a chapter within a single composite
   229	volume. We assume the conclusions of the three companion papers, and we
   230	cite them by Part rather than by section number where the cross-reference
   231	is structural rather than verbal. We engage primary sources where the
   232	synthesis requires fresh argument and defer to the companion papers where
   233	it does not. The intended reader has either read the three companion
   234	papers or has access to them; the more casual reader can still follow
   235	the argument, since each section restates its core claim before
   236	extending it.
   237	
   238	A note on notation. We make limited use, in \cref{sec:loop} and a few
   239	allied places, of single-letter abbreviations \(P\), \(E\), and \(Q\)
   240	for the three disordered movements named in this paper. The notation is
   241	heuristic, intended only to make the structural claims in
   242	\cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p,prop:closed-loop}
   243	unusually portable: the reader can carry the diagnostic from a
   244	propositional summary back into the prose without re-deriving it. It is
   245	not a covert claim that pastoral theology can be reduced to a calculus,
   246	and the prose around the propositions is self-sufficient for the reader
   247	who prefers the older idiom of theological writing.
   248	
   249	A note on translation. Scripture is cited from the King James Version
   250	throughout, in keeping with the established style of the three companion
   251	papers and for the public-domain availability and the Greek- and
   252	Hebrew-transparency of its rendering at several pivotal points (above
   253	all in \emph{teleios} as ``perfect''). Where the KJV obscures a relevant
   254	nuance, modern translations and the underlying Greek or Hebrew are noted
   255	in line. A reader translating the argument into a confessional setting
   256	that prefers a modern scholarly translation (e.g.\ ESV or NRSV) will
   257	find that the substance survives the change of cadence without
   258	distortion at any of the load-bearing points; the argument is
   259	exegetical, not translational.
   260	

exec
/usr/local/bin/zsh -lc 'tail -n 160 papers/latex/synthesis.log' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
\scratchbox=\box68
\nofMPsegments=\count344
\nofMParguments=\count345
\everyMPshowfont=\toks48
\MPscratchCnt=\count346
\MPscratchDim=\dimen281
\MPnumerator=\count347
\makeMPintoPDFobject=\count348
\everyMPtoPDFconversion=\toks49
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
Package: epstopdf-base 2020-01-24 v2.11 Base part for package epstopdf
Package epstopdf-base Info: Redefining graphics rule for `.eps' on input line 4
85.

(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg
File: epstopdf-sys.cfg 2010/07/13 v1.3 Configuration of (r)epstopdf for TeX Liv
e
))
Package hyperref Info: Link coloring ON on input line 72.

(./synthesis.out) (./synthesis.out)
\@outlinefile=\write4
\openout4 = `synthesis.out'.

LaTeX Font Info:    Trying to load font information for OT1+lmr on input line 7
4.

(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd
File: ot1lmr.fd 2015/05/01 v1.6.1 Font defs for Latin Modern
)
LaTeX Font Info:    Trying to load font information for OML+lmm on input line 7
4.

(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd
File: omllmm.fd 2015/05/01 v1.6.1 Font defs for Latin Modern
)
LaTeX Font Info:    Trying to load font information for OMS+lmsy on input line 
74.

(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd
File: omslmsy.fd 2015/05/01 v1.6.1 Font defs for Latin Modern
)
LaTeX Font Info:    Trying to load font information for OMX+lmex on input line 
74.

(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd
File: omxlmex.fd 2015/05/01 v1.6.1 Font defs for Latin Modern
)
LaTeX Font Info:    External font `lmex10' loaded for size
(Font)              <12> on input line 74.
LaTeX Font Info:    External font `lmex10' loaded for size
(Font)              <8> on input line 74.
LaTeX Font Info:    External font `lmex10' loaded for size
(Font)              <6> on input line 74.
LaTeX Font Info:    Trying to load font information for U+msa on input line 74.


(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd
File: umsa.fd 2013/01/14 v3.01 AMS symbols A
)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg
File: mt-msa.cfg 2006/02/04 v1.1 microtype config. file: AMS symbols (a) (RS)
)
LaTeX Font Info:    Trying to load font information for U+msb on input line 74.


(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd
File: umsb.fd 2013/01/14 v3.01 AMS symbols B
)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg
File: mt-msb.cfg 2005/06/01 v1.0 microtype config. file: AMS symbols (b) (RS)
)
LaTeX Font Info:    Trying to load font information for T1+lmtt on input line 7
4.

(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd
File: t1lmtt.fd 2015/05/01 v1.6.1 Font defs for Latin Modern
)
Package microtype Info: Loading generic protrusion settings for font family
(microtype)             `lmtt' (encoding: T1).
(microtype)             For optimal results, create family-specific settings.
(microtype)             See the microtype manual for details.
 (./synthesis.toc
LaTeX Font Info:    External font `lmex10' loaded for size
(Font)              <10> on input line 4.
LaTeX Font Info:    External font `lmex10' loaded for size
(Font)              <7> on input line 4.
LaTeX Font Info:    External font `lmex10' loaded for size
(Font)              <5> on input line 4.
LaTeX Font Info:    Trying to load font information for T1+lmss on input line 8
.

(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmss.fd
File: t1lmss.fd 2015/05/01 v1.6.1 Font defs for Latin Modern
)
Package microtype Info: Loading generic protrusion settings for font family
(microtype)             `lmss' (encoding: T1).
(microtype)             For optimal results, create family-specific settings.
(microtype)             See the microtype manual for details.
 [1{/usr/local/texlive/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}{/usr/
local/texlive/2026/texmf-dist/fonts/enc/dvips/lm/lm-ec.enc}

{/usr/local/texlive/2026/texmf-dist/fonts/enc/dvips/lm/lm-mathsy.enc}])
\tf@toc=\write5
\openout5 = `synthesis.toc'.

 [2]
LaTeX Font Info:    External font `lmex10' loaded for size
(Font)              <10.95> on input line 131.
LaTeX Font Info:    External font `lmex10' loaded for size
(Font)              <9> on input line 137.
 [3

] [4{/usr/local/texlive/2026/texmf-dist/fonts/enc/dvips/lm/lm-mathit.enc}]
LaTeX Font Info:    Trying to load font information for TS1+lmr on input line 3
05.

(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ts1lmr.fd
File: ts1lmr.fd 2015/05/01 v1.6.1 Font defs for Latin Modern
) [5{/usr/local/texlive/2026/texmf-dist/fonts/enc/dvips/lm/lm-ts1.enc}{/usr/loc
al/texlive/2026/texmf-dist/fonts/enc/dvips/lm/lm-rm.enc}]
LaTeX Font Info:    External font `lmex10' loaded for size
(Font)              <14.4> on input line 373.
 [6] [7] [8] [9] [10] [11] [12] [13]
[14] [15] [16] [17] [18] [19] [20] [21] [22] [23] (./synthesis.aux)
 ***********
LaTeX2e <2025-11-01>
L3 programming layer <2026-01-19>
 ***********
Package rerunfilecheck Info: File `synthesis.out' has not changed.
(rerunfilecheck)             Checksum: 74824AFD565804870F34F9A9D7CF3E8D;8751.
 ) 
Here is how much of TeX's memory you used:
 26559 strings out of 467525
 490714 string characters out of 5418982
 940249 words of memory out of 5000000
 54459 multiletter control sequences out of 15000+600000
 746648 words of font info for 302 fonts, out of 8000000 for 9000
 1141 hyphenation exceptions out of 8191
 102i,11n,107p,1006b,718s stack positions out of 10000i,1000n,20000p,200000b,200000s
</usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmbx10.pfb></usr/lo
cal/texlive/2026/texmf-dist/fonts/type1/public/lm/lmbx12.pfb></usr/local/texliv
e/2026/texmf-dist/fonts/type1/public/lm/lmmi10.pfb></usr/local/texlive/2026/tex
mf-dist/fonts/type1/public/lm/lmr10.pfb></usr/local/texlive/2026/texmf-dist/fon
ts/type1/public/lm/lmr12.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/pu
blic/lm/lmr6.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr8
.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr9.pfb></usr/l
ocal/texlive/2026/texmf-dist/fonts/type1/public/lm/lmri10.pfb></usr/local/texli
ve/2026/texmf-dist/fonts/type1/public/lm/lmri12.pfb></usr/local/texlive/2026/te
xmf-dist/fonts/type1/public/lm/lmri9.pfb></usr/local/texlive/2026/texmf-dist/fo
nts/type1/public/lm/lmssbx10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type
1/public/lm/lmsy10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/l
m/lmtt12.pfb>
Output written on synthesis.pdf (23 pages, 440481 bytes).
PDF statistics:
 602 PDF objects out of 1000 (max. 8388607)
 540 compressed objects within 6 object streams
 198 named destinations out of 1000 (max. 500000)
 60157 words of extra memory for PDF output out of 61914 (max. 10000000)


exec
/usr/local/bin/zsh -lc 'rg -n "(''^|[''^%])'"\\\\\\\\|\\\\section|\\\\subsection|\\\\subsubsection|texorpdfstring|begin\\{|end\\{|cite|autocite|parencite|footcite|textcite|\\\\to|\\\\times|Overfull|Underfull|LaTeX Warning|Package .* Warning|Citation|Reference|Undefined|Unused|Warning\" papers/latex/synthesis.tex papers/latex/synthesis.log" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
papers/latex/synthesis.log:3: restricted \write18 enabled.
papers/latex/synthesis.log:14:\c@part=\count275
papers/latex/synthesis.log:15:\c@section=\count276
papers/latex/synthesis.log:16:\c@subsection=\count277
papers/latex/synthesis.log:17:\c@subsubsection=\count278
papers/latex/synthesis.log:18:\c@paragraph=\count279
papers/latex/synthesis.log:19:\c@subparagraph=\count280
papers/latex/synthesis.log:20:\c@figure=\count281
papers/latex/synthesis.log:21:\c@table=\count282
papers/latex/synthesis.log:22:\abovecaptionskip=\skip49
papers/latex/synthesis.log:23:\belowcaptionskip=\skip50
papers/latex/synthesis.log:24:\bibindent=\dimen148
papers/latex/synthesis.log:31:\inpenc@prehook=\toks17
papers/latex/synthesis.log:32:\inpenc@posthook=\toks18
papers/latex/synthesis.log:52:LaTeX Font Info:    Overwriting math alphabet `\mathbf' in version `normal'
papers/latex/synthesis.log:54:LaTeX Font Info:    Overwriting math alphabet `\mathsf' in version `normal'
papers/latex/synthesis.log:56:LaTeX Font Info:    Overwriting math alphabet `\mathit' in version `normal'
papers/latex/synthesis.log:58:LaTeX Font Info:    Overwriting math alphabet `\mathtt' in version `normal'
papers/latex/synthesis.log:60:LaTeX Font Info:    Overwriting math alphabet `\mathbf' in version `bold'
papers/latex/synthesis.log:62:LaTeX Font Info:    Overwriting math alphabet `\mathsf' in version `bold'
papers/latex/synthesis.log:64:LaTeX Font Info:    Overwriting math alphabet `\mathit' in version `bold'
papers/latex/synthesis.log:66:LaTeX Font Info:    Overwriting math alphabet `\mathtt' in version `bold'
papers/latex/synthesis.log:71:\@mathmargin=\skip51
papers/latex/synthesis.log:79:\@emptytoks=\toks19
papers/latex/synthesis.log:80:\ex@=\dimen149
papers/latex/synthesis.log:84:\pmbraise@=\dimen150
papers/latex/synthesis.log:89:\inf@bad=\count283
papers/latex/synthesis.log:90:LaTeX Info: Redefining \frac on input line 233.
papers/latex/synthesis.log:91:\uproot@=\count284
papers/latex/synthesis.log:92:\leftroot@=\count285
papers/latex/synthesis.log:93:LaTeX Info: Redefining \overline on input line 398.
papers/latex/synthesis.log:94:LaTeX Info: Redefining \colon on input line 409.
papers/latex/synthesis.log:95:\classnum@=\count286
papers/latex/synthesis.log:96:\DOTSCASE@=\count287
papers/latex/synthesis.log:97:LaTeX Info: Redefining \ldots on input line 495.
papers/latex/synthesis.log:98:LaTeX Info: Redefining \dots on input line 498.
papers/latex/synthesis.log:99:LaTeX Info: Redefining \cdots on input line 619.
papers/latex/synthesis.log:100:\Mathstrutbox@=\box53
papers/latex/synthesis.log:101:\strutbox@=\box54
papers/latex/synthesis.log:102:LaTeX Info: Redefining \big on input line 721.
papers/latex/synthesis.log:103:LaTeX Info: Redefining \Big on input line 722.
papers/latex/synthesis.log:104:LaTeX Info: Redefining \bigg on input line 723.
papers/latex/synthesis.log:105:LaTeX Info: Redefining \Bigg on input line 724.
papers/latex/synthesis.log:106:\big@size=\dimen151
papers/latex/synthesis.log:109:\macc@depth=\count288
papers/latex/synthesis.log:110:LaTeX Info: Redefining \bmod on input line 904.
papers/latex/synthesis.log:111:LaTeX Info: Redefining \pmod on input line 909.
papers/latex/synthesis.log:112:LaTeX Info: Redefining \smash on input line 939.
papers/latex/synthesis.log:113:LaTeX Info: Redefining \relbar on input line 969.
papers/latex/synthesis.log:114:LaTeX Info: Redefining \Relbar on input line 970.
papers/latex/synthesis.log:115:\c@MaxMatrixCols=\count289
papers/latex/synthesis.log:116:\dotsspace@=\muskip17
papers/latex/synthesis.log:117:\c@parentequation=\count290
papers/latex/synthesis.log:118:\dspbrk@lvl=\count291
papers/latex/synthesis.log:119:\tag@help=\toks20
papers/latex/synthesis.log:120:\row@=\count292
papers/latex/synthesis.log:121:\column@=\count293
papers/latex/synthesis.log:122:\maxfields@=\count294
papers/latex/synthesis.log:123:\andhelp@=\toks21
papers/latex/synthesis.log:124:\eqnshift@=\dimen152
papers/latex/synthesis.log:125:\alignsep@=\dimen153
papers/latex/synthesis.log:126:\tagshift@=\dimen154
papers/latex/synthesis.log:127:\tagwidth@=\dimen155
papers/latex/synthesis.log:128:\totwidth@=\dimen156
papers/latex/synthesis.log:129:\lineht@=\dimen157
papers/latex/synthesis.log:130:\@envbody=\toks22
papers/latex/synthesis.log:131:\multlinegap=\skip52
papers/latex/synthesis.log:132:\multlinetaggap=\skip53
papers/latex/synthesis.log:133:\mathdisplay@stack=\toks23
papers/latex/synthesis.log:134:LaTeX Info: Redefining \[ on input line 2950.
papers/latex/synthesis.log:135:LaTeX Info: Redefining \] on input line 2951.
papers/latex/synthesis.log:142:\symAMSa=\mathgroup4
papers/latex/synthesis.log:143:\symAMSb=\mathgroup5
papers/latex/synthesis.log:144:LaTeX Font Info:    Redeclaring math symbol \hbar on input line 98.
papers/latex/synthesis.log:145:LaTeX Font Info:    Overwriting math alphabet `\mathfrak' in version `bold'
papers/latex/synthesis.log:150:\thm@style=\toks24
papers/latex/synthesis.log:151:\thm@bodyfont=\toks25
papers/latex/synthesis.log:152:\thm@headfont=\toks26
papers/latex/synthesis.log:153:\thm@notefont=\toks27
papers/latex/synthesis.log:154:\thm@headpunct=\toks28
papers/latex/synthesis.log:155:\thm@preskip=\skip54
papers/latex/synthesis.log:156:\thm@postskip=\skip55
papers/latex/synthesis.log:157:\thm@headsep=\skip56
papers/latex/synthesis.log:158:\dth@everypar=\toks29
papers/latex/synthesis.log:165:\KV@toks@=\toks30
papers/latex/synthesis.log:173:\Gm@cnth=\count295
papers/latex/synthesis.log:174:\Gm@cntv=\count296
papers/latex/synthesis.log:175:\c@Gm@tempcnt=\count297
papers/latex/synthesis.log:176:\Gm@bindingoffset=\dimen158
papers/latex/synthesis.log:177:\Gm@wd@mp=\dimen159
papers/latex/synthesis.log:178:\Gm@odd@mp=\dimen160
papers/latex/synthesis.log:179:\Gm@even@mp=\dimen161
papers/latex/synthesis.log:180:\Gm@layoutwidth=\dimen162
papers/latex/synthesis.log:181:\Gm@layoutheight=\dimen163
papers/latex/synthesis.log:182:\Gm@layouthoffset=\dimen164
papers/latex/synthesis.log:183:\Gm@layoutvoffset=\dimen165
papers/latex/synthesis.log:184:\Gm@dimlist=\toks31
papers/latex/synthesis.log:191:\etb@tempcnta=\count298
papers/latex/synthesis.log:193:\MT@toks=\toks32
papers/latex/synthesis.log:194:\MT@tempbox=\box55
papers/latex/synthesis.log:195:\MT@count=\count299
papers/latex/synthesis.log:196:LaTeX Info: Redefining \noprotrusionifhmode on input line 1084.
papers/latex/synthesis.log:197:LaTeX Info: Redefining \leftprotrusion on input line 1085.
papers/latex/synthesis.log:198:\MT@prot@toks=\toks33
papers/latex/synthesis.log:199:LaTeX Info: Redefining \rightprotrusion on input line 1104.
papers/latex/synthesis.log:200:LaTeX Info: Redefining \textls on input line 1449.
papers/latex/synthesis.log:201:\MT@outer@kern=\dimen166
papers/latex/synthesis.log:202:LaTeX Info: Redefining \microtypecontext on input line 2053.
papers/latex/synthesis.log:203:LaTeX Info: Redefining \textmicrotypecontext on input line 2070.
papers/latex/synthesis.log:204:\MT@listname@count=\count300
papers/latex/synthesis.log:209:LaTeX Info: Redefining \lsstyle on input line 944.
papers/latex/synthesis.log:210:LaTeX Info: Redefining \lslig on input line 944.
papers/latex/synthesis.log:211:\MT@outer@space=\skip57
papers/latex/synthesis.log:218:LaTeX Info: Redefining \microtypesetup on input line 3065.
papers/latex/synthesis.log:222:\csq@reset=\count301
papers/latex/synthesis.log:223:\csq@gtype=\count302
papers/latex/synthesis.log:224:\csq@glevel=\count303
papers/latex/synthesis.log:225:\csq@qlevel=\count304
papers/latex/synthesis.log:226:\csq@maxlvl=\count305
papers/latex/synthesis.log:227:\csq@tshold=\count306
papers/latex/synthesis.log:228:\csq@ltx@everypar=\toks34
papers/latex/synthesis.log:241:\labelindent=\skip58
papers/latex/synthesis.log:242:\enit@outerparindent=\dimen167
papers/latex/synthesis.log:243:\enit@toks=\toks35
papers/latex/synthesis.log:244:\enit@inbox=\box56
papers/latex/synthesis.log:245:\enit@count@id=\count307
papers/latex/synthesis.log:246:\enitdp@description=\count308
papers/latex/synthesis.log:275:\pgfutil@everybye=\toks36
papers/latex/synthesis.log:276:\pgfutil@tempdima=\dimen168
papers/latex/synthesis.log:277:\pgfutil@tempdimb=\dimen169
papers/latex/synthesis.log:280:\pgfutil@abb=\box57
papers/latex/synthesis.log:302:\Gin@req@height=\dimen170
papers/latex/synthesis.log:303:\Gin@req@width=\dimen171
papers/latex/synthesis.log:309:\pgfkeys@pathtoks=\toks37
papers/latex/synthesis.log:310:\pgfkeys@temptoks=\toks38
papers/latex/synthesis.log:314:\pgfkeys@tmptoks=\toks39
papers/latex/synthesis.log:316:\pgf@x=\dimen172
papers/latex/synthesis.log:317:\pgf@y=\dimen173
papers/latex/synthesis.log:318:\pgf@xa=\dimen174
papers/latex/synthesis.log:319:\pgf@ya=\dimen175
papers/latex/synthesis.log:320:\pgf@xb=\dimen176
papers/latex/synthesis.log:321:\pgf@yb=\dimen177
papers/latex/synthesis.log:322:\pgf@xc=\dimen178
papers/latex/synthesis.log:323:\pgf@yc=\dimen179
papers/latex/synthesis.log:324:\pgf@xd=\dimen180
papers/latex/synthesis.log:325:\pgf@yd=\dimen181
papers/latex/synthesis.log:326:\w@pgf@writea=\write3
papers/latex/synthesis.log:327:\r@pgf@reada=\read2
papers/latex/synthesis.log:328:\c@pgf@counta=\count309
papers/latex/synthesis.log:329:\c@pgf@countb=\count310
papers/latex/synthesis.log:330:\c@pgf@countc=\count311
papers/latex/synthesis.log:331:\c@pgf@countd=\count312
papers/latex/synthesis.log:332:\t@pgf@toka=\toks40
papers/latex/synthesis.log:333:\t@pgf@tokb=\toks41
papers/latex/synthesis.log:334:\t@pgf@tokc=\toks42
papers/latex/synthesis.log:335:\pgf@sys@id@count=\count313
papers/latex/synthesis.log:353:\pgfsyssoftpath@smallbuffer@items=\count314
papers/latex/synthesis.log:354:\pgfsyssoftpath@bigbuffer@items=\count315
papers/latex/synthesis.log:365:\pgfmath@dimen=\dimen182
papers/latex/synthesis.log:366:\pgfmath@count=\count316
papers/latex/synthesis.log:367:\pgfmath@box=\box58
papers/latex/synthesis.log:368:\pgfmath@toks=\toks43
papers/latex/synthesis.log:369:\pgfmath@stack@operand=\toks44
papers/latex/synthesis.log:370:\pgfmath@stack@operation=\toks45
papers/latex/synthesis.log:392:\c@pgfmathroundto@lastzeros=\count317
papers/latex/synthesis.log:397:\pgf@picminx=\dimen183
papers/latex/synthesis.log:398:\pgf@picmaxx=\dimen184
papers/latex/synthesis.log:399:\pgf@picminy=\dimen185
papers/latex/synthesis.log:400:\pgf@picmaxy=\dimen186
papers/latex/synthesis.log:401:\pgf@pathminx=\dimen187
papers/latex/synthesis.log:402:\pgf@pathmaxx=\dimen188
papers/latex/synthesis.log:403:\pgf@pathminy=\dimen189
papers/latex/synthesis.log:404:\pgf@pathmaxy=\dimen190
papers/latex/synthesis.log:405:\pgf@xx=\dimen191
papers/latex/synthesis.log:406:\pgf@xy=\dimen192
papers/latex/synthesis.log:407:\pgf@yx=\dimen193
papers/latex/synthesis.log:408:\pgf@yy=\dimen194
papers/latex/synthesis.log:409:\pgf@zx=\dimen195
papers/latex/synthesis.log:410:\pgf@zy=\dimen196
papers/latex/synthesis.log:415:\pgf@path@lastx=\dimen197
papers/latex/synthesis.log:416:\pgf@path@lasty=\dimen198
papers/latex/synthesis.log:421:\pgf@shorten@end@additional=\dimen199
papers/latex/synthesis.log:422:\pgf@shorten@start@additional=\dimen256
papers/latex/synthesis.log:427:\pgfpic=\box59
papers/latex/synthesis.log:428:\pgf@hbox=\box60
papers/latex/synthesis.log:429:\pgf@layerbox@main=\box61
papers/latex/synthesis.log:430:\pgf@picture@serial@count=\count318
papers/latex/synthesis.log:435:\pgflinewidth=\dimen257
papers/latex/synthesis.log:440:\pgf@pt@x=\dimen258
papers/latex/synthesis.log:441:\pgf@pt@y=\dimen259
papers/latex/synthesis.log:442:\pgf@pt@temp=\dimen260
papers/latex/synthesis.log:459:\pgfarrowsep=\dimen261
papers/latex/synthesis.log:464:\pgf@max=\dimen262
papers/latex/synthesis.log:465:\pgf@sys@shading@range@num=\count319
papers/latex/synthesis.log:466:\pgf@shadingcount=\count320
papers/latex/synthesis.log:475:\pgfexternal@startupbox=\box62
papers/latex/synthesis.log:496:\pgfnodeparttextbox=\box63
papers/latex/synthesis.log:505:\pgf@nodesepstart=\dimen263
papers/latex/synthesis.log:506:\pgf@nodesepend=\dimen264
papers/latex/synthesis.log:519:\pgffor@iter=\dimen265
papers/latex/synthesis.log:520:\pgffor@skip=\dimen266
papers/latex/synthesis.log:521:\pgffor@stack=\toks46
papers/latex/synthesis.log:522:\pgffor@toks=\toks47
papers/latex/synthesis.log:531:\pgf@plot@mark@count=\count321
papers/latex/synthesis.log:532:\pgfplotmarksize=\dimen267
papers/latex/synthesis.log:534:\tikz@lastx=\dimen268
papers/latex/synthesis.log:535:\tikz@lasty=\dimen269
papers/latex/synthesis.log:536:\tikz@lastxsaved=\dimen270
papers/latex/synthesis.log:537:\tikz@lastysaved=\dimen271
papers/latex/synthesis.log:538:\tikz@lastmovetox=\dimen272
papers/latex/synthesis.log:539:\tikz@lastmovetoy=\dimen273
papers/latex/synthesis.log:540:\tikzleveldistance=\dimen274
papers/latex/synthesis.log:541:\tikzsiblingdistance=\dimen275
papers/latex/synthesis.log:542:\tikz@figbox=\box64
papers/latex/synthesis.log:543:\tikz@figbox@bg=\box65
papers/latex/synthesis.log:544:\tikz@tempbox=\box66
papers/latex/synthesis.log:545:\tikz@tempbox@bg=\box67
papers/latex/synthesis.log:546:\tikztreelevel=\count322
papers/latex/synthesis.log:547:\tikznumberofchildren=\count323
papers/latex/synthesis.log:548:\tikznumberofcurrentchild=\count324
papers/latex/synthesis.log:549:\tikz@fig@count=\count325
papers/latex/synthesis.log:554:\pgfmatrixcurrentrow=\count326
papers/latex/synthesis.log:555:\pgfmatrixcurrentcolumn=\count327
papers/latex/synthesis.log:556:\pgf@matrix@numberofcolumns=\count328
papers/latex/synthesis.log:558:\tikz@expandcount=\count329
papers/latex/synthesis.log:589:Package pdftexcmds Info: \pdf@primitive is available.
papers/latex/synthesis.log:590:Package pdftexcmds Info: \pdf@ifprimitive is available.
papers/latex/synthesis.log:591:Package pdftexcmds Info: \pdfdraftmode found.
papers/latex/synthesis.log:608:\c@section@level=\count330
papers/latex/synthesis.log:614:\@linkdim=\dimen276
papers/latex/synthesis.log:615:\Hy@linkcounter=\count331
papers/latex/synthesis.log:616:\Hy@pagecounter=\count332
papers/latex/synthesis.log:626:\Hy@SavedSpaceFactor=\count333
papers/latex/synthesis.log:640:\c@Hy@tempcnt=\count334
papers/latex/synthesis.log:643:\Urlmuskip=\muskip18
papers/latex/synthesis.log:646:LaTeX Info: Redefining \url on input line 4807.
papers/latex/synthesis.log:647:\XeTeXLinkMargin=\dimen277
papers/latex/synthesis.log:656:\Fld@menulength=\count335
papers/latex/synthesis.log:657:\Field@Width=\dimen278
papers/latex/synthesis.log:658:\Fld@charsize=\dimen279
papers/latex/synthesis.log:666:\Hy@abspage=\count336
papers/latex/synthesis.log:667:\c@Item=\count337
papers/latex/synthesis.log:668:\c@Hfootnote=\count338
papers/latex/synthesis.log:674:\Fld@listcount=\count339
papers/latex/synthesis.log:675:\c@bookmark@seq@number=\count340
papers/latex/synthesis.log:686:\Hy@SectionHShift=\skip59
papers/latex/synthesis.log:690:LaTeX Info: Redefining \cref on input line 2370.
papers/latex/synthesis.log:691:LaTeX Info: Redefining \Cref on input line 2370.
papers/latex/synthesis.log:692:LaTeX Info: Redefining \crefrange on input line 2370.
papers/latex/synthesis.log:693:LaTeX Info: Redefining \Crefrange on input line 2370.
papers/latex/synthesis.log:694:LaTeX Info: Redefining \cpageref on input line 2370.
papers/latex/synthesis.log:695:LaTeX Info: Redefining \Cpageref on input line 2370.
papers/latex/synthesis.log:696:LaTeX Info: Redefining \cpagerefrange on input line 2370.
papers/latex/synthesis.log:697:LaTeX Info: Redefining \Cpagerefrange on input line 2370.
papers/latex/synthesis.log:698:LaTeX Info: Redefining \labelcref on input line 2370.
papers/latex/synthesis.log:699:LaTeX Info: Redefining \labelcpageref on input line 2370.
papers/latex/synthesis.log:704:\c@proposition=\count341
papers/latex/synthesis.log:714:\l__color_backend_stack_int=\count342
papers/latex/synthesis.log:717:\openout1 = `synthesis.aux'.
papers/latex/synthesis.log:748:* \paperwidth=597.50787pt
papers/latex/synthesis.log:749:* \paperheight=845.04684pt
papers/latex/synthesis.log:750:* \textwidth=452.9679pt
papers/latex/synthesis.log:751:* \textheight=700.50687pt
papers/latex/synthesis.log:752:* \oddsidemargin=0.0pt
papers/latex/synthesis.log:753:* \evensidemargin=0.0pt
papers/latex/synthesis.log:754:* \topmargin=-37.0pt
papers/latex/synthesis.log:755:* \headheight=12.0pt
papers/latex/synthesis.log:756:* \headsep=25.0pt
papers/latex/synthesis.log:757:* \topskip=11.0pt
papers/latex/synthesis.log:758:* \footskip=30.0pt
papers/latex/synthesis.log:759:* \marginparwidth=59.0pt
papers/latex/synthesis.log:760:* \marginparsep=10.0pt
papers/latex/synthesis.log:761:* \columnsep=10.0pt
papers/latex/synthesis.log:762:* \skip\footins=10.0pt plus 4.0pt minus 2.0pt
papers/latex/synthesis.log:763:* \hoffset=0.0pt
papers/latex/synthesis.log:764:* \voffset=0.0pt
papers/latex/synthesis.log:765:* \mag=1000
papers/latex/synthesis.log:766:* \@twocolumnfalse
papers/latex/synthesis.log:767:* \@twosidefalse
papers/latex/synthesis.log:768:* \@mparswitchfalse
papers/latex/synthesis.log:769:* \@reversemarginfalse
papers/latex/synthesis.log:772:LaTeX Info: Redefining \microtypecontext on input line 72.
papers/latex/synthesis.log:777:LaTeX Info: Redefining \microtypesetup on input line 72.
papers/latex/synthesis.log:784:Package microtype Info: Patching command `\showhyphens'.
papers/latex/synthesis.log:794:\scratchcounter=\count343
papers/latex/synthesis.log:795:\scratchdimen=\dimen280
papers/latex/synthesis.log:796:\scratchbox=\box68
papers/latex/synthesis.log:797:\nofMPsegments=\count344
papers/latex/synthesis.log:798:\nofMParguments=\count345
papers/latex/synthesis.log:799:\everyMPshowfont=\toks48
papers/latex/synthesis.log:800:\MPscratchCnt=\count346
papers/latex/synthesis.log:801:\MPscratchDim=\dimen281
papers/latex/synthesis.log:802:\MPnumerator=\count347
papers/latex/synthesis.log:803:\makeMPintoPDFobject=\count348
papers/latex/synthesis.log:804:\everyMPtoPDFconversion=\toks49
papers/latex/synthesis.log:817:\@outlinefile=\write4
papers/latex/synthesis.log:818:\openout4 = `synthesis.out'.
papers/latex/synthesis.log:899:\tf@toc=\write5
papers/latex/synthesis.log:900:\openout5 = `synthesis.toc'.
papers/latex/synthesis.tex:1:\documentclass[11pt]{article}
papers/latex/synthesis.tex:4:\usepackage[T1]{fontenc}
papers/latex/synthesis.tex:5:\usepackage[utf8]{inputenc}
papers/latex/synthesis.tex:6:\usepackage{lmodern}
papers/latex/synthesis.tex:7:\usepackage{amsmath,amssymb,amsthm}
papers/latex/synthesis.tex:8:\usepackage[a4paper,margin=1in]{geometry}
papers/latex/synthesis.tex:9:\usepackage[nopatch=footnote]{microtype}
papers/latex/synthesis.tex:10:\usepackage{csquotes}
papers/latex/synthesis.tex:11:\usepackage{enumitem}
papers/latex/synthesis.tex:12:\usepackage{xcolor}
papers/latex/synthesis.tex:13:\usepackage{tikz}
papers/latex/synthesis.tex:14:\usepackage{setspace}
papers/latex/synthesis.tex:15:\usepackage{hyperref}
papers/latex/synthesis.tex:16:\usepackage{cleveref}
papers/latex/synthesis.tex:18:\hypersetup{
papers/latex/synthesis.tex:21:  citecolor=blue!40!black,
papers/latex/synthesis.tex:26:\newtheoremstyle{theology}%
papers/latex/synthesis.tex:29:  {\itshape}% body font
papers/latex/synthesis.tex:31:  {\bfseries}% head font
papers/latex/synthesis.tex:34:  {\thmname{#1}\thmnumber{ #2}\thmnote{ (#3)}}%
papers/latex/synthesis.tex:35:\theoremstyle{theology}
papers/latex/synthesis.tex:36:\newtheorem{proposition}{Proposition}[section]
papers/latex/synthesis.tex:37:\newtheorem{definition}[proposition]{Definition}
papers/latex/synthesis.tex:38:\newtheorem{citepassage}[proposition]{Citation}
papers/latex/synthesis.tex:39:\newtheorem{thesis}[proposition]{Thesis}
papers/latex/synthesis.tex:40:\theoremstyle{remark}
papers/latex/synthesis.tex:41:\newtheorem{remark}[proposition]{Remark}
papers/latex/synthesis.tex:44:\definecolor{grokgray}{RGB}{110,110,110}
papers/latex/synthesis.tex:45:\AddToHook{shipout/background}{%
papers/latex/synthesis.tex:46:  \ifnum\value{page}=1
papers/latex/synthesis.tex:47:    \begin{tikzpicture}[remember picture, overlay]
papers/latex/synthesis.tex:48:      \node[
papers/latex/synthesis.tex:51:        font=\large\sffamily\bfseries\color{grokgray},
papers/latex/synthesis.tex:53:      ] at ([xshift=38pt, yshift=0.52\paperheight]current page.south west)
papers/latex/synthesis.tex:54:      {GrokRxiv:2026.05.synthesis\quad[\,theology.systematic\,]\quad 03 May 2026};
papers/latex/synthesis.tex:55:    \end{tikzpicture}
papers/latex/synthesis.tex:56:  \fi
papers/latex/synthesis.tex:59:\title{\textbf{The Triple Knot: Faith and Gratitude as the Untying\\
papers/latex/synthesis.tex:60:of Pride, Expectation, and Perfectionism}\\[0.4em]
papers/latex/synthesis.tex:61:{\large A Synthesis of Three Companion Papers in\\
papers/latex/synthesis.tex:64:\author{Matthew Long\\
papers/latex/synthesis.tex:65:\textit{The YonedaAI Collaboration}\\
papers/latex/synthesis.tex:66:\textit{YonedaAI Research Collective}\\
papers/latex/synthesis.tex:67:Chicago, IL\\
papers/latex/synthesis.tex:68:\texttt{matthew@yonedaai.com}\, $\cdot$\, \url{https://yonedaai.com}}
papers/latex/synthesis.tex:70:\date{3 May 2026}
papers/latex/synthesis.tex:72:\begin{document}
papers/latex/synthesis.tex:73:\maketitle
papers/latex/synthesis.tex:74:\thispagestyle{empty}
papers/latex/synthesis.tex:76:\begin{abstract}
papers/latex/synthesis.tex:77:\noindent
papers/latex/synthesis.tex:80:\emph{expectations}, \emph{perfectionism}, and \emph{pride}. This synthesis
papers/latex/synthesis.tex:86:is itself the chief form of \emph{spiritual pride}, returning the loop to its
papers/latex/synthesis.tex:88:tradition---Augustine on \emph{aversio a Deo} and \emph{conversio ad se},
papers/latex/synthesis.tex:89:Aquinas on \emph{spes} and \emph{superbia}, Luther on \emph{simul iustus et
papers/latex/synthesis.tex:91:constructive thesis: \emph{faith} and \emph{gratitude} together constitute
papers/latex/synthesis.tex:99:by what Keller, following Edwards, calls \emph{self-forgetfulness}. We
papers/latex/synthesis.tex:108:\smallskip
papers/latex/synthesis.tex:109:\noindent\textbf{Keywords:} pride, expectation, perfectionism, faith,
papers/latex/synthesis.tex:112:\end{abstract}
papers/latex/synthesis.tex:114:\begingroup\small
papers/latex/synthesis.tex:115:\tableofcontents
papers/latex/synthesis.tex:116:\endgroup
papers/latex/synthesis.tex:117:\clearpage
papers/latex/synthesis.tex:120:\section{Introduction: Three Vices, One Disorder}
papers/latex/synthesis.tex:121:\label{sec:intro}
papers/latex/synthesis.tex:128:catalogue grows. Augustine names this deeper disorder \emph{superbia}.
papers/latex/synthesis.tex:129:Calvin calls it the lack of self-knowledge. Pascal calls it \emph{le moi
papers/latex/synthesis.tex:130:ha\"issable}. Kierkegaard locates it in despair; Niebuhr in spiritual pride;
papers/latex/synthesis.tex:131:Lewis in ``The Great Sin''; Keller in self-regard.\footnote{See
papers/latex/synthesis.tex:132:respectively Augustine, \emph{De Civitate Dei} XIV.13; Calvin,
papers/latex/synthesis.tex:133:\emph{Institutes} I.1.1--3; Pascal, \emph{Pens\'ees} \S455 (Krailsheimer);
papers/latex/synthesis.tex:134:Kierkegaard, \emph{The Sickness Unto Death}; Niebuhr, \emph{The Nature and
papers/latex/synthesis.tex:135:Destiny of Man}, vol.\ 1, ch.\ 7; C.\ S.\ Lewis, \emph{Mere Christianity},
papers/latex/synthesis.tex:136:III.8 (``The Great Sin''); Timothy Keller, \emph{The Freedom of
papers/latex/synthesis.tex:141:The three companion papers \cite{long-expectations,long-perfectionism,long-pride},
papers/latex/synthesis.tex:146:core diagnoses from the summaries given below and in \cref{sec:reading},
papers/latex/synthesis.tex:150:\emph{Should}'') develops the distinction between biblical hope (NT
papers/latex/synthesis.tex:151:\emph{elpis}) and demand-expectation, tracing the heart's shift from
papers/latex/synthesis.tex:155:``perfection''---above all the much-abused \textit{teleios} of Matt
papers/latex/synthesis.tex:166:\begin{thesis}[Unity of the disorder]
papers/latex/synthesis.tex:167:\label{thesis:unity}
papers/latex/synthesis.tex:170:\emph{Pride} is the disorder's root structure: the refusal of dependence
papers/latex/synthesis.tex:171:on God. \emph{Demand-expectation} is its outward face: the entitlement
papers/latex/synthesis.tex:172:script the proud heart writes for reality. \emph{Perfectionism} is its
papers/latex/synthesis.tex:174:\end{thesis}
papers/latex/synthesis.tex:176:\begin{thesis}[Closure of the loop]
papers/latex/synthesis.tex:177:\label{thesis:loop}
papers/latex/synthesis.tex:179:\emph{Pride generates expectations}; \emph{expectations beget
papers/latex/synthesis.tex:180:perfectionism}; \emph{perfectionism is itself religious pride}. Each
papers/latex/synthesis.tex:186:\end{thesis}
papers/latex/synthesis.tex:188:\begin{thesis}[Dual antidote]
papers/latex/synthesis.tex:189:\label{thesis:antidote}
papers/latex/synthesis.tex:190:The remedy adequate to the loop is itself dual. \emph{Faith}---the
papers/latex/synthesis.tex:193:\emph{Gratitude}---the treating of life as gift (Jas 1:17;
papers/latex/synthesis.tex:199:\end{thesis}
papers/latex/synthesis.tex:201:\begin{thesis}[Rectification]
papers/latex/synthesis.tex:202:\label{thesis:rectification}
papers/latex/synthesis.tex:204:are not merely suppressed but \emph{rectified} into their proper
papers/latex/synthesis.tex:209:\end{thesis}
papers/latex/synthesis.tex:212:\Cref{sec:reading} reads the three companion papers structurally,
papers/latex/synthesis.tex:213:displaying their shared diagnostic grammar. \Cref{sec:loop} argues the
papers/latex/synthesis.tex:214:closure of the loop. \Cref{sec:misascriptions} develops the relational
papers/latex/synthesis.tex:216:grace. \Cref{sec:faith} treats faith as the receiving organ;
papers/latex/synthesis.tex:217:\Cref{sec:gratitude} treats gratitude as the responding organ.
papers/latex/synthesis.tex:218:\Cref{sec:hope}, \Cref{sec:rest}, and \Cref{sec:selfforget} treat
papers/latex/synthesis.tex:220:\Cref{sec:meansofgrace} develops the means of grace as the daily
papers/latex/synthesis.tex:221:structure of untying. \Cref{sec:cases} offers four pastoral cases.
papers/latex/synthesis.tex:222:\Cref{sec:conclusion} concludes with the kenotic shape of joy.
papers/latex/synthesis.tex:226:\cite{long-expectations,long-perfectionism,long-pride} are independent,
papers/latex/synthesis.tex:230:cite them by Part rather than by section number where the cross-reference
papers/latex/synthesis.tex:238:A note on notation. We make limited use, in \cref{sec:loop} and a few
papers/latex/synthesis.tex:239:allied places, of single-letter abbreviations \(P\), \(E\), and \(Q\)
papers/latex/synthesis.tex:242:\cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p,prop:closed-loop}
papers/latex/synthesis.tex:249:A note on translation. Scripture is cited from the King James Version
papers/latex/synthesis.tex:253:all in \emph{teleios} as ``perfect''). Where the KJV obscures a relevant
papers/latex/synthesis.tex:256:that prefers a modern scholarly translation (e.g.\ ESV or NRSV) will
papers/latex/synthesis.tex:270:\section{Reading Parts I, II, and III Together}
papers/latex/synthesis.tex:271:\label{sec:reading}
papers/latex/synthesis.tex:275:expectations through a lexicon of hope (Hebrew \emph{q\=aw\=ah},
papers/latex/synthesis.tex:276:\emph{y\=ahal}; Greek \emph{elpis}, \emph{prosdoki\'a}); Part II traces
papers/latex/synthesis.tex:277:perfectionism through a lexicon of completion (Greek \emph{teleios},
papers/latex/synthesis.tex:278:\emph{katartiz\=o}, \emph{teleiot\=es}; Hebrew \emph{t\=am\^im});
papers/latex/synthesis.tex:279:Part III traces pride through a lexicon of altitude (Hebrew \emph{g\=a'\^on},
papers/latex/synthesis.tex:280:\emph{r\^um}, \emph{g\=a\d{b}ah}; Greek \emph{hyper\=ephania},
papers/latex/synthesis.tex:281:\emph{kenodoxia}, \emph{alazoneia}; Latin \emph{superbia}). Three
papers/latex/synthesis.tex:286:movement is what Augustine calls the \emph{aversio a Deo et conversio ad
papers/latex/synthesis.tex:287:se}: the will's turning away from God and turning to itself.\footnote{Augustine, \emph{De Civitate Dei} XIV.13: ``the wicked
papers/latex/synthesis.tex:290:The turning is one act with three faces. \emph{Toward the future}, it
papers/latex/synthesis.tex:292:and a script for what I will accept. \emph{Toward the self}, it appears
papers/latex/synthesis.tex:293:as perfectionism: a refusal to receive grace at \emph{this} level of
papers/latex/synthesis.tex:295:myself. \emph{Toward the structure of the soul as such}, it appears as
papers/latex/synthesis.tex:300:\begin{definition}[The disordered triple, summary]
papers/latex/synthesis.tex:301:\label{def:triple}
papers/latex/synthesis.tex:302:Let \(P\), \(E\), and \(Q\) name the three disordered movements treated
papers/latex/synthesis.tex:304:\begin{itemize}
papers/latex/synthesis.tex:305:\item \(P\) (\emph{pride}, Part III) --- the disordered love of one's
papers/latex/synthesis.tex:307:  \emph{superbia}, Greek \emph{hyper\=ephania}.
papers/latex/synthesis.tex:308:\item \(E\) (\emph{demand-expectation}, Part I) --- the issuing of a
papers/latex/synthesis.tex:311:\item \(Q\) (\emph{perfectionism}, Part II) --- the disposition to
papers/latex/synthesis.tex:314:\end{itemize}
papers/latex/synthesis.tex:315:\end{definition}
papers/latex/synthesis.tex:317:The choice of \(Q\) for perfectionism, rather than the more obvious \(F\)
papers/latex/synthesis.tex:318:for ``flawlessness'' or \(P_{2}\), is deliberate: it lets us reserve
papers/latex/synthesis.tex:319:\(P\) for pride without subscript. The notation is heuristic, not a
papers/latex/synthesis.tex:326:\begin{enumerate}[label=(\alph*),leftmargin=2em]
papers/latex/synthesis.tex:327:\item \emph{They are alike structural, not merely behavioral.} None of
papers/latex/synthesis.tex:329:  an angry word). All three are dispositional: a settled \emph{stance}
papers/latex/synthesis.tex:331:\item \emph{They are alike forms of unbelief.} Each rejects something
papers/latex/synthesis.tex:335:\item \emph{They are alike disguised in piety.} Each presents itself in
papers/latex/synthesis.tex:341:\item \emph{They are alike opaque to the host.} ``The pride of thine
papers/latex/synthesis.tex:347:\end{enumerate}
papers/latex/synthesis.tex:356:\begin{remark}[The grain of the tradition]
papers/latex/synthesis.tex:357:The Christian tradition's habit of speaking of \emph{the} sin (singular),
papers/latex/synthesis.tex:358:even where it enumerates seven or eight \emph{logismoi}, reflects the
papers/latex/synthesis.tex:361:\emph{aversio}. Our synthesis stands, in this respect, in the line of
papers/latex/synthesis.tex:363:good as if it were the supreme good), and Bernard of Clairvaux.\footnote{Aquinas, \emph{Summa Theologiae}
papers/latex/synthesis.tex:364:II--II q.\ 162 a.\ 7: pride is, in a sense, the root of every sin
papers/latex/synthesis.tex:366:Bernard, \emph{De gradibus humilitatis et superbiae}, charts twelve
papers/latex/synthesis.tex:369:\end{remark}
papers/latex/synthesis.tex:372:\section[The Closed Loop: Pride to Expectation to Perfectionism to Pride]%
papers/latex/synthesis.tex:373:{The Closed Loop: Pride \texorpdfstring{$\to$}{->} Expectation \texorpdfstring{$\to$}{->} Perfectionism \texorpdfstring{$\to$}{->} Pride}
papers/latex/synthesis.tex:374:\label{sec:loop}
papers/latex/synthesis.tex:377:We now argue \cref{thesis:loop} in detail. The argument has three
papers/latex/synthesis.tex:381:\subsection{Pride generates expectations}
papers/latex/synthesis.tex:383:\begin{proposition}[\(P \Rightarrow E\)]\label{prop:p-implies-e}
papers/latex/synthesis.tex:387:\end{proposition}
papers/latex/synthesis.tex:389:\begin{proof}[Argument]
papers/latex/synthesis.tex:393:self-arrogations has a future-directed entailment. \emph{If I am the
papers/latex/synthesis.tex:394:author}, my plot must be respected. \emph{If I am the proper
papers/latex/synthesis.tex:395:recipient}, my account must be paid. \emph{If I am the arbiter}, my
papers/latex/synthesis.tex:400:not say ``whatever you give, Lord, will be good,'' but ``\(X\) had
papers/latex/synthesis.tex:401:better come, and on \(t\),'' where \(X\) and \(t\) are specified in
papers/latex/synthesis.tex:407:thing. Hence \(P \Rightarrow E\). \end{proof}
papers/latex/synthesis.tex:413:\emph{Counterfeit Gods}: ``Every disappointment is a window onto an
papers/latex/synthesis.tex:414:idol.''\footnote{Timothy Keller, \emph{Counterfeit Gods}, ch.\ 1.} The
papers/latex/synthesis.tex:419:\begin{remark}[Pride and entitlement]
papers/latex/synthesis.tex:427:\end{remark}
papers/latex/synthesis.tex:429:\subsection{Expectations beget perfectionism}
papers/latex/synthesis.tex:431:\begin{proposition}[\(E \Rightarrow Q\)]\label{prop:e-implies-q}
papers/latex/synthesis.tex:434:\end{proposition}
papers/latex/synthesis.tex:436:\begin{proof}[Argument]
papers/latex/synthesis.tex:440:\emph{A Grief Observed} calls the ``cheated child'' posture toward God,
papers/latex/synthesis.tex:446:performance; the verdict on the work \emph{is} the verdict on the self.
papers/latex/synthesis.tex:448:perfectionism---the \emph{contingency of self-worth on flawlessness}---which
papers/latex/synthesis.tex:450:identify.\footnote{Hewitt and Flett, ``Perfectionism in the Self and
papers/latex/synthesis.tex:456:Hence \(E \Rightarrow Q\) where the object of \(E\) is the self.
papers/latex/synthesis.tex:457:\end{proof}
papers/latex/synthesis.tex:459:\begin{remark}[Why ``socially-prescribed'' perfectionism is so
papers/latex/synthesis.tex:462:belief that \emph{others} require flawlessness of you) correlates more
papers/latex/synthesis.tex:464:perfectionism\footnote{Hewitt and Flett, op.\ cit.; Smith, Sherry, Chen
papers/latex/synthesis.tex:468:\emph{others} (or to God, or to society) has been internalized as the
papers/latex/synthesis.tex:473:\end{remark}
papers/latex/synthesis.tex:475:\subsection{Perfectionism is religious pride}
papers/latex/synthesis.tex:477:\begin{proposition}[\(Q \Rightarrow P\)]\label{prop:q-implies-p}
papers/latex/synthesis.tex:479:receive the verdict of justification by faith \emph{in this moment, on
papers/latex/synthesis.tex:482:\end{proposition}
papers/latex/synthesis.tex:484:\begin{proof}[Argument]
papers/latex/synthesis.tex:488:perfectionist's silent confession---\emph{If I just try harder, God will
papers/latex/synthesis.tex:490:level of justification. It refuses, at \emph{this} location of the soul,
papers/latex/synthesis.tex:492:project of \emph{having mine own righteousness, which is of the law}
papers/latex/synthesis.tex:494:\emph{spiritual pride}, the most dangerous variety because invisible to
papers/latex/synthesis.tex:495:its host.\footnote{Niebuhr, \emph{The Nature and Destiny of Man}, vol.\ 1,
papers/latex/synthesis.tex:496:ch.\ 7. Lewis makes the same diagnosis in \emph{Mere Christianity}
papers/latex/synthesis.tex:502:receive. Hence \(Q \Rightarrow P\). \end{proof}
papers/latex/synthesis.tex:504:\subsection{Closure of the loop}
papers/latex/synthesis.tex:506:\begin{proposition}[The closed loop]\label{prop:closed-loop}
papers/latex/synthesis.tex:507:\(P \Rightarrow E \Rightarrow Q \Rightarrow P\). The three implications
papers/latex/synthesis.tex:511:\end{proposition}
papers/latex/synthesis.tex:513:\begin{proof}[Argument]
papers/latex/synthesis.tex:514:By \cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p}.
papers/latex/synthesis.tex:515:\end{proof}
papers/latex/synthesis.tex:528:That is the burden of \cref{sec:faith,sec:gratitude}: faith and
papers/latex/synthesis.tex:532:\begin{remark}[Why \emph{both} faith and gratitude are required]
papers/latex/synthesis.tex:535:\emph{phenomenology} of the loop. Faith breaks pride at its root by
papers/latex/synthesis.tex:545:\end{remark}
papers/latex/synthesis.tex:548:\section[Three Misascriptions: God-the-Employer, God-the-Betrayer, God-the-Conditional-Father]%
papers/latex/synthesis.tex:550:\label{sec:misascriptions}
papers/latex/synthesis.tex:554:\emph{misascribe} him. Each one supplies a distorted picture of who God
papers/latex/synthesis.tex:561:\subsection{Pride and the misascription of character: God-the-Employer}
papers/latex/synthesis.tex:567:performance. The God of pride is therefore the \emph{employer-God}: a
papers/latex/synthesis.tex:575:sharp: the Pharisee \emph{prays with himself} (\emph{pros heauton}, v.
papers/latex/synthesis.tex:578:\emph{cannot} pray, because it has misidentified the One to whom prayer
papers/latex/synthesis.tex:588:because it dissolves the contract image at its root.\footnote{Augustine
papers/latex/synthesis.tex:589:returns to 1 Cor 4:7 in \emph{De Praedestinatione Sanctorum} 3.7;
papers/latex/synthesis.tex:590:\emph{Retractiones} II.1; and elsewhere; see also \emph{Confessions} X
papers/latex/synthesis.tex:593:\subsection{Demand-expectation and the misascription of providence:
papers/latex/synthesis.tex:600:demand-expectation is therefore the \emph{betrayer-God}: a figure who
papers/latex/synthesis.tex:603:years is the corrosion of trust which Lewis describes in \emph{A Grief
papers/latex/synthesis.tex:606:such dreadful things about Him.''\footnote{C.\ S.\ Lewis, \emph{A Grief
papers/latex/synthesis.tex:607:Observed}, ch.\ 1.} Lewis's point is that he never wrote a contract
papers/latex/synthesis.tex:625:are not extortable from him. He is the \emph{Father of lights} (i.e.,
papers/latex/synthesis.tex:630:\subsection{Perfectionism and the misascription of grace:
papers/latex/synthesis.tex:637:therefore the \emph{conditional-Father-God}: a Father whose love must be
papers/latex/synthesis.tex:644:\emph{adequately} grateful, \emph{adequately} repentant,
papers/latex/synthesis.tex:645:\emph{adequately} living up to the grace.'' The condition migrates
papers/latex/synthesis.tex:651:\emph{absence} of the very performance the perfectionist is trying to
papers/latex/synthesis.tex:654:began.\footnote{Brennan Manning's expression in \emph{The Ragamuffin
papers/latex/synthesis.tex:658:parable form: the father runs while the son is yet a great way off (v.\
papers/latex/synthesis.tex:662:\subsection{The triple misascription as a single false god}
papers/latex/synthesis.tex:667:god of the loop is the \emph{contract god}: a deity related to
papers/latex/synthesis.tex:670:the contract's subject (``\emph{I} contracted, \emph{I} am the active
papers/latex/synthesis.tex:671:party''); demand-expectation is the contract's predicate (``\emph{thus}
papers/latex/synthesis.tex:673:(``\emph{I myself} am one of the deliverables''). To dismantle any one
papers/latex/synthesis.tex:677:\begin{thesis}[The triple misascription]\label{thesis:misascription}
papers/latex/synthesis.tex:685:\end{thesis}
papers/latex/synthesis.tex:688:\section{Faith as the Receiving Organ: Phil 3:8--9, Heb 11:1}
papers/latex/synthesis.tex:689:\label{sec:faith}
papers/latex/synthesis.tex:697:(\emph{credere}) before a noun, and with an object (\emph{in deum})
papers/latex/synthesis.tex:698:before a content (\emph{deo}). To be faith, the act must be directed,
papers/latex/synthesis.tex:699:and its direction is what determines its character. Faith \emph{in
papers/latex/synthesis.tex:702:\emph{God}, and specifically in the God who has spoken and acted in
papers/latex/synthesis.tex:705:\begin{definition}[Faith, biblical]\label{def:faith}
papers/latex/synthesis.tex:706:\emph{Faith} (Greek \emph{pistis}) is the receiving organ of the
papers/latex/synthesis.tex:713:\end{definition}
papers/latex/synthesis.tex:718:\begin{proposition}[Faith breaks pride]\label{prop:faith-breaks-pride}
papers/latex/synthesis.tex:721:\end{proposition}
papers/latex/synthesis.tex:723:\begin{proof}[Argument]
papers/latex/synthesis.tex:724:Pride, by \cref{def:triple}, is the disordered love of one's own
papers/latex/synthesis.tex:726:by \cref{def:faith}, is the active relocation of confidence from the
papers/latex/synthesis.tex:728:cease to act, but it acts \emph{from} an already-given righteousness
papers/latex/synthesis.tex:729:rather than \emph{toward} a yet-to-be-secured righteousness. The
papers/latex/synthesis.tex:734:which worketh by love''). \end{proof}
papers/latex/synthesis.tex:738:\emph{Heidelberg Disputation} (theses 19--22) makes the point in his
papers/latex/synthesis.tex:741:\emph{theologia crucis} is the structural humiliation of pride
papers/latex/synthesis.tex:744:proud.\footnote{Luther, \emph{Heidelberg Disputation} (1518), theses
papers/latex/synthesis.tex:745:19--22; Calvin, \emph{Institutes} III.11--14, on justification as a
papers/latex/synthesis.tex:749:\begin{remark}[Faith and the loop]
papers/latex/synthesis.tex:751:of the loop? Because, as \cref{prop:closed-loop} establishes, the
papers/latex/synthesis.tex:758:\end{remark}
papers/latex/synthesis.tex:772:\emph{aversio} (which is pride's structural shape).
papers/latex/synthesis.tex:774:\begin{citepassage}[Phil 3:8--9, KJV]
papers/latex/synthesis.tex:781:\end{citepassage}
papers/latex/synthesis.tex:783:The Pauline cadence---\emph{ouk ech\=on em\=en dikaiosyn\=en}, ``not
papers/latex/synthesis.tex:792:\section[Gratitude as the Responding Organ: James 1:17, 1 Thess 5:18, Phil 4:6]%
papers/latex/synthesis.tex:794:\label{sec:gratitude}
papers/latex/synthesis.tex:802:two together compose what we will call the \emph{eucharistic shape} of
papers/latex/synthesis.tex:805:\begin{definition}[Gratitude, biblical]\label{def:gratitude}
papers/latex/synthesis.tex:806:\emph{Gratitude} (Greek \emph{eucharistia}) is the responding organ of
papers/latex/synthesis.tex:811:\end{definition}
papers/latex/synthesis.tex:813:\begin{proposition}[Gratitude breaks demand-expectation]
papers/latex/synthesis.tex:814:\label{prop:gratitude-breaks-expectation}
papers/latex/synthesis.tex:817:\end{proposition}
papers/latex/synthesis.tex:819:\begin{proof}[Argument]
papers/latex/synthesis.tex:820:Demand-expectation, by \cref{def:triple}, is the closed-form script
papers/latex/synthesis.tex:821:the proud heart hands to reality. Gratitude, by \cref{def:gratitude},
papers/latex/synthesis.tex:823:The two stances are formally incompatible: a gift cannot be \emph{both}
papers/latex/synthesis.tex:824:extracted (under contract) \emph{and} received (under love); the
papers/latex/synthesis.tex:830:\end{proof}
papers/latex/synthesis.tex:832:\begin{citepassage}[Phil 4:6--7, KJV]
papers/latex/synthesis.tex:834:\emph{with thanksgiving} let your requests be made known unto God. And
papers/latex/synthesis.tex:837:\end{citepassage}
papers/latex/synthesis.tex:839:The phrase \emph{with thanksgiving} (\emph{meta eucharistias}) is
papers/latex/synthesis.tex:842:dress. Petition \emph{with thanksgiving} is the prayer the
papers/latex/synthesis.tex:844:generally. The peace it produces---\(\eta\, \epsilon\iota\rho\eta\nu\eta\,
papers/latex/synthesis.tex:845:\tau\hat{o}\hat{u}\, \theta\epsilon\hat{o}\hat{u}\)---is structurally
papers/latex/synthesis.tex:849:\begin{remark}[Gratitude as discipline, not affect]
papers/latex/synthesis.tex:858:contemporary recovery of the practice (\emph{One Thousand Gifts})
papers/latex/synthesis.tex:859:relocates it for the post-evangelical reader.\footnote{Ann Voskamp,
papers/latex/synthesis.tex:860:\emph{One Thousand Gifts}; cf.\ also Lewis, \emph{Letters to Malcolm},
papers/latex/synthesis.tex:862:\end{remark}
papers/latex/synthesis.tex:864:\begin{proposition}[Gratitude indirectly addresses pride]
papers/latex/synthesis.tex:865:\label{prop:gratitude-and-pride}
papers/latex/synthesis.tex:870:\end{proposition}
papers/latex/synthesis.tex:872:\begin{proof}[Argument]
papers/latex/synthesis.tex:876:(\emph{naming this good as a gift, today, before God}), reverses each
papers/latex/synthesis.tex:883:time, an indirect address to pride. \end{proof}
papers/latex/synthesis.tex:886:\emph{double} antidote, not as a sum of two unrelated remedies.
papers/latex/synthesis.tex:895:\section{Hope as the Rectified Expectation: Rom 5:3--5, Rom 8, 1 Pet 1:3--9}
papers/latex/synthesis.tex:896:\label{sec:hope}
papers/latex/synthesis.tex:908:\begin{definition}[Hope, biblical]\label{def:hope}
papers/latex/synthesis.tex:909:\emph{Hope} (Greek \emph{elpis}) is rectified expectation: a confident
papers/latex/synthesis.tex:910:forward orientation \emph{anchored in God's character and promises},
papers/latex/synthesis.tex:914:\end{definition}
papers/latex/synthesis.tex:916:\begin{citepassage}[Rom 5:3--5, KJV]
papers/latex/synthesis.tex:921:\end{citepassage}
papers/latex/synthesis.tex:923:Two features of the Roman \emph{ladder of hope} should be noted. First,
papers/latex/synthesis.tex:927:\emph{patience} that tribulation works is the slow loosening of the
papers/latex/synthesis.tex:928:script's grip; the \emph{experience} (\emph{dokim\=e}, ``proven
papers/latex/synthesis.tex:930:self can survive the script's failure; and \emph{hope} is the
papers/latex/synthesis.tex:940:\begin{proposition}[Hope as rectified expectation]
papers/latex/synthesis.tex:941:\label{prop:hope-rectified}
papers/latex/synthesis.tex:946:\end{proposition}
papers/latex/synthesis.tex:948:\begin{proof}[Argument]
papers/latex/synthesis.tex:952:God.\footnote{Augustine, \emph{Confessions} I.1: ``Thou hast made us
papers/latex/synthesis.tex:957:reception. The result is what Paul calls \emph{elpis}: an orientation
papers/latex/synthesis.tex:963:the midst of present trial. \end{proof}
papers/latex/synthesis.tex:965:\begin{remark}[Hope vs.\ optimism]
papers/latex/synthesis.tex:974:trend---``\emph{yet} I will rejoice in the LORD.'' The conjunction
papers/latex/synthesis.tex:975:\emph{yet} is the hinge between optimism (which would have been
papers/latex/synthesis.tex:977:\end{remark}
papers/latex/synthesis.tex:980:\section{Rest as the Rectified Striving: Heb 4:9--11, Matt 11:28--30}
papers/latex/synthesis.tex:981:\label{sec:rest}
papers/latex/synthesis.tex:984:\begin{definition}[Rest, biblical]\label{def:rest}
papers/latex/synthesis.tex:985:\emph{Rest} (Greek \emph{katapausis}, \emph{sabbatismos}) is rectified
papers/latex/synthesis.tex:992:\end{definition}
papers/latex/synthesis.tex:994:\begin{citepassage}[Heb 4:9--11, KJV]
papers/latex/synthesis.tex:995:There remaineth therefore a rest (\emph{sabbatismos}) to the people of
papers/latex/synthesis.tex:999:\end{citepassage}
papers/latex/synthesis.tex:1001:\begin{citepassage}[Matt 11:28--30, KJV]
papers/latex/synthesis.tex:1006:\end{citepassage}
papers/latex/synthesis.tex:1008:\begin{proposition}[Rest as rectified striving]
papers/latex/synthesis.tex:1009:\label{prop:rest-rectified}
papers/latex/synthesis.tex:1012:proper movement toward sanctification (\emph{progress in holiness}) and
papers/latex/synthesis.tex:1015:\end{proposition}
papers/latex/synthesis.tex:1017:\begin{proof}[Argument]
papers/latex/synthesis.tex:1022:\emph{justification}. The perfectionist's seriousness collapses
papers/latex/synthesis.tex:1028:Hebrews 4 names the structural form of that cooperation: \emph{rest},
papers/latex/synthesis.tex:1031:Matthew 11 names its lived shape: the \emph{yoke} of Christ, which
papers/latex/synthesis.tex:1034:believer's yoke is light because Christ wears it with him. \end{proof}
papers/latex/synthesis.tex:1036:\begin{remark}[Sabbath as therapy]
papers/latex/synthesis.tex:1037:The weekly Sabbath, as Brueggemann's \emph{Sabbath as Resistance}
papers/latex/synthesis.tex:1038:recovers it,\footnote{Walter Brueggemann, \emph{Sabbath as
papers/latex/synthesis.tex:1049:\end{remark}
papers/latex/synthesis.tex:1051:\begin{remark}[Rest does not mean idleness]
papers/latex/synthesis.tex:1054:ruled out by Heb 4:11 itself: ``\emph{Let us labour} therefore to
papers/latex/synthesis.tex:1055:enter into that rest.'' The labor is the labor of \emph{entering}; the
papers/latex/synthesis.tex:1059:non-anxious laboring of the saved. Owen's \emph{Mortification of
papers/latex/synthesis.tex:1060:Sin} and Newton's letters describe such laboring at length;\footnote{John
papers/latex/synthesis.tex:1061:Owen, \emph{The Mortification of Sin in Believers}; John Newton,
papers/latex/synthesis.tex:1062:\emph{Letters of John Newton}, esp.\ on growth in grace.} the
papers/latex/synthesis.tex:1065:\end{remark}
papers/latex/synthesis.tex:1068:\section{Self-Forgetfulness as the Rectified Self: Phil 2:5--11, 1 Cor 4:1--7}
papers/latex/synthesis.tex:1069:\label{sec:selfforget}
papers/latex/synthesis.tex:1076:is what Keller, drawing on Edwards's \emph{Religious Affections} and
papers/latex/synthesis.tex:1077:on a careful reading of 1 Cor 4, names \emph{self-forgetfulness}.\footnote{Timothy
papers/latex/synthesis.tex:1078:Keller, \emph{The Freedom of Self-Forgetfulness: The Path to True
papers/latex/synthesis.tex:1081:\begin{definition}[Self-forgetfulness, biblical]
papers/latex/synthesis.tex:1082:\label{def:selfforget}
papers/latex/synthesis.tex:1083:\emph{Self-forgetfulness} (cf.\ 1 Cor 4:3, ``with me it is a very small
papers/latex/synthesis.tex:1089:\end{definition}
papers/latex/synthesis.tex:1091:\begin{citepassage}[Phil 2:3--11, KJV (selected)]
papers/latex/synthesis.tex:1099:\end{citepassage}
papers/latex/synthesis.tex:1101:\begin{proposition}[Self-forgetfulness as rectified self]
papers/latex/synthesis.tex:1102:\label{prop:self-forget-rectified}
papers/latex/synthesis.tex:1108:\end{proposition}
papers/latex/synthesis.tex:1110:\begin{proof}[Argument]
papers/latex/synthesis.tex:1111:Pride, by \cref{def:triple}, is the disordered love of one's own
papers/latex/synthesis.tex:1119:4 calls indifference to ``man's judgment'' (\emph{anthr\=opin\=e
papers/latex/synthesis.tex:1120:h\=emera}). Such indifference is not callousness; it is freedom from
papers/latex/synthesis.tex:1125:not constituted itself by being served. \end{proof}
papers/latex/synthesis.tex:1127:\begin{remark}[Self-forgetfulness vs.\ self-loathing]
papers/latex/synthesis.tex:1131:pride is the cessation of contestation: \emph{a self at rest in being
papers/latex/synthesis.tex:1133:this distinction; Bonhoeffer in \emph{Life Together} adds that the
papers/latex/synthesis.tex:1138:\end{remark}
papers/latex/synthesis.tex:1141:\section{The Means of Grace as the Daily Structure of Untying}
papers/latex/synthesis.tex:1142:\label{sec:meansofgrace}
papers/latex/synthesis.tex:1148:the \emph{means of grace}---the practices through which God ordinarily
papers/latex/synthesis.tex:1160:\subsection{Word}
papers/latex/synthesis.tex:1176:\subsection{Sacrament}
papers/latex/synthesis.tex:1186:fed.\footnote{Cranmer's prayer of humble access, retained in the BCP
papers/latex/synthesis.tex:1196:\subsection{Prayer (with thanksgiving)}
papers/latex/synthesis.tex:1198:We have already named, in \cref{sec:gratitude}, the structural
papers/latex/synthesis.tex:1199:significance of \emph{thanksgiving} in Phil 4:6. We extend the
papers/latex/synthesis.tex:1204:\emph{my} will); ``give us this day our daily bread'' (not the
papers/latex/synthesis.tex:1209:\subsection{Fellowship and confession}
papers/latex/synthesis.tex:1211:Bonhoeffer's \emph{Life Together} insists that the Christian who
papers/latex/synthesis.tex:1214:self.\footnote{Dietrich Bonhoeffer, \emph{Life Together}, ch.\ 5
papers/latex/synthesis.tex:1216:the loop is broken \emph{interpersonally}: where the proud are loved
papers/latex/synthesis.tex:1222:\subsection{Sabbath, lament, gratitude practice}
papers/latex/synthesis.tex:1224:We have already discussed sabbath (\cref{sec:rest}), lament implicit
papers/latex/synthesis.tex:1225:in the discussion of Job and Lamentations (\cref{sec:hope}), and
papers/latex/synthesis.tex:1226:gratitude (\cref{sec:gratitude}). We name them here together to
papers/latex/synthesis.tex:1235:\begin{remark}[The patience of the work]
papers/latex/synthesis.tex:1237:not work magically; they work \emph{by} grace, over time. The believer
papers/latex/synthesis.tex:1247:\emph{ouk ech\=on em\=en dikaiosyn\=en}, ``not having mine own
papers/latex/synthesis.tex:1249:\end{remark}
papers/latex/synthesis.tex:1252:\section{Pastoral Cases}
papers/latex/synthesis.tex:1253:\label{sec:cases}
papers/latex/synthesis.tex:1263:\subsection{The disappointed believer (Part I, demand-expectation
papers/latex/synthesis.tex:1273:from \emph{Father of lights} to \emph{betrayer-God}.
papers/latex/synthesis.tex:1277:faith. Lewis's \emph{A Grief Observed} is therapeutically relevant:
papers/latex/synthesis.tex:1287:\subsection{The exhausted high achiever (Part II, perfectionism
papers/latex/synthesis.tex:1299:to land at the level of her self-perception: \emph{simul iustus et
papers/latex/synthesis.tex:1302:properly read (with attention to the \emph{teleios}/\emph{oiktirm\=on}
papers/latex/synthesis.tex:1311:\subsection{The accomplished elder (Part III, pride foreground)}
papers/latex/synthesis.tex:1324:in the language of \emph{moral failure}, because he has not failed
papers/latex/synthesis.tex:1326:\emph{structural dependence}: not what he has done wrong, but
papers/latex/synthesis.tex:1327:\emph{how he is holding} what he has done right. The verse is
papers/latex/synthesis.tex:1334:\subsection{The young scrupulous believer (composite of all three)}
papers/latex/synthesis.tex:1364:\begin{remark}[The non-linearity of the actual work]
papers/latex/synthesis.tex:1377:\end{remark}
papers/latex/synthesis.tex:1380:\section{Conclusion: The Kenotic Shape of Joy}
papers/latex/synthesis.tex:1381:\label{sec:conclusion}
papers/latex/synthesis.tex:1385:perfectionism are not three vices but one disorder. We showed (\cref{sec:loop}) that
papers/latex/synthesis.tex:1387:the others. We named (\cref{sec:misascriptions}) the triple
papers/latex/synthesis.tex:1389:the loop sustains. We argued (\cref{sec:faith,sec:gratitude}) that
papers/latex/synthesis.tex:1393:(\cref{sec:hope,sec:rest,sec:selfforget}) that the disordered triple
papers/latex/synthesis.tex:1395:respectively. We sketched (\cref{sec:meansofgrace}) the means of
papers/latex/synthesis.tex:1396:grace as the daily structure of untying. We illustrated (\cref{sec:cases})
papers/latex/synthesis.tex:1401:\begin{thesis}[The kenotic shape of joy]\label{thesis:kenotic}
papers/latex/synthesis.tex:1410:\end{thesis}
papers/latex/synthesis.tex:1414:made itself the center, and the center cannot bear to be the center.\footnote{Augustine, \emph{Confessions} I.1; cf.\ \emph{De Civitate
papers/latex/synthesis.tex:1419:looking down, you cannot see something that is above you.''\footnote{C.\ S.\ Lewis, \emph{Mere Christianity}, III.8.} Bonhoeffer: the
papers/latex/synthesis.tex:1420:brother who insists on his ideal of community destroys community.\footnote{Dietrich Bonhoeffer, \emph{Life Together}, ch.\ 1.} Keller:
papers/latex/synthesis.tex:1422:stopped watching itself.\footnote{Timothy Keller, \emph{The Freedom of
papers/latex/synthesis.tex:1424:underlying structural claim is true: \emph{joy is structurally
papers/latex/synthesis.tex:1432:\emph{therefore} (\(\delta\iota\grave{o}\)) God highly exalted him.
papers/latex/synthesis.tex:1440:We close with a benediction. \emph{Amor sui usque ad contemptum Dei,
papers/latex/synthesis.tex:1449:\medskip
papers/latex/synthesis.tex:1450:\noindent\hfill\emph{Veni, sancte Spiritus.}\hfill
papers/latex/synthesis.tex:1452:\bigskip
papers/latex/synthesis.tex:1455:\phantomsection
papers/latex/synthesis.tex:1456:\section*{Bibliography}
papers/latex/synthesis.tex:1457:\addcontentsline{toc}{section}{Bibliography}
papers/latex/synthesis.tex:1467:\begin{thebibliography}{99}
papers/latex/synthesis.tex:1468:\small
papers/latex/synthesis.tex:1471:\bibitem{esv} \textit{The Holy Bible}, English Standard Version. Wheaton:
papers/latex/synthesis.tex:1474:\bibitem{kjv} \textit{The Holy Bible}, King James Version. Cambridge:
papers/latex/synthesis.tex:1477:\bibitem{na28} \textit{Novum Testamentum Graece}, 28th rev.\ ed., ed.
papers/latex/synthesis.tex:1478:  B.\ Aland, K.\ Aland, J.\ Karavidopoulos, C.\ M.\ Martini, and B.\
papers/latex/synthesis.tex:1479:  M.\ Metzger. Stuttgart: Deutsche Bibelgesellschaft, 2012.
papers/latex/synthesis.tex:1481:\bibitem{bhs} \textit{Biblia Hebraica Stuttgartensia}, ed.\ K.\ Elliger
papers/latex/synthesis.tex:1482:  and W.\ Rudolph. Stuttgart: Deutsche Bibelgesellschaft, 1997.
papers/latex/synthesis.tex:1485:\bibitem{augustine-conf} Augustine of Hippo. \textit{Confessions}. Trans.\
papers/latex/synthesis.tex:1488:\bibitem{augustine-civdei} Augustine of Hippo. \textit{The City of God
papers/latex/synthesis.tex:1489:  against the Pagans} (\textit{De Civitate Dei}). Trans.\ R.\ W.\
papers/latex/synthesis.tex:1492:\bibitem{augustine-trinity} Augustine of Hippo. \textit{De Trinitate}.
papers/latex/synthesis.tex:1493:  Trans.\ Edmund Hill. Hyde Park, NY: New City Press, 1991.
papers/latex/synthesis.tex:1495:\bibitem{aquinas-summa} Thomas Aquinas. \textit{Summa Theologiae},
papers/latex/synthesis.tex:1496:  II--II, qq.\ 17--22 (on \emph{spes}); qq.\ 161--162 (on humility and
papers/latex/synthesis.tex:1497:  pride). Latin and English ed., Blackfriars. London: Eyre \&
papers/latex/synthesis.tex:1500:\bibitem{bernard-steps} Bernard of Clairvaux. \textit{The Steps of
papers/latex/synthesis.tex:1501:  Humility and Pride} (\textit{De gradibus humilitatis et superbiae}).
papers/latex/synthesis.tex:1502:  Trans.\ M.\ Ambrose Conway. Kalamazoo: Cistercian Publications, 1973.
papers/latex/synthesis.tex:1504:\bibitem{cassian-inst} John Cassian. \textit{The Institutes}. Trans.\
papers/latex/synthesis.tex:1507:\bibitem{cassian-conf} John Cassian. \textit{The Conferences}. Trans.\
papers/latex/synthesis.tex:1510:\bibitem{evagrius-prak} Evagrius Ponticus. \textit{The Praktikos and
papers/latex/synthesis.tex:1511:  Chapters on Prayer}. Trans.\ John Eudes Bamberger. Kalamazoo:
papers/latex/synthesis.tex:1514:\bibitem{gregory-moralia} Gregory the Great. \textit{Moralia in Job}.
papers/latex/synthesis.tex:1517:\bibitem{gregorynyssa-beat} Gregory of Nyssa. \textit{Homilies on the
papers/latex/synthesis.tex:1518:  Beatitudes} (\textit{De Beatitudinibus}). Trans.\ Stuart G.\ Hall.
papers/latex/synthesis.tex:1521:\bibitem{maximus-amb} Maximus the Confessor. \textit{Ambigua}. Trans.\
papers/latex/synthesis.tex:1526:\bibitem{luther-heidelberg} Martin Luther. ``Heidelberg Disputation''
papers/latex/synthesis.tex:1527:  (1518). \textit{Luther's Works}, vol.\ 31, ed.\ Harold J.\ Grimm.
papers/latex/synthesis.tex:1530:\bibitem{luther-galatians} Martin Luther. \textit{Lectures on Galatians}
papers/latex/synthesis.tex:1531:  (1535). \textit{Luther's Works}, vols.\ 26--27. St.\ Louis: Concordia,
papers/latex/synthesis.tex:1534:\bibitem{calvin-institutes} John Calvin. \textit{Institutes of the
papers/latex/synthesis.tex:1535:  Christian Religion} (1559 ed.). Trans.\ Ford Lewis Battles.
papers/latex/synthesis.tex:1538:\bibitem{cranmer-bcp} Thomas Cranmer et al. \textit{The Book of Common
papers/latex/synthesis.tex:1543:\bibitem{sibbes-bruised} Richard Sibbes. \textit{The Bruised Reed}
papers/latex/synthesis.tex:1546:\bibitem{owen-mortification} John Owen. \textit{The Mortification of
papers/latex/synthesis.tex:1547:  Sin in Believers} (1656). \textit{Works of John Owen}, vol.\ 6, ed.\
papers/latex/synthesis.tex:1548:  William H.\ Goold. Edinburgh: Banner of Truth, 1965.
papers/latex/synthesis.tex:1550:\bibitem{baxter-rest} Richard Baxter. \textit{The Saints' Everlasting
papers/latex/synthesis.tex:1553:\bibitem{rutherford-letters} Samuel Rutherford. \textit{Letters of
papers/latex/synthesis.tex:1556:\bibitem{newton-letters} John Newton. \textit{Letters of John Newton}.
papers/latex/synthesis.tex:1559:\bibitem{edwards-affections} Jonathan Edwards. \textit{A Treatise
papers/latex/synthesis.tex:1560:  Concerning Religious Affections} (1746). \textit{Works of Jonathan
papers/latex/synthesis.tex:1561:  Edwards}, vol.\ 2, ed.\ John E.\ Smith. New Haven: Yale University
papers/latex/synthesis.tex:1564:\bibitem{wesley-perfection} John Wesley. \textit{A Plain Account of
papers/latex/synthesis.tex:1565:  Christian Perfection} (1766). \textit{Works of John Wesley}, vol.\
papers/latex/synthesis.tex:1569:\bibitem{pascal-pensees} Blaise Pascal. \textit{Pens\'ees}. Trans.\
papers/latex/synthesis.tex:1570:  A.\ J.\ Krailsheimer. London: Penguin, 1995.
papers/latex/synthesis.tex:1572:\bibitem{kierkegaard-sickness} S\o ren Kierkegaard. \textit{The
papers/latex/synthesis.tex:1573:  Sickness Unto Death}. Trans.\ Howard V.\ Hong and Edna H.\ Hong.
papers/latex/synthesis.tex:1576:\bibitem{niebuhr-nature} Reinhold Niebuhr. \textit{The Nature and
papers/latex/synthesis.tex:1580:\bibitem{bonhoeffer-life} Dietrich Bonhoeffer. \textit{Life Together}.
papers/latex/synthesis.tex:1581:  Trans.\ John W.\ Doberstein. New York: Harper \& Row, 1954.
papers/latex/synthesis.tex:1583:\bibitem{bonhoeffer-cost} Dietrich Bonhoeffer. \textit{The Cost of
papers/latex/synthesis.tex:1586:\bibitem{stott-cross} John Stott. \textit{The Cross of Christ}.
papers/latex/synthesis.tex:1590:\bibitem{murray-humility} Andrew Murray. \textit{Humility: The Beauty
papers/latex/synthesis.tex:1593:\bibitem{tozer-pursuit} A.\ W.\ Tozer. \textit{The Pursuit of God}.
papers/latex/synthesis.tex:1596:\bibitem{lewis-mere} C.\ S.\ Lewis. \textit{Mere Christianity}. London:
papers/latex/synthesis.tex:1599:\bibitem{lewis-pain} C.\ S.\ Lewis. \textit{The Problem of Pain}.
papers/latex/synthesis.tex:1602:\bibitem{lewis-grief} C.\ S.\ Lewis. \textit{A Grief Observed}. London:
papers/latex/synthesis.tex:1603:  Faber \& Faber, 1961.
papers/latex/synthesis.tex:1605:\bibitem{lewis-malcolm} C.\ S.\ Lewis. \textit{Letters to Malcolm:
papers/latex/synthesis.tex:1608:\bibitem{nouwen-prodigal} Henri J.\ M.\ Nouwen. \textit{The Return of
papers/latex/synthesis.tex:1611:\bibitem{nouwen-beloved} Henri J.\ M.\ Nouwen. \textit{Life of the
papers/latex/synthesis.tex:1614:\bibitem{nouwen-inner} Henri J.\ M.\ Nouwen. \textit{The Inner Voice
papers/latex/synthesis.tex:1617:\bibitem{manning-ragamuffin} Brennan Manning. \textit{The Ragamuffin
papers/latex/synthesis.tex:1620:\bibitem{manning-abba} Brennan Manning. \textit{Abba's Child}.
papers/latex/synthesis.tex:1623:\bibitem{keller-counterfeit} Timothy Keller. \textit{Counterfeit Gods}.
papers/latex/synthesis.tex:1626:\bibitem{keller-prodigal} Timothy Keller. \textit{The Prodigal God}.
papers/latex/synthesis.tex:1629:\bibitem{keller-walking} Timothy Keller. \textit{Walking with God
papers/latex/synthesis.tex:1632:\bibitem{keller-selfforget} Timothy Keller. \textit{The Freedom of
papers/latex/synthesis.tex:1636:\bibitem{welch-people} Edward T.\ Welch. \textit{When People Are Big
papers/latex/synthesis.tex:1637:  and God Is Small}. Phillipsburg, NJ: P\&R, 1997.
papers/latex/synthesis.tex:1639:\bibitem{powlison-eyes} David Powlison. \textit{Seeing with New Eyes}.
papers/latex/synthesis.tex:1640:  Phillipsburg, NJ: P\&R, 2003.
papers/latex/synthesis.tex:1642:\bibitem{deyoung-glittering} Rebecca Konyndyk DeYoung. \textit{Glittering
papers/latex/synthesis.tex:1646:\bibitem{bridges-sins} Jerry Bridges. \textit{Respectable Sins:
papers/latex/synthesis.tex:1649:\bibitem{voskamp-thousand} Ann Voskamp. \textit{One Thousand Gifts}.
papers/latex/synthesis.tex:1652:\bibitem{brueggemann-sabbath} Walter Brueggemann. \textit{Sabbath as
papers/latex/synthesis.tex:1656:\bibitem{osborn-ocd} Ian Osborn. \textit{Can Christianity Cure
papers/latex/synthesis.tex:1661:\bibitem{hewitt-flett-1991} Hewitt, Paul L., and Gordon L.\ Flett.
papers/latex/synthesis.tex:1662:  ``Perfectionism in the Self and Social Contexts.'' \textit{Journal
papers/latex/synthesis.tex:1665:\bibitem{flett-hewitt-book} Flett, Gordon L., and Paul L.\ Hewitt,
papers/latex/synthesis.tex:1666:  eds. \textit{Perfectionism: Theory, Research, and Treatment}.
papers/latex/synthesis.tex:1669:\bibitem{frost-1990} Frost, Randy O., Patricia Marten, Cathleen Lahart,
papers/latex/synthesis.tex:1671:  \textit{Cognitive Therapy and Research} 14 (1990): 449--468.
papers/latex/synthesis.tex:1673:\bibitem{shafran-cooper-fairburn} Shafran, Roz, Zafra Cooper, and
papers/latex/synthesis.tex:1674:  Christopher G.\ Fairburn. ``Clinical Perfectionism.''
papers/latex/synthesis.tex:1675:  \textit{Behaviour Research and Therapy} 40 (2002): 773--791.
papers/latex/synthesis.tex:1677:\bibitem{curran-hill} Curran, Thomas, and Andrew P.\ Hill.
papers/latex/synthesis.tex:1678:  ``Perfectionism is Increasing Over Time.'' \textit{Psychological
papers/latex/synthesis.tex:1679:  Bulletin} 145, no.\ 4 (2019): 410--429.
papers/latex/synthesis.tex:1681:\bibitem{smith-meta} Smith, Martin M., Simon B.\ Sherry, Samantha
papers/latex/synthesis.tex:1683:  \textit{Journal of Personality} 86 (2018): 522--542.
papers/latex/synthesis.tex:1685:\bibitem{egan-wade-shafran} Egan, Sarah J., Tracey D.\ Wade, and
papers/latex/synthesis.tex:1686:  Roz Shafran. \textit{Cognitive-Behavioral Treatment of
papers/latex/synthesis.tex:1689:\bibitem{stoeber-otto} Stoeber, Joachim, and Kathleen Otto. ``Positive
papers/latex/synthesis.tex:1690:  Conceptions of Perfectionism.'' \textit{Personality and Social
papers/latex/synthesis.tex:1691:  Psychology Review} 10, no.\ 4 (2006): 295--319.
papers/latex/synthesis.tex:1693:\bibitem{tracy-robins} Tracy, Jessica L., and Richard W.\ Robins.
papers/latex/synthesis.tex:1694:  ``The Psychological Structure of Pride.'' \textit{Journal of
papers/latex/synthesis.tex:1695:  Personality and Social Psychology} 92, no.\ 3 (2007): 506--525.
papers/latex/synthesis.tex:1697:\bibitem{baumeister-self} Baumeister, Roy F., Jennifer D.\ Campbell,
papers/latex/synthesis.tex:1698:  Joachim I.\ Krueger, and Kathleen D.\ Vohs. ``Does High Self-Esteem
papers/latex/synthesis.tex:1699:  Cause Better Performance...?''  \textit{Psychological Science in the
papers/latex/synthesis.tex:1700:  Public Interest} 4, no.\ 1 (2003): 1--44.
papers/latex/synthesis.tex:1702:\bibitem{neff-2003} Neff, Kristin D. ``Self-Compassion: An Alternative
papers/latex/synthesis.tex:1704:  \textit{Self and Identity} 2, no.\ 2 (2003): 85--101.
papers/latex/synthesis.tex:1706:\bibitem{neff-2011} Neff, Kristin D. \textit{Self-Compassion: The
papers/latex/synthesis.tex:1710:\bibitem{brickman-campbell} Brickman, P., and D.\ T.\ Campbell.
papers/latex/synthesis.tex:1711:  ``Hedonic Relativism and Planning the Good Society.'' In M.\ H.\
papers/latex/synthesis.tex:1712:  Appley (Ed.), \textit{Adaptation-Level Theory} (pp.\ 287--305). New
papers/latex/synthesis.tex:1715:\bibitem{wilson-gilbert} Wilson, T.\ D., and D.\ T.\ Gilbert.
papers/latex/synthesis.tex:1716:  ``Affective Forecasting.'' \textit{Advances in Experimental Social
papers/latex/synthesis.tex:1717:  Psychology}, vol.\ 35 (pp.\ 345--411). New York: Academic Press, 2003.
papers/latex/synthesis.tex:1719:\bibitem{kahneman-tversky} Kahneman, D., and A.\ Tversky. ``Prospect
papers/latex/synthesis.tex:1720:  Theory: An Analysis of Decision under Risk.'' \textit{Econometrica}
papers/latex/synthesis.tex:1721:  47, no.\ 2 (1979): 263--291.
papers/latex/synthesis.tex:1723:\bibitem{ellis-1994} Ellis, A. \textit{Reason and Emotion in
papers/latex/synthesis.tex:1724:  Psychotherapy} (rev.\ ed.). New York: Birch Lane, 1994.
papers/latex/synthesis.tex:1726:\bibitem{beck-1976} Beck, A.\ T. \textit{Cognitive Therapy and the
papers/latex/synthesis.tex:1730:\bibitem{burns-feeling} Burns, D.\ D. \textit{Feeling Good: The New
papers/latex/synthesis.tex:1734:\bibitem{long-expectations} Matthew Long. ``Expectations: The Quiet
papers/latex/synthesis.tex:1735:  Idolatry of \enquote{Should} --- A Christian Theological Inquiry into
papers/latex/synthesis.tex:1739:\bibitem{long-perfectionism} Matthew Long. ``Perfectionism: The Refusal
papers/latex/synthesis.tex:1744:\bibitem{long-pride} Matthew Long. ``Pride: The Closed Heart ---
papers/latex/synthesis.tex:1748:\end{thebibliography}
papers/latex/synthesis.tex:1750:\end{document}

codex
The log tail is clean at the document level: no unresolved refs/cites or rerun warning, and it reports the expected 23-page PDF. I’m narrowing now to heading/bookmark-sensitive TeX and layout warnings.
exec
/usr/local/bin/zsh -lc 'rg -n "''^'"\\\\(section|subsection|subsubsection)(\\[["'^]]*'"\\])?\\{|\\\\texorpdfstring|\\\\\\\\\" papers/latex/synthesis.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 2 in 0ms:
rg: regex parse error:
    (?:^\(section|subsection|subsubsection)(\[[^]]*\])?\{|\texorpdfstring|\\)
                                                                            ^
error: unopened group

exec
/usr/local/bin/zsh -lc 'rg -n "Warning|Overfull|Underfull|Undefined|Citation|Reference|Label|Token not allowed|bookmark|rerun|There were|multiply defined" papers/latex/synthesis.log' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
594:Package: hycolor 2020-01-27 v1.10 Color options for hyperref/bookmark (HO)
675:\c@bookmark@seq@number=\count340
677:(/usr/local/texlive/2026/texmf-dist/tex/latex/rerunfilecheck/rerunfilecheck.sty
678:Package: rerunfilecheck 2025-06-21 v1.11 Rerun checks for auxiliary files (HO)
683:Package uniquecounter Info: New unique counter `rerunfilecheck' on input line 2
925:Package rerunfilecheck Info: File `synthesis.out' has not changed.
926:(rerunfilecheck)             Checksum: 74824AFD565804870F34F9A9D7CF3E8D;8751.

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.tex | sed -n '260,620p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   260	
   261	A note on publication context. This paper, with the three companion
   262	papers, is issued under the GrokRxiv preprint identifier (see the page
   263	sidebar) within the YonedaAI Research Collective. These project-specific
   264	identifiers function here in the manner of a series number; the
   265	substantive argument is independent of the publication frame, and the
   266	reader of a journal-formatted version may freely substitute conventional
   267	institutional metadata.
   268	
   269	% =====================================================================
   270	\section{Reading Parts I, II, and III Together}
   271	\label{sec:reading}
   272	% =====================================================================
   273	
   274	The companion papers are organized along independent axes. Part I traces
   275	expectations through a lexicon of hope (Hebrew \emph{q\=aw\=ah},
   276	\emph{y\=ahal}; Greek \emph{elpis}, \emph{prosdoki\'a}); Part II traces
   277	perfectionism through a lexicon of completion (Greek \emph{teleios},
   278	\emph{katartiz\=o}, \emph{teleiot\=es}; Hebrew \emph{t\=am\^im});
   279	Part III traces pride through a lexicon of altitude (Hebrew \emph{g\=a'\^on},
   280	\emph{r\^um}, \emph{g\=a\d{b}ah}; Greek \emph{hyper\=ephania},
   281	\emph{kenodoxia}, \emph{alazoneia}; Latin \emph{superbia}). Three
   282	independent vocabularies, three independent arguments.
   283	
   284	The synthesis claim is that, beneath the lexical independence, the three
   285	papers describe one structural movement of the heart. The structural
   286	movement is what Augustine calls the \emph{aversio a Deo et conversio ad
   287	se}: the will's turning away from God and turning to itself.\footnote{Augustine, \emph{De Civitate Dei} XIV.13: ``the wicked
   288	will, then, is the first evil... and that wicked will is, in a word,
   289	nothing else than a falling away from the work of God to its own works.''}
   290	The turning is one act with three faces. \emph{Toward the future}, it
   291	appears as demand-expectation: a refusal to receive what God will give,
   292	and a script for what I will accept. \emph{Toward the self}, it appears
   293	as perfectionism: a refusal to receive grace at \emph{this} level of
   294	performance, and a script for what I must achieve before I will accept
   295	myself. \emph{Toward the structure of the soul as such}, it appears as
   296	pride: a refusal of dependence as such, with everything that follows.
   297	
   298	We can summarize the three companion papers in a compressed display.
   299	
   300	\begin{definition}[The disordered triple, summary]
   301	\label{def:triple}
   302	Let \(P\), \(E\), and \(Q\) name the three disordered movements treated
   303	in Parts III, I, and II respectively:
   304	\begin{itemize}
   305	\item \(P\) (\emph{pride}, Part III) --- the disordered love of one's
   306	  own excellence, the structural refusal of dependence on God; Latin
   307	  \emph{superbia}, Greek \emph{hyper\=ephania}.
   308	\item \(E\) (\emph{demand-expectation}, Part I) --- the issuing of a
   309	  script for the future, others, and God to obey; the closed-form
   310	  counterpart of biblical hope.
   311	\item \(Q\) (\emph{perfectionism}, Part II) --- the disposition to
   312	  require flawless performance, by self or others, as a precondition for
   313	  acceptance; the structural refusal of grace at the level of the self.
   314	\end{itemize}
   315	\end{definition}
   316	
   317	The choice of \(Q\) for perfectionism, rather than the more obvious \(F\)
   318	for ``flawlessness'' or \(P_{2}\), is deliberate: it lets us reserve
   319	\(P\) for pride without subscript. The notation is heuristic, not a
   320	covert reduction of the pastoral life to symbol-pushing; it allows the
   321	relational claims that follow to be stated compactly.
   322	
   323	The three vices share four features. We list them, anticipating the
   324	arguments of the next section.
   325	
   326	\begin{enumerate}[label=(\alph*),leftmargin=2em]
   327	\item \emph{They are alike structural, not merely behavioral.} None of
   328	  the three is a particular sin in the act-list sense (a lie, a theft,
   329	  an angry word). All three are dispositional: a settled \emph{stance}
   330	  of the heart that produces particular behaviors as its symptoms.
   331	\item \emph{They are alike forms of unbelief.} Each rejects something
   332	  about who God is and what he is presently doing: pride rejects God's
   333	  sufficiency, demand-expectation rejects his providence, perfectionism
   334	  rejects his grace.
   335	\item \emph{They are alike disguised in piety.} Each presents itself in
   336	  religious dress. The proud heart can call its pride zeal; the
   337	  expectant heart can call its demands faith; the perfectionist can
   338	  call his anxiety holiness. The disguise is part of the structure:
   339	  if the disorder were transparently disordered, it would be too
   340	  obviously self-defeating to persist.
   341	\item \emph{They are alike opaque to the host.} ``The pride of thine
   342	  heart hath deceived thee'' (Obad 1:3). All three vices have, as part
   343	  of their structure, a tendency to hide from the one in whom they
   344	  reside. They are therefore corrected not chiefly by introspection but
   345	  by the external word of Scripture and by the ministry of the body
   346	  of Christ in confession and friendship.
   347	\end{enumerate}
   348	
   349	These four features are what allow the three vices to compose into one
   350	disorder. If they were merely behavioral, they could be enumerated and
   351	treated separately; if they were not all forms of unbelief, they would
   352	not all yield to faith; if they were not all disguised in piety, they
   353	would not require the gospel to expose them; if they were not all
   354	opaque, they would not require an outside word.
   355	
   356	\begin{remark}[The grain of the tradition]
   357	The Christian tradition's habit of speaking of \emph{the} sin (singular),
   358	even where it enumerates seven or eight \emph{logismoi}, reflects the
   359	same intuition. Cassian's eight thoughts and Gregory's seven sins do not
   360	deny their interrelation; they catalogue manifestations of the one
   361	\emph{aversio}. Our synthesis stands, in this respect, in the line of
   362	Augustine, Aquinas (who roots every sin in a turning toward a finite
   363	good as if it were the supreme good), and Bernard of Clairvaux.\footnote{Aquinas, \emph{Summa Theologiae}
   364	II--II q.\ 162 a.\ 7: pride is, in a sense, the root of every sin
   365	because every sin involves a preference for one's own will above God's.
   366	Bernard, \emph{De gradibus humilitatis et superbiae}, charts twelve
   367	descending steps of pride, each of which is recognizably a movement of
   368	the same disorder rather than a new vice.}
   369	\end{remark}
   370	
   371	% =====================================================================
   372	\section[The Closed Loop: Pride to Expectation to Perfectionism to Pride]%
   373	{The Closed Loop: Pride \texorpdfstring{$\to$}{->} Expectation \texorpdfstring{$\to$}{->} Perfectionism \texorpdfstring{$\to$}{->} Pride}
   374	\label{sec:loop}
   375	% =====================================================================
   376	
   377	We now argue \cref{thesis:loop} in detail. The argument has three
   378	moments, each of which displays one of the three implications, and a
   379	fourth which displays the closure.
   380	
   381	\subsection{Pride generates expectations}
   382	
   383	\begin{proposition}[\(P \Rightarrow E\)]\label{prop:p-implies-e}
   384	Pride, defined as the structural refusal of dependence on God,
   385	generates demand-expectation as its native output toward the future
   386	and toward others.
   387	\end{proposition}
   388	
   389	\begin{proof}[Argument]
   390	The proud heart, by definition, occupies the position that belongs to
   391	God: it is the author of its own life, the proper recipient of life's
   392	goods, and the arbiter of how things should go. Each of these
   393	self-arrogations has a future-directed entailment. \emph{If I am the
   394	author}, my plot must be respected. \emph{If I am the proper
   395	recipient}, my account must be paid. \emph{If I am the arbiter}, my
   396	verdict must hold. The future is therefore not received from God but
   397	specified by me, with God, providence, and others as the actors expected
   398	to perform on cue. This is the formal structure of demand-expectation,
   399	which Part I distinguishes from biblical hope by its closure: it does
   400	not say ``whatever you give, Lord, will be good,'' but ``\(X\) had
   401	better come, and on \(t\),'' where \(X\) and \(t\) are specified in
   402	advance. The script is the daily output of the prideful self-arrogation.
   403	James 4:13--16 makes the structural point: ``Go to now, ye that say,
   404	To day or to morrow we will go into such a city, and continue there a
   405	year, and buy and sell, and get gain... ye rejoice in your boastings:
   406	all such rejoicing is evil.'' The boast and the script are the same
   407	thing. Hence \(P \Rightarrow E\). \end{proof}
   408	
   409	The proposition has the converse direction as a partial corollary:
   410	where demand-expectations are operative, some structural pride is at
   411	work, even if the host has never described himself as proud. This is
   412	the diagnostic value of unmet expectation that Keller emphasizes in
   413	\emph{Counterfeit Gods}: ``Every disappointment is a window onto an
   414	idol.''\footnote{Timothy Keller, \emph{Counterfeit Gods}, ch.\ 1.} The
   415	window opens, on Keller's analysis, onto a finite good treated as if it
   416	were the supreme good; on our analysis, the same window opens onto the
   417	prideful self-arrogation that licensed the treatment.
   418	
   419	\begin{remark}[Pride and entitlement]
   420	The contemporary moral vocabulary of ``entitlement'' tracks this
   421	proposition closely, though without its theological depth. The
   422	psychologically entitled self is the prideful self in its forensic
   423	posture: it grades reality, others, and God against an interior contract
   424	which only it has signed. The Christian diagnosis goes deeper than the
   425	psychological one because it identifies the contract's signatory, not
   426	merely its breach.
   427	\end{remark}
   428	
   429	\subsection{Expectations beget perfectionism}
   430	
   431	\begin{proposition}[\(E \Rightarrow Q\)]\label{prop:e-implies-q}
   432	Demand-expectation, when its scope is turned upon the self, produces
   433	perfectionism: an absolutized expectation of flawless self-performance.
   434	\end{proposition}
   435	
   436	\begin{proof}[Argument]
   437	Demand-expectation has, in principle, three possible objects: the
   438	unfolding of providence, the behavior of others, and one's own
   439	performance. The first two cases produce, respectively, what Lewis in
   440	\emph{A Grief Observed} calls the ``cheated child'' posture toward God,
   441	and what most marriages and friendships discover sooner or later as
   442	chronic disappointment with the other. The third case is structurally
   443	peculiar. When the script's protagonist is also its scriptwriter, an
   444	absolutization occurs: every failure of performance is also a failure of
   445	the entire production. The performer cannot be detached from the
   446	performance; the verdict on the work \emph{is} the verdict on the self.
   447	This is precisely the constitutive feature of clinical
   448	perfectionism---the \emph{contingency of self-worth on flawlessness}---which
   449	the Hewitt and Flett, Frost, and Shafran literatures
   450	identify.\footnote{Hewitt and Flett, ``Perfectionism in the Self and
   451	Social Contexts'' (1991); Frost et al., ``The Dimensions of
   452	Perfectionism'' (1990); Shafran, Cooper, and Fairburn, ``Clinical
   453	Perfectionism'' (2002). See Part II for the full discussion.} What the
   454	clinical literature names as a cognitive structure, the theological
   455	analysis names as the absolutized self-directed form of demand-expectation.
   456	Hence \(E \Rightarrow Q\) where the object of \(E\) is the self.
   457	\end{proof}
   458	
   459	\begin{remark}[Why ``socially-prescribed'' perfectionism is so
   460	correlated with depression]
   461	The clinical finding that ``socially-prescribed'' perfectionism (the
   462	belief that \emph{others} require flawlessness of you) correlates more
   463	strongly with depression and suicidality than self-oriented
   464	perfectionism\footnote{Hewitt and Flett, op.\ cit.; Smith, Sherry, Chen
   465	et al., ``The Perniciousness of Perfectionism'' (2018), find a robust
   466	longitudinal association.} fits the present analysis: socially-prescribed
   467	perfectionism is the case where the script the self attributes to
   468	\emph{others} (or to God, or to society) has been internalized as the
   469	condition of acceptance. The host carries an exterior script as if it
   470	were his own. The depressive collapse is the collapse of a self that has
   471	no place to stand outside the script, because every available standing
   472	ground has been mortgaged to the script's verdict.
   473	\end{remark}
   474	
   475	\subsection{Perfectionism is religious pride}
   476	
   477	\begin{proposition}[\(Q \Rightarrow P\)]\label{prop:q-implies-p}
   478	Perfectionism is, structurally, a form of pride. It is the refusal to
   479	receive the verdict of justification by faith \emph{in this moment, on
   480	this performance}, and to insist instead that one's standing must be
   481	earned, by oneself, today.
   482	\end{proposition}
   483	
   484	\begin{proof}[Argument]
   485	Pride, in the technical sense (Part III), is the disordered love of
   486	one's own excellence: the will's settled preference for occupying the
   487	position of self-sufficiency rather than receiving life from God. The
   488	perfectionist's silent confession---\emph{If I just try harder, God will
   489	love me more}---is the formal expression of that preference at the
   490	level of justification. It refuses, at \emph{this} location of the soul,
   491	the imputed righteousness of Christ (2 Cor 5:21) and reasserts the
   492	project of \emph{having mine own righteousness, which is of the law}
   493	(Phil 3:9). Niebuhr identifies the move with precision: he calls it
   494	\emph{spiritual pride}, the most dangerous variety because invisible to
   495	its host.\footnote{Niebuhr, \emph{The Nature and Destiny of Man}, vol.\ 1,
   496	ch.\ 7. Lewis makes the same diagnosis in \emph{Mere Christianity}
   497	III.8: pride enters Christianity ``in the very middle of religious life.''}
   498	The disguise is, structurally, what makes the disorder
   499	durable: a perfectionist whose conscience accuses him of pride takes
   500	that accusation as further evidence that he is not yet trying hard
   501	enough, and the redoubled effort is itself the prideful refusal to
   502	receive. Hence \(Q \Rightarrow P\). \end{proof}
   503	
   504	\subsection{Closure of the loop}
   505	
   506	\begin{proposition}[The closed loop]\label{prop:closed-loop}
   507	\(P \Rightarrow E \Rightarrow Q \Rightarrow P\). The three implications
   508	together form a cycle. Pride generates demand-expectation;
   509	demand-expectation, turned upon the self, generates perfectionism;
   510	perfectionism, structurally, is religious pride.
   511	\end{proposition}
   512	
   513	\begin{proof}[Argument]
   514	By \cref{prop:p-implies-e,prop:e-implies-q,prop:q-implies-p}.
   515	\end{proof}
   516	
   517	The closure has practical consequences. A direct attack on any single
   518	member of the triple tends to fail, because the unconverted other two
   519	quickly reproduce the conquered one. The perfectionist who relinquishes
   520	his harshness toward himself often discovers that his expectations of
   521	others harden in compensation; the proud man who chastens his
   522	expectations finds his perfectionism intensify; the disappointed lover
   523	of God who relinquishes his demand-expectation often acquires a new
   524	form of religious pride about how thoroughly he has now relinquished it.
   525	The loop reproduces.
   526	
   527	What the loop cannot survive is a remedy adequate to all three at once.
   528	That is the burden of \cref{sec:faith,sec:gratitude}: faith and
   529	gratitude, severally and together, address the loop at the level of
   530	its structure rather than at the level of any one of its three faces.
   531	
   532	\begin{remark}[Why \emph{both} faith and gratitude are required]
   533	A first attempt at remedy might propose that faith alone, since pride
   534	is the root, would suffice. The proposal underestimates the
   535	\emph{phenomenology} of the loop. Faith breaks pride at its root by
   536	relocating self-confidence onto God's character. But the proud heart
   537	can entertain a doctrine of justification by faith with the proudest
   538	possible posture: assured, instructed, theologically tidy, and inwardly
   539	unyielding. Without gratitude, the doctrine becomes another script
   540	graded against reality. Gratitude is the responding organ that prevents
   541	faith from calcifying into a new entitlement. Conversely, gratitude
   542	without faith decays into sentimental piety: a thankfulness for
   543	particular gifts unaccompanied by a stable relocation of confidence
   544	onto the Giver. The two are reciprocal and irreducible.
   545	\end{remark}
   546	
   547	% =====================================================================
   548	\section[Three Misascriptions: God-the-Employer, God-the-Betrayer, God-the-Conditional-Father]%
   549	{Three Misascriptions: God-the-Employer, God-the-Betrayer, God-the-Conditional-Father}
   550	\label{sec:misascriptions}
   551	% =====================================================================
   552	
   553	The three vices do not merely fail to receive God; they actively
   554	\emph{misascribe} him. Each one supplies a distorted picture of who God
   555	is, what he is doing, and on what terms he is to be approached. The
   556	present section names the three misascriptions, traces their scriptural
   557	correctives, and shows that the three are not arbitrary distortions but
   558	the precise pictures of God which the three vices require in order to
   559	remain plausible to their host.
   560	
   561	\subsection{Pride and the misascription of character: God-the-Employer}
   562	
   563	The proud heart cannot bear a God who is purely gift. It can bear a God
   564	who is just; it can bear a God who is fair; it can bear, even, a
   565	demanding God---so long as the demand is the kind one might in
   566	principle satisfy. What it cannot bear is a God whose love precedes
   567	performance. The God of pride is therefore the \emph{employer-God}: a
   568	contract-issuing, performance-evaluating, wage-paying figure for whom
   569	piety is the day's work and salvation the day's pay.
   570	
   571	The Pharisee of Luke 18:9--14 prays in this register: ``God, I thank
   572	thee, that I am not as other men are.'' The thanksgiving has the form
   573	of a payslip---an itemization of contributions delivered to a God
   574	imagined as the auditor of the contributing. Jesus' diagnosis is
   575	sharp: the Pharisee \emph{prays with himself} (\emph{pros heauton}, v.
   576	11)---his prayer never reaches God because it is, structurally, a
   577	report he is delivering to himself in God's name. Religious pride
   578	\emph{cannot} pray, because it has misidentified the One to whom prayer
   579	is addressed.
   580	
   581	The scriptural correction comes in 1 Cor 4:7: ``what hast thou that
   582	thou didst not receive? now if thou didst receive it, why dost thou
   583	glory, as if thou hadst not received it?'' The verse does not abolish
   584	contribution; it abolishes the employer-image. Everything that the
   585	proud heart imagines as its contribution is itself a gift that arrived
   586	in the contributor's hand before he ever raised it. Augustine's
   587	favorite verse against pride is Augustine's favorite verse precisely
   588	because it dissolves the contract image at its root.\footnote{Augustine
   589	returns to 1 Cor 4:7 in \emph{De Praedestinatione Sanctorum} 3.7;
   590	\emph{Retractiones} II.1; and elsewhere; see also \emph{Confessions} X
   591	on the difficulty of receiving even one's own virtues as gifts.}
   592	
   593	\subsection{Demand-expectation and the misascription of providence:
   594	God-the-Betrayer}
   595	
   596	The expectant heart cannot bear a providence whose timing and shape
   597	are not its own. It can bear suffering; it can bear delay; what it
   598	cannot bear is the structural fact that what God will give is not
   599	specified in advance by what one has demanded. The God of
   600	demand-expectation is therefore the \emph{betrayer-God}: a figure who
   601	``promised'' the script and is now failing to deliver. Every unmet
   602	expectation is read as a betrayal, and the cumulative effect across
   603	years is the corrosion of trust which Lewis describes in \emph{A Grief
   604	Observed} with painful candor: ``Not that I am (I think) in much danger
   605	of ceasing to believe in God. The real danger is of coming to believe
   606	such dreadful things about Him.''\footnote{C.\ S.\ Lewis, \emph{A Grief
   607	Observed}, ch.\ 1.} Lewis's point is that he never wrote a contract
   608	with God specifying that his wife would not die of cancer. But he had
   609	nonetheless been operating, for decades, with such a contract in his
   610	heart, and the contract's breach is what produced the temptation to
   611	``believe such dreadful things about Him.''
   612	
   613	The scriptural correction is Lamentations 3:21--26 and Habakkuk
   614	3:17--18. Lamentations: ``This I recall to my mind, therefore have I
   615	hope. It is of the LORD's mercies that we are not consumed... It is
   616	good that a man should both hope and quietly wait for the salvation of
   617	the LORD.'' Habakkuk: ``Although the fig tree shall not blossom...
   618	yet I will rejoice in the LORD.'' In each case, the heart is brought
   619	back from a contract-image of providence to a covenant-image: God's
   620	faithfulness is read off his character, not off the present cash-out of

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.tex | sed -n '620,980p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   620	faithfulness is read off his character, not off the present cash-out of
   621	the script. James 1:13--17 makes the same correction in epistolary
   622	form: ``Every good gift and every perfect gift is from above, and
   623	cometh down from the Father of lights.'' The implicit polemic is
   624	against the betrayer-image: bad gifts are not from him, and good gifts
   625	are not extortable from him. He is the \emph{Father of lights} (i.e.,
   626	of the heavenly bodies whose stable order is itself a sign of his
   627	faithfulness), with whom is ``no variableness, neither shadow of
   628	turning'' (Jas 1:17).
   629	
   630	\subsection{Perfectionism and the misascription of grace:
   631	God-the-Conditional-Father}
   632	
   633	The perfectionist heart cannot bear a Father whose love is not
   634	conditioned on performance. It can bear judgment; it can bear
   635	demand; what it cannot bear is the structural fact that the Father's
   636	love precedes the child's record. The God of perfectionism is
   637	therefore the \emph{conditional-Father-God}: a Father whose love must be
   638	earned each day, whose smile is contingent on a present performance
   639	that has not yet failed, and whose displeasure must be feared at the
   640	fall of every sparrow. The condition is the wedge between the
   641	perfectionist and the gospel; even when the gospel is preached to him
   642	directly, he hears it as another performance demand: ``yes, I am
   643	saved by grace; therefore I had better be sure I am
   644	\emph{adequately} grateful, \emph{adequately} repentant,
   645	\emph{adequately} living up to the grace.'' The condition migrates
   646	from the law into the gospel, and the gospel is rendered another law.
   647	
   648	The scriptural correction is Rom 5:6--8: ``while we were yet sinners,
   649	Christ died for us.'' The verse stages a confrontation that the
   650	perfectionist's misascription cannot survive. The cross presupposes the
   651	\emph{absence} of the very performance the perfectionist is trying to
   652	deliver. The cross is not the conclusion of a satisfactory
   653	performance; it is the gift given before the performance ever
   654	began.\footnote{Brennan Manning's expression in \emph{The Ragamuffin
   655	Gospel} is canonical: ``My deepest awareness of myself is that I am
   656	deeply loved by Jesus Christ and I have done nothing to earn it or
   657	deserve it.''} Luke 15's prodigal narrative makes the same point in
   658	parable form: the father runs while the son is yet a great way off (v.\
   659	20). The running father is the death of the conditional-Father image.
   660	He does not ``wait to see whether the son will perform.'' He runs.
   661	
   662	\subsection{The triple misascription as a single false god}
   663	
   664	A pastorally-important observation closes the section. The three
   665	misascriptions---employer, betrayer, conditional Father---are not
   666	three separate idols. They are three faces of a single false god. The
   667	god of the loop is the \emph{contract god}: a deity related to
   668	believers by a contract whose terms the believer has implicitly drafted
   669	and whose performance the believer is implicitly auditing. Pride is
   670	the contract's subject (``\emph{I} contracted, \emph{I} am the active
   671	party''); demand-expectation is the contract's predicate (``\emph{thus}
   672	will the future go''); perfectionism is the contract's reflexive form
   673	(``\emph{I myself} am one of the deliverables''). To dismantle any one
   674	of the three is to dismantle a face of the contract; to dismantle the
   675	contract itself is the work of faith and gratitude.
   676	
   677	\begin{thesis}[The triple misascription]\label{thesis:misascription}
   678	Pride misascribes God's character (he becomes my employer, my judge,
   679	my cosmic vending machine). Demand-expectation misascribes his
   680	providence (every unmet expectation is read as betrayal).
   681	Perfectionism misascribes his grace (it treats grace as conditional on
   682	performance). All three are forms of unbelief about who God is. All
   683	three are addressed by the gospel's structural correction in the
   684	character, providence, and grace of the Triune God.
   685	\end{thesis}
   686	
   687	% =====================================================================
   688	\section{Faith as the Receiving Organ: Phil 3:8--9, Heb 11:1}
   689	\label{sec:faith}
   690	% =====================================================================
   691	
   692	We turn now to the dual antidote. Faith is treated in this section,
   693	gratitude in the next, and the three rectified counterparts (hope,
   694	rest, self-forgetfulness) in the three sections following.
   695	
   696	The Christian tradition has consistently described faith with a verb
   697	(\emph{credere}) before a noun, and with an object (\emph{in deum})
   698	before a content (\emph{deo}). To be faith, the act must be directed,
   699	and its direction is what determines its character. Faith \emph{in
   700	itself}---in one's own faithfulness, one's own assurance, one's own
   701	right doctrine---is not the faith the New Testament names. Faith in
   702	\emph{God}, and specifically in the God who has spoken and acted in
   703	Christ, is.
   704	
   705	\begin{definition}[Faith, biblical]\label{def:faith}
   706	\emph{Faith} (Greek \emph{pistis}) is the receiving organ of the
   707	gospel: the active relocation of self-confidence onto the character of
   708	God, the promises of God, and the imputed righteousness of Christ.
   709	Hebrews 11:1 names its formal structure (``the substance of things hoped
   710	for, the evidence of things not seen''); Phil 3:8--9 names its
   711	material content (``not having mine own righteousness... but that
   712	which is through the faith of Christ'').
   713	\end{definition}
   714	
   715	We argue that faith, so defined, is the sufficient address to pride at
   716	its root. The argument runs as follows.
   717	
   718	\begin{proposition}[Faith breaks pride]\label{prop:faith-breaks-pride}
   719	Faith, by relocating self-confidence onto God's character and Christ's
   720	righteousness, breaks pride at its structural root.
   721	\end{proposition}
   722	
   723	\begin{proof}[Argument]
   724	Pride, by \cref{def:triple}, is the disordered love of one's own
   725	excellence: the will's settled preference for self-sufficiency. Faith,
   726	by \cref{def:faith}, is the active relocation of confidence from the
   727	self to God in Christ. Where faith is operative, the self does not
   728	cease to act, but it acts \emph{from} an already-given righteousness
   729	rather than \emph{toward} a yet-to-be-secured righteousness. The
   730	structural posture of self-sufficiency is replaced by the structural
   731	posture of dependence. Pride is therefore not merely repressed but
   732	displaced: the energy that had been directed toward securing the self's
   733	excellence is freed for love of God and neighbor (Gal 5:6, ``faith
   734	which worketh by love''). \end{proof}
   735	
   736	The proposition is one form of the Reformation's central claim that
   737	justification by faith alone is the death-blow to pride. Luther in the
   738	\emph{Heidelberg Disputation} (theses 19--22) makes the point in his
   739	own register: the theologian of glory calls evil good and good evil;
   740	the theologian of the cross calls the thing what it is. The
   741	\emph{theologia crucis} is the structural humiliation of pride
   742	because it relocates ``glory'' to a place---the cross---where the
   743	proud heart cannot follow without ceasing to be
   744	proud.\footnote{Luther, \emph{Heidelberg Disputation} (1518), theses
   745	19--22; Calvin, \emph{Institutes} III.11--14, on justification as a
   746	forensic act founded on Christ's imputed righteousness, not on the
   747	believer's progress in sanctification.}
   748	
   749	\begin{remark}[Faith and the loop]
   750	Why does faith, addressing pride, suffice to address all three members
   751	of the loop? Because, as \cref{prop:closed-loop} establishes, the
   752	loop is closed: every face of the loop is sustained, in part, by the
   753	prideful self-arrogation. To break that arrogation is to undermine
   754	the loop's reproduction. But faith is not, on its own, the sufficient
   755	phenomenological remedy: the proud heart can entertain a faith
   756	proposition with maximal pride. The companion organ---gratitude---is
   757	required to convert the propositional faith into a stance.
   758	\end{remark}
   759	
   760	The argument has a Christological depth that should not be missed.
   761	Faith's object is not a generic divine character but the specific
   762	character of God revealed in Christ, and especially in the cross.
   763	Phil 2:5--11---the kenosis hymn, the central passage of Part III---is
   764	not a footnote to the doctrine of justification; it is its
   765	structural ground. The God in whom faith is to be placed is the God
   766	who, ``being in the form of God, thought it not robbery to be equal
   767	with God: but made himself of no reputation.'' Faith in such a God
   768	cannot be a posture of pride: the very act of faith assents to the
   769	non-grasping shape of the God who is its object. Hence the proposition
   770	that faith breaks pride is, at depth, the proposition that
   771	participation in Christ's kenosis (by faith) breaks the
   772	\emph{aversio} (which is pride's structural shape).
   773	
   774	\begin{citepassage}[Phil 3:8--9, KJV]
   775	Yea doubtless, and I count all things but loss for the excellency of
   776	the knowledge of Christ Jesus my Lord: for whom I have suffered the
   777	loss of all things, and do count them but dung, that I may win Christ,
   778	and be found in him, not having mine own righteousness, which is of the
   779	law, but that which is through the faith of Christ, the righteousness
   780	which is of God by faith.
   781	\end{citepassage}
   782	
   783	The Pauline cadence---\emph{ouk ech\=on em\=en dikaiosyn\=en}, ``not
   784	having mine own righteousness''---is the formal renunciation of the
   785	performance the perfectionist is trying to deliver, the entitlement
   786	the demand-expectant heart is trying to extract, and the
   787	self-sufficiency the proud heart is trying to maintain. All three
   788	disorders share the same enemy in this verse, because the verse
   789	addresses the structure all three share.
   790	
   791	% =====================================================================
   792	\section[Gratitude as the Responding Organ: James 1:17, 1 Thess 5:18, Phil 4:6]%
   793	{Gratitude as the Responding Organ: James 1:17, 1 Thess 5:18, Phil 4:6}
   794	\label{sec:gratitude}
   795	% =====================================================================
   796	
   797	If faith is the receiving organ, gratitude is the responding organ.
   798	Faith looks to God in Christ as the source; gratitude turns over each
   799	particular gift in the hand and names it as gift. Without gratitude,
   800	faith calcifies into a doctrinal abstraction; without faith, gratitude
   801	decays into a sentimental relation to one's own circumstances. The
   802	two together compose what we will call the \emph{eucharistic shape} of
   803	the rectified soul.
   804	
   805	\begin{definition}[Gratitude, biblical]\label{def:gratitude}
   806	\emph{Gratitude} (Greek \emph{eucharistia}) is the responding organ of
   807	the gospel-shaped soul: the disposition that receives each particular
   808	good as a gift from the Father of lights (Jas 1:17), gives thanks in
   809	all things (1 Thess 5:18), and folds requests into a posture of
   810	already-given thanks (Phil 4:6).
   811	\end{definition}
   812	
   813	\begin{proposition}[Gratitude breaks demand-expectation]
   814	\label{prop:gratitude-breaks-expectation}
   815	Gratitude, by treating life as gift rather than payout, breaks the
   816	demand-form of expectation at its root, leaving the hope-form intact.
   817	\end{proposition}
   818	
   819	\begin{proof}[Argument]
   820	Demand-expectation, by \cref{def:triple}, is the closed-form script
   821	the proud heart hands to reality. Gratitude, by \cref{def:gratitude},
   822	treats every actual outcome as a gift from a Father to be received.
   823	The two stances are formally incompatible: a gift cannot be \emph{both}
   824	extracted (under contract) \emph{and} received (under love); the
   825	mode of reception that constitutes gratitude requires the absence of
   826	the contract that constitutes demand-expectation. Hence the practice
   827	of gratitude empties the demand-form of expectation, leaving the
   828	hope-form---open, trusting, oriented to God's character rather than to
   829	the script's terms---to grow in the space gratitude has cleared.
   830	\end{proof}
   831	
   832	\begin{citepassage}[Phil 4:6--7, KJV]
   833	Be careful for nothing; but in every thing by prayer and supplication
   834	\emph{with thanksgiving} let your requests be made known unto God. And
   835	the peace of God, which passeth all understanding, shall keep your
   836	hearts and minds through Christ Jesus.
   837	\end{citepassage}
   838	
   839	The phrase \emph{with thanksgiving} (\emph{meta eucharistias}) is
   840	load-bearing. Petition without thanksgiving is the prayer the proud
   841	heart can already utter: it is the contractual demand in liturgical
   842	dress. Petition \emph{with thanksgiving} is the prayer the
   843	gospel-shaped soul utters: it asks specifically while already receiving
   844	generally. The peace it produces---\(\eta\, \epsilon\iota\rho\eta\nu\eta\,
   845	\tau\hat{o}\hat{u}\, \theta\epsilon\hat{o}\hat{u}\)---is structurally
   846	unavailable to the prayer that lacks the eucharistic phrase, because
   847	the contractual prayer cannot rest until the contract is performed.
   848	
   849	\begin{remark}[Gratitude as discipline, not affect]
   850	A common misunderstanding treats gratitude as the warm feeling that
   851	follows pleasant outcomes. The biblical sense is more demanding.
   852	``In every thing give thanks: for this is the will of God in Christ
   853	Jesus concerning you'' (1 Thess 5:18). The thanksgiving named here is
   854	not a pleasant feeling but a willed practice: a disciplined naming of
   855	particular goods received, undertaken even (especially) when the
   856	heart's first instinct is to grieve or to grumble. Patristic and
   857	Puritan spirituality prescribed it as such, and Voskamp's
   858	contemporary recovery of the practice (\emph{One Thousand Gifts})
   859	relocates it for the post-evangelical reader.\footnote{Ann Voskamp,
   860	\emph{One Thousand Gifts}; cf.\ also Lewis, \emph{Letters to Malcolm},
   861	on praise as the ``inner health made audible.''}
   862	\end{remark}
   863	
   864	\begin{proposition}[Gratitude indirectly addresses pride]
   865	\label{prop:gratitude-and-pride}
   866	Gratitude, while addressing demand-expectation directly, also addresses
   867	pride indirectly through the same structural movement: it relocates
   868	each particular good from the column of one's own contributions to the
   869	column of received gifts (1 Cor 4:7).
   870	\end{proposition}
   871	
   872	\begin{proof}[Argument]
   873	Pride sustains itself, in part, by an interior accountancy that lists
   874	particular goods (skill, success, virtue, opportunity) as outputs of
   875	the self. Gratitude, practiced as a discipline of explicit naming
   876	(\emph{naming this good as a gift, today, before God}), reverses each
   877	such listing, item by item. ``What hast thou that thou didst not
   878	receive?'' (1 Cor 4:7) is the interrogative form of the gratitude
   879	practice: every item the proud accountant claims as a contribution is
   880	exposed, by a single question, as an inheritance. The accountancy
   881	does not survive the systematic application of the question. Hence
   882	gratitude's structural address to demand-expectation is, at the same
   883	time, an indirect address to pride. \end{proof}
   884	
   885	The dual address is why gratitude and faith function as the
   886	\emph{double} antidote, not as a sum of two unrelated remedies.
   887	Gratitude attacks the demand-script that perpetuates pride toward
   888	the future; faith attacks the prideful self-arrogation that supports
   889	the script. Each presupposes the other to remain itself. A faith that
   890	does not give thanks is not yet faith; a gratitude that does not look
   891	to God in Christ is not yet biblical gratitude. The two are mutually
   892	reciprocal.
   893	
   894	% =====================================================================
   895	\section{Hope as the Rectified Expectation: Rom 5:3--5, Rom 8, 1 Pet 1:3--9}
   896	\label{sec:hope}
   897	% =====================================================================
   898	
   899	We turn now to the three rectified counterparts. The disordered triple
   900	is not abolished by faith and gratitude; it is rectified into its
   901	proper counterpart. Demand-expectation is rectified into hope;
   902	perfectionism into rest; pride into self-forgetfulness. Each rectification
   903	preserves what was good in the original disordered movement (the
   904	human's necessary forward orientation toward the future, his necessary
   905	orientation toward holiness, his necessary self-awareness) and
   906	re-aims it onto its proper object.
   907	
   908	\begin{definition}[Hope, biblical]\label{def:hope}
   909	\emph{Hope} (Greek \emph{elpis}) is rectified expectation: a confident
   910	forward orientation \emph{anchored in God's character and promises},
   911	open in form (it does not specify in advance what God must do), and
   912	patient in tribulation (Rom 5:3--5; 8:24--25). Hope receives a future
   913	from God; demand-expectation issues a script for God to obey.
   914	\end{definition}
   915	
   916	\begin{citepassage}[Rom 5:3--5, KJV]
   917	And not only so, but we glory in tribulations also: knowing that
   918	tribulation worketh patience; and patience, experience; and experience,
   919	hope: and hope maketh not ashamed; because the love of God is shed
   920	abroad in our hearts by the Holy Ghost which is given unto us.
   921	\end{citepassage}
   922	
   923	Two features of the Roman \emph{ladder of hope} should be noted. First,
   924	the upward direction is counter-intuitive. Tribulation does not, on
   925	the demand-expectation analysis, work hope; it works disappointment.
   926	The disappointment is real, and Paul does not deny it. But the
   927	\emph{patience} that tribulation works is the slow loosening of the
   928	script's grip; the \emph{experience} (\emph{dokim\=e}, ``proven
   929	character'') is the recognition, after such loosening, that the
   930	self can survive the script's failure; and \emph{hope} is the
   931	forward-looking confidence that emerges from such recognition,
   932	because the self has discovered that its standing is not, after all,
   933	the script. Second, the ladder's grounding is Trinitarian: ``the
   934	love of God is shed abroad in our hearts by the Holy Ghost.''
   935	Hope is not a temperament; it is a fruit of the Spirit's
   936	indwelling, working through the providential discipline of
   937	tribulation, on the basis of the love of the Father given in
   938	the Son.
   939	
   940	\begin{proposition}[Hope as rectified expectation]
   941	\label{prop:hope-rectified}
   942	Where faith and gratitude are operative, demand-expectation is
   943	rectified, not abolished, into hope. The rectification preserves the
   944	human's forward orientation toward the future and re-aims it onto
   945	the character of God.
   946	\end{proposition}
   947	
   948	\begin{proof}[Argument]
   949	The forward orientation of the soul is constitutive: a human being is,
   950	in Heidegger's overworked phrase, a being-toward; in Augustine's
   951	better phrase, a being whose heart is restless until it rests in
   952	God.\footnote{Augustine, \emph{Confessions} I.1: ``Thou hast made us
   953	for thyself, O Lord, and our heart is restless, until it repose in
   954	thee.''} The forward orientation cannot be neutralized; what can be
   955	re-aimed is its object. Faith and gratitude jointly re-aim it: faith
   956	fixes its object on God's character, gratitude fixes its mode on
   957	reception. The result is what Paul calls \emph{elpis}: an orientation
   958	toward a future not specified by my script but promised by God's
   959	character. Romans 5:3--5 names the path of the rectification (through
   960	tribulation); Romans 8 names its eschatological scope (``we are
   961	saved by hope... we with patience wait for it''); 1 Peter 1:3--9
   962	names its joy (``rejoice with joy unspeakable and full of glory'') in
   963	the midst of present trial. \end{proof}
   964	
   965	\begin{remark}[Hope vs.\ optimism]
   966	Christian hope is not optimism. Optimism is the disposition to expect
   967	favorable outcomes on the basis of trends or temperaments; it is
   968	falsified by sufficient unfavorable outcomes. Hope is the disposition
   969	to expect God's faithful action on the basis of his character; it is
   970	not falsified by unfavorable outcomes, because its object is not a
   971	particular outcome but the agent who governs the outcomes. Habakkuk
   972	3:17--18 enacts the distinction: ``Although the fig tree shall not
   973	blossom...''---a comprehensive failure of every favorable
   974	trend---``\emph{yet} I will rejoice in the LORD.'' The conjunction
   975	\emph{yet} is the hinge between optimism (which would have been
   976	falsified by the comprehensive failure) and hope (which is not).
   977	\end{remark}
   978	
   979	% =====================================================================
   980	\section{Rest as the Rectified Striving: Heb 4:9--11, Matt 11:28--30}

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.tex | sed -n '980,1320p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.tex | sed -n '1320,1760p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   980	\section{Rest as the Rectified Striving: Heb 4:9--11, Matt 11:28--30}
   981	\label{sec:rest}
   982	% =====================================================================
   983	
   984	\begin{definition}[Rest, biblical]\label{def:rest}
   985	\emph{Rest} (Greek \emph{katapausis}, \emph{sabbatismos}) is rectified
   986	striving: the cessation of self-justifying effort that follows from
   987	trust in the finished work of Christ (Heb 4:9--11), and the
   988	yoke-shaped life of learning from him whose burden is light
   989	(Matt 11:28--30). Rest is the perfectionist's repentance: it is the
   990	relinquishment of the audit by which the perfectionist had been
   991	managing his standing.
   992	\end{definition}
   993	
   994	\begin{citepassage}[Heb 4:9--11, KJV]
   995	There remaineth therefore a rest (\emph{sabbatismos}) to the people of
   996	God. For he that is entered into his rest, he also hath ceased from
   997	his own works, as God did from his. Let us labour therefore to enter
   998	into that rest, lest any man fall after the same example of unbelief.
   999	\end{citepassage}
  1000	
  1001	\begin{citepassage}[Matt 11:28--30, KJV]
  1002	Come unto me, all ye that labour and are heavy laden, and I will give
  1003	you rest. Take my yoke upon you, and learn of me; for I am meek and
  1004	lowly in heart: and ye shall find rest unto your souls. For my yoke is
  1005	easy, and my burden is light.
  1006	\end{citepassage}
  1007	
  1008	\begin{proposition}[Rest as rectified striving]
  1009	\label{prop:rest-rectified}
  1010	Where faith and gratitude are operative, perfectionism is rectified,
  1011	not abolished, into rest. The rectification preserves the human's
  1012	proper movement toward sanctification (\emph{progress in holiness}) and
  1013	relocates it from a self-justifying audit to a Christ-mediated
  1014	cooperation with the Spirit.
  1015	\end{proposition}
  1016	
  1017	\begin{proof}[Argument]
  1018	Perfectionism is not the only structure of moral seriousness. There
  1019	is a moral seriousness which is the soul's proper response to its
  1020	calling: ``be ye holy; for I am holy'' (1 Pet 1:16). What
  1021	distinguishes such seriousness from perfectionism is its relation to
  1022	\emph{justification}. The perfectionist's seriousness collapses
  1023	justification into sanctification: present sin is read as evidence
  1024	of un-justification, and the audit must be passed today or all is
  1025	lost. The believer's seriousness preserves the distinction:
  1026	justification is given once, in Christ; sanctification proceeds from
  1027	that gift, by the Spirit, with the believer's glad cooperation.
  1028	Hebrews 4 names the structural form of that cooperation: \emph{rest},
  1029	which is to say, the cessation of one's own works as the basis for
  1030	one's standing, and the receiving of Christ's work as that basis.
  1031	Matthew 11 names its lived shape: the \emph{yoke} of Christ, which
  1032	yokes the believer to the One whose burden is light. The
  1033	perfectionist's yoke is heavy because he wears it alone; the
  1034	believer's yoke is light because Christ wears it with him. \end{proof}
  1035	
  1036	\begin{remark}[Sabbath as therapy]
  1037	The weekly Sabbath, as Brueggemann's \emph{Sabbath as Resistance}
  1038	recovers it,\footnote{Walter Brueggemann, \emph{Sabbath as
  1039	Resistance: Saying No to the Culture of Now}.} is the embodied
  1040	form of the rest of Hebrews 4 in the believer's calendar. To stop, on
  1041	a regular schedule and against present demand, is to confess
  1042	liturgically what one believes doctrinally: that one is not the
  1043	ultimate author of one's life, that the world will not collapse if
  1044	one ceases to author it for a day, and that the God who keeps the
  1045	universe in being while one sleeps is sufficient for the universe
  1046	while one rests. Sabbath is therefore the perfectionist's most
  1047	practical therapy, because its discipline is structurally
  1048	incompatible with the perfectionist's audit.
  1049	\end{remark}
  1050	
  1051	\begin{remark}[Rest does not mean idleness]
  1052	A common misunderstanding treats rest as idleness or as
  1053	the abandonment of all moral effort. The misreading is decisively
  1054	ruled out by Heb 4:11 itself: ``\emph{Let us labour} therefore to
  1055	enter into that rest.'' The labor is the labor of \emph{entering}; the
  1056	labor is to cease from one's own works as the ground of standing,
  1057	and to receive Christ's work as that ground. The result is not
  1058	torpor but a different shape of effort: the energetic, joyful, but
  1059	non-anxious laboring of the saved. Owen's \emph{Mortification of
  1060	Sin} and Newton's letters describe such laboring at length;\footnote{John
  1061	Owen, \emph{The Mortification of Sin in Believers}; John Newton,
  1062	\emph{Letters of John Newton}, esp.\ on growth in grace.} the
  1063	perfectionist who confuses rest with idleness has not yet
  1064	understood the proposal.
  1065	\end{remark}
  1066	
  1067	% =====================================================================
  1068	\section{Self-Forgetfulness as the Rectified Self: Phil 2:5--11, 1 Cor 4:1--7}
  1069	\label{sec:selfforget}
  1070	% =====================================================================
  1071	
  1072	The third rectification is the most counter-intuitive and the most
  1073	important. Pride, as we have seen, is the structural disordering of
  1074	the self. The corresponding rectification is not, as the popular
  1075	imagination supposes, ``humility'' in the sense of self-deprecation; it
  1076	is what Keller, drawing on Edwards's \emph{Religious Affections} and
  1077	on a careful reading of 1 Cor 4, names \emph{self-forgetfulness}.\footnote{Timothy
  1078	Keller, \emph{The Freedom of Self-Forgetfulness: The Path to True
  1079	Christian Joy}.}
  1080	
  1081	\begin{definition}[Self-forgetfulness, biblical]
  1082	\label{def:selfforget}
  1083	\emph{Self-forgetfulness} (cf.\ 1 Cor 4:3, ``with me it is a very small
  1084	thing that I should be judged of you, or of man's judgment'') is the
  1085	rectified self: a self so secure in being loved by God in Christ that
  1086	it can stop watching itself perform; a self that has discovered that
  1087	its standing is not at stake in each act, and is therefore free to
  1088	attend to the work, the neighbor, and the gift in front of it.
  1089	\end{definition}
  1090	
  1091	\begin{citepassage}[Phil 2:3--11, KJV (selected)]
  1092	Let nothing be done through strife or vainglory; but in lowliness of
  1093	mind let each esteem other better than themselves... Let this mind
  1094	be in you, which was also in Christ Jesus: Who, being in the form of
  1095	God, thought it not robbery to be equal with God: But made himself of
  1096	no reputation, and took upon him the form of a servant... humbled
  1097	himself, and became obedient unto death, even the death of the cross.
  1098	Wherefore God also hath highly exalted him.
  1099	\end{citepassage}
  1100	
  1101	\begin{proposition}[Self-forgetfulness as rectified self]
  1102	\label{prop:self-forget-rectified}
  1103	Where faith and gratitude are operative, pride is rectified, not
  1104	abolished, into self-forgetfulness. The rectification preserves the
  1105	self---a person remains a person, with proper agency and proper joy
  1106	in good work---but relocates the self's center of gravity from the
  1107	self's own audit to God's verdict in Christ.
  1108	\end{proposition}
  1109	
  1110	\begin{proof}[Argument]
  1111	Pride, by \cref{def:triple}, is the disordered love of one's own
  1112	excellence. The proposed rectification is not the love of one's own
  1113	mediocrity (false humility) nor the disappearance of the self
  1114	(self-erasure), but the relocation of the audit-point. In faith, the
  1115	self's verdict is given by God in Christ (Rom 8:1, ``no condemnation
  1116	for them which are in Christ Jesus''). The verdict is settled,
  1117	prior to performance, on the basis of imputed righteousness. With
  1118	the audit settled, the self's attention is liberated for what 1 Cor
  1119	4 calls indifference to ``man's judgment'' (\emph{anthr\=opin\=e
  1120	h\=emera}). Such indifference is not callousness; it is freedom from
  1121	the contestation that pride had required. The result is what Phil 2
  1122	prescribes (``in lowliness of mind let each esteem other better than
  1123	themselves'') and what Christ enacts (``made himself of no
  1124	reputation''): a self that does not need to be served because it has
  1125	not constituted itself by being served. \end{proof}
  1126	
  1127	\begin{remark}[Self-forgetfulness vs.\ self-loathing]
  1128	A pastorally important distinction. The opposite of pride is not
  1129	self-loathing; self-loathing is, structurally, pride inverted (the same
  1130	contestation of standing, now graded as failure). The opposite of
  1131	pride is the cessation of contestation: \emph{a self at rest in being
  1132	loved}. Manning, Nouwen, and Keller in different registers all teach
  1133	this distinction; Bonhoeffer in \emph{Life Together} adds that the
  1134	cessation of contestation is what makes Christian community possible.
  1135	The proud and the self-loathing alike cannot live in honest community,
  1136	because both are still grading themselves; the self-forgetful can,
  1137	because they have stopped.
  1138	\end{remark}
  1139	
  1140	% =====================================================================
  1141	\section{The Means of Grace as the Daily Structure of Untying}
  1142	\label{sec:meansofgrace}
  1143	% =====================================================================
  1144	
  1145	The argument so far has been doctrinal. We turn now to its embodiment.
  1146	Faith and gratitude are not, in the Christian life, abstract postures
  1147	held by an unembodied will; they are postures formed and sustained by
  1148	the \emph{means of grace}---the practices through which God ordinarily
  1149	gives himself to his people, and through which the Spirit forms the
  1150	gospel-shaped soul. We follow the classical Reformed enumeration
  1151	(Word, sacrament, prayer), supplemented by the wider tradition's
  1152	recognition of fellowship, sabbath, lament, and confession.
  1153	
  1154	The pastoral burden of this section is that the loop is undone, in the
  1155	ordinary case, not by a once-for-all act of insight but by years of
  1156	patient participation in the means of grace. The vices we have
  1157	described are deeply embedded in the body and in the imagination;
  1158	their untying is a long work.
  1159	
  1160	\subsection{Word}
  1161	
  1162	The reading and preaching of Scripture is the first means of grace
  1163	because it supplies the external word that the loop's opacity requires.
  1164	Pride hides; demand-expectation hides; perfectionism hides. The hidden
  1165	disorder cannot be exposed by introspection (which it has already
  1166	captured); it must be exposed by an external authority. Scripture's
  1167	word is that authority. The believer who reads daily, and especially
  1168	who reads canonically rather than topically, encounters texts which
  1169	challenge each face of the loop in turn. Job's storm whirlwind speech
  1170	(Job 38--41) addresses the demand-expectant heart; the Sermon on the
  1171	Mount addresses the perfectionist heart; Phil 2 and 1 Cor 4 address
  1172	the proud heart. The cumulative effect, over a year of reading, is the
  1173	gradual displacement of the script the loop had supplied with the
  1174	narrative Scripture supplies.
  1175	
  1176	\subsection{Sacrament}
  1177	
  1178	Baptism and the Lord's Supper enact the gospel in the body. Baptism
  1179	preaches a once-for-all death and resurrection: ``buried with him by
  1180	baptism into death... that like as Christ was raised up from the dead
  1181	by the glory of the Father, even so we also should walk in newness of
  1182	life'' (Rom 6:4). The perfectionist who has been baptized has, in his
  1183	body, a sign that his old self has died and his new self is the gift
  1184	of God. The Supper enacts the gospel weekly: the bread and wine are
  1185	not a reward for performance but a meal at which the unworthy are
  1186	fed.\footnote{Cranmer's prayer of humble access, retained in the BCP
  1187	tradition: ``We do not presume to come to this thy Table, O merciful
  1188	Lord, trusting in our own righteousness, but in thy manifold and great
  1189	mercies.''} The eucharistic shape of the rectified soul is, in
  1190	Anglican and Lutheran ecclesial life, literally rehearsed at the
  1191	Table; in evangelical and Reformed traditions, the same gospel is
  1192	rehearsed less frequently but with no less weight. Both traditions
  1193	agree that the Supper is the body's regular reminder that grace is
  1194	received, not earned.
  1195	
  1196	\subsection{Prayer (with thanksgiving)}
  1197	
  1198	We have already named, in \cref{sec:gratitude}, the structural
  1199	significance of \emph{thanksgiving} in Phil 4:6. We extend the
  1200	observation here. The classical Christian discipline of prayer is not
  1201	a contractual address to a vending machine; it is the daily practice
  1202	of relinquishing the script and receiving the day. The Lord's Prayer
  1203	itself is a curriculum in this: ``Thy will be done'' (not
  1204	\emph{my} will); ``give us this day our daily bread'' (not the
  1205	provisions for the next ten years); ``forgive us our debts'' (the
  1206	already-existing rather than the to-be-avoided)---each clause is a
  1207	quiet structural correction of the loop's grammar.
  1208	
  1209	\subsection{Fellowship and confession}
  1210	
  1211	Bonhoeffer's \emph{Life Together} insists that the Christian who
  1212	refuses confession to a brother also refuses confession in earnest:
  1213	the privacy of the unconfessed sin is the privacy of the prideful
  1214	self.\footnote{Dietrich Bonhoeffer, \emph{Life Together}, ch.\ 5
  1215	(``Confession and Communion'').} The body of Christ is the place where
  1216	the loop is broken \emph{interpersonally}: where the proud are loved
  1217	in their actual rather than their idealized state; where the demand-expectant
  1218	are met with the gentle resistance of those who know their scripts;
  1219	where the perfectionist is offered grace by those who have refused to
  1220	be impressed.
  1221	
  1222	\subsection{Sabbath, lament, gratitude practice}
  1223	
  1224	We have already discussed sabbath (\cref{sec:rest}), lament implicit
  1225	in the discussion of Job and Lamentations (\cref{sec:hope}), and
  1226	gratitude (\cref{sec:gratitude}). We name them here together to
  1227	emphasize that they form a triad of weekly disciplines: the sabbath
  1228	as the systematic interruption of the proud project (one in seven
  1229	days); lament as the structural permission to grieve unmet
  1230	expectation without abandoning hope (the Psalter's pedagogy); and
  1231	gratitude as the daily practice of explicit thanks. Together with
  1232	Word, sacrament, prayer, fellowship, and confession, these
  1233	disciplines form the daily structure of untying.
  1234	
  1235	\begin{remark}[The patience of the work]
  1236	A concluding pastoral observation is in order. The means of grace do
  1237	not work magically; they work \emph{by} grace, over time. The believer
  1238	should not expect the loop to dissolve in a week, a month, or a year.
  1239	The proper expectation is the patience of the parable of the soils
  1240	(Matt 13:1--23) and of the parable of the leaven (Matt 13:33). The
  1241	soil of the heart, broken up by Word and Spirit, gradually receives
  1242	the seed of the gospel; the leaven of grace gradually permeates the
  1243	loaf. The temptation, especially for the perfectionist, is to grade
  1244	the patience itself---to demand to know whether one is making
  1245	sufficient progress and to despair when the progress is slow. The
  1246	proper response is the same response as to all such gradings:
  1247	\emph{ouk ech\=on em\=en dikaiosyn\=en}, ``not having mine own
  1248	righteousness.'' Even the patience is a gift.
  1249	\end{remark}
  1250	
  1251	% =====================================================================
  1252	\section{Pastoral Cases}
  1253	\label{sec:cases}
  1254	% =====================================================================
  1255	
  1256	We close the constructive argument with four pastoral cases. The cases
  1257	are paradigmatic rather than empirical; they are composites intended
  1258	to illustrate the loop's typical presentations and the typical work of
  1259	its untying. The reader who has carried out pastoral counsel for any
  1260	length of time will recognize each. Names and circumstances are
  1261	deliberately generic.
  1262	
  1263	\subsection{The disappointed believer (Part I, demand-expectation
  1264	foreground)}
  1265	
  1266	A is in his late thirties. He has prayed, for fifteen years, for a
  1267	particular outcome---a marriage, a child, a vocation. The outcome has
  1268	not come. He still believes in God; he no longer trusts him. His
  1269	prayers have grown thin, then resentful, then occasional. He has not
  1270	left the church but he no longer hears the sermon. The diagnosis is
  1271	not unbelief in the bare sense (he affirms the creed) but unbelief in
  1272	the operational sense: God has been demoted, in his interior life,
  1273	from \emph{Father of lights} to \emph{betrayer-God}.
  1274	
  1275	The pastoral work is not to defend the unmet outcome (one cannot
  1276	defend what one cannot explain) but to retrieve the right object of
  1277	faith. Lewis's \emph{A Grief Observed} is therapeutically relevant:
  1278	not because it offers an answer, but because it models the move from
  1279	the betrayer-image back to the actual God. Lament is the discipline:
  1280	A must be permitted, indeed encouraged, to bring his grief to God in
  1281	the language of the Psalter, including the angry psalms (Pss 13, 22,
  1282	44, 88). Gratitude is the parallel discipline: A must begin, weekly
  1283	and then daily, to name particular gifts. Hope, in the Roman 5 sense,
  1284	will not be argued; it will grow, slowly, in the soil that lament and
  1285	gratitude together prepare.
  1286	
  1287	\subsection{The exhausted high achiever (Part II, perfectionism
  1288	foreground)}
  1289	
  1290	B is a 32-year-old physician. She is excellent at her work and
  1291	universally praised by her colleagues. She is also, by her own
  1292	admission, miserable. Every clinical decision is rehearsed and
  1293	re-rehearsed in the night; every patient outcome that is less than
  1294	ideal is graded as her failure. She is privately convinced that her
  1295	acceptability before God is contingent on the maintenance of her
  1296	exceptional record, and she is exhausted.
  1297	
  1298	The pastoral work begins with the doctrine she has not yet allowed
  1299	to land at the level of her self-perception: \emph{simul iustus et
  1300	peccator}. B's standing before God was settled at the cross; her
  1301	present performance is not its ground. The Sermon on the Mount,
  1302	properly read (with attention to the \emph{teleios}/\emph{oiktirm\=on}
  1303	parallel between Matt 5:48 and Luke 6:36), addresses her directly: the
  1304	completeness summoned is the completeness of love, not the absence of
  1305	flaw. The Psalm 103:13--14 image---``He knoweth our frame; he
  1306	remembereth that we are dust''---is the image of the Father she has
  1307	been refusing to receive. Sabbath, weekly and undefended against her
  1308	work's intrusion, will be a structural therapy: a regular embodied
  1309	confession that the universe holds together while she rests.
  1310	
  1311	\subsection{The accomplished elder (Part III, pride foreground)}
  1312	
  1313	C is a long-serving elder in a healthy church. He is respected. He is
  1314	generous. He is also subtly in charge of his own holiness in a way
  1315	he cannot quite see. His prayers, when honest, often have the form
  1316	Jesus diagnoses in Luke 18: a thanksgiving that subtly itemizes
  1317	contributions. His judgments of fellow elders are tinged with
  1318	comparison. He hears the sermon as one who is no longer in the
  1319	congregation but is, structurally, on the platform. His soul is
  1320	intact but quietly hardening.

 succeeded in 0ms:
  1320	intact but quietly hardening.
  1321	
  1322	The pastoral work for C is the most delicate of the three, because
  1323	his loop has the deepest religious cover. He cannot be confronted
  1324	in the language of \emph{moral failure}, because he has not failed
  1325	morally in any visible way. He must be addressed in the language of
  1326	\emph{structural dependence}: not what he has done wrong, but
  1327	\emph{how he is holding} what he has done right. The verse is
  1328	1 Cor 4:7. The discipline is, ironically, the restoration of his
  1329	dependence on the means of grace as gifts rather than as
  1330	performances. Particularly important: confession to a peer (in
  1331	Bonhoeffer's sense), which the elder is least likely to seek and
  1332	most needs.
  1333	
  1334	\subsection{The young scrupulous believer (composite of all three)}
  1335	
  1336	D is a college sophomore, recently converted, hungry to grow. Her
  1337	hunger has, however, the wrong shape. She tracks her sins in a
  1338	notebook with quasi-clinical precision. She prays for forgiveness
  1339	multiple times for the same offense, never quite assured. She
  1340	believes in grace as a doctrine; she does not yet receive it as the
  1341	posture of her actual life. Her perfectionism is at the surface; her
  1342	pride---of the spiritual variety---is at the structural depth; her
  1343	demand-expectations of how the Christian life ought to feel
  1344	(constantly assured, constantly progressing, constantly joyful) are
  1345	the frame of her disappointment.
  1346	
  1347	The pastoral work for D is, in some ways, the most hopeful, because
  1348	she is young and the loop is not yet calcified. She needs (a) a
  1349	careful pastoral teacher who can address all three faces at once; (b)
  1350	the assurance of the gospel, not as a doctrine to be checked off but
  1351	as the daily ground she stands on; (c) the embodied means of grace
  1352	(Word, sacrament, prayer, fellowship), unhurried; (d) the company of
  1353	older believers whose lives display the rectifications of hope, rest,
  1354	and self-forgetfulness without theatrical effort. She needs, in
  1355	short, the church.
  1356	
  1357	The four cases are not equivalent, and their pastoral work differs.
  1358	But the underlying diagnosis is the same in each: the loop is at
  1359	work, and the gospel addresses the loop at the level of its
  1360	structure. Faith and gratitude are not denomination-specific
  1361	remedies; they are the doctrinally-rich and pastorally-embodied
  1362	shape of the rectified Christian life.
  1363	
  1364	\begin{remark}[The non-linearity of the actual work]
  1365	A final caveat is owed. Real pastoral counsel does not move in the
  1366	clean arcs the four cases above describe. The proud elder will, more
  1367	often than not, resist his confessor for years; the disappointed
  1368	believer will rebuild his betrayer-image after a year of fragile
  1369	peace; the perfectionist physician will slip back into her
  1370	self-justifying audit after each fresh stress; the young scrupulous
  1371	believer's progress will be punctuated by relapses she will read as
  1372	evidence that the gospel did not, in her case, take. The schematic
  1373	clarity of the cases is a function of the genre, not of the work; the
  1374	work is patient, non-linear, and often hidden from those engaged in
  1375	it. The cases are offered as paradigms of the loop's typical shapes
  1376	and the gospel's structural address, not as prognostic timelines.
  1377	\end{remark}
  1378	
  1379	% =====================================================================
  1380	\section{Conclusion: The Kenotic Shape of Joy}
  1381	\label{sec:conclusion}
  1382	% =====================================================================
  1383	
  1384	We argued, at the outset, that pride, demand-expectation, and
  1385	perfectionism are not three vices but one disorder. We showed (\cref{sec:loop}) that
  1386	they form a closed loop, with each member generating and supporting
  1387	the others. We named (\cref{sec:misascriptions}) the triple
  1388	misascription of God---employer, betrayer, conditional Father---which
  1389	the loop sustains. We argued (\cref{sec:faith,sec:gratitude}) that
  1390	faith and gratitude together constitute the dual antidote: faith
  1391	breaking pride at its root, gratitude breaking demand-expectation at
  1392	its root, each presupposing the other. We argued
  1393	(\cref{sec:hope,sec:rest,sec:selfforget}) that the disordered triple
  1394	is not abolished but rectified into hope, rest, and self-forgetfulness
  1395	respectively. We sketched (\cref{sec:meansofgrace}) the means of
  1396	grace as the daily structure of untying. We illustrated (\cref{sec:cases})
  1397	the work in four pastoral cases.
  1398	
  1399	We conclude with a thesis about joy.
  1400	
  1401	\begin{thesis}[The kenotic shape of joy]\label{thesis:kenotic}
  1402	Christian joy is not the achievement of the ascending self but the
  1403	gift received by the descending self. The shape of joy is therefore
  1404	the shape of the kenosis hymn (Phil 2:5--11): the way down to
  1405	self-forgetfulness is the way up to joy, because joy is what is
  1406	received by a self that is no longer contesting its own standing.
  1407	The loop closes the heart against joy because each of its faces is
  1408	a contestation; the rectification opens the heart to joy because
  1409	each of its rectified faces is a reception.
  1410	\end{thesis}
  1411	
  1412	The thesis is the structural form of an observation made repeatedly in
  1413	the tradition. Augustine: the proud heart is restless because it has
  1414	made itself the center, and the center cannot bear to be the center.\footnote{Augustine, \emph{Confessions} I.1; cf.\ \emph{De Civitate
  1415	Dei} XIV.13--28.} Bernard: the descending steps of pride are themselves
  1416	ascending steps of misery, and the descending steps of humility are
  1417	themselves ascending steps of joy. Lewis: ``A proud man is always
  1418	looking down on things and people: and, of course, as long as you are
  1419	looking down, you cannot see something that is above you.''\footnote{C.\ S.\ Lewis, \emph{Mere Christianity}, III.8.} Bonhoeffer: the
  1420	brother who insists on his ideal of community destroys community.\footnote{Dietrich Bonhoeffer, \emph{Life Together}, ch.\ 1.} Keller:
  1421	the freedom of self-forgetfulness is the freedom of a self that has
  1422	stopped watching itself.\footnote{Timothy Keller, \emph{The Freedom of
  1423	Self-Forgetfulness}, throughout.} The chorus is unanimous because the
  1424	underlying structural claim is true: \emph{joy is structurally
  1425	receptive}, and the loop is structurally non-receptive, and so the
  1426	loop and joy are mutually exclusive at the level of form.
  1427	
  1428	The kenotic shape of joy is, finally, Christological. We do not
  1429	attain it; we participate in it. Christ has gone first: the form of
  1430	God did not cling to its own rights but emptied itself, became a
  1431	servant, was obedient unto death, even the death of the cross---and
  1432	\emph{therefore} (\(\delta\iota\grave{o}\)) God highly exalted him.
  1433	The Christian's union with Christ means that the same shape holds for
  1434	the Christian: ``if so be that we suffer with him, that we may be
  1435	also glorified together'' (Rom 8:17). The way down is the way up. The
  1436	loss of self is the finding of self. The relinquishment of pride,
  1437	expectation, and perfectionism---under faith and gratitude---is
  1438	the entrance into the joy that the kenotic Christ has already won.
  1439	
  1440	We close with a benediction. \emph{Amor sui usque ad contemptum Dei,
  1441	amor Dei usque ad contemptum sui}: Augustine's two cities. May the
  1442	reader of these papers, and their author, be granted, by the patient
  1443	work of the Spirit through Word and sacrament and prayer and
  1444	fellowship, to migrate, by gospel-shaped degrees, from the first city
  1445	to the second; and may the loop, which closes the heart against the
  1446	Father of lights, be untied---knot by knot, day by day---by the faith
  1447	that receives him, and by the gratitude that names every gift as his.
  1448	
  1449	\medskip
  1450	\noindent\hfill\emph{Veni, sancte Spiritus.}\hfill
  1451	
  1452	\bigskip
  1453	
  1454	% =====================================================================
  1455	\phantomsection
  1456	\section*{Bibliography}
  1457	\addcontentsline{toc}{section}{Bibliography}
  1458	% =====================================================================
  1459	
  1460	The bibliography below consolidates and lightly extends the bibliographies
  1461	of Parts I, II, and III. Where a work appears in more than one of the
  1462	companion papers, it is listed once here. The categories follow the
  1463	order of the argument: Scripture and primary sources; patristic and
  1464	scholastic; Reformation; modern theological; pastoral and devotional;
  1465	psychological and clinical; and reference editions.
  1466	
  1467	\begin{thebibliography}{99}
  1468	\small
  1469	
  1470	% --- Scripture ---
  1471	\bibitem{esv} \textit{The Holy Bible}, English Standard Version. Wheaton:
  1472	  Crossway, 2001.
  1473	
  1474	\bibitem{kjv} \textit{The Holy Bible}, King James Version. Cambridge:
  1475	  Cambridge University Press (standard text).
  1476	
  1477	\bibitem{na28} \textit{Novum Testamentum Graece}, 28th rev.\ ed., ed.
  1478	  B.\ Aland, K.\ Aland, J.\ Karavidopoulos, C.\ M.\ Martini, and B.\
  1479	  M.\ Metzger. Stuttgart: Deutsche Bibelgesellschaft, 2012.
  1480	
  1481	\bibitem{bhs} \textit{Biblia Hebraica Stuttgartensia}, ed.\ K.\ Elliger
  1482	  and W.\ Rudolph. Stuttgart: Deutsche Bibelgesellschaft, 1997.
  1483	
  1484	% --- Patristic and Scholastic ---
  1485	\bibitem{augustine-conf} Augustine of Hippo. \textit{Confessions}. Trans.\
  1486	  Henry Chadwick. Oxford: Oxford University Press, 1991.
  1487	
  1488	\bibitem{augustine-civdei} Augustine of Hippo. \textit{The City of God
  1489	  against the Pagans} (\textit{De Civitate Dei}). Trans.\ R.\ W.\
  1490	  Dyson. Cambridge: Cambridge University Press, 1998.
  1491	
  1492	\bibitem{augustine-trinity} Augustine of Hippo. \textit{De Trinitate}.
  1493	  Trans.\ Edmund Hill. Hyde Park, NY: New City Press, 1991.
  1494	
  1495	\bibitem{aquinas-summa} Thomas Aquinas. \textit{Summa Theologiae},
  1496	  II--II, qq.\ 17--22 (on \emph{spes}); qq.\ 161--162 (on humility and
  1497	  pride). Latin and English ed., Blackfriars. London: Eyre \&
  1498	  Spottiswoode, 1964--1981.
  1499	
  1500	\bibitem{bernard-steps} Bernard of Clairvaux. \textit{The Steps of
  1501	  Humility and Pride} (\textit{De gradibus humilitatis et superbiae}).
  1502	  Trans.\ M.\ Ambrose Conway. Kalamazoo: Cistercian Publications, 1973.
  1503	
  1504	\bibitem{cassian-inst} John Cassian. \textit{The Institutes}. Trans.\
  1505	  Boniface Ramsey. New York: Newman Press, 2000.
  1506	
  1507	\bibitem{cassian-conf} John Cassian. \textit{The Conferences}. Trans.\
  1508	  Boniface Ramsey. New York: Paulist Press, 1997.
  1509	
  1510	\bibitem{evagrius-prak} Evagrius Ponticus. \textit{The Praktikos and
  1511	  Chapters on Prayer}. Trans.\ John Eudes Bamberger. Kalamazoo:
  1512	  Cistercian Publications, 1972.
  1513	
  1514	\bibitem{gregory-moralia} Gregory the Great. \textit{Moralia in Job}.
  1515	  PL 75--76.
  1516	
  1517	\bibitem{gregorynyssa-beat} Gregory of Nyssa. \textit{Homilies on the
  1518	  Beatitudes} (\textit{De Beatitudinibus}). Trans.\ Stuart G.\ Hall.
  1519	  Leiden: Brill, 2000.
  1520	
  1521	\bibitem{maximus-amb} Maximus the Confessor. \textit{Ambigua}. Trans.\
  1522	  Nicholas Constas. Dumbarton Oaks Medieval Library. Cambridge, MA:
  1523	  Harvard, 2014.
  1524	
  1525	% --- Reformation ---
  1526	\bibitem{luther-heidelberg} Martin Luther. ``Heidelberg Disputation''
  1527	  (1518). \textit{Luther's Works}, vol.\ 31, ed.\ Harold J.\ Grimm.
  1528	  Philadelphia: Fortress, 1957.
  1529	
  1530	\bibitem{luther-galatians} Martin Luther. \textit{Lectures on Galatians}
  1531	  (1535). \textit{Luther's Works}, vols.\ 26--27. St.\ Louis: Concordia,
  1532	  1963--1964.
  1533	
  1534	\bibitem{calvin-institutes} John Calvin. \textit{Institutes of the
  1535	  Christian Religion} (1559 ed.). Trans.\ Ford Lewis Battles.
  1536	  Philadelphia: Westminster, 1960.
  1537	
  1538	\bibitem{cranmer-bcp} Thomas Cranmer et al. \textit{The Book of Common
  1539	  Prayer} (1662 ed.). Cambridge: Cambridge University Press, standard
  1540	  text.
  1541	
  1542	% --- Puritan and post-Reformation ---
  1543	\bibitem{sibbes-bruised} Richard Sibbes. \textit{The Bruised Reed}
  1544	  (1630). Edinburgh: Banner of Truth, 1998.
  1545	
  1546	\bibitem{owen-mortification} John Owen. \textit{The Mortification of
  1547	  Sin in Believers} (1656). \textit{Works of John Owen}, vol.\ 6, ed.\
  1548	  William H.\ Goold. Edinburgh: Banner of Truth, 1965.
  1549	
  1550	\bibitem{baxter-rest} Richard Baxter. \textit{The Saints' Everlasting
  1551	  Rest} (1650). London: Banner of Truth reprint, 1979.
  1552	
  1553	\bibitem{rutherford-letters} Samuel Rutherford. \textit{Letters of
  1554	  Samuel Rutherford}. Edinburgh: Banner of Truth, 2006 reprint.
  1555	
  1556	\bibitem{newton-letters} John Newton. \textit{Letters of John Newton}.
  1557	  Edinburgh: Banner of Truth, 2007 reprint.
  1558	
  1559	\bibitem{edwards-affections} Jonathan Edwards. \textit{A Treatise
  1560	  Concerning Religious Affections} (1746). \textit{Works of Jonathan
  1561	  Edwards}, vol.\ 2, ed.\ John E.\ Smith. New Haven: Yale University
  1562	  Press, 1959.
  1563	
  1564	\bibitem{wesley-perfection} John Wesley. \textit{A Plain Account of
  1565	  Christian Perfection} (1766). \textit{Works of John Wesley}, vol.\
  1566	  11. Nashville: Abingdon, 1979.
  1567	
  1568	% --- Modern theological ---
  1569	\bibitem{pascal-pensees} Blaise Pascal. \textit{Pens\'ees}. Trans.\
  1570	  A.\ J.\ Krailsheimer. London: Penguin, 1995.
  1571	
  1572	\bibitem{kierkegaard-sickness} S\o ren Kierkegaard. \textit{The
  1573	  Sickness Unto Death}. Trans.\ Howard V.\ Hong and Edna H.\ Hong.
  1574	  Princeton: Princeton University Press, 1980.
  1575	
  1576	\bibitem{niebuhr-nature} Reinhold Niebuhr. \textit{The Nature and
  1577	  Destiny of Man}. 2 vols. New York: Charles Scribner's Sons,
  1578	  1941--1943.
  1579	
  1580	\bibitem{bonhoeffer-life} Dietrich Bonhoeffer. \textit{Life Together}.
  1581	  Trans.\ John W.\ Doberstein. New York: Harper \& Row, 1954.
  1582	
  1583	\bibitem{bonhoeffer-cost} Dietrich Bonhoeffer. \textit{The Cost of
  1584	  Discipleship}. New York: Macmillan, 1959.
  1585	
  1586	\bibitem{stott-cross} John Stott. \textit{The Cross of Christ}.
  1587	  Downers Grove: IVP, 1986.
  1588	
  1589	% --- Pastoral and devotional ---
  1590	\bibitem{murray-humility} Andrew Murray. \textit{Humility: The Beauty
  1591	  of Holiness}. London: James Nisbet, 1895.
  1592	
  1593	\bibitem{tozer-pursuit} A.\ W.\ Tozer. \textit{The Pursuit of God}.
  1594	  Camp Hill, PA: Christian Publications, 1948.
  1595	
  1596	\bibitem{lewis-mere} C.\ S.\ Lewis. \textit{Mere Christianity}. London:
  1597	  Geoffrey Bles, 1952.
  1598	
  1599	\bibitem{lewis-pain} C.\ S.\ Lewis. \textit{The Problem of Pain}.
  1600	  London: Centenary Press, 1940.
  1601	
  1602	\bibitem{lewis-grief} C.\ S.\ Lewis. \textit{A Grief Observed}. London:
  1603	  Faber \& Faber, 1961.
  1604	
  1605	\bibitem{lewis-malcolm} C.\ S.\ Lewis. \textit{Letters to Malcolm:
  1606	  Chiefly on Prayer}. London: Geoffrey Bles, 1964.
  1607	
  1608	\bibitem{nouwen-prodigal} Henri J.\ M.\ Nouwen. \textit{The Return of
  1609	  the Prodigal Son}. New York: Doubleday, 1992.
  1610	
  1611	\bibitem{nouwen-beloved} Henri J.\ M.\ Nouwen. \textit{Life of the
  1612	  Beloved}. New York: Crossroad, 1992.
  1613	
  1614	\bibitem{nouwen-inner} Henri J.\ M.\ Nouwen. \textit{The Inner Voice
  1615	  of Love}. New York: Doubleday, 1996.
  1616	
  1617	\bibitem{manning-ragamuffin} Brennan Manning. \textit{The Ragamuffin
  1618	  Gospel}. Sisters, OR: Multnomah, 1990.
  1619	
  1620	\bibitem{manning-abba} Brennan Manning. \textit{Abba's Child}.
  1621	  Colorado Springs: NavPress, 1994.
  1622	
  1623	\bibitem{keller-counterfeit} Timothy Keller. \textit{Counterfeit Gods}.
  1624	  New York: Dutton, 2009.
  1625	
  1626	\bibitem{keller-prodigal} Timothy Keller. \textit{The Prodigal God}.
  1627	  New York: Dutton, 2008.
  1628	
  1629	\bibitem{keller-walking} Timothy Keller. \textit{Walking with God
  1630	  Through Pain and Suffering}. New York: Dutton, 2013.
  1631	
  1632	\bibitem{keller-selfforget} Timothy Keller. \textit{The Freedom of
  1633	  Self-Forgetfulness: The Path to True Christian Joy}. Chorley:
  1634	  10Publishing, 2012.
  1635	
  1636	\bibitem{welch-people} Edward T.\ Welch. \textit{When People Are Big
  1637	  and God Is Small}. Phillipsburg, NJ: P\&R, 1997.
  1638	
  1639	\bibitem{powlison-eyes} David Powlison. \textit{Seeing with New Eyes}.
  1640	  Phillipsburg, NJ: P\&R, 2003.
  1641	
  1642	\bibitem{deyoung-glittering} Rebecca Konyndyk DeYoung. \textit{Glittering
  1643	  Vices: A New Look at the Seven Deadly Sins and Their Remedies}.
  1644	  Grand Rapids: Brazos, 2009.
  1645	
  1646	\bibitem{bridges-sins} Jerry Bridges. \textit{Respectable Sins:
  1647	  Confronting the Sins We Tolerate}. Colorado Springs: NavPress, 2007.
  1648	
  1649	\bibitem{voskamp-thousand} Ann Voskamp. \textit{One Thousand Gifts}.
  1650	  Grand Rapids: Zondervan, 2010.
  1651	
  1652	\bibitem{brueggemann-sabbath} Walter Brueggemann. \textit{Sabbath as
  1653	  Resistance: Saying No to the Culture of Now}. Louisville: Westminster
  1654	  John Knox, 2014.
  1655	
  1656	\bibitem{osborn-ocd} Ian Osborn. \textit{Can Christianity Cure
  1657	  Obsessive-Compulsive Disorder? A Psychiatrist Explores the Role of
  1658	  Faith in Treatment}. Grand Rapids: Brazos, 2008.
  1659	
  1660	% --- Psychological and clinical ---
  1661	\bibitem{hewitt-flett-1991} Hewitt, Paul L., and Gordon L.\ Flett.
  1662	  ``Perfectionism in the Self and Social Contexts.'' \textit{Journal
  1663	  of Personality and Social Psychology} 60 (1991): 456--470.
  1664	
  1665	\bibitem{flett-hewitt-book} Flett, Gordon L., and Paul L.\ Hewitt,
  1666	  eds. \textit{Perfectionism: Theory, Research, and Treatment}.
  1667	  Washington, DC: APA, 2002.
  1668	
  1669	\bibitem{frost-1990} Frost, Randy O., Patricia Marten, Cathleen Lahart,
  1670	  and Robin Rosenblate. ``The Dimensions of Perfectionism.''
  1671	  \textit{Cognitive Therapy and Research} 14 (1990): 449--468.
  1672	
  1673	\bibitem{shafran-cooper-fairburn} Shafran, Roz, Zafra Cooper, and
  1674	  Christopher G.\ Fairburn. ``Clinical Perfectionism.''
  1675	  \textit{Behaviour Research and Therapy} 40 (2002): 773--791.
  1676	
  1677	\bibitem{curran-hill} Curran, Thomas, and Andrew P.\ Hill.
  1678	  ``Perfectionism is Increasing Over Time.'' \textit{Psychological
  1679	  Bulletin} 145, no.\ 4 (2019): 410--429.
  1680	
  1681	\bibitem{smith-meta} Smith, Martin M., Simon B.\ Sherry, Samantha
  1682	  Chen, et al. ``The Perniciousness of Perfectionism.''
  1683	  \textit{Journal of Personality} 86 (2018): 522--542.
  1684	
  1685	\bibitem{egan-wade-shafran} Egan, Sarah J., Tracey D.\ Wade, and
  1686	  Roz Shafran. \textit{Cognitive-Behavioral Treatment of
  1687	  Perfectionism}. New York: Guilford, 2014.
  1688	
  1689	\bibitem{stoeber-otto} Stoeber, Joachim, and Kathleen Otto. ``Positive
  1690	  Conceptions of Perfectionism.'' \textit{Personality and Social
  1691	  Psychology Review} 10, no.\ 4 (2006): 295--319.
  1692	
  1693	\bibitem{tracy-robins} Tracy, Jessica L., and Richard W.\ Robins.
  1694	  ``The Psychological Structure of Pride.'' \textit{Journal of
  1695	  Personality and Social Psychology} 92, no.\ 3 (2007): 506--525.
  1696	
  1697	\bibitem{baumeister-self} Baumeister, Roy F., Jennifer D.\ Campbell,
  1698	  Joachim I.\ Krueger, and Kathleen D.\ Vohs. ``Does High Self-Esteem
  1699	  Cause Better Performance...?''  \textit{Psychological Science in the
  1700	  Public Interest} 4, no.\ 1 (2003): 1--44.
  1701	
  1702	\bibitem{neff-2003} Neff, Kristin D. ``Self-Compassion: An Alternative
  1703	  Conceptualization of a Healthy Attitude Toward Oneself.''
  1704	  \textit{Self and Identity} 2, no.\ 2 (2003): 85--101.
  1705	
  1706	\bibitem{neff-2011} Neff, Kristin D. \textit{Self-Compassion: The
  1707	  Proven Power of Being Kind to Yourself}. New York: William Morrow,
  1708	  2011.
  1709	
  1710	\bibitem{brickman-campbell} Brickman, P., and D.\ T.\ Campbell.
  1711	  ``Hedonic Relativism and Planning the Good Society.'' In M.\ H.\
  1712	  Appley (Ed.), \textit{Adaptation-Level Theory} (pp.\ 287--305). New
  1713	  York: Academic Press, 1971.
  1714	
  1715	\bibitem{wilson-gilbert} Wilson, T.\ D., and D.\ T.\ Gilbert.
  1716	  ``Affective Forecasting.'' \textit{Advances in Experimental Social
  1717	  Psychology}, vol.\ 35 (pp.\ 345--411). New York: Academic Press, 2003.
  1718	
  1719	\bibitem{kahneman-tversky} Kahneman, D., and A.\ Tversky. ``Prospect
  1720	  Theory: An Analysis of Decision under Risk.'' \textit{Econometrica}
  1721	  47, no.\ 2 (1979): 263--291.
  1722	
  1723	\bibitem{ellis-1994} Ellis, A. \textit{Reason and Emotion in
  1724	  Psychotherapy} (rev.\ ed.). New York: Birch Lane, 1994.
  1725	
  1726	\bibitem{beck-1976} Beck, A.\ T. \textit{Cognitive Therapy and the
  1727	  Emotional Disorders}. New York: International Universities Press,
  1728	  1976.
  1729	
  1730	\bibitem{burns-feeling} Burns, D.\ D. \textit{Feeling Good: The New
  1731	  Mood Therapy}. New York: William Morrow, 1980.
  1732	
  1733	% --- The three companion papers (self-citation) ---
  1734	\bibitem{long-expectations} Matthew Long. ``Expectations: The Quiet
  1735	  Idolatry of \enquote{Should} --- A Christian Theological Inquiry into
  1736	  Hope, Demand, and the Heart's Distance from God.'' YonedaAI Research
  1737	  Collective, GrokRxiv: 2026.05.expectations, 2026.
  1738	
  1739	\bibitem{long-perfectionism} Matthew Long. ``Perfectionism: The Refusal
  1740	  to Be Saved --- Towards a Theology of Grace Against the Performance
  1741	  Trap.'' YonedaAI Research Collective, GrokRxiv:
  1742	  2026.05.perfectionism, 2026.
  1743	
  1744	\bibitem{long-pride} Matthew Long. ``Pride: The Closed Heart ---
  1745	  Augustine, Lewis, and the Anatomy of the Chief Vice.'' YonedaAI
  1746	  Research Collective, GrokRxiv: 2026.05.pride, 2026.
  1747	
  1748	\end{thebibliography}
  1749	
  1750	\end{document}

exec
/usr/local/bin/zsh -lc "rg -n -F '\\\\' papers/latex/synthesis.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
59:\title{\textbf{The Triple Knot: Faith and Gratitude as the Untying\\
60:of Pride, Expectation, and Perfectionism}\\[0.4em]
61:{\large A Synthesis of Three Companion Papers in\\
64:\author{Matthew Long\\
65:\textit{The YonedaAI Collaboration}\\
66:\textit{YonedaAI Research Collective}\\
67:Chicago, IL\\

exec
/usr/local/bin/zsh -lc "rg -n -F '\\section' papers/latex/synthesis.tex && rg -n -F '\\subsection' papers/latex/synthesis.tex && rg -n -F '\\texorpdfstring' papers/latex/synthesis.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
120:\section{Introduction: Three Vices, One Disorder}
270:\section{Reading Parts I, II, and III Together}
372:\section[The Closed Loop: Pride to Expectation to Perfectionism to Pride]%
548:\section[Three Misascriptions: God-the-Employer, God-the-Betrayer, God-the-Conditional-Father]%
688:\section{Faith as the Receiving Organ: Phil 3:8--9, Heb 11:1}
792:\section[Gratitude as the Responding Organ: James 1:17, 1 Thess 5:18, Phil 4:6]%
895:\section{Hope as the Rectified Expectation: Rom 5:3--5, Rom 8, 1 Pet 1:3--9}
980:\section{Rest as the Rectified Striving: Heb 4:9--11, Matt 11:28--30}
1068:\section{Self-Forgetfulness as the Rectified Self: Phil 2:5--11, 1 Cor 4:1--7}
1141:\section{The Means of Grace as the Daily Structure of Untying}
1252:\section{Pastoral Cases}
1380:\section{Conclusion: The Kenotic Shape of Joy}
1456:\section*{Bibliography}
381:\subsection{Pride generates expectations}
429:\subsection{Expectations beget perfectionism}
475:\subsection{Perfectionism is religious pride}
504:\subsection{Closure of the loop}
561:\subsection{Pride and the misascription of character: God-the-Employer}
593:\subsection{Demand-expectation and the misascription of providence:
630:\subsection{Perfectionism and the misascription of grace:
662:\subsection{The triple misascription as a single false god}
1160:\subsection{Word}
1176:\subsection{Sacrament}
1196:\subsection{Prayer (with thanksgiving)}
1209:\subsection{Fellowship and confession}
1222:\subsection{Sabbath, lament, gratitude practice}
1263:\subsection{The disappointed believer (Part I, demand-expectation
1287:\subsection{The exhausted high achiever (Part II, perfectionism
1311:\subsection{The accomplished elder (Part III, pride foreground)}
1334:\subsection{The young scrupulous believer (composite of all three)}
373:{The Closed Loop: Pride \texorpdfstring{$\to$}{->} Expectation \texorpdfstring{$\to$}{->} Perfectionism \texorpdfstring{$\to$}{->} Pride}

exec
/usr/local/bin/zsh -lc 'rg -n "''^!|LaTeX Warning|Package .* Warning|pdfTeX warning|Overfull '"\\\\hbox|Underfull \\\\hbox|Underfull \\\\vbox|Token not allowed|Undefined control sequence|Missing|Runaway|Emergency stop|Fatal error|Rerun|undefined references|undefined citations\" papers/latex/synthesis.log" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 2 in 0ms:
rg: regex parse error:
    (?:^!|LaTeX Warning|Package .* Warning|pdfTeX warning|Overfull \hbox|Underfull \hbox|Underfull \vbox|Token not allowed|Undefined control sequence|Missing|Runaway|Emergency stop|Fatal error|Rerun|undefined references|undefined citations)
                                                                   ^^
error: unrecognized escape sequence

exec
/usr/local/bin/zsh -lc "rg -n -F '\\newtheorem{scripture}' papers/latex/synthesis.tex; rg -n -F '\\begin{scripture}' papers/latex/synthesis.tex; rg -n -F '\\begin{citepassage}' papers/latex/synthesis.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
774:\begin{citepassage}[Phil 3:8--9, KJV]
832:\begin{citepassage}[Phil 4:6--7, KJV]
916:\begin{citepassage}[Rom 5:3--5, KJV]
994:\begin{citepassage}[Heb 4:9--11, KJV]
1001:\begin{citepassage}[Matt 11:28--30, KJV]
1091:\begin{citepassage}[Phil 2:3--11, KJV (selected)]

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.tex | sed -n '360,385p;540,555p;785,800p;1248,1292p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   360	deny their interrelation; they catalogue manifestations of the one
   361	\emph{aversio}. Our synthesis stands, in this respect, in the line of
   362	Augustine, Aquinas (who roots every sin in a turning toward a finite
   363	good as if it were the supreme good), and Bernard of Clairvaux.\footnote{Aquinas, \emph{Summa Theologiae}
   364	II--II q.\ 162 a.\ 7: pride is, in a sense, the root of every sin
   365	because every sin involves a preference for one's own will above God's.
   366	Bernard, \emph{De gradibus humilitatis et superbiae}, charts twelve
   367	descending steps of pride, each of which is recognizably a movement of
   368	the same disorder rather than a new vice.}
   369	\end{remark}
   370	
   371	% =====================================================================
   372	\section[The Closed Loop: Pride to Expectation to Perfectionism to Pride]%
   373	{The Closed Loop: Pride \texorpdfstring{$\to$}{->} Expectation \texorpdfstring{$\to$}{->} Perfectionism \texorpdfstring{$\to$}{->} Pride}
   374	\label{sec:loop}
   375	% =====================================================================
   376	
   377	We now argue \cref{thesis:loop} in detail. The argument has three
   378	moments, each of which displays one of the three implications, and a
   379	fourth which displays the closure.
   380	
   381	\subsection{Pride generates expectations}
   382	
   383	\begin{proposition}[\(P \Rightarrow E\)]\label{prop:p-implies-e}
   384	Pride, defined as the structural refusal of dependence on God,
   385	generates demand-expectation as its native output toward the future
   540	graded against reality. Gratitude is the responding organ that prevents
   541	faith from calcifying into a new entitlement. Conversely, gratitude
   542	without faith decays into sentimental piety: a thankfulness for
   543	particular gifts unaccompanied by a stable relocation of confidence
   544	onto the Giver. The two are reciprocal and irreducible.
   545	\end{remark}
   546	
   547	% =====================================================================
   548	\section[Three Misascriptions: God-the-Employer, God-the-Betrayer, God-the-Conditional-Father]%
   549	{Three Misascriptions: God-the-Employer, God-the-Betrayer, God-the-Conditional-Father}
   550	\label{sec:misascriptions}
   551	% =====================================================================
   552	
   553	The three vices do not merely fail to receive God; they actively
   554	\emph{misascribe} him. Each one supplies a distorted picture of who God
   555	is, what he is doing, and on what terms he is to be approached. The
   785	performance the perfectionist is trying to deliver, the entitlement
   786	the demand-expectant heart is trying to extract, and the
   787	self-sufficiency the proud heart is trying to maintain. All three
   788	disorders share the same enemy in this verse, because the verse
   789	addresses the structure all three share.
   790	
   791	% =====================================================================
   792	\section[Gratitude as the Responding Organ: James 1:17, 1 Thess 5:18, Phil 4:6]%
   793	{Gratitude as the Responding Organ: James 1:17, 1 Thess 5:18, Phil 4:6}
   794	\label{sec:gratitude}
   795	% =====================================================================
   796	
   797	If faith is the receiving organ, gratitude is the responding organ.
   798	Faith looks to God in Christ as the source; gratitude turns over each
   799	particular gift in the hand and names it as gift. Without gratitude,
   800	faith calcifies into a doctrinal abstraction; without faith, gratitude
  1248	righteousness.'' Even the patience is a gift.
  1249	\end{remark}
  1250	
  1251	% =====================================================================
  1252	\section{Pastoral Cases}
  1253	\label{sec:cases}
  1254	% =====================================================================
  1255	
  1256	We close the constructive argument with four pastoral cases. The cases
  1257	are paradigmatic rather than empirical; they are composites intended
  1258	to illustrate the loop's typical presentations and the typical work of
  1259	its untying. The reader who has carried out pastoral counsel for any
  1260	length of time will recognize each. Names and circumstances are
  1261	deliberately generic.
  1262	
  1263	\subsection{The disappointed believer (Part I, demand-expectation
  1264	foreground)}
  1265	
  1266	A is in his late thirties. He has prayed, for fifteen years, for a
  1267	particular outcome---a marriage, a child, a vocation. The outcome has
  1268	not come. He still believes in God; he no longer trusts him. His
  1269	prayers have grown thin, then resentful, then occasional. He has not
  1270	left the church but he no longer hears the sermon. The diagnosis is
  1271	not unbelief in the bare sense (he affirms the creed) but unbelief in
  1272	the operational sense: God has been demoted, in his interior life,
  1273	from \emph{Father of lights} to \emph{betrayer-God}.
  1274	
  1275	The pastoral work is not to defend the unmet outcome (one cannot
  1276	defend what one cannot explain) but to retrieve the right object of
  1277	faith. Lewis's \emph{A Grief Observed} is therapeutically relevant:
  1278	not because it offers an answer, but because it models the move from
  1279	the betrayer-image back to the actual God. Lament is the discipline:
  1280	A must be permitted, indeed encouraged, to bring his grief to God in
  1281	the language of the Psalter, including the angry psalms (Pss 13, 22,
  1282	44, 88). Gratitude is the parallel discipline: A must begin, weekly
  1283	and then daily, to name particular gifts. Hope, in the Roman 5 sense,
  1284	will not be argued; it will grow, slowly, in the soil that lament and
  1285	gratitude together prepare.
  1286	
  1287	\subsection{The exhausted high achiever (Part II, perfectionism
  1288	foreground)}
  1289	
  1290	B is a 32-year-old physician. She is excellent at her work and
  1291	universally praised by her colleagues. She is also, by her own
  1292	admission, miserable. Every clinical decision is rehearsed and

exec
/usr/local/bin/zsh -lc "rg -n '("'^!|LaTeX Warning|Package .* Warning|pdfTeX warning|Overfull '"\\\\hbox|Underfull \\\\hbox|Underfull \\\\vbox|Token not allowed|Undefined control sequence|Runaway|Emergency stop|Fatal error|Rerun|undefined references|undefined citations)' papers/latex/synthesis.log" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
678:Package: rerunfilecheck 2025-06-21 v1.11 Rerun checks for auxiliary files (HO)

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.toc | sed -n '1,120p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
     1	\contentsline {section}{\numberline {1}Introduction: Three Vices, One Disorder}{3}{section.1}%
     2	\contentsline {section}{\numberline {2}Reading Parts I, II, and III Together}{4}{section.2}%
     3	\contentsline {section}{\numberline {3}The Closed Loop: Pride to Expectation to Perfectionism to Pride}{6}{section.3}%
     4	\contentsline {subsection}{\numberline {3.1}Pride generates expectations}{6}{subsection.3.1}%
     5	\contentsline {subsection}{\numberline {3.2}Expectations beget perfectionism}{6}{subsection.3.2}%
     6	\contentsline {subsection}{\numberline {3.3}Perfectionism is religious pride}{7}{subsection.3.3}%
     7	\contentsline {subsection}{\numberline {3.4}Closure of the loop}{7}{subsection.3.4}%
     8	\contentsline {section}{\numberline {4}Three Misascriptions: God-the-Employer, God-the-Betrayer, God-the-Conditional-Father}{8}{section.4}%
     9	\contentsline {subsection}{\numberline {4.1}Pride and the misascription of character: God-the-Employer}{8}{subsection.4.1}%
    10	\contentsline {subsection}{\numberline {4.2}Demand-expectation and the misascription of providence: God-the-Betrayer}{9}{subsection.4.2}%
    11	\contentsline {subsection}{\numberline {4.3}Perfectionism and the misascription of grace: God-the-Conditional-Father}{9}{subsection.4.3}%
    12	\contentsline {subsection}{\numberline {4.4}The triple misascription as a single false god}{10}{subsection.4.4}%
    13	\contentsline {section}{\numberline {5}Faith as the Receiving Organ: Phil 3:8--9, Heb 11:1}{10}{section.5}%
    14	\contentsline {section}{\numberline {6}Gratitude as the Responding Organ: James 1:17, 1 Thess 5:18, Phil 4:6}{11}{section.6}%
    15	\contentsline {section}{\numberline {7}Hope as the Rectified Expectation: Rom 5:3--5, Rom 8, 1 Pet 1:3--9}{13}{section.7}%
    16	\contentsline {section}{\numberline {8}Rest as the Rectified Striving: Heb 4:9--11, Matt 11:28--30}{14}{section.8}%
    17	\contentsline {section}{\numberline {9}Self-Forgetfulness as the Rectified Self: Phil 2:5--11, 1 Cor 4:1--7}{15}{section.9}%
    18	\contentsline {section}{\numberline {10}The Means of Grace as the Daily Structure of Untying}{16}{section.10}%
    19	\contentsline {subsection}{\numberline {10.1}Word}{16}{subsection.10.1}%
    20	\contentsline {subsection}{\numberline {10.2}Sacrament}{16}{subsection.10.2}%
    21	\contentsline {subsection}{\numberline {10.3}Prayer (with thanksgiving)}{16}{subsection.10.3}%
    22	\contentsline {subsection}{\numberline {10.4}Fellowship and confession}{17}{subsection.10.4}%
    23	\contentsline {subsection}{\numberline {10.5}Sabbath, lament, gratitude practice}{17}{subsection.10.5}%
    24	\contentsline {section}{\numberline {11}Pastoral Cases}{17}{section.11}%
    25	\contentsline {subsection}{\numberline {11.1}The disappointed believer (Part I, demand-expectation foreground)}{17}{subsection.11.1}%
    26	\contentsline {subsection}{\numberline {11.2}The exhausted high achiever (Part II, perfectionism foreground)}{18}{subsection.11.2}%
    27	\contentsline {subsection}{\numberline {11.3}The accomplished elder (Part III, pride foreground)}{18}{subsection.11.3}%
    28	\contentsline {subsection}{\numberline {11.4}The young scrupulous believer (composite of all three)}{18}{subsection.11.4}%
    29	\contentsline {section}{\numberline {12}Conclusion: The Kenotic Shape of Joy}{19}{section.12}%
    30	\contentsline {section}{Bibliography}{20}{section*.3}%

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/synthesis.out | sed -n '1,140p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
     1	\BOOKMARK [1][-]{section.1}{\376\377\000I\000n\000t\000r\000o\000d\000u\000c\000t\000i\000o\000n\000:\000\040\000T\000h\000r\000e\000e\000\040\000V\000i\000c\000e\000s\000,\000\040\000O\000n\000e\000\040\000D\000i\000s\000o\000r\000d\000e\000r}{}% 1
     2	\BOOKMARK [1][-]{section.2}{\376\377\000R\000e\000a\000d\000i\000n\000g\000\040\000P\000a\000r\000t\000s\000\040\000I\000,\000\040\000I\000I\000,\000\040\000a\000n\000d\000\040\000I\000I\000I\000\040\000T\000o\000g\000e\000t\000h\000e\000r}{}% 2
     3	\BOOKMARK [1][-]{section.3}{\376\377\000T\000h\000e\000\040\000C\000l\000o\000s\000e\000d\000\040\000L\000o\000o\000p\000:\000\040\000P\000r\000i\000d\000e\000\040\000t\000o\000\040\000E\000x\000p\000e\000c\000t\000a\000t\000i\000o\000n\000\040\000t\000o\000\040\000P\000e\000r\000f\000e\000c\000t\000i\000o\000n\000i\000s\000m\000\040\000t\000o\000\040\000P\000r\000i\000d\000e}{}% 3
     4	\BOOKMARK [2][-]{subsection.3.1}{\376\377\000P\000r\000i\000d\000e\000\040\000g\000e\000n\000e\000r\000a\000t\000e\000s\000\040\000e\000x\000p\000e\000c\000t\000a\000t\000i\000o\000n\000s}{section.3}% 4
     5	\BOOKMARK [2][-]{subsection.3.2}{\376\377\000E\000x\000p\000e\000c\000t\000a\000t\000i\000o\000n\000s\000\040\000b\000e\000g\000e\000t\000\040\000p\000e\000r\000f\000e\000c\000t\000i\000o\000n\000i\000s\000m}{section.3}% 5
     6	\BOOKMARK [2][-]{subsection.3.3}{\376\377\000P\000e\000r\000f\000e\000c\000t\000i\000o\000n\000i\000s\000m\000\040\000i\000s\000\040\000r\000e\000l\000i\000g\000i\000o\000u\000s\000\040\000p\000r\000i\000d\000e}{section.3}% 6
     7	\BOOKMARK [2][-]{subsection.3.4}{\376\377\000C\000l\000o\000s\000u\000r\000e\000\040\000o\000f\000\040\000t\000h\000e\000\040\000l\000o\000o\000p}{section.3}% 7
     8	\BOOKMARK [1][-]{section.4}{\376\377\000T\000h\000r\000e\000e\000\040\000M\000i\000s\000a\000s\000c\000r\000i\000p\000t\000i\000o\000n\000s\000:\000\040\000G\000o\000d\000-\000t\000h\000e\000-\000E\000m\000p\000l\000o\000y\000e\000r\000,\000\040\000G\000o\000d\000-\000t\000h\000e\000-\000B\000e\000t\000r\000a\000y\000e\000r\000,\000\040\000G\000o\000d\000-\000t\000h\000e\000-\000C\000o\000n\000d\000i\000t\000i\000o\000n\000a\000l\000-\000F\000a\000t\000h\000e\000r}{}% 8
     9	\BOOKMARK [2][-]{subsection.4.1}{\376\377\000P\000r\000i\000d\000e\000\040\000a\000n\000d\000\040\000t\000h\000e\000\040\000m\000i\000s\000a\000s\000c\000r\000i\000p\000t\000i\000o\000n\000\040\000o\000f\000\040\000c\000h\000a\000r\000a\000c\000t\000e\000r\000:\000\040\000G\000o\000d\000-\000t\000h\000e\000-\000E\000m\000p\000l\000o\000y\000e\000r}{section.4}% 9
    10	\BOOKMARK [2][-]{subsection.4.2}{\376\377\000D\000e\000m\000a\000n\000d\000-\000e\000x\000p\000e\000c\000t\000a\000t\000i\000o\000n\000\040\000a\000n\000d\000\040\000t\000h\000e\000\040\000m\000i\000s\000a\000s\000c\000r\000i\000p\000t\000i\000o\000n\000\040\000o\000f\000\040\000p\000r\000o\000v\000i\000d\000e\000n\000c\000e\000:\000\040\000G\000o\000d\000-\000t\000h\000e\000-\000B\000e\000t\000r\000a\000y\000e\000r}{section.4}% 10
    11	\BOOKMARK [2][-]{subsection.4.3}{\376\377\000P\000e\000r\000f\000e\000c\000t\000i\000o\000n\000i\000s\000m\000\040\000a\000n\000d\000\040\000t\000h\000e\000\040\000m\000i\000s\000a\000s\000c\000r\000i\000p\000t\000i\000o\000n\000\040\000o\000f\000\040\000g\000r\000a\000c\000e\000:\000\040\000G\000o\000d\000-\000t\000h\000e\000-\000C\000o\000n\000d\000i\000t\000i\000o\000n\000a\000l\000-\000F\000a\000t\000h\000e\000r}{section.4}% 11
    12	\BOOKMARK [2][-]{subsection.4.4}{\376\377\000T\000h\000e\000\040\000t\000r\000i\000p\000l\000e\000\040\000m\000i\000s\000a\000s\000c\000r\000i\000p\000t\000i\000o\000n\000\040\000a\000s\000\040\000a\000\040\000s\000i\000n\000g\000l\000e\000\040\000f\000a\000l\000s\000e\000\040\000g\000o\000d}{section.4}% 12
    13	\BOOKMARK [1][-]{section.5}{\376\377\000F\000a\000i\000t\000h\000\040\000a\000s\000\040\000t\000h\000e\000\040\000R\000e\000c\000e\000i\000v\000i\000n\000g\000\040\000O\000r\000g\000a\000n\000:\000\040\000P\000h\000i\000l\000\040\0003\000:\0008\040\023\0009\000,\000\040\000H\000e\000b\000\040\0001\0001\000:\0001}{}% 13
    14	\BOOKMARK [1][-]{section.6}{\376\377\000G\000r\000a\000t\000i\000t\000u\000d\000e\000\040\000a\000s\000\040\000t\000h\000e\000\040\000R\000e\000s\000p\000o\000n\000d\000i\000n\000g\000\040\000O\000r\000g\000a\000n\000:\000\040\000J\000a\000m\000e\000s\000\040\0001\000:\0001\0007\000,\000\040\0001\000\040\000T\000h\000e\000s\000s\000\040\0005\000:\0001\0008\000,\000\040\000P\000h\000i\000l\000\040\0004\000:\0006}{}% 14
    15	\BOOKMARK [1][-]{section.7}{\376\377\000H\000o\000p\000e\000\040\000a\000s\000\040\000t\000h\000e\000\040\000R\000e\000c\000t\000i\000f\000i\000e\000d\000\040\000E\000x\000p\000e\000c\000t\000a\000t\000i\000o\000n\000:\000\040\000R\000o\000m\000\040\0005\000:\0003\040\023\0005\000,\000\040\000R\000o\000m\000\040\0008\000,\000\040\0001\000\040\000P\000e\000t\000\040\0001\000:\0003\040\023\0009}{}% 15
    16	\BOOKMARK [1][-]{section.8}{\376\377\000R\000e\000s\000t\000\040\000a\000s\000\040\000t\000h\000e\000\040\000R\000e\000c\000t\000i\000f\000i\000e\000d\000\040\000S\000t\000r\000i\000v\000i\000n\000g\000:\000\040\000H\000e\000b\000\040\0004\000:\0009\040\023\0001\0001\000,\000\040\000M\000a\000t\000t\000\040\0001\0001\000:\0002\0008\040\023\0003\0000}{}% 16
    17	\BOOKMARK [1][-]{section.9}{\376\377\000S\000e\000l\000f\000-\000F\000o\000r\000g\000e\000t\000f\000u\000l\000n\000e\000s\000s\000\040\000a\000s\000\040\000t\000h\000e\000\040\000R\000e\000c\000t\000i\000f\000i\000e\000d\000\040\000S\000e\000l\000f\000:\000\040\000P\000h\000i\000l\000\040\0002\000:\0005\040\023\0001\0001\000,\000\040\0001\000\040\000C\000o\000r\000\040\0004\000:\0001\040\023\0007}{}% 17
    18	\BOOKMARK [1][-]{section.10}{\376\377\000T\000h\000e\000\040\000M\000e\000a\000n\000s\000\040\000o\000f\000\040\000G\000r\000a\000c\000e\000\040\000a\000s\000\040\000t\000h\000e\000\040\000D\000a\000i\000l\000y\000\040\000S\000t\000r\000u\000c\000t\000u\000r\000e\000\040\000o\000f\000\040\000U\000n\000t\000y\000i\000n\000g}{}% 18
    19	\BOOKMARK [2][-]{subsection.10.1}{\376\377\000W\000o\000r\000d}{section.10}% 19
    20	\BOOKMARK [2][-]{subsection.10.2}{\376\377\000S\000a\000c\000r\000a\000m\000e\000n\000t}{section.10}% 20
    21	\BOOKMARK [2][-]{subsection.10.3}{\376\377\000P\000r\000a\000y\000e\000r\000\040\000\050\000w\000i\000t\000h\000\040\000t\000h\000a\000n\000k\000s\000g\000i\000v\000i\000n\000g\000\051}{section.10}% 21
    22	\BOOKMARK [2][-]{subsection.10.4}{\376\377\000F\000e\000l\000l\000o\000w\000s\000h\000i\000p\000\040\000a\000n\000d\000\040\000c\000o\000n\000f\000e\000s\000s\000i\000o\000n}{section.10}% 22
    23	\BOOKMARK [2][-]{subsection.10.5}{\376\377\000S\000a\000b\000b\000a\000t\000h\000,\000\040\000l\000a\000m\000e\000n\000t\000,\000\040\000g\000r\000a\000t\000i\000t\000u\000d\000e\000\040\000p\000r\000a\000c\000t\000i\000c\000e}{section.10}% 23
    24	\BOOKMARK [1][-]{section.11}{\376\377\000P\000a\000s\000t\000o\000r\000a\000l\000\040\000C\000a\000s\000e\000s}{}% 24
    25	\BOOKMARK [2][-]{subsection.11.1}{\376\377\000T\000h\000e\000\040\000d\000i\000s\000a\000p\000p\000o\000i\000n\000t\000e\000d\000\040\000b\000e\000l\000i\000e\000v\000e\000r\000\040\000\050\000P\000a\000r\000t\000\040\000I\000,\000\040\000d\000e\000m\000a\000n\000d\000-\000e\000x\000p\000e\000c\000t\000a\000t\000i\000o\000n\000\040\000f\000o\000r\000e\000g\000r\000o\000u\000n\000d\000\051}{section.11}% 25
    26	\BOOKMARK [2][-]{subsection.11.2}{\376\377\000T\000h\000e\000\040\000e\000x\000h\000a\000u\000s\000t\000e\000d\000\040\000h\000i\000g\000h\000\040\000a\000c\000h\000i\000e\000v\000e\000r\000\040\000\050\000P\000a\000r\000t\000\040\000I\000I\000,\000\040\000p\000e\000r\000f\000e\000c\000t\000i\000o\000n\000i\000s\000m\000\040\000f\000o\000r\000e\000g\000r\000o\000u\000n\000d\000\051}{section.11}% 26
    27	\BOOKMARK [2][-]{subsection.11.3}{\376\377\000T\000h\000e\000\040\000a\000c\000c\000o\000m\000p\000l\000i\000s\000h\000e\000d\000\040\000e\000l\000d\000e\000r\000\040\000\050\000P\000a\000r\000t\000\040\000I\000I\000I\000,\000\040\000p\000r\000i\000d\000e\000\040\000f\000o\000r\000e\000g\000r\000o\000u\000n\000d\000\051}{section.11}% 27
    28	\BOOKMARK [2][-]{subsection.11.4}{\376\377\000T\000h\000e\000\040\000y\000o\000u\000n\000g\000\040\000s\000c\000r\000u\000p\000u\000l\000o\000u\000s\000\040\000b\000e\000l\000i\000e\000v\000e\000r\000\040\000\050\000c\000o\000m\000p\000o\000s\000i\000t\000e\000\040\000o\000f\000\040\000a\000l\000l\000\040\000t\000h\000r\000e\000e\000\051}{section.11}% 28
    29	\BOOKMARK [1][-]{section.12}{\376\377\000C\000o\000n\000c\000l\000u\000s\000i\000o\000n\000:\000\040\000T\000h\000e\000\040\000K\000e\000n\000o\000t\000i\000c\000\040\000S\000h\000a\000p\000e\000\040\000o\000f\000\040\000J\000o\000y}{}% 29
    30	\BOOKMARK [1][-]{section*.3}{\376\377\000B\000i\000b\000l\000i\000o\000g\000r\000a\000p\000h\000y}{}% 30

exec
/usr/local/bin/zsh -lc 'ls -l papers/latex/synthesis.pdf papers/latex/synthesis.log papers/latex/synthesis.toc papers/latex/synthesis.out' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
-rw-r--r--  1 mlong  staff   38198 May  3 22:11 papers/latex/synthesis.log
-rw-r--r--  1 mlong  staff    8751 May  3 22:11 papers/latex/synthesis.out
-rw-r--r--  1 mlong  staff  440481 May  3 22:11 papers/latex/synthesis.pdf
-rw-r--r--  1 mlong  staff    3220 May  3 22:11 papers/latex/synthesis.toc

codex
No NEW or REMAINING LaTeX formatting issues found.

Confirmed:
- `synthesis.log` has no LaTeX/package warnings, overfull/underfull boxes, undefined refs/cites, or bookmark-token warnings.
- Arrow title fix is present at [synthesis.tex](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:372).
- Optional short titles are present at [synthesis.tex](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:548) and [synthesis.tex](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:792).
- `scripture` env is gone; `citepassage` remains used.
2026-05-04T04:13:30.592568Z ERROR codex_core::session: failed to record rollout items: thread 019df12f-a13d-7310-ab90-c16d91d3eef5 not found
tokens used
84,178
No NEW or REMAINING LaTeX formatting issues found.

Confirmed:
- `synthesis.log` has no LaTeX/package warnings, overfull/underfull boxes, undefined refs/cites, or bookmark-token warnings.
- Arrow title fix is present at [synthesis.tex](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:372).
- Optional short titles are present at [synthesis.tex](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:548) and [synthesis.tex](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/synthesis.tex:792).
- `scripture` env is gone; `citepassage` remains used.
