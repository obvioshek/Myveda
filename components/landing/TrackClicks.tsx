"use client";

import { useEffect } from "react";
import { track, trackRouteDone, type Route, type Step } from "./track";

// Counts a press on any link or button marked data-track="<step>", with
// data-track-chapter when the step belongs to a chapter and data-track-at for
// where on the page it sits (hero, closing), so server-rendered
// pages can mark their steps without becoming client components. Loaded only
// when a visitor-count provider is set (SiteAnalytics).
export default function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-track]");
      if (!el) return;
      const data: Record<string, string> = {};
      const chapter = el.getAttribute("data-track-chapter");
      const at = el.getAttribute("data-track-at");
      if (el.getAttribute("data-track") === "route-done" && at) return trackRouteDone(at as Route);
      if (chapter) data.chapter = chapter;
      if (at) data.at = at;
      track(el.getAttribute("data-track") as Step, Object.keys(data).length ? data : undefined);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
