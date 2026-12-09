"""Turn text into SVG path data using a font file (so logos need no web fonts)."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

FONTS = "/home/claude/fonttest/node_modules/@fontsource"
_cache = {}


def font(name):
    if name not in _cache:
        _cache[name] = TTFont(name)
    return _cache[name]


def text_path(fontfile, text, size, x=0.0, y=0.0, tracking=0.0):
    """Return (path_d, width). y is the baseline. tracking is in em units (e.g. 0.1)."""
    f = font(fontfile)
    upm = f["head"].unitsPerEm
    scale = size / upm
    cmap = f.getBestCmap()
    gs = f.getGlyphSet()
    hmtx = f["hmtx"]
    parts = []
    cx = 0.0
    for i, ch in enumerate(text):
        gname = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        tpen = TransformPen(pen, (scale, 0, 0, -scale, x + cx, y))
        gs[gname].draw(tpen)
        parts.append(pen.getCommands())
        cx += hmtx[gname][0] * scale
        if i < len(text) - 1:
            cx += tracking * size
    return " ".join(parts), cx


def glyph_bounds(fontfile, ch, size):
    """Bounds (xMin, yMin, xMax, yMax) in px, y up, for one glyph at size."""
    from fontTools.pens.boundsPen import BoundsPen
    f = font(fontfile)
    gs = f.getGlyphSet()
    scale = size / f["head"].unitsPerEm
    bp = BoundsPen(gs)
    gs[f.getBestCmap()[ord(ch)]].draw(bp)
    return tuple(v * scale for v in bp.bounds)


UNB = lambda w: f"{FONTS}/unbounded/files/unbounded-latin-{w}-normal.woff2"
ONEST = lambda w: f"{FONTS}/onest/files/onest-latin-{w}-normal.woff2"
