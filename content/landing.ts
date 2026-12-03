// Copy for the landing page, kept out of the components so the words can
// change without touching markup. It follows the Veda Verse Modernist site design (v2)
// and its copy review: every verse shown is cited, nothing is invented, and a
// slot with no verified content stays empty rather than showing a placeholder.

export const CONTACT_EMAIL = "admin@myvedaverse.in";

// What the site is, in the words every footer uses (the home page's and
// PageShell's), so the site describes itself the same way everywhere.
export const SITE_ABOUT = "Management in plain words, set beside India’s classical texts wherever the two meet. Made by an independent team in India.";

// The site's own profiles on other platforms, listed in the home page's
// structured data ("sameAs") so search engines and AI tools can tell they
// belong to this site and not to another business with a similar name. Add
// each full profile address here once the account exists, for example
// "https://www.linkedin.com/company/myvedaverse". Leave out any profile that
// doesn't exist yet: an address that leads nowhere does more harm than none.
export const SOCIAL_PROFILES: readonly string[] = [];

// The community lives in the app. Signed-in members land on their home;
// anyone else is sent to sign in first.
export const COMMUNITY_HREF = "/signin";

// The notes beside the example thread, numbered to match its markers. Each is
// a rule the app enforces (see the README's "Rules the backend enforces"): keep
// them true to it. Each name is a short sentence, so the five read as a set.
export const COMMUNITY_NOTES = [
  { name: "Replies are grouped, never ranked", line: "Each sits under how it relates: answers, builds on, disagrees. Nothing climbs by votes." },
  { name: "Every answer says what it rests on", line: "Lived, Told and My view say so plainly. Documented needs a source that points to a page or an entry." },
  { name: "Disagreeing needs a reason", line: "It comes first, so the argument stays on the idea." },
  { name: "Helpful is private", line: "The writer is thanked in their inbox. Nobody sees a total, not even them." },
  { name: "You choose the label", line: "The app may suggest one; you always have the last word." },
];

// "Start where you are": one route for each kind of reader the site serves.
// Each names a real page and says only what that page does.
export const ROUTES = [
  { who: "New to management", title: "See how it all works in 15 minutes", line: "Five ideas, each beside a classical passage. The quickest way to find out whether this is for you.", href: "/learn/start", cta: "Start here" },
  { who: "Studying a course", title: "Find out what you already know", line: "A 20-minute check shows what to skim and what to read first in each unit. The study plan then paces you, week by week, to your date.", href: "/learn/check", cta: "Check your level" },
  { who: "Managing at work", title: "Solve a real workplace problem", line: "Twelve situations from working life. Choose the idea that helps most, see why, then bring your own question to the community.", href: "/learn/apply", cta: "See the situations" },
  { who: "Teaching a class", title: "Build a class quiz in minutes", line: "Choose questions from any unit for a class or study group, and share them as one link. Revision sheets give each chapter on a page.", href: "/learn/quiz", cta: "Make a quiz" },
] as const;

// Questions a first-time visitor asks, answered only with what the site does
// today (checked against the privacy page, the Hindi edition and the tools).
// The same words go into the page's FAQ structured data.
export const FAQ = [
  { q: "Is it really free?", a: "Yes. The chapters, the glossary and every study tool are free, and none of them needs an account. There are no advertisements, and we do not sell data." },
  { q: "Do I need to sign up?", a: "Only to ask and answer in the community. You sign in with your email address and a link we send you; there is no password to create or remember." },
  { q: "Who is it for?", a: "Anyone learning management: students of a management course, people who have just begun to manage at work, and teachers who want questions and revision material for a class." },
  { q: "Why put management beside classical texts?", a: "Many questions management asks, about motivation, leadership or fair exchange, were argued over long before the word existed. Each passage is cited to its text and marked Documented, where the modern idea is a fair reading of the passage, or My view, where the link is an interpretation offered for reflection. The texts are read as arguments, not as scripture." },
  { q: "Can I trust what I read here?", a: "Every passage names its source, and every correction since publishing is listed with its date on the corrections page. Translations are paraphrases, so check a reference against your own edition before quoting it. If you spot a mistake, the “Report a problem” link at the foot of every page reaches the team." },
  { q: "Does it work on my phone, even offline?", a: "Yes. Pages you open are kept for reading without a connection, and “Save all chapters” keeps the whole course on your device. Your progress stays in your browser, and a backup link moves it to another phone or computer." },
  { q: "Is there a Hindi version?", a: "The Hindi edition has begun: an introduction, the five-step walk, the words that do not translate, and the full glossary for Unit 1. The chapters and study tools are in English for now." },
] as const;
