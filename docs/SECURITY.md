# Security principles

**What we protect, most important first**
1. Personal data: members, event registrations, job applications, contact messages
2. Payments and donations
3. Who can change what the site says
4. Secret keys

**Rules**
- **The database enforces access, not the page.** The browser key is public by design, so hiding a button protects nothing. Every table with personal data needs row level security that limits reading and changing to the person concerned or to staff. Follow the pattern in `supabase-careers.sql`.
- **Nobody can give themselves a role.** Only an admin changes roles.
- **Prices are decided on the server.** Never trust an amount, price or membership type sent by the browser without checking it.
- **Card details go to Stripe only.**
- **Secrets live in Vercel's environment variables.** Never in code, and never in a variable starting with `VITE_`, because those are sent to every visitor.
- **Treat everything typed by visitors as untrusted.** Escape it before it goes into a page or an e-mail.
- **Analytics starts only after consent** (GDPR). Collect only what is needed. A new service that receives personal data needs an update to the privacy page.
- **This repository is public.** Report a weakness privately to the association, not in an issue or pull request.

**What we do not worry about:** published events, news and gallery items are public, and so are the Supabase address and its publishable key.
