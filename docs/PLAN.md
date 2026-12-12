# Elina Academy website: build plan

Status: **Built (9 Dec 2026).** Site source is in this repo; QA passed (0 axe violations). Next: Web3Forms key, hosting, domain.

Plans & fees sheet: https://claude.ai/artifact/QKUoMRVi7Lo2mZsbxc4LQz
Build board: https://claude.ai/artifact/1X8KtgWqTwMnXTTCJe41Rh
Design canvas (logo, brand, home page): https://claude.ai/artifact/6UvTdxXfTLg6uEh24JX9UC
Privacy Policy (approved 9 Dec): https://claude.ai/artifact/CGU6Nh6XK4xvRfoDsG3TqP
Code of Conduct (approved 9 Dec): https://claude.ai/artifact/1gnprRm89PtHAGCpKBGxXm

## Locked decisions (9 Dec 2026)
- **Brand name:** Elina Academy (elinaacademy.com)
- **Live languages:** Hausa and Igbo. **Coming soon (waitlist):** Yoruba, French, German, Chinese
- **Plans:** groups (Standard, Premium) meet 2 × 1 hr a week (8 lessons per 4 weeks); Prestige is 3 × 1 hr a week at the learner's own times (12 lessons) and is THE offer for families abroad. All plans are charged per week; paying a whole 12-week level at once costs 10 weeks' fees (updated 11 Dec 2026). A level runs 12 weeks. The certificate is awarded on passing the term exam. Groups are capped at 10.
  - Standard: group timetable, no tutor materials (PDFs, slides, recordings), but still takes tests and exams
  - Premium: group timetable + tutor materials
  - Prestige: private 1:1 on the learner's own timetable + resources
- **Prices (USD per week, per language; each level +$5 a week; 12 weeks paid at once = 10 × weekly):**
  - Standard: $17 / $22 / $27 a week (Basic / Intermediate / Advanced); $170 / $220 / $270 upfront
  - Premium: $25 / $30 / $35 a week; $250 / $300 / $350 upfront
  - Prestige: $50 / $55 / $60 a week; $500 / $550 / $600 upfront
  - Lowered about 15% on 11 Dec 2026 (from $20/$30/$60 Basic); level steps set to $5 on 12 Dec 2026
  - The figures live in the Plans & Fees sheet.
- **Pricing:** USD, with the Naira equivalent at the day's market rate confirmed on the invoice. The plans section shows today's USD→NGN rate only, not Naira prices (free daily feed, added 11 Dec 2026); invoices use the rate on the day of payment. Every pricing section has a "My plan isn't listed: talk to us" option.
- **Group timetable (WAT):** Mrs Samuel teaches both languages, so no two classes overlap. Each level meets 2 days a week, 1 hr; no Sundays; Friday off. Full version in the Class Timetable doc: https://claude.ai/artifact/QSqxTKmbNh3PVZjf69TzUU
  - Hausa: Basic Tue 5–6pm + Sat 2–3pm · Intermediate Wed 5–6pm + Sat 4–5pm · Advanced Mon + Thu 5–6pm
  - Igbo: Basic Tue 6–7pm + Sat 3–4pm · Intermediate Wed 6–7pm + Sat 5–6pm · Advanced Mon + Thu 6–7pm
- **Contact / registration form:** first name, last name, phone (WhatsApp), email, language(s), plan, message. It goes to hello@elinaacademy.com through a form relay, because there is no backend.
- **Contact:** publish +234 807 826 4153 and +234 706 376 8310 (Gideon's decision, 9 Dec; they are the proprietress's own lines, so a dedicated WhatsApp Business number is recommended later).
- **Proprietress & head teacher:** Mrs Uche Samuel (one person). She approved the headshot and bio (9 Dec). Headshot is in assets/images/; the bio is in docs/content/about.md.
- **Personal data:** none on the site without the person's consent. CV details are never published.
- **Repo:** ~/Work/elina-academy. Claude commits and Gideon pushes to git@github.com:edura-labs/elina-academy.git

## Stack
- Next.js (App Router, static export), TypeScript, Tailwind
- Motion + Lenis (smooth scroll). SVG/Lottie for motion graphics. All motion respects prefers-reduced-motion
- Web3Forms or Formspree for the form, with a honeypot and Turnstile against spam
- Hosting on Vercel or Netlify
- Budget: LCP < 2.5s on 4G mid-range Android, JS < 200KB gz, WCAG 2.2 AA

## Design direction
- Minimal structure, with colour and motion as the one loud element. The signature is an animated greeting (Sannu / Ndewo / Hello) that plays real teacher audio.
- No mascot for v1.
- Fonts: Unbounded (display) + Onest (body). Of 41 web fonts tested, only Inter, Montserrat, Noto Sans, Onest and Unbounded render every Hausa/Igbo letter.
- Logo: direction A (the talking "e") chosen 9 Dec. Final files in brand/final/ (SVG, PNG, favicon.ico, app icons).
- Audio: Sannu and Ndewo recorded by Mrs Samuel, in assets/audio/ (trimmed, volume-matched MP3).

Draft palette (contrast vs white / vs ink):

| Token | Hex | Use |
|---|---|---|
| Ink | #16142B | text (17.96 on white) |
| Indigo | #3B2FD9 | primary (8.09 on white) |
| Sunbeam | #FFC53D | Hausa accent, never text on white (11.38 vs ink) |
| Palm | #12A150, text #0B7A3B | Igbo accent (deep: 5.44 on white) |
| Coral | #FF6B4A, large text #D9442B | play accent |
| Sky | #38BDF8 | decorative only |
| Cloud | #F5F6FB | surfaces |

## Sitemap
- Home
- /hausa, /igbo
- /pricing
- /about
- /handbook (requirements, assessment, code of conduct, refund, safeguarding)
- /contact
- /privacy
- 404

## Phases (gated)
0. Decide & gather (now)
1. Content + Brand: content strategist ∥ brand designer
2. Design sign-off: mockups on a Design canvas + motion spec, approved by Gideon
3. Build: frontend A (pages) ∥ frontend B (widgets, form, SEO)
4. QA & launch: independent reviewer, then deploy

## Interaction & motion (approved on the home page design)
- Glass only on the sticky header and the floating dock; light/dark theme with a Telegram-style circular reveal (View Transitions API, instant fallback)
- Letter-roll hover on nav links (roll on mobile menu open); springy hover/press on buttons; cards lift; hero bubbles pop in and float; plan cards float (8px, 6s, paused on hover)
- Scroll reveals once per section (Motion whileInView in the build); no parallax, no scroll-jacking
- Floating dock: Contact us menu (WhatsApp with a prefilled message, Email, Enrolment form) + back-to-top after ~1 screen
- Everything respects prefers-reduced-motion

## Still needed before launch
- Domain/DNS access; confirm the hello@elinaacademy.com inbox exists and is checked
- Social handles (optional)
- Make the privacy promises true: delete recordings 3 months after each term (two-step verification: done, 9 Dec)
- Optional: more recorded words per language, real testimonials
