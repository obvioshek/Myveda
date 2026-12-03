# Principles audit: one principle at a time, across the whole site

This is the working ledger for re-checking the site against every principle
the owner has set, one principle at a time. Each principle is swept across
every page, link and element before the next one starts. Principles that can
only be judged with real readers (card sorting, A/B tests, user research,
usability tests) are out of scope here; their protocols are in
[design-disciplines.md](design-disciplines.md).

## How each principle is run

1. **Define.** State the principle in a sentence, with a source that has
   been checked, and turn it into two to five tests that a page either
   passes or fails.
2. **Sweep.** Run the tests over the whole crawl (every route, all 119
   chapters, all text pages, the Hindi edition, the community pages, the
   404). The crawl records each page's title, description, headings, visible
   text, links, buttons, images and form fields. Then read the templates the
   tests can't judge by script: home, the chapter list, a chapter, a lesson,
   a text page, the glossary, practice, study tools, sign-in and the
   community.
3. **List the gaps.** Every failure, with the page and the element.
4. **Fix.** Change the code or content. A fix that changes a shared
   template fixes every page that uses it, so prefer the template.
5. **Verify.** Re-run the tests, then `npm run check:design`, `tsc`,
   `eslint`, the build and axe on the pages touched.
6. **Record.** Gaps found, fixes made, what is left and why, the commit.
   Then move to the next principle.

Status: `todo`, `sweeping`, `fixed` (all gaps closed), `partial` (gaps left,
with the reason), `n/a here` (needs real readers).

The crawl and test scripts are kept with the project files under
`principles-audit/tools/`, so the next pass can re-run them.

## The list

| # | Principle | Set | Status |
|---|---|---|---|
| 1 | Contextual relevance | Content | fixed |
| 2 | Content consistency | Content | fixed |
| 3 | Source credibility | Content | fixed |
| 4 | Actionability | Content | fixed |
| 5 | Chunking | Learning | fixed |
| 6 | Dual coding | Learning | fixed |
| 7 | Cognitive load | Learning | fixed |
| 8 | Concept mapping | Learning | fixed |
| 9 | Active recall | Learning | fixed |
| 10 | Spaced repetition | Learning | fixed |
| 11 | Progressive disclosure | Attention and layout | fixed |
| 12 | Processing fluency | Attention and layout | fixed |
| 13 | Attention | Attention and layout | fixed |
| 14 | Pre-attentive cues | Attention and layout | fixed |
| 15 | Serial position | Attention and layout | fixed |
| 16 | Isolation (Von Restorff) | Attention and layout | fixed |
| 17 | Signalling | Attention and layout | fixed |
| 18 | Redundancy | Attention and layout | fixed |
| 19 | Coherence | Attention and layout | fixed |
| 20 | Worked examples | Attention and layout | fixed |
| 21 | Six-part structure (hook, context, core, visual, summary, next step) | Structure | fixed |
| 22 | Why it matters, as a reason to read | Structure | fixed |
| 23 | Nudges | Behavioural design | fixed |
| 24 | Choice architecture | Behavioural design | fixed |
| 25 | Behavioural economics | Behavioural design | fixed |
| 26 | Norman's three levels | Emotional design | fixed |
| 27 | Microinteractions | Interaction design | fixed |
| 28 | Affordances | Interaction design | fixed |
| 29 | Signifiers | Interaction design | fixed |
| 30 | Taxonomy | Information architecture | fixed |
| 31 | Ontology | Information architecture | fixed |
| 32 | Gestalt grouping | Visual psychology | fixed |
| 33 | Figure and ground | Visual psychology | fixed |
| 34 | Visual perception (contrast, size, legibility) | Visual psychology | fixed |
| 35 | Content modelling | Content strategy | fixed |
| 36 | Editorial governance | Content strategy | fixed |
| 37 | Funnels | Conversion | fixed |
| 38 | Friction reduction | Conversion | fixed |
| 39 | Design thinking (problem framing) | Human-centred design | fixed |
| 40 | Atomic design | Design systems | fixed |
| 41 | Design tokens | Design systems | fixed |
| 42 | Component library | Design systems | fixed |
| – | Card sorting, A/B tests, user research, usability tests | Needs readers | n/a here |

## Ledger

Each entry: the definition and source, the tests, what the sweep found, what
was fixed, and what is left.

<!-- Entries are added below as each principle is run. -->

### 1. Contextual relevance

**Definition.** What a reader meets at each point serves the task they came
with at that point, and every link delivers what its words promised
("information scent": Pirolli and Card, 1999, *Information foraging*,
Psychological Review).

**Tests.** (a) Each page's title and description are its own and say what
it is for. (b) A link's words match the page it opens, or the page it opens
carries the reader's context. (c) The first screen says what the page is
for. (d) Nothing on a page is there for another page's purpose.

**Sweep.** 185 pages crawled (every route, all 119 chapters, all 21 text
pages, the Hindi edition, the 404); 1,689 link-to-page pairs compared word
by word; every page's first screen read. Community pages behind sign-in
were read from their components.

**Gaps.**
- "Ask the community about this" (492 links) and "Discuss" (620) lead a
  signed-out reader to a sign-in page that no longer mentions the concept
  they wanted to ask about.
- A unit's "Practice questions" link opens practice with the unit chosen,
  but the reader lands at the top of the page, two screens above it.
- The weekly-email and early-list pages, opened without their email link,
  said "That link has expired", which is untrue for a reader with no link.
  Both also lacked their own descriptions.
- Six descriptions ran past 160 characters (/learn at 236), so search
  results cut them mid-sentence.
- Passed: no duplicate titles except one page's query variants
  (/learn/practice?unit=), one h1 per page, no vague or empty link text.

**Fixes.**
- Sign-in now says "Once you’re in, your question about *the concept*
  opens ready to write" when the reader came from one of those links
  (`peekAsk` in components/learn/ask.ts; SignInForm).
- A unit link to practice scrolls to that unit's practice.
- The two email pages say "This page opens from an email" when there is no
  link, and what to do instead; each has its own description.
- The six descriptions are 160 characters or fewer.

**Left.** None found.

**Status.** fixed.

### 2. Content consistency

**Definition.** The same thing has the same name, form and number wherever
it appears, so a reader never wonders whether two labels mean two things
(Nielsen, 1994, "Consistency and standards", one of the ten usability
heuristics; the README's "Words, seen as groups" applies it to copy).

**Tests.** (a) One spelling system (British). (b) Each page's menu label is
its eyebrow. (c) Every link to a page names it as that page names itself.
(d) Counts and durations agree everywhere and are written the same way.
(e) The house vocabulary holds: *concept*, *done*, *Choose*, *Start*,
*Continue*, *the classical texts*. (f) Each unit has one name in each role.

**Sweep.** Every page's text, links and buttons: spelling pairs (12),
menu label against eyebrow (23 links), every wording used to link to each
of the 18 main pages, every count claim (chapters, concepts, questions,
terms, passages, texts, formulas), every stated duration, the house words.

**Gaps.**
- The level check is "about 20 minutes" on its own page (40 questions) but
  "A 10-minute check" in the menu's search line and on the home page.
- The glossary count was printed "1475" in four places, while every other
  count over 999 has a comma ("1,481 questions").
- "All study tools" in the menu opened a page whose eyebrow said "Study
  tools".
- The home page said "Pick the one you believe" and "Pick a theme"; the
  house word for a choice is *Choose*.
- Units have a full and a short name (Unit 8: "Business Statistics and
  Operations Management" and "Statistics and Operations"). Their use was
  systematic, full name heading the unit and short name elsewhere, but the
  rule was written nowhere.
- Passed: British spelling throughout (American forms only in proper names:
  World Trade Organization, *Administrative Behavior*); menu labels match
  eyebrows on 19 of 21 pages (the other two are the home page and the
  dated weekly page); "lesson" never appears as the interface's word; every
  count of chapters (119), concepts (492), questions (1,481), texts (21)
  and passages (299) agrees.

**Fixes.**
- The level check is a 20-minute check everywhere, and the build stops if
  the menu or home page disagrees with the check's own length.
- Glossary counts use `toLocaleString("en-IN")` (1,475), including the
  search's "x of y terms".
- The study tools eyebrow reads "All study tools".
- "Choose the one you believe", "Choose a theme".
- README: the unit-name rule, the comma rule for counts, and the corrected
  level-check rule.

**Left.** None found.

**Status.** fixed.

### 3. Source credibility

**Definition.** A reader can see where each claim comes from and check it:
quotations name their author, passages give a reference that finds them in
an edition, claims about real organisations rest on something checkable,
and the site says who stands behind it and how mistakes are fixed (Fogg et
al., 2003, "How do users evaluate the credibility of Web sites?", DUX
proceedings, found that readers judge credibility largely by such cues).

**Tests.** (a) Every passage has a reference and a mark (documented or
interpretive). (b) Every text page says where to read the text, or that
there is no checked edition. (c) A quoted definition names its author.
(d) Figures and claims about real organisations name a source or are
framed as illustration. (e) No appeal to unnamed authorities for facts.
(f) The site shows corrections, a contact, and how reports are handled.

**Sweep.** All 21 text pages; all 460 formal definitions; every sentence in
the chapter data with a dated figure; every "study notes", "research
shows", "many textbooks" phrase; every outside link (13, to 7 sites:
sacred-texts.com, Project Gutenberg, Standard Ebooks, IIT Kanpur's Gita
Supersite, Columbia's Pritchett pages, SuttaCentral, PubMed); the home
page's "Can I trust what I read here?", the corrections page, the footer.

**Gaps.**
- Four text pages (Udānavarga, Raghuvaṃśa, Rahīm, Nārāyaṇa Guru) said
  nothing about where to read the text, so a reader couldn't tell whether
  an edition existed or had simply been left out.
- Entrepreneurship (unit 10) credited five company examples to "study
  notes", three of them vague (Infosys "innovation labs", SAP Labs India,
  Hindustan Unilever "hubs") and none checkable from the page.
- Passed: 460 formal definitions; the 186 that name a source do so by
  author, and the 274 that don't are the site's own wording in the exam
  register (the "plain words / formal definition" pair the style guide
  asks for), none in quotation marks. "Many textbooks" and "some study
  notes" appear only where the text is contrasting a named source (Kotler,
  Aaker) with common variants. "Research shows" appears only inside
  invented examples. Outside links go to public-domain editions or
  university and government sites.

**Fixes.**
- Every text page now has its "Read it in full" section; where no edition
  has been checked it says so and tells the reader to find the passage by
  its reference in an edition they trust.
- The intrapreneurship examples are cut to the two that are well
  documented (ITC's e-Choupal, begun 2000; Google's "20% time").

**Left.** Chapters carry no "last reviewed" date. A date is only honest
after a real review, so it waits for one (the `reviewed` field proposed in
design-disciplines.md).

**Status.** fixed, with one item waiting on a human review.

### 4. Actionability

**Definition.** Every page, section and empty state leaves the reader with
something to do next, and every control says what it does. Norman's "gulf
of execution" (Norman, 2013, *The Design of Everyday Things*, revised
edition, ch. 2) is the distance between what a reader wants and the action
the interface offers; a page that ends without a next step, or a control
named by a noun, widens it.

**Tests.** (a) The end of each page's main content offers a next step.
(b) Every action button begins with a verb; buttons that are choices name
the choice. (c) Every empty state says how to fill it and links there.
(d) Each concept ends in a next step.

**Sweep.** The last link, button and text of the main content on 31
templates (`ends.cjs`); every distinct button label on the site (280
labels, outside chapter answers); every empty-state message in the
learning site and the community (21, the community read from source).

**Gaps.**
- The revision notes and the map of the chapters ended on content, with
  nothing after it.
- The revision pack, which can run to hundreds of printed pages, had its
  print button only at the top.
- Progress: "Where you're weakest", when empty, said to answer questions
  "in practice" without linking there.
- Community: the following feed, when empty, and an empty reading history
  ended without a way on.
- Passed: every action button starts with a verb (Copy, Share, Mark as
  done, Start, Send, Open, Make, Add, Save, Print, Report); the noun
  buttons are choices (units, themes, answer options, filters), which name
  the choice. Every concept ends with "Next" to the following concept, and
  the last with the chapter's next step. The quiz, plan, practice and
  search empty states each name the action.

**Fixes.**
- Revision notes end with "Test yourself in practice"; the map ends by
  pointing to the foundational chapters and to the study plan.
- The pack has a second print button at its end (not printed).
- "practice" in the weak-spots empty state is a link.
- The empty following feed links to Discover; an empty reading history
  says what will appear and links to Discover.

**Left.** None found.

**Status.** fixed.

### 5. Chunking

**Definition.** Working memory holds only a few units at once, about four
(Cowan, 2001, "The magical number 4 in short-term memory", Behavioral and
Brain Sciences 24(1)), though grouping lets each unit carry more (Miller,
1956, "The magical number seven, plus or minus two", Psychological Review
63(2)). So content comes in groups a reader can hold: one idea a
paragraph, parallel items as a list, long lists in labelled groups.

**Tests.** (a) A paragraph holds one idea: at most about six sentences and
100 words, except formal definitions, which are one unit. (b) A sequence of
parallel steps or options is a list, not a run of sentences. (c) A list or
menu group has at most nine items; longer sets are grouped under labels.
(d) A chapter has at most nine concepts, and a concept's main text
(outside "Go deeper") reads in one sitting. (e) Each group on a page has a
heading a screen reader can find.

**Sweep.** Every paragraph, list and table in the 492 concepts (5,665
paragraphs, 178 lists, 682 tables); the menu's three groups; the chapter
index's unit and sub-unit groups; the headings of every long page.
Medians: 34 words and 3 sentences a paragraph, 4 items a list, 4 concepts
a chapter, 491 words a concept outside "Go deeper".

**Gaps.**
- Nine step sequences or option sets were written as runs of sentences:
  HRM's six operative functions, two career-planning processes, JIT
  purchasing, market logistics planning, the green-HRM decision's three
  options, the 7S illustration, a job-sequencing worked example's steps,
  and the last steps of selection.
- Ten paragraphs ran past 100 words by holding two ideas (the Code on
  Wages after the pay split, the labour codes after the 1926 Act, the old
  AS changes after the Ind AS changes, IMF lending after its governance,
  sampling steps after the population terms, the labour variance after
  the material one, mix and yield's answer after its data, two new
  sequencing rules after a worked example, the plant option after
  licensing, Merrick after Taylor). The grouped-data example held mean,
  median, mode and a check in one paragraph.
- The study tools page and the chapter index labelled their tool groups
  with styled text, not headings, so the groups could not be reached by
  heading.
- Passed: every list has nine items or fewer; menu groups have 7, 7 and 5
  links; units with many chapters are split into sub-units of at most
  seven; chapters have four concepts at the median and nine at most; the
  glossary is grouped A to Z and long pages by unit and chapter. The
  longest concept (theories of wage determination, about 1,000 words
  outside "Go deeper") is mostly a seven-row table, one row per theory,
  which is already chunked.

**Fixes.**
- The nine sequences are numbered or bulleted lists; the grouped-data
  example lists its four results.
- The ten two-idea paragraphs are split where the idea changes.
- Tool-group labels are headings (h2 on the study tools page, h3 under
  "More ways to study").

**Left.** One "Don't confuse" note in human resource planning is 117
words; it compares two lists and reads as one point, so it stays whole.

**Status.** fixed.

### 6. Dual coding

**Definition.** Words and pictures are held in two linked memory codes, so
an idea given in both is easier to recall than one given in words alone
(Paivio, 1986, *Mental Representations: A Dual Coding Approach*, Oxford
University Press). People learn better from words with a relevant picture
than from words alone, and when the picture sits next to the words that
explain it (Mayer, 2009, *Multimedia Learning*, 2nd ed., Cambridge
University Press: the multimedia and spatial contiguity principles).

**Tests.** (a) Every concept has a visual that carries its structure: a
table for comparisons, a figure for a sequence, a cycle, a shape over time
or a part-whole split. (b) Each figure sits beside the paragraph it
illustrates and has a caption that says what to see in it. (c) Each figure
has a text alternative: a labelled image, or one hidden inside a labelled
wrapper. (d) Figures read in both themes. (e) A figure adds a picture of
the idea, not decoration.

**Sweep.** All 492 concepts, their 195 inline figures and 682 tables; every
image on the 185 crawled pages.

**Gaps.**
- Twelve concepts had no visual at all: what a decision rests on, what
  makes demand elastic, using elasticity in decisions, the cardinal and
  the ordinal approaches to utility, the socio-technical approach, group
  dynamics, the meaning of strategic HRM (a chain written as arrows in
  text), the limits of green HRM, operating profit and ROCE, dividend
  discount models, and range and quartile deviation.
- Four concepts whose structure is a sequence or a comparison of amounts
  were shown only as a table: Tuckman's stages, the SCOR processes of a
  supply chain, the life-cycle cost of two machines, and Vernon's product
  life cycle in trade.
- Passed: every figure has a caption and a text alternative; every image
  on the crawled pages has alternative text or a label; figures use the
  house colours, which switch in the dark theme.

**Fixes.**
- Sixteen figures, each placed next to the paragraph it pictures, with a
  caption that states the point and uses the chapter's own example and
  numbers (the chai stall's ₹2,160 against ₹2,000; Kaveri's ₹100 of sales;
  the dividend falling in present value from ₹3.57 to ₹2.77; machines X
  and Y at ₹15.07 and ₹16.17 lakh in today's money). The strategic HRM
  chain replaces its text arrows.
- Every concept now has a visual: 492 of 492.

**Left.** None for this principle. Tables remain the visual for
comparisons, which is what they show best.

**Status.** fixed.

### 7. Cognitive load

**Definition.** Working memory holds only a few new items at once. Load
that does not serve the idea being learned, such as an unexplained
abbreviation, a long sentence or a reference the reader must hunt for,
takes capacity away from the idea itself (Sweller, J., 1988, "Cognitive
load during problem solving: Effects on learning", *Cognitive Science*
12(2), 257–285).

**Tests.** (a) Every abbreviation is spelled out at its first use in a
chapter, unless the glossary defines it or it is in everyday use. (b) An
"In plain words" sentence stays under about 35 words, and a narrative
sentence under about 50. (c) Every symbol in an equation is explained in
the equation's own concept. (d) A reference to another chapter or concept
is a link, not an instruction to go and find it. Formal definitions are
exempt from (b), because they are read as one unit beside their plain
version (see principle 5).

**Sweep.** All 492 concepts: every abbreviation against the glossary and
the text before and after its first use, every sentence by length, 38
equations against the symbols explained around them, and every phrase
that points to another chapter or to "later in this chapter".

**Gaps.**
- Forty abbreviations used before or without their expansion, among them
  ITIs, GST, OPEC, NNP and NDP, CPI and WPI, SEBI in four chapters, SHGs,
  CRM, MRP, FIFO and LIFO, FEMA, and the symbols of the cost variances
  (SQ, SP, AQ, AP, SH, SR, AH, AR, RSQ).
- Fourteen sentences too long to hold at once: nine "In plain words"
  sentences (geometric and harmonic mean, final accounts, year-end
  adjustments, life-cycle costing, sources of finance, capital structure
  theories, NPV, derivatives, options) and five narrative ones.
- Three equations whose symbols were not stated in words: the standard
  error of the mean, the proportionate method of elasticity, and the law
  of equi-marginal utility.
- Four cross-references written as plain text: two to Human Resource
  Management, one to Compensation Management, one to "later in this
  chapter" in International Financial Management.
- Passed: the other 35 equations define their symbols in the formal
  definition or the worked example beside them.

**Fixes.**
- Each abbreviation is spelled out at its first use; the variance strip
  gains a sentence that says each formula in words.
- Each long sentence is split into two or three, keeping every fact.
- A one-line "Here…" note after each of the three equations names its
  symbols.
- The four references are now links, styled as plain underlined links so
  they read differently from glossary terms (dotted underline). The
  in-chapter link opens the concept it names.

**Left.** None for this principle.

**Status.** fixed.

### 8. Concept mapping

**Definition.** A concept map shows concepts joined by labelled links, so
that each link reads as a statement ("the normal distribution is fixed by
a mean and a standard deviation"). Meaningful learning ties a new concept
to ones the learner already holds, and a map makes those ties visible
(Novak, J. D. and Gowin, D. B., 1984, *Learning How to Learn*, Cambridge
University Press).

**Tests.** (a) Every chapter is joined to at least one other. (b) Each
link says how the two relate, not only that they do. (c) Where the text
names another chapter, the name is a link, and it points to the right
place (the right unit, the right chapter). (d) The map, the chapter's own
"How this chapter connects" section and the text agree.

**Sweep.** The 119 chapters and the 107 links of the map as it stood; all
61 "Links." paragraphs and every other sentence that names a chapter.

**Gaps.**
- 31 of 119 chapters had no link at all, among them all of statistics
  but sampling, PERT and CPM, derivatives, dividend decisions and most of
  entrepreneurship. The map counted a link only when two glossary terms
  were shared, which misses links such as dispersion to central tendency.
- No link on the map said how two chapters relate: the map showed a count
  of shared terms.
- The "Links." paragraphs named 86 chapters in plain text, none as a link,
  and the map ignored them.
- Six of those pointers named the wrong unit or chapter: Human resource
  management and Training (Unit 3, not 2), Employee engagement (Unit 3),
  the recruitment and training chapters (Unit 3), Workforce diversity and
  Interpersonal behaviour (Unit 2, not "this unit"), and Taylor's piece
  rate (Theories of Management, not Organisational Behaviour).

**Fixes.**
- The 86 names are now links, and the six pointers are corrected.
- Nineteen new "Links." paragraphs join the chapters left out, each
  stating a relation the two chapters' own text supports (for example,
  "The divisor σ ÷ √n in the Z statistic is the standard error of the
  mean"). One plain reference in Business Plan became a link.
- The map and each chapter page now count a link named in the text, and
  label every link with the sentence that names it, or else with the
  shared terms. The later chapter in the syllabus is taken to build on the
  earlier one.
- Result: 195 links, 110 of them labelled with a sentence; no chapter is
  left out.

**Left.** Twenty chapters have a single link. Each is real, and more
would be invented rather than found in the text.

**Status.** fixed.

### 9. Active recall

**Definition.** Retrieving an answer from memory strengthens it more than
reading it again, and the gain grows with the delay before the final test
(Roediger, H. L. and Karpicke, J. D., 2006, "Test-enhanced learning:
Taking memory tests improves long-term retention", *Psychological
Science* 17(3), 249–255). A test helps only if the answer has to be
retrieved: if the right choice can be spotted by its form, the reader
recognises rather than recalls. Item writers therefore keep the choices
about equal in length (Haladyna, T. M., Downing, S. M. and Rodriguez,
M. C., 2002, "A review of multiple-choice item-writing guidelines for
classroom assessment", *Applied Measurement in Education* 15(3),
309–333).

**Tests.** (a) Every concept asks the reader to retrieve, not only read.
(b) Feedback follows each answer and says why. (c) No choice gives itself
away by its form: length, a hedge such as "About", or an "all of the
above". (d) The right answer sits in each position about equally often.
(e) The site offers free recall, not only recognition.

**Sweep.** All 492 concepts and their 1,481 questions; the Practice page's
term cards and blank-page recall; the lesson's "Before you read" question
and reflection note.

**Gaps.**
- Every concept has three or four questions with feedback and a reason,
  wrong answers feed the review list, positions are balanced (351, 383,
  373, 374), and there is no "all/none of the above". These pass.
- The right answer was the uniquely longest choice in 613 of 1,481
  questions (41%, against about 25% by chance). In 169 it was more than
  1.5 times the longest wrong choice, in 46 more than twice, and in seven
  more than three times ("MVP (minimum viable product)" against "ETL",
  "SDR" and "EIS"). Some numeric answers alone carried "About".
- The checks inside a lesson were recognition only: the choices showed
  with the question, so the answer was never retrieved before it was seen.

**Fixes.**
- 166 questions rewritten so the choices are comparable: wrong choices
  given the same detail as the right one (for example, each network in
  "All-channel (everyone talks to everyone)" now carries its own gloss),
  over-long right answers tightened, "About" dropped from numeric answers.
  The question wording, and so each question's saved progress, is
  unchanged, and every explanation still matches its choices.
- Result: more than 1.5 times longer, 169 to 6; more than twice, 46 to 0;
  uniquely longest, 41% to 39%. The six left are short labels (BCG cells,
  intrapreneur roles, staffing steps) where any gloss would give the
  answer away.
- A setting under "Check yourself", "Answer from memory first", hides the
  choices behind "Show the choices" until the reader has an answer in
  mind. It is off by default, stays on the device, and printed pages
  still show every choice.

**Left.** The right answer is still the uniquely longest in 39% of
questions, mostly by a few characters; that margin is a weak cue, and
fixing it would mean rewriting most of the bank. Questions remain
multiple choice: typed answers would need marking the site cannot do
reliably.

**Status.** fixed.

### 10. Spaced repetition

**Definition.** Study spread over time is retained longer than the same
study massed together, and the best gap grows with how long the material
must be kept (Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. and
Rohrer, D., 2006, "Distributed practice in verbal recall tasks: A review
and quantitative synthesis", *Psychological Bulletin* 132(3), 354–380).
Spacing works through retrieval: in one study, items dropped from testing
once they had been recalled were remembered a week later about 36% of the
time, against about 80% when testing went on (Karpicke, J. D. and
Roediger, H. L., 2008, "The critical importance of retrieval for
learning", *Science* 319(5865), 966–968).

**Tests.** (a) Missed material comes back after a gap, and the gap widens
with each success. (b) Material learned correctly also comes back at
least once after a gap. (c) The reader can see what is due, wherever they
are on the site. (d) Every page that describes the schedule describes the
same one.

**Sweep.** The review list and its schedule; every place that shows or
describes it (the Practice page, the header badge, the "Due for review"
band, the overview, the planner, the home page diagram, the chapter, start
and revision pages, the privacy page); term cards and blank-page recall.

**Gaps.**
- The schedule passes: a missed question comes back the next day, then
  after 3, 7 and 21 days, and a miss starts it over. Term cards and recall
  join the same list. The due count shows in the header on every page.
- A concept answered right the first time never came back. A reader who
  finished a chapter without a slip had nothing to review, which is the
  case the 2008 study found weakest.
- The "Due for review" band called every due item "questions you missed
  before", and the Practice page said the list held only what was missed.

**Fixes.**
- The last check of each concept, usually the applied one, now joins the
  list when answered right the first time, at the 3-day step, and moves
  on to 7 and 21 days like any other. The line under the answer says so.
  One question per concept keeps the load light: a nine-concept chapter
  adds nine reviews three days later.
- The band now reads "questions to recall again", and the Practice page,
  its "How the spacing works" note and the privacy page say what joins
  the list.

**Left.** The list lives on the device, so no reminder can be sent when
items fall due; the transfer code carries it to another device.

**Status.** fixed.

### 11. Progressive disclosure

**Definition.** Show the few things most readers need first, and keep the
rest one clear step away. Nielsen, J. (2006), "Progressive disclosure",
Nielsen Norman Group, 3 December 2006, sets three conditions: what readers
frequently need must be up front; the control that reveals the rest must
be labelled so readers know what they will find ("strong information
scent"); and designs that go beyond two levels of disclosure "typically
have low usability". It adds that whatever appears on the first view tells
readers it is important.

**Tests.** (a) No template goes beyond two levels of disclosure. (b) Every
control that reveals content names what it reveals and shows whether it is
open. (c) What is shown first is what most readers need, and what is
folded does not tilt the meaning (a fold must not hide one side of a
comparison). (d) Folded content stays reachable: by keyboard, by the
browser's find-in-page, by a link to a passage, and in print.

**Sweep.** Every `<details>` and every button with `aria-expanded` in the
site (23 controls on a chapter page, 13 on the chapter list, 12 on the home
page, 4 on Practice, plus the community menus), measured in the rendered
pages at 1280 and 390 pixels: nesting depth, label, open/closed sign,
position on the page, print and find behaviour.

**Gaps.**
- (a) passes: the deepest nesting anywhere is two (a concept, then its
  "Go deeper" or a term in the contents panel).
- (d) failed on every chapter page. A closed concept's body was made
  `inert`, which also takes it out of the browser's find-in-page and out of
  links that point at a passage. Across 119 chapters, the text of every
  concept not yet opened could not be found with Ctrl+F.
- (c) failed on the home page's classical-texts cards: "What it adds" was
  shown and "Where they differ" was folded, so the first view gave only
  the side that agrees.
- (b) failed in three places. Practice's "More options" did not say what
  it held. The profile menu was named only "More". On phone widths the
  "+" sign of the chapter's "How they are marked" fold wrapped onto a line
  of its own, away from the words it belongs to.

**Fixes.**
- A closed concept's body is now hidden "until found". The browser's find
  and passage links reach the text and open the concept on the match;
  keyboard focus still skips closed concepts (checked: no tab stop inside a
  closed body in 60 presses); answers inside stay hidden until a choice is
  made; print shows every concept.
- The classical-texts cards show "What it adds" and "Where they differ"
  together.
- Practice's fold is now "Timed test and chapter filters" ("Chapter
  filters" for terms); the profile menu is "Mute, block or report"; the
  legend's sign sits after its label.

**Left.** The glossary is one long page (about 51,000 pixels on a laptop).
It is a reference with a search box and an A to Z index, and folding it
would take it out of find-in-page, so it stays open. On phones the chapter
opening (why it matters, the list of concepts, the reading time) puts the
"Start with the first concept" button just below the first screen; it was
kept because that list is the chapter's advance organiser (principle 8).

**Status.** fixed.

### 12. Processing fluency

**Definition.** Text that is easy to perceive is read with less effort and
judged more favourably. Reber, R., Schwarz, N. and Winkielman, P. (2004),
"Processing Fluency and Aesthetic Pleasure: Is Beauty in the Perceiver's
Processing Experience?", *Personality and Social Psychology Review* 8(4),
364–382, describe "a common experience of processing ease or 'fluency'"
(p. 366) and report that "high fluency is subjectively experienced as
positive". For running text the measurable conditions come from WCAG 2.2,
Success Criterion 1.4.8 Visual Presentation (AAA): "Width is no more than
80 characters or glyphs", "Text is not justified", and "Line spacing
(leading) is at least space-and-a-half within paragraphs".

**Tests.** (a) Lines of running text hold at most 80 characters, with about
75 as the target. (b) Line spacing is at least 1.5 for any block of three
lines or more. (c) Reading text is at least 16 pixels. (d) No justified
text, no runs of capitals over 40 characters, and no italic passages over
120 characters.

**Sweep.** Every text block on 178 pages (every chapter with all concepts
opened, the glossary, the texts, practice, the study tools, the Hindi
pages, the legal pages), measured in a browser at 1280 and at 390 pixels
wide: about 21,770 blocks at each width. Line length was measured from the
rendered width of each line and the font's average character width, not
from the CSS value.

**Gaps.**
- (a) failed widely on laptops. The reading width was set in `ch` units,
  but one `ch` in this typeface is about 0.57 em, while the average
  character is about 0.43 em. A width of "68ch" therefore held about 90
  characters. 5,871 blocks ran past 80 characters; the median line was 81
  characters.
- (a) also failed in rows that let the text column stretch: the chapter
  summary, the timeline of texts, the practice questions, the weekly
  archive and the tips.
- (b) failed once: the home page's reflection question was set at 1.25.
- (c) and (d) passed for reading text. Text under 16 pixels is limited to
  the revision pack, fine print, figure captions and table cells.

**Fixes.**
- Every reading width of 56 `ch` or more was converted to `em` (41 rules),
  with running text capped at 32 em, about 72 characters.
- The stretching columns in the chapter summary, the timeline, the practice
  questions, the weekly archive, the tips and the answer panels are capped
  at the same 32 em.
- Long answers, glossary rows and lesson notes were moved to the body size
  with a line height of 26 pixels.
- The reflection question's leading is now 1.35, as display text.

After the fixes the median line is 66 characters (90th percentile 74) on a
laptop and 43 on a phone; no line of running text on a phone passes 80.

**Left.**
- The remaining blocks the scan flags on a laptop are rows whose text sits
  in a capped child next to a heading or button (the scan measures the
  whole row), or Hindi text, where the count is of code points rather than
  glyphs.
- Table cells in the reading guide (about 93 characters) and a few lesson
  tables run past 80; tables are scanned in columns, not read as lines, so
  they were left.
- The revision pack keeps 14 to 15 pixel text because it is laid out for
  print; fine print and captions stay at 14 pixels.

**Status.** fixed.

### 13. Attention

**Definition.** A reader's attention is the scarce resource a page spends.
Simon, H. A. (1971), "Designing Organizations for an Information-Rich
World", in M. Greenberger (ed.), *Computers, Communications, and the Public
Interest*, Baltimore: The Johns Hopkins Press: "What information consumes
is rather obvious: it consumes the attention of its recipients. Hence a
wealth of information creates a poverty of attention and a need to
allocate that attention efficiently" (pp. 40–41). On the web that
attention falls mostly at the top of the page. Fessenden, T. (2018),
"Scrolling and Attention", Nielsen Norman Group, 15 April 2018, found that
"users spent about 57% of their page-viewing time above the fold" and that
"74% of the viewing time was spent in the first two screenfuls", and
advises: "Reserve the top of the page for high-priority content" and "Keep
major CTAs above the fold."

**Tests.** (a) The first screen (1280 by 800 on a laptop, 390 by 844 on a
phone) shows what the page is: its heading and the start of its text.
(b) The first screen holds at most one action in the page's strongest
style, the red fill, and it is the page's main action. (c) Nothing pulls
attention unasked: no autoplaying media, no animation that runs longer than
five seconds, no pop-up or dialog on arrival, no attention counts.
(d) Where a page offers several things to do, what can be done now comes
first.

**Sweep.** 178 pages at both sizes, measured in a browser after load: the
position of the heading and first paragraph, every control filled in the
red accent and where it sits, every running animation, autoplaying media,
open dialogs, fixed and sticky elements, and badges or counts. The first
screens of the home page, the chapter list, a chapter, a text, the
glossary, practice, the study tools and sign-in were read by eye.

**Gaps.**
- (a) passed on every page at both sizes.
- (b) failed on 124 pages on a laptop and 88 on a phone. The header's
  "Sign in" was filled red on every page, so each first screen offered two
  red actions ("Sign in" and "Start with the first concept" on every
  chapter, "Sign in" and "Start reading, free" on the home page). On the
  chapter list, the glossary and the texts, signing in was the only red
  action, though reading needs no account.
- (c) passed: no autoplay, no long or endless animation, no dialog on
  arrival; the to-top button and the confirmation toast stay hidden until
  they are needed; the only counts are the passage counts on the texts.
- (d) failed on Practice. A new reader first met "Nothing to review yet."
  and an open explanation of spacing; the mixed questions, the one thing
  they could start, sat below it (off the first screen on a phone).

**Fixes.**
- The header's "Sign in" is now an ink button, still the last item in the
  header, so the red fill marks only the page's own main action.
- Practice puts the mixed questions first while nothing is due, and the
  review first when something is (the order changes in the page itself, so
  headings and keyboard order follow what is seen).

**Left.** On a phone, 33 chapters whose "Why it matters" runs long place
"Start with the first concept" just below the first screen; the list of
concepts above it links to each one, and it was kept for principle 8.
Each concept ends with a red "Mark as done"; they sit a screen or more
apart, so no screen shows two.

**Status.** fixed.

### 14. Pre-attentive cues

**Definition.** Some visual properties, such as a distinct hue, are seen
before attention is directed. Healey, C. G. and Enns, J. T. (2012),
"Attention and Visual Memory in Visualization and Computer Graphics", *IEEE
Transactions on Visualization and Computer Graphics* 18(7), from p. 1170
(doi:10.1109/TVCG.2011.127): "A target defined by a unique visual
property—a red hue in Figs. 1a and 1b, or a curved form in Figs. 1c and
1d—allows it to 'pop out' of a display", so that "it can be easily
detected, regardless of the number of distractors" (p. 1170). The effect
weakens when the target is like what surrounds it: "as T-N similarity
increases, search efficiency decreases and search time increases"
(p. 1173), and "when a target is defined by the joint presence of two or
more visual properties, it often cannot be found preattentively"
(p. 1170).

**Tests.** (a) Each strong cue keeps one meaning across the site. Red text
means "this can be pressed", with two kinds of exception that differ in
shape as well as hue: small capital labels, and the second line of a page
title. (b) Red plain text (not a link or button) stays a small share of
any page: under 5 per cent at the median and under 10 per cent at the
worst. (c) A link inside running text is marked by more than colour
(an underline), and a standalone link carries an arrow. (d) A state the
reader must notice (a wrong answer, a warning) is marked by more than one
property.

**Sweep.** Every visible run of text on 178 pages at 1280 pixels: its
colour, weight and the element that holds it; every element with a red
background; and every link inside a paragraph, list item, definition, table
cell or caption, checked for an underline, border or weight change.

**Gaps.**
- (a) and (b) failed on the classical-text pages and the revision sheets.
  The original-language lines of each passage (Tamil, Sanskrit, Pali and
  their transliteration), the classical side of each pairing in its
  heading, the original-script names in the timeline and the reading guide,
  and the "Remember" line on every revision card were set in red, though
  none can be pressed. Red plain text reached 26 per cent of the Tirukkuṟaḷ
  page (35 per cent counting links) and 16 to 18 per cent of the other
  text pages, so the red "Read it in its chapter" link on each passage no
  longer stood out from the red around it.
- (c) passed. The 732 links the script flagged were, on inspection, whole
  rows or cards (the row is the link) and standalone "go" links that carry
  an arrow; links inside sentences are underlined.
- (d) passed: a wrong answer has a red border, a tinted fill and its
  message; warnings have a thick left rule, a fill and a label.

**Fixes.** The original-language lines, the classical side of each
pairing, the original-script names and the revision cards' "Remember"
lines are now ink (the transliteration is in the body grey). They remain
distinct by script, size and weight. Red plain text now has a median of
1.9 per cent of a page and a 90th percentile of 3.2 per cent (was 2.0 and
6.6), with a worst case of 12 per cent.

**Left.** The worst remaining pages are the Hindi glossary and the texts
list, where the red is the chapter links and passage counts of each row
(each row is a link), and the Hindi start page, whose red is its "read the
full chapter" links. Those are links, so the meaning holds. The glossary's
chapter links (1,475 on one page) stay red for the same reason.

**Status.** fixed.

### 15. Serial position

**Definition.** Of a list, people recall the first items and the last
items best and the middle worst. Murdock, B. B. (1962), "The serial
position effect of free recall", *Journal of Experimental Psychology* 64,
482–488 (reference as given in Kahana, below), measured the curve for free
recall of word lists. Kahana, M. J., "Associative retrieval processes in
free recall" (author's copy, Brandeis University; journal details not
checked here), summarises Murdock's data: "the serial position curve is
characterized by a small primacy effect, a large recency effect and a
generally flat middle region". The design rule that follows: put what
must be remembered first and last, and the detail in the middle.

**Tests.** (a) Every concept opens with its idea in one line and closes
with a line to remember. (b) Every summary that is read on its own (the
one-page summary, the revision sheets, the printed pack, the shared text)
opens with the idea, not with a date or a list of names. (c) Every chapter
and the home page end on the next step (the chapter test and what it
connects to; the closing invitation). (d) In each menu group the page
most readers want is first and the overview of the group is last.
(e) In the check questions the right answer is spread evenly across the
four positions, so position gives nothing away.

**Sweep.** All 492 concepts and 1,481 check questions from the content
files; the order of headings on the home page, the chapter list, every
chapter template, a text page, the glossary, the study tools, the start
page and the weekly page; and the three groups of the site's menu.

**Gaps.**
- (a) passed: every concept has its one-line idea at the top and its
  "Remember" line at the end.
- (b) failed for 153 concepts. Their summaries began with dates or names
  ("1920s to 1930s. Key name: Elton Mayo.") and none of their points
  stated the idea, so the revision sheets, the pack and the shared text put
  the least memorable detail in the best-remembered place.
- (c) passed: a chapter ends with its test, more for the chapter and how it
  connects; the home page ends with "Start with one idea".
- (d) failed in the Practise group: the overview, "All study tools", came
  first, and "Practice and review", the page most readers want, second.
- (e) passed: the right answers fall 351, 383, 373 and 374 times on
  positions one to four.

**Fixes.**
- The one-page summary, each revision card, each card in the printed pack
  and the shared summary text now open with the concept's one-line idea in
  semi-bold, then the points, then "Remember". This covers all 492
  concepts through the templates, without rewriting the points.
- The Practise group now opens with "Practice and review" and ends with
  "All study tools".

**Left.** The order of the points inside each summary was not changed by
script; where a summary still lists the date before the theory, the new
first line carries the idea.

**Status.** fixed.

### 16. Isolation (Von Restorff)

**Definition.** An item that differs from the items around it is
remembered and noticed better than the same item among others like it.
Schmidt, S. R. (1991), "Can we have a distinctive theory of memory?",
*Memory & Cognition* 19(6), 523–542, opens: "The unusual, bizarre, or
distinctive event seems inherently more memorable than common, everyday
occurrences. Psychologists often refer to this phenomenon as the von
Restorff (1933) effect" (p. 523). The effect is relative: "Distinctiveness
is defined relative to the immediately surrounding context" (p. 528), and
Hunt and Elliot (1980), as Schmidt reports, found that the same unusual
words were rated less distinctive when the list around them was unusual too
(p. 525). The design rule: set apart one thing per screen, and never give
every item of a set the treatment meant to set one apart.

**Tests.** (a) On each screen, count the elements set apart from the page
by an accent fill, an accent tint, a thick accent bar or a dark fill;
more than two of them competing on one screen is a gap. (b) No treatment
used to set something apart is applied to every member of a set, including
"pressed" filter chips in their default state. (c) Where red marks one item
of a sequence, the same red means the same thing elsewhere on the page.
(d) In lesson text, bold inside a sentence marks one thing, not a run of
terms (handed on to 17, signalling, where bold run-in heads are judged).

**Sweep.** A browser scan of 162 pages at desktop and phone widths (all
fixed pages, every chapter, six text pages): 324 page views, every
set-apart element recorded with its position, and screens with three or
more counted. Lesson text in all ten units for bold runs.

**Gaps.**
- (a) 288 of the 324 views have at most two set-apart elements on any
  screen. The rest were the four filter pages and the text pages.
- (b) Practice, the level check, the study planner and the printed pack
  opened with all ten unit chips pressed: ten black blocks with red
  underlines on the first screen, so the state that marks a choice marked
  nothing, and a reader who wanted one unit had to unpress nine.
- (b) On each classical text's page every passage carried the tinted quote
  box, three or four to a screen, so the tint that marks the quote on a
  chapter page stopped marking anything, and the "Read with care" note,
  which uses the same tint, lost its distinction.
- (c) passed: on the home page red marks the classical texts, in the
  heading, the fourth of the six steps ("Ancient lens") and the comparison
  cells, and the main action button.
- (d) 459 paragraphs or lists carry more than one bold run; almost all are
  term labels at the start of list items or table cells, which is
  signalling, not isolation.

**Fixes.**
- A shared unit filter (components/learn/UnitChips.tsx) now leads with an
  "All units" chip. While every unit is in, only that chip reads as
  pressed; the first unit picked starts a new selection, and clearing the
  last one returns to all. Practice, the level check, the planner and the
  pack use it, so a chosen unit is the one dark chip among outlined ones.
- On a text's own page the passages keep the accent bar but lose the tint,
  leaving "Read with care" as the one tinted box on the page.

**Left.** The text pages still show a small dark "Documented" label on
most passages; it classifies the evidence on every item, like a column in
a table, and the rarer "My view" is already set apart by its dashed box.
The pack's "Include" chips are a set of ticks that are all on by default,
which is the honest state. Sentences that bold several terms in a row go
to 17.

**Status.** fixed.

### 17. Signalling

**Definition.** Cues that add no content but point the reader to the
structure and to what matters (headings, run-in heads, bold for a key term
or result, labels on figures) improve learning. Schneider, S., Beege, M.,
Nebel, S. and Rey, G. D. (2018), "A meta-analysis of how signaling affects
learning with media", *Educational Research Review* 23, 1–24,
doi:10.1016/j.edurev.2017.11.001, pooled 103 studies with 12,201
participants. As summarised by the TUM Clearing House (Kurzreview 22, 2018;
the paper itself was not read here), signalling helped retention
(g = 0.53) and transfer (g = 0.33); cues in the text such as headings and
bold words did best (retention g = 0.71); and "Manche Hervorhebungen lenken
Lernende eher ab" (some highlights rather distract), blinking cues being
the example of no or harmful effect. The design rule: give every page a
clean outline, use the same cue for the same kind of block every time, and
keep bold for terms and results, never for decoration or motion.

**Tests.** (a) Every page has one h1 and no skipped heading levels, no
empty headings and no heading repeated in a row. (b) No stretch of running
prose longer than about 200 words goes without a heading, run-in head,
label or figure. (c) Every chapter page has its contents ("In this
chapter"), a heading per concept and a closing summary. (d) Each kind of
block in a lesson carries one run-in head, worded the same everywhere.
(e) Bold inside a sentence marks a term where it is defined, or a result;
it is not used on long phrases. (f) Every figure has a caption. (g) No
blinking or looping motion is used as a cue.

**Sweep.** A browser scan of 177 pages (every fixed page, 119 chapters,
all text pages) with every collapsed lesson opened: heading outline,
longest unmarked run of text. The lesson text of all ten units: every
paragraph, every run-in head and every bold run counted. The style sheets
for animation.

**Gaps.**
- (a) passed on all 177 pages: one h1 each, no skips, no empty or
  repeated headings.
- (b) passed in prose. The two pages over 200 words (the timeline of
  texts and the quiz maker's question list) are lists of rows, each row
  marked by its date or number.
- (c) passed: all 119 chapters have "In this chapter", a heading per
  concept and "Chapter summary".
- (d) failed for examples. The four standard heads are used consistently
  ("Where it breaks." 487 times, "Key points." 442, "A decision." 262, "In
  practice." 125), but the same kind of block was headed "An example." in
  23 places and "Example." in 10; "Worked example." in 15 and "A worked
  example." in 3; and two worked calculations were headed "Work it out.",
  which reads as an exercise for the reader.
- (e) passed: almost all multi-bold paragraphs bold defined terms in turn;
  only four bold runs of seven words or more exist, and each is a result
  or identity (an optimal job sequence, P = AR = MR = MC).
- (f) passed: 195 figures, 195 captions.
- (g) passed: the one looping animation is the loading placeholder.

**Fixes.** The example heads now read "An example." (10 changed) and
"Worked example." (3 changed); the two "Work it out." heads now read
"Worked example (an illustration).", keeping the note that the figures are
illustrative.

**Left.** A few one-off run-in heads end with a colon outside the bold
("Objectives:") rather than a full stop; they introduce lists, which is a
different job from a run-in head, and were left.

**Status.** fixed.

### 18. Redundancy

**Definition.** Saying the same thing twice, side by side, costs the
reader attention for nothing. Trypke, M., Stebner, F. and Wirth, J. (2023),
"Two types of redundancy in multimedia learning: a literature review",
*Frontiers in Psychology* 14, 1148035, doi:10.3389/fpsyg.2023.1148035
(quoted from the abstract and section 1): "According to CLT, the redundancy effect occurs when
different sources provide the same or unnecessary information", and
"processing duplicated information strains the learners’ limited cognitive
capacities". The same review separates this from content redundancy (a
summary beside its elaboration), whose effects are mixed and "affected by
learners’ prior knowledge". The design rule: on one view, never print the
same statement twice; a short gist beside a longer account may stay when
it adds a way in, and a cue meant for recall may compress what is above it.

**Tests.** (a) On a summary card, the lead line and the points do not
restate each other (80 per cent or more of one's content words found in
the other). (b) The line to remember compresses rather than copies. (c) A
figure's caption says what to read in the figure, not the sentence next to
it. (d) No sentence of eight words or more appears twice on one page.

**Sweep.** All 492 concept summaries (lead, points, line to remember), by
script. All 195 figure captions against the paragraphs on either side. A
browser scan of 177 pages (every fixed page, 119 chapters, all text pages)
with every collapsed lesson opened, listing every sentence of eight words
or more that appears more than once and where.

**Gaps.**
- (a) failed. The lead line added to the summary card under principle 15
  and one of the card's own points restated each other 271 times: the
  card opened with the idea and then said it again.
- (b) passed on intent: the line to remember shares most words with the
  lead on 65 cards and with a point on 82, but each is a mnemonic
  compression for recall, not a copy.
- (c) two captions out of 195 restate their neighbour: the unit 5 option
  profit figure repeats the worked example's strike and premiums, and the
  unit 9 import procedure caption repeated the formal definition's ending.
- (d) on the texts pages, seven quotations used by two chapters were
  printed twice, in full, one after the other (Tirukkuṟaḷ 1, Bhagavad Gītā
  1, Arthaśāstra 3, Upaniṣads 1, Ṛgveda 1). Elsewhere the only repeats are
  the chapter contents list repeating each concept's heading, which is
  navigation, and the per-passage source line and actions.

**Fixes.**
- A summary card now drops the lead when its first point already states
  the idea (92 cards), and otherwise drops later points that restate the
  lead (80 points), never leaving fewer than two points. The same rule
  drives the lesson card, its share text, the revision page and the
  revision pack (content/learn/summary-card.ts). Of the 400 leads kept,
  only 2 are fully covered by the points taken together.
- A text's page now groups passages that quote the same words: the
  quotation is printed once, beside each concept it is read against, each
  with its own tag ("Documented" or "My view") and chapter link.
- The unit 9 caption now says how to read the figure: the bill of entry
  can be filed only once the documents have been retired against payment
  or acceptance.

**Left.** The option profit caption keeps its strike and premium figures,
since the chart cannot be read without them. Five cards whose lead is
itself a list keep all their points. On the Ṛgveda page the hymn of concord
still appears twice, because the two chapters cite it with different
references (one adds 10.191.4). The source line on each applied passage
repeats the text's name by design, so each card stands alone.

**Status.** fixed.

### 19. Coherence

**Definition.** Material that is interesting but not needed for the point
competes with it; leaving it out helps. Sundararajan, N. and Adesope, O.
(2020), "Keep it Coherent: A Meta-Analysis of the Seductive Details
Effect", *Educational Psychology Review* 32(3), 707–734,
doi:10.1007/s10648-020-09522-4. The paper itself was not read here; the
publisher's page refused the fetch. As reported by Washington State
University's press release (19 March 2020), it analysed "58 studies
involving more than 7,500 students", found that those "who learned with
seductive details performed lower", defined seductive details as
"information that is interesting but irrelevant", and "supports the
coherence principle in multimedia learning which recommends that all
relevant information needs to be placed together and unnecessary
information should be excluded" (the release's paraphrase). The design
rule: every element on a page serves that page's subject; nothing is there
for decoration, filler or completeness alone.

**Tests.** (a) No decorative graphic larger than an icon that carries no
meaning. (b) No looping motion, autoplay video or sound. (c) No filler
words or marketing phrases in the site's text ("basically", "really",
"journey", "unlock", "amazing" and the like), unless the word does work in
its sentence. (d) No trivia or aside in a lesson that the concept does not
need; each lesson's opening scene poses the concept's own question. (e) No
block on a page that is empty, or that speaks to something the page does
not contain.

**Sweep.** A browser scan of 177 pages (every fixed page, 119 chapters,
all text pages) with every lesson opened: graphics, motion, sound, 34
filler words and phrases, and the order and size of every block in the
main column. The lesson text of all ten units (313,000 words) for the same
filler list and for trivia markers ("famously", "did you know", "fun
fact", "by the way" and the like). The 492 lesson openers, ranked by how
few of their words recur in the lesson, with the lowest twelve read in
full. Full-page screenshots of a chapter, read block by block.

**Gaps.**
- (a), (b) passed: no unlabelled graphic over 48 pixels on any page, no
  looping motion, no audio.
- (c) passed on reading. The filler words that occur do work ("how the
  day is actually spent" against how it is planned; "rather than"); the
  one "journey" in a pairing is the Upaniṣadic image itself.
- (d) passed. No trivia markers survive in lessons except where the word
  is the point (a brand being famous). The twelve openers least like their
  lessons in wording each set the concept's problem in a concrete case
  (the student who wants a phone she cannot afford, for demand).
- (e) failed in three places on chapter pages:
  - the note on translations explained how the Arthaśāstra, Bhagavad Gītā
    and Tirukkuṟaḷ are numbered on 100 of the 103 chapters that show it,
    though most of those chapters quote none or only one of the three;
  - the first chapter of each unit (10 pages) showed an empty box where
    the link to the previous chapter would be;
  - "More for this chapter" repeated the link to the revision sheet that
    closes the chapter summary just above it.

**Fixes.**
- The note now names only the texts the chapter quotes; a chapter that
  quotes none of the three gets the plain note (translationNote in
  content/learn/index.ts). The full note stays on the page of all
  chapters.
- The first chapter of a unit now links back to the unit's list of
  chapters in place of the empty box.
- The revision sheet link is kept once, under the chapter summary.

**Left.** The homepage's nine sections each present something the site
offers and were kept. Per-passage actions (share, discuss, report) repeat
on each passage by design, since each acts on its own passage.

**Status.** fixed.

### 20. Worked examples

**Definition.** Learners who study a problem worked through step by step,
with its answer, learn the procedure better than those who only read the
rule. Barbieri, C.A., Miller-Cotto, D., Clerjuste, S.N. and Chawla, K.
(2023), "A Meta-analysis of the Worked Examples Effect on Mathematics
Performance", *Educational Psychology Review* 35, article 11,
doi:10.1007/s10648-023-09745-1. Only the abstract was read; the full text
is behind a paywall. The abstract reports that the search "yielded 43
articles reporting on 55 studies and 181 effect sizes", that "the average
effect size of worked examples on mathematics performance outcomes was
medium with g = 0.48", that "worked examples studies that used correct
examples alone yielded larger effect sizes", and that "the inclusion of
self-explanation prompts significantly moderated the effect of examples
yielding a negative effect", so "pairing examples with self-explanation
prompts may not be a fruitful design modification". The design rule:
every concept that states a procedure or formula works it through with
figures to a stated answer; the working is correct; the reader then gets a
problem of the same kind; and no prompt to explain the steps is bolted on.

**Tests.** (a) Every concept that states a formula has a worked example in
figures with its answer stated. (b) The arithmetic of every worked example
is right, and so is every numerical claim made about it. (c) Examples are
correct ones; a wrong method shown on purpose is labelled as wrong. (d) Each
quantitative concept gives the reader a problem of the same kind after the
example, as a check question or "A decision". (e) No self-explanation
prompt ("explain each step in your own words") is attached to an example.

**Sweep.** All 492 concept blocks in the ten units: every formula line,
every table with a Formula column and every run-in example head
(54 blocks state a formula; 80 state or work one). A checker that finds
each "expression = value" and "expression ≈ value" in running text, table
cells and formula lines, and each table row whose Working cell should equal
its Result cell, and recomputes it: 381 calculations in the lessons and 268
in the working shown under check questions. Every table of figures in the
cost, variance, wage-plan, utility, BCG and SERVQUAL lessons recomputed by
hand, including the reconciliation of the four cost variances to the total.
A text search for numerical claims in words ("doubles", "twice", "four
times as much") with each one recomputed. All 1,481 check questions scanned
for numerical problems attached to the 80 quantitative concepts, and the
whole lesson text for self-explanation prompts.

**Gaps.**
- (a) passed. The first scan flagged 35 formula blocks with no worked line;
  read in full, 32 work the formula through in prose or a table (the chai
  stall's elasticity, the Pune plant's operator gap, the Walter and Gordon
  share values, the M/M/1 teller). The other three state a relation, not a
  calculation (effective demand, Lewin's B = f(P, E), the parts of SHRM).
- (b) one failure. The 649 calculations all agree; the only two the checker
  could not settle were an equation solved for an unknown and a
  multiplication split across a phrase, both right on recomputation. The
  failure was a claim in words: the queuing lesson said that at 90%
  utilisation "the wait doubles", but with the lesson's own teller
  (10 an hour) the wait goes from 24 minutes to 54, more than double.
- (c) passed. The wrong methods the lessons show (the arithmetic mean of
  growth rates, 8 − 6 as the real return) are each labelled as wrong or as
  an approximation in the same sentence.
- (d) passed. Each of the 77 quantitative concepts that calculate has at
  least one check question that asks for a calculation, or a decision to
  work; the three without one are the non-quantitative relations above.
- (e) passed. No self-explanation prompt is attached to any example.

**Fixes.** The queuing lesson now gives the figure: if arrivals rise to 9 an
hour the teller is busy 90% of the time and the average wait rises to 54
minutes (0.9 ÷ (10 − 9) = 0.9 hour), more than double.

**Left.** Worked examples carry several run-in heads ("Worked example.",
"The example worked out.", "Walter at work.", "An illustration"). The
abstract says nothing on labelling, so they were left for principle 30
(taxonomy), where the names of recurring parts are audited.

**Status.** fixed.

### 21. Six-part structure

**Definition.** Every unit of teaching moves through six parts in order: a
hook that poses a question or a concrete problem, context that says what
the idea is and where it sits, the core explanation, a visual that carries
part of the meaning, a summary, and a next step. Source: the owner's brief,
which names the six parts. No external study is claimed for this
principle; the research on the parts that have one (worked examples,
retrieval, signalling) is cited under those principles.

**Tests.** (a) Each of the 492 concepts, as the lesson card shows it, has
all six: "Before you read" and the opening scene (hook); the line under
the title and the plain-words definition, or a sentence that frames what
follows (context); the core idea and body (core); a table, diagram or
formula line (visual); the one-page summary (summary); check questions,
then the next concept or the chapter test (next step). (b) Each chapter
page has the six at chapter scale, in order. (c) Every page has a title,
a lede under it, a place in the site above the title (breadcrumb, eyebrow
or back link), and a next step in its last block. (d) A page over 2,500
words opens its long core with a summary of it.

**Sweep.** All 492 concepts read from the lesson data and the block HTML,
part by part. The chapter template read in order. A browser crawl of 177
pages recording, for each, the h1, the lede, what sits above the title,
the word count, the visuals, any summary, and the links in the last block.
The 26 concepts with no plain-words definition read from the opening
scene to the first table.

**Gaps.**
- (a) passed. All 492 have a hook, core, visual, summary and next step.
  The 26 without a plain-words definition are processes and lists that
  build on an earlier concept (the HRP process, Tuckman's stages, the
  five degrees of elasticity); each frames what follows in its opening
  scene or the sentence after it ("talent management works in five
  phases, and each phase sets up the next").
- (b) passed. Breadcrumb and scope (context), "Why it matters" (hook),
  the concepts (core, with their visuals), the chapter summary, then the
  chapter test and the next chapter (next step).
- (c) passed with three accepted exceptions: the home page, which is the
  root and needs no place above it; the privacy notice, whose lede says
  what it covers; and sign-in, whose form is the next step.
- (d) failed on the two longest text pages, the Tirukkuṟaḷ (96 passages,
  about 5,400 words) and the Bhagavad Gītā (69 passages), and the same
  shape held on the Arthaśāstra, Upaniṣads, Ṛgveda and Manusmṛti: a
  flat list ran from the first passage to the last with nothing saying
  where the passages fall or how many are documented.

**Fixes.** Every text page with ten or more passages now opens its list
with a summary: the documented-and-view meter, the count of each, and the
units the passages come from with the number from each, each unit a link
to its first passage.

**Left.** Index and tool pages (the chapter list, glossary, revision
sheets, practice) carry no diagram; a picture there would be decoration,
which principle 19 rules out, so the visual part is applied to teaching
pages only.

**Status.** fixed.

### 22. Why it matters, as a reason to read

**Definition.** Each page and each chapter opens by telling the reader what
they gain, in terms of their own work or life, so that they choose to read
on. The owner's brief: "you should be able to persuade readers to read".

**Source.** Hulleman, C. S. and Harackiewicz, J. M. (2009), "Promoting
interest and performance in high school science classes", *Science*
326(5958), 1410–1412, doi:10.1126/science.1177067. Only the abstract was
read, through the OpenEvo literature page; Science's own page was not read.
The abstract reports a randomized field experiment in which a relevance
intervention, asking students to connect the course to their own lives,
raised interest and grades for students with low expectations of success.
Nothing beyond the abstract is claimed.

**Tests.**
1. Every chapter's "Why it matters" line names a concrete gain or a concrete
   situation, not a generic phrase ("is important", "plays a key role").
2. It does not repeat the chapter's scope line.
3. It fits the 160 characters that search results and link previews show
   (the build already fails over 160).
4. Every concept opens with a scene or question (`p.why`), not a transition
   or a definition.
5. Every page's lede says what the reader gets from the page.

**Sweep.** 119 chapter lines, 492 concept openers and the ledes of 49 pages.

**Gaps.**
- Eight chapter lines stated the topic but gave no reason to care:
  correlation and regression, international trade theories, MSMEs, the
  entrepreneur, theories of entrepreneurship, the WTO, the IMF, World Bank
  and UNCTAD, and the balance of payments.
- One concept opener (cash flow statement, direct and indirect method) was a
  transition ("The investing and financing sections are simple lists…").
- Openers flagged as definition-like (33) were all scenes on reading; no
  change.
- The weekly page had no lede under its title.
- Text pages said only how many passages came from the text, with a number
  error for one ("1 passage … come from it"), and the same in their meta
  description.

**Fixes.**
- The eight chapter lines rewritten, each opening with a situation the
  chapter itself uses (₹25 lakh of advertising, Portugal's wine and cloth,
  India's 1991 borrowing, a trade deficit beside rising reserves) and then
  saying what the reader will be able to do.
- The cash flow opener now asks the question the block answers: Narmada
  Plastics made ₹2,00,000 profit, so how much cash did operations bring in?
- The weekly page gains a lede saying what each week sets side by side.
- Text page ledes now say what the page gives: the passages together, each
  with the concept it sits beside; one-passage texts are worded in the
  singular, here and in the meta description.

**Left.** Utility pages (the email and early-list confirmations) state what
they do rather than why; that is their purpose.

**Status.** fixed.

### 23. Nudges

**Definition.** A nudge is "any aspect of the choice architecture" that
"alters people's behavior in a predictable way without forbidding any
options or significantly changing their economic incentives", and "to count
as a mere nudge, the intervention must be easy and cheap to avoid"
(Thaler, R. H. and Sunstein, C. R., 2008, *Nudge: Improving Decisions About
Health, Wealth, and Happiness*, p. 6). The wording was read as quoted on the
Wikipedia page "Nudge theory"; the book itself was not read.

**Tests.**
1. Every default, preselection or suggestion on the site is shown to the
   person and can be changed in one step.
2. A default points the way most people would choose, or is left empty where
   a wrong guess would record something untrue.
3. No pressure that is not a nudge: no countdowns, scarcity, "only N left",
   pre-ticked consent or shaming opt-outs.
4. The nudges that help learning are present where the reader needs them:
   questions due for review, where to continue, the next concept.
5. No learning step is gated: the prediction question before a concept can
   be passed by.

**Sweep.** Every `useState` default, `defaultChecked`, `defaultValue` and
checkbox in the site's components (learning site and members' area); the
server actions that store a label; the interface text for urgency and
shaming phrases; the review, continue and next-step bands.

**Gaps.**
- A reply to a note or a house piece was labelled Documented, Lived, Told or
  My view by a guess from its wording, and the member could not change it.
  The label is a claim in the member's name, and the guess could be wrong.
- A quick reply from the Inbox was labelled the same way without saying so.
- "Report a problem" opened with "The answer or explanation is wrong"
  already chosen when the report came from the page footer, so a report
  could be filed under the wrong kind.

**Fixes.**
- Replies now show the four labels as buttons, with the guess marked
  "suggested from your text" until the member picks one. The server takes
  the member's choice, falls back to the guess only when none is sent, and,
  as for notes, refuses a Documented reply that does not say where it can be
  checked.
- The Inbox quick reply says it is labelled from its wording and links to
  the page to choose the label.
- With no context, "Report a problem" starts with no kind chosen; the reader
  picks one. From a question or a passage it still starts on the matching
  kind.

**Passed.** No urgency, scarcity or shaming wording in the interface; no
pre-ticked consent. Questions due for review are shown on the chapters page
and as a badge in the header, Continue on the home and chapters pages, and
the next concept at the end of each one. The "Before you read"
question can be passed by. Practice (20 questions, 60 seconds), the level
check and the pack start from sensible defaults that are shown and can be
changed.

**Left.** The homepage's example thread starts its "rests on" buttons at
Lived. It is a labelled example, not a form, so it was left.

**Status.** fixed.

### 24. Choice architecture

**Definition.** Whoever lays out the options shapes the choice. The tools
named for doing it well are "defaults, expecting error, understanding
mappings, giving feedback, structuring complex choices, and creating
incentives" (Thaler, R. H., Sunstein, C. R. and Balz, J. P., 2012, "Choice
Architecture", in E. Shafir (ed.), *The Behavioral Foundations of Public
Policy*, p. 428). Read from the Harvard Law School bibliography entry and
its abstract; the chapter itself was not read. Defaults were run under
principle 23; incentives do not apply to a free site.

**Tests.**
1. Expecting error: anything that deletes or empties asks first or can be
   undone, and states what is lost.
2. Feedback: every action says what happened, and says so truly, including
   when it fails.
3. Mappings: a choice is shown in the terms the reader weighs it by (time,
   amount, what it leaves out).
4. Structure: long sets of options (119 chapters, 1,481 questions, 1,475
   terms) are grouped, filtered or searchable.

**Sweep.** Every delete, clear, reset, remove and start-again control; every
copy and save action and its message; the choices on practice, the level
check, the study plan, the revision pack and the quiz maker; the chapter
list, glossary and quiz picker.

**Gaps.**
- Deleting a collection or a draft in the members' area happened on one tap,
  with no question and, for a draft, no message.
- "Clear the quiz" emptied a quiz of every chosen question on one tap.
- "Copy link" on a question or a post said "Link copied" even when the
  browser had refused the copy.
- Copy buttons on "Cite this page", the feed address, the quiz link and the
  quiz score went silent when a copy failed.
- Practice offered 10 to 50 questions with no sense of how long that takes.

**Fixes.**
- Collections, drafts and clearing a quiz now ask first, saying what is
  lost and, for a collection, what stays. A deleted draft confirms it.
- Copy actions say "copied" only when the copy worked; otherwise they say
  so, and where there is a box, select its text to copy by hand.
- Practice states the time under the start button: about half a minute a
  question untimed, as the level check reckons, or the exact time allowed
  in a timed test.

**Passed.** Deleting a question or a post, and clearing the review list,
already asked first. Adding a transfer code shows what it holds and merges
rather than replaces. Calculators return to the chapter's example in one
step. The study plan states minutes a day and per week; the level check
states its length. Chapters are grouped by unit, the glossary has A to Z and
a filter, and the quiz maker filters by unit and chapter.

**Left.** None.

**Status.** fixed.

### 25. Behavioural economics

**Definition.** People do not weigh choices as a neutral calculator would:
the same problem, framed in different ways, produces predictable shifts in
preference (Tversky, A. and Kahneman, D., 1981, "The framing of decisions
and the psychology of choice", *Science* 211(4481), 453–458,
doi:10.1126/science.7455683). Only the abstract was read, on PubMed; the
authors are taken from the paper's listings in search results, which the
PubMed text fetched did not show. For this site the principle means using
these tendencies in the reader's favour and never against them.

**Tests.**
1. Framing: scores and results lead with what the reader knows and what to
   do next, not with loss.
2. Social proof: no invented counts of readers, members or ratings; nothing
   that ranks people by popularity.
3. Loss aversion: no streaks or progress that is "lost" for a missed day.
4. Present bias: every entry point offers a small first step.
5. Planning fallacy and anchoring: time estimates are labelled as estimates,
   and an over-full plan is called out.

**Sweep.** The interface text of the learning site and the members' area
for streak, loss, popularity and scarcity wording; the practice, level
check and quiz results; the home page, the chapters page and Start here;
the study plan.

**Gaps.** None found.

**Passed.**
- Results state the score, the time taken, that missed questions and lucky
  guesses come back tomorrow, and which concepts to reread. The level check
  calls new ground "fine" and gives the first chapter to read, and says a
  few questions can only point the way.
- The site shows no reader counts, ratings or testimonials. In the members'
  area, "Helpful" is private to the person thanked: "There is no count."
- There are no streaks. Review is spaced by how often an answer was right,
  and nothing is taken away for a missed day.
- Small first steps: the home page's "try it" question, the five-step Start
  here, one concept at a time, and Continue.
- Reading times say they are estimates at about 200 words a minute; the
  plan keeps the last days for revision and warns when a day would need
  more than two hours.
- "I don't know" in the level check and the guess flag in practice let the
  reader say how sure they are, so a lucky answer is not counted as known.

**Left.** None.

**Status.** fixed (no change needed).

## 26. Norman's three levels (Emotional design)

**Definition.** Norman, D. A., *Emotional Design: Why We Love (or Hate)
Everyday Things* (Basic Books; 2004 per the Nielsen Norman Group page, 2003
per Wikipedia's infobox). Read: the Wikipedia article on the book and the
NN/g summary, not the book itself. Three levels of response: visceral (the
immediate reaction to look and feel), behavioural (how it works in use) and
reflective (what it means to the person over time, including self-image).

**Tests.**
- Visceral: phone-width (390 px) screenshots of the home page, a chapter and
  a text page, read for a formal, uncluttered first look.
- Behavioural: a crawl of all 177 pages at 390 px for horizontal scroll,
  elements wider than the screen, broken images, and tap targets under
  24 px that are not inline links in running text (WCAG 2.2, 2.5.8), with a
  follow-up probe for each flag.
- Reflective: whether the site says what it is for, lets a reader cite it,
  and keeps its claims checkable.

**Sweep.** 177 pages: every chapter, every text, and the static pages.

**Gaps.**
1. The home page's list of chapters (Cost Sheet and its neighbours) had
   links 23 px tall, one pixel under the 24 px target, set 8 px apart.

**Fixes.**
1. Each link in that list is now a block with 6 px of padding above and
   below, so the tap area is 35 px tall; the gap between rows went from
   8 px to 2 px, so the list grows by only a few pixels.

**Passed.**
- No page scrolls sideways at 390 px; no element overflows; no image fails.
- The 118 pages first flagged for an 18 px checkbox were false alarms: each
  box sits inside a label of 290 x 44 px or more (practice) or 318 x 66 px
  (chapter checks), and the label is the tap target.
- The screenshots show one type family, one accent, wide margins and no
  decoration for its own sake.
- Reflective: the footer on every page states the site's purpose; every
  chapter offers "Cite this page" in APA, MLA and Chicago; the corrections
  page and "Report a problem" make the site answerable for its claims.
- Axe on "/" at 1280 px light and dark and at 390 px: no violations.

**Left.** None.

**Status.** fixed.

## 27. Microinteractions (Interaction design)

**Definition.** Saffer, D., *Microinteractions: Designing with Details*
(O'Reilly Media, May 2013, ISBN 9781449342760). Read: the publisher's
landing page, not the book. A microinteraction is a contained moment built
around one task, made of four parts: a trigger that starts it, rules that
say what happens, feedback that shows the rules at work, and loops and modes
that govern what happens over time and in special states.

**Tests.**
- Trigger: every button and summary on 26 pages has an accessible name; a
  crawl recorded each control's name and toggle state.
- Rules and feedback: the crawl clicked each control that does not submit a
  form and recorded whether anything on the page changed; each control
  flagged as silent got a follow-up probe.
- Feedback on sending: every form that sends to the server was read for a
  pending state (disabled while sending, a label saying what is happening,
  aria-busy), so a second press cannot send twice.
- Modes and loops: toggles that change saved state were read for optimistic
  update, rollback on failure and an error message.

**Sweep.** 26 pages: home, every static learning page, privacy, the Hindi
pages, sign-in, one chapter and one text; every form in the code that posts
to a server action.

**Gaps.**
1. Four server-action forms (confirm or stop the weekly email, confirm or
   leave the early list, sign out, skip onboarding) showed nothing while
   sending, and a second press could send the request twice.
2. The community join and leave button had no pending state: a quick double
   press could join and then leave again.

**Fixes.**
1. A shared submit button for server-action forms. While the form sends it
   is disabled, its label says what is happening ("Confirming…",
   "Stopping…", "Removing…", "Signing out…", "Skipping…"), and it carries
   aria-busy, which the stylesheets show with a progress cursor and lower
   opacity.
2. The join and leave button is disabled while the request runs, reads
   "Joining…" or "Leaving…", and carries aria-busy.

**Passed.**
- No control without an accessible name. The crawl's nameless flags (64 on
  a chapter page, 9 on a text page, 7 on the home page) were controls inside
  closed sections; each has a name in its text or aria-label.
- Every control flagged as silent was a false alarm: "Back to top" scrolls to
  the top and moves focus to the main content (no change to the page itself);
  chips such as "All units" were already selected; "Report a problem" opens
  its dialog; a scenario option on the apply page sets aria-pressed and opens
  its answer.
- The sign-in form and the weekly sign-up already disable their button and
  say "Sending the link…" or "Signing up…" while they send.
- Follow-a-topic and the helpful and saved toggles update at once, roll back
  if the request fails, and say so in a toast.
- The toast sits in a live region; focus rings show on keyboard focus;
  transitions stop under prefers-reduced-motion.
- Axe on "/", "/learn/weekly", "/signin", "/weekly-email" and "/early-list"
  at 1280 px light and dark and at 390 px: no violations.

**Left.** The sign-in page renders without its form in this build (no
database here), so its pending state was checked in the code, not in a
browser.

**Status.** fixed.

## 28. Affordances (Interaction design)

**Definition.** The term is Gibson's (*The Senses Considered as Perceptual
Systems*, 1966; developed in *The Ecological Approach to Visual Perception*,
1979): what the environment offers an actor. Norman brought it to design in
*The Design of Everyday Things* (1988; revised and expanded edition 2013,
Basic Books per Wikipedia's reference list, which also names MIT Press in
another reference). In design use, what counts is the perceived affordance:
the actions a person can readily see are possible. Read: the Wikipedia
article "Affordance" and Norman's preface to the revised edition on jnd.org,
not the books. The preface notes that affordances confuse more than they help
on screens, which is why principle 29 (signifiers) follows.

**Tests.**
- Links in running text (inside a paragraph, list item, table cell or
  quotation, with other text around them) that are neither underlined nor
  otherwise set apart, so that colour or nothing at all marks them.
- Links, buttons and summaries whose cursor is not a pointer.
- False affordances: elements with a pointer cursor that do nothing,
  underlined text that is not a link, and button-styled elements that are not
  controls.
- Text fields and menus with no visible edge, and disabled buttons that look
  the same as working ones.
- Phone-width screenshots of every list flagged, read at rest (no hover).

**Sweep.** 178 pages: every chapter, every text, the static pages and the
Hindi pages.

**Gaps.**
1. Four lists of whole-row links showed their titles in body text colour,
   with nothing at rest to say a row could be tapped: the colour appeared
   only on hover, which a phone does not have. They were the "Uses ideas
   from" and "Used by" lists on every chapter (362 links over 118 pages), the
   earlier weeks on the weekly page, the timeline of texts, and the weeks of a
   study plan.

**Fixes.**
1. In those four lists the linked title now takes the site's link colour at
   rest, and gains an underline on hover. The row highlight on hover stays.

**Passed.**
- No false affordances: no pointer cursor on anything inert, no underlined
  text that is not a link, no button-styled element that is not a control.
- Every link, button and summary shows a pointer, except the glossary terms
  in chapter text (119), which show the help cursor and a dotted underline:
  pressing one opens a definition card, so the cursor matches the action.
- "Read it in its chapter" and the other "more" links are in the link colour,
  bold, with an arrow; the Hindi glossary's chapter links are in the link
  colour and bold.
- Every text field and menu sits in a bordered box (2 px), and menus keep the
  browser's own arrow.
- No disabled button looks like a working one.
- Axe on the weekly page, a chapter, the texts page and the plan page at
  1280 px light and dark and at 390 px: no violations, so the new link colour
  meets contrast in both themes.

**Left.** None for this principle. The glossary terms open a card but do not
tell assistive technology so; that is a signifier and goes to principle 29.

**Status.** fixed.

## 29. Signifiers (Interaction design)

**Definition.** Norman, in the preface to the revised *Design of Everyday
Things* (read on jnd.org; the book itself was not read): affordances are what
can be done, and "signifiers are signs, perceptible signals of what can be
done". The preface says the term was first introduced in *Living with
Complexity*; Wikipedia's article dates it to the 2013 revision of the book.
Where principle 28 asked whether a control looks actionable, this one asks
whether the page says *what will happen*: that a link leaves the site or opens
a new tab, that a file link downloads a file of a given kind, that a button
opens, toggles or selects something, and which item is the current one.

**Tests.** A crawl of all 178 pages at 1280 px, recording on each:
- links to another site with no visible or spoken sign that they leave;
- links that open a new tab and do not say so;
- links to files (.csv, .txt, .xml, .json, .pdf, .zip, .apkg) that do not
  name the kind of file;
- links whose whole text is vague ("here", "more", "read more", "details")
  with no label to explain them;
- buttons outside forms with no aria-expanded, aria-pressed, aria-haspopup,
  aria-checked or aria-selected, each then read by hand to see whether it
  opens, toggles or selects anything;
- navigation links to the current page with no aria-current;
- required fields with no visible mark;
- glossary terms in chapter text that open a card without saying so.

**Sweep.** 178 pages. No vague link text, no unnamed file links, no nav link
to the current page without aria-current, and every required field is the
only field in its form.

**Gaps.**
1. The 2,035 glossary terms across the chapters open a definition card in
   place, but said nothing of this to a screen reader: to it they were plain
   links to the glossary, and the card arrived unannounced.
2. The "Read it in full" links on the text pages (11, on five texts) open a
   new tab. They showed the outward arrow, but a screen reader heard only
   "opens another site", not that a new tab opens.
3. The two studies cited on the home page (Roediger and Karpicke; Cepeda and
   colleagues) link to PubMed with no sign that they leave the site.

**Fixes.**
1. Each glossary term in a chapter now carries aria-haspopup="dialog" and
   aria-expanded, which turns true while its card is open and false when it
   closes. Checked with a real click: the card opens, the term reads
   expanded, and Escape closes the card and returns focus to the term.
2. The text pages' "Read it in full" links use the site's NewTab sign (the
   outward arrow and a hidden "(opens in a new tab)"); the note beside them
   now reads "(free, on another site)" so the two do not repeat each other.
3. The PubMed links on the home page take the outward arrow and a hidden
   "(on PubMed)". They open in the same tab, as other links do.

**Passed.**
- Buttons that carry no state do one thing each time (Back to top, Copy,
  Print, Start, Check), so a state would be false.
- The chapter map's side buttons each say "Put it at the centre" and move
  that chapter to the middle; they select nothing that stays selected, so
  they need no pressed state. The chosen chapter is shown by the menu above.
- Axe at 1280 px light and dark and at 390 px on the home page, a text page
  and a chapter: no violations. A re-crawl of seven sample pages finds no
  unmarked external or new-tab links and no glossary term without its popup
  sign.

**Left.** None for this principle.

**Status.** fixed.

## 30. Taxonomy (Information architecture)

**Definition.** Laubheimer, "Taxonomy 101", Nielsen Norman Group, 3 July
2022 (read in full): a taxonomy is "a closed list of acceptable terms that are
arranged hierarchically and are used to describe and classify content." The
article's guidance used here: each concept has one preferred term, with
synonyms linked to it as non-preferred terms ("synonym control and
consistency"); preferred terms should be the user-friendly ones; avoid
"singularities", terms or categories that cover very little; set the
granularity of each tier so that deeper tiers are more specific; apply the
terms consistently. The article gives no rule on mutually exclusive
categories or on depth, and none is claimed for it.

On this site the taxonomy is three things: the glossary (1,475 terms before
this principle, 1,472 after the merge below, the
controlled vocabulary of the subject), the hierarchy of unit, group and
chapter, and the names given to recurring parts of the text and interface.

**Tests.**
1. Glossary: terms defined twice; terms whose chapter has no page; and, with
   the site's own linker, terms never linked from any chapter's text, sorted
   into those named in a concept's heading (taught there), those whose
   chapter uses another name for them, and those whose name the text does
   not use.
2. Hierarchy: every chapter in a known group, chapters in number order, no
   empty group, no group of one chapter, no tier that only repeats the tier
   above it.
3. Recurring parts: every run-in head that opens a paragraph in chapter text
   (1,603 distinct heads over the 119 chapters), grouped to find one part
   named several ways.
4. Interface words: competing names for the same thing across the pages
   (revision sheet, review list, practice questions, formula sheet, key
   terms, the six parts of a concept), checked against the names the lesson
   cards use.

**Sweep.** All 119 chapters and 1,475 glossary terms through the content
modules; every page's source for interface words.

**Gaps.**
1. Three concepts were defined twice under the same name, with different ids
   and slightly different wording: Contingency Theory and Scientific
   Management (Units 1 and 2) and Vision Statement (Units 1 and 6). The
   glossary listed each twice, and chapters that used them were not
   connected through them.
2. 395 terms (27%) were never linked from the text. 89 are named in a
   concept's heading, where they are taught, which is right. But 61 were
   missed because the chapter uses a shorter name ("Big Five" for "Big Five
   Model (OCEAN)", "asset turnover" for "Asset Turnover Ratio") and the
   linker had no way to know the two were one term; a further set were
   missed because the text uses the singular of a plural term ("conceptual
   skill" for "Conceptual Skills").
3. Worked examples and examples had 30 different heads: "Worked example",
   "A worked example", "The example worked out", "A worked question",
   "Payback, worked", "Impairment as a worked idea", "Swap example", "An
   illustration", "A Diwali sale, as an illustration", "Example of LMX" and
   others. One kind of part, named many ways, reads as many kinds.
4. Unit 2 had one group, "Organisational behaviour", which repeated the
   unit's name, so the tier said nothing. Units 5 and 8 each had a group of
   one chapter ("Working capital", "Quality management").
5. One "A decision" head lacked its full stop.
6. The home page's figure on spaced review said "Joins your list" without
   naming the list; everywhere else it is the review list.

**Fixes.**
1. Each twice-defined term is now one entry, kept in the chapter that
   teaches it (Units 1, 1 and 6). The other chapters still link to it, and
   its card offers "Read it in" the teaching chapter.
2. A glossary term can now carry aliases, the other names its own chapter
   uses for it. They link to the term in that chapter only, so a short name
   cannot pick up another sense elsewhere. 49 terms have aliases, each
   checked in context; two candidates were dropped ("Cournot", which in one
   place names the economist in a quotation, and one alias the text never
   uses). The linker now also matches the singular or plural of a term's
   last word. Links from text rose from 2,035 to 2,105; terms never linked
   fell from 395 to 342. One link was displaced by the 12-per-concept limit.
3. Examples now have two preferred heads: "Worked example" for a
   calculation carried to its answer, and "An example" for a case told in
   words, each with a colon and a name where one helps ("Worked example:
   payback.", "An example: a Diwali sale."). Plurals ("Worked examples",
   "Examples") follow the same names. Notes that figures are illustrative
   stay beside the head. 67 heads were renamed; the formula sheet's "Worked
   example" tag already used the same term.
4. Unit 2 is grouped by the usual levels of the subject: Foundations and the
   individual (3 chapters), Groups and relationships (2), and Culture,
   diversity, stress and fairness (4). Unit 5's working capital chapter joins
   Investment, dividend and working capital decisions, and Unit 8's quality
   chapter joins Operations and quality management. No group now has one
   chapter, and no group repeats its unit's name.
5. The full stop is added.
6. The figure now says "goes on your review list".

**Passed.**
- No glossary term points at a chapter with no page; every chapter is in a
  known group and in number order.
- The recurring heads of each concept are each named one way throughout:
  "Key points" (442), "Where it breaks" (487), "A decision" (263), "In
  practice" (125), "Links" (80).
- The six parts of a concept are named the same on the home page and in the
  lesson cards. "Revision sheets", "review list", "practice questions",
  "formula sheet" and "key terms" each have one name. "Topic" appears only
  in the community, where it means a subject of discussion.
- Axe at 1280 px light and dark and at 390 px on the learn page, the
  glossary, a chapter and the home page: no violations.

**Left.** Besides the 89 terms taught under their own heading, 253 are
still never linked. For 15 the chapter's shorter form is a common word
("sign", "pull", "operational", "ranking"), left without an alias so that it
does not link ordinary uses of the word. For 238 the text does not use the
term's name: they are entries from the source glossary that the chapters
cover in other words or not at all. Giving them aliases needs each read in
context; it is listed for the content governance principle (36).

**Status.** fixed.

## 31. Ontology (Information architecture)

**Definition.** Noy and McGuinness, "Ontology Development 101: A Guide to Creating Your First Ontology" (Stanford University), read on protege.stanford.edu; sections 1 to 4.2 were read in full, the rest only as a summary, so nothing below rests on the unread part. An ontology is "a formal explicit description of concepts in a domain of discourse": classes, their properties (slots) and the restrictions on those properties, with instances making a knowledge base. Rules used here: a subclass relation is transitive and must hold for every instance; synonyms are not separate classes; classes represent concepts, not the words for them; avoid cycles; siblings sit at the same level of generality; be consistent about singular or plural names; and a property belongs at the most general class that has it.

**Tests.** The site's content model treated as an ontology: units contain groups, groups contain chapters, chapters contain concepts and passages, and terms belong to chapters. Relations: chapter "uses ideas from" and its inverse "ideas used in"; text-to-passage; lesson-to-concept and lesson-to-passage; cross-references in the text. Checked (probe `p31.ts`):
1. Every relation shown one way is shown the other way on the other chapter's page.
2. No cross-reference in chapter text points at a missing chapter or concept.
3. Every quoted passage's reference names a known text, and every passage has a lesson.
4. Every chapter has terms (a chapter with none has concepts the glossary never defines, and its structured data says it is about nothing).
5. No term is defined twice; names are singular or plural consistently.
6. The breadcrumb trail, visible and in structured data, is the same part-of chain on every page.

**Sweep.** 119 chapters, 1,472 terms before the fixes, 299 passages, 202 chapter relations, every chapter and text page's structured data.

**Gaps.**
- 4 relations were shown on one chapter only. Each page showed its five strongest relations each way, so when a chapter was used by six or seven others, the weakest disappeared from its "ideas used in" while the other chapter still said it used it.
- 7 chapters had no glossary terms at all: Decision making and Utility analysis (Unit 1), Interpersonal behaviour, Organisational culture and climate, Workforce diversity, and Emotions and stress (Unit 2), and Compensation management (Unit 3). Their concepts were defined in the text but nowhere in the glossary, nothing in them could link, and their pages' `about` list was empty.
- Text pages' structured breadcrumb skipped "Chapters" (Veda Verse > The texts > text), while the texts index and the visible trail put the texts under Chapters. It also called the index "The texts" where the page says "The classical texts".
- Three Katz skill terms were plural ("Conceptual Skills") while each definition describes one ability.

**Fixes.**
- `connections.ts`: a relation either chapter keeps is now shown on both, so "uses ideas from" and "ideas used in" are inverses. Lists now run to at most six and seven items.
- 54 terms added to units 1 to 3, each condensed from the chapter's own formal definition or defining sentence, with aliases for the other names the text uses (for example "Gossen’s first law"). The 13 new Unit 1 terms also have Hindi entries for /hi/glossary, which the build requires; they are marked, like the rest of that file, as under review. The glossary now has 1,526 terms.
- Text pages' structured breadcrumb is now Veda Verse > Chapters > The classical texts > text, the same chain as the visible one; the index uses the same name.
- "Conceptual Skill", "Human Skill" and "Technical Skill" are singular. Ids are unchanged, and the linker still finds the plural.

**Passed.** No broken cross-references; all 299 passages name a known text and have a lesson; lessons point only at real concepts and passages (the build already enforces this); no term defined twice (after P30); no cycles in "builds on", since an authored link always runs from the later chapter to the earlier; no circular definitions.

**Left.**
- 136 terms still have plural names. Most name a set or follow the discipline's own usage (Hawthorne Studies, Fayol’s 14 Principles, Operating Activities, Hygiene Factors); renaming them would mean rewriting their definitions, which is content work for P36.
- "Affect" (Unit 2, chapter 8) has no term: the word is also a verb in that chapter, so it would link wrongly.
- 12 of the new terms do not link, because each is named only in its own concept's heading, which the linker leaves alone. They still appear in the glossary and in the chapter's structured data.
- Never-linked terms: 354 of 1,526, carried to P36.

**Status.** Fixed.

## 32. Gestalt grouping (Visual psychology)

**Definition.** Readers group what sits close together, and what shares a boundary, as one thing. Source: Aurora Harley, Nielsen Norman Group, "Proximity Principle in Visual Design" (2 Aug 2020) and "The Principle of Common Region" (12 Jul 2020), both read in full. The similarity article could not be read (the site refused the request), so similarity is judged here from the two articles' own examples only.

**Tests.**
1. A heading sits nearer its own section than the section before it: the space above is larger than the space below. A kicker or meta line above a heading is part of the heading and is excluded; so is any break already drawn by a rule or border.
2. A form label sits nearer its own field than that field sits to the next label in the same form.
3. Controls of different kinds (actions that start work, links that look something up) form separate groups, and a group does not break into a stray item at any width.

**Sweep.** Every static page at 1280 and 390 pixels wide, all 119 chapters and all 21 text pages at 390 (the narrow width is where the NN/g article says groupings break), with a probe that measures the inked space above and below every heading and between every label and field, plus screenshots of each flag.

**Gaps.**
- On every text page at phone width, "The N passages the chapters quote" sat 35 pixels below the reading list and 38 above its own first passage, so it read as part of neither.
- On the chapter index at desktop width, each unit's four links wrapped into a row of three and an orphan "Glossary" on a line of its own, offset from the others by its padding: two action buttons and two reference links shown as one group, then broken.

**Fixes.**
- Text pages: the reading section now ends with 56 to 72 pixels before the next section, so the passages heading clearly opens what follows.
- Chapter index: each unit now has two groups. The buttons (Revision sheets, Practice questions) send the reader to work; a separate row of text links (Formula sheet, Glossary) holds the references, aligned with the buttons' left edge.

**Passed.**
- All form labels on the site sit 6 to 8 pixels from their field and at least twice that from the next label (the calculator fields, the reflection notes, the forms on sign-in, the early list and the weekly email). The four flags on chapter pages were the probe's error: it compared labels in different lessons that share a position on the page.
- Every other heading has more space above than below. The two flags on the revision sheets were the probe's error: those sections are drawn only when scrolled to, so their measured size was a placeholder; on screen each chapter heading has 37 pixels above and 19 below.
- Common region: concept cards, revision cards, the term card and the footer each draw one boundary round one group, and none puts unrelated items in one box.

**Left.** Nothing for this principle.

**Status.** Fixed.

## 33. Figure and ground (Visual psychology)

**Definition.** Readers split what they see into the figure (what to attend to) and the ground (what lies behind it). For an interface the split should be stable: "Figure-ground is stable when objects are distinguishable from the background and the background holds no interest" (Jon Hensley, Smashing Magazine, 10 May 2016, citing *Universal Principles of Design*). Size and contrast decide which is which, and a faded or tinted area reads as ground (Hensley; Mads Soegaard, Interaction Design Foundation, 2020). Both articles were read through a summarising fetch, so the quotations may differ slightly from the printed wording. The site's own rule (README, "Figure and ground") applies the same idea to layers.

**Tests.**
1. Every layer (search, the Menu, the chapters panel, Contents, the term card) is opaque and has its own ink edge; a box that floats casts the sheet shadow; a panel or dialog dims the page with one scrim, the scrim darkens the page in both themes, and a press on it closes the layer.
2. Every bar that docks while the page scrolls (the header, the Contents bar, the glossary's letter rail and letters, the practice dock, the quiz side panel) has a solid ground wherever text passes under it, and an edge on the side the text enters from.
3. No text is set on an image or a gradient that could compete with it.
4. All of this in the dark theme as well as the light.

**Sweep.** 27 pages (every static page, a chapter and a text) at 1280 and 390 pixels wide, in both themes, scrolled to three positions each, with every docked element tested for text passing under it; each layer opened at both widths in both themes; axe on nine pages in both themes.

**Gaps.**
- In the dark theme the sheet shadow under a floating box (the term card, search, dialogs and cards in the community) was made of the ink, so it was a pale plate lighter than the page. A shadow lighter than the ground reads as ground coming forward, the reverse of what a shadow is for. The scrim had the same fault and was fixed earlier; the shadow was not.
- The audit's own dark-theme checks did not switch the theme. The theme is a setting stored on the device (`vv-theme`), not the system preference, so the earlier "dark" runs of axe measured the light theme. The tools now set it, and every dark result in this entry is from the real dark theme.

**Fixes.**
- Dark theme: `--sheet` is now a hard offset in black at 60%, in both stylesheets (`landing.css` and `product.css`), so a floating box sits above the page in both themes. `design/tokens.json` is regenerated.
- The audit tools set the stored theme before each dark run.

**Passed.**
- All five layers are opaque with a 2px ink edge; search and the term card cast the sheet; search, the Menu, the chapters panel and Contents dim the page behind with the scrim (darkening in both themes), and a press on it closes them. Where a panel is taller than the screen, its scrim is behind it and shows only below it, as intended.
- No docked bar lets text show through it at any width, theme or scroll position.
- The only text over a gradient is in wide tables, whose fading edges show that the table scrolls sideways; the fade takes the page colour in each theme, so the text stays on its own ground.
- axe finds no contrast failures in the dark theme. One run on the revision sheets reported ten, all in a section the page had not drawn yet (`content-visibility`); with every section drawn there are none, as the README warns.

**Left.** Nothing for this principle.

**Status.** Fixed.

## 34. Visual perception: contrast, size, legibility (Visual psychology)

**Definition.** Text is perceived when it stands clear of its ground, is large enough, and is set so the eye can track it. WCAG 2.2 gives the measurable floor: text contrast of at least 4.5:1, or 3:1 for large text (SC 1.4.3); at least 3:1 for the parts of controls and graphics needed to use them, focus indicators included (SC 1.4.11); content that reflows into one column at 320 CSS pixels without sideways scrolling (SC 1.4.10); no loss of content when a reader sets line height to 1.5, paragraph spacing to twice the size, letter spacing to 0.12em and word spacing to 0.16em (SC 1.4.12); and, at the stricter level, blocks of text no wider than 80 characters, not justified, with line spacing of at least 1.5 within paragraphs (SC 1.4.8). These criteria were read through a summarising fetch of the W3C pages; the definition of "large scale" text in the glossary was not read. WCAG sets no minimum type size.

**Tests.**
1. Contrast of all text and of control edges, in both themes (axe, plus a probe of control borders against their ground).
2. Size: every piece of text under 14px, with what it is and whether it is running text.
3. Measure and setting: line length of every paragraph in characters, justified text, and leading below 1.5 in multi-line paragraphs.
4. A visible focus indicator on each control reached by Tab, at 1280 and 390 pixels.
5. Reflow at 320 pixels and the text-spacing override of SC 1.4.12, with any clipped or overlapping text.

**Sweep.** All 166 pages (26 static pages, 119 chapters, 21 texts) at 1280 and 390 pixels, reflow at 320, the text-spacing override on every page, 14 Tab stops per page; axe on all 166 pages in the real dark theme with every section drawn.

**Gaps.**
- Reflow: on the revision sheets at 320 pixels the button "Make a pack: your units, your weak spots" ran 19 pixels past the screen, because buttons never wrap.
- Leading: the citation lines at the foot of 40 chapters were set 15px on 22px, a ratio of 1.47; the unit cards' summaries on narrow screens were 14px on 20px (1.43).
- Size: badges and keys ("Documented", "My view", "Next") are 11px. They pass every test, but nothing said where 11px may be used, so it could drift into running text.
- Dark theme: the full rerun of axe in the real dark theme (see entry 33 on why earlier dark runs were light) found one fault on 31 tables in five units: an empty header cell in the table's corner, which a screen reader announces as a blank column heading.

**Fixes.**
- Under 360 pixels a button wraps and grows instead of running off the screen (`landing.css`, last rule, so the size variants keep their side padding).
- Citation lines are set at 1.5, and unit-card summaries on narrow screens at 21px on 14px (1.5).
- The README now limits `--fs-2xs` to one- or two-word labels set bold, uppercase and letter-spaced, never running text.
- The 31 empty corner cells are plain cells (`<td>`), not headers.

**Passed.**
- No text or control edge fails contrast in either theme on any page.
- No paragraph runs past 80 characters, none is justified, and nothing is clipped or overlaps under the text-spacing override.
- Every control shows focus. The probe flagged the plan form's fields and the linked rows of the texts and weekly pages as having no outline; screenshots show the indicator is drawn on the field's box or the whole row, by design.
- 13px fine print stays: it is the README's convention for notes, always below the text it qualifies, and passes contrast.

**Left.** The reflection prompts in chapters (24 to 30px, bold, at most 28 characters wide) keep a leading of 1.35. They are display lines of one to three lines, not blocks of text, and display type at that size reads better tighter; raising them to 1.5 would loosen them into separate lines.

**Status.** Fixed.

## 35. Content modelling (Content strategy)

**Definition.** "A content model documents all the different types of content you will have for a given project", with "detailed definitions of each content type's elements and their relationships to each other" (Rachel Lovinger, A List Apart, 24 April 2012). Its parts are the content types, the attributes that make up each type, and the relationships between types (Lovinger; GOV.UK Design Guide, glossary entry "Content model"). Two working rules follow from Lovinger: anything that is sorted, filtered or reused needs "a field by itself", and markup and styling should not be stored with the content. GOV.UK gives the purpose: modelling divides content into smaller pieces "to support content reuse, findability and consistency." Both pages were read through a summarising fetch, so a quotation may differ slightly from the page.

**Tests.**
1. Every content type has a written shape (`content/learn/types.ts`, `lesson-kit.ts`, `texts.ts`), and every instance of a type fills the same fields.
2. Every relationship resolves: chapter to unit and group, term to chapter, lesson to block and passage, text reference to text. A broken one fails the build.
3. What a page sorts, filters or reuses is a field of its own, not words inside the body.
4. The content says what a thing is, not how it looks: no inline styles, no spacing made of characters, no layout carried in the text.

**Sweep.** All 119 chapters, every glossary term and lesson, and the texts list: field coverage per type, every tag, class and attribute used in the chapters' HTML (about 35,000 elements), and the build's existing checks read against the four tests.

**Gaps.**
- 189 drawings carried an inline style (`max-width` and `display`) in the chapter text, so how a figure sits on the page was stored in the content, ten of them with a width different from their own drawing.
- Eight formula lines held two or three formulas spaced apart with runs of non-breaking spaces. The formula sheet reuses each line as one formula, so on it "TR = P × Q · AR = TR ÷ Q = P · MR = …" was one entry, not three; the same in seven other chapters. Two further lines used non-breaking spaces only as spacing.
- The chapter field `lensNote` was required but empty (null) in 118 of 119 chapters: a field that one chapter uses was modelled as one every chapter must fill.
- The chapter data is read in with a type assertion, so its shape is not checked by the compiler; the build checked slugs, groups, blocks, lessons and terms, but not a passage's kind (documented or a view) or the numbering of chapters within a unit.

**Fixes.**
- Each drawing now carries only its own size (`width`, its current width on the page), and one rule in `learn.css` places it and lets it shrink to fit a narrow column. Sizes on the page are unchanged at 1280 and 390 pixels.
- The eight formula lines are split into one line per formula (17 lines from 8), and the non-breaking spacing is gone; the formula sheet now lists each formula apart.
- `lensNote` is optional, and the 118 empty values are removed.
- The build now fails on a style attribute or on spacing made of non-breaking spaces anywhere in chapters, lessons or the glossary, on a passage whose kind is not "documented" or "view", and on chapters numbered out of order. A test edit adding a style attribute stopped the build with the chapter named.

**Passed.**
- Types and fields: units, chapters, blocks, passages, terms, lessons and texts each have a written shape; 96 chapters have a short title and 23 do not need one, which the type allows.
- Relationships: every term, lesson, group and text reference resolves, and the build already failed on each of these when broken.
- Fields for what is sorted and filtered: unit, group, chapter number, kind, term letter, and each text's date and timeline year are fields of their own. The verse, transliteration and reference inside a passage's quote share one string but each is marked by its role (`og`, `ref`), which is how the texts pages gather passages, and a reference that names no known text fails the build.
- The classes used in the chapters name roles (definition, example, common mix-up, why it matters, reference), not looks.

**Left.** Five line breaks remain inside one worked example (marketing return on ad spend), where each line is a step of a single calculation; they are kept as one example.

**Status.** Fixed.

## 36. Editorial governance (Content strategy)

**Definition.** Content governance is the set of roles, standards and processes that keep content accurate and consistent over its life: who owns it, the standards it is written to, how it is reviewed and approved, and when it is updated or retired (18F, "Content governance: what it is and how to get started", 27 July 2021). The Department for Education's design system ("Reviewing and checking content") gives concrete checks for the final review: fewer than 25 words a sentence, no "e.g.", "i.e." or "etc.", consistent wording, and a recheck for accuracy whenever content changes while it is being prepared. Both pages were read through a summarising fetch, so a quotation may differ slightly from the page. Neither page sets a fixed review cycle.

**Tests.**
1. There is a written standard for chapter text: ownership, spelling, sentences, how terms are named, how claims are marked, and what to do when text changes.
2. The date the site shows for its content is true.
3. Terminology is consistent: each glossary term is named in its own chapter by its name or a listed other name, so the reader meets the word the glossary defines.
4. The text keeps to the standard it claims: one spelling, plain abbreviations, sentence length.
5. Where a standard can be checked by machine, the build checks it.

**Sweep.** All 119 chapters, all 1,526 glossary terms, the README, `docs/design-disciplines.md`, `content/learn/corrections.ts`, and every place the content date is shown (each chapter's "Cite this" and the sitemap).

**Gaps.**
- No written standard for chapter text. The README covered interface words and `docs/design-disciplines.md` named vocabulary, claims and corrections, but nothing set spelling, sentence length, how terms are named, or what a change to text requires.
- `CONTENT_UPDATED` still said 18 October 2026, though chapter text changed many times up to 3 December. Every chapter's "Cite this" and the sitemap's last-modified date showed the stale date, and nothing reminded an editor to change it.
- 224 glossary terms were never named in their own chapter, by their name or by anything close to it. A reader who opened the term's chapter found the idea under another wording (for example "Kahn's three dimensions" for the term "Kahn's Dimensions of Engagement"), and the site's term links could not link them.
- One US spelling ("combined organizations") in a definition.

**Fixes.**
- `docs/design-disciplines.md` now holds the editorial standards for chapter text: one owner who approves changes; British spelling, with names and quotations kept as published; the plain idea, then the definition, then an example; one idea a sentence and most under 25 words; "for example" and "that is" in place of the Latin abbreviations; heads for worked problems; singular term names unless the term names a set or the discipline uses the plural; every pairing marked Documented or My view; no presentation in text; what to do when text changes (bump the date, add a correction for an error of meaning); the glossary review queue; and the checks run before publishing. The README points to it.
- `CONTENT_UPDATED` is 3 December 2026. `scripts/check-design.mjs`, which runs on every deploy, now fails when chapter text was committed later than that date, and says what to set it to. It trusts only a full git history: on a shallow clone, where the single commit looks as if it touched every file, it skips the check (tested on a depth-1 clone).
- 75 terms gained `aliases`, the wording their chapter actually uses (for example "Kahn's three dimensions"); 71 of them now link from the chapter text. Two candidate aliases, "push" and "pull", were rejected because they linked the ordinary verb.
- The 151 terms still unnamed in their chapters are listed, with their chapters, in `content/learn/glossary-review.ts`. The build fails when a term is unnamed and not listed, and when a listed term has since been named, so the queue can only shrink by fixing text or terms. Both failures were tested with a deliberate edit.
- The build's content check now also fails on "e.g.", "i.e." and "etc." in chapters, lessons and the glossary (none were present).
- "combined organizations" is now "combined organisations".

**Passed.**
- Sentence length: about 90% of sentences in chapter text are 25 words or fewer. The longer ones are mostly formal definitions, which the standard allows.
- Claims: every pairing is marked documented or a view, and the build fails otherwise (principle 35).
- Corrections: `/learn/corrections` lists each correction with its date, from `content/learn/corrections.ts`.
- Plural term names (for example "Porter's Five Forces", "Fayol's 14 Principles", "Economies of Scale") name a set or follow the discipline's usage; none needed renaming.
- No Latin abbreviations, and no other US spelling in chapter text, lessons or the glossary.
- axe-core (WCAG 2.2 AA) on the four chapters that gained the most term links, light at 1280 and 390 pixels and dark at 1280: no violations.

**Left.**
- 151 terms in the review queue. Clearing it means rewriting each chapter to use the term's name, or retiring terms the chapter does not teach, which is an editorial decision for each term rather than a mechanical fix.
- A review date, shown on each chapter, waits for a real subject review (already proposed in `docs/design-disciplines.md`).

**Status.** Fixed, with the review queue left open and tracked by the build.

## 37. Funnels (Conversion)

**Definition.** "Funnel analysis involves mapping and analyzing a series of events that lead towards a defined goal", and shows "the point in which users are dropping off" (Wikipedia, "Funnel analysis"; a community-edited article, used here only for the definition). Google's documentation for funnel reports sets the counting rules: "Users are only counted in the steps they complete in the specified sequence"; "only the first sequence of steps will be reported" for a user who repeats it; a closed funnel is entered only at its first step, an open one at any step (Google Analytics Help, "[GA4] Funnel exploration"). The GOV.UK Data Community's guide to the same reports reads completion and abandonment at each step, broken down by device or source (last reviewed 25 August 2026). All three pages were read through a summarising fetch, so a quotation may differ slightly from the page.

**Tests.**
1. The funnel runs from an entry to a defined goal, and every step on the way is a named, counted event.
2. Each step can be reached from the one before it: the page at each step offers the next.
3. A step is counted once per pass, so a step that the page can show again does not look busier than the step before it.
4. Every way into the same goal is counted as the same step, with where it was taken, so placements can be compared.
5. The steps carry what a breakdown needs (here the chapter) and nothing about the reader.

**Sweep.** Every step in `components/landing/track.ts` and every place that sends one (`data-track` links, direct calls), the pages at each step (home, chapter list, chapter, concept, chapter test, results, weekly email), every link into the community, and the funnel table in `docs/design-disciplines.md`.

**Gaps.**
- The reading funnel stopped at "chapter test started". Finishing the test, the goal the chapter works towards, was not counted, so the last drop-off could not be seen.
- A chapter test's results led nowhere onward: they offered "Take it again" and "Back to practice", but not the next chapter, so the funnel ended at each chapter rather than leading into the next.
- The community step was counted only from the home page's three buttons. "Ask the community about this" under every concept, "Discuss" under every passage and the header's "Sign in" all lead into the community but were not counted, so the chapters' share of that step was invisible.
- The table in the design document did not say how to read the funnel (open or closed, first pass only), so two people could read the same counts two ways.

**Fixes.**
- A new step, `chapter-test-done`, is counted when a chapter test's results show after at least one answer, once per test: a reload that restores the results does not count it again, and a test ended before any answer is not counted. Tested with a stand-in counter: one count after a finished test, none after a reload, none for a test ended unanswered.
- A chapter test's results now lead with "Next chapter: <title>", the chapter after it in reading order (the same chapter the page's own "next" link names), with "Take it again" and "Back to practice" after it. The last chapter, which has none, keeps the old buttons. Checked at 390 and 1280 pixels, light and dark, with no axe-core violations.
- "Ask the community about this" (with its chapter), "Discuss" and the header's "Sign in" now count as `community-join`, each with its placement (`concept`, `passage`, `header`).
- `once()` in `track.ts` now dedupes any step by key for the visit; concept openings and finished tests both use it.
- The design document's table lists the new step and placements, and says how to read the funnel: closed from the home page's "Start reading", open from a concept opening for readers who arrive from search or a shared link, by chapter, first pass only.

**Passed.**
- Every step carries at most the chapter and its placement, nothing about the reader, and the privacy page describes the steps ("such as opening a concept, marking one done or starting a chapter test").
- With no counting provider set, nothing loads and no step is sent.
- Each step of the reading funnel offers the next: "Start reading" leads to the chapters; a chapter's first button opens the first concept or continues; marking a concept done says how many are left; the last concept and a finished chapter lead to the chapter test.
- Pages viewed are counted by the provider, so a funnel can start from a page (the chapter list, the five-step walk) without a new step.

**Left.** The funnel's numbers themselves. Whether a counting provider is set on the live deployment could not be checked from here; until one is set and has gathered some weeks of counts, no drop-off can be named. Marking a concept done, undoing it and marking it again counts `concept-done` twice; it is rare, and a funnel report that keeps the first pass ignores it.

**Status.** Fixed.

## 38. Friction reduction (Conversion)

**Definition.** Friction is measured as interaction cost: "the sum of efforts — mental and physical — that users must deploy in interacting with a digital product in order to reach their goals" (Raluca Budiu, "What Is Interaction Cost?", Nielsen Norman Group, 31 August 2013, last reviewed 14 October 2024). The efforts it names are reading, scrolling, looking for information, understanding it, clicking or tapping without error, typing, "page loads and waiting times", attention switches and memory load. It warns that fewer actions is not always better: readers weigh the cost against the benefit they expect. The page was read through a summarising fetch, so a quotation may differ slightly from the page.

**Tests.**
1. Waiting: no page makes a reader download much more than it shows.
2. Typing: every field says what it takes (type, autocomplete, keyboard, Enter key), and no form asks for more than its task needs.
3. Remembering: a choice the reader makes every visit is kept, not asked again.
4. Steps: the main tasks (start reading, open a concept, test a chapter, join the weekly email) take no more steps than the choices they need.
5. Errors: what a reader typed or chose survives a failure or a reload (README, "Recovering from mistakes").

**Sweep.** 21 pages measured for download size (gzipped and unpacked, split into page text, structured data and React's data) at 390 pixels; every field on 12 pages with forms; the practice page's settings; the steps from the home page to a first concept, to a chapter test and to the weekly email.

**Gaps.**
- The glossary was 565 KB to download and 2.65 MB unpacked, five times a chapter page. Every definition went out three times: in the list, in the structured data (655 KB), and again in the data React sends with the page, which repeats both the list's data and the structured data. Each of the 1,526 terms also repeated its chapter's title, number and address (121 KB).
- Practice forgot the reader's choices on every visit. A reader who practises one unit's glossary terms 40 at a time set all three again each time.

**Fixes.**
- The glossary's structured data now lists each term's name and address only. Each definition is in its chapter's structured data under the same address, so search engines still find every definition, joined to the same term. Each chapter is sent once with the list and each term points to it. The page is now 331 KB to download (41% less) and 1.5 MB unpacked, with the same 1,526 terms, chapter links, filter and highlighted #term; axe-core finds no violations at 1280 and 390 pixels, light and dark.
- Practice keeps what to practise, which units, how many and the pace of a timed test on the device. A link that chooses a unit or a mode still wins, and the one-off filters (timed, weak chapters only, started chapters only) are not kept, so a test is never timed by surprise. Tested: choices survive a reload, and a link to unit 3 overrides a saved unit 2.
- The README's bundles note now says that a page's content is sent twice, and how to keep large repeated text out of it.

**Passed.**
- Fields: the weekly email and sign-in ask for one field each, with `type="email"`, `autocomplete="email"`, an email keyboard and Enter labelled Send; the glossary's filter labels Enter as Search and turns off autocorrect and capitals; the calculators use a decimal keyboard. Spam traps are out of the tab order and hidden from screen readers.
- Steps: the home page's closing button opens Chapter 1 directly; its first button opens the chapter list, where one recommended start, the five-step walk, leads. A finished chapter offers its test, and a finished test now offers the next chapter (principle 37).
- Waiting elsewhere: chapter pages are 41 to 58 KB to download; the JavaScript every page shares is about 200 KB, mostly React and Next.js.
- Remembering elsewhere: the study plan and the quiz maker already keep their settings on the device; the last concept read is offered as "Continue".

**Left.**
- The revision page holds every chapter's summary on one page (266 KB to download, 1.3 MB unpacked), so a chapter's "revision sheet" link downloads all 119. Splitting it into one page per unit (about 27 KB each), with the print pack keeping the all-in-one version, would cut that wait by about nine tenths; it changes what the page is for and every chapter's link to it, so it is proposed here rather than made.
- The revision pack (571 KB) is meant to be the whole set, for printing, and is left as it is.

**Status.** Fixed, with the revision page's split proposed.

**Follow-up (3 December).** A chose to split it. `/learn/revision` now lists the ten units and their chapters, and each unit has its own page (`/learn/revision/unit-1` to `unit-10`) with that unit's sheets. A chapter's "revision sheet" link, the chapter list's unit buttons and the index all open the chapter's own section on its unit's page; all 119 chapter links and all 119 index links land on a section that exists. A unit page is 19 to 67 KB to download (38 KB on average), against 266 KB before, a cut of about three quarters for the largest unit and nine tenths for the smallest. Each unit page has its own title, description, canonical address and sitemap entry, a print button for that unit, a link to practise that unit, and links to the units before and after. Saving for offline reading now saves the ten unit pages. The pack still holds every chapter for printing. No unit page scrolls sideways at 320 pixels (the long word in "Entrepreneurship Development" now hyphenates), and axe finds no violations on the index or the unit pages in either theme.

## 39. Design thinking: problem framing (Human-centred design)

**Definition.** Design thinking runs understand, define, make, test. This entry covers the define stage only, since understanding and testing need readers. A user need statement frames a problem in three parts, "[A user] needs [need] in order to accomplish [goal]": the user is a researched kind of reader, the need is theirs and is written as what they must do rather than as a feature, the goal is what meeting it gets them, and each statement has a measure. Statements should come from qualitative research (Sarah Gibbons, Nielsen Norman Group, "User need statements", 2019, reviewed 2026; the full page was read).

**Tests.**
1. Every kind of reader the site says it serves has a statement in the three-part form, with no feature named in the need.
2. Each statement says where it comes from: research, or the site's own account.
3. Each statement has a measure the site can read.
4. Every page in the site map serves at least one statement, and every statement is served by at least one page.

**Sweep.** The four ways in on the home page (`ROUTES`) and the FAQ's "Who is it for?" in `content/landing.ts`; the 23 entries of the site map (`content/nav.ts`); the steps the site counts (`components/landing/track.ts` and every `data-track`); section 8 of `docs/design-disciplines.md`.

**Gaps.**
- No statement existed. The design-thinking note was one sentence naming the four stages.
- Three of the four readers could not be measured. The counted steps followed reading and testing (the reading funnel) and links into the community; nothing counted the home page's four ways in, nor the level check's results, a workplace situation answered or a quiz shared. The walk's link to the community was not counted either, though every other way into the community was.

**Fixes.**
- Four need statements, one per reader the site names (new to management; studying a course; new to managing at work; teaching a class), each with its goal, the site's answer and its measure, marked plainly as hypotheses written from the site's own account, for interviews to test and rewrite (`docs/design-disciplines.md`, "Design thinking").
- Two new counted steps, `route-start` and `route-done`, each with `at` naming the route (start, check, apply, quiz). `route-done` is each route's own end: a link from the walk into a lesson or the chapters, the level check's results, a situation answered, a quiz's link copied. It counts once per route per visit, so ten situations answered are one finished route. The walk's community link now counts as `community-join` with `at` walk. Tested with a stubbed provider: the level check's results and two situations sent one `route-done` each; copying a quiz's link twice sent one. The home page's four buttons and the walk's seven links carry their marks. axe-core finds no violations on the five pages changed, at 1280 and 390 pixels, light and dark.
- The funnel table and its notes name the new steps and how to read the route funnels.

**Passed.** Each of the 23 site-map entries serves at least one statement, and each statement has at least one page. The privacy page's account of counting (named steps, with nothing about the reader) still covers the new steps.

**Left.**
- The interviews and the usability test, then rewriting and ranking the statements from what readers say.
- Three questions for the interviews first: whether these are the four readers who come and in what shares; whether anyone comes for the classical passages, which no statement names; and whether readers at work need an idea or someone to ask.

**Status.** Fixed for what code and documents can settle; the research is left for readers.

## 40. Atomic design (Design systems)

**Definition.** Brad Frost's atomic design has five levels, worked on together rather than in order. Atoms cannot be broken down without ceasing to work. Molecules are small groups that do one job. Organisms are sections built from molecules, atoms or other organisms. Templates place components into a page's layout and fix its content structure. Pages fill templates with real content to test that the levels hold, including the extremes, such as one item against ten or a short headline against a long one (Frost, *Atomic Design*, chapter 2; the full chapter was read).

**Tests.**
1. Every component has a level, and only one.
2. Each sits at the right level by Frost's definitions.
3. No component renders a component above its own level.
4. Something keeps 1 and 3 true as the site changes.
5. Pages: the templates hold with the site's most extreme real content.

**Sweep.** All 93 component files in `components/`, their imports and what each renders; the inventory in `docs/design-disciplines.md`; the longest and shortest chapter titles, the chapters with the most and fewest concepts, the longest concept title, and the glossary's longest term and longest unbroken words, at 320 and 390 pixels.

**Gaps.**
- The inventory named 28 of the 93 components. The other 65, the workplace situations, the level check, the calculators and most of the community among them, had no level.
- Three were at the wrong level. `PassageQuote` was a molecule but renders three molecules (report, share, discuss), which makes it an organism. `FeedPost` was a molecule but does several jobs (marking helpful, saving, and a menu to follow, mute or hide). `ChapterStart` was an organism but is one button and its line, a molecule.
- Nine components add behaviour rather than interface (hiding the header, counting steps, page transitions) and had no place in the model.
- Nothing checked the inventory, so it could only drift.

**Fixes.**
- `design/components.json` sorts all 93 components: 9 atoms, 26 molecules, 46 organisms, 3 templates and 9 behaviour components, with the three corrected.
- `npm run check:design`, run on every deploy, now fails when a component is missing from the file or listed twice, and when a component renders one above its own level; behaviour components may be rendered anywhere. Tested by moving `Arrow` up to a template and leaving `ReportProblem` out: the check named all 17 components that render `Arrow` and the missing file, and passed again once restored.
- The doc's atomic design section gives the definitions, the counts and examples at each level, and the README says to list a new component when it is made.

**Passed.** At 320 and 390 pixels no page scrolls sideways with the longest or shortest real content, and the longest glossary words fit. Wide tables in chapters scroll inside their own box, which is labelled and reachable by keyboard.

**Left.** Nothing.

**Status.** Fixed.

## 41. Design tokens (Design systems)

**Definition.** A design token is a named value, a name and a `$value`, with an optional `$type`, `$description`, `$extensions` and `$deprecated`; a token whose type cannot be determined is invalid. A colour's value is an object with a colour space, components and an optional alpha and hex fallback; a dimension is a number with px or rem; a duration is a number with ms or s; a token may refer to another in curly braces (W3C Design Tokens Community Group, Format Module 2025.10 and Color Module 2025.10; the format's sections 1 to 8 and the colour module's value definition were read in full; the shadow type was read only in a summary and in the format's own example, which uses a colour, two offsets, a blur and a spread). A token is only worth having if the interface uses it rather than repeating its value.

**Tests.**
1. `design/tokens.json` is valid against the format: every token has a type and a value in its type's shape.
2. Each theme can be taken whole: the dark set holds every colour, not only those the dark sheet overrides.
3. The stylesheets use the tokens: no colour, size or timing a token names is written out instead.
4. Something keeps 1 and 3 true as the site changes.

**Sweep.** The 40 light and 18 dark declarations in `landing.css` and `product.css` and the generated `design/tokens.json`; every colour, font size and duration in the three stylesheets (`landing.css`, `product.css`, `learn.css`) outside the token blocks.

**Gaps.**
- The token file was not valid. Both easing curves had five numbers, the first `null`, because the parser read the hyphen in `cubic-bezier` as a number. Colours were hex strings or CSS expressions (`color-mix(…)`, `rgb(… / .5)`), not colour objects. Shadows were CSS strings. The page margin, a `clamp()`, was typed as a dimension with a CSS string for its value.
- The dark set held only the 18 tokens the dark sheet overrides, so a tool taking the dark theme had no `body`, `soft` or `faint` colour, and the light ones it might fall back on are dark text meant for a light page.
- The timings were tokens in name only. The "Finish" layer declares one set of paces, yet 99 transitions and animations wrote out `.2s` or `.36s` instead of `var(--t-hover)` or `var(--t-move)`, so a change to the pace would have missed almost all of them.
- Colours passed: outside the token blocks the stylesheets write out only the hex values that the dark theme's SVG rules match on, and black and white for print.

**Fixes.**
- The generator in `scripts/check-design.mjs` now writes valid tokens: colours as sRGB objects with alpha and a hex fallback (a colour mixed with transparent becomes that colour with an alpha, resolved in its own theme), shadows as objects, easing as four numbers, type families as lists. Sizes, timings, curves and families are in `base`; `light` and `dark` each hold all 21 colours and shadows. Wherever a value was translated, `$extensions` keeps the CSS it came from. The margin is kept as CSS under the file's `$extensions`, since the format has no fluid size. Checked: every colour component is between 0 and 1, every hex fallback is six digits, and a fallback equals its source hex exactly (four decimal places cannot round to a different byte).
- The 99 written-out durations now use their tokens. Computed timings are unchanged (`.btn` 0.2s, the concept reveal's text 0.36s with its 0.1s delay), and reduced motion still sets them to 0s.
- `npm run check:design` fails when a stylesheet writes out a duration a timing token names. Tested by restoring one `.2s` in `learn.css`: the check named the file and line, and passed again once fixed.

**Passed.** Colours, as above. Body and interface type sizes use the `--fs-` tokens.

**Left.**
- 37 durations at 16 other values (from 0.09s to 8s) are not in the token set. Most sit near one of the four paces (0.18s and 0.24s near `--t-hover`; 0.32s and 0.42s near `--t-move`); a few are deliberate (an 8-second progress line, a 1.4-second loading pulse). Folding the near ones into the four tokens would change how those elements move, so it is proposed rather than made.
- Headings use 35 different fluid sizes, each its own `clamp()`. A fluid heading scale of four or five tokens would let them be tuned together; it changes the type's look, so it is proposed rather than made.

**Status.** Fixed, with two consolidations proposed.

## 42. Component library (Design systems)

**Definition.** A component library is "predetermined, reusable UI elements", "a one-stop shop for designers and developers". Each component is documented with a unique name, a description of what it is and how it is used, the attributes that can be adjusted, its states, code, and the framework it is built in (Therese Fessenden, "Design Systems 101", Nielsen Norman Group, 2021, last reviewed 27 August 2026; read in full).

**Tests.**
1. Every component has a unique name.
2. Every component says what it is and how it is used.
3. There is one place to find every component, with what it takes and where it is used, and it cannot fall behind the code.
4. No two components do the same job.
5. A class shared by both halves of the site gives the same result in both.

**Sweep.** All 93 component files in `components/`; the exports of each; the comment at the top of each; every import of a component from `app/` and `components/`; the button and field classes in `landing.css` and `product.css`, compared rule by rule and, on the learning site's pages, by computed style.

**Gaps.**
- 13 of the 93 components, all in the member area, had no comment saying what they are (`CommunityCards`, `CommunityView`, `DemoMembers`, `InboxView`, `LibraryView`, `Onboarding`, `OpenTo`, `ProfileView`, `QuestionView`, `ReaderView`, `Shell`, `TopicFollow`, `WelcomeToast`), and `AppProvider`'s comment described a constant, not the component.
- There was no catalogue. A designer or developer had to search the code to learn whether a piece already existed.
- Two components did one job: `HiTag` (the Hindi pages) copied `Tag` (`learn/Evidence`) with the same classes and only the words changed.
- Two files share the name `bits.tsx` (`app/bits` and `learn/tools/bits`). Their paths tell them apart, and each exports differently named parts, so this was kept.

**Fixes.**
- The 14 components now open with a comment saying what each is and does.
- `Tag` takes `lang="hi"` for the Hindi words, and `HiTag` is gone; the Hindi pages use `Tag`.
- `design/components.md` is the catalogue: every component by level, with what it is (the first sentence of its comment), what it takes (its props, or what the file exports) and where it is used (how many routes, and which components). `npm run check:design` builds it and fails when a component has no comment or the catalogue is out of date; `npm run tokens` rewrites it. Tested by deleting one component's comment: the check named the file and the stale catalogue, and passed again once it was restored.
- `docs/design-disciplines.md` now defines the component library, with its source, and the README describes the new check.

**Passed.**
- Names: every component name is unique within its folder, and the catalogue names each by its path.
- Buttons on the learning site: `.btn-secondary` computes the same on the pack, the quiz maker and the home page, apart from the home page's deliberate large size (`.btn-lg`).
- States: pressed, busy and disabled states are written once per stylesheet and shared by every button.

**Left.**
- The field class differs between the halves: `.input` is 48 pixels tall with 16-pixel text on the learning site and 44 pixels with 15-pixel text in the member area, and the base button's gap is 16 pixels against 8. The community could not be signed in to here (its database was not running), so this rests on the stylesheets, not on measurement. Making them one size changes the member area's density, so it is proposed rather than made.
- States are described in each component's comment, not in the catalogue.

**Status.** Fixed, with one alignment proposed. All 42 principles are now audited.
