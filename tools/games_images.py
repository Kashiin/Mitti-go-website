"""Mitti Games pictures: the logo, the mascot with a gamepad (WebP) and the Open Graph image (1200x630).
Run from the project root (needs Pillow):  python tools/games_images.py
Sources (owner): src/images/games-mascots.webp — a sheet with 8 panda poses (2026-12-17), src/images/logos.webp — the logo and icon (tools/logos.py);
both on a transparent background."""
from pathlib import Path
from PIL import Image, ImageDraw
import logos
from mascot_sheet import Sheet

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "images" / "games"
OUT.mkdir(parents=True, exist_ok=True)
SHEET = Sheet(ROOT / "src" / "images" / "games-mascots.webp")

# pose: the part of the sheet where the centre of each of its pieces (body, rays, "zzz" …) lies
POSES = {
    "celebrating": (463, 0, 880, 450),
    "pointing": (0, 450, 450, 897),
    "sleeping": (450, 450, 887, 897),
    "asking": (887, 450, 1290, 897),
    "waving": (1290, 450, 1752, 897),
}


for name, spec in POSES.items():
    pose = SHEET.cut(*spec)
    file = OUT / f"mascot-{name}.webp"
    pose.save(file, quality=90, alpha_quality=95, method=6)
    print(name, pose.size, file.stat().st_size // 1024, "KB")

logos.scaled(logos.GAMES, 168).save(OUT / "logo.webp", quality=90, alpha_quality=95, method=6)  # shown at most 60 px high
logos.write_icons("games", ROOT / "games")

# Open Graph: the section's violet, the logo and the mascot
W, H = 1200, 630
g = Image.linear_gradient("L").rotate(90, expand=True).resize((W, H))
bg = Image.composite(Image.new("RGB", (W, H), (231, 221, 255)), Image.new("RGB", (W, H), (248, 245, 255)), g).convert("RGBA")
layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(layer)
for cx, cy, r, col in [(120, 110, 100, (109, 63, 224, 34)), (1080, 540, 140, (0, 120, 255, 30)), (1070, 110, 64, (254, 190, 6, 60))]:
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=col)
bg.alpha_composite(layer)
logo = logos.scaled(logos.GAMES, 205)
bg.alpha_composite(logo, ((W - logo.width) // 2, 45))
m = SHEET.cut(*POSES["waving"])
m = m.resize((round(m.width * 320 / m.height), 320), Image.LANCZOS)
bg.alpha_composite(m, ((W - m.width) // 2, 275))
bg.convert("RGB").save(ROOT / "assets" / "og" / "mitti-games.jpg", quality=86, optimize=True, progressive=True)
