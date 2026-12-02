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
| 2 | Content consistency | Content | todo |
| 3 | Source credibility | Content | todo |
| 4 | Actionability | Content | todo |
| 5 | Chunking | Learning | todo |
| 6 | Dual coding | Learning | todo |
| 7 | Cognitive load | Learning | todo |
| 8 | Concept mapping | Learning | todo |
| 9 | Active recall | Learning | todo |
| 10 | Spaced repetition | Learning | todo |
| 11 | Progressive disclosure | Attention and layout | todo |
| 12 | Processing fluency | Attention and layout | todo |
| 13 | Attention | Attention and layout | todo |
| 14 | Pre-attentive cues | Attention and layout | todo |
| 15 | Serial position | Attention and layout | todo |
| 16 | Isolation (Von Restorff) | Attention and layout | todo |
| 17 | Signalling | Attention and layout | todo |
| 18 | Redundancy | Attention and layout | todo |
| 19 | Coherence | Attention and layout | todo |
| 20 | Worked examples | Attention and layout | todo |
| 21 | Six-part structure (hook, context, core, visual, summary, next step) | Structure | todo |
| 22 | Why it matters, as a reason to read | Structure | todo |
| 23 | Nudges | Behavioural design | todo |
| 24 | Choice architecture | Behavioural design | todo |
| 25 | Behavioural economics | Behavioural design | todo |
| 26 | Norman's three levels | Emotional design | todo |
| 27 | Microinteractions | Interaction design | todo |
| 28 | Affordances | Interaction design | todo |
| 29 | Signifiers | Interaction design | todo |
| 30 | Taxonomy | Information architecture | todo |
| 31 | Ontology | Information architecture | todo |
| 32 | Gestalt grouping | Visual psychology | todo |
| 33 | Figure and ground | Visual psychology | todo |
| 34 | Visual perception (contrast, size, legibility) | Visual psychology | todo |
| 35 | Content modelling | Content strategy | todo |
| 36 | Editorial governance | Content strategy | todo |
| 37 | Funnels | Conversion | todo |
| 38 | Friction reduction | Conversion | todo |
| 39 | Design thinking (problem framing) | Human-centred design | todo |
| 40 | Atomic design | Design systems | todo |
| 41 | Design tokens | Design systems | todo |
| 42 | Component library | Design systems | todo |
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
