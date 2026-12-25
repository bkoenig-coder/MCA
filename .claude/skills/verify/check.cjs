// Opens the site in a real browser, on a phone and on a computer, and reports what is broken.
// Usage: node .claude/skills/verify/check.cjs [--lang=xx] [/route ...]   (no routes = all main pages)
const { spawn, execSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const PORT = 3000;
const ALL_ROUTES = ['/', '/about', '/events', '/news', '/gallery', '/heritage', '/membership', '/membership/apply-student', '/donate', '/contact', '/partners', '/careers', '/governance', '/privacy', '/imprint'];
const LANG_KEY = 'i18nextLng';
// Known development-only warning from the 3D library on /heritage. Visitors never see it.
const IGNORE = ['Attempted to synchronously unmount a root'];
const BASE = `http://localhost:${PORT}`;
const ROOT = path.resolve(__dirname, '../../..');
const SHOTS = path.join(os.tmpdir(), `${path.basename(ROOT)}-check`);
const VIEWS = [
  { name: 'phone', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  { name: 'desktop', viewport: { width: 1440, height: 900 } },
];

const args = process.argv.slice(2);
const lang = args.find((a) => a.startsWith('--lang='))?.slice(7);
const picked = args.filter((a) => a.startsWith('/'));
const routes = picked.length ? picked : ALL_ROUTES;

function loadPlaywright() {
  try { return require('playwright'); } catch { /* try the global install */ }
  try { return require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); } catch {
    console.error('Playwright is missing. Install it outside the project: npm i -g playwright && npx playwright install chromium');
    process.exit(2);
  }
}

const isUp = () => fetch(BASE).then((r) => r.ok, () => false);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function startServer() {
  if (await isUp()) return console.log(`Using the server already running on ${BASE}`);
  const child = spawn('npm', ['run', 'dev'], { cwd: ROOT, detached: true, stdio: 'ignore' });
  process.on('exit', () => { try { process.kill(-child.pid); } catch { /* already stopped */ } });
  for (let i = 0; i < 60; i++) { if (await isUp()) return; await sleep(500); }
  throw new Error('The dev server did not start within 30 seconds. Run "npm run dev" to see why.');
}

async function checkPage(browser, view, route) {
  const { name, ...options } = view;
  const context = await browser.newContext(options);
  if (lang && LANG_KEY) await context.addInitScript(([k, v]) => localStorage.setItem(k, v), [LANG_KEY, lang]);
  const problems = [];
  const page = await context.newPage();
  // Never write anything while testing: every request that is not a read gets a fake "ok".
  await page.route('**/*', (r) => (['GET', 'HEAD', 'OPTIONS'].includes(r.request().method())
    ? r.continue()
    : r.fulfill({ status: 201, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: '[]' })));
  page.on('pageerror', (e) => problems.push(`crash: ${e.message.slice(0, 200)}`));
  page.on('console', (m) => { if (m.type() === 'error' && !IGNORE.some((t) => m.text().includes(t))) problems.push(`console: ${m.text().slice(0, 200)}`); });
  page.on('response', (r) => { if (r.status() >= 400) problems.push(`HTTP ${r.status()}: ${r.url().slice(0, 160)}`); });
  try {
    await page.goto(BASE + route, { waitUntil: 'load', timeout: 45000 });
    await page.waitForFunction(() => (document.querySelector('main')?.innerText.trim().length ?? 0) > 20, null, { timeout: 20000 })
      .catch(() => problems.push('the page looks empty'));
    await sleep(5000); // let the opening animation finish
    const found = await page.evaluate(() => ({
      extra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      images: [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.currentSrc).map((i) => i.currentSrc),
    }));
    if (found.extra > 1) problems.push(`page is ${found.extra}px wider than the screen`);
    for (const src of found.images) problems.push(`broken image: ${src.slice(0, 160)}`);
    const file = `${name}${lang ? '-' + lang : ''}${route.replace(/\//g, '_')}.png`;
    await page.screenshot({ path: path.join(SHOTS, file) });
  } catch (e) {
    problems.push(`could not check: ${e.message.split('\n')[0]}`);
  }
  await context.close();
  return { label: `${name.padEnd(7)} ${route}`, problems: [...new Set(problems)] };
}

(async () => {
  const { chromium } = loadPlaywright();
  fs.mkdirSync(SHOTS, { recursive: true });
  await startServer();
  const browser = await chromium.launch();
  const jobs = VIEWS.flatMap((v) => routes.map((r) => [v, r]));
  let failed = 0;
  await Promise.all(Array.from({ length: 5 }, async () => {
    while (jobs.length) {
      const [view, route] = jobs.shift();
      const { label, problems } = await checkPage(browser, view, route);
      if (problems.length) failed++;
      console.log(`${problems.length ? 'FAIL' : 'ok  '} ${label}`);
      problems.forEach((p) => console.log(`       - ${p}`));
    }
  }));
  await browser.close();
  console.log(`\n${failed} page(s) with problems. Screenshots: ${SHOTS}`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e.message); process.exit(2); });
