"""Render Knowledge Centre diagrams from the same labels used by the articles.

Run from any directory with Python, Pillow and Node.js installed.
"""

import json
import math
import re
import subprocess
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "blog" / "assets"
SIZE = (1200, 630)
INK = "#193842"
PAPER = "#FFFEF9"
SECTIONS = {
    "policies": ("Reading a rule", "#EEF1E6", "#3D6755", "#E2EDD9"),
    "removal": ("Reporting a review", "#E4EEEB", "#24655A", "#D9E9DF"),
    "appeals": ("Following a decision", "#E5EDF2", "#365D75", "#DDE9EF"),
    "legal": ("Privacy & legal resources", "#F0EBE1", "#6B5939", "#F0E6CF"),
    "industry": ("Industry field guide", "#E3EEE9", "#34675A", "#D7E8DE"),
    "questions": ("Questions answered", "#E9EDF2", "#485E77", "#DDE5EE"),
    "troubleshooting": ("Troubleshooting", "#E7EEE8", "#436B4A", "#E1EBDA"),
    "cases": ("Case notebook", "#EFE9E1", "#805139", "#F3E1D4"),
    "tools": ("Working with evidence", "#E2EFEE", "#346568", "#D8EBE9"),
    "news": ("Policy updates", "#ECEBF0", "#5D5471", "#E5E1EC"),
}

# Prefer the type families used on the production machine; fall back to Linux.
FONT_NAMES = {
    "body": ("segoeui.ttf", "DejaVuSans.ttf"),
    "bold": ("segoeuib.ttf", "DejaVuSans-Bold.ttf"),
    "serif": ("georgia.ttf", "DejaVuSerif.ttf"),
}


@lru_cache(maxsize=None)
def font(style, size):
    for name in FONT_NAMES[style]:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    raise RuntimeError(f"Install one of the fonts for {style}: {FONT_NAMES[style]}")


def text_lines(draw, words, face, width):
    lines = []
    for word in words.split():
        proposed = (lines[-1] + " " + word) if lines else word
        if lines and draw.textlength(proposed, font=face) <= width:
            lines[-1] = proposed
        else:
            lines.append(word)
    return lines


def fit(draw, value, width, preferred=54):
    for size in range(preferred, 29, -1):
        face = font("bold", size)
        lines = text_lines(draw, value, face, width)
        if len(lines) <= 2 and max(draw.textlength(row, font=face) for row in lines) <= width:
            return face, lines
    raise ValueError(f"Diagram label needs a shorter alternative: {value!r}")


def star(draw, x, y, r, colour):
    points = []
    for i in range(10):
        a = -math.pi / 2 + math.pi * i / 5
        radius = r if i % 2 == 0 else r * 0.45
        points.append((x + radius * math.cos(a), y + radius * math.sin(a)))
    draw.line(points + [points[0]], fill=colour, width=3, joint="curve")


MOTIFS = [
    ("key", r"access|owner|account|permission|password|role|sign.in|manager|verification"),
    ("pin", r"place|listing|store|street|location|visit|branch|address|distance|business|profile|region|premises|map"),
    ("clock", r"time|date|later|previous|original|delay|early|deadline|before|period|current|histor|last seen"),
    ("link", r"source|link|publish|external|publisher|website|origin|provider|shared|reference"),
    ("lock", r"private|privacy|confidential|redact|consent|disclos|restrict|personal|safety|sensitive"),
    ("letter", r"appeal|decision|inbox|notify|notification|email|complaint|message|invitation|contact|request|support"),
    ("rating", r"rat(e|es|ing)|star|score|average|count|number|total|more than|group|price|invoice|refund"),
    ("people", r"patient|visitor|customer|person|employee|staff|student|guest|people|family|identity|client|who|name|audience"),
    ("image", r"image|photo|picture|visual|scan|printed|graphic|media|capture"),
    ("book", r"evidence|record|proof|document|brief|case|law|right|rule|policy|file|log|factor|criteria|jurisdiction|qualif"),
    ("bubble", r"review|word|text|phrase|statement|passage|reply|complaint|language|quote|question|says|experience|speech|translation"),
]


def symbol(draw, kind, x, y, colour):
    """Draw a 60px, single-colour editorial pictogram."""
    def pts(seq):
        return [(x + a, y + b) for a, b in seq]

    def line(*seq):
        draw.line(pts(seq), fill=colour, width=4, joint="curve")

    def box(a, b, c, d, radius=3):
        draw.rounded_rectangle((x + a, y + b, x + c, y + d), radius=radius,
                               outline=colour, width=4)

    def oval(a, b, c, d):
        draw.ellipse((x + a, y + b, x + c, y + d), outline=colour, width=4)

    if kind == "pin":
        oval(12, 3, 45, 36)
        line((15, 29), (29, 52), (43, 29))
        oval(23, 14, 34, 25)
    elif kind == "clock":
        oval(3, 4, 53, 54)
        line((28, 14), (28, 30), (41, 36))
    elif kind == "lock":
        draw.arc((x + 15, y + 3, x + 42, y + 36), 180, 360, fill=colour, width=4)
        line((15, 19), (15, 25))
        line((42, 19), (42, 25))
        box(6, 24, 50, 52, 6)
        line((28, 34), (28, 42))
    elif kind == "key":
        oval(2, 5, 29, 32)
        oval(11, 13, 20, 22)
        line((25, 28), (47, 50), (54, 44), (48, 38), (43, 42))
    elif kind == "letter":
        box(3, 12, 53, 47, 3)
        line((6, 16), (28, 32), (51, 16))
    elif kind == "link":
        draw.arc((x + 1, y + 27, x + 27, y + 53), 25, 300, fill=colour, width=4)
        draw.arc((x + 29, y + 2, x + 55, y + 28), 202, 483, fill=colour, width=4)
        line((17, 38), (39, 17))
    elif kind == "rating":
        star(draw, x + 28, y + 28, 26, colour)
    elif kind == "people":
        oval(15, 2, 38, 25)
        draw.arc((x + 4, y + 31, x + 49, y + 73), 180, 360, fill=colour, width=4)
        line((5, 52), (49, 52))
    elif kind == "image":
        box(3, 6, 54, 50, 3)
        oval(32, 13, 42, 23)
        line((6, 43), (19, 28), (29, 38), (36, 32), (51, 46))
    elif kind == "book":
        box(7, 4, 49, 51, 3)
        line((16, 5), (16, 50))
        line((23, 17), (41, 17))
        line((23, 24), (37, 24))
    else:
        line((5, 7), (52, 7), (52, 39), (26, 39), (12, 50), (12, 39), (5, 39), (5, 7))
        line((15, 18), (41, 18))
        line((15, 26), (33, 26))


def diagram(entry):
    section, ground, accent, tint = SECTIONS[entry["group"]]
    img = Image.new("RGB", SIZE, ground)
    draw = ImageDraw.Draw(img)
    draw.line((52, 58, 1148, 58), fill=accent, width=2)
    draw.text((60, 81), "Google reviews", font=font("serif", 55), fill=INK)
    draw.text((63, 163), section, font=font("body", 33), fill=accent)
    for i in range(5):
        star(draw, 935 + i * 46, 121, 16, accent)

    for side, (x, label) in enumerate(zip((54, 620), entry["visual"])):
        top = 239 if side == 0 else 263
        width, height = 527, 284
        bounds = (x, top, x + width, top + height)
        draw.rounded_rectangle((x+4, top+6, x+width+4, top+height+6), radius=16, fill=tint)
        draw.rounded_rectangle(bounds, radius=16, fill=PAPER, outline=accent, width=2)
        draw.rounded_rectangle((x+24, top+23, x+106, top+105), radius=16, fill=tint)
        kind = next((name for name, pattern in MOTIFS if re.search(pattern, label, flags=re.I)), "bubble")
        symbol(draw, kind, x+37, top+36, accent)
        # The paired diagrams describe two concepts, without asserting an outcome.
        draw.line((x+128, top+57, x+width-36, top+57), fill=tint, width=3)
        draw.line((x+128, top+72, x+width-102, top+72), fill=tint, width=3)
        face, lines = fit(draw, label, width-60)
        for index, row in enumerate(lines):
            draw.text((x+27, top+123+index*61), row, font=face, fill=INK, anchor="lt")
    draw.line((53, 581, 1148, 581), fill=accent, width=2)
    return img


def entries():
    js = "process.stdout.write(JSON.stringify(require('./knowledge-src/catalogue.cjs').newEntries))"
    proc = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, check=True)
    return json.loads(proc.stdout)


def main():
    resources = entries()
    for entry in resources:
        if len(entry["visual"]) != 2:
            raise ValueError(f"Expected two concept labels: {entry['slug']}")
        dest = OUTPUT / ("kc-" + entry["slug"] + ".webp")
        diagram(entry).save(dest, "WEBP", quality=87, method=4)
        with Image.open(dest) as rendered:
            if rendered.size != SIZE or rendered.format != "WEBP":
                raise ValueError(f"Incorrect output for {entry['slug']}")
    print(f"Rendered and checked {len(resources)} Knowledge Centre diagrams ({SIZE[0]} x {SIZE[1]}).")


if __name__ == "__main__":
    main()
