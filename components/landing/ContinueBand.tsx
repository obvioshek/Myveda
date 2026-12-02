"use client";

import Link from "next/link";
import Arrow from "./Arrow";
import { LAST_CH_KEY, LAST_HREF_KEY, LAST_KEY, LAST_OF_KEY, useDevice } from "./device";
import { useDone } from "@/components/learn/progress";

// Shown only to a returning visitor, known only from this device: a quiet band
// above the hero with a way back to the concept they opened last. Where the
// device knows its chapter, the band also says how close that chapter is to
// done, because a goal in sight pulls harder than one far off (the
// goal-gradient effect; see docs/design-disciplines.md).
export default function ContinueBand() {
  const last = useDevice(LAST_KEY);
  const href = useDevice(LAST_HREF_KEY);
  const chapter = useDevice(LAST_CH_KEY);
  const of = Number(useDevice(LAST_OF_KEY)) || 0;
  const done = useDone();
  if (!last) return null;
  const slug = (href.split("#")[0] ?? "").split("/").pop() ?? "";
  const n = slug ? Math.min(of, [...done].filter(id => id.startsWith(`${slug}#`)).length) : 0;
  const left = of - n;
  const pct = of ? Math.round((n / of) * 100) : 0;
  return (
    <div className="band-continue">
      <div className="wrap band-in">
        <i className="sq" aria-hidden="true" />
        <span className="label">Where you left off</span>
        <b>{last}</b>
        {chapter && of > 0 && (
          <span className="band-pg">
            <span className="pg-bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
            <span>{left === 0 ? `${chapter}: all ${of} concepts done` : `${n} of ${of} done in ${chapter}, ${left} to go`}</span>
          </span>
        )}
        <Link className="resume" href={href || "/learn"}>Continue<Arrow /></Link>
      </div>
    </div>
  );
}
