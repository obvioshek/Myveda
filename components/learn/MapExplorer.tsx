"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import Arrow from "@/components/landing/Arrow";

// One chapter at the centre: the chapters whose ideas it builds on, and the
// ones that build on it. Choosing any of them moves it to the centre. A
// chapter's own page links to /learn/map#<its slug>, which opens on it.
// Each link carries its label: the sentence in the text that names the other
// chapter, or else the glossary terms the two share.
export type MapEdge = { slug: string; n: number; terms: string[]; why?: string };
export type MapNode = { slug: string; title: string; unitN: number; uses: MapEdge[]; usedBy: MapEdge[] };

const label = (l: MapEdge) => l.why ?? `Shared terms: ${l.terms.slice(0, 3).join(", ")}${l.terms.length > 3 ? ` and ${l.terms.length - 3} more` : ""}`;

function onHash(change: () => void) {
  window.addEventListener("hashchange", change);
  return () => window.removeEventListener("hashchange", change);
}

export default function MapExplorer({ nodes, start }: { nodes: MapNode[]; start: string }) {
  const [chosen, setAt] = useState<string | null>(null);
  const hash = useSyncExternalStore(onHash, () => location.hash.slice(1), () => "");
  const by = new Map(nodes.map(n => [n.slug, n]));
  const c = by.get(chosen ?? (by.has(hash) ? hash : start)) ?? nodes[0];
  const units = [...new Set(nodes.map(n => n.unitN))];
  const side = (list: MapEdge[], heading: string, empty: string) => (
    <div className="mx-side">
      <span className="label">{heading}</span>
      {list.length === 0 ? <p className="ci-fine">{empty}</p> : (
        <ul>
          {list.map(l => {
            const o = by.get(l.slug)!;
            return (
              <li key={l.slug}>
                <button type="button" onClick={() => setAt(l.slug)}><b>{o.title}</b><span>Unit {o.unitN}</span><span className="mx-why">{label(l)}</span><span className="sr-only">Put it at the centre.</span><Arrow /></button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
  return (
    <div className="mxp">
      <div className="tl-f mxp-pick">
        <label htmlFor="mxp-ch">Put a chapter at the centre</label>
        <span className="tl-hint" id="mxp-hint">Or choose one of its neighbours below.</span>
        <div className="tl-in"><select id="mxp-ch" aria-describedby="mxp-hint" value={c.slug} onChange={e => setAt(e.target.value)}>
          {units.map(u => (
            <optgroup key={u} label={`Unit ${u}`}>
              {nodes.filter(n => n.unitN === u).map(n => <option key={n.slug} value={n.slug}>{n.title}</option>)}
            </optgroup>
          ))}
        </select></div>
      </div>
      <div className="mxp-grid" aria-live="polite">
        {side(c.uses, "Builds on", "It builds on no other chapter: a good place to start.")}
        <div className="mxp-c">
          <span className="label red">Unit {c.unitN}</span>
          <b>{c.title}</b>
          <Link className="more" href={`/learn/${c.slug}`} prefetch={false}>Open the chapter<Arrow /></Link>
        </div>
        {side(c.usedBy, "Leads to", "No later chapter builds on it.")}
      </div>
    </div>
  );
}
