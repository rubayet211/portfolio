import { projects } from "./projects";

export const navigationItems = [
  { label: "Work", href: "/work" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Hire Me", href: "/hire-me" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const siteContent = {
  seo: {
    siteName: "Rhyme Rubayet",
    defaultTitle: "Rhyme Rubayet | Full-Stack Product Engineer & Independent SaaS Builder",
    description:
      "Rhyme Rubayet is a full-stack product engineer and independent SaaS builder. He builds SaaS products, AI workflows, browser extensions, and production web systems.",
    keywords: [
      "Rhyme Rubayet",
      "Full-Stack Product Engineer",
      "Independent SaaS Builder",
      "Next.js",
      "SvelteKit",
      "AI Workflow Automation",
      "Chrome Extension Developer",
      "Remote Software Engineer",
    ],
    ogImage: "/og.png",
  },
  person: {
    name: "Rhyme Rubayet",
    role: "Full-Stack Product Engineer & Independent SaaS Builder",
    shortRole: "Full-Stack Product Engineer",
    tagline: "I turn complex ideas into software people can actually use.",
    email: "rhymezrubayet@gmail.com",
    phone: "+8801795628029",
    location: "Dhaka, Bangladesh (Remote-ready)",
    currentCompany: "ComboKid (Hong Kong)",
    education: "B.Sc. in Computer Science & Engineering (Software Engineering major), AIUB (2020–2024)",
    cgpa: "3.91 / 4.00",
    experiencePeriod: "March 2024 – September 2026",
    resumePath: "/cv.pdf",
    resumeDownloadName: "Rhyme_Rubayet_CV_Latest.pdf",
    availability: "Available for remote product engineering roles and select freelance/MVP builds.",
  },
  hero: {
    eyebrow: "Full-Stack Product Engineer & Independent SaaS Builder · Remote",
    headline: "I turn complex ideas into software people can actually use.",
    description:
      "I'm Rhyme Rubayet, a full-stack product engineer and independent software builder. I help startups and businesses build SaaS products, AI applications and automation systems, from the first idea through production deployment.",
    primaryCta: {
      label: "Discuss a project",
      href: "/contact?intent=project",
    },
    secondaryCta: {
      label: "Explore my work",
      href: "/work",
    },
    employerCta: {
      label: "View résumé",
      href: "/resume",
    },
    facts: [
      { label: "Professional", value: "Software Engineer at ComboKid (Hong Kong remote, Mar 2024 – Sep 2026)" },
      { label: "Products", value: "6+ live web apps, 3 published Chrome extensions, 2 desktop AI tools" },
      { label: "Education", value: "B.Sc. CSE (Software Engineering), AIUB · CGPA 3.91 / 4.00" },
    ],
  },
  credibilityIndicators: [
    {
      value: "2.5+ Years",
      label: "Remote product engineering",
      detail: "Shipping Next.js, Django, Flutter, and Node.js systems for a Hong Kong-based team.",
    },
    {
      value: "3 Published",
      label: "Chrome Web Store extensions",
      detail: "AI Queue Master (5.0★), Bookmark Explorer Pro (5.0★), Web Page Editor & Exporter.",
    },
    {
      value: "6+ Live",
      label: "Production web & AI systems",
      detail: "Spoken English GPT, SHINGHOO, Shathi, English Tinglish, Axinofy, and ProofMint.",
    },
    {
      value: "521+ Tests",
      label: "Verified engineering rigor",
      detail: "Recorded baseline in English Tinglish plus 60+ test files in Shathi & E2E suites.",
    },
  ],
  experience: [
    {
      role: "Software Engineer",
      company: "ComboKid",
      period: "March 2024 – September 2026",
      location: "Remote · Hong Kong-based team (working from Dhaka)",
      summary:
        "Full-stack product engineering across a parent-facing AI web tool, a cross-platform mobile app, and a verified customer-review workflow.",
      points: [
        "Milestone Track (Next.js, Django/Python, OCR, GPT): Built the feature end to end across the UI, Python API, and data layer. OCR + LLM extraction turned parent-submitted source documents into structured child-milestone records, reducing manual entry and improving data accuracy.",
        "ComboKid Mobile App (Flutter, Firebase, Node.js): Shipped video playback and comment engagement features for Android and iOS, diagnosed unreliable API access for users in China, and built a Node.js proxy that restored stable REST performance.",
        "Prodeep Travels (WordPress): Built a verified customer-review workflow ensuring only verified customers can submit reviews.",
      ],
    },
  ],
  ventures: [
    {
      name: "Axinofy",
      role: "Co-Founder & Lead Engineer (with Al Amin Bhuiyan)",
      url: "https://www.axinofy.com/",
      summary:
        "Commercial software studio building custom web products, Chrome extensions, and Client Proof Packs for agencies. Hosts Moonpace and published Chrome Web Store extensions.",
    },
    {
      name: "Independent SaaS & Extensions",
      role: "Solo Product Builder",
      url: "/products",
      summary:
        "Designed, built, deployed, and monetized Spoken English GPT, Shathi, AI Queue Master, Bookmark Explorer Pro, and Web Page Editor & Exporter—handling payments, analytics, and maintenance end to end.",
    },
  ],
  proofItems: [
    {
      source: "Chrome Web Store · AI Queue Master",
      rating: "5.0 / 5.0 (3 ratings)",
      detail: "Published Manifest V3 extension with 10 current users shown on CWS listing (updated Nov 29, 2026). Local-first prompt queuing + CSV batches + BYOK APIs.",
      href: "https://chromewebstore.google.com/detail/ai-queue-master/iljbijbhapflcghijedeannghibkipai",
    },
    {
      source: "Chrome Web Store · Bookmark Explorer Pro",
      rating: "5.0 / 5.0 (1 rating)",
      detail: "Published native Chrome bookmark explorer with local duplicate/404 scanner and ExtensionPay Pro cleanup (updated Nov 18, 2026).",
      href: "https://chromewebstore.google.com/detail/bookmark-explorer-pro/igokmgbnljjmjnlldlphpaplpgaepdog",
    },
    {
      source: "Chrome Web Store · Web Page Editor & Exporter",
      rating: "18 active users on CWS",
      detail: "Published zero-build Manifest V3 live page editor, HTML/PDF exporter, and BYOK AI codegen tool (updated May 17, 2026).",
      href: "https://chromewebstore.google.com/detail/web-page-editor-exporter/gbanopmdlmobakcpalgplmhhacbkbmoj",
    },
    {
      source: "Automated Test & Verification Baselines",
      rating: "521 + 60+ test suites",
      detail: "English Tinglish documents 92 test files (521 Vitest tests); Shathi includes 60+ test files and a 110-fixture offline parser benchmark.",
      href: "/work/english-tinglish",
    },
  ],
  capabilities: [
    {
      title: "SaaS & MVP Architecture",
      items: ["Next.js 15/16", "SvelteKit 2 / Svelte 5", "React 19", "TypeScript", "Tailwind CSS v4", "PostgreSQL / Drizzle / Prisma", "MongoDB / Mongoose"],
    },
    {
      title: "Backend, Auth & Payments",
      items: ["Node.js", "Python / Django", "Cloudflare Workers / Hono / D1", "JWT (revocation) & Google OAuth", "Stripe & x402", "Server-priced bKash verification", "Zod validation"],
    },
    {
      title: "AI & Agentic Workflows",
      items: ["Gemini Developer API", "OpenAI & Anthropic", "OpenRouter", "Structured LLM Outputs", "MCP & AI CLI Adapters", "Quota & Cost Guardrails", "OCR + LLM Extraction"],
    },
    {
      title: "Browser Extensions & Desktop",
      items: ["Chrome Manifest V3", "WXT & Chrome Side Panel", "IndexedDB & Local-First State", "ExtensionPay", "Playwright Chromium Tests", "C# WebView2 / Rust Tray"],
    },
    {
      title: "Integrations & Quality",
      items: ["Meta Pixel + Conversions API", "WhatsApp Cloud API", "Steadfast Courier", "Bunny Video / TUS", "Resend & PostHog", "Vitest & Playwright", "Sentry & Axe-core"],
    },
  ],
  engineeringProcess: [
    {
      step: "01",
      title: "Define the system boundary first",
      description:
        "Decide what the server owns (pricing, entitlements, quotas, webhooks) before writing UI so business rules cannot be bypassed from the browser.",
    },
    {
      step: "02",
      title: "Keep AI bounded and reversible",
      description:
        "Use LLMs for intent extraction, feedback, or drafting—never let a model own billing state, timezone math, or unapproved destructive actions.",
    },
    {
      step: "03",
      title: "Ship the operational path",
      description:
        "A product is only finished when the admin desk, email delivery, courier/payment hooks, error tracking, and tests work in production.",
    },
    {
      step: "04",
      title: "Verify with real evidence",
      description:
        "Test critical flows with Vitest, Playwright, and real browser checks. Report exact verification scope and limitations honestly.",
    },
  ],
  about: {
    intro: "I build software that has to survive contact with real users, payments, and admin work.",
    paragraphs: [
      "I graduated with a B.Sc. in Computer Science and Engineering (Software Engineering major, CGPA 3.91/4.00) from AIUB in 2024, and worked remotely as a Software Engineer at ComboKid (Hong Kong) from March 2024 to September 2026.",
      "At ComboKid, I owned full-stack features across Next.js, Python/Django, OCR/GPT extraction, Flutter, Firebase, and a Node.js API proxy for users in China. Outside work, I co-founded Axinofy and built independent SaaS products and Chrome extensions from idea to deployment and monetization.",
      "Because I have shipped the landing pages, checkout flows, admin back offices, courier webhooks, and Chrome Web Store releases myself, I think in terms of complete product systems—not isolated tickets.",
    ],
    principles: [
      "Decide price, access, quotas, and payment state strictly on the server.",
      "Put AI inside a deterministic workflow with validation, limits, and human review.",
      "Distinguish verified metrics from unmeasured outcomes—never fabricate proof.",
    ],
  },
  projects,
  contact: {
    title: "Let's build something people can actually use.",
    intro:
      "Whether you are hiring a remote full-stack product engineer or scoping an MVP, AI workflow, or Chrome extension, share the essentials below.",
    responseNote: "Submissions route through our server endpoint (with EmailJS/email fallback). Direct email always works.",
    successMessage: "Message received. I will review it and reply within 1–2 business days.",
    errorMessage: "Could not send right now. Please use the direct email button below.",
    validationMessage: "Please check the highlighted fields before sending.",
    missingConfigMessage: "Email delivery is not configured on this preview. Use direct email below.",
    emailCtaLabel: "Open email client",
    availabilityCard: "Open to remote product engineering roles and scoped freelance builds.",
    responseExpectation: "Typical response within 1–2 business days (UTC+6, async-friendly).",
    bookingNote: "Prefer a call? Mention your timezone and availability in the message and I will send a calendar link.",
  },
  footer: {
    note: "Full-Stack Product Engineer & Independent SaaS Builder. Remote from Dhaka.",
  },
  socialLinks: [
    { label: "GitHub", href: "https://github.com/rubayet211" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rhymerubayet/" },
    { label: "X", href: "https://x.com/RhymeTheDev" },
    { label: "Axinofy", href: "https://www.axinofy.com/" },
  ],
};
