"""Cuts single poses out of a mascot sheet (8 poses on a transparent background).
Used by tools/images.py (Mitti GO: the panda with the play button) and tools/games_images.py (the panda with a gamepad)."""
from PIL import Image


class Sheet:
    def __init__(self, path):
        im = Image.open(path).convert("RGBA")
        # The sheet's alpha is a little soft: drop the faint haze around the poses, make their bodies fully solid.
        im.putalpha(im.getchannel("A").point(lambda a: max(0, min(255, round((a - 40) * 255 / 190)))))
        self.im = im
        self.pieces = list(self._pieces())

    def _pieces(self):
        """separate shapes on the sheet: (box, pixels); the poses stand too close together to be cut with plain rectangles"""
        w, h = self.im.size
        left = bytearray(1 if a else 0 for a in self.im.getchannel("A").tobytes())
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

    def cut(self, x0, y0, x1, y1):
        """the pose whose pieces (body, rays, "zzz" …) have their centres inside this part of the sheet"""
        keep = bytearray(self.im.width * self.im.height)
        for (a, b, c, d), found in self.pieces:
            if x0 <= (a + c) / 2 < x1 and y0 <= (b + d) / 2 < y1:
                for i in found:
                    keep[i] = 255
        out = Image.new("RGBA", self.im.size, (0, 0, 0, 0))
        out.paste(self.im, (0, 0), Image.frombytes("L", self.im.size, bytes(keep)))
        return out.crop(out.getchannel("A").getbbox())
