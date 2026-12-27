"""Cut out the Floralis Genérica plate. Usage: python3 floralis.py <plate.png> <out.webp>"""
import sys

import cv2
import numpy as np
from PIL import Image

rgb = np.array(Image.open(sys.argv[1]).convert("RGB"))
h, w = rgb.shape[:2]
paper = np.median(rgb[:40].reshape(-1, 3), axis=0)
far = np.abs(rgb.astype(np.float32) - paper).max(axis=2)

# Paper reachable from the border: pale steel inside the flower stays.
near = (cv2.GaussianBlur(far, (0, 0), 0.8) < 13).astype(np.uint8)
_, lab = cv2.connectedComponents(near, connectivity=4)
border = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
solid = (~np.isin(lab, border[border > 0])).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(solid)
solid = (lab == 1 + st[1:, 4].argmax()).astype(np.uint8)

# Trees of the reference photo seen through two gaps between petals.
hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
green = ((hsv[..., 0] > 28) & (hsv[..., 0] < 75) & (hsv[..., 1] > 55) & (hsv[..., 2] < 125)).astype(np.uint8)
for x0, y0, x1, y1 in ((975, 744, 1108, 818), (550, 826, 580, 850)):
    box = np.zeros_like(solid)
    box[y0:y1, x0:x1] = green[y0:y1, x0:x1]
    box = cv2.morphologyEx(box, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(box)
    hole = (lab == 1 + st[1:, 4].argmax()).astype(np.uint8)
    solid[cv2.dilate(hole, np.ones((3, 3), np.uint8)) > 0] = 0

solid = (cv2.GaussianBlur(solid.astype(np.float32), (0, 0), 1.6) > 0.5).astype(np.uint8)

# Pull the edge in one pixel and take its colour from inside, so no paper halo is left.
inner = cv2.erode(solid, np.ones((3, 3), np.uint8))
alpha = cv2.GaussianBlur(inner.astype(np.float32), (0, 0), 0.8)
core = cv2.erode(inner, np.ones((3, 3), np.uint8))
_, idx = cv2.distanceTransformWithLabels(1 - core, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
ys, xs = np.nonzero(core)
table = np.zeros((idx.max() + 1, 2), int)
table[idx[ys, xs]] = np.stack([ys, xs], 1)
src = table[idx]
out = np.where(core[..., None] > 0, rgb, rgb[src[..., 0], src[..., 1]])
img = Image.fromarray(np.dstack([out, (alpha * 255).astype(np.uint8)]).astype(np.uint8))
img = img.crop(Image.fromarray((alpha > 0.02).astype(np.uint8) * 255).getbbox())
img.resize((900, round(img.height * 900 / img.width)), Image.LANCZOS).save(sys.argv[2], quality=88, alpha_quality=95, method=6)
