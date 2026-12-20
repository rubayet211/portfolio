export const CONTACT_INITIAL_VALUES = {
  intent: "project",
  from_name: "",
  from_email: "",
  projectType: "saas-mvp",
  budgetRange: "1500-5000",
  timeline: "1-2-months",
  subject: "",
  message: "",
  website: "",
};

export const PROJECT_TYPES = [
  { value: "saas-mvp", label: "SaaS & MVP Build" },
  { value: "ai-workflow", label: "AI Integration & Automation" },
  { value: "browser-extension", label: "Chrome / Browser Extension" },
  { value: "ongoing-engineering", label: "Ongoing Product Engineering" },
  { value: "other", label: "Other Technical Engagement" },
];

export const BUDGET_RANGES = [
  { value: "under-1500", label: "Under $1,500 (Discovery / Small build)" },
  { value: "1500-5000", label: "$1,500 – $5,000" },
  { value: "5000-15000", label: "$5,000 – $15,000" },
  { value: "15000-plus", label: "$15,000+ / Retainer" },
  { value: "undecided", label: "Let's scope together" },
];

export const SERVICE_TO_PROJECT_TYPE = {
  "saas-mvp": "saas-mvp",
  "saas-mvp-development": "saas-mvp",
  "ai-workflow": "ai-workflow",
  "ai-integration-automation": "ai-workflow",
  "browser-extension": "browser-extension",
  "browser-extension-development": "browser-extension",
  "ongoing-engineering": "ongoing-engineering",
  "ongoing-product-engineering": "ongoing-engineering",
  other: "other",
};

export function resolveInitialProjectType(serviceSlug) {
  return SERVICE_TO_PROJECT_TYPE[serviceSlug] || CONTACT_INITIAL_VALUES.projectType;
}

export const TIMELINES = [
  { value: "asap", label: "Immediately / This month" },
  { value: "1-2-months", label: "1–2 months" },
  { value: "flexible", label: "Flexible / Exploring" },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeContactValues(values) {
  return {
    intent: values.intent === "role" ? "role" : "project",
    from_name: String(values.from_name || "").trim(),
    from_email: String(values.from_email || "").trim(),
    projectType: String(values.projectType || "saas-mvp").trim(),
    budgetRange: String(values.budgetRange || "1500-5000").trim(),
    timeline: String(values.timeline || "1-2-months").trim(),
    subject: String(values.subject || "").trim(),
    message: String(values.message || "").trim(),
    website: String(values.website || "").trim(),
  };
}

export function validateContactForm(values) {
  const normalizedValues = normalizeContactValues(values);
  const errors = {};

  if (!normalizedValues.from_name) {
    errors.from_name = "Enter your name.";
  } else if (normalizedValues.from_name.length < 2) {
    errors.from_name = "Name should be at least 2 characters.";
  }

  if (!normalizedValues.from_email) {
    errors.from_email = "Enter your email address.";
  } else if (!EMAIL_PATTERN.test(normalizedValues.from_email)) {
    errors.from_email = "Enter a valid email address (e.g. you@company.com).";
  }

  if (!normalizedValues.subject) {
    errors.subject =
      normalizedValues.intent === "role"
        ? "Add a role title or company name."
        : "Add a short project title or subject.";
  } else if (normalizedValues.subject.length < 3) {
    errors.subject = "Subject should be at least 3 characters.";
  }

  if (!normalizedValues.message) {
    errors.message = "Include a short description of what you need.";
  } else if (normalizedValues.message.length < 15) {
    errors.message = "Please share at least 15 characters of context.";
  }

  return {
    values: normalizedValues,
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

export function hasEmailJsConfig(env) {
  return Boolean(
    env?.NEXT_PUBLIC_EMAILJS_SERVICE_ID &&
      env?.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID &&
      env?.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
  );
}

/**
 * Reads NEXT_PUBLIC_EMAILJS_* via direct literal property access so Next.js
 * statically inlines them into client bundles.
 */
export function getPublicEmailJsConfig() {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

  return {
    serviceId,
    templateId,
    publicKey,
    isConfigured: Boolean(serviceId && templateId && publicKey),
  };
}

export function getContactSubmissionState({ values, isSending, env }) {
  const validation = validateContactForm(values);
  const hasConfig = env ? hasEmailJsConfig(env) : getPublicEmailJsConfig().isConfigured;

  return {
    ...validation,
    hasConfig,
    canSubmit: validation.isValid && !isSending,
  };
}
