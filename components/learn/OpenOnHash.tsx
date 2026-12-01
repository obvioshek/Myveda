"use client";

import { useEffect } from "react";

// The chapter list keeps each unit's chapters folded (a <details>), so the
// page opens short. A link to a unit ("/learn#unit-3", the unit buttons at
// the top of the page, a search result) unfolds that unit's chapters.
export default function OpenOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      const d = el?.querySelector<HTMLDetailsElement>("details.ci-unit-list");
      if (d && !d.open) d.open = true;
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
