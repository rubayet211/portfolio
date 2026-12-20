import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TrackedNextLink } from "@/components/TrackedLink";
import { services } from "@/content/services";
import { getProjectBySlug } from "@/content/projects";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Freelance & Consulting Services",
  description:
    "SaaS & MVP development, AI workflow automation, Chrome extension engineering, and ongoing product engineering for startups, founders, and agencies.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="page-shell">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="eyebrow">Services</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Product engineering built for founders, agencies, and teams.
          </h1>
          <p className="section-copy mt-4">
            I take on focused engagements where you need the interface, backend, integrations, and deployment built as one reliable system.
          </p>
        </div>

        <div className="mt-12 grid gap-10">
          {services.map((service) => {
            const evidenceProjects = service.evidenceProjectSlugs
              .map((slug) => getProjectBySlug(slug))
              .filter(Boolean);

            return (
              <section
                key={service.slug}
                id={service.slug}
                className="surface-card p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
                  <div className="max-w-2xl">
                    <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{service.title}</h2>
                    <p className="mt-2 text-base text-accent">{service.tagline}</p>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      <strong className="text-foreground">Who it is for:</strong> {service.audience}
                    </p>
                  </div>
                  <TrackedNextLink
                    href={`/contact?intent=project&service=${service.slug}`}
                    className="primary-button shrink-0"
                    eventName="service_inquiry_click"
                    eventProps={{ service: service.slug }}
                  >
                    {service.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </TrackedNextLink>
                </div>

                <div className="mt-6 grid gap-8 lg:grid-cols-3">
                  <div>
                    <h3 className="eyebrow">Problems Solved</h3>
                    <ul className="mt-3 grid gap-2.5">
                      {service.problemsSolved.map((item) => (
                        <li key={item} className="border-l border-accent pl-3 text-sm leading-6 text-muted">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="eyebrow">Deliverables</h3>
                    <ul className="mt-3 grid gap-2">
                      {service.deliverables.map((item) => (
                        <li key={item} className="text-sm leading-6 text-foreground/90">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="eyebrow">Engagement Process</h3>
                    <ol className="mt-3 grid gap-2">
                      {service.process.map((step, idx) => (
                        <li key={step} className="text-sm leading-6 text-muted">
                          <span className="mono mr-2 text-xs text-accent">0{idx + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                    <div className="mt-5 border-t border-line pt-4 text-xs leading-5 text-muted">
                      <p>
                        <strong className="text-foreground">Client responsibilities:</strong>{" "}
                        {service.clientResponsibilities.join(" ")}
                      </p>
                      <p className="mt-2">
                        <strong className="text-foreground">Pricing & scope:</strong> {service.pricingNote}
                      </p>
                    </div>
                  </div>
                </div>

                {evidenceProjects.length > 0 ? (
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                    <span className="text-xs text-muted">Verified evidence:</span>
                    {evidenceProjects.map((proj) => (
                      <Link
                        key={proj.slug}
                        href={`/work/${proj.slug}`}
                        className="tag-chip hover:border-[var(--color-accent)]"
                      >
                        {proj.name} →
                      </Link>
                    ))}
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
