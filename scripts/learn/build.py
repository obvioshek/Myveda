"""Build a unit's content files from its Python sources.

    python3 scripts/learn/build.py unit5 [unit8 ...]

Reads scripts/learn/<unit>/ch*.py (each defines CHAPTER) and glossary.py, and
writes content/learn/units/unit-N/chapters.json, glossary.json, lessons/*.ts
and lessons/index.ts. The unit's index.ts is written by hand.
"""

import glob
import importlib.util
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)

TEXTS_NONE = "None yet. No classical passage has been checked against this unit's concepts, so its lessons have none."


def load(path):
    spec = importlib.util.spec_from_file_location(os.path.basename(path)[:-3], path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def camel(slug):
    parts = slug.split("-")
    return parts[0] + "".join(p[:1].upper() + p[1:] for p in parts[1:])


def ts(s):
    return json.dumps(s, ensure_ascii=False)


def lesson_ts(lessons):
    out = ['import { ask, type Lesson } from "@/content/learn/lesson-kit";', "", "const lessons: Lesson[] = ["]
    for l in lessons:
        out.append("  {")
        out.append(f"    blockId: {ts(l['blockId'])},")
        out.append(f"    name: {ts(l['name'])},")
        out.append(f"    intro: {ts(l['intro'])},")
        out.append("    before: {")
        out.append(f"      q: {ts(l['before']['q'])},")
        out.append("      choices: [")
        for c in l["before"]["choices"]:
            out.append(f"        {{ label: {ts(c['label'])}, reveal: {ts(c['reveal'])} }},")
        out.append("      ],")
        out.append("    },")
        out.append(f"    lead: {ts(l['lead'])},")
        out.append("    check: [")
        for q, right, wrong, why in l["check"]:
            out.append(f"      ask({ts(q)}, {ts(right)}, {ts(wrong)}, {ts(why)}),")
        out.append("    ],")
        out.append("    lens: [],")
        out.append(f"    reflect: {ts(l['reflect'])},")
        out.append("    summary: {")
        out.append("      points: [")
        for pt in l["points"]:
            out.append(f"        {ts(pt)},")
        out.append("      ],")
        out.append(f"      memory: {ts(l['memory'])},")
        out.append("    },")
        out.append("  },")
    out += ["];", "", "export default lessons;", ""]
    return "\n".join(out)


def slugify(s):
    s = s.lower().replace("&", " and ").replace("–", "-").replace("—", "-").replace("σ²", "variance")
    s = s.replace("β", "beta").replace("’", "").replace("'", "")
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def other_glossary_ids(unit_dir_name):
    ids = {}
    for f in glob.glob(os.path.join(ROOT, "content/learn/units/unit-*/glossary.json")):
        if os.path.basename(os.path.dirname(f)) == unit_dir_name:
            continue
        for t in json.load(open(f)):
            ids[t["id"]] = os.path.basename(os.path.dirname(f))
    return ids


def clean_def(d):
    d = re.sub(r"(\w)- (?!and |or |to )(\w)", r"\1-\2", d)
    d = d.replace(" ,", ",").strip()
    if len(d) > 200:
        sentences = re.split(r"(?<=[.!?])\s+", d)
        out = ""
        for s in sentences:
            if len(out) + len(s) + (1 if out else 0) > 200:
                break
            out = (out + " " + s).strip()
        d = out or d
    return d


def build_glossary(unit, unit_dir, slugs):
    g = load(os.path.join(HERE, unit, "glossary.py"))
    src = json.load(open(os.path.join(HERE, unit, "glossary-source.json")))
    taken = other_glossary_ids(os.path.basename(unit_dir))
    n_of = {s: i + 1 for i, s in enumerate(slugs)}
    terms, seen, problems = [], set(), []
    rows = [(t, d) for t, d in src if t not in g.DROP] + list(getattr(g, "ADD", []))
    for term, d in rows:
        term = g.RENAME.get(term, term)
        d = g.FIX.get(term, d)
        slug = g.place(term, d)
        if slug not in n_of:
            problems.append(f"no chapter for {term!r} ({slug})")
            continue
        tid = slugify(term)
        if tid in taken:
            print(f"  skip {term!r}: id {tid} already in {taken[tid]}")
            continue
        if tid in seen:
            problems.append(f"duplicate id {tid}")
            continue
        seen.add(tid)
        d = clean_def(d)
        if len(d) > 200:
            problems.append(f"definition too long for {term!r}: {len(d)}")
        letter = next(ch for ch in term.upper() if ch.isalpha())
        terms.append({"id": tid, "letter": letter, "term": term, "def": d, "chapter": n_of[slug]})
    if problems:
        raise SystemExit("\n".join(problems))
    terms.sort(key=lambda t: t["term"].lower())
    return terms


def build(unit):
    n = int(unit.replace("unit", ""))
    unit_dir = os.path.join(ROOT, f"content/learn/units/unit-{n}")
    os.makedirs(os.path.join(unit_dir, "lessons"), exist_ok=True)
    files = sorted(glob.glob(os.path.join(HERE, unit, "ch*.py")))
    chapters, lesson_files = [], []
    for i, f in enumerate(files, 1):
        c = load(f).CHAPTER
        blocks, lessons = [], []
        for blk in c["blocks"]:
            lessons.append(blk["lesson"])
            blocks.append({"id": blk["id"], "title": blk["title"], "html": blk["html"]})
        assert len({b["id"] for b in blocks}) == len(blocks), c["slug"]
        chapters.append({"n": i, "slug": c["slug"], "title": c["title"], "short": c["short"], "scope": c["scope"],
                         "group": c["group"], "blocks": blocks, "lensNote": None, "pairings": []})
        open(os.path.join(unit_dir, "lessons", c["slug"] + ".ts"), "w").write(lesson_ts(lessons))
        lesson_files.append(c["slug"])
    json.dump({"textsUsed": TEXTS_NONE, "chapters": chapters},
              open(os.path.join(unit_dir, "chapters.json"), "w"), ensure_ascii=False, indent=1)
    imports = "\n".join(f'import {camel(s)} from "./{s}";' for s in sorted(lesson_files))
    entries = "\n".join(f'  "{s}": {camel(s)},' for s in lesson_files)
    open(os.path.join(unit_dir, "lessons", "index.ts"), "w").write(
        f"// Unit {n}'s guided lessons, one file per chapter, keyed by chapter slug. Generated by\n"
        f"// scripts/learn/build.py from scripts/learn/{unit}/; edit the Python sources, not this file.\n\n"
        f'{imports}\nimport type {{ Lesson }} from "@/content/learn/lesson-kit";\n\n'
        f"const lessons: Record<string, Lesson[]> = {{\n{entries}\n}};\n\nexport default lessons;\n")
    terms = build_glossary(unit, unit_dir, lesson_files)
    json.dump(terms, open(os.path.join(unit_dir, "glossary.json"), "w"), ensure_ascii=False, indent=1)
    nb = sum(len(c["blocks"]) for c in chapters)
    print(f"{unit}: {len(chapters)} chapters, {nb} concepts, {len(terms)} terms")


if __name__ == "__main__":
    for u in sys.argv[1:]:
        build(u)
