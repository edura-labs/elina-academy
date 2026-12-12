// Single source of truth for Elina Academy facts shown on the site.
// Everything here was approved by Gideon / Mrs Samuel on 9 Dec 2026.
// Change a price, time or number HERE, never inside a component.

export const site = {
  name: "Elina Academy",
  url: "https://elinaacademy.com",
  description:
    "Live online Hausa and Igbo classes for children and adults anywhere in the world. Small groups twice a week, or private lessons at times that suit your family.",
  email: "hello@elinaacademy.com",
  whatsapp: { display: "+234 807 826 4153", e164: "2348078264153" },
  phone: { display: "+234 706 376 8310", tel: "+2347063768310" },
  whatsappMessage: "Hello Elina Academy, I would like to ask about Hausa/Igbo classes.",
};

export const whatsappLink = `https://wa.me/${site.whatsapp.e164}?text=${encodeURIComponent(site.whatsappMessage)}`;
export const mailLink = `mailto:${site.email}?subject=${encodeURIComponent("Enquiry about classes")}`;

export const nav = [
  { href: "/#languages", label: "Languages" },
  { href: "/#how", label: "How it works" },
  { href: "/#plans", label: "Plans" },
  { href: "/#timetable", label: "Timetable" },
  { href: "/#about", label: "About" },
];

// Hero headline: typed, held, deleted, then the next one. Ordered to build: brand promise -> offer -> emotion.
export const heroHeadlines = [
  "Speak the language of home.",
  "Learn Hausa and Igbo, live.",
  "Give your child their mother tongue.",
  "Answer Grandma in her own language.",
];

export const facts = [
  { big: "25+ years", small: "teaching Hausa and Igbo" },
  { big: "Up to 10", small: "learners per group class" },
  { big: "12 weeks", small: "per level, then a term exam" },
  { big: "Certificate", small: "when you pass each level" },
];

export const greetings = [
  { word: "Sannu!", language: "Hausa", meaning: "hello", audio: "/audio/sannu.mp3" },
  { word: "Ndewo!", language: "Igbo", meaning: "hello", audio: "/audio/ndewo.mp3" },
];

export const languages = [
  {
    name: "Hausa",
    tone: "hausa" as const,
    text: "Spoken across northern Nigeria and West Africa. Learners start with the sounds of the alphabet, including ɓ, ɗ and ƙ, then greetings, songs and everyday conversation.",
  },
  {
    name: "Igbo",
    tone: "igbo" as const,
    text: "The language of south-eastern Nigeria. Learners hear and practise its tones and its dotted vowels ị, ọ and ụ, then move on to proverbs, folktales and fluent speech.",
  },
];
export const comingSoon = ["Yoruba", "French", "German", "Chinese"];

export const levels = [
  { name: "Basic", who: "Complete beginners, including children", covers: "Sounds and the alphabet, pronunciation, greetings, everyday words, songs" },
  { name: "Intermediate", who: "Learners who can read simple words and hold a short greeting", covers: "Speaking, reading and writing, folk songs, riddles" },
  { name: "Advanced", who: "Learners who can hold a basic conversation", covers: "Fluent speaking, extended reading and writing, proverbs, culture and traditions" },
] as const;
export type LevelName = (typeof levels)[number]["name"];

export const steps = [
  { title: "Send us a message", text: "Tell us the language, the learner and the plan you'd like, using the form or WhatsApp." },
  { title: "Find your level", text: "A short placement check puts you in Basic, Intermediate or Advanced." },
  { title: "Join your class", text: "Live lessons on Google Meet; assignments and grades in Google Classroom." },
  { title: "Pass and move up", text: "After 12 weeks, sit the term exam. Pass, earn your certificate and start the next level." },
];

// Prices: USD per language, per week; each level is $5 a week more than the one below. A level is 12 weeks.
// Paying all 12 weeks at once costs 10 weeks' fees (see fullLevelWeeks): Standard Basic $17/week or $170 upfront.
export const plans = [
  {
    id: "standard",
    name: "Standard",
    tag: "Group",
    prices: { Basic: 17, Intermediate: 22, Advanced: 27 },
    points: ["Group of up to 10", "2 live lessons a week", "Class tests and term exam", "Certificate when you pass"],
  },
  {
    id: "premium",
    name: "Premium",
    tag: "Group + materials",
    prices: { Basic: 25, Intermediate: 30, Advanced: 35 },
    points: ["Everything in Standard", "Lesson recordings to catch up", "Slides, worksheets and videos", "Past exam questions"],
  },
  {
    id: "prestige",
    name: "Prestige",
    tag: "Private 1:1 · Best for families abroad",
    prices: { Basic: 50, Intermediate: 55, Advanced: 60 },
    points: ["One-to-one with Mrs Samuel", "3 lessons a week at your times", "All materials and recordings", "Limited places"],
  },
] as const;

// A one-time payment for the whole 12-week level is charged as this many weeks.
export const fullLevelWeeks = 10;

// Today's USD→NGN rate, shown beside the plan cards (no Naira prices): from a free, daily-updated feed
// (jsDelivr, with its mirror as a fallback). Invoices still use the day's rate at payment.
export const fxFeeds = [
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json",
  "https://latest.currency-api.pages.dev/v1/currencies/usd.json",
];

// Group timetable, West Africa Time (WAT, UTC+1). One teacher, so nothing overlaps.
export const timetable = [
  { level: "Basic", hausa: "Tue 5–6pm · Sat 2–3pm", igbo: "Tue 6–7pm · Sat 3–4pm" },
  { level: "Intermediate", hausa: "Wed 5–6pm · Sat 4–5pm", igbo: "Wed 6–7pm · Sat 5–6pm" },
  { level: "Advanced", hausa: "Mon 5–6pm · Thu 5–6pm", igbo: "Mon 6–7pm · Thu 6–7pm" },
];

export const teacher = {
  name: "Mrs Uche Samuel",
  role: "Proprietress & Head Teacher",
  photo: "/images/uche-samuel-portrait.jpg",
  photoAlt: "Mrs Uche Samuel, smiling, in a pink head-tie and white lace top",
  bio: [
    "Mrs Samuel has taught Hausa and Igbo for more than 25 years in schools across Lagos, Ogun, Oyo and Abuja, where she started the Hausa and Igbo programmes and founded their cultural groups. She holds a B.A. (Ed.) in Hausa from Usmanu Danfodiyo University, Sokoto, and has translated public-awareness materials into Igbo for the Nigerian Communications Commission.",
    "Her students achieved a pass rate of 98% or higher in the JSS NECO exams every year from 2011 to 2021 at Word of Faith Group of Schools, Abuja, and a 100% pass rate in two separate years at Deeper Life High School, Abuja, before she retired from classroom teaching in 2026.",
  ],
};

export const faqs = [
  { q: "Can young children join?", a: "Yes. Basic is for complete beginners, children included. A parent's Google account can be used for younger learners." },
  { q: "What do we need?", a: "A phone, tablet or computer with a camera and microphone, internet that can hold a one-hour video call, and a quiet place to learn." },
  { q: "What if we miss a class?", a: "Premium and Prestige learners can watch the recording. Standard learners can message us to arrange a catch-up." },
  { q: "How do we pay?", a: "Pay weekly, or pay for all 12 weeks of a level at once and get 2 weeks free. Prices are in US dollars. Paying in Nigeria? We invoice the Naira equivalent at the day's rate. Payment details are only ever sent from our official email and phone number." },
  { q: "Can we get a refund?", a: "Fees can't be refunded once a term has begun. If we cancel a lesson, we reschedule it or refund it." },
  { q: "Do we get a certificate?", a: "Yes. Learners who pass the term exam at the end of a level receive a certificate and move up to the next level." },
];

export const planOptions = [
  "Not sure yet",
  "Standard (group)",
  "Premium (group + materials)",
  "Prestige (private 1:1)",
  "My plan isn't listed",
];
