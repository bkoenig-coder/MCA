// Renders backdrop.html (300 x 200 cm) to print tiles by moving the SVG viewBox.
// Each tile is rendered with an overlap margin on every side (trimmed again by stitch.py), so glows and
// filtered fireworks that straddle a tile edge are drawn completely.
// Usage: node render-backdrop.cjs <riso|night> [dpi=100] [--guides]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const art = process.argv[2] || 'riso';
  const dpi = Number(process.argv[3] || 100);
  const guides = process.argv.includes('--guides');
  const scale = dpi / 25.4;                       // artboard units are millimetres
  const W = 3000, H = 2000, M = 20;               // M: overlap margin in mm (no SVG filters, so a small margin is enough)
  const MAXPX = 2000;                             // Chrome drops compositor tiles on much bigger screenshots
  const cols = Math.ceil(W * scale / MAXPX), rows = Math.ceil(H * scale / MAXPX);
  const tw = W / cols, th = H / rows;
  const tmp = path.resolve(__dirname, '..', 'stage-backdrop', `.tiles-${art}-${dpi}${guides ? '-guides' : ''}`);
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.mkdirSync(tmp, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: Math.ceil(tw + 2 * M), height: Math.ceil(th + 2 * M) }, deviceScaleFactor: scale });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('file://' + path.join(__dirname, 'backdrop.html') + `?art=${art}` + (guides ? '&guides' : ''));
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
  const tiles = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const vw = tw + 2 * M, vh = th + 2 * M;
    await page.evaluate(([x, y, w, h]) => {
      const box = document.getElementById('backdrop'), svg = document.getElementById('svg');
      box.style.width = w + 'px'; box.style.height = h + 'px';
      svg.style.width = w + 'px'; svg.style.height = h + 'px';
      svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
    }, [c * tw - M, r * th - M, vw, vh]);
    await page.waitForTimeout(400);
    const file = path.join(tmp, `tile-${r}-${c}.png`);
    await page.screenshot({ path: file, clip: { x: 0, y: 0, width: vw, height: vh }, timeout: 300000 });
    tiles.push({ file, r, c });
  }
  await browser.close();
  fs.writeFileSync(path.join(tmp, 'tiles.json'), JSON.stringify({ art, dpi, cols, rows, margin_mm: M, scale, tw, th, tiles }));
  if (errors.length) console.log('PAGE ERRORS:\n' + errors.join('\n'));
  console.log(tmp);
})();
