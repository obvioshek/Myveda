# Veda Verse against nine design disciplines

This document audits the learning site (home page, sign-in, member area and chapters) against nine design disciplines. For each it records what the site already does, what changed in this round of work, and what cannot be settled without real readers. It also holds the site's content model, its editorial rules, the funnel the site counts, and protocols for the studies still to run.

Two rules govern it. A claim about the site names the file that makes it true. A claim about research names a source that was checked when this was written; no source is cited from memory.

## Summary

| Discipline | Before this round | This round | Needs real readers |
| --- | --- | --- | --- |
| Behavioural design | Defaults and reminders, no progress framing | Goal-gradient progress on the return band and the done message | Whether the framing changes completion |
| Emotional design | Strong at the visceral and behavioural levels | Mapped below; no change needed | Reflective level: interviews |
| Interaction design | Covered in the README conventions | Open-inbox step on sign-in | Usability test |
| Information architecture | One site map, glossary, connections | Chapter, concept and term graph in structured data | Card sort, tree test |
| Visual psychology | Covered in the README conventions | Progress meter styles fixed on the home page | Five-second test |
| Content strategy | House vocabulary written down, not enforced | Content model written; retired words checked on every build | Comprehension check |
| Conversion optimisation | Visitor counts only | Named funnel steps, with placement | A/B tests, once traffic allows |
| Human-centred design | Accessibility checks | Protocols below | All of it |
| Design systems | Tokens in two stylesheets, unguarded | Drift check, DTCG token file, atomic inventory, checked on every deploy | None |

## 1. Behavioural design

**Nudge theory and choice architecture.** A choice architecture is the way options are presented, and it changes what people choose even when the options do not change. Defaults are its strongest tool: Johnson and Goldstein (2003) found organ-donor consent far higher where consent was the default than where it had to be chosen.

What the site already does:

- The default path is the next concept. Each concept ends with one button to the next, and the last ends with the chapter test (`components/learn/LessonCard.tsx`).
- Returning readers see one action, not a menu: "Continue" (`components/landing/ContinueBand.tsx`).
- Review is scheduled for the reader, not left to them: questions fall due and the header shows the count (`components/learn/DueBadge.tsx`).

**Behavioural economics: goal gradient.** Effort rises as a goal comes closer. Kivetz, Urminsky and Zheng (2006) showed this with a café loyalty card: customers bought coffee more often the nearer they were to a free one. Nunes and Drèze (2006) found that a card showing progress already made was completed more often than an equivalent card starting from zero (the endowed-progress effect).

Changed in this round:

- The return band now says how near the reader's chapter is to done: "4 of 7 done in Planning, 3 to go", with a bar (`ContinueBand.tsx`). The device remembers the chapter and its size when a concept opens (`components/landing/device.ts`).
- Marking a concept done now says how many remain: "Forecasting: done. 2 more finish the chapter." The last one says the chapter is complete (`LessonCard.tsx`).

Endowed progress is deliberately not used. It works by counting steps the reader did not take, and the site does not overstate progress.

**Implementation intentions.** A plan that names when and where ("when X happens, I will do Y") makes action more likely than a goal alone (Gollwitzer, 1999). The study planner and its calendar file (`components/learn/Planner.tsx`, `ics.ts`) already turn a goal into dated sessions.

Needs real readers: whether progress framing raises completion. See the A/B plan in section 7.

## 2. Emotional design

Norman (2004) describes three levels at which a design is felt.

| Level | What it is | Where the site meets it |
| --- | --- | --- |
| Visceral | The first, pre-conscious impression of look and feel | A restrained palette of one red on warm greys, a serif for reading, Devanagari only where the text is quoted, generous space. Dark theme set before first paint |
| Behavioural | The pleasure and effectiveness of use | Fast pages, J and K between concepts, progress saved without an account, forms that keep what was typed, actions that can be undone |
| Reflective | What the product says about its user, on reflection | Every passage cited to its text and verse; a corrections page; a "Cite this" button. The reader is treated as someone who checks sources |

Nothing was changed here. The reflective level, in particular, can only be checked by asking readers (section 8).

## 3. Interaction design

**Affordances and signifiers.** An affordance is what an object allows; a signifier is the visible cue that tells you so. The README's "Looking pressable" convention covers this: buttons look raised and change on press, links in sentences are underlined, and nothing that can be tapped is under 24px.

**Microinteractions.** A microinteraction is a single small task with a trigger, rules, feedback and an end state. The site's are listed under "Feedback" and "Finish" in the README: the loading line, cards that darken when tapped, the done toast, haptics on phones, and timings taken from tokens (`--t-*`, `--ease-*`).

Changed in this round:

- After a sign-in link is sent, the next step is to find it. For the five largest mail services the page now offers "Open Gmail" (or Outlook, Yahoo Mail, iCloud Mail, Proton Mail), opening the inbox in a new tab (`components/SignInForm.tsx`). This removes the step of leaving the site and finding the mail app.
- The done toast now carries progress, not only confirmation (section 1).

## 4. Information architecture

**Taxonomy.** The site has one hierarchy: Unit → Chapter → Concept. Units carry groups (a chapter's `group` key) so a unit's chapters cluster. Every page is listed once in `content/nav.ts`, in three groups: Learn, Practise, Keep track.

**Ontology.** An ontology states how things relate, not only how they nest. The site already knew that chapters use ideas from other chapters (`content/learn/connections.ts`) and that terms belong to chapters. Changed in this round, those relations are now published as structured data that search engines and other tools can read:

- Each chapter is an `Article` and a `LearningResource` that `teaches` its concepts, is `about` its glossary terms (each a `DefinedTerm` with a stable address), and `isBasedOn` the chapters whose ideas it uses (`app/(landing)/learn/[slug]/page.tsx`).
- Each glossary term has the same stable address on the glossary page, so the two pages describe one term, not two (`app/(landing)/learn/glossary/page.tsx`).

**Card sorting.** Not done; it needs readers. Protocol in section 8.

## 5. Visual psychology

**Gestalt, figure-ground, visual perception.** The README records how the site applies proximity, similarity, continuity, figure-ground, common fate and Prägnanz, with Hick's, Fitts's and Jakob's laws.

Changed in this round: a defect. The progress meter on the home page's unit tabs had no styles, because its rules lived in the chapters' stylesheet, which the home page does not load. The meter's rules now live in `landing.css`, shared by both, so the meter reads as one figure on both pages.

## 6. Content strategy

### Content model

| Type | Holds | Rules |
| --- | --- | --- |
| Unit | Title, short title, blurb, groups, texts used | Stable `id` such as `unit-1` |
| Chapter | Title, short title, scope, group, blocks, pairings, lens note | `slug` is its address and never changes |
| Concept (a titled block, with its lesson) | Why line, explanation, check | Six steps in a fixed order; the why line is at most 160 characters, because it is also the search description |
| Pairing | A modern idea, a classical idea, explanation, quote | `kind` is `documented` (the text says it) or `view` (an interpretation); the page labels which |
| Passage | Verse, translation, reference | Always cited to text and verse |
| Term | Term, definition, chapter | Stable `id`; one entry, reused everywhere |
| Connection | Chapter A uses ideas from chapter B | Generated, not hand-written |
| Correction | What was wrong, what it now says, date | Public, on the corrections page |

### Editorial governance

- **Vocabulary.** The house words are written down in the README ("Words, seen as groups"). Changed in this round: retired phrases are checked on every build by `scripts/check-design.mjs`, which fails the deploy and says what to write instead. Three retired words had crept into the home page's copy ("the classics", "old texts" and "lesson") and were fixed; the first two are now checked. "Lesson" is still a word in the code, so it is checked by eye.
- **Claims.** The `documented` and `view` labels keep what a text says apart from what the site argues.
- **Corrections.** Errors are corrected in public, with a date.
- **The date shown is the date text changed.** Every chapter's "Cite this" and the sitemap give `CONTENT_UPDATED` (`content/learn/index.ts`) as the last-changed date. It had stayed at 18 October while chapters changed into December; it now says 3 December 2026, and `scripts/check-design.mjs` fails the deploy whenever chapter text was committed after it.
- **Proposed: a reviewed date.** A chapter could carry the date a subject expert last reviewed it, shown on the page. It is not added, because a date is only honest once a real review has taken place. When one does, add `reviewed?: string` to `ChapterSource` and show it beside the chapter's sources.

### Editorial standards

These hold for chapter text, glossary entries and pairings. Where a check enforces one, it is named; the rest are checked by eye before publishing.

- **Ownership.** Content has one owner, the person who publishes the site. A change to chapter text, a term or a passage is theirs to approve; a reader's report (the "Report a problem" form) is a request, not a change.
- **Spelling.** British spelling: -ise, -our, organisation, programme. Names, titles and quotations keep the spelling they were published with (the World Trade Organization, the World Health Organization).
- **Order within a concept.** The idea in plain words first, then the formal definition, then an example. A term's first use in its chapter is its glossary name or a listed alias, so the reader meets the word the glossary defines.
- **Sentences.** One idea to a sentence, and most sentences under 25 words; a formal definition may run longer. Write "for example" and "that is", not "e.g.", "i.e." or "etc." (the build's content check fails on the abbreviations).
- **Heads.** A worked problem is headed "Worked example"; an illustration is headed "An example" or by what it shows. Heads are sentence case.
- **Names of terms.** Singular, unless the term names a set (Porter's Five Forces) or the discipline uses the plural (Economies of Scale). Each idea is one term with one entry; other names it goes by are its `aliases`.
- **Claims.** Every pairing is marked Documented or My view (the build fails on any other kind). A quotation is cited to text and verse; a modern source to author, title and year.
- **Presentation stays out of text.** No inline styles, no runs of non-breaking spaces, no fixed widths on figures (the build fails on each); layout belongs to the stylesheet.
- **When text changes.** Bump `CONTENT_UPDATED` in the same commit (the design check fails otherwise). If the change corrects an error of fact or meaning, add an entry to `content/learn/corrections.ts`, which lists it on `/learn/corrections`.
- **Glossary review queue.** A term whose name and aliases never appear in its chapter is listed in `content/learn/glossary-review.ts`, with the chapter. The build fails when a new term is unnamed in its chapter and not listed, and when a listed term has since been named, so the queue only shrinks by fixing the text or the term. It holds 151 terms; clearing it means rewriting those chapters to use each term's name, or retiring terms the chapter does not teach.
- **Before publishing.** `npm run build` runs the content checks (sources, kinds, numbering, presentation, the review queue) and `npm run check:design` runs the vocabulary and date checks; both run on every deploy.

## 7. Conversion optimisation

### The funnel the site counts

Changed in this round. With a visitor-count provider set (`lib/analytics.ts`), the site counts named steps. Each carries at most the chapter and the place on the page, nothing about the reader, and the privacy page says so. Steps are defined in `components/landing/track.ts`; links mark themselves with `data-track`.

| Step | Counted when |
| --- | --- |
| `home-start-reading` | "Start reading" on the home page (`at`: hero or closing) |
| `concept-open` | A concept opens, once per concept per visit |
| `concept-done` | A concept is marked done |
| `chapter-done` | The last concept of a chapter is marked done |
| `chapter-test` | A chapter test is started from its chapter |
| `chapter-test-done` | That test's results are shown after at least one answer, once per test (`chapter`) |
| `weekly-signup` | The weekly email sign-up succeeds |
| `community-join` | Any link into the community (`at`: hero, ask or closing on the home page; concept for "Ask the community" under a concept, with its `chapter`; passage for "Discuss" under a passage; header for "Sign in"; walk for the five-step walk's last list) |
| `route-start` | A way in pressed under "What brought you here?" on the home page (`at`: start, check, apply or quiz) |
| `route-done` | That route's own end, once per route per visit (`at` as above): a link from the walk into a lesson or the chapters; the level check's results; a workplace situation answered; a quiz's link copied |

The reading funnel is home-start-reading → concept-open → concept-done → chapter-done → chapter-test → chapter-test-done, and each test's results lead on to the next chapter ("Next chapter", the results' first button), so the funnel repeats chapter by chapter. The placement field lets the hero and closing buttons, and the home page's and the chapters' ways into the community, be compared without a test.

**How to read it.** A funnel maps an ordered series of steps towards a goal and shows where readers drop off between them; a reader counts at a step only after the steps before it, in order, and only their first pass is counted (Google Analytics Help, "Funnel exploration"). Read the reading funnel as closed, starting at `home-start-reading`, to see what the home page sends on, and as open, starting at `concept-open`, for readers who arrive at a chapter from search or a shared link, who are most of a reference site's readers. Compare steps by chapter, since every step from `concept-open` on carries it. Steps that a page can show again (a concept reopened, a test's results restored after a reload) are counted once per visit (`components/landing/track.ts`), so a repeat does not make a step look busier than the one before it. The four route funnels are `route-start` → `route-done` for each `at`; read them open too, since most readers reach the level check, the situations and the quiz maker from the menu, not the home page. They measure the four need statements in section 8. Pages viewed are counted by the provider itself, so a funnel can also start from a page (the chapter list, or the five-step walk) rather than a step.

Provider notes, checked against each provider's documentation: Umami accepts named events with data on every plan; Vercel's custom events need a Pro or Enterprise plan.

### Friction reduction

Each step a reader must take to reach value is a place they can stop. Already removed: an account is not needed to read, practise or keep progress. Removed in this round: finding the sign-in email (section 3).

Interaction cost is "the sum of efforts, mental and physical" that a reader spends to reach a goal: reading, scrolling, looking, typing, waiting for pages, switching attention and remembering (Raluca Budiu, Nielsen Norman Group, 2013, reviewed 2024). Two costs were removed in the principles audit (principle 38):

- **Waiting.** The glossary was 565 KB to download (2.6 MB once unpacked), because every definition went out three times: in the list, in the page's structured data, and again in the data React sends with the page. Each term also repeated its chapter's title and address. The structured data now lists each term's name and address only (its definition is in its chapter's structured data, under the same address), and each chapter is sent once. The page is now 331 KB (1.5 MB unpacked), with the same 1,526 terms, chapter links and filter.
- **Remembering.** Practice forgot the reader's choices on every visit, so someone who always practises one unit, 40 at a time, set it again each time. It now keeps what to practise, which units, how many and the pace of a timed test on the device. Links that choose a unit or mode still win, and the one-off filters (timed, weak or started chapters only) are not kept.

Checked and kept: every form field says what it takes (`type="email"`, `autocomplete="email"`, a keyboard to match, and Enter labelled Send or Search); the weekly email asks for one field; the closing button on the home page opens Chapter 1 directly. The revision page carries every chapter's summary on one page (266 KB), so a chapter's "revision sheet" link downloads all of them; splitting it by unit is proposed in `docs/principles-audit.md` (38), since it changes the page's purpose.

### A/B testing plan

Not run; it needs traffic. The first candidate is the progress framing in section 1 against a plain "Done" message, measured by `chapter-done` per reader who opens a chapter's first concept.

Sample size for a two-sided test at α = 0.05 and 80% power, by the standard two-proportion formula:

| Baseline completion | Effect to detect | Readers per arm |
| --- | --- | --- |
| 10% | to 12% | 3,841 |
| 10% | to 13% | 1,774 |
| 30% | to 33% | 3,763 |

Rules, following Kohavi, Tang and Xu (2020): fix the sample size before starting, run whole weeks, do not stop early because a result looks significant, check that the two arms received the expected share of readers before reading the result, and name one primary metric in advance. Until a single test can reach these numbers in about four weeks, use the funnel counts and the usability test instead.

## 8. Human-centred design

No study in this section has been run; each needs real readers, and none can be claimed from code. The need statements under "Design thinking" are written, as hypotheses for the interviews to test.

### Usability test (five readers)

Nielsen and Landauer (1993) modelled how many usability problems each extra tester finds; on that model, five testers find most problems that are common, and several small rounds find more than one large one.

- **Who:** five readers new to the site, at least two on phones.
- **How:** moderated, 30 minutes, thinking aloud; the moderator does not help.
- **Tasks:**
  1. From the home page, find what the site teaches and start reading.
  2. Finish one concept and mark it done.
  3. Find what the glossary says about a term from that concept.
  4. Come back later and continue where you left off.
  5. Sign in to the community.
  6. Find the passage a concept quotes and copy its citation.
- **Measure:** completion, time, errors, and one sentence on how it felt (the reflective level).
- **Report:** each problem with how many readers met it and how badly.

### Card sort and tree test

- **Open card sort** (15 readers): cards are the site's 20 or so pages and tools; readers group and name them. Compare their groups with the three in `content/nav.ts`.
- **Tree test** (30 readers): the menu as a plain tree, with eight "where would you find…" tasks. Record success and the first click. A first-click rate under two thirds on a task marks a label to change.

### Design thinking

The order is: understand (interviews and the usability test), define (the problems, ranked), make (the smallest change), test (again with five readers).

**Defining the problem.** A user need statement has three parts: "[A user] needs [need] in order to accomplish [goal]." The user is a researched kind of reader; the need is the reader's, written as what they must do rather than as a feature or a screen; the goal is what meeting the need gets them; and each statement has a measure that says whether the goal is met. A project usually has several, with smaller statements for single releases under them (Sarah Gibbons, Nielsen Norman Group, "User need statements", 2019, reviewed 2026).

The site names four kinds of reader (the four ways in on the home page, `ROUTES` in `content/landing.ts`, and the FAQ's "Who is it for?"). Each has a statement below. **These are hypotheses.** Gibbons says statements should be built from qualitative research; these are built from the site's own account of whom it serves, and no reader has been interviewed. They say what the interviews should test, and they are to be rewritten, and ranked, from what readers say.

| Reader | Needs | In order to | The site's answer | Measure |
| --- | --- | --- | --- | --- |
| New to management | to judge quickly whether the subject, taught this way, suits them | decide whether to give it more time | The five-step walk (`/learn/start`) | `route-done` per `route-start` (`at`: start); then `concept-done` |
| Studying a course | to know which parts they already understand, and to pace the rest to a fixed date | cover the course without rereading what they know | Level check, study plan, practice and review | `route-done` (`at`: check); `chapter-test-done` per chapter |
| New to managing at work | to connect a problem in front of them to an idea that explains it | act on the problem with more than instinct | Workplace situations, the index by problem on `/learn`, the community | `route-done` (`at`: apply); `community-join` |
| Teaching a class | to check what a class has understood of a topic, with little time to prepare | decide what to teach next | Quiz maker, revision sheets | `route-done` (`at`: quiz) |

**Pages against needs.** Each of the 23 entries in the site map (`content/nav.ts`) serves at least one of the four, and each of the four is served by at least one page:

- New to management: Start here, the classical texts, the reading guide, one idea a week.
- Studying a course: practice and review, revision sheets, formula sheet, level check, study plan, your progress, map of the chapters, backup and transfer, all study tools, glossary.
- New to managing at work: workplace situations, community.
- Teaching a class: quiz maker, revision sheets.
- All four: the home page, the chapters, the Hindi edition, corrections, privacy, the feed.

**What the interviews should test first.**

1. Whether these are the four readers who come, and in what shares. The site's counts can say which way in is pressed; only interviews can say who pressed it and why.
2. Whether any reader comes for the classical passages, which are the site's premise, or comes for the subject and meets the passages there. No statement names the passages, because none of the four readers is known to have asked for them; the answer decides how prominent they should be.
3. Whether the readers at work need an idea, as the statement assumes, or someone to ask, which the community answers instead.

## 9. Design systems

**Design tokens.** The site's colours, sizes, timings and type sizes are tokens in two stylesheets: `app/(landing)/landing.css` for learning and `app/(app)/product.css` for the community. Changed in this round:

- `scripts/check-design.mjs` runs on every deploy and fails if a token both sheets declare has a different value in either theme.
- `design/tokens.json` holds the tokens in the W3C Design Tokens Community Group format (Format Module 2025.10, its first stable version, with its Color Module). Run `npm run tokens` after changing the CSS; the deploy fails if the file is out of date. Sizes, timings, curves and type families, the same in both themes, are in `base`; `light` and `dark` each hold every colour and shadow, so a tool can take one theme whole. Colours are sRGB objects with a hex fallback, a colour mixed with transparent is that colour with an alpha, shadows are objects with a colour and four lengths, and type families are lists. The format has no fluid size, so the page margin (`--pad`, a `clamp()`) is kept as the CSS says it under the file's `$extensions` rather than given a false single value.
- Timings come from their tokens. The site answers every gesture at one set of paces (`--t-press`, `--t-hover`, `--t-move`, `--t-enter`); the deploy fails if a stylesheet writes out a duration one of them names.

**Atomic design.** Frost's model has five levels, worked on together rather than in order: atoms, which cannot be broken down without ceasing to work; molecules, small groups of atoms that do one job; organisms, sections built from molecules, atoms or other organisms; templates, which place components into a page's layout and fix its content structure; and pages, the templates filled with real content, which test whether the levels below hold (Frost, chapter 2).

Every component is sorted in `design/components.json`, with a sixth kind for components that add behaviour to a page rather than a piece the reader reads (hiding the header, counting steps, page transitions). `npm run check:design` fails when a component is missing from the file, listed twice, or renders a component above its own level, so a molecule that grows into an organism has to be moved or split. The levels hold 9 atoms, 26 molecules, 46 organisms, 3 templates and 9 behaviour components. Examples:

| Level | Examples |
| --- | --- |
| Atoms | Tokens, `Arrow`, `Brand`, `Icon`, `DueBadge`, the `Tag` and `Meter` in `Evidence`, the community's `Chip` and `Avatar` |
| Molecules | `Progress`, `ChapterStart`, `CiteThis`, `SharePassage`, `ReportProblem`, `Listen`, `TextSize`, `Theme`, `Toast`, `WeeklySignup`, `SignInForm` |
| Organisms | `SiteHeader`, `ContinueBand`, `UnitTabs`, `LessonCard`, `PassageQuote`, `Pairings`, `Practice`, `Planner`, `SiteSearch`, `MapExplorer`, `Composer`, `FeedPost`, the calculators |
| Templates | `PageShell`, the community `Shell` and its `AppProvider`, the landing layout |
| Pages | `app/(landing)/…`, `app/(app)/…` |
| Behaviour | `HeaderHide`, `HashLanding`, `PageTransition`, `NavProgress`, `TrackClicks`, `SiteAnalytics` |

Pages were tested with the site's most extreme real content in the principles audit (principle 40): the longest and shortest chapter titles, the chapters with the most and fewest concepts, the longest concept title, and the glossary's longest term and longest unbroken words, at 320 and 390 pixels. No page scrolls sideways; wide tables scroll inside their own labelled box, which a keyboard can reach.

**Component library.** A component library is a set of predetermined, reusable interface elements, kept in one place for designers and developers, each documented with a unique name, a description of what it is and how it is used, the attributes that can be adjusted, its states and its code (Therese Fessenden, "Design Systems 101", Nielsen Norman Group, 2021). The components live in `components/landing`, `components/learn` and `components/app`. `design/components.md` is their catalogue: every component by level, with what it is, what it takes and where it is used. `npm run check:design` builds it from `design/components.json` and the comment at the top of each component, and fails when a component has no such comment or the catalogue is out of date, so the catalogue cannot fall behind the code. States are shown in the interface itself (pressed, busy, disabled, current) and described in the comments rather than in the catalogue. The library is not published as a separate package; with one product, a package would add work without a second user.

## Sources

- Fessenden, T. (2021, reviewed 2026). Design systems 101. Nielsen Norman Group. nngroup.com/articles/design-systems-101/
- Frost, B. *Atomic Design*, chapter 2, "Atomic design methodology". atomicdesign.bradfrost.com
- Gibbons, S. (2019, reviewed 2026). User need statements. Nielsen Norman Group. nngroup.com/articles/user-need-statements/
- Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. *American Psychologist*.
- Johnson, E. J., and Goldstein, D. (2003). Do defaults save lives? *Science*.
- Kivetz, R., Urminsky, O., and Zheng, Y. (2006). The goal-gradient hypothesis resurrected. *Journal of Marketing Research*.
- Kohavi, R., Tang, D., and Xu, Y. (2020). *Trustworthy Online Controlled Experiments*. Cambridge University Press.
- Nielsen, J., and Landauer, T. K. (1993). A mathematical model of the finding of usability problems. *Proceedings of INTERCHI '93*. doi:10.1145/169059.169166
- Norman, D. A. (2004). *Emotional Design: Why We Love (or Hate) Everyday Things*. Basic Books.
- Nunes, J. C., and Drèze, X. (2006). The endowed progress effect. *Journal of Consumer Research*, 32(4), 504–512.
- Umami documentation, "Tracker functions". docs.umami.is/docs/tracker-functions
- Vercel documentation, "Custom events". vercel.com/docs/analytics/custom-events
- W3C Design Tokens Community Group (2025). Design Tokens Format Module 2025.10. w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/
- W3C Design Tokens Community Group (2025). Design Tokens Color Module 2025.10. w3.org/community/reports/design-tokens/CG-FINAL-color-20251028/
