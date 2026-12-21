// Renders the three posters in posters.html to PNG (1080 x 1350, Instagram portrait 4:5).
// Usage: node render.cjs [scale]   e.g. `node render.cjs 2` for a 2160 x 2700 version.
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const scale = Number(process.argv[2] || 1);
  const out = path.resolve(__dirname, '..');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1300, height: 1500 }, deviceScaleFactor: scale });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file://' + path.join(__dirname, 'posters.html'));
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
  await page.waitForTimeout(300);
  const suffix = scale === 1 ? '' : `@${scale}x`;
  const names = { a: 'amox-new-year-2027-cutpaper', b: 'amox-new-year-2027-quill', c: 'amox-new-year-2027-riso' };
  for (const id of ['a', 'b', 'c']) {
    const file = path.join(out, `${names[id]}${suffix}.png`);
    await page.locator(`#poster-${id}`).screenshot({ path: file });
    console.log('wrote', file);
  }
  if (errors.length) console.log('PAGE ERRORS:\n' + errors.join('\n'));
  await browser.close();
})();
