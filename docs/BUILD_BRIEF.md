# Elina Academy: build brief for the team

Read this whole file before writing code. The project lives in this folder (Next.js 16, App Router, TypeScript, Tailwind v4, static export).

**IMPORTANT (from AGENTS.md):** this Next.js version may differ from what you know. Check `node_modules/next/dist/docs/` before using any Next.js API you are not sure of.

## What we're building
A one-page marketing site for an online Hausa and Igbo school, plus three text pages (Privacy, Code of Conduct, Handbook) and a 404. No backend. The approved visual design is described below; match it closely.

## Ground rules
- **All facts come from `lib/content.ts`** (prices, times, copy, contact details). Never hard-code a fact in a component. Never invent facts, stats, testimonials or reviews.
- **Brand tokens are in `app/globals.css`.** Use the Tailwind colour names it defines: theme-aware `bg-bg text-ink text-muted text-muted-strong bg-cloud border-line bg-card-hausa bg-card-igbo text-accent bg-deep bg-deep-2 border-field`, and fixed `bg-indigo bg-sun bg-palm text-palm-deep bg-coral bg-night bg-plan-card text-on-deep text-on-indigo`. Fonts: `font-display` (Unbounded, headings only) and `font-sans` (Onest).
- **Text on yellow (`bg-sun`) or coral (`bg-coral`) is ALWAYS `text-night`** (never `text-ink`, which turns light in dark mode).
- Ready-made CSS helpers in globals.css: `.glass`, `.glass-dark`, `.bouncy` (springy hover/press: buttons and button-like links), `.lift` (cards), `.float-slow` (gentle float), `.roll` / `.ch` (letter-roll nav links). Everything already turns off under `prefers-reduced-motion`.
- Motion: use the `motion` package (`import { motion } from "motion/react"`) for scroll reveals and the hero bubbles. Use `useReducedMotion()` and skip movement when it returns true. Reveal once (`viewport={{ once: true, amount: 0.2 }}`), rise 40px and fade in over about 0.6s. No parallax, no scroll-jacking.
- Accessibility (WCAG 2.2 AA): real `<button>`/`<a>`, labels on every input, `aria-label` on icon-only buttons, decorative SVG `aria-hidden`, visible focus (already global), tap targets at least 44px, heading order h1 → h2 → h3.
- Mobile first. Must work at 360px wide. Content max width 1200px (`mx-auto max-w-[1200px] px-5 sm:px-8`).
- Keep client JavaScript small: only components that need state or effects get `"use client"`.
- Icons: inline stroke SVGs. No emoji. No icon libraries.
- Do not add dependencies beyond what's in package.json without a very good reason.

## Page structure (app/page.tsx), top to bottom
Section ids are used by the nav: `languages`, `how`, `plans`, `timetable`, `about`, `contact`.

1. **Hero:** two columns (stack on mobile).
   - Left: pill "Live online classes · Hausa & Igbo" (green dot) · h1 = **typewriter headline** (font-display, ~68px desktop / 44px mobile, tight leading) · paragraph (site.description) · buttons "See plans & prices" (#plans, indigo filled) and "Ask us a question" (#contact, 2px ink outline). Both `.bouncy`.
   - Right (~470px tall): speech bubbles, absolutely positioned.
     - Yellow bubble "Sannu!" (rounded 40/40/40/8; label "Hausa · “hello”"), top left.
     - Green `bg-palm` bubble "Ndewo!" with white text (rounded 40/40/8/40), lower right.
     - Small indigo "Hello!" bubble below them.
     - Each word bubble has a round play button (52px) using `<AudioButton>`.
     - Caption under them: "Press play to hear our head teacher".
     - The bubbles pop in with a spring (scale .6→1, staggered 0.15s), then float gently (y 0→-12→0, 5–7s loops, different per bubble).
   - **Typewriter headline** (`components/ui/Typewriter.tsx`, client): cycles through `heroHeadlines` in order and loops.
     - Timing: types at ~55ms per character, holds the full line for 2.4s, deletes at ~28ms per character, then pauses 0.4s before the next line.
     - The caret is a 0.08em-wide block in `bg-indigo` that blinks only while holding.
     - Accessibility: the `<h1>` holds the FIRST headline as real text inside `sr-only`, and the animated text is `aria-hidden`, so screen readers and Google read one stable title.
     - No layout jump: reserve the height of the longest headline. Put an invisible copy of the longest line underneath in the same grid cell, and put the typed text on top.
     - Pause typing when the tab is hidden (`document.visibilityState`).
     - Under reduced motion, show the first headline statically with no caret and no cycling.
2. **Facts strip** (`bg-cloud`): 4 facts from `facts`, big text in font-display.
3. **Languages** (#languages): h2 "Two languages today. More on the way." · two cards (`bg-card-hausa`, `bg-card-igbo`, rounded-[32px], `.lift`), each: language name (font-display 34px), text, "Basic · Intermediate · Advanced" · line "Coming soon: Yoruba, French, German and Chinese. Join the waitlist" (link to #contact).
4. **How it works** (#how): h2 · 4 numbered step cards (number badge: 44px rounded square with a speech-bubble corner `rounded-[14px_14px_14px_4px]`; colours indigo/white text, sun/night text, palm/white text, coral/night text).
5. **Plans & prices** (#plans), dark band (`bg-deep text-white`):
   - h2 "Plans & prices" + line "Prices are per language, per week, in US dollars. Pay for all 12 weeks of a level at once and get 2 weeks free. Paying in Nigeria? We invoice the Naira equivalent at the day's rate."
   - A segmented level switch Basic / Intermediate / Advanced (buttons with `aria-pressed`, pill on `bg-plan-card`).
   - Three cards, each with `.float-slow` on a wrapper (stagger `animation-delay` 0s, -2s, -4s) and `.lift` on the card:
     - Standard: `bg-plan-card`, white text.
     - Premium: `bg-sun text-night`.
     - Prestige: white bg, night text.
     - Each card shows: tag (uppercase small) · name · price `$X / week` · "or $10X for all 12 weeks, paid at once" · points list · CTA "Choose {Name}", which links to `/?plan=<id>#contact` and pre-selects the plan in the contact form.
   - Under the cards: "Don't see a plan that fits? Tell us what you need" (link to #contact, `text-sun`).
6. **Timetable** (#timetable): h2 "Group timetable" · line "Each level meets twice a week for one hour. Times are West Africa Time (WAT); Basic and Intermediate have a Saturday class for learners abroad." · table Level/Hausa/Igbo from `timetable` (rounded box, horizontal scroll on mobile) · line "In the US or a far time zone? Prestige lets you choose your own lesson times."
7. **Teacher** (#about): rounded `bg-cloud` panel. Photo (`teacher.photo`, 4:5, rounded 32/32/32/8, object-position center 25%) and text: eyebrow "MEET YOUR TEACHER" (`text-accent`) · h2 name · role · two bio paragraphs.
8. **FAQ:** h2 "Questions parents ask" · `faqs` as accessible `<details>` cards in a 2-column grid.
9. **Contact** (#contact), indigo band (`bg-indigo text-white`):
   - Left: h2 "Start learning" · "Send us a message to enrol or ask a question. We reply by email or WhatsApp, usually within a day." · WhatsApp, phone and email links.
   - Right: `<ContactForm />` on a `bg-bg text-ink` rounded card.

## Shared chrome (in app/layout.tsx)
- **Header:** sticky, `.glass`, logo (light/dark versions swap with the theme), nav links with the letter roll, theme toggle, "Enrol now" button. On mobile, a menu button opens a sheet whose links roll in.
- **Dock:** fixed bottom-right glass pill containing:
  - a "Back to top" button, shown after about one screen of scrolling;
  - a "Contact us" button that opens a menu: WhatsApp (pre-filled message, "Fastest reply"), Email, and Enrolment form (#contact). The menu closes on Escape, on outside click, or on choosing an item.
- **Footer:** `bg-deep-2`, dark logo, "© 2026 Elina Academy", and links to Handbook, Privacy, Code of conduct. Add a small credit line: "Built by Eduralabs", where "Eduralabs" links to https://eduralabs.com/ (opens in a new tab with `rel="noopener"`, `text-on-deep`, underlined on hover).
- **Theme toggle:** Telegram style. On click, `document.startViewTransition` swaps `data-theme` on `<html>` and an expanding `clip-path: circle()` animation on `::view-transition-new(root)` grows from the button's centre (650ms, `cubic-bezier(.65,0,.35,1)`). Save to `localStorage.theme`. Fall back to an instant swap if the API is missing or reduced motion is on.
- **SmoothScroll:** Lenis, desktop only (no Lenis on touch devices); skip entirely under reduced motion; anchor links must still work and must offset for the sticky header.

## Contact form (no backend)
- Posts to Web3Forms (`https://api.web3forms.com/submit`) with `fetch`. Access key from `process.env.NEXT_PUBLIC_WEB3FORMS_KEY`. If the key is missing, show a friendly message pointing to email and WhatsApp instead of failing silently.
- Fields:
  - First name (required) and last name (required)
  - Email (required) and phone/WhatsApp (required)
  - Language(s): checkboxes Hausa, Igbo, and "Waitlist: Yoruba, French, German or Chinese" (at least one required)
  - Plan: select from `planOptions`, pre-filled from `?plan=` on load
  - Message
  - Consent checkbox (required): "I agree to Elina Academy using these details to reply to me, as described in the Privacy Policy." (link /privacy/)
- Also include a hidden honeypot field (`botcheck`) and a subject line "New enquiry from the website".
- States: sending (button disabled, "Sending…"), success (thank-you message replaces the form, mentions a reply by email or WhatsApp), error (keep what they typed; show email and WhatsApp alternatives). Use `aria-live`.

## Text pages
`/privacy/`, `/code-of-conduct/` and `/handbook/` render `content/*.md` at build time (server components, zero client JS), in a readable prose layout: max width ~720px, h1 in font-display, tables styled, links in `text-accent`. The handbook page covers requirements, platforms, assessment, attendance, payment and refund policy, and links to the Code of Conduct, using ONLY facts in `content/handbook.md`.

## Done means
`npm run build` passes with no errors and no type errors, `npm run lint` is clean, and the `out/` folder works when opened from a static server.
