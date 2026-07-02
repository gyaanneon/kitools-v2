# KiTools v2 — Next.js rebuild

Homepage + 3 live tool pages (Word Counter, EMI Calculator, Age Calculator).
Design: Fraunces + Manrope + IBM Plex Mono, emerald/marigold on warm paper,
scroll reveals, underline-hover links.

## Run it on your machine (optional)
1. Install Node.js (nodejs.org, LTS version)
2. In this folder: `npm install` then `npm run dev`
3. Open http://localhost:3000

## Deploy to Vercel (the real step)
Option A — new project (SAFE, recommended first):
1. Push this folder to a NEW GitHub repo (e.g. gyaanneon/kitools-v2)
2. In Vercel: Add New Project → import that repo → Deploy (no settings needed)
3. You get a preview URL like kitools-v2.vercel.app — judge it live
4. When happy, we point the kitools.in domain to it (2-minute change in Vercel)

Option B — replace existing repo directly (only after you approve the look)

## Adding the other 67 tools
- Add one entry in `lib/tools.js`
- Create `app/tools/<slug>/page.jsx` (copy an existing one) + component
- Homepage grid, footer and titles update automatically

The old index.html stays untouched until YOU flip the domain. Zero risk.
