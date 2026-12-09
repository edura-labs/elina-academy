# Elina Academy website: build plan

Status: **Phase 0: decisions & inputs.** Nothing gets built until Gideon gives the go-ahead.

Plans & fees sheet: https://claude.ai/artifact/QKUoMRVi7Lo2mZsbxc4LQz
Build board: https://claude.ai/artifact/1X8KtgWqTwMnXTTCJe41Rh

## Locked decisions (9 Dec 2026)
- **Brand name:** Elina Academy (elinaacademy.com)
- **Live languages:** Hausa and Igbo. **Coming soon (waitlist):** Yoruba, French, German, Chinese
- **Plans:** groups (Standard, Premium) meet 2 × 1 hr a week (8 lessons per 4 weeks); Prestige is 3 × 1 hr a week at the learner's own times (12 lessons) and is THE offer for families abroad. All plans are billed every 4 weeks. A level runs 12 weeks. The certificate is awarded on passing the term exam. Groups are capped at 10.
  - Standard: group timetable, no tutor materials (PDFs, slides, recordings), but still takes tests and exams
  - Premium: group timetable + tutor materials
  - Prestige: private 1:1 on the learner's own timetable + resources
- **Suggested prices (USD per 4 weeks, per language):**
  - Standard: $20 / $24 / $28 (Basic / Intermediate / Advanced)
  - Premium: $30 / $34 / $38
  - Prestige: $144 / $156 / $168 (raised so private tutors can be paid; see the Tutor pay check sheet)
  - The figures live in the Plans & Fees sheet.
- **Pricing:** USD, with the Naira equivalent at the day's market rate confirmed on the invoice. No live FX on the site. Every pricing section has a "My plan isn't listed: talk to us" option.
- **Group timetable (draft, WAT):** each level gets one weekday evening + Saturday afternoon. No Sundays; Wed and Fri are free for assignments. Assumes separate Hausa and Igbo teachers.
  - Hausa: Basic Mon 5–6pm + Sat 2–3pm · Intermediate Tue 5–6pm + Sat 3–4pm · Advanced Thu 5–6pm + Sat 4–5pm
  - Igbo: Basic Mon 6–7pm + Sat 3–4pm · Intermediate Tue 6–7pm + Sat 4–5pm · Advanced Thu 6–7pm + Sat 5–6pm
- **Contact / registration form:** first name, last name, phone (WhatsApp), email, language(s), plan, message. It goes to hello@elinaacademy.com through a form relay, because there is no backend.
- **Contact:** publish +234 807 826 4153 and +234 706 376 8310 (Gideon's decision, 9 Dec; they are the proprietress's own lines, so a dedicated WhatsApp Business number is recommended later).
- **Proprietress & head teacher:** Mrs Uche Samuel (one person). Headshot received. Bio in docs/content/about.md; her written consent and bio approval are pending.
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
- Logo: round 1 (directions A, B, C) is in brand/round-1/ and on the Design canvas.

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

## Needed from Gideon
- USD fees (in the sheet) and confirmation of the plan features
- Head teacher / proprietress: headshot, consent, approved bio
- 10–20 recorded words per language
- Real testimonials, or none
- Social handles, domain/DNS access, and confirmation that the hello@ inbox works
