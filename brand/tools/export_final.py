"""Export the final logo (direction A) set: SVG masters plus PNG/ICO sizes."""
import os, subprocess
from make_logos import symbol_a, wordmark, svg, INK, INDIGO, WHITE
OUT = "/home/claude/brand/final"
os.makedirs(OUT, exist_ok=True)

def lockup(ink, sym_bg, sym_fg, name, pad=0, bg=None):
    s = 96
    sym = symbol_a(pad, pad, s, bg=sym_bg, fg=sym_fg)
    wm, ww = wordmark(pad + s + 28, pad + 62, ink)
    w, h = pad * 2 + s + 28 + ww + 4, pad * 2 + 112
    open(f"{OUT}/{name}.svg", "w").write(svg(w, h, sym + wm, bg))

lockup(INK, INDIGO, WHITE, "elina-logo")                 # on light backgrounds
lockup(WHITE, WHITE, INDIGO, "elina-logo-dark")          # on dark / indigo backgrounds
lockup(INK, INK, WHITE, "elina-logo-mono")               # one-colour (print, stamps)
open(f"{OUT}/elina-mark.svg", "w").write(svg(112, 112, symbol_a(6, 4, 100)))
open(f"{OUT}/elina-mark-white.svg", "w").write(svg(112, 112, symbol_a(6, 4, 100, bg=WHITE, fg=INDIGO)))
# app icon: white bubble on an indigo square (iOS/Android crop it themselves)
open(f"{OUT}/elina-app-icon.svg", "w").write(svg(512, 512, symbol_a(106, 100, 300, bg=WHITE, fg=INDIGO), INDIGO))

def png(src, dst, w=None, h=None):
    args = ["rsvg-convert", src, "-o", dst] + (["-w", str(w)] if w else []) + (["-h", str(h)] if h else [])
    subprocess.run(args, check=True)

os.makedirs(f"{OUT}/png", exist_ok=True)
for n in ["elina-logo", "elina-logo-dark", "elina-logo-mono"]:
    png(f"{OUT}/{n}.svg", f"{OUT}/png/{n}-600.png", w=600)
    png(f"{OUT}/{n}.svg", f"{OUT}/png/{n}-1200.png", w=1200)
for n in ["elina-mark", "elina-mark-white"]:
    for s in (512, 1024):
        png(f"{OUT}/{n}.svg", f"{OUT}/png/{n}-{s}.png", w=s)
for s in (180, 192, 512):
    png(f"{OUT}/elina-app-icon.svg", f"{OUT}/png/icon-{s}.png", w=s)
for s in (16, 32, 48):
    png(f"{OUT}/elina-mark.svg", f"/tmp/fav-{s}.png", w=s)
subprocess.run(["convert", "/tmp/fav-16.png", "/tmp/fav-32.png", "/tmp/fav-48.png", f"{OUT}/favicon.ico"], check=True)
print(sorted(os.listdir(OUT)), sorted(os.listdir(OUT + "/png")))
