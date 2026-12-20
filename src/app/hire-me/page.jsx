import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ExperienceList from "@/components/ExperienceList";
import ResumeLink from "@/components/ResumeLink";
import { siteContent } from "@/content/site";
import { buildPageMetadata, getSiteUrl } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Hire Me — Engineering Profile",
  description:
    "Remote-ready Full-Stack Product Engineer with 2.5+ years at ComboKid (Hong Kong), BSc CSE (3.91 CGPA), and production SaaS, AI, and extension ownership.",
  path: "/hire-me",
});

export default function HireMePage() {
  const siteUrl = getSiteUrl();
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: new URL("/hire-me", siteUrl).toString(),
    mainEntity: {
      "@type": "Person",
      name: siteContent.person.name,
      jobTitle: siteContent.person.role,
      email: siteContent.person.email,
      sameAs: siteContent.socialLinks.map((l) => l.href),
    },
  };

  return (
    <div className="page-shell">
      <div className="container-shell">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c") }}
        />
        <header className="max-w-3xl border-b border-line pb-10">
          <p className="eyebrow">For Hiring Managers & Engineering Teams</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Product-minded engineer who owns features end to end.
          </h1>
          <p className="section-copy mt-4">
            2.5+ years of remote full-stack experience with a Hong Kong-based team, backed by independently shipped SaaS products, automated test suites, and production operations.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact?intent=role" className="primary-button">
              Discuss an engineering role
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <ResumeLink className="secondary-button">Web Résumé</ResumeLink>
            <ResumeLink mode="download" className="secondary-button">
              Download PDF
            </ResumeLink>
          </div>
        </header>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-foreground">Professional Experience</h2>
          <div className="mt-6">
            <ExperienceList />
          </div>
        </section>

        <section className="mt-14 grid gap-6 border-t border-line pt-12 md:grid-cols-3">
          <article className="surface-card p-6">
            <p className="eyebrow">Remote Collaboration</p>
            <h3 className="mt-2 text-lg font-semibold text-foreground">Async & Cross-Timezone</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Worked remotely from Dhaka with ComboKid&apos;s Hong Kong engineering & product team (March 2024 – September 2026), shipping across Next.js, Django, Flutter, and Node.js.
            </p>
          </article>
          <article className="surface-card p-6">
            <p className="eyebrow">Testing & Reliability</p>
            <h3 className="mt-2 text-lg font-semibold text-foreground">Verification Before Ship</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Write Vitest, Playwright, and integration tests for auth revocation, CSRF origin checks, payment idempotency, and AI parser boundaries.
            </p>
          </article>
          <article className="surface-card p-6">
            <p className="eyebrow">Education</p>
            <h3 className="mt-2 text-lg font-semibold text-foreground">B.Sc. CSE · 3.91 / 4.00</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Software Engineering major at American International University-Bangladesh (AIUB), 2020–2024.
            </p>
          </article>
        </section>

        <section id="capabilities" className="mt-14 border-t border-line pt-12">
          <h2 className="text-2xl font-semibold text-foreground">Technical Capabilities</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteContent.capabilities.map((group) => (
              <article key={group.title} className="surface-card p-5">
                <h3 className="text-base font-semibold text-foreground">{group.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="tag-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
