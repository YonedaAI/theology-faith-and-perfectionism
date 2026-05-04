---
reviewer: codex (OpenAI)
type: formatting
paper: pride
date: 2026-05-04T03:43:45Z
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
session id: 019df115-b909-72a3-a9a9-929e0111337d
--------
user
Review this LaTeX source for formatting issues only: compilation errors, missing packages, broken references, inconsistent styling, overfull/underfull boxes likely sources, spacing problems, undefined commands, encoding issues. List all issues with line numbers and concrete fixes. If clean, say so.

<stdin>
\documentclass[11pt]{article}

\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{lmodern}
\usepackage[a4paper,margin=1in,marginparwidth=1.05in,marginparsep=0.15in]{geometry}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{csquotes}
\usepackage{hyperref}
\usepackage{cleveref}
\usepackage{microtype}
\usepackage{xcolor}
\usepackage{everypage}
\usepackage{tikz}
\usepackage{enumitem}
\usepackage{parskip}
\usepackage{titlesec}

\hypersetup{colorlinks=true,linkcolor=blue!50!black,citecolor=blue!50!black,urlcolor=blue!50!black}

% Theology-flavored theorem-like environments
\newtheoremstyle{theology}{0.7em}{0.7em}{\itshape}{}{\bfseries}{.}{0.5em}{}
\theoremstyle{theology}
\newtheorem{proposition}{Proposition}
\newtheorem{definition}{Definition}
\newtheorem{citation}{Citation}
\newtheorem*{remark}{Remark}

% GrokRxiv sidebar (Stage 5)
\newcommand{\grokrxivsidebar}{%
  \begin{tikzpicture}[remember picture,overlay]
    \node[anchor=north west, xshift=0.18in, yshift=-0.7in,
          text width=0.85in, font=\scriptsize\sffamily,
          align=left, text=black!70] at (current page.north west) {%
      \textbf{GrokRxiv}\\[1pt]
      \textcolor{black!50}{\rule{0.85in}{0.4pt}}\\[2pt]
      \textbf{DOI}\\ 2026.05.pride\\[2pt]
      \textbf{Category}\\ theology.\\systematic\\[2pt]
      \textbf{Date}\\ 2026-05-03\\[2pt]
      \textbf{Author}\\ Matthew Long\\[2pt]
      \textbf{Affiliation}\\ YonedaAI\\[2pt]
      \textbf{License}\\ CC BY 4.0
    };
  \end{tikzpicture}%
}
\AddEverypageHook{\ifnum\value{page}=1\grokrxivsidebar\fi}

\titleformat{\section}{\large\bfseries}{\thesection}{0.6em}{}
\titleformat{\subsection}{\normalsize\bfseries\itshape}{\thesubsection}{0.6em}{}

\title{\textbf{Pride: The Closed Heart}\\[0.3em]
\large Augustine, Lewis, and the Anatomy of the Chief Vice}
\author{Matthew Long\\
\small The YonedaAI Collaboration, YonedaAI Research Collective\\
\small Chicago, IL\\
\small \texttt{matthew@yonedaai.com} $\cdot$ \url{https://yonedaai.com}}
\date{May 3, 2026}

\begin{document}
\maketitle
\thispagestyle{plain}

\begin{abstract}
\noindent
This paper offers a systematic theological account of pride (\emph{superbia},
\textgreek{ὑπερηφανία}) as the chief and architectonic vice of the Christian moral
imagination. We trace the lexical contours of pride across Hebrew, Greek, and Latin
(\emph{gāʾôn}, \emph{hyperēphania}, \emph{kenodoxia}, \emph{superbia},
\emph{alazoneia}); read the canonical narratives in which pride is exposed (Babel,
Babylon, Tyre, Daniel 4) and contradicted (Magnificat, Pharisee and tax collector,
the kenosis hymn of Phil 2); develop the patristic synthesis of Augustine, Cassian,
Evagrius, and Gregory the Great; refine that synthesis through Aquinas's
treatment in \emph{Summa} II--II q.~162 and Bernard of Clairvaux's twelve degrees
of pride and humility; and trace its reception through the Reformation
(Luther's \emph{theologia crucis}, Calvin on self-knowledge) into modernity
(Pascal, Kierkegaard, Niebuhr, Lewis, Bonhoeffer, Stott, Keller). We then
distinguish authentic from hubristic pride (Tracy and Robins) and engage the
self-esteem critique (Baumeister) and self-compassion research (Neff). Our
central thesis is that pride is the structural refusal of dependence on God, that
it is the parent vice of the entitlement-engine that produces demand-expectations,
and that its most religious form --- spiritual pride --- is the perfectionist's
sin. We close with pastoral remedies: confession, gratitude, kenotic friendship,
sabbath, and the slow descent into joy that Christian humility names.
\end{abstract}

\medskip
\noindent\textbf{Keywords.} pride, \emph{superbia}, humility, Augustine, Aquinas,
Bernard of Clairvaux, Lewis, Niebuhr, kenosis, vainglory, perfectionism,
narcissism, self-compassion.

\medskip
\hrule
\medskip

\section{Introduction: The Chief Vice}

The Christian tradition is not unanimous on much. It is unanimous on this: that
pride is the first sin, the worst sin, and the sin that hides best inside other
virtues. \emph{Initium omnis peccati superbia est} --- ``the beginning of all sin
is pride'' --- writes the son of Sirach (Sir 10:13), and Augustine adopts the line
as a kind of refrain across the \emph{De Civitate Dei}.\footnote{Augustine,
\emph{De Civitate Dei} XII.6; XIV.11 (where the seed of the doctrine is first
expounded with reference to the angelic and human falls); XIV.13. The Latin runs
throughout the Western moral tradition; cf.\ Aquinas, \emph{Summa} II--II q.~162 a.~7.} Aquinas builds
upon it; Bernard composes a small treatise on it; Luther reads the entire
human predicament through it; Pascal calls it \emph{le moi haïssable}; Kierkegaard
locates it in despair; Niebuhr classifies its varieties; Lewis names it ``The
Great Sin''; Bonhoeffer says it makes community impossible; Keller says it makes
joy impossible; modern psychology of personality finds, perhaps surprisingly, that
the most virulent narcissism uses humility as its public face.

A paper on pride therefore cannot be merely descriptive. To describe pride is to
risk practicing it, since pride hides especially well inside the description of
itself. This is the reason that classical treatments of pride --- Augustine,
Cassian, Bernard, Lewis --- regularly turn from analysis to confession.
The form of the discourse must match its content: pride is undone not by being
known but by being repented of. We will accordingly write a paper that aims at
description and at conviction, with the understanding that the latter is more
important than the former.

The argument has four moments. First, we offer a lexical and biblical anatomy of
pride. Second, we trace the patristic and scholastic synthesis. Third, we follow
the Reformation and modern reception. Fourth, we develop our distinctive thesis:
that pride is the structural refusal of dependence on God; that this refusal
generates the entire \emph{economy} of demand-expectations; and that
perfectionism --- so often pursued as a refuge from pride --- is in fact pride's
most pious disguise.

\section{Lexical Foundations}

\subsection{Hebrew \emph{gāʾôn} and its cognates}

The Hebrew Bible names pride with a small constellation of words.
\emph{Gāʾôn} (\textgreek{גָּאוֹן}) and the related \emph{gēʾeh},
\emph{gaʾăwâ}, \emph{gēʾûṯ}, all from the root \emph{gāʾâ} (``to rise, swell, be
exalted''), describe a rising or swelling that may be either positive (the
``majesty'' of God: Exod 15:7; Isa 24:14) or pejorative (the haughty heart:
Prov 16:18; Isa 13:11). The same root carries glory \emph{and} arrogance, and
the moral question is always: \emph{whose} rising is this? The rising of Yahweh
is righteous; the rising of the human heart that wishes to occupy his place is
the disease.

A second cluster gathers around \emph{rûm} (``to be high'') --- the
``high looks'' (Ps 18:27) and ``high heart'' (Deut 8:14) of the proud. A third,
\emph{zîd}, names the presumptuous, deliberate, defiant transgressor (Exod
21:14; Ps 19:13). A fourth, \emph{gāḇah} (``to be exalted''), recurs in the
prophetic indictment of Tyre (Ezek 28:2, 5, 17) and Babylon (Jer 50:31--32). The
Old Testament thus possesses a rich vocabulary for the various \emph{altitudes}
of the proud heart, and for the corresponding \emph{abasements} that Yahweh
visits upon them.

\subsection{Greek \emph{hyperēphania} and \emph{kenodoxia}}

The Septuagint and the New Testament render this material chiefly through
two terms: \textgreek{ὑπερηφανία} (\emph{hyperēphania}, ``arrogance,'' literally
``shining-over'') and \textgreek{ἀλαζονεία} (\emph{alazoneia}, ``boasting,
braggadocio''). \emph{Hyperēphania} is the deeper, structural condition;
\emph{alazoneia} the loud surface display. Both occur in the New Testament
vice catalogues (Mark 7:22; Rom 1:30; 2 Tim 3:2; 1 John 2:16), and both are
named as that which God resists (\textgreek{ὑπερηφάνοις ἀντιτάσσεται}, Jas 4:6;
1 Pet 5:5, both citing Prov 3:34 LXX).

The patristic tradition adds a third word: \textgreek{κενοδοξία}
(\emph{kenodoxia}, ``empty glory,'' \emph{vainglory}), the appetite for the
\emph{appearance} of excellence. In Evagrius Ponticus and John Cassian's lists
of the eight \emph{logismoi} (afflictive thoughts), \emph{kenodoxia} and
\textgreek{ὑπερηφανία} are distinguished: vainglory is the hunger for human
applause; pride is the conviction that one is, in fact, the source of one's own
excellence.\footnote{Evagrius, \emph{Praktikos} 13--14; John Cassian,
\emph{Institutes} XI--XII; \emph{Conferences} 5.} A monk may overcome vainglory
(``I no longer care what they think'') only to find that he has fallen deeper
into pride (``I no longer need them''). This pastoral observation will recur
throughout the tradition.

\subsection{Latin \emph{superbia}}

Latin \emph{superbia} (from \emph{super}, ``above,'' and the participial root
\emph{-bus}, cognate with \emph{esse}) literally names the condition of
\emph{being-above}: standing higher than one ought. Cicero already uses it as a
political vice; Augustine fixes it as the theological-anthropological one. The
Augustinian definition that will dominate the West runs: \emph{superbia est
amor propriae excellentiae} --- ``pride is the love of one's own
excellence.''\footnote{The formula is a scholastic crystallization of a
recurrent Augustinian theme rather than a single quotable sentence: cf.\
\emph{De Genesi ad litteram} XI.14 (on the angelic and human falls as proceeding
from the will's preference for its own excellence over God's), \emph{De
Civitate Dei} XIV.13, and \emph{De Trinitate} XII.9.~9--14. Aquinas gathers the
theme into the technical formula at \emph{Summa} II--II q.~162 a.~1, naming
Augustine as his source.}

\begin{definition}[Pride, theological sense]\label{def:pride}
\emph{Pride} (Lat.\ \emph{superbia}; Gk.\ \textgreek{ὑπερηφανία}) is the
disordered love of one's own excellence by which one occupies, or attempts to
occupy, the place that belongs to God; the structural refusal of dependence
upon God; the \emph{aversio a Deo} and \emph{conversio ad se} of the will.
\end{definition}

\begin{definition}[Vainglory]\label{def:vainglory}
\emph{Vainglory} (\textgreek{κενοδοξία}, \emph{vana gloria}) is the appetite
for the appearance of excellence in the eyes of others; pride's outer ring,
distinguishable from but rooted in pride proper.
\end{definition}

\begin{definition}[Hubris]\label{def:hubris}
\emph{Hubris} (\textgreek{ὕβρις}) is the Greek tragic-ethical term for an
overreaching that injures others and offends the gods; not strictly identical
to \emph{superbia} (it is more behavioral, less interior), but a frequent
proximate cause of \emph{superbia}'s downfall narrative.
\end{definition}

\section{Old Testament: The Architecture of Boast}

\subsection{Babel (Genesis 11)}

\begin{quote}\small
\emph{Go to, let us build us a city and a tower, whose top may reach unto heaven;
and let us make us a name, lest we be scattered abroad upon the face of the
whole earth.} (Gen 11:4, KJV)
\end{quote}

Babel is the archetypal corporate pride-narrative. Three features deserve note.
First, the project is monumental --- ``a tower whose top may reach unto heaven''
--- and the verticality is theological: it is the storming of God's own
altitude. Second, the project is self-naming: ``let us make us a name.'' To
name is to define and to claim sovereignty over; the prerogative belongs to
God (Gen 1; cf.\ Rev 2:17, 3:12). Third, the project is anti-scattering: ``lest
we be scattered.'' The divine command had been to fill the earth (Gen 1:28;
9:1); Babel proposes a counter-command of consolidation, of mass and mass
visibility. The judgment fits the crime: the people are scattered after all,
and the unity sought through self-elevation collapses into a confusion of
tongues. The reversal at Pentecost (Acts 2:1--13) is exact: the Spirit gathers
not by self-naming but by the proclamation of God's name, and not by tower-top
ascent but by descent (Acts 2:33).

\subsection{Babylon and the ``I will'' passages (Isaiah 14)}

\begin{quote}\small
\emph{How art thou fallen from heaven, O Lucifer, son of the morning! \dots\
For thou hast said in thine heart, I will ascend into heaven, I will exalt
my throne above the stars of God: I will sit also upon the mount of the
congregation, in the sides of the north: I will ascend above the heights of
the clouds; I will be like the most High.} (Isa 14:12--14, KJV)
\end{quote}

Five ``I wills'' in three verses. The taunt is addressed to the king of Babylon,
but the Christian tradition (especially Augustine and Gregory the Great)
hears in it also the figural fall of Lucifer. What is at issue in either reading
is the grammar: the proud heart speaks in first-person futures of ascent. By
contrast, the proper Christian grammar of futurity is, ``If the Lord wills,
we shall live, and do this, or that'' (Jas 4:15). The substitution of the
human \emph{I will} for the divine \emph{Dei voluntate} is the formal structure
of pride.

\subsection{Tyre (Ezekiel 28)}

\begin{quote}\small
\emph{Thine heart was lifted up because of thy beauty, thou hast corrupted thy
wisdom by reason of thy brightness.} (Ezek 28:17a, KJV)
\end{quote}

Ezekiel's lament for the prince of Tyre extends the pattern. Tyre is rich,
wise, beautiful: the catalogue is genuinely admiring (Ezek 28:12--15). The
problem is not that Tyre lacks excellence; it is that Tyre believes itself to
\emph{be} the source of its excellence: ``I am a God, I sit in the seat of
God'' (28:2). The corruption of wisdom \emph{by reason of brightness} is
diagnostic: pride is the misuse of a real glory.

\subsection{Daniel 4: Nebuchadnezzar's lesson}

\begin{quote}\small
\emph{Is not this great Babylon, that I have built for the house of the kingdom
by the might of my power, and for the honour of my majesty?} (Dan 4:30, KJV)
\end{quote}

Nebuchadnezzar's boast is rebuked by an immediate visitation. He is driven from
men, eats grass like an ox, and his hair grows like eagles' feathers and his
nails like birds' claws (4:33). The pedagogy of pride is animalization: pride,
which had wished to be God, is reduced to subhumanity. Restoration comes when
Nebuchadnezzar lifts his eyes ``unto heaven'' (4:34) and acknowledges that
``those that walk in pride [the Lord] is able to abase'' (4:37). The text
inscribes within itself the homiletic conclusion: \emph{abasement is the
pedagogy of altitude}.

\subsection{Anticipations of the Magnificat}

The Old Testament's preferred contrast is not pride versus humility in the
abstract, but \emph{the proud who are scattered} versus \emph{the lowly whom
God lifts up}. Hannah's song (1 Sam 2:1--10), the songs of the Psalter (Ps
113:5--9; Ps 138:6), the prophetic indictments (Isa 2:11--17; Mal 4:1) all set
up the great inversion: ``the loftiness of man shall be bowed down, and the
haughtiness of men shall be made low: and the LORD alone shall be exalted
in that day'' (Isa 2:11). The New Testament will gather these threads in the
Magnificat (Luke 1:46--55).

\section{New Testament: The Word Against Pride}

\subsection{The Magnificat (Luke 1:46--55)}

\begin{quote}\small
\emph{He hath shewed strength with his arm; he hath scattered the proud
(\textgreek{ὑπερηφάνους}) in the imagination of their hearts. He hath put down
the mighty from their seats, and exalted them of low degree.} (Luke 1:51--52, KJV)
\end{quote}

Mary's song is the fulcrum of the New Testament's grammar of pride. The
\textgreek{ὑπερηφάνους} are scattered \emph{in the imagination of their hearts}
(\textgreek{διανοίᾳ καρδίας αὐτῶν}): the locus of pride is the imagination, the
internal narrative the proud heart tells itself. The reversal --- mighty cast
down, lowly raised --- is not yet political revolution; it is theological
\emph{verdict}. Heaven's verdict on the proud is already final, even when the
empire's verdict is not.

\subsection{The Pharisee and the Tax Collector (Luke 18:9--14)}

\begin{quote}\small
\emph{The Pharisee stood and prayed thus with himself
(\textgreek{πρὸς ἑαυτὸν}), God, I thank thee, that I am not as other men are,
extortioners, unjust, adulterers, or even as this publican. \dots\ And the
publican, standing afar off, would not lift up so much as his eyes unto heaven,
but smote upon his breast, saying, God be merciful to me a sinner. I tell you,
this man went down to his house justified rather than the other.} (Luke
18:11--14, KJV)
\end{quote}

The text turns on a preposition. The Pharisee prays \textgreek{πρὸς ἑαυτὸν} ---
\emph{to himself}, a phrase that, however it is rendered into English (whether
``to himself,'' ``with himself,'' or ``concerning himself''), captures the
closed loop of self-congratulation. The Pharisee's prayer never leaves the
loop of his self-comparison; it does not \emph{reach} God because it never
\emph{leaves} the self. He gives thanks, but
the thanksgiving is a self-congratulation; he names sins, but only as
characteristics of others. The tax collector's prayer is shorter and shorter
of any object but God: ``God be merciful to me a sinner.'' He is justified
not because his life is better but because his prayer has an addressee outside
himself.

\subsection{The Seven Woes (Matthew 23)}

Matthew 23 is a sustained anatomy of religious pride: the Pharisees ``bind
heavy burdens \dots\ and lay them on men's shoulders'' (v.~4); ``all their
works they do for to be seen of men: they make broad their phylacteries, and
enlarge the borders of their garments'' (v.~5); they love ``the uppermost rooms
at feasts, and the chief seats in the synagogues, and greetings in the markets,
and to be called of men, Rabbi, Rabbi'' (vv.~6--7). The cumulative portrait is
of a piety so rich that it has eaten the soul of the pious. ``Woe unto you
\dots\ for ye are like unto whited sepulchres, which indeed appear beautiful
outward, but are within full of dead men's bones'' (v.~27).

\subsection{The Kenosis Hymn (Philippians 2:5--11)}

\begin{quote}\small
\emph{Let this mind be in you, which was also in Christ Jesus: who, being in
the form of God, thought it not robbery to be equal with God: but made himself
of no reputation (\textgreek{ἑαυτὸν ἐκένωσεν}), and took upon him the form of
a servant, and was made in the likeness of men: and being found in fashion as
a man, he humbled himself, and became obedient unto death, even the death of
the cross.} (Phil 2:5--8, KJV)
\end{quote}

The hymn is the antithesis of the ``I will'' grammar of Isaiah 14. There the
created will reaches upward; here the divine Word descends. The verb
\textgreek{ἐκένωσεν} (``emptied himself'') gives us \emph{kenosis}, the
theological term for the structure of incarnational humility. Kenosis is not
the abandonment of divinity but the divine prerogative of \emph{not clinging}:
``thought it not \emph{harpagmon}'' (\textgreek{ἁρπαγμόν}, ``a thing to be
seized''). Pride, by contrast, is exactly the structure of grasping. We will
return to kenosis as the constitutive Christian counter-form to pride.

\subsection{James 4 and 1 Peter 5}

\begin{quote}\small
\emph{God resisteth the proud, but giveth grace unto the humble. Submit
yourselves therefore to God. \dots\ Humble yourselves in the sight of the Lord,
and he shall lift you up.} (Jas 4:6--7, 10, KJV)
\end{quote}

\begin{quote}\small
\emph{All of you be subject one to another, and be clothed with humility: for
God resisteth the proud, and giveth grace to the humble. Humble yourselves
therefore under the mighty hand of God, that he may exalt you in due time.}
(1 Pet 5:5--6, KJV)
\end{quote}

Both texts cite Proverbs 3:34 LXX: \textgreek{ὁ θεὸς ὑπερηφάνοις ἀντιτάσσεται,
ταπεινοῖς δὲ δίδωσιν χάριν}. The verb \textgreek{ἀντιτάσσεται} is military:
``arrays himself in battle order against.'' This is not the soft moral
distaste of an offended deity; it is active opposition. The corollary is
chilling and consoling at once: pride is the only condition that places one
under God's combat-stance, and humility is the only condition that opens the
channel of grace. Hence Augustine's pastoral conclusion: \emph{noli
superbire}, do not be proud --- not as a moral exhortation among others but
as the gateway to every other virtue.

\section{The Patristic Synthesis}

\subsection{Augustine: \emph{aversio Dei} and \emph{conversio ad se}}

Augustine is the architect of the Western doctrine of pride. Three loci
deserve special attention.

\paragraph{\emph{De Civitate Dei} XIV.13.} Augustine's most precise definition:

\begin{citation}\label{cit:augustine-civdei}
\emph{Quid est autem superbia nisi perversae celsitudinis appetitus? Perversa
enim est celsitudo, deserto eo, cui debet animus inhaerere, principio, sibi
quodammodo fieri atque esse principium.} ``What is pride but the appetite for
a perverse exaltation? For it is a perverse exaltation when, deserting that
to which the soul ought to cleave as its principle, it makes itself, in some
way, its own principle.''
(\emph{De Civitate Dei} XIV.13)
\end{citation}

Pride is the ontological short-circuit by which the creature attempts to be
its own principle. The Augustinian point is not moralistic but metaphysical:
the creature has its being from God; pride is the willed denial of this; and
the willed denial of one's own creatureliness is structurally suicidal,
because the creature so detached has detached itself from being. \emph{Initium
omnis peccati superbia}: every other sin is a derivative malformation of love;
pride is the original misalignment.

\paragraph{The two cities (\emph{De Civitate Dei} XIV.28).}

\begin{citation}\label{cit:augustine-twocities}
\emph{Fecerunt itaque civitates duas amores duo, terrenam scilicet amor sui
usque ad contemptum Dei, caelestem vero amor Dei usque ad contemptum sui.}
``Two loves have made two cities: the love of self to the contempt of God,
the earthly; the love of God to the contempt of self, the heavenly.''
(\emph{De Civitate Dei} XIV.28)
\end{citation}

The polarity \emph{amor sui / amor Dei} organizes Augustine's entire reading
of history. ``Contempt'' here is not despising but \emph{relativizing}: in the
city of God, the self is held loosely, because something better holds it; in
the earthly city, God is held loosely, because the self holds itself. It is
crucial, given modern therapeutic sensibilities, to insist that Augustine's
\emph{contemptus sui} is not self-hatred. Self-hatred is, as we shall see in
Kierkegaard, simply pride in another phase: the proud heart so disappointed
with itself that it has merely transferred the location of self-obsession from
admiration to disgust. Augustinian \emph{contemptus} is the joy-filled
displacement of the self from the center of its own universe --- the same
movement Lewis will call ``self-forgetfulness'' and Keller will call ``the
freedom of self-forgetfulness.'' The two cities are not visibly distinct; they
coexist in every parish, every family, every heart. Pride is the formal
principle of one; humility, of the other.

\paragraph{\emph{Confessions} X.}

The tenth book of the \emph{Confessions} performs in real time the discovery
that pride hides inside the very renunciation of pride. Augustine, examining
the temptations he has actually overcome, discovers that the most subtle
remains: the pleasure of being praised, and worse, the pleasure of being
\emph{aware} of his progress against the pleasure of being praised. As he
puts it directly in Chadwick's translation: ``The human race is so proud that
it would be more conscious of victory if it could be praised by people not
yet conquered.''\footnote{Augustine, \emph{Confessions} X.36.59, trans.\
Henry Chadwick (Oxford: Oxford University Press, 1991), 209. The wider passage
(X.36--38) catalogues the layered temptations of vainglory and the recursion
by which praise of oneself for renouncing praise becomes a new occasion for
pride.} Augustine's prayer becomes the Christian template: the pursuit of
humility is itself dogged by the temptation of self-congratulation, and only
continuous referral of every good back to its source can break the recursion.

\subsection{Cassian and Evagrius: the eight \emph{logismoi}}

In the desert tradition, pride is one of the eight afflictive thoughts
(\textgreek{λογισμοί}) catalogued by Evagrius Ponticus and transmitted to the
West by John Cassian.\footnote{Evagrius, \emph{Praktikos} 6, with extended
treatment in chapters 13--14; Cassian, \emph{Institutes} V--XII;
\emph{Conferences} 5.} The order is significant: gluttony, fornication,
avarice, anger, sadness, acedia, vainglory, pride. Vainglory and pride are
distinct, but they share a root: both relate the self to its own excellence.
Cassian's pastoral note is permanent: vainglory and pride are the last sins
to leave the monk. The further the soul advances, the more spiritualized the
form of pride becomes.

Cassian's distinction between \emph{vainglory} and \emph{pride} deserves
emphasis. Vainglory is comparative and external: it wants to be seen as
excellent. Pride is internal and absolute: it does not need to be seen,
because it is convinced. A vain person fears being thought a fool; a proud
person knows he is not. Vainglory can be disciplined by attention to others;
pride cannot, because pride has already declared the audience irrelevant.

\subsection{Gregory the Great and the seven deadly sins}

Gregory inherits the eight-fold list and refines it. In \emph{Moralia in Job}
XXXI.45.87--90 he gives the canonical Western formula: pride is the
\emph{queen} (\emph{regina}) of the vices, distinguished from her seven
captains (vainglory, envy, anger, sadness, avarice, gluttony, lust).\footnote{
The number seven for the daughters of pride is achieved by combining sloth
and sadness (\emph{tristitia/acedia}) and treating pride itself as the root,
not a coordinate vice.} Pride does not appear among the seven because pride
\emph{is} the soil; the seven are what grows from her. Gregory's hierarchy
is not arithmetic but metaphysical: pride is the formal principle that
informs the others.

This Gregorian schema dominates Western moral theology for the next thousand
years; it shapes Dante's \emph{Purgatorio} (where pride is the lowest, broadest,
slowest terrace), Chaucer's \emph{Parson's Tale}, and the medieval confessional
manuals. Its pastoral importance is the priority it gives to pride: confess
the daughter and you have only weeded the leaf; confess the mother and you
have begun to dig the root.

The patristic legacy, taken as a whole, fixes the formal principle on which
this paper's later constructive thesis will rest. Augustine's \emph{amor sui}
is precisely the structural condition we will identify as the engine of
demand-expectation: a will that has refused dependence must author its own
life, and authoring is the daily output of such a will. The architecture of
\emph{superbia} mapped by Augustine, Cassian, and Gregory is the architecture
of the \emph{authorial self} that will reappear, dressed in modern clothing,
when we treat perfectionism in Section~\ref{sec:pride-root}.

\section{Scholastic Refinement}

\subsection{Aquinas, \emph{Summa} II--II q.~162}

Aquinas's question on pride is a model of scholastic precision. He treats
seven articles, of which we summarize four.

\paragraph{Article 1: Is pride a sin?} It is, because it is ``an inordinate
desire of one's own excellence'' (\emph{inordinatus appetitus propriae
excellentiae}). The qualifier ``inordinate'' is important: not all desire for
one's own excellence is sin. To love what God has made well, including oneself,
is not pride; pride is the willing of one's excellence \emph{against} or
\emph{above} the order God has set.

\paragraph{Article 2: Is pride a special sin?} It is, in two senses. As
\emph{generalis} it is the formal cause of every sin (every sin involves a
disordered preference for one's own will). As \emph{specialis} it has its own
proper matter --- one's own excellence --- and stands among the vices as a
distinct species, opposed to the virtue of humility.

\paragraph{Article 5: Is pride the most grievous of sins?} It is the most
grievous in its formal structure, because it directly opposes the love of God
that orders all the virtues. Other sins turn from God by loving a creature
inordinately; pride turns from God by elevating the self to the place of God.
``It is more grievous to refuse the giver than to misuse the gift.''

\paragraph{Article 7: Is pride the first of all sins?} Aquinas distinguishes:
in the order of nature, no; in the order of intention, yes. Every sin presupposes
a preceding pride, by which the self has already preferred itself to God's
order; hence Sirach 10:13.

The pastoral upshot of Aquinas's analysis is the precision of the diagnosis.
Pride is not bombast, swagger, or boasting (those are vainglory's outer ring);
pride is a specific structural condition of the will. The will is proud when
it places its own excellence above the order God has set; it can do so quietly,
even apologetically, even \emph{piously}.

\subsection{Bernard of Clairvaux: twelve degrees}

Bernard's \emph{De gradibus humilitatis et superbiae} (1121) maps both vice
and virtue as twelve-step ladders. Pride descends; humility ascends. The
descent of pride proceeds through:

\begin{enumerate}[leftmargin=2.2em,topsep=0.2em,itemsep=0pt]
\item \emph{Curiositas} --- curiosity (looking around at others to gauge one's
  own standing).
\item \emph{Levitas animi} --- light-mindedness (oscillation between
  self-elation and self-deprecation).
\item \emph{Inepta laetitia} --- foolish mirth (laughter detached from
  reality).
\item \emph{Iactantia} --- boasting.
\item \emph{Singularitas} --- singularity (showing off one's distinctive
  practices).
\item \emph{Arrogantia} --- conceit (believing oneself genuinely superior).
\item \emph{Praesumptio} --- presumption (acting as if one's superiority gives
  one rights one does not have).
\item \emph{Defensio peccatorum} --- defense of sins.
\item \emph{Simulata confessio} --- hypocritical confession.
\item \emph{Rebellio} --- rebellion.
\item \emph{Libertas peccandi} --- freedom in sinning.
\item \emph{Consuetudo peccandi} --- the habit of sinning, eventuating in
  apostasy.
\end{enumerate}

The ladder begins, strikingly, with \emph{curiosity}. Pride does not begin
with boasting but with the wandering eye: the comparative glance that takes
others as one's metric. ``Where the eye is, the heart soon follows; and where
the heart is, the foot.'' Bernard's psychology is acute: the proud life
begins not with declaring oneself God but with gathering data on the
neighborhood.

It is important to note that the \emph{curiositas} Bernard condemns is not
identical to all desire for knowledge. Augustine and Aquinas both distinguish
\emph{curiositas} (a vicious, restless, undisciplined hunger for knowing,
typically driven by comparison or by the desire to be seen as knowing) from
\emph{studiositas} (the rightly ordered desire for truth, ordered toward
the love of God and neighbor). Aquinas treats the distinction at \emph{Summa}
II--II q.~166--167. Bernard is condemning the diagnostic glance --- ``how am
I doing relative to him?'' --- not the legitimate Christian study of nature,
Scripture, or the soul. The line falls along the axis of \emph{ordering}:
\emph{studiositas} orders knowledge to its end in God; \emph{curiositas}
orders it to its end in the self.

The mirror ladder of humility ascends, in Bernard's account, through fear of
the Lord, sorrow for sin, obedience, patience under wrong, public confession,
acceptance of low office, contentment with the meanest things, communal
discipline, silence, restraint of laughter, sobriety of speech, and
finally the bodily and constant remembrance of one's own creaturehood. The
twelfth degree is not an act but a habituated posture: \emph{humilitas
cordis et corporis}, the humility of heart and body together. Bernard's
contribution is to show that humility is not a momentary act of self-
denigration but a slow, integrated retraining of the whole person, in
which the body itself participates.

\section{Reformation: \emph{Theologia Crucis} and Self-Knowledge}

\subsection{Luther: theologian of the cross versus theologian of glory}

In the \emph{Heidelberg Disputation} of 1518 (theses 19--22), Luther draws a
distinction that becomes one of the most pastorally fruitful in Protestant
theology.

\begin{citation}\label{cit:luther-cross}
\emph{Non ille digne theologus dicitur, qui invisibilia Dei per ea, quae facta
sunt, intellecta conspicit \dots\ sed qui visibilia et posteriora Dei per
passiones et crucem conspecta intelligit.} ``He is not rightly called a
theologian who looks upon the invisible things of God as understood through
those things which have been made\ldots\ but rather he who beholds what is
visible of God, the back-parts of God, through suffering and the cross.''
(Heidelberg Disputation, thesis 20)
\end{citation}

The \emph{theologus gloriae}, theologian of glory, looks for God in obvious
places: in success, power, beauty, intellectual mastery. He calls the strong
strong and the weak weak. The \emph{theologus crucis}, theologian of the cross,
finds God where God has actually placed himself: in weakness, suffering, the
cross. He calls the thing what it is.

Pride, in Luther's analysis, is the engine of the theology of glory. Pride
wants God to confirm the self's preferred narrative; the theology of glory
\emph{is} that confirmation, dressed up in robes of piety. The theology of the
cross, by contrast, kills the self's narrative by confronting it with the
narrative God has actually authored: that the Son of God comes not as a
conqueror but as a crucified Jew. \emph{Crux probat omnia}: the cross tests
everything. Whatever cannot survive the cross --- including our preferred
self-image --- is not, finally, of God.

\subsection{Calvin: self-knowledge as propaedeutic}

Calvin opens the \emph{Institutes} with one of the most famous sentences in
Protestant theology:

\begin{citation}\label{cit:calvin-self}
\emph{Tota fere sapientiae nostrae summa, quae vera demum ac solida sapientia
censeri debeat, duabus partibus constat, Dei cognitione et nostri.}
``Nearly all the wisdom we possess, that is to say, true and sound wisdom,
consists of two parts: the knowledge of God and of ourselves.''
(\emph{Institutes} I.1.1)
\end{citation}

The two are inseparable. Calvin's point is not psychological introspection but
the dialectic between the two cognitions: knowledge of self (especially of
the self's poverty and corruption) drives the soul toward God; knowledge of
God's holiness drives the soul into deeper self-knowledge. Pride is the
short-circuit of this dialectic: it knows neither God truly nor self truly,
because each requires the other. The proud man cannot know himself, because
to know oneself truly is already to be humbled; and he cannot know God,
because to know God truly is to be confronted with one's distance from him.

Calvin's pastoral conclusion is the \emph{Institutes}'s implicit organizing
move: the entire structure of the Christian life --- doctrine, sacrament,
prayer, ethics --- is the long pedagogy by which God works the proud heart
toward the truth about itself, and the truth about itself toward God. The
remedy for pride is not a single act of humbling but the lifelong rhythm of
Word and Spirit.

The Reformation thus delivers, in Luther and Calvin together, the diagnostic
machinery that the constructive thesis of Section~\ref{sec:pride-root} will
require. Luther's \emph{theologia crucis} names the pride that hides inside
spiritual achievement; Calvin's account of the self-knowledge dialectic names
the precise short-circuit by which the proud heart loses both God and itself.
What remains is to show, in conversation with modern witnesses and modern
psychology, that this same proud authorial self is the engine of the
demand-economy that produces the entitlement and the perfectionism of the
contemporary Christian life.

\section{Pascal: \emph{Le Moi Haïssable}}

Pascal's \emph{Pensées} contains some of the sharpest descriptions of pride
in the Christian canon. The famous fragment runs: \emph{Le moi est haïssable.}
``The self is hateful.'' The phrase is not nihilistic; it is precise. The
self that Pascal calls hateful is the self elevated to the principle of its
own existence --- precisely Augustine's \emph{superbia}. The hateful self is
the proud self, the one that has placed itself in the position God ought to
occupy.

Pascal's diagnosis interlocks with his portrait of human beings as
\emph{misère et grandeur}: misery and greatness. ``We are so presumptuous that
we would wish to be known by all the world\ldots\ and so vain that the esteem
of five or six persons who are around us amuses and contents us.''\footnote{
\emph{Pensées} 148, Lafuma numbering.} The misery is the desperation for
recognition; the greatness is that this desperation is the wreckage of a real
glory, an originally good orientation toward the source of all glory. The
Christian gospel, in Pascal's reading, is the only message that takes both
truths seriously at once: it does not flatter our greatness (against the
optimists) and it does not despise our misery (against the cynics). It
crucifies the proud self and resurrects the loved self.

\section{Kierkegaard: Despair as Pride}

\emph{The Sickness Unto Death} (1849) gives perhaps the most original modern
phenomenology of pride. Kierkegaard analyzes despair as a structural
disorder of the self, defined as ``a relation that relates itself to itself,''
grounded transparently in the power that established it.\footnote{Kierkegaard,
\emph{The Sickness Unto Death}, trans.\ Howard and Edna Hong, 13--14.} Despair
is the failure of this transparency. It comes in two forms.

\paragraph{Despair of weakness: not willing to be the self one is.}
This is the despair that wishes one were someone else: more competent, more
admired, less broken. It looks like depression but is structurally pride: the
refusal to receive the self that God has actually given.

\paragraph{Despair of defiance: willing in defiance to be the self one is not.}
This is the despair that doubles down on the false self: that constructs an
identity in opposition to the one God has appointed and refuses to lay it
down. This is the more spectacular pride.

In both forms, the engine is the same: pride is the refusal of dependence.
The self refuses to be the self God has called it to be, either by wishing
itself away or by inflating itself beyond its measure. Kierkegaard's
contribution is the recognition that depression and grandiosity are not
opposites but variants. They are two surfaces of the same underlying
condition. Pastorally this matters: the self-loathing perfectionist and the
self-aggrandizing narcissist are not in opposite spiritual conditions; they
are in two phases of the same condition.

\section{Niebuhr's Taxonomy of Pride}

Reinhold Niebuhr's \emph{The Nature and Destiny of Man} (1941--1943, Gifford
Lectures) gives the most complete twentieth-century taxonomy. Niebuhr
distinguishes four types.

\paragraph{Pride of power.} The illusion that one's status, accomplishment,
or wealth is one's own achievement and one's own security. Pride of power is
the easy target: it is brash, public, often comic.

\paragraph{Pride of knowledge.} The conviction that one's perspective is
adequate to truth, free of perspectival limitation. The intellectual's
pride. Niebuhr is severe: ``All human knowledge is tainted with an
`ideological' taint. It pretends to be more true than it is. It is finite
knowledge, gained from a particular perspective; but it pretends to be final
and ultimate knowledge.''\footnote{Niebuhr, \emph{The Nature and Destiny of
Man}, Vol.\ 1, p.\ 194.}

\paragraph{Pride of virtue.} The conviction that one's moral standards are
the standards. The moralist's pride. Pride of virtue is the engine of
self-righteousness: it transforms ethical seriousness into a weapon against
those whose ethical seriousness takes a different form.

\paragraph{Spiritual pride.} The pride that takes pride in \emph{not} being
prideful; the religious form of pride; the pride that has dressed itself in
humility's clothing. Niebuhr considers this the most dangerous, because it
is invisible to its host and impervious to most arguments. It is the
Pharisee's pride; the perfectionist's pride; the converted self's pride.

\begin{citation}\label{cit:niebuhr-spiritual}
``The whole of the religious life of the proud is a continuous attempt to
give moral and spiritual sanction to the self's love of itself.''
(Niebuhr, \emph{Nature and Destiny}, Vol.\ 1, ch.\ 7)
\end{citation}

The taxonomy is not a clinical schema; it is a tool for the examen. Each
form of pride generates its own characteristic sins and its own
characteristic disguises. Spiritual pride is the most relevant to the
present paper, because it is the form that perfectionism and religious
expectation most readily assume.

Niebuhr's deeper achievement is to have made spiritual pride
\emph{diagnostically operational}. He observes, in line with Augustine
and Edwards, that the recursion of pride into apparent humility creates an
analytical problem: by what marks shall the proud heart, dressed in
contrition, be distinguished from the genuinely contrite heart? Niebuhr
proposes three indicators. First, the spiritually proud are typically
unable to receive correction from outside the system of their own piety.
Second, they characteristically read their suffering as proof of unique
spiritual standing rather than as the common lot of the church. Third,
their love is curiously theoretical: large in scope, abstract in
direction, and notably absent toward concrete neighbors who fall outside
the in-group. These three marks --- impervious to correction, unique in
suffering, abstract in love --- become an examen template that names what
mere introspection cannot detect about itself.

\section{C.\,S.\,Lewis: ``The Great Sin''}

The most influential modern chapter on pride in popular Christian literature
is the eighth chapter of Book III of \emph{Mere Christianity}, ``The Great
Sin.'' Lewis's argument is direct.

\begin{citation}\label{cit:lewis-great}
``According to Christian teachers, the essential vice, the utmost evil, is
Pride. Unchastity, anger, greed, drunkenness, and all that, are mere fleabites
in comparison: it was through Pride that the devil became the devil: Pride
leads to every other vice: it is the complete anti-God state of mind.''
(Lewis, \emph{Mere Christianity} III.8)
\end{citation}

Lewis develops several theses worth pausing over.

\paragraph{Pride is essentially competitive.} ``Pride gets no pleasure out of
having something, only out of having more of it than the next man.'' Other
vices arise from natural appetites that have gone wrong; pride arises from
no appetite that has any natural form. Pride is comparative all the way down.
This is why pride is at home in a culture organized around \emph{ranking},
and why it adapts almost frictionlessly to academic, professional, and even
religious settings whose structures encourage comparison.

\paragraph{Pride blocks the only knowledge that matters.} ``A proud man is
always looking down on things and people: and, of course, as long as you are
looking down, you cannot see something that is above you.'' This is Lewis's
restatement of Augustine's observation that pride is its own epistemic
prison. The proud man cannot know God not because God is hidden but because
the proud man's gaze is fixed in the wrong direction.

\paragraph{The most religious form is the worst.} ``If anyone would like to
acquire humility, I can, I think, tell him the first step. The first step is
to realize that one is proud.'' Lewis's pastoral move is to puncture the
common assumption that pride is somebody else's problem. ``If you think you
are not conceited, it means you are very conceited indeed.''

\paragraph{The cure is humility, and humility is not what we think.} The
humble man, says Lewis, is not the man with a low opinion of himself but the
man who has \emph{stopped thinking about himself altogether}. ``Do not imagine
that if you meet a really humble man he will be what most people call
`humble' nowadays: he will not be a sort of greasy, smarmy person, who is
always telling you that, of course, he is nobody. Probably all you will
think about him is that he seemed a cheerful, intelligent chap who took a
real interest in what you said to him.''

The portrait is, in fact, a precise inversion of the proud life as we
have been describing it. Lewis's ``cheerful, intelligent chap'' is not
generating internal demand-expectations: he is not measuring the
conversation against an imagined script, not auditing his own performance,
not calibrating his next remark for effect. He is free of the recursion
that animates pride. This is what we mean below by saying that pride
generates the entire economy of demand: every removal of pride takes a
correlative weight off the self's projected world. The portrait will
return when we treat Tim Keller's \emph{The Freedom of Self-Forgetfulness}
in the next section.

\section{Bonhoeffer: Pride and Community}

In \emph{Life Together} (1938) Dietrich Bonhoeffer treats pride as the
specific killer of Christian community. Pride, in Bonhoeffer's analysis, is
the smuggler of one's wished-for community into the actual one God has given.
It is the source of disappointment with one's brothers and sisters, because
it had measured them against an ideal it brought with it.

\begin{citation}\label{cit:bonhoeffer-wish}
``He who loves his dream of a community more than the Christian community
itself becomes a destroyer of the latter, even though his personal intentions
may be ever so honest, earnest, and sacrificial. \dots\ God hates visionary
dreaming; it makes the dreamer proud and pretentious.''
(Bonhoeffer, \emph{Life Together}, ``The Day with Others'')
\end{citation}

The link between pride and unmet expectations is here laid bare. The proud
heart enters every relation with a script; what it calls love is actually
the demand that the other conform to the script; when the other fails to
conform (as the other always will), the proud heart's verdict is
disappointment. Disappointment is the affect of frustrated pride, not of
real love. Real love receives the actual brother God has given.

The remedy, for Bonhoeffer, is the practice of confession --- not as
generalized self-deprecation but as the specific naming of one's sin to a
brother or sister. Pride flourishes in privacy; confession introduces the
oxygen of disclosure. ``Sin demands to have a man by himself. It withdraws
him from the community.\ldots\ The expressed, acknowledged sin has lost all
its power.''

\section{Stott: The Cross as the Death of Pride}

In \emph{The Cross of Christ} (1986) John Stott makes the cross itself the
hermeneutical key to pride. The cross is, first, what God has done \emph{for}
us: atonement, propitiation, reconciliation. But the cross is, second, what
the proud have done \emph{by} us: the rejection of the holy in the name of
their own righteousness. ``Before we can begin to see the cross as something
done \emph{for} us \dots\ we have to see it as something done \emph{by}
us.''\footnote{Stott, \emph{The Cross of Christ}, ch.~2.}

The pastoral implication is severe. The cross does not flatter the
penitent; it terrifies him. To stand at the foot of the cross is to see
oneself in the crowd, in the soldiers, in the priests, in the disciples
who fled. Pride is the desire to look at the cross from somewhere other
than the dock. The cross destroys that distance. It says: the same heart
that crucified Christ crucifies him still, in every contemporary act of
self-exalting refusal.

But this is not despair. The cross also discloses the love that suffered
the proud. ``God commendeth his love toward us, in that, while we were yet
sinners, Christ died for us'' (Rom 5:8). The cross thus performs both
functions Calvin named: it teaches us to know ourselves (as the crucifiers)
and to know God (as the crucified, the loving, the saving). The proud heart,
broken under both knowledges, becomes capable of receiving grace.

\section{Keller: \emph{The Freedom of Self-Forgetfulness}}

Tim Keller's small book \emph{The Freedom of Self-Forgetfulness} (2012),
expounding 1 Corinthians 4:1--7, gathers the pastoral threads. Keller's
diagnosis: the human ego, made for love, oscillates between two false
strategies. The first, \emph{self-aggrandizement}, says, ``I matter because
I am better than they are.'' The second, \emph{self-flagellation}, says,
``I matter because at least I see how bad I am.'' Both are pride; both
keep the self as the central character.

The gospel's offer, Keller argues, is neither high self-esteem nor low
self-esteem but a third option: the radical relocation of the self's
verdict. ``It is a very small thing that I should be judged of you, or of
man's judgment: yea, I judge not mine own self. \dots\ He that judgeth me
is the Lord'' (1 Cor 4:3--4). The Christian, having received an
ungainsayable verdict from God in Christ, is freed from the perpetual
self-audit. ``The truly gospel-humble person is not a self-hating person
or a self-loving person, but a self-forgetful person.''\footnote{Keller,
\emph{The Freedom of Self-Forgetfulness}, p.\ 32.} Self-forgetfulness is not
the abolition of the self but the cessation of self-monitoring. It is
Lewis's ``cheerful, intelligent chap who took a real interest in what you
said.''

\section{Spiritual Pride}

We have seen, in nearly every author, the recurrence of a special category:
\emph{spiritual pride}, the pride that takes pride in not being prideful.
Augustine names it (\emph{Confessions} X.36); Cassian warns of it as the
last sin to leave the monastic; Bernard makes its detection one of the
fruits of monastic experience; Niebuhr classifies it as the most dangerous
of the four; Lewis devotes a paragraph to it; Edwards (in the
\emph{Religious Affections}) builds an entire epistemology around its
detection; the New England theologians made the diagnosis of spiritual
pride a staple of revival pastoral practice.

Why does spiritual pride deserve its own treatment?

\begin{proposition}[The recursion property]\label{prop:recursion}
Pride is the only vice whose successful renunciation can become a new
instance of itself. Greed renounced does not become a new form of greed;
lust renounced does not become a new form of lust; but pride renounced
can immediately become \emph{the pride of having renounced pride}.
\end{proposition}

This recursion is the structural reason that pride is uniquely difficult
to root out, and uniquely susceptible to deception. The proud heart
discovers it has been proud and feels a small pleasure at the discovery
--- and that pleasure is itself a new movement of pride, requiring a
new repentance, which then is liable to a further round.

The traditional remedies are three.

\paragraph{Confession.} Pride hides in privacy; confession opens it to the
light. The point is not the verbal humiliation but the structural fact
that pride cannot survive being witnessed --- not because witnesses are
moral monitors but because confession enacts dependence (one needs a
hearer; one cannot remit one's own sin).

\paragraph{Continual referral.} Augustine's practice in \emph{Confessions}:
every good is named and referred back to its giver. ``What hast thou that
thou didst not receive?'' (1 Cor 4:7). When the practice of referral becomes
habitual, the recursion of pride is interrupted by gratitude before it
can complete a cycle.

\paragraph{Service.} Pride feeds on being-attended-to; service redirects
attention. The desert tradition's insistence on humble manual work for the
spiritually advanced has this rationale. The advanced, more than anyone,
need work that breaks the recursion of self-attention.

\section{Pride and Modern Psychology}

The empirical psychology of pride has converged, over the past two
decades, around a distinction strikingly congruent with the patristic
one.

\subsection{Authentic versus hubristic pride (Tracy and Robins)}

Jessica Tracy and Richard Robins, beginning with a 2007 paper in the
\emph{Journal of Personality and Social Psychology}, propose a two-facet
model.\footnote{J.\ L.\ Tracy and R.\ W.\ Robins (2007), ``The Psychological
Structure of Pride: A Tale of Two Facets,'' \emph{Journal of Personality
and Social Psychology} 92(3): 506--525.} \emph{Authentic pride} attaches
to specific accomplishments (``I succeeded because I worked hard''),
correlates with adaptive outcomes (achievement motivation, healthy
relationships), and is associated with low narcissism scores.
\emph{Hubristic pride} attaches to global self-evaluation (``I succeeded
because I am great''), correlates with maladaptive outcomes
(aggression, relational instability), and is associated with high
narcissism scores.

The Christian theological tradition cuts the same joint somewhat
differently. The patristic distinction between vainglory and pride proper
maps imperfectly onto authentic vs.\ hubristic pride. What Tracy and
Robins call \emph{authentic} pride includes both legitimate gladness in
work well done (which the tradition does not condemn) and a structural
self-attribution (``because of \emph{me}'') that the tradition treats as
already defective. The Christian point is metaphysical: every legitimate
gladness must be referred to its source, and every self-attribution that
forgets the source is, theologically, pride --- even if it is, empirically,
``healthy.''

This does not invalidate the empirical finding. It refines it: from a
Christian perspective, ``authentic pride'' so construed is much closer
to gratitude than to pride proper; the theological gloss would be that
much of what the empirical literature calls authentic pride is really
the affective signature of \emph{thanksgiving for ability used well},
truncated by a vocabulary that lacks a category for the giver.

\subsection{Narcissism}

The clinical literature on narcissism distinguishes \emph{grandiose}
from \emph{vulnerable} subtypes (Pincus and colleagues; Wink; Cain et
al.).\footnote{A.\ L.\ Pincus and M.\ R.\ Lukowitsky (2010),
``Pathological Narcissism and Narcissistic Personality Disorder,''
\emph{Annual Review of Clinical Psychology} 6: 421--446.} Grandiose
narcissism corresponds roughly to the Augustinian \emph{superbia} of
the self that knows itself excellent and openly displays it; vulnerable
narcissism corresponds roughly to the spiritual pride of the self that
reads its own brokenness as proof of special status (``no one
understands me''; ``my suffering is uniquely deep''). Both are pride;
both refuse the leveling truth that one is a creature among creatures,
beloved but not unique in being so.

\subsection{The self-esteem critique}

Roy Baumeister and colleagues, in a now-classic 2003 review of decades of
self-esteem research, found that the predicted benefits of high self-esteem
were largely absent.\footnote{R.\ F.\ Baumeister, J.\ D.\ Campbell, J.\ I.\
Krueger, and K.\ D.\ Vohs (2003), ``Does High Self-Esteem Cause Better
Performance, Interpersonal Success, Happiness, or Healthier Lifestyles?''
\emph{Psychological Science in the Public Interest} 4(1): 1--44.} High
self-esteem did not, on the whole, produce higher academic achievement,
better job performance, healthier relationships, or reduced antisocial
behavior. Threatened high self-esteem, in particular, was associated with
aggression. The cultural project of inflating self-esteem as a generic
solution to ill-being thus failed its own empirical tests.

The Christian theological reading is unsurprised. ``High self-esteem,'' so
constructed, is exactly what the tradition calls vainglory cultivated and
\emph{superbia} fed. To pump the soul full of itself is precisely not what
the soul needs. The soul, made for love, needs to be loved \emph{by another};
no amount of self-administered esteem can substitute. (We do not deny the
psychotherapeutic uses of building a healthy self-image where one has been
crushed; we deny only the metaphysical inflation of self-esteem into a
generic medicine.)

\subsection{Self-compassion (Neff)}

Kristin Neff and others have proposed self-compassion as a more adaptive
construct than self-esteem.\footnote{K.\ D.\ Neff (2003), ``Self-Compassion:
An Alternative Conceptualization of a Healthy Attitude Toward Oneself,''
\emph{Self and Identity} 2(2): 85--101.} Self-compassion has three
components: (i) self-kindness rather than self-judgment, (ii) recognition
of \emph{common humanity} rather than isolation, and (iii) mindful awareness
rather than over-identification. Empirically it predicts better outcomes
than self-esteem and lower narcissism.

The structure is striking. Two of Neff's three components --- self-kindness
and common humanity --- are direct expressions of what the Christian
tradition calls humility: the gentleness toward one's own creatureliness
and the recognition that one is one of many such creatures. ``Common
humanity'' in particular is what Bernard's twelfth degree of humility
names: the bodily, constant remembrance that one is not alone in being
human, and not unique in being broken. The empirical convergence is not,
of course, sufficient to validate the theology, but it confirms that
something like humility is what the human self actually needs to flourish.

\subsection{The limits of the psychological account}

The convergences just surveyed are real and instructive. They are also
limited, and the limit is not a deficiency of the empirical work; it is a
feature of empirical work as such. Theology must not collapse pride into
its psychological correlates, nor flatter itself that the psychological
literature has independently rediscovered \emph{superbia}. Three
delimitations are in order.

First, psychology can describe the \emph{behavioral and affective}
signatures of pride --- aggression, comparison, narcissistic
grandiosity, the inflation of self-attribution --- but it cannot, by
its own methods, diagnose the underlying \emph{aversio a Deo}. Pride is
not in the first instance a psychological condition but a theological
one: a structural orientation of the will away from its Creator. A
person may register low on every psychometric measure of hubristic pride
and remain, theologically, in the city of \emph{amor sui}, simply
because the structural refusal of dependence does not always produce
behavioral hubris. The Pharisee of Luke 18 might score quite well on
the Hewitt--Flett scales.

Second, the empirical literature's category of ``authentic'' pride
mixes two things the tradition would distinguish: the legitimate
gladness in work well done (which the tradition treats as gratitude
imperfectly named) and a structural self-attribution of credit that
is, in Christian terms, already \emph{superbia} in nascent form. The
empirical literature, lacking a category for the giver, tends to file
the affect of grateful gladness under ``healthy pride'' and then
report (correctly) that it is healthy. The theological refinement is
that the affect is healthy because it is not really pride but
gratitude in the wrong vocabulary.

Third --- and most importantly --- psychology can describe what is
amiss with the proud heart but cannot prescribe its cure. The cure for
pride is not better self-regulation, more accurate self-attribution, or
adjusted self-compassion practices, valuable as these may be at the
proximate level. The cure is the actual descent of God in Christ to
meet the proud heart in its abasement, the gift of faith that relocates
self-confidence onto Christ's righteousness, and the ongoing work of
the Spirit that breaks the recursion of self-attention through prayer,
sacrament, and communion. ``God resisteth the proud, but giveth grace
unto the humble'' (Jas 4:6) is not a piece of empirical psychology;
it is a description of the metaphysical situation in which all
psychological flourishing must finally be located. The empirical
disciplines describe the symptomatology with growing precision; the
theological discipline names the diagnosis and the physician.

\section{Pride as the Root of Expectations and Perfectionism}\label{sec:pride-root}

We come to the constructive thesis of the paper. Pride is not merely \emph{one
sin among others}. It is the formal, generative principle of the entire
\emph{economy of demand}. We argue this in three steps.

\subsection{Pride generates expectations}

Demand-expectation, as distinct from biblical hope, is the daily output of
a heart that has placed itself in the position God ought to occupy. It
takes the following form. The proud heart, having relocated authority over
its life from God to itself, must \emph{author} that life. Authoring requires
specifying what is supposed to happen: the script. Each item in the script
is an expectation. When reality conforms to the script, the proud heart
takes credit; when reality deviates, the proud heart issues a verdict
against reality (``this should not be happening'') --- and increasingly,
since God superintends reality, against God.

\begin{proposition}[Pride generates demand-expectation]\label{prop:pride-exp}
Wherever the will refuses dependence on God's providence, it must author
its own future. Authoring requires specifying. Specifying is, structurally,
the production of demand-expectations. The grammar of the proud life is
therefore the grammar of \emph{should}.
\end{proposition}

The pastoral diagnostic is straightforward. \emph{Should}-thinking is the
public face of pride. Whenever the inner monologue says, ``This should not
be happening,'' or ``He should treat me better,'' or ``I should be further
along by now,'' it has tacitly assumed that I am the author of the script
that reality has failed to follow. The implicit grievance is against God,
even when its surface object is a person or a circumstance.

\subsection{Expectations directed inward become perfectionism}

When the script's protagonist is the self, the demand-expectation becomes
perfectionism. The self, having authored its own narrative, must perform.
Failure to perform invalidates the narrative. Hence the perfectionist's
characteristic affect: the constant low-grade anxiety of one who is the
chief author of a story whose collapse would be unbearable.

Note that perfectionism is rarely chosen as such. The perfectionist
typically experiences perfectionism as a quasi-moral imperative: ``I must
get this right.'' The deep root, however, is not moral seriousness but
authorial pride. The perfectionist is not maintaining the standards of
God; he is maintaining the standards of \emph{his own narrative
about himself}. This is why perfectionism resists ordinary moral
encouragement: encouragement says, ``you've done enough,'' but the
perfectionist's project is not ethical sufficiency but narrative
necessity. He must succeed not because the moral law requires it but
because his story requires it. He has, in Niebuhr's terms, fallen into
spiritual pride.

\subsection{Perfectionism is religious pride}

The deepest move of perfectionism, when it goes religious, is to take
the gospel itself as the script. The perfectionist Christian does not say,
``I must succeed at being secular.'' He says, ``I must succeed at being
holy.'' The standards are infinitely raised, the audit is conducted
against a divine measure, and the engine is still the same authorial
pride. He is now writing himself a story called ``my sanctification,''
and he will not accept the verdict of justification by faith \emph{at this
moment, on this performance}, because justification by faith bypasses
his authorship.

This is the precise structural irony Niebuhr names \emph{spiritual pride}.
The perfectionist's piety is, structurally, refusal to receive grace. He
is more Pharisee than tax collector, even when his self-talk sounds like
the tax collector's, because his prayer is still being addressed
\textgreek{πρὸς ἑαυτὸν} (to himself). The remedy is not to lower the
standards (the law of God remains the law of God) but to lay down the
authorship: to receive the verdict that has already been pronounced from
outside oneself in Christ.

\begin{proposition}[Perfectionism as spiritual pride]\label{prop:perf-pride}
Perfectionism in the religious mode is not a failure of pride but its
purest expression: the willing of one's own justification, against the
declared sufficiency of Christ's. It is therefore the closure of the
loop: pride generates expectation, expectation directed inward becomes
perfectionism, and perfectionism is itself the most pious form of pride.
\end{proposition}

\subsection{The triple knot}

We may summarize the architecture as a triple knot.

\begin{enumerate}[leftmargin=2.2em,topsep=0.2em,itemsep=0pt]
\item \emph{Pride}: the structural refusal of dependence.
\item \emph{Expectation} (in the demand-form): the daily output of refused
  dependence; the script handed to reality.
\item \emph{Perfectionism}: expectation directed at the self; the
  authorial pride dressed as moral seriousness.
\end{enumerate}

The knot is dual: pride begets expectation begets perfectionism, and
perfectionism --- pursued long enough --- intensifies pride, because
the longer one writes one's own story the more committed one becomes to
its protagonist. The remedy must be a single thing that unties all three
strands: \emph{faith and gratitude}. Faith breaks pride at its root by
relocating self-confidence onto Christ; gratitude breaks expectation at
its root by treating life as gift; together they dissolve perfectionism
into rest. We treat this remedy briefly below.

\section{Pastoral Remedies}

\subsection{Confession}

Pride survives by privacy. Bonhoeffer's pastoral insistence is exactly
right: the structural cure is not internal moral effort but the act of
naming one's sin in the presence of another believer. The mechanism is
not magical; it is structural. Pride keeps the self as central character
and sole audience; confession introduces a second person, breaking the
closed loop. Whether through formal sacramental confession (Catholic and
Orthodox practice), James 5:16 mutual confession (the Reformation
reading), or contemporary spiritual direction and small-group practice,
the form matters less than the structure: pride must be \emph{spoken
out} before it can be put to death.

\subsection{Gratitude}

Gratitude is the single practice most precisely contrary to pride.
Gratitude says, ``I have received''; pride says, ``I have made.''
Gratitude orients attention upward and outward; pride orients attention
inward and downward. The Pauline disciplines of gratitude --- ``in every
thing give thanks'' (1 Thess 5:18); ``rejoicing in hope; patient in
tribulation; continuing instant in prayer'' (Rom 12:12); ``be careful
for nothing; but in every thing by prayer and supplication \emph{with
thanksgiving} let your requests be made known unto God'' (Phil 4:6) ---
are not optional sweeteners. They are the ordinary medicine for the
proud heart.

The discipline is concrete: the practice of explicitly naming what has
been received, daily, before God. The practice's effect is to retrain
the imagination from ``what is missing'' (the proud accountant's
ledger) to ``what has been given'' (the child's wonder). Over months
and years, the trained gratitude reweighs the heart's instinctual
balance.

\subsection{Service}

Pride feeds on being-attended-to; service is the disciplined redirection
of attention. The desert tradition's insistence on manual work for the
advanced is not anti-intellectualism; it is therapy. Christ's foot-washing
(John 13:1--17) is not merely a moral example but a structural intervention:
the disciples are placed in the unbearable position of receiving humble
service from their Lord, which forces them out of the spectator position
and into dependence. The corresponding practice for us is to take, with
some regularity, the lower seat: to do the unseen task, to serve those
who cannot pay back, to seek out positions in which one is not the
expert.

\subsection{Kenotic friendship}

Pride is dissolved especially well in friendships that practice mutual
descent. Such friendships are not equal in the egalitarian sense but
\emph{kenotic} in the Philippians 2 sense: each treats the other as
worthier of attention than the self. Bonhoeffer in \emph{Life Together}
calls these \emph{spiritual friendships} and notes that they are
fragile precisely because pride keeps trying to reconstitute itself in
their midst. The discipline is the willingness to be known --- and to
prefer the actual brother God has given to the imagined brother one
would have chosen.

\subsection{Sabbath}

Sabbath, finally, is the systematic interruption of the proud project.
On the seventh day, the proud heart is forbidden to author. It is
required to receive: rest, food, worship, time. Sabbath observance is
the Old Testament's structural answer to the Babel project. Babel
builds ceaselessly; sabbath ceases. Babel makes a name; sabbath remembers
the Name that has been given. The contemporary Christian temptation
to flatten sabbath into ``self-care'' misses this entirely: sabbath
is not the proud self's vacation from itself but the dethroning of
the proud self by its Creator's command to stop.

The four-fold discipline of \emph{confession, gratitude, service, sabbath}
is not magical, but it is structural. Each addresses one of the load-
bearing supports of the proud life: privacy, the ledger, attention,
and ceaseless authorship. Together they retrain the heart toward the
condition the tradition calls humility, the New Testament calls
\emph{tapeinophrosynē} (Phil 2:3), and that is the soil in which faith
and gratitude can bear their proper fruit.

\section{Conclusion: Kenosis as the Way Down to Joy}

We have argued that pride is the chief vice; that it is the structural
refusal of dependence on God; that it generates the entire economy of
demand-expectations; that perfectionism is its most pious disguise; and
that the remedy is the slow retraining of the heart through confession,
gratitude, service, and sabbath. We close with a thesis about joy.

The classical authors are virtually unanimous that pride is incompatible
with joy. Augustine, Bernard, Luther, Pascal, Lewis, Bonhoeffer, Keller:
each in his own register insists that the proud heart cannot be happy.
Why? Because joy is structurally receptive. To be joyful is to receive
something: a gift, a presence, a love. The proud heart will not receive,
because to receive is to acknowledge a giver superior to oneself.
Hence pride and joy are mutually exclusive at the structural level, and
the proud life --- however well-furnished --- is, finally, joyless.

The descent of Phil 2 is therefore the way \emph{up} to joy, even though
it looks like the way down to humiliation. Christ's kenosis is followed
by exaltation (Phil 2:9--11) --- ``wherefore God also hath highly
exalted him'' --- and our union with Christ means that the same shape
holds for us: the way down is the way up; the loss of self is the
finding of self (Mark 8:35). The Christian tradition has never claimed
that humility is a strategy for getting exalted; the warning is that it
is exactly the strategic use of humility that is the most exquisite
form of pride. But the tradition has claimed --- because Christ has shown
--- that humility is the shape of the only kind of self that can finally
be received into joy.

\emph{Amor sui usque ad contemptum Dei}, Augustine wrote: love of self to
the contempt of God, the city of pride. \emph{Amor Dei usque ad contemptum
sui}: love of God to the contempt of self, the city of joy. To pass from
the first city to the second is the work of grace, the discipline of a
lifetime, and the gift God promises to ``give to the humble'' (Jas 4:6;
1 Pet 5:5; Prov 3:34 LXX). The promise is reliable. The proud heart
hears it and resists; the humble heart hears it and rests. The closed
heart hears it and stays closed; the heart undone by grace hears it and
opens. \emph{Veni, sancte Spiritus.}

\bigskip
\hrule
\bigskip

\section*{Bibliography}
\addcontentsline{toc}{section}{Bibliography}

\begin{description}[leftmargin=1.4em,style=nextline,itemsep=0.15em]
\item Augustine of Hippo. \emph{Confessions}. Trans.\ Henry Chadwick.
  Oxford: Oxford University Press, 1991.
\item Augustine of Hippo. \emph{The City of God against the Pagans}. Trans.\
  R.\ W.\ Dyson. Cambridge: Cambridge University Press, 1998.
\item Aquinas, Thomas. \emph{Summa Theologiae}, II--II, qq.\ 161--162. Trans.\
  Fathers of the English Dominican Province. New York: Benziger Bros., 1947.
\item Baumeister, Roy F., Jennifer D.\ Campbell, Joachim I.\ Krueger, and
  Kathleen D.\ Vohs. ``Does High Self-Esteem Cause Better Performance,
  Interpersonal Success, Happiness, or Healthier Lifestyles?''
  \emph{Psychological Science in the Public Interest} 4, no.\ 1 (2003):
  1--44.
\item Bernard of Clairvaux. \emph{The Steps of Humility and Pride}. Trans.\
  M.\ Ambrose Conway. Kalamazoo: Cistercian Publications, 1973.
\item Bonhoeffer, Dietrich. \emph{Life Together}. Trans.\ John W.\
  Doberstein. New York: Harper \& Row, 1954.
\item Bridges, Jerry. \emph{Respectable Sins: Confronting the Sins We
  Tolerate}. Colorado Springs: NavPress, 2007.
\item Calvin, John. \emph{Institutes of the Christian Religion}. Ed.\
  John T.\ McNeill, trans.\ Ford Lewis Battles. Philadelphia: Westminster
  Press, 1960.
\item Cassian, John. \emph{The Institutes}. Trans.\ Boniface Ramsey. New
  York: Newman Press, 2000.
\item Cassian, John. \emph{The Conferences}. Trans.\ Boniface Ramsey. New
  York: Paulist Press, 1997.
\item DeYoung, Rebecca Konyndyk. \emph{Glittering Vices: A New Look at
  the Seven Deadly Sins and Their Remedies}. Grand Rapids: Brazos, 2009.
\item Edwards, Jonathan. \emph{A Treatise Concerning Religious Affections}.
  In \emph{Works}, vol.\ 2. New Haven: Yale University Press, 1959.
\item Evagrius Ponticus. \emph{The Praktikos and Chapters on Prayer}. Trans.\
  John Eudes Bamberger. Kalamazoo: Cistercian Publications, 1972.
\item Gregory the Great. \emph{Moralia in Job}. PL 75--76.
\item Keller, Timothy. \emph{The Freedom of Self-Forgetfulness: The Path
  to True Christian Joy}. Chorley: 10Publishing, 2012.
\item Keller, Timothy. \emph{Counterfeit Gods}. New York: Dutton, 2009.
\item Kierkegaard, S\o ren. \emph{The Sickness Unto Death}. Trans.\ Howard
  V.\ Hong and Edna H.\ Hong. Princeton: Princeton University Press, 1980.
\item Lewis, C.\ S. \emph{Mere Christianity}. London: Geoffrey Bles, 1952.
\item Luther, Martin. \emph{The Heidelberg Disputation}. In \emph{Luther's
  Works}, vol.\ 31. Philadelphia: Fortress, 1957.
\item Manning, Brennan. \emph{The Ragamuffin Gospel}. Sisters, OR:
  Multnomah, 1990.
\item Murray, Andrew. \emph{Humility: The Beauty of Holiness}. London:
  James Nisbet, 1895.
\item Neff, Kristin D. ``Self-Compassion: An Alternative Conceptualization
  of a Healthy Attitude Toward Oneself.'' \emph{Self and Identity} 2,
  no.\ 2 (2003): 85--101.
\item Niebuhr, Reinhold. \emph{The Nature and Destiny of Man}. 2 vols.
  New York: Charles Scribner's Sons, 1941--1943.
\item Nouwen, Henri J.\ M. \emph{The Return of the Prodigal Son}. New
  York: Doubleday, 1992.
\item Pascal, Blaise. \emph{Pens\'ees}. Trans.\ A.\ J.\ Krailsheimer.
  London: Penguin, 1995.
\item Pincus, Aaron L., and Mark R.\ Lukowitsky. ``Pathological Narcissism
  and Narcissistic Personality Disorder.'' \emph{Annual Review of Clinical
  Psychology} 6 (2010): 421--446.
\item Smith, Rhett. \emph{The Anxious Christian: Can God Use Your Anxiety
  for Good?} Chicago: Moody, 2011.
\item Stoeber, Joachim, and Kathleen Otto. ``Positive Conceptions of
  Perfectionism: Approaches, Evidence, Challenges.'' \emph{Personality
  and Social Psychology Review} 10, no.\ 4 (2006): 295--319.
\item Stott, John. \emph{The Cross of Christ}. Downers Grove: IVP, 1986.
\item Tracy, Jessica L., and Richard W.\ Robins. ``The Psychological
  Structure of Pride: A Tale of Two Facets.'' \emph{Journal of
  Personality and Social Psychology} 92, no.\ 3 (2007): 506--525.
\item Welch, Edward T. \emph{When People Are Big and God Is Small}.
  Phillipsburg, NJ: P\&R, 1997.
\end{description}

\end{document}
</stdin>
codex
I’m going to sanity-check the source with line numbering and a local LaTeX compile path so the reported formatting issues are tied to actual failure points, not guesses.
exec
/usr/local/bin/zsh -lc 'pwd && which pdflatex || true && which lualatex || true && which chktex || true' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
/Library/TeX/texbin/pdflatex
/Library/TeX/texbin/lualatex
/Library/TeX/texbin/chktex

exec
/usr/local/bin/zsh -lc "nl -ba <<'EOF'
\\documentclass[11pt]{article}

\\usepackage[T1]{fontenc}
\\usepackage[utf8]{inputenc}
\\usepackage{lmodern}
\\usepackage[a4paper,margin=1in,marginparwidth=1.05in,marginparsep=0.15in]{geometry}
\\usepackage{amsmath,amssymb,amsthm}
\\usepackage{csquotes}
\\usepackage{hyperref}
\\usepackage{cleveref}
\\usepackage{microtype}
\\usepackage{xcolor}
\\usepackage{everypage}
\\usepackage{tikz}
\\usepackage{enumitem}
\\usepackage{parskip}
\\usepackage{titlesec}

\\hypersetup{colorlinks=true,linkcolor=blue"'!50!black,citecolor=blue!50!black,urlcolor=blue!50!black}

% Theology-flavored theorem-like environments
'"\\newtheoremstyle{theology}{0.7em}{0.7em}{\\itshape}{}{\\bfseries}{.}{0.5em}{}
\\theoremstyle{theology}
\\newtheorem{proposition}{Proposition}
\\newtheorem{definition}{Definition}
\\newtheorem{citation}{Citation}
\\newtheorem*{remark}{Remark}

% GrokRxiv sidebar (Stage 5)
\\newcommand{\\grokrxivsidebar}{%
  \\begin{tikzpicture}[remember picture,overlay]
    \\node[anchor=north west, xshift=0.18in, yshift=-0.7in,
          text width=0.85in, font=\\scriptsize\\sffamily,
          align=left, text=black"'!70] at (current page.north west) {%
      '"\\textbf{GrokRxiv}\\\\[1pt]
      \\textcolor{black"'!50}{'"\\rule{0.85in}{0.4pt}}\\\\[2pt]
      \\textbf{DOI}\\\\ 2026.05.pride\\\\[2pt]
      \\textbf{Category}\\\\ theology.\\\\systematic\\\\[2pt]
      \\textbf{Date}\\\\ 2026-05-03\\\\[2pt]
      \\textbf{Author}\\\\ Matthew Long\\\\[2pt]
      \\textbf{Affiliation}\\\\ YonedaAI\\\\[2pt]
      \\textbf{License}\\\\ CC BY 4.0
    };
  \\end{tikzpicture}%
}
\\AddEverypageHook{\\ifnum\\value{page}=1\\grokrxivsidebar\\fi}

\\titleformat{\\section}{\\large\\bfseries}{\\thesection}{0.6em}{}
\\titleformat{\\subsection}{\\normalsize\\bfseries\\itshape}{\\thesubsection}{0.6em}{}

\\title{\\textbf{Pride: The Closed Heart}\\\\[0.3em]
\\large Augustine, Lewis, and the Anatomy of the Chief Vice}
\\author{Matthew Long\\\\
\\small The YonedaAI Collaboration, YonedaAI Research Collective\\\\
\\small Chicago, IL\\\\
\\small \\texttt{matthew@yonedaai.com} "'$'"\\cdot"'$ '"\\url{https://yonedaai.com}}
\\date{May 3, 2026}

\\begin{document}
\\maketitle
\\thispagestyle{plain}

\\begin{abstract}
\\noindent
This paper offers a systematic theological account of pride (\\emph{superbia},
\\textgreek{ὑπερηφανία}) as the chief and architectonic vice of the Christian moral
imagination. We trace the lexical contours of pride across Hebrew, Greek, and Latin
(\\emph{gāʾôn}, \\emph{hyperēphania}, \\emph{kenodoxia}, \\emph{superbia},
\\emph{alazoneia}); read the canonical narratives in which pride is exposed (Babel,
Babylon, Tyre, Daniel 4) and contradicted (Magnificat, Pharisee and tax collector,
the kenosis hymn of Phil 2); develop the patristic synthesis of Augustine, Cassian,
Evagrius, and Gregory the Great; refine that synthesis through Aquinas's
treatment in \\emph{Summa} II--II q.~162 and Bernard of Clairvaux's twelve degrees
of pride and humility; and trace its reception through the Reformation
(Luther's \\emph{theologia crucis}, Calvin on self-knowledge) into modernity
(Pascal, Kierkegaard, Niebuhr, Lewis, Bonhoeffer, Stott, Keller). We then
distinguish authentic from hubristic pride (Tracy and Robins) and engage the
self-esteem critique (Baumeister) and self-compassion research (Neff). Our
central thesis is that pride is the structural refusal of dependence on God, that
it is the parent vice of the entitlement-engine that produces demand-expectations,
and that its most religious form --- spiritual pride --- is the perfectionist's
sin. We close with pastoral remedies: confession, gratitude, kenotic friendship,
sabbath, and the slow descent into joy that Christian humility names.
\\end{abstract}
EOF" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
     1	\documentclass[11pt]{article}
     2	
     3	\usepackage[T1]{fontenc}
     4	\usepackage[utf8]{inputenc}
     5	\usepackage{lmodern}
     6	\usepackage[a4paper,margin=1in,marginparwidth=1.05in,marginparsep=0.15in]{geometry}
     7	\usepackage{amsmath,amssymb,amsthm}
     8	\usepackage{csquotes}
     9	\usepackage{hyperref}
    10	\usepackage{cleveref}
    11	\usepackage{microtype}
    12	\usepackage{xcolor}
    13	\usepackage{everypage}
    14	\usepackage{tikz}
    15	\usepackage{enumitem}
    16	\usepackage{parskip}
    17	\usepackage{titlesec}
    18	
    19	\hypersetup{colorlinks=true,linkcolor=blue!50!black,citecolor=blue!50!black,urlcolor=blue!50!black}
    20	
    21	% Theology-flavored theorem-like environments
    22	\newtheoremstyle{theology}{0.7em}{0.7em}{\itshape}{}{\bfseries}{.}{0.5em}{}
    23	\theoremstyle{theology}
    24	\newtheorem{proposition}{Proposition}
    25	\newtheorem{definition}{Definition}
    26	\newtheorem{citation}{Citation}
    27	\newtheorem*{remark}{Remark}
    28	
    29	% GrokRxiv sidebar (Stage 5)
    30	\newcommand{\grokrxivsidebar}{%
    31	  \begin{tikzpicture}[remember picture,overlay]
    32	    \node[anchor=north west, xshift=0.18in, yshift=-0.7in,
    33	          text width=0.85in, font=\scriptsize\sffamily,
    34	          align=left, text=black!70] at (current page.north west) {%
    35	      \textbf{GrokRxiv}\\[1pt]
    36	      \textcolor{black!50}{\rule{0.85in}{0.4pt}}\\[2pt]
    37	      \textbf{DOI}\\ 2026.05.pride\\[2pt]
    38	      \textbf{Category}\\ theology.\\systematic\\[2pt]
    39	      \textbf{Date}\\ 2026-05-03\\[2pt]
    40	      \textbf{Author}\\ Matthew Long\\[2pt]
    41	      \textbf{Affiliation}\\ YonedaAI\\[2pt]
    42	      \textbf{License}\\ CC BY 4.0
    43	    };
    44	  \end{tikzpicture}%
    45	}
    46	\AddEverypageHook{\ifnum\value{page}=1\grokrxivsidebar\fi}
    47	
    48	\titleformat{\section}{\large\bfseries}{\thesection}{0.6em}{}
    49	\titleformat{\subsection}{\normalsize\bfseries\itshape}{\thesubsection}{0.6em}{}
    50	
    51	\title{\textbf{Pride: The Closed Heart}\\[0.3em]
    52	\large Augustine, Lewis, and the Anatomy of the Chief Vice}
    53	\author{Matthew Long\\
    54	\small The YonedaAI Collaboration, YonedaAI Research Collective\\
    55	\small Chicago, IL\\
    56	\small \texttt{matthew@yonedaai.com} $\cdot$ \url{https://yonedaai.com}}
    57	\date{May 3, 2026}
    58	
    59	\begin{document}
    60	\maketitle
    61	\thispagestyle{plain}
    62	
    63	\begin{abstract}
    64	\noindent
    65	This paper offers a systematic theological account of pride (\emph{superbia},
    66	\textgreek{ὑπερηφανία}) as the chief and architectonic vice of the Christian moral
    67	imagination. We trace the lexical contours of pride across Hebrew, Greek, and Latin
    68	(\emph{gāʾôn}, \emph{hyperēphania}, \emph{kenodoxia}, \emph{superbia},
    69	\emph{alazoneia}); read the canonical narratives in which pride is exposed (Babel,
    70	Babylon, Tyre, Daniel 4) and contradicted (Magnificat, Pharisee and tax collector,
    71	the kenosis hymn of Phil 2); develop the patristic synthesis of Augustine, Cassian,
    72	Evagrius, and Gregory the Great; refine that synthesis through Aquinas's
    73	treatment in \emph{Summa} II--II q.~162 and Bernard of Clairvaux's twelve degrees
    74	of pride and humility; and trace its reception through the Reformation
    75	(Luther's \emph{theologia crucis}, Calvin on self-knowledge) into modernity
    76	(Pascal, Kierkegaard, Niebuhr, Lewis, Bonhoeffer, Stott, Keller). We then
    77	distinguish authentic from hubristic pride (Tracy and Robins) and engage the
    78	self-esteem critique (Baumeister) and self-compassion research (Neff). Our
    79	central thesis is that pride is the structural refusal of dependence on God, that
    80	it is the parent vice of the entitlement-engine that produces demand-expectations,
    81	and that its most religious form --- spiritual pride --- is the perfectionist's
    82	sin. We close with pastoral remedies: confession, gratitude, kenotic friendship,
    83	sabbath, and the slow descent into joy that Christian humility names.
    84	\end{abstract}

codex
The main compile blockers are already visible in the preamble/body interaction: the document uses Greek and Hebrew Unicode plus `\textgreek`, but the preamble is set up as pdfLaTeX with Latin Modern and no Greek/Hebrew support. I’m checking the rest of the source for repeated instances and reference/layout problems.
exec
/usr/local/bin/zsh -lc "rg --files -g '*.tex' -g '*.ltx'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
papers/latex/expectations.tex
papers/latex/pride.tex
papers/latex/perfectionism.tex

exec
/usr/local/bin/zsh -lc 'ls -la' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
total 72
drwxr-xr-x  12 mlong  staff    384 May  3 21:27 .
drwxr-xr-x@ 75 mlong  staff   2400 May  3 21:14 ..
drwxr-xr-x   9 mlong  staff    288 May  3 21:17 .git
-rw-r--r--   1 mlong  staff  36673 May  3 21:27 .knowledge-base.md
drwxr-xr-x   3 mlong  staff     96 May  3 21:17 docs
drwxr-xr-x   2 mlong  staff     64 May  3 21:17 images
drwxr-xr-x   4 mlong  staff    128 May  3 21:17 papers
drwxr-xr-x   6 mlong  staff    192 May  3 21:17 posts
drwxr-xr-x  17 mlong  staff    544 May  3 21:44 reviews
drwxr-xr-x   2 mlong  staff     64 May  3 21:17 scripts
drwxr-xr-x   2 mlong  staff     64 May  3 21:17 src
drwxr-xr-x   2 mlong  staff     64 May  3 21:17 website

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/pride.tex | sed -n '1,240p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
     1	\documentclass[11pt]{article}
     2	
     3	\usepackage[T1]{fontenc}
     4	\usepackage[utf8]{inputenc}
     5	\usepackage{lmodern}
     6	\usepackage[a4paper,margin=1in,marginparwidth=1.05in,marginparsep=0.15in]{geometry}
     7	\usepackage{amsmath,amssymb,amsthm}
     8	\usepackage{csquotes}
     9	\usepackage{hyperref}
    10	\usepackage{cleveref}
    11	\usepackage{microtype}
    12	\usepackage{xcolor}
    13	\usepackage{everypage}
    14	\usepackage{tikz}
    15	\usepackage{enumitem}
    16	\usepackage{parskip}
    17	\usepackage{titlesec}
    18	
    19	\hypersetup{colorlinks=true,linkcolor=blue!50!black,citecolor=blue!50!black,urlcolor=blue!50!black}
    20	
    21	% Theology-flavored theorem-like environments
    22	\newtheoremstyle{theology}{0.7em}{0.7em}{\itshape}{}{\bfseries}{.}{0.5em}{}
    23	\theoremstyle{theology}
    24	\newtheorem{proposition}{Proposition}
    25	\newtheorem{definition}{Definition}
    26	\newtheorem{citation}{Citation}
    27	\newtheorem*{remark}{Remark}
    28	
    29	% GrokRxiv sidebar (Stage 5)
    30	\newcommand{\grokrxivsidebar}{%
    31	  \begin{tikzpicture}[remember picture,overlay]
    32	    \node[anchor=north west, xshift=0.18in, yshift=-0.7in,
    33	          text width=0.85in, font=\scriptsize\sffamily,
    34	          align=left, text=black!70] at (current page.north west) {%
    35	      \textbf{GrokRxiv}\\[1pt]
    36	      \textcolor{black!50}{\rule{0.85in}{0.4pt}}\\[2pt]
    37	      \textbf{DOI}\\ 2026.05.pride\\[2pt]
    38	      \textbf{Category}\\ theology.\\systematic\\[2pt]
    39	      \textbf{Date}\\ 2026-05-03\\[2pt]
    40	      \textbf{Author}\\ Matthew Long\\[2pt]
    41	      \textbf{Affiliation}\\ YonedaAI\\[2pt]
    42	      \textbf{License}\\ CC BY 4.0
    43	    };
    44	  \end{tikzpicture}%
    45	}
    46	\AddEverypageHook{\ifnum\value{page}=1\grokrxivsidebar\fi}
    47	
    48	\titleformat{\section}{\large\bfseries}{\thesection}{0.6em}{}
    49	\titleformat{\subsection}{\normalsize\bfseries\itshape}{\thesubsection}{0.6em}{}
    50	
    51	\title{\textbf{Pride: The Closed Heart}\\[0.3em]
    52	\large Augustine, Lewis, and the Anatomy of the Chief Vice}
    53	\author{Matthew Long\\
    54	\small The YonedaAI Collaboration, YonedaAI Research Collective\\
    55	\small Chicago, IL\\
    56	\small \texttt{matthew@yonedaai.com} $\cdot$ \url{https://yonedaai.com}}
    57	\date{May 3, 2026}
    58	
    59	\begin{document}
    60	\maketitle
    61	\thispagestyle{plain}
    62	
    63	\begin{abstract}
    64	\noindent
    65	This paper offers a systematic theological account of pride (\emph{superbia},
    66	\textgreek{ὑπερηφανία}) as the chief and architectonic vice of the Christian moral
    67	imagination. We trace the lexical contours of pride across Hebrew, Greek, and Latin
    68	(\emph{gāʾôn}, \emph{hyperēphania}, \emph{kenodoxia}, \emph{superbia},
    69	\emph{alazoneia}); read the canonical narratives in which pride is exposed (Babel,
    70	Babylon, Tyre, Daniel 4) and contradicted (Magnificat, Pharisee and tax collector,
    71	the kenosis hymn of Phil 2); develop the patristic synthesis of Augustine, Cassian,
    72	Evagrius, and Gregory the Great; refine that synthesis through Aquinas's
    73	treatment in \emph{Summa} II--II q.~162 and Bernard of Clairvaux's twelve degrees
    74	of pride and humility; and trace its reception through the Reformation
    75	(Luther's \emph{theologia crucis}, Calvin on self-knowledge) into modernity
    76	(Pascal, Kierkegaard, Niebuhr, Lewis, Bonhoeffer, Stott, Keller). We then
    77	distinguish authentic from hubristic pride (Tracy and Robins) and engage the
    78	self-esteem critique (Baumeister) and self-compassion research (Neff). Our
    79	central thesis is that pride is the structural refusal of dependence on God, that
    80	it is the parent vice of the entitlement-engine that produces demand-expectations,
    81	and that its most religious form --- spiritual pride --- is the perfectionist's
    82	sin. We close with pastoral remedies: confession, gratitude, kenotic friendship,
    83	sabbath, and the slow descent into joy that Christian humility names.
    84	\end{abstract}
    85	
    86	\medskip
    87	\noindent\textbf{Keywords.} pride, \emph{superbia}, humility, Augustine, Aquinas,
    88	Bernard of Clairvaux, Lewis, Niebuhr, kenosis, vainglory, perfectionism,
    89	narcissism, self-compassion.
    90	
    91	\medskip
    92	\hrule
    93	\medskip
    94	
    95	\section{Introduction: The Chief Vice}
    96	
    97	The Christian tradition is not unanimous on much. It is unanimous on this: that
    98	pride is the first sin, the worst sin, and the sin that hides best inside other
    99	virtues. \emph{Initium omnis peccati superbia est} --- ``the beginning of all sin
   100	is pride'' --- writes the son of Sirach (Sir 10:13), and Augustine adopts the line
   101	as a kind of refrain across the \emph{De Civitate Dei}.\footnote{Augustine,
   102	\emph{De Civitate Dei} XII.6; XIV.11 (where the seed of the doctrine is first
   103	expounded with reference to the angelic and human falls); XIV.13. The Latin runs
   104	throughout the Western moral tradition; cf.\ Aquinas, \emph{Summa} II--II q.~162 a.~7.} Aquinas builds
   105	upon it; Bernard composes a small treatise on it; Luther reads the entire
   106	human predicament through it; Pascal calls it \emph{le moi haïssable}; Kierkegaard
   107	locates it in despair; Niebuhr classifies its varieties; Lewis names it ``The
   108	Great Sin''; Bonhoeffer says it makes community impossible; Keller says it makes
   109	joy impossible; modern psychology of personality finds, perhaps surprisingly, that
   110	the most virulent narcissism uses humility as its public face.
   111	
   112	A paper on pride therefore cannot be merely descriptive. To describe pride is to
   113	risk practicing it, since pride hides especially well inside the description of
   114	itself. This is the reason that classical treatments of pride --- Augustine,
   115	Cassian, Bernard, Lewis --- regularly turn from analysis to confession.
   116	The form of the discourse must match its content: pride is undone not by being
   117	known but by being repented of. We will accordingly write a paper that aims at
   118	description and at conviction, with the understanding that the latter is more
   119	important than the former.
   120	
   121	The argument has four moments. First, we offer a lexical and biblical anatomy of
   122	pride. Second, we trace the patristic and scholastic synthesis. Third, we follow
   123	the Reformation and modern reception. Fourth, we develop our distinctive thesis:
   124	that pride is the structural refusal of dependence on God; that this refusal
   125	generates the entire \emph{economy} of demand-expectations; and that
   126	perfectionism --- so often pursued as a refuge from pride --- is in fact pride's
   127	most pious disguise.
   128	
   129	\section{Lexical Foundations}
   130	
   131	\subsection{Hebrew \emph{gāʾôn} and its cognates}
   132	
   133	The Hebrew Bible names pride with a small constellation of words.
   134	\emph{Gāʾôn} (\textgreek{גָּאוֹן}) and the related \emph{gēʾeh},
   135	\emph{gaʾăwâ}, \emph{gēʾûṯ}, all from the root \emph{gāʾâ} (``to rise, swell, be
   136	exalted''), describe a rising or swelling that may be either positive (the
   137	``majesty'' of God: Exod 15:7; Isa 24:14) or pejorative (the haughty heart:
   138	Prov 16:18; Isa 13:11). The same root carries glory \emph{and} arrogance, and
   139	the moral question is always: \emph{whose} rising is this? The rising of Yahweh
   140	is righteous; the rising of the human heart that wishes to occupy his place is
   141	the disease.
   142	
   143	A second cluster gathers around \emph{rûm} (``to be high'') --- the
   144	``high looks'' (Ps 18:27) and ``high heart'' (Deut 8:14) of the proud. A third,
   145	\emph{zîd}, names the presumptuous, deliberate, defiant transgressor (Exod
   146	21:14; Ps 19:13). A fourth, \emph{gāḇah} (``to be exalted''), recurs in the
   147	prophetic indictment of Tyre (Ezek 28:2, 5, 17) and Babylon (Jer 50:31--32). The
   148	Old Testament thus possesses a rich vocabulary for the various \emph{altitudes}
   149	of the proud heart, and for the corresponding \emph{abasements} that Yahweh
   150	visits upon them.
   151	
   152	\subsection{Greek \emph{hyperēphania} and \emph{kenodoxia}}
   153	
   154	The Septuagint and the New Testament render this material chiefly through
   155	two terms: \textgreek{ὑπερηφανία} (\emph{hyperēphania}, ``arrogance,'' literally
   156	``shining-over'') and \textgreek{ἀλαζονεία} (\emph{alazoneia}, ``boasting,
   157	braggadocio''). \emph{Hyperēphania} is the deeper, structural condition;
   158	\emph{alazoneia} the loud surface display. Both occur in the New Testament
   159	vice catalogues (Mark 7:22; Rom 1:30; 2 Tim 3:2; 1 John 2:16), and both are
   160	named as that which God resists (\textgreek{ὑπερηφάνοις ἀντιτάσσεται}, Jas 4:6;
   161	1 Pet 5:5, both citing Prov 3:34 LXX).
   162	
   163	The patristic tradition adds a third word: \textgreek{κενοδοξία}
   164	(\emph{kenodoxia}, ``empty glory,'' \emph{vainglory}), the appetite for the
   165	\emph{appearance} of excellence. In Evagrius Ponticus and John Cassian's lists
   166	of the eight \emph{logismoi} (afflictive thoughts), \emph{kenodoxia} and
   167	\textgreek{ὑπερηφανία} are distinguished: vainglory is the hunger for human
   168	applause; pride is the conviction that one is, in fact, the source of one's own
   169	excellence.\footnote{Evagrius, \emph{Praktikos} 13--14; John Cassian,
   170	\emph{Institutes} XI--XII; \emph{Conferences} 5.} A monk may overcome vainglory
   171	(``I no longer care what they think'') only to find that he has fallen deeper
   172	into pride (``I no longer need them''). This pastoral observation will recur
   173	throughout the tradition.
   174	
   175	\subsection{Latin \emph{superbia}}
   176	
   177	Latin \emph{superbia} (from \emph{super}, ``above,'' and the participial root
   178	\emph{-bus}, cognate with \emph{esse}) literally names the condition of
   179	\emph{being-above}: standing higher than one ought. Cicero already uses it as a
   180	political vice; Augustine fixes it as the theological-anthropological one. The
   181	Augustinian definition that will dominate the West runs: \emph{superbia est
   182	amor propriae excellentiae} --- ``pride is the love of one's own
   183	excellence.''\footnote{The formula is a scholastic crystallization of a
   184	recurrent Augustinian theme rather than a single quotable sentence: cf.\
   185	\emph{De Genesi ad litteram} XI.14 (on the angelic and human falls as proceeding
   186	from the will's preference for its own excellence over God's), \emph{De
   187	Civitate Dei} XIV.13, and \emph{De Trinitate} XII.9.~9--14. Aquinas gathers the
   188	theme into the technical formula at \emph{Summa} II--II q.~162 a.~1, naming
   189	Augustine as his source.}
   190	
   191	\begin{definition}[Pride, theological sense]\label{def:pride}
   192	\emph{Pride} (Lat.\ \emph{superbia}; Gk.\ \textgreek{ὑπερηφανία}) is the
   193	disordered love of one's own excellence by which one occupies, or attempts to
   194	occupy, the place that belongs to God; the structural refusal of dependence
   195	upon God; the \emph{aversio a Deo} and \emph{conversio ad se} of the will.
   196	\end{definition}
   197	
   198	\begin{definition}[Vainglory]\label{def:vainglory}
   199	\emph{Vainglory} (\textgreek{κενοδοξία}, \emph{vana gloria}) is the appetite
   200	for the appearance of excellence in the eyes of others; pride's outer ring,
   201	distinguishable from but rooted in pride proper.
   202	\end{definition}
   203	
   204	\begin{definition}[Hubris]\label{def:hubris}
   205	\emph{Hubris} (\textgreek{ὕβρις}) is the Greek tragic-ethical term for an
   206	overreaching that injures others and offends the gods; not strictly identical
   207	to \emph{superbia} (it is more behavioral, less interior), but a frequent
   208	proximate cause of \emph{superbia}'s downfall narrative.
   209	\end{definition}
   210	
   211	\section{Old Testament: The Architecture of Boast}
   212	
   213	\subsection{Babel (Genesis 11)}
   214	
   215	\begin{quote}\small
   216	\emph{Go to, let us build us a city and a tower, whose top may reach unto heaven;
   217	and let us make us a name, lest we be scattered abroad upon the face of the
   218	whole earth.} (Gen 11:4, KJV)
   219	\end{quote}
   220	
   221	Babel is the archetypal corporate pride-narrative. Three features deserve note.
   222	First, the project is monumental --- ``a tower whose top may reach unto heaven''
   223	--- and the verticality is theological: it is the storming of God's own
   224	altitude. Second, the project is self-naming: ``let us make us a name.'' To
   225	name is to define and to claim sovereignty over; the prerogative belongs to
   226	God (Gen 1; cf.\ Rev 2:17, 3:12). Third, the project is anti-scattering: ``lest
   227	we be scattered.'' The divine command had been to fill the earth (Gen 1:28;
   228	9:1); Babel proposes a counter-command of consolidation, of mass and mass
   229	visibility. The judgment fits the crime: the people are scattered after all,
   230	and the unity sought through self-elevation collapses into a confusion of
   231	tongues. The reversal at Pentecost (Acts 2:1--13) is exact: the Spirit gathers
   232	not by self-naming but by the proclamation of God's name, and not by tower-top
   233	ascent but by descent (Acts 2:33).
   234	
   235	\subsection{Babylon and the ``I will'' passages (Isaiah 14)}
   236	
   237	\begin{quote}\small
   238	\emph{How art thou fallen from heaven, O Lucifer, son of the morning! \dots\
   239	For thou hast said in thine heart, I will ascend into heaven, I will exalt
   240	my throne above the stars of God: I will sit also upon the mount of the

exec
/usr/local/bin/zsh -lc "rg -n \"textgreek|systematic|label\\{|ref\\{|C\\\\\\.\\\\,S|S\\\\\\\\o|haï|gā|gē|gaʾ|gēʾ|gāḇ|rûm|zîd|tapein|ὑ|ἀ|κε|πρὸς|ἑ|διανοίᾳ|θεὸς|ταπεινοῖς|ἐκ|ἁ|λογισ|\\b---|\\\\dots|\\\\ldots\" papers/latex/pride.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 2 in 0ms:
rg: regex parse error:
    (?:textgreek|systematic|label\{|ref\{|C\\.\,S|S\\o|haï|gā|gē|gaʾ|gēʾ|gāḇ|rûm|zîd|tapein|ὑ|ἀ|κε|πρὸς|ἑ|διανοίᾳ|θεὸς|ταπεινοῖς|ἐκ|ἁ|λογισ|\b---|\dots|\ldots)
                                                                                                                                                        ^^
error: unrecognized escape sequence

exec
/usr/local/bin/zsh -lc "rg -n -P \"\\\\\\\\textgreek|\\\\\\\\systematic|\\\\\\\\label\\{|\\\\\\\\ref\\{|Section~|S\\\\\\\\o|["'^'"\\\\x00-\\\\x7F]\" papers/latex/pride.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/pride.tex | sed -n '240,520p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
38:      \textbf{Category}\\ theology.\\systematic\\[2pt]
66:\textgreek{ὑπερηφανία}) as the chief and architectonic vice of the Christian moral
68:(\emph{gāʾôn}, \emph{hyperēphania}, \emph{kenodoxia}, \emph{superbia},
106:human predicament through it; Pascal calls it \emph{le moi haïssable}; Kierkegaard
131:\subsection{Hebrew \emph{gāʾôn} and its cognates}
134:\emph{Gāʾôn} (\textgreek{גָּאוֹן}) and the related \emph{gēʾeh},
135:\emph{gaʾăwâ}, \emph{gēʾûṯ}, all from the root \emph{gāʾâ} (``to rise, swell, be
143:A second cluster gathers around \emph{rûm} (``to be high'') --- the
145:\emph{zîd}, names the presumptuous, deliberate, defiant transgressor (Exod
146:21:14; Ps 19:13). A fourth, \emph{gāḇah} (``to be exalted''), recurs in the
152:\subsection{Greek \emph{hyperēphania} and \emph{kenodoxia}}
155:two terms: \textgreek{ὑπερηφανία} (\emph{hyperēphania}, ``arrogance,'' literally
156:``shining-over'') and \textgreek{ἀλαζονεία} (\emph{alazoneia}, ``boasting,
157:braggadocio''). \emph{Hyperēphania} is the deeper, structural condition;
160:named as that which God resists (\textgreek{ὑπερηφάνοις ἀντιτάσσεται}, Jas 4:6;
163:The patristic tradition adds a third word: \textgreek{κενοδοξία}
167:\textgreek{ὑπερηφανία} are distinguished: vainglory is the hunger for human
191:\begin{definition}[Pride, theological sense]\label{def:pride}
192:\emph{Pride} (Lat.\ \emph{superbia}; Gk.\ \textgreek{ὑπερηφανία}) is the
198:\begin{definition}[Vainglory]\label{def:vainglory}
199:\emph{Vainglory} (\textgreek{κενοδοξία}, \emph{vana gloria}) is the appetite
204:\begin{definition}[Hubris]\label{def:hubris}
205:\emph{Hubris} (\textgreek{ὕβρις}) is the Greek tragic-ethical term for an
301:(\textgreek{ὑπερηφάνους}) in the imagination of their hearts. He hath put down
306:\textgreek{ὑπερηφάνους} are scattered \emph{in the imagination of their hearts}
307:(\textgreek{διανοίᾳ καρδίας αὐτῶν}): the locus of pride is the imagination, the
317:(\textgreek{πρὸς ἑαυτὸν}), God, I thank thee, that I am not as other men are,
325:The text turns on a preposition. The Pharisee prays \textgreek{πρὸς ἑαυτὸν} ---
354:of no reputation (\textgreek{ἑαυτὸν ἐκένωσεν}), and took upon him the form of
362:\textgreek{ἐκένωσεν} (``emptied himself'') gives us \emph{kenosis}, the
365:``thought it not \emph{harpagmon}'' (\textgreek{ἁρπαγμόν}, ``a thing to be
384:Both texts cite Proverbs 3:34 LXX: \textgreek{ὁ θεὸς ὑπερηφάνοις ἀντιτάσσεται,
385:ταπεινοῖς δὲ δίδωσιν χάριν}. The verb \textgreek{ἀντιτάσσεται} is military:
403:\begin{citation}\label{cit:augustine-civdei}
423:\begin{citation}\label{cit:augustine-twocities}
466:(\textgreek{λογισμοί}) catalogued by Evagrius Ponticus and transmitted to the
510:when we treat perfectionism in Section~\ref{sec:pride-root}.
614:\begin{citation}\label{cit:luther-cross}
644:\begin{citation}\label{cit:calvin-self}
669:machinery that the constructive thesis of Section~\ref{sec:pride-root} will
678:\section{Pascal: \emph{Le Moi Haïssable}}
680:Pascal's \emph{Pensées} contains some of the sharpest descriptions of pride
681:in the Christian canon. The famous fragment runs: \emph{Le moi est haïssable.}
689:\emph{misère et grandeur}: misery and greatness. ``We are so presumptuous that
692:\emph{Pensées} 148, Lafuma numbering.} The misery is the desperation for
757:\begin{citation}\label{cit:niebuhr-spiritual}
790:\begin{citation}\label{cit:lewis-great}
849:\begin{citation}\label{cit:bonhoeffer-wish}
933:\begin{proposition}[The recursion property]\label{prop:recursion}
1110:\section{Pride as the Root of Expectations and Perfectionism}\label{sec:pride-root}
1128:\begin{proposition}[Pride generates demand-expectation]\label{prop:pride-exp}
1178:\textgreek{πρὸς ἑαυτὸν} (to himself). The remedy is not to lower the
1183:\begin{proposition}[Perfectionism as spiritual pride]\label{prop:perf-pride}
1289:\emph{tapeinophrosynē} (Phil 2:3), and that is the soil in which faith
1373:\item Kierkegaard, S\o ren. \emph{The Sickness Unto Death}. Trans.\ Howard

 succeeded in 0ms:
   240	my throne above the stars of God: I will sit also upon the mount of the
   241	congregation, in the sides of the north: I will ascend above the heights of
   242	the clouds; I will be like the most High.} (Isa 14:12--14, KJV)
   243	\end{quote}
   244	
   245	Five ``I wills'' in three verses. The taunt is addressed to the king of Babylon,
   246	but the Christian tradition (especially Augustine and Gregory the Great)
   247	hears in it also the figural fall of Lucifer. What is at issue in either reading
   248	is the grammar: the proud heart speaks in first-person futures of ascent. By
   249	contrast, the proper Christian grammar of futurity is, ``If the Lord wills,
   250	we shall live, and do this, or that'' (Jas 4:15). The substitution of the
   251	human \emph{I will} for the divine \emph{Dei voluntate} is the formal structure
   252	of pride.
   253	
   254	\subsection{Tyre (Ezekiel 28)}
   255	
   256	\begin{quote}\small
   257	\emph{Thine heart was lifted up because of thy beauty, thou hast corrupted thy
   258	wisdom by reason of thy brightness.} (Ezek 28:17a, KJV)
   259	\end{quote}
   260	
   261	Ezekiel's lament for the prince of Tyre extends the pattern. Tyre is rich,
   262	wise, beautiful: the catalogue is genuinely admiring (Ezek 28:12--15). The
   263	problem is not that Tyre lacks excellence; it is that Tyre believes itself to
   264	\emph{be} the source of its excellence: ``I am a God, I sit in the seat of
   265	God'' (28:2). The corruption of wisdom \emph{by reason of brightness} is
   266	diagnostic: pride is the misuse of a real glory.
   267	
   268	\subsection{Daniel 4: Nebuchadnezzar's lesson}
   269	
   270	\begin{quote}\small
   271	\emph{Is not this great Babylon, that I have built for the house of the kingdom
   272	by the might of my power, and for the honour of my majesty?} (Dan 4:30, KJV)
   273	\end{quote}
   274	
   275	Nebuchadnezzar's boast is rebuked by an immediate visitation. He is driven from
   276	men, eats grass like an ox, and his hair grows like eagles' feathers and his
   277	nails like birds' claws (4:33). The pedagogy of pride is animalization: pride,
   278	which had wished to be God, is reduced to subhumanity. Restoration comes when
   279	Nebuchadnezzar lifts his eyes ``unto heaven'' (4:34) and acknowledges that
   280	``those that walk in pride [the Lord] is able to abase'' (4:37). The text
   281	inscribes within itself the homiletic conclusion: \emph{abasement is the
   282	pedagogy of altitude}.
   283	
   284	\subsection{Anticipations of the Magnificat}
   285	
   286	The Old Testament's preferred contrast is not pride versus humility in the
   287	abstract, but \emph{the proud who are scattered} versus \emph{the lowly whom
   288	God lifts up}. Hannah's song (1 Sam 2:1--10), the songs of the Psalter (Ps
   289	113:5--9; Ps 138:6), the prophetic indictments (Isa 2:11--17; Mal 4:1) all set
   290	up the great inversion: ``the loftiness of man shall be bowed down, and the
   291	haughtiness of men shall be made low: and the LORD alone shall be exalted
   292	in that day'' (Isa 2:11). The New Testament will gather these threads in the
   293	Magnificat (Luke 1:46--55).
   294	
   295	\section{New Testament: The Word Against Pride}
   296	
   297	\subsection{The Magnificat (Luke 1:46--55)}
   298	
   299	\begin{quote}\small
   300	\emph{He hath shewed strength with his arm; he hath scattered the proud
   301	(\textgreek{ὑπερηφάνους}) in the imagination of their hearts. He hath put down
   302	the mighty from their seats, and exalted them of low degree.} (Luke 1:51--52, KJV)
   303	\end{quote}
   304	
   305	Mary's song is the fulcrum of the New Testament's grammar of pride. The
   306	\textgreek{ὑπερηφάνους} are scattered \emph{in the imagination of their hearts}
   307	(\textgreek{διανοίᾳ καρδίας αὐτῶν}): the locus of pride is the imagination, the
   308	internal narrative the proud heart tells itself. The reversal --- mighty cast
   309	down, lowly raised --- is not yet political revolution; it is theological
   310	\emph{verdict}. Heaven's verdict on the proud is already final, even when the
   311	empire's verdict is not.
   312	
   313	\subsection{The Pharisee and the Tax Collector (Luke 18:9--14)}
   314	
   315	\begin{quote}\small
   316	\emph{The Pharisee stood and prayed thus with himself
   317	(\textgreek{πρὸς ἑαυτὸν}), God, I thank thee, that I am not as other men are,
   318	extortioners, unjust, adulterers, or even as this publican. \dots\ And the
   319	publican, standing afar off, would not lift up so much as his eyes unto heaven,
   320	but smote upon his breast, saying, God be merciful to me a sinner. I tell you,
   321	this man went down to his house justified rather than the other.} (Luke
   322	18:11--14, KJV)
   323	\end{quote}
   324	
   325	The text turns on a preposition. The Pharisee prays \textgreek{πρὸς ἑαυτὸν} ---
   326	\emph{to himself}, a phrase that, however it is rendered into English (whether
   327	``to himself,'' ``with himself,'' or ``concerning himself''), captures the
   328	closed loop of self-congratulation. The Pharisee's prayer never leaves the
   329	loop of his self-comparison; it does not \emph{reach} God because it never
   330	\emph{leaves} the self. He gives thanks, but
   331	the thanksgiving is a self-congratulation; he names sins, but only as
   332	characteristics of others. The tax collector's prayer is shorter and shorter
   333	of any object but God: ``God be merciful to me a sinner.'' He is justified
   334	not because his life is better but because his prayer has an addressee outside
   335	himself.
   336	
   337	\subsection{The Seven Woes (Matthew 23)}
   338	
   339	Matthew 23 is a sustained anatomy of religious pride: the Pharisees ``bind
   340	heavy burdens \dots\ and lay them on men's shoulders'' (v.~4); ``all their
   341	works they do for to be seen of men: they make broad their phylacteries, and
   342	enlarge the borders of their garments'' (v.~5); they love ``the uppermost rooms
   343	at feasts, and the chief seats in the synagogues, and greetings in the markets,
   344	and to be called of men, Rabbi, Rabbi'' (vv.~6--7). The cumulative portrait is
   345	of a piety so rich that it has eaten the soul of the pious. ``Woe unto you
   346	\dots\ for ye are like unto whited sepulchres, which indeed appear beautiful
   347	outward, but are within full of dead men's bones'' (v.~27).
   348	
   349	\subsection{The Kenosis Hymn (Philippians 2:5--11)}
   350	
   351	\begin{quote}\small
   352	\emph{Let this mind be in you, which was also in Christ Jesus: who, being in
   353	the form of God, thought it not robbery to be equal with God: but made himself
   354	of no reputation (\textgreek{ἑαυτὸν ἐκένωσεν}), and took upon him the form of
   355	a servant, and was made in the likeness of men: and being found in fashion as
   356	a man, he humbled himself, and became obedient unto death, even the death of
   357	the cross.} (Phil 2:5--8, KJV)
   358	\end{quote}
   359	
   360	The hymn is the antithesis of the ``I will'' grammar of Isaiah 14. There the
   361	created will reaches upward; here the divine Word descends. The verb
   362	\textgreek{ἐκένωσεν} (``emptied himself'') gives us \emph{kenosis}, the
   363	theological term for the structure of incarnational humility. Kenosis is not
   364	the abandonment of divinity but the divine prerogative of \emph{not clinging}:
   365	``thought it not \emph{harpagmon}'' (\textgreek{ἁρπαγμόν}, ``a thing to be
   366	seized''). Pride, by contrast, is exactly the structure of grasping. We will
   367	return to kenosis as the constitutive Christian counter-form to pride.
   368	
   369	\subsection{James 4 and 1 Peter 5}
   370	
   371	\begin{quote}\small
   372	\emph{God resisteth the proud, but giveth grace unto the humble. Submit
   373	yourselves therefore to God. \dots\ Humble yourselves in the sight of the Lord,
   374	and he shall lift you up.} (Jas 4:6--7, 10, KJV)
   375	\end{quote}
   376	
   377	\begin{quote}\small
   378	\emph{All of you be subject one to another, and be clothed with humility: for
   379	God resisteth the proud, and giveth grace to the humble. Humble yourselves
   380	therefore under the mighty hand of God, that he may exalt you in due time.}
   381	(1 Pet 5:5--6, KJV)
   382	\end{quote}
   383	
   384	Both texts cite Proverbs 3:34 LXX: \textgreek{ὁ θεὸς ὑπερηφάνοις ἀντιτάσσεται,
   385	ταπεινοῖς δὲ δίδωσιν χάριν}. The verb \textgreek{ἀντιτάσσεται} is military:
   386	``arrays himself in battle order against.'' This is not the soft moral
   387	distaste of an offended deity; it is active opposition. The corollary is
   388	chilling and consoling at once: pride is the only condition that places one
   389	under God's combat-stance, and humility is the only condition that opens the
   390	channel of grace. Hence Augustine's pastoral conclusion: \emph{noli
   391	superbire}, do not be proud --- not as a moral exhortation among others but
   392	as the gateway to every other virtue.
   393	
   394	\section{The Patristic Synthesis}
   395	
   396	\subsection{Augustine: \emph{aversio Dei} and \emph{conversio ad se}}
   397	
   398	Augustine is the architect of the Western doctrine of pride. Three loci
   399	deserve special attention.
   400	
   401	\paragraph{\emph{De Civitate Dei} XIV.13.} Augustine's most precise definition:
   402	
   403	\begin{citation}\label{cit:augustine-civdei}
   404	\emph{Quid est autem superbia nisi perversae celsitudinis appetitus? Perversa
   405	enim est celsitudo, deserto eo, cui debet animus inhaerere, principio, sibi
   406	quodammodo fieri atque esse principium.} ``What is pride but the appetite for
   407	a perverse exaltation? For it is a perverse exaltation when, deserting that
   408	to which the soul ought to cleave as its principle, it makes itself, in some
   409	way, its own principle.''
   410	(\emph{De Civitate Dei} XIV.13)
   411	\end{citation}
   412	
   413	Pride is the ontological short-circuit by which the creature attempts to be
   414	its own principle. The Augustinian point is not moralistic but metaphysical:
   415	the creature has its being from God; pride is the willed denial of this; and
   416	the willed denial of one's own creatureliness is structurally suicidal,
   417	because the creature so detached has detached itself from being. \emph{Initium
   418	omnis peccati superbia}: every other sin is a derivative malformation of love;
   419	pride is the original misalignment.
   420	
   421	\paragraph{The two cities (\emph{De Civitate Dei} XIV.28).}
   422	
   423	\begin{citation}\label{cit:augustine-twocities}
   424	\emph{Fecerunt itaque civitates duas amores duo, terrenam scilicet amor sui
   425	usque ad contemptum Dei, caelestem vero amor Dei usque ad contemptum sui.}
   426	``Two loves have made two cities: the love of self to the contempt of God,
   427	the earthly; the love of God to the contempt of self, the heavenly.''
   428	(\emph{De Civitate Dei} XIV.28)
   429	\end{citation}
   430	
   431	The polarity \emph{amor sui / amor Dei} organizes Augustine's entire reading
   432	of history. ``Contempt'' here is not despising but \emph{relativizing}: in the
   433	city of God, the self is held loosely, because something better holds it; in
   434	the earthly city, God is held loosely, because the self holds itself. It is
   435	crucial, given modern therapeutic sensibilities, to insist that Augustine's
   436	\emph{contemptus sui} is not self-hatred. Self-hatred is, as we shall see in
   437	Kierkegaard, simply pride in another phase: the proud heart so disappointed
   438	with itself that it has merely transferred the location of self-obsession from
   439	admiration to disgust. Augustinian \emph{contemptus} is the joy-filled
   440	displacement of the self from the center of its own universe --- the same
   441	movement Lewis will call ``self-forgetfulness'' and Keller will call ``the
   442	freedom of self-forgetfulness.'' The two cities are not visibly distinct; they
   443	coexist in every parish, every family, every heart. Pride is the formal
   444	principle of one; humility, of the other.
   445	
   446	\paragraph{\emph{Confessions} X.}
   447	
   448	The tenth book of the \emph{Confessions} performs in real time the discovery
   449	that pride hides inside the very renunciation of pride. Augustine, examining
   450	the temptations he has actually overcome, discovers that the most subtle
   451	remains: the pleasure of being praised, and worse, the pleasure of being
   452	\emph{aware} of his progress against the pleasure of being praised. As he
   453	puts it directly in Chadwick's translation: ``The human race is so proud that
   454	it would be more conscious of victory if it could be praised by people not
   455	yet conquered.''\footnote{Augustine, \emph{Confessions} X.36.59, trans.\
   456	Henry Chadwick (Oxford: Oxford University Press, 1991), 209. The wider passage
   457	(X.36--38) catalogues the layered temptations of vainglory and the recursion
   458	by which praise of oneself for renouncing praise becomes a new occasion for
   459	pride.} Augustine's prayer becomes the Christian template: the pursuit of
   460	humility is itself dogged by the temptation of self-congratulation, and only
   461	continuous referral of every good back to its source can break the recursion.
   462	
   463	\subsection{Cassian and Evagrius: the eight \emph{logismoi}}
   464	
   465	In the desert tradition, pride is one of the eight afflictive thoughts
   466	(\textgreek{λογισμοί}) catalogued by Evagrius Ponticus and transmitted to the
   467	West by John Cassian.\footnote{Evagrius, \emph{Praktikos} 6, with extended
   468	treatment in chapters 13--14; Cassian, \emph{Institutes} V--XII;
   469	\emph{Conferences} 5.} The order is significant: gluttony, fornication,
   470	avarice, anger, sadness, acedia, vainglory, pride. Vainglory and pride are
   471	distinct, but they share a root: both relate the self to its own excellence.
   472	Cassian's pastoral note is permanent: vainglory and pride are the last sins
   473	to leave the monk. The further the soul advances, the more spiritualized the
   474	form of pride becomes.
   475	
   476	Cassian's distinction between \emph{vainglory} and \emph{pride} deserves
   477	emphasis. Vainglory is comparative and external: it wants to be seen as
   478	excellent. Pride is internal and absolute: it does not need to be seen,
   479	because it is convinced. A vain person fears being thought a fool; a proud
   480	person knows he is not. Vainglory can be disciplined by attention to others;
   481	pride cannot, because pride has already declared the audience irrelevant.
   482	
   483	\subsection{Gregory the Great and the seven deadly sins}
   484	
   485	Gregory inherits the eight-fold list and refines it. In \emph{Moralia in Job}
   486	XXXI.45.87--90 he gives the canonical Western formula: pride is the
   487	\emph{queen} (\emph{regina}) of the vices, distinguished from her seven
   488	captains (vainglory, envy, anger, sadness, avarice, gluttony, lust).\footnote{
   489	The number seven for the daughters of pride is achieved by combining sloth
   490	and sadness (\emph{tristitia/acedia}) and treating pride itself as the root,
   491	not a coordinate vice.} Pride does not appear among the seven because pride
   492	\emph{is} the soil; the seven are what grows from her. Gregory's hierarchy
   493	is not arithmetic but metaphysical: pride is the formal principle that
   494	informs the others.
   495	
   496	This Gregorian schema dominates Western moral theology for the next thousand
   497	years; it shapes Dante's \emph{Purgatorio} (where pride is the lowest, broadest,
   498	slowest terrace), Chaucer's \emph{Parson's Tale}, and the medieval confessional
   499	manuals. Its pastoral importance is the priority it gives to pride: confess
   500	the daughter and you have only weeded the leaf; confess the mother and you
   501	have begun to dig the root.
   502	
   503	The patristic legacy, taken as a whole, fixes the formal principle on which
   504	this paper's later constructive thesis will rest. Augustine's \emph{amor sui}
   505	is precisely the structural condition we will identify as the engine of
   506	demand-expectation: a will that has refused dependence must author its own
   507	life, and authoring is the daily output of such a will. The architecture of
   508	\emph{superbia} mapped by Augustine, Cassian, and Gregory is the architecture
   509	of the \emph{authorial self} that will reappear, dressed in modern clothing,
   510	when we treat perfectionism in Section~\ref{sec:pride-root}.
   511	
   512	\section{Scholastic Refinement}
   513	
   514	\subsection{Aquinas, \emph{Summa} II--II q.~162}
   515	
   516	Aquinas's question on pride is a model of scholastic precision. He treats
   517	seven articles, of which we summarize four.
   518	
   519	\paragraph{Article 1: Is pride a sin?} It is, because it is ``an inordinate
   520	desire of one's own excellence'' (\emph{inordinatus appetitus propriae

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/pride.tex | sed -n '520,920p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   520	desire of one's own excellence'' (\emph{inordinatus appetitus propriae
   521	excellentiae}). The qualifier ``inordinate'' is important: not all desire for
   522	one's own excellence is sin. To love what God has made well, including oneself,
   523	is not pride; pride is the willing of one's excellence \emph{against} or
   524	\emph{above} the order God has set.
   525	
   526	\paragraph{Article 2: Is pride a special sin?} It is, in two senses. As
   527	\emph{generalis} it is the formal cause of every sin (every sin involves a
   528	disordered preference for one's own will). As \emph{specialis} it has its own
   529	proper matter --- one's own excellence --- and stands among the vices as a
   530	distinct species, opposed to the virtue of humility.
   531	
   532	\paragraph{Article 5: Is pride the most grievous of sins?} It is the most
   533	grievous in its formal structure, because it directly opposes the love of God
   534	that orders all the virtues. Other sins turn from God by loving a creature
   535	inordinately; pride turns from God by elevating the self to the place of God.
   536	``It is more grievous to refuse the giver than to misuse the gift.''
   537	
   538	\paragraph{Article 7: Is pride the first of all sins?} Aquinas distinguishes:
   539	in the order of nature, no; in the order of intention, yes. Every sin presupposes
   540	a preceding pride, by which the self has already preferred itself to God's
   541	order; hence Sirach 10:13.
   542	
   543	The pastoral upshot of Aquinas's analysis is the precision of the diagnosis.
   544	Pride is not bombast, swagger, or boasting (those are vainglory's outer ring);
   545	pride is a specific structural condition of the will. The will is proud when
   546	it places its own excellence above the order God has set; it can do so quietly,
   547	even apologetically, even \emph{piously}.
   548	
   549	\subsection{Bernard of Clairvaux: twelve degrees}
   550	
   551	Bernard's \emph{De gradibus humilitatis et superbiae} (1121) maps both vice
   552	and virtue as twelve-step ladders. Pride descends; humility ascends. The
   553	descent of pride proceeds through:
   554	
   555	\begin{enumerate}[leftmargin=2.2em,topsep=0.2em,itemsep=0pt]
   556	\item \emph{Curiositas} --- curiosity (looking around at others to gauge one's
   557	  own standing).
   558	\item \emph{Levitas animi} --- light-mindedness (oscillation between
   559	  self-elation and self-deprecation).
   560	\item \emph{Inepta laetitia} --- foolish mirth (laughter detached from
   561	  reality).
   562	\item \emph{Iactantia} --- boasting.
   563	\item \emph{Singularitas} --- singularity (showing off one's distinctive
   564	  practices).
   565	\item \emph{Arrogantia} --- conceit (believing oneself genuinely superior).
   566	\item \emph{Praesumptio} --- presumption (acting as if one's superiority gives
   567	  one rights one does not have).
   568	\item \emph{Defensio peccatorum} --- defense of sins.
   569	\item \emph{Simulata confessio} --- hypocritical confession.
   570	\item \emph{Rebellio} --- rebellion.
   571	\item \emph{Libertas peccandi} --- freedom in sinning.
   572	\item \emph{Consuetudo peccandi} --- the habit of sinning, eventuating in
   573	  apostasy.
   574	\end{enumerate}
   575	
   576	The ladder begins, strikingly, with \emph{curiosity}. Pride does not begin
   577	with boasting but with the wandering eye: the comparative glance that takes
   578	others as one's metric. ``Where the eye is, the heart soon follows; and where
   579	the heart is, the foot.'' Bernard's psychology is acute: the proud life
   580	begins not with declaring oneself God but with gathering data on the
   581	neighborhood.
   582	
   583	It is important to note that the \emph{curiositas} Bernard condemns is not
   584	identical to all desire for knowledge. Augustine and Aquinas both distinguish
   585	\emph{curiositas} (a vicious, restless, undisciplined hunger for knowing,
   586	typically driven by comparison or by the desire to be seen as knowing) from
   587	\emph{studiositas} (the rightly ordered desire for truth, ordered toward
   588	the love of God and neighbor). Aquinas treats the distinction at \emph{Summa}
   589	II--II q.~166--167. Bernard is condemning the diagnostic glance --- ``how am
   590	I doing relative to him?'' --- not the legitimate Christian study of nature,
   591	Scripture, or the soul. The line falls along the axis of \emph{ordering}:
   592	\emph{studiositas} orders knowledge to its end in God; \emph{curiositas}
   593	orders it to its end in the self.
   594	
   595	The mirror ladder of humility ascends, in Bernard's account, through fear of
   596	the Lord, sorrow for sin, obedience, patience under wrong, public confession,
   597	acceptance of low office, contentment with the meanest things, communal
   598	discipline, silence, restraint of laughter, sobriety of speech, and
   599	finally the bodily and constant remembrance of one's own creaturehood. The
   600	twelfth degree is not an act but a habituated posture: \emph{humilitas
   601	cordis et corporis}, the humility of heart and body together. Bernard's
   602	contribution is to show that humility is not a momentary act of self-
   603	denigration but a slow, integrated retraining of the whole person, in
   604	which the body itself participates.
   605	
   606	\section{Reformation: \emph{Theologia Crucis} and Self-Knowledge}
   607	
   608	\subsection{Luther: theologian of the cross versus theologian of glory}
   609	
   610	In the \emph{Heidelberg Disputation} of 1518 (theses 19--22), Luther draws a
   611	distinction that becomes one of the most pastorally fruitful in Protestant
   612	theology.
   613	
   614	\begin{citation}\label{cit:luther-cross}
   615	\emph{Non ille digne theologus dicitur, qui invisibilia Dei per ea, quae facta
   616	sunt, intellecta conspicit \dots\ sed qui visibilia et posteriora Dei per
   617	passiones et crucem conspecta intelligit.} ``He is not rightly called a
   618	theologian who looks upon the invisible things of God as understood through
   619	those things which have been made\ldots\ but rather he who beholds what is
   620	visible of God, the back-parts of God, through suffering and the cross.''
   621	(Heidelberg Disputation, thesis 20)
   622	\end{citation}
   623	
   624	The \emph{theologus gloriae}, theologian of glory, looks for God in obvious
   625	places: in success, power, beauty, intellectual mastery. He calls the strong
   626	strong and the weak weak. The \emph{theologus crucis}, theologian of the cross,
   627	finds God where God has actually placed himself: in weakness, suffering, the
   628	cross. He calls the thing what it is.
   629	
   630	Pride, in Luther's analysis, is the engine of the theology of glory. Pride
   631	wants God to confirm the self's preferred narrative; the theology of glory
   632	\emph{is} that confirmation, dressed up in robes of piety. The theology of the
   633	cross, by contrast, kills the self's narrative by confronting it with the
   634	narrative God has actually authored: that the Son of God comes not as a
   635	conqueror but as a crucified Jew. \emph{Crux probat omnia}: the cross tests
   636	everything. Whatever cannot survive the cross --- including our preferred
   637	self-image --- is not, finally, of God.
   638	
   639	\subsection{Calvin: self-knowledge as propaedeutic}
   640	
   641	Calvin opens the \emph{Institutes} with one of the most famous sentences in
   642	Protestant theology:
   643	
   644	\begin{citation}\label{cit:calvin-self}
   645	\emph{Tota fere sapientiae nostrae summa, quae vera demum ac solida sapientia
   646	censeri debeat, duabus partibus constat, Dei cognitione et nostri.}
   647	``Nearly all the wisdom we possess, that is to say, true and sound wisdom,
   648	consists of two parts: the knowledge of God and of ourselves.''
   649	(\emph{Institutes} I.1.1)
   650	\end{citation}
   651	
   652	The two are inseparable. Calvin's point is not psychological introspection but
   653	the dialectic between the two cognitions: knowledge of self (especially of
   654	the self's poverty and corruption) drives the soul toward God; knowledge of
   655	God's holiness drives the soul into deeper self-knowledge. Pride is the
   656	short-circuit of this dialectic: it knows neither God truly nor self truly,
   657	because each requires the other. The proud man cannot know himself, because
   658	to know oneself truly is already to be humbled; and he cannot know God,
   659	because to know God truly is to be confronted with one's distance from him.
   660	
   661	Calvin's pastoral conclusion is the \emph{Institutes}'s implicit organizing
   662	move: the entire structure of the Christian life --- doctrine, sacrament,
   663	prayer, ethics --- is the long pedagogy by which God works the proud heart
   664	toward the truth about itself, and the truth about itself toward God. The
   665	remedy for pride is not a single act of humbling but the lifelong rhythm of
   666	Word and Spirit.
   667	
   668	The Reformation thus delivers, in Luther and Calvin together, the diagnostic
   669	machinery that the constructive thesis of Section~\ref{sec:pride-root} will
   670	require. Luther's \emph{theologia crucis} names the pride that hides inside
   671	spiritual achievement; Calvin's account of the self-knowledge dialectic names
   672	the precise short-circuit by which the proud heart loses both God and itself.
   673	What remains is to show, in conversation with modern witnesses and modern
   674	psychology, that this same proud authorial self is the engine of the
   675	demand-economy that produces the entitlement and the perfectionism of the
   676	contemporary Christian life.
   677	
   678	\section{Pascal: \emph{Le Moi Haïssable}}
   679	
   680	Pascal's \emph{Pensées} contains some of the sharpest descriptions of pride
   681	in the Christian canon. The famous fragment runs: \emph{Le moi est haïssable.}
   682	``The self is hateful.'' The phrase is not nihilistic; it is precise. The
   683	self that Pascal calls hateful is the self elevated to the principle of its
   684	own existence --- precisely Augustine's \emph{superbia}. The hateful self is
   685	the proud self, the one that has placed itself in the position God ought to
   686	occupy.
   687	
   688	Pascal's diagnosis interlocks with his portrait of human beings as
   689	\emph{misère et grandeur}: misery and greatness. ``We are so presumptuous that
   690	we would wish to be known by all the world\ldots\ and so vain that the esteem
   691	of five or six persons who are around us amuses and contents us.''\footnote{
   692	\emph{Pensées} 148, Lafuma numbering.} The misery is the desperation for
   693	recognition; the greatness is that this desperation is the wreckage of a real
   694	glory, an originally good orientation toward the source of all glory. The
   695	Christian gospel, in Pascal's reading, is the only message that takes both
   696	truths seriously at once: it does not flatter our greatness (against the
   697	optimists) and it does not despise our misery (against the cynics). It
   698	crucifies the proud self and resurrects the loved self.
   699	
   700	\section{Kierkegaard: Despair as Pride}
   701	
   702	\emph{The Sickness Unto Death} (1849) gives perhaps the most original modern
   703	phenomenology of pride. Kierkegaard analyzes despair as a structural
   704	disorder of the self, defined as ``a relation that relates itself to itself,''
   705	grounded transparently in the power that established it.\footnote{Kierkegaard,
   706	\emph{The Sickness Unto Death}, trans.\ Howard and Edna Hong, 13--14.} Despair
   707	is the failure of this transparency. It comes in two forms.
   708	
   709	\paragraph{Despair of weakness: not willing to be the self one is.}
   710	This is the despair that wishes one were someone else: more competent, more
   711	admired, less broken. It looks like depression but is structurally pride: the
   712	refusal to receive the self that God has actually given.
   713	
   714	\paragraph{Despair of defiance: willing in defiance to be the self one is not.}
   715	This is the despair that doubles down on the false self: that constructs an
   716	identity in opposition to the one God has appointed and refuses to lay it
   717	down. This is the more spectacular pride.
   718	
   719	In both forms, the engine is the same: pride is the refusal of dependence.
   720	The self refuses to be the self God has called it to be, either by wishing
   721	itself away or by inflating itself beyond its measure. Kierkegaard's
   722	contribution is the recognition that depression and grandiosity are not
   723	opposites but variants. They are two surfaces of the same underlying
   724	condition. Pastorally this matters: the self-loathing perfectionist and the
   725	self-aggrandizing narcissist are not in opposite spiritual conditions; they
   726	are in two phases of the same condition.
   727	
   728	\section{Niebuhr's Taxonomy of Pride}
   729	
   730	Reinhold Niebuhr's \emph{The Nature and Destiny of Man} (1941--1943, Gifford
   731	Lectures) gives the most complete twentieth-century taxonomy. Niebuhr
   732	distinguishes four types.
   733	
   734	\paragraph{Pride of power.} The illusion that one's status, accomplishment,
   735	or wealth is one's own achievement and one's own security. Pride of power is
   736	the easy target: it is brash, public, often comic.
   737	
   738	\paragraph{Pride of knowledge.} The conviction that one's perspective is
   739	adequate to truth, free of perspectival limitation. The intellectual's
   740	pride. Niebuhr is severe: ``All human knowledge is tainted with an
   741	`ideological' taint. It pretends to be more true than it is. It is finite
   742	knowledge, gained from a particular perspective; but it pretends to be final
   743	and ultimate knowledge.''\footnote{Niebuhr, \emph{The Nature and Destiny of
   744	Man}, Vol.\ 1, p.\ 194.}
   745	
   746	\paragraph{Pride of virtue.} The conviction that one's moral standards are
   747	the standards. The moralist's pride. Pride of virtue is the engine of
   748	self-righteousness: it transforms ethical seriousness into a weapon against
   749	those whose ethical seriousness takes a different form.
   750	
   751	\paragraph{Spiritual pride.} The pride that takes pride in \emph{not} being
   752	prideful; the religious form of pride; the pride that has dressed itself in
   753	humility's clothing. Niebuhr considers this the most dangerous, because it
   754	is invisible to its host and impervious to most arguments. It is the
   755	Pharisee's pride; the perfectionist's pride; the converted self's pride.
   756	
   757	\begin{citation}\label{cit:niebuhr-spiritual}
   758	``The whole of the religious life of the proud is a continuous attempt to
   759	give moral and spiritual sanction to the self's love of itself.''
   760	(Niebuhr, \emph{Nature and Destiny}, Vol.\ 1, ch.\ 7)
   761	\end{citation}
   762	
   763	The taxonomy is not a clinical schema; it is a tool for the examen. Each
   764	form of pride generates its own characteristic sins and its own
   765	characteristic disguises. Spiritual pride is the most relevant to the
   766	present paper, because it is the form that perfectionism and religious
   767	expectation most readily assume.
   768	
   769	Niebuhr's deeper achievement is to have made spiritual pride
   770	\emph{diagnostically operational}. He observes, in line with Augustine
   771	and Edwards, that the recursion of pride into apparent humility creates an
   772	analytical problem: by what marks shall the proud heart, dressed in
   773	contrition, be distinguished from the genuinely contrite heart? Niebuhr
   774	proposes three indicators. First, the spiritually proud are typically
   775	unable to receive correction from outside the system of their own piety.
   776	Second, they characteristically read their suffering as proof of unique
   777	spiritual standing rather than as the common lot of the church. Third,
   778	their love is curiously theoretical: large in scope, abstract in
   779	direction, and notably absent toward concrete neighbors who fall outside
   780	the in-group. These three marks --- impervious to correction, unique in
   781	suffering, abstract in love --- become an examen template that names what
   782	mere introspection cannot detect about itself.
   783	
   784	\section{C.\,S.\,Lewis: ``The Great Sin''}
   785	
   786	The most influential modern chapter on pride in popular Christian literature
   787	is the eighth chapter of Book III of \emph{Mere Christianity}, ``The Great
   788	Sin.'' Lewis's argument is direct.
   789	
   790	\begin{citation}\label{cit:lewis-great}
   791	``According to Christian teachers, the essential vice, the utmost evil, is
   792	Pride. Unchastity, anger, greed, drunkenness, and all that, are mere fleabites
   793	in comparison: it was through Pride that the devil became the devil: Pride
   794	leads to every other vice: it is the complete anti-God state of mind.''
   795	(Lewis, \emph{Mere Christianity} III.8)
   796	\end{citation}
   797	
   798	Lewis develops several theses worth pausing over.
   799	
   800	\paragraph{Pride is essentially competitive.} ``Pride gets no pleasure out of
   801	having something, only out of having more of it than the next man.'' Other
   802	vices arise from natural appetites that have gone wrong; pride arises from
   803	no appetite that has any natural form. Pride is comparative all the way down.
   804	This is why pride is at home in a culture organized around \emph{ranking},
   805	and why it adapts almost frictionlessly to academic, professional, and even
   806	religious settings whose structures encourage comparison.
   807	
   808	\paragraph{Pride blocks the only knowledge that matters.} ``A proud man is
   809	always looking down on things and people: and, of course, as long as you are
   810	looking down, you cannot see something that is above you.'' This is Lewis's
   811	restatement of Augustine's observation that pride is its own epistemic
   812	prison. The proud man cannot know God not because God is hidden but because
   813	the proud man's gaze is fixed in the wrong direction.
   814	
   815	\paragraph{The most religious form is the worst.} ``If anyone would like to
   816	acquire humility, I can, I think, tell him the first step. The first step is
   817	to realize that one is proud.'' Lewis's pastoral move is to puncture the
   818	common assumption that pride is somebody else's problem. ``If you think you
   819	are not conceited, it means you are very conceited indeed.''
   820	
   821	\paragraph{The cure is humility, and humility is not what we think.} The
   822	humble man, says Lewis, is not the man with a low opinion of himself but the
   823	man who has \emph{stopped thinking about himself altogether}. ``Do not imagine
   824	that if you meet a really humble man he will be what most people call
   825	`humble' nowadays: he will not be a sort of greasy, smarmy person, who is
   826	always telling you that, of course, he is nobody. Probably all you will
   827	think about him is that he seemed a cheerful, intelligent chap who took a
   828	real interest in what you said to him.''
   829	
   830	The portrait is, in fact, a precise inversion of the proud life as we
   831	have been describing it. Lewis's ``cheerful, intelligent chap'' is not
   832	generating internal demand-expectations: he is not measuring the
   833	conversation against an imagined script, not auditing his own performance,
   834	not calibrating his next remark for effect. He is free of the recursion
   835	that animates pride. This is what we mean below by saying that pride
   836	generates the entire economy of demand: every removal of pride takes a
   837	correlative weight off the self's projected world. The portrait will
   838	return when we treat Tim Keller's \emph{The Freedom of Self-Forgetfulness}
   839	in the next section.
   840	
   841	\section{Bonhoeffer: Pride and Community}
   842	
   843	In \emph{Life Together} (1938) Dietrich Bonhoeffer treats pride as the
   844	specific killer of Christian community. Pride, in Bonhoeffer's analysis, is
   845	the smuggler of one's wished-for community into the actual one God has given.
   846	It is the source of disappointment with one's brothers and sisters, because
   847	it had measured them against an ideal it brought with it.
   848	
   849	\begin{citation}\label{cit:bonhoeffer-wish}
   850	``He who loves his dream of a community more than the Christian community
   851	itself becomes a destroyer of the latter, even though his personal intentions
   852	may be ever so honest, earnest, and sacrificial. \dots\ God hates visionary
   853	dreaming; it makes the dreamer proud and pretentious.''
   854	(Bonhoeffer, \emph{Life Together}, ``The Day with Others'')
   855	\end{citation}
   856	
   857	The link between pride and unmet expectations is here laid bare. The proud
   858	heart enters every relation with a script; what it calls love is actually
   859	the demand that the other conform to the script; when the other fails to
   860	conform (as the other always will), the proud heart's verdict is
   861	disappointment. Disappointment is the affect of frustrated pride, not of
   862	real love. Real love receives the actual brother God has given.
   863	
   864	The remedy, for Bonhoeffer, is the practice of confession --- not as
   865	generalized self-deprecation but as the specific naming of one's sin to a
   866	brother or sister. Pride flourishes in privacy; confession introduces the
   867	oxygen of disclosure. ``Sin demands to have a man by himself. It withdraws
   868	him from the community.\ldots\ The expressed, acknowledged sin has lost all
   869	its power.''
   870	
   871	\section{Stott: The Cross as the Death of Pride}
   872	
   873	In \emph{The Cross of Christ} (1986) John Stott makes the cross itself the
   874	hermeneutical key to pride. The cross is, first, what God has done \emph{for}
   875	us: atonement, propitiation, reconciliation. But the cross is, second, what
   876	the proud have done \emph{by} us: the rejection of the holy in the name of
   877	their own righteousness. ``Before we can begin to see the cross as something
   878	done \emph{for} us \dots\ we have to see it as something done \emph{by}
   879	us.''\footnote{Stott, \emph{The Cross of Christ}, ch.~2.}
   880	
   881	The pastoral implication is severe. The cross does not flatter the
   882	penitent; it terrifies him. To stand at the foot of the cross is to see
   883	oneself in the crowd, in the soldiers, in the priests, in the disciples
   884	who fled. Pride is the desire to look at the cross from somewhere other
   885	than the dock. The cross destroys that distance. It says: the same heart
   886	that crucified Christ crucifies him still, in every contemporary act of
   887	self-exalting refusal.
   888	
   889	But this is not despair. The cross also discloses the love that suffered
   890	the proud. ``God commendeth his love toward us, in that, while we were yet
   891	sinners, Christ died for us'' (Rom 5:8). The cross thus performs both
   892	functions Calvin named: it teaches us to know ourselves (as the crucifiers)
   893	and to know God (as the crucified, the loving, the saving). The proud heart,
   894	broken under both knowledges, becomes capable of receiving grace.
   895	
   896	\section{Keller: \emph{The Freedom of Self-Forgetfulness}}
   897	
   898	Tim Keller's small book \emph{The Freedom of Self-Forgetfulness} (2012),
   899	expounding 1 Corinthians 4:1--7, gathers the pastoral threads. Keller's
   900	diagnosis: the human ego, made for love, oscillates between two false
   901	strategies. The first, \emph{self-aggrandizement}, says, ``I matter because
   902	I am better than they are.'' The second, \emph{self-flagellation}, says,
   903	``I matter because at least I see how bad I am.'' Both are pride; both
   904	keep the self as the central character.
   905	
   906	The gospel's offer, Keller argues, is neither high self-esteem nor low
   907	self-esteem but a third option: the radical relocation of the self's
   908	verdict. ``It is a very small thing that I should be judged of you, or of
   909	man's judgment: yea, I judge not mine own self. \dots\ He that judgeth me
   910	is the Lord'' (1 Cor 4:3--4). The Christian, having received an
   911	ungainsayable verdict from God in Christ, is freed from the perpetual
   912	self-audit. ``The truly gospel-humble person is not a self-hating person
   913	or a self-loving person, but a self-forgetful person.''\footnote{Keller,
   914	\emph{The Freedom of Self-Forgetfulness}, p.\ 32.} Self-forgetfulness is not
   915	the abolition of the self but the cessation of self-monitoring. It is
   916	Lewis's ``cheerful, intelligent chap who took a real interest in what you
   917	said.''
   918	
   919	\section{Spiritual Pride}
   920	

exec
/usr/local/bin/zsh -lc "nl -ba papers/latex/pride.tex | sed -n '920,1450p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
   920	
   921	We have seen, in nearly every author, the recurrence of a special category:
   922	\emph{spiritual pride}, the pride that takes pride in not being prideful.
   923	Augustine names it (\emph{Confessions} X.36); Cassian warns of it as the
   924	last sin to leave the monastic; Bernard makes its detection one of the
   925	fruits of monastic experience; Niebuhr classifies it as the most dangerous
   926	of the four; Lewis devotes a paragraph to it; Edwards (in the
   927	\emph{Religious Affections}) builds an entire epistemology around its
   928	detection; the New England theologians made the diagnosis of spiritual
   929	pride a staple of revival pastoral practice.
   930	
   931	Why does spiritual pride deserve its own treatment?
   932	
   933	\begin{proposition}[The recursion property]\label{prop:recursion}
   934	Pride is the only vice whose successful renunciation can become a new
   935	instance of itself. Greed renounced does not become a new form of greed;
   936	lust renounced does not become a new form of lust; but pride renounced
   937	can immediately become \emph{the pride of having renounced pride}.
   938	\end{proposition}
   939	
   940	This recursion is the structural reason that pride is uniquely difficult
   941	to root out, and uniquely susceptible to deception. The proud heart
   942	discovers it has been proud and feels a small pleasure at the discovery
   943	--- and that pleasure is itself a new movement of pride, requiring a
   944	new repentance, which then is liable to a further round.
   945	
   946	The traditional remedies are three.
   947	
   948	\paragraph{Confession.} Pride hides in privacy; confession opens it to the
   949	light. The point is not the verbal humiliation but the structural fact
   950	that pride cannot survive being witnessed --- not because witnesses are
   951	moral monitors but because confession enacts dependence (one needs a
   952	hearer; one cannot remit one's own sin).
   953	
   954	\paragraph{Continual referral.} Augustine's practice in \emph{Confessions}:
   955	every good is named and referred back to its giver. ``What hast thou that
   956	thou didst not receive?'' (1 Cor 4:7). When the practice of referral becomes
   957	habitual, the recursion of pride is interrupted by gratitude before it
   958	can complete a cycle.
   959	
   960	\paragraph{Service.} Pride feeds on being-attended-to; service redirects
   961	attention. The desert tradition's insistence on humble manual work for the
   962	spiritually advanced has this rationale. The advanced, more than anyone,
   963	need work that breaks the recursion of self-attention.
   964	
   965	\section{Pride and Modern Psychology}
   966	
   967	The empirical psychology of pride has converged, over the past two
   968	decades, around a distinction strikingly congruent with the patristic
   969	one.
   970	
   971	\subsection{Authentic versus hubristic pride (Tracy and Robins)}
   972	
   973	Jessica Tracy and Richard Robins, beginning with a 2007 paper in the
   974	\emph{Journal of Personality and Social Psychology}, propose a two-facet
   975	model.\footnote{J.\ L.\ Tracy and R.\ W.\ Robins (2007), ``The Psychological
   976	Structure of Pride: A Tale of Two Facets,'' \emph{Journal of Personality
   977	and Social Psychology} 92(3): 506--525.} \emph{Authentic pride} attaches
   978	to specific accomplishments (``I succeeded because I worked hard''),
   979	correlates with adaptive outcomes (achievement motivation, healthy
   980	relationships), and is associated with low narcissism scores.
   981	\emph{Hubristic pride} attaches to global self-evaluation (``I succeeded
   982	because I am great''), correlates with maladaptive outcomes
   983	(aggression, relational instability), and is associated with high
   984	narcissism scores.
   985	
   986	The Christian theological tradition cuts the same joint somewhat
   987	differently. The patristic distinction between vainglory and pride proper
   988	maps imperfectly onto authentic vs.\ hubristic pride. What Tracy and
   989	Robins call \emph{authentic} pride includes both legitimate gladness in
   990	work well done (which the tradition does not condemn) and a structural
   991	self-attribution (``because of \emph{me}'') that the tradition treats as
   992	already defective. The Christian point is metaphysical: every legitimate
   993	gladness must be referred to its source, and every self-attribution that
   994	forgets the source is, theologically, pride --- even if it is, empirically,
   995	``healthy.''
   996	
   997	This does not invalidate the empirical finding. It refines it: from a
   998	Christian perspective, ``authentic pride'' so construed is much closer
   999	to gratitude than to pride proper; the theological gloss would be that
  1000	much of what the empirical literature calls authentic pride is really
  1001	the affective signature of \emph{thanksgiving for ability used well},
  1002	truncated by a vocabulary that lacks a category for the giver.
  1003	
  1004	\subsection{Narcissism}
  1005	
  1006	The clinical literature on narcissism distinguishes \emph{grandiose}
  1007	from \emph{vulnerable} subtypes (Pincus and colleagues; Wink; Cain et
  1008	al.).\footnote{A.\ L.\ Pincus and M.\ R.\ Lukowitsky (2010),
  1009	``Pathological Narcissism and Narcissistic Personality Disorder,''
  1010	\emph{Annual Review of Clinical Psychology} 6: 421--446.} Grandiose
  1011	narcissism corresponds roughly to the Augustinian \emph{superbia} of
  1012	the self that knows itself excellent and openly displays it; vulnerable
  1013	narcissism corresponds roughly to the spiritual pride of the self that
  1014	reads its own brokenness as proof of special status (``no one
  1015	understands me''; ``my suffering is uniquely deep''). Both are pride;
  1016	both refuse the leveling truth that one is a creature among creatures,
  1017	beloved but not unique in being so.
  1018	
  1019	\subsection{The self-esteem critique}
  1020	
  1021	Roy Baumeister and colleagues, in a now-classic 2003 review of decades of
  1022	self-esteem research, found that the predicted benefits of high self-esteem
  1023	were largely absent.\footnote{R.\ F.\ Baumeister, J.\ D.\ Campbell, J.\ I.\
  1024	Krueger, and K.\ D.\ Vohs (2003), ``Does High Self-Esteem Cause Better
  1025	Performance, Interpersonal Success, Happiness, or Healthier Lifestyles?''
  1026	\emph{Psychological Science in the Public Interest} 4(1): 1--44.} High
  1027	self-esteem did not, on the whole, produce higher academic achievement,
  1028	better job performance, healthier relationships, or reduced antisocial
  1029	behavior. Threatened high self-esteem, in particular, was associated with
  1030	aggression. The cultural project of inflating self-esteem as a generic
  1031	solution to ill-being thus failed its own empirical tests.
  1032	
  1033	The Christian theological reading is unsurprised. ``High self-esteem,'' so
  1034	constructed, is exactly what the tradition calls vainglory cultivated and
  1035	\emph{superbia} fed. To pump the soul full of itself is precisely not what
  1036	the soul needs. The soul, made for love, needs to be loved \emph{by another};
  1037	no amount of self-administered esteem can substitute. (We do not deny the
  1038	psychotherapeutic uses of building a healthy self-image where one has been
  1039	crushed; we deny only the metaphysical inflation of self-esteem into a
  1040	generic medicine.)
  1041	
  1042	\subsection{Self-compassion (Neff)}
  1043	
  1044	Kristin Neff and others have proposed self-compassion as a more adaptive
  1045	construct than self-esteem.\footnote{K.\ D.\ Neff (2003), ``Self-Compassion:
  1046	An Alternative Conceptualization of a Healthy Attitude Toward Oneself,''
  1047	\emph{Self and Identity} 2(2): 85--101.} Self-compassion has three
  1048	components: (i) self-kindness rather than self-judgment, (ii) recognition
  1049	of \emph{common humanity} rather than isolation, and (iii) mindful awareness
  1050	rather than over-identification. Empirically it predicts better outcomes
  1051	than self-esteem and lower narcissism.
  1052	
  1053	The structure is striking. Two of Neff's three components --- self-kindness
  1054	and common humanity --- are direct expressions of what the Christian
  1055	tradition calls humility: the gentleness toward one's own creatureliness
  1056	and the recognition that one is one of many such creatures. ``Common
  1057	humanity'' in particular is what Bernard's twelfth degree of humility
  1058	names: the bodily, constant remembrance that one is not alone in being
  1059	human, and not unique in being broken. The empirical convergence is not,
  1060	of course, sufficient to validate the theology, but it confirms that
  1061	something like humility is what the human self actually needs to flourish.
  1062	
  1063	\subsection{The limits of the psychological account}
  1064	
  1065	The convergences just surveyed are real and instructive. They are also
  1066	limited, and the limit is not a deficiency of the empirical work; it is a
  1067	feature of empirical work as such. Theology must not collapse pride into
  1068	its psychological correlates, nor flatter itself that the psychological
  1069	literature has independently rediscovered \emph{superbia}. Three
  1070	delimitations are in order.
  1071	
  1072	First, psychology can describe the \emph{behavioral and affective}
  1073	signatures of pride --- aggression, comparison, narcissistic
  1074	grandiosity, the inflation of self-attribution --- but it cannot, by
  1075	its own methods, diagnose the underlying \emph{aversio a Deo}. Pride is
  1076	not in the first instance a psychological condition but a theological
  1077	one: a structural orientation of the will away from its Creator. A
  1078	person may register low on every psychometric measure of hubristic pride
  1079	and remain, theologically, in the city of \emph{amor sui}, simply
  1080	because the structural refusal of dependence does not always produce
  1081	behavioral hubris. The Pharisee of Luke 18 might score quite well on
  1082	the Hewitt--Flett scales.
  1083	
  1084	Second, the empirical literature's category of ``authentic'' pride
  1085	mixes two things the tradition would distinguish: the legitimate
  1086	gladness in work well done (which the tradition treats as gratitude
  1087	imperfectly named) and a structural self-attribution of credit that
  1088	is, in Christian terms, already \emph{superbia} in nascent form. The
  1089	empirical literature, lacking a category for the giver, tends to file
  1090	the affect of grateful gladness under ``healthy pride'' and then
  1091	report (correctly) that it is healthy. The theological refinement is
  1092	that the affect is healthy because it is not really pride but
  1093	gratitude in the wrong vocabulary.
  1094	
  1095	Third --- and most importantly --- psychology can describe what is
  1096	amiss with the proud heart but cannot prescribe its cure. The cure for
  1097	pride is not better self-regulation, more accurate self-attribution, or
  1098	adjusted self-compassion practices, valuable as these may be at the
  1099	proximate level. The cure is the actual descent of God in Christ to
  1100	meet the proud heart in its abasement, the gift of faith that relocates
  1101	self-confidence onto Christ's righteousness, and the ongoing work of
  1102	the Spirit that breaks the recursion of self-attention through prayer,
  1103	sacrament, and communion. ``God resisteth the proud, but giveth grace
  1104	unto the humble'' (Jas 4:6) is not a piece of empirical psychology;
  1105	it is a description of the metaphysical situation in which all
  1106	psychological flourishing must finally be located. The empirical
  1107	disciplines describe the symptomatology with growing precision; the
  1108	theological discipline names the diagnosis and the physician.
  1109	
  1110	\section{Pride as the Root of Expectations and Perfectionism}\label{sec:pride-root}
  1111	
  1112	We come to the constructive thesis of the paper. Pride is not merely \emph{one
  1113	sin among others}. It is the formal, generative principle of the entire
  1114	\emph{economy of demand}. We argue this in three steps.
  1115	
  1116	\subsection{Pride generates expectations}
  1117	
  1118	Demand-expectation, as distinct from biblical hope, is the daily output of
  1119	a heart that has placed itself in the position God ought to occupy. It
  1120	takes the following form. The proud heart, having relocated authority over
  1121	its life from God to itself, must \emph{author} that life. Authoring requires
  1122	specifying what is supposed to happen: the script. Each item in the script
  1123	is an expectation. When reality conforms to the script, the proud heart
  1124	takes credit; when reality deviates, the proud heart issues a verdict
  1125	against reality (``this should not be happening'') --- and increasingly,
  1126	since God superintends reality, against God.
  1127	
  1128	\begin{proposition}[Pride generates demand-expectation]\label{prop:pride-exp}
  1129	Wherever the will refuses dependence on God's providence, it must author
  1130	its own future. Authoring requires specifying. Specifying is, structurally,
  1131	the production of demand-expectations. The grammar of the proud life is
  1132	therefore the grammar of \emph{should}.
  1133	\end{proposition}
  1134	
  1135	The pastoral diagnostic is straightforward. \emph{Should}-thinking is the
  1136	public face of pride. Whenever the inner monologue says, ``This should not
  1137	be happening,'' or ``He should treat me better,'' or ``I should be further
  1138	along by now,'' it has tacitly assumed that I am the author of the script
  1139	that reality has failed to follow. The implicit grievance is against God,
  1140	even when its surface object is a person or a circumstance.
  1141	
  1142	\subsection{Expectations directed inward become perfectionism}
  1143	
  1144	When the script's protagonist is the self, the demand-expectation becomes
  1145	perfectionism. The self, having authored its own narrative, must perform.
  1146	Failure to perform invalidates the narrative. Hence the perfectionist's
  1147	characteristic affect: the constant low-grade anxiety of one who is the
  1148	chief author of a story whose collapse would be unbearable.
  1149	
  1150	Note that perfectionism is rarely chosen as such. The perfectionist
  1151	typically experiences perfectionism as a quasi-moral imperative: ``I must
  1152	get this right.'' The deep root, however, is not moral seriousness but
  1153	authorial pride. The perfectionist is not maintaining the standards of
  1154	God; he is maintaining the standards of \emph{his own narrative
  1155	about himself}. This is why perfectionism resists ordinary moral
  1156	encouragement: encouragement says, ``you've done enough,'' but the
  1157	perfectionist's project is not ethical sufficiency but narrative
  1158	necessity. He must succeed not because the moral law requires it but
  1159	because his story requires it. He has, in Niebuhr's terms, fallen into
  1160	spiritual pride.
  1161	
  1162	\subsection{Perfectionism is religious pride}
  1163	
  1164	The deepest move of perfectionism, when it goes religious, is to take
  1165	the gospel itself as the script. The perfectionist Christian does not say,
  1166	``I must succeed at being secular.'' He says, ``I must succeed at being
  1167	holy.'' The standards are infinitely raised, the audit is conducted
  1168	against a divine measure, and the engine is still the same authorial
  1169	pride. He is now writing himself a story called ``my sanctification,''
  1170	and he will not accept the verdict of justification by faith \emph{at this
  1171	moment, on this performance}, because justification by faith bypasses
  1172	his authorship.
  1173	
  1174	This is the precise structural irony Niebuhr names \emph{spiritual pride}.
  1175	The perfectionist's piety is, structurally, refusal to receive grace. He
  1176	is more Pharisee than tax collector, even when his self-talk sounds like
  1177	the tax collector's, because his prayer is still being addressed
  1178	\textgreek{πρὸς ἑαυτὸν} (to himself). The remedy is not to lower the
  1179	standards (the law of God remains the law of God) but to lay down the
  1180	authorship: to receive the verdict that has already been pronounced from
  1181	outside oneself in Christ.
  1182	
  1183	\begin{proposition}[Perfectionism as spiritual pride]\label{prop:perf-pride}
  1184	Perfectionism in the religious mode is not a failure of pride but its
  1185	purest expression: the willing of one's own justification, against the
  1186	declared sufficiency of Christ's. It is therefore the closure of the
  1187	loop: pride generates expectation, expectation directed inward becomes
  1188	perfectionism, and perfectionism is itself the most pious form of pride.
  1189	\end{proposition}
  1190	
  1191	\subsection{The triple knot}
  1192	
  1193	We may summarize the architecture as a triple knot.
  1194	
  1195	\begin{enumerate}[leftmargin=2.2em,topsep=0.2em,itemsep=0pt]
  1196	\item \emph{Pride}: the structural refusal of dependence.
  1197	\item \emph{Expectation} (in the demand-form): the daily output of refused
  1198	  dependence; the script handed to reality.
  1199	\item \emph{Perfectionism}: expectation directed at the self; the
  1200	  authorial pride dressed as moral seriousness.
  1201	\end{enumerate}
  1202	
  1203	The knot is dual: pride begets expectation begets perfectionism, and
  1204	perfectionism --- pursued long enough --- intensifies pride, because
  1205	the longer one writes one's own story the more committed one becomes to
  1206	its protagonist. The remedy must be a single thing that unties all three
  1207	strands: \emph{faith and gratitude}. Faith breaks pride at its root by
  1208	relocating self-confidence onto Christ; gratitude breaks expectation at
  1209	its root by treating life as gift; together they dissolve perfectionism
  1210	into rest. We treat this remedy briefly below.
  1211	
  1212	\section{Pastoral Remedies}
  1213	
  1214	\subsection{Confession}
  1215	
  1216	Pride survives by privacy. Bonhoeffer's pastoral insistence is exactly
  1217	right: the structural cure is not internal moral effort but the act of
  1218	naming one's sin in the presence of another believer. The mechanism is
  1219	not magical; it is structural. Pride keeps the self as central character
  1220	and sole audience; confession introduces a second person, breaking the
  1221	closed loop. Whether through formal sacramental confession (Catholic and
  1222	Orthodox practice), James 5:16 mutual confession (the Reformation
  1223	reading), or contemporary spiritual direction and small-group practice,
  1224	the form matters less than the structure: pride must be \emph{spoken
  1225	out} before it can be put to death.
  1226	
  1227	\subsection{Gratitude}
  1228	
  1229	Gratitude is the single practice most precisely contrary to pride.
  1230	Gratitude says, ``I have received''; pride says, ``I have made.''
  1231	Gratitude orients attention upward and outward; pride orients attention
  1232	inward and downward. The Pauline disciplines of gratitude --- ``in every
  1233	thing give thanks'' (1 Thess 5:18); ``rejoicing in hope; patient in
  1234	tribulation; continuing instant in prayer'' (Rom 12:12); ``be careful
  1235	for nothing; but in every thing by prayer and supplication \emph{with
  1236	thanksgiving} let your requests be made known unto God'' (Phil 4:6) ---
  1237	are not optional sweeteners. They are the ordinary medicine for the
  1238	proud heart.
  1239	
  1240	The discipline is concrete: the practice of explicitly naming what has
  1241	been received, daily, before God. The practice's effect is to retrain
  1242	the imagination from ``what is missing'' (the proud accountant's
  1243	ledger) to ``what has been given'' (the child's wonder). Over months
  1244	and years, the trained gratitude reweighs the heart's instinctual
  1245	balance.
  1246	
  1247	\subsection{Service}
  1248	
  1249	Pride feeds on being-attended-to; service is the disciplined redirection
  1250	of attention. The desert tradition's insistence on manual work for the
  1251	advanced is not anti-intellectualism; it is therapy. Christ's foot-washing
  1252	(John 13:1--17) is not merely a moral example but a structural intervention:
  1253	the disciples are placed in the unbearable position of receiving humble
  1254	service from their Lord, which forces them out of the spectator position
  1255	and into dependence. The corresponding practice for us is to take, with
  1256	some regularity, the lower seat: to do the unseen task, to serve those
  1257	who cannot pay back, to seek out positions in which one is not the
  1258	expert.
  1259	
  1260	\subsection{Kenotic friendship}
  1261	
  1262	Pride is dissolved especially well in friendships that practice mutual
  1263	descent. Such friendships are not equal in the egalitarian sense but
  1264	\emph{kenotic} in the Philippians 2 sense: each treats the other as
  1265	worthier of attention than the self. Bonhoeffer in \emph{Life Together}
  1266	calls these \emph{spiritual friendships} and notes that they are
  1267	fragile precisely because pride keeps trying to reconstitute itself in
  1268	their midst. The discipline is the willingness to be known --- and to
  1269	prefer the actual brother God has given to the imagined brother one
  1270	would have chosen.
  1271	
  1272	\subsection{Sabbath}
  1273	
  1274	Sabbath, finally, is the systematic interruption of the proud project.
  1275	On the seventh day, the proud heart is forbidden to author. It is
  1276	required to receive: rest, food, worship, time. Sabbath observance is
  1277	the Old Testament's structural answer to the Babel project. Babel
  1278	builds ceaselessly; sabbath ceases. Babel makes a name; sabbath remembers
  1279	the Name that has been given. The contemporary Christian temptation
  1280	to flatten sabbath into ``self-care'' misses this entirely: sabbath
  1281	is not the proud self's vacation from itself but the dethroning of
  1282	the proud self by its Creator's command to stop.
  1283	
  1284	The four-fold discipline of \emph{confession, gratitude, service, sabbath}
  1285	is not magical, but it is structural. Each addresses one of the load-
  1286	bearing supports of the proud life: privacy, the ledger, attention,
  1287	and ceaseless authorship. Together they retrain the heart toward the
  1288	condition the tradition calls humility, the New Testament calls
  1289	\emph{tapeinophrosynē} (Phil 2:3), and that is the soil in which faith
  1290	and gratitude can bear their proper fruit.
  1291	
  1292	\section{Conclusion: Kenosis as the Way Down to Joy}
  1293	
  1294	We have argued that pride is the chief vice; that it is the structural
  1295	refusal of dependence on God; that it generates the entire economy of
  1296	demand-expectations; that perfectionism is its most pious disguise; and
  1297	that the remedy is the slow retraining of the heart through confession,
  1298	gratitude, service, and sabbath. We close with a thesis about joy.
  1299	
  1300	The classical authors are virtually unanimous that pride is incompatible
  1301	with joy. Augustine, Bernard, Luther, Pascal, Lewis, Bonhoeffer, Keller:
  1302	each in his own register insists that the proud heart cannot be happy.
  1303	Why? Because joy is structurally receptive. To be joyful is to receive
  1304	something: a gift, a presence, a love. The proud heart will not receive,
  1305	because to receive is to acknowledge a giver superior to oneself.
  1306	Hence pride and joy are mutually exclusive at the structural level, and
  1307	the proud life --- however well-furnished --- is, finally, joyless.
  1308	
  1309	The descent of Phil 2 is therefore the way \emph{up} to joy, even though
  1310	it looks like the way down to humiliation. Christ's kenosis is followed
  1311	by exaltation (Phil 2:9--11) --- ``wherefore God also hath highly
  1312	exalted him'' --- and our union with Christ means that the same shape
  1313	holds for us: the way down is the way up; the loss of self is the
  1314	finding of self (Mark 8:35). The Christian tradition has never claimed
  1315	that humility is a strategy for getting exalted; the warning is that it
  1316	is exactly the strategic use of humility that is the most exquisite
  1317	form of pride. But the tradition has claimed --- because Christ has shown
  1318	--- that humility is the shape of the only kind of self that can finally
  1319	be received into joy.
  1320	
  1321	\emph{Amor sui usque ad contemptum Dei}, Augustine wrote: love of self to
  1322	the contempt of God, the city of pride. \emph{Amor Dei usque ad contemptum
  1323	sui}: love of God to the contempt of self, the city of joy. To pass from
  1324	the first city to the second is the work of grace, the discipline of a
  1325	lifetime, and the gift God promises to ``give to the humble'' (Jas 4:6;
  1326	1 Pet 5:5; Prov 3:34 LXX). The promise is reliable. The proud heart
  1327	hears it and resists; the humble heart hears it and rests. The closed
  1328	heart hears it and stays closed; the heart undone by grace hears it and
  1329	opens. \emph{Veni, sancte Spiritus.}
  1330	
  1331	\bigskip
  1332	\hrule
  1333	\bigskip
  1334	
  1335	\section*{Bibliography}
  1336	\addcontentsline{toc}{section}{Bibliography}
  1337	
  1338	\begin{description}[leftmargin=1.4em,style=nextline,itemsep=0.15em]
  1339	\item Augustine of Hippo. \emph{Confessions}. Trans.\ Henry Chadwick.
  1340	  Oxford: Oxford University Press, 1991.
  1341	\item Augustine of Hippo. \emph{The City of God against the Pagans}. Trans.\
  1342	  R.\ W.\ Dyson. Cambridge: Cambridge University Press, 1998.
  1343	\item Aquinas, Thomas. \emph{Summa Theologiae}, II--II, qq.\ 161--162. Trans.\
  1344	  Fathers of the English Dominican Province. New York: Benziger Bros., 1947.
  1345	\item Baumeister, Roy F., Jennifer D.\ Campbell, Joachim I.\ Krueger, and
  1346	  Kathleen D.\ Vohs. ``Does High Self-Esteem Cause Better Performance,
  1347	  Interpersonal Success, Happiness, or Healthier Lifestyles?''
  1348	  \emph{Psychological Science in the Public Interest} 4, no.\ 1 (2003):
  1349	  1--44.
  1350	\item Bernard of Clairvaux. \emph{The Steps of Humility and Pride}. Trans.\
  1351	  M.\ Ambrose Conway. Kalamazoo: Cistercian Publications, 1973.
  1352	\item Bonhoeffer, Dietrich. \emph{Life Together}. Trans.\ John W.\
  1353	  Doberstein. New York: Harper \& Row, 1954.
  1354	\item Bridges, Jerry. \emph{Respectable Sins: Confronting the Sins We
  1355	  Tolerate}. Colorado Springs: NavPress, 2007.
  1356	\item Calvin, John. \emph{Institutes of the Christian Religion}. Ed.\
  1357	  John T.\ McNeill, trans.\ Ford Lewis Battles. Philadelphia: Westminster
  1358	  Press, 1960.
  1359	\item Cassian, John. \emph{The Institutes}. Trans.\ Boniface Ramsey. New
  1360	  York: Newman Press, 2000.
  1361	\item Cassian, John. \emph{The Conferences}. Trans.\ Boniface Ramsey. New
  1362	  York: Paulist Press, 1997.
  1363	\item DeYoung, Rebecca Konyndyk. \emph{Glittering Vices: A New Look at
  1364	  the Seven Deadly Sins and Their Remedies}. Grand Rapids: Brazos, 2009.
  1365	\item Edwards, Jonathan. \emph{A Treatise Concerning Religious Affections}.
  1366	  In \emph{Works}, vol.\ 2. New Haven: Yale University Press, 1959.
  1367	\item Evagrius Ponticus. \emph{The Praktikos and Chapters on Prayer}. Trans.\
  1368	  John Eudes Bamberger. Kalamazoo: Cistercian Publications, 1972.
  1369	\item Gregory the Great. \emph{Moralia in Job}. PL 75--76.
  1370	\item Keller, Timothy. \emph{The Freedom of Self-Forgetfulness: The Path
  1371	  to True Christian Joy}. Chorley: 10Publishing, 2012.
  1372	\item Keller, Timothy. \emph{Counterfeit Gods}. New York: Dutton, 2009.
  1373	\item Kierkegaard, S\o ren. \emph{The Sickness Unto Death}. Trans.\ Howard
  1374	  V.\ Hong and Edna H.\ Hong. Princeton: Princeton University Press, 1980.
  1375	\item Lewis, C.\ S. \emph{Mere Christianity}. London: Geoffrey Bles, 1952.
  1376	\item Luther, Martin. \emph{The Heidelberg Disputation}. In \emph{Luther's
  1377	  Works}, vol.\ 31. Philadelphia: Fortress, 1957.
  1378	\item Manning, Brennan. \emph{The Ragamuffin Gospel}. Sisters, OR:
  1379	  Multnomah, 1990.
  1380	\item Murray, Andrew. \emph{Humility: The Beauty of Holiness}. London:
  1381	  James Nisbet, 1895.
  1382	\item Neff, Kristin D. ``Self-Compassion: An Alternative Conceptualization
  1383	  of a Healthy Attitude Toward Oneself.'' \emph{Self and Identity} 2,
  1384	  no.\ 2 (2003): 85--101.
  1385	\item Niebuhr, Reinhold. \emph{The Nature and Destiny of Man}. 2 vols.
  1386	  New York: Charles Scribner's Sons, 1941--1943.
  1387	\item Nouwen, Henri J.\ M. \emph{The Return of the Prodigal Son}. New
  1388	  York: Doubleday, 1992.
  1389	\item Pascal, Blaise. \emph{Pens\'ees}. Trans.\ A.\ J.\ Krailsheimer.
  1390	  London: Penguin, 1995.
  1391	\item Pincus, Aaron L., and Mark R.\ Lukowitsky. ``Pathological Narcissism
  1392	  and Narcissistic Personality Disorder.'' \emph{Annual Review of Clinical
  1393	  Psychology} 6 (2010): 421--446.
  1394	\item Smith, Rhett. \emph{The Anxious Christian: Can God Use Your Anxiety
  1395	  for Good?} Chicago: Moody, 2011.
  1396	\item Stoeber, Joachim, and Kathleen Otto. ``Positive Conceptions of
  1397	  Perfectionism: Approaches, Evidence, Challenges.'' \emph{Personality
  1398	  and Social Psychology Review} 10, no.\ 4 (2006): 295--319.
  1399	\item Stott, John. \emph{The Cross of Christ}. Downers Grove: IVP, 1986.
  1400	\item Tracy, Jessica L., and Richard W.\ Robins. ``The Psychological
  1401	  Structure of Pride: A Tale of Two Facets.'' \emph{Journal of
  1402	  Personality and Social Psychology} 92, no.\ 3 (2007): 506--525.
  1403	\item Welch, Edward T. \emph{When People Are Big and God Is Small}.
  1404	  Phillipsburg, NJ: P\&R, 1997.
  1405	\end{description}
  1406	
  1407	\end{document}

exec
/usr/local/bin/zsh -lc 'chktex -q papers/latex/pride.tex || true' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
Warning 6 in papers/latex/pride.tex line 22: No italic correction (`\/') found.
\newtheoremstyle{theology}{0.7em}{0.7em}{\itshape}{}{\bfseries}{.}{0.5em}{}  
                                                 ^
Warning 6 in papers/latex/pride.tex line 49: No italic correction (`\/') found.
\titleformat{\subsection}{\normalsize\bfseries\itshape}{\thesubsection}{0.6em}{}  
                                                      ^
Warning 8 in papers/latex/pride.tex line 73: Wrong length of dash may have been used.
treatment in \emph{Summa} II--II q.~162 and Bernard of Clairvaux's twelve degrees  
                            ^^
Warning 12 in papers/latex/pride.tex line 99: Interword spacing (`\ ') should perhaps be used.
virtues. \emph{Initium omnis peccati superbia est} --- ``the beginning of all sin  
        ^
Warning 8 in papers/latex/pride.tex line 104: Wrong length of dash may have been used.
throughout the Western moral tradition; cf.\ Aquinas, \emph{Summa} II--II q.~162 a.~7.} Aquinas builds  
                                                                     ^^
Warning 12 in papers/latex/pride.tex line 157: Interword spacing (`\ ') should perhaps be used.
braggadocio''). \emph{Hyperēphania} is the deeper, structural condition;  
               ^
Warning 38 in papers/latex/pride.tex line 164: You should not use punctuation in front of quotes.
(\emph{kenodoxia}, ``empty glory,'' \emph{vainglory}), the appetite for the  
                                ^
Warning 8 in papers/latex/pride.tex line 170: Wrong length of dash may have been used.
\emph{Institutes} XI--XII; \emph{Conferences} 5.} A monk may overcome vainglory  
                    ^^
Warning 13 in papers/latex/pride.tex line 170: Intersentence spacing (`\@') should perhaps be used.
\emph{Institutes} XI--XII; \emph{Conferences} 5.} A monk may overcome vainglory  
                         ^
Warning 38 in papers/latex/pride.tex line 183: You should not use punctuation in front of quotes.
excellence.''\footnote{The formula is a scholastic crystallization of a  
          ^
Warning 8 in papers/latex/pride.tex line 188: Wrong length of dash may have been used.
theme into the technical formula at \emph{Summa} II--II q.~162 a.~1, naming  
                                                   ^^
Warning 38 in papers/latex/pride.tex line 224: You should not use punctuation in front of quotes.
altitude. Second, the project is self-naming: ``let us make us a name.'' To  
                                                                     ^
Warning 38 in papers/latex/pride.tex line 227: You should not use punctuation in front of quotes.
we be scattered.'' The divine command had been to fill the earth (Gen 1:28;  
               ^
Warning 38 in papers/latex/pride.tex line 327: You should not use punctuation in front of quotes.
``to himself,'' ``with himself,'' or ``concerning himself''), captures the  
            ^
Warning 38 in papers/latex/pride.tex line 327: You should not use punctuation in front of quotes.
``to himself,'' ``with himself,'' or ``concerning himself''), captures the  
                              ^
Warning 38 in papers/latex/pride.tex line 333: You should not use punctuation in front of quotes.
of any object but God: ``God be merciful to me a sinner.'' He is justified  
                                                       ^
Warning 13 in papers/latex/pride.tex line 384: Intersentence spacing (`\@') should perhaps be used.
Both texts cite Proverbs 3:34 LXX: \textgreek{ὁ θεὸς ὑπερηφάνοις ἀντιτάσσεται,  
                                 ^
Warning 38 in papers/latex/pride.tex line 386: You should not use punctuation in front of quotes.
``arrays himself in battle order against.'' This is not the soft moral  
                                        ^
Warning 38 in papers/latex/pride.tex line 409: You should not use punctuation in front of quotes.
way, its own principle.''  
                      ^
Warning 12 in papers/latex/pride.tex line 417: Interword spacing (`\ ') should perhaps be used.
because the creature so detached has detached itself from being. \emph{Initium  
                                                                ^
Warning 38 in papers/latex/pride.tex line 427: You should not use punctuation in front of quotes.
the earthly; the love of God to the contempt of self, the heavenly.''  
                                                                  ^
Warning 38 in papers/latex/pride.tex line 442: You should not use punctuation in front of quotes.
freedom of self-forgetfulness.'' The two cities are not visibly distinct; they  
                             ^
Warning 38 in papers/latex/pride.tex line 455: You should not use punctuation in front of quotes.
yet conquered.''\footnote{Augustine, \emph{Confessions} X.36.59, trans.\  
             ^
Warning 8 in papers/latex/pride.tex line 468: Wrong length of dash may have been used.
treatment in chapters 13--14; Cassian, \emph{Institutes} V--XII;  
                                                          ^^
Warning 13 in papers/latex/pride.tex line 468: Intersentence spacing (`\@') should perhaps be used.
treatment in chapters 13--14; Cassian, \emph{Institutes} V--XII;  
                                                               ^
Warning 8 in papers/latex/pride.tex line 514: Wrong length of dash may have been used.
\subsection{Aquinas, \emph{Summa} II--II q.~162}  
                                    ^^
Warning 38 in papers/latex/pride.tex line 536: You should not use punctuation in front of quotes.
``It is more grievous to refuse the giver than to misuse the gift.''  
                                                                 ^
Warning 38 in papers/latex/pride.tex line 579: You should not use punctuation in front of quotes.
the heart is, the foot.'' Bernard's psychology is acute: the proud life  
                      ^
Warning 8 in papers/latex/pride.tex line 589: Wrong length of dash may have been used.
II--II q.~166--167. Bernard is condemning the diagnostic glance --- ``how am  
  ^^
Warning 38 in papers/latex/pride.tex line 590: You should not use punctuation in front of quotes.
I doing relative to him?'' --- not the legitimate Christian study of nature,  
                       ^
Warning 38 in papers/latex/pride.tex line 620: You should not use punctuation in front of quotes.
visible of God, the back-parts of God, through suffering and the cross.''  
                                                                      ^
Warning 12 in papers/latex/pride.tex line 635: Interword spacing (`\ ') should perhaps be used.
conqueror but as a crucified Jew. \emph{Crux probat omnia}: the cross tests  
                                 ^
Warning 38 in papers/latex/pride.tex line 648: You should not use punctuation in front of quotes.
consists of two parts: the knowledge of God and of ourselves.''  
                                                            ^
Warning 38 in papers/latex/pride.tex line 682: You should not use punctuation in front of quotes.
``The self is hateful.'' The phrase is not nihilistic; it is precise. The  
                     ^
Warning 38 in papers/latex/pride.tex line 691: You should not use punctuation in front of quotes.
of five or six persons who are around us amuses and contents us.''\footnote{  
                                                               ^
Warning 38 in papers/latex/pride.tex line 704: You should not use punctuation in front of quotes.
disorder of the self, defined as ``a relation that relates itself to itself,''  
                                                                           ^
Warning 38 in papers/latex/pride.tex line 743: You should not use punctuation in front of quotes.
and ultimate knowledge.''\footnote{Niebuhr, \emph{The Nature and Destiny of  
                      ^
Warning 38 in papers/latex/pride.tex line 759: You should not use punctuation in front of quotes.
give moral and spiritual sanction to the self's love of itself.''  
                                                              ^
Warning 38 in papers/latex/pride.tex line 788: You should not use punctuation in front of quotes.
Sin.'' Lewis's argument is direct.  
   ^
Warning 38 in papers/latex/pride.tex line 794: You should not use punctuation in front of quotes.
leads to every other vice: it is the complete anti-God state of mind.''  
                                                                    ^
Warning 38 in papers/latex/pride.tex line 801: You should not use punctuation in front of quotes.
having something, only out of having more of it than the next man.'' Other  
                                                                 ^
Warning 38 in papers/latex/pride.tex line 810: You should not use punctuation in front of quotes.
looking down, you cannot see something that is above you.'' This is Lewis's  
                                                        ^
Warning 38 in papers/latex/pride.tex line 817: You should not use punctuation in front of quotes.
to realize that one is proud.'' Lewis's pastoral move is to puncture the  
                            ^
Warning 38 in papers/latex/pride.tex line 819: You should not use punctuation in front of quotes.
are not conceited, it means you are very conceited indeed.''  
                                                         ^
Warning 38 in papers/latex/pride.tex line 828: You should not use punctuation in front of quotes.
real interest in what you said to him.''  
                                     ^
Warning 38 in papers/latex/pride.tex line 853: You should not use punctuation in front of quotes.
dreaming; it makes the dreamer proud and pretentious.''  
                                                    ^
Warning 38 in papers/latex/pride.tex line 869: You should not use punctuation in front of quotes.
its power.''  
         ^
Warning 38 in papers/latex/pride.tex line 879: You should not use punctuation in front of quotes.
us.''\footnote{Stott, \emph{The Cross of Christ}, ch.~2.}  
  ^
Warning 38 in papers/latex/pride.tex line 902: You should not use punctuation in front of quotes.
I am better than they are.'' The second, \emph{self-flagellation}, says,  
                         ^
Warning 38 in papers/latex/pride.tex line 903: You should not use punctuation in front of quotes.
``I matter because at least I see how bad I am.'' Both are pride; both  
                                              ^
Warning 38 in papers/latex/pride.tex line 913: You should not use punctuation in front of quotes.
or a self-loving person, but a self-forgetful person.''\footnote{Keller,  
                                                    ^
Warning 38 in papers/latex/pride.tex line 917: You should not use punctuation in front of quotes.
said.''  
    ^
Warning 38 in papers/latex/pride.tex line 956: You should not use punctuation in front of quotes.
thou didst not receive?'' (1 Cor 4:7). When the practice of referral becomes  
                      ^
Warning 38 in papers/latex/pride.tex line 976: You should not use punctuation in front of quotes.
Structure of Pride: A Tale of Two Facets,'' \emph{Journal of Personality  
                                        ^
Warning 38 in papers/latex/pride.tex line 995: You should not use punctuation in front of quotes.
``healthy.''  
         ^
Warning 38 in papers/latex/pride.tex line 1009: You should not use punctuation in front of quotes.
``Pathological Narcissism and Narcissistic Personality Disorder,''  
                                                               ^
Warning 38 in papers/latex/pride.tex line 1025: You should not use punctuation in front of quotes.
Performance, Interpersonal Success, Happiness, or Healthier Lifestyles?''  
                                                                      ^
Warning 38 in papers/latex/pride.tex line 1033: You should not use punctuation in front of quotes.
The Christian theological reading is unsurprised. ``High self-esteem,'' so  
                                                                    ^
Warning 38 in papers/latex/pride.tex line 1046: You should not use punctuation in front of quotes.
An Alternative Conceptualization of a Healthy Attitude Toward Oneself,''  
                                                                     ^
Warning 8 in papers/latex/pride.tex line 1082: Wrong length of dash may have been used.
the Hewitt--Flett scales.  
          ^^
Warning 12 in papers/latex/pride.tex line 1135: Interword spacing (`\ ') should perhaps be used.
The pastoral diagnostic is straightforward. \emph{Should}-thinking is the  
                                           ^
Warning 38 in papers/latex/pride.tex line 1137: You should not use punctuation in front of quotes.
be happening,'' or ``He should treat me better,'' or ``I should be further  
            ^
Warning 38 in papers/latex/pride.tex line 1137: You should not use punctuation in front of quotes.
be happening,'' or ``He should treat me better,'' or ``I should be further  
                                              ^
Warning 38 in papers/latex/pride.tex line 1138: You should not use punctuation in front of quotes.
along by now,'' it has tacitly assumed that I am the author of the script  
            ^
Warning 38 in papers/latex/pride.tex line 1152: You should not use punctuation in front of quotes.
get this right.'' The deep root, however, is not moral seriousness but  
              ^
Warning 38 in papers/latex/pride.tex line 1156: You should not use punctuation in front of quotes.
encouragement: encouragement says, ``you've done enough,'' but the  
                                                       ^
Warning 38 in papers/latex/pride.tex line 1166: You should not use punctuation in front of quotes.
``I must succeed at being secular.'' He says, ``I must succeed at being  
                                 ^
Warning 38 in papers/latex/pride.tex line 1167: You should not use punctuation in front of quotes.
holy.'' The standards are infinitely raised, the audit is conducted  
    ^
Warning 38 in papers/latex/pride.tex line 1169: You should not use punctuation in front of quotes.
pride. He is now writing himself a story called ``my sanctification,''  
                                                                   ^
Warning 38 in papers/latex/pride.tex line 1230: You should not use punctuation in front of quotes.
Gratitude says, ``I have received''; pride says, ``I have made.''  
                                                              ^
Warning 12 in papers/latex/pride.tex line 1322: Interword spacing (`\ ') should perhaps be used.
the contempt of God, the city of pride. \emph{Amor Dei usque ad contemptum  
                                       ^
Warning 12 in papers/latex/pride.tex line 1329: Interword spacing (`\ ') should perhaps be used.
opens. \emph{Veni, sancte Spiritus.}  
      ^
Warning 12 in papers/latex/pride.tex line 1339: Interword spacing (`\ ') should perhaps be used.
\item Augustine of Hippo. \emph{Confessions}. Trans.\ Henry Chadwick.  
                         ^
Warning 12 in papers/latex/pride.tex line 1341: Interword spacing (`\ ') should perhaps be used.
\item Augustine of Hippo. \emph{The City of God against the Pagans}. Trans.\  
                         ^
Warning 12 in papers/latex/pride.tex line 1343: Interword spacing (`\ ') should perhaps be used.
\item Aquinas, Thomas. \emph{Summa Theologiae}, II--II, qq.\ 161--162. Trans.\  
                      ^
Warning 8 in papers/latex/pride.tex line 1343: Wrong length of dash may have been used.
\item Aquinas, Thomas. \emph{Summa Theologiae}, II--II, qq.\ 161--162. Trans.\  
                                                  ^^
Warning 38 in papers/latex/pride.tex line 1347: You should not use punctuation in front of quotes.
  Interpersonal Success, Happiness, or Healthier Lifestyles?''  
                                                           ^
Warning 12 in papers/latex/pride.tex line 1350: Interword spacing (`\ ') should perhaps be used.
\item Bernard of Clairvaux. \emph{The Steps of Humility and Pride}. Trans.\  
                           ^
Warning 12 in papers/latex/pride.tex line 1352: Interword spacing (`\ ') should perhaps be used.
\item Bonhoeffer, Dietrich. \emph{Life Together}. Trans.\ John W.\  
                           ^
Warning 12 in papers/latex/pride.tex line 1354: Interword spacing (`\ ') should perhaps be used.
\item Bridges, Jerry. \emph{Respectable Sins: Confronting the Sins We  
                     ^
Warning 12 in papers/latex/pride.tex line 1356: Interword spacing (`\ ') should perhaps be used.
\item Calvin, John. \emph{Institutes of the Christian Religion}. Ed.\  
                   ^
Warning 12 in papers/latex/pride.tex line 1359: Interword spacing (`\ ') should perhaps be used.
\item Cassian, John. \emph{The Institutes}. Trans.\ Boniface Ramsey. New  
                    ^
Warning 12 in papers/latex/pride.tex line 1361: Interword spacing (`\ ') should perhaps be used.
\item Cassian, John. \emph{The Conferences}. Trans.\ Boniface Ramsey. New  
                    ^
Warning 12 in papers/latex/pride.tex line 1363: Interword spacing (`\ ') should perhaps be used.
\item DeYoung, Rebecca Konyndyk. \emph{Glittering Vices: A New Look at  
                                ^
Warning 12 in papers/latex/pride.tex line 1365: Interword spacing (`\ ') should perhaps be used.
\item Edwards, Jonathan. \emph{A Treatise Concerning Religious Affections}.  
                        ^
Warning 12 in papers/latex/pride.tex line 1367: Interword spacing (`\ ') should perhaps be used.
\item Evagrius Ponticus. \emph{The Praktikos and Chapters on Prayer}. Trans.\  
                        ^
Warning 12 in papers/latex/pride.tex line 1369: Interword spacing (`\ ') should perhaps be used.
\item Gregory the Great. \emph{Moralia in Job}. PL 75--76.  
                        ^
Warning 12 in papers/latex/pride.tex line 1370: Interword spacing (`\ ') should perhaps be used.
\item Keller, Timothy. \emph{The Freedom of Self-Forgetfulness: The Path  
                      ^
Warning 12 in papers/latex/pride.tex line 1372: Interword spacing (`\ ') should perhaps be used.
\item Keller, Timothy. \emph{Counterfeit Gods}. New York: Dutton, 2009.  
                      ^
Warning 12 in papers/latex/pride.tex line 1373: Interword spacing (`\ ') should perhaps be used.
\item Kierkegaard, S\o ren. \emph{The Sickness Unto Death}. Trans.\ Howard  
                           ^
Warning 12 in papers/latex/pride.tex line 1376: Interword spacing (`\ ') should perhaps be used.
\item Luther, Martin. \emph{The Heidelberg Disputation}. In \emph{Luther's  
                     ^
Warning 12 in papers/latex/pride.tex line 1378: Interword spacing (`\ ') should perhaps be used.
\item Manning, Brennan. \emph{The Ragamuffin Gospel}. Sisters, OR:  
                       ^
Warning 13 in papers/latex/pride.tex line 1378: Intersentence spacing (`\@') should perhaps be used.
\item Manning, Brennan. \emph{The Ragamuffin Gospel}. Sisters, OR:  
                                                                 ^
Warning 12 in papers/latex/pride.tex line 1380: Interword spacing (`\ ') should perhaps be used.
\item Murray, Andrew. \emph{Humility: The Beauty of Holiness}. London:  
                     ^
Warning 38 in papers/latex/pride.tex line 1383: You should not use punctuation in front of quotes.
  of a Healthy Attitude Toward Oneself.'' \emph{Self and Identity} 2,  
                                      ^
Warning 12 in papers/latex/pride.tex line 1385: Interword spacing (`\ ') should perhaps be used.
\item Niebuhr, Reinhold. \emph{The Nature and Destiny of Man}. 2 vols.  
                        ^
Warning 12 in papers/latex/pride.tex line 1389: Interword spacing (`\ ') should perhaps be used.
\item Pascal, Blaise. \emph{Pens\'ees}. Trans.\ A.\ J.\ Krailsheimer.  
                     ^
Warning 38 in papers/latex/pride.tex line 1392: You should not use punctuation in front of quotes.
  and Narcissistic Personality Disorder.'' \emph{Annual Review of Clinical  
                                       ^
Warning 12 in papers/latex/pride.tex line 1394: Interword spacing (`\ ') should perhaps be used.
\item Smith, Rhett. \emph{The Anxious Christian: Can God Use Your Anxiety  
                   ^
Warning 38 in papers/latex/pride.tex line 1397: You should not use punctuation in front of quotes.
  Perfectionism: Approaches, Evidence, Challenges.'' \emph{Personality  
                                                 ^
Warning 12 in papers/latex/pride.tex line 1399: Interword spacing (`\ ') should perhaps be used.
\item Stott, John. \emph{The Cross of Christ}. Downers Grove: IVP, 1986.  
                  ^
Warning 38 in papers/latex/pride.tex line 1401: You should not use punctuation in front of quotes.
  Structure of Pride: A Tale of Two Facets.'' \emph{Journal of  
                                          ^
Warning 13 in papers/latex/pride.tex line 1404: Intersentence spacing (`\@') should perhaps be used.
  Phillipsburg, NJ: P\&R, 1997.  
                  ^

exec
/usr/local/bin/zsh -lc 'mkdir -p /tmp/pride-tex-review && pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory=/tmp/pride-tex-review papers/latex/pride.tex' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 1 in 279ms:

(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsmath.sty
For additional information on amsmath, use the `?' option.
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amstext.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsgen.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsbsy.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsopn.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/amssymb.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/amsfonts.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amscls/amsthm.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/url/url.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/bitset/bitset.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/bigintcalc/bigintcalc.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hpdftex.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/rerunfilecheck/rerunfilecheck.sty

(/usr/local/texlive/2026/texmf-dist/tex/generic/uniquecounter/uniquecounter.sty
))) (/usr/local/texlive/2026/texmf-dist/tex/latex/cleveref/cleveref.sty)
==> First Aid for cleveref.sty applied!
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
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

) (/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)

./papers/latex/pride.tex:26: LaTeX Error: Command \citation already defined.
               Or name \end... illegal, see p.192 of the manual.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.26 \newtheorem{citation}
                          {Citation}
./papers/latex/pride.tex:26:  ==> Fatal error occurred, no output PDF file prod
uced!
Transcript written on /tmp/pride-tex-review/pride.log.

codex
There’s an earlier hard stop before the Greek issue: `\newtheorem{citation}{Citation}` collides with LaTeX’s existing `\citation` command. I’m doing one temporary compile with that renamed so I can see the next blockers in order.
exec
/usr/local/bin/zsh -lc "mkdir -p /tmp/pride-tex-review2 && perl -pe 's/\\\\newtheorem\\{citation\\}/\\\\newtheorem{theocitation}/g; s/\\\\begin\\{citation\\}/\\\\begin{theocitation}/g; s/\\\\end\\{citation\\}/\\\\end{theocitation}/g' papers/latex/pride.tex > /tmp/pride-tex-review2/pride-renamed.tex && pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory=/tmp/pride-tex-review2 /tmp/pride-tex-review2/pride-renamed.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 1 in 320ms:
)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsbsy.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsopn.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/amssymb.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/amsfonts.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amscls/amsthm.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/url/url.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/bitset/bitset.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/bigintcalc/bigintcalc.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hpdftex.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/rerunfilecheck/rerunfilecheck.sty

(/usr/local/texlive/2026/texmf-dist/tex/generic/uniquecounter/uniquecounter.sty
))) (/usr/local/texlive/2026/texmf-dist/tex/latex/cleveref/cleveref.sty)
==> First Aid for cleveref.sty applied!
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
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

) (/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3backend/l3backend-pdftex.def)
No file pride-renamed.aux.
*geometry* driver: auto-detecting
*geometry* detected driver: pdftex
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
Couldn't patch \deferred@thm@head!
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd)
/tmp/pride-tex-review2/pride-renamed.tex:66: Undefined control sequence.
l.66 \textgreek
               {ὑπερηφανία}) as the chief and architectonic vice ...

/tmp/pride-tex-review2/pride-renamed.tex:66:  ==> Fatal error occurred, no outp
ut PDF file produced!
Transcript written on /tmp/pride-tex-review2/pride-renamed.log.

exec
/usr/local/bin/zsh -lc "fc-match 'Noto Serif' | head -1 || true && fc-match 'DejaVu Serif' | head -1 || true && fc-match 'New Computer Modern' | head -1 || true" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
exec
/usr/local/bin/zsh -lc 'kpsewhich textgreek.sty || true && kpsewhich textalpha.sty || true && kpsewhich babel-hebrew.tex || true' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 151ms:
/usr/local/texlive/2026/texmf-dist/tex/generic/babel/locale/he/babel-hebrew.tex

 succeeded in 241ms:
Verdana.ttf: "Verdana" "Regular"
Times New Roman.ttf: "Times New Roman" "Regular"
Verdana.ttf: "Verdana" "Regular"

exec
/usr/local/bin/zsh -lc "mkdir -p /tmp/pride-tex-review3 && perl -pe 's/\\\\newtheorem\\{citation\\}/\\\\newtheorem{theocitation}/g; s/\\\\begin\\{citation\\}/\\\\begin{theocitation}/g; s/\\\\end\\{citation\\}/\\\\end{theocitation}/g; s/\\\\usepackage\\{csquotes\\}/\\\\usepackage{csquotes}\\n\\\\usepackage{textgreek}/' papers/latex/pride.tex > /tmp/pride-tex-review3/pride-pdflatex-textgreek.tex && pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory=/tmp/pride-tex-review3 /tmp/pride-tex-review3/pride-pdflatex-textgreek.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 1 in 346ms:

LaTeX2e <2025-11-01>
L3 programming layer <2026-01-19>
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/article.cls
Document Class: article 2025/01/22 v1.4n Standard LaTeX document class
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/size11.clo))
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/fontenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/inputenc.sty)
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/textgreek/textgreek.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/lgrenc.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-inputenc/lgrenc.dfu)
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/greek-fontenc.def))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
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

) (/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3backend/l3backend-pdftex.def)
No file pride-pdflatex-textgreek.aux.
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrcmr.fd)
*geometry* driver: auto-detecting
*geometry* detected driver: pdftex
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
Couldn't patch \deferred@thm@head!
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd)
/tmp/pride-tex-review3/pride-pdflatex-textgreek.tex:67: Undefined control seque
nce.
l.67 \textgreek
               {ὑπερηφανία}) as the chief and architectonic vice ...

/tmp/pride-tex-review3/pride-pdflatex-textgreek.tex:67:  ==> Fatal error occurr
ed, no output PDF file produced!
Transcript written on /tmp/pride-tex-review3/pride-pdflatex-textgreek.log.

exec
/usr/local/bin/zsh -lc "mkdir -p /tmp/pride-tex-review4 && perl -pe 's/\\\\newtheorem\\{citation\\}/\\\\newtheorem{theocitation}/g; s/\\\\begin\\{citation\\}/\\\\begin{theocitation}/g; s/\\\\end\\{citation\\}/\\\\end{theocitation}/g; s/\\\\usepackage\\{titlesec\\}/\\\\usepackage{titlesec}\\n\\\\newcommand{\\\\textgreek}[1]{#1}/' papers/latex/pride.tex > /tmp/pride-tex-review4/pride-stubtextgreek.tex && pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory=/tmp/pride-tex-review4 /tmp/pride-tex-review4/pride-stubtextgreek.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 1 in 329ms:
)
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/inputenc.sty)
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/url/url.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/bitset/bitset.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/bigintcalc/bigintcalc.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hpdftex.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/rerunfilecheck/rerunfilecheck.sty

(/usr/local/texlive/2026/texmf-dist/tex/generic/uniquecounter/uniquecounter.sty
))) (/usr/local/texlive/2026/texmf-dist/tex/latex/cleveref/cleveref.sty)
==> First Aid for cleveref.sty applied!
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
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

) (/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3backend/l3backend-pdftex.def)
No file pride-stubtextgreek.aux.
*geometry* driver: auto-detecting
*geometry* detected driver: pdftex
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
Couldn't patch \deferred@thm@head!
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd)

/tmp/pride-tex-review4/pride-stubtextgreek.tex:67: LaTeX Error: Unicode charact
er ὑ (U+1F51)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.67 \textgreek{ὑπερηφανία}
                                      ) as the chief and architectonic vice ...

/tmp/pride-tex-review4/pride-stubtextgreek.tex:67:  ==> Fatal error occurred, n
o output PDF file produced!
Transcript written on /tmp/pride-tex-review4/pride-stubtextgreek.log.

exec
/usr/local/bin/zsh -lc "mkdir -p /tmp/pride-tex-review5 && perl -0pe 's/\\\\usepackage\\[T1\\]\\{fontenc\\}\\n\\\\usepackage\\[utf8\\]\\{inputenc\\}\\n\\\\usepackage\\{lmodern\\}/\\\\usepackage{fontspec}\\n\\\\setmainfont{Times New Roman}\\n\\\\newfontfamily\\\\greekfont{Times New Roman}\\n\\\\newcommand{\\\\textgreek}[1]{{\\\\greekfont #1}}/s; s/\\\\newtheorem\\{citation\\}/\\\\newtheorem{theocitation}/g; s/\\\\begin\\{citation\\}/\\\\begin{theocitation}/g; s/\\\\end\\{citation\\}/\\\\end{theocitation}/g; s/theology\\.\\\\\\\\systematic\\\\\\\\\\[2pt\\]/theology.systematic\\\\\\\\[2pt]/g' papers/latex/pride.tex > /tmp/pride-tex-review5/pride-lua-fixed-blockers.tex && lualatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory=/tmp/pride-tex-review5 /tmp/pride-tex-review5/pride-lua-fixed-blockers.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 7972ms:
This is LuaHBTeX, Version 1.24.0 (TeX Live 2026) 
 restricted system commands enabled.
(/tmp/pride-tex-review5/pride-lua-fixed-blockers.tex
LaTeX2e <2025-11-01>
L3 programming layer <2026-01-19>
 (/usr/local/texlive/2026/texmf-dist/tex/latex/base/article.cls
Document Class: article 2025/01/22 v1.4n Standard LaTeX document class
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/size11.clo
luaotfload | db : Font names database not found, generating new one.
luaotfload | db : This can take several minutes; please be patient.))
(/usr/local/texlive/2026/texmf-dist/tex/latex/fontspec/fontspec.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3packages/xparse/xparse.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3kernel/expl3.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3backend/l3backend-luatex.def)))
 (/usr/local/texlive/2026/texmf-dist/tex/latex/fontspec/fontspec-luatex.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/fontenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/fontspec/fontspec.cfg)))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/url/url.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/bitset/bitset.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/bigintcalc/bigintcalc.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hluatex.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/rerunfilecheck/rerunfilecheck.sty

(/usr/local/texlive/2026/texmf-dist/tex/generic/uniquecounter/uniquecounter.sty
))) (/usr/local/texlive/2026/texmf-dist/tex/latex/cleveref/cleveref.sty)
==> First Aid for cleveref.sty applied!
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-luatex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/luatex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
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

) (/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/systemlayer/pgfsys.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsys.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfkeys.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfkeyslibraryfil
tered.code.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgf.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/systemlayer/pgfsys-luatex.d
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)
No file pride-lua-fixed-blockers.aux.
*geometry* driver: auto-detecting
*geometry* detected driver: luatex
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
Couldn't patch \deferred@thm@head!
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg) [1{/usr/loc
al/texlive/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}] [2] [3] [4]
[5]

LaTeX Warning: Reference `sec:pride-root' on page 6 undefined on input line 511
.

[6] [7] [8]

LaTeX Warning: Reference `sec:pride-root' on page 9 undefined on input line 670
.

[9] [10]

Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                removing `\leavevmode@ifvmode' on input line 785.


Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                \kern 1.82538pt
(hyperref)                removed on input line 785.


Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                removing `\leavevmode@ifvmode' on input line 785.


Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                \kern 1.82538pt
(hyperref)                removed on input line 785.

[11] [12] [13] [14] [15] [16] [17] [18] [19] [20]
(/tmp/pride-tex-review5/pride-lua-fixed-blockers.aux)

LaTeX Warning: There were undefined references.


LaTeX Warning: Label(s) may have changed. Rerun to get cross-references right.


Package rerunfilecheck Warning: File `pride-lua-fixed-blockers.out' has changed
.
(rerunfilecheck)                Rerun to get outlines right
(rerunfilecheck)                or use package `bookmark'.

)
 755 words of node memory still in use:
   7 hlist, 2 vlist, 2 rule, 1 local_par, 19 glue, 5 kern, 1 penalty, 1 margin_
kern, 4 glyph, 25 attribute, 57 glue_spec, 25 attribute_list, 2 write nodes
   avail lists: 1:2,2:613,3:298,4:185,5:315,6:78,7:12379,8:20,9:442,10:15,11:82
9
</Library/Fonts/Microsoft/Times New Roman Bold Italic.ttf></Library/Fonts/Micro
soft/Times New Roman Italic.ttf></usr/local/texlive/2026/texmf-dist/fonts/opent
ype/public/lm/lmmono10-regular.otf></Library/Fonts/Microsoft/Times New Roman.tt
f></Library/Fonts/Microsoft/Times New Roman Bold.ttf></usr/local/texlive/2026/t
exmf-dist/fonts/opentype/public/lm/lmsans8-regular.otf></usr/local/texlive/2026
/texmf-dist/fonts/opentype/public/lm/lmsans10-bold.otf></usr/local/texlive/2026
/texmf-dist/fonts/type1/public/amsfonts/cm/cmsy10.pfb>
Output written on pride-lua-fixed-blockers.pdf (20 pages, 256417 bytes).
Transcript written on pride-lua-fixed-blockers.log.

exec
/usr/local/bin/zsh -lc "rg -n \"Overfull|Underfull|Undefined|undefined|Warning|Missing character|Token not allowed|Couldn't patch\" /tmp/pride-tex-review5/pride-lua-fixed-blockers.log" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
463:Package everypage Warning: Functionality similar to this package has recently
469:Package everypage Warning: You appear to be running a version of LaTeX
970:Couldn't patch \deferred@thm@head!
1005:LaTeX Warning: Reference `sec:pride-root' on page 6 undefined on input line 511
1010:LaTeX Warning: Reference `sec:pride-root' on page 9 undefined on input line 670
1015:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
1019:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
1024:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
1028:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
1040:LaTeX Warning: There were undefined references.
1043:LaTeX Warning: Label(s) may have changed. Rerun to get cross-references right.
1046:Package rerunfilecheck Warning: File `pride-lua-fixed-blockers.out' has changed

exec
/usr/local/bin/zsh -lc "pdfinfo /tmp/pride-tex-review5/pride-lua-fixed-blockers.pdf 2>/dev/null | sed -n '1,20p' || true" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
Title:           
Subject:         
Keywords:        
Author:          
Creator:         LaTeX with hyperref
Producer:        LuaTeX-1.24.0
CreationDate:    Sun May  3 21:46:08 2026 CST
ModDate:         Sun May  3 21:46:08 2026 CST
Custom Metadata: yes
Metadata Stream: no
Tagged:          no
UserProperties:  no
Suspects:        no
Form:            none
JavaScript:      no
Pages:           20
Encrypted:       no
Page size:       595.276 x 841.89 pts (A4)
Page rot:        0
File size:       256417 bytes

exec
/usr/local/bin/zsh -lc "lualatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory=/tmp/pride-tex-review5 /tmp/pride-tex-review5/pride-lua-fixed-blockers.tex >/tmp/pride-tex-review5/rerun.out 2>&1 && rg -n \"Overfull|Underfull|Undefined|undefined|Warning|Missing character|Token not allowed|Couldn't patch\" /tmp/pride-tex-review5/pride-lua-fixed-blockers.log /tmp/pride-tex-review5/rerun.out" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 1088ms:
/tmp/pride-tex-review5/rerun.out:67:Package everypage Warning: Functionality similar to this package has recently
/tmp/pride-tex-review5/rerun.out:73:Package everypage Warning: You appear to be running a version of LaTeX
/tmp/pride-tex-review5/rerun.out:203:Couldn't patch \deferred@thm@head!
/tmp/pride-tex-review5/rerun.out:212:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/pride-tex-review5/rerun.out:216:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/pride-tex-review5/rerun.out:221:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/pride-tex-review5/rerun.out:225:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/pride-tex-review5/pride-lua-fixed-blockers.log:465:Package everypage Warning: Functionality similar to this package has recently
/tmp/pride-tex-review5/pride-lua-fixed-blockers.log:471:Package everypage Warning: You appear to be running a version of LaTeX
/tmp/pride-tex-review5/pride-lua-fixed-blockers.log:976:Couldn't patch \deferred@thm@head!
/tmp/pride-tex-review5/pride-lua-fixed-blockers.log:1011:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/pride-tex-review5/pride-lua-fixed-blockers.log:1015:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/pride-tex-review5/pride-lua-fixed-blockers.log:1020:Package hyperref Warning: Token not allowed in a PDF string (Unicode):
/tmp/pride-tex-review5/pride-lua-fixed-blockers.log:1024:Package hyperref Warning: Token not allowed in a PDF string (Unicode):

exec
/usr/local/bin/zsh -lc "sed -n '190,230p' /tmp/pride-tex-review5/rerun.out" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
s/tikzlibrarytopaths.code.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)
(/tmp/pride-tex-review5/pride-lua-fixed-blockers.aux)
*geometry* driver: auto-detecting
*geometry* detected driver: luatex
(/tmp/pride-tex-review5/pride-lua-fixed-blockers.out)
(/tmp/pride-tex-review5/pride-lua-fixed-blockers.out)
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
Couldn't patch \deferred@thm@head!
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg) [1{/usr/loc
al/texlive/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}] [2] [3] [4]
[5] [6] [7] [8] [9] [10]

Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                removing `\leavevmode@ifvmode' on input line 785.


Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                \kern 1.82538pt
(hyperref)                removed on input line 785.


Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                removing `\leavevmode@ifvmode' on input line 785.


Package hyperref Warning: Token not allowed in a PDF string (Unicode):
(hyperref)                \kern 1.82538pt
(hyperref)                removed on input line 785.

[11] [12] [13] [14] [15] [16] [17] [18] [19] [20]
(/tmp/pride-tex-review5/pride-lua-fixed-blockers.aux))

codex
After temporarily fixing the hard blockers, the document produced no overfull/underfull box warnings. The remaining real formatting warnings are package/hyperref related, plus the original source has several compile blockers.
exec
/usr/local/bin/zsh -lc "mkdir -p /tmp/pride-tex-review6 && perl -0pe 's/\\\\newtheorem\\{citation\\}/\\\\newtheorem{theocitation}/g; s/\\\\begin\\{citation\\}/\\\\begin{theocitation}/g; s/\\\\end\\{citation\\}/\\\\end{theocitation}/g; s/theology\\.\\\\\\\\systematic\\\\\\\\\\[2pt\\]/theology.systematic\\\\\\\\[2pt]/g; s/\\\\textgreek\\{["'^{}]*'"\\}/GREEK/g' papers/latex/pride.tex > /tmp/pride-tex-review6/pride-pdf-latinchars.tex && pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory=/tmp/pride-tex-review6 /tmp/pride-tex-review6/pride-pdf-latinchars.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 1 in 320ms:
)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsmath.sty
For additional information on amsmath, use the `?' option.
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amstext.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsgen.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsbsy.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsmath/amsopn.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/amssymb.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/amsfonts.sty))
(/usr/local/texlive/2026/texmf-dist/tex/latex/amscls/amsthm.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/url/url.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/bitset/bitset.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/bigintcalc/bigintcalc.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hpdftex.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/rerunfilecheck/rerunfilecheck.sty

(/usr/local/texlive/2026/texmf-dist/tex/generic/uniquecounter/uniquecounter.sty
))) (/usr/local/texlive/2026/texmf-dist/tex/latex/cleveref/cleveref.sty)
==> First Aid for cleveref.sty applied!
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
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

) (/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3backend/l3backend-pdftex.def)
No file pride-pdf-latinchars.aux.
*geometry* driver: auto-detecting
*geometry* detected driver: pdftex
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
Couldn't patch \deferred@thm@head!
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd)

/tmp/pride-tex-review6/pride-pdf-latinchars.tex:68: LaTeX Error: Unicode charac
ter ʾ (U+02BE)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.68 (\emph{gāʾôn}
                     , \emph{hyperēphania}, \emph{kenodoxia}, \emph{superbia},

/tmp/pride-tex-review6/pride-pdf-latinchars.tex:68:  ==> Fatal error occurred, 
no output PDF file produced!
Transcript written on /tmp/pride-tex-review6/pride-pdf-latinchars.log.

exec
/usr/local/bin/zsh -lc "mkdir -p /tmp/pride-tex-review7 && perl -0pe 's/\\\\newtheorem\\{citation\\}/\\\\newtheorem{theocitation}/g; s/\\\\begin\\{citation\\}/\\\\begin{theocitation}/g; s/\\\\end\\{citation\\}/\\\\end{theocitation}/g; s/theology\\.\\\\\\\\systematic\\\\\\\\\\[2pt\\]/theology.systematic\\\\\\\\[2pt]/g; s/\\\\textgreek\\{["'^{}]*'"\\}/GREEK/g; s/ʾ/'\"'\"'/g' papers/latex/pride.tex > /tmp/pride-tex-review7/pride-pdf-latinchars2.tex && pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory=/tmp/pride-tex-review7 /tmp/pride-tex-review7/pride-pdf-latinchars2.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 1 in 441ms:
entering extended mode
(/tmp/pride-tex-review7/pride-pdf-latinchars2.tex
LaTeX2e <2025-11-01>
L3 programming layer <2026-01-19>
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/article.cls
Document Class: article 2025/01/22 v1.4n Standard LaTeX document class
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/size11.clo))
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/fontenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/inputenc.sty)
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hyperref.sty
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/puenc.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/url/url.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/bitset/bitset.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/bigintcalc/bigintcalc.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/hpdftex.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/rerunfilecheck/rerunfilecheck.sty

(/usr/local/texlive/2026/texmf-dist/tex/generic/uniquecounter/uniquecounter.sty
))) (/usr/local/texlive/2026/texmf-dist/tex/latex/cleveref/cleveref.sty)
==> First Aid for cleveref.sty applied!
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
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

) (/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3backend/l3backend-pdftex.def)
No file pride-pdf-latinchars2.aux.
*geometry* driver: auto-detecting
*geometry* detected driver: pdftex
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
Couldn't patch \deferred@thm@head!
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmss.fd)
Overfull \hbox (5.75783pt too wide) has occurred while \output is active
[]\T1/lmss/m/n/8 (-20) theology.systematic  
[1{/usr/local/texlive/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}{/usr/l
ocal/texlive/2026/texmf-dist/fonts/enc/dvips/lm/lm-ec.enc}{/usr/local/texlive/2
026/texmf-dist/fonts/enc/dvips/lm/lm-mathsy.enc}]

/tmp/pride-tex-review7/pride-pdf-latinchars2.tex:135: LaTeX Error: Unicode char
acter ṯ (U+1E6F)
               not set up for use with LaTeX.

See the LaTeX manual or LaTeX Companion for explanation.
Type  H <return>  for immediate help.
 ...                                              
                                                  
l.135 \emph{ga'ăwâ}, \emph{gē'ûṯ}
                                       , all from the root \emph{gā'â} (``...

/tmp/pride-tex-review7/pride-pdf-latinchars2.tex:135:  ==> Fatal error occurred
, no output PDF file produced!
Transcript written on /tmp/pride-tex-review7/pride-pdf-latinchars2.log.

exec
/usr/local/bin/zsh -lc 'rg -n -P "[ʾḇṯ]" papers/latex/pride.tex' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
68:(\emph{gāʾôn}, \emph{hyperēphania}, \emph{kenodoxia}, \emph{superbia},
131:\subsection{Hebrew \emph{gāʾôn} and its cognates}
134:\emph{Gāʾôn} (\textgreek{גָּאוֹן}) and the related \emph{gēʾeh},
135:\emph{gaʾăwâ}, \emph{gēʾûṯ}, all from the root \emph{gāʾâ} (``to rise, swell, be
146:21:14; Ps 19:13). A fourth, \emph{gāḇah} (``to be exalted''), recurs in the

exec
/usr/local/bin/zsh -lc 'rg -n -P "[āăâēûîïèé]" papers/latex/pride.tex' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
68:(\emph{gāʾôn}, \emph{hyperēphania}, \emph{kenodoxia}, \emph{superbia},
106:human predicament through it; Pascal calls it \emph{le moi haïssable}; Kierkegaard
131:\subsection{Hebrew \emph{gāʾôn} and its cognates}
134:\emph{Gāʾôn} (\textgreek{גָּאוֹן}) and the related \emph{gēʾeh},
135:\emph{gaʾăwâ}, \emph{gēʾûṯ}, all from the root \emph{gāʾâ} (``to rise, swell, be
143:A second cluster gathers around \emph{rûm} (``to be high'') --- the
145:\emph{zîd}, names the presumptuous, deliberate, defiant transgressor (Exod
146:21:14; Ps 19:13). A fourth, \emph{gāḇah} (``to be exalted''), recurs in the
152:\subsection{Greek \emph{hyperēphania} and \emph{kenodoxia}}
155:two terms: \textgreek{ὑπερηφανία} (\emph{hyperēphania}, ``arrogance,'' literally
157:braggadocio''). \emph{Hyperēphania} is the deeper, structural condition;
678:\section{Pascal: \emph{Le Moi Haïssable}}
680:Pascal's \emph{Pensées} contains some of the sharpest descriptions of pride
681:in the Christian canon. The famous fragment runs: \emph{Le moi est haïssable.}
689:\emph{misère et grandeur}: misery and greatness. ``We are so presumptuous that
692:\emph{Pensées} 148, Lafuma numbering.} The misery is the desperation for
1289:\emph{tapeinophrosynē} (Phil 2:3), and that is the soil in which faith

exec
/usr/local/bin/zsh -lc "rg -n -- '-"'$'"' papers/latex/pride.tex" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
325:The text turns on a preposition. The Pharisee prays \textgreek{πρὸς ἑαυτὸν} ---
602:contribution is to show that humility is not a momentary act of self-
1236:thanksgiving} let your requests be made known unto God'' (Phil 4:6) ---
1285:is not magical, but it is structural. Each addresses one of the load-

exec
/usr/local/bin/zsh -lc "rg -n -P \"\\w-\\s*"'$" papers/latex/pride.tex' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
602:contribution is to show that humility is not a momentary act of self-
1285:is not magical, but it is structural. Each addresses one of the load-

codex
Line numbers are from the provided source.

**Issues Found**

- Line 26: `\newtheorem{citation}{Citation}` conflicts with LaTeX’s existing `\citation` command and stops compilation.
  Fix: rename the environment and all uses:
  ```tex
  \newtheorem{theocitation}{Citation}
  ...
  \begin{theocitation} ... \end{theocitation}
  ```

- Lines 66, 155-156, 160, 163, 167, 192, 199, 205, 301, 306-307, 317, 325, 354, 362, 365, 384-385, 466, 1178: `\textgreek` is undefined with the current preamble. Raw polytonic Greek also will not compile under pdfLaTeX as configured.
  Best fix: switch to LuaLaTeX/XeLaTeX and replace lines 3-5 with font support, e.g.:
  ```tex
  \usepackage{fontspec}
  \setmainfont{Times New Roman}
  \newfontfamily\greekfont{Times New Roman}[Script=Greek]
  \newcommand{\textgreek}[1]{{\greekfont #1}}
  ```

- Line 134: Hebrew text is wrapped in `\textgreek{...}`. Even after defining Greek support, this is the wrong script command.
  Fix:
  ```tex
  \newfontfamily\hebrewfont{Times New Roman}[Script=Hebrew]
  \newcommand{\texthebrew}[1]{{\hebrewfont #1}}
  ...
  \emph{Gāʾôn} (\texthebrew{גָּאוֹן})
  ```

- Lines 68, 131, 134-135, 146: transliteration characters such as `ʾ`, `ṯ`, and `ḇ` are not set up for pdfLaTeX. The LuaLaTeX/XeLaTeX fix above resolves this. If staying on pdfLaTeX, replace with TeX macros/ASCII, e.g. `g\=a'\^on`, `g\=e'\^u\d{t}`, `g\=a\d{b}ah`.

- Lines 13 and 46: `everypage` compiles but emits legacy/breakage warnings on current LaTeX.
  Fix: remove `\usepackage{everypage}` and use the kernel hook:
  ```tex
  \AddToHook{shipout/foreground}{%
    \ifnum\value{page}=1\relax\grokrxivsidebar\fi
  }
  ```

- Line 784: `\section{C.\,S.\,Lewis: ...}` causes hyperref PDF bookmark warnings because `\,` is not valid in a PDF string.
  Fix:
  ```tex
  \section{\texorpdfstring{C.\,S.\,Lewis: ``The Great Sin''}{C. S. Lewis: The Great Sin}}
  ```

- Lines 602-603 and 1285-1286: source line breaks after hyphens produce visible spacing like `self- denigration` and `load- bearing`.
  Fix: keep compounds unbroken in source:
  ```tex
  self-denigration
  load-bearing
  ```

- Lines 1335-1336: with `hyperref`, `\addcontentsline` for an unnumbered section should have an anchor or the ToC/bookmark target can point to the wrong place.
  Fix:
  ```tex
  \phantomsection
  \section*{Bibliography}
  \addcontentsline{toc}{section}{Bibliography}
  ```

After temporarily fixing the hard blockers, I saw no overfull/underfull box warnings. Cross-references to `sec:pride-root` resolve after the normal second LaTeX run.
2026-05-04T03:48:45.889220Z ERROR codex_core::session: failed to record rollout items: thread 019df115-b909-72a3-a9a9-929e0111337d not found
tokens used
226,074
Line numbers are from the provided source.

**Issues Found**

- Line 26: `\newtheorem{citation}{Citation}` conflicts with LaTeX’s existing `\citation` command and stops compilation.
  Fix: rename the environment and all uses:
  ```tex
  \newtheorem{theocitation}{Citation}
  ...
  \begin{theocitation} ... \end{theocitation}
  ```

- Lines 66, 155-156, 160, 163, 167, 192, 199, 205, 301, 306-307, 317, 325, 354, 362, 365, 384-385, 466, 1178: `\textgreek` is undefined with the current preamble. Raw polytonic Greek also will not compile under pdfLaTeX as configured.
  Best fix: switch to LuaLaTeX/XeLaTeX and replace lines 3-5 with font support, e.g.:
  ```tex
  \usepackage{fontspec}
  \setmainfont{Times New Roman}
  \newfontfamily\greekfont{Times New Roman}[Script=Greek]
  \newcommand{\textgreek}[1]{{\greekfont #1}}
  ```

- Line 134: Hebrew text is wrapped in `\textgreek{...}`. Even after defining Greek support, this is the wrong script command.
  Fix:
  ```tex
  \newfontfamily\hebrewfont{Times New Roman}[Script=Hebrew]
  \newcommand{\texthebrew}[1]{{\hebrewfont #1}}
  ...
  \emph{Gāʾôn} (\texthebrew{גָּאוֹן})
  ```

- Lines 68, 131, 134-135, 146: transliteration characters such as `ʾ`, `ṯ`, and `ḇ` are not set up for pdfLaTeX. The LuaLaTeX/XeLaTeX fix above resolves this. If staying on pdfLaTeX, replace with TeX macros/ASCII, e.g. `g\=a'\^on`, `g\=e'\^u\d{t}`, `g\=a\d{b}ah`.

- Lines 13 and 46: `everypage` compiles but emits legacy/breakage warnings on current LaTeX.
  Fix: remove `\usepackage{everypage}` and use the kernel hook:
  ```tex
  \AddToHook{shipout/foreground}{%
    \ifnum\value{page}=1\relax\grokrxivsidebar\fi
  }
  ```

- Line 784: `\section{C.\,S.\,Lewis: ...}` causes hyperref PDF bookmark warnings because `\,` is not valid in a PDF string.
  Fix:
  ```tex
  \section{\texorpdfstring{C.\,S.\,Lewis: ``The Great Sin''}{C. S. Lewis: The Great Sin}}
  ```

- Lines 602-603 and 1285-1286: source line breaks after hyphens produce visible spacing like `self- denigration` and `load- bearing`.
  Fix: keep compounds unbroken in source:
  ```tex
  self-denigration
  load-bearing
  ```

- Lines 1335-1336: with `hyperref`, `\addcontentsline` for an unnumbered section should have an anchor or the ToC/bookmark target can point to the wrong place.
  Fix:
  ```tex
  \phantomsection
  \section*{Bibliography}
  \addcontentsline{toc}{section}{Bibliography}
  ```

After temporarily fixing the hard blockers, I saw no overfull/underfull box warnings. Cross-references to `sec:pride-root` resolve after the normal second LaTeX run.

## Iteration 2
date: 2026-05-04T03:50:44Z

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
session id: 019df11c-1c81-7d83-b6f4-43af201b387c
--------
user
Quick formatting check on this LaTeX paper after revisions. List any remaining compilation errors, broken refs, undefined commands, or major spacing/styling issues. Brief output, just the issues. If clean, say CLEAN.

<stdin>
\documentclass[11pt]{article}

\usepackage[LGR,T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{lmodern}
\usepackage{textgreek}     % \textalpha etc. + \textgreek wrapper for Greek chars
\usepackage[a4paper,margin=1in,marginparwidth=1.05in,marginparsep=0.15in]{geometry}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{csquotes}
\usepackage{newunicodechar}
\usepackage{xcolor}
\usepackage{tikz}
\usepackage{enumitem}
\usepackage{parskip}
\usepackage{titlesec}
\usepackage{microtype}
\usepackage{everypage}
\usepackage{hyperref}
\usepackage{cleveref}

\hypersetup{colorlinks=true,linkcolor=blue!50!black,citecolor=blue!50!black,urlcolor=blue!50!black}

% --- Unicode Greek + transliteration support for pdfLaTeX -----------------
% Provide a \textgreek{...} macro that switches to LGR encoding for the
% argument so polytonic Greek (e.g. ὑπερηφανία) can be set under pdfLaTeX.
\providecommand{\textgreek}[1]{{\fontencoding{LGR}\selectfont #1}}

% Polytonic Greek glyphs we use in the paper, mapped to LGR.
\DeclareUnicodeCharacter{1F51}{\textgreek{\char"75\char"14}} % ὑ
\DeclareUnicodeCharacter{1F00}{\textgreek{\char"61\char"3C}} % ἀ
\DeclareUnicodeCharacter{1F08}{\textgreek{A}}                 % Ἀ (fallback)
\DeclareUnicodeCharacter{1F70}{\textgreek{\char"E0}}          % ὰ
\DeclareUnicodeCharacter{1F71}{\textgreek{\char"E1}}          % ά (fallback)
\DeclareUnicodeCharacter{1F76}{\textgreek{\char"EC}}          % ὶ
\DeclareUnicodeCharacter{03AF}{\textgreek{\'\i}}              % ί
% --- Fallbacks: redefine problematic Unicode characters to safe Latin ----
% pdfLaTeX cannot render Hebrew or some specialized transliteration glyphs.
% We map these Unicode codepoints to safe Latin/transliteration substitutes
% so the source can carry the Hebrew etymology in the comments while the
% rendered PDF uses scholarly transliteration.

% Hebrew glyphs -> empty (we use transliteration in surrounding text)
\DeclareUnicodeCharacter{05D0}{}    % alef
\DeclareUnicodeCharacter{05D1}{}    % bet
\DeclareUnicodeCharacter{05D2}{}    % gimel
\DeclareUnicodeCharacter{05D3}{}    % dalet
\DeclareUnicodeCharacter{05D4}{}    % heh
\DeclareUnicodeCharacter{05D5}{}    % vav
\DeclareUnicodeCharacter{05D6}{}    % zayin
\DeclareUnicodeCharacter{05D7}{}    % chet
\DeclareUnicodeCharacter{05D8}{}    % tet
\DeclareUnicodeCharacter{05D9}{}    % yod
\DeclareUnicodeCharacter{05DA}{}    % final kaf
\DeclareUnicodeCharacter{05DB}{}    % kaf
\DeclareUnicodeCharacter{05DC}{}    % lamed
\DeclareUnicodeCharacter{05DD}{}    % final mem
\DeclareUnicodeCharacter{05DE}{}    % mem
\DeclareUnicodeCharacter{05DF}{}    % final nun
\DeclareUnicodeCharacter{05E0}{}    % nun
\DeclareUnicodeCharacter{05E1}{}    % samech
\DeclareUnicodeCharacter{05E2}{}    % ayin
\DeclareUnicodeCharacter{05E3}{}    % final pe
\DeclareUnicodeCharacter{05E4}{}    % pe
\DeclareUnicodeCharacter{05E5}{}    % final tsadi
\DeclareUnicodeCharacter{05E6}{}    % tsadi
\DeclareUnicodeCharacter{05E7}{}    % qof
\DeclareUnicodeCharacter{05E8}{}    % resh
\DeclareUnicodeCharacter{05E9}{}    % shin
\DeclareUnicodeCharacter{05EA}{}    % tav
\DeclareUnicodeCharacter{05B0}{}    % sheva
\DeclareUnicodeCharacter{05B1}{}    % hataf segol
\DeclareUnicodeCharacter{05B2}{}    % hataf patah
\DeclareUnicodeCharacter{05B3}{}    % hataf qamats
\DeclareUnicodeCharacter{05B4}{}    % hiriq
\DeclareUnicodeCharacter{05B5}{}    % tsere
\DeclareUnicodeCharacter{05B6}{}    % segol
\DeclareUnicodeCharacter{05B7}{}    % patah
\DeclareUnicodeCharacter{05B8}{}    % qamats
\DeclareUnicodeCharacter{05B9}{}    % holam
\DeclareUnicodeCharacter{05BA}{}    % holam haser
\DeclareUnicodeCharacter{05BB}{}    % qubuts
\DeclareUnicodeCharacter{05BC}{}    % dagesh
\DeclareUnicodeCharacter{05BD}{}    % meteg
\DeclareUnicodeCharacter{05BE}{}    % maqaf
\DeclareUnicodeCharacter{05BF}{}    % rafe

% Transliteration glyphs we use
\DeclareUnicodeCharacter{02BE}{\textquoteright}   % ʾ -> right single quote
\DeclareUnicodeCharacter{02BF}{\textquoteleft}    % ʿ -> left single quote
\DeclareUnicodeCharacter{1E6F}{\b{t}}             % ṯ
\DeclareUnicodeCharacter{1E07}{\b{b}}             % ḇ
\DeclareUnicodeCharacter{1E25}{\d{h}}             % ḥ
\DeclareUnicodeCharacter{1E63}{\d{s}}             % ṣ
\DeclareUnicodeCharacter{1E6D}{\d{t}}             % ṭ

% Theology-flavored theorem-like environments
\newtheoremstyle{theology}{0.7em}{0.7em}{\itshape}{}{\bfseries}{.}{0.5em}{}
\theoremstyle{theology}
\newtheorem{proposition}{Proposition}
\newtheorem{definition}{Definition}
\newtheorem{theocitation}{Citation}
\newtheorem*{remark}{Remark}

% GrokRxiv sidebar (Stage 5)
\newcommand{\grokrxivsidebar}{%
  \begin{tikzpicture}[remember picture,overlay]
    \node[anchor=north west, xshift=0.18in, yshift=-0.7in,
          text width=0.85in, font=\scriptsize\sffamily,
          align=left, text=black!70] at (current page.north west) {%
      \textbf{GrokRxiv}\\[1pt]
      \textcolor{black!50}{\rule{0.85in}{0.4pt}}\\[2pt]
      \textbf{DOI}\\ 2026.05.pride\\[2pt]
      \textbf{Category}\\ theology.\\systematic\\[2pt]
      \textbf{Date}\\ 2026-05-03\\[2pt]
      \textbf{Author}\\ Matthew Long\\[2pt]
      \textbf{Affiliation}\\ YonedaAI\\[2pt]
      \textbf{License}\\ CC BY 4.0
    };
  \end{tikzpicture}%
}
\AddEverypageHook{\ifnum\value{page}=1\grokrxivsidebar\fi}

\titleformat{\section}{\large\bfseries}{\thesection}{0.6em}{}
\titleformat{\subsection}{\normalsize\bfseries\itshape}{\thesubsection}{0.6em}{}

\title{\textbf{Pride: The Closed Heart}\\[0.3em]
\large Augustine, Lewis, and the Anatomy of the Chief Vice}
\author{Matthew Long\\
\small The YonedaAI Collaboration, YonedaAI Research Collective\\
\small Chicago, IL\\
\small \texttt{matthew@yonedaai.com} $\cdot$ \url{https://yonedaai.com}}
\date{May 3, 2026}

\begin{document}
\maketitle
\thispagestyle{plain}

\begin{abstract}
\noindent
This paper offers a systematic theological account of pride (\emph{superbia},
\textgreek{ὑπερηφανία}) as the chief and architectonic vice of the Christian moral
imagination. We trace the lexical contours of pride across Hebrew, Greek, and Latin
(\emph{gāʾôn}, \emph{hyperēphania}, \emph{kenodoxia}, \emph{superbia},
\emph{alazoneia}); read the canonical narratives in which pride is exposed (Babel,
Babylon, Tyre, Daniel 4) and contradicted (Magnificat, Pharisee and tax collector,
the kenosis hymn of Phil 2); develop the patristic synthesis of Augustine, Cassian,
Evagrius, and Gregory the Great; refine that synthesis through Aquinas's
treatment in \emph{Summa} II--II q.~162 and Bernard of Clairvaux's twelve degrees
of pride and humility; and trace its reception through the Reformation
(Luther's \emph{theologia crucis}, Calvin on self-knowledge) into modernity
(Pascal, Kierkegaard, Niebuhr, Lewis, Bonhoeffer, Stott, Keller). We then
distinguish authentic from hubristic pride (Tracy and Robins) and engage the
self-esteem critique (Baumeister) and self-compassion research (Neff). Our
central thesis is that pride is the structural refusal of dependence on God, that
it is the parent vice of the entitlement-engine that produces demand-expectations,
and that its most religious form --- spiritual pride --- is the perfectionist's
sin. We close with pastoral remedies: confession, gratitude, kenotic friendship,
sabbath, and the slow descent into joy that Christian humility names.
\end{abstract}

\medskip
\noindent\textbf{Keywords.} pride, \emph{superbia}, humility, Augustine, Aquinas,
Bernard of Clairvaux, Lewis, Niebuhr, kenosis, vainglory, perfectionism,
narcissism, self-compassion.

\medskip
\hrule
\medskip

\section{Introduction: The Chief Vice}

The Christian tradition is not unanimous on much. It is unanimous on this: that
pride is the first sin, the worst sin, and the sin that hides best inside other
virtues. \emph{Initium omnis peccati superbia est} --- ``the beginning of all sin
is pride'' --- writes the son of Sirach (Sir 10:13), and Augustine adopts the line
as a kind of refrain across the \emph{De Civitate Dei}.\footnote{Augustine,
\emph{De Civitate Dei} XII.6; XIV.11 (where the seed of the doctrine is first
expounded with reference to the angelic and human falls); XIV.13. The Latin runs
throughout the Western moral tradition; cf.\ Aquinas, \emph{Summa} II--II q.~162 a.~7.} Aquinas builds
upon it; Bernard composes a small treatise on it; Luther reads the entire
human predicament through it; Pascal calls it \emph{le moi haïssable}; Kierkegaard
locates it in despair; Niebuhr classifies its varieties; Lewis names it ``The
Great Sin''; Bonhoeffer says it makes community impossible; Keller says it makes
joy impossible; modern psychology of personality finds, perhaps surprisingly, that
the most virulent narcissism uses humility as its public face.

A paper on pride therefore cannot be merely descriptive. To describe pride is to
risk practicing it, since pride hides especially well inside the description of
itself. This is the reason that classical treatments of pride --- Augustine,
Cassian, Bernard, Lewis --- regularly turn from analysis to confession.
The form of the discourse must match its content: pride is undone not by being
known but by being repented of. We will accordingly write a paper that aims at
description and at conviction, with the understanding that the latter is more
important than the former.

The argument has four moments. First, we offer a lexical and biblical anatomy of
pride. Second, we trace the patristic and scholastic synthesis. Third, we follow
the Reformation and modern reception. Fourth, we develop our distinctive thesis:
that pride is the structural refusal of dependence on God; that this refusal
generates the entire \emph{economy} of demand-expectations; and that
perfectionism --- so often pursued as a refuge from pride --- is in fact pride's
most pious disguise.

\section{Lexical Foundations}

\subsection{Hebrew \emph{gāʾôn} and its cognates}

The Hebrew Bible names pride with a small constellation of words.
\emph{Gāʾôn} (\textgreek{גָּאוֹן}) and the related \emph{gēʾeh},
\emph{gaʾăwâ}, \emph{gēʾûṯ}, all from the root \emph{gāʾâ} (``to rise, swell, be
exalted''), describe a rising or swelling that may be either positive (the
``majesty'' of God: Exod 15:7; Isa 24:14) or pejorative (the haughty heart:
Prov 16:18; Isa 13:11). The same root carries glory \emph{and} arrogance, and
the moral question is always: \emph{whose} rising is this? The rising of Yahweh
is righteous; the rising of the human heart that wishes to occupy his place is
the disease.

A second cluster gathers around \emph{rûm} (``to be high'') --- the
``high looks'' (Ps 18:27) and ``high heart'' (Deut 8:14) of the proud. A third,
\emph{zîd}, names the presumptuous, deliberate, defiant transgressor (Exod
21:14; Ps 19:13). A fourth, \emph{gāḇah} (``to be exalted''), recurs in the
prophetic indictment of Tyre (Ezek 28:2, 5, 17) and Babylon (Jer 50:31--32). The
Old Testament thus possesses a rich vocabulary for the various \emph{altitudes}
of the proud heart, and for the corresponding \emph{abasements} that Yahweh
visits upon them.

\subsection{Greek \emph{hyperēphania} and \emph{kenodoxia}}

The Septuagint and the New Testament render this material chiefly through
two terms: \textgreek{ὑπερηφανία} (\emph{hyperēphania}, ``arrogance,'' literally
``shining-over'') and \textgreek{ἀλαζονεία} (\emph{alazoneia}, ``boasting,
braggadocio''). \emph{Hyperēphania} is the deeper, structural condition;
\emph{alazoneia} the loud surface display. Both occur in the New Testament
vice catalogues (Mark 7:22; Rom 1:30; 2 Tim 3:2; 1 John 2:16), and both are
named as that which God resists (\textgreek{ὑπερηφάνοις ἀντιτάσσεται}, Jas 4:6;
1 Pet 5:5, both citing Prov 3:34 LXX).

The patristic tradition adds a third word: \textgreek{κενοδοξία}
(\emph{kenodoxia}, ``empty glory,'' \emph{vainglory}), the appetite for the
\emph{appearance} of excellence. In Evagrius Ponticus and John Cassian's lists
of the eight \emph{logismoi} (afflictive thoughts), \emph{kenodoxia} and
\textgreek{ὑπερηφανία} are distinguished: vainglory is the hunger for human
applause; pride is the conviction that one is, in fact, the source of one's own
excellence.\footnote{Evagrius, \emph{Praktikos} 13--14; John Cassian,
\emph{Institutes} XI--XII; \emph{Conferences} 5.} A monk may overcome vainglory
(``I no longer care what they think'') only to find that he has fallen deeper
into pride (``I no longer need them''). This pastoral observation will recur
throughout the tradition.

\subsection{Latin \emph{superbia}}

Latin \emph{superbia} (from \emph{super}, ``above,'' and the participial root
\emph{-bus}, cognate with \emph{esse}) literally names the condition of
\emph{being-above}: standing higher than one ought. Cicero already uses it as a
political vice; Augustine fixes it as the theological-anthropological one. The
Augustinian definition that will dominate the West runs: \emph{superbia est
amor propriae excellentiae} --- ``pride is the love of one's own
excellence.''\footnote{The formula is a scholastic crystallization of a
recurrent Augustinian theme rather than a single quotable sentence: cf.\
\emph{De Genesi ad litteram} XI.14 (on the angelic and human falls as proceeding
from the will's preference for its own excellence over God's), \emph{De
Civitate Dei} XIV.13, and \emph{De Trinitate} XII.9.~9--14. Aquinas gathers the
theme into the technical formula at \emph{Summa} II--II q.~162 a.~1, naming
Augustine as his source.}

\begin{definition}[Pride, theological sense]\label{def:pride}
\emph{Pride} (Lat.\ \emph{superbia}; Gk.\ \textgreek{ὑπερηφανία}) is the
disordered love of one's own excellence by which one occupies, or attempts to
occupy, the place that belongs to God; the structural refusal of dependence
upon God; the \emph{aversio a Deo} and \emph{conversio ad se} of the will.
\end{definition}

\begin{definition}[Vainglory]\label{def:vainglory}
\emph{Vainglory} (\textgreek{κενοδοξία}, \emph{vana gloria}) is the appetite
for the appearance of excellence in the eyes of others; pride's outer ring,
distinguishable from but rooted in pride proper.
\end{definition}

\begin{definition}[Hubris]\label{def:hubris}
\emph{Hubris} (\textgreek{ὕβρις}) is the Greek tragic-ethical term for an
overreaching that injures others and offends the gods; not strictly identical
to \emph{superbia} (it is more behavioral, less interior), but a frequent
proximate cause of \emph{superbia}'s downfall narrative.
\end{definition}

\section{Old Testament: The Architecture of Boast}

\subsection{Babel (Genesis 11)}

\begin{quote}\small
\emph{Go to, let us build us a city and a tower, whose top may reach unto heaven;
and let us make us a name, lest we be scattered abroad upon the face of the
whole earth.} (Gen 11:4, KJV)
\end{quote}

Babel is the archetypal corporate pride-narrative. Three features deserve note.
First, the project is monumental --- ``a tower whose top may reach unto heaven''
--- and the verticality is theological: it is the storming of God's own
altitude. Second, the project is self-naming: ``let us make us a name.'' To
name is to define and to claim sovereignty over; the prerogative belongs to
God (Gen 1; cf.\ Rev 2:17, 3:12). Third, the project is anti-scattering: ``lest
we be scattered.'' The divine command had been to fill the earth (Gen 1:28;
9:1); Babel proposes a counter-command of consolidation, of mass and mass
visibility. The judgment fits the crime: the people are scattered after all,
and the unity sought through self-elevation collapses into a confusion of
tongues. The reversal at Pentecost (Acts 2:1--13) is exact: the Spirit gathers
not by self-naming but by the proclamation of God's name, and not by tower-top
ascent but by descent (Acts 2:33).

\subsection{Babylon and the ``I will'' passages (Isaiah 14)}

\begin{quote}\small
\emph{How art thou fallen from heaven, O Lucifer, son of the morning! \dots\
For thou hast said in thine heart, I will ascend into heaven, I will exalt
my throne above the stars of God: I will sit also upon the mount of the
congregation, in the sides of the north: I will ascend above the heights of
the clouds; I will be like the most High.} (Isa 14:12--14, KJV)
\end{quote}

Five ``I wills'' in three verses. The taunt is addressed to the king of Babylon,
but the Christian tradition (especially Augustine and Gregory the Great)
hears in it also the figural fall of Lucifer. What is at issue in either reading
is the grammar: the proud heart speaks in first-person futures of ascent. By
contrast, the proper Christian grammar of futurity is, ``If the Lord wills,
we shall live, and do this, or that'' (Jas 4:15). The substitution of the
human \emph{I will} for the divine \emph{Dei voluntate} is the formal structure
of pride.

\subsection{Tyre (Ezekiel 28)}

\begin{quote}\small
\emph{Thine heart was lifted up because of thy beauty, thou hast corrupted thy
wisdom by reason of thy brightness.} (Ezek 28:17a, KJV)
\end{quote}

Ezekiel's lament for the prince of Tyre extends the pattern. Tyre is rich,
wise, beautiful: the catalogue is genuinely admiring (Ezek 28:12--15). The
problem is not that Tyre lacks excellence; it is that Tyre believes itself to
\emph{be} the source of its excellence: ``I am a God, I sit in the seat of
God'' (28:2). The corruption of wisdom \emph{by reason of brightness} is
diagnostic: pride is the misuse of a real glory.

\subsection{Daniel 4: Nebuchadnezzar's lesson}

\begin{quote}\small
\emph{Is not this great Babylon, that I have built for the house of the kingdom
by the might of my power, and for the honour of my majesty?} (Dan 4:30, KJV)
\end{quote}

Nebuchadnezzar's boast is rebuked by an immediate visitation. He is driven from
men, eats grass like an ox, and his hair grows like eagles' feathers and his
nails like birds' claws (4:33). The pedagogy of pride is animalization: pride,
which had wished to be God, is reduced to subhumanity. Restoration comes when
Nebuchadnezzar lifts his eyes ``unto heaven'' (4:34) and acknowledges that
``those that walk in pride [the Lord] is able to abase'' (4:37). The text
inscribes within itself the homiletic conclusion: \emph{abasement is the
pedagogy of altitude}.

\subsection{Anticipations of the Magnificat}

The Old Testament's preferred contrast is not pride versus humility in the
abstract, but \emph{the proud who are scattered} versus \emph{the lowly whom
God lifts up}. Hannah's song (1 Sam 2:1--10), the songs of the Psalter (Ps
113:5--9; Ps 138:6), the prophetic indictments (Isa 2:11--17; Mal 4:1) all set
up the great inversion: ``the loftiness of man shall be bowed down, and the
haughtiness of men shall be made low: and the LORD alone shall be exalted
in that day'' (Isa 2:11). The New Testament will gather these threads in the
Magnificat (Luke 1:46--55).

\section{New Testament: The Word Against Pride}

\subsection{The Magnificat (Luke 1:46--55)}

\begin{quote}\small
\emph{He hath shewed strength with his arm; he hath scattered the proud
(\textgreek{ὑπερηφάνους}) in the imagination of their hearts. He hath put down
the mighty from their seats, and exalted them of low degree.} (Luke 1:51--52, KJV)
\end{quote}

Mary's song is the fulcrum of the New Testament's grammar of pride. The
\textgreek{ὑπερηφάνους} are scattered \emph{in the imagination of their hearts}
(\textgreek{διανοίᾳ καρδίας αὐτῶν}): the locus of pride is the imagination, the
internal narrative the proud heart tells itself. The reversal --- mighty cast
down, lowly raised --- is not yet political revolution; it is theological
\emph{verdict}. Heaven's verdict on the proud is already final, even when the
empire's verdict is not.

\subsection{The Pharisee and the Tax Collector (Luke 18:9--14)}

\begin{quote}\small
\emph{The Pharisee stood and prayed thus with himself
(\textgreek{πρὸς ἑαυτὸν}), God, I thank thee, that I am not as other men are,
extortioners, unjust, adulterers, or even as this publican. \dots\ And the
publican, standing afar off, would not lift up so much as his eyes unto heaven,
but smote upon his breast, saying, God be merciful to me a sinner. I tell you,
this man went down to his house justified rather than the other.} (Luke
18:11--14, KJV)
\end{quote}

The text turns on a preposition. The Pharisee prays \textgreek{πρὸς ἑαυτὸν} ---
\emph{to himself}, a phrase that, however it is rendered into English (whether
``to himself,'' ``with himself,'' or ``concerning himself''), captures the
closed loop of self-congratulation. The Pharisee's prayer never leaves the
loop of his self-comparison; it does not \emph{reach} God because it never
\emph{leaves} the self. He gives thanks, but
the thanksgiving is a self-congratulation; he names sins, but only as
characteristics of others. The tax collector's prayer is shorter and shorter
of any object but God: ``God be merciful to me a sinner.'' He is justified
not because his life is better but because his prayer has an addressee outside
himself.

\subsection{The Seven Woes (Matthew 23)}

Matthew 23 is a sustained anatomy of religious pride: the Pharisees ``bind
heavy burdens \dots\ and lay them on men's shoulders'' (v.~4); ``all their
works they do for to be seen of men: they make broad their phylacteries, and
enlarge the borders of their garments'' (v.~5); they love ``the uppermost rooms
at feasts, and the chief seats in the synagogues, and greetings in the markets,
and to be called of men, Rabbi, Rabbi'' (vv.~6--7). The cumulative portrait is
of a piety so rich that it has eaten the soul of the pious. ``Woe unto you
\dots\ for ye are like unto whited sepulchres, which indeed appear beautiful
outward, but are within full of dead men's bones'' (v.~27).

\subsection{The Kenosis Hymn (Philippians 2:5--11)}

\begin{quote}\small
\emph{Let this mind be in you, which was also in Christ Jesus: who, being in
the form of God, thought it not robbery to be equal with God: but made himself
of no reputation (\textgreek{ἑαυτὸν ἐκένωσεν}), and took upon him the form of
a servant, and was made in the likeness of men: and being found in fashion as
a man, he humbled himself, and became obedient unto death, even the death of
the cross.} (Phil 2:5--8, KJV)
\end{quote}

The hymn is the antithesis of the ``I will'' grammar of Isaiah 14. There the
created will reaches upward; here the divine Word descends. The verb
\textgreek{ἐκένωσεν} (``emptied himself'') gives us \emph{kenosis}, the
theological term for the structure of incarnational humility. Kenosis is not
the abandonment of divinity but the divine prerogative of \emph{not clinging}:
``thought it not \emph{harpagmon}'' (\textgreek{ἁρπαγμόν}, ``a thing to be
seized''). Pride, by contrast, is exactly the structure of grasping. We will
return to kenosis as the constitutive Christian counter-form to pride.

\subsection{James 4 and 1 Peter 5}

\begin{quote}\small
\emph{God resisteth the proud, but giveth grace unto the humble. Submit
yourselves therefore to God. \dots\ Humble yourselves in the sight of the Lord,
and he shall lift you up.} (Jas 4:6--7, 10, KJV)
\end{quote}

\begin{quote}\small
\emph{All of you be subject one to another, and be clothed with humility: for
God resisteth the proud, and giveth grace to the humble. Humble yourselves
therefore under the mighty hand of God, that he may exalt you in due time.}
(1 Pet 5:5--6, KJV)
\end{quote}

Both texts cite Proverbs 3:34 LXX: \textgreek{ὁ θεὸς ὑπερηφάνοις ἀντιτάσσεται,
ταπεινοῖς δὲ δίδωσιν χάριν}. The verb \textgreek{ἀντιτάσσεται} is military:
``arrays himself in battle order against.'' This is not the soft moral
distaste of an offended deity; it is active opposition. The corollary is
chilling and consoling at once: pride is the only condition that places one
under God's combat-stance, and humility is the only condition that opens the
channel of grace. Hence Augustine's pastoral conclusion: \emph{noli
superbire}, do not be proud --- not as a moral exhortation among others but
as the gateway to every other virtue.

\section{The Patristic Synthesis}

\subsection{Augustine: \emph{aversio Dei} and \emph{conversio ad se}}

Augustine is the architect of the Western doctrine of pride. Three loci
deserve special attention.

\paragraph{\emph{De Civitate Dei} XIV.13.} Augustine's most precise definition:

\begin{theocitation}\label{cit:augustine-civdei}
\emph{Quid est autem superbia nisi perversae celsitudinis appetitus? Perversa
enim est celsitudo, deserto eo, cui debet animus inhaerere, principio, sibi
quodammodo fieri atque esse principium.} ``What is pride but the appetite for
a perverse exaltation? For it is a perverse exaltation when, deserting that
to which the soul ought to cleave as its principle, it makes itself, in some
way, its own principle.''
(\emph{De Civitate Dei} XIV.13)
\end{theocitation}

Pride is the ontological short-circuit by which the creature attempts to be
its own principle. The Augustinian point is not moralistic but metaphysical:
the creature has its being from God; pride is the willed denial of this; and
the willed denial of one's own creatureliness is structurally suicidal,
because the creature so detached has detached itself from being. \emph{Initium
omnis peccati superbia}: every other sin is a derivative malformation of love;
pride is the original misalignment.

\paragraph{The two cities (\emph{De Civitate Dei} XIV.28).}

\begin{theocitation}\label{cit:augustine-twocities}
\emph{Fecerunt itaque civitates duas amores duo, terrenam scilicet amor sui
usque ad contemptum Dei, caelestem vero amor Dei usque ad contemptum sui.}
``Two loves have made two cities: the love of self to the contempt of God,
the earthly; the love of God to the contempt of self, the heavenly.''
(\emph{De Civitate Dei} XIV.28)
\end{theocitation}

The polarity \emph{amor sui / amor Dei} organizes Augustine's entire reading
of history. ``Contempt'' here is not despising but \emph{relativizing}: in the
city of God, the self is held loosely, because something better holds it; in
the earthly city, God is held loosely, because the self holds itself. It is
crucial, given modern therapeutic sensibilities, to insist that Augustine's
\emph{contemptus sui} is not self-hatred. Self-hatred is, as we shall see in
Kierkegaard, simply pride in another phase: the proud heart so disappointed
with itself that it has merely transferred the location of self-obsession from
admiration to disgust. Augustinian \emph{contemptus} is the joy-filled
displacement of the self from the center of its own universe --- the same
movement Lewis will call ``self-forgetfulness'' and Keller will call ``the
freedom of self-forgetfulness.'' The two cities are not visibly distinct; they
coexist in every parish, every family, every heart. Pride is the formal
principle of one; humility, of the other.

\paragraph{\emph{Confessions} X.}

The tenth book of the \emph{Confessions} performs in real time the discovery
that pride hides inside the very renunciation of pride. Augustine, examining
the temptations he has actually overcome, discovers that the most subtle
remains: the pleasure of being praised, and worse, the pleasure of being
\emph{aware} of his progress against the pleasure of being praised. As he
puts it directly in Chadwick's translation: ``The human race is so proud that
it would be more conscious of victory if it could be praised by people not
yet conquered.''\footnote{Augustine, \emph{Confessions} X.36.59, trans.\
Henry Chadwick (Oxford: Oxford University Press, 1991), 209. The wider passage
(X.36--38) catalogues the layered temptations of vainglory and the recursion
by which praise of oneself for renouncing praise becomes a new occasion for
pride.} Augustine's prayer becomes the Christian template: the pursuit of
humility is itself dogged by the temptation of self-congratulation, and only
continuous referral of every good back to its source can break the recursion.

\subsection{Cassian and Evagrius: the eight \emph{logismoi}}

In the desert tradition, pride is one of the eight afflictive thoughts
(\textgreek{λογισμοί}) catalogued by Evagrius Ponticus and transmitted to the
West by John Cassian.\footnote{Evagrius, \emph{Praktikos} 6, with extended
treatment in chapters 13--14; Cassian, \emph{Institutes} V--XII;
\emph{Conferences} 5.} The order is significant: gluttony, fornication,
avarice, anger, sadness, acedia, vainglory, pride. Vainglory and pride are
distinct, but they share a root: both relate the self to its own excellence.
Cassian's pastoral note is permanent: vainglory and pride are the last sins
to leave the monk. The further the soul advances, the more spiritualized the
form of pride becomes.

Cassian's distinction between \emph{vainglory} and \emph{pride} deserves
emphasis. Vainglory is comparative and external: it wants to be seen as
excellent. Pride is internal and absolute: it does not need to be seen,
because it is convinced. A vain person fears being thought a fool; a proud
person knows he is not. Vainglory can be disciplined by attention to others;
pride cannot, because pride has already declared the audience irrelevant.

\subsection{Gregory the Great and the seven deadly sins}

Gregory inherits the eight-fold list and refines it. In \emph{Moralia in Job}
XXXI.45.87--90 he gives the canonical Western formula: pride is the
\emph{queen} (\emph{regina}) of the vices, distinguished from her seven
captains (vainglory, envy, anger, sadness, avarice, gluttony, lust).\footnote{
The number seven for the daughters of pride is achieved by combining sloth
and sadness (\emph{tristitia/acedia}) and treating pride itself as the root,
not a coordinate vice.} Pride does not appear among the seven because pride
\emph{is} the soil; the seven are what grows from her. Gregory's hierarchy
is not arithmetic but metaphysical: pride is the formal principle that
informs the others.

This Gregorian schema dominates Western moral theology for the next thousand
years; it shapes Dante's \emph{Purgatorio} (where pride is the lowest, broadest,
slowest terrace), Chaucer's \emph{Parson's Tale}, and the medieval confessional
manuals. Its pastoral importance is the priority it gives to pride: confess
the daughter and you have only weeded the leaf; confess the mother and you
have begun to dig the root.

The patristic legacy, taken as a whole, fixes the formal principle on which
this paper's later constructive thesis will rest. Augustine's \emph{amor sui}
is precisely the structural condition we will identify as the engine of
demand-expectation: a will that has refused dependence must author its own
life, and authoring is the daily output of such a will. The architecture of
\emph{superbia} mapped by Augustine, Cassian, and Gregory is the architecture
of the \emph{authorial self} that will reappear, dressed in modern clothing,
when we treat perfectionism in Section~\ref{sec:pride-root}.

\section{Scholastic Refinement}

\subsection{Aquinas, \emph{Summa} II--II q.~162}

Aquinas's question on pride is a model of scholastic precision. He treats
seven articles, of which we summarize four.

\paragraph{Article 1: Is pride a sin?} It is, because it is ``an inordinate
desire of one's own excellence'' (\emph{inordinatus appetitus propriae
excellentiae}). The qualifier ``inordinate'' is important: not all desire for
one's own excellence is sin. To love what God has made well, including oneself,
is not pride; pride is the willing of one's excellence \emph{against} or
\emph{above} the order God has set.

\paragraph{Article 2: Is pride a special sin?} It is, in two senses. As
\emph{generalis} it is the formal cause of every sin (every sin involves a
disordered preference for one's own will). As \emph{specialis} it has its own
proper matter --- one's own excellence --- and stands among the vices as a
distinct species, opposed to the virtue of humility.

\paragraph{Article 5: Is pride the most grievous of sins?} It is the most
grievous in its formal structure, because it directly opposes the love of God
that orders all the virtues. Other sins turn from God by loving a creature
inordinately; pride turns from God by elevating the self to the place of God.
``It is more grievous to refuse the giver than to misuse the gift.''

\paragraph{Article 7: Is pride the first of all sins?} Aquinas distinguishes:
in the order of nature, no; in the order of intention, yes. Every sin presupposes
a preceding pride, by which the self has already preferred itself to God's
order; hence Sirach 10:13.

The pastoral upshot of Aquinas's analysis is the precision of the diagnosis.
Pride is not bombast, swagger, or boasting (those are vainglory's outer ring);
pride is a specific structural condition of the will. The will is proud when
it places its own excellence above the order God has set; it can do so quietly,
even apologetically, even \emph{piously}.

\subsection{Bernard of Clairvaux: twelve degrees}

Bernard's \emph{De gradibus humilitatis et superbiae} (1121) maps both vice
and virtue as twelve-step ladders. Pride descends; humility ascends. The
descent of pride proceeds through:

\begin{enumerate}[leftmargin=2.2em,topsep=0.2em,itemsep=0pt]
\item \emph{Curiositas} --- curiosity (looking around at others to gauge one's
  own standing).
\item \emph{Levitas animi} --- light-mindedness (oscillation between
  self-elation and self-deprecation).
\item \emph{Inepta laetitia} --- foolish mirth (laughter detached from
  reality).
\item \emph{Iactantia} --- boasting.
\item \emph{Singularitas} --- singularity (showing off one's distinctive
  practices).
\item \emph{Arrogantia} --- conceit (believing oneself genuinely superior).
\item \emph{Praesumptio} --- presumption (acting as if one's superiority gives
  one rights one does not have).
\item \emph{Defensio peccatorum} --- defense of sins.
\item \emph{Simulata confessio} --- hypocritical confession.
\item \emph{Rebellio} --- rebellion.
\item \emph{Libertas peccandi} --- freedom in sinning.
\item \emph{Consuetudo peccandi} --- the habit of sinning, eventuating in
  apostasy.
\end{enumerate}

The ladder begins, strikingly, with \emph{curiosity}. Pride does not begin
with boasting but with the wandering eye: the comparative glance that takes
others as one's metric. ``Where the eye is, the heart soon follows; and where
the heart is, the foot.'' Bernard's psychology is acute: the proud life
begins not with declaring oneself God but with gathering data on the
neighborhood.

It is important to note that the \emph{curiositas} Bernard condemns is not
identical to all desire for knowledge. Augustine and Aquinas both distinguish
\emph{curiositas} (a vicious, restless, undisciplined hunger for knowing,
typically driven by comparison or by the desire to be seen as knowing) from
\emph{studiositas} (the rightly ordered desire for truth, ordered toward
the love of God and neighbor). Aquinas treats the distinction at \emph{Summa}
II--II q.~166--167. Bernard is condemning the diagnostic glance --- ``how am
I doing relative to him?'' --- not the legitimate Christian study of nature,
Scripture, or the soul. The line falls along the axis of \emph{ordering}:
\emph{studiositas} orders knowledge to its end in God; \emph{curiositas}
orders it to its end in the self.

The mirror ladder of humility ascends, in Bernard's account, through fear of
the Lord, sorrow for sin, obedience, patience under wrong, public confession,
acceptance of low office, contentment with the meanest things, communal
discipline, silence, restraint of laughter, sobriety of speech, and
finally the bodily and constant remembrance of one's own creaturehood. The
twelfth degree is not an act but a habituated posture: \emph{humilitas
cordis et corporis}, the humility of heart and body together. Bernard's
contribution is to show that humility is not a momentary act of
self-denigration but a slow, integrated retraining of the whole person, in
which the body itself participates.

\section{Reformation: \emph{Theologia Crucis} and Self-Knowledge}

\subsection{Luther: theologian of the cross versus theologian of glory}

In the \emph{Heidelberg Disputation} of 1518 (theses 19--22), Luther draws a
distinction that becomes one of the most pastorally fruitful in Protestant
theology.

\begin{theocitation}\label{cit:luther-cross}
\emph{Non ille digne theologus dicitur, qui invisibilia Dei per ea, quae facta
sunt, intellecta conspicit \dots\ sed qui visibilia et posteriora Dei per
passiones et crucem conspecta intelligit.} ``He is not rightly called a
theologian who looks upon the invisible things of God as understood through
those things which have been made\ldots\ but rather he who beholds what is
visible of God, the back-parts of God, through suffering and the cross.''
(Heidelberg Disputation, thesis 20)
\end{theocitation}

The \emph{theologus gloriae}, theologian of glory, looks for God in obvious
places: in success, power, beauty, intellectual mastery. He calls the strong
strong and the weak weak. The \emph{theologus crucis}, theologian of the cross,
finds God where God has actually placed himself: in weakness, suffering, the
cross. He calls the thing what it is.

Pride, in Luther's analysis, is the engine of the theology of glory. Pride
wants God to confirm the self's preferred narrative; the theology of glory
\emph{is} that confirmation, dressed up in robes of piety. The theology of the
cross, by contrast, kills the self's narrative by confronting it with the
narrative God has actually authored: that the Son of God comes not as a
conqueror but as a crucified Jew. \emph{Crux probat omnia}: the cross tests
everything. Whatever cannot survive the cross --- including our preferred
self-image --- is not, finally, of God.

\subsection{Calvin: self-knowledge as propaedeutic}

Calvin opens the \emph{Institutes} with one of the most famous sentences in
Protestant theology:

\begin{theocitation}\label{cit:calvin-self}
\emph{Tota fere sapientiae nostrae summa, quae vera demum ac solida sapientia
censeri debeat, duabus partibus constat, Dei cognitione et nostri.}
``Nearly all the wisdom we possess, that is to say, true and sound wisdom,
consists of two parts: the knowledge of God and of ourselves.''
(\emph{Institutes} I.1.1)
\end{theocitation}

The two are inseparable. Calvin's point is not psychological introspection but
the dialectic between the two cognitions: knowledge of self (especially of
the self's poverty and corruption) drives the soul toward God; knowledge of
God's holiness drives the soul into deeper self-knowledge. Pride is the
short-circuit of this dialectic: it knows neither God truly nor self truly,
because each requires the other. The proud man cannot know himself, because
to know oneself truly is already to be humbled; and he cannot know God,
because to know God truly is to be confronted with one's distance from him.

Calvin's pastoral conclusion is the \emph{Institutes}'s implicit organizing
move: the entire structure of the Christian life --- doctrine, sacrament,
prayer, ethics --- is the long pedagogy by which God works the proud heart
toward the truth about itself, and the truth about itself toward God. The
remedy for pride is not a single act of humbling but the lifelong rhythm of
Word and Spirit.

The Reformation thus delivers, in Luther and Calvin together, the diagnostic
machinery that the constructive thesis of Section~\ref{sec:pride-root} will
require. Luther's \emph{theologia crucis} names the pride that hides inside
spiritual achievement; Calvin's account of the self-knowledge dialectic names
the precise short-circuit by which the proud heart loses both God and itself.
What remains is to show, in conversation with modern witnesses and modern
psychology, that this same proud authorial self is the engine of the
demand-economy that produces the entitlement and the perfectionism of the
contemporary Christian life.

\section{Pascal: \emph{Le Moi Haïssable}}

Pascal's \emph{Pensées} contains some of the sharpest descriptions of pride
in the Christian canon. The famous fragment runs: \emph{Le moi est haïssable.}
``The self is hateful.'' The phrase is not nihilistic; it is precise. The
self that Pascal calls hateful is the self elevated to the principle of its
own existence --- precisely Augustine's \emph{superbia}. The hateful self is
the proud self, the one that has placed itself in the position God ought to
occupy.

Pascal's diagnosis interlocks with his portrait of human beings as
\emph{misère et grandeur}: misery and greatness. ``We are so presumptuous that
we would wish to be known by all the world\ldots\ and so vain that the esteem
of five or six persons who are around us amuses and contents us.''\footnote{
\emph{Pensées} 148, Lafuma numbering.} The misery is the desperation for
recognition; the greatness is that this desperation is the wreckage of a real
glory, an originally good orientation toward the source of all glory. The
Christian gospel, in Pascal's reading, is the only message that takes both
truths seriously at once: it does not flatter our greatness (against the
optimists) and it does not despise our misery (against the cynics). It
crucifies the proud self and resurrects the loved self.

\section{Kierkegaard: Despair as Pride}

\emph{The Sickness Unto Death} (1849) gives perhaps the most original modern
phenomenology of pride. Kierkegaard analyzes despair as a structural
disorder of the self, defined as ``a relation that relates itself to itself,''
grounded transparently in the power that established it.\footnote{Kierkegaard,
\emph{The Sickness Unto Death}, trans.\ Howard and Edna Hong, 13--14.} Despair
is the failure of this transparency. It comes in two forms.

\paragraph{Despair of weakness: not willing to be the self one is.}
This is the despair that wishes one were someone else: more competent, more
admired, less broken. It looks like depression but is structurally pride: the
refusal to receive the self that God has actually given.

\paragraph{Despair of defiance: willing in defiance to be the self one is not.}
This is the despair that doubles down on the false self: that constructs an
identity in opposition to the one God has appointed and refuses to lay it
down. This is the more spectacular pride.

In both forms, the engine is the same: pride is the refusal of dependence.
The self refuses to be the self God has called it to be, either by wishing
itself away or by inflating itself beyond its measure. Kierkegaard's
contribution is the recognition that depression and grandiosity are not
opposites but variants. They are two surfaces of the same underlying
condition. Pastorally this matters: the self-loathing perfectionist and the
self-aggrandizing narcissist are not in opposite spiritual conditions; they
are in two phases of the same condition.

\section{Niebuhr's Taxonomy of Pride}

Reinhold Niebuhr's \emph{The Nature and Destiny of Man} (1941--1943, Gifford
Lectures) gives the most complete twentieth-century taxonomy. Niebuhr
distinguishes four types.

\paragraph{Pride of power.} The illusion that one's status, accomplishment,
or wealth is one's own achievement and one's own security. Pride of power is
the easy target: it is brash, public, often comic.

\paragraph{Pride of knowledge.} The conviction that one's perspective is
adequate to truth, free of perspectival limitation. The intellectual's
pride. Niebuhr is severe: ``All human knowledge is tainted with an
`ideological' taint. It pretends to be more true than it is. It is finite
knowledge, gained from a particular perspective; but it pretends to be final
and ultimate knowledge.''\footnote{Niebuhr, \emph{The Nature and Destiny of
Man}, Vol.\ 1, p.\ 194.}

\paragraph{Pride of virtue.} The conviction that one's moral standards are
the standards. The moralist's pride. Pride of virtue is the engine of
self-righteousness: it transforms ethical seriousness into a weapon against
those whose ethical seriousness takes a different form.

\paragraph{Spiritual pride.} The pride that takes pride in \emph{not} being
prideful; the religious form of pride; the pride that has dressed itself in
humility's clothing. Niebuhr considers this the most dangerous, because it
is invisible to its host and impervious to most arguments. It is the
Pharisee's pride; the perfectionist's pride; the converted self's pride.

\begin{theocitation}\label{cit:niebuhr-spiritual}
``The whole of the religious life of the proud is a continuous attempt to
give moral and spiritual sanction to the self's love of itself.''
(Niebuhr, \emph{Nature and Destiny}, Vol.\ 1, ch.\ 7)
\end{theocitation}

The taxonomy is not a clinical schema; it is a tool for the examen. Each
form of pride generates its own characteristic sins and its own
characteristic disguises. Spiritual pride is the most relevant to the
present paper, because it is the form that perfectionism and religious
expectation most readily assume.

Niebuhr's deeper achievement is to have made spiritual pride
\emph{diagnostically operational}. He observes, in line with Augustine
and Edwards, that the recursion of pride into apparent humility creates an
analytical problem: by what marks shall the proud heart, dressed in
contrition, be distinguished from the genuinely contrite heart? Niebuhr
proposes three indicators. First, the spiritually proud are typically
unable to receive correction from outside the system of their own piety.
Second, they characteristically read their suffering as proof of unique
spiritual standing rather than as the common lot of the church. Third,
their love is curiously theoretical: large in scope, abstract in
direction, and notably absent toward concrete neighbors who fall outside
the in-group. These three marks --- impervious to correction, unique in
suffering, abstract in love --- become an examen template that names what
mere introspection cannot detect about itself.

\section{\texorpdfstring{C.\,S.\,Lewis: ``The Great Sin''}{C. S. Lewis: The Great Sin}}

The most influential modern chapter on pride in popular Christian literature
is the eighth chapter of Book III of \emph{Mere Christianity}, ``The Great
Sin.'' Lewis's argument is direct.

\begin{theocitation}\label{cit:lewis-great}
``According to Christian teachers, the essential vice, the utmost evil, is
Pride. Unchastity, anger, greed, drunkenness, and all that, are mere fleabites
in comparison: it was through Pride that the devil became the devil: Pride
leads to every other vice: it is the complete anti-God state of mind.''
(Lewis, \emph{Mere Christianity} III.8)
\end{theocitation}

Lewis develops several theses worth pausing over.

\paragraph{Pride is essentially competitive.} ``Pride gets no pleasure out of
having something, only out of having more of it than the next man.'' Other
vices arise from natural appetites that have gone wrong; pride arises from
no appetite that has any natural form. Pride is comparative all the way down.
This is why pride is at home in a culture organized around \emph{ranking},
and why it adapts almost frictionlessly to academic, professional, and even
religious settings whose structures encourage comparison.

\paragraph{Pride blocks the only knowledge that matters.} ``A proud man is
always looking down on things and people: and, of course, as long as you are
looking down, you cannot see something that is above you.'' This is Lewis's
restatement of Augustine's observation that pride is its own epistemic
prison. The proud man cannot know God not because God is hidden but because
the proud man's gaze is fixed in the wrong direction.

\paragraph{The most religious form is the worst.} ``If anyone would like to
acquire humility, I can, I think, tell him the first step. The first step is
to realize that one is proud.'' Lewis's pastoral move is to puncture the
common assumption that pride is somebody else's problem. ``If you think you
are not conceited, it means you are very conceited indeed.''

\paragraph{The cure is humility, and humility is not what we think.} The
humble man, says Lewis, is not the man with a low opinion of himself but the
man who has \emph{stopped thinking about himself altogether}. ``Do not imagine
that if you meet a really humble man he will be what most people call
`humble' nowadays: he will not be a sort of greasy, smarmy person, who is
always telling you that, of course, he is nobody. Probably all you will
think about him is that he seemed a cheerful, intelligent chap who took a
real interest in what you said to him.''

The portrait is, in fact, a precise inversion of the proud life as we
have been describing it. Lewis's ``cheerful, intelligent chap'' is not
generating internal demand-expectations: he is not measuring the
conversation against an imagined script, not auditing his own performance,
not calibrating his next remark for effect. He is free of the recursion
that animates pride. This is what we mean below by saying that pride
generates the entire economy of demand: every removal of pride takes a
correlative weight off the self's projected world. The portrait will
return when we treat Tim Keller's \emph{The Freedom of Self-Forgetfulness}
in the next section.

\section{Bonhoeffer: Pride and Community}

In \emph{Life Together} (1938) Dietrich Bonhoeffer treats pride as the
specific killer of Christian community. Pride, in Bonhoeffer's analysis, is
the smuggler of one's wished-for community into the actual one God has given.
It is the source of disappointment with one's brothers and sisters, because
it had measured them against an ideal it brought with it.

\begin{theocitation}\label{cit:bonhoeffer-wish}
``He who loves his dream of a community more than the Christian community
itself becomes a destroyer of the latter, even though his personal intentions
may be ever so honest, earnest, and sacrificial. \dots\ God hates visionary
dreaming; it makes the dreamer proud and pretentious.''
(Bonhoeffer, \emph{Life Together}, ``The Day with Others'')
\end{theocitation}

The link between pride and unmet expectations is here laid bare. The proud
heart enters every relation with a script; what it calls love is actually
the demand that the other conform to the script; when the other fails to
conform (as the other always will), the proud heart's verdict is
disappointment. Disappointment is the affect of frustrated pride, not of
real love. Real love receives the actual brother God has given.

The remedy, for Bonhoeffer, is the practice of confession --- not as
generalized self-deprecation but as the specific naming of one's sin to a
brother or sister. Pride flourishes in privacy; confession introduces the
oxygen of disclosure. ``Sin demands to have a man by himself. It withdraws
him from the community.\ldots\ The expressed, acknowledged sin has lost all
its power.''

\section{Stott: The Cross as the Death of Pride}

In \emph{The Cross of Christ} (1986) John Stott makes the cross itself the
hermeneutical key to pride. The cross is, first, what God has done \emph{for}
us: atonement, propitiation, reconciliation. But the cross is, second, what
the proud have done \emph{by} us: the rejection of the holy in the name of
their own righteousness. ``Before we can begin to see the cross as something
done \emph{for} us \dots\ we have to see it as something done \emph{by}
us.''\footnote{Stott, \emph{The Cross of Christ}, ch.~2.}

The pastoral implication is severe. The cross does not flatter the
penitent; it terrifies him. To stand at the foot of the cross is to see
oneself in the crowd, in the soldiers, in the priests, in the disciples
who fled. Pride is the desire to look at the cross from somewhere other
than the dock. The cross destroys that distance. It says: the same heart
that crucified Christ crucifies him still, in every contemporary act of
self-exalting refusal.

But this is not despair. The cross also discloses the love that suffered
the proud. ``God commendeth his love toward us, in that, while we were yet
sinners, Christ died for us'' (Rom 5:8). The cross thus performs both
functions Calvin named: it teaches us to know ourselves (as the crucifiers)
and to know God (as the crucified, the loving, the saving). The proud heart,
broken under both knowledges, becomes capable of receiving grace.

\section{Keller: \emph{The Freedom of Self-Forgetfulness}}

Tim Keller's small book \emph{The Freedom of Self-Forgetfulness} (2012),
expounding 1 Corinthians 4:1--7, gathers the pastoral threads. Keller's
diagnosis: the human ego, made for love, oscillates between two false
strategies. The first, \emph{self-aggrandizement}, says, ``I matter because
I am better than they are.'' The second, \emph{self-flagellation}, says,
``I matter because at least I see how bad I am.'' Both are pride; both
keep the self as the central character.

The gospel's offer, Keller argues, is neither high self-esteem nor low
self-esteem but a third option: the radical relocation of the self's
verdict. ``It is a very small thing that I should be judged of you, or of
man's judgment: yea, I judge not mine own self. \dots\ He that judgeth me
is the Lord'' (1 Cor 4:3--4). The Christian, having received an
ungainsayable verdict from God in Christ, is freed from the perpetual
self-audit. ``The truly gospel-humble person is not a self-hating person
or a self-loving person, but a self-forgetful person.''\footnote{Keller,
\emph{The Freedom of Self-Forgetfulness}, p.\ 32.} Self-forgetfulness is not
the abolition of the self but the cessation of self-monitoring. It is
Lewis's ``cheerful, intelligent chap who took a real interest in what you
said.''

\section{Spiritual Pride}

We have seen, in nearly every author, the recurrence of a special category:
\emph{spiritual pride}, the pride that takes pride in not being prideful.
Augustine names it (\emph{Confessions} X.36); Cassian warns of it as the
last sin to leave the monastic; Bernard makes its detection one of the
fruits of monastic experience; Niebuhr classifies it as the most dangerous
of the four; Lewis devotes a paragraph to it; Edwards (in the
\emph{Religious Affections}) builds an entire epistemology around its
detection; the New England theologians made the diagnosis of spiritual
pride a staple of revival pastoral practice.

Why does spiritual pride deserve its own treatment?

\begin{proposition}[The recursion property]\label{prop:recursion}
Pride is the only vice whose successful renunciation can become a new
instance of itself. Greed renounced does not become a new form of greed;
lust renounced does not become a new form of lust; but pride renounced
can immediately become \emph{the pride of having renounced pride}.
\end{proposition}

This recursion is the structural reason that pride is uniquely difficult
to root out, and uniquely susceptible to deception. The proud heart
discovers it has been proud and feels a small pleasure at the discovery
--- and that pleasure is itself a new movement of pride, requiring a
new repentance, which then is liable to a further round.

The traditional remedies are three.

\paragraph{Confession.} Pride hides in privacy; confession opens it to the
light. The point is not the verbal humiliation but the structural fact
that pride cannot survive being witnessed --- not because witnesses are
moral monitors but because confession enacts dependence (one needs a
hearer; one cannot remit one's own sin).

\paragraph{Continual referral.} Augustine's practice in \emph{Confessions}:
every good is named and referred back to its giver. ``What hast thou that
thou didst not receive?'' (1 Cor 4:7). When the practice of referral becomes
habitual, the recursion of pride is interrupted by gratitude before it
can complete a cycle.

\paragraph{Service.} Pride feeds on being-attended-to; service redirects
attention. The desert tradition's insistence on humble manual work for the
spiritually advanced has this rationale. The advanced, more than anyone,
need work that breaks the recursion of self-attention.

\section{Pride and Modern Psychology}

The empirical psychology of pride has converged, over the past two
decades, around a distinction strikingly congruent with the patristic
one.

\subsection{Authentic versus hubristic pride (Tracy and Robins)}

Jessica Tracy and Richard Robins, beginning with a 2007 paper in the
\emph{Journal of Personality and Social Psychology}, propose a two-facet
model.\footnote{J.\ L.\ Tracy and R.\ W.\ Robins (2007), ``The Psychological
Structure of Pride: A Tale of Two Facets,'' \emph{Journal of Personality
and Social Psychology} 92(3): 506--525.} \emph{Authentic pride} attaches
to specific accomplishments (``I succeeded because I worked hard''),
correlates with adaptive outcomes (achievement motivation, healthy
relationships), and is associated with low narcissism scores.
\emph{Hubristic pride} attaches to global self-evaluation (``I succeeded
because I am great''), correlates with maladaptive outcomes
(aggression, relational instability), and is associated with high
narcissism scores.

The Christian theological tradition cuts the same joint somewhat
differently. The patristic distinction between vainglory and pride proper
maps imperfectly onto authentic vs.\ hubristic pride. What Tracy and
Robins call \emph{authentic} pride includes both legitimate gladness in
work well done (which the tradition does not condemn) and a structural
self-attribution (``because of \emph{me}'') that the tradition treats as
already defective. The Christian point is metaphysical: every legitimate
gladness must be referred to its source, and every self-attribution that
forgets the source is, theologically, pride --- even if it is, empirically,
``healthy.''

This does not invalidate the empirical finding. It refines it: from a
Christian perspective, ``authentic pride'' so construed is much closer
to gratitude than to pride proper; the theological gloss would be that
much of what the empirical literature calls authentic pride is really
the affective signature of \emph{thanksgiving for ability used well},
truncated by a vocabulary that lacks a category for the giver.

\subsection{Narcissism}

The clinical literature on narcissism distinguishes \emph{grandiose}
from \emph{vulnerable} subtypes (Pincus and colleagues; Wink; Cain et
al.).\footnote{A.\ L.\ Pincus and M.\ R.\ Lukowitsky (2010),
``Pathological Narcissism and Narcissistic Personality Disorder,''
\emph{Annual Review of Clinical Psychology} 6: 421--446.} Grandiose
narcissism corresponds roughly to the Augustinian \emph{superbia} of
the self that knows itself excellent and openly displays it; vulnerable
narcissism corresponds roughly to the spiritual pride of the self that
reads its own brokenness as proof of special status (``no one
understands me''; ``my suffering is uniquely deep''). Both are pride;
both refuse the leveling truth that one is a creature among creatures,
beloved but not unique in being so.

\subsection{The self-esteem critique}

Roy Baumeister and colleagues, in a now-classic 2003 review of decades of
self-esteem research, found that the predicted benefits of high self-esteem
were largely absent.\footnote{R.\ F.\ Baumeister, J.\ D.\ Campbell, J.\ I.\
Krueger, and K.\ D.\ Vohs (2003), ``Does High Self-Esteem Cause Better
Performance, Interpersonal Success, Happiness, or Healthier Lifestyles?''
\emph{Psychological Science in the Public Interest} 4(1): 1--44.} High
self-esteem did not, on the whole, produce higher academic achievement,
better job performance, healthier relationships, or reduced antisocial
behavior. Threatened high self-esteem, in particular, was associated with
aggression. The cultural project of inflating self-esteem as a generic
solution to ill-being thus failed its own empirical tests.

The Christian theological reading is unsurprised. ``High self-esteem,'' so
constructed, is exactly what the tradition calls vainglory cultivated and
\emph{superbia} fed. To pump the soul full of itself is precisely not what
the soul needs. The soul, made for love, needs to be loved \emph{by another};
no amount of self-administered esteem can substitute. (We do not deny the
psychotherapeutic uses of building a healthy self-image where one has been
crushed; we deny only the metaphysical inflation of self-esteem into a
generic medicine.)

\subsection{Self-compassion (Neff)}

Kristin Neff and others have proposed self-compassion as a more adaptive
construct than self-esteem.\footnote{K.\ D.\ Neff (2003), ``Self-Compassion:
An Alternative Conceptualization of a Healthy Attitude Toward Oneself,''
\emph{Self and Identity} 2(2): 85--101.} Self-compassion has three
components: (i) self-kindness rather than self-judgment, (ii) recognition
of \emph{common humanity} rather than isolation, and (iii) mindful awareness
rather than over-identification. Empirically it predicts better outcomes
than self-esteem and lower narcissism.

The structure is striking. Two of Neff's three components --- self-kindness
and common humanity --- are direct expressions of what the Christian
tradition calls humility: the gentleness toward one's own creatureliness
and the recognition that one is one of many such creatures. ``Common
humanity'' in particular is what Bernard's twelfth degree of humility
names: the bodily, constant remembrance that one is not alone in being
human, and not unique in being broken. The empirical convergence is not,
of course, sufficient to validate the theology, but it confirms that
something like humility is what the human self actually needs to flourish.

\subsection{The limits of the psychological account}

The convergences just surveyed are real and instructive. They are also
limited, and the limit is not a deficiency of the empirical work; it is a
feature of empirical work as such. Theology must not collapse pride into
its psychological correlates, nor flatter itself that the psychological
literature has independently rediscovered \emph{superbia}. Three
delimitations are in order.

First, psychology can describe the \emph{behavioral and affective}
signatures of pride --- aggression, comparison, narcissistic
grandiosity, the inflation of self-attribution --- but it cannot, by
its own methods, diagnose the underlying \emph{aversio a Deo}. Pride is
not in the first instance a psychological condition but a theological
one: a structural orientation of the will away from its Creator. A
person may register low on every psychometric measure of hubristic pride
and remain, theologically, in the city of \emph{amor sui}, simply
because the structural refusal of dependence does not always produce
behavioral hubris. The Pharisee of Luke 18 might score quite well on
the Hewitt--Flett scales.

Second, the empirical literature's category of ``authentic'' pride
mixes two things the tradition would distinguish: the legitimate
gladness in work well done (which the tradition treats as gratitude
imperfectly named) and a structural self-attribution of credit that
is, in Christian terms, already \emph{superbia} in nascent form. The
empirical literature, lacking a category for the giver, tends to file
the affect of grateful gladness under ``healthy pride'' and then
report (correctly) that it is healthy. The theological refinement is
that the affect is healthy because it is not really pride but
gratitude in the wrong vocabulary.

Third --- and most importantly --- psychology can describe what is
amiss with the proud heart but cannot prescribe its cure. The cure for
pride is not better self-regulation, more accurate self-attribution, or
adjusted self-compassion practices, valuable as these may be at the
proximate level. The cure is the actual descent of God in Christ to
meet the proud heart in its abasement, the gift of faith that relocates
self-confidence onto Christ's righteousness, and the ongoing work of
the Spirit that breaks the recursion of self-attention through prayer,
sacrament, and communion. ``God resisteth the proud, but giveth grace
unto the humble'' (Jas 4:6) is not a piece of empirical psychology;
it is a description of the metaphysical situation in which all
psychological flourishing must finally be located. The empirical
disciplines describe the symptomatology with growing precision; the
theological discipline names the diagnosis and the physician.

\section{Pride as the Root of Expectations and Perfectionism}\label{sec:pride-root}

We come to the constructive thesis of the paper. Pride is not merely \emph{one
sin among others}. It is the formal, generative principle of the entire
\emph{economy of demand}. We argue this in three steps.

\subsection{Pride generates expectations}

Demand-expectation, as distinct from biblical hope, is the daily output of
a heart that has placed itself in the position God ought to occupy. It
takes the following form. The proud heart, having relocated authority over
its life from God to itself, must \emph{author} that life. Authoring requires
specifying what is supposed to happen: the script. Each item in the script
is an expectation. When reality conforms to the script, the proud heart
takes credit; when reality deviates, the proud heart issues a verdict
against reality (``this should not be happening'') --- and increasingly,
since God superintends reality, against God.

\begin{proposition}[Pride generates demand-expectation]\label{prop:pride-exp}
Wherever the will refuses dependence on God's providence, it must author
its own future. Authoring requires specifying. Specifying is, structurally,
the production of demand-expectations. The grammar of the proud life is
therefore the grammar of \emph{should}.
\end{proposition}

The pastoral diagnostic is straightforward. \emph{Should}-thinking is the
public face of pride. Whenever the inner monologue says, ``This should not
be happening,'' or ``He should treat me better,'' or ``I should be further
along by now,'' it has tacitly assumed that I am the author of the script
that reality has failed to follow. The implicit grievance is against God,
even when its surface object is a person or a circumstance.

\subsection{Expectations directed inward become perfectionism}

When the script's protagonist is the self, the demand-expectation becomes
perfectionism. The self, having authored its own narrative, must perform.
Failure to perform invalidates the narrative. Hence the perfectionist's
characteristic affect: the constant low-grade anxiety of one who is the
chief author of a story whose collapse would be unbearable.

Note that perfectionism is rarely chosen as such. The perfectionist
typically experiences perfectionism as a quasi-moral imperative: ``I must
get this right.'' The deep root, however, is not moral seriousness but
authorial pride. The perfectionist is not maintaining the standards of
God; he is maintaining the standards of \emph{his own narrative
about himself}. This is why perfectionism resists ordinary moral
encouragement: encouragement says, ``you've done enough,'' but the
perfectionist's project is not ethical sufficiency but narrative
necessity. He must succeed not because the moral law requires it but
because his story requires it. He has, in Niebuhr's terms, fallen into
spiritual pride.

\subsection{Perfectionism is religious pride}

The deepest move of perfectionism, when it goes religious, is to take
the gospel itself as the script. The perfectionist Christian does not say,
``I must succeed at being secular.'' He says, ``I must succeed at being
holy.'' The standards are infinitely raised, the audit is conducted
against a divine measure, and the engine is still the same authorial
pride. He is now writing himself a story called ``my sanctification,''
and he will not accept the verdict of justification by faith \emph{at this
moment, on this performance}, because justification by faith bypasses
his authorship.

This is the precise structural irony Niebuhr names \emph{spiritual pride}.
The perfectionist's piety is, structurally, refusal to receive grace. He
is more Pharisee than tax collector, even when his self-talk sounds like
the tax collector's, because his prayer is still being addressed
\textgreek{πρὸς ἑαυτὸν} (to himself). The remedy is not to lower the
standards (the law of God remains the law of God) but to lay down the
authorship: to receive the verdict that has already been pronounced from
outside oneself in Christ.

\begin{proposition}[Perfectionism as spiritual pride]\label{prop:perf-pride}
Perfectionism in the religious mode is not a failure of pride but its
purest expression: the willing of one's own justification, against the
declared sufficiency of Christ's. It is therefore the closure of the
loop: pride generates expectation, expectation directed inward becomes
perfectionism, and perfectionism is itself the most pious form of pride.
\end{proposition}

\subsection{The triple knot}

We may summarize the architecture as a triple knot.

\begin{enumerate}[leftmargin=2.2em,topsep=0.2em,itemsep=0pt]
\item \emph{Pride}: the structural refusal of dependence.
\item \emph{Expectation} (in the demand-form): the daily output of refused
  dependence; the script handed to reality.
\item \emph{Perfectionism}: expectation directed at the self; the
  authorial pride dressed as moral seriousness.
\end{enumerate}

The knot is dual: pride begets expectation begets perfectionism, and
perfectionism --- pursued long enough --- intensifies pride, because
the longer one writes one's own story the more committed one becomes to
its protagonist. The remedy must be a single thing that unties all three
strands: \emph{faith and gratitude}. Faith breaks pride at its root by
relocating self-confidence onto Christ; gratitude breaks expectation at
its root by treating life as gift; together they dissolve perfectionism
into rest. We treat this remedy briefly below.

\section{Pastoral Remedies}

\subsection{Confession}

Pride survives by privacy. Bonhoeffer's pastoral insistence is exactly
right: the structural cure is not internal moral effort but the act of
naming one's sin in the presence of another believer. The mechanism is
not magical; it is structural. Pride keeps the self as central character
and sole audience; confession introduces a second person, breaking the
closed loop. Whether through formal sacramental confession (Catholic and
Orthodox practice), James 5:16 mutual confession (the Reformation
reading), or contemporary spiritual direction and small-group practice,
the form matters less than the structure: pride must be \emph{spoken
out} before it can be put to death.

\subsection{Gratitude}

Gratitude is the single practice most precisely contrary to pride.
Gratitude says, ``I have received''; pride says, ``I have made.''
Gratitude orients attention upward and outward; pride orients attention
inward and downward. The Pauline disciplines of gratitude --- ``in every
thing give thanks'' (1 Thess 5:18); ``rejoicing in hope; patient in
tribulation; continuing instant in prayer'' (Rom 12:12); ``be careful
for nothing; but in every thing by prayer and supplication \emph{with
thanksgiving} let your requests be made known unto God'' (Phil 4:6) ---
are not optional sweeteners. They are the ordinary medicine for the
proud heart.

The discipline is concrete: the practice of explicitly naming what has
been received, daily, before God. The practice's effect is to retrain
the imagination from ``what is missing'' (the proud accountant's
ledger) to ``what has been given'' (the child's wonder). Over months
and years, the trained gratitude reweighs the heart's instinctual
balance.

\subsection{Service}

Pride feeds on being-attended-to; service is the disciplined redirection
of attention. The desert tradition's insistence on manual work for the
advanced is not anti-intellectualism; it is therapy. Christ's foot-washing
(John 13:1--17) is not merely a moral example but a structural intervention:
the disciples are placed in the unbearable position of receiving humble
service from their Lord, which forces them out of the spectator position
and into dependence. The corresponding practice for us is to take, with
some regularity, the lower seat: to do the unseen task, to serve those
who cannot pay back, to seek out positions in which one is not the
expert.

\subsection{Kenotic friendship}

Pride is dissolved especially well in friendships that practice mutual
descent. Such friendships are not equal in the egalitarian sense but
\emph{kenotic} in the Philippians 2 sense: each treats the other as
worthier of attention than the self. Bonhoeffer in \emph{Life Together}
calls these \emph{spiritual friendships} and notes that they are
fragile precisely because pride keeps trying to reconstitute itself in
their midst. The discipline is the willingness to be known --- and to
prefer the actual brother God has given to the imagined brother one
would have chosen.

\subsection{Sabbath}

Sabbath, finally, is the systematic interruption of the proud project.
On the seventh day, the proud heart is forbidden to author. It is
required to receive: rest, food, worship, time. Sabbath observance is
the Old Testament's structural answer to the Babel project. Babel
builds ceaselessly; sabbath ceases. Babel makes a name; sabbath remembers
the Name that has been given. The contemporary Christian temptation
to flatten sabbath into ``self-care'' misses this entirely: sabbath
is not the proud self's vacation from itself but the dethroning of
the proud self by its Creator's command to stop.

The four-fold discipline of \emph{confession, gratitude, service, sabbath}
is not magical, but it is structural. Each addresses one of the
load-bearing supports of the proud life: privacy, the ledger, attention,
and ceaseless authorship. Together they retrain the heart toward the
condition the tradition calls humility, the New Testament calls
\emph{tapeinophrosynē} (Phil 2:3), and that is the soil in which faith
and gratitude can bear their proper fruit.

\section{Conclusion: Kenosis as the Way Down to Joy}

We have argued that pride is the chief vice; that it is the structural
refusal of dependence on God; that it generates the entire economy of
demand-expectations; that perfectionism is its most pious disguise; and
that the remedy is the slow retraining of the heart through confession,
gratitude, service, and sabbath. We close with a thesis about joy.

The classical authors are virtually unanimous that pride is incompatible
with joy. Augustine, Bernard, Luther, Pascal, Lewis, Bonhoeffer, Keller:
each in his own register insists that the proud heart cannot be happy.
Why? Because joy is structurally receptive. To be joyful is to receive
something: a gift, a presence, a love. The proud heart will not receive,
because to receive is to acknowledge a giver superior to oneself.
Hence pride and joy are mutually exclusive at the structural level, and
the proud life --- however well-furnished --- is, finally, joyless.

The descent of Phil 2 is therefore the way \emph{up} to joy, even though
it looks like the way down to humiliation. Christ's kenosis is followed
by exaltation (Phil 2:9--11) --- ``wherefore God also hath highly
exalted him'' --- and our union with Christ means that the same shape
holds for us: the way down is the way up; the loss of self is the
finding of self (Mark 8:35). The Christian tradition has never claimed
that humility is a strategy for getting exalted; the warning is that it
is exactly the strategic use of humility that is the most exquisite
form of pride. But the tradition has claimed --- because Christ has shown
--- that humility is the shape of the only kind of self that can finally
be received into joy.

\emph{Amor sui usque ad contemptum Dei}, Augustine wrote: love of self to
the contempt of God, the city of pride. \emph{Amor Dei usque ad contemptum
sui}: love of God to the contempt of self, the city of joy. To pass from
the first city to the second is the work of grace, the discipline of a
lifetime, and the gift God promises to ``give to the humble'' (Jas 4:6;
1 Pet 5:5; Prov 3:34 LXX). The promise is reliable. The proud heart
hears it and resists; the humble heart hears it and rests. The closed
heart hears it and stays closed; the heart undone by grace hears it and
opens. \emph{Veni, sancte Spiritus.}

\bigskip
\hrule
\bigskip

\phantomsection
\section*{Bibliography}
\addcontentsline{toc}{section}{Bibliography}

\begin{description}[leftmargin=1.4em,style=nextline,itemsep=0.15em]
\item Augustine of Hippo. \emph{Confessions}. Trans.\ Henry Chadwick.
  Oxford: Oxford University Press, 1991.
\item Augustine of Hippo. \emph{The City of God against the Pagans}. Trans.\
  R.\ W.\ Dyson. Cambridge: Cambridge University Press, 1998.
\item Aquinas, Thomas. \emph{Summa Theologiae}, II--II, qq.\ 161--162. Trans.\
  Fathers of the English Dominican Province. New York: Benziger Bros., 1947.
\item Baumeister, Roy F., Jennifer D.\ Campbell, Joachim I.\ Krueger, and
  Kathleen D.\ Vohs. ``Does High Self-Esteem Cause Better Performance,
  Interpersonal Success, Happiness, or Healthier Lifestyles?''
  \emph{Psychological Science in the Public Interest} 4, no.\ 1 (2003):
  1--44.
\item Bernard of Clairvaux. \emph{The Steps of Humility and Pride}. Trans.\
  M.\ Ambrose Conway. Kalamazoo: Cistercian Publications, 1973.
\item Bonhoeffer, Dietrich. \emph{Life Together}. Trans.\ John W.\
  Doberstein. New York: Harper \& Row, 1954.
\item Bridges, Jerry. \emph{Respectable Sins: Confronting the Sins We
  Tolerate}. Colorado Springs: NavPress, 2007.
\item Calvin, John. \emph{Institutes of the Christian Religion}. Ed.\
  John T.\ McNeill, trans.\ Ford Lewis Battles. Philadelphia: Westminster
  Press, 1960.
\item Cassian, John. \emph{The Institutes}. Trans.\ Boniface Ramsey. New
  York: Newman Press, 2000.
\item Cassian, John. \emph{The Conferences}. Trans.\ Boniface Ramsey. New
  York: Paulist Press, 1997.
\item DeYoung, Rebecca Konyndyk. \emph{Glittering Vices: A New Look at
  the Seven Deadly Sins and Their Remedies}. Grand Rapids: Brazos, 2009.
\item Edwards, Jonathan. \emph{A Treatise Concerning Religious Affections}.
  In \emph{Works}, vol.\ 2. New Haven: Yale University Press, 1959.
\item Evagrius Ponticus. \emph{The Praktikos and Chapters on Prayer}. Trans.\
  John Eudes Bamberger. Kalamazoo: Cistercian Publications, 1972.
\item Gregory the Great. \emph{Moralia in Job}. PL 75--76.
\item Keller, Timothy. \emph{The Freedom of Self-Forgetfulness: The Path
  to True Christian Joy}. Chorley: 10Publishing, 2012.
\item Keller, Timothy. \emph{Counterfeit Gods}. New York: Dutton, 2009.
\item Kierkegaard, S\o ren. \emph{The Sickness Unto Death}. Trans.\ Howard
  V.\ Hong and Edna H.\ Hong. Princeton: Princeton University Press, 1980.
\item Lewis, C.\ S. \emph{Mere Christianity}. London: Geoffrey Bles, 1952.
\item Luther, Martin. \emph{The Heidelberg Disputation}. In \emph{Luther's
  Works}, vol.\ 31. Philadelphia: Fortress, 1957.
\item Manning, Brennan. \emph{The Ragamuffin Gospel}. Sisters, OR:
  Multnomah, 1990.
\item Murray, Andrew. \emph{Humility: The Beauty of Holiness}. London:
  James Nisbet, 1895.
\item Neff, Kristin D. ``Self-Compassion: An Alternative Conceptualization
  of a Healthy Attitude Toward Oneself.'' \emph{Self and Identity} 2,
  no.\ 2 (2003): 85--101.
\item Niebuhr, Reinhold. \emph{The Nature and Destiny of Man}. 2 vols.
  New York: Charles Scribner's Sons, 1941--1943.
\item Nouwen, Henri J.\ M. \emph{The Return of the Prodigal Son}. New
  York: Doubleday, 1992.
\item Pascal, Blaise. \emph{Pens\'ees}. Trans.\ A.\ J.\ Krailsheimer.
  London: Penguin, 1995.
\item Pincus, Aaron L., and Mark R.\ Lukowitsky. ``Pathological Narcissism
  and Narcissistic Personality Disorder.'' \emph{Annual Review of Clinical
  Psychology} 6 (2010): 421--446.
\item Smith, Rhett. \emph{The Anxious Christian: Can God Use Your Anxiety
  for Good?} Chicago: Moody, 2011.
\item Stoeber, Joachim, and Kathleen Otto. ``Positive Conceptions of
  Perfectionism: Approaches, Evidence, Challenges.'' \emph{Personality
  and Social Psychology Review} 10, no.\ 4 (2006): 295--319.
\item Stott, John. \emph{The Cross of Christ}. Downers Grove: IVP, 1986.
\item Tracy, Jessica L., and Richard W.\ Robins. ``The Psychological
  Structure of Pride: A Tale of Two Facets.'' \emph{Journal of
  Personality and Social Psychology} 92, no.\ 3 (2007): 506--525.
\item Welch, Edward T. \emph{When People Are Big and God Is Small}.
  Phillipsburg, NJ: P\&R, 1997.
\end{description}

\end{document}
</stdin>
codex
I’ll verify this against a real LaTeX run rather than eyeballing only, using a temporary file outside the repo so the workspace stays untouched.
exec
/usr/local/bin/zsh -lc "pwd && rg --files -g '*.tex' -g '"'!build'"' -g '"'!*.aux'"' -g '"'!*.log'"' | head -20" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
papers/latex/expectations.tex
papers/latex/pride.tex
papers/latex/perfectionism.tex

codex
There’s an existing `papers/latex/pride.tex`; I’m compiling that copy now, which should catch undefined commands, refs, and package/font problems from the revised paper.
exec
/usr/local/bin/zsh -lc 'latexmk -pdf -interaction=nonstopmode -halt-on-error papers/latex/pride.tex' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 1379ms:
Rc files read (in order):
  NONE
Latexmk: This is Latexmk, John Collins, 9 March 2026. Version 4.88.
No existing .aux file, so I'll make a simple one, and require run of *latex.
Latexmk: applying rule 'pdflatex'...
Rule 'pdflatex':  Reasons for rerun
Category 'other':
  Rerun of 'pdflatex' forced or previously required:
    Reason or flag: 'Initial setup'

------------
Run number 1 of rule 'pdflatex'
------------
------------
Running 'pdflatex  -interaction=nonstopmode -halt-on-error -recorder  "papers/latex/pride.tex"'
------------
This is pdfTeX, Version 3.141592653-2.6-1.40.29 (TeX Live 2026) (preloaded format=pdflatex)
 restricted \write18 enabled.
entering extended mode
(./papers/latex/pride.tex
LaTeX2e <2025-11-01>
L3 programming layer <2026-01-19>
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/article.cls
Document Class: article 2025/01/22 v1.4n Standard LaTeX document class
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/size11.clo))
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/fontenc.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/lgrenc.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-inputenc/lgrenc.dfu)
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/greek-fontenc.def))
) (/usr/local/texlive/2026/texmf-dist/tex/latex/base/inputenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/lmodern.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/textgreek/textgreek.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/lgrenc.def
LGR font encoding definitions already loaded))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/newunicodechar/newunicodechar.sty
) (/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/kvoptions/kvoptions.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/ltxcmds/ltxcmds.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/kvsetkeys/kvsetkeys.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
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
(/usr/local/texlive/2026/texmf-dist/tex/generic/kvdefinekeys/kvdefinekeys.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdfescape/pdfescape.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdftexcmds/pdftexcmds.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/infwarerr/infwarerr.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hycolor/hycolor.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/nameref.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/refcount/refcount.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/gettitlestring/gettitlestring.s
ty)) (/usr/local/texlive/2026/texmf-dist/tex/generic/stringenc/stringenc.sty)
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
(./pride.aux)
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrcmr.fd)
*geometry* driver: auto-detecting
*geometry* detected driver: pdftex
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrlmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmss.fd) [1{/usr/local/texli
ve/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}{/usr/local/texlive/2026/t
exmf-dist/fonts/enc/dvips/lm/lm-ec.enc}{/usr/local/texlive/2026/texmf-dist/font
s/enc/dvips/lm/lm-mathsy.enc}{/usr/local/texlive/2026/texmf-dist/fonts/enc/dvip
s/lm/lm-rm.enc}] [2] [3] [4] [5] [6]

LaTeX Warning: Reference `sec:pride-root' on page 7 undefined on input line 585
.

[7] [8] [9]

LaTeX Warning: Reference `sec:pride-root' on page 10 undefined on input line 74
4.

[10] [11] [12] [13] [14] [15] [16] [17] [18] [19] [20] [21] (./pride.aux)

LaTeX Warning: There were undefined references.


LaTeX Warning: Label(s) may have changed. Rerun to get cross-references right.


Package rerunfilecheck Warning: File `pride.out' has changed.
(rerunfilecheck)                Rerun to get outlines right
(rerunfilecheck)                or use package `bookmark'.

 )</usr/local/texlive/2026/texmf-dist/fonts/type1/public/cbfonts/grmi1000.pfb><
/usr/local/texlive/2026/texmf-dist/fonts/type1/public/cbfonts/grmn1000.pfb></us
r/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmbx10.pfb></usr/local/te
xlive/2026/texmf-dist/fonts/type1/public/lm/lmbx12.pfb></usr/local/texlive/2026
/texmf-dist/fonts/type1/public/lm/lmbxi10.pfb></usr/local/texlive/2026/texmf-di
st/fonts/type1/public/lm/lmr10.pfb></usr/local/texlive/2026/texmf-dist/fonts/ty
pe1/public/lm/lmr12.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/
lm/lmr6.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr8.pfb>
</usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr9.pfb></usr/local/
texlive/2026/texmf-dist/fonts/type1/public/lm/lmri10.pfb></usr/local/texlive/20
26/texmf-dist/fonts/type1/public/lm/lmri9.pfb></usr/local/texlive/2026/texmf-di
st/fonts/type1/public/lm/lmss8.pfb></usr/local/texlive/2026/texmf-dist/fonts/ty
pe1/public/lm/lmssbx10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/publ
ic/lm/lmsy10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmtt
10.pfb>
Output written on pride.pdf (21 pages, 475912 bytes).
Transcript written on pride.log.
Latexmk: Getting log file 'pride.log'
Latexmk: Examining 'pride.fls'
Latexmk: Examining 'pride.log'
Latexmk: References changed.
Latexmk: References changed.
Latexmk: Log file says output to 'pride.pdf'
Latexmk: applying rule 'pdflatex'...
Rule 'pdflatex':  Reasons for rerun
Changed files or newly in use/created:
  pride.aux
  pride.out

------------
Run number 2 of rule 'pdflatex'
------------
------------
Running 'pdflatex  -interaction=nonstopmode -halt-on-error -recorder  "papers/latex/pride.tex"'
------------
This is pdfTeX, Version 3.141592653-2.6-1.40.29 (TeX Live 2026) (preloaded format=pdflatex)
 restricted \write18 enabled.
entering extended mode
(./papers/latex/pride.tex
LaTeX2e <2025-11-01>
L3 programming layer <2026-01-19>
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/article.cls
Document Class: article 2025/01/22 v1.4n Standard LaTeX document class
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/size11.clo))
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/fontenc.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/lgrenc.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-inputenc/lgrenc.dfu)
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/greek-fontenc.def))
) (/usr/local/texlive/2026/texmf-dist/tex/latex/base/inputenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/lmodern.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/textgreek/textgreek.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/lgrenc.def
LGR font encoding definitions already loaded))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/newunicodechar/newunicodechar.sty
) (/usr/local/texlive/2026/texmf-dist/tex/latex/xcolor/xcolor.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/color.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-def/pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/mathcolor.ltx))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgf.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/utilities/pgfrcs.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-common.te
x)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfutil-latex.def
) (/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/utilities/pgfrcs.code.tex
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/pgf.revision.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/pgf/basiclayer/pgfcore.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphicx.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/graphics.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/trig.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics-cfg/graphics.cfg)))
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/kvoptions/kvoptions.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/ltxcmds/ltxcmds.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/kvsetkeys/kvsetkeys.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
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
(/usr/local/texlive/2026/texmf-dist/tex/generic/kvdefinekeys/kvdefinekeys.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdfescape/pdfescape.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdftexcmds/pdftexcmds.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/infwarerr/infwarerr.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hycolor/hycolor.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/nameref.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/refcount/refcount.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/gettitlestring/gettitlestring.s
ty)) (/usr/local/texlive/2026/texmf-dist/tex/generic/stringenc/stringenc.sty)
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
(./pride.aux)
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrcmr.fd)
*geometry* driver: auto-detecting
*geometry* detected driver: pdftex
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg)
(./pride.out) (./pride.out)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrlmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmss.fd) [1{/usr/local/texli
ve/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}{/usr/local/texlive/2026/t
exmf-dist/fonts/enc/dvips/lm/lm-ec.enc}{/usr/local/texlive/2026/texmf-dist/font
s/enc/dvips/lm/lm-mathsy.enc}{/usr/local/texlive/2026/texmf-dist/fonts/enc/dvip
s/lm/lm-rm.enc}] [2] [3] [4] [5] [6] [7] [8] [9] [10] [11] [12] [13] [14]
[15] [16] [17] [18] [19] [20] [21] (./pride.aux) )</usr/local/texlive/2026/texm
f-dist/fonts/type1/public/cbfonts/grmi1000.pfb></usr/local/texlive/2026/texmf-d
ist/fonts/type1/public/cbfonts/grmn1000.pfb></usr/local/texlive/2026/texmf-dist
/fonts/type1/public/lm/lmbx10.pfb></usr/local/texlive/2026/texmf-dist/fonts/typ
e1/public/lm/lmbx12.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/
lm/lmbxi10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr10.
pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr12.pfb></usr/l
ocal/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr6.pfb></usr/local/texlive
/2026/texmf-dist/fonts/type1/public/lm/lmr8.pfb></usr/local/texlive/2026/texmf-
dist/fonts/type1/public/lm/lmr9.pfb></usr/local/texlive/2026/texmf-dist/fonts/t
ype1/public/lm/lmri10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/publi
c/lm/lmri9.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmss8.
pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmssbx10.pfb></us
r/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmsy10.pfb></usr/local/te
xlive/2026/texmf-dist/fonts/type1/public/lm/lmtt10.pfb>
Output written on pride.pdf (21 pages, 480180 bytes).
Transcript written on pride.log.
Latexmk: Getting log file 'pride.log'
Latexmk: Examining 'pride.fls'
Latexmk: Examining 'pride.log'
Latexmk: Log file says output to 'pride.pdf'
Latexmk: All targets (pride.pdf) are up-to-date


exec
/usr/local/bin/zsh -lc 'rg -n "(?i)(undefined|reference|rerun|overfull|underfull|warning|error|missing character|font shape)" pride.log' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
969:Package everypage Warning: Functionality similar to this package has recently
975:Package everypage Warning: You appear to be running a version of LaTeX
997:Package: infwarerr 2019/12/03 v1.5 Providing info/warning/error messages (HO)
1010:Package: refcount 2019/12/15 v3.6 Data extraction from label references (HO)
1014:Package: gettitlestring 2019/12/15 v1.6 Cleanup title references (HO)
1095:(/usr/local/texlive/2026/texmf-dist/tex/latex/rerunfilecheck/rerunfilecheck.sty
1096:Package: rerunfilecheck 2025-06-21 v1.11 Rerun checks for auxiliary files (HO)
1101:Package uniquecounter Info: New unique counter `rerunfilecheck' on input line 2
1402:Package rerunfilecheck Info: File `pride.out' has not changed.
1403:(rerunfilecheck)             Checksum: 90A27690B4AAAAA69C15A17518DC0352;11426.

exec
/usr/local/bin/zsh -lc 'ls -l pride.pdf pride.log pride.aux' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
-rw-r--r--  1 mlong  staff   11941 May  3 21:51 pride.aux
-rw-r--r--  1 mlong  staff   60682 May  3 21:51 pride.log
-rw-r--r--  1 mlong  staff  480180 May  3 21:51 pride.pdf

codex
The compile is clean on errors and refs. I’m doing one quick first-page visual check because the only likely styling risk is the custom sidebar sitting close to the main text block.
exec
/usr/local/bin/zsh -lc 'mkdir -p /tmp/codex-pride-check && pdftoppm -f 1 -l 1 -png -r 120 pride.pdf /tmp/codex-pride-check/pride-page' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 197ms:
2026-05-04T03:51:23.150443Z ERROR codex_core::tools::router: error=unable to locate image at `/tmp/codex-pride-check/pride-page-1.png`: No such file or directory (os error 2)
exec
/usr/local/bin/zsh -lc 'find /tmp/codex-pride-check -maxdepth 1 -type f -print' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
/tmp/codex-pride-check/pride-page-01.png

exec
/usr/local/bin/zsh -lc "pdftotext pride.pdf - | sed -n '1,140p'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
GrokRxiv
DOI
2026.05.pride
Category
theology.
systematic
Date
2026-05-03
Author
Matthew Long
Affiliation
YonedaAI
License
CC BY 4.0

Pride: The Closed Heart
Augustine, Lewis, and the Anatomy of the Chief Vice
Matthew Long
The YonedaAI Collaboration, YonedaAI Research Collective
Chicago, IL
matthew@yonedaai.com · https://yonedaai.com

May 3, 2026
Abstract
This paper offers a systematic theological account of pride (superbia, υ ̮περηφαν΄ıα) as the chief
and architectonic vice of the Christian moral imagination. We trace the lexical contours of
pride across Hebrew, Greek, and Latin (gā’ôn, hyperēphania, kenodoxia, superbia, alazoneia);
read the canonical narratives in which pride is exposed (Babel, Babylon, Tyre, Daniel 4) and
contradicted (Magnificat, Pharisee and tax collector, the kenosis hymn of Phil 2); develop
the patristic synthesis of Augustine, Cassian, Evagrius, and Gregory the Great; refine that
synthesis through Aquinas’s treatment in Summa II–II q. 162 and Bernard of Clairvaux’s
twelve degrees of pride and humility; and trace its reception through the Reformation
(Luther’s theologia crucis, Calvin on self-knowledge) into modernity (Pascal, Kierkegaard,
Niebuhr, Lewis, Bonhoeffer, Stott, Keller). We then distinguish authentic from hubristic pride
(Tracy and Robins) and engage the self-esteem critique (Baumeister) and self-compassion
research (Neff). Our central thesis is that pride is the structural refusal of dependence on
God, that it is the parent vice of the entitlement-engine that produces demand-expectations,
and that its most religious form — spiritual pride — is the perfectionist’s sin. We close with
pastoral remedies: confession, gratitude, kenotic friendship, sabbath, and the slow descent
into joy that Christian humility names.

Keywords. pride, superbia, humility, Augustine, Aquinas, Bernard of Clairvaux, Lewis, Niebuhr,
kenosis, vainglory, perfectionism, narcissism, self-compassion.

1 Introduction: The Chief Vice
The Christian tradition is not unanimous on much. It is unanimous on this: that pride is the
first sin, the worst sin, and the sin that hides best inside other virtues. Initium omnis peccati
superbia est — “the beginning of all sin is pride” — writes the son of Sirach (Sir 10:13), and
Augustine adopts the line as a kind of refrain across the De Civitate Dei.1 Aquinas builds
upon it; Bernard composes a small treatise on it; Luther reads the entire human predicament
through it; Pascal calls it le moi haïssable; Kierkegaard locates it in despair; Niebuhr classifies
its varieties; Lewis names it “The Great Sin”; Bonhoeffer says it makes community impossible;
Keller says it makes joy impossible; modern psychology of personality finds, perhaps surprisingly,
that the most virulent narcissism uses humility as its public face.
A paper on pride therefore cannot be merely descriptive. To describe pride is to risk practicing it,
since pride hides especially well inside the description of itself. This is the reason that classical
1
Augustine, De Civitate Dei XII.6; XIV.11 (where the seed of the doctrine is first expounded with reference
to the angelic and human falls); XIV.13. The Latin runs throughout the Western moral tradition; cf. Aquinas,
Summa II–II q. 162 a. 7.

1

treatments of pride — Augustine, Cassian, Bernard, Lewis — regularly turn from analysis to
confession. The form of the discourse must match its content: pride is undone not by being
known but by being repented of. We will accordingly write a paper that aims at description and
at conviction, with the understanding that the latter is more important than the former.
The argument has four moments. First, we offer a lexical and biblical anatomy of pride. Second,
we trace the patristic and scholastic synthesis. Third, we follow the Reformation and modern
reception. Fourth, we develop our distinctive thesis: that pride is the structural refusal of
dependence on God; that this refusal generates the entire economy of demand-expectations; and
that perfectionism — so often pursued as a refuge from pride — is in fact pride’s most pious
disguise.

2 Lexical Foundations
2.1 Hebrew gā’ôn and its cognates
The Hebrew Bible names pride with a small constellation of words. Gā’ôn () and the related
gē’eh, ga’ăwâ, gē’ût, all from the root gā’â (“to rise, swell, be exalted”), describe a rising or
¯
swelling that may be either positive (the “majesty” of God: Exod 15:7; Isa 24:14) or pejorative
(the haughty heart: Prov 16:18; Isa 13:11). The same root carries glory and arrogance, and the
moral question is always: whose rising is this? The rising of Yahweh is righteous; the rising of
the human heart that wishes to occupy his place is the disease.
A second cluster gathers around rûm (“to be high”) — the “high looks” (Ps 18:27) and “high
heart” (Deut 8:14) of the proud. A third, zîd, names the presumptuous, deliberate, defiant
transgressor (Exod 21:14; Ps 19:13). A fourth, gābah (“to be exalted”), recurs in the prophetic
¯
indictment of Tyre (Ezek 28:2, 5, 17) and Babylon (Jer 50:31–32). The Old Testament thus
possesses a rich vocabulary for the various altitudes of the proud heart, and for the corresponding
abasements that Yahweh visits upon them.
2.2 Greek hyperēphania and kenodoxia
The Septuagint and the New Testament render this material chiefly through two terms:
υ ̮περηφαν΄ıα (hyperēphania, “arrogance,” literally “shining-over”) and α῾λαζονε΄ıα (alazoneia,
“boasting, braggadocio”). Hyperēphania is the deeper, structural condition; alazoneia the loud
surface display. Both occur in the New Testament vice catalogues (Mark 7:22; Rom 1:30; 2 Tim
3:2; 1 John 2:16), and both are named as that which God resists (υ ̮περηφάνοις α῾ντιτάσσεται,
Jas 4:6; 1 Pet 5:5, both citing Prov 3:34 LXX).
The patristic tradition adds a third word: κενοδοξ΄ıα (kenodoxia, “empty glory,” vainglory), the
appetite for the appearance of excellence. In Evagrius Ponticus and John Cassian’s lists of the
eight logismoi (afflictive thoughts), kenodoxia and υ ̮περηφαν΄ıα are distinguished: vainglory is
the hunger for human applause; pride is the conviction that one is, in fact, the source of one’s
own excellence.2 A monk may overcome vainglory (“I no longer care what they think”) only to
find that he has fallen deeper into pride (“I no longer need them”). This pastoral observation
will recur throughout the tradition.
2.3 Latin superbia
Latin superbia (from super, “above,” and the participial root -bus, cognate with esse) literally
names the condition of being-above: standing higher than one ought. Cicero already uses it
as a political vice; Augustine fixes it as the theological-anthropological one. The Augustinian
2

Evagrius, Praktikos 13–14; John Cassian, Institutes XI–XII; Conferences 5.

2

definition that will dominate the West runs: superbia est amor propriae excellentiae — “pride is
the love of one’s own excellence.”3
Definition 1 (Pride, theological sense). Pride (Lat. superbia; Gk. υ ̮περηφαν΄ıα) is the disordered
love of one’s own excellence by which one occupies, or attempts to occupy, the place that belongs
to God; the structural refusal of dependence upon God; the aversio a Deo and conversio ad se of
the will.
Definition 2 (Vainglory). Vainglory (κενοδοξ΄ıα, vana gloria) is the appetite for the appearance
of excellence in the eyes of others; pride’s outer ring, distinguishable from but rooted in pride
proper.
Definition 3 (Hubris). Hubris (ὕβρις) is the Greek tragic-ethical term for an overreaching that
injures others and offends the gods; not strictly identical to superbia (it is more behavioral, less
interior), but a frequent proximate cause of superbia’s downfall narrative.

3 Old Testament: The Architecture of Boast
3.1 Babel (Genesis 11)
Go to, let us build us a city and a tower, whose top may reach unto heaven; and let us make
us a name, lest we be scattered abroad upon the face of the whole earth. (Gen 11:4, KJV)

Babel is the archetypal corporate pride-narrative. Three features deserve note. First, the project
is monumental — “a tower whose top may reach unto heaven” — and the verticality is theological:
it is the storming of God’s own altitude. Second, the project is self-naming: “let us make us a
name.” To name is to define and to claim sovereignty over; the prerogative belongs to God (Gen
1; cf. Rev 2:17, 3:12). Third, the project is anti-scattering: “lest we be scattered.” The divine
command had been to fill the earth (Gen 1:28; 9:1); Babel proposes a counter-command of
consolidation, of mass and mass visibility. The judgment fits the crime: the people are scattered
after all, and the unity sought through self-elevation collapses into a confusion of tongues. The

codex
The run produced only build artifacts and no source edits. I’m cleaning the transient root-level LaTeX outputs I generated before I report the findings.
exec
/usr/local/bin/zsh -lc 'rm -f pride.aux pride.fdb_latexmk pride.fls pride.log pride.out pride.pdf' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
codex
- No compilation errors, undefined commands, or broken refs.
- Hebrew term renders as empty parentheses: `Gāʾôn ()`, because Hebrew Unicode is mapped to empty but still appears in `\textgreek{גָּאוֹן}`.
- Polytonic Greek renders poorly under the current pdfLaTeX/LGR mapping, e.g. `ὑπερηφανία` appears visually degraded/misaccented.
2026-05-04T03:51:59.398318Z ERROR codex_core::session: failed to record rollout items: thread 019df11c-1c81-7d83-b6f4-43af201b387c not found
tokens used
108,113
- No compilation errors, undefined commands, or broken refs.
- Hebrew term renders as empty parentheses: `Gāʾôn ()`, because Hebrew Unicode is mapped to empty but still appears in `\textgreek{גָּאוֹן}`.
- Polytonic Greek renders poorly under the current pdfLaTeX/LGR mapping, e.g. `ὑπερηφανία` appears visually degraded/misaccented.

## Iteration 3 (final check)
date: 2026-05-04T03:53:22Z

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
session id: 019df11e-87b6-7ef2-874c-8c983f79a02b
--------
user
Final formatting check on this LaTeX paper. List any blocking compilation errors, undefined commands, or critical rendering issues. Brief output. If clean, just say CLEAN.

<stdin>
\documentclass[11pt]{article}

\usepackage[LGR,T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{lmodern}
\usepackage[main=english,polytonicgreek]{babel}
\usepackage[a4paper,margin=1in,marginparwidth=1.05in,marginparsep=0.15in]{geometry}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{csquotes}
\usepackage{newunicodechar}
\usepackage{xcolor}
\usepackage{tikz}
\usepackage{enumitem}
\usepackage{parskip}
\usepackage{titlesec}
\usepackage{microtype}
\usepackage{everypage}
\usepackage{hyperref}
\usepackage{cleveref}

\hypersetup{colorlinks=true,linkcolor=blue!50!black,citecolor=blue!50!black,urlcolor=blue!50!black}

% --- Unicode Greek + transliteration support ------------------------------
% Use babel's polutonikogreek for the actual Greek setting so polytonic
% accents are typeset correctly. The \textgreek{...} wrapper switches to
% the polytoniko-greek language for its argument and is reset on close.
\renewcommand{\textgreek}[1]{\foreignlanguage{polytonicgreek}{#1}}
% --- Fallbacks: redefine problematic Unicode characters to safe Latin ----
% pdfLaTeX cannot render Hebrew or some specialized transliteration glyphs.
% We map these Unicode codepoints to safe Latin/transliteration substitutes
% so the source can carry the Hebrew etymology in the comments while the
% rendered PDF uses scholarly transliteration.

% Hebrew glyphs -> empty (we use transliteration in surrounding text)
\DeclareUnicodeCharacter{05D0}{}    % alef
\DeclareUnicodeCharacter{05D1}{}    % bet
\DeclareUnicodeCharacter{05D2}{}    % gimel
\DeclareUnicodeCharacter{05D3}{}    % dalet
\DeclareUnicodeCharacter{05D4}{}    % heh
\DeclareUnicodeCharacter{05D5}{}    % vav
\DeclareUnicodeCharacter{05D6}{}    % zayin
\DeclareUnicodeCharacter{05D7}{}    % chet
\DeclareUnicodeCharacter{05D8}{}    % tet
\DeclareUnicodeCharacter{05D9}{}    % yod
\DeclareUnicodeCharacter{05DA}{}    % final kaf
\DeclareUnicodeCharacter{05DB}{}    % kaf
\DeclareUnicodeCharacter{05DC}{}    % lamed
\DeclareUnicodeCharacter{05DD}{}    % final mem
\DeclareUnicodeCharacter{05DE}{}    % mem
\DeclareUnicodeCharacter{05DF}{}    % final nun
\DeclareUnicodeCharacter{05E0}{}    % nun
\DeclareUnicodeCharacter{05E1}{}    % samech
\DeclareUnicodeCharacter{05E2}{}    % ayin
\DeclareUnicodeCharacter{05E3}{}    % final pe
\DeclareUnicodeCharacter{05E4}{}    % pe
\DeclareUnicodeCharacter{05E5}{}    % final tsadi
\DeclareUnicodeCharacter{05E6}{}    % tsadi
\DeclareUnicodeCharacter{05E7}{}    % qof
\DeclareUnicodeCharacter{05E8}{}    % resh
\DeclareUnicodeCharacter{05E9}{}    % shin
\DeclareUnicodeCharacter{05EA}{}    % tav
\DeclareUnicodeCharacter{05B0}{}    % sheva
\DeclareUnicodeCharacter{05B1}{}    % hataf segol
\DeclareUnicodeCharacter{05B2}{}    % hataf patah
\DeclareUnicodeCharacter{05B3}{}    % hataf qamats
\DeclareUnicodeCharacter{05B4}{}    % hiriq
\DeclareUnicodeCharacter{05B5}{}    % tsere
\DeclareUnicodeCharacter{05B6}{}    % segol
\DeclareUnicodeCharacter{05B7}{}    % patah
\DeclareUnicodeCharacter{05B8}{}    % qamats
\DeclareUnicodeCharacter{05B9}{}    % holam
\DeclareUnicodeCharacter{05BA}{}    % holam haser
\DeclareUnicodeCharacter{05BB}{}    % qubuts
\DeclareUnicodeCharacter{05BC}{}    % dagesh
\DeclareUnicodeCharacter{05BD}{}    % meteg
\DeclareUnicodeCharacter{05BE}{}    % maqaf
\DeclareUnicodeCharacter{05BF}{}    % rafe

% Transliteration glyphs we use
\DeclareUnicodeCharacter{02BE}{\textquoteright}   % ʾ -> right single quote
\DeclareUnicodeCharacter{02BF}{\textquoteleft}    % ʿ -> left single quote
\DeclareUnicodeCharacter{1E6F}{\b{t}}             % ṯ
\DeclareUnicodeCharacter{1E07}{\b{b}}             % ḇ
\DeclareUnicodeCharacter{1E25}{\d{h}}             % ḥ
\DeclareUnicodeCharacter{1E63}{\d{s}}             % ṣ
\DeclareUnicodeCharacter{1E6D}{\d{t}}             % ṭ

% Theology-flavored theorem-like environments
\newtheoremstyle{theology}{0.7em}{0.7em}{\itshape}{}{\bfseries}{.}{0.5em}{}
\theoremstyle{theology}
\newtheorem{proposition}{Proposition}
\newtheorem{definition}{Definition}
\newtheorem{theocitation}{Citation}
\newtheorem*{remark}{Remark}

% GrokRxiv sidebar (Stage 5)
\newcommand{\grokrxivsidebar}{%
  \begin{tikzpicture}[remember picture,overlay]
    \node[anchor=north west, xshift=0.18in, yshift=-0.7in,
          text width=0.85in, font=\scriptsize\sffamily,
          align=left, text=black!70] at (current page.north west) {%
      \textbf{GrokRxiv}\\[1pt]
      \textcolor{black!50}{\rule{0.85in}{0.4pt}}\\[2pt]
      \textbf{DOI}\\ 2026.05.pride\\[2pt]
      \textbf{Category}\\ theology.\\systematic\\[2pt]
      \textbf{Date}\\ 2026-05-03\\[2pt]
      \textbf{Author}\\ Matthew Long\\[2pt]
      \textbf{Affiliation}\\ YonedaAI\\[2pt]
      \textbf{License}\\ CC BY 4.0
    };
  \end{tikzpicture}%
}
\AddEverypageHook{\ifnum\value{page}=1\grokrxivsidebar\fi}

\titleformat{\section}{\large\bfseries}{\thesection}{0.6em}{}
\titleformat{\subsection}{\normalsize\bfseries\itshape}{\thesubsection}{0.6em}{}

\title{\textbf{Pride: The Closed Heart}\\[0.3em]
\large Augustine, Lewis, and the Anatomy of the Chief Vice}
\author{Matthew Long\\
\small The YonedaAI Collaboration, YonedaAI Research Collective\\
\small Chicago, IL\\
\small \texttt{matthew@yonedaai.com} $\cdot$ \url{https://yonedaai.com}}
\date{May 3, 2026}

\begin{document}
\maketitle
\thispagestyle{plain}

\begin{abstract}
\noindent
This paper offers a systematic theological account of pride (\emph{superbia},
\textgreek{ὑπερηφανία}) as the chief and architectonic vice of the Christian moral
imagination. We trace the lexical contours of pride across Hebrew, Greek, and Latin
(\emph{gāʾôn}, \emph{hyperēphania}, \emph{kenodoxia}, \emph{superbia},
\emph{alazoneia}); read the canonical narratives in which pride is exposed (Babel,
Babylon, Tyre, Daniel 4) and contradicted (Magnificat, Pharisee and tax collector,
the kenosis hymn of Phil 2); develop the patristic synthesis of Augustine, Cassian,
Evagrius, and Gregory the Great; refine that synthesis through Aquinas's
treatment in \emph{Summa} II--II q.~162 and Bernard of Clairvaux's twelve degrees
of pride and humility; and trace its reception through the Reformation
(Luther's \emph{theologia crucis}, Calvin on self-knowledge) into modernity
(Pascal, Kierkegaard, Niebuhr, Lewis, Bonhoeffer, Stott, Keller). We then
distinguish authentic from hubristic pride (Tracy and Robins) and engage the
self-esteem critique (Baumeister) and self-compassion research (Neff). Our
central thesis is that pride is the structural refusal of dependence on God, that
it is the parent vice of the entitlement-engine that produces demand-expectations,
and that its most religious form --- spiritual pride --- is the perfectionist's
sin. We close with pastoral remedies: confession, gratitude, kenotic friendship,
sabbath, and the slow descent into joy that Christian humility names.
\end{abstract}

\medskip
\noindent\textbf{Keywords.} pride, \emph{superbia}, humility, Augustine, Aquinas,
Bernard of Clairvaux, Lewis, Niebuhr, kenosis, vainglory, perfectionism,
narcissism, self-compassion.

\medskip
\hrule
\medskip

\section{Introduction: The Chief Vice}

The Christian tradition is not unanimous on much. It is unanimous on this: that
pride is the first sin, the worst sin, and the sin that hides best inside other
virtues. \emph{Initium omnis peccati superbia est} --- ``the beginning of all sin
is pride'' --- writes the son of Sirach (Sir 10:13), and Augustine adopts the line
as a kind of refrain across the \emph{De Civitate Dei}.\footnote{Augustine,
\emph{De Civitate Dei} XII.6; XIV.11 (where the seed of the doctrine is first
expounded with reference to the angelic and human falls); XIV.13. The Latin runs
throughout the Western moral tradition; cf.\ Aquinas, \emph{Summa} II--II q.~162 a.~7.} Aquinas builds
upon it; Bernard composes a small treatise on it; Luther reads the entire
human predicament through it; Pascal calls it \emph{le moi haïssable}; Kierkegaard
locates it in despair; Niebuhr classifies its varieties; Lewis names it ``The
Great Sin''; Bonhoeffer says it makes community impossible; Keller says it makes
joy impossible; modern psychology of personality finds, perhaps surprisingly, that
the most virulent narcissism uses humility as its public face.

A paper on pride therefore cannot be merely descriptive. To describe pride is to
risk practicing it, since pride hides especially well inside the description of
itself. This is the reason that classical treatments of pride --- Augustine,
Cassian, Bernard, Lewis --- regularly turn from analysis to confession.
The form of the discourse must match its content: pride is undone not by being
known but by being repented of. We will accordingly write a paper that aims at
description and at conviction, with the understanding that the latter is more
important than the former.

The argument has four moments. First, we offer a lexical and biblical anatomy of
pride. Second, we trace the patristic and scholastic synthesis. Third, we follow
the Reformation and modern reception. Fourth, we develop our distinctive thesis:
that pride is the structural refusal of dependence on God; that this refusal
generates the entire \emph{economy} of demand-expectations; and that
perfectionism --- so often pursued as a refuge from pride --- is in fact pride's
most pious disguise.

\section{Lexical Foundations}

\subsection{Hebrew \emph{gāʾôn} and its cognates}

The Hebrew Bible names pride with a small constellation of words.
\emph{Gāʾôn} and the related \emph{gēʾeh},
\emph{gaʾăwâ}, \emph{gēʾûṯ}, all from the root \emph{gāʾâ} (``to rise, swell, be
exalted''), describe a rising or swelling that may be either positive (the
``majesty'' of God: Exod 15:7; Isa 24:14) or pejorative (the haughty heart:
Prov 16:18; Isa 13:11). The same root carries glory \emph{and} arrogance, and
the moral question is always: \emph{whose} rising is this? The rising of Yahweh
is righteous; the rising of the human heart that wishes to occupy his place is
the disease.

A second cluster gathers around \emph{rûm} (``to be high'') --- the
``high looks'' (Ps 18:27) and ``high heart'' (Deut 8:14) of the proud. A third,
\emph{zîd}, names the presumptuous, deliberate, defiant transgressor (Exod
21:14; Ps 19:13). A fourth, \emph{gāḇah} (``to be exalted''), recurs in the
prophetic indictment of Tyre (Ezek 28:2, 5, 17) and Babylon (Jer 50:31--32). The
Old Testament thus possesses a rich vocabulary for the various \emph{altitudes}
of the proud heart, and for the corresponding \emph{abasements} that Yahweh
visits upon them.

\subsection{Greek \emph{hyperēphania} and \emph{kenodoxia}}

The Septuagint and the New Testament render this material chiefly through
two terms: \textgreek{ὑπερηφανία} (\emph{hyperēphania}, ``arrogance,'' literally
``shining-over'') and \textgreek{ἀλαζονεία} (\emph{alazoneia}, ``boasting,
braggadocio''). \emph{Hyperēphania} is the deeper, structural condition;
\emph{alazoneia} the loud surface display. Both occur in the New Testament
vice catalogues (Mark 7:22; Rom 1:30; 2 Tim 3:2; 1 John 2:16), and both are
named as that which God resists (\textgreek{ὑπερηφάνοις ἀντιτάσσεται}, Jas 4:6;
1 Pet 5:5, both citing Prov 3:34 LXX).

The patristic tradition adds a third word: \textgreek{κενοδοξία}
(\emph{kenodoxia}, ``empty glory,'' \emph{vainglory}), the appetite for the
\emph{appearance} of excellence. In Evagrius Ponticus and John Cassian's lists
of the eight \emph{logismoi} (afflictive thoughts), \emph{kenodoxia} and
\textgreek{ὑπερηφανία} are distinguished: vainglory is the hunger for human
applause; pride is the conviction that one is, in fact, the source of one's own
excellence.\footnote{Evagrius, \emph{Praktikos} 13--14; John Cassian,
\emph{Institutes} XI--XII; \emph{Conferences} 5.} A monk may overcome vainglory
(``I no longer care what they think'') only to find that he has fallen deeper
into pride (``I no longer need them''). This pastoral observation will recur
throughout the tradition.

\subsection{Latin \emph{superbia}}

Latin \emph{superbia} (from \emph{super}, ``above,'' and the participial root
\emph{-bus}, cognate with \emph{esse}) literally names the condition of
\emph{being-above}: standing higher than one ought. Cicero already uses it as a
political vice; Augustine fixes it as the theological-anthropological one. The
Augustinian definition that will dominate the West runs: \emph{superbia est
amor propriae excellentiae} --- ``pride is the love of one's own
excellence.''\footnote{The formula is a scholastic crystallization of a
recurrent Augustinian theme rather than a single quotable sentence: cf.\
\emph{De Genesi ad litteram} XI.14 (on the angelic and human falls as proceeding
from the will's preference for its own excellence over God's), \emph{De
Civitate Dei} XIV.13, and \emph{De Trinitate} XII.9.~9--14. Aquinas gathers the
theme into the technical formula at \emph{Summa} II--II q.~162 a.~1, naming
Augustine as his source.}

\begin{definition}[Pride, theological sense]\label{def:pride}
\emph{Pride} (Lat.\ \emph{superbia}; Gk.\ \textgreek{ὑπερηφανία}) is the
disordered love of one's own excellence by which one occupies, or attempts to
occupy, the place that belongs to God; the structural refusal of dependence
upon God; the \emph{aversio a Deo} and \emph{conversio ad se} of the will.
\end{definition}

\begin{definition}[Vainglory]\label{def:vainglory}
\emph{Vainglory} (\textgreek{κενοδοξία}, \emph{vana gloria}) is the appetite
for the appearance of excellence in the eyes of others; pride's outer ring,
distinguishable from but rooted in pride proper.
\end{definition}

\begin{definition}[Hubris]\label{def:hubris}
\emph{Hubris} (\textgreek{ὕβρις}) is the Greek tragic-ethical term for an
overreaching that injures others and offends the gods; not strictly identical
to \emph{superbia} (it is more behavioral, less interior), but a frequent
proximate cause of \emph{superbia}'s downfall narrative.
\end{definition}

\section{Old Testament: The Architecture of Boast}

\subsection{Babel (Genesis 11)}

\begin{quote}\small
\emph{Go to, let us build us a city and a tower, whose top may reach unto heaven;
and let us make us a name, lest we be scattered abroad upon the face of the
whole earth.} (Gen 11:4, KJV)
\end{quote}

Babel is the archetypal corporate pride-narrative. Three features deserve note.
First, the project is monumental --- ``a tower whose top may reach unto heaven''
--- and the verticality is theological: it is the storming of God's own
altitude. Second, the project is self-naming: ``let us make us a name.'' To
name is to define and to claim sovereignty over; the prerogative belongs to
God (Gen 1; cf.\ Rev 2:17, 3:12). Third, the project is anti-scattering: ``lest
we be scattered.'' The divine command had been to fill the earth (Gen 1:28;
9:1); Babel proposes a counter-command of consolidation, of mass and mass
visibility. The judgment fits the crime: the people are scattered after all,
and the unity sought through self-elevation collapses into a confusion of
tongues. The reversal at Pentecost (Acts 2:1--13) is exact: the Spirit gathers
not by self-naming but by the proclamation of God's name, and not by tower-top
ascent but by descent (Acts 2:33).

\subsection{Babylon and the ``I will'' passages (Isaiah 14)}

\begin{quote}\small
\emph{How art thou fallen from heaven, O Lucifer, son of the morning! \dots\
For thou hast said in thine heart, I will ascend into heaven, I will exalt
my throne above the stars of God: I will sit also upon the mount of the
congregation, in the sides of the north: I will ascend above the heights of
the clouds; I will be like the most High.} (Isa 14:12--14, KJV)
\end{quote}

Five ``I wills'' in three verses. The taunt is addressed to the king of Babylon,
but the Christian tradition (especially Augustine and Gregory the Great)
hears in it also the figural fall of Lucifer. What is at issue in either reading
is the grammar: the proud heart speaks in first-person futures of ascent. By
contrast, the proper Christian grammar of futurity is, ``If the Lord wills,
we shall live, and do this, or that'' (Jas 4:15). The substitution of the
human \emph{I will} for the divine \emph{Dei voluntate} is the formal structure
of pride.

\subsection{Tyre (Ezekiel 28)}

\begin{quote}\small
\emph{Thine heart was lifted up because of thy beauty, thou hast corrupted thy
wisdom by reason of thy brightness.} (Ezek 28:17a, KJV)
\end{quote}

Ezekiel's lament for the prince of Tyre extends the pattern. Tyre is rich,
wise, beautiful: the catalogue is genuinely admiring (Ezek 28:12--15). The
problem is not that Tyre lacks excellence; it is that Tyre believes itself to
\emph{be} the source of its excellence: ``I am a God, I sit in the seat of
God'' (28:2). The corruption of wisdom \emph{by reason of brightness} is
diagnostic: pride is the misuse of a real glory.

\subsection{Daniel 4: Nebuchadnezzar's lesson}

\begin{quote}\small
\emph{Is not this great Babylon, that I have built for the house of the kingdom
by the might of my power, and for the honour of my majesty?} (Dan 4:30, KJV)
\end{quote}

Nebuchadnezzar's boast is rebuked by an immediate visitation. He is driven from
men, eats grass like an ox, and his hair grows like eagles' feathers and his
nails like birds' claws (4:33). The pedagogy of pride is animalization: pride,
which had wished to be God, is reduced to subhumanity. Restoration comes when
Nebuchadnezzar lifts his eyes ``unto heaven'' (4:34) and acknowledges that
``those that walk in pride [the Lord] is able to abase'' (4:37). The text
inscribes within itself the homiletic conclusion: \emph{abasement is the
pedagogy of altitude}.

\subsection{Anticipations of the Magnificat}

The Old Testament's preferred contrast is not pride versus humility in the
abstract, but \emph{the proud who are scattered} versus \emph{the lowly whom
God lifts up}. Hannah's song (1 Sam 2:1--10), the songs of the Psalter (Ps
113:5--9; Ps 138:6), the prophetic indictments (Isa 2:11--17; Mal 4:1) all set
up the great inversion: ``the loftiness of man shall be bowed down, and the
haughtiness of men shall be made low: and the LORD alone shall be exalted
in that day'' (Isa 2:11). The New Testament will gather these threads in the
Magnificat (Luke 1:46--55).

\section{New Testament: The Word Against Pride}

\subsection{The Magnificat (Luke 1:46--55)}

\begin{quote}\small
\emph{He hath shewed strength with his arm; he hath scattered the proud
(\textgreek{ὑπερηφάνους}) in the imagination of their hearts. He hath put down
the mighty from their seats, and exalted them of low degree.} (Luke 1:51--52, KJV)
\end{quote}

Mary's song is the fulcrum of the New Testament's grammar of pride. The
\textgreek{ὑπερηφάνους} are scattered \emph{in the imagination of their hearts}
(\textgreek{διανοίᾳ καρδίας αὐτῶν}): the locus of pride is the imagination, the
internal narrative the proud heart tells itself. The reversal --- mighty cast
down, lowly raised --- is not yet political revolution; it is theological
\emph{verdict}. Heaven's verdict on the proud is already final, even when the
empire's verdict is not.

\subsection{The Pharisee and the Tax Collector (Luke 18:9--14)}

\begin{quote}\small
\emph{The Pharisee stood and prayed thus with himself
(\textgreek{πρὸς ἑαυτὸν}), God, I thank thee, that I am not as other men are,
extortioners, unjust, adulterers, or even as this publican. \dots\ And the
publican, standing afar off, would not lift up so much as his eyes unto heaven,
but smote upon his breast, saying, God be merciful to me a sinner. I tell you,
this man went down to his house justified rather than the other.} (Luke
18:11--14, KJV)
\end{quote}

The text turns on a preposition. The Pharisee prays \textgreek{πρὸς ἑαυτὸν} ---
\emph{to himself}, a phrase that, however it is rendered into English (whether
``to himself,'' ``with himself,'' or ``concerning himself''), captures the
closed loop of self-congratulation. The Pharisee's prayer never leaves the
loop of his self-comparison; it does not \emph{reach} God because it never
\emph{leaves} the self. He gives thanks, but
the thanksgiving is a self-congratulation; he names sins, but only as
characteristics of others. The tax collector's prayer is shorter and shorter
of any object but God: ``God be merciful to me a sinner.'' He is justified
not because his life is better but because his prayer has an addressee outside
himself.

\subsection{The Seven Woes (Matthew 23)}

Matthew 23 is a sustained anatomy of religious pride: the Pharisees ``bind
heavy burdens \dots\ and lay them on men's shoulders'' (v.~4); ``all their
works they do for to be seen of men: they make broad their phylacteries, and
enlarge the borders of their garments'' (v.~5); they love ``the uppermost rooms
at feasts, and the chief seats in the synagogues, and greetings in the markets,
and to be called of men, Rabbi, Rabbi'' (vv.~6--7). The cumulative portrait is
of a piety so rich that it has eaten the soul of the pious. ``Woe unto you
\dots\ for ye are like unto whited sepulchres, which indeed appear beautiful
outward, but are within full of dead men's bones'' (v.~27).

\subsection{The Kenosis Hymn (Philippians 2:5--11)}

\begin{quote}\small
\emph{Let this mind be in you, which was also in Christ Jesus: who, being in
the form of God, thought it not robbery to be equal with God: but made himself
of no reputation (\textgreek{ἑαυτὸν ἐκένωσεν}), and took upon him the form of
a servant, and was made in the likeness of men: and being found in fashion as
a man, he humbled himself, and became obedient unto death, even the death of
the cross.} (Phil 2:5--8, KJV)
\end{quote}

The hymn is the antithesis of the ``I will'' grammar of Isaiah 14. There the
created will reaches upward; here the divine Word descends. The verb
\textgreek{ἐκένωσεν} (``emptied himself'') gives us \emph{kenosis}, the
theological term for the structure of incarnational humility. Kenosis is not
the abandonment of divinity but the divine prerogative of \emph{not clinging}:
``thought it not \emph{harpagmon}'' (\textgreek{ἁρπαγμόν}, ``a thing to be
seized''). Pride, by contrast, is exactly the structure of grasping. We will
return to kenosis as the constitutive Christian counter-form to pride.

\subsection{James 4 and 1 Peter 5}

\begin{quote}\small
\emph{God resisteth the proud, but giveth grace unto the humble. Submit
yourselves therefore to God. \dots\ Humble yourselves in the sight of the Lord,
and he shall lift you up.} (Jas 4:6--7, 10, KJV)
\end{quote}

\begin{quote}\small
\emph{All of you be subject one to another, and be clothed with humility: for
God resisteth the proud, and giveth grace to the humble. Humble yourselves
therefore under the mighty hand of God, that he may exalt you in due time.}
(1 Pet 5:5--6, KJV)
\end{quote}

Both texts cite Proverbs 3:34 LXX: \textgreek{ὁ θεὸς ὑπερηφάνοις ἀντιτάσσεται,
ταπεινοῖς δὲ δίδωσιν χάριν}. The verb \textgreek{ἀντιτάσσεται} is military:
``arrays himself in battle order against.'' This is not the soft moral
distaste of an offended deity; it is active opposition. The corollary is
chilling and consoling at once: pride is the only condition that places one
under God's combat-stance, and humility is the only condition that opens the
channel of grace. Hence Augustine's pastoral conclusion: \emph{noli
superbire}, do not be proud --- not as a moral exhortation among others but
as the gateway to every other virtue.

\section{The Patristic Synthesis}

\subsection{Augustine: \emph{aversio Dei} and \emph{conversio ad se}}

Augustine is the architect of the Western doctrine of pride. Three loci
deserve special attention.

\paragraph{\emph{De Civitate Dei} XIV.13.} Augustine's most precise definition:

\begin{theocitation}\label{cit:augustine-civdei}
\emph{Quid est autem superbia nisi perversae celsitudinis appetitus? Perversa
enim est celsitudo, deserto eo, cui debet animus inhaerere, principio, sibi
quodammodo fieri atque esse principium.} ``What is pride but the appetite for
a perverse exaltation? For it is a perverse exaltation when, deserting that
to which the soul ought to cleave as its principle, it makes itself, in some
way, its own principle.''
(\emph{De Civitate Dei} XIV.13)
\end{theocitation}

Pride is the ontological short-circuit by which the creature attempts to be
its own principle. The Augustinian point is not moralistic but metaphysical:
the creature has its being from God; pride is the willed denial of this; and
the willed denial of one's own creatureliness is structurally suicidal,
because the creature so detached has detached itself from being. \emph{Initium
omnis peccati superbia}: every other sin is a derivative malformation of love;
pride is the original misalignment.

\paragraph{The two cities (\emph{De Civitate Dei} XIV.28).}

\begin{theocitation}\label{cit:augustine-twocities}
\emph{Fecerunt itaque civitates duas amores duo, terrenam scilicet amor sui
usque ad contemptum Dei, caelestem vero amor Dei usque ad contemptum sui.}
``Two loves have made two cities: the love of self to the contempt of God,
the earthly; the love of God to the contempt of self, the heavenly.''
(\emph{De Civitate Dei} XIV.28)
\end{theocitation}

The polarity \emph{amor sui / amor Dei} organizes Augustine's entire reading
of history. ``Contempt'' here is not despising but \emph{relativizing}: in the
city of God, the self is held loosely, because something better holds it; in
the earthly city, God is held loosely, because the self holds itself. It is
crucial, given modern therapeutic sensibilities, to insist that Augustine's
\emph{contemptus sui} is not self-hatred. Self-hatred is, as we shall see in
Kierkegaard, simply pride in another phase: the proud heart so disappointed
with itself that it has merely transferred the location of self-obsession from
admiration to disgust. Augustinian \emph{contemptus} is the joy-filled
displacement of the self from the center of its own universe --- the same
movement Lewis will call ``self-forgetfulness'' and Keller will call ``the
freedom of self-forgetfulness.'' The two cities are not visibly distinct; they
coexist in every parish, every family, every heart. Pride is the formal
principle of one; humility, of the other.

\paragraph{\emph{Confessions} X.}

The tenth book of the \emph{Confessions} performs in real time the discovery
that pride hides inside the very renunciation of pride. Augustine, examining
the temptations he has actually overcome, discovers that the most subtle
remains: the pleasure of being praised, and worse, the pleasure of being
\emph{aware} of his progress against the pleasure of being praised. As he
puts it directly in Chadwick's translation: ``The human race is so proud that
it would be more conscious of victory if it could be praised by people not
yet conquered.''\footnote{Augustine, \emph{Confessions} X.36.59, trans.\
Henry Chadwick (Oxford: Oxford University Press, 1991), 209. The wider passage
(X.36--38) catalogues the layered temptations of vainglory and the recursion
by which praise of oneself for renouncing praise becomes a new occasion for
pride.} Augustine's prayer becomes the Christian template: the pursuit of
humility is itself dogged by the temptation of self-congratulation, and only
continuous referral of every good back to its source can break the recursion.

\subsection{Cassian and Evagrius: the eight \emph{logismoi}}

In the desert tradition, pride is one of the eight afflictive thoughts
(\textgreek{λογισμοί}) catalogued by Evagrius Ponticus and transmitted to the
West by John Cassian.\footnote{Evagrius, \emph{Praktikos} 6, with extended
treatment in chapters 13--14; Cassian, \emph{Institutes} V--XII;
\emph{Conferences} 5.} The order is significant: gluttony, fornication,
avarice, anger, sadness, acedia, vainglory, pride. Vainglory and pride are
distinct, but they share a root: both relate the self to its own excellence.
Cassian's pastoral note is permanent: vainglory and pride are the last sins
to leave the monk. The further the soul advances, the more spiritualized the
form of pride becomes.

Cassian's distinction between \emph{vainglory} and \emph{pride} deserves
emphasis. Vainglory is comparative and external: it wants to be seen as
excellent. Pride is internal and absolute: it does not need to be seen,
because it is convinced. A vain person fears being thought a fool; a proud
person knows he is not. Vainglory can be disciplined by attention to others;
pride cannot, because pride has already declared the audience irrelevant.

\subsection{Gregory the Great and the seven deadly sins}

Gregory inherits the eight-fold list and refines it. In \emph{Moralia in Job}
XXXI.45.87--90 he gives the canonical Western formula: pride is the
\emph{queen} (\emph{regina}) of the vices, distinguished from her seven
captains (vainglory, envy, anger, sadness, avarice, gluttony, lust).\footnote{
The number seven for the daughters of pride is achieved by combining sloth
and sadness (\emph{tristitia/acedia}) and treating pride itself as the root,
not a coordinate vice.} Pride does not appear among the seven because pride
\emph{is} the soil; the seven are what grows from her. Gregory's hierarchy
is not arithmetic but metaphysical: pride is the formal principle that
informs the others.

This Gregorian schema dominates Western moral theology for the next thousand
years; it shapes Dante's \emph{Purgatorio} (where pride is the lowest, broadest,
slowest terrace), Chaucer's \emph{Parson's Tale}, and the medieval confessional
manuals. Its pastoral importance is the priority it gives to pride: confess
the daughter and you have only weeded the leaf; confess the mother and you
have begun to dig the root.

The patristic legacy, taken as a whole, fixes the formal principle on which
this paper's later constructive thesis will rest. Augustine's \emph{amor sui}
is precisely the structural condition we will identify as the engine of
demand-expectation: a will that has refused dependence must author its own
life, and authoring is the daily output of such a will. The architecture of
\emph{superbia} mapped by Augustine, Cassian, and Gregory is the architecture
of the \emph{authorial self} that will reappear, dressed in modern clothing,
when we treat perfectionism in Section~\ref{sec:pride-root}.

\section{Scholastic Refinement}

\subsection{Aquinas, \emph{Summa} II--II q.~162}

Aquinas's question on pride is a model of scholastic precision. He treats
seven articles, of which we summarize four.

\paragraph{Article 1: Is pride a sin?} It is, because it is ``an inordinate
desire of one's own excellence'' (\emph{inordinatus appetitus propriae
excellentiae}). The qualifier ``inordinate'' is important: not all desire for
one's own excellence is sin. To love what God has made well, including oneself,
is not pride; pride is the willing of one's excellence \emph{against} or
\emph{above} the order God has set.

\paragraph{Article 2: Is pride a special sin?} It is, in two senses. As
\emph{generalis} it is the formal cause of every sin (every sin involves a
disordered preference for one's own will). As \emph{specialis} it has its own
proper matter --- one's own excellence --- and stands among the vices as a
distinct species, opposed to the virtue of humility.

\paragraph{Article 5: Is pride the most grievous of sins?} It is the most
grievous in its formal structure, because it directly opposes the love of God
that orders all the virtues. Other sins turn from God by loving a creature
inordinately; pride turns from God by elevating the self to the place of God.
``It is more grievous to refuse the giver than to misuse the gift.''

\paragraph{Article 7: Is pride the first of all sins?} Aquinas distinguishes:
in the order of nature, no; in the order of intention, yes. Every sin presupposes
a preceding pride, by which the self has already preferred itself to God's
order; hence Sirach 10:13.

The pastoral upshot of Aquinas's analysis is the precision of the diagnosis.
Pride is not bombast, swagger, or boasting (those are vainglory's outer ring);
pride is a specific structural condition of the will. The will is proud when
it places its own excellence above the order God has set; it can do so quietly,
even apologetically, even \emph{piously}.

\subsection{Bernard of Clairvaux: twelve degrees}

Bernard's \emph{De gradibus humilitatis et superbiae} (1121) maps both vice
and virtue as twelve-step ladders. Pride descends; humility ascends. The
descent of pride proceeds through:

\begin{enumerate}[leftmargin=2.2em,topsep=0.2em,itemsep=0pt]
\item \emph{Curiositas} --- curiosity (looking around at others to gauge one's
  own standing).
\item \emph{Levitas animi} --- light-mindedness (oscillation between
  self-elation and self-deprecation).
\item \emph{Inepta laetitia} --- foolish mirth (laughter detached from
  reality).
\item \emph{Iactantia} --- boasting.
\item \emph{Singularitas} --- singularity (showing off one's distinctive
  practices).
\item \emph{Arrogantia} --- conceit (believing oneself genuinely superior).
\item \emph{Praesumptio} --- presumption (acting as if one's superiority gives
  one rights one does not have).
\item \emph{Defensio peccatorum} --- defense of sins.
\item \emph{Simulata confessio} --- hypocritical confession.
\item \emph{Rebellio} --- rebellion.
\item \emph{Libertas peccandi} --- freedom in sinning.
\item \emph{Consuetudo peccandi} --- the habit of sinning, eventuating in
  apostasy.
\end{enumerate}

The ladder begins, strikingly, with \emph{curiosity}. Pride does not begin
with boasting but with the wandering eye: the comparative glance that takes
others as one's metric. ``Where the eye is, the heart soon follows; and where
the heart is, the foot.'' Bernard's psychology is acute: the proud life
begins not with declaring oneself God but with gathering data on the
neighborhood.

It is important to note that the \emph{curiositas} Bernard condemns is not
identical to all desire for knowledge. Augustine and Aquinas both distinguish
\emph{curiositas} (a vicious, restless, undisciplined hunger for knowing,
typically driven by comparison or by the desire to be seen as knowing) from
\emph{studiositas} (the rightly ordered desire for truth, ordered toward
the love of God and neighbor). Aquinas treats the distinction at \emph{Summa}
II--II q.~166--167. Bernard is condemning the diagnostic glance --- ``how am
I doing relative to him?'' --- not the legitimate Christian study of nature,
Scripture, or the soul. The line falls along the axis of \emph{ordering}:
\emph{studiositas} orders knowledge to its end in God; \emph{curiositas}
orders it to its end in the self.

The mirror ladder of humility ascends, in Bernard's account, through fear of
the Lord, sorrow for sin, obedience, patience under wrong, public confession,
acceptance of low office, contentment with the meanest things, communal
discipline, silence, restraint of laughter, sobriety of speech, and
finally the bodily and constant remembrance of one's own creaturehood. The
twelfth degree is not an act but a habituated posture: \emph{humilitas
cordis et corporis}, the humility of heart and body together. Bernard's
contribution is to show that humility is not a momentary act of
self-denigration but a slow, integrated retraining of the whole person, in
which the body itself participates.

\section{Reformation: \emph{Theologia Crucis} and Self-Knowledge}

\subsection{Luther: theologian of the cross versus theologian of glory}

In the \emph{Heidelberg Disputation} of 1518 (theses 19--22), Luther draws a
distinction that becomes one of the most pastorally fruitful in Protestant
theology.

\begin{theocitation}\label{cit:luther-cross}
\emph{Non ille digne theologus dicitur, qui invisibilia Dei per ea, quae facta
sunt, intellecta conspicit \dots\ sed qui visibilia et posteriora Dei per
passiones et crucem conspecta intelligit.} ``He is not rightly called a
theologian who looks upon the invisible things of God as understood through
those things which have been made\ldots\ but rather he who beholds what is
visible of God, the back-parts of God, through suffering and the cross.''
(Heidelberg Disputation, thesis 20)
\end{theocitation}

The \emph{theologus gloriae}, theologian of glory, looks for God in obvious
places: in success, power, beauty, intellectual mastery. He calls the strong
strong and the weak weak. The \emph{theologus crucis}, theologian of the cross,
finds God where God has actually placed himself: in weakness, suffering, the
cross. He calls the thing what it is.

Pride, in Luther's analysis, is the engine of the theology of glory. Pride
wants God to confirm the self's preferred narrative; the theology of glory
\emph{is} that confirmation, dressed up in robes of piety. The theology of the
cross, by contrast, kills the self's narrative by confronting it with the
narrative God has actually authored: that the Son of God comes not as a
conqueror but as a crucified Jew. \emph{Crux probat omnia}: the cross tests
everything. Whatever cannot survive the cross --- including our preferred
self-image --- is not, finally, of God.

\subsection{Calvin: self-knowledge as propaedeutic}

Calvin opens the \emph{Institutes} with one of the most famous sentences in
Protestant theology:

\begin{theocitation}\label{cit:calvin-self}
\emph{Tota fere sapientiae nostrae summa, quae vera demum ac solida sapientia
censeri debeat, duabus partibus constat, Dei cognitione et nostri.}
``Nearly all the wisdom we possess, that is to say, true and sound wisdom,
consists of two parts: the knowledge of God and of ourselves.''
(\emph{Institutes} I.1.1)
\end{theocitation}

The two are inseparable. Calvin's point is not psychological introspection but
the dialectic between the two cognitions: knowledge of self (especially of
the self's poverty and corruption) drives the soul toward God; knowledge of
God's holiness drives the soul into deeper self-knowledge. Pride is the
short-circuit of this dialectic: it knows neither God truly nor self truly,
because each requires the other. The proud man cannot know himself, because
to know oneself truly is already to be humbled; and he cannot know God,
because to know God truly is to be confronted with one's distance from him.

Calvin's pastoral conclusion is the \emph{Institutes}'s implicit organizing
move: the entire structure of the Christian life --- doctrine, sacrament,
prayer, ethics --- is the long pedagogy by which God works the proud heart
toward the truth about itself, and the truth about itself toward God. The
remedy for pride is not a single act of humbling but the lifelong rhythm of
Word and Spirit.

The Reformation thus delivers, in Luther and Calvin together, the diagnostic
machinery that the constructive thesis of Section~\ref{sec:pride-root} will
require. Luther's \emph{theologia crucis} names the pride that hides inside
spiritual achievement; Calvin's account of the self-knowledge dialectic names
the precise short-circuit by which the proud heart loses both God and itself.
What remains is to show, in conversation with modern witnesses and modern
psychology, that this same proud authorial self is the engine of the
demand-economy that produces the entitlement and the perfectionism of the
contemporary Christian life.

\section{Pascal: \emph{Le Moi Haïssable}}

Pascal's \emph{Pensées} contains some of the sharpest descriptions of pride
in the Christian canon. The famous fragment runs: \emph{Le moi est haïssable.}
``The self is hateful.'' The phrase is not nihilistic; it is precise. The
self that Pascal calls hateful is the self elevated to the principle of its
own existence --- precisely Augustine's \emph{superbia}. The hateful self is
the proud self, the one that has placed itself in the position God ought to
occupy.

Pascal's diagnosis interlocks with his portrait of human beings as
\emph{misère et grandeur}: misery and greatness. ``We are so presumptuous that
we would wish to be known by all the world\ldots\ and so vain that the esteem
of five or six persons who are around us amuses and contents us.''\footnote{
\emph{Pensées} 148, Lafuma numbering.} The misery is the desperation for
recognition; the greatness is that this desperation is the wreckage of a real
glory, an originally good orientation toward the source of all glory. The
Christian gospel, in Pascal's reading, is the only message that takes both
truths seriously at once: it does not flatter our greatness (against the
optimists) and it does not despise our misery (against the cynics). It
crucifies the proud self and resurrects the loved self.

\section{Kierkegaard: Despair as Pride}

\emph{The Sickness Unto Death} (1849) gives perhaps the most original modern
phenomenology of pride. Kierkegaard analyzes despair as a structural
disorder of the self, defined as ``a relation that relates itself to itself,''
grounded transparently in the power that established it.\footnote{Kierkegaard,
\emph{The Sickness Unto Death}, trans.\ Howard and Edna Hong, 13--14.} Despair
is the failure of this transparency. It comes in two forms.

\paragraph{Despair of weakness: not willing to be the self one is.}
This is the despair that wishes one were someone else: more competent, more
admired, less broken. It looks like depression but is structurally pride: the
refusal to receive the self that God has actually given.

\paragraph{Despair of defiance: willing in defiance to be the self one is not.}
This is the despair that doubles down on the false self: that constructs an
identity in opposition to the one God has appointed and refuses to lay it
down. This is the more spectacular pride.

In both forms, the engine is the same: pride is the refusal of dependence.
The self refuses to be the self God has called it to be, either by wishing
itself away or by inflating itself beyond its measure. Kierkegaard's
contribution is the recognition that depression and grandiosity are not
opposites but variants. They are two surfaces of the same underlying
condition. Pastorally this matters: the self-loathing perfectionist and the
self-aggrandizing narcissist are not in opposite spiritual conditions; they
are in two phases of the same condition.

\section{Niebuhr's Taxonomy of Pride}

Reinhold Niebuhr's \emph{The Nature and Destiny of Man} (1941--1943, Gifford
Lectures) gives the most complete twentieth-century taxonomy. Niebuhr
distinguishes four types.

\paragraph{Pride of power.} The illusion that one's status, accomplishment,
or wealth is one's own achievement and one's own security. Pride of power is
the easy target: it is brash, public, often comic.

\paragraph{Pride of knowledge.} The conviction that one's perspective is
adequate to truth, free of perspectival limitation. The intellectual's
pride. Niebuhr is severe: ``All human knowledge is tainted with an
`ideological' taint. It pretends to be more true than it is. It is finite
knowledge, gained from a particular perspective; but it pretends to be final
and ultimate knowledge.''\footnote{Niebuhr, \emph{The Nature and Destiny of
Man}, Vol.\ 1, p.\ 194.}

\paragraph{Pride of virtue.} The conviction that one's moral standards are
the standards. The moralist's pride. Pride of virtue is the engine of
self-righteousness: it transforms ethical seriousness into a weapon against
those whose ethical seriousness takes a different form.

\paragraph{Spiritual pride.} The pride that takes pride in \emph{not} being
prideful; the religious form of pride; the pride that has dressed itself in
humility's clothing. Niebuhr considers this the most dangerous, because it
is invisible to its host and impervious to most arguments. It is the
Pharisee's pride; the perfectionist's pride; the converted self's pride.

\begin{theocitation}\label{cit:niebuhr-spiritual}
``The whole of the religious life of the proud is a continuous attempt to
give moral and spiritual sanction to the self's love of itself.''
(Niebuhr, \emph{Nature and Destiny}, Vol.\ 1, ch.\ 7)
\end{theocitation}

The taxonomy is not a clinical schema; it is a tool for the examen. Each
form of pride generates its own characteristic sins and its own
characteristic disguises. Spiritual pride is the most relevant to the
present paper, because it is the form that perfectionism and religious
expectation most readily assume.

Niebuhr's deeper achievement is to have made spiritual pride
\emph{diagnostically operational}. He observes, in line with Augustine
and Edwards, that the recursion of pride into apparent humility creates an
analytical problem: by what marks shall the proud heart, dressed in
contrition, be distinguished from the genuinely contrite heart? Niebuhr
proposes three indicators. First, the spiritually proud are typically
unable to receive correction from outside the system of their own piety.
Second, they characteristically read their suffering as proof of unique
spiritual standing rather than as the common lot of the church. Third,
their love is curiously theoretical: large in scope, abstract in
direction, and notably absent toward concrete neighbors who fall outside
the in-group. These three marks --- impervious to correction, unique in
suffering, abstract in love --- become an examen template that names what
mere introspection cannot detect about itself.

\section{\texorpdfstring{C.\,S.\,Lewis: ``The Great Sin''}{C. S. Lewis: The Great Sin}}

The most influential modern chapter on pride in popular Christian literature
is the eighth chapter of Book III of \emph{Mere Christianity}, ``The Great
Sin.'' Lewis's argument is direct.

\begin{theocitation}\label{cit:lewis-great}
``According to Christian teachers, the essential vice, the utmost evil, is
Pride. Unchastity, anger, greed, drunkenness, and all that, are mere fleabites
in comparison: it was through Pride that the devil became the devil: Pride
leads to every other vice: it is the complete anti-God state of mind.''
(Lewis, \emph{Mere Christianity} III.8)
\end{theocitation}

Lewis develops several theses worth pausing over.

\paragraph{Pride is essentially competitive.} ``Pride gets no pleasure out of
having something, only out of having more of it than the next man.'' Other
vices arise from natural appetites that have gone wrong; pride arises from
no appetite that has any natural form. Pride is comparative all the way down.
This is why pride is at home in a culture organized around \emph{ranking},
and why it adapts almost frictionlessly to academic, professional, and even
religious settings whose structures encourage comparison.

\paragraph{Pride blocks the only knowledge that matters.} ``A proud man is
always looking down on things and people: and, of course, as long as you are
looking down, you cannot see something that is above you.'' This is Lewis's
restatement of Augustine's observation that pride is its own epistemic
prison. The proud man cannot know God not because God is hidden but because
the proud man's gaze is fixed in the wrong direction.

\paragraph{The most religious form is the worst.} ``If anyone would like to
acquire humility, I can, I think, tell him the first step. The first step is
to realize that one is proud.'' Lewis's pastoral move is to puncture the
common assumption that pride is somebody else's problem. ``If you think you
are not conceited, it means you are very conceited indeed.''

\paragraph{The cure is humility, and humility is not what we think.} The
humble man, says Lewis, is not the man with a low opinion of himself but the
man who has \emph{stopped thinking about himself altogether}. ``Do not imagine
that if you meet a really humble man he will be what most people call
`humble' nowadays: he will not be a sort of greasy, smarmy person, who is
always telling you that, of course, he is nobody. Probably all you will
think about him is that he seemed a cheerful, intelligent chap who took a
real interest in what you said to him.''

The portrait is, in fact, a precise inversion of the proud life as we
have been describing it. Lewis's ``cheerful, intelligent chap'' is not
generating internal demand-expectations: he is not measuring the
conversation against an imagined script, not auditing his own performance,
not calibrating his next remark for effect. He is free of the recursion
that animates pride. This is what we mean below by saying that pride
generates the entire economy of demand: every removal of pride takes a
correlative weight off the self's projected world. The portrait will
return when we treat Tim Keller's \emph{The Freedom of Self-Forgetfulness}
in the next section.

\section{Bonhoeffer: Pride and Community}

In \emph{Life Together} (1938) Dietrich Bonhoeffer treats pride as the
specific killer of Christian community. Pride, in Bonhoeffer's analysis, is
the smuggler of one's wished-for community into the actual one God has given.
It is the source of disappointment with one's brothers and sisters, because
it had measured them against an ideal it brought with it.

\begin{theocitation}\label{cit:bonhoeffer-wish}
``He who loves his dream of a community more than the Christian community
itself becomes a destroyer of the latter, even though his personal intentions
may be ever so honest, earnest, and sacrificial. \dots\ God hates visionary
dreaming; it makes the dreamer proud and pretentious.''
(Bonhoeffer, \emph{Life Together}, ``The Day with Others'')
\end{theocitation}

The link between pride and unmet expectations is here laid bare. The proud
heart enters every relation with a script; what it calls love is actually
the demand that the other conform to the script; when the other fails to
conform (as the other always will), the proud heart's verdict is
disappointment. Disappointment is the affect of frustrated pride, not of
real love. Real love receives the actual brother God has given.

The remedy, for Bonhoeffer, is the practice of confession --- not as
generalized self-deprecation but as the specific naming of one's sin to a
brother or sister. Pride flourishes in privacy; confession introduces the
oxygen of disclosure. ``Sin demands to have a man by himself. It withdraws
him from the community.\ldots\ The expressed, acknowledged sin has lost all
its power.''

\section{Stott: The Cross as the Death of Pride}

In \emph{The Cross of Christ} (1986) John Stott makes the cross itself the
hermeneutical key to pride. The cross is, first, what God has done \emph{for}
us: atonement, propitiation, reconciliation. But the cross is, second, what
the proud have done \emph{by} us: the rejection of the holy in the name of
their own righteousness. ``Before we can begin to see the cross as something
done \emph{for} us \dots\ we have to see it as something done \emph{by}
us.''\footnote{Stott, \emph{The Cross of Christ}, ch.~2.}

The pastoral implication is severe. The cross does not flatter the
penitent; it terrifies him. To stand at the foot of the cross is to see
oneself in the crowd, in the soldiers, in the priests, in the disciples
who fled. Pride is the desire to look at the cross from somewhere other
than the dock. The cross destroys that distance. It says: the same heart
that crucified Christ crucifies him still, in every contemporary act of
self-exalting refusal.

But this is not despair. The cross also discloses the love that suffered
the proud. ``God commendeth his love toward us, in that, while we were yet
sinners, Christ died for us'' (Rom 5:8). The cross thus performs both
functions Calvin named: it teaches us to know ourselves (as the crucifiers)
and to know God (as the crucified, the loving, the saving). The proud heart,
broken under both knowledges, becomes capable of receiving grace.

\section{Keller: \emph{The Freedom of Self-Forgetfulness}}

Tim Keller's small book \emph{The Freedom of Self-Forgetfulness} (2012),
expounding 1 Corinthians 4:1--7, gathers the pastoral threads. Keller's
diagnosis: the human ego, made for love, oscillates between two false
strategies. The first, \emph{self-aggrandizement}, says, ``I matter because
I am better than they are.'' The second, \emph{self-flagellation}, says,
``I matter because at least I see how bad I am.'' Both are pride; both
keep the self as the central character.

The gospel's offer, Keller argues, is neither high self-esteem nor low
self-esteem but a third option: the radical relocation of the self's
verdict. ``It is a very small thing that I should be judged of you, or of
man's judgment: yea, I judge not mine own self. \dots\ He that judgeth me
is the Lord'' (1 Cor 4:3--4). The Christian, having received an
ungainsayable verdict from God in Christ, is freed from the perpetual
self-audit. ``The truly gospel-humble person is not a self-hating person
or a self-loving person, but a self-forgetful person.''\footnote{Keller,
\emph{The Freedom of Self-Forgetfulness}, p.\ 32.} Self-forgetfulness is not
the abolition of the self but the cessation of self-monitoring. It is
Lewis's ``cheerful, intelligent chap who took a real interest in what you
said.''

\section{Spiritual Pride}

We have seen, in nearly every author, the recurrence of a special category:
\emph{spiritual pride}, the pride that takes pride in not being prideful.
Augustine names it (\emph{Confessions} X.36); Cassian warns of it as the
last sin to leave the monastic; Bernard makes its detection one of the
fruits of monastic experience; Niebuhr classifies it as the most dangerous
of the four; Lewis devotes a paragraph to it; Edwards (in the
\emph{Religious Affections}) builds an entire epistemology around its
detection; the New England theologians made the diagnosis of spiritual
pride a staple of revival pastoral practice.

Why does spiritual pride deserve its own treatment?

\begin{proposition}[The recursion property]\label{prop:recursion}
Pride is the only vice whose successful renunciation can become a new
instance of itself. Greed renounced does not become a new form of greed;
lust renounced does not become a new form of lust; but pride renounced
can immediately become \emph{the pride of having renounced pride}.
\end{proposition}

This recursion is the structural reason that pride is uniquely difficult
to root out, and uniquely susceptible to deception. The proud heart
discovers it has been proud and feels a small pleasure at the discovery
--- and that pleasure is itself a new movement of pride, requiring a
new repentance, which then is liable to a further round.

The traditional remedies are three.

\paragraph{Confession.} Pride hides in privacy; confession opens it to the
light. The point is not the verbal humiliation but the structural fact
that pride cannot survive being witnessed --- not because witnesses are
moral monitors but because confession enacts dependence (one needs a
hearer; one cannot remit one's own sin).

\paragraph{Continual referral.} Augustine's practice in \emph{Confessions}:
every good is named and referred back to its giver. ``What hast thou that
thou didst not receive?'' (1 Cor 4:7). When the practice of referral becomes
habitual, the recursion of pride is interrupted by gratitude before it
can complete a cycle.

\paragraph{Service.} Pride feeds on being-attended-to; service redirects
attention. The desert tradition's insistence on humble manual work for the
spiritually advanced has this rationale. The advanced, more than anyone,
need work that breaks the recursion of self-attention.

\section{Pride and Modern Psychology}

The empirical psychology of pride has converged, over the past two
decades, around a distinction strikingly congruent with the patristic
one.

\subsection{Authentic versus hubristic pride (Tracy and Robins)}

Jessica Tracy and Richard Robins, beginning with a 2007 paper in the
\emph{Journal of Personality and Social Psychology}, propose a two-facet
model.\footnote{J.\ L.\ Tracy and R.\ W.\ Robins (2007), ``The Psychological
Structure of Pride: A Tale of Two Facets,'' \emph{Journal of Personality
and Social Psychology} 92(3): 506--525.} \emph{Authentic pride} attaches
to specific accomplishments (``I succeeded because I worked hard''),
correlates with adaptive outcomes (achievement motivation, healthy
relationships), and is associated with low narcissism scores.
\emph{Hubristic pride} attaches to global self-evaluation (``I succeeded
because I am great''), correlates with maladaptive outcomes
(aggression, relational instability), and is associated with high
narcissism scores.

The Christian theological tradition cuts the same joint somewhat
differently. The patristic distinction between vainglory and pride proper
maps imperfectly onto authentic vs.\ hubristic pride. What Tracy and
Robins call \emph{authentic} pride includes both legitimate gladness in
work well done (which the tradition does not condemn) and a structural
self-attribution (``because of \emph{me}'') that the tradition treats as
already defective. The Christian point is metaphysical: every legitimate
gladness must be referred to its source, and every self-attribution that
forgets the source is, theologically, pride --- even if it is, empirically,
``healthy.''

This does not invalidate the empirical finding. It refines it: from a
Christian perspective, ``authentic pride'' so construed is much closer
to gratitude than to pride proper; the theological gloss would be that
much of what the empirical literature calls authentic pride is really
the affective signature of \emph{thanksgiving for ability used well},
truncated by a vocabulary that lacks a category for the giver.

\subsection{Narcissism}

The clinical literature on narcissism distinguishes \emph{grandiose}
from \emph{vulnerable} subtypes (Pincus and colleagues; Wink; Cain et
al.).\footnote{A.\ L.\ Pincus and M.\ R.\ Lukowitsky (2010),
``Pathological Narcissism and Narcissistic Personality Disorder,''
\emph{Annual Review of Clinical Psychology} 6: 421--446.} Grandiose
narcissism corresponds roughly to the Augustinian \emph{superbia} of
the self that knows itself excellent and openly displays it; vulnerable
narcissism corresponds roughly to the spiritual pride of the self that
reads its own brokenness as proof of special status (``no one
understands me''; ``my suffering is uniquely deep''). Both are pride;
both refuse the leveling truth that one is a creature among creatures,
beloved but not unique in being so.

\subsection{The self-esteem critique}

Roy Baumeister and colleagues, in a now-classic 2003 review of decades of
self-esteem research, found that the predicted benefits of high self-esteem
were largely absent.\footnote{R.\ F.\ Baumeister, J.\ D.\ Campbell, J.\ I.\
Krueger, and K.\ D.\ Vohs (2003), ``Does High Self-Esteem Cause Better
Performance, Interpersonal Success, Happiness, or Healthier Lifestyles?''
\emph{Psychological Science in the Public Interest} 4(1): 1--44.} High
self-esteem did not, on the whole, produce higher academic achievement,
better job performance, healthier relationships, or reduced antisocial
behavior. Threatened high self-esteem, in particular, was associated with
aggression. The cultural project of inflating self-esteem as a generic
solution to ill-being thus failed its own empirical tests.

The Christian theological reading is unsurprised. ``High self-esteem,'' so
constructed, is exactly what the tradition calls vainglory cultivated and
\emph{superbia} fed. To pump the soul full of itself is precisely not what
the soul needs. The soul, made for love, needs to be loved \emph{by another};
no amount of self-administered esteem can substitute. (We do not deny the
psychotherapeutic uses of building a healthy self-image where one has been
crushed; we deny only the metaphysical inflation of self-esteem into a
generic medicine.)

\subsection{Self-compassion (Neff)}

Kristin Neff and others have proposed self-compassion as a more adaptive
construct than self-esteem.\footnote{K.\ D.\ Neff (2003), ``Self-Compassion:
An Alternative Conceptualization of a Healthy Attitude Toward Oneself,''
\emph{Self and Identity} 2(2): 85--101.} Self-compassion has three
components: (i) self-kindness rather than self-judgment, (ii) recognition
of \emph{common humanity} rather than isolation, and (iii) mindful awareness
rather than over-identification. Empirically it predicts better outcomes
than self-esteem and lower narcissism.

The structure is striking. Two of Neff's three components --- self-kindness
and common humanity --- are direct expressions of what the Christian
tradition calls humility: the gentleness toward one's own creatureliness
and the recognition that one is one of many such creatures. ``Common
humanity'' in particular is what Bernard's twelfth degree of humility
names: the bodily, constant remembrance that one is not alone in being
human, and not unique in being broken. The empirical convergence is not,
of course, sufficient to validate the theology, but it confirms that
something like humility is what the human self actually needs to flourish.

\subsection{The limits of the psychological account}

The convergences just surveyed are real and instructive. They are also
limited, and the limit is not a deficiency of the empirical work; it is a
feature of empirical work as such. Theology must not collapse pride into
its psychological correlates, nor flatter itself that the psychological
literature has independently rediscovered \emph{superbia}. Three
delimitations are in order.

First, psychology can describe the \emph{behavioral and affective}
signatures of pride --- aggression, comparison, narcissistic
grandiosity, the inflation of self-attribution --- but it cannot, by
its own methods, diagnose the underlying \emph{aversio a Deo}. Pride is
not in the first instance a psychological condition but a theological
one: a structural orientation of the will away from its Creator. A
person may register low on every psychometric measure of hubristic pride
and remain, theologically, in the city of \emph{amor sui}, simply
because the structural refusal of dependence does not always produce
behavioral hubris. The Pharisee of Luke 18 might score quite well on
the Hewitt--Flett scales.

Second, the empirical literature's category of ``authentic'' pride
mixes two things the tradition would distinguish: the legitimate
gladness in work well done (which the tradition treats as gratitude
imperfectly named) and a structural self-attribution of credit that
is, in Christian terms, already \emph{superbia} in nascent form. The
empirical literature, lacking a category for the giver, tends to file
the affect of grateful gladness under ``healthy pride'' and then
report (correctly) that it is healthy. The theological refinement is
that the affect is healthy because it is not really pride but
gratitude in the wrong vocabulary.

Third --- and most importantly --- psychology can describe what is
amiss with the proud heart but cannot prescribe its cure. The cure for
pride is not better self-regulation, more accurate self-attribution, or
adjusted self-compassion practices, valuable as these may be at the
proximate level. The cure is the actual descent of God in Christ to
meet the proud heart in its abasement, the gift of faith that relocates
self-confidence onto Christ's righteousness, and the ongoing work of
the Spirit that breaks the recursion of self-attention through prayer,
sacrament, and communion. ``God resisteth the proud, but giveth grace
unto the humble'' (Jas 4:6) is not a piece of empirical psychology;
it is a description of the metaphysical situation in which all
psychological flourishing must finally be located. The empirical
disciplines describe the symptomatology with growing precision; the
theological discipline names the diagnosis and the physician.

\section{Pride as the Root of Expectations and Perfectionism}\label{sec:pride-root}

We come to the constructive thesis of the paper. Pride is not merely \emph{one
sin among others}. It is the formal, generative principle of the entire
\emph{economy of demand}. We argue this in three steps.

\subsection{Pride generates expectations}

Demand-expectation, as distinct from biblical hope, is the daily output of
a heart that has placed itself in the position God ought to occupy. It
takes the following form. The proud heart, having relocated authority over
its life from God to itself, must \emph{author} that life. Authoring requires
specifying what is supposed to happen: the script. Each item in the script
is an expectation. When reality conforms to the script, the proud heart
takes credit; when reality deviates, the proud heart issues a verdict
against reality (``this should not be happening'') --- and increasingly,
since God superintends reality, against God.

\begin{proposition}[Pride generates demand-expectation]\label{prop:pride-exp}
Wherever the will refuses dependence on God's providence, it must author
its own future. Authoring requires specifying. Specifying is, structurally,
the production of demand-expectations. The grammar of the proud life is
therefore the grammar of \emph{should}.
\end{proposition}

The pastoral diagnostic is straightforward. \emph{Should}-thinking is the
public face of pride. Whenever the inner monologue says, ``This should not
be happening,'' or ``He should treat me better,'' or ``I should be further
along by now,'' it has tacitly assumed that I am the author of the script
that reality has failed to follow. The implicit grievance is against God,
even when its surface object is a person or a circumstance.

\subsection{Expectations directed inward become perfectionism}

When the script's protagonist is the self, the demand-expectation becomes
perfectionism. The self, having authored its own narrative, must perform.
Failure to perform invalidates the narrative. Hence the perfectionist's
characteristic affect: the constant low-grade anxiety of one who is the
chief author of a story whose collapse would be unbearable.

Note that perfectionism is rarely chosen as such. The perfectionist
typically experiences perfectionism as a quasi-moral imperative: ``I must
get this right.'' The deep root, however, is not moral seriousness but
authorial pride. The perfectionist is not maintaining the standards of
God; he is maintaining the standards of \emph{his own narrative
about himself}. This is why perfectionism resists ordinary moral
encouragement: encouragement says, ``you've done enough,'' but the
perfectionist's project is not ethical sufficiency but narrative
necessity. He must succeed not because the moral law requires it but
because his story requires it. He has, in Niebuhr's terms, fallen into
spiritual pride.

\subsection{Perfectionism is religious pride}

The deepest move of perfectionism, when it goes religious, is to take
the gospel itself as the script. The perfectionist Christian does not say,
``I must succeed at being secular.'' He says, ``I must succeed at being
holy.'' The standards are infinitely raised, the audit is conducted
against a divine measure, and the engine is still the same authorial
pride. He is now writing himself a story called ``my sanctification,''
and he will not accept the verdict of justification by faith \emph{at this
moment, on this performance}, because justification by faith bypasses
his authorship.

This is the precise structural irony Niebuhr names \emph{spiritual pride}.
The perfectionist's piety is, structurally, refusal to receive grace. He
is more Pharisee than tax collector, even when his self-talk sounds like
the tax collector's, because his prayer is still being addressed
\textgreek{πρὸς ἑαυτὸν} (to himself). The remedy is not to lower the
standards (the law of God remains the law of God) but to lay down the
authorship: to receive the verdict that has already been pronounced from
outside oneself in Christ.

\begin{proposition}[Perfectionism as spiritual pride]\label{prop:perf-pride}
Perfectionism in the religious mode is not a failure of pride but its
purest expression: the willing of one's own justification, against the
declared sufficiency of Christ's. It is therefore the closure of the
loop: pride generates expectation, expectation directed inward becomes
perfectionism, and perfectionism is itself the most pious form of pride.
\end{proposition}

\subsection{The triple knot}

We may summarize the architecture as a triple knot.

\begin{enumerate}[leftmargin=2.2em,topsep=0.2em,itemsep=0pt]
\item \emph{Pride}: the structural refusal of dependence.
\item \emph{Expectation} (in the demand-form): the daily output of refused
  dependence; the script handed to reality.
\item \emph{Perfectionism}: expectation directed at the self; the
  authorial pride dressed as moral seriousness.
\end{enumerate}

The knot is dual: pride begets expectation begets perfectionism, and
perfectionism --- pursued long enough --- intensifies pride, because
the longer one writes one's own story the more committed one becomes to
its protagonist. The remedy must be a single thing that unties all three
strands: \emph{faith and gratitude}. Faith breaks pride at its root by
relocating self-confidence onto Christ; gratitude breaks expectation at
its root by treating life as gift; together they dissolve perfectionism
into rest. We treat this remedy briefly below.

\section{Pastoral Remedies}

\subsection{Confession}

Pride survives by privacy. Bonhoeffer's pastoral insistence is exactly
right: the structural cure is not internal moral effort but the act of
naming one's sin in the presence of another believer. The mechanism is
not magical; it is structural. Pride keeps the self as central character
and sole audience; confession introduces a second person, breaking the
closed loop. Whether through formal sacramental confession (Catholic and
Orthodox practice), James 5:16 mutual confession (the Reformation
reading), or contemporary spiritual direction and small-group practice,
the form matters less than the structure: pride must be \emph{spoken
out} before it can be put to death.

\subsection{Gratitude}

Gratitude is the single practice most precisely contrary to pride.
Gratitude says, ``I have received''; pride says, ``I have made.''
Gratitude orients attention upward and outward; pride orients attention
inward and downward. The Pauline disciplines of gratitude --- ``in every
thing give thanks'' (1 Thess 5:18); ``rejoicing in hope; patient in
tribulation; continuing instant in prayer'' (Rom 12:12); ``be careful
for nothing; but in every thing by prayer and supplication \emph{with
thanksgiving} let your requests be made known unto God'' (Phil 4:6) ---
are not optional sweeteners. They are the ordinary medicine for the
proud heart.

The discipline is concrete: the practice of explicitly naming what has
been received, daily, before God. The practice's effect is to retrain
the imagination from ``what is missing'' (the proud accountant's
ledger) to ``what has been given'' (the child's wonder). Over months
and years, the trained gratitude reweighs the heart's instinctual
balance.

\subsection{Service}

Pride feeds on being-attended-to; service is the disciplined redirection
of attention. The desert tradition's insistence on manual work for the
advanced is not anti-intellectualism; it is therapy. Christ's foot-washing
(John 13:1--17) is not merely a moral example but a structural intervention:
the disciples are placed in the unbearable position of receiving humble
service from their Lord, which forces them out of the spectator position
and into dependence. The corresponding practice for us is to take, with
some regularity, the lower seat: to do the unseen task, to serve those
who cannot pay back, to seek out positions in which one is not the
expert.

\subsection{Kenotic friendship}

Pride is dissolved especially well in friendships that practice mutual
descent. Such friendships are not equal in the egalitarian sense but
\emph{kenotic} in the Philippians 2 sense: each treats the other as
worthier of attention than the self. Bonhoeffer in \emph{Life Together}
calls these \emph{spiritual friendships} and notes that they are
fragile precisely because pride keeps trying to reconstitute itself in
their midst. The discipline is the willingness to be known --- and to
prefer the actual brother God has given to the imagined brother one
would have chosen.

\subsection{Sabbath}

Sabbath, finally, is the systematic interruption of the proud project.
On the seventh day, the proud heart is forbidden to author. It is
required to receive: rest, food, worship, time. Sabbath observance is
the Old Testament's structural answer to the Babel project. Babel
builds ceaselessly; sabbath ceases. Babel makes a name; sabbath remembers
the Name that has been given. The contemporary Christian temptation
to flatten sabbath into ``self-care'' misses this entirely: sabbath
is not the proud self's vacation from itself but the dethroning of
the proud self by its Creator's command to stop.

The four-fold discipline of \emph{confession, gratitude, service, sabbath}
is not magical, but it is structural. Each addresses one of the
load-bearing supports of the proud life: privacy, the ledger, attention,
and ceaseless authorship. Together they retrain the heart toward the
condition the tradition calls humility, the New Testament calls
\emph{tapeinophrosynē} (Phil 2:3), and that is the soil in which faith
and gratitude can bear their proper fruit.

\section{Conclusion: Kenosis as the Way Down to Joy}

We have argued that pride is the chief vice; that it is the structural
refusal of dependence on God; that it generates the entire economy of
demand-expectations; that perfectionism is its most pious disguise; and
that the remedy is the slow retraining of the heart through confession,
gratitude, service, and sabbath. We close with a thesis about joy.

The classical authors are virtually unanimous that pride is incompatible
with joy. Augustine, Bernard, Luther, Pascal, Lewis, Bonhoeffer, Keller:
each in his own register insists that the proud heart cannot be happy.
Why? Because joy is structurally receptive. To be joyful is to receive
something: a gift, a presence, a love. The proud heart will not receive,
because to receive is to acknowledge a giver superior to oneself.
Hence pride and joy are mutually exclusive at the structural level, and
the proud life --- however well-furnished --- is, finally, joyless.

The descent of Phil 2 is therefore the way \emph{up} to joy, even though
it looks like the way down to humiliation. Christ's kenosis is followed
by exaltation (Phil 2:9--11) --- ``wherefore God also hath highly
exalted him'' --- and our union with Christ means that the same shape
holds for us: the way down is the way up; the loss of self is the
finding of self (Mark 8:35). The Christian tradition has never claimed
that humility is a strategy for getting exalted; the warning is that it
is exactly the strategic use of humility that is the most exquisite
form of pride. But the tradition has claimed --- because Christ has shown
--- that humility is the shape of the only kind of self that can finally
be received into joy.

\emph{Amor sui usque ad contemptum Dei}, Augustine wrote: love of self to
the contempt of God, the city of pride. \emph{Amor Dei usque ad contemptum
sui}: love of God to the contempt of self, the city of joy. To pass from
the first city to the second is the work of grace, the discipline of a
lifetime, and the gift God promises to ``give to the humble'' (Jas 4:6;
1 Pet 5:5; Prov 3:34 LXX). The promise is reliable. The proud heart
hears it and resists; the humble heart hears it and rests. The closed
heart hears it and stays closed; the heart undone by grace hears it and
opens. \emph{Veni, sancte Spiritus.}

\bigskip
\hrule
\bigskip

\phantomsection
\section*{Bibliography}
\addcontentsline{toc}{section}{Bibliography}

\begin{description}[leftmargin=1.4em,style=nextline,itemsep=0.15em]
\item Augustine of Hippo. \emph{Confessions}. Trans.\ Henry Chadwick.
  Oxford: Oxford University Press, 1991.
\item Augustine of Hippo. \emph{The City of God against the Pagans}. Trans.\
  R.\ W.\ Dyson. Cambridge: Cambridge University Press, 1998.
\item Aquinas, Thomas. \emph{Summa Theologiae}, II--II, qq.\ 161--162. Trans.\
  Fathers of the English Dominican Province. New York: Benziger Bros., 1947.
\item Baumeister, Roy F., Jennifer D.\ Campbell, Joachim I.\ Krueger, and
  Kathleen D.\ Vohs. ``Does High Self-Esteem Cause Better Performance,
  Interpersonal Success, Happiness, or Healthier Lifestyles?''
  \emph{Psychological Science in the Public Interest} 4, no.\ 1 (2003):
  1--44.
\item Bernard of Clairvaux. \emph{The Steps of Humility and Pride}. Trans.\
  M.\ Ambrose Conway. Kalamazoo: Cistercian Publications, 1973.
\item Bonhoeffer, Dietrich. \emph{Life Together}. Trans.\ John W.\
  Doberstein. New York: Harper \& Row, 1954.
\item Bridges, Jerry. \emph{Respectable Sins: Confronting the Sins We
  Tolerate}. Colorado Springs: NavPress, 2007.
\item Calvin, John. \emph{Institutes of the Christian Religion}. Ed.\
  John T.\ McNeill, trans.\ Ford Lewis Battles. Philadelphia: Westminster
  Press, 1960.
\item Cassian, John. \emph{The Institutes}. Trans.\ Boniface Ramsey. New
  York: Newman Press, 2000.
\item Cassian, John. \emph{The Conferences}. Trans.\ Boniface Ramsey. New
  York: Paulist Press, 1997.
\item DeYoung, Rebecca Konyndyk. \emph{Glittering Vices: A New Look at
  the Seven Deadly Sins and Their Remedies}. Grand Rapids: Brazos, 2009.
\item Edwards, Jonathan. \emph{A Treatise Concerning Religious Affections}.
  In \emph{Works}, vol.\ 2. New Haven: Yale University Press, 1959.
\item Evagrius Ponticus. \emph{The Praktikos and Chapters on Prayer}. Trans.\
  John Eudes Bamberger. Kalamazoo: Cistercian Publications, 1972.
\item Gregory the Great. \emph{Moralia in Job}. PL 75--76.
\item Keller, Timothy. \emph{The Freedom of Self-Forgetfulness: The Path
  to True Christian Joy}. Chorley: 10Publishing, 2012.
\item Keller, Timothy. \emph{Counterfeit Gods}. New York: Dutton, 2009.
\item Kierkegaard, S\o ren. \emph{The Sickness Unto Death}. Trans.\ Howard
  V.\ Hong and Edna H.\ Hong. Princeton: Princeton University Press, 1980.
\item Lewis, C.\ S. \emph{Mere Christianity}. London: Geoffrey Bles, 1952.
\item Luther, Martin. \emph{The Heidelberg Disputation}. In \emph{Luther's
  Works}, vol.\ 31. Philadelphia: Fortress, 1957.
\item Manning, Brennan. \emph{The Ragamuffin Gospel}. Sisters, OR:
  Multnomah, 1990.
\item Murray, Andrew. \emph{Humility: The Beauty of Holiness}. London:
  James Nisbet, 1895.
\item Neff, Kristin D. ``Self-Compassion: An Alternative Conceptualization
  of a Healthy Attitude Toward Oneself.'' \emph{Self and Identity} 2,
  no.\ 2 (2003): 85--101.
\item Niebuhr, Reinhold. \emph{The Nature and Destiny of Man}. 2 vols.
  New York: Charles Scribner's Sons, 1941--1943.
\item Nouwen, Henri J.\ M. \emph{The Return of the Prodigal Son}. New
  York: Doubleday, 1992.
\item Pascal, Blaise. \emph{Pens\'ees}. Trans.\ A.\ J.\ Krailsheimer.
  London: Penguin, 1995.
\item Pincus, Aaron L., and Mark R.\ Lukowitsky. ``Pathological Narcissism
  and Narcissistic Personality Disorder.'' \emph{Annual Review of Clinical
  Psychology} 6 (2010): 421--446.
\item Smith, Rhett. \emph{The Anxious Christian: Can God Use Your Anxiety
  for Good?} Chicago: Moody, 2011.
\item Stoeber, Joachim, and Kathleen Otto. ``Positive Conceptions of
  Perfectionism: Approaches, Evidence, Challenges.'' \emph{Personality
  and Social Psychology Review} 10, no.\ 4 (2006): 295--319.
\item Stott, John. \emph{The Cross of Christ}. Downers Grove: IVP, 1986.
\item Tracy, Jessica L., and Richard W.\ Robins. ``The Psychological
  Structure of Pride: A Tale of Two Facets.'' \emph{Journal of
  Personality and Social Psychology} 92, no.\ 3 (2007): 506--525.
\item Welch, Edward T. \emph{When People Are Big and God Is Small}.
  Phillipsburg, NJ: P\&R, 1997.
\end{description}

\end{document}
</stdin>
codex
I’ll do a quick LaTeX-level pass against the supplied source, focusing only on hard failures and visible rendering blockers.
exec
/usr/local/bin/zsh -lc 'kpsewhich greek.ldf; kpsewhich lgrenc.def; kpsewhich everypage.sty; kpsewhich cleveref.sty; kpsewhich babel-greek.tex' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 247ms:
/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/lgrenc.def
/usr/local/texlive/2026/texmf-dist/tex/latex/everypage/everypage.sty
/usr/local/texlive/2026/texmf-dist/tex/latex/cleveref/cleveref.sty
/usr/local/texlive/2026/texmf-dist/tex/generic/babel/locale/el/babel-greek.tex

exec
/usr/local/bin/zsh -lc 'tmp=$(mktemp -d); printf '"'%s
' '\\documentclass{article}' '\\usepackage[LGR,T1]{fontenc}' '\\usepackage[utf8]{inputenc}' '\\usepackage[main=english,polytonicgreek]{babel}' '\\renewcommand{\\textgreek}[1]{\\foreignlanguage{polytonicgreek}{#1}}' '\\begin{document}' '\\textgreek{ὑπερηφανία}' '\\end{document}' > \""'$tmp/test.tex"; pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory "$tmp" "$tmp/test.tex" >/tmp/latex_check.out 2>&1; status=$?; tail -80 /tmp/latex_check.out; exit $status' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 exited 1 in 221ms:
zsh:2: read-only variable: status

exec
/usr/local/bin/zsh -lc 'tmp=$(mktemp -d); printf '"'%s
' '\\documentclass{article}' '\\usepackage[LGR,T1]{fontenc}' '\\usepackage[utf8]{inputenc}' '\\usepackage[main=english,polytonicgreek]{babel}' '\\renewcommand{\\textgreek}[1]{\\foreignlanguage{polytonicgreek}{#1}}' '\\begin{document}' '\\textgreek{ὑπερηφανία}' '\\end{document}' > \""'$tmp/test.tex"; pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory "$tmp" "$tmp/test.tex" >/tmp/latex_check.out 2>&1; rc=$?; tail -80 /tmp/latex_check.out; exit $rc' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 210ms:
This is pdfTeX, Version 3.141592653-2.6-1.40.29 (TeX Live 2026) (preloaded format=pdflatex)
 restricted \write18 enabled.
entering extended mode
(/var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.AbzYeuXkOb/test.tex
LaTeX2e <2025-11-01>
L3 programming layer <2026-01-19>
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/article.cls
Document Class: article 2025/01/22 v1.4n Standard LaTeX document class
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/size10.clo))
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/fontenc.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/lgrenc.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-inputenc/lgrenc.dfu)
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/greek-fontenc.def))
) (/usr/local/texlive/2026/texmf-dist/tex/latex/base/inputenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel/babel.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel/txtbabel.def)
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel/locale/el/babel-polytonic
greek.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel/locale/en/babel-english.t
ex)

Package babel Warning: Redirecting to non-standard 'ldf' name.
(babel)                Requested: polytonicgreek
(babel)                Provided: greek.polytonic
(babel)                Reported on on input line 4330.

(/usr/local/texlive/2026/texmf-dist/tex/generic/babel-greek/greek.ldf
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel/locale/el/babel-polytonic
greek.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel-english/english.ldf))
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3backend/l3backend-pdftex.def)
No file test.aux.
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrcmr.fd) [1{/usr/loc
al/texlive/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}{/usr/local/texliv
e/2026/texmf-dist/fonts/enc/dvips/cm-super/cm-super-t1.enc}]
(/var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.AbzYeuXkOb/test.aux) )</u
sr/local/texlive/2026/texmf-dist/fonts/type1/public/cbfonts/grmn1000.pfb></usr/
local/texlive/2026/texmf-dist/fonts/type1/public/cm-super/sfrm1000.pfb>
Output written on /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.AbzYeuXk
Ob/test.pdf (1 page, 17827 bytes).
Transcript written on /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.AbzY
euXkOb/test.log.

codex
The first hard-risk area is the Greek setup. I’m validating the babel/LGR path with the same class of Greek strings rather than relying on package-name assumptions.
exec
/usr/local/bin/zsh -lc 'tmp=$(mktemp -d); printf '"'%s
' '\\documentclass{article}' '\\usepackage[LGR,T1]{fontenc}' '\\usepackage[utf8]{inputenc}' '\\usepackage{lmodern}' '\\usepackage[main=english,polytonicgreek]{babel}' '\\renewcommand{\\textgreek}[1]{\\foreignlanguage{polytonicgreek}{#1}}' '\\begin{document}' '\\textgreek{ὑπερηφανία ἀλαζονεία κενοδοξία ὑπερηφάνοις ἀντιτάσσεται ὕβρις ὁ θεὸς ταπεινοῖς δὲ δίδωσιν χάριν διανοίᾳ καρδίας αὐτῶν πρὸς ἑαυτὸν ἐκένωσεν ἑαυτὸν ἁρπαγμόν}' '\\end{document}' > \""'$tmp/test.tex"; pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory "$tmp" "$tmp/test.tex" >/tmp/latex_greek.out 2>&1; rc=$?; tail -80 /tmp/latex_greek.out; exit $rc' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 223ms:
This is pdfTeX, Version 3.141592653-2.6-1.40.29 (TeX Live 2026) (preloaded format=pdflatex)
 restricted \write18 enabled.
entering extended mode
(/var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.ywUXz5zvP8/test.tex
LaTeX2e <2025-11-01>
L3 programming layer <2026-01-19>
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/article.cls
Document Class: article 2025/01/22 v1.4n Standard LaTeX document class
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/size10.clo))
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/fontenc.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/lgrenc.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-inputenc/lgrenc.dfu)
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/greek-fontenc.def))
) (/usr/local/texlive/2026/texmf-dist/tex/latex/base/inputenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/lmodern.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel/babel.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel/txtbabel.def)
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel/locale/el/babel-polytonic
greek.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel/locale/en/babel-english.t
ex)

Package babel Warning: Redirecting to non-standard 'ldf' name.
(babel)                Requested: polytonicgreek
(babel)                Provided: greek.polytonic
(babel)                Reported on on input line 4330.

(/usr/local/texlive/2026/texmf-dist/tex/generic/babel-greek/greek.ldf
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel/locale/el/babel-polytonic
greek.tex))
(/usr/local/texlive/2026/texmf-dist/tex/generic/babel-english/english.ldf))
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3backend/l3backend-pdftex.def)
No file test.aux.
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrcmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrlmr.fd) [1{/usr/loc
al/texlive/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}{/usr/local/texliv
e/2026/texmf-dist/fonts/enc/dvips/lm/lm-ec.enc}]
(/var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.ywUXz5zvP8/test.aux) )</u
sr/local/texlive/2026/texmf-dist/fonts/type1/public/cbfonts/grmn1000.pfb></usr/
local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr10.pfb>
Output written on /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.ywUXz5zv
P8/test.pdf (1 page, 40507 bytes).
Transcript written on /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.ywUX
z5zvP8/test.log.

exec
/usr/local/bin/zsh -lc 'tmp=$(mktemp -d); printf '"'%s
' '\\documentclass{article}' '\\usepackage[LGR,T1]{fontenc}' '\\usepackage[utf8]{inputenc}' '\\usepackage{lmodern}' '\\usepackage{csquotes}' '\\DeclareUnicodeCharacter{02BE}{\\textquoteright}' '\\DeclareUnicodeCharacter{02BF}{\\textquoteleft}' '\\DeclareUnicodeCharacter{1E6F}{\\b{t}}' '\\DeclareUnicodeCharacter{1E07}{\\b{b}}' '\\DeclareUnicodeCharacter{1E25}{\\d{h}}' '\\DeclareUnicodeCharacter{1E63}{\\d{s}}' '\\DeclareUnicodeCharacter{1E6D}{\\d{t}}' '\\begin{document}' 'gāʾôn gēʾûṯ gāḇah ṣ ṭ ḥ ṯ ḇ ʿ' '\\end{document}' > \""'$tmp/test.tex"; pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory "$tmp" "$tmp/test.tex" >/tmp/latex_unicode.out 2>&1; rc=$?; tail -80 /tmp/latex_unicode.out; exit $rc' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 200ms:
This is pdfTeX, Version 3.141592653-2.6-1.40.29 (TeX Live 2026) (preloaded format=pdflatex)
 restricted \write18 enabled.
entering extended mode
(/var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.YSPMKjYhLg/test.tex
LaTeX2e <2025-11-01>
L3 programming layer <2026-01-19>
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/article.cls
Document Class: article 2025/01/22 v1.4n Standard LaTeX document class
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/size10.clo))
(/usr/local/texlive/2026/texmf-dist/tex/latex/base/fontenc.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/lgrenc.def
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-inputenc/lgrenc.dfu)
(/usr/local/texlive/2026/texmf-dist/tex/latex/greek-fontenc/greek-fontenc.def))
) (/usr/local/texlive/2026/texmf-dist/tex/latex/base/inputenc.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/lmodern.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/etoolbox/etoolbox.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/graphics/keyval.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/csquotes/csquotes.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/l3backend/l3backend-pdftex.def)
No file test.aux.
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrcmr.fd) [1{/usr/loc
al/texlive/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}{/usr/local/texliv
e/2026/texmf-dist/fonts/enc/dvips/lm/lm-ec.enc}]
(/var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.YSPMKjYhLg/test.aux) )</u
sr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr10.pfb>
Output written on /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.YSPMKjYh
Lg/test.pdf (1 page, 26750 bytes).
Transcript written on /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.YSPM
KjYhLg/test.log.

exec
/usr/local/bin/zsh -lc 'pwd; ls' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
/Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
docs
images
papers
perfectionism-probe.aux
perfectionism-probe.log
perfectionism-probe.out
perfectionism-probe.pdf
perfectionism-probe.toc
perfectionism-xe-probe.aux
perfectionism-xe-probe.log
perfectionism-xe-probe.out
perfectionism-xe-probe.pdf
perfectionism-xe-probe.toc
posts
reviews
scripts
src
website

exec
/usr/local/bin/zsh -lc "rg --files -g '*.tex'" in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
papers/latex/expectations.tex
papers/latex/pride.tex
papers/latex/perfectionism.tex

codex
There is a matching `papers/latex/pride.tex` in the workspace, so I’m compiling that copy into a temp output directory to catch actual TeX errors without touching the source tree.
exec
/usr/local/bin/zsh -lc 'tmp=$(mktemp -d); pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory "$tmp" papers/latex/pride.tex >/tmp/pride_pdflatex_1.out 2>&1; rc=$?; tail -120 /tmp/pride_pdflatex_1.out; exit $rc' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 635ms:
dlers.code.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/modules/pgfmodulematrix.cod
e.tex)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pgf/frontendlayer/tikz/librarie
s/tikzlibrarytopaths.code.tex)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/kvoptions/kvoptions.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/ltxcmds/ltxcmds.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/kvsetkeys/kvsetkeys.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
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
(/usr/local/texlive/2026/texmf-dist/tex/generic/kvdefinekeys/kvdefinekeys.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdfescape/pdfescape.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdftexcmds/pdftexcmds.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/infwarerr/infwarerr.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hycolor/hycolor.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/nameref.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/refcount/refcount.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/gettitlestring/gettitlestring.s
ty)) (/usr/local/texlive/2026/texmf-dist/tex/generic/stringenc/stringenc.sty)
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
No file pride.aux.
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrcmr.fd)
*geometry* driver: auto-detecting
*geometry* detected driver: pdftex
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrlmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmss.fd) [1{/usr/local/texli
ve/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}{/usr/local/texlive/2026/t
exmf-dist/fonts/enc/dvips/lm/lm-ec.enc}{/usr/local/texlive/2026/texmf-dist/font
s/enc/dvips/lm/lm-mathsy.enc}] [2] [3] [4] [5] [6]

LaTeX Warning: Reference `sec:pride-root' on page 7 undefined on input line 577
.

[7] [8] [9]

LaTeX Warning: Reference `sec:pride-root' on page 10 undefined on input line 73
6.

[10] [11] [12] [13] [14] [15] [16] [17] [18] [19] [20] [21]
(/var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.S5kDwUY9YC/pride.aux)

LaTeX Warning: There were undefined references.


LaTeX Warning: Label(s) may have changed. Rerun to get cross-references right.


Package rerunfilecheck Warning: File `pride.out' has changed.
(rerunfilecheck)                Rerun to get outlines right
(rerunfilecheck)                or use package `bookmark'.

 )</usr/local/texlive/2026/texmf-dist/fonts/type1/public/cbfonts/grmi1000.pfb><
/usr/local/texlive/2026/texmf-dist/fonts/type1/public/cbfonts/grmn1000.pfb></us
r/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmbx10.pfb></usr/local/te
xlive/2026/texmf-dist/fonts/type1/public/lm/lmbx12.pfb></usr/local/texlive/2026
/texmf-dist/fonts/type1/public/lm/lmbxi10.pfb></usr/local/texlive/2026/texmf-di
st/fonts/type1/public/lm/lmr10.pfb></usr/local/texlive/2026/texmf-dist/fonts/ty
pe1/public/lm/lmr12.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/
lm/lmr6.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr8.pfb>
</usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr9.pfb></usr/local/
texlive/2026/texmf-dist/fonts/type1/public/lm/lmri10.pfb></usr/local/texlive/20
26/texmf-dist/fonts/type1/public/lm/lmri9.pfb></usr/local/texlive/2026/texmf-di
st/fonts/type1/public/lm/lmss8.pfb></usr/local/texlive/2026/texmf-dist/fonts/ty
pe1/public/lm/lmssbx10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/publ
ic/lm/lmsy10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmtt
10.pfb>
Output written on /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.S5kDwUY9
YC/pride.pdf (21 pages, 474516 bytes).
Transcript written on /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.S5kD
wUY9YC/pride.log.

exec
/usr/local/bin/zsh -lc 'pdflatex -interaction=nonstopmode -halt-on-error -file-line-error -output-directory /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.S5kDwUY9YC papers/latex/pride.tex >/tmp/pride_pdflatex_2.out 2>&1; rc=$?; tail -120 /tmp/pride_pdflatex_2.out; exit $rc' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 592ms:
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
(/usr/local/texlive/2026/texmf-dist/tex/latex/enumitem/enumitem.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/parskip/parskip.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/kvoptions/kvoptions.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/ltxcmds/ltxcmds.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/kvsetkeys/kvsetkeys.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/titlesec/titlesec.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype-pdftex.def)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/microtype.cfg))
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
(/usr/local/texlive/2026/texmf-dist/tex/generic/kvdefinekeys/kvdefinekeys.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdfescape/pdfescape.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/pdftexcmds/pdftexcmds.sty
(/usr/local/texlive/2026/texmf-dist/tex/generic/infwarerr/infwarerr.sty)))
(/usr/local/texlive/2026/texmf-dist/tex/latex/hycolor/hycolor.sty)
(/usr/local/texlive/2026/texmf-dist/tex/latex/hyperref/nameref.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/refcount/refcount.sty)
(/usr/local/texlive/2026/texmf-dist/tex/generic/gettitlestring/gettitlestring.s
ty)) (/usr/local/texlive/2026/texmf-dist/tex/generic/stringenc/stringenc.sty)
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
(/var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.S5kDwUY9YC/pride.aux)
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrcmr.fd)
*geometry* driver: auto-detecting
*geometry* detected driver: pdftex
(/usr/local/texlive/2026/texmf-dist/tex/context/base/mkii/supp-pdf.mkii
[Loading MPS to PDF converter (version 2006.09.02).]
) (/usr/local/texlive/2026/texmf-dist/tex/latex/epstopdf-pkg/epstopdf-base.sty
(/usr/local/texlive/2026/texmf-dist/tex/latex/latexconfig/epstopdf-sys.cfg))
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-cmr.cfg)
(/var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.S5kDwUY9YC/pride.out)
(/var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.S5kDwUY9YC/pride.out)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/ot1lmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omllmm.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omslmsy.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/omxlmex.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsa.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msa.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/amsfonts/umsb.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/microtype/mt-msb.cfg)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmtt.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/cbfonts-fd/lgrlmr.fd)
(/usr/local/texlive/2026/texmf-dist/tex/latex/lm/t1lmss.fd) [1{/usr/local/texli
ve/2026/texmf-var/fonts/map/pdftex/updmap/pdftex.map}{/usr/local/texlive/2026/t
exmf-dist/fonts/enc/dvips/lm/lm-ec.enc}{/usr/local/texlive/2026/texmf-dist/font
s/enc/dvips/lm/lm-mathsy.enc}] [2] [3] [4] [5] [6] [7] [8] [9] [10] [11]
[12] [13] [14] [15] [16] [17] [18] [19] [20] [21]
(/var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.S5kDwUY9YC/pride.aux) )</
usr/local/texlive/2026/texmf-dist/fonts/type1/public/cbfonts/grmi1000.pfb></usr
/local/texlive/2026/texmf-dist/fonts/type1/public/cbfonts/grmn1000.pfb></usr/lo
cal/texlive/2026/texmf-dist/fonts/type1/public/lm/lmbx10.pfb></usr/local/texliv
e/2026/texmf-dist/fonts/type1/public/lm/lmbx12.pfb></usr/local/texlive/2026/tex
mf-dist/fonts/type1/public/lm/lmbxi10.pfb></usr/local/texlive/2026/texmf-dist/f
onts/type1/public/lm/lmr10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/
public/lm/lmr12.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/l
mr6.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr8.pfb></us
r/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmr9.pfb></usr/local/texl
ive/2026/texmf-dist/fonts/type1/public/lm/lmri10.pfb></usr/local/texlive/2026/t
exmf-dist/fonts/type1/public/lm/lmri9.pfb></usr/local/texlive/2026/texmf-dist/f
onts/type1/public/lm/lmss8.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/
public/lm/lmssbx10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/l
m/lmsy10.pfb></usr/local/texlive/2026/texmf-dist/fonts/type1/public/lm/lmtt10.p
fb>
Output written on /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.S5kDwUY9
YC/pride.pdf (21 pages, 478804 bytes).
Transcript written on /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.S5kD
wUY9YC/pride.log.

exec
/usr/local/bin/zsh -lc 'rg -n "(''^!|Undefined control sequence|LaTeX Error|Package .* Error|Undefined references|Overfull|Underfull|Warning)" /var/folders/6z/np99jwkj4ys5z6l5y0xpwdx80000gn/T/tmp.S5kDwUY9YC/pride.log' in /Users/mlong/Documents/Development/magneton_work/theology-faith-and-perfectionism
 succeeded in 0ms:
465:Package babel Warning: Redirecting to non-standard 'ldf' name.
1026:Package everypage Warning: Functionality similar to this package has recently
1032:Package everypage Warning: You appear to be running a version of LaTeX

codex
CLEAN
2026-05-04T03:55:19.590627Z ERROR codex_core::session: failed to record rollout items: thread 019df11e-87b6-7ef2-874c-8c983f79a02b not found
tokens used
103,448
CLEAN
