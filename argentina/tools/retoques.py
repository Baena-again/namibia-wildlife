"""Small colour fixes painted over two finished cut-outs (run once, from the originals in git at 2e27758).

- torrent duck: legs and feet are red in life; the plate had them grey-brown.
- jaguar: small black spots inside the flank rosettes, its mark against a leopard.

Usage: python3 retoques.py <folder with originals> <output folder>
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

src, out = Path(sys.argv[1]), Path(sys.argv[2])


def load(name):
    a = np.array(Image.open(src / f"{name}.webp").convert("RGBA"))
    return a[..., :3].astype(np.float32), a[..., 3]


def save(name, rgb, alpha):
    a = np.dstack([np.clip(rgb, 0, 255).astype(np.uint8), alpha])
    Image.fromarray(a).save(out / f"{name}.webp", quality=88, alpha_quality=95, method=6)


def duck():
    rgb, alpha = load("torrent-duck")
    h, w = alpha.shape
    k, x0, y0 = 750 / (w * 0.4), w * 0.18, h * 0.72
    pt = lambda ps: [(x0 + x / k, y0 + y / k) for x, y in ps]
    m = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(m)
    d.polygon(pt([(446, 106), (524, 122), (540, 330), (720, 380), (720, 500), (0, 500), (0, 268), (380, 268)]), fill=255)
    d.polygon(pt([(564, 64), (646, 66), (650, 134), (640, 290), (720, 380), (540, 380), (520, 330)]), fill=255)
    mask = np.array(m.filter(ImageFilter.GaussianBlur(1.6)), np.float32)[..., None] / 255
    lum = rgb @ np.array([0.3, 0.59, 0.11], np.float32)
    stops = [0, 45, 110, 165, 215, 255]
    red = np.dstack([np.interp(lum, stops, c) for c in ([18, 62, 168, 212, 238, 250], [12, 20, 48, 84, 140, 200], [12, 18, 38, 64, 112, 180])])
    rgb = rgb * (1 - mask) + (red * 0.9 + rgb * 0.1) * mask
    # Three flat cream patches left on the cheek by an earlier clean-up.
    spots = np.zeros((h, w), np.uint8)
    for x, y, rx, ry in ((406, 196, 24, 30), (461, 260, 18, 18), (532, 245, 34, 30)):
        cv2.ellipse(spots, (int(x / k), int(y / k)), (int(rx / k), int(ry / k)), 0, 0, 360, 255, -1)
    rgb = cv2.inpaint(np.clip(rgb, 0, 255).astype(np.uint8), spots, 4, cv2.INPAINT_TELEA).astype(np.float32)
    grain = np.random.default_rng(3).normal(0, 1, (h, w)).astype(np.float32)
    grain = cv2.GaussianBlur(grain, (0, 0), 0.8, sigmaY=1.6)
    rgb += (cv2.GaussianBlur(spots, (0, 0), 1.5) / 255 * grain * 9)[..., None]
    save("torrent-duck", rgb, alpha)


# Placed by hand, inside each flank rosette: x, y, radius in pixels of the cut-out.
DOTS = [(394, 154, 2.6), (396, 171, 2.2), (437, 147, 2.9), (445, 169, 2.7), (482, 129, 2.8), (492, 142, 3.1), (479, 139, 2.0),
        (417, 102, 2.7), (456, 80, 2.6), (464, 85, 2.0), (521, 108, 2.7), (527, 119, 2.4), (563, 122, 2.6), (565, 131, 2.0),
        (597, 121, 2.7), (600, 131, 2.0), (636, 162, 2.6), (495, 197, 2.5), (496, 207, 2.7), (526, 213, 2.2), (527, 224, 2.5),
        (556, 183, 2.7), (558, 195, 2.3), (599, 186, 2.4), (598, 197, 2.8), (410, 240, 2.7), (412, 256, 2.3), (462, 232, 2.7),
 (441, 297, 2.6), (447, 305, 1.9), (499, 295, 2.5), (643, 217, 2.4), (651, 227, 2.7), (607, 249, 2.6)]


def jaguar():
    rgb, alpha = load("jaguar")
    h, w = alpha.shape
    rnd = np.random.default_rng(11)
    z = 6
    m = Image.new("L", (w * z, h * z), 0)
    d = ImageDraw.Draw(m)
    for x, y, r in DOTS:
        ang = np.linspace(0, 2 * np.pi, 13)[:-1]
        rad = r * rnd.uniform(0.7, 1.25, 12)
        d.polygon([((x + np.cos(t) * q) * z, (y + np.sin(t) * q * 1.25) * z) for t, q in zip(ang, rad)], fill=255)
    mask = np.array(m.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.6)), np.float32)[..., None] / 255
    ink = np.array([48, 34, 24], np.float32) + (rgb - rgb.mean(axis=(0, 1))) * 0.1
    rgb = rgb * (1 - mask * 0.92) + ink * mask * 0.92
    save("jaguar", rgb, alpha)


duck()
jaguar()
