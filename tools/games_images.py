"""Mitti Games pictures: the logo, the mascot with a gamepad (WebP) and the Open Graph image (1200x630).
Run from the project root (needs Pillow):  python tools/games_images.py
Sources (owner, 2026-12-16): src/images/games-mascots.webp — a sheet with 8 poses, src/images/games-logo.webp — the logo;
both on a transparent background."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "images" / "games"
OUT.mkdir(parents=True, exist_ok=True)
SHEET = Image.open(ROOT / "src" / "images" / "games-mascots.webp").convert("RGBA")

# The sheet's alpha is a little soft: drop the faint haze around the poses, make their bodies fully solid.
SHEET.putalpha(SHEET.getchannel("A").point(lambda a: max(0, min(255, round((a - 40) * 255 / 190)))))

# pose: the part of the sheet where the centre of each of its pieces (body, rays, "zzz" …) lies
POSES = {
    "celebrating": (463, 0, 880, 450),
    "pointing": (0, 450, 450, 897),
    "sleeping": (450, 450, 887, 897),
    "asking": (887, 450, 1290, 897),
    "waving": (1290, 450, 1752, 897),
}


def pieces():
    """separate shapes on the sheet: (box, pixels); the poses stand too close together to be cut with plain rectangles"""
    w, h = SHEET.size
    left = bytearray(1 if a else 0 for a in SHEET.getchannel("A").tobytes())
    for start in range(w * h):
        if not left[start]:
            continue
        left[start] = 0
        stack, found = [start], []
        while stack:
            i = stack.pop()
            found.append(i)
            x = i % w
            for j in (i - w, i + w, i - 1 if x else -1, i + 1 if x < w - 1 else -1):
                if 0 <= j < w * h and left[j]:
                    left[j] = 0
                    stack.append(j)
        if len(found) > 60:  # smaller ones are dust
            xs, ys = [i % w for i in found], [i // w for i in found]
            yield (min(xs), min(ys), max(xs) + 1, max(ys) + 1), found


PIECES = list(pieces())


def cut(x0, y0, x1, y1):
    keep = bytearray(SHEET.width * SHEET.height)
    for (a, b, c, d), found in PIECES:
        if x0 <= (a + c) / 2 < x1 and y0 <= (b + d) / 2 < y1:
            for i in found:
                keep[i] = 255
    im = Image.new("RGBA", SHEET.size, (0, 0, 0, 0))
    im.paste(SHEET, (0, 0), Image.frombytes("L", SHEET.size, bytes(keep)))
    return im.crop(im.getchannel("A").getbbox())


for name, spec in POSES.items():
    pose = cut(*spec)
    file = OUT / f"mascot-{name}.webp"
    pose.save(file, quality=90, alpha_quality=95, method=6)
    print(name, pose.size, file.stat().st_size // 1024, "KB")

# The logo: as it is for the light theme; for the dark one the navy "Mitti" turns white, as in the Mitti GO logo
LOGO = Image.open(ROOT / "src" / "images" / "games-logo.webp").convert("RGBA")
LOGO.putalpha(LOGO.getchannel("A").point(lambda a: max(0, min(255, round((a - 20) * 255 / 220)))))
LOGO = LOGO.crop(LOGO.getchannel("A").getbbox())
NAVY_END = 831  # where "Mitti" ends and the turquoise dash begins
white = LOGO.copy()
word = LOGO.crop((0, 0, NAVY_END, LOGO.height))
shade = word.convert("L").point(lambda v: min(255, round(222 + v * .3)))
white.paste(Image.merge("RGBA", (shade, shade.point(lambda v: min(255, v + 4)), shade.point(lambda v: 255), word.getchannel("A"))), (0, 0))
for name, im in (("main", LOGO), ("white", white)):
    im = im.resize((round(im.width * 156 / im.height), 156), Image.LANCZOS)  # shown at most 52 px high
    file = OUT / f"logo-{name}.webp"
    im.save(file, quality=90, alpha_quality=95, method=6)
    print("logo", name, im.size, file.stat().st_size // 1024, "KB")

# Open Graph: the section's violet, the logo and the mascot
W, H = 1200, 630
g = Image.linear_gradient("L").rotate(90, expand=True).resize((W, H))
bg = Image.composite(Image.new("RGB", (W, H), (231, 221, 255)), Image.new("RGB", (W, H), (248, 245, 255)), g).convert("RGBA")
layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(layer)
for cx, cy, r, col in [(120, 110, 100, (109, 63, 224, 34)), (1080, 540, 140, (0, 120, 255, 30)), (1070, 110, 64, (254, 190, 6, 60))]:
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=col)
bg.alpha_composite(layer)
logo = LOGO.resize((620, round(LOGO.height * 620 / LOGO.width)), Image.LANCZOS)
bg.alpha_composite(logo, ((W - logo.width) // 2, 45))
m = cut(*POSES["waving"])
m = m.resize((round(m.width * 320 / m.height), 320), Image.LANCZOS)
bg.alpha_composite(m, ((W - m.width) // 2, 275))
bg.convert("RGB").save(ROOT / "assets" / "og" / "mitti-games.jpg", quality=86, optimize=True, progressive=True)
