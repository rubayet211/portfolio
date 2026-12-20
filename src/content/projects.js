export const projects = [
  {
    slug: "spoken-english-gpt",
    name: "Spoken English GPT",
    valueProposition:
      "AI-powered spoken-English practice platform for Bengali learners with bilingual scaffolding, Gemini voice/text feedback, and server-verified bKash package access.",
    category: "ai-saas",
    categoryLabel: "AI SaaS & EdTech",
    ownershipType: "Independent Product",
    role: "Sole Product Engineer — curriculum architecture, bilingual UI, Gemini voice/text integration, Postgres/Drizzle schema, bKash verification, and Meta CAPI.",
    status: "Live",
    productionUrl: "https://www.spokenenglishgpt.com/",
    repoUrl: "https://github.com/rubayet211/spoken-english-gpt",
    repoVisibility: "private",
    featured: true,
    flagship: true,
    problem:
      "Adult learners in Bangladesh want to practice speaking English aloud without judgment, but generic chat wrappers lack structured curriculum, Bengali explanations when stuck, and local bKash payment access.",
    intendedUsers:
      "Bengali-speaking adult learners preparing for workplace, interview, and everyday English fluency.",
    constraints:
      "AI token costs must be bounded by verified package quotas; local payments rely on manual bKash Send Money without automated gateway webhooks; learners need low-friction mobile audio.",
    solution:
      "Built a full-stack SvelteKit 5 platform with the Clarity & Momentum design system, Paraglide Bengali/English localization, pre-generated lesson audio with four-gate playback control, Gemini feedback/voice sessions, and an admin payment desk.",
    features: [
      "Bilingual Bengali/English interface with Paraglide i18n and Noto Sans Bengali typography",
      "Structured curriculum journeys with pre-generated dialogue audio and transcript toggles",
      "Gemini Developer API integration for session review, rewriting, text chat, turn-based voice, and Live voice tokens",
      "Manual bKash package checkout with admin approval/rejection and module-range + bonus quota grants",
      "Server-side Meta Conversions API paired with browser Pixel; Purchase fires only on verified admin approval",
    ],
    architecture: {
      summary:
        "SvelteKit 5 monolith deployed on Vercel with Drizzle ORM + PostgreSQL (Supabase), UploadThing for audio assets, Gemini Developer API on the server, and Sentry + PostHog observability.",
      layers: [
        { name: "Frontend", detail: "SvelteKit 2, Svelte 5, Tailwind CSS v4, Paraglide i18n" },
        { name: "AI Layer", detail: "@google/genai server-side quota-gated feedback & live voice tokens" },
        { name: "Data & Media", detail: "PostgreSQL (Supabase), Drizzle ORM, UploadThing" },
        { name: "Tracking & Ops", detail: "Meta Pixel + CAPI, Sentry, PostHog, Vitest + Playwright" },
      ],
    },
    challenges:
      "Preventing unverified AI quota consumption and ensuring Meta ad attribution only counts real paid conversions rather than abandoned checkouts or complimentary grants.",
    decisions: [
      "Enforce package range and AI quota checks server-side before every Gemini API call.",
      "Trigger Meta CAPI Purchase events strictly from admin payment approval, never from checkout submission.",
      "Gate lesson audio playback through four explicit learner/content conditions to avoid noisy autoplay.",
    ],
    securityAndReliability:
      "Server-only GEMINI_API_KEY and META_CONVERSIONS_API_ACCESS_TOKEN; Zod payload validation; Sentry error tracking; Vitest + Playwright E2E scripts in repository.",
    media: {
      desktopImage: "/work/spoken-english-gpt-desktop.webp",
      mobileImage: "/work/spoken-english-gpt-mobile.webp",
      video: "/work/videos/spoken-english-gpt.webm",
      imageAlt: "Spoken English GPT live landing page showing bilingual Bengali/English AI speaking session preview",
    },
    verifiedResults: [
      "Live production deployment at spokenenglishgpt.com (HTTP 200 verified)",
      "End-to-end bilingual curriculum, Gemini feedback, and bKash package verification shipped",
      "Usage and revenue figures remain private and are not publicly disclosed",
    ],
    technologies: ["SvelteKit", "Svelte 5", "TypeScript", "PostgreSQL", "Drizzle ORM", "Supabase", "Gemini", "UploadThing", "Meta CAPI", "Playwright"],
    lessonsLearned:
      "AI education products succeed on scaffolding and local payment ergonomics—not raw chat boxes. Gating AI calls behind deterministic server quotas protects unit economics from day one.",
    relatedServices: ["saas-mvp-development", "ai-integration-automation"],
    cta: { label: "Build an AI SaaS product", href: "/contact?intent=project&service=saas-mvp-development" },
  },
  {
    slug: "shinghoo",
    name: "SHINGHOO",
    valueProposition:
      "Direct-response Bengali e-commerce storefront with server-priced checkout, duplicate-proof bKash verification, Steadfast courier booking, and deduplicated Meta tracking.",
    category: "commerce",
    categoryLabel: "E-Commerce & Operations",
    ownershipType: "Commercial Client / Venture",
    role: "Full-Stack Engineer — storefront UI, server-side pricing engine, admin order desk, Steadfast courier API, and Meta Pixel/CAPI deduplication.",
    status: "Live",
    productionUrl: "https://www.shinghoo.com/",
    repoUrl: "https://github.com/rubayet211/shaver",
    repoVisibility: "private",
    featured: true,
    flagship: true,
    problem:
      "Cash-on-delivery and manual bKash direct-response stores in Bangladesh frequently suffer from client-tampered prices, duplicate bKash Transaction ID fraud, manual courier entry, and inflated Meta Purchase events.",
    intendedUsers:
      "Bangladeshi consumers ordering via mobile social ads, plus store operators managing daily fulfillment.",
    constraints:
      "No automated bKash gateway; staff must verify Send Money transactions manually before dispatching parcels via Steadfast.",
    solution:
      "Engineered a Next.js 16 + MongoDB storefront where prices are computed strictly on the server, bKash Transaction IDs are guarded by a unique partial index, approved orders book Steadfast parcels automatically, and Meta Pixel + CAPI share one deterministic event ID.",
    features: [
      "Mobile-first Bengali direct-response product landing page and streamlined checkout",
      "Server-side pricing from lib/products.ts with Zod schema validation",
      "Single-admin desk (/admin) with bcryptjs password hash and signed HttpOnly JWT cookie (jose)",
      "Order state machine (pending, on hold, approved, rejected) with automatic Steadfast parcel creation on approval",
      "Deduplicated Meta Pixel + Conversions API tracking with cron recovery endpoint",
    ],
    architecture: {
      summary:
        "Next.js 16 App Router (Turbopack) backed by MongoDB Atlas / Mongoose 9, Steadfast Courier REST API, and Meta Graph API v26.0.",
      layers: [
        { name: "Storefront", detail: "Next.js 16, React 19, Tailwind CSS v4, Noto Sans Bengali" },
        { name: "Order & Auth", detail: "Zod validation, jose JWT cookies, bcryptjs, Mongoose unique partial index" },
        { name: "Fulfillment", detail: "Steadfast courier booking + webhook status updates" },
        { name: "Attribution", detail: "Deterministic Meta Pixel + server CAPI event_id deduplication" },
      ],
    },
    challenges:
      "Preventing race conditions on duplicate bKash Transaction IDs and avoiding double-counting conversions when an order moves from pending to approved or delivered.",
    decisions: [
      "Enforce unique partial index on bKash Transaction IDs in MongoDB so concurrent duplicate submissions fail safely.",
      "Record Meta Purchase once at order creation with deterministic event_id shared between browser Pixel and server CAPI.",
      "Trigger Steadfast parcel booking exclusively on admin approval.",
    ],
    securityAndReliability:
      "Zero client-trusted prices; bcryptjs + signed 12-hour HttpOnly SameSite=Lax admin cookies; server-only CAPI and Steadfast secrets; Vitest + mongodb-memory-server test suite.",
    media: {
      desktopImage: "/work/shinghoo-desktop.webp",
      mobileImage: "/work/shinghoo-mobile.webp",
      video: "/work/videos/shinghoo.webm",
      imageAlt: "SHINGHOO live Bengali direct-response storefront with product showcase and order bar",
    },
    verifiedResults: [
      "Live production storefront at shinghoo.com (HTTP 200 verified)",
      "Automated Meta QA scripts (test:meta:qa, test:meta:http) and MongoDB integration tests in repository",
      "Commercial order volume and revenue figures are confidential",
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "MongoDB", "Mongoose", "Zod", "Steadfast API", "Meta CAPI", "Vitest"],
    lessonsLearned:
      "In direct-response commerce, clean attribution and operational automation (courier booking + duplicate-proof payment checks) matter as much as page speed.",
    relatedServices: ["saas-mvp-development", "ongoing-product-engineering"],
    cta: { label: "Discuss a commerce or ops system", href: "/contact?intent=project&service=saas-mvp-development" },
  },
  {
    slug: "shathi",
    name: "Shathi",
    valueProposition:
      "Multilingual (Bangla, Banglish, English) WhatsApp AI reminder assistant running on Cloudflare Workers, Queues, D1, and Meta Cloud API, paired with a Flutter Android app.",
    category: "ai-automation",
    categoryLabel: "AI Automation & Mobile",
    ownershipType: "Independent Product",
    role: "Creator & Full-Stack Engineer — Cloudflare Worker pipeline, natural-language time parser, D1 schema, bKash V2 payments, SvelteKit admin, and Flutter app.",
    status: "Live",
    productionUrl: "https://shathi.app/",
    repoUrl: "https://github.com/rubayet211/whatsapp-ai-reminder",
    repoVisibility: "private",
    featured: true,
    flagship: true,
    problem:
      "People in Bangladesh naturally mix Bangla, Banglish (romanized Bengali), and English in chat, and rarely maintain separate to-do apps for daily reminders and follow-ups.",
    intendedUsers:
      "Everyday WhatsApp users in Bangladesh needing one-time, recurring, and follow-up reminders in their natural language.",
    constraints:
      "WhatsApp 24-hour customer-service window rules require approved Utility templates outside the window; webhook handlers must verify Meta HMAC signatures and process asynchronously without dropping messages.",
    solution:
      "Built an edge-native pipeline (`WhatsApp → signed webhook → Cloudflare Queue → AI parser → deterministic Asia/Dhaka resolver → D1 → Cron → Meta Cloud API`) with an interactive SvelteKit operator admin and a companion Flutter Android app.",
    features: [
      "Natural-language parsing for Bangla, Banglish, and English reminder requests with Asia/Dhaka timezone resolution",
      "One-time, recurring schedules, interactive Done / Snooze 30 min quick-reply buttons, and follow-up nudges",
      "Dual payment flow: manual bKash claim + automated Tokenized Checkout in Worker D1",
      "SvelteKit operator dashboard for payment approvals, delivery budgets, user caps, and revenue tracking",
      "Companion Flutter Android app (Riverpod, go_router, Drift) in shathi-app repository",
    ],
    architecture: {
      summary:
        "Cloudflare Workers + Hono + D1 (SQLite via Drizzle ORM) + Cloudflare Queues + Cron triggers + Meta WhatsApp Cloud API, with SvelteKit web/admin frontends and Flutter mobile client.",
      layers: [
        { name: "Edge API & Queues", detail: "Cloudflare Workers, Hono, HMAC webhook verification, Cloudflare Queues" },
        { name: "AI & Time Resolver", detail: "Structured-output LLM parser + deterministic Luxon Asia/Dhaka resolver" },
        { name: "Storage & Cron", detail: "Cloudflare D1 (Drizzle ORM), Cloudflare R2, minute-level Cron" },
        { name: "Clients", detail: "WhatsApp Cloud API (bn/en templates), SvelteKit admin, Flutter Android app" },
      ],
    },
    challenges:
      "Ensuring reliable at-least-once reminder delivery across Meta's 24-hour messaging window boundary while keeping AI parsing bounded and safe from prompt injection.",
    decisions: [
      "Decouple webhook ingestion from LLM parsing using Cloudflare Queues so Meta webhooks always ack fast.",
      "Keep time math deterministic via Luxon in Asia/Dhaka rather than trusting LLM-computed timestamps.",
      "Build an offline 110-fixture parser benchmark and 60+ unit/integration test files covering races, payments, and delivery.",
    ],
    securityAndReliability:
      "Raw HMAC signature verification on Meta webhooks; per-user daily message & soft/hard send caps; strict bounded ParseResult schema; 60+ automated test files.",
    media: {
      desktopImage: "/work/shathi-desktop.webp",
      mobileImage: "/work/shathi-mobile.webp",
      video: "/work/videos/shathi.webm",
      imageAlt: "Shathi App landing page demonstrating Bangla, Banglish, and English WhatsApp reminder conversations",
    },
    verifiedResults: [
      "Live landing site and Meta-verified backend architecture at shathi.app (HTTP 200 verified)",
      "60+ automated test files and 110-fixture offline parser benchmark in repository",
      "Active commercial rollout and live user metrics are pre-launch / unmeasured",
    ],
    technologies: ["Cloudflare Workers", "Hono", "Drizzle ORM", "Cloudflare D1", "WhatsApp Cloud API", "TypeScript", "SvelteKit", "Flutter", "Luxon"],
    lessonsLearned:
      "Messaging-first AI products need strict deterministic guards around timezones, template windows, and cost caps—the LLM should only extract intent, never own scheduling state.",
    relatedServices: ["ai-integration-automation", "saas-mvp-development"],
    cta: { label: "Automate a workflow with AI", href: "/contact?intent=project&service=ai-integration-automation" },
  },
  {
    slug: "english-tinglish",
    name: "English Tinglish",
    valueProposition:
      "Full-stack IELTS learning management system with role-based student/admin portals, Bunny video delivery, Resend email operations, and manual bKash enrollment.",
    category: "saas-platform",
    categoryLabel: "SaaS & LMS Platform",
    ownershipType: "Commercial Client",
    role: "Lead Full-Stack Engineer — public catalog, auth & session revocation, student LMS, manual bKash enrollment, Bunny TUS video, and Resend email ops.",
    status: "Live",
    productionUrl: "https://english-tinglish.vercel.app/",
    repoUrl: "https://github.com/rubayet211/custom-ielts",
    repoVisibility: "private",
    featured: true,
    flagship: true,
    problem:
      "An IELTS coaching business needed a unified platform replacing scattered Facebook groups, Google Drive links, and spreadsheets with structured courses, mock tests, assignments, and verifiable enrollment.",
    intendedUsers:
      "IELTS students in Bangladesh (recorded & live cohorts) and instructors/admins managing cohorts and payments.",
    constraints:
      "Enrollment must support both guest and logged-in bKash checkout, partial payments, and instant session revocation without trusting client-submitted prices.",
    solution:
      "Built a SvelteKit 5 + MongoDB LMS featuring Google OAuth + revocable JWT sessions (`sessionVersion`), Bunny.net video streaming with TUS uploads, Resend transactional/broadcast email with audit logs, and an admin back office.",
    features: [
      "Public course catalog, free recorded lesson previews, consultation capture, and Bengali/English localization",
      "JWT cookie auth with sessionVersion revocation, Google OAuth, and fail-closed CSRF origin checks",
      "Student portal: recorded classes, assignments, resources, mock tests, progress tracking, and notifications",
      "Shared guest/authenticated bKash enrollment service with partial-payment tracking and access restriction",
      "Admin back office: course revision management, Bunny TUS video linking, Resend templates, and email audit logs",
    ],
    architecture: {
      summary:
        "SvelteKit 2 + Svelte 5 deployed on Vercel (sin1) with MongoDB/Mongoose, Bunny.net video storage, Resend email, and @google/genai grading helpers.",
      layers: [
        { name: "App & Auth", detail: "SvelteKit 5, JWT + sessionVersion revocation, Google OAuth, CSRF origin guard" },
        { name: "Learning & Video", detail: "Bunny.net storage & TUS uploads, CourseVideo linking, mock tests" },
        { name: "Payments & Email", detail: "Server-priced bKash review, partial-payment ledger, Resend templates & logs" },
        { name: "Quality", detail: "92 Vitest test files (521 passing tests recorded in repo baseline)" },
      ],
    },
    challenges:
      "Keeping seat reservations, partial-payment access rules, and multi-revision course content consistent across concurrent student checkouts and admin edits.",
    decisions: [
      "Unify guest and logged-in checkout in one server service (enrollment-payment.js) with unique indexes.",
      "Tie JWT tokens to User.sessionVersion so password resets or admin revocations invalidate active sessions immediately.",
      "Keep builds strictly non-mutating—migrations and seeding run only via explicit guarded scripts.",
    ],
    securityAndReliability:
      "Fail-closed CSRF origin checks in hooks.server.js; unique MongoDB indexes preventing transaction ID reuse and assignment races; 92 Vitest test files (521 tests passing in 2026-07-18 baseline).",
    media: {
      desktopImage: "/work/english-tinglish-desktop.webp",
      mobileImage: "/work/english-tinglish-mobile.webp",
      video: "/work/videos/english-tinglish.webm",
      imageAlt: "English Tinglish live IELTS learning platform homepage with course catalog",
    },
    verifiedResults: [
      "Live production deployment at english-tinglish.vercel.app (HTTP 200 verified)",
      "Repo baseline documents 92 test files and 521 passing Vitest tests (verified 2026-07-18)",
      "Student enrollment counts and business revenue are client-confidential",
    ],
    technologies: ["SvelteKit", "Svelte 5", "MongoDB", "Mongoose", "Bunny.net", "Resend", "Google OAuth", "Paraglide", "Vitest"],
    lessonsLearned:
      "Treating session revocation, payment idempotency, and non-mutating deployments as baseline architecture prevents painful production incidents later.",
    relatedServices: ["saas-mvp-development", "ongoing-product-engineering"],
    cta: { label: "Build a custom LMS or SaaS", href: "/contact?intent=project&service=saas-mvp-development" },
  },
  {
    slug: "ai-queue-master",
    name: "AI Queue Master",
    valueProposition:
      "Published Chrome & Firefox extension for sequential AI prompt queuing, CSV batch workflows, local IndexedDB history, and optional BYOK API execution.",
    category: "extension",
    categoryLabel: "Browser Extension",
    ownershipType: "Independent Product (Published under Axinofy)",
    role: "Creator & Extension Engineer — WXT/Svelte 5 architecture, DOM provider adapters, IndexedDB storage, API streaming, ExtensionPay licensing, and E2E suite.",
    status: "Published (Chrome Web Store)",
    productionUrl: "https://chromewebstore.google.com/detail/ai-queue-master/iljbijbhapflcghijedeannghibkipai",
    repoUrl: "https://github.com/rubayet211/ai-queue-master",
    repoVisibility: "private",
    featured: true,
    flagship: true,
    problem:
      "Power users running multi-step prompts or CSV datasets across ChatGPT, Claude, Grok, Gemini, AI Studio, and Qwen waste hours babysitting tabs and copy-pasting responses.",
    intendedUsers:
      "Researchers, content operators, analysts, and developers running repeatable multi-prompt or CSV-driven AI workflows.",
    constraints:
      "Web AI interfaces change DOM frequently; browser extensions cannot safely resend uncertain requests automatically without risking duplicate billing or corrupting state.",
    solution:
      "Built a local-first Manifest V3 extension using WXT and Svelte 5 that operates in Chrome's Side Panel, detects response completion on 6 web AI interfaces, and supports BYOK API streaming, Economy Batch, and parallel rows.",
    features: [
      "Sequential prompt + image queuing across ChatGPT, Claude, Grok, Gemini, Google AI Studio, and Qwen",
      "Reusable templates with {{variable}} substitution and CSV batch column mapping (up to 500 expanded prompts)",
      "Local-first IndexedDB history with Markdown, CSV (formula-safe), and JSON export",
      "Optional BYOK API execution (OpenAI, Anthropic, Gemini, OpenRouter/compatible) with cost estimates and spend limits",
      "7-day opt-in free trial & Pro licensing via ExtensionPay + Stripe, plus local practice mode",
    ],
    architecture: {
      summary:
        "WXT + Svelte 5 + TypeScript Manifest V3 extension with background service worker orchestration, IndexedDB payload offloading, and ExtensionPay licensing.",
      layers: [
        { name: "UI Shell", detail: "Chrome Side Panel & Firefox Sidebar built with Svelte 5 + Tailwind CSS v4" },
        { name: "Adapters", detail: "Provider DOM monitors (6 web targets) + streaming API clients" },
        { name: "State & Recovery", detail: "Local extension storage + IndexedDB with uncertain-request pause guards" },
        { name: "QA & Licensing", detail: "ExtensionPay/Stripe, Vitest unit tests, headless Chrome layout & E2E checks" },
      ],
    },
    challenges:
      "Handling mid-run browser restarts, storage quota ceilings, and uncertain network responses without ever silently duplicating paid API requests.",
    decisions: [
      "Never auto-retry uncertain API submissions; mark them uncertain and require explicit user Retry or Skip.",
      "Keep all prompts, CSVs, and API keys strictly local in extension storage/IndexedDB—zero developer backend.",
      "Include an offline local Practice Mode so new users can test a 3-step workflow before connecting any account.",
    ],
    securityAndReliability:
      "Host permissions requested only per enabled API origin; API keys never exported or synced; automated headless browser layout and fake-provider E2E test scripts.",
    media: {
      desktopImage: "/work/ai-queue-master-desktop.webp",
      mobileImage: "/work/ai-queue-master-panel.webp",
      imageAlt: "AI Queue Master welcome workspace and side panel CSV workflow interface",
    },
    verifiedResults: [
      "Published on Chrome Web Store: 5.0 rating (3 ratings), 10 current users shown on CWS listing (verified Dec 2026, updated Nov 29, 2026)",
      "Automated Vitest suite, browser layout check (320px/400px), and fake-provider E2E suite in repository",
      "Historical 180-day cumulative install figure (1,450 previously noted) is not exposed on the public CWS listing and is treated as unverified here",
    ],
    technologies: ["WXT", "Svelte 5", "TypeScript", "Manifest V3", "Chrome Side Panel", "IndexedDB", "ExtensionPay", "Vitest"],
    lessonsLearned:
      "Local-first extensions with real money or rate limits on the line need conservative recovery semantics: explicit user confirmation beats clever auto-retries.",
    relatedServices: ["browser-extension-development", "ai-integration-automation"],
    cta: { label: "Build a Chrome extension", href: "/contact?intent=project&service=browser-extension-development" },
  },
  {
    slug: "agent-clipper",
    name: "Agent Clipper",
    valueProposition:
      "Local-first, agent-driven AI video editor built on AutoClip (MIT) adding 20+ typed editing tools, AI CLI & MCP integration, non-destructive timelines, and render QA.",
    category: "ai-automation",
    categoryLabel: "AI Video & Desktop Tooling",
    ownershipType: "Open-Source Derivative (Built on AutoClip by Jad Ghazi, MIT)",
    role: "Author of Agentic Layer & Desktop Packaging — 20+ typed tools, MCP server, non-destructive clip timeline, AI CLI adapters, YouTube publishing, and Windows app.",
    status: "Verified on synthetic & test audio",
    productionUrl: "",
    repoUrl: "https://github.com/rubayet211/agent-clipper",
    repoVisibility: "private",
    upstreamAttribution: "Built on AutoClip by Jad Ghazi (MIT License). Upstream pipeline (transcription, highlight detection, speaker-aware reframing, captions, export) retained and credited.",
    featured: true,
    flagship: true,
    problem:
      "Automated video clippers typically act as black boxes: if the AI picks a bad cut or awkward pause, creators cannot steer edits conversationally or refine a non-destructive timeline.",
    intendedUsers:
      "Creators and editors turning long recordings into short-form clips while keeping deterministic control over cuts, captions, and uploads.",
    constraints:
      "Must avoid handling raw vendor OAuth tokens for AI CLIs, prevent destructive deletes or YouTube uploads without explicit human approval, and handle long footage without copying multi-GB files.",
    solution:
      "Extended AutoClip with an editing agent exposing 20+ typed tools (also over stdio MCP via `autoclip mcp`), an 18-operation undo/redo timeline per clip, AI CLI provider adapters, 540p preview proxies, and automated render QA.",
    features: [
      "20+ typed editing tools + stdio MCP server (`autoclip mcp`) with `<untrusted>` wrapping for video-derived text",
      "18 declarative timeline operations (pause/filler/repeat removal, punch-in zooms, hook text, caption fixes) with shared agent/human undo-redo",
      "AI CLI adapters (Claude Code, Codex, Antigravity) using each vendor's own login without token handling",
      "Compilations: best moments, countdown ranking, trailer, phrase supercut, and joined clips",
      "Opt-in YouTube publishing with OS keyring tokens, resumable uploads, and human-only approval gate",
      "Automated post-render technical QA (dimensions, audio, black/frozen frames, loudness) + Windows AutoClip.exe installer",
    ],
    architecture: {
      summary:
        "Python 3.11/3.12 backend + FFmpeg media pipeline + React/Node Studio UI + Windows desktop shell, exposing both an in-app agent and an external stdio MCP server.",
      layers: [
        { name: "Agent & MCP", detail: "20+ typed tools, per-action approval for destructive steps, stdio MCP server" },
        { name: "Timeline Engine", detail: "18 declarative non-destructive operations, shared undo/redo history" },
        { name: "Media & QA", detail: "Reference import, 540p proxies, per-segment seeked renders, automated render QA" },
        { name: "Providers & Desktop", detail: "Local AI CLIs + API/Ollama, OS keyring YouTube upload, Windows .exe" },
      ],
    },
    challenges:
      "Safely letting an AI agent edit video timelines without risking accidental clip deletion, prompt injection from video transcripts, or duplicate YouTube uploads.",
    decisions: [
      "Wrap all video-derived transcript text in `<untrusted>` tags when exposed via MCP.",
      "Allow agents to draft YouTube metadata, but require explicit human UI approval for uploads.",
      "Report validation scope honestly: verified end-to-end on synthetic media and spoken test audio, not yet validated on real multi-hour, multi-speaker footage.",
    ],
    securityAndReliability:
      "OS keyring credential storage for YouTube; read-only/tool-disabled flags for vendor CLIs; `--allow-destructive` gate on MCP server; automated render QA checks.",
    media: {
      desktopImage: "/work/agent-clipper-arch.svg",
      imageAlt: "Agent Clipper architecture diagram showing AI CLI/MCP, typed tools, non-destructive timeline, and FFmpeg render QA",
    },
    verifiedResults: [
      "Core workflow verified end-to-end on synthetic media and spoken test audio",
      "Explicitly documented limitation: not yet validated on real multi-hour or multi-speaker footage",
      "Full upstream attribution to AutoClip (Jad Ghazi, MIT) preserved in repository",
    ],
    technologies: ["Python", "FFmpeg", "MCP", "React", "TypeScript", "AI CLIs", "Windows Desktop"],
    lessonsLearned:
      "Agentic tools become genuinely usable when every edit is a typed, reversible operation on a shared timeline—and when destructive actions stay behind human gates.",
    relatedServices: ["ai-integration-automation", "saas-mvp-development"],
    cta: { label: "Design an agentic workflow", href: "/contact?intent=project&service=ai-integration-automation" },
  },
  {
    slug: "tools-to-find",
    name: "ToolsToFind",
    valueProposition:
      "Business calculator library, TipTap admin CMS, programmatic SEO engine, and OpenRouter AI publishing pipeline with governance test suites.",
    category: "ai-saas",
    categoryLabel: "AI SaaS & SEO",
    ownershipType: "Independent Product",
    role: "Full-Stack Engineer — calculator tools, TipTap CMS, programmatic SEO architecture, OpenRouter integration, Stripe, and PostHog analytics.",
    status: "Paused deployment (Vercel 402)",
    productionUrl: "https://tools-to-find.vercel.app/",
    repoUrl: "https://github.com/rubayet211/tools-to-find",
    repoVisibility: "private",
    featured: false,
    flagship: false,
    problem:
      "Scaling organic acquisition with business calculators and industry pages requires strict sitemap, canonical, and content governance so programmatic pages don't degrade into thin spam.",
    intendedUsers:
      "Small business owners and agency operators using calculators, plus internal editorial teams running scheduled SEO publishing.",
    constraints:
      "Admin publishing and AI generation must be isolated from public pages; SEO metadata and canonicals must be tested in CI before deploy.",
    solution:
      "Built a Next.js 15 + MongoDB platform with TipTap rich-text editing, scheduled publishing, OpenRouter multi-model LLM calls, Stripe billing, PostHog tracking, and automated PSEO governance tests.",
    features: [
      "Interactive business calculators, industry landing pages, and blog rendering",
      "Admin CMS with TipTap 3 editor, media upload validation, and scheduled publishing",
      "Programmatic SEO architecture with prebuild audit (`pseo:audit`) and sitemap/canonical tests",
      "OpenRouter LLM integration + agency quote desk with SSRF-safe per-tenant webhooks",
      "Stripe subscriptions and PostHog zero-PII event funnels",
    ],
    architecture: {
      summary:
        "Next.js 15 + React 19 + MongoDB/Mongoose + TipTap 3 + OpenRouter/Gemini + Stripe + PostHog.",
      layers: [
        { name: "Public & PSEO", detail: "Next.js 15 App Router, programmatic niche pages, audited sitemaps" },
        { name: "CMS & AI", detail: "TipTap 3 editor, rehype sanitization, OpenRouter + Gemini" },
        { name: "Billing & Analytics", detail: "Stripe webhooks, PostHog client/server tracking" },
      ],
    },
    challenges:
      "Preventing broken canonicals, unindexed orphan routes, and unsafe HTML in CMS-authored and AI-assisted articles.",
    decisions: [
      "Run `pseo:audit` automatically in `prebuild` so broken programmatic SEO configs fail the build.",
      "Route LLM calls through OpenRouter rather than hard-coding a single vendor.",
    ],
    securityAndReliability:
      "Rehype HTML sanitization, SSRF controls on agency webhooks, and dedicated test suites (`test:blog`, `test:cms`, `test:pseo`, `test:publisher`). Note: Vercel deployment currently returns HTTP 402 (Deployment Paused).",
    media: {
      desktopImage: "/work/tools-to-find-desktop.webp",
      imageAlt: "ToolsToFind homepage screenshot captured while deployment was active",
    },
    verifiedResults: [
      "Comprehensive unit/CMS/PSEO test suites and prebuild audit implemented in repository",
      "Current status note: tools-to-find.vercel.app is currently paused on Vercel (HTTP 402 verified Dec 2026)",
    ],
    technologies: ["Next.js 15", "React 19", "TypeScript", "MongoDB", "TipTap", "OpenRouter", "Stripe", "PostHog"],
    lessonsLearned:
      "Programmatic SEO only stays healthy long-term when sitemap architecture, canonicals, and sanitization are enforced as automated build gates.",
    relatedServices: ["saas-mvp-development", "ai-integration-automation"],
    cta: { label: "Build a content or SEO platform", href: "/contact?intent=project&service=saas-mvp-development" },
  },
  {
    slug: "bookmark-explorer-pro",
    name: "Bookmark Explorer Pro",
    valueProposition:
      "Published Chrome extension offering a desktop-class bookmark file explorer in Chrome's Side Panel, local duplicate/404 scanning, and reversible Pro bulk cleanup.",
    category: "extension",
    categoryLabel: "Browser Extension",
    ownershipType: "Independent Product",
    role: "Creator & Extension Engineer — native chrome.bookmarks sync, tree/file views, local link checker, surgical undo snapshots, and ExtensionPay licensing.",
    status: "Published (Chrome Web Store)",
    productionUrl: "https://chromewebstore.google.com/detail/bookmark-explorer-pro/igokmgbnljjmjnlldlphpaplpgaepdog",
    repoUrl: "https://github.com/rubayet211/explorer-bookmark-extension",
    repoVisibility: "private",
    featured: false,
    flagship: false,
    problem:
      "Chrome's built-in bookmark manager lacks file-explorer ergonomics, duplicate/broken-link diagnostics, and safe reversible bulk cleanup.",
    intendedUsers:
      "Developers, researchers, and heavy browser users managing hundreds or thousands of bookmarks.",
    constraints:
      "Must keep bookmark changes synchronized with native Chrome Sync and never send user bookmark URLs to external servers.",
    solution:
      "Built a Manifest V3 extension using Chrome's native `chrome.bookmarks` API, Side Panel integration, client-side broken-link scanning, legacy data migration with JSON backup, and $4.99 lifetime Pro bulk cleanup with surgical Undo.",
    features: [
      "Tree and file-explorer views with drag-and-drop, fast title/URL search, and Chrome Side Panel support",
      "Free local health scans for exact/near duplicates, empty folders, and broken links (404s)",
      "Optional host permissions requested only when the user initiates a broken-link scan",
      "Lifetime Pro ($4.99 one-time via ExtensionPay) for bulk cleanup with surgical Undo snapshots",
    ],
    architecture: {
      summary:
        "Webpack-bundled Manifest V3 extension using native `chrome.bookmarks`, `chrome.sidePanel`, `chrome.storage.local`, and ExtensionPay.",
      layers: [
        { name: "Explorer UI", detail: "Tree/file views, drag-and-drop, Chrome Side Panel" },
        { name: "Health Engine", detail: "Local duplicate detection + user-triggered browser HTTP status checks" },
        { name: "Safety & Licensing", detail: "Undo snapshots, legacy JSON migration, ExtensionPay" },
      ],
    },
    challenges:
      "Making bulk bookmark deletion safe enough that users never lose important folders irreversibly.",
    decisions: [
      "Store pre-cleanup snapshots in local storage to support surgical Undo.",
      "Keep all bookmark URLs and titles strictly local—metrics store numeric counters only.",
    ],
    securityAndReliability:
      "Minimal permissions with optional host access requested only on scan; automated unit tests + `test:security` script in repository.",
    media: {
      desktopImage: "/work/bookmark-explorer-pro-desktop.webp",
      mobileImage: "/work/bookmark-explorer-pro-health.webp",
      imageAlt: "Bookmark Explorer Pro file explorer interface and duplicate/broken-link health scanner",
    },
    verifiedResults: [
      "Published on Chrome Web Store: 5.0 rating (1 rating), updated Nov 18, 2026 (verified Dec 2026)",
      "Unit tests and security check script included in repository",
    ],
    technologies: ["JavaScript", "Manifest V3", "Chrome Bookmarks API", "Side Panel", "Webpack", "ExtensionPay"],
    lessonsLearned:
      "Reversible operations (snapshots + undo) and transparent local-only privacy are the strongest trust drivers for browser utility extensions.",
    relatedServices: ["browser-extension-development"],
    cta: { label: "Build a browser extension", href: "/contact?intent=project&service=browser-extension-development" },
  },
  {
    slug: "web-page-editor-exporter",
    name: "Web Page Editor & Exporter",
    valueProposition:
      "Free local-first Chrome extension turning any live web page into an editable canvas with undo/redo, clean HTML/PDF export, and optional BYOK AI code generation.",
    category: "extension",
    categoryLabel: "Browser Extension",
    ownershipType: "Independent Product (Published under Axinofy)",
    role: "Creator & Extension Engineer — live DOM editing, framework re-render resilience, HTML/PDF export, streaming BYOK AI codegen, and Playwright browser tests.",
    status: "Published (Chrome Web Store)",
    productionUrl: "https://chromewebstore.google.com/detail/web-page-editor-exporter/gbanopmdlmobakcpalgplmhhacbkbmoj",
    repoUrl: "https://github.com/rubayet211/web-page-edit-export",
    repoVisibility: "private",
    featured: false,
    flagship: false,
    problem:
      "Designers and developers often screenshot or copy-paste messy DevTools HTML when prototyping copy edits or translating a page section into React/Vue/Svelte.",
    intendedUsers:
      "Developers, designers, and marketers prototyping page edits or exporting clean snapshots locally.",
    constraints:
      "Modern React/Vue pages re-render and overwrite naive DOM edits; extension must work with zero developer backend.",
    solution:
      "Built a zero-build Manifest V3 extension that tracks DOM edits with undo/redo, re-applies edits after framework re-renders while Edit Mode is active, exports clean HTML/PDF, and streams BYOK AI code generation.",
    features: [
      "In-place text editing, responsive image/srcset replacement, element delete/duplicate",
      "Undo/redo history with automatic re-application across framework re-renders",
      "Local project persistence and clean .html / .pdf export stripping trackers and scripts",
      "BYOK AI code generation (OpenAI, Anthropic, Gemini, xAI, DeepSeek, custom) with streaming & cancel",
    ],
    architecture: {
      summary:
        "Zero-build Manifest V3 extension with content script DOM engine, local browser storage, and Playwright-core browser test suite.",
      layers: [
        { name: "DOM Engine", detail: "Content scripts, undo/redo stack, MutationObserver re-apply" },
        { name: "Export & AI", detail: "HTML sanitizer/exporter, print-to-PDF, streaming BYOK AI providers" },
        { name: "Testing", detail: "Node 22 unit tests + Playwright Chromium browser tests against local fixtures" },
      ],
    },
    challenges:
      "Preserving user edits on hydration-heavy SPA pages and testing unpacked extensions in headless Chromium.",
    decisions: [
      "Keep API keys session-only by default (or device-local, never Chrome Sync).",
      "Test against real Chromium + unpacked extension on local fixtures with mocked AI responses.",
    ],
    securityAndReliability:
      "No developer backend; zero Chrome Sync for keys; unit + Chromium browser test suites in repository.",
    media: {
      desktopImage: "/work/web-page-editor-exporter-cws.webp",
      imageAlt: "Web Page Editor & Exporter Chrome Web Store listing",
    },
    verifiedResults: [
      "Published on Chrome Web Store: 18 users, updated May 17, 2026 (verified Dec 2026)",
      "Unit and Playwright Chromium browser tests verified in repository",
    ],
    technologies: ["JavaScript", "Manifest V3", "DOM APIs", "Playwright", "HTML/PDF Export", "BYOK AI"],
    lessonsLearned:
      "Testing unpacked MV3 extensions against real Chromium with local fixtures catches permission and CSP edge cases that unit tests miss.",
    relatedServices: ["browser-extension-development"],
    cta: { label: "Discuss a browser tool", href: "/contact?intent=project&service=browser-extension-development" },
  },
  {
    slug: "moonpace",
    name: "Moonpace",
    valueProposition:
      "Human-centered AI creator workspace and desktop companion for X (published by Axinofy), pairing a Rust tray app, Next.js workspace, and MV3 browser companion.",
    category: "ai-automation",
    categoryLabel: "AI Desktop & Web",
    ownershipType: "Commercial Product (Axinofy) with Upstream Reference",
    role: "Lead Architect & Engineer — Rust desktop tray runtime, Next.js workspace, MV3 browser companion, and centralized brand system.",
    status: "Active Product / Multi-surface",
    productionUrl: "https://www.axinofy.com/moonpace",
    repoUrl: "https://github.com/rubayet211/x-engine",
    repoVisibility: "private",
    upstreamAttribution: "Includes upstream X For You algorithm documentation (Apache-2.0) as reference material; Moonpace itself is independent software by Axinofy.",
    featured: false,
    flagship: false,
    problem:
      "Creators on X want help discovering relevant conversations and drafting stronger posts without handing their account over to spammy auto-posting bots.",
    intendedUsers:
      "Independent creators and founders building an authentic presence on X with human-in-the-loop review.",
    constraints:
      "Must enforce explicit user selection and human review with zero automated posting or algorithm manipulation.",
    solution:
      "Engineered a multi-surface workspace combining a Rust desktop tray runtime (`Moonpace.exe`), a Next.js workspace, a standalone HTML interface, and a Manifest V3 browser companion.",
    features: [
      "Desktop tray companion (`viral-engine-rust/` -> `Moonpace.exe`)",
      "Next.js creator workspace (`viral-content-engine/`) and standalone web interface",
      "Manifest V3 browser companion (`x-viral-extension/`) for human-reviewed workflow support",
      "Centralized brand token system (`brand/moonpace.brand.json`) with sync check script",
    ],
    architecture: {
      summary:
        "Polyglot workspace: Rust desktop tray runtime + Next.js web app + Manifest V3 browser extension.",
      layers: [
        { name: "Desktop Runtime", detail: "Rust tray companion (Moonpace.exe)" },
        { name: "Web Workspace", detail: "Next.js app + standalone HTML interface" },
        { name: "Browser Companion", detail: "Manifest V3 extension with human-in-the-loop controls" },
      ],
    },
    challenges:
      "Keeping brand identity, local storage, and platform scope aligned across desktop, web, and browser surfaces while clearly separating upstream Apache-2.0 reference docs.",
    decisions: [
      "Prohibit automated posting by design—every draft requires explicit human review.",
      "Centralize branding in `moonpace.brand.json` with automated `sync-brand.mjs --check`.",
    ],
    securityAndReliability:
      "Explicit platform scope documentation and third-party notices; no automated X API posting.",
    media: {
      desktopImage: "/work/moonpace-desktop.webp",
      mobileImage: "/work/moonpace-mobile.webp",
      imageAlt: "Moonpace product page on Axinofy showcasing the personal AI creator companion for X",
    },
    verifiedResults: [
      "Live product page at axinofy.com/moonpace (HTTP 200 verified)",
      "Multi-surface architecture implemented across Rust, Next.js, and MV3 extension in x-engine",
    ],
    technologies: ["Rust", "Next.js", "Manifest V3", "TypeScript", "AI Workflows"],
    lessonsLearned:
      "Multi-surface products stay coherent when brand tokens, storage contracts, and scope boundaries are documented and checked in code.",
    relatedServices: ["ai-integration-automation", "browser-extension-development"],
    cta: { label: "Build a multi-surface AI tool", href: "/contact?intent=project&service=ai-integration-automation" },
  },
  {
    slug: "axinofy",
    name: "Axinofy",
    valueProposition:
      "Co-founded software studio & agency platform offering custom web/extension engineering and Client Proof Packs for agencies.",
    category: "saas-platform",
    categoryLabel: "Studio & Agency Platform",
    ownershipType: "Co-Founded Venture (with Al Amin Bhuiyan)",
    role: "Co-Founder & Lead Engineer — Next.js 16 monolith, MongoDB/Mongoose CMS, waitlist double opt-in, Resend/SMTP, and Playwright + Axe accessibility suite.",
    status: "Live",
    productionUrl: "https://www.axinofy.com/",
    repoUrl: "https://github.com/rubayet211/axinofy",
    repoVisibility: "private",
    featured: false,
    flagship: false,
    problem:
      "Agencies and small businesses need a trustworthy, fast web presence paired with real operational tooling—waitlists, blog/taxonomy management, and verifiable case-study workflows.",
    intendedUsers:
      "SEO/Google Ads agencies (Client Proof Pack pilot) and businesses commissioning custom software.",
    constraints:
      "Specimen data on the site (e.g., fictional roofing claim ledger) must be explicitly labeled as specimen rather than real client results.",
    solution:
      "Built a Next.js 16 + MongoDB platform combining public agency/product pages, an admin blog & portfolio CMS with TipTap and Vercel Blob, signed waitlist lifecycle tokens, and automated Vitest + Playwright + Axe-core checks.",
    features: [
      "Public agency site, Client Proof Pack offer, Moonpace product page, and support pages",
      "Admin CMS with TipTap markdown editor, taxonomy management, and Sharp/Vercel Blob media library",
      "Waitlist lifecycle with signed confirmation/unsubscribe tokens and Resend/SMTP support",
      "Vitest + mongodb-memory-server unit tests and Playwright + @axe-core/playwright responsive/a11y tests",
    ],
    architecture: {
      summary:
        "Next.js 16 (Turbopack) + React 19 + MongoDB/Mongoose + jose JWT + Resend + Vercel Blob.",
      layers: [
        { name: "Public & Offers", detail: "Next.js 16 App Router, Tailwind CSS v4, Motion" },
        { name: "Admin & CMS", detail: "TipTap, sanitize-html, Vercel Blob, Sharp" },
        { name: "QA & Testing", detail: "Vitest, mongodb-memory-server, Playwright, @axe-core/playwright" },
      ],
    },
    challenges:
      "Maintaining strict legal/claim hygiene on specimen case-study demonstrations while delivering a fast, accessible agency platform.",
    decisions: [
      "Label specimen claim-ledger demos explicitly as fictional specimen data.",
      "Eliminate insecure JWT secret fallbacks and enforce bcryptjs admin hashes.",
    ],
    securityAndReliability:
      "Required JWT_SECRET, signed waitlist tokens, sanitize-html on rich text, and automated Axe accessibility + responsive Playwright tests.",
    media: {
      desktopImage: "/work/axinofy-desktop.webp",
      mobileImage: "/work/axinofy-mobile.webp",
      video: "/work/videos/axinofy.webm",
      imageAlt: "Axinofy live homepage showing Client Proof Pack positioning and specimen claim ledger",
    },
    verifiedResults: [
      "Live studio website at axinofy.com (HTTP 200 verified)",
      "Full Vitest + Playwright + Axe accessibility test suite in repository",
    ],
    technologies: ["Next.js 16", "React 19", "MongoDB", "Tailwind CSS v4", "Resend", "TipTap", "Playwright", "Axe"],
    lessonsLearned:
      "Running Axe-core and responsive Playwright audits in the repo catches real layout and contrast regressions before launch.",
    relatedServices: ["saas-mvp-development", "ongoing-product-engineering"],
    cta: { label: "Work with me directly", href: "/contact?intent=project" },
  },
  {
    slug: "khelivo",
    name: "Khelivo",
    valueProposition:
      "Desktop AI-powered 2D game development workspace uniting creative direction, Pixelorama art, Godot 4.7 scenes, playtesting, and Android APK builds.",
    category: "ai-automation",
    categoryLabel: "Desktop & AI Tooling",
    ownershipType: "Independent Product (White Lie Studios)",
    role: "Creator & Systems Engineer — WebView2 Windows launcher, Node.js orchestration server, Godot/Pixelorama MCP integration, and requirement reliability tracking.",
    status: "Desktop Application (Windows)",
    productionUrl: "",
    repoUrl: "https://github.com/rubayet211/ai-game-studio",
    repoVisibility: "private",
    featured: false,
    flagship: false,
    problem:
      "AI coding assistants struggle to build coherent 2D games because art, scene trees, scripts, and playable testing live in disconnected tools.",
    intendedUsers:
      "Solo 2D game creators, designers, and hobbyists on Windows working alongside Godot and Pixelorama.",
    constraints:
      "Must preserve human creative approval, track build checkpoints so long runs resume cleanly, and bridge external Godot/Pixelorama MCP servers.",
    solution:
      "Built Khelivo (`Khelivo.exe` WebView2 desktop shell + Node.js server + SQLite state) organizing each game across Canvas, Art, Workshop, Build, Play, and Reliability tabs.",
    features: [
      "Native Windows WebView2 launcher (`Khelivo.exe` compiled from C#) with system/light/dark theme",
      "Seven-tab unified project workspace: Canvas, Art, Khelivo Live, Workshop, Build, Play, Reliability",
      "Bridges external Pixelorama-MCP and godot-mcp servers for scene, script, and `.pxo` art editing",
      "Checkpoint-resumable production queue and Android debug APK export",
    ],
    architecture: {
      summary:
        "C# WebView2 desktop launcher + Node.js orchestration server + SQLite + Godot 4.7 / Pixelorama MCP bridges.",
      layers: [
        { name: "Desktop Shell", detail: "C# WebView2 launcher (Khelivo.exe)" },
        { name: "Orchestrator", detail: "Node.js server, AI CLI adapters, SQLite checkpoints" },
        { name: "Engine Bridges", detail: "Godot MCP + Pixelorama MCP + gdUnit4" },
      ],
    },
    challenges:
      "Keeping multi-step game builds deterministic and resumable across long-running art and scene generation tasks.",
    decisions: [
      "Store per-task checkpoints in SQLite so failed tasks resume without redoing finished work.",
      "Keep creative direction proposal-only until the creator approves the design package.",
    ],
    securityAndReliability:
      "Local AI CLIs preferred; optional direct API providers disabled until explicit monthly limits and keys are set.",
    media: {
      desktopImage: "/work/khelivo-arch.svg",
      imageAlt: "Khelivo desktop workspace architecture connecting WebView2 UI, Node orchestrator, Godot, and Pixelorama",
    },
    verifiedResults: [
      "Desktop launcher (`Khelivo.exe`), 7-tab workspace, and Godot/Pixelorama orchestration built in repository",
    ],
    technologies: ["Node.js", "C# WebView2", "Godot", "Pixelorama", "MCP", "SQLite"],
    lessonsLearned:
      "Long-running multi-agent workflows are only practical when every step writes verifiable checkpoints to local state.",
    relatedServices: ["ai-integration-automation"],
    cta: { label: "Build an AI desktop or workflow tool", href: "/contact?intent=project&service=ai-integration-automation" },
  },
  {
    slug: "proof-mint",
    name: "ProofMint Hedera",
    valueProposition:
      "Open-source x402 payment-triggered proof minting app that verifies Hedera testnet settlement before recording HCS proofs and minting HTS tokens.",
    category: "saas-platform",
    categoryLabel: "Web3 & Payments",
    ownershipType: "Open-Source Bounty / Product",
    role: "Full-Stack Engineer — Next.js 16 UI, Hedera WalletConnect flow, x402 402-challenge/settlement verification, and retry-safe proof persistence.",
    status: "Live (Testnet)",
    productionUrl: "https://proof-mint-nine.vercel.app/",
    repoUrl: "https://github.com/rubayet211/proof-mint",
    repoVisibility: "public",
    featured: false,
    flagship: false,
    problem:
      "Automated on-chain actions triggered by payments can fail mid-flight after settlement, leaving users charged without their minted proof.",
    intendedUsers:
      "Hedera testnet users and developers testing x402 payment-gated agent actions.",
    constraints:
      "Server must verify x402 settlement before calling Hedera Agent Kit and persist checkpoints so retries never double-charge or lose proof state.",
    solution:
      "Built a Next.js 16 + `@x402/hedera` + `@hashgraph/hedera-agent-kit` app with `/api/mint-proof` returning `402 Payment Required`, settling via WalletConnect, persisting checkpoints, and returning HashScan links.",
    features: [
      "Hedera testnet WalletConnect integration and x402 `402 Payment Required` challenge/settle flow",
      "Server-verified execution via Hedera Agent Kit (HCS message + HTS proof token)",
      "Retry-safe proof state store (file or Upstash Redis) and API rate limiting",
      "Direct HashScan verification links for HCS, HTS token, payment tx, and account",
    ],
    architecture: {
      summary:
        "Next.js 16 + React 19 + @x402/hedera + @hashgraph/hedera-agent-kit + Zod + Vitest.",
      layers: [
        { name: "Frontend", detail: "Next.js 16, React 19, Tailwind CSS v4, Hedera WalletConnect" },
        { name: "Payment & Agent", detail: "@x402/core, @x402/hedera, HederaAgentAPI (HCS + HTS)" },
        { name: "Reliability", detail: "Retry-safe proof-state store, rate limiter, Vitest" },
      ],
    },
    challenges:
      "Ensuring idempotent retry recovery after payment settlement if HCS or HTS submission encounters a transient failure.",
    decisions: [
      "Persist settled payment and HCS checkpoint before running subsequent HTS token minting.",
    ],
    securityAndReliability:
      "Server-side x402 verification, Zod input validation, rate limiting, and Vitest test suite.",
    media: {
      desktopImage: "/work/proof-mint-desktop.webp",
      mobileImage: "/work/proof-mint-mobile.webp",
      imageAlt: "ProofMint Hedera live testnet application interface",
    },
    verifiedResults: [
      "Live public deployment at proof-mint-nine.vercel.app (HTTP 200 verified)",
      "Public open-source repository on GitHub",
    ],
    technologies: ["Next.js 16", "TypeScript", "Hedera Agent Kit", "x402", "WalletConnect", "Zod", "Vitest"],
    lessonsLearned:
      "Persisting state checkpoints between external settlement and downstream side effects makes paid APIs safe to retry.",
    relatedServices: ["saas-mvp-development"],
    cta: { label: "Discuss a payment-gated API", href: "/contact?intent=project&service=saas-mvp-development" },
  },
  {
    slug: "altaaqa-foods",
    name: "Altaaqa Foods",
    valueProposition:
      "Bilingual health-food e-commerce storefront with product catalog, NextAuth accounts, Prisma/PostgreSQL persistence, and UploadThing media.",
    category: "commerce",
    categoryLabel: "E-Commerce",
    ownershipType: "Commercial Client",
    role: "Full-Stack Engineer — Next.js storefront, Prisma/PostgreSQL schema, NextAuth authentication, and media uploads.",
    status: "Live (Vercel deployment)",
    productionUrl: "https://altaaqa-foods.vercel.app/",
    repoUrl: "https://github.com/rubayet211/altaaqa-foods",
    repoVisibility: "private",
    featured: false,
    flagship: false,
    problem:
      "A local health-food brand needed an online catalog and account-enabled storefront to showcase specialty food products.",
    intendedUsers: "Health-conscious consumers in Bangladesh browsing and ordering specialty foods.",
    constraints: "Original custom domain (`altaaqafoods.com`) no longer resolves; Vercel deployment remains live.",
    solution:
      "Delivered a Next.js + Prisma + PostgreSQL storefront with catalog browsing, cart entry, NextAuth sign-in, and UploadThing product media.",
    features: [
      "Bilingual product catalog and featured product landing page",
      "Cart entry and customer sign-in via NextAuth",
      "Prisma ORM + PostgreSQL database + UploadThing media",
    ],
    architecture: {
      summary: "Next.js + React + Prisma + PostgreSQL + NextAuth + UploadThing.",
      layers: [
        { name: "Storefront", detail: "Next.js App Router, responsive product pages" },
        { name: "Backend", detail: "Prisma ORM, PostgreSQL, NextAuth, UploadThing" },
      ],
    },
    challenges: "Maintaining clean catalog presentation and media handling across mobile devices.",
    decisions: ["Link transparently to the active Vercel deployment since the client's custom domain DNS expired."],
    securityAndReliability: "NextAuth session management and parameterized Prisma queries.",
    media: {
      desktopImage: "/work/altaaqa-foods-desktop.webp",
      mobileImage: "/work/altaaqa-foods-mobile.webp",
      imageAlt: "Altaaqa Foods live storefront homepage",
    },
    verifiedResults: ["Live Vercel deployment at altaaqa-foods.vercel.app (HTTP 200 verified)"],
    technologies: ["Next.js", "React", "Prisma", "PostgreSQL", "NextAuth", "UploadThing"],
    lessonsLearned: "Always separate deployment health from client-managed DNS ownership.",
    relatedServices: ["saas-mvp-development"],
    cta: { label: "Build a custom storefront", href: "/contact?intent=project&service=saas-mvp-development" },
  },
  {
    slug: "arosee",
    name: "Arosee",
    valueProposition:
      "Fragrance e-commerce storefront built with Svelte featuring catalog search, product browsing, and customer sign-in.",
    category: "commerce",
    categoryLabel: "E-Commerce",
    ownershipType: "Commercial Client",
    role: "Frontend / Storefront Engineer — Svelte catalog, search UI, and storefront navigation.",
    status: "Live (Vercel deployment)",
    productionUrl: "https://arosee-ecommerce.vercel.app/",
    repoUrl: "https://github.com/rubayet211/arosee-ecommerce",
    repoVisibility: "private",
    featured: false,
    flagship: false,
    problem: "A fragrance brand needed a fast, visual catalog storefront with search and account entry.",
    intendedUsers: "Online fragrance shoppers in Bangladesh.",
    constraints: "Original custom domain no longer resolves; Vercel deployment remains live.",
    solution: "Built a responsive Svelte storefront with product search, catalog pages, and sign-in flow.",
    features: ["Store header, search bar, and catalog filtering", "Product detail cards and sign-in flow"],
    architecture: {
      summary: "Svelte storefront deployed on Vercel.",
      layers: [{ name: "Storefront", detail: "Svelte, responsive catalog & search UI" }],
    },
    challenges: "Keeping catalog browsing fast on mobile connections.",
    decisions: ["Link transparently to the active Vercel deployment."],
    securityAndReliability: "Static/edge-delivered Svelte storefront.",
    media: {
      desktopImage: "/work/arosee-desktop.webp",
      mobileImage: "/work/arosee-mobile.webp",
      imageAlt: "Arosee live fragrance storefront homepage",
    },
    verifiedResults: ["Live Vercel deployment at arosee-ecommerce.vercel.app (HTTP 200 verified)"],
    technologies: ["Svelte", "JavaScript", "Tailwind CSS"],
    lessonsLearned: "Lightweight Svelte storefronts load fast even on constrained mobile networks.",
    relatedServices: ["ongoing-product-engineering"],
    cta: { label: "Need frontend engineering?", href: "/contact?intent=project" },
  },
];

export const projectFilters = [
  { id: "all", label: "All Work" },
  { id: "ai-saas", label: "AI SaaS" },
  { id: "ai-automation", label: "AI Automation" },
  { id: "saas-platform", label: "SaaS & Platforms" },
  { id: "commerce", label: "Commerce" },
  { id: "extension", label: "Browser Extensions" },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null;
}

export function getFlagshipProjects() {
  return projects.filter((project) => project.flagship);
}
