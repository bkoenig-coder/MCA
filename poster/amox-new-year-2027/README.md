# AMOX — Happy New Year 2027

Print and social designs for AMOX (Verein der mongolischen StudentInnen in Österreich).
Everything is drawn in code (SVG in an HTML page) and rendered with Playwright/Chromium.

## What is here

| File | What it is |
| --- | --- |
| `amox-new-year-2027-{cutpaper,quill,riso}.png` | Three 1080 × 1350 Instagram posters |
| `stage-backdrop/amox-photo-wall-300x200cm-{riso,night}-print.pdf` | Stage / photo-wall backdrop, 300 × 200 cm, 100 dpi |
| `stage-backdrop/amox-photo-wall-300x200cm-{riso,night}-preview.jpg` | Small previews of the backdrop |

The backdrop keeps everything important 10 cm inside the edges. Ask the print shop whether they need extra bleed or hem allowance.

## Re-rendering

```sh
cd src
node render.cjs                                  # the three posters
node render-backdrop.cjs riso 100                # backdrop tiles (riso or night), 100 dpi
python3 stitch.py ../stage-backdrop/.tiles-riso-100 ../stage-backdrop/amox-photo-wall-300x200cm-riso-print-100dpi.jpg
node render-backdrop.cjs riso 14 --guides        # quick low-res check with safe area and people zone
```

Make the PDF from the stitched image with Pillow: `Image.open(jpg).save(pdf, resolution=100.0)`.

## Before printing: replace the logo

`src/amox-logo.png` is the 400 px logo from the website and prints soft at 66 cm.
Put a high-resolution version (at least 3000 px wide, square, transparent corners) in its place and re-render.

## Sources

- `src/posters.html`: the posters; `src/backdrop.html`: the backdrop (`?art=riso|night`, `?guides`)
- `src/lib.js`: shared drawing helpers (fireworks, halftone, gers)
- `src/fonts/`: local copies of Cormorant Garamond, Montserrat, Unbounded, Yeseva One and Rubik (SIL Open Font License, Google Fonts)
- `src/make-textures.py`: makes `grain.png` and `speckle-riso.png`
