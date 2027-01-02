# Mongolian Center Austria website (mongoliancenter.org)

React 19, Vite, Tailwind 4 and TypeScript, hosted on Vercel, with Supabase for data and login.

Read the one that fits before you change something:
- `docs/PRODUCT.md`: who the site is for and what matters
- `docs/DESIGN.md`: colours, type, motion, layout
- `docs/SECURITY.md`: personal data, payments, access

## Commands
- `npm run dev`: http://localhost:3000 (uses the **live** database)
- `npm run lint`: type check
- `npm run build`

Before you finish a change, use the `verify` skill, then run `/code-review low` on the diff.

## Things that are easy to get wrong
- **Two servers.** `server.ts` runs locally, `api/server.ts` runs on Vercel. Change both when you change an API route.
- **Four languages.** Every visible text needs `en`, `de`, `mn` and `tr`. Shared text is in `src/i18n.ts`; page text is in `src/locales/`.
- **`src/firebase.ts` is not Firebase.** It keeps the old Firestore function names but reads and writes Supabase.
- **SQL files do not run by themselves.** Someone has to paste them into the Supabase SQL editor. Say so when you change one.
- **Pushing to `main` changes the live site.** Work on a branch and open a pull request.
