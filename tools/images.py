"""Mitti GO image assets: optimized logos/mascot, favicons, Android icons and Open Graph images (1200x630).
Run from the project root:  python tools/images.py   (needs Pillow)
Re-run after adding a post with a new cover — it writes assets/og/post-<id>.jpg for every cover it finds in src/posts.js."""
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import logos
from mascot_sheet import Sheet

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "images"
OG = ROOT / "assets" / "og"
OG.mkdir(parents=True, exist_ok=True)


# 1) the logo (tools/logos.py): WebP for the pages, shown at most 60 px high; PNG for schema.org
logo = logos.GO
logos.scaled(logo, 168).save(IMG / "logo.webp", quality=90, alpha_quality=95, method=6)
logo.save(IMG / "logo-main.png", optimize=True)

# the mascot: a panda with the play button, 8 poses on one sheet (owner, 2026-12-17)
SHEET = Sheet(ROOT / "src" / "images" / "mascots.webp")
# pose: the part of the sheet where the centre of each of its pieces (body, rays, "zzz" …) lies
POSES = {
    "running": (0, 0, 463, 450),
    "celebrating": (463, 0, 880, 450),
    "pointing": (0, 450, 450, 897),
    "asking": (880, 450, 1295, 897),
    "waving": (1295, 450, 1752, 897),
}
for name, spec in POSES.items():
    pose = POSES[name] = SHEET.cut(*spec)
    pose.save(IMG / f"mascot-{name}.webp", quality=90, alpha_quality=95, method=6)
    print("mascot", name, pose.size)

# 2) icons: the owner's app icon; in browser tabs only its play button
logos.write_icons("go", ROOT)

# 3) Open Graph images 1200x630
W, H = 1200, 630


def gradient(a, b):
    g = Image.linear_gradient("L").rotate(90, expand=True).resize((W, H))
    return Image.composite(Image.new("RGB", (W, H), b), Image.new("RGB", (W, H), a), g).convert("RGBA")


def paste_fit(bg, im, box):
    x0, y0, x1, y1 = box
    im = im.copy()
    im.thumbnail((x1 - x0, y1 - y0), Image.LANCZOS)
    bg.alpha_composite(im, (x0 + (x1 - x0 - im.width) // 2, y0 + (y1 - y0 - im.height) // 2))


kid = Image.open(IMG / "kid-tablet.webp").convert("RGB")

# landing: logo + mascot on the left, girl with tablet on the right
bg = gradient((233, 250, 240), (236, 245, 255))
k = kid.crop((0, 60, 979, 1100))
k = k.resize((round(k.width * H / k.height), H), Image.LANCZOS)
m = Image.new("L", k.size, 0)
ImageDraw.Draw(m).rectangle((90, -40, k.width + 40, H + 40), fill=255)
bg.paste(k, (W - k.width, 0), m.filter(ImageFilter.GaussianBlur(45)))
paste_fit(bg, logo, (70, 90, 560, 250))
paste_fit(bg, POSES["waving"], (90, 265, 540, 595))
bg.convert("RGB").save(OG / "mitti-go.jpg", quality=86, optimize=True, progressive=True)

# blog: mascot centred on the brand gradient with the logo
bg = gradient((233, 250, 240), (255, 244, 226))
d = ImageDraw.Draw(bg)
for cx, cy, r, col in [(160, 120, 90, (0, 120, 255, 40)), (1050, 520, 120, (254, 190, 6, 50)), (1080, 120, 60, (22, 200, 105, 45))]:
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=col)
paste_fit(bg, logo, (350, 60, 850, 200))
paste_fit(bg, POSES["celebrating"], (260, 225, 940, 595))
bg.convert("RGB").save(OG / "blog.jpg", quality=86, optimize=True, progressive=True)

# every post cover (1400x600) -> 1200x630 centre crop
posts = (ROOT / "src" / "posts.js").read_text(encoding="utf-8")
for pid, cov in re.findall(r'slug: "([a-z0-9-]+)",[\s\S]*?cover: "([^"]+)"', posts):
    im = Image.open(ROOT / cov.lstrip("/")).convert("RGB")
    s = H / im.height
    im = im.resize((round(im.width * s), H), Image.LANCZOS)
    x = (im.width - W) // 2
    im.crop((x, 0, x + W, H)).save(OG / f"post-{pid}.jpg", quality=85, optimize=True, progressive=True)
    print("og", pid)
