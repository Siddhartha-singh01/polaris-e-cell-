"""Crop founding-team photos to circular 800px portraits."""

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(r"H:\polaris ecell website") / "polaris-ecell"
ORIG = ROOT / "public" / "images" / "originals"
OUT = ROOT / "public" / "images" / "team"
SIZE = 800


def clamp_box(im: Image.Image, left: float, top: float, side: float) -> tuple[int, int, int, int]:
    w, h = im.size
    side = min(side, w, h)
    left = max(0, min(left, w - side))
    top = max(0, min(top, h - side))
    return int(round(left)), int(round(top)), int(round(left + side)), int(round(top + side))


def circle_from_square(square: Image.Image) -> Image.Image:
    rgb = square.convert("RGB").resize((SIZE, SIZE), Image.Resampling.LANCZOS)
    mask = Image.new("L", (SIZE, SIZE), 0)
    ImageDraw.Draw(mask).ellipse((1, 1, SIZE - 2, SIZE - 2), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(0.6))
    out = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    out.paste(rgb, (0, 0))
    out.putalpha(mask)
    return out


def crop_box(im: Image.Image, left: float, top: float, side: float) -> Image.Image:
    return im.crop(clamp_box(im, left, top, side))


def crop_screenshot_circle(im: Image.Image) -> Image.Image:
    arr = np.asarray(im.convert("RGB"))
    luma = arr.mean(axis=2)
    mask = luma > 28
    h, w = mask.shape
    mask[: int(h * 0.18), :] = False
    mask[int(h * 0.92) :, :] = False
    ys, xs = np.where(mask)
    minx, maxx = np.percentile(xs, [1, 99])
    miny, maxy = np.percentile(ys, [1, 99])
    cx = (minx + maxx) / 2
    cy = (miny + maxy) / 2
    side = max(maxx - minx, maxy - miny) * 0.96
    return crop_box(im, cx - side / 2, cy - side / 2, side)


def save(name: str, portrait: Image.Image) -> None:
    circled = circle_from_square(portrait)
    dest = OUT / f"{name}.png"
    circled.save(dest, "PNG", optimize=True)
    print(f"wrote {dest.name} {circled.size}")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)

    priyanshu = Image.open(ORIG / "priyanshu.jpeg")
    save("priyanshu", crop_box(priyanshu, 3550, 1350, 2100))

    krishiv = Image.open(ORIG / "krishiv.jpeg")
    save("krishiv", crop_box(krishiv, 800 - 270, 820 - 270, 540))

    for name in ("sarthak", "sakshi", "priyanka"):
        save(name, crop_screenshot_circle(Image.open(ORIG / f"{name}.jpeg")))

    kulratan = Image.open(ORIG / "kulratan.jpeg")
    save("kulratan", crop_box(kulratan, 0, 8, min(kulratan.size)))

    manav = Image.open(ORIG / "manav.jpeg")
    save("manav", crop_box(manav, 160, 0, 520))

    saahi = Image.open(ORIG / "saahi.jpeg")
    save("saahi", crop_box(saahi, 160, 180, 640))


if __name__ == "__main__":
    main()
