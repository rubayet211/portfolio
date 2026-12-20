export const articles = [
  {
    slug: "why-payment-verification-belongs-on-the-server",
    title: "Why payment verification belongs on the server (even with manual bKash)",
    summary:
      "Lessons from building English Tinglish, SHINGHOO, and Spoken English GPT: server-side pricing, unique transaction indexes, and why checkout never trusts client totals.",
    publishedAt: "2026-11-18",
    readingTime: "5 min read",
    category: "Backend & Payments",
    status: "published",
    relatedProjects: ["shinghoo", "english-tinglish", "spoken-english-gpt"],
    sections: [
      {
        heading: "The browser is an untrusted input surface",
        body: "When a storefront or LMS accepts manual mobile transfers like bKash Send Money, it is tempting to treat the checkout form as simple data collection. In practice, leaving price calculation, discount math, or payment status on the client invites trivial tampering and duplicate transaction ID reuse.",
      },
      {
        heading: "Three rules I enforce across every payment flow",
        body: "First, the server recomputes every price and discount from canonical product or course records—never from a hidden form field. Second, transaction IDs get a unique partial index in MongoDB or PostgreSQL so concurrent submissions with the same ID fail deterministically. Third, paid access and Meta Conversions API Purchase events wait for server-verified state transitions.",
      },
      {
        heading: "Shared guest and authenticated paths",
        body: "In English Tinglish, both guest checkout and logged-in enrollment route through one server-side service. That keeps seat reservations, partial-payment balances, and session access rules consistent instead of drifting across two endpoints.",
      },
    ],
  },
  {
    slug: "preventing-duplicate-ecommerce-conversion-events",
    title: "Preventing duplicate Meta Pixel and Conversions API purchase events",
    summary:
      "How SHINGHOO and Spoken English GPT use deterministic event_id pairing and explicit lifecycle rules so ad platforms receive accurate conversion signals.",
    publishedAt: "2026-11-04",
    readingTime: "4 min read",
    category: "Commerce & Analytics",
    status: "published",
    relatedProjects: ["shinghoo", "spoken-english-gpt"],
    sections: [
      {
        heading: "Why duplicate Purchase events ruin ad optimization",
        body: "Running both browser Meta Pixel and server-side Conversions API (CAPI) is standard for resilient attribution, but firing them with mismatched IDs—or firing Purchase at checkout AND again on admin approval—inflates reported ROAS and trains ad algorithms on bad signals.",
      },
      {
        heading: "Deterministic event IDs and single-moment triggers",
        body: "In SHINGHOO, the server generates one deterministic event_id per order and shares it with the browser Pixel so Meta deduplicates both copies into a single conversion. Approval books the Steadfast courier parcel without emitting a second Purchase event. In Spoken English GPT, Purchase is emitted strictly when an admin verifies a real payment—never for rejected orders or complimentary grants.",
      },
    ],
  },
  {
    slug: "designing-reliable-ai-workflows-beyond-chat",
    title: "Designing reliable AI workflows beyond chat interfaces",
    summary:
      "Architectural patterns from Shathi and Agent Clipper: separating LLM intent extraction from deterministic time math, queues, and human approval gates.",
    publishedAt: "2026-10-22",
    readingTime: "6 min read",
    category: "AI Engineering",
    status: "published",
    relatedProjects: ["shathi", "agent-clipper"],
    sections: [
      {
        heading: "Let the model parse intent, not own state",
        body: "In Shathi (Bangla, Banglish, and English WhatsApp reminders), the LLM never computes final timestamps or schedules cron jobs directly. Incoming Meta webhooks are HMAC-verified and pushed to a Cloudflare Queue; the parser returns a strict Zod-validated schema, and deterministic Luxon code resolves Asia/Dhaka dates into D1.",
      },
      {
        heading: "Typed tools and human gates",
        body: "In Agent Clipper, an AI agent can run 20+ typed editing operations on a non-destructive timeline with full undo/redo—and even draft YouTube metadata—but destructive deletes and live uploads are blocked behind explicit human approval. Reliable AI software treats the model as a bounded collaborator, not an unsupervised admin.",
      },
    ],
  },
  {
    slug: "lessons-from-shipping-three-chrome-extensions",
    title: "Engineering notes from shipping three Manifest V3 Chrome extensions",
    summary:
      "Practical patterns from AI Queue Master, Bookmark Explorer Pro, and Web Page Editor & Exporter: local-first storage, uncertain request recovery, and Chromium testing.",
    publishedAt: "2026-12-01",
    readingTime: "5 min read",
    category: "Browser Extensions",
    status: "published",
    relatedProjects: ["ai-queue-master", "bookmark-explorer-pro", "web-page-editor-exporter"],
    sections: [
      {
        heading: "Local-first architecture builds immediate trust",
        body: "Across all three published Chrome Web Store extensions, user data—prompts, CSV batches, bookmarks, and edited HTML—stays in chrome.storage or local IndexedDB without a developer-owned sync backend. Optional host permissions (like Bookmark Explorer Pro's broken-link scan) are requested only when the user explicitly triggers that feature.",
      },
      {
        heading: "Conservative recovery beats silent retries",
        body: "In AI Queue Master, if a browser restart or network drop leaves a paid API request in an uncertain state, the queue pauses and marks the request uncertain rather than auto-retrying and risking duplicate billing. Automated Playwright Chromium tests against local fixtures catch Manifest V3 CSP and hydration quirks before Web Store submission.",
      },
    ],
  },
];

export const editorialBacklog = [
  {
    title: "How I built a multi-provider AI workflow system with WXT and Svelte 5",
    status: "Draft in progress",
    focus: "Provider DOM adapters vs BYOK streaming APIs in AI Queue Master",
  },
  {
    title: "Building a production-ready MVP without over-engineering",
    status: "Planned",
    focus: "Choosing monoliths, server-side validation, and guarded migrations",
  },
  {
    title: "What product retention and store reviews taught me as an engineer",
    status: "Planned",
    focus: "Practice mode, reversible bulk actions, and onboarding friction",
  },
];

export function getArticleBySlug(slug) {
  return articles.find((article) => article.slug === slug) || null;
}
