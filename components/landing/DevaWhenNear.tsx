"use client";

import { useEffect } from "react";

// The home page's Sanskrit passages sit far below the first screen, and their
// typeface is a 180 KB download. Until one of them comes near the screen they
// are set in the device's own Devanagari (landing.css, .deva-later), so a phone
// draws the first screen without waiting on that file. When one comes within
// about a screen of view, this marks the page (data-deva) and the passages
// switch to Tiro Devanagari Sanskrit. A swap is all that changes, as when any
// web font arrives, so jumps to a #section land as before.
export default function DevaWhenNear() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.deva) return;
    const show = () => { root.dataset.deva = "1"; };
    const els = document.querySelectorAll(".deva-later [lang=\"sa\"]");
    if (!els.length || !("IntersectionObserver" in window)) { show(); return; }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { show(); io.disconnect(); }
    }, { rootMargin: "800px 0px" });
    els.forEach(el => io.observe(el));
    window.addEventListener("beforeprint", show);
    return () => { io.disconnect(); window.removeEventListener("beforeprint", show); };
  }, []);
  return null;
}
