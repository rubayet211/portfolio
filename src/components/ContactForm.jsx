"use client";

import emailjs from "@emailjs/browser";
import { Check, Copy, Mail, Send, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  BUDGET_RANGES,
  CONTACT_INITIAL_VALUES,
  getPublicEmailJsConfig,
  PROJECT_TYPES,
  resolveInitialProjectType,
  TIMELINES,
  validateContactForm,
} from "@/lib/contactForm";
import ResumeLink from "@/components/ResumeLink";
import { siteContent } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

const fieldNames = ["from_name", "from_email", "subject", "message"];

export default function ContactForm({ initialIntent = "project", initialService = "" }) {
  const [values, setValues] = useState(() => ({
    ...CONTACT_INITIAL_VALUES,
    intent: initialIntent === "role" ? "role" : "project",
    projectType: resolveInitialProjectType(initialService),
  }));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [copyState, setCopyState] = useState("idle");
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const formRef = useRef(null);

  const emailJsConfig = getPublicEmailJsConfig();

  useEffect(() => {
    setValues((curr) => ({
      ...curr,
      intent: initialIntent === "role" ? "role" : "project",
      ...(initialService ? { projectType: resolveInitialProjectType(initialService) } : {}),
    }));
  }, [initialIntent, initialService]);

  const setFieldError = (fieldName, nextValues) => {
    const validation = validateContactForm(nextValues);
    setErrors((currentErrors) => {
      const nextErrors = { ...currentErrors };
      if (validation.errors[fieldName]) {
        nextErrors[fieldName] = validation.errors[fieldName];
      } else {
        delete nextErrors[fieldName];
      }
      return nextErrors;
    });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    if (touched[name] && errors[name]) {
      setFieldError(name, nextValues);
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((curr) => ({ ...curr, [name]: true }));
    setFieldError(name, values);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteContent.person.email);
      setCopyState("copied");
      trackEvent("contact_email_copied");
      window.setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("failed");
      window.setTimeout(() => setCopyState("idle"), 2500);
    }
  };

  const resetSuccessState = (channel, intent) => {
    setValues((curr) => ({ ...CONTACT_INITIAL_VALUES, intent: curr.intent }));
    setErrors({});
    setTouched({});
    setStatus({ type: "success", message: siteContent.contact.successMessage });
    trackEvent("contact_submit_success", { channel, intent });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSending) return;

    const nextTouched = fieldNames.reduce((acc, f) => ({ ...acc, [f]: true }), {});
    setTouched(nextTouched);

    const validation = validateContactForm(values);
    setErrors(validation.errors);

    if (!validation.isValid) {
      setStatus({ type: "error", message: siteContent.contact.validationMessage });
      const firstInvalid = fieldNames.find((name) => validation.errors[name]);
      if (firstInvalid && formRef.current) {
        formRef.current.querySelector(`[name="${firstInvalid}"]`)?.focus();
      }
      return;
    }

    setIsSending(true);
    setStatus({ type: "idle", message: "" });

    try {
      // 1. Try first-party server endpoint (/api/contact), handling network rejections separately
      let apiRes = null;
      let apiJson = {};
      try {
        apiRes = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(validation.values),
        });
        apiJson = await apiRes.json().catch(() => ({}));
      } catch {
        apiRes = null;
      }

      if (apiRes?.ok) {
        resetSuccessState("api", validation.values.intent);
        return;
      }

      // Do not bypass server validation (400) or rate limiting (429) via EmailJS fallback
      if (apiRes && (apiRes.status === 400 || apiRes.status === 429)) {
        if (apiRes.status === 400 && apiJson.errors) {
          setErrors(apiJson.errors);
        }
        setStatus({
          type: "error",
          message: apiJson.error || siteContent.contact.errorMessage,
        });
        return;
      }

      // 2. Fallback to EmailJS on network failure or unconfigured/unavailable server delivery
      if (emailJsConfig.isConfigured) {
        const v = validation.values;
        const formattedMessage =
          v.intent === "project"
            ? `[Project Inquiry]\nType: ${v.projectType}\nBudget: ${v.budgetRange}\nTimeline: ${v.timeline}\n\n${v.message}`
            : `[Role / Hiring Inquiry]\n\n${v.message}`;

        await emailjs.send(
          emailJsConfig.serviceId,
          emailJsConfig.templateId,
          {
            from_name: v.from_name,
            from_email: v.from_email,
            subject: v.subject,
            message: formattedMessage,
            reply_to: v.from_email,
            to_name: siteContent.person.name,
          },
          { publicKey: emailJsConfig.publicKey }
        );

        resetSuccessState("emailjs", v.intent);
        return;
      }

      setStatus({
        type: "error",
        message:
          apiJson.code === "SERVER_DELIVERY_UNCONFIGURED"
            ? `${siteContent.contact.missingConfigMessage} (${siteContent.person.email})`
            : apiJson.error || siteContent.contact.errorMessage,
      });
    } catch {
      setStatus({ type: "error", message: siteContent.contact.errorMessage });
    } finally {
      setIsSending(false);
    }
  };

  const isProject = values.intent === "project";
  const mailtoSubject = encodeURIComponent(
    values.subject || (isProject ? "Project inquiry" : "Engineering role inquiry")
  );
  const showNameError = Boolean(touched.from_name && errors.from_name);
  const showEmailError = Boolean(touched.from_email && errors.from_email);
  const showSubjectError = Boolean(touched.subject && errors.subject);
  const showMessageError = Boolean(touched.message && errors.message);

  return (
    <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
      <section className="surface-card p-6 sm:p-8">
        <div className="space-y-4">
          <span className="eyebrow">Contact</span>
          <h1 className="section-title text-left">{siteContent.contact.title}</h1>
          <p className="section-copy">{siteContent.contact.intro}</p>
        </div>

        <div className="mt-8 grid gap-4">
          <div className="rounded-lg border border-line bg-background p-5">
            <div className="flex items-start gap-3">
              <span className="rounded-full border border-white/10 bg-white/[0.04] p-3 text-[var(--color-accent)]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground">Direct email (always available)</p>
                <a
                  href={`mailto:${siteContent.person.email}?subject=${mailtoSubject}`}
                  className="mt-1 inline-flex break-all text-sm text-muted transition hover:text-foreground"
                >
                  {siteContent.person.email}
                </a>
                <div className="mt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="secondary-button inline-flex items-center gap-2"
                  >
                    {copyState === "copied" ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                    {copyState === "copied" ? "Copied" : "Copy email"}
                  </button>
                  <a
                    href={`mailto:${siteContent.person.email}?subject=${mailtoSubject}`}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent transition hover:text-foreground"
                  >
                    {siteContent.contact.emailCtaLabel}
                  </a>
                </div>
                {copyState === "failed" ? (
                  <p className="mt-3 text-sm text-amber-200">
                    Copy unavailable in this browser. Use the direct email link above.
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-background p-5 text-sm leading-6 text-muted">
            <p className="font-semibold text-foreground">Availability & timezone</p>
            <p className="mt-2">{siteContent.contact.availabilityCard}</p>
            <p className="mt-2">{siteContent.contact.responseExpectation}</p>
            <p className="mt-2 text-foreground/85">{siteContent.contact.bookingNote}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <ResumeLink className="secondary-button">Download résumé (PDF)</ResumeLink>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-card p-6 sm:p-8">
        <form ref={formRef} onSubmit={handleSubmit} noValidate aria-label="Contact inquiry form">
          <fieldset className="mb-6">
            <legend className="text-sm font-semibold text-foreground">What are you reaching out about?</legend>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label
                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition ${
                  isProject ? "border-[var(--color-accent)] bg-white/[0.04] text-foreground" : "border-line bg-background text-muted"
                }`}
              >
                <input
                  type="radio"
                  name="intent"
                  value="project"
                  checked={isProject}
                  onChange={handleChange}
                  className="accent-[var(--color-accent)]"
                />
                <span>Freelance / MVP / Consulting</span>
              </label>
              <label
                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition ${
                  !isProject ? "border-[var(--color-accent)] bg-white/[0.04] text-foreground" : "border-line bg-background text-muted"
                }`}
              >
                <input
                  type="radio"
                  name="intent"
                  value="role"
                  checked={!isProject}
                  onChange={handleChange}
                  className="accent-[var(--color-accent)]"
                />
                <span>Engineering Role / Hiring</span>
              </label>
            </div>
          </fieldset>

          {/* Honeypot field hidden from users and assistive technology */}
          <div className="visually-hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              name="website"
              value={values.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="from_name" className="text-sm font-medium text-foreground">
                Your name <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <input
                id="from_name"
                name="from_name"
                type="text"
                required
                autoComplete="name"
                value={values.from_name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={showNameError ? "true" : "false"}
                aria-describedby={showNameError ? "from_name-error" : undefined}
                className="min-h-12 rounded-md border border-line bg-background px-3.5 py-2.5 text-base text-foreground focus-visible:outline-none"
                placeholder="Jane Doe"
              />
              {showNameError ? (
                <p id="from_name-error" className="text-sm text-[var(--color-danger)]">
                  {errors.from_name}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="from_email" className="text-sm font-medium text-foreground">
                Email address <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <input
                id="from_email"
                name="from_email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={values.from_email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={showEmailError ? "true" : "false"}
                aria-describedby={showEmailError ? "from_email-error" : undefined}
                className="min-h-12 rounded-md border border-line bg-background px-3.5 py-2.5 text-base text-foreground focus-visible:outline-none"
                placeholder="you@company.com"
              />
              {showEmailError ? (
                <p id="from_email-error" className="text-sm text-[var(--color-danger)]">
                  {errors.from_email}
                </p>
              ) : null}
            </div>
          </div>

          {isProject ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="projectType" className="text-sm font-medium text-foreground">
                  Project type
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={values.projectType}
                  onChange={handleChange}
                  className="min-h-12 rounded-md border border-line bg-background px-3 py-2.5 text-sm text-foreground"
                >
                  {PROJECT_TYPES.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="budgetRange" className="text-sm font-medium text-foreground">
                  Budget range
                </label>
                <select
                  id="budgetRange"
                  name="budgetRange"
                  value={values.budgetRange}
                  onChange={handleChange}
                  className="min-h-12 rounded-md border border-line bg-background px-3 py-2.5 text-sm text-foreground"
                >
                  {BUDGET_RANGES.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="timeline" className="text-sm font-medium text-foreground">
                  Timeline
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  value={values.timeline}
                  onChange={handleChange}
                  className="min-h-12 rounded-md border border-line bg-background px-3 py-2.5 text-sm text-foreground"
                >
                  {TIMELINES.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : null}

          <div className="mt-5 flex flex-col gap-1.5">
            <label htmlFor="subject" className="text-sm font-medium text-foreground">
              {isProject ? "Project summary / subject" : "Role & company"}{" "}
              <span aria-hidden="true" className="text-accent">*</span>
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              value={values.subject}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={showSubjectError ? "true" : "false"}
              aria-describedby={showSubjectError ? "subject-error" : undefined}
              className="min-h-12 rounded-md border border-line bg-background px-3.5 py-2.5 text-base text-foreground focus-visible:outline-none"
              placeholder={
                isProject ? "e.g. SaaS MVP for booking & bKash/Stripe" : "e.g. Senior Full-Stack Product Engineer at Acme"
              }
            />
            {showSubjectError ? (
              <p id="subject-error" className="text-sm text-[var(--color-danger)]">
                {errors.subject}
              </p>
            ) : null}
          </div>

          <div className="mt-5 flex flex-col gap-1.5">
            <label htmlFor="message" className="text-sm font-medium text-foreground">
              {isProject ? "What are we building?" : "Role details & tech stack"}{" "}
              <span aria-hidden="true" className="text-accent">*</span>
            </label>
            <span id="message-hint" className="text-xs text-muted">
              {isProject
                ? "Share goals, current stage, and any key integrations or constraints."
                : "Share team setup, timezone overlap, and link to role description if available."}
            </span>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={showMessageError ? "true" : "false"}
              aria-describedby={showMessageError ? "message-hint message-error" : "message-hint"}
              className="rounded-md border border-line bg-background px-3.5 py-2.5 text-base text-foreground focus-visible:outline-none"
              placeholder="Write a few sentences..."
            />
            {showMessageError ? (
              <p id="message-error" className="text-sm text-[var(--color-danger)]">
                {errors.message}
              </p>
            ) : null}
          </div>

          <div aria-live="polite" className="mt-5">
            {status.type === "success" ? (
              <div className="flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-[var(--color-success)]">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>{status.message}</p>
              </div>
            ) : null}
            {status.type === "error" ? (
              <div className="flex items-start gap-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-[var(--color-danger)]">
                <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>{status.message}</p>
              </div>
            ) : null}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              disabled={isSending}
              className="primary-button inline-flex items-center gap-2 font-semibold disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {isSending ? "Sending..." : isProject ? "Send project inquiry" : "Send role inquiry"}
            </button>
            <p className="text-xs text-muted">{siteContent.contact.responseNote}</p>
          </div>
        </form>
      </section>
    </div>
  );
}
