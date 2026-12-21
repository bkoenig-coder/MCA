"""Seamless texture tiles for the backdrop (used as SVG patterns instead of SVG filters,
which Chrome renders unreliably at 3 x 2 m / 100 dpi).
  grain.png        mid-grey paper/print grain, for mix-blend-mode: overlay
  speckle-riso.png transparent tile with paper-coloured specks: ink voids on riso inks"""
import numpy as np
from PIL import Image, ImageFilter

rng = np.random.default_rng(7)
N = 2048

def periodic_blur(a, radius):
    # blur that wraps around the edges, so the tile stays seamless
    im = Image.fromarray(a)
    big = Image.new(im.mode, (N * 3, N * 3))
    for i in range(3):
        for j in range(3):
            big.paste(im, (i * N, j * N))
    big = big.filter(ImageFilter.GaussianBlur(radius))
    return np.asarray(big.crop((N, N, 2 * N, 2 * N)))

# grain: fine noise plus a softer layer, centred on mid-grey (overlay leaves mid-grey unchanged)
fine = rng.normal(0, 1, (N, N))
soft = periodic_blur(((rng.normal(0, 1, (N, N)) * 40) + 128).clip(0, 255).astype(np.uint8), 3).astype(float) - 128
g = 128 + fine * 22 + soft * 1.6
Image.fromarray(g.clip(0, 255).astype(np.uint8), 'L').save('grain.png', optimize=True)

# riso ink voids: threshold a blurred noise field into small irregular specks
field = periodic_blur((rng.random((N, N)) * 255).astype(np.uint8), 2.2).astype(float)
mask = field > np.percentile(field, 98.6)
rgba = np.zeros((N, N, 4), np.uint8)
rgba[..., 0], rgba[..., 1], rgba[..., 2] = 0xF3, 0xED, 0xDF
rgba[..., 3] = mask * 255
Image.fromarray(rgba, 'RGBA').save('speckle-riso.png', optimize=True)
print('ok', mask.mean())
