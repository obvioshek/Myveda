"""Helpers for writing a unit's chapters and lessons in Python.

Each chapter lives in scripts/learn/unitN/chNN_*.py and defines CHAPTER with
chapter(...). Each concept block carries its guided lesson, so the two are
written side by side. build.py turns a unit folder into
content/learn/units/unit-N/{chapters.json, glossary.json, lessons/}.

Numbers in worked examples are computed here and checked with assert, so a
slip in arithmetic fails the build instead of reaching a reader.
"""

import html as _html

INK, RED, DRED, GREY, MUTE = "#201e1d", "#ec3013", "#ae1800", "#eae9e9", "#605d5d"
FONT = 'font-family="Archivo,sans-serif"'


# ---------- Text pieces ----------

def why(t): return f'<p class="why">{t}</p>'
def p(t): return f"<p>{t}</p>"
def b(head, t): return f"<p><b>{head}</b> {t}</p>"
def eq(t): return f'<div class="eq">{t}</div>'
def mix(h, t): return f'<p class="mixup"><b>{h}</b> {t}</p>'
def cue(t): return f'<p class="cue">{t}</p>'
def ul(items): return "<ul>" + "".join(f"<li>{i}</li>" for i in items) + "</ul>"
def ol(items): return "<ol>" + "".join(f"<li>{i}</li>" for i in items) + "</ol>"


def defn(plain, exam):
    return (f'<div class="def"><p><span class="k">In plain words</span>{plain}</p>'
            f'<p><span class="k">Exam definition</span>{exam}</p></div>')


def deeper(*parts, who="for practitioners"):
    return f'<details class="deeper"><summary>Go deeper <span>{who}</span></summary>\n' + "\n".join(parts) + "\n</details>"


def table(label, head, rows):
    th = "".join(f"<th>{h}</th>" for h in head)
    body = "\n".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return (f'<div class="tb" role="region" aria-label="{label}" tabindex="0"><table>\n'
            f"<thead><tr>{th}</tr></thead>\n<tbody>\n{body}\n</tbody></table></div>")


# ---------- Figures (inline SVG) ----------

def fig(w, h, alt, inner, caption, maxw=None):
    return (f'<figure>\n<svg viewBox="0 0 {w} {h}" width="100%" style="max-width:{maxw or w}px;display:block" '
            f'role="img" aria-label="{alt}">{inner}</svg>\n<figcaption>{caption}</figcaption>\n</figure>')


def txt(x, y, s, size=13, weight=400, fill=INK, anchor="middle"):
    return f'<text x="{x}" y="{y}" {FONT} font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{s}</text>'


def rect(x, y, w, h, fill="none", stroke=INK, sw=2, rx=6):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'


def line(x1, y1, x2, y2, stroke=INK, sw=2, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" stroke-width="{sw}"{d}/>'


def path(d, stroke=INK, sw=2, fill="none", dash=None):
    ds = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<path d="{d}" stroke="{stroke}" stroke-width="{sw}" fill="{fill}"{ds}/>'


def arrow(x1, y1, x2, y2, stroke=INK, sw=2):
    import math
    a = math.atan2(y2 - y1, x2 - x1)
    l, s = 9, 0.45
    p1 = (x2 - l * math.cos(a - s), y2 - l * math.sin(a - s))
    p2 = (x2 - l * math.cos(a + s), y2 - l * math.sin(a + s))
    return (line(x1, y1, x2, y2, stroke, sw) +
            f'<polygon points="{x2:.1f},{y2:.1f} {p1[0]:.1f},{p1[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}" fill="{stroke}"/>')


def flow(steps, alt, caption, w=640, box_h=54, fill=GREY):
    """A left-to-right row of boxes joined by arrows, for a sequence of steps."""
    n = len(steps)
    gap = 22
    bw = (w - 20 - gap * (n - 1)) / n
    inner = []
    for i, s in enumerate(steps):
        x = 10 + i * (bw + gap)
        inner.append(rect(f"{x:.1f}", 10, f"{bw:.1f}", box_h, fill=fill, stroke=INK if i else RED))
        parts = s.split("|")
        for j, part in enumerate(parts):
            y = 10 + box_h / 2 + (j - (len(parts) - 1) / 2) * 15 + 4
            inner.append(txt(f"{x + bw / 2:.1f}", f"{y:.1f}", part, size=12, weight=600 if j == 0 else 400))
        if i < n - 1:
            inner.append(arrow(round(x + bw + 3, 1), 10 + box_h / 2, round(x + bw + gap - 3, 1), 10 + box_h / 2))
    return fig(w, box_h + 20, alt, "".join(inner), caption)


# ---------- Numbers ----------

def inr(n, sign=False, dec=0):
    """Rupees with Indian grouping: 1234567 -> ₹12,34,567."""
    neg = n < 0
    n = abs(n)
    whole = int(round(n)) if dec == 0 else int(n)
    frac = "" if dec == 0 else f"{n:.{dec}f}".split(".")[1]
    s = str(whole)
    if len(s) > 3:
        head, tail = s[:-3], s[-3:]
        groups = []
        while len(head) > 2:
            groups.insert(0, head[-2:])
            head = head[:-2]
        if head:
            groups.insert(0, head)
        s = ",".join(groups) + "," + tail
    out = "₹" + s + (("." + frac) if frac else "")
    if neg:
        return "−" + out
    return ("+" + out) if sign else out


def num(x, d=2):
    s = f"{x:,.{d}f}"
    return s.replace("-", "−")


def pct(x, d=1):
    s = f"{x:.{d}f}%"
    return s.replace("-", "−")


def close(a, b, tol=0.005):
    assert abs(a - b) <= tol, f"{a} != {b}"
    return a


# ---------- Blocks, lessons and chapters ----------

def concept(id, title, *parts, lesson):
    """A concept block and the guided lesson that explains it."""
    lesson = dict(lesson)
    lesson["blockId"] = id
    lesson.setdefault("name", title)
    return {"id": id, "title": title, "html": "\n".join(parts), "lesson": lesson}


def L(intro, before, lead, check, reflect, points, memory, name=None):
    """A guided lesson. before = (question, (label, reveal), (label, reveal));
    check = [(question, right, [wrong, ...], why), ...]."""
    q, c1, c2 = before
    assert len(check) >= 3, intro
    for c in check:
        assert c[1] not in c[2], c[0]
        assert len(set(c[2])) == len(c[2]), c[0]
    d = {"intro": intro, "before": {"q": q, "choices": [{"label": c1[0], "reveal": c1[1]}, {"label": c2[0], "reveal": c2[1]}]},
         "lead": lead, "check": check, "reflect": reflect, "points": points, "memory": memory}
    if name:
        d["name"] = name
    return d


def chapter(slug, title, scope, group, blocks, short=None):
    return {"slug": slug, "title": title, "short": short or title, "scope": scope, "group": group,
            "blocks": blocks}


def esc(s):
    return _html.escape(s, quote=False)
