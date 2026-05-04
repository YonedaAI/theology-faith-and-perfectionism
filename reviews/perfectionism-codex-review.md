---
reviewer: codex (OpenAI)
type: formatting
paper: perfectionism
date: 2026-05-04T03:44:13Z
---

Reading additional input from stdin...
OpenAI Codex v0.125.0 (research preview)
--------
workdir: /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
model: gpt-5.5
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: high
reasoning summaries: none
session id: 019df116-23f6-79a2-87e8-8d8d2b9b2bf0
--------
user
Review the LaTeX file at /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex for LaTeX formatting issues: compilation errors, missing packages, broken references, inconsistent styling, overfull/underfull boxes, spacing problems, malformed commands, missing braces, undefined refs. List all issues with line numbers and fixes. Be terse and list-oriented.
codex
I’ll inspect the TeX source and try a local compile/log pass so the findings are grounded in actual LaTeX diagnostics plus source line checks.
exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/perfectionism.tex | sed -n '1,260p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
     1	\documentclass[11pt]{article}
     2	
     3	% --- Packages ---
     4	\usepackage[utf8]{inputenc}
     5	\usepackage[T1]{fontenc}
     6	\usepackage{lmodern}
     7	\usepackage[a4paper,margin=1in]{geometry}
     8	\usepackage{amsmath,amssymb,amsthm}
     9	\usepackage{textgreek}
    10	\usepackage{csquotes}
    11	\usepackage{microtype}
    12	\usepackage{graphicx}
    13	\usepackage{xcolor}
    14	\usepackage{enumitem}
    15	\usepackage{tcolorbox}
    16	\usepackage{everypage}
    17	\usepackage{tikz}
    18	\usepackage[hidelinks]{hyperref}
    19	\usepackage{cleveref}
    20	
    21	% --- Theorem-style environments adapted for theology ---
    22	\newtheoremstyle{theology}%
    23	  {1.2em}% above
    24	  {1.2em}% below
    25	  {\itshape}% body font
    26	  {}% indent
    27	  {\bfseries}% head font
    28	  {.}% punctuation after head
    29	  { }% space after head
    30	  {\thmname{#1}\thmnumber{ #2}\thmnote{ (#3)}}% head spec
    31	
    32	\theoremstyle{theology}
    33	\newtheorem{proposition}{Proposition}[section]
    34	\newtheorem{definition}[proposition]{Definition}
    35	\newtheorem{remark}[proposition]{Remark}
    36	\newtheorem{citation}[proposition]{Citation}
    37	\newtheorem{thesis}[proposition]{Thesis}
    38	
    39	% --- GrokRxiv sidebar ---
    40	\definecolor{grokrxivblue}{RGB}{20,40,90}
    41	\AddEverypageHook{%
    42	  \begin{tikzpicture}[remember picture,overlay]
    43	    \node[rotate=90,anchor=south,font=\sffamily\scriptsize\color{grokrxivblue}]
    44	      at ([xshift=0.35cm]current page.west|-current page.center)
    45	      {GrokRxiv \quad 2026.05.perfectionism \quad theology.pastoral \quad 2026-05-03};
    46	  \end{tikzpicture}%
    47	}
    48	
    49	% --- Title metadata ---
    50	\title{\bfseries Perfectionism: The Refusal to Be Saved\\[0.4em]
    51	  \large Towards a Theology of Grace Against the Performance Trap}
    52	\author{Matthew Long\\
    53	  The YonedaAI Collaboration, YonedaAI Research Collective\\
    54	  Chicago, IL\\
    55	  \texttt{matthew@yonedaai.com} \quad \href{https://yonedaai.com}{\texttt{https://yonedaai.com}}}
    56	\date{May 3, 2026}
    57	
    58	\begin{document}
    59	\maketitle
    60	
    61	\begin{abstract}
    62	\noindent
    63	This paper argues that perfectionism, in its clinically-recognized and religiously-disguised forms, is not the demanding edge of Christian holiness but its near opposite: a structural refusal to be saved by grace. We work outward from a careful word study of the New Testament's vocabulary for ``perfection''---\textgreek{τέλειος} (\textit{teleios}), \textgreek{καταρτίζω} (\textit{katartiz\=o}), \textgreek{τελειότης} (\textit{teleiot\=es})---and the Hebrew \textit{t\=am\^im}, showing that the lexical material almost never names flawlessness. The pivotal misreading of Matthew~5:48 as a demand for moral flawlessness is corrected by attention to the immediate context (love of enemies) and the Lucan parallel (Luke~6:36, ``be merciful''). We then trace the Reformation rediscovery---Luther's \textit{anfechtung}, \textit{simul iustus et peccator}, and the \textit{theologia crucis}; Calvin's careful distinction between the once-for-all forensic act of justification and the progressive work of sanctification---arguing that the perfectionist anxiety which haunts contemporary believers is, formally, a collapse of justification into sanctification. We engage Wesley's doctrine of Christian perfection on its own terms, distinguishing it from holiness-movement caricatures, before turning to modern grace voices from Richard Sibbes and Jonathan Edwards through Brennan Manning, Henri Nouwen, Timothy Keller, and Edward Welch. The clinical literature on perfectionism (Hewitt \& Flett, Frost, Shafran, Curran \& Hill) is summarized and brought into dialogue with the theological account; we argue against the \emph{adaptive perfectionism} thesis on both empirical and theological grounds. The paper concludes by arguing that rest---sabbath, confession, lament, friendship, and the means of grace---is, for the perfectionist, a form of repentance: the slow learning to receive a love one cannot earn.
    64	\end{abstract}
    65	
    66	\medskip
    67	\noindent\textbf{Keywords:} perfectionism, \textit{teleios}, Matthew 5:48, justification, sanctification, grace, Wesley, Luther, \textit{theosis}, Hewitt and Flett, Curran and Hill, pastoral theology.
    68	
    69	\medskip
    70	\noindent\textbf{Note on translation and ecumenical scope.}\quad Scripture is cited from the King James Version, both for its public-domain availability and for the Greek-transparency of its rendering of \textit{teleios} as ``perfect''---the very translation choice that has produced much of the pastoral problem this paper addresses. Where the KJV obscures a relevant nuance, modern translations (ESV, NRSV) and the Greek text are noted in line. Theologically, the paper proceeds primarily within a Protestant frame---Reformed-evangelical, with sympathetic engagement of Wesleyan resources---but it engages Roman Catholic and Eastern Orthodox material at the relevant junctures (notably the discussion of \textit{theosis} below) and does not regard the disorder it describes as confessionally bounded.
    71	
    72	\tableofcontents
    73	\bigskip
    74	\hrule
    75	\bigskip
    76	
    77	% =====================================================================
    78	\section{Introduction: Perfectionism, Holiness, and Excellence}
    79	% =====================================================================
    80	
    81	There is a familiar Christian sentence that sounds devout and is, in fact, a confession of unbelief: \emph{If I just try harder, God will love me more.} The sentence is rarely spoken aloud, because spoken aloud it is obviously wrong. Yet its silent operation in the interior life of countless believers underwrites a particular pathology of soul which the clinical literature now calls \emph{perfectionism} and which the historic Christian tradition has, in one register or another, diagnosed for two thousand years.
    82	
    83	This paper makes three claims. First, that perfectionism, properly defined, is a structural refusal of grace---a self-imposed condition that grace cannot satisfy by definition. Second, that the New Testament vocabulary of ``perfection,'' especially the much-abused \textgreek{τέλειος} of Matthew~5:48, has been mistranslated and mispreached into a demand for flawlessness which the Greek itself does not bear. Third, that the pastoral remedy for perfectionism is not increased effort but the rediscovery of rest---rest understood doctrinally (the finished work of Christ), liturgically (sabbath and the means of grace), and relationally (confession, friendship, lament).
    84	
    85	We must begin by clearing the conceptual ground. \emph{Holiness}, \emph{excellence}, and \emph{perfectionism} are commonly conflated; they are in fact distinct, and their conflation is itself a symptom of the disorder we are diagnosing.
    86	
    87	\begin{definition}[Holiness]
    88	Holiness, in Christian usage, is the quality of being set apart for and conformed to God---both a status (the believer is holy by union with Christ, 1~Cor 1:2) and a process (sanctification, 1~Thess~4:3). Its grammar is participatory: holiness is something done in us by the Spirit (2~Cor~3:18), not something achieved by us against the Spirit's verdict.
    89	\end{definition}
    90	
    91	\begin{definition}[Excellence]
    92	Excellence is the love of doing a thing well for the thing's sake, and ultimately for God's. It is craft offered as worship (Bezalel filled with the Spirit, Ex 31:1--5; Col 3:23). Excellence is patient, glad, and fruitful; it accepts limits, including the limits of one's own gift, and it is happy with finished work.
    93	\end{definition}
    94	
    95	\begin{definition}[Perfectionism]
    96	Perfectionism is the disposition to require flawless performance, by self or others, as a precondition for acceptance. It treats acceptance---by God, by oneself, by others---as a wage to be earned, and it grades each act of performance as either passing or failing in toto. Its inner experience is anxiety, harsh self-scrutiny, intolerance of mistake, and chronic shame; its theological structure is the refusal to be loved as one is.
    97	\end{definition}
    98	
    99	The differences are decisive. Holiness is gift before it is task; perfectionism is task without gift. Excellence loves the work; perfectionism fears the audit. Holiness is sustained by the Spirit; perfectionism exhausts the spirit. Excellence has a finishing line and a sabbath; perfectionism has neither.
   100	
   101	\begin{thesis}[Central thesis]
   102	\label{thesis:central}
   103	Perfectionism is to grace what idolatry is to worship: a structurally similar act that has substituted the wrong object. It looks like devotion to the One; it is in fact devotion to the self's unblemished record before the One. As such, it is an inverted form of pride---pride wearing the garments of self-flagellation---and it is healed not by intensified moral effort but by repentance into the gospel itself.
   104	\end{thesis}
   105	
   106	This thesis will be unfolded over the following sections. We begin with the lexical work without which the theological argument cannot land, since the standard pastoral mishandling of perfectionism in evangelical communities is, in large part, a translation problem.
   107	
   108	% =====================================================================
   109	\section{Word Study: \textit{Teleios}, \textit{Katartiz\=o}, \textit{Teleiot\=es}, and \textit{T\=am\^im}}
   110	% =====================================================================
   111	
   112	\subsection{\textgreek{τέλειος} (\textit{teleios})}
   113	
   114	The adjective \textgreek{τέλειος} occurs nineteen times in the New Testament. It derives from \textgreek{τέλος} (\textit{telos})---``end, goal, completion, purpose''---and means \emph{having reached its telos}. It is the word one would use of a fruit that has ripened, an animal that has reached maturity, a person who has come of age, an instrument that is fit for its purpose. In classical Greek philosophical usage, including Aristotle's \textit{Nicomachean Ethics}, \textit{teleios} is the technical term for that which has attained the end appropriate to its nature.
   115	
   116	Crucially, \textit{teleios} does \emph{not} primarily mean ``without flaw,'' although in some contexts (especially the Septuagint's \textgreek{ἄμωμος} territory) the senses overlap. The English word \emph{perfect}---through the Latin \textit{perfectus}, ``thoroughly made''---once carried this telic sense; modern English has narrowed it to flawlessness. The narrowing is itself part of the pastoral catastrophe.
   117	
   118	Consider the New Testament occurrences:
   119	
   120	\begin{itemize}[leftmargin=2em]
   121	  \item Matthew 5:48 (\textit{teleioi}, plural)---``Be ye therefore perfect.'' We will return to this verse at length.
   122	  \item Matthew 19:21---``If thou wilt be \textit{perfect} (\textit{teleios}), go and sell that thou hast.'' The young ruler's discipleship is incomplete, not flawed.
   123	  \item 1 Corinthians 2:6---``We speak wisdom among them that are \textit{perfect} (\textit{teleioi}).'' Paul means \emph{the mature}, in contrast to the carnal Corinthians of 3:1.
   124	  \item 1 Corinthians 13:10---``When that which is \textit{perfect} (\textit{to teleion}) is come, then that which is in part shall be done away.'' \emph{Wholeness} versus partiality, not flawlessness versus flaw.
   125	  \item 1 Corinthians 14:20---``Be not children in understanding\dots in understanding be men (\textit{teleioi}).''
   126	  \item Ephesians 4:13---``Till we all come \dots unto a perfect (\textit{teleion}) man, unto the measure of the stature of the fulness of Christ.'' The corporate body's \emph{maturity}.
   127	  \item Philippians 3:15---``Let us therefore, as many as be \textit{perfect} (\textit{teleioi}), be thus minded''---in a paragraph that began (3:12) ``not as though I had already attained, either were already \textit{perfect} (\textit{tetelei\=omai}).'' Paul calls himself and his hearers \textit{teleioi} (mature) precisely because they know they are not yet \textit{tetelei\=omai} (finished). The maturity is the not-yet-finishedness.
   128	  \item Colossians 1:28; 4:12---to ``present every man perfect''; ``stand perfect.''
   129	  \item Hebrews 5:14---``Strong meat belongeth to them that are of full age (\textit{telei\=on}).''
   130	  \item James 1:4---``Let patience have her \textit{perfect} (\textit{teleion}) work, that ye may be \textit{perfect} (\textit{teleioi}) and entire (\textit{holokl\=eroi}), wanting nothing.'' The pairing with \textit{holokl\=eros} (whole-in-every-part) is decisive: \textit{teleios} here is whole, not flawless.
   131	  \item James 1:17---``Every \textit{perfect} (\textit{teleion}) gift is from above.''
   132	  \item James 1:25---``the \textit{perfect} (\textit{teleion}) law of liberty.''
   133	  \item James 3:2---``If any man offend not in word, the same is a \textit{perfect} (\textit{teleios}) man.''
   134	  \item 1 John 4:18---``\textit{Perfect} (\textit{teleia}) love casteth out fear.'' The adjective qualifies \emph{love}.
   135	\end{itemize}
   136	
   137	\begin{proposition}[The semantic field of \textit{teleios}]
   138	\label{prop:teleios}
   139	The dominant New Testament sense of \textit{teleios} is \emph{mature, complete, whole, having reached the goal for which the thing was made}. The sense \emph{morally without flaw} is at most secondary and occurs nowhere unambiguously of human beings in the present life.
   140	\end{proposition}
   141	
   142	\subsection{\textgreek{καταρτίζω} (\textit{katartiz\=o})}
   143	
   144	The verb \textgreek{καταρτίζω} is the cognate process. In secular Greek it means to mend a net (Mark 1:19, of the disciples mending nets), to set a bone, to put an instrument in tune, to equip an army. In Pauline usage it is the verb of grace's restorative action upon brokenness:
   145	
   146	\begin{itemize}[leftmargin=2em]
   147	  \item Galatians 6:1---``restore (\textit{katartizete}) such an one in the spirit of meekness.''
   148	  \item 1 Thessalonians 3:10---``perfect (\textit{katartisai}) that which is lacking in your faith.''
   149	  \item Hebrews 13:21---``Make you perfect (\textit{katartisai}) in every good work.''
   150	  \item 1 Peter 5:10---``the God of all grace \dots make you perfect (\textit{katartisei}), stablish, strengthen, settle you.''
   151	\end{itemize}
   152	
   153	\begin{remark}
   154	The grammatical subject of \textit{katartiz\=o} is, characteristically, God or the Spirit; the believer is the \emph{object}. Perfection is something \emph{done to} us, not something we wring out of ourselves. The verb's mendings-and-mendings rhythm is the precise opposite of the perfectionist demand for the unbroken.
   155	\end{remark}
   156	
   157	\subsection{\textgreek{τελειότης} (\textit{teleiot\=es}) and \textgreek{τελειόω} (\textit{teleio\=o})}
   158	
   159	The noun \textit{teleiot\=es} (Col 3:14: ``love, which is the bond of \textit{perfectness}''; Heb 6:1) names the state of having reached the goal. The verb \textit{teleio\=o} (``to bring to completion'') is used both of Christ's atoning work---``it is finished'' (\textgreek{τετέλεσται}, John 19:30)---and of the believer's progressive completion. Hebrews 10:14 is decisive: ``By one offering he hath \textit{perfected} (\textit{tetelei\=oken}) for ever them that are sanctified.'' The believer is, by Christ's offering, already perfected \emph{forensically}, while still being sanctified \emph{progressively}. The two clauses live in the same sentence.
   160	
   161	\subsection{Hebrew \textit{t\=am\^im} (\textgreek{תָּמִים})}
   162	
   163	The Hebrew adjective \textit{t\=am\^im} (root \textgreek{תמם}, ``to be complete, whole'') is the Old Testament backdrop. It is used of sacrificial animals (``without blemish,'' Lev 22:21) but also and far more often of persons:
   164	
   165	\begin{itemize}[leftmargin=2em]
   166	  \item Genesis 6:9---``Noah was a just man and perfect (\textit{t\=am\^im}) in his generations.''
   167	  \item Genesis 17:1---``walk before me, and be thou perfect (\textit{t\=am\^im}).''
   168	  \item Job 1:1, 1:8, 2:3---Job is described as \textit{t\=am\^im} (``perfect and upright'') by Yahweh himself, in a book whose entire premise is that \textit{t\=am\^im} does \emph{not} mean flawless.
   169	  \item Psalm 18:23---``I was also upright (\textit{t\=am\^im}) before him.''
   170	  \item Deuteronomy 18:13---``Thou shalt be perfect (\textit{t\=am\^im}) with the LORD thy God.''
   171	\end{itemize}
   172	
   173	The semantic core is \emph{wholehearted}, \emph{undivided}, \emph{single-eyed toward God}. Job is \textit{t\=am\^im} while sitting in ashes. David is \textit{t\=am\^im} after Bathsheba, in the sense that his repentance is whole. The Septuagint regularly translates \textit{t\=am\^im} as \textit{teleios} or \textit{am\=omos} (``unblemished''), so the Hebrew gives us the right idiomatic background for the Greek.
   174	
   175	\begin{proposition}[The Hebrew/Greek convergence]
   176	\label{prop:tamim}
   177	\textit{T\=am\^im} and \textit{teleios} converge on \emph{wholehearted maturity-toward-God}, not on flawless performance. The translation traditions which read either word as moral flawlessness import a meaning the source languages do not bear.
   178	\end{proposition}
   179	
   180	% =====================================================================
   181	\section{Reading Matthew 5:48: The \textit{Teleios} of Love}
   182	% =====================================================================
   183	
   184	\subsection{The text and its context}
   185	
   186	\textit{\textgreek{Ἔσεσθε οὖν ὑμεῖς τέλειοι ὡς ὁ πατὴρ ὑμῶν ὁ οὐράνιος τέλειός ἐστιν.}}
   187	
   188	\begin{quote}
   189	``Be ye therefore perfect, even as your Father which is in heaven is perfect.'' (Matt 5:48, KJV)
   190	\end{quote}
   191	
   192	The verse is the climactic clause of the sixth and final antithesis in the Sermon on the Mount (5:43--48), which expounds the love of enemies. Its \textit{oun} (``therefore'') ties it directly to what precedes:
   193	
   194	\begin{quote}
   195	\small
   196	``Ye have heard that it hath been said, Thou shalt love thy neighbour, and hate thine enemy. But I say unto you, Love your enemies, bless them that curse you\dots that ye may be the children of your Father which is in heaven: for he maketh his sun to rise on the evil and on the good, and sendeth rain on the just and on the unjust. For if ye love them which love you, what reward have ye? do not even the publicans the same?\dots Be ye therefore perfect, even as your Father which is in heaven is perfect.'' (Matt 5:43--48)
   197	\end{quote}
   198	
   199	The \textit{teleios} of v.~48 is therefore the \textit{teleios} of \emph{indiscriminate love that mirrors the Father's indiscriminate kindness}. The standard is not flawlessness but the comprehensive scope of love: love that does not contract under the pressure of hostility, that does not ration itself by deservingness, that is whole because the Father's love is whole.
   200	
   201	\subsection{The Lucan parallel: Luke 6:36}
   202	
   203	The parallel rendering in Luke's Sermon on the Plain is the exegetical Rosetta Stone:
   204	
   205	\begin{quote}
   206	``Be ye therefore merciful, as your Father also is merciful.'' (Luke 6:36, KJV)\\
   207	\textit{\textgreek{Γίνεσθε οἰκτίρμονες, καθὼς [καὶ] ὁ πατὴρ ὑμῶν οἰκτίρμων ἐστίν.}}
   208	\end{quote}
   209	
   210	Where Matthew has \textit{teleioi}, Luke has \textit{oiktirmones} (``merciful, compassionate''). The two evangelists are reporting the same dominical tradition; they understood \textit{teleios} as predicated of mercy. Matthew's audience, more immersed in Jewish wisdom traditions, hears \textit{t\=am\^im}-language; Luke's audience, more Gentile, hears compassion-language. Both translate the same Aramaic original (most plausibly some form of \textit{g\v{e}m\^ir} or \textit{shel\^im}, ``complete'') by the term most accessible to their hearers.
   211	
   212	\begin{proposition}[The exegetical conclusion]
   213	\label{prop:matt548}
   214	Matthew~5:48 commands the believer to a \emph{completeness of love that mirrors the Father's indiscriminate kindness}, not a moral flawlessness that mirrors the Father's metaphysical purity. The verse is an enabling promise of moral scope, not a crushing demand for moral altitude.
   215	\end{proposition}
   216	
   217	\begin{remark}[Why the misreading persists]
   218	The misreading persists because (i) \textit{perfect} in modern English has narrowed to flawlessness; (ii) the verse is often quoted in isolation from its context in the antitheses; (iii) preachers seeking to motivate moral effort find the misreading rhetorically useful; and (iv) the misreading flatters the perfectionist's existing pathology, supplying it with a proof-text. The result is what one might call the \emph{Sermon on the Mount neurosis}: a text designed to display the Father's kindness deployed to weaponize the believer's self-scrutiny.
   219	\end{remark}
   220	
   221	\subsection{Patristic readings of Matthew 5:48}
   222	
   223	The patristic commentators do not read the verse perfectionistically. \textbf{John Chrysostom} (\textit{Hom. on Matthew} 18) glosses it as the call to imitate the Father's universal benevolence: ``He brings forward the example of the Father, that he might encourage us with the magnitude of the gift.'' \textbf{Augustine} (\textit{De Sermone Domini in Monte} I.21) reads the perfection in question as the perfection \emph{of charity}, distinguishing it from the eschatological perfection of the resurrection. \textbf{Gregory of Nyssa} (\textit{De Beatitudinibus}) reads the imitative perfection as participation, not equivalence: we cannot be \textit{teleioi} as God is \textit{teleios} in the same mode; we are summoned, rather, to a creaturely mirroring of the divine love.
   224	
   225	The patristic consensus, where it can be located, treats Matthew 5:48 \emph{proleptically}: the command names an eschatological promise inaugurated now through participation in Christ and consummated only in the resurrection (cf.\ Gregory of Nyssa, \textit{De vita Moysis}, on the soul's \textit{epektasis}---from \textit{epekteinomai}, ``to stretch forward''---the endless and joyful reaching of the redeemed soul deeper into the inexhaustible God). On this reading the \textit{teleios} of v.~48 is at once present (in seed, by union with Christ) and future (in flower, in glory). The perfectionist's mistake is to require, in the seed, what is promised only to the flower.
   226	
   227	% =====================================================================
   228	\section{Old Testament Soil: \textit{T\=am\^im}, Job, and the Limits of Righteousness}
   229	% =====================================================================
   230	
   231	\subsection{The wholehearted as \textit{t\=am\^im}}
   232	
   233	The Old Testament's vocabulary of integrity is striking for its absence of perfectionism. The patriarchs are called \textit{t\=am\^im} in narratives that include their failures: Noah's drunkenness (Gen 9), Abraham's deceptions (Gen 12; 20), Jacob's manipulations (Gen 27, 30). The wholeheartedness in view is not moral flawlessness but undivided allegiance---the same orientation we name with the New Testament's \textit{akeraios} (Phil 2:15, ``unmixed, sincere'') or \textit{haplous} (Matt 6:22, ``single, simple-eyed'').
   234	
   235	\subsection{Job: the \textit{t\=am\^im} man on the ash-heap}
   236	
   237	The book of Job is perhaps the Old Testament's deepest critique of perfectionism, precisely because Job is named \textit{t\=am\^im} by Yahweh in the prologue (1:8) and yet undergoes the cycle of accusation, self-defense, and finally self-relinquishment that the perfectionist most fears. Job's friends are perfectionists in the structural sense: they read suffering as evidence of moral failure and demand from Job a self-audit he cannot deliver. Job's eventual repentance (42:6, ``I abhor myself, and repent in dust and ashes'') is repentance not for moral flaws but for the demand that he be able to comprehend God's economy. The \textit{t\=am\^im} man's growth into greater \textit{t\=am\^im}-ness occurs through his loss of the demand to be vindicated---a thoroughly anti-perfectionist trajectory.
   238	
   239	\subsection{Ecclesiastes 7:16}
   240	
   241	\begin{quote}
   242	``Be not righteous over much; neither make thyself over wise: why shouldest thou destroy thyself?'' (Eccl 7:16, KJV)
   243	\end{quote}
   244	
   245	This verse has scandalized commentators since at least Augustine. Read in its Qoheleth-context, where the whole book is a sustained meditation on the limits of wisdom and the inscrutability of God's providence, it is precisely the warning the perfectionist needs: there is a kind of overreaching in righteousness---an attempt to be more righteous than the human creature was made to be---which destroys.
   246	
   247	The Hebrew is \textit{al-tihye tsaddiq harbeh}, ``do not become exceedingly righteous.'' The verb is reflexive: do not \emph{make yourself} excessively righteous. Qoheleth is not commending vice; he is warning against a particular self-defeating piety, the piety that supposes one can outrun one's creaturehood by sufficient ardour.
   248	
   249	Bonhoeffer's twentieth-century critique of the ``visionary ideal'' is the direct heir of Qoheleth's warning: in both, the danger is not the love of the good but the imposition of an idealized version of the good upon a creaturely reality that cannot bear it.
   250	
   251	\begin{citation}[Bonhoeffer on the will to be good]
   252	``God hates visionary dreaming; it makes the dreamer proud and pretentious. The man who fashions a visionary ideal of community demands that it be realized by God, by others, and by himself.'' (\textit{Life Together}, ch.~1)
   253	\end{citation}
   254	
   255	% =====================================================================
   256	\section{The New Testament Against Performance-Righteousness}
   257	% =====================================================================
   258	
   259	\subsection{Galatians: the structural critique}
   260	

exec
/usr/local/bin/zsh -lc 'pwd && rg --files' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
reviews/expectations-review-round-2.md
reviews/perfectionism-review.md
reviews/perfectionism-codex-review.md
reviews/perfectionism-review-round-1.md
reviews/pride-codex-review.md
reviews/perfectionism-review-round-4.md
reviews/pride-review-round-1.md
reviews/perfectionism-review-round-3.md
reviews/pride-review-round-2.md
reviews/perfectionism-review-round-2.md
reviews/pride-review-round-3.md
reviews/expectations-review.md
reviews/pride-review.md
reviews/expectations-codex-review.md
reviews/expectations-review-round-1.md
papers/latex/perfectionism.log
papers/latex/perfectionism.aux
papers/latex/expectations.tex
papers/latex/pride.tex
papers/latex/perfectionism.tex
papers/latex/perfectionism.toc
papers/latex/perfectionism.out
papers/latex/perfectionism.pdf

codex
The file is long and already has prior build artifacts. I’m going to read the rest of the source and run `pdflatex` in nonstop mode so line-numbered warnings/errors come from the current file, not stale logs.
exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/perfectionism.tex | sed -n '261,620p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   261	The Galatian heresy is, structurally, perfectionism in religious dress. Paul's question---``Are ye so foolish? having begun in the Spirit, are ye now made perfect (\textit{epitelei\-sthe}) by the flesh?'' (Gal 3:3)---uses the very vocabulary of telic completion the perfectionist hears as command. The answer the Galatians had reached, and which Paul declared a different gospel (1:6--9), was that justification could be initiated by grace and \emph{completed} by works. This is precisely the perfectionist's structural error.
   262	
   263	\begin{proposition}[The Galatian structure of perfectionism]
   264	\label{prop:galatian}
   265	Perfectionism is the Galatian heresy applied to the interior life. It accepts that justification is a gift but treats sanctification (or, more often, the felt assurance of justification) as an achievement. It thereby reintroduces, within the believer's psychology, the legalism Paul had banished from the believer's doctrine.
   266	\end{proposition}
   267	
   268	\subsection{Philippians 3:8--9 and 12--15}
   269	
   270	\begin{quote}
   271	``Yea doubtless, and I count all things but loss for the excellency of the knowledge of Christ Jesus my Lord\dots and be found in him, not having mine own righteousness, which is of the law, but that which is through the faith of Christ, the righteousness which is of God by faith.'' (Phil 3:8--9)
   272	\end{quote}
   273	
   274	The two-clause structure is precise: ``not having mine own righteousness\dots but that which is through the faith of Christ.'' The whole pastoral problem of perfectionism lives in the comma. The perfectionist functions, day after day, as if the first clause were an aspiration and the second a backup. The gospel reverses the order: the second is the foundation, the first an impossibility from which we have been delivered.
   275	
   276	Then Paul, immediately, in 3:12:
   277	
   278	\begin{quote}
   279	``Not as though I had already attained, either were already perfect (\textit{tetelei\=omai}): but I follow after, if that I may apprehend that for which also I am apprehended of Christ Jesus.''
   280	\end{quote}
   281	
   282	\textit{Tetelei\=omai} is the perfect tense of \textit{teleio\=o}: ``I have not been completed.'' The apostle, in a spiritual maturity unmatched in church history, here disavows present completion. The perfectionist demands what Paul refuses to claim. The disavowal is itself a model: spiritual maturity \emph{includes} the confession of incompleteness.
   283	
   284	\subsection{2 Corinthians 5:21 and 12:9--10}
   285	
   286	\begin{quote}
   287	``For he hath made him to be sin for us, who knew no sin; that we might be made the righteousness of God in him.'' (2~Cor~5:21)
   288	\end{quote}
   289	
   290	The doctrine of imputation, classically taught in this verse, is the categorical solvent of perfectionism. The believer's righteousness is \emph{Christ's righteousness}, alien (\textit{aliena}, in Luther's term) and yet truly given. The perfectionist who tries to manufacture his own is, structurally, refusing the imputed gift in favour of an inferior homemade product.
   291	
   292	\begin{quote}
   293	``My grace is sufficient for thee: for my strength is made perfect (\textit{teleitai}) in weakness\dots when I am weak, then am I strong.'' (2~Cor~12:9--10)
   294	\end{quote}
   295	
   296	\textit{Teleitai}---``is brought to its goal.'' The verb of perfection is here predicated of God's strength, with the believer's weakness as the medium. The economy is exactly inverted from the perfectionist's: weakness is not the obstacle to perfection but the location of it.
   297	
   298	\subsection{Romans 7: the wretched man}
   299	
   300	Romans 7:14--25 is the New Testament's frankest portrait of the believer's continuing experience of failure---``the good that I would I do not: but the evil which I would not, that I do'' (7:19)---culminating in ``O wretched man that I am! who shall deliver me?'' (7:24) and the doxological reply, ``I thank God through Jesus Christ our Lord'' (7:25). Whatever its precise referent in Pauline biography, the passage stands as a permanent demonstration that the New Testament does not teach the disappearance of struggle in this life. The perfectionist, operating on the assumption that genuine sanctification eliminates ongoing failure, is in formal disagreement with Paul.
   301	
   302	% =====================================================================
   303	\section{The Reformation Rediscovery}
   304	% =====================================================================
   305	
   306	\subsection{Luther's \textit{Anfechtung}}
   307	
   308	The young Augustinian friar Martin Luther, by his own testimony, exhausted himself in the quest for an unaccusing conscience. He confessed daily, sometimes hourly; he scourged himself; he attempted, by every means his order made available, to be \textit{teleios} in the sense of unblemished before God. The result was \textit{Anfechtung}---spiritual assault---the haunting interior experience of being unable to satisfy God. Luther's \textit{Anfechtung} is, in the literary record, the most articulate first-person account of clinical perfectionism in Christian history.
   309	
   310	The breakthrough came at Romans 1:17. \textit{Iustitia Dei} (``the righteousness of God''), Luther had read as the standard against which God measured him. He now saw that it was, in the verse's own grammar, \emph{the righteousness God gives to faith}. The same Greek phrase named both the fearful standard and the gift; the gift was the ground on which the standard was satisfied.
   311	
   312	\begin{citation}[Luther on the breakthrough]
   313	``Then I grasped that the righteousness of God is that righteousness by which through grace and sheer mercy God justifies us through faith. Thereupon I felt myself to be reborn and to have gone through open doors into paradise. The whole of Scripture took on a new meaning.'' (\textit{Preface to Latin Writings}, 1545)
   314	\end{citation}
   315	
   316	\subsection{\textit{Simul iustus et peccator}}
   317	
   318	The Reformation slogan \textit{simul iustus et peccator}---``at once righteous and a sinner''---is the formal dismissal of perfectionism as a Christian condition. The believer is, on Luther's account, simultaneously and without contradiction (i) declared righteous on account of Christ's imputed righteousness and (ii) actually a sinner whose sanctification is incomplete. The \textit{simul} prevents both presumption (denying the sinful remainder) and despair (denying the righteous verdict).
   319	
   320	The perfectionist's existential question---``how can I be both righteous and continuing to fail?''---is answered: \emph{by the same gospel that justifies you}. The continuing failure does not impeach the verdict. The verdict does not anesthetize the failure. The Christian life is the long learning to live in the \textit{simul}.
   321	
   322	\subsection{Luther's \textit{Theologia Crucis}}
   323	
   324	In the Heidelberg Disputation of 1518 (theses 19--22), Luther distinguished the \textit{theologus gloriae} (theologian of glory) from the \textit{theologus crucis} (theologian of the cross). The theologian of glory ``calls evil good and good evil'' and ``prefers works to suffering, glory to the cross, strength to weakness, wisdom to folly.'' The theologian of the cross ``calls the thing what it actually is.'' Perfectionism, in this taxonomy, is a theology of glory worn by a wounded conscience: it calls weakness evil and strength good, and refuses to find God where God has chosen to be found---in the cross, in weakness, in the broken thing being mended.
   325	
   326	\subsection{Calvin: the order of justification and sanctification}
   327	
   328	John Calvin, in \textit{Institutes} III.11--14, gave the Reformed doctrine of justification its most systematic form. Justification is a once-for-all forensic act: God declares the believer righteous on the ground of Christ's imputed righteousness, received by faith. Sanctification is the progressive renewal of the believer by the Spirit. Both are fruits of union with Christ; both are received together; but they are distinct, and they have different temporal structures. Justification is complete; sanctification is in progress.
   329	
   330	\begin{proposition}[The pastoral diagnosis]
   331	\label{prop:collapse}
   332	The structural error of perfectionism is the collapse of justification into sanctification: the believer treats present sanctifying-work-still-to-do as evidence that justification has not yet been adequate. The pastoral remedy is to maintain the distinction. \emph{Justification is finished; sanctification is in progress; both are gift; neither is your work.}
   333	\end{proposition}
   334	
   335	% =====================================================================
   336	\section{Wesley's Christian Perfection: What It Is and Is Not}
   337	% =====================================================================
   338	
   339	The doctrine of \emph{Christian perfection} or \emph{entire sanctification}, associated with John Wesley and the holiness traditions descended from him, is sometimes invoked as theological warrant for perfectionism. This is a misreading of Wesley.
   340	
   341	What Wesley meant by Christian perfection, as articulated in \textit{A Plain Account of Christian Perfection} (1766), was not flawlessness but \emph{perfect love}---the heart's affection so wholly oriented toward God and neighbour that no rival love retains structural priority. Wesley explicitly listed what perfection \emph{is not}:
   342	
   343	\begin{itemize}[leftmargin=2em]
   344	  \item It is \emph{not} freedom from ignorance.
   345	  \item It is \emph{not} freedom from mistake.
   346	  \item It is \emph{not} freedom from infirmities (involuntary deviations).
   347	  \item It is \emph{not} freedom from temptation.
   348	  \item It is \emph{not} a state from which one cannot fall.
   349	\end{itemize}
   350	
   351	What it \emph{is} is a settled, habitual, Spirit-wrought love which has overcome the dominion (not the presence) of contrary affections. The biblical anchors are 1 John 4:18 (``perfect love casteth out fear'') and Matthew 22:37--40 (the great commandment); the experiential analogue is the kind of integrated love which the saints display.
   352	
   353	\begin{proposition}[Wesley's perfection vs. perfectionism]
   354	\label{prop:wesley}
   355	Wesley's Christian perfection is \emph{teleios} as predicated of \emph{love}. Perfectionism, as we have defined it, is \emph{teleios} as predicated of \emph{performance}. The two are not merely distinct but opposed: one is the outflow of received grace, the other the manufacture of unreceived merit.
   356	\end{proposition}
   357	
   358	The pastoral wreckages associated with the holiness movement of the nineteenth and twentieth centuries arise primarily from misreading Wesley through the flawlessness lens that Wesley explicitly disowned. Where the doctrine has been preached as ``you should never sin again,'' the predictable result has been despair, hypocrisy, or both. Where it has been preached as ``the Spirit can so fill your heart with the Father's love that lesser loves lose their ruling power,'' the result has often been a luminous, costly, and joyful sanctity.
   359	
   360	% =====================================================================
   361	\section{Ecumenical Soundings: Catholic Merit and Orthodox \textit{Theosis}}
   362	% =====================================================================
   363	
   364	The argument so far has proceeded primarily within a Protestant frame, and the paper's principal interlocutors are the Magisterial Reformers and the traditions descended from them. It would be both ecumenically responsible and exegetically illuminating to register, however briefly, how the Roman Catholic and Eastern Orthodox traditions handle the same material---each of which has resources both for and against the perfectionist temptation.
   365	
   366	\subsection{Roman Catholic theology after Trent}
   367	
   368	Post-Tridentine Catholic teaching distinguishes carefully between justification (which is a real, transformative gift of infused grace, not merely an external imputation) and the believer's subsequent merit, which is itself the operation of grace within a person made truly righteous. The Council of Trent (Session VI, 1547) anathematized the view that justifying righteousness is a fiction, but it equally anathematized the view that the justified can stand before God on the basis of unaided merit. The Thomistic distinction between \textit{meritum de condigno} (condign merit, a true claim in justice) and \textit{meritum de congruo} (congruous merit, a fittingness rather than a claim) is best read in light of Aquinas's prior insistence that all human merit before God is itself the operation of grace---``God is not enriched by our justice'' (\textit{Summa} I-II q.~114 a.~1)---so that even condign merit is, at root, the activity of God's grace within a person made truly righteous. The treasury of grace (the sacraments, the communion of saints, the prayers of the church) is precisely a corporate resource against the individualist audit.
   369	
   370	The 1999 \textit{Joint Declaration on the Doctrine of Justification}, signed by the Lutheran World Federation and the Roman Catholic Church (and later affirmed by the World Methodist Council, the World Communion of Reformed Churches, and the Anglican Communion), articulates exactly this convergence: ``By grace alone, in faith in Christ's saving work and not because of any merit on our part, we are accepted by God.'' Whatever remaining differences between the traditions may exist on the metaphysics of justification, the Declaration establishes a shared confessional ground from which to repudiate perfectionism: human cooperation with grace is itself a gift of grace, and so it is not the basis of acceptance.
   371	
   372	There are nevertheless modes of Catholic spirituality, particularly in popular piety, in which a perfectionist anxiety has historically taken root---scrupulosity has its own canonical pastoral literature, from Alphonsus Liguori through Francis de Sales, and the latter's \textit{Introduction to the Devout Life} contains some of the most exquisite anti-perfectionist counsel in the tradition. ``Have patience with all things,'' de Sales wrote, ``but, first of all with yourself.'' The Catholic resources against perfectionism are, on the whole, substantial; the Catholic risks are not the ones a Protestant audit-anxiety projects onto them.
   373	
   374	\subsection{Eastern Orthodox \textit{theosis}}
   375	
   376	The Eastern Orthodox doctrine of \textit{theosis} or \textit{deification}---the believer's growing participation, by grace, in the divine energies (Maximus the Confessor, Gregory Palamas)---is in fact the most thoroughly \emph{telic} soteriology in the Christian tradition. To be saved, on the Orthodox account, is to be brought, over the long arc of one's life and into the resurrection, into ever-deeper participation in the life of God. This is \textit{teleios} as a process, not as a sudden audit.
   377	
   378	The Orthodox tradition is therefore strikingly congenial to the present argument. \textit{Theosis} treats the Christian life as growth into a goal that is both gift (the divine energies are uncreated, unmerited, given) and path (the believer cooperates, in the Spirit, over time). It rules out perfectionism in the same gesture by which it rules out indolence: the goal is real and the goal is gift. Gregory of Nyssa's \textit{epektasis} (the soul's endless reaching into the inexhaustible God) is the Orthodox antidote to a flat ``have I arrived?'' question; the answer is always ``you are arriving, and you will go on arriving forever.''
   379	
   380	\begin{proposition}[The ecumenical convergence]
   381	\label{prop:ecumenical}
   382	The Reformation rediscovery of justification by faith, the Catholic insistence that justifying grace is a real transformation, and the Orthodox vision of \textit{theosis} as graced participation, converge on the rejection of perfectionism so understood. The disorder is not a confessional possession; neither is the cure.
   383	\end{proposition}
   384	
   385	% =====================================================================
   386	\section{Post-Reformation Pastoral Tradition: Sibbes, Edwards, Newton}
   387	% =====================================================================
   388	
   389	\subsection{Sibbes' \textit{Bruised Reed}}
   390	
   391	Richard Sibbes (1577--1635), in \textit{The Bruised Reed} (1630), takes Isaiah 42:3 / Matthew 12:20---``A bruised reed shall he not break, and the smoking flax shall he not quench''---as the central image of Christ's pastoral economy. The bruised reed is the believer who has been broken, often by his own sin and his own attempts at self-repair; the smoking flax is the faith that scarcely glows. Christ's posture toward both is not the perfectionist's audit but the Father's tenderness.
   392	
   393	\begin{citation}[Sibbes]
   394	``There is more mercy in Christ than sin in us\dots If Christ would not have us discouraged, why should we discourage ourselves?''
   395	\end{citation}
   396	
   397	Sibbes is the seventeenth-century counterpart to twenty-first-century grace recovery literature: the bruised, having internalized the demand for an unbruised performance, must be persuaded that the Saviour came specifically for the bruised.
   398	
   399	\subsection{Edwards on Religious Affections}
   400	
   401	Jonathan Edwards' \textit{Religious Affections} (1746) addresses a different but related disorder: how to distinguish true grace from its counterfeits. Edwards offers twelve ``signs'' of gracious affections, none of which is moral flawlessness. The signs are interior orientations of the heart---the love of God for God's sake, hatred of sin as sin, hunger for spiritual things, humility---which can persist alongside ongoing failure. Edwards' criterion shifts the diagnostic question from \emph{has my behavior been flawless?} to \emph{is my heart oriented toward God?}, a shift that disarms the perfectionist audit.
   402	
   403	\subsection{Newton: pastoring the perfectionist}
   404	
   405	John Newton (1725--1807) was perhaps the eighteenth century's most pastorally astute counsellor of struggling believers. His \textit{Cardiphonia} letters return again and again to the theme of growth-through-failure. The Christian, Newton writes, ``must be content to be a learner all his days,'' and ``a sinner, justly the object of indignation in himself, but freely accepted in the Beloved.'' Newton's gift was the marriage of unflinching realism about the believer's continuing sin with unflinching confidence in the Saviour's continuing acceptance.
   406	
   407	% =====================================================================
   408	\section{Modern Grace Voices: Manning, Nouwen, Keller, Welch}
   409	% =====================================================================
   410	
   411	\subsection{Brennan Manning: the ragamuffin gospel}
   412	
   413	Brennan Manning (1934--2013), an Irish-American Franciscan turned writer, recovered for late-twentieth-century evangelicalism the language of grace addressed precisely to the unsuccessful Christian. His central category is \emph{the imposter}: the false self constructed to be lovable, the self who performs because it does not believe in being loved-as-it-is.
   414	
   415	\begin{citation}[Manning]
   416	``My deepest awareness of myself is that I am deeply loved by Jesus Christ and I have done nothing to earn it or deserve it.'' (\textit{Abba's Child})
   417	\end{citation}
   418	
   419	Manning's diagnosis of the imposter and his prescription---``define yourself radically as one beloved by God''---map exactly onto the perfectionist condition.
   420	
   421	\subsection{Henri Nouwen: the elder brother}
   422	
   423	Henri Nouwen (1932--1996), in \textit{The Return of the Prodigal Son} (1992), reads Luke 15 with attention to the \emph{elder brother}, who has stayed home, kept the rules, served the father, and yet refuses the feast. The elder brother, Nouwen argues, is the perfectionist: his obedience has been transactional, his record has been impeccable, and his joy has been small. The Father's invitation to him---``all that I have is thine'' (Luke 15:31)---is the gospel addressed not to the prodigal's licence but to the elder's audit. The elder brother must, like the younger, come home; the only question is whether his unsung perfectionism will let him.
   424	
   425	\subsection{Tim Keller: the prodigal God}
   426	
   427	Tim Keller's \textit{The Prodigal God} (2008) develops Nouwen's reading: the parable, properly understood, has \emph{two} prodigals, and the one in greater spiritual peril is often the elder. Keller's pastoral diagnosis of perfectionism is that it is religious self-justification: the elder's resentment shows that his service was payment, not love. Keller links the perfectionist disorder to what he calls \emph{counterfeit gods}---created goods turned into ultimate goods. Performance, achievement, and the unblemished record are functioning as God; the gospel disenthrones them.
   428	
   429	\subsection{Edward Welch: the fear of man}
   430	
   431	Edward Welch's \textit{When People Are Big and God Is Small} (1997) names a structural feature of perfectionism that the clinical literature has corroborated: the \emph{socially-prescribed} dimension. The perfectionist believes that he or she must be flawless because \emph{others}---God, parents, peers, an internalized audience---require it. Welch identifies this as the fear of man, an anthropocentric piety that displaces the fear of the Lord. The recovery is Christological: only when the Lord becomes large does the audience shrink to its proper size.
   432	
   433	% =====================================================================
   434	\section{Clinical Perfectionism: The Empirical Literature}
   435	% =====================================================================
   436	
   437	\subsection{Hewitt and Flett's multidimensional model (1991)}
   438	
   439	Paul Hewitt and Gordon Flett, in their 1991 paper in the \textit{Journal of Personality and Social Psychology}, introduced the \emph{Multidimensional Perfectionism Scale} (MPS-H), distinguishing three dimensions of perfectionism by their interpersonal direction:
   440	
   441	\begin{itemize}[leftmargin=2em]
   442	  \item \textbf{Self-oriented perfectionism (SOP):} exacting standards directed at the self.
   443	  \item \textbf{Other-oriented perfectionism (OOP):} exacting standards directed at others.
   444	  \item \textbf{Socially-prescribed perfectionism (SPP):} the belief that \emph{others} require flawlessness of the self.
   445	\end{itemize}
   446	
   447	The empirical pattern is striking. Self-oriented perfectionism is positively correlated with achievement striving but also with depression and anxiety. Other-oriented perfectionism is associated with hostility, dissatisfaction in relationships, and authoritarianism. Socially-prescribed perfectionism is the most consistently maladaptive: it predicts depression, anxiety, suicidal ideation, eating disorders, and burnout across populations.
   448	
   449	\subsection{Frost's MPS (1990)}
   450	
   451	Randy Frost and colleagues' \emph{Multidimensional Perfectionism Scale} (MPS-F, 1990) parses perfectionism along somewhat different lines:
   452	
   453	\begin{itemize}[leftmargin=2em]
   454	  \item Concern over Mistakes (CM)
   455	  \item Doubts about Actions (DA)
   456	  \item Personal Standards (PS)
   457	  \item Parental Expectations (PE)
   458	  \item Parental Criticism (PC)
   459	  \item Organization (O)
   460	\end{itemize}
   461	
   462	The diagnostically central subscales for clinical pathology are CM and DA, which together constitute what Shafran et al. would later call \emph{maladaptive evaluative concerns}. PS in isolation is less consistently pathological; it is the combination of high standards \emph{with} crushing concern over mistakes that produces the clinical picture.
   463	
   464	\subsection{Shafran et al.\ on clinical perfectionism (2002)}
   465	
   466	Roz Shafran, Zafra Cooper, and Christopher Fairburn, in a now-canonical 2002 paper in \textit{Behaviour Research and Therapy}, defined \emph{clinical perfectionism} as ``the overdependence of self-evaluation on the determined pursuit of personally demanding standards in at least one highly salient domain, despite adverse consequences.'' The definition is precise: it is not the standards themselves but the \emph{contingency of self-worth} on the standards that constitutes the disorder. Their model has been generative for cognitive-behavioural treatment protocols (Shafran, Egan \& Wade 2010).
   467	
   468	\subsection{Curran and Hill's cohort meta-analysis (2019)}
   469	
   470	Thomas Curran and Andrew Hill, in their \textit{Psychological Bulletin} meta-analysis (2019; first posted online 2017), examined data from 41,641 American, Canadian, and British college students from 1989 to 2016, and reported significant linear increases over time in all three Hewitt-Flett dimensions, with the steepest rise in socially-prescribed perfectionism (a 33\% increase). They identify three plausible cultural drivers: (i) meritocratic ideology and educational competition; (ii) the rise of social media and curated self-presentation; (iii) parental anxiety transmission in an environment of perceived scarcity. The data are correlational and the interpretation contested, but the trend itself is robust across multiple instruments and populations.
   471	
   472	\subsection{Perfectionism and pathology}
   473	
   474	The empirical literature converges on several findings:
   475	
   476	\begin{itemize}[leftmargin=2em]
   477	  \item Perfectionism (especially SPP) is a robust longitudinal predictor of depression (Smith, Sherry, Chen et al., 2018, meta-analysis).
   478	  \item It is implicated in anxiety disorders, OCD, and eating disorders as a transdiagnostic process (Egan, Wade, Shafran 2011).
   479	  \item It is associated with elevated suicidality, particularly through the pathway of hopelessness (Hewitt, Flett, Mikail).
   480	  \item It contributes to burnout in high-achieving professional populations.
   481	  \item It is heritable to a moderate degree (estimates around 0.30--0.50) and is also shaped by parenting (especially harsh and conditional parental approval).
   482	\end{itemize}
   483	
   484	\subsection{The adaptive-vs-maladaptive debate}
   485	
   486	A long-running debate in the personality literature concerns whether there is such a thing as \emph{adaptive} or \emph{healthy} perfectionism. Stoeber and Otto (2006) argued for a two-factor structure in which ``perfectionistic strivings'' are adaptive while ``perfectionistic concerns'' are maladaptive. Greenspon, Flett, Hewitt, and others have argued that the so-called adaptive form is misnamed: what is adaptive is \emph{conscientious excellence}, which is not perfectionism at all because it lacks the constitutive feature of perfectionism, namely the contingency of self-worth on flawlessness.
   487	
   488	\begin{proposition}[The Christian verdict on adaptive perfectionism]
   489	\label{prop:adaptive}
   490	The empirical literature is genuinely divided: when high standards are isolated from harsh self-criticism, ``perfectionistic strivings'' (in Stoeber and Otto's terminology) do correlate, in some studies, with positive outcomes. The present argument does not deny this finding. Theologically, however, what the gospel re-describes as Spirit-empowered excellence---love of God's glory expressed in disciplined, joyful work---is not best named \emph{perfectionism} at all, because the term retains, even in its ``adaptive'' usage, an implicit contingency of self-evaluation upon achievement. Pastorally we therefore propose: where the empirical phenomenon is genuinely adaptive, name it \emph{conscientiousness}, \emph{excellence}, or \emph{vocational devotion}; where the contingency of self-worth on flawlessness is in operation, name it \emph{perfectionism}---and recognize that the gospel of grace is incompatible with that contingency in any of its forms.
   491	\end{proposition}
   492	
   493	% =====================================================================
   494	\section{Pathology: How Perfectionism Distorts the Relationship with God}
   495	% =====================================================================
   496	
   497	We are now in a position to state systematically the ways in which perfectionism corrodes the relationship between the believer and God.
   498	
   499	\begin{proposition}[Six pathologies of perfectionism]
   500	\label{prop:pathology}
   501	Perfectionism distorts the believer's relationship with God in at least six structural ways:
   502	\begin{enumerate}[label=(\roman*)]
   503	  \item \emph{It collapses justification into sanctification.} Present imperfection is read as evidence of un-justification.
   504	  \item \emph{It refuses dependence.} It is the structural refusal to need a Saviour at this level of the self.
   505	  \item \emph{It fears wrongly.} Filial reverence (\emph{fear of the LORD}) is replaced by slavish dread (\emph{fear of disapproval}).
   506	  \item \emph{It cannot receive a gift.} Grace, by definition unmerited, becomes phenomenologically unrecognizable.
   507	  \item \emph{It disfigures the imago.} The self made for love is reduced to a productivity engine.
   508	  \item \emph{It makes Christianity unattractive.} ``By this shall all men know'': perfectionists are visibly anxious, harshly critical, joyless---the antithesis of the witness of love (John 13:35).
   509	\end{enumerate}
   510	\end{proposition}
   511	
   512	Each of these merits brief expansion.
   513	
   514	\paragraph{(i) Collapse of justification into sanctification.}
   515	The perfectionist functions, in his actual prayer life, as if every act of remaining sin reopened the question of whether he is a Christian at all. The doctrinal verdict (justified, fully, on the basis of Christ's imputed righteousness) has not penetrated the experiential layer. The result is the chronic ``Am-I-really-saved?'' question, which the perfectionist cycles through with each morally significant failure.
   516	
   517	\paragraph{(ii) Refusal of dependence.}
   518	At the moral level, the perfectionist accepts dependence: \emph{Christ died for sins.} At the experiential level, he refuses it: \emph{but I should not still be sinning at this rate.} The first sentence makes him a Christian; the second sentence makes him a Pharisee.
   519	
   520	\paragraph{(iii) Wrong fear.}
   521	1 John 4:18 is the locus: ``perfect love (\textit{teleia agap\=e}) casteth out fear.'' The fear in question is not the filial fear that is the beginning of wisdom (Prov 9:10) but the slavish fear of punishment. The perfectionist's God is the God of the audit, not the God of the welcome.
   522	
   523	\paragraph{(iv) The unreceived gift.}
   524	The perfectionist's psychic economy is, structurally, transactional. Receipt of an unmerited gift requires the abdication of the merit-frame, and the perfectionist cannot abdicate without the world (he fears) collapsing.
   525	
   526	\paragraph{(v) Disfigured \textit{imago}.}
   527	The image of God in human beings is, on the patristic reading, the capacity for love. The perfectionist self is a thinned-out love-organ; what should have been an open heart has become a calculating machine.
   528	
   529	\paragraph{(vi) The witness deficit.}
   530	Perfectionism often produces a witness deficit, manifesting in interior anxiety, harsh self- and other-criticism, and a chronic shortage of joy---traits that, even when masked behind high-functioning competence (and many high-functioning perfectionists mask them adeptly), contradict the gospel's announced peace and freedom. A community shaped by such interior life will tend, over time, to be perceived from outside as joyless and judgmental, which is exactly how many outside observers describe the Christian church they have encountered. The perfectionist deficit in joy is a missiological problem before it is a personal one.
   531	
   532	\subsection{Mapping the clinical dimensions onto the theological pathologies}
   533	
   534	The clinical dimensions identified in Section~9 map onto the six theological pathologies of Proposition~\ref{prop:pathology} with surprising precision:
   535	
   536	\begin{itemize}[leftmargin=2em]
   537	\item \textbf{Socially-prescribed perfectionism} (Hewitt \& Flett) is the empirical face of (i) the collapse of justification into sanctification and (iii) the wrong fear: the believer experiences the divine audit, parental audit, and peer audit as a single undifferentiated threat---what Edward Welch names the \emph{fear of man}.
   538	\item \textbf{Self-oriented perfectionism} (Hewitt \& Flett) maps onto (ii) the refusal of dependence: the self has installed itself as its own taskmaster, and any claim that grace might be sufficient meets, internally, the answer that the self's standards are higher than grace's verdict.
   539	\item \textbf{Concern over mistakes} and \textbf{doubts about action} (Frost) are the affective expression of (iv) the inability to receive a gift: the believer's interior life is occupied with the audit of past performance and the dread of future inadequacy, leaving no room to receive what is given.
   540	\item \textbf{Other-oriented perfectionism} (Hewitt \& Flett) flows into (vi) the witness deficit: harsh expectations of others sour the body of Christ from within.
   541	\item \textbf{Clinical perfectionism's contingent self-evaluation} (Shafran et al.) is the empirical correlate of (v) the disfigured \textit{imago}: the self has been thinned down to the dimensions of its measurable performance.
   542	\end{itemize}
   543	
   544	The theological diagnosis and the clinical taxonomy are not parallel discourses about different things; they are, in significant measure, the same disorder seen under different lights.
   545	
   546	% =====================================================================
   547	\section{Pastoral Remedies}
   548	% =====================================================================
   549	
   550	We turn, finally, to the pastoral question. If perfectionism is the disorder we have described, what is the cure?
   551	
   552	\subsection{Confession}
   553	
   554	Confession is the perfectionist's medicine because it requires the very self-disclosure perfectionism is designed to prevent. To confess is to bring the actual self---the one who has sinned, who is sinning, who will sin again---into the light, on the explicit assumption that the light will not destroy. James 5:16 (``confess your faults one to another, and pray one for another, that ye may be healed'') prescribes mutual confession in a context that includes psychosomatic effect (\textit{iath\=ete}, ``that ye may be healed''). The empirical literature on confession in psychotherapy (Pennebaker's writing studies) corroborates the Jacobean prescription: speaking the truth in safe company predicts measurable physical and psychological health.
   555	
   556	\subsection{Lament}
   557	
   558	The Psalter is approximately one-third lament. The perfectionist's prayer life is approximately zero-percent lament, because lament requires the admission that \emph{things are not as they should be}, including the self. The recovery of biblical lament---Psalm 13, Psalm 88, Lamentations---restores to the perfectionist the permission to be where he actually is.
   559	
   560	\subsection{The means of grace}
   561	
   562	Word, sacrament, and prayer are, in the historic Reformed and broader catholic tradition, the \emph{means of grace}: the divinely-appointed channels through which Christ communicates himself to his people. Their importance for the perfectionist is precisely that they are \emph{means}: they are not ours to engineer; we receive them. The Lord's Supper, in particular, is a perfectionist's ordinance, because it is administered to those who come hungry and gives them what they cannot manufacture.
   563	
   564	\subsection{Sabbath}
   565	
   566	Sabbath is the rhythm of received-rather-than-earned. The perfectionist who cannot keep sabbath is performing a continuous denial of the gospel. Sabbath says: the world is held by another; my contribution is small and good; I may stop. Hebrews 4:9--11---``there remaineth therefore a rest (\textit{sabbatismos}) to the people of God''---makes the eschatological dimension explicit: the Christian sabbath anticipates the rest of the new creation.
   567	
   568	\subsection{Friendship}
   569	
   570	The early monastics knew, and Bonhoeffer rediscovered, that the soul cannot heal itself in isolation. \textit{Life Together} insists that the Christian needs other Christians ``because of Jesus Christ.'' The perfectionist's healing happens in the company of friends to whom he has been honest, who continue to receive him, and whose continued reception images the Father's.
   571	
   572	\subsection{Self-compassion}
   573	
   574	Kristin Neff's research program on \emph{self-compassion}---common humanity, mindfulness, and self-kindness---has produced a substantial empirical literature showing that self-compassion (not harsh self-criticism) predicts higher motivation, better performance, and lower rates of anxiety and depression. The Christian theological resonance is striking: Neff's three components map onto orthodox doctrines of (i) the universality of human creatureliness and fall, (ii) the truthfulness about oneself that is the condition of repentance, and (iii) the kindness with which God treats his children (Ps 103:13--14).
   575	
   576	\begin{proposition}[The pastoral architecture]
   577	\label{prop:remedies}
   578	The remedy for perfectionism is not increased moral effort but the slow construction of a life held by means it does not control: confession (truth-telling in safe company), lament (the permission to grieve), sacrament (received gift), sabbath (received rest), friendship (received love), and self-compassion (the truth-telling extended to oneself). All six are forms of dependence; all six are practices the perfectionist must learn precisely because they are practices of \emph{being given to}.
   579	\end{proposition}
   580	
   581	% =====================================================================
   582	\section{The Perfectionist's Repentance: Rest as Discipleship}
   583	% =====================================================================
   584	
   585	The classical Christian tradition holds that repentance is the gate of the Christian life and its lifelong rhythm. For the perfectionist, however, ``repentance'' has often been heard as a doubling-down on the audit: \emph{repent more thoroughly, more frequently, more painfully}. This is a perfectionism of repentance, and it cures nothing.
   586	
   587	The perfectionist's repentance is something subtler and stranger: it is the repentance from self-justification itself, including the self-justification of one's repentance. It is the slow learning to do what 1 John 1:9 actually says (``If we confess our sins, he is faithful and just to forgive us our sins''), to receive the verdict, and then to get up and continue, without manufacturing additional self-flagellation as an attempt to make the forgiveness feel earned.
   588	
   589	\begin{citation}[Bonhoeffer on cheap and costly grace]
   590	``Cheap grace is the grace we bestow on ourselves\dots Costly grace is the gospel which must be sought again and again, the gift which must be asked for, the door at which a man must knock.'' (\textit{The Cost of Discipleship})
   591	\end{citation}
   592	
   593	The perfectionist tends to read Bonhoeffer's contrast as a reproach to laxness: \emph{strive harder, lest your grace be cheap}. But the deeper cut is the other way. \emph{Cheap grace is the grace we bestow on ourselves} can be read as a precise diagnosis of perfectionism's homemade absolution rituals---the self-criticism, the redoubled discipline, the punishment-substitutes that feel like seriousness about sin and are, in fact, refusals of the actual grace that costs everything because it is given freely. Costly grace is grace that costs the receiver his self-justification, including the self-justification of his self-criticism. That is why it is, for the perfectionist, the costliest possible gift.
   594	
   595	\begin{thesis}[The conclusion]
   596	\label{thesis:conclusion}
   597	For the perfectionist, repentance takes the form of rest. The work that perfectionism cannot stop doing is the work the gospel says is finished. To rest from that work---to cease the audit, to receive the verdict, to be loved as one is---is the perfectionist's most difficult and most necessary act of discipleship. Hebrews 4:9--11: \emph{there remaineth therefore a rest to the people of God}\dots\emph{let us labour therefore to enter into that rest}. The labour is the unlearning of perfectionism. The rest is the gospel.
   598	\end{thesis}
   599	
   600	% =====================================================================
   601	\section{Conclusion}
   602	% =====================================================================
   603	
   604	We began with a sentence: \emph{If I just try harder, God will love me more.} The sentence is silently spoken by perfectionists in every Christian tradition, and silently believed even where it is loudly denied. We have argued that the sentence is unbiblical, anti-Reformational, anti-Wesleyan, and clinically maladaptive; that it rests on a mistranslation of \textit{teleios}, a misreading of Matthew 5:48, a collapse of justification into sanctification, and a substitution of an interior audit for the actual gospel.
   605	
   606	The good news for the perfectionist is the good news the New Testament announces: there is no such trying. The work has been done. The verdict has been pronounced. The Father runs to meet not the son who has cleaned up but the son who has come home. The elder brother is also invited to the feast. The bruised reed will not be broken. The smoking flax will not be quenched. The one who began the good work will complete it (Phil 1:6); the work is his to complete; you will not complete it more thoroughly by refusing to rest.
   607	
   608	What is asked of the perfectionist is, accordingly, the most difficult and the most freeing of disciplines: \emph{to be loved as one is, by the One whose love makes all things, including the perfectionist, finally and forever \textit{teleios}---which is to say, finally and forever whole}.
   609	
   610	% =====================================================================
   611	\section*{Bibliography}
   612	\addcontentsline{toc}{section}{Bibliography}
   613	% =====================================================================
   614	
   615	\begin{thebibliography}{99}
   616	\small
   617	
   618	\bibitem{augustine_civ} Augustine. \textit{De Civitate Dei}. Trans.\ H.\ Bettenson, \textit{City of God}. London: Penguin, 1972.
   619	
   620	\bibitem{augustine_serm} Augustine. \textit{De Sermone Domini in Monte}. Edited by A. Mutzenbecher. CCSL 35. Turnhout: Brepols, 1967.

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/perfectionism.tex | sed -n '621,980p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   621	
   622	\bibitem{augustine_conf} Augustine. \textit{Confessions}. Trans.\ Henry Chadwick. Oxford: Oxford University Press, 1991.
   623	
   624	\bibitem{aquinas} Aquinas, Thomas. \textit{Summa Theologiae}. Latin and English ed., Blackfriars. London: Eyre \& Spottiswoode, 1964--1981.
   625	
   626	\bibitem{bonhoeffer_cost} Bonhoeffer, Dietrich. \textit{The Cost of Discipleship}. New York: Macmillan, 1959.
   627	
   628	\bibitem{bonhoeffer_life} Bonhoeffer, Dietrich. \textit{Life Together}. Trans.\ John Doberstein. New York: Harper, 1954.
   629	
   630	\bibitem{calvin_inst} Calvin, John. \textit{Institutes of the Christian Religion}. Ed. John T. McNeill, trans. Ford Lewis Battles. Philadelphia: Westminster, 1960.
   631	
   632	\bibitem{chrysostom} Chrysostom, John. \textit{Homilies on the Gospel of Matthew}. NPNF series I, vol. 10. Edinburgh: T\&T Clark, 1888.
   633	
   634	\bibitem{curran_hill} Curran, Thomas, and Andrew P. Hill. ``Perfectionism is Increasing Over Time: A Meta-Analysis of Birth Cohort Differences from 1989 to 2016.'' \textit{Psychological Bulletin} 145, no. 4 (2019): 410--429.
   635	
   636	\bibitem{deyoung} DeYoung, Rebecca Konyndyk. \textit{Glittering Vices}. Grand Rapids: Brazos, 2009.
   637	
   638	\bibitem{edwards} Edwards, Jonathan. \textit{A Treatise Concerning Religious Affections} (1746). \textit{Works of Jonathan Edwards} vol.\ 2, ed.\ John E. Smith. New Haven: Yale, 1959.
   639	
   640	\bibitem{egan_wade_shafran} Egan, Sarah J., Tracey D. Wade, and Roz Shafran. \textit{Cognitive-Behavioral Treatment of Perfectionism}. New York: Guilford, 2014.
   641	
   642	\bibitem{evagrius} Evagrius Ponticus. \textit{Praktikos: On the Eight Thoughts}. Trans. Robert E. Sinkewicz. Oxford: Oxford University Press, 2003. (On \textit{acedia} as the ``noonday demon''---a patristic antecedent to the joylessness of perfectionism.)
   643	
   644	\bibitem{flett_hewitt_book} Flett, Gordon L., and Paul L. Hewitt, eds. \textit{Perfectionism: Theory, Research, and Treatment}. Washington, DC: APA, 2002.
   645	
   646	\bibitem{desales} Francis de Sales. \textit{Introduction to the Devout Life} (1609). Trans. John K. Ryan. New York: Image, 1972.
   647	
   648	\bibitem{frost} Frost, Randy O., Patricia Marten, Cathleen Lahart, and Robin Rosenblate. ``The Dimensions of Perfectionism.'' \textit{Cognitive Therapy and Research} 14 (1990): 449--468.
   649	
   650	\bibitem{gregorynyssa} Gregory of Nyssa. \textit{De Beatitudinibus}. \textit{Homilies on the Beatitudes}, trans. Stuart G. Hall. Leiden: Brill, 2000.
   651	
   652	\bibitem{gregorynyssa_moses} Gregory of Nyssa. \textit{De vita Moysis}. Trans. Abraham Malherbe and Everett Ferguson, \textit{Life of Moses}. Mahwah, NJ: Paulist, 1978.
   653	
   654	\bibitem{hewitt_flett_1991} Hewitt, Paul L., and Gordon L. Flett. ``Perfectionism in the Self and Social Contexts: Conceptualization, Assessment, and Association with Psychopathology.'' \textit{Journal of Personality and Social Psychology} 60 (1991): 456--470.
   655	
   656	\bibitem{keller_prodigal} Keller, Timothy. \textit{The Prodigal God}. New York: Dutton, 2008.
   657	
   658	\bibitem{keller_counterfeit} Keller, Timothy. \textit{Counterfeit Gods}. New York: Dutton, 2009.
   659	
   660	\bibitem{luther_heidelberg} Luther, Martin. \textit{The Heidelberg Disputation} (1518). \textit{Luther's Works}, vol.\ 31. Philadelphia: Fortress, 1957.
   661	
   662	\bibitem{maximus} Maximus the Confessor. \textit{Ambigua}. Trans. Nicholas Constas. \textit{On Difficulties in the Church Fathers}, Dumbarton Oaks Medieval Library. Cambridge, MA: Harvard, 2014. (Foundational source for the Orthodox doctrine of \textit{theosis}.)
   663	
   664	\bibitem{palamas} Palamas, Gregory. \textit{The Triads}. Ed. John Meyendorff, trans. Nicholas Gendle. Mahwah, NJ: Paulist, 1983.
   665	
   666	\bibitem{luther_galatians} Luther, Martin. \textit{Lectures on Galatians} (1535). \textit{Luther's Works}, vols.\ 26--27. St. Louis: Concordia, 1963--1964.
   667	
   668	\bibitem{luther_pref} Luther, Martin. ``Preface to the Latin Writings'' (1545). \textit{Luther's Works}, vol.\ 34. Philadelphia: Fortress, 1960.
   669	
   670	\bibitem{manning_ragamuffin} Manning, Brennan. \textit{The Ragamuffin Gospel}. Sisters, OR: Multnomah, 1990.
   671	
   672	\bibitem{manning_abba} Manning, Brennan. \textit{Abba's Child}. Colorado Springs: NavPress, 1994.
   673	
   674	\bibitem{neff} Neff, Kristin D. \textit{Self-Compassion: The Proven Power of Being Kind to Yourself}. New York: William Morrow, 2011.
   675	
   676	\bibitem{newton} Newton, John. \textit{Cardiphonia: or, the Utterance of the Heart} (1781). Edinburgh: Banner of Truth, 1981.
   677	
   678	\bibitem{osborn} Osborn, Ian. \textit{Can Christianity Cure Obsessive-Compulsive Disorder? A Psychiatrist Explores the Role of Faith in Treatment}. Grand Rapids: Brazos, 2008. (Christian psychiatric engagement with scrupulosity, the perfectionism of the religious conscience.)
   679	
   680	\bibitem{mcminn} McMinn, Mark R. \textit{Sin and Grace in Christian Counseling: An Integrative Paradigm}. Downers Grove, IL: IVP Academic, 2008.
   681	
   682	\bibitem{nouwen_prodigal} Nouwen, Henri J. M. \textit{The Return of the Prodigal Son}. New York: Doubleday, 1992.
   683	
   684	\bibitem{nouwen_beloved} Nouwen, Henri J. M. \textit{Life of the Beloved}. New York: Crossroad, 1992.
   685	
   686	\bibitem{powlison} Powlison, David. \textit{Seeing with New Eyes}. Phillipsburg, NJ: P\&R, 2003.
   687	
   688	\bibitem{shafran_cooper_fairburn} Shafran, Roz, Zafra Cooper, and Christopher G. Fairburn. ``Clinical Perfectionism: A Cognitive-Behavioural Analysis.'' \textit{Behaviour Research and Therapy} 40 (2002): 773--791.
   689	
   690	\bibitem{sibbes} Sibbes, Richard. \textit{The Bruised Reed} (1630). Edinburgh: Banner of Truth, 1998.
   691	
   692	\bibitem{smith_meta} Smith, Martin M., Simon B. Sherry, Samantha Chen, et al. ``The Perniciousness of Perfectionism: A Meta-Analytic Review of the Perfectionism-Suicide Relationship.'' \textit{Journal of Personality} 86 (2018): 522--542.
   693	
   694	\bibitem{stoeber_otto} Stoeber, Joachim, and Kathleen Otto. ``Positive Conceptions of Perfectionism: Approaches, Evidence, Challenges.'' \textit{Personality and Social Psychology Review} 10 (2006): 295--319.
   695	
   696	\bibitem{welch} Welch, Edward T. \textit{When People Are Big and God Is Small}. Phillipsburg, NJ: P\&R, 1997.
   697	
   698	\bibitem{wesley} Wesley, John. \textit{A Plain Account of Christian Perfection} (1766). Reprinted in \textit{Works of John Wesley}, vol.\ 11. Nashville: Abingdon, 1979.
   699	
   700	\end{thebibliography}
   701	
   702	\end{document}

exec
/usr/local/bin/zsh -lc 'pdflatex -interaction=nonstopmode -halt-on-error perfectionism.tex' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex
 exited 1 in 285ms:
)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/pdftex.def)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/tcolorbox/tcolorbox.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/systemlayer/pgfsys.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsys.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfkeys.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfkeyslibraryfil
tered.code.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgf.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsys-pdftex.d
ef
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsys-common-p
df.def)))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsyssoftpath.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsysprotocol.
code.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcore.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmath.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathutil.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathparser.code.tex
)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.code.
tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.basic
.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.trigo
nometric.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.rando
m.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.compa
rison.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.base.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.round
.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.misc.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.integ
erarithmetics.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathcalc.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfloat.code.tex)
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfint.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepoints.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepathconst
ruct.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepathusage
.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorescopes.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoregraphicst
ate.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoretransform
ations.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorequick.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreobjects.c
ode.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepathproce
ssing.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorearrows.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreshade.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreimage.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreexternal.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorelayers.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoretranspare
ncy.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepatterns.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorerdf.code.
tex)))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/modules/pgfmoduleshapes.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/modules/pgfmoduleplot.code.
tex)
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/compatibility/pgfcomp-version
-0-65.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/compatibility/pgfcomp-version
-1-18.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgffor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfkeys.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfkeys.code.tex)
) (/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/math/pgfmath.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmath.code.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgffor.code.tex))

(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/frontendlayer/tikz/tikz.cod
e.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/libraries/pgflibraryplothan
dlers.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/modules/pgfmodulematrix.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/frontendlayer/tikz/librarie
s/tikzlibrarytopaths.code.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/tools/verbatim.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/environ/environ.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/trimspaces/trimspaces.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/everypage/everypage.sty

Package everypage Warning: Functionality similar to this package has recently
(everypage)                been implemented in LaTeX. This package is now in
(everypage)                legacy status.
(everypage)                Please, don't use it in new documents and packages.


Package everypage Warning: You appear to be running a version of LaTeX
(everypage)                providing the new functionality.
(everypage)                Doing the best to deliver the original `everypage`
(everypage)                interface on top of it. Strict equivalence is
(everypage)                not possible, breakage may occur.
(everypage)                If truly needed, Use `everypage-1x` to force the
(everypage)                loading of an older code base.

) (/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/kvsetkeys/kvsetkeys.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/kvdefinekeys/kvdefinekeys.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdfescape/pdfescape.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/ltxcmds/ltxcmds.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdftexcmds/pdftexcmds.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/infwarerr/infwarerr.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hycolor/hycolor.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/nameref.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/refcount/refcount.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/gettitlestring/gettitlestring.s
ty (/usr/local/texlive/2026/texmf-dist/tex/latex/kvoptions/kvoptions.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/generic/stringenc/stringenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/pd1enc.def)
(/usr/local/texlive/2026/texmf-dist/tex/generic/intcalc/intcalc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/puenc-greek.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/greek-fontenc.def))
) (/usr/local/texlive/2026/texmf-dist/tex/latex/url/url.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/bitset/bitset.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/bigintcalc/bigintcalc.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hpdftex.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/rerunfilecheck/rerunfilecheck.sty

(/usr/local/texlive/2026/texmf-dist/tex/generic/uniquecounter/uniquecounter.sty
))) (/usr/local/texlive/2026/texmf-dist/tex/latex/cleveref/cleveref.sty)
==> First Aid for cleveref.sty applied!

! LaTeX Error: Command \citation already defined.
               Or name \end... illegal, see p.192 of the manual.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.36 \newtheorem{citation}
                          [proposition]{Citation}
!  ==> Fatal error occurred, no output PDF file produced!
Transcript written on perfectionism.log.

codex
The current file does not get past the preamble: `\newtheorem{citation}` conflicts with LaTeX’s built-in `\citation` command. I’ll do a throwaway compile probe with only that environment name changed so I can uncover later warnings like references and boxes without touching the source.
exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/perfectionism.tex | sed -n '400,620p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   400	
   401	Jonathan Edwards' \textit{Religious Affections} (1746) addresses a different but related disorder: how to distinguish true grace from its counterfeits. Edwards offers twelve ``signs'' of gracious affections, none of which is moral flawlessness. The signs are interior orientations of the heart---the love of God for God's sake, hatred of sin as sin, hunger for spiritual things, humility---which can persist alongside ongoing failure. Edwards' criterion shifts the diagnostic question from \emph{has my behavior been flawless?} to \emph{is my heart oriented toward God?}, a shift that disarms the perfectionist audit.
   402	
   403	\subsection{Newton: pastoring the perfectionist}
   404	
   405	John Newton (1725--1807) was perhaps the eighteenth century's most pastorally astute counsellor of struggling believers. His \textit{Cardiphonia} letters return again and again to the theme of growth-through-failure. The Christian, Newton writes, ``must be content to be a learner all his days,'' and ``a sinner, justly the object of indignation in himself, but freely accepted in the Beloved.'' Newton's gift was the marriage of unflinching realism about the believer's continuing sin with unflinching confidence in the Saviour's continuing acceptance.
   406	
   407	% =====================================================================
   408	\section{Modern Grace Voices: Manning, Nouwen, Keller, Welch}
   409	% =====================================================================
   410	
   411	\subsection{Brennan Manning: the ragamuffin gospel}
   412	
   413	Brennan Manning (1934--2013), an Irish-American Franciscan turned writer, recovered for late-twentieth-century evangelicalism the language of grace addressed precisely to the unsuccessful Christian. His central category is \emph{the imposter}: the false self constructed to be lovable, the self who performs because it does not believe in being loved-as-it-is.
   414	
   415	\begin{citation}[Manning]
   416	``My deepest awareness of myself is that I am deeply loved by Jesus Christ and I have done nothing to earn it or deserve it.'' (\textit{Abba's Child})
   417	\end{citation}
   418	
   419	Manning's diagnosis of the imposter and his prescription---``define yourself radically as one beloved by God''---map exactly onto the perfectionist condition.
   420	
   421	\subsection{Henri Nouwen: the elder brother}
   422	
   423	Henri Nouwen (1932--1996), in \textit{The Return of the Prodigal Son} (1992), reads Luke 15 with attention to the \emph{elder brother}, who has stayed home, kept the rules, served the father, and yet refuses the feast. The elder brother, Nouwen argues, is the perfectionist: his obedience has been transactional, his record has been impeccable, and his joy has been small. The Father's invitation to him---``all that I have is thine'' (Luke 15:31)---is the gospel addressed not to the prodigal's licence but to the elder's audit. The elder brother must, like the younger, come home; the only question is whether his unsung perfectionism will let him.
   424	
   425	\subsection{Tim Keller: the prodigal God}
   426	
   427	Tim Keller's \textit{The Prodigal God} (2008) develops Nouwen's reading: the parable, properly understood, has \emph{two} prodigals, and the one in greater spiritual peril is often the elder. Keller's pastoral diagnosis of perfectionism is that it is religious self-justification: the elder's resentment shows that his service was payment, not love. Keller links the perfectionist disorder to what he calls \emph{counterfeit gods}---created goods turned into ultimate goods. Performance, achievement, and the unblemished record are functioning as God; the gospel disenthrones them.
   428	
   429	\subsection{Edward Welch: the fear of man}
   430	
   431	Edward Welch's \textit{When People Are Big and God Is Small} (1997) names a structural feature of perfectionism that the clinical literature has corroborated: the \emph{socially-prescribed} dimension. The perfectionist believes that he or she must be flawless because \emph{others}---God, parents, peers, an internalized audience---require it. Welch identifies this as the fear of man, an anthropocentric piety that displaces the fear of the Lord. The recovery is Christological: only when the Lord becomes large does the audience shrink to its proper size.
   432	
   433	% =====================================================================
   434	\section{Clinical Perfectionism: The Empirical Literature}
   435	% =====================================================================
   436	
   437	\subsection{Hewitt and Flett's multidimensional model (1991)}
   438	
   439	Paul Hewitt and Gordon Flett, in their 1991 paper in the \textit{Journal of Personality and Social Psychology}, introduced the \emph{Multidimensional Perfectionism Scale} (MPS-H), distinguishing three dimensions of perfectionism by their interpersonal direction:
   440	
   441	\begin{itemize}[leftmargin=2em]
   442	  \item \textbf{Self-oriented perfectionism (SOP):} exacting standards directed at the self.
   443	  \item \textbf{Other-oriented perfectionism (OOP):} exacting standards directed at others.
   444	  \item \textbf{Socially-prescribed perfectionism (SPP):} the belief that \emph{others} require flawlessness of the self.
   445	\end{itemize}
   446	
   447	The empirical pattern is striking. Self-oriented perfectionism is positively correlated with achievement striving but also with depression and anxiety. Other-oriented perfectionism is associated with hostility, dissatisfaction in relationships, and authoritarianism. Socially-prescribed perfectionism is the most consistently maladaptive: it predicts depression, anxiety, suicidal ideation, eating disorders, and burnout across populations.
   448	
   449	\subsection{Frost's MPS (1990)}
   450	
   451	Randy Frost and colleagues' \emph{Multidimensional Perfectionism Scale} (MPS-F, 1990) parses perfectionism along somewhat different lines:
   452	
   453	\begin{itemize}[leftmargin=2em]
   454	  \item Concern over Mistakes (CM)
   455	  \item Doubts about Actions (DA)
   456	  \item Personal Standards (PS)
   457	  \item Parental Expectations (PE)
   458	  \item Parental Criticism (PC)
   459	  \item Organization (O)
   460	\end{itemize}
   461	
   462	The diagnostically central subscales for clinical pathology are CM and DA, which together constitute what Shafran et al. would later call \emph{maladaptive evaluative concerns}. PS in isolation is less consistently pathological; it is the combination of high standards \emph{with} crushing concern over mistakes that produces the clinical picture.
   463	
   464	\subsection{Shafran et al.\ on clinical perfectionism (2002)}
   465	
   466	Roz Shafran, Zafra Cooper, and Christopher Fairburn, in a now-canonical 2002 paper in \textit{Behaviour Research and Therapy}, defined \emph{clinical perfectionism} as ``the overdependence of self-evaluation on the determined pursuit of personally demanding standards in at least one highly salient domain, despite adverse consequences.'' The definition is precise: it is not the standards themselves but the \emph{contingency of self-worth} on the standards that constitutes the disorder. Their model has been generative for cognitive-behavioural treatment protocols (Shafran, Egan \& Wade 2010).
   467	
   468	\subsection{Curran and Hill's cohort meta-analysis (2019)}
   469	
   470	Thomas Curran and Andrew Hill, in their \textit{Psychological Bulletin} meta-analysis (2019; first posted online 2017), examined data from 41,641 American, Canadian, and British college students from 1989 to 2016, and reported significant linear increases over time in all three Hewitt-Flett dimensions, with the steepest rise in socially-prescribed perfectionism (a 33\% increase). They identify three plausible cultural drivers: (i) meritocratic ideology and educational competition; (ii) the rise of social media and curated self-presentation; (iii) parental anxiety transmission in an environment of perceived scarcity. The data are correlational and the interpretation contested, but the trend itself is robust across multiple instruments and populations.
   471	
   472	\subsection{Perfectionism and pathology}
   473	
   474	The empirical literature converges on several findings:
   475	
   476	\begin{itemize}[leftmargin=2em]
   477	  \item Perfectionism (especially SPP) is a robust longitudinal predictor of depression (Smith, Sherry, Chen et al., 2018, meta-analysis).
   478	  \item It is implicated in anxiety disorders, OCD, and eating disorders as a transdiagnostic process (Egan, Wade, Shafran 2011).
   479	  \item It is associated with elevated suicidality, particularly through the pathway of hopelessness (Hewitt, Flett, Mikail).
   480	  \item It contributes to burnout in high-achieving professional populations.
   481	  \item It is heritable to a moderate degree (estimates around 0.30--0.50) and is also shaped by parenting (especially harsh and conditional parental approval).
   482	\end{itemize}
   483	
   484	\subsection{The adaptive-vs-maladaptive debate}
   485	
   486	A long-running debate in the personality literature concerns whether there is such a thing as \emph{adaptive} or \emph{healthy} perfectionism. Stoeber and Otto (2006) argued for a two-factor structure in which ``perfectionistic strivings'' are adaptive while ``perfectionistic concerns'' are maladaptive. Greenspon, Flett, Hewitt, and others have argued that the so-called adaptive form is misnamed: what is adaptive is \emph{conscientious excellence}, which is not perfectionism at all because it lacks the constitutive feature of perfectionism, namely the contingency of self-worth on flawlessness.
   487	
   488	\begin{proposition}[The Christian verdict on adaptive perfectionism]
   489	\label{prop:adaptive}
   490	The empirical literature is genuinely divided: when high standards are isolated from harsh self-criticism, ``perfectionistic strivings'' (in Stoeber and Otto's terminology) do correlate, in some studies, with positive outcomes. The present argument does not deny this finding. Theologically, however, what the gospel re-describes as Spirit-empowered excellence---love of God's glory expressed in disciplined, joyful work---is not best named \emph{perfectionism} at all, because the term retains, even in its ``adaptive'' usage, an implicit contingency of self-evaluation upon achievement. Pastorally we therefore propose: where the empirical phenomenon is genuinely adaptive, name it \emph{conscientiousness}, \emph{excellence}, or \emph{vocational devotion}; where the contingency of self-worth on flawlessness is in operation, name it \emph{perfectionism}---and recognize that the gospel of grace is incompatible with that contingency in any of its forms.
   491	\end{proposition}
   492	
   493	% =====================================================================
   494	\section{Pathology: How Perfectionism Distorts the Relationship with God}
   495	% =====================================================================
   496	
   497	We are now in a position to state systematically the ways in which perfectionism corrodes the relationship between the believer and God.
   498	
   499	\begin{proposition}[Six pathologies of perfectionism]
   500	\label{prop:pathology}
   501	Perfectionism distorts the believer's relationship with God in at least six structural ways:
   502	\begin{enumerate}[label=(\roman*)]
   503	  \item \emph{It collapses justification into sanctification.} Present imperfection is read as evidence of un-justification.
   504	  \item \emph{It refuses dependence.} It is the structural refusal to need a Saviour at this level of the self.
   505	  \item \emph{It fears wrongly.} Filial reverence (\emph{fear of the LORD}) is replaced by slavish dread (\emph{fear of disapproval}).
   506	  \item \emph{It cannot receive a gift.} Grace, by definition unmerited, becomes phenomenologically unrecognizable.
   507	  \item \emph{It disfigures the imago.} The self made for love is reduced to a productivity engine.
   508	  \item \emph{It makes Christianity unattractive.} ``By this shall all men know'': perfectionists are visibly anxious, harshly critical, joyless---the antithesis of the witness of love (John 13:35).
   509	\end{enumerate}
   510	\end{proposition}
   511	
   512	Each of these merits brief expansion.
   513	
   514	\paragraph{(i) Collapse of justification into sanctification.}
   515	The perfectionist functions, in his actual prayer life, as if every act of remaining sin reopened the question of whether he is a Christian at all. The doctrinal verdict (justified, fully, on the basis of Christ's imputed righteousness) has not penetrated the experiential layer. The result is the chronic ``Am-I-really-saved?'' question, which the perfectionist cycles through with each morally significant failure.
   516	
   517	\paragraph{(ii) Refusal of dependence.}
   518	At the moral level, the perfectionist accepts dependence: \emph{Christ died for sins.} At the experiential level, he refuses it: \emph{but I should not still be sinning at this rate.} The first sentence makes him a Christian; the second sentence makes him a Pharisee.
   519	
   520	\paragraph{(iii) Wrong fear.}
   521	1 John 4:18 is the locus: ``perfect love (\textit{teleia agap\=e}) casteth out fear.'' The fear in question is not the filial fear that is the beginning of wisdom (Prov 9:10) but the slavish fear of punishment. The perfectionist's God is the God of the audit, not the God of the welcome.
   522	
   523	\paragraph{(iv) The unreceived gift.}
   524	The perfectionist's psychic economy is, structurally, transactional. Receipt of an unmerited gift requires the abdication of the merit-frame, and the perfectionist cannot abdicate without the world (he fears) collapsing.
   525	
   526	\paragraph{(v) Disfigured \textit{imago}.}
   527	The image of God in human beings is, on the patristic reading, the capacity for love. The perfectionist self is a thinned-out love-organ; what should have been an open heart has become a calculating machine.
   528	
   529	\paragraph{(vi) The witness deficit.}
   530	Perfectionism often produces a witness deficit, manifesting in interior anxiety, harsh self- and other-criticism, and a chronic shortage of joy---traits that, even when masked behind high-functioning competence (and many high-functioning perfectionists mask them adeptly), contradict the gospel's announced peace and freedom. A community shaped by such interior life will tend, over time, to be perceived from outside as joyless and judgmental, which is exactly how many outside observers describe the Christian church they have encountered. The perfectionist deficit in joy is a missiological problem before it is a personal one.
   531	
   532	\subsection{Mapping the clinical dimensions onto the theological pathologies}
   533	
   534	The clinical dimensions identified in Section~9 map onto the six theological pathologies of Proposition~\ref{prop:pathology} with surprising precision:
   535	
   536	\begin{itemize}[leftmargin=2em]
   537	\item \textbf{Socially-prescribed perfectionism} (Hewitt \& Flett) is the empirical face of (i) the collapse of justification into sanctification and (iii) the wrong fear: the believer experiences the divine audit, parental audit, and peer audit as a single undifferentiated threat---what Edward Welch names the \emph{fear of man}.
   538	\item \textbf{Self-oriented perfectionism} (Hewitt \& Flett) maps onto (ii) the refusal of dependence: the self has installed itself as its own taskmaster, and any claim that grace might be sufficient meets, internally, the answer that the self's standards are higher than grace's verdict.
   539	\item \textbf{Concern over mistakes} and \textbf{doubts about action} (Frost) are the affective expression of (iv) the inability to receive a gift: the believer's interior life is occupied with the audit of past performance and the dread of future inadequacy, leaving no room to receive what is given.
   540	\item \textbf{Other-oriented perfectionism} (Hewitt \& Flett) flows into (vi) the witness deficit: harsh expectations of others sour the body of Christ from within.
   541	\item \textbf{Clinical perfectionism's contingent self-evaluation} (Shafran et al.) is the empirical correlate of (v) the disfigured \textit{imago}: the self has been thinned down to the dimensions of its measurable performance.
   542	\end{itemize}
   543	
   544	The theological diagnosis and the clinical taxonomy are not parallel discourses about different things; they are, in significant measure, the same disorder seen under different lights.
   545	
   546	% =====================================================================
   547	\section{Pastoral Remedies}
   548	% =====================================================================
   549	
   550	We turn, finally, to the pastoral question. If perfectionism is the disorder we have described, what is the cure?
   551	
   552	\subsection{Confession}
   553	
   554	Confession is the perfectionist's medicine because it requires the very self-disclosure perfectionism is designed to prevent. To confess is to bring the actual self---the one who has sinned, who is sinning, who will sin again---into the light, on the explicit assumption that the light will not destroy. James 5:16 (``confess your faults one to another, and pray one for another, that ye may be healed'') prescribes mutual confession in a context that includes psychosomatic effect (\textit{iath\=ete}, ``that ye may be healed''). The empirical literature on confession in psychotherapy (Pennebaker's writing studies) corroborates the Jacobean prescription: speaking the truth in safe company predicts measurable physical and psychological health.
   555	
   556	\subsection{Lament}
   557	
   558	The Psalter is approximately one-third lament. The perfectionist's prayer life is approximately zero-percent lament, because lament requires the admission that \emph{things are not as they should be}, including the self. The recovery of biblical lament---Psalm 13, Psalm 88, Lamentations---restores to the perfectionist the permission to be where he actually is.
   559	
   560	\subsection{The means of grace}
   561	
   562	Word, sacrament, and prayer are, in the historic Reformed and broader catholic tradition, the \emph{means of grace}: the divinely-appointed channels through which Christ communicates himself to his people. Their importance for the perfectionist is precisely that they are \emph{means}: they are not ours to engineer; we receive them. The Lord's Supper, in particular, is a perfectionist's ordinance, because it is administered to those who come hungry and gives them what they cannot manufacture.
   563	
   564	\subsection{Sabbath}
   565	
   566	Sabbath is the rhythm of received-rather-than-earned. The perfectionist who cannot keep sabbath is performing a continuous denial of the gospel. Sabbath says: the world is held by another; my contribution is small and good; I may stop. Hebrews 4:9--11---``there remaineth therefore a rest (\textit{sabbatismos}) to the people of God''---makes the eschatological dimension explicit: the Christian sabbath anticipates the rest of the new creation.
   567	
   568	\subsection{Friendship}
   569	
   570	The early monastics knew, and Bonhoeffer rediscovered, that the soul cannot heal itself in isolation. \textit{Life Together} insists that the Christian needs other Christians ``because of Jesus Christ.'' The perfectionist's healing happens in the company of friends to whom he has been honest, who continue to receive him, and whose continued reception images the Father's.
   571	
   572	\subsection{Self-compassion}
   573	
   574	Kristin Neff's research program on \emph{self-compassion}---common humanity, mindfulness, and self-kindness---has produced a substantial empirical literature showing that self-compassion (not harsh self-criticism) predicts higher motivation, better performance, and lower rates of anxiety and depression. The Christian theological resonance is striking: Neff's three components map onto orthodox doctrines of (i) the universality of human creatureliness and fall, (ii) the truthfulness about oneself that is the condition of repentance, and (iii) the kindness with which God treats his children (Ps 103:13--14).
   575	
   576	\begin{proposition}[The pastoral architecture]
   577	\label{prop:remedies}
   578	The remedy for perfectionism is not increased moral effort but the slow construction of a life held by means it does not control: confession (truth-telling in safe company), lament (the permission to grieve), sacrament (received gift), sabbath (received rest), friendship (received love), and self-compassion (the truth-telling extended to oneself). All six are forms of dependence; all six are practices the perfectionist must learn precisely because they are practices of \emph{being given to}.
   579	\end{proposition}
   580	
   581	% =====================================================================
   582	\section{The Perfectionist's Repentance: Rest as Discipleship}
   583	% =====================================================================
   584	
   585	The classical Christian tradition holds that repentance is the gate of the Christian life and its lifelong rhythm. For the perfectionist, however, ``repentance'' has often been heard as a doubling-down on the audit: \emph{repent more thoroughly, more frequently, more painfully}. This is a perfectionism of repentance, and it cures nothing.
   586	
   587	The perfectionist's repentance is something subtler and stranger: it is the repentance from self-justification itself, including the self-justification of one's repentance. It is the slow learning to do what 1 John 1:9 actually says (``If we confess our sins, he is faithful and just to forgive us our sins''), to receive the verdict, and then to get up and continue, without manufacturing additional self-flagellation as an attempt to make the forgiveness feel earned.
   588	
   589	\begin{citation}[Bonhoeffer on cheap and costly grace]
   590	``Cheap grace is the grace we bestow on ourselves\dots Costly grace is the gospel which must be sought again and again, the gift which must be asked for, the door at which a man must knock.'' (\textit{The Cost of Discipleship})
   591	\end{citation}
   592	
   593	The perfectionist tends to read Bonhoeffer's contrast as a reproach to laxness: \emph{strive harder, lest your grace be cheap}. But the deeper cut is the other way. \emph{Cheap grace is the grace we bestow on ourselves} can be read as a precise diagnosis of perfectionism's homemade absolution rituals---the self-criticism, the redoubled discipline, the punishment-substitutes that feel like seriousness about sin and are, in fact, refusals of the actual grace that costs everything because it is given freely. Costly grace is grace that costs the receiver his self-justification, including the self-justification of his self-criticism. That is why it is, for the perfectionist, the costliest possible gift.
   594	
   595	\begin{thesis}[The conclusion]
   596	\label{thesis:conclusion}
   597	For the perfectionist, repentance takes the form of rest. The work that perfectionism cannot stop doing is the work the gospel says is finished. To rest from that work---to cease the audit, to receive the verdict, to be loved as one is---is the perfectionist's most difficult and most necessary act of discipleship. Hebrews 4:9--11: \emph{there remaineth therefore a rest to the people of God}\dots\emph{let us labour therefore to enter into that rest}. The labour is the unlearning of perfectionism. The rest is the gospel.
   598	\end{thesis}
   599	
   600	% =====================================================================
   601	\section{Conclusion}
   602	% =====================================================================
   603	
   604	We began with a sentence: \emph{If I just try harder, God will love me more.} The sentence is silently spoken by perfectionists in every Christian tradition, and silently believed even where it is loudly denied. We have argued that the sentence is unbiblical, anti-Reformational, anti-Wesleyan, and clinically maladaptive; that it rests on a mistranslation of \textit{teleios}, a misreading of Matthew 5:48, a collapse of justification into sanctification, and a substitution of an interior audit for the actual gospel.
   605	
   606	The good news for the perfectionist is the good news the New Testament announces: there is no such trying. The work has been done. The verdict has been pronounced. The Father runs to meet not the son who has cleaned up but the son who has come home. The elder brother is also invited to the feast. The bruised reed will not be broken. The smoking flax will not be quenched. The one who began the good work will complete it (Phil 1:6); the work is his to complete; you will not complete it more thoroughly by refusing to rest.
   607	
   608	What is asked of the perfectionist is, accordingly, the most difficult and the most freeing of disciplines: \emph{to be loved as one is, by the One whose love makes all things, including the perfectionist, finally and forever \textit{teleios}---which is to say, finally and forever whole}.
   609	
   610	% =====================================================================
   611	\section*{Bibliography}
   612	\addcontentsline{toc}{section}{Bibliography}
   613	% =====================================================================
   614	
   615	\begin{thebibliography}{99}
   616	\small
   617	
   618	\bibitem{augustine_civ} Augustine. \textit{De Civitate Dei}. Trans.\ H.\ Bettenson, \textit{City of God}. London: Penguin, 1972.
   619	
   620	\bibitem{augustine_serm} Augustine. \textit{De Sermone Domini in Monte}. Edited by A. Mutzenbecher. CCSL 35. Turnhout: Brepols, 1967.

exec
/usr/local/bin/zsh -lc "rg -n \"\\\\(label|ref|cref|autoref|pageref)\\{|Section~|Proposition~|section~|proposition~\" papers/latex/perfectionism.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 2 in 0ms:
rg: regex parse error:
    (?:\(label|ref|cref|autoref|pageref)\{|Section~|Proposition~|section~|proposition~)
                                                                                      ^
error: unopened group

exec
/usr/local/bin/zsh -lc 'chktex -q -v0 papers/latex/perfectionism.tex || true' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
papers/latex/perfectionism.tex:63:498:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:85:49:12:Interword spacing (`\ ') should perhaps be used.
papers/latex/perfectionism.tex:102:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:109:101:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:116:74:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:121:76:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:122:106:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:123:102:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:124:145:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:125:113:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:126:146:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:127:252:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:128:82:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:129:97:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:130:189:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:131:84:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:132:78:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:133:107:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:134:81:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:138:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:147:95:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:148:99:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:149:84:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:150:125:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:159:489:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:161:33:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:163:35:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:163:177:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:166:71:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:166:96:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:167:76:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:167:82:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:168:62:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:168:165:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:169:58:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:169:75:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:170:67:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:170:95:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:173:112:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:173:164:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:173:279:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:176:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:177:14:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:189:77:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:196:506:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:206:60:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:210:301:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:210:460:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:210:481:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:213:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:223:109:12:Interword spacing (`\ ') should perhaps be used.
papers/latex/perfectionism.tex:223:300:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:228:43:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:231:46:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:233:130:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:235:35:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:237:127:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:237:646:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:237:691:7:Accent command `\^' needs use of `\i'.
papers/latex/perfectionism.tex:242:97:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:247:86:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:252:190:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:261:202:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:264:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:271:281:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:274:124:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:279:191:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:282:95:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:287:112:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:293:137:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:296:45:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:300:261:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:313:273:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:320:96:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:324:341:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:324:410:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:331:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:332:259:12:Interword spacing (`\ ') should perhaps be used.
papers/latex/perfectionism.tex:353:44:12:Interword spacing (`\ ') should perhaps be used.
papers/latex/perfectionism.tex:354:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:358:274:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:358:469:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:370:417:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:372:425:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:372:478:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:378:547:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:378:637:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:381:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:394:128:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:405:294:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:405:393:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:416:124:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:462:121:12:Interword spacing (`\ ') should perhaps be used.
papers/latex/perfectionism.tex:466:336:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:489:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:500:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:502:25:36:You should put a space in front of parenthesis.
papers/latex/perfectionism.tex:515:326:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:521:84:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:570:201:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:577:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:590:189:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:593:165:12:Interword spacing (`\ ') should perhaps be used.
papers/latex/perfectionism.tex:596:1:24:Delete this space to maintain correct pagereferences.
papers/latex/perfectionism.tex:634:161:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:644:143:13:Intersentence spacing (`\@') should perhaps be used.
papers/latex/perfectionism.tex:648:123:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:652:153:13:Intersentence spacing (`\@') should perhaps be used.
papers/latex/perfectionism.tex:654:183:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:662:179:13:Intersentence spacing (`\@') should perhaps be used.
papers/latex/perfectionism.tex:664:113:13:Intersentence spacing (`\@') should perhaps be used.
papers/latex/perfectionism.tex:666:126:12:Interword spacing (`\ ') should perhaps be used.
papers/latex/perfectionism.tex:670:91:13:Intersentence spacing (`\@') should perhaps be used.
papers/latex/perfectionism.tex:680:124:13:Intersentence spacing (`\@') should perhaps be used.
papers/latex/perfectionism.tex:686:84:13:Intersentence spacing (`\@') should perhaps be used.
papers/latex/perfectionism.tex:688:150:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:692:182:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:694:134:38:You should not use punctuation in front of quotes.
papers/latex/perfectionism.tex:696:97:13:Intersentence spacing (`\@') should perhaps be used.

exec
/usr/local/bin/zsh -lc "rg -n '\\\\(label|ref|cref|autoref|pageref)\\{|Section~|Proposition~|section~|proposition~|thebibliography|begin\\{citation\\}|end\\{citation\\}' papers/latex/perfectionism.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
102:\label{thesis:central}
138:\label{prop:teleios}
176:\label{prop:tamim}
213:\label{prop:matt548}
251:\begin{citation}[Bonhoeffer on the will to be good]
253:\end{citation}
264:\label{prop:galatian}
312:\begin{citation}[Luther on the breakthrough]
314:\end{citation}
331:\label{prop:collapse}
354:\label{prop:wesley}
381:\label{prop:ecumenical}
393:\begin{citation}[Sibbes]
395:\end{citation}
415:\begin{citation}[Manning]
417:\end{citation}
489:\label{prop:adaptive}
500:\label{prop:pathology}
534:The clinical dimensions identified in Section~9 map onto the six theological pathologies of Proposition~\ref{prop:pathology} with surprising precision:
577:\label{prop:remedies}
589:\begin{citation}[Bonhoeffer on cheap and costly grace]
591:\end{citation}
596:\label{thesis:conclusion}
615:\begin{thebibliography}{99}
700:\end{thebibliography}

exec
/usr/local/bin/zsh -lc "rg -n '\\\\begin\\{|\\\\end\\{|\\\\left|\\\\right|\\{|\\}' papers/latex/perfectionism.tex | tail -n 80" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
539:\item \textbf{Concern over mistakes} and \textbf{doubts about action} (Frost) are the affective expression of (iv) the inability to receive a gift: the believer's interior life is occupied with the audit of past performance and the dread of future inadequacy, leaving no room to receive what is given.
540:\item \textbf{Other-oriented perfectionism} (Hewitt \& Flett) flows into (vi) the witness deficit: harsh expectations of others sour the body of Christ from within.
541:\item \textbf{Clinical perfectionism's contingent self-evaluation} (Shafran et al.) is the empirical correlate of (v) the disfigured \textit{imago}: the self has been thinned down to the dimensions of its measurable performance.
542:\end{itemize}
547:\section{Pastoral Remedies}
552:\subsection{Confession}
554:Confession is the perfectionist's medicine because it requires the very self-disclosure perfectionism is designed to prevent. To confess is to bring the actual self---the one who has sinned, who is sinning, who will sin again---into the light, on the explicit assumption that the light will not destroy. James 5:16 (``confess your faults one to another, and pray one for another, that ye may be healed'') prescribes mutual confession in a context that includes psychosomatic effect (\textit{iath\=ete}, ``that ye may be healed''). The empirical literature on confession in psychotherapy (Pennebaker's writing studies) corroborates the Jacobean prescription: speaking the truth in safe company predicts measurable physical and psychological health.
556:\subsection{Lament}
558:The Psalter is approximately one-third lament. The perfectionist's prayer life is approximately zero-percent lament, because lament requires the admission that \emph{things are not as they should be}, including the self. The recovery of biblical lament---Psalm 13, Psalm 88, Lamentations---restores to the perfectionist the permission to be where he actually is.
560:\subsection{The means of grace}
562:Word, sacrament, and prayer are, in the historic Reformed and broader catholic tradition, the \emph{means of grace}: the divinely-appointed channels through which Christ communicates himself to his people. Their importance for the perfectionist is precisely that they are \emph{means}: they are not ours to engineer; we receive them. The Lord's Supper, in particular, is a perfectionist's ordinance, because it is administered to those who come hungry and gives them what they cannot manufacture.
564:\subsection{Sabbath}
566:Sabbath is the rhythm of received-rather-than-earned. The perfectionist who cannot keep sabbath is performing a continuous denial of the gospel. Sabbath says: the world is held by another; my contribution is small and good; I may stop. Hebrews 4:9--11---``there remaineth therefore a rest (\textit{sabbatismos}) to the people of God''---makes the eschatological dimension explicit: the Christian sabbath anticipates the rest of the new creation.
568:\subsection{Friendship}
570:The early monastics knew, and Bonhoeffer rediscovered, that the soul cannot heal itself in isolation. \textit{Life Together} insists that the Christian needs other Christians ``because of Jesus Christ.'' The perfectionist's healing happens in the company of friends to whom he has been honest, who continue to receive him, and whose continued reception images the Father's.
572:\subsection{Self-compassion}
574:Kristin Neff's research program on \emph{self-compassion}---common humanity, mindfulness, and self-kindness---has produced a substantial empirical literature showing that self-compassion (not harsh self-criticism) predicts higher motivation, better performance, and lower rates of anxiety and depression. The Christian theological resonance is striking: Neff's three components map onto orthodox doctrines of (i) the universality of human creatureliness and fall, (ii) the truthfulness about oneself that is the condition of repentance, and (iii) the kindness with which God treats his children (Ps 103:13--14).
576:\begin{proposition}[The pastoral architecture]
577:\label{prop:remedies}
578:The remedy for perfectionism is not increased moral effort but the slow construction of a life held by means it does not control: confession (truth-telling in safe company), lament (the permission to grieve), sacrament (received gift), sabbath (received rest), friendship (received love), and self-compassion (the truth-telling extended to oneself). All six are forms of dependence; all six are practices the perfectionist must learn precisely because they are practices of \emph{being given to}.
579:\end{proposition}
582:\section{The Perfectionist's Repentance: Rest as Discipleship}
585:The classical Christian tradition holds that repentance is the gate of the Christian life and its lifelong rhythm. For the perfectionist, however, ``repentance'' has often been heard as a doubling-down on the audit: \emph{repent more thoroughly, more frequently, more painfully}. This is a perfectionism of repentance, and it cures nothing.
589:\begin{citation}[Bonhoeffer on cheap and costly grace]
590:``Cheap grace is the grace we bestow on ourselves\dots Costly grace is the gospel which must be sought again and again, the gift which must be asked for, the door at which a man must knock.'' (\textit{The Cost of Discipleship})
591:\end{citation}
593:The perfectionist tends to read Bonhoeffer's contrast as a reproach to laxness: \emph{strive harder, lest your grace be cheap}. But the deeper cut is the other way. \emph{Cheap grace is the grace we bestow on ourselves} can be read as a precise diagnosis of perfectionism's homemade absolution rituals---the self-criticism, the redoubled discipline, the punishment-substitutes that feel like seriousness about sin and are, in fact, refusals of the actual grace that costs everything because it is given freely. Costly grace is grace that costs the receiver his self-justification, including the self-justification of his self-criticism. That is why it is, for the perfectionist, the costliest possible gift.
595:\begin{thesis}[The conclusion]
596:\label{thesis:conclusion}
597:For the perfectionist, repentance takes the form of rest. The work that perfectionism cannot stop doing is the work the gospel says is finished. To rest from that work---to cease the audit, to receive the verdict, to be loved as one is---is the perfectionist's most difficult and most necessary act of discipleship. Hebrews 4:9--11: \emph{there remaineth therefore a rest to the people of God}\dots\emph{let us labour therefore to enter into that rest}. The labour is the unlearning of perfectionism. The rest is the gospel.
598:\end{thesis}
601:\section{Conclusion}
604:We began with a sentence: \emph{If I just try harder, God will love me more.} The sentence is silently spoken by perfectionists in every Christian tradition, and silently believed even where it is loudly denied. We have argued that the sentence is unbiblical, anti-Reformational, anti-Wesleyan, and clinically maladaptive; that it rests on a mistranslation of \textit{teleios}, a misreading of Matthew 5:48, a collapse of justification into sanctification, and a substitution of an interior audit for the actual gospel.
608:What is asked of the perfectionist is, accordingly, the most difficult and the most freeing of disciplines: \emph{to be loved as one is, by the One whose love makes all things, including the perfectionist, finally and forever \textit{teleios}---which is to say, finally and forever whole}.
611:\section*{Bibliography}
612:\addcontentsline{toc}{section}{Bibliography}
615:\begin{thebibliography}{99}
618:\bibitem{augustine_civ} Augustine. \textit{De Civitate Dei}. Trans.\ H.\ Bettenson, \textit{City of God}. London: Penguin, 1972.
620:\bibitem{augustine_serm} Augustine. \textit{De Sermone Domini in Monte}. Edited by A. Mutzenbecher. CCSL 35. Turnhout: Brepols, 1967.
622:\bibitem{augustine_conf} Augustine. \textit{Confessions}. Trans.\ Henry Chadwick. Oxford: Oxford University Press, 1991.
624:\bibitem{aquinas} Aquinas, Thomas. \textit{Summa Theologiae}. Latin and English ed., Blackfriars. London: Eyre \& Spottiswoode, 1964--1981.
626:\bibitem{bonhoeffer_cost} Bonhoeffer, Dietrich. \textit{The Cost of Discipleship}. New York: Macmillan, 1959.
628:\bibitem{bonhoeffer_life} Bonhoeffer, Dietrich. \textit{Life Together}. Trans.\ John Doberstein. New York: Harper, 1954.
630:\bibitem{calvin_inst} Calvin, John. \textit{Institutes of the Christian Religion}. Ed. John T. McNeill, trans. Ford Lewis Battles. Philadelphia: Westminster, 1960.
632:\bibitem{chrysostom} Chrysostom, John. \textit{Homilies on the Gospel of Matthew}. NPNF series I, vol. 10. Edinburgh: T\&T Clark, 1888.
634:\bibitem{curran_hill} Curran, Thomas, and Andrew P. Hill. ``Perfectionism is Increasing Over Time: A Meta-Analysis of Birth Cohort Differences from 1989 to 2016.'' \textit{Psychological Bulletin} 145, no. 4 (2019): 410--429.
636:\bibitem{deyoung} DeYoung, Rebecca Konyndyk. \textit{Glittering Vices}. Grand Rapids: Brazos, 2009.
638:\bibitem{edwards} Edwards, Jonathan. \textit{A Treatise Concerning Religious Affections} (1746). \textit{Works of Jonathan Edwards} vol.\ 2, ed.\ John E. Smith. New Haven: Yale, 1959.
640:\bibitem{egan_wade_shafran} Egan, Sarah J., Tracey D. Wade, and Roz Shafran. \textit{Cognitive-Behavioral Treatment of Perfectionism}. New York: Guilford, 2014.
642:\bibitem{evagrius} Evagrius Ponticus. \textit{Praktikos: On the Eight Thoughts}. Trans. Robert E. Sinkewicz. Oxford: Oxford University Press, 2003. (On \textit{acedia} as the ``noonday demon''---a patristic antecedent to the joylessness of perfectionism.)
644:\bibitem{flett_hewitt_book} Flett, Gordon L., and Paul L. Hewitt, eds. \textit{Perfectionism: Theory, Research, and Treatment}. Washington, DC: APA, 2002.
646:\bibitem{desales} Francis de Sales. \textit{Introduction to the Devout Life} (1609). Trans. John K. Ryan. New York: Image, 1972.
648:\bibitem{frost} Frost, Randy O., Patricia Marten, Cathleen Lahart, and Robin Rosenblate. ``The Dimensions of Perfectionism.'' \textit{Cognitive Therapy and Research} 14 (1990): 449--468.
650:\bibitem{gregorynyssa} Gregory of Nyssa. \textit{De Beatitudinibus}. \textit{Homilies on the Beatitudes}, trans. Stuart G. Hall. Leiden: Brill, 2000.
652:\bibitem{gregorynyssa_moses} Gregory of Nyssa. \textit{De vita Moysis}. Trans. Abraham Malherbe and Everett Ferguson, \textit{Life of Moses}. Mahwah, NJ: Paulist, 1978.
654:\bibitem{hewitt_flett_1991} Hewitt, Paul L., and Gordon L. Flett. ``Perfectionism in the Self and Social Contexts: Conceptualization, Assessment, and Association with Psychopathology.'' \textit{Journal of Personality and Social Psychology} 60 (1991): 456--470.
656:\bibitem{keller_prodigal} Keller, Timothy. \textit{The Prodigal God}. New York: Dutton, 2008.
658:\bibitem{keller_counterfeit} Keller, Timothy. \textit{Counterfeit Gods}. New York: Dutton, 2009.
660:\bibitem{luther_heidelberg} Luther, Martin. \textit{The Heidelberg Disputation} (1518). \textit{Luther's Works}, vol.\ 31. Philadelphia: Fortress, 1957.
662:\bibitem{maximus} Maximus the Confessor. \textit{Ambigua}. Trans. Nicholas Constas. \textit{On Difficulties in the Church Fathers}, Dumbarton Oaks Medieval Library. Cambridge, MA: Harvard, 2014. (Foundational source for the Orthodox doctrine of \textit{theosis}.)
664:\bibitem{palamas} Palamas, Gregory. \textit{The Triads}. Ed. John Meyendorff, trans. Nicholas Gendle. Mahwah, NJ: Paulist, 1983.
666:\bibitem{luther_galatians} Luther, Martin. \textit{Lectures on Galatians} (1535). \textit{Luther's Works}, vols.\ 26--27. St. Louis: Concordia, 1963--1964.
668:\bibitem{luther_pref} Luther, Martin. ``Preface to the Latin Writings'' (1545). \textit{Luther's Works}, vol.\ 34. Philadelphia: Fortress, 1960.
670:\bibitem{manning_ragamuffin} Manning, Brennan. \textit{The Ragamuffin Gospel}. Sisters, OR: Multnomah, 1990.
672:\bibitem{manning_abba} Manning, Brennan. \textit{Abba's Child}. Colorado Springs: NavPress, 1994.
674:\bibitem{neff} Neff, Kristin D. \textit{Self-Compassion: The Proven Power of Being Kind to Yourself}. New York: William Morrow, 2011.
676:\bibitem{newton} Newton, John. \textit{Cardiphonia: or, the Utterance of the Heart} (1781). Edinburgh: Banner of Truth, 1981.
678:\bibitem{osborn} Osborn, Ian. \textit{Can Christianity Cure Obsessive-Compulsive Disorder? A Psychiatrist Explores the Role of Faith in Treatment}. Grand Rapids: Brazos, 2008. (Christian psychiatric engagement with scrupulosity, the perfectionism of the religious conscience.)
680:\bibitem{mcminn} McMinn, Mark R. \textit{Sin and Grace in Christian Counseling: An Integrative Paradigm}. Downers Grove, IL: IVP Academic, 2008.
682:\bibitem{nouwen_prodigal} Nouwen, Henri J. M. \textit{The Return of the Prodigal Son}. New York: Doubleday, 1992.
684:\bibitem{nouwen_beloved} Nouwen, Henri J. M. \textit{Life of the Beloved}. New York: Crossroad, 1992.
686:\bibitem{powlison} Powlison, David. \textit{Seeing with New Eyes}. Phillipsburg, NJ: P\&R, 2003.
688:\bibitem{shafran_cooper_fairburn} Shafran, Roz, Zafra Cooper, and Christopher G. Fairburn. ``Clinical Perfectionism: A Cognitive-Behavioural Analysis.'' \textit{Behaviour Research and Therapy} 40 (2002): 773--791.
690:\bibitem{sibbes} Sibbes, Richard. \textit{The Bruised Reed} (1630). Edinburgh: Banner of Truth, 1998.
692:\bibitem{smith_meta} Smith, Martin M., Simon B. Sherry, Samantha Chen, et al. ``The Perniciousness of Perfectionism: A Meta-Analytic Review of the Perfectionism-Suicide Relationship.'' \textit{Journal of Personality} 86 (2018): 522--542.
694:\bibitem{stoeber_otto} Stoeber, Joachim, and Kathleen Otto. ``Positive Conceptions of Perfectionism: Approaches, Evidence, Challenges.'' \textit{Personality and Social Psychology Review} 10 (2006): 295--319.
696:\bibitem{welch} Welch, Edward T. \textit{When People Are Big and God Is Small}. Phillipsburg, NJ: P\&R, 1997.
698:\bibitem{wesley} Wesley, John. \textit{A Plain Account of Christian Perfection} (1766). Reprinted in \textit{Works of John Wesley}, vol.\ 11. Nashville: Abingdon, 1979.
700:\end{thebibliography}
702:\end{document}

exec
/usr/local/bin/zsh -lc "perl -0pe 's/\\\\newtheorem\\{citation\\}/\\\\newtheorem{theocitation}/g; s/\\\\begin\\{citation\\}/\\\\begin{theocitation}/g; s/\\\\end\\{citation\\}/\\\\end{theocitation}/g' papers/latex/perfectionism.tex > /tmp/perfectionism-probe.tex && pdflatex -interaction=nonstopmode /tmp/perfectionism-probe.tex; pdflatex -interaction=nonstopmode /tmp/perfectionism-probe.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 1 in 1245ms:
entering extended mode
(/tmp/perfectionism-probe.tex
LaTeX2e <2025-11-01>
L3 programming layer <2026-01-19>
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/article.cls
Document Class: article 2025/01/22 v1.4n Standard LaTeX document class
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/size11.clo))
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/inputenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/fontenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/lmodern.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/geometry/geometry.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/keyval.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/iftex/ifvtex.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/iftex/iftex.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsmath.sty
For additional information on amsmath, use the `?' option.
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amstext.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsgen.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsbsy.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsopn.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/amssymb.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/amsfonts.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amscls/amsthm.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/textgreek/textgreek.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/lgrenc.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-inputenc/lgrenc.dfu)
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/greek-fontenc.def))
) (/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/pdftex.def)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/tcolorbox/tcolorbox.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/systemlayer/pgfsys.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsys.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfkeys.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfkeyslibraryfil
tered.code.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgf.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsys-pdftex.d
ef
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsys-common-p
df.def)))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsyssoftpath.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsysprotocol.
code.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcore.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmath.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathutil.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathparser.code.tex
)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.code.
tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.basic
.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.trigo
nometric.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.rando
m.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.compa
rison.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.base.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.round
.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.misc.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.integ
erarithmetics.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathcalc.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfloat.code.tex)
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfint.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepoints.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepathconst
ruct.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepathusage
.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorescopes.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoregraphicst
ate.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoretransform
ations.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorequick.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreobjects.c
ode.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepathproce
ssing.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorearrows.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreshade.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreimage.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreexternal.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorelayers.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoretranspare
ncy.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepatterns.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorerdf.code.
tex)))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/modules/pgfmoduleshapes.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/modules/pgfmoduleplot.code.
tex)
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/compatibility/pgfcomp-version
-0-65.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/compatibility/pgfcomp-version
-1-18.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgffor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfkeys.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfkeys.code.tex)
) (/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/math/pgfmath.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmath.code.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgffor.code.tex))

(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/frontendlayer/tikz/tikz.cod
e.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/libraries/pgflibraryplothan
dlers.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/modules/pgfmodulematrix.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/frontendlayer/tikz/librarie
s/tikzlibrarytopaths.code.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/tools/verbatim.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/environ/environ.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/trimspaces/trimspaces.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/everypage/everypage.sty

Package everypage Warning: Functionality similar to this package has recently
(everypage)                been implemented in LaTeX. This package is now in
(everypage)                legacy status.
(everypage)                Please, don't use it in new documents and packages.


Package everypage Warning: You appear to be running a version of LaTeX
(everypage)                providing the new functionality.
(everypage)                Doing the best to deliver the original `everypage`
(everypage)                interface on top of it. Strict equivalence is
(everypage)                not possible, breakage may occur.
(everypage)                If truly needed, Use `everypage-1x` to force the
(everypage)                loading of an older code base.

) (/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/kvsetkeys/kvsetkeys.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/kvdefinekeys/kvdefinekeys.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdfescape/pdfescape.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/ltxcmds/ltxcmds.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdftexcmds/pdftexcmds.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/infwarerr/infwarerr.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hycolor/hycolor.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/nameref.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/refcount/refcount.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/gettitlestring/gettitlestring.s
ty (/usr/local/texlive/2026/texmf-dist/tex/latex/kvoptions/kvoptions.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/generic/stringenc/stringenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/pd1enc.def)
(/usr/local/texlive/2026/texmf-dist/tex/generic/intcalc/intcalc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/puenc-greek.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/greek-fontenc.def))
) (/usr/local/texlive/2026/texmf-dist/tex/latex/url/url.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/bitset/bitset.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/bigintcalc/bigintcalc.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hpdftex.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/rerunfilecheck/rerunfilecheck.sty

(/usr/local/texlive/2026/texmf-dist/tex/generic/uniquecounter/uniquecounter.sty
))) (/usr/local/texlive/2026/texmf-dist/tex/latex/cleveref/cleveref.sty)
==> First Aid for cleveref.sty applied!
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3backend/l3backend-pdftex.def)
No file perfectionism-probe.aux.
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrcmr.fd)
*geometry* driver: auto-detecting
*geometry* detected driver: pdftex
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd)
! Undefined control sequence.
l.63 ...vocabulary for ``perfection''---\textgreek
                                                  {τέλειος} (\textit{...

(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrlmr.fd)

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...ulary for ``perfection''---\textgreek{τέ
                                                  λειος} (\textit{telei...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...ulary for ``perfection''---\textgreek{τέ
                                                  λειος} (\textit{telei...


! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...r ``perfection''---\textgreek{τέλειο
                                                  ς} (\textit{teleios}), \t...

! Undefined control sequence.
l.63 ...λειος} (\textit{teleios}), \textgreek
                                                  {καταρτίζω} (\tex...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...extit{teleios}), \textgreek{καταρτί
                                                  ζω} (\textit{katartiz\=o...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...extit{teleios}), \textgreek{καταρτί
                                                  ζω} (\textit{katartiz\=o...

! Undefined control sequence.
l.63 ...ίζω} (\textit{katartiz\=o}), \textgreek
                                                  {τελειότης} (\tex...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...tit{katartiz\=o}), \textgreek{τελειό
                                                  της} (\textit{teleiot\=...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...tit{katartiz\=o}), \textgreek{τελειό
                                                  της} (\textit{teleiot\=...


! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...tit{katartiz\=o}), \textgreek{τελειό
                                                  της} (\textit{teleiot\=...

No file perfectionism-probe.toc.
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmss.fd) [1{/usr/local/texli
ve/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}{/usr/local/texlive/2026/t
exmf-dist/fonts/enc/dvips/lm/lm-ec.enc}]
! Undefined control sequence.
l.83 ...n,'' especially the much-abused \textgreek
                                                  {τέλειος} of Matthe...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.83 ...especially the much-abused \textgreek{τέ
                                                  λειος} of Matthew~5:4...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.83 ...especially the much-abused \textgreek{τέ
                                                  λειος} of Matthew~5:4...


! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.83 ...ly the much-abused \textgreek{τέλειο
                                                  ς} of Matthew~5:48, has b...

! Undefined control sequence.
<argument> \textgreek 
                      {τέλειος} (\textit {teleios})
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {τέλειος} (\textit ...
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {τέλειος} (\textit ...
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  
! Undefined control sequence.
l.114 The adjective \textgreek
                              {τέλειος} occurs nineteen times in the ...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 The adjective \textgreek{τέ
                                   λειος} occurs nineteen times in the ...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 The adjective \textgreek{τέ
                                   λειος} occurs nineteen times in the ...


! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 The adjective \textgreek{τέλειο
                                           ς} occurs nineteen times in the ...

! Undefined control sequence.
l.114 ...New Testament. It derives from \textgreek
                                                  {τέλος} (\textit{telo...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 ...estament. It derives from \textgreek{τέ
                                                  λος} (\textit{telos})--...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 ...estament. It derives from \textgreek{τέ
                                                  λος} (\textit{telos})--...


! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 ...ment. It derives from \textgreek{τέλο
                                                  ς} (\textit{telos})---``e...

[2]
! Undefined control sequence.
l.116 ...s (especially the Septuagint's \textgreek
                                                  {ἄμωμος} territory)...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.116 ...specially the Septuagint's \textgreek{ἄ
                                                  μωμος} territory) the...


! LaTeX Error: Command \accpsilioxia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.116 ...specially the Septuagint's \textgreek{ἄ
                                                  μωμος} territory) the...

(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ts1lmr.fd)

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.116 ...y the Septuagint's \textgreek{ἄμωμο
                                                  ς} territory) the senses ...

! Undefined control sequence.
<argument> \textgreek 
                      {καταρτίζω} (\textit {katartiz\=o})
l.142 ...αταρτίζω} (\textit{katartiz\=o})}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.142 ...αταρτίζω} (\textit{katartiz\=o})}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.142 ...αταρτίζω} (\textit{katartiz\=o})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {καταρτίζω} (\tex...
l.142 ...αταρτίζω} (\textit{katartiz\=o})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {καταρτίζω} (\tex...
l.142 ...αταρτίζω} (\textit{katartiz\=o})}
                                                  
! Undefined control sequence.
l.144 The verb \textgreek
                         {καταρτίζω} is the cognate process. In sec...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.144 The verb \textgreek{καταρτί
                                        ζω} is the cognate process. In sec...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.144 The verb \textgreek{καταρτί
                                        ζω} is the cognate process. In sec...

[3{/usr/local/texlive/2026/texmf-dist/fonts/enc/dvips/lm/lm-ts1.enc}]
! Undefined control sequence.
<argument> \textgreek 
                      {τελειότης} (\textit {teleiot\=es}) and \text...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
<argument> ...extit {teleiot\=es}) and \textgreek 
                                                  {τελειόω} (\textit ...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {τελειότης} (\tex...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
<argument> ...extit {teleiot\=es}) and \textgreek 
                                                  {τελειόω} (\textit ...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {τελειότης} (\tex...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
<argument> ...extit {teleiot\=es}) and \textgreek 
                                                  {τελειόω} (\textit ...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
l.159 ...ing work---``it is finished'' (\textgreek
                                                  {τετέλεσται}, Jo...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.159 ...--``it is finished'' (\textgreek{τετέ
                                                  λεσται}, John 19:30)...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.159 ...--``it is finished'' (\textgreek{τετέ
                                                  λεσται}, John 19:30)...

! Undefined control sequence.
<argument> Hebrew \textit {t\=am\^im} (\textgreek 
                                                  {תָּמִים})
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character ת (U+05EA)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character ָ (U+05B8)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character ּ (U+05BC)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character מ (U+05DE)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character ִ (U+05B4)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character י (U+05D9)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character ם (U+05DD)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  
! Undefined control sequence.
<argument> ...rew \textit {t\=am\^im} (\textgreek 
                                                  {תָּמִים})
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  
! Undefined control sequence.
<argument> ...rew \textit {t\=am\^im} (\textgreek 
                                                  {תָּמִים})}{\thepag...
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  
! Undefined control sequence.
l.163 ...ctive \textit{t\=am\^im} (root \textgreek
                                                  {תמם}, ``to be complete...


! LaTeX Error: Unicode character ת (U+05EA)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.163 ...ve \textit{t\=am\^im} (root \textgreek{ת
                                                  מם}, ``to be complete, w...


! LaTeX Error: Unicode character מ (U+05DE)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.163 ... \textit{t\=am\^im} (root \textgreek{תמ
                                                  ם}, ``to be complete, who...


! LaTeX Error: Unicode character ם (U+05DD)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.163 ...textit{t\=am\^im} (root \textgreek{תמם
                                                  }, ``to be complete, whole...

! Undefined control sequence.
<recently read> \textgreek 
                           
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accpsilioxia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accpsiliperispomeni unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accperispomeni unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accvaria unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accperispomeni unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accpsili unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accpsili unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  
[4]
! Undefined control sequence.
<recently read> \textgreek 
                           
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accpsili unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accvaria unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accvaria unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accvaria unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accperispomeni unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accpsili unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accpsili unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  
[5] [6] [7] [8] [9] [10] [11] [12] [13] [14] [15]

LaTeX Warning: Reference `prop:pathology' on page 16 undefined on input line 53
4.

[16] [17] [18] [19] [20] (./perfectionism-probe.aux)

LaTeX Warning: There were undefined references.


LaTeX Warning: Label(s) may have changed. Rerun to get cross-references right.


Package rerunfilecheck Warning: File `perfectionism-probe.out' has changed.
(rerunfilecheck)                Rerun to get outlines right
(rerunfilecheck)                or use package `bookmark'.

 )
(see the transcript file for additional information)</usr/local/texlive/2026/te
xmf-dist/fonts/type1/public/cbfonts/grmi1000.pfb></usr/local/texlive/2026/texmf
-dist/fonts/type1/public/cbfonts/grmn1000.pfb></usr/local/texlive/2026/texmf-di
st/fonts/type1/public/cbfonts/grxn1200.pfb></usr/local/texlive/2026/texmf-dist/
fonts/type1/public/lm/lmbx10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type
1/public/lm/lmbx12.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/l
m/lmbxi10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr10.p
fb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr12.pfb></usr/lo
cal/texlive/2026/texmf-dist/fonts/type1/public/lm/lmri10.pfb></usr/local/texliv
e/2026/texmf-dist/fonts/type1/public/lm/lmss8.pfb></usr/local/texlive/2026/texm
f-dist/fonts/type1/public/lm/lmsso8.pfb></usr/local/texlive/2026/texmf-dist/fon
ts/type1/public/lm/lmtt12.pfb>
Output written on perfectionism-probe.pdf (20 pages, 353166 bytes).
Transcript written on perfectionism-probe.log.
This is pdfTeX, Version 3.141592653-2.6-1.40.29 (TeX Live 2026) (preloaded format=pdflatex)
 restricted \write18 enabled.
entering extended mode
(/tmp/perfectionism-probe.tex
LaTeX2e <2025-11-01>
L3 programming layer <2026-01-19>
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/article.cls
Document Class: article 2025/01/22 v1.4n Standard LaTeX document class
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/size11.clo))
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/inputenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/fontenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/lmodern.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/geometry/geometry.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/keyval.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/iftex/ifvtex.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/iftex/iftex.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsmath.sty
For additional information on amsmath, use the `?' option.
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amstext.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsgen.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsbsy.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsopn.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/amssymb.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/amsfonts.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amscls/amsthm.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/textgreek/textgreek.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/lgrenc.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-inputenc/lgrenc.dfu)
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/greek-fontenc.def))
) (/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/pdftex.def)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/tcolorbox/tcolorbox.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/systemlayer/pgfsys.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsys.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfkeys.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfkeyslibraryfil
tered.code.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgf.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsys-pdftex.d
ef
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsys-common-p
df.def)))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsyssoftpath.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsysprotocol.
code.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcore.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmath.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathutil.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathparser.code.tex
)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.code.
tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.basic
.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.trigo
nometric.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.rando
m.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.compa
rison.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.base.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.round
.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.misc.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfunctions.integ
erarithmetics.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathcalc.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmathfloat.code.tex)
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfint.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepoints.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepathconst
ruct.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepathusage
.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorescopes.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoregraphicst
ate.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoretransform
ations.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorequick.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreobjects.c
ode.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepathproce
ssing.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorearrows.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreshade.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreimage.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoreexternal.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorelayers.co
de.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcoretranspare
ncy.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorepatterns.
code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/basiclayer/pgfcorerdf.code.
tex)))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/modules/pgfmoduleshapes.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/modules/pgfmoduleplot.code.
tex)
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/compatibility/pgfcomp-version
-0-65.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/compatibility/pgfcomp-version
-1-18.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgffor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfkeys.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfkeys.code.tex)
) (/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/math/pgfmath.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/math/pgfmath.code.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgffor.code.tex))

(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/frontendlayer/tikz/tikz.cod
e.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/libraries/pgflibraryplothan
dlers.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/modules/pgfmodulematrix.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/frontendlayer/tikz/librarie
s/tikzlibrarytopaths.code.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/tools/verbatim.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/environ/environ.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/trimspaces/trimspaces.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/everypage/everypage.sty

Package everypage Warning: Functionality similar to this package has recently
(everypage)                been implemented in LaTeX. This package is now in
(everypage)                legacy status.
(everypage)                Please, don't use it in new documents and packages.


Package everypage Warning: You appear to be running a version of LaTeX
(everypage)                providing the new functionality.
(everypage)                Doing the best to deliver the original `everypage`
(everypage)                interface on top of it. Strict equivalence is
(everypage)                not possible, breakage may occur.
(everypage)                If truly needed, Use `everypage-1x` to force the
(everypage)                loading of an older code base.

) (/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/kvsetkeys/kvsetkeys.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/kvdefinekeys/kvdefinekeys.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdfescape/pdfescape.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/ltxcmds/ltxcmds.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdftexcmds/pdftexcmds.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/infwarerr/infwarerr.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hycolor/hycolor.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/nameref.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/refcount/refcount.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/gettitlestring/gettitlestring.s
ty (/usr/local/texlive/2026/texmf-dist/tex/latex/kvoptions/kvoptions.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/generic/stringenc/stringenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/pd1enc.def)
(/usr/local/texlive/2026/texmf-dist/tex/generic/intcalc/intcalc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/puenc-greek.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/greek-fontenc.def))
) (/usr/local/texlive/2026/texmf-dist/tex/latex/url/url.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/bitset/bitset.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/bigintcalc/bigintcalc.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hpdftex.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/rerunfilecheck/rerunfilecheck.sty

(/usr/local/texlive/2026/texmf-dist/tex/generic/uniquecounter/uniquecounter.sty
))) (/usr/local/texlive/2026/texmf-dist/tex/latex/cleveref/cleveref.sty)
==> First Aid for cleveref.sty applied!
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3backend/l3backend-pdftex.def)
(./perfectionism-probe.aux)
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrcmr.fd)
*geometry* driver: auto-detecting
*geometry* detected driver: pdftex
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
(./perfectionism-probe.out) (./perfectionism-probe.out)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd)
! Undefined control sequence.
l.63 ...vocabulary for ``perfection''---\textgreek
                                                  {τέλειος} (\textit{...

(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrlmr.fd)

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...ulary for ``perfection''---\textgreek{τέ
                                                  λειος} (\textit{telei...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...ulary for ``perfection''---\textgreek{τέ
                                                  λειος} (\textit{telei...


! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...r ``perfection''---\textgreek{τέλειο
                                                  ς} (\textit{teleios}), \t...

! Undefined control sequence.
l.63 ...λειος} (\textit{teleios}), \textgreek
                                                  {καταρτίζω} (\tex...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...extit{teleios}), \textgreek{καταρτί
                                                  ζω} (\textit{katartiz\=o...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...extit{teleios}), \textgreek{καταρτί
                                                  ζω} (\textit{katartiz\=o...

! Undefined control sequence.
l.63 ...ίζω} (\textit{katartiz\=o}), \textgreek
                                                  {τελειότης} (\tex...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...tit{katartiz\=o}), \textgreek{τελειό
                                                  της} (\textit{teleiot\=...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...tit{katartiz\=o}), \textgreek{τελειό
                                                  της} (\textit{teleiot\=...


! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.63 ...tit{katartiz\=o}), \textgreek{τελειό
                                                  της} (\textit{teleiot\=...

(./perfectionism-probe.toc

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.3 ...ς} (\textit {teleios})}{3}{subsection.2.1}
                                                  %

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.3 ...ς} (\textit {teleios})}{3}{subsection.2.1}
                                                  %

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.3 ...ς} (\textit {teleios})}{3}{subsection.2.1}
                                                  %
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmss.fd) [1{/usr/local/texli
ve/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}{/usr/local/texlive/2026/t
exmf-dist/fonts/enc/dvips/lm/lm-ec.enc}]

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.4 ...(\textit {katartiz\=o})}{4}{subsection.2.2}
                                                  %

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.4 ...(\textit {katartiz\=o})}{4}{subsection.2.2}
                                                  %

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
                                                  %

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
                                                  %

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
                                                  %

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
                                                  %

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
                                                  %

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
                                                  %

! LaTeX Error: Unicode character ת (U+05EA)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
                                                  %

! LaTeX Error: Unicode character ָ (U+05B8)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
                                                  %

! LaTeX Error: Unicode character ּ (U+05BC)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
                                                  %

! LaTeX Error: Unicode character מ (U+05DE)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
                                                  %

! LaTeX Error: Unicode character ִ (U+05B4)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
                                                  %

! LaTeX Error: Unicode character י (U+05D9)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
                                                  %

! LaTeX Error: Unicode character ם (U+05DD)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
                                                  %
[2])
! Undefined control sequence.
l.83 ...n,'' especially the much-abused \textgreek
                                                  {τέλειος} of Matthe...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.83 ...especially the much-abused \textgreek{τέ
                                                  λειος} of Matthew~5:4...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.83 ...especially the much-abused \textgreek{τέ
                                                  λειος} of Matthew~5:4...


! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.83 ...ly the much-abused \textgreek{τέλειο
                                                  ς} of Matthew~5:48, has b...

[3]
! Undefined control sequence.
<argument> \textgreek 
                      {τέλειος} (\textit {teleios})
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {τέλειος} (\textit ...
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {τέλειος} (\textit ...
l.112 ...greek{τέλειος} (\textit{teleios})}
                                                  
! Undefined control sequence.
l.114 The adjective \textgreek
                              {τέλειος} occurs nineteen times in the ...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 The adjective \textgreek{τέ
                                   λειος} occurs nineteen times in the ...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 The adjective \textgreek{τέ
                                   λειος} occurs nineteen times in the ...


! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 The adjective \textgreek{τέλειο
                                           ς} occurs nineteen times in the ...

! Undefined control sequence.
l.114 ...New Testament. It derives from \textgreek
                                                  {τέλος} (\textit{telo...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 ...estament. It derives from \textgreek{τέ
                                                  λος} (\textit{telos})--...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 ...estament. It derives from \textgreek{τέ
                                                  λος} (\textit{telos})--...


! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.114 ...ment. It derives from \textgreek{τέλο
                                                  ς} (\textit{telos})---``e...

! Undefined control sequence.
l.116 ...s (especially the Septuagint's \textgreek
                                                  {ἄμωμος} territory)...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.116 ...specially the Septuagint's \textgreek{ἄ
                                                  μωμος} territory) the...


! LaTeX Error: Command \accpsilioxia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.116 ...specially the Septuagint's \textgreek{ἄ
                                                  μωμος} territory) the...

(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ts1lmr.fd)

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.116 ...y the Septuagint's \textgreek{ἄμωμο
                                                  ς} territory) the senses ...

[4{/usr/local/texlive/2026/texmf-dist/fonts/enc/dvips/lm/lm-ts1.enc}]
! Undefined control sequence.
<argument> \textgreek 
                      {καταρτίζω} (\textit {katartiz\=o})
l.142 ...αταρτίζω} (\textit{katartiz\=o})}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.142 ...αταρτίζω} (\textit{katartiz\=o})}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.142 ...αταρτίζω} (\textit{katartiz\=o})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {καταρτίζω} (\tex...
l.142 ...αταρτίζω} (\textit{katartiz\=o})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {καταρτίζω} (\tex...
l.142 ...αταρτίζω} (\textit{katartiz\=o})}
                                                  
! Undefined control sequence.
l.144 The verb \textgreek
                         {καταρτίζω} is the cognate process. In sec...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.144 The verb \textgreek{καταρτί
                                        ζω} is the cognate process. In sec...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.144 The verb \textgreek{καταρτί
                                        ζω} is the cognate process. In sec...

! Undefined control sequence.
<argument> \textgreek 
                      {τελειότης} (\textit {teleiot\=es}) and \text...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
<argument> ...extit {teleiot\=es}) and \textgreek 
                                                  {τελειόω} (\textit ...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {τελειότης} (\tex...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
<argument> ...extit {teleiot\=es}) and \textgreek 
                                                  {τελειόω} (\textit ...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
<argument> ...ubsection\endcsname }\fi \textgreek 
                                                  {τελειότης} (\tex...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
<argument> ...extit {teleiot\=es}) and \textgreek 
                                                  {τελειόω} (\textit ...
l.157 ...eek{τελειόω} (\textit{teleio\=o})}
                                                  
! Undefined control sequence.
l.159 ...ing work---``it is finished'' (\textgreek
                                                  {τετέλεσται}, Jo...


! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.159 ...--``it is finished'' (\textgreek{τετέ
                                                  λεσται}, John 19:30)...


! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.159 ...--``it is finished'' (\textgreek{τετέ
                                                  λεσται}, John 19:30)...

! Undefined control sequence.
<argument> Hebrew \textit {t\=am\^im} (\textgreek 
                                                  {תָּמִים})
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character ת (U+05EA)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character ָ (U+05B8)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character ּ (U+05BC)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character מ (U+05DE)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character ִ (U+05B4)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character י (U+05D9)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  

! LaTeX Error: Unicode character ם (U+05DD)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  
! Undefined control sequence.
<argument> ...rew \textit {t\=am\^im} (\textgreek 
                                                  {תָּמִים})
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  
! Undefined control sequence.
<argument> ...rew \textit {t\=am\^im} (\textgreek 
                                                  {תָּמִים})}{\thepag...
l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
                                                  
! Undefined control sequence.
l.163 ...ctive \textit{t\=am\^im} (root \textgreek
                                                  {תמם}, ``to be complete...


! LaTeX Error: Unicode character ת (U+05EA)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.163 ...ve \textit{t\=am\^im} (root \textgreek{ת
                                                  מם}, ``to be complete, w...


! LaTeX Error: Unicode character מ (U+05DE)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.163 ... \textit{t\=am\^im} (root \textgreek{תמ
                                                  ם}, ``to be complete, who...


! LaTeX Error: Unicode character ם (U+05DD)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.163 ...textit{t\=am\^im} (root \textgreek{תמם
                                                  }, ``to be complete, whole...

[5]
! Undefined control sequence.
<recently read> \textgreek 
                           
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accpsilioxia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accpsiliperispomeni unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accperispomeni unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accvaria unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accperispomeni unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accpsili unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  

! LaTeX Error: Command \accpsili unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.186 ...�άνιος τέλειός ἐστιν.}}
                                                  
! Undefined control sequence.
<recently read> \textgreek 
                           
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accpsili unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accvaria unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accvaria unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accvaria unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accdasia unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accperispomeni unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \textomicron unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accpsili unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \accpsili unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \ensuregreek unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  

! LaTeX Error: Command \acctonos unavailable in encoding T1.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
                                                  
[6] [7] [8] [9] [10] [11] [12] [13] [14] [15] [16] [17] [18] [19] [20] [21]
(./perfectionism-probe.aux)

LaTeX Warning: Label(s) may have changed. Rerun to get cross-references right.

 )
(see the transcript file for additional information)</usr/local/texlive/2026/te
xmf-dist/fonts/type1/public/cbfonts/grmi1000.pfb></usr/local/texlive/2026/texmf
-dist/fonts/type1/public/cbfonts/grmn1000.pfb></usr/local/texlive/2026/texmf-di
st/fonts/type1/public/cbfonts/grxn1200.pfb></usr/local/texlive/2026/texmf-dist/
fonts/type1/public/lm/lmbx10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type
1/public/lm/lmbx12.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/l
m/lmbxi10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr10.p
fb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr12.pfb></usr/lo
cal/texlive/2026/texmf-dist/fonts/type1/public/lm/lmri10.pfb></usr/local/texliv
e/2026/texmf-dist/fonts/type1/public/lm/lmss8.pfb></usr/local/texlive/2026/texm
f-dist/fonts/type1/public/lm/lmsso8.pfb></usr/local/texlive/2026/texmf-dist/fon
ts/type1/public/lm/lmtt12.pfb>
Output written on perfectionism-probe.pdf (21 pages, 362978 bytes).
Transcript written on perfectionism-probe.log.

exec
/usr/local/bin/zsh -lc "rg -n '\\\\textgreek|ת|ָ|ּ|ִ|י|ם|Ἔ|Γίνεσθε|τέ|καταρ|τελει|ἄμωμος' papers/latex/perfectionism.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
63:This paper argues that perfectionism, in its clinically-recognized and religiously-disguised forms, is not the demanding edge of Christian holiness but its near opposite: a structural refusal to be saved by grace. We work outward from a careful word study of the New Testament's vocabulary for ``perfection''---\textgreek{τέλειος} (\textit{teleios}), \textgreek{καταρτίζω} (\textit{katartiz\=o}), \textgreek{τελειότης} (\textit{teleiot\=es})---and the Hebrew \textit{t\=am\^im}, showing that the lexical material almost never names flawlessness. The pivotal misreading of Matthew~5:48 as a demand for moral flawlessness is corrected by attention to the immediate context (love of enemies) and the Lucan parallel (Luke~6:36, ``be merciful''). We then trace the Reformation rediscovery---Luther's \textit{anfechtung}, \textit{simul iustus et peccator}, and the \textit{theologia crucis}; Calvin's careful distinction between the once-for-all forensic act of justification and the progressive work of sanctification---arguing that the perfectionist anxiety which haunts contemporary believers is, formally, a collapse of justification into sanctification. We engage Wesley's doctrine of Christian perfection on its own terms, distinguishing it from holiness-movement caricatures, before turning to modern grace voices from Richard Sibbes and Jonathan Edwards through Brennan Manning, Henri Nouwen, Timothy Keller, and Edward Welch. The clinical literature on perfectionism (Hewitt \& Flett, Frost, Shafran, Curran \& Hill) is summarized and brought into dialogue with the theological account; we argue against the \emph{adaptive perfectionism} thesis on both empirical and theological grounds. The paper concludes by arguing that rest---sabbath, confession, lament, friendship, and the means of grace---is, for the perfectionist, a form of repentance: the slow learning to receive a love one cannot earn.
83:This paper makes three claims. First, that perfectionism, properly defined, is a structural refusal of grace---a self-imposed condition that grace cannot satisfy by definition. Second, that the New Testament vocabulary of ``perfection,'' especially the much-abused \textgreek{τέλειος} of Matthew~5:48, has been mistranslated and mispreached into a demand for flawlessness which the Greek itself does not bear. Third, that the pastoral remedy for perfectionism is not increased effort but the rediscovery of rest---rest understood doctrinally (the finished work of Christ), liturgically (sabbath and the means of grace), and relationally (confession, friendship, lament).
112:\subsection{\textgreek{τέλειος} (\textit{teleios})}
114:The adjective \textgreek{τέλειος} occurs nineteen times in the New Testament. It derives from \textgreek{τέλος} (\textit{telos})---``end, goal, completion, purpose''---and means \emph{having reached its telos}. It is the word one would use of a fruit that has ripened, an animal that has reached maturity, a person who has come of age, an instrument that is fit for its purpose. In classical Greek philosophical usage, including Aristotle's \textit{Nicomachean Ethics}, \textit{teleios} is the technical term for that which has attained the end appropriate to its nature.
116:Crucially, \textit{teleios} does \emph{not} primarily mean ``without flaw,'' although in some contexts (especially the Septuagint's \textgreek{ἄμωμος} territory) the senses overlap. The English word \emph{perfect}---through the Latin \textit{perfectus}, ``thoroughly made''---once carried this telic sense; modern English has narrowed it to flawlessness. The narrowing is itself part of the pastoral catastrophe.
142:\subsection{\textgreek{καταρτίζω} (\textit{katartiz\=o})}
144:The verb \textgreek{καταρτίζω} is the cognate process. In secular Greek it means to mend a net (Mark 1:19, of the disciples mending nets), to set a bone, to put an instrument in tune, to equip an army. In Pauline usage it is the verb of grace's restorative action upon brokenness:
157:\subsection{\textgreek{τελειότης} (\textit{teleiot\=es}) and \textgreek{τελειόω} (\textit{teleio\=o})}
159:The noun \textit{teleiot\=es} (Col 3:14: ``love, which is the bond of \textit{perfectness}''; Heb 6:1) names the state of having reached the goal. The verb \textit{teleio\=o} (``to bring to completion'') is used both of Christ's atoning work---``it is finished'' (\textgreek{τετέλεσται}, John 19:30)---and of the believer's progressive completion. Hebrews 10:14 is decisive: ``By one offering he hath \textit{perfected} (\textit{tetelei\=oken}) for ever them that are sanctified.'' The believer is, by Christ's offering, already perfected \emph{forensically}, while still being sanctified \emph{progressively}. The two clauses live in the same sentence.
161:\subsection{Hebrew \textit{t\=am\^im} (\textgreek{תָּמִים})}
163:The Hebrew adjective \textit{t\=am\^im} (root \textgreek{תמם}, ``to be complete, whole'') is the Old Testament backdrop. It is used of sacrificial animals (``without blemish,'' Lev 22:21) but also and far more often of persons:
186:\textit{\textgreek{Ἔσεσθε οὖν ὑμεῖς τέλειοι ὡς ὁ πατὴρ ὑμῶν ὁ οὐράνιος τέλειός ἐστιν.}}
207:\textit{\textgreek{Γίνεσθε οἰκτίρμονες, καθὼς [καὶ] ὁ πατὴρ ὑμῶν οἰκτίρμων ἐστίν.}}

exec
/usr/local/bin/zsh -lc 'rg -n "''^(Overfull|Underfull|LaTeX Warning|Package .*Warning|! LaTeX Error|! Undefined control|l'"\\.)\" perfectionism-probe.log papers/latex/perfectionism.log 2>/dev/null || true" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
perfectionism-probe.log:970:Package everypage Warning: Functionality similar to this package has recently
perfectionism-probe.log:976:Package everypage Warning: You appear to be running a version of LaTeX
perfectionism-probe.log:1315:! Undefined control sequence.
perfectionism-probe.log:1316:l.63 ...vocabulary for ``perfection''---\textgreek
perfectionism-probe.log:1330:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1336:l.63 ...ulary for ``perfection''---\textgreek{τέ
perfectionism-probe.log:1344:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:1350:l.63 ...ulary for ``perfection''---\textgreek{τέ
perfectionism-probe.log:1358:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:1364:l.63 ...r ``perfection''---\textgreek{τέλειο
perfectionism-probe.log:1371:! Undefined control sequence.
perfectionism-probe.log:1372:l.63 ...λειος} (\textit{teleios}), \textgreek
perfectionism-probe.log:1381:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1387:l.63 ...extit{teleios}), \textgreek{καταρτί
perfectionism-probe.log:1395:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:1401:l.63 ...extit{teleios}), \textgreek{καταρτί
perfectionism-probe.log:1408:! Undefined control sequence.
perfectionism-probe.log:1409:l.63 ...ίζω} (\textit{katartiz\=o}), \textgreek
perfectionism-probe.log:1418:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1424:l.63 ...tit{katartiz\=o}), \textgreek{τελειό
perfectionism-probe.log:1432:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:1438:l.63 ...tit{katartiz\=o}), \textgreek{τελειό
perfectionism-probe.log:1446:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:1452:l.63 ...tit{katartiz\=o}), \textgreek{τελειό
perfectionism-probe.log:1461:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1467:l.3 ...ς} (\textit {teleios})}{3}{subsection.2.1}
perfectionism-probe.log:1474:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:1480:l.3 ...ς} (\textit {teleios})}{3}{subsection.2.1}
perfectionism-probe.log:1487:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:1493:l.3 ...ς} (\textit {teleios})}{3}{subsection.2.1}
perfectionism-probe.log:1515:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1521:l.4 ...(\textit {katartiz\=o})}{4}{subsection.2.2}
perfectionism-probe.log:1528:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:1534:l.4 ...(\textit {katartiz\=o})}{4}{subsection.2.2}
perfectionism-probe.log:1541:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1547:l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
perfectionism-probe.log:1554:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:1560:l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
perfectionism-probe.log:1567:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:1573:l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
perfectionism-probe.log:1580:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1586:l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
perfectionism-probe.log:1593:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:1599:l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
perfectionism-probe.log:1606:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:1612:l.5 ...} (\textit {teleio\=o})}{4}{subsection.2.3}
perfectionism-probe.log:1619:! LaTeX Error: Unicode character ת (U+05EA)
perfectionism-probe.log:1626:l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
perfectionism-probe.log:1632:! LaTeX Error: Unicode character ָ (U+05B8)
perfectionism-probe.log:1639:l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
perfectionism-probe.log:1645:! LaTeX Error: Unicode character ּ (U+05BC)
perfectionism-probe.log:1652:l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
perfectionism-probe.log:1658:! LaTeX Error: Unicode character מ (U+05DE)
perfectionism-probe.log:1665:l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
perfectionism-probe.log:1671:! LaTeX Error: Unicode character ִ (U+05B4)
perfectionism-probe.log:1678:l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
perfectionism-probe.log:1684:! LaTeX Error: Unicode character י (U+05D9)
perfectionism-probe.log:1691:l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
perfectionism-probe.log:1697:! LaTeX Error: Unicode character ם (U+05DD)
perfectionism-probe.log:1704:l.6 ...^im} ({תָּמִים})}{4}{subsection.2.4}
perfectionism-probe.log:1714:! Undefined control sequence.
perfectionism-probe.log:1715:l.83 ...n,'' especially the much-abused \textgreek
perfectionism-probe.log:1724:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1730:l.83 ...especially the much-abused \textgreek{τέ
perfectionism-probe.log:1738:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:1744:l.83 ...especially the much-abused \textgreek{τέ
perfectionism-probe.log:1752:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:1758:l.83 ...ly the much-abused \textgreek{τέλειο
perfectionism-probe.log:1766:! Undefined control sequence.
perfectionism-probe.log:1769:l.112 ...greek{τέλειος} (\textit{teleios})}
perfectionism-probe.log:1778:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1784:l.112 ...greek{τέλειος} (\textit{teleios})}
perfectionism-probe.log:1791:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:1797:l.112 ...greek{τέλειος} (\textit{teleios})}
perfectionism-probe.log:1804:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:1810:l.112 ...greek{τέλειος} (\textit{teleios})}
perfectionism-probe.log:1816:! Undefined control sequence.
perfectionism-probe.log:1819:l.112 ...greek{τέλειος} (\textit{teleios})}
perfectionism-probe.log:1827:! Undefined control sequence.
perfectionism-probe.log:1830:l.112 ...greek{τέλειος} (\textit{teleios})}
perfectionism-probe.log:1838:! Undefined control sequence.
perfectionism-probe.log:1839:l.114 The adjective \textgreek
perfectionism-probe.log:1848:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1854:l.114 The adjective \textgreek{τέ
perfectionism-probe.log:1862:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:1868:l.114 The adjective \textgreek{τέ
perfectionism-probe.log:1876:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:1882:l.114 The adjective \textgreek{τέλειο
perfectionism-probe.log:1889:! Undefined control sequence.
perfectionism-probe.log:1890:l.114 ...New Testament. It derives from \textgreek
perfectionism-probe.log:1899:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1905:l.114 ...estament. It derives from \textgreek{τέ
perfectionism-probe.log:1913:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:1919:l.114 ...estament. It derives from \textgreek{τέ
perfectionism-probe.log:1927:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:1933:l.114 ...ment. It derives from \textgreek{τέλο
perfectionism-probe.log:1940:! Undefined control sequence.
perfectionism-probe.log:1941:l.116 ...s (especially the Septuagint's \textgreek
perfectionism-probe.log:1950:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:1956:l.116 ...specially the Septuagint's \textgreek{ἄ
perfectionism-probe.log:1964:! LaTeX Error: Command \accpsilioxia unavailable in encoding T1.
perfectionism-probe.log:1970:l.116 ...specially the Septuagint's \textgreek{ἄ
perfectionism-probe.log:1983:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:1989:l.116 ...y the Septuagint's \textgreek{ἄμωμο
perfectionism-probe.log:1997:! Undefined control sequence.
perfectionism-probe.log:2000:l.142 ...αταρτίζω} (\textit{katartiz\=o})}
perfectionism-probe.log:2009:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2015:l.142 ...αταρτίζω} (\textit{katartiz\=o})}
perfectionism-probe.log:2022:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:2028:l.142 ...αταρτίζω} (\textit{katartiz\=o})}
perfectionism-probe.log:2034:! Undefined control sequence.
perfectionism-probe.log:2037:l.142 ...αταρτίζω} (\textit{katartiz\=o})}
perfectionism-probe.log:2045:! Undefined control sequence.
perfectionism-probe.log:2048:l.142 ...αταρτίζω} (\textit{katartiz\=o})}
perfectionism-probe.log:2056:! Undefined control sequence.
perfectionism-probe.log:2057:l.144 The verb \textgreek
perfectionism-probe.log:2066:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2072:l.144 The verb \textgreek{καταρτί
perfectionism-probe.log:2080:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:2086:l.144 The verb \textgreek{καταρτί
perfectionism-probe.log:2093:! Undefined control sequence.
perfectionism-probe.log:2096:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2105:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2111:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2118:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:2124:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2131:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:2137:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2143:! Undefined control sequence.
perfectionism-probe.log:2146:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2155:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2161:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2168:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:2174:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2181:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:2187:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2193:! Undefined control sequence.
perfectionism-probe.log:2196:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2204:! Undefined control sequence.
perfectionism-probe.log:2207:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2215:! Undefined control sequence.
perfectionism-probe.log:2218:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2226:! Undefined control sequence.
perfectionism-probe.log:2229:l.157 ...eek{τελειόω} (\textit{teleio\=o})}
perfectionism-probe.log:2237:! Undefined control sequence.
perfectionism-probe.log:2238:l.159 ...ing work---``it is finished'' (\textgreek
perfectionism-probe.log:2247:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2253:l.159 ...--``it is finished'' (\textgreek{τετέ
perfectionism-probe.log:2261:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:2267:l.159 ...--``it is finished'' (\textgreek{τετέ
perfectionism-probe.log:2274:! Undefined control sequence.
perfectionism-probe.log:2277:l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
perfectionism-probe.log:2286:! LaTeX Error: Unicode character ת (U+05EA)
perfectionism-probe.log:2293:l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
perfectionism-probe.log:2299:! LaTeX Error: Unicode character ָ (U+05B8)
perfectionism-probe.log:2306:l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
perfectionism-probe.log:2312:! LaTeX Error: Unicode character ּ (U+05BC)
perfectionism-probe.log:2319:l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
perfectionism-probe.log:2325:! LaTeX Error: Unicode character מ (U+05DE)
perfectionism-probe.log:2332:l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
perfectionism-probe.log:2338:! LaTeX Error: Unicode character ִ (U+05B4)
perfectionism-probe.log:2345:l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
perfectionism-probe.log:2351:! LaTeX Error: Unicode character י (U+05D9)
perfectionism-probe.log:2358:l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
perfectionism-probe.log:2364:! LaTeX Error: Unicode character ם (U+05DD)
perfectionism-probe.log:2371:l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
perfectionism-probe.log:2376:! Undefined control sequence.
perfectionism-probe.log:2379:l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
perfectionism-probe.log:2387:! Undefined control sequence.
perfectionism-probe.log:2390:l.161 ...{t\=am\^im} (\textgreek{תָּמִים})}
perfectionism-probe.log:2398:! Undefined control sequence.
perfectionism-probe.log:2399:l.163 ...ctive \textit{t\=am\^im} (root \textgreek
perfectionism-probe.log:2408:! LaTeX Error: Unicode character ת (U+05EA)
perfectionism-probe.log:2415:l.163 ...ve \textit{t\=am\^im} (root \textgreek{ת
perfectionism-probe.log:2422:! LaTeX Error: Unicode character מ (U+05DE)
perfectionism-probe.log:2429:l.163 ... \textit{t\=am\^im} (root \textgreek{תמ
perfectionism-probe.log:2436:! LaTeX Error: Unicode character ם (U+05DD)
perfectionism-probe.log:2443:l.163 ...textit{t\=am\^im} (root \textgreek{תמם
perfectionism-probe.log:2450:! Undefined control sequence.
perfectionism-probe.log:2453:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2462:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2468:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2475:! LaTeX Error: Command \accpsilioxia unavailable in encoding T1.
perfectionism-probe.log:2481:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2488:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:2494:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2501:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2507:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2514:! LaTeX Error: Command \accpsiliperispomeni unavailable in encoding T1.
perfectionism-probe.log:2520:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2527:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2533:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2540:! LaTeX Error: Command \accdasia unavailable in encoding T1.
perfectionism-probe.log:2546:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2553:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2559:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2566:! LaTeX Error: Command \accperispomeni unavailable in encoding T1.
perfectionism-probe.log:2572:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2579:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2585:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2592:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:2598:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2605:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:2611:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2618:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2624:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2631:! LaTeX Error: Command \accdasia unavailable in encoding T1.
perfectionism-probe.log:2637:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2644:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2650:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2657:! LaTeX Error: Command \accdasia unavailable in encoding T1.
perfectionism-probe.log:2663:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2670:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:2676:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2683:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2689:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2696:! LaTeX Error: Command \accvaria unavailable in encoding T1.
perfectionism-probe.log:2702:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2709:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2715:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2722:! LaTeX Error: Command \accdasia unavailable in encoding T1.
perfectionism-probe.log:2728:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2735:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2741:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2748:! LaTeX Error: Command \accperispomeni unavailable in encoding T1.
perfectionism-probe.log:2754:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2761:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2767:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2774:! LaTeX Error: Command \accdasia unavailable in encoding T1.
perfectionism-probe.log:2780:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2787:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:2793:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2800:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:2806:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2813:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2819:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2826:! LaTeX Error: Command \accpsili unavailable in encoding T1.
perfectionism-probe.log:2832:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2839:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2845:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2852:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:2858:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2865:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:2871:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2878:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2884:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2891:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:2897:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2904:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2910:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2917:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:2923:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2930:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:2936:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2943:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2949:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2956:! LaTeX Error: Command \accpsili unavailable in encoding T1.
perfectionism-probe.log:2962:l.186 ...�άνιος τέλειός ἐστιν.}}
perfectionism-probe.log:2968:! Undefined control sequence.
perfectionism-probe.log:2971:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:2980:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:2986:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:2993:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:2999:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3006:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:3012:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3019:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3025:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3032:! LaTeX Error: Command \accpsili unavailable in encoding T1.
perfectionism-probe.log:3038:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3045:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3051:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3058:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:3064:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3071:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:3077:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3084:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3090:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3097:! LaTeX Error: Command \accvaria unavailable in encoding T1.
perfectionism-probe.log:3103:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3110:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3116:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3123:! LaTeX Error: Command \accvaria unavailable in encoding T1.
perfectionism-probe.log:3129:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3136:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3142:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3149:! LaTeX Error: Command \accdasia unavailable in encoding T1.
perfectionism-probe.log:3155:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3162:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:3168:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3175:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3181:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3188:! LaTeX Error: Command \accvaria unavailable in encoding T1.
perfectionism-probe.log:3194:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3201:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3207:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3214:! LaTeX Error: Command \accdasia unavailable in encoding T1.
perfectionism-probe.log:3220:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3227:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3233:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3240:! LaTeX Error: Command \accperispomeni unavailable in encoding T1.
perfectionism-probe.log:3246:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3253:! LaTeX Error: Command \textomicron unavailable in encoding T1.
perfectionism-probe.log:3259:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3266:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3272:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3279:! LaTeX Error: Command \accpsili unavailable in encoding T1.
perfectionism-probe.log:3285:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3292:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3298:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3305:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:3311:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3318:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3324:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3331:! LaTeX Error: Command \accpsili unavailable in encoding T1.
perfectionism-probe.log:3337:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3344:! LaTeX Error: Command \ensuregreek unavailable in encoding T1.
perfectionism-probe.log:3350:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3357:! LaTeX Error: Command \acctonos unavailable in encoding T1.
perfectionism-probe.log:3363:l.207 ...�ῶν οἰκτίρμων ἐστίν.}}
perfectionism-probe.log:3381:LaTeX Warning: Label(s) may have changed. Rerun to get cross-references right.
papers/latex/perfectionism.log:970:Package everypage Warning: Functionality similar to this package has recently
papers/latex/perfectionism.log:976:Package everypage Warning: You appear to be running a version of LaTeX
papers/latex/perfectionism.log:1133:! LaTeX Error: Command \citation already defined.
papers/latex/perfectionism.log:1140:l.36 \newtheorem{citation}

exec
/usr/local/bin/zsh -lc "rg -n \"There were undefined references|Reference .* undefined|Label\\(s\\) may have changed|Rerun|Overfull|Underfull|everypage|hyperref\" perfectionism-probe.log papers/latex/perfectionism.log 2>/dev/null || true" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
papers/latex/perfectionism.log:966:(/usr/local/texlive/2026/texmf-dist/tex/latex/everypage/everypage.sty
papers/latex/perfectionism.log:967:Package: everypage 2020/10/17 R2.0b Hooks to run on every page
papers/latex/perfectionism.log:970:Package everypage Warning: Functionality similar to this package has recently
papers/latex/perfectionism.log:971:(everypage)                been implemented in LaTeX. This package is now in
papers/latex/perfectionism.log:972:(everypage)                legacy status.
papers/latex/perfectionism.log:973:(everypage)                Please, don't use it in new documents and packages.
papers/latex/perfectionism.log:976:Package everypage Warning: You appear to be running a version of LaTeX
papers/latex/perfectionism.log:977:(everypage)                providing the new functionality.
papers/latex/perfectionism.log:978:(everypage)                Doing the best to deliver the original `everypage`
papers/latex/perfectionism.log:979:(everypage)                interface on top of it. Strict equivalence is
papers/latex/perfectionism.log:980:(everypage)                not possible, breakage may occur.
papers/latex/perfectionism.log:981:(everypage)                If truly needed, Use `everypage-1x` to force the
papers/latex/perfectionism.log:982:(everypage)                loading of an older code base.
papers/latex/perfectionism.log:984:) (/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
papers/latex/perfectionism.log:985:Package: hyperref 2026-01-29 v7.01p Hypertext links for LaTeX
papers/latex/perfectionism.log:1011:Package: hycolor 2020-01-27 v1.10 Color options for hyperref/bookmark (HO)
papers/latex/perfectionism.log:1013:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/nameref.sty
papers/latex/perfectionism.log:1035:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/pd1enc.def
papers/latex/perfectionism.log:1045:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def
papers/latex/perfectionism.log:1062:Package hyperref Info: Hyper figures OFF on input line 4201.
papers/latex/perfectionism.log:1063:Package hyperref Info: Link nesting OFF on input line 4206.
papers/latex/perfectionism.log:1064:Package hyperref Info: Hyper index ON on input line 4209.
papers/latex/perfectionism.log:1065:Package hyperref Info: Plain pages OFF on input line 4216.
papers/latex/perfectionism.log:1066:Package hyperref Info: Backreferencing OFF on input line 4221.
papers/latex/perfectionism.log:1067:Package hyperref Info: Implicit mode ON; LaTeX internals redefined.
papers/latex/perfectionism.log:1068:Package hyperref Info: Bookmarks ON on input line 4468.
papers/latex/perfectionism.log:1087:Package hyperref Info: Hyper figures OFF on input line 6084.
papers/latex/perfectionism.log:1088:Package hyperref Info: Link nesting OFF on input line 6089.
papers/latex/perfectionism.log:1089:Package hyperref Info: Hyper index ON on input line 6092.
papers/latex/perfectionism.log:1090:Package hyperref Info: backreferencing OFF on input line 6099.
papers/latex/perfectionism.log:1091:Package hyperref Info: Link coloring OFF on input line 6104.
papers/latex/perfectionism.log:1092:Package hyperref Info: Link coloring with OCG OFF on input line 6109.
papers/latex/perfectionism.log:1093:Package hyperref Info: PDF/A mode OFF on input line 6114.
papers/latex/perfectionism.log:1098:Package hyperref Info: Driver (autodetected): hpdftex.
papers/latex/perfectionism.log:1100:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hpdftex.def
papers/latex/perfectionism.log:1106:Package: rerunfilecheck 2025-06-21 v1.11 Rerun checks for auxiliary files (HO)
papers/latex/perfectionism.log:1117:Package cleveref Info: `hyperref' support loaded on input line 2370.
perfectionism-probe.log:966:(/usr/local/texlive/2026/texmf-dist/tex/latex/everypage/everypage.sty
perfectionism-probe.log:967:Package: everypage 2020/10/17 R2.0b Hooks to run on every page
perfectionism-probe.log:970:Package everypage Warning: Functionality similar to this package has recently
perfectionism-probe.log:971:(everypage)                been implemented in LaTeX. This package is now in
perfectionism-probe.log:972:(everypage)                legacy status.
perfectionism-probe.log:973:(everypage)                Please, don't use it in new documents and packages.
perfectionism-probe.log:976:Package everypage Warning: You appear to be running a version of LaTeX
perfectionism-probe.log:977:(everypage)                providing the new functionality.
perfectionism-probe.log:978:(everypage)                Doing the best to deliver the original `everypage`
perfectionism-probe.log:979:(everypage)                interface on top of it. Strict equivalence is
perfectionism-probe.log:980:(everypage)                not possible, breakage may occur.
perfectionism-probe.log:981:(everypage)                If truly needed, Use `everypage-1x` to force the
perfectionism-probe.log:982:(everypage)                loading of an older code base.
perfectionism-probe.log:984:) (/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
perfectionism-probe.log:985:Package: hyperref 2026-01-29 v7.01p Hypertext links for LaTeX
perfectionism-probe.log:1011:Package: hycolor 2020-01-27 v1.10 Color options for hyperref/bookmark (HO)
perfectionism-probe.log:1013:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/nameref.sty
perfectionism-probe.log:1035:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/pd1enc.def
perfectionism-probe.log:1045:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def
perfectionism-probe.log:1062:Package hyperref Info: Hyper figures OFF on input line 4201.
perfectionism-probe.log:1063:Package hyperref Info: Link nesting OFF on input line 4206.
perfectionism-probe.log:1064:Package hyperref Info: Hyper index ON on input line 4209.
perfectionism-probe.log:1065:Package hyperref Info: Plain pages OFF on input line 4216.
perfectionism-probe.log:1066:Package hyperref Info: Backreferencing OFF on input line 4221.
perfectionism-probe.log:1067:Package hyperref Info: Implicit mode ON; LaTeX internals redefined.
perfectionism-probe.log:1068:Package hyperref Info: Bookmarks ON on input line 4468.
perfectionism-probe.log:1087:Package hyperref Info: Hyper figures OFF on input line 6084.
perfectionism-probe.log:1088:Package hyperref Info: Link nesting OFF on input line 6089.
perfectionism-probe.log:1089:Package hyperref Info: Hyper index ON on input line 6092.
perfectionism-probe.log:1090:Package hyperref Info: backreferencing OFF on input line 6099.
perfectionism-probe.log:1091:Package hyperref Info: Link coloring OFF on input line 6104.
perfectionism-probe.log:1092:Package hyperref Info: Link coloring with OCG OFF on input line 6109.
perfectionism-probe.log:1093:Package hyperref Info: PDF/A mode OFF on input line 6114.
perfectionism-probe.log:1098:Package hyperref Info: Driver (autodetected): hpdftex.
perfectionism-probe.log:1100:(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hpdftex.def
perfectionism-probe.log:1106:Package: rerunfilecheck 2025-06-21 v1.11 Rerun checks for auxiliary files (HO)
perfectionism-probe.log:1117:Package cleveref Info: `hyperref' support loaded on input line 2370.
perfectionism-probe.log:1250:Package hyperref Info: Link coloring OFF on input line 58.
perfectionism-probe.log:3381:LaTeX Warning: Label(s) may have changed. Rerun to get cross-references right.

codex
The fatal preamble issue masks a second class of errors: the document uses `\textgreek{...}` with raw Greek/Hebrew, but the current pdfLaTeX preamble does not define/support that usage. I’m doing one more sanitized probe to see whether, after those compile blockers, the remaining document has box/reference warnings.
exec
/usr/local/bin/zsh -lc "perl -0pe 's/\\\\newtheorem\\{citation\\}/\\\\newtheorem{theocitation}/g; s/\\\\begin\\{citation\\}/\\\\begin{theocitation}/g; s/\\\\end\\{citation\\}/\\\\end{theocitation}/g; s/\\\\usepackage\\[utf8\\]\\{inputenc\\}\\n\\\\usepackage\\[T1\\]\\{fontenc\\}\\n\\\\usepackage\\{lmodern\\}\\n/\\\\usepackage{fontspec}\\n\\\\setmainfont{Times New Roman}\\n/g; s/\\\\usepackage\\{textgreek\\}/\\\\usepackage{polyglossia}\\n\\\\setdefaultlanguage{english}\\n\\\\setotherlanguage{greek}\\n\\\\setotherlanguage{hebrew}\\n\\\\newcommand{\\\\textgreek}[1]{{\\\\greekfont #1}}/g' papers/latex/perfectionism.tex > /tmp/perfectionism-xe-probe.tex && xelatex -interaction=nonstopmode /tmp/perfectionism-xe-probe.tex >/tmp/perfectionism-xe-probe.stdout 2>&1; xelatex -interaction=nonstopmode /tmp/perfectionism-xe-probe.tex >/tmp/perfectionism-xe-probe.stdout 2>&1; rg -n \""'^(Overfull|Underfull|LaTeX Warning|Package .*Warning|! LaTeX Error|! Undefined control|Missing character|l'"\\.)|Reference .* undefined|Label\\(s\\) may have changed|Rerun\" perfectionism-xe-probe.log /tmp/perfectionism-xe-probe.stdout 2>/dev/null || true" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 4107ms:
/tmp/perfectionism-xe-probe.stdout:85:! LaTeX Error: Command \textgreek already defined.
/tmp/perfectionism-xe-probe.stdout:92:l.12 \newcommand{\textgreek}[1]{{\greekfont #1}}
/tmp/perfectionism-xe-probe.stdout:227:Package everypage Warning: Functionality similar to this package has recently
/tmp/perfectionism-xe-probe.stdout:233:Package everypage Warning: You appear to be running a version of LaTeX
/tmp/perfectionism-xe-probe.stdout:273:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/perfectionism-xe-probe.stdout:278:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/perfectionism-xe-probe.stdout:282:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/perfectionism-xe-probe.stdout:286:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/perfectionism-xe-probe.stdout:290:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/perfectionism-xe-probe.stdout:294:Overfull \hbox (14.63306pt too wide) in paragraph at lines 180--181
/tmp/perfectionism-xe-probe.stdout:299:Overfull \hbox (24.63649pt too wide) in paragraph at lines 248--249
/tmp/perfectionism-xe-probe.stdout:303:Overfull \hbox (0.59946pt too wide) in paragraph at lines 416--417
/tmp/perfectionism-xe-probe.stdout:307:Overfull \hbox (15.3534pt too wide) in paragraph at lines 506--507
/tmp/perfectionism-xe-probe.stdout:312:Overfull \hbox (8.91077pt too wide) in paragraph at lines 577--578
/tmp/perfectionism-xe-probe.stdout:318:LaTeX Warning: Label(s) may have changed. Rerun to get cross-references right.
perfectionism-xe-probe.log:377:! LaTeX Error: Command \textgreek already defined.
perfectionism-xe-probe.log:384:l.12 \newcommand{\textgreek}[1]{{\greekfont #1}}
perfectionism-xe-probe.log:817:Package everypage Warning: Functionality similar to this package has recently
perfectionism-xe-probe.log:823:Package everypage Warning: You appear to be running a version of LaTeX
perfectionism-xe-probe.log:921:Package: rerunfilecheck 2025-06-21 v1.11 Rerun checks for auxiliary files (HO)
perfectionism-xe-probe.log:1155:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
perfectionism-xe-probe.log:1160:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
perfectionism-xe-probe.log:1164:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
perfectionism-xe-probe.log:1168:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
perfectionism-xe-probe.log:1172:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
perfectionism-xe-probe.log:1176:Overfull \hbox (14.63306pt too wide) in paragraph at lines 180--181
perfectionism-xe-probe.log:1187:Overfull \hbox (24.63649pt too wide) in paragraph at lines 248--249
perfectionism-xe-probe.log:1193:Overfull \hbox (0.59946pt too wide) in paragraph at lines 416--417
perfectionism-xe-probe.log:1199:Overfull \hbox (15.3534pt too wide) in paragraph at lines 506--507
perfectionism-xe-probe.log:1206:Overfull \hbox (8.91077pt too wide) in paragraph at lines 577--578
perfectionism-xe-probe.log:1219:LaTeX Warning: Label(s) may have changed. Rerun to get cross-references right.

exec
/usr/local/bin/zsh -lc "sed -n '1148,1212p' perfectionism-xe-probe.log" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:

] [2])
\tf@toc=\write5
\openout5 = `perfectionism-xe-probe.toc'.

 [3]

Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                removing `\textgreek' on input line 115.

[4]

Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                removing `\textgreek' on input line 145.


Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                removing `\textgreek' on input line 160.


Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                removing `\textgreek' on input line 160.


Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                removing `\textgreek' on input line 164.

[5]
Overfull \hbox (14.63306pt too wide) in paragraph at lines 180--181
[][]\TU/TimesNewRoman(0)/b/n/10.95 Proposition 2.3 (The Hebrew/Greek convergenc
e). []\TU/TimesNewRoman(0)/m/it/10.95 Tāmîm and teleios converge on \TU/TimesNe
wRoman(0)/m/n/10.95 wholehearted maturity-[]
 []

LaTeX Font Info:    Font shape `TU/lmss/m/it' in size <10.95> not available
(Font)              Font shape `TU/lmss/m/sl' tried instead on input line 222.
LaTeX Font Info:    Font shape `TU/lmss/m/it' in size <8> not available
(Font)              Font shape `TU/lmss/m/sl' tried instead on input line 222.
[6]
Overfull \hbox (24.63649pt too wide) in paragraph at lines 248--249
[]\TU/TimesNewRoman(0)/m/n/10.95 providence, it is precisely the warning the pe
rfectionist needs: there is a kind of overreaching in righteousness—[]
 []

[7] [8] [9] [10] [11]
Overfull \hbox (0.59946pt too wide) in paragraph at lines 416--417
[]\TU/TimesNewRoman(0)/m/n/10.95 Brennan Manning (1934–2013), an Irish-American
 Franciscan turned writer, recovered for late-twentieth-[]
 []

[12] [13] [14]
Overfull \hbox (15.3534pt too wide) in paragraph at lines 506--507
[][]\TU/TimesNewRoman(0)/m/n/10.95 It collapses justification into sanctificati
on. \TU/TimesNewRoman(0)/m/it/10.95 Present imperfection is read as evidence of
 un-justification. []
 []

[15] [16]
Overfull \hbox (8.91077pt too wide) in paragraph at lines 577--578
[]\TU/TimesNewRoman(0)/m/n/10.95 Kristin Neff’s research program on \TU/TimesNe
wRoman(0)/m/it/10.95 self-compassion\TU/TimesNewRoman(0)/m/n/10.95 —common huma
nity, mindfulness, and self-kindness—[]
 []

[17] [18] [19] [20] (./perfectionism-xe-probe.aux)

exec
/usr/local/bin/zsh -lc "rg -n 't\\\\=am\\\\\\"'^im|g'"\\\\v\\{e\\}m\\\\\\"'^ir|shel'"\\\\\\"'^im|epekt|katartiz'"\\\\=o|teleiot\\\\=es|teleio\\\\=o|tetelei\\\\=oken|agap\\\\=e|iath\\\\=ete' papers/latex/perfectionism.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
63:This paper argues that perfectionism, in its clinically-recognized and religiously-disguised forms, is not the demanding edge of Christian holiness but its near opposite: a structural refusal to be saved by grace. We work outward from a careful word study of the New Testament's vocabulary for ``perfection''---\textgreek{τέλειος} (\textit{teleios}), \textgreek{καταρτίζω} (\textit{katartiz\=o}), \textgreek{τελειότης} (\textit{teleiot\=es})---and the Hebrew \textit{t\=am\^im}, showing that the lexical material almost never names flawlessness. The pivotal misreading of Matthew~5:48 as a demand for moral flawlessness is corrected by attention to the immediate context (love of enemies) and the Lucan parallel (Luke~6:36, ``be merciful''). We then trace the Reformation rediscovery---Luther's \textit{anfechtung}, \textit{simul iustus et peccator}, and the \textit{theologia crucis}; Calvin's careful distinction between the once-for-all forensic act of justification and the progressive work of sanctification---arguing that the perfectionist anxiety which haunts contemporary believers is, formally, a collapse of justification into sanctification. We engage Wesley's doctrine of Christian perfection on its own terms, distinguishing it from holiness-movement caricatures, before turning to modern grace voices from Richard Sibbes and Jonathan Edwards through Brennan Manning, Henri Nouwen, Timothy Keller, and Edward Welch. The clinical literature on perfectionism (Hewitt \& Flett, Frost, Shafran, Curran \& Hill) is summarized and brought into dialogue with the theological account; we argue against the \emph{adaptive perfectionism} thesis on both empirical and theological grounds. The paper concludes by arguing that rest---sabbath, confession, lament, friendship, and the means of grace---is, for the perfectionist, a form of repentance: the slow learning to receive a love one cannot earn.
142:\subsection{\textgreek{καταρτίζω} (\textit{katartiz\=o})}
154:The grammatical subject of \textit{katartiz\=o} is, characteristically, God or the Spirit; the believer is the \emph{object}. Perfection is something \emph{done to} us, not something we wring out of ourselves. The verb's mendings-and-mendings rhythm is the precise opposite of the perfectionist demand for the unbroken.
157:\subsection{\textgreek{τελειότης} (\textit{teleiot\=es}) and \textgreek{τελειόω} (\textit{teleio\=o})}
159:The noun \textit{teleiot\=es} (Col 3:14: ``love, which is the bond of \textit{perfectness}''; Heb 6:1) names the state of having reached the goal. The verb \textit{teleio\=o} (``to bring to completion'') is used both of Christ's atoning work---``it is finished'' (\textgreek{τετέλεσται}, John 19:30)---and of the believer's progressive completion. Hebrews 10:14 is decisive: ``By one offering he hath \textit{perfected} (\textit{tetelei\=oken}) for ever them that are sanctified.'' The believer is, by Christ's offering, already perfected \emph{forensically}, while still being sanctified \emph{progressively}. The two clauses live in the same sentence.
161:\subsection{Hebrew \textit{t\=am\^im} (\textgreek{תָּמִים})}
163:The Hebrew adjective \textit{t\=am\^im} (root \textgreek{תמם}, ``to be complete, whole'') is the Old Testament backdrop. It is used of sacrificial animals (``without blemish,'' Lev 22:21) but also and far more often of persons:
166:  \item Genesis 6:9---``Noah was a just man and perfect (\textit{t\=am\^im}) in his generations.''
167:  \item Genesis 17:1---``walk before me, and be thou perfect (\textit{t\=am\^im}).''
168:  \item Job 1:1, 1:8, 2:3---Job is described as \textit{t\=am\^im} (``perfect and upright'') by Yahweh himself, in a book whose entire premise is that \textit{t\=am\^im} does \emph{not} mean flawless.
169:  \item Psalm 18:23---``I was also upright (\textit{t\=am\^im}) before him.''
170:  \item Deuteronomy 18:13---``Thou shalt be perfect (\textit{t\=am\^im}) with the LORD thy God.''
173:The semantic core is \emph{wholehearted}, \emph{undivided}, \emph{single-eyed toward God}. Job is \textit{t\=am\^im} while sitting in ashes. David is \textit{t\=am\^im} after Bathsheba, in the sense that his repentance is whole. The Septuagint regularly translates \textit{t\=am\^im} as \textit{teleios} or \textit{am\=omos} (``unblemished''), so the Hebrew gives us the right idiomatic background for the Greek.
210:Where Matthew has \textit{teleioi}, Luke has \textit{oiktirmones} (``merciful, compassionate''). The two evangelists are reporting the same dominical tradition; they understood \textit{teleios} as predicated of mercy. Matthew's audience, more immersed in Jewish wisdom traditions, hears \textit{t\=am\^im}-language; Luke's audience, more Gentile, hears compassion-language. Both translate the same Aramaic original (most plausibly some form of \textit{g\v{e}m\^ir} or \textit{shel\^im}, ``complete'') by the term most accessible to their hearers.
225:The patristic consensus, where it can be located, treats Matthew 5:48 \emph{proleptically}: the command names an eschatological promise inaugurated now through participation in Christ and consummated only in the resurrection (cf.\ Gregory of Nyssa, \textit{De vita Moysis}, on the soul's \textit{epektasis}---from \textit{epekteinomai}, ``to stretch forward''---the endless and joyful reaching of the redeemed soul deeper into the inexhaustible God). On this reading the \textit{teleios} of v.~48 is at once present (in seed, by union with Christ) and future (in flower, in glory). The perfectionist's mistake is to require, in the seed, what is promised only to the flower.
231:\subsection{The wholehearted as \textit{t\=am\^im}}
233:The Old Testament's vocabulary of integrity is striking for its absence of perfectionism. The patriarchs are called \textit{t\=am\^im} in narratives that include their failures: Noah's drunkenness (Gen 9), Abraham's deceptions (Gen 12; 20), Jacob's manipulations (Gen 27, 30). The wholeheartedness in view is not moral flawlessness but undivided allegiance---the same orientation we name with the New Testament's \textit{akeraios} (Phil 2:15, ``unmixed, sincere'') or \textit{haplous} (Matt 6:22, ``single, simple-eyed'').
235:\subsection{Job: the \textit{t\=am\^im} man on the ash-heap}
237:The book of Job is perhaps the Old Testament's deepest critique of perfectionism, precisely because Job is named \textit{t\=am\^im} by Yahweh in the prologue (1:8) and yet undergoes the cycle of accusation, self-defense, and finally self-relinquishment that the perfectionist most fears. Job's friends are perfectionists in the structural sense: they read suffering as evidence of moral failure and demand from Job a self-audit he cannot deliver. Job's eventual repentance (42:6, ``I abhor myself, and repent in dust and ashes'') is repentance not for moral flaws but for the demand that he be able to comprehend God's economy. The \textit{t\=am\^im} man's growth into greater \textit{t\=am\^im}-ness occurs through his loss of the demand to be vindicated---a thoroughly anti-perfectionist trajectory.
282:\textit{Tetelei\=omai} is the perfect tense of \textit{teleio\=o}: ``I have not been completed.'' The apostle, in a spiritual maturity unmatched in church history, here disavows present completion. The perfectionist demands what Paul refuses to claim. The disavowal is itself a model: spiritual maturity \emph{includes} the confession of incompleteness.
378:The Orthodox tradition is therefore strikingly congenial to the present argument. \textit{Theosis} treats the Christian life as growth into a goal that is both gift (the divine energies are uncreated, unmerited, given) and path (the believer cooperates, in the Spirit, over time). It rules out perfectionism in the same gesture by which it rules out indolence: the goal is real and the goal is gift. Gregory of Nyssa's \textit{epektasis} (the soul's endless reaching into the inexhaustible God) is the Orthodox antidote to a flat ``have I arrived?'' question; the answer is always ``you are arriving, and you will go on arriving forever.''
521:1 John 4:18 is the locus: ``perfect love (\textit{teleia agap\=e}) casteth out fear.'' The fear in question is not the filial fear that is the beginning of wisdom (Prov 9:10) but the slavish fear of punishment. The perfectionist's God is the God of the audit, not the God of the welcome.
554:Confession is the perfectionist's medicine because it requires the very self-disclosure perfectionism is designed to prevent. To confess is to bring the actual self---the one who has sinned, who is sinning, who will sin again---into the light, on the explicit assumption that the light will not destroy. James 5:16 (``confess your faults one to another, and pray one for another, that ye may be healed'') prescribes mutual confession in a context that includes psychosomatic effect (\textit{iath\=ete}, ``that ye may be healed''). The empirical literature on confession in psychotherapy (Pennebaker's writing studies) corroborates the Jacobean prescription: speaking the truth in safe company predicts measurable physical and psychological health.

exec
/usr/local/bin/zsh -lc "rg -n '\\\\usepackage\\{tcolorbox\\}|\\\\usepackage\\{graphicx\\}|\\\\usepackage\\{csquotes\\}|\\\\usepackage\\{cleveref\\}|\\\\cref|\\\\Cref|\\\\enquote|tcolorbox|includegraphics|\\\\begin\\{figure\\}' papers/latex/perfectionism.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
10:\usepackage{csquotes}
12:\usepackage{graphicx}
15:\usepackage{tcolorbox}
19:\usepackage{cleveref}

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/perfectionism.tex | sed -n '108,166p'; nl -ba papers/latex/perfectionism.tex | sed -n '172,190p'; nl -ba papers/latex/perfectionism.tex | sed -n '240,252p'; nl -ba papers/latex/perfectionism.tex | sed -n '410,418p'; nl -ba papers/latex/perfectionism.tex | sed -n '498,508p'; nl -ba papers/latex/perfectionism.tex | sed -n '570,578p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   108	% =====================================================================
   109	\section{Word Study: \textit{Teleios}, \textit{Katartiz\=o}, \textit{Teleiot\=es}, and \textit{T\=am\^im}}
   110	% =====================================================================
   111	
   112	\subsection{\textgreek{τέλειος} (\textit{teleios})}
   113	
   114	The adjective \textgreek{τέλειος} occurs nineteen times in the New Testament. It derives from \textgreek{τέλος} (\textit{telos})---``end, goal, completion, purpose''---and means \emph{having reached its telos}. It is the word one would use of a fruit that has ripened, an animal that has reached maturity, a person who has come of age, an instrument that is fit for its purpose. In classical Greek philosophical usage, including Aristotle's \textit{Nicomachean Ethics}, \textit{teleios} is the technical term for that which has attained the end appropriate to its nature.
   115	
   116	Crucially, \textit{teleios} does \emph{not} primarily mean ``without flaw,'' although in some contexts (especially the Septuagint's \textgreek{ἄμωμος} territory) the senses overlap. The English word \emph{perfect}---through the Latin \textit{perfectus}, ``thoroughly made''---once carried this telic sense; modern English has narrowed it to flawlessness. The narrowing is itself part of the pastoral catastrophe.
   117	
   118	Consider the New Testament occurrences:
   119	
   120	\begin{itemize}[leftmargin=2em]
   121	  \item Matthew 5:48 (\textit{teleioi}, plural)---``Be ye therefore perfect.'' We will return to this verse at length.
   122	  \item Matthew 19:21---``If thou wilt be \textit{perfect} (\textit{teleios}), go and sell that thou hast.'' The young ruler's discipleship is incomplete, not flawed.
   123	  \item 1 Corinthians 2:6---``We speak wisdom among them that are \textit{perfect} (\textit{teleioi}).'' Paul means \emph{the mature}, in contrast to the carnal Corinthians of 3:1.
   124	  \item 1 Corinthians 13:10---``When that which is \textit{perfect} (\textit{to teleion}) is come, then that which is in part shall be done away.'' \emph{Wholeness} versus partiality, not flawlessness versus flaw.
   125	  \item 1 Corinthians 14:20---``Be not children in understanding\dots in understanding be men (\textit{teleioi}).''
   126	  \item Ephesians 4:13---``Till we all come \dots unto a perfect (\textit{teleion}) man, unto the measure of the stature of the fulness of Christ.'' The corporate body's \emph{maturity}.
   127	  \item Philippians 3:15---``Let us therefore, as many as be \textit{perfect} (\textit{teleioi}), be thus minded''---in a paragraph that began (3:12) ``not as though I had already attained, either were already \textit{perfect} (\textit{tetelei\=omai}).'' Paul calls himself and his hearers \textit{teleioi} (mature) precisely because they know they are not yet \textit{tetelei\=omai} (finished). The maturity is the not-yet-finishedness.
   128	  \item Colossians 1:28; 4:12---to ``present every man perfect''; ``stand perfect.''
   129	  \item Hebrews 5:14---``Strong meat belongeth to them that are of full age (\textit{telei\=on}).''
   130	  \item James 1:4---``Let patience have her \textit{perfect} (\textit{teleion}) work, that ye may be \textit{perfect} (\textit{teleioi}) and entire (\textit{holokl\=eroi}), wanting nothing.'' The pairing with \textit{holokl\=eros} (whole-in-every-part) is decisive: \textit{teleios} here is whole, not flawless.
   131	  \item James 1:17---``Every \textit{perfect} (\textit{teleion}) gift is from above.''
   132	  \item James 1:25---``the \textit{perfect} (\textit{teleion}) law of liberty.''
   133	  \item James 3:2---``If any man offend not in word, the same is a \textit{perfect} (\textit{teleios}) man.''
   134	  \item 1 John 4:18---``\textit{Perfect} (\textit{teleia}) love casteth out fear.'' The adjective qualifies \emph{love}.
   135	\end{itemize}
   136	
   137	\begin{proposition}[The semantic field of \textit{teleios}]
   138	\label{prop:teleios}
   139	The dominant New Testament sense of \textit{teleios} is \emph{mature, complete, whole, having reached the goal for which the thing was made}. The sense \emph{morally without flaw} is at most secondary and occurs nowhere unambiguously of human beings in the present life.
   140	\end{proposition}
   141	
   142	\subsection{\textgreek{καταρτίζω} (\textit{katartiz\=o})}
   143	
   144	The verb \textgreek{καταρτίζω} is the cognate process. In secular Greek it means to mend a net (Mark 1:19, of the disciples mending nets), to set a bone, to put an instrument in tune, to equip an army. In Pauline usage it is the verb of grace's restorative action upon brokenness:
   145	
   146	\begin{itemize}[leftmargin=2em]
   147	  \item Galatians 6:1---``restore (\textit{katartizete}) such an one in the spirit of meekness.''
   148	  \item 1 Thessalonians 3:10---``perfect (\textit{katartisai}) that which is lacking in your faith.''
   149	  \item Hebrews 13:21---``Make you perfect (\textit{katartisai}) in every good work.''
   150	  \item 1 Peter 5:10---``the God of all grace \dots make you perfect (\textit{katartisei}), stablish, strengthen, settle you.''
   151	\end{itemize}
   152	
   153	\begin{remark}
   154	The grammatical subject of \textit{katartiz\=o} is, characteristically, God or the Spirit; the believer is the \emph{object}. Perfection is something \emph{done to} us, not something we wring out of ourselves. The verb's mendings-and-mendings rhythm is the precise opposite of the perfectionist demand for the unbroken.
   155	\end{remark}
   156	
   157	\subsection{\textgreek{τελειότης} (\textit{teleiot\=es}) and \textgreek{τελειόω} (\textit{teleio\=o})}
   158	
   159	The noun \textit{teleiot\=es} (Col 3:14: ``love, which is the bond of \textit{perfectness}''; Heb 6:1) names the state of having reached the goal. The verb \textit{teleio\=o} (``to bring to completion'') is used both of Christ's atoning work---``it is finished'' (\textgreek{τετέλεσται}, John 19:30)---and of the believer's progressive completion. Hebrews 10:14 is decisive: ``By one offering he hath \textit{perfected} (\textit{tetelei\=oken}) for ever them that are sanctified.'' The believer is, by Christ's offering, already perfected \emph{forensically}, while still being sanctified \emph{progressively}. The two clauses live in the same sentence.
   160	
   161	\subsection{Hebrew \textit{t\=am\^im} (\textgreek{תָּמִים})}
   162	
   163	The Hebrew adjective \textit{t\=am\^im} (root \textgreek{תמם}, ``to be complete, whole'') is the Old Testament backdrop. It is used of sacrificial animals (``without blemish,'' Lev 22:21) but also and far more often of persons:
   164	
   165	\begin{itemize}[leftmargin=2em]
   166	  \item Genesis 6:9---``Noah was a just man and perfect (\textit{t\=am\^im}) in his generations.''
   172	
   173	The semantic core is \emph{wholehearted}, \emph{undivided}, \emph{single-eyed toward God}. Job is \textit{t\=am\^im} while sitting in ashes. David is \textit{t\=am\^im} after Bathsheba, in the sense that his repentance is whole. The Septuagint regularly translates \textit{t\=am\^im} as \textit{teleios} or \textit{am\=omos} (``unblemished''), so the Hebrew gives us the right idiomatic background for the Greek.
   174	
   175	\begin{proposition}[The Hebrew/Greek convergence]
   176	\label{prop:tamim}
   177	\textit{T\=am\^im} and \textit{teleios} converge on \emph{wholehearted maturity-toward-God}, not on flawless performance. The translation traditions which read either word as moral flawlessness import a meaning the source languages do not bear.
   178	\end{proposition}
   179	
   180	% =====================================================================
   181	\section{Reading Matthew 5:48: The \textit{Teleios} of Love}
   182	% =====================================================================
   183	
   184	\subsection{The text and its context}
   185	
   186	\textit{\textgreek{Ἔσεσθε οὖν ὑμεῖς τέλειοι ὡς ὁ πατὴρ ὑμῶν ὁ οὐράνιος τέλειός ἐστιν.}}
   187	
   188	\begin{quote}
   189	``Be ye therefore perfect, even as your Father which is in heaven is perfect.'' (Matt 5:48, KJV)
   190	\end{quote}
   240	
   241	\begin{quote}
   242	``Be not righteous over much; neither make thyself over wise: why shouldest thou destroy thyself?'' (Eccl 7:16, KJV)
   243	\end{quote}
   244	
   245	This verse has scandalized commentators since at least Augustine. Read in its Qoheleth-context, where the whole book is a sustained meditation on the limits of wisdom and the inscrutability of God's providence, it is precisely the warning the perfectionist needs: there is a kind of overreaching in righteousness---an attempt to be more righteous than the human creature was made to be---which destroys.
   246	
   247	The Hebrew is \textit{al-tihye tsaddiq harbeh}, ``do not become exceedingly righteous.'' The verb is reflexive: do not \emph{make yourself} excessively righteous. Qoheleth is not commending vice; he is warning against a particular self-defeating piety, the piety that supposes one can outrun one's creaturehood by sufficient ardour.
   248	
   249	Bonhoeffer's twentieth-century critique of the ``visionary ideal'' is the direct heir of Qoheleth's warning: in both, the danger is not the love of the good but the imposition of an idealized version of the good upon a creaturely reality that cannot bear it.
   250	
   251	\begin{citation}[Bonhoeffer on the will to be good]
   252	``God hates visionary dreaming; it makes the dreamer proud and pretentious. The man who fashions a visionary ideal of community demands that it be realized by God, by others, and by himself.'' (\textit{Life Together}, ch.~1)
   410	
   411	\subsection{Brennan Manning: the ragamuffin gospel}
   412	
   413	Brennan Manning (1934--2013), an Irish-American Franciscan turned writer, recovered for late-twentieth-century evangelicalism the language of grace addressed precisely to the unsuccessful Christian. His central category is \emph{the imposter}: the false self constructed to be lovable, the self who performs because it does not believe in being loved-as-it-is.
   414	
   415	\begin{citation}[Manning]
   416	``My deepest awareness of myself is that I am deeply loved by Jesus Christ and I have done nothing to earn it or deserve it.'' (\textit{Abba's Child})
   417	\end{citation}
   418	
   498	
   499	\begin{proposition}[Six pathologies of perfectionism]
   500	\label{prop:pathology}
   501	Perfectionism distorts the believer's relationship with God in at least six structural ways:
   502	\begin{enumerate}[label=(\roman*)]
   503	  \item \emph{It collapses justification into sanctification.} Present imperfection is read as evidence of un-justification.
   504	  \item \emph{It refuses dependence.} It is the structural refusal to need a Saviour at this level of the self.
   505	  \item \emph{It fears wrongly.} Filial reverence (\emph{fear of the LORD}) is replaced by slavish dread (\emph{fear of disapproval}).
   506	  \item \emph{It cannot receive a gift.} Grace, by definition unmerited, becomes phenomenologically unrecognizable.
   507	  \item \emph{It disfigures the imago.} The self made for love is reduced to a productivity engine.
   508	  \item \emph{It makes Christianity unattractive.} ``By this shall all men know'': perfectionists are visibly anxious, harshly critical, joyless---the antithesis of the witness of love (John 13:35).
   570	The early monastics knew, and Bonhoeffer rediscovered, that the soul cannot heal itself in isolation. \textit{Life Together} insists that the Christian needs other Christians ``because of Jesus Christ.'' The perfectionist's healing happens in the company of friends to whom he has been honest, who continue to receive him, and whose continued reception images the Father's.
   571	
   572	\subsection{Self-compassion}
   573	
   574	Kristin Neff's research program on \emph{self-compassion}---common humanity, mindfulness, and self-kindness---has produced a substantial empirical literature showing that self-compassion (not harsh self-criticism) predicts higher motivation, better performance, and lower rates of anxiety and depression. The Christian theological resonance is striking: Neff's three components map onto orthodox doctrines of (i) the universality of human creatureliness and fall, (ii) the truthfulness about oneself that is the condition of repentance, and (iii) the kindness with which God treats his children (Ps 103:13--14).
   575	
   576	\begin{proposition}[The pastoral architecture]
   577	\label{prop:remedies}
   578	The remedy for perfectionism is not increased moral effort but the slow construction of a life held by means it does not control: confession (truth-telling in safe company), lament (the permission to grieve), sacrament (received gift), sabbath (received rest), friendship (received love), and self-compassion (the truth-telling extended to oneself). All six are forms of dependence; all six are practices the perfectionist must learn precisely because they are practices of \emph{being given to}.

codex
Reviewed read-only. Current `pdflatex` fails.

**Issues**

- [perfectionism.tex:36](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:36) `\newtheorem{citation}` conflicts with LaTeX’s built-in `\citation`.
  Fix: rename env, e.g. `\newtheorem{theocitation}[proposition]{Citation}` and update `\begin/end{citation}` at lines 251, 312, 393, 415, 589.

- [perfectionism.tex:9](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:9), [63](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:63), [83](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:83), [112](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:112), [114](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:114), [116](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:116), [142](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:142), [144](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:144), [157](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:157), [159](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:159), [186](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:186), [207](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:207): `\textgreek{...}` is not provided by `textgreek` as used here; raw Greek causes undefined-control/encoding errors under pdfLaTeX.
  Fix: switch to XeLaTeX/LuaLaTeX with `fontspec` + `polyglossia`, or replace with supported `babel`/Greek commands.

- [perfectionism.tex:161](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:161), [163](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:163): Hebrew is wrapped in `\textgreek`; pdfLaTeX cannot handle the Hebrew Unicode.
  Fix: use XeLaTeX/LuaLaTeX and `\texthebrew{...}` with a Hebrew font.

- [perfectionism.tex:112](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:112), [142](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:142), [157](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:157), [161](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:161): Greek/Hebrew commands in subsection titles trigger `hyperref` PDF-string warnings after compile blockers are patched.
  Fix: wrap titles with `\texorpdfstring{...}{plain transliteration}`.

- [perfectionism.tex:16](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:16), [41](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:41): `everypage` is legacy and warns on current LaTeX.
  Fix: remove `everypage`; use LaTeX hooks, e.g. `\AddToHook{shipout/background}{...}`.

- [perfectionism.tex:534](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:534): hard-coded `Section~9`; brittle reference style.
  Fix: add `\label{sec:clinical}` to the Clinical Perfectionism section and use `Section~\ref{sec:clinical}` or `\cref{sec:clinical}`.

- [perfectionism.tex:177](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:177), [245](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:245), [413](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:413), [503](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:503), [574](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:574): overfull `\hbox` warnings in a sanitized compile probe.
  Fix: rephrase/break long compounds, add discretionary hyphens, or loosen paragraphs locally with `\sloppy`/`\emergencystretch`.

- Lines with `t\=am\^im`: 63, 109, 161, 163, 166-170, 173, 177, 210, 231, 233, 235, 237. Accent over `i` should use dotless i.
  Fix: use `t\=am\^\i m`.

No missing braces found. No undefined `\ref` targets found. No underfull boxes found in the sanitized probe.
2026-05-04T03:47:01.184810Z ERROR codex_core::session: failed to record rollout items: thread 019df116-23f6-79a2-87e8-8d8d2b9b2bf0 not found
tokens used
115,177
Reviewed read-only. Current `pdflatex` fails.

**Issues**

- [perfectionism.tex:36](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:36) `\newtheorem{citation}` conflicts with LaTeX’s built-in `\citation`.
  Fix: rename env, e.g. `\newtheorem{theocitation}[proposition]{Citation}` and update `\begin/end{citation}` at lines 251, 312, 393, 415, 589.

- [perfectionism.tex:9](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:9), [63](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:63), [83](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:83), [112](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:112), [114](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:114), [116](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:116), [142](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:142), [144](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:144), [157](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:157), [159](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:159), [186](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:186), [207](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:207): `\textgreek{...}` is not provided by `textgreek` as used here; raw Greek causes undefined-control/encoding errors under pdfLaTeX.
  Fix: switch to XeLaTeX/LuaLaTeX with `fontspec` + `polyglossia`, or replace with supported `babel`/Greek commands.

- [perfectionism.tex:161](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:161), [163](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:163): Hebrew is wrapped in `\textgreek`; pdfLaTeX cannot handle the Hebrew Unicode.
  Fix: use XeLaTeX/LuaLaTeX and `\texthebrew{...}` with a Hebrew font.

- [perfectionism.tex:112](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:112), [142](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:142), [157](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:157), [161](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:161): Greek/Hebrew commands in subsection titles trigger `hyperref` PDF-string warnings after compile blockers are patched.
  Fix: wrap titles with `\texorpdfstring{...}{plain transliteration}`.

- [perfectionism.tex:16](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:16), [41](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:41): `everypage` is legacy and warns on current LaTeX.
  Fix: remove `everypage`; use LaTeX hooks, e.g. `\AddToHook{shipout/background}{...}`.

- [perfectionism.tex:534](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:534): hard-coded `Section~9`; brittle reference style.
  Fix: add `\label{sec:clinical}` to the Clinical Perfectionism section and use `Section~\ref{sec:clinical}` or `\cref{sec:clinical}`.

- [perfectionism.tex:177](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:177), [245](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:245), [413](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:413), [503](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:503), [574](/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism/papers/latex/perfectionism.tex:574): overfull `\hbox` warnings in a sanitized compile probe.
  Fix: rephrase/break long compounds, add discretionary hyphens, or loosen paragraphs locally with `\sloppy`/`\emergencystretch`.

- Lines with `t\=am\^im`: 63, 109, 161, 163, 166-170, 173, 177, 210, 231, 233, 235, 237. Accent over `i` should use dotless i.
  Fix: use `t\=am\^\i m`.

No missing braces found. No undefined `\ref` targets found. No underfull boxes found in the sanitized probe.
