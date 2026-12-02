"use client";

import Link from "next/link";
import Icon from "@/components/app/Icon";
import { useApp } from "@/components/app/AppProvider";

// What a member sees when their Edition is empty, as it is for everyone in a
// new community: three useful first steps instead of a blank page.
export default function StartHere({ profileHref, hasLine }: { profileHref: string; hasLine: boolean }) {
  const { openCompose } = useApp();
  return (
    <section className="start" aria-labelledby="startH">
      <div className="kicker red">Getting started</div>
      <h2 id="startH">Your Edition fills as members post in your subjects.</h2>
      <p className="start-lede">Until then, here are three good ways to begin.</p>
      <ol className="start-steps">
        <li>
          <span className="start-n" aria-hidden="true">1</span>
          <div className="start-t">
            <b>Ask your first question</b>
            <span>About an idea from a chapter, or a problem you are facing at work. Say what your question rests on.</span>
          </div>
          <button className="btn btn-primary" type="button" onClick={() => openCompose()}><Icon name="plus" size={16} />Ask a question</button>
        </li>
        <li>
          <span className="start-n" aria-hidden="true">2</span>
          <div className="start-t">
            <b>Read a chapter</b>
            <span>Each concept takes a few minutes, with a cited passage from a classical text wherever one meets it.</span>
          </div>
          <Link className="btn btn-secondary" href="/learn">Open the chapters</Link>
        </li>
        <li>
          <span className="start-n" aria-hidden="true">3</span>
          <div className="start-t">
            <b>{hasLine ? "Review your profile" : "Complete your profile"}</b>
            <span>A line about your work tells members whose answer they are reading.</span>
          </div>
          <Link className="btn btn-secondary" href={profileHref}>Go to your profile</Link>
        </li>
      </ol>
    </section>
  );
}
