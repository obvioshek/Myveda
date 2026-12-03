import type { Kind } from "@/content/learn";

// The two kinds of passage, always shown the same way: a solid tag when the text
// exists and the reading is fair, an outlined one when the link is an
// interpretation offered for reflection. The Hindi pages pass lang="hi" for the
// same tag with Hindi words, so both languages share one look.
const TAG_WORDS = { en: { documented: "Documented", view: "My view" }, hi: { documented: "प्रलेखित", view: "व्याख्या" } } as const;
export function Tag({ kind, lang = "en" }: { kind: Kind; lang?: keyof typeof TAG_WORDS }) {
  return <span className={kind === "documented" ? "lp-tag documented" : "lp-tag view"}>{TAG_WORDS[lang][kind]}</span>;
}

// A row of small squares, one per passage: filled for documented, hollow for
// interpretive, so a chapter's footing reads at a glance.
export function Meter({ documented, view }: { documented: number; view: number }) {
  return (
    <span className="ev-meter" role="img" aria-label={`${documented} marked Documented, ${view} marked My view`}>
      {Array.from({ length: documented }, (_, i) => <i key={`d${i}`} className="d" />)}
      {Array.from({ length: view }, (_, i) => <i key={`v${i}`} className="v" />)}
    </span>
  );
}
