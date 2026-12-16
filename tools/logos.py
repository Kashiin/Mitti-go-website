"""The logos and app icons of Mitti GO and Mitti Games, cut out of the owner's sheet src/images/logos.webp (2026-12-17).
Used by tools/images.py and tools/games_images.py. The logos have a white outline, so one file works on light and dark."""
from pathlib import Path
from PIL import Image, ImageDraw
from mascot_sheet import Sheet

ROOT = Path(__file__).resolve().parent.parent
SHEET = Sheet(ROOT / "src" / "images" / "logos.webp")
# the part of the sheet where the centre of each piece lies
GO = SHEET.cut(1030, 0, 2000, 335)
GAMES = SHEET.cut(0, 0, 1030, 335)
APPS = {"go": SHEET.cut(1030, 335, 2000, 667), "games": SHEET.cut(0, 335, 1030, 667)}

N = 1024


def scaled(im, height):
    return im.resize((round(im.width * height / im.height), height), Image.LANCZOS)


def navy():
    g = Image.linear_gradient("L").resize((N, N))
    return Image.composite(Image.new("RGB", (N, N), (0, 38, 150)), Image.new("RGB", (N, N), (0, 70, 190)), g).convert("RGBA")


def icon(app, side):
    """the app icon as the owner drew it, with its round corners (on the sheet it is 5 % lower than wide: made square)"""
    return APPS[app].resize((side, side), Image.LANCZOS)


def full(app, side):
    """the same without transparent corners: iOS and Android cut the shape themselves"""
    big = round(N * 1.03)  # the light rim stays outside
    bg = Image.new("RGBA", (N, N), (0, 72, 205, 255))
    art = icon(app, big)
    off = (big - N) // 2
    bg.alpha_composite(art.crop((off, off, off + N, off + N)))
    return bg.resize((side, side), Image.LANCZOS).convert("RGB")


def symbol(app):
    """tabs show 16-32 px, where the icon's lettering can't be read: only its sign, the play button or the gamepad"""
    bg = navy()
    if app == "go":
        blob = Image.new("L", (N, N), 0)
        d = ImageDraw.Draw(blob)
        pts = [(330, 290), (330, 734), (730, 512)]
        d.polygon(pts, fill=255)
        for x, y in pts:
            d.ellipse((x - 190, y - 190, x + 190, y + 190), fill=255)
        for a, b in zip(pts, pts[1:] + pts[:1]):
            d.line((a, b), fill=255, width=380)
        g = Image.linear_gradient("L").rotate(90).resize((N, N))
        paint = Image.composite(Image.new("RGB", (N, N), (125, 220, 0)), Image.new("RGB", (N, N), (0, 190, 240)), g)
        bg.paste(paint, (0, 0), blob)
        d = ImageDraw.Draw(bg)
        pts = [(390, 360), (390, 664), (655, 512)]
        d.polygon(pts, fill="white")
        for x, y in pts:
            d.ellipse((x - 45, y - 45, x + 45, y + 45), fill="white")
        for a, b in zip(pts, pts[1:] + pts[:1]):
            d.line((a, b), fill="white", width=90)
    else:
        d = ImageDraw.Draw(bg)
        d.rounded_rectangle((90, 270, 934, 690), 200, fill="white")
        d.ellipse((90, 430, 400, 830), fill="white")
        d.ellipse((624, 430, 934, 830), fill="white")
        d.rounded_rectangle((285, 355, 365, 605), 28, fill=(40, 46, 66))
        d.rounded_rectangle((200, 440, 450, 520), 28, fill=(40, 46, 66))
        for x, y, c in ((710, 375, (255, 190, 0)), (815, 480, (240, 50, 50)), (710, 585, (30, 175, 70)), (605, 480, (0, 130, 240))):
            d.ellipse((x - 58, y - 58, x + 58, y + 58), fill=c)
    return bg


def rounded(im, side):
    m = Image.new("L", (N, N), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, N - 1, N - 1), 230, fill=255)
    im = im.copy()
    im.putalpha(m)
    return im.resize((side, side), Image.LANCZOS)


def write_icons(app, folder):
    """favicons, the Apple and Android icons"""
    folder.mkdir(parents=True, exist_ok=True)
    for n in (16, 32):
        rounded(symbol(app), n).save(folder / f"favicon-{n}x{n}.png", optimize=True)
    rounded(symbol(app), 256).save(folder / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    for n in (192, 512):
        icon(app, n).save(folder / f"android-chrome-{n}x{n}.png", optimize=True)
    full(app, 180).save(folder / "apple-touch-icon.png", optimize=True)
    full(app, 512).save(folder / "maskable-512x512.png", optimize=True)
