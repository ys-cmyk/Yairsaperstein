# Yair Saperstein — personal website

Personal site for Yair Saperstein, MD MPH — physician & entrepreneur, AI consultant,
and vocalist & musician. Built as a fast, static-friendly Next.js site with a home page
and three directly-linkable landing pages.

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Home — overview and routing to each facet |
| `/physician` | Physician & Entrepreneur (Avo, clinical informatics, nonprofits) |
| `/ai` | AI consulting (Claude & Codex enablement; the IP stays yours) |
| `/music` | Vocalist & musician (weddings, Shabbat, destination holidays, Cantor of the Bahamas) |
| `/contact` | Contact form (opens a pre-filled email) + direct links |

## Stack

- [Next.js 16](https://nextjs.org) (App Router) · React 19 · TypeScript
- Tailwind CSS v4
- Fonts: Cormorant Garamond (display) + Inter (body), self-hosted via `next/font`

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Deploy (Vercel)

1. Push this repo to GitHub.
2. In the [Vercel dashboard](https://vercel.com/new), import the repo.
3. Framework preset **Next.js** is detected automatically — no extra config needed.
4. Deploy. Add a custom domain (e.g. `yairsaperstein.com`) under the project's
   Domains settings when ready.

## Assets

- `public/logo.png` — gold "YS / YAIR" monogram (also used as favicon & social image)
- `public/yair-headshot.jpg` — portrait used on the Physician page
