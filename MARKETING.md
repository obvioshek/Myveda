# The marketing system

Veda Verse markets itself with the same content it teaches. Each week the site
already shows one pair, a modern idea beside a passage from the Indian texts
("One idea a week", `content/learn/weekly.ts`), and emails it to subscribers.
The marketing system turns that same pair into the week's social posts, checks
them, and sends them to the owner to review and post. Nothing is ever posted
automatically: every public post is read and published by a person.

## What runs on its own

| When | What | Where |
| --- | --- | --- |
| After each production deploy | Changed pages are sent to Bing and the other IndexNow engines | `.github/workflows/indexnow.yml` |
| Sunday 08:00 IST | The coming week's drafts are emailed to `MARKETING_DIGEST_TO` | `app/api/marketing-digest`, `vercel.json` |
| Sunday 08:00 IST | The drafts appear in the run summary and as a download; the next 52 weeks are checked; every sitemap page is checked | `.github/workflows/marketing-weekly.yml` |
| On a pull request that touches content or this code | The same checks, so a change that would break a draft or a page is caught before it merges | same workflow |

A failed run makes GitHub email the repository's owner.

## The drafts

`lib/marketing/drafts.ts` builds, for each week:

- **Monday:** the LinkedIn post, a script for YouTube Short 1, the WhatsApp channel note.
- **Tuesday:** the Instagram carousel, and an outline for a Quora answer.
- **Wednesday:** the LinkedIn poll, from one of the chapter's own check questions.
- **Thursday:** the poll's answer (as a comment), an Instagram story quiz, a script for Short 2.
- **Friday:** the mix-up post, from the chapter's "Don't confuse it with" note.

Every sentence comes from the site: the chapter's opening example, its plain
definition, the passage with its reference, how they meet and where they
differ, the summary points, the check questions and their explanations. The
templates only arrange them, so every fact in a post can be traced to a chapter.
A pair the site marks as an interpretive parallel says so in its posts.

Links carry `utm_` tags (`utm_source=<channel>&utm_medium=social&utm_campaign=wk01-directing`),
placed before the `#`, so an analytics tool can tell which post sent each
reader. The campaign counts its weeks from site week 6 (7 December 2026), so
`wk01` is that week.

## The checks

Before a draft is shown, `checkDrafts()` stops it if it

- uses a word the site keeps out of its public voice (exam, UPSC, UGC, NET, JRF, syllabus, prelims, aspirant, cut-off, PYQ; "marks" is flagged for a look);
- quotes a passage other than exactly as the site gives it, or without its reference;
- presents an interpretive parallel without saying so;
- links anywhere but the site, or without tracking tags;
- runs over a platform's limit (a LinkedIn poll's 140-character question and 30-character options, for example).

`scripts/marketing/site-check.mjs` checks that robots.txt names the sitemap and
lets crawlers in, that the IndexNow key and the feed are served, and that every
page in the sitemap answers 200 with a title, a description and its own
canonical address, and is not marked noindex.

## Running it by hand

```
npm run marketing:drafts                          # next week's drafts
npm run marketing:drafts -- --week 8 --weeks 4    # site weeks 8 to 11
npm run marketing:drafts -- --json --out drafts   # as JSON, one file a week
npm run marketing:check                           # check the next 52 weeks
npm run site:check                                # check the live site
```

## What still needs a person

- **Accounts.** The LinkedIn page, Instagram, YouTube channel, WhatsApp channel and Quora profile are the owner's to open. The drafts do not depend on them.
- **Posting.** Each draft is reviewed, edited if needed, and posted by hand, or scheduled in a tool the owner signs up for. A scheduler's API could later take the JSON drafts, but only with a review step before anything goes out.
- **Pictures and video.** Carousels and Shorts need designing and recording from the scripts.
- **Saturday explainers** and Quora answers are written in full by hand from the outlines.
