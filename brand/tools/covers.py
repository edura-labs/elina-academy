"""Elina Academy social covers: indigo ground, reversed logo, headline, brand circles.
Text is converted to paths, so the SVGs need no fonts. Content sits in each platform's safe box."""
import math, os, subprocess
from textpath import text_path, glyph_bounds, UNB, ONEST
from make_logos import bubble, wordmark, svg, INK, INDIGO, SUN, PALM, CORAL, WHITE

OUT = "/home/claude/brand/kit/elina-academy-logo-kit/social-covers"
SKY, LAV, ON_INDIGO = "#38BDF8", "#A49DFF", "#DCD9FF"

def e_glyph(x, y, s):
    k = s / 100; size = 74 * k
    b = glyph_bounds(UNB(700), "e", size)
    gx = x + 50 * k - (b[0] + b[2]) / 2
    gy = y + 44 * k + (b[1] + b[3]) / 2
    return text_path(UNB(700), "e", size, gx, gy)[0]

def logo_reversed():
    """White bubble with indigo e, white wordmark. Returns (body, w, h) at native size."""
    s = 96
    wm, ww = wordmark(s + 28, 62, WHITE)
    body = bubble(0, 0, s, WHITE) + f'<path d="{e_glyph(0, 0, s)}" fill="{INDIGO}"/>' + wm
    return body, s + 28 + ww + 2, s * 1.06

HEAD = "Speak the language of home."
SUB = "Live online Hausa & Igbo classes  ·  elinaacademy.com"

def content(stack):
    """Logo, divider, text block. stack=True puts text under the logo (for tall boxes)."""
    lb, lw, lh = logo_reversed()
    hs, ss = 58, 32
    hd, hw = text_path(UNB(700), HEAD, hs, 0, 0, tracking=-0.02)
    sd, sw = text_path(ONEST(500), SUB, ss, 0, 0)
    tw = max(hw, sw)
    if not stack:
        L = 150 / lh  # logo height 150 beside a 2-line text block
        gap = 56
        tx = lw * L + gap * 2 + 3
        th = hs * 0.78 + 22 + ss
        ty = (150 - th) / 2 + hs * 0.78
        body = (f'<g transform="scale({L:.4f})">{lb}</g>'
                f'<rect x="{lw*L+gap:.1f}" y="8" width="3" height="134" rx="1.5" fill="{ON_INDIGO}" opacity="0.5"/>'
                f'<path transform="translate({tx:.1f},{ty:.1f})" d="{hd}" fill="{WHITE}"/>'
                f'<path transform="translate({tx:.1f},{ty+22+ss:.1f})" d="{sd}" fill="{ON_INDIGO}"/>')
        return body, tx + tw, 150
    L = 120 / lh
    w = max(lw * L, tw)
    lx = (w - lw * L) / 2
    hx, sx = (w - hw) / 2, (w - sw) / 2
    body = (f'<g transform="translate({lx:.1f},0) scale({L:.4f})">{lb}</g>'
            f'<path transform="translate({hx:.1f},{120+44+hs*0.78:.1f})" d="{hd}" fill="{WHITE}"/>'
            f'<path transform="translate({sx:.1f},{120+44+hs*0.78+24+ss:.1f})" d="{sd}" fill="{ON_INDIGO}"/>')
    return body, w, 120 + 44 + hs * 0.78 + 24 + ss * 1.1

def circle_hits(cx, cy, r, box):
    x0, y0, x1, y1 = box
    nx, ny = min(max(cx, x0), x1), min(max(cy, y0), y1)
    return math.hypot(cx - nx, cy - ny) < r

def cover(name, W, H, box, stack=False, deco=()):
    body, cw, ch = content(stack)
    bx0, by0, bx1, by1 = box
    k = min((bx1 - bx0) / cw, (by1 - by0) / ch)
    ox = bx0 + ((bx1 - bx0) - cw * k) / 2
    oy = by0 + ((by1 - by0) - ch * k) / 2
    used = (ox - 24, oy - 24, ox + cw * k + 24, oy + ch * k + 24)
    shapes = ""
    for fx, fy, fr, col in deco:  # fractions of W, H, and radius as a fraction of H
        cx, cy, r = fx * W, fy * H, fr * H
        while r > 6 and circle_hits(cx, cy, r, used):
            r *= 0.9
        if r > 6:
            shapes += f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{col}"/>'
    doc = svg(W, H, shapes + f'<g transform="translate({ox:.1f},{oy:.1f}) scale({k:.4f})">{body}</g>', INDIGO)
    os.makedirs(OUT, exist_ok=True)
    path = f"{OUT}/{name}.svg"
    open(path, "w").write(doc)
    subprocess.run(["rsvg-convert", "-o", f"{OUT}/{name}.png", path], check=True)
    return path, round(k, 3)

DECO = [(0.97, 0.02, 0.62, SUN), (0.80, 0.92, 0.11, CORAL), (0.93, 0.86, 0.17, PALM),
        (0.70, 0.12, 0.05, SKY), (0.03, 0.08, 0.10, LAV)]

jobs = [
    # name, W, H, content box (x0,y0,x1,y1), stacked?
    ("linkedin-company-cover-1512x256", 1512, 256, (330, 52, 1180, 204), False),
    ("linkedin-company-cover-3024x512", 3024, 512, (660, 104, 2360, 408), False),
    ("linkedin-personal-banner-1584x396", 1584, 396, (500, 70, 1260, 290), False),
    ("facebook-cover-1640x624", 1640, 624, (330, 110, 1310, 470), True),
    ("x-header-1500x500", 1500, 500, (380, 90, 1150, 370), True),
    ("youtube-banner-2560x1440", 2560, 1440, (560, 520, 2000, 920), True),
]
for name, W, H, box, stack in jobs:
    print(name, cover(name, W, H, box, stack, DECO))
