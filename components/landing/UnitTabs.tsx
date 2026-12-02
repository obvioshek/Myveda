"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Arrow from "./Arrow";
import Progress from "@/components/learn/Progress";
import { LAST_HREF_KEY, useDevice } from "./device";

// Only the chapters a panel shows travel with the page; the rest of a unit is
// its count and its chapter addresses (to open on the unit last read). A
// chapter's progress ids are rebuilt here from its block ids.
export type TabUnit = {
  id: string; n: number; title: string; blurb: string; count: number; hrefs: string;
  chapters: { slug: string; n: string; no: number; title: string; minutes: number; blocks: string[] }[];
};

// One unit at a time instead of a wall of every chapter. The tab opens on the
// unit the reader was last in, if this device remembers one; each chapter shows
// how far the reader has got. A unit shows its first few chapters (the home
// page picks them) and a link to the rest on the chapter index, so the home
// page stays a short overview. Every panel is in the page, so the links are
// there without JavaScript too.
export default function UnitTabs({ units }: { units: TabUnit[] }) {
  const last = useDevice(LAST_HREF_KEY);
  const [chosen, setChosen] = useState<string | null>(null);
  const lastUnit = units.find(u => u.hrefs.split(" ").includes(last.split("#")[0]))?.id;
  const active = chosen ?? lastUnit ?? units[0].id;
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // The arrow keys move between tabs, and Home and End go to the first and
  // last, as tabs do everywhere.
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const end = e.key === "Home" ? 0 : e.key === "End" ? units.length - 1 : -1;
    if (!step && end < 0) return;
    e.preventDefault();
    const j = end >= 0 ? end : (i + step + units.length) % units.length;
    setChosen(units[j].id);
    tabs.current[j]?.focus();
  };

  return (
    <div className="ut">
      <div className="ut-tabs" role="tablist" aria-label="Units" style={{ "--tabs": units.length } as React.CSSProperties}>
        {units.map((u, i) => (
          <button
            key={u.id}
            ref={el => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`ut-tab-${u.id}`}
            aria-selected={active === u.id}
            aria-controls={`ut-panel-${u.id}`}
            tabIndex={active === u.id ? 0 : -1}
            className="ut-tab"
            onClick={() => setChosen(u.id)}
            onKeyDown={e => onKey(e, i)}
          >
            <span className="ut-n">Unit {u.n}</span>
            <span className="ut-t">{u.title}</span>
            <span className="ut-c">{u.count} chapters</span>
          </button>
        ))}
      </div>
      {units.map(u => (
        <div key={u.id} role="tabpanel" id={`ut-panel-${u.id}`} aria-labelledby={`ut-tab-${u.id}`} hidden={active !== u.id} className="ut-panel">
          <p className="ut-blurb">{u.blurb}</p>
          <ol className="grid g3 chap">
            {u.chapters.map(c => (
              <li key={c.slug} className="cell chap-c">
                <Link href={`/learn/${c.slug}`} prefetch={false}>
                  <span className="chap-n" lang="sa" aria-hidden="true">{c.n}</span>
                  <span className="chap-body"><span className="chap-t">{c.title}</span><span className="chap-meta">Chapter {c.no} · {c.minutes} min<Progress ids={c.blocks.map(b => `${c.slug}#${b}`)} compact /></span></span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ol>
          {u.count > u.chapters.length && (
            <Link className="ut-all" href={`/learn#${u.id}`} prefetch={false}>All {u.count} chapters of Unit {u.n}<Arrow /></Link>
          )}
        </div>
      ))}
    </div>
  );
}
