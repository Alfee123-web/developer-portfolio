export const NAV = [
  ["about", "About"], ["stack", "Stack"], ["work", "Work"],
  ["certs", "Certificates"], ["coding", "Coding"], ["resume", "Resume"], ["contact", "Contact"],
];

export const SKILLS = [
  { label: "Languages", c: "var(--blue)", items: ["JavaScript (ES6+)", "TypeScript", "C++", "HTML5", "CSS3", "SQL"] },
  { label: "Frontend", c: "var(--teal)", items: ["React.js", "Next.js", "React Router", "Tailwind CSS v4", "Material UI", "Bootstrap 5", "Vite"] },
  { label: "Backend & Data", c: "var(--orange)", items: ["Node.js", "Express.js", "REST APIs", "MVC Architecture", "PostgreSQL", "Prisma", "MongoDB · Mongoose", "MySQL"] },
  { label: "Auth & Security", c: "var(--pink)", items: ["JWT", "Auth.js/NextAuth v5", "Passport.js", "bcrypt", "AES-256-GCM", "Helmet", "Rate limiting"] },
  { label: "Cloud & Services", c: "var(--purple)", items: ["AWS (EC2, S3, IAM)", "Vercel (Blob, Cron)", "Resend", "Web Push (PWA)", "Tesseract.js (OCR)", "Cloudinary", "Mapbox GL JS"] },
  { label: "Tooling", c: "var(--yellow)", items: ["Git & GitHub", "Vercel", "Postman", "VS Code", "MongoDB Atlas"] },
];

export const PROJECTS = [
  {
    year: "2026", name: "Lockr", c: "var(--pink)",
    tagline: "Full-stack password manager with encrypted storage",
    role: "Solo build",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT", "AES-256-GCM", "Vercel"],
    features: [
      "Every saved password encrypted with AES-256-GCM; accounts secured with bcrypt hashing and JWT auth",
      "Smart generator: paste a site's password rules and get a matching password",
      "Reveal auto-hides after 10s and the clipboard clears after 15s; every query is scoped to the logged-in user",
      "Edit entries, filter by category, instant search, plus a dedicated password-reset flow",
      "Hardened with Helmet and rate limiting; interactive landing page with a password-strength lab",
    ],
    live: "https://lockr-3k4h.vercel.app", source: "https://github.com/Alfee123-web/Lockr",
  },
  {
    year: "2026", name: "RenewVault", c: "var(--blue)",
    tagline: "Subscription & renewal tracking dashboard",
    role: "Frontend / UI · co-built with a backend partner",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "PostgreSQL", "Prisma", "NextAuth v5", "Resend", "Tesseract.js"],
    features: [
      "Receipt auto-fill: on-device OCR reads service, amount, currency and due date, so no image leaves the browser",
      "Searchable picker of 40+ services, case-insensitive category matching and a cost-split view for shared plans",
      "Multi-currency spending summary (INR/USD/EUR/GBP) with a rates page, converter and filterable, sortable renewal lists",
      "Calendar view of upcoming renewals; reminders at 1, 7 or 30 days by email (Resend) and web push",
      "Mobile-first navigation (top bar, bottom tab bar, collapsible sidebar) on a token-driven CSS design system",
    ],
    live: "https://www.renewvault.me/", source: "https://github.com/Alfee123-web/renewvault",
  },
  {
    year: "2025", name: "Wanderly", c: "var(--orange)",
    tagline: "Full-stack Airbnb-style rental listing platform",
    role: "Solo build",
    stack: ["Node.js", "Express", "MongoDB", "EJS", "Bootstrap 5", "Passport.js", "Cloudinary", "Mapbox"],
    features: [
      "Complete CRUD for listings, reviews and user accounts on an MVC architecture",
      "Secure auth and MongoDB-backed sessions via Passport.js + connect-mongo",
      "Cloudinary + Multer image uploads, Mapbox geocoding on every listing",
      "Custom \"Ocean Slate\" design system and Joi-validated forms",
    ],
    live: "https://wanderly-three-opal.vercel.app", source: "https://github.com/Alfee123-web/Wanderly",
  },
  {
    year: "2024", name: "Weather App", c: "var(--purple)",
    tagline: "Real-time city weather, built on Material UI",
    role: "Solo build",
    stack: ["React.js (Vite)", "Material UI", "REST API", "JavaScript"],
    features: [
      "Live temperature, humidity and wind data for any searched city",
      "MUI cards, text fields and responsive grid layouts",
      "Conditional rendering that shifts with the city's current climate",
    ],
    live: "https://weather-app-material-ui.vercel.app", source: "https://github.com/Alfee123-web/Weather-App-MaterialUI",
  },
];

// Tab 1: technical learning
export const CERTS = [
  { title: "Delta — Full Stack Web Development", by: "Apna College", img: "/certs/delta.png", c: "var(--teal)" },
  { title: "Data Structures & Algorithms in C++", by: "Apna College", img: "/certs/dsa.png", c: "var(--orange)" },
  { title: "AWS & Cloud Computing", by: "GRAStech (Learnovate) · 90 hrs", img: "/certs/aws.png", c: "var(--purple)" },
  {
    title: "TCS iON NQT — IT", by: "Nov 2026 · scorecard valid 2 years", c: "var(--blue)",
    score: { big: "79.14%", label: "overall (2374.34 / 3000)" },
    stats: [
      ["Foundation", "85.46%"],
      ["Advanced reasoning", "71.23%"],
      ["Programming (C++)", "68.11%"],
    ],
  },
];

// Tab 2: beyond code
export const EXTRA = [
  { title: "Utkarsh 2026 — 3rd place, Rhythm Rumble", by: "BBD Educational Group annual fest · Feb 2026", img: "/certs/utkarsh-rhythm.jpg", c: "var(--yellow)" },
  { title: "Utkarsh 2026 — 3rd place, Heritage on Heels", by: "BBD Educational Group annual fest · Feb 2026", img: "/certs/utkarsh-heritage.jpg", c: "var(--pink)" },
  { title: "Innovista Pitching Event", by: "Entrepreneur's Bell, LPCPS · \"Lucknow Tourism\" idea", img: "/certs/innovista.jpg", c: "var(--orange)" },
  { title: "Ignite for Entrepreneurs — India", by: "Wadhwani Foundation · 42 hrs · May 2026", img: "/certs/wadhwani.jpg", c: "var(--teal)" },
  { title: "Soft Skill Program", by: "Learnovate Enterprises at BBD · Apr 2026", img: "/certs/learnovate.jpg", c: "var(--purple)" },
];

// TODO before deploying: copy your CURRENT Easy / Medium / Hard counts from
// leetcode.com/u/alfeekhan into `levels` (the values below are your last known ones).
// The ring and bars use the level counts; the headline shows "350+".
export const LEETCODE = {
  user: "alfeekhan", solvedLabel: "350+", rating: 1510, streak: 70, submissions: 1117, days: 169,
  levels: [
    { name: "Easy", n: 137, c: "#2dd9c4" },
    { name: "Medium", n: 152, c: "#ff9a4d" },
    { name: "Hard", n: 12, c: "#ff5c7a" },
  ],
};