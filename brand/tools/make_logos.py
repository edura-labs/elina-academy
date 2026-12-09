"""Generate the three Elina Academy logo directions as SVG (text converted to paths)."""
import os
from textpath import text_path, glyph_bounds, UNB, ONEST, FONTS

OUT = "/home/claude/brand/out"
os.makedirs(OUT, exist_ok=True)

INK, INDIGO, SUN, PALM, CORAL, WHITE, CLOUD = (
    "#16142B", "#3B2FD9", "#FFC53D", "#12A150", "#FF6B4A", "#FFFFFF", "#F5F6FB")
UNB_EXT = UNB(700)


def svg(w, h, body, bg=None):
    rect = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" '
            f'width="{w:.0f}" height="{h:.0f}">{rect}{body}</svg>')


def wordmark(x, y, ink, size=64, sub=True, dotless_i=False, accent=None):
    """'elina' in Unbounded 700, 'ACADEMY' below in Onest 600. y = baseline of 'elina'."""
    if dotless_i:
        d1, w1 = text_path(UNB(700), "el", size, x, y)
        d2, w2 = text_path(UNB_EXT, "ı", size, x + w1, y)
        d3, w3 = text_path(UNB(700), "na", size, x + w1 + w2, y)
        d = f"{d1} {d2} {d3}"
        width = w1 + w2 + w3
        # accent sits where the tittle was: a small speech-bubble shaped acute
        ib = glyph_bounds(UNB_EXT, "ı", size)
        cx = x + w1 + (ib[0] + ib[2]) / 2
        top = y - ib[3]
        s = size / 64
        acc = (f'<path transform="translate({cx + 2 * s:.2f},{top - 6 * s:.2f}) scale({0.62 * s:.3f}) rotate(-28)" '
               f'd="M-7,-14 h14 a7,7 0 0 1 7,7 v6 a7,7 0 0 1 -7,7 h-5 l-9,8 l2,-8 a7,7 0 0 1 -9,-7 v-6 a7,7 0 0 1 7,-7 z" '
               f'fill="{accent}"/>')
    else:
        d, width = text_path(UNB(700), "elina", size, x, y)
        acc = ""
    out = f'<path d="{d}" fill="{ink}"/>' + acc
    if sub:
        sd, sw = text_path(ONEST(600), "ACADEMY", size * 0.24, x + size * 0.04, y + size * 0.48,
                           tracking=0.42)
        out += f'<path d="{sd}" fill="{ink}"/>'
        width = max(width, sw)
    return out, width


# ---------- A. Speech-bubble "e" ----------
def bubble(x, y, s, fill):
    """A rounded speech bubble of size s at (x, y); tail at lower left."""
    k = s / 100
    return (f'<path transform="translate({x},{y}) scale({k:.4f})" fill="{fill}" '
            'd="M30,0 H70 A30,30 0 0 1 100,30 V58 A30,30 0 0 1 70,88 H34 L12,106 L16,86 '
            'A30,30 0 0 1 0,58 V30 A30,30 0 0 1 30,0 Z"/>')


def symbol_a(x, y, s, bg=INDIGO, fg=WHITE):
    k = s / 100
    size = 74 * k
    b = glyph_bounds(UNB(700), "e", size)
    gx = x + 50 * k - (b[0] + b[2]) / 2
    gy = y + 44 * k + (b[1] + b[3]) / 2
    d, _ = text_path(UNB(700), "e", size, gx, gy)
    return bubble(x, y, s, bg) + f'<path d="{d}" fill="{fg}"/>'


# ---------- B. Two voices ----------
def symbol_b(x, y, s, uid, a=SUN, b=PALM, mid=INDIGO):
    k = s / 100
    def P(px, py): return f"{x+px*k:.2f},{y+py*k:.2f}"
    r = 34 * k
    lc = f'<circle cx="{x+35*k:.2f}" cy="{y+40*k:.2f}" r="{r:.2f}"/>'
    rc = f'<circle cx="{x+65*k:.2f}" cy="{y+40*k:.2f}" r="{r:.2f}"/>'
    lt = f'<path d="M{P(12,58)} L{P(5,90)} L{P(34,72)} Z"/>'
    rt = f'<path d="M{P(88,58)} L{P(95,90)} L{P(66,72)} Z"/>'
    return (f'<defs><clipPath id="c{uid}"><circle cx="{x+35*k:.2f}" cy="{y+40*k:.2f}" r="{r:.2f}"/></clipPath></defs>'
            f'<g fill="{a}">{lc}{lt}</g><g fill="{b}">{rc}{rt}</g>'
            f'<g fill="{mid}" clip-path="url(#c{uid})">{rc}</g>')


# ---------- C. Tone-mark monogram ----------
def symbol_c(x, y, s, bg=INDIGO, fg=WHITE, accent=CORAL):
    k = s / 100
    body = f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{28*k}" fill="{bg}"/>'
    size = 86 * k
    b = glyph_bounds(UNB(700), "e", size)
    gx = x + 50 * k - (b[0] + b[2]) / 2
    gy = y + 58 * k + (b[1] + b[3]) / 2
    d, _ = text_path(UNB(700), "e", size, gx, gy)
    s2 = k * 0.85
    acc = (f'<path transform="translate({x+62*k:.2f},{y+22*k:.2f}) scale({s2:.3f}) rotate(-28)" '
           'd="M-7,-14 h14 a7,7 0 0 1 7,7 v6 a7,7 0 0 1 -7,7 h-5 l-9,8 l2,-8 a7,7 0 0 1 -9,-7 v-6 a7,7 0 0 1 7,-7 z" '
           f'fill="{accent}"/>')
    return body + f'<path d="{d}" fill="{fg}"/>' + acc


def lockup(symbol_fn, name, ink, bg=None, **kw):
    s = 96
    sym = symbol_fn(0, 0, s, **kw) if kw else symbol_fn(0, 0, s)
    wm, ww = wordmark(s + 28, 62, ink)
    w, h = s + 28 + ww + 4, 112
    open(f"{OUT}/{name}.svg", "w").write(svg(w, h, sym + wm, bg))
    return w, h


def tone_lockup(name, ink, accent, bg=None):
    wm, ww = wordmark(0, 70, ink, size=72, dotless_i=True, accent=accent)
    w, h = ww + 6, 112
    open(f"{OUT}/{name}.svg", "w").write(svg(w, h, wm, bg))


def mark(fn, name, **kw):
    open(f"{OUT}/{name}.svg", "w").write(svg(112, 112, fn(6, 4, 100, **kw)))


if __name__ == "__main__":
    lockup(symbol_a, "A-lockup", INK)
    open(f"{OUT}/A-lockup-dark.svg", "w").write(
        open(f"{OUT}/A-lockup.svg").read().replace(f'fill="{INK}"', f'fill="{WHITE}"'))
    mark(symbol_a, "A-mark")

    lockup(lambda x, y, s: symbol_b(x, y, s, "L"), "B-lockup", INK)
    open(f"{OUT}/B-lockup-dark.svg", "w").write(
        open(f"{OUT}/B-lockup.svg").read().replace(f'fill="{INK}"', f'fill="{WHITE}"'))
    mark(lambda x, y, s: symbol_b(x, y, s, "M"), "B-mark")

    tone_lockup("C-lockup", INK, CORAL)
    tone_lockup("C-lockup-dark", WHITE, SUN)
    mark(symbol_c, "C-mark")
    print(sorted(os.listdir(OUT)))
