---
name: verify
description: Check a change to the Mongolian Center Austria website by building it and opening the real pages on a phone-sized and a computer-sized screen. Use before finishing any change to what the site shows or does, but not for docs alone.
---

Run everything from the repository root. If `node_modules` is missing, run `npm ci` first.

1. Run `npm run lint` and `npm run build`. Both must pass.
2. Run `node .claude/skills/verify/check.cjs /page-you-changed`. Leave the page out to check all main pages (about a minute). It starts the site, blocks every write, and lists crashes, failed requests, broken images and pages wider than the screen.
3. If text changed, repeat step 2 with `--lang=de`, `--lang=en`, `--lang=mn` and `--lang=tr`.
4. Open the screenshots it names and look at them. They show the top of the page only, so for anything lower down, scroll there with Playwright and take another.
5. Try to break the change: long names, empty fields, a double click, the back button, a slow connection.
6. Say what you ran and what it showed. If something failed, give the error.

**The local site talks to the live database.** Even opening a page writes a visit. `check.cjs` blocks writes; your own Playwright scripts must do the same (copy its `page.route` block). Never submit a form, register for an event or save in `/admin` against the live data.
