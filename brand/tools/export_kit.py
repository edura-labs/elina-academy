"""Elina Academy logo kit: full logo, wordmark and icon, each in colour/dark/one-colour
variants, as SVG (text as paths), transparent PNG and vector PDF."""
import os, shutil, subprocess
from textpath import text_path, glyph_bounds, UNB, ONEST
from make_logos import bubble, wordmark, svg, INK, INDIGO, WHITE

KIT = "/home/claude/brand/kit/elina-academy-logo-kit"
shutil.rmtree(KIT, ignore_errors=True)

def e_glyph(x, y, s):
    """The white 'e' inside the bubble, as in make_logos.symbol_a."""
    k = s / 100
    size = 74 * k
    b = glyph_bounds(UNB(700), "e", size)
    gx = x + 50 * k - (b[0] + b[2]) / 2
    gy = y + 44 * k + (b[1] + b[3]) / 2
    d, _ = text_path(UNB(700), "e", size, gx, gy)
    return d

def icon(x, y, s, bubble_fill, e_fill=None, uid="m"):
    """Speech-bubble 'e'. e_fill=None knocks the e out (true one-colour)."""
    d = e_glyph(x, y, s)
    if e_fill:
        return bubble(x, y, s, bubble_fill) + f'<path d="{d}" fill="{e_fill}"/>'
    return (f'<defs><mask id="{uid}" maskUnits="userSpaceOnUse">'
            f'{bubble(x, y, s, "#fff")}<path d="{d}" fill="#000"/></mask></defs>'
            f'<g mask="url(#{uid})">{bubble(x, y, s, bubble_fill)}</g>')

# Tight bounds of the wordmark ("elina" over "ACADEMY") at size 64, baseline y=62.
TOP = 62 - max(glyph_bounds(UNB(700), c, 64)[3] for c in "elina")
WM_BOTTOM = 62 + 64 * 0.48 - min(glyph_bounds(ONEST(600), c, 64 * 0.24)[1] for c in "ACADEMY")
BUBBLE_H = 106  # bubble incl. tail at s=100

def write(group, name, w, h, body):
    for sub in ("svg", "png", "pdf"):
        os.makedirs(f"{KIT}/{group}/{sub}", exist_ok=True)
    path = f"{KIT}/{group}/svg/{name}.svg"
    open(path, "w").write(svg(w, h, body))
    return path

def full(name, ink, bub, e):
    s = 96
    wm, ww = wordmark(s + 28, 62, ink)
    return write("full-logo", name, s + 28 + ww + 2, s * BUBBLE_H / 100,
                 icon(0, 0, s, bub, e, uid=name) + wm)

def word(name, ink):
    wm, ww = wordmark(0, 62 - TOP, ink)
    return write("wordmark", name, ww + 2, WM_BOTTOM - TOP, wm)

def mark(name, bub, e):
    return write("icon", name, 100, BUBBLE_H, icon(0, 0, 100, bub, e, uid=name))

jobs = [
    (full("elina-logo-colour", INK, INDIGO, WHITE), (512, 1024, 2048)),
    (full("elina-logo-reversed", WHITE, WHITE, INDIGO), (512, 1024, 2048)),
    (full("elina-logo-black", INK, INK, None), (512, 1024, 2048)),
    (full("elina-logo-white", WHITE, WHITE, None), (512, 1024, 2048)),
    (word("elina-wordmark-ink", INK), (512, 1024, 2048)),
    (word("elina-wordmark-indigo", INDIGO), (512, 1024, 2048)),
    (word("elina-wordmark-white", WHITE), (512, 1024, 2048)),
    (mark("elina-icon-colour", INDIGO, WHITE), (256, 512, 1024)),
    (mark("elina-icon-reversed", WHITE, INDIGO), (256, 512, 1024)),
    (mark("elina-icon-black", INK, None), (256, 512, 1024)),
    (mark("elina-icon-white", WHITE, None), (256, 512, 1024)),
]
# Square app / profile-picture icon: white bubble on an indigo square.
os.makedirs(f"{KIT}/icon/svg", exist_ok=True)
sq = f"{KIT}/icon/svg/elina-icon-square.svg"
open(sq, "w").write(svg(512, 512, icon(106, 97, 300, WHITE, INDIGO), INDIGO))
jobs.append((sq, (512, 1024)))

for src, widths in jobs:
    group = src.split("/")[-3]; stem = os.path.basename(src)[:-4]
    for w in widths:
        subprocess.run(["rsvg-convert", "-w", str(w), "-o", f"{KIT}/{group}/png/{stem}-{w}.png", src], check=True)
    subprocess.run(["rsvg-convert", "-f", "pdf", "-o", f"{KIT}/{group}/pdf/{stem}.pdf", src], check=True)
print("TOP", round(TOP, 2), "BOTTOM", round(WM_BOTTOM, 2))
