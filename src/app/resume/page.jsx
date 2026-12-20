import Link from "next/link";
import { Download } from "lucide-react";
import { TrackedAnchor } from "@/components/TrackedLink";
import { siteContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Résumé",
  description:
    "ATS-friendly web résumé for Rhyme Rubayet — Full-Stack Product Engineer (ComboKid Hong Kong, Next.js, SvelteKit, TypeScript, Python/Django, AI workflows).",
  path: "/resume",
});

export default function ResumePage() {
  const { person, experience, capabilities } = siteContent;

  return (
    <div className="page-shell">
      <div className="container-shell max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-8">
          <div>
            <p className="eyebrow">Résumé</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {person.name}
            </h1>
            <p className="mt-1 text-base text-accent">{person.role}</p>
            <p className="mt-2 text-sm text-muted">
              {person.email} · {person.phone} · {person.location}
            </p>
          </div>
          <TrackedAnchor
            href={person.resumePath}
            download={person.resumeDownloadName}
            className="primary-button"
            eventName="resume_download"
            eventProps={{ source: "resume_page" }}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download PDF
          </TrackedAnchor>
        </div>

        <section className="mt-8 border-b border-line pb-8">
          <h2 className="eyebrow">Summary</h2>
          <p className="mt-3 text-sm leading-7 text-foreground/90">
            Full-stack product engineer with 2.5+ years of remote professional experience and multiple independently shipped SaaS products and Chrome extensions. Experienced across Next.js, SvelteKit, React, TypeScript, Node.js, Python/Django, PostgreSQL, MongoDB, Cloudflare Workers, payments, technical SEO, and production AI workflows.
          </p>
        </section>

        <section className="mt-8 border-b border-line pb-8">
          <h2 className="eyebrow">Work Experience</h2>
          {experience.map((job) => (
            <article key={job.company} className="mt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {job.role}, {job.company}
                </h3>
                <span className="mono text-xs text-muted">{job.period}</span>
              </div>
              <p className="text-xs text-muted">{job.location}</p>
              <ul className="mt-3 grid gap-2.5">
                {job.points.map((point) => (
                  <li key={point} className="text-sm leading-6 text-foreground/90">
                    • {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="mt-8 border-b border-line pb-8">
          <h2 className="eyebrow">Selected Shipped Products</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-foreground/90">
            <li>
              <Link href="/work/spoken-english-gpt" className="font-semibold text-accent hover:underline">
                Spoken English GPT
              </Link>{" "}
              — Bilingual AI spoken-English SaaS (SvelteKit 5, PostgreSQL/Drizzle, Gemini, UploadThing, bKash, Meta CAPI).
            </li>
            <li>
              <Link href="/work/shinghoo" className="font-semibold text-accent hover:underline">
                SHINGHOO
              </Link>{" "}
              — Server-priced direct-response commerce & Steadfast courier automation (Next.js 16, MongoDB, Meta CAPI).
            </li>
            <li>
              <Link href="/work/shathi" className="font-semibold text-accent hover:underline">
                Shathi
              </Link>{" "}
              — Multilingual WhatsApp AI reminder platform & Flutter Android app (Cloudflare Workers, D1, Queues, Meta Cloud API).
            </li>
            <li>
              <Link href="/work/english-tinglish" className="font-semibold text-accent hover:underline">
                English Tinglish
              </Link>{" "}
              — Full-stack IELTS LMS with revocable JWT auth, Bunny video, Resend email, and 521 passing Vitest tests.
            </li>
            <li>
              <Link href="/work/ai-queue-master" className="font-semibold text-accent hover:underline">
                AI Queue Master
              </Link>{" "}
              — Published Chrome Web Store extension (5.0★) for multi-provider AI prompt queuing & CSV batches.
            </li>
          </ul>
        </section>

        <section className="mt-8 border-b border-line pb-8">
          <h2 className="eyebrow">Skills</h2>
          <div className="mt-4 grid gap-3">
            {capabilities.map((group) => (
              <p key={group.title} className="text-sm leading-6 text-muted">
                <strong className="text-foreground">{group.title}:</strong> {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="eyebrow">Education</h2>
          <p className="mt-3 text-sm font-semibold text-foreground">{person.education}</p>
          <p className="mt-1 text-sm text-muted">CGPA: {person.cgpa}</p>
        </section>
      </div>
    </div>
  );
}
