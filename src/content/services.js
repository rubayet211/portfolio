export const services = [
  {
    slug: "saas-mvp-development",
    title: "SaaS & MVP Development",
    tagline: "From initial product architecture to a deployed, revenue-ready application.",
    audience: "Founders and businesses that need a working software product—not a static prototype.",
    problemsSolved: [
      "Turning a product idea or manual spreadsheet/WhatsApp workflow into a real web application",
      "Shipping authentication, server-side pricing, payments, and admin back offices together",
      "Avoiding fragile client-side shortcuts that fail under real customer usage",
    ],
    deliverables: [
      "Data model, API architecture, and responsive UI (Next.js or SvelteKit)",
      "Authentication, role-based access control, and revocable sessions",
      "Payment integration (Stripe or local verification workflows like bKash) with server-side pricing",
      "Admin dashboard, transactional email, observability, and production deployment",
      "Clean repository, environment documentation, and handover",
    ],
    evidenceProjectSlugs: ["spoken-english-gpt", "english-tinglish", "shinghoo"],
    process: [
      "Technical discovery & scope definition (core user journey, constraints, and non-goals)",
      "Architecture & schema lock (database, auth, payment state machine)",
      "Iterative weekly builds deployed to staging for hands-on review",
      "Automated test coverage, production launch, and operational handover",
    ],
    clientResponsibilities: [
      "Domain expertise, timely feedback on staging builds, and business/payment account access",
    ],
    engagementModels: ["Scoped MVP Build", "Technical Discovery Sprint"],
    pricingNote: "Scoped per project after a short technical discovery call. No hidden retainers.",
    ctaLabel: "Discuss an MVP or SaaS build",
  },
  {
    slug: "ai-integration-automation",
    title: "AI Integration & Automation",
    tagline: "Practical AI workflows with quotas, structured outputs, and human review—beyond generic chat boxes.",
    audience: "Businesses and product teams looking to automate repetitive work or embed AI reliably inside existing products.",
    problemsSolved: [
      "Unpredictable LLM outputs breaking downstream workflows or UIs",
      "Runaway API token costs without per-user quotas or cost guardrails",
      "Document, messaging, or media workflows that need deterministic time/state handling",
    ],
    deliverables: [
      "Structured-output LLM pipelines (OpenAI, Anthropic, Gemini, OpenRouter, or local CLIs)",
      "Server-side quota enforcement, rate limiting, and provider fallback",
      "Messaging & webhook automation (e.g., WhatsApp Cloud API, Cloudflare Queues, Cron)",
      "Human-in-the-loop review and approval gates for high-stakes actions",
      "Offline fixture benchmarks and regression tests",
    ],
    evidenceProjectSlugs: ["shathi", "spoken-english-gpt", "agent-clipper"],
    process: [
      "Audit the manual workflow and identify where deterministic code beats an LLM",
      "Design bounded schemas, failure/retry rules, and cost caps",
      "Implement, benchmark against real edge-case fixtures, and deploy",
    ],
    clientResponsibilities: [
      "Sample inputs/edge cases, API provider accounts, and clear approval rules for automated actions",
    ],
    engagementModels: ["Workflow Automation Build", "AI Feature Integration"],
    pricingNote: "Scoped by workflow complexity and integration surface after discovery.",
    ctaLabel: "Automate an AI workflow",
  },
  {
    slug: "browser-extension-development",
    title: "Browser Extension Development",
    tagline: "Manifest V3 Chrome & Firefox extensions built for real browser workflows, side panels, and store compliance.",
    audience: "Companies and SaaS teams needing software that operates directly inside the user's browser.",
    problemsSolved: [
      "Manual copy-pasting between web apps, CRMs, or AI chat interfaces",
      "Fragile content scripts that break on SPA hydration or framework re-renders",
      "Chrome Web Store rejections due to over-broad permissions or missing privacy disclosures",
    ],
    deliverables: [
      "Manifest V3 architecture (Side Panel, background service worker, content scripts)",
      "Local-first persistence (chrome.storage, IndexedDB) and optional ExtensionPay/Stripe licensing",
      "Clean DOM interaction and automated headless Chromium browser tests",
      "Chrome Web Store / Firefox Add-ons submission package and privacy documentation",
    ],
    evidenceProjectSlugs: ["ai-queue-master", "bookmark-explorer-pro", "web-page-editor-exporter"],
    process: [
      "Map target host permissions, browser APIs, and local-vs-server boundaries",
      "Build modular extension (WXT + Svelte/React/TypeScript or zero-build MV3)",
      "Verify with automated Chromium fixture tests and prepare store listing assets",
    ],
    clientResponsibilities: [
      "Target site workflows, Chrome Web Store developer account access, and policy sign-off",
    ],
    engagementModels: ["Extension Build", "Store Readiness & MV3 Upgrade"],
    pricingNote: "Scoped per extension surface and provider/API requirements.",
    ctaLabel: "Scope a browser extension",
  },
  {
    slug: "ongoing-product-engineering",
    title: "Ongoing Product Engineering",
    tagline: "Dependable full-stack execution for teams that need features shipped, bugs fixed, and systems kept healthy.",
    audience: "Startups, agencies, and businesses needing consistent engineering capacity without hiring overhead.",
    problemsSolved: [
      "Backlogs of half-finished features, brittle integrations, or missing test coverage",
      "Conversion tracking discrepancies (Meta Pixel vs server Conversions API)",
      "Production performance, SEO/canonical regressions, and deployment bottlenecks",
    ],
    deliverables: [
      "New feature delivery across Next.js, SvelteKit, React, Node.js, or Python/Django",
      "API integrations (payments, couriers, email, analytics, OAuth)",
      "Regression test suites (Vitest, Playwright) and CI/CD hygiene",
      "Root-cause debugging and maintainability refactoring",
    ],
    evidenceProjectSlugs: ["shinghoo", "english-tinglish", "axinofy"],
    process: [
      "Codebase & deployment audit to identify immediate risks",
      "Weekly prioritized sprint cadence with clear PRs and verification",
      "Async-friendly communication across timezones (proven with Hong Kong remote team)",
    ],
    clientResponsibilities: [
      "Repository/staging access and prioritized weekly backlog",
    ],
    engagementModels: ["Monthly Engineering Support", "Targeted Audit & Fix Sprint"],
    pricingNote: "Available for part-time retainers or sprint-based engagements; rates shared on inquiry.",
    ctaLabel: "Request engineering support",
  },
];

export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug) || null;
}
