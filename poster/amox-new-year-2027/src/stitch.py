"""Join backdrop tiles (rendered with an overlap margin) into one image.
Usage: python3 stitch.py <tiles-dir> <out.png|out.jpg> [preview-width]"""
import json, sys
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
d, out = sys.argv[1], sys.argv[2]
meta = json.load(open(f'{d}/tiles.json'))
s, M = meta['scale'], meta['margin_mm']
W, H = round(3000 * s), round(2000 * s)
full = Image.new('RGB', (W, H))
for t in meta['tiles']:
    im = Image.open(t['file']).convert('RGB')
    x0, y0 = round(t['c'] * meta['tw'] * s), round(t['r'] * meta['th'] * s)
    x1, y1 = round((t['c'] + 1) * meta['tw'] * s), round((t['r'] + 1) * meta['th'] * s)
    m = round(M * s)
    full.paste(im.crop((m, m, m + (x1 - x0), m + (y1 - y0))), (x0, y0))
if len(sys.argv) > 3:
    w = int(sys.argv[3]); full = full.resize((w, round(full.height * w / full.width)), Image.LANCZOS)
full.save(out, **({'quality': 93, 'subsampling': 0, 'dpi': (meta['dpi'], meta['dpi'])} if out.endswith('.jpg') else {}))
print(out, full.size)
