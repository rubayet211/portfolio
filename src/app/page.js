import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import FeaturedProject from "@/components/FeaturedProject";
import ExperienceList from "@/components/ExperienceList";
import SectionHeading from "@/components/SectionHeading";
import ResumeLink from "@/components/ResumeLink";
import { TrackedAnchor } from "@/components/TrackedLink";
import { siteContent } from "@/content/site";
import { getFlagshipProjects } from "@/content/projects";
import { services } from "@/content/services";
import { articles } from "@/content/writing";

export default function HomePage() {
  const flagshipProjects = getFlagshipProjects();
  const liveProductsStrip = flagshipProjects.filter((p) => p.productionUrl).slice(0, 5);

  return (
    <div className="page-shell">
      <div className="container-shell">
        {/* 1. Hero with professional portrait, clear positioning, availability and hiring CTAs */}
        <section className="grid gap-10 border-b border-line pb-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:items-center">
          <div className="max-w-3xl">
            <p className="eyebrow">{siteContent.hero.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {siteContent.hero.headline}
            </h1>
            <p className="section-copy mt-5 max-w-2xl text-base sm:text-lg">
              {siteContent.hero.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={siteContent.hero.primaryCta.href} className="primary-button">
                {siteContent.hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={siteContent.hero.secondaryCta.href} className="secondary-button">
                {siteContent.hero.secondaryCta.label}
              </Link>
              <ResumeLink className="secondary-button">{siteContent.hero.employerCta.label}</ResumeLink>
            </div>
            <p className="mt-5 text-sm text-muted">{siteContent.person.availability}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {siteContent.socialLinks.map((link) => (
                <TrackedAnchor
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition hover:text-foreground"
                  eventName={link.label === "GitHub" ? "github_click" : "social_click"}
                  eventProps={{ target: link.label, source: "hero" }}
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </TrackedAnchor>
              ))}
              <a
                href={`mailto:${siteContent.person.email}`}
                className="text-muted transition hover:text-foreground"
              >
                {siteContent.person.email}
              </a>
            </div>
          </div>

          <div className="surface-card flex flex-col gap-5 p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-line">
                <Image
                  src="/profile.png"
                  alt="Portrait of Rhyme Rubayet"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground">{siteContent.person.name}</p>
                <p className="text-sm text-accent">{siteContent.person.shortRole}</p>
                <p className="mt-1 text-xs text-muted">{siteContent.person.location}</p>
              </div>
            </div>
            <dl className="grid gap-3 border-t border-line pt-4">
              {siteContent.hero.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="eyebrow">{fact.label}</dt>
                  <dd className="mt-1 text-sm leading-6 text-foreground/90">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 2. Verified credibility indicators */}
        <section aria-label="Verified credibility indicators" className="border-b border-line py-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteContent.credibilityIndicators.map((item) => (
              <div key={item.label} className="surface-card p-5">
                <p className="text-2xl font-semibold tracking-tight text-accent">{item.value}</p>
                <p className="mt-1 text-sm font-semibold text-foreground">{item.label}</p>
                <p className="mt-2 text-xs leading-5 text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Featured live products and websites */}
        <section className="border-b border-line py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Live Software</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Shipped products you can inspect right now.
              </h2>
            </div>
            <Link href="/products" className="text-sm font-semibold text-accent hover:text-foreground">
              View all independent products →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {liveProductsStrip.map((product) => (
              <TrackedAnchor
                key={product.slug}
                href={product.productionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card group flex flex-col justify-between p-4 transition hover:border-[var(--color-accent)]"
                eventName="live_product_click"
                eventProps={{ slug: product.slug, source: "home_strip" }}
              >
                <div>
                  <p className="text-xs font-medium text-accent">{product.categoryLabel}</p>
                  <p className="mt-1.5 text-base font-semibold text-foreground group-hover:text-accent">
                    {product.name}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted group-hover:text-foreground">
                  Open live
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </TrackedAnchor>
            ))}
          </div>
        </section>

        {/* 4. Flagship engineering case studies (6) */}
        <section id="work" className="pt-16">
          <SectionHeading eyebrow="Selected Work" title="Flagship engineering case studies.">
            Every case study documents the real architecture, trade-offs, and verified status—with live captures and walkthroughs.
          </SectionHeading>
          <div className="mt-8">
            {flagshipProjects.map((project, index) => (
              <FeaturedProject key={project.slug} project={project} reverse={index % 2 === 1} priority={index === 0} />
            ))}
          </div>
          <div className="border-t border-line pt-6">
            <Link href="/work" className="text-sm font-semibold text-accent hover:text-foreground">
              Explore all {siteContent.projects.length} projects & case studies →
            </Link>
          </div>
        </section>

        {/* 5. Services and client problems I solve */}
        <section id="services" className="mt-20 border-t border-line pt-16">
          <SectionHeading eyebrow="Services" title="How I help founders, teams, and businesses.">
            Focused engineering engagements across SaaS builds, AI workflows, Chrome extensions, and ongoing product support.
          </SectionHeading>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.slug} className="surface-card flex flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{service.tagline}</p>
                  <ul className="mt-4 grid gap-2">
                    {service.problemsSolved.slice(0, 2).map((problem) => (
                      <li key={problem} className="border-l border-accent pl-3 text-xs leading-5 text-foreground/85">
                        {problem}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
                  <Link href={`/services#${service.slug}`} className="text-sm font-semibold text-accent hover:text-foreground">
                    See deliverables →
                  </Link>
                  <Link href={`/contact?intent=project&service=${service.slug}`} className="text-xs text-muted hover:text-foreground">
                    Inquire
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 6. Professional experience */}
        <section className="mt-20 border-t border-line pt-16">
          <SectionHeading eyebrow="Professional Experience" title="ComboKid (Hong Kong · Remote).">
            2.5+ years shipping production web, Python/OCR, and mobile features with a distributed engineering team.
          </SectionHeading>
          <div className="mt-8">
            <ExperienceList />
          </div>
          <div className="mt-6">
            <Link href="/hire-me" className="text-sm font-semibold text-accent hover:text-foreground">
              For hiring managers: view full engineering profile →
            </Link>
          </div>
        </section>

        {/* 7. Independent product and entrepreneurial experience */}
        <section className="mt-20 border-t border-line pt-16">
          <SectionHeading eyebrow="Ventures & Ownership" title="Building and operating independent software.">
            Beyond writing code, I handle validation, deployment, monetization, analytics, and maintenance.
          </SectionHeading>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {siteContent.ventures.map((venture) => (
              <article key={venture.name} className="surface-card p-6">
                <p className="eyebrow">{venture.role}</p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">{venture.name}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{venture.summary}</p>
                <div className="mt-5">
                  {venture.url.startsWith("http") ? (
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-foreground"
                    >
                      Visit {venture.name}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link href={venture.url} className="text-sm font-semibold text-accent hover:text-foreground">
                      Explore products →
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 8. Verified proof, store ratings and test baselines */}
        <section className="mt-20 border-t border-line pt-16">
          <SectionHeading eyebrow="Verified Proof" title="Public store listings & test evidence.">
            Only directly verifiable ratings, listings, and repository test baselines—zero fabricated testimonials or inflated metrics.
          </SectionHeading>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {siteContent.proofItems.map((item) => (
              <article key={item.source} className="surface-card p-6">
                <p className="eyebrow">{item.source}</p>
                <p className="mt-2 text-lg font-semibold text-foreground">{item.rating}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
                {item.href.startsWith("http") ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-foreground"
                  >
                    Verify on Chrome Web Store
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link href={item.href} className="mt-4 inline-block text-xs font-semibold text-accent hover:text-foreground">
                    View case study →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* 9. Technical expertise grouped by capability */}
        <section id="capabilities" className="mt-20 border-t border-line pt-16">
          <SectionHeading eyebrow="Technical Capabilities" title="Tools chosen to ship and maintain real systems." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

        {/* 10. Engineering process and professional principles */}
        <section className="mt-20 border-t border-line pt-16">
          <SectionHeading eyebrow="How I Work" title="Engineering principles in practice." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteContent.engineeringProcess.map((item) => (
              <article key={item.step} className="surface-card p-5">
                <p className="mono text-xs text-accent">{item.step}</p>
                <h3 className="mt-2 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 11. Selected articles and technical notes */}
        <section className="mt-20 border-t border-line pt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Writing" title="Engineering notes from production systems." />
            <Link href="/writing" className="text-sm font-semibold text-accent hover:text-foreground">
              All articles & backlog →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {articles.slice(0, 4).map((article) => (
              <article key={article.slug} className="surface-card p-6">
                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="text-accent">{article.category}</span>
                  <span>·</span>
                  <span>{article.readingTime}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  <Link href={`/writing/${article.slug}`} className="hover:text-accent">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{article.summary}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 12. Final hiring and project inquiry CTA */}
        <section className="mt-20 border-t border-line pt-16">
          <div className="surface-card grid gap-8 p-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">Next Step</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Hiring an engineer or launching a product?
              </h2>
              <p className="section-copy mt-4">
                Start a conversation about your MVP, AI workflow, or engineering team. I respond within 1–2 business days.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              <Link href="/contact?intent=project" className="primary-button">
                Discuss a project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/hire-me" className="secondary-button">
                For hiring teams
              </Link>
              <ResumeLink className="secondary-button">View résumé</ResumeLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
