# Elina Academy website

Live online Hausa and Igbo classes: [elinaacademy.com](https://elinaacademy.com)

A static Next.js site (no server, no database). The contact form sends enquiries to hello@elinaacademy.com through [Web3Forms](https://web3forms.com).

## Run it locally

```bash
npm install
cp .env.example .env.local   # then paste your Web3Forms access key
npm run dev                  # http://localhost:3000
```

## Build

```bash
npm run build                # writes the finished site to /out
npx serve out                # preview the built site
```

Upload the `out/` folder to any static host, or connect the repo to Vercel or Netlify. Set the environment variable `NEXT_PUBLIC_WEB3FORMS_KEY` on the host.

## Contact form setup (one-time)

1. Go to web3forms.com and enter **hello@elinaacademy.com** to get a free access key.
2. Put it in `.env.local` locally and in the host's environment variables as `NEXT_PUBLIC_WEB3FORMS_KEY`.
3. Rebuild. Without a key, the form shows email and WhatsApp instead.

## Where things live

| What | Where |
| --- | --- |
| Prices, timetable, bio, FAQs, contact details | `lib/content.ts` (change facts only here) |
| Colours, fonts, motion helpers, light/dark themes | `app/globals.css` |
| Home page sections | `components/sections/` |
| Header, footer, contact dock, theme switch | `components/` |
| Privacy, Code of Conduct, Handbook text | `content/*.md` |
| Logo source files and exports | `brand/` |
| Original recordings and photos | `assets/` (web copies in `public/`) |
| Project plan and decisions | `docs/PLAN.md` |

Built by [Eduralabs](https://eduralabs.com/).
