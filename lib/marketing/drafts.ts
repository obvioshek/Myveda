// The week's social posts, drafted from the site's own content: the pair
// that "One idea a week" shows (content/learn/weekly.ts), the chapter's
// opening example, its plain definition, its check questions and its
// "Don't confuse it with" notes. Nothing is written here that the site does
// not already say: the templates only arrange the site's sentences, so every
// passage, reference and fact in a draft can be traced to a chapter.
//
// Drafts are never posted from here. They are read, edited and posted by a
// person; checkDrafts() catches what should never reach them.

import { PRIMARY_DOMAIN } from "../site";
import { HOW, chapterBySlug, lessonsFor } from "../../content/learn/index";
import { mixupsFor } from "../../content/learn/mixups";
import { WEEKLY_PATH, weekDates, weekItem } from "../../content/learn/weekly";

/** The campaign counts its weeks from the site's week 6 (7 December 2026), so wk01 is site week 6. */
export const CAMPAIGN_FIRST_WEEK = 6;
export const SITE = `https://${PRIMARY_DOMAIN}`;

export type Channel = "linkedin" | "instagram" | "youtube" | "whatsapp" | "quora";

export type Draft = {
  /** Stable id within the week, such as "mon-linkedin-post". */
  id: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
  channel: Channel;
  /** What it is, such as "LinkedIn main post". */
  kind: string;
  /** The text to post, or the script to record. */
  text: string;
  /** Poll options, where the draft is a poll. */
  options?: string[];
  /** The tagged link that goes with it, if the channel takes links. */
  link?: string;
  /** Notes for whoever posts it; never posted. */
  note?: string;
};

export type WeekDrafts = {
  /** The site's week number. */
  week: number;
  /** The campaign's own week label, such as "wk01". */
  label: string;
  campaign: string;
  dates: string;
  title: string;
  chapter: string;
  lesson: string;
  drafts: Draft[];
};

// Plain text from the site's limited HTML.
const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

const pick = (html: string, re: RegExp) => {
  const m = html.match(re);
  return m ? plain(m[1]) : "";
};

/** The passage's parts: its English rendering, the original script, transliteration and reference. */
export function quoteParts(quoteHtml: string) {
  const english = pick(quoteHtml, /(“[^”]*”)/);
  const original = pick(quoteHtml, /<span lang="(?:ta|sa)"[^>]*>([\s\S]*?)<\/span>/);
  const translit = pick(quoteHtml, /<i lang="[a-z]{2}-Latn"[^>]*>([\s\S]*?)<\/i>/);
  const ref = pick(quoteHtml, /<span class="ref">([\s\S]*?)<\/span>/);
  return { english, original, translit, ref };
}

/** A short campaign slug from the concept's name, such as "directing". */
export function slugWord(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(w => w && !["the", "a", "an", "and", "of", "why", "how", "must", "be", "is", "from", "to", "set", "against"].includes(w))
    .slice(0, 2)
    .join("-") || "idea";
}

/** A site link tagged for analytics; the tags go before any "#". */
export function tagged(path: string, source: Channel, campaign: string) {
  const [p, hash] = path.split("#");
  const q = `utm_source=${source}&utm_medium=social&utm_campaign=${campaign}`;
  return `${SITE}${p}${p.includes("?") ? "&" : "?"}${q}${hash ? `#${hash}` : ""}`;
}

export const campaignWeek = (siteWeek: number) => siteWeek - CAMPAIGN_FIRST_WEEK + 1;
export const campaignLabel = (siteWeek: number) => {
  const n = campaignWeek(siteWeek);
  return n >= 1 ? `wk${String(n).padStart(2, "0")}` : `pre${CAMPAIGN_FIRST_WEEK - siteWeek}`;
};

// LinkedIn's poll limits: a 140-character question and up to four options of 30.
const POLL_Q = 140;
const POLL_OPT = 30;

export function weekDrafts(week: number): WeekDrafts {
  const it = weekItem(week);
  const [path, blockId] = it.href.split("#");
  const slug = path.replace(/^\/learn\//, "");
  const chapter = chapterBySlug(slug);
  if (!chapter) throw new Error(`No chapter for ${it.href}`);
  const block = chapter.blocks.find(b => b.id === blockId) ?? chapter.blocks[0];
  const lesson = (lessonsFor(slug) ?? []).find(l => l.blockId === block.id);

  const hook = pick(block.html, /<p class="why">([\s\S]*?)<\/p>/);
  const def = pick(block.html, /<span class="k">In plain words<\/span>([\s\S]*?)<\/p>/);
  const mixups = mixupsFor(block.html).map(plain);
  const q = quoteParts(it.quote);
  const label = campaignLabel(week);
  const campaign = `${label}-${slugWord(it.modern)}`;
  const link = (c: Channel) => tagged(it.href, c, campaign);
  const cite = `${q.english} (${q.ref})`;
  const name = it.concept;
  // A "view" pair is the site's own interpretive reading, and every post says so.
  const caveat = it.kind === "view" ? HOW.view : "";
  // "Where they differ: the couplet…", keeping capitals that begin a name.
  const differs = it.differs.replace(/^(The|This|These|A|An|Both|Each) /, m => m.toLowerCase());
  const pairLine = `${it.modern}, beside ${q.ref}`;

  // The poll: a check question that fits LinkedIn's limits, the scenario kind first.
  const checks = lesson?.check ?? [];
  const fits = checks.filter(k => k.q.length <= POLL_Q && k.options.length <= 4 && k.options.every(o => o.length <= POLL_OPT));
  const poll = [...fits].sort((a, b) => b.q.length - a.q.length)[0];
  const story = checks.find(k => k !== poll) ?? poll;

  const drafts: Draft[] = [];
  drafts.push({
    id: "mon-linkedin-post",
    day: "Monday",
    channel: "linkedin",
    kind: "LinkedIn main post",
    text: [
      hook,
      def && `In plain words: ${def}`,
      `${q.ref} puts it this way: ${q.english}`,
      caveat,
      plain(it.how),
      `Where they differ: ${differs}`,
      `Both readings, with the original text: ${link("linkedin")}`,
      "#management #organisationalbehaviour #indianphilosophy",
    ].filter(Boolean).join("\n\n"),
    link: link("linkedin"),
  });
  drafts.push({
    id: "mon-youtube-short-1",
    day: "Monday",
    channel: "youtube",
    kind: "Short 1 script (about 45 seconds)",
    text: [
      `0 to 5 s, on screen: ${it.modern}.`,
      hook && `5 to 15 s: ${hook}`,
      def && `15 to 25 s: ${def}`,
      `25 to 38 s, on screen: ${q.original}${q.translit ? ` (${q.translit})` : ""} ${q.english} ${q.ref}`,
      `38 to 45 s: ${it.differs} Close on "Read both on ${PRIMARY_DOMAIN}".`,
    ].filter(Boolean).join("\n"),
    link: link("youtube"),
    note: `Title: ${it.modern} and ${q.ref}. Put the link in the description.${caveat ? ` Say on screen that this is an interpretive parallel: ${caveat}` : ""}`,
  });
  drafts.push({
    id: "mon-whatsapp-note",
    day: "Monday",
    channel: "whatsapp",
    kind: "WhatsApp channel note",
    text: `This week's idea: ${name.charAt(0).toLowerCase()}${name.slice(1)}. ${cite} The modern idea and the passage, side by side: ${link("whatsapp")}`,
    link: link("whatsapp"),
  });
  const slides = [
    hook || it.modern,
    def || it.modern,
    ...(lesson?.summary.points ?? []).slice(0, 2),
    `${q.original} ${q.english} ${q.ref}`,
    ...(caveat ? [caveat] : []),
    `Where they differ: ${differs}`,
    `The full chapter, ${it.chapter}: link in profile.`,
  ];
  drafts.push({
    id: "tue-instagram-carousel",
    day: "Tuesday",
    channel: "instagram",
    kind: "Instagram carousel",
    text: slides.map((s, i) => `${i + 1}. ${s}`).join("\n") + `\n\nCaption, first line: ${pairLine}.`,
    note: `Write alt text for each slide. The profile link should be ${tagged(WEEKLY_PATH, "instagram", "weekly")}.`,
  });
  drafts.push({
    id: "tue-quora-answer",
    day: "Tuesday",
    channel: "quora",
    kind: "Quora answer outline",
    text: [
      `Look for a question on ${name.toLowerCase()} and answer it in full from the chapter:`,
      def && `- the plain definition: ${def}`,
      ...(lesson?.summary.points ?? []).map(p => `- ${p}`),
      `- close with ${cite} and the chapter link.`,
    ].filter(Boolean).join("\n"),
    link: link("quora"),
    note: "Answer only a question that matches the chapter; never paste the same answer twice.",
  });
  if (poll) {
    drafts.push({
      id: "wed-linkedin-poll",
      day: "Wednesday",
      channel: "linkedin",
      kind: "LinkedIn poll",
      text: plain(poll.q),
      options: poll.options,
      note: "Run it for one week.",
    });
    drafts.push({
      id: "thu-linkedin-poll-answer",
      day: "Thursday",
      channel: "linkedin",
      kind: "Poll answer, as a comment",
      text: `The chapter's answer: ${poll.options[poll.answer]}. ${plain(poll.why)} The full chapter: ${link("linkedin")}`,
      link: link("linkedin"),
    });
  }
  if (story) {
    drafts.push({
      id: "thu-instagram-story-quiz",
      day: "Thursday",
      channel: "instagram",
      kind: "Instagram story quiz",
      text: `${plain(story.q)}\nNext frame: ${story.options[story.answer]}. ${plain(story.why)}`,
      options: story.options,
    });
  }
  if (mixups.length) {
    drafts.push({
      id: "thu-youtube-short-2",
      day: "Thursday",
      channel: "youtube",
      kind: "Short 2 script (about 30 seconds)",
      text: `${mixups[0]} Close on the chapter link.`,
      link: link("youtube"),
    });
    drafts.push({
      id: "fri-linkedin-mixup",
      day: "Friday",
      channel: "linkedin",
      kind: "LinkedIn mix-up post and Instagram card",
      text: [...mixups, `The full chapter: ${link("linkedin")}`].join("\n\n"),
      link: link("linkedin"),
    });
  }

  return {
    week,
    label,
    campaign,
    dates: weekDates(week).label,
    title: pairLine,
    chapter: it.chapter,
    lesson: `${SITE}${it.href}`,
    drafts,
  };
}

// ---- The copy guard ----

/**
 * Words the site keeps out of its public voice. Case-sensitive where the word
 * is an acronym, so "network" is not caught by NET.
 */
const BANNED: [RegExp, string, Problem["level"]?][] = [
  [/\bexams?\b/i, "exam"],
  [/\bexamination/i, "examination"],
  [/\bUPSC\b/, "UPSC"],
  [/\bUGC\b/, "UGC"],
  [/\bNET\b/, "NET"],
  [/\bJRF\b/, "JRF"],
  [/\bsyllab/i, "syllabus"],
  [/\bprelims?\b/i, "prelims"],
  [/\baspirants?\b/i, "aspirant"],
  [/\bcut-?offs?\b/i, "cut-off"],
  [/\bPYQs?\b/, "PYQ"],
  // "Marks" can be a fair word in a chapter on appraisal, so it is only flagged.
  [/\bmarks\b/i, "marks", "warning"],
  [/Key points\. Expect/, "Key points. Expect"],
];

const LIMITS: Partial<Record<string, number>> = {
  "mon-linkedin-post": 3000,
  "fri-linkedin-mixup": 3000,
  "thu-linkedin-poll-answer": 1250,
  "mon-whatsapp-note": 1000,
  "tue-quora-answer": 5000,
};

export type Problem = { week: number; id: string; level: "error" | "warning"; message: string };

/** Everything that would stop a draft being posted as written. */
export function checkDrafts(w: WeekDrafts): Problem[] {
  const out: Problem[] = [];
  const it = weekItem(w.week);
  const q = quoteParts(it.quote);
  const add = (id: string, level: Problem["level"], message: string) => out.push({ week: w.week, id, level, message });

  if (!q.english || !q.ref) add("pair", "error", "The passage has no English rendering or no reference on the site.");
  if (it.kind === "view" && !w.drafts.find(d => d.id === "mon-linkedin-post")?.text.includes(HOW.view)) {
    add("mon-linkedin-post", "error", "An interpretive pair must say that it is one.");
  }
  if (!w.drafts.some(d => d.id === "wed-linkedin-poll")) add("pair", "warning", "No check question fits a LinkedIn poll; write the poll by hand.");
  if (!w.drafts.some(d => d.id === "fri-linkedin-mixup")) add("pair", "warning", "The concept has no mix-up note; write the Friday post by hand.");

  for (const d of w.drafts) {
    const all = [d.text, ...(d.options ?? [])].join("\n");
    for (const [re, word, level = "error"] of BANNED) if (re.test(all)) add(d.id, level, `Contains "${word}", which the site keeps out of its public voice.`);
    const max = LIMITS[d.id];
    if (max && d.text.length > max) add(d.id, "error", `${d.text.length} characters, over the ${max} limit.`);
    if (d.id === "wed-linkedin-poll") {
      if (d.text.length > POLL_Q) add(d.id, "error", `Poll question is ${d.text.length} characters, over ${POLL_Q}.`);
      for (const o of d.options ?? []) if (o.length > POLL_OPT) add(d.id, "error", `Poll option "${o}" is over ${POLL_OPT} characters.`);
    }
    // Every passage must be the site's own words, with its reference.
    if (q.english && d.text.includes("“") && d.text.includes(q.english.slice(0, 20)) && !d.text.includes(q.english)) {
      add(d.id, "error", "The passage is not quoted exactly as the site gives it.");
    }
    if (q.english && d.text.includes(q.english) && !d.text.includes(q.ref)) add(d.id, "error", "The passage appears without its reference.");
    // Links: only the site, always tagged, tags before the "#".
    for (const url of all.match(/https?:\/\/[^\s)]+/g) ?? []) {
      if (!url.startsWith(SITE)) add(d.id, "error", `Links to ${url}, which is not the site.`);
      else if (!/[?&]utm_source=/.test(url.split("#")[0])) add(d.id, "error", `Link ${url} has no tracking tags before its "#".`);
    }
    if (/\[link\]|\bTODO\b|\bundefined\b/.test(d.text)) add(d.id, "error", "Has a placeholder or an empty value.");
  }
  return out;
}

/** The week's drafts as Markdown, for a review email, a job summary or a file. */
export function draftsMarkdown(w: WeekDrafts, problems: Problem[] = checkDrafts(w)): string {
  const lines: string[] = [
    `## ${w.label} · ${w.dates} · ${w.title}`,
    "",
    `Chapter: ${w.chapter}, ${w.lesson}. Campaign tag: \`${w.campaign}\`. Nothing here has been posted.`,
    "",
  ];
  if (problems.length) {
    lines.push("**Check before posting:**", "");
    for (const p of problems) lines.push(`- ${p.level === "error" ? "Error" : "Note"} (${p.id}): ${p.message}`);
    lines.push("");
  }
  for (const d of w.drafts) {
    lines.push(`### ${d.day} · ${d.kind}`, "");
    lines.push(...d.text.split("\n").map(l => (l ? `> ${l}` : ">")));
    if (d.options) lines.push("", `Options: ${d.options.join(" · ")}`);
    if (d.note) lines.push("", `_${d.note}_`);
    lines.push("");
  }
  return lines.join("\n");
}
