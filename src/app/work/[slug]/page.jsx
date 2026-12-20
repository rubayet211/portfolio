import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Lock } from "lucide-react";
import ProjectMedia from "@/components/ProjectMedia";
import { CaseStudyViewTracker, TrackedAnchor } from "@/components/TrackedLink";
import { getProjectBySlug, projects } from "@/content/projects";
import { getServiceBySlug } from "@/content/services";
import { buildPageMetadata, getSiteUrl } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({ title: "Case Study Not Found", description: "Project not found.", path: "/work" });
  }
  return buildPageMetadata({
    title: `${project.name} — Case Study`,
    description: project.valueProposition,
    path: `/work/${project.slug}`,
    image: project.media?.desktopImage,
  });
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const isPublicRepo = project.repoVisibility === "public" && Boolean(project.repoUrl);
  const isPaused = String(project.status || "").toLowerCase().includes("paused");
  const relatedServices = (project.relatedServices || [])
    .map((s) => getServiceBySlug(s))
    .filter(Boolean);

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.valueProposition,
    applicationCategory: project.categoryLabel,
    operatingSystem: "Web, Chrome, Windows, Android",
    url: project.productionUrl || new URL(`/work/${project.slug}`, siteUrl).toString(),
    author: {
      "@type": "Person",
      name: "Rhyme Rubayet",
    },
  };

  return (
    <div className="page-shell">
      <div className="container-shell">
        <CaseStudyViewTracker slug={project.slug} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd).replace(/</g, "\\u003c") }}
        />

        <Link href="/work" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-foreground">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all work
        </Link>

        <header className="mt-6 border-b border-line pb-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="eyebrow">{project.categoryLabel}</span>
            <span className="tag-chip">{project.ownershipType}</span>
            <span className="tag-chip">{project.status}</span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {project.name}
          </h1>
          <p className="section-copy mt-4 max-w-3xl text-lg">{project.valueProposition}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.productionUrl && !isPaused ? (
              <TrackedAnchor
                href={project.productionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button"
                eventName="live_product_click"
                eventProps={{ slug: project.slug }}
              >
                Visit live product
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </TrackedAnchor>
            ) : null}
            {isPublicRepo ? (
              <TrackedAnchor
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
                eventName="github_click"
                eventProps={{ slug: project.slug }}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View repository
              </TrackedAnchor>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-2 text-xs text-muted">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Private repository
              </span>
            )}
            <Link href={project.cta?.href || "/contact"} className="secondary-button">
              {project.cta?.label || "Discuss a similar project"}
            </Link>
          </div>

          {project.upstreamAttribution ? (
            <p className="mt-5 rounded-lg border border-line bg-surface p-4 text-xs leading-6 text-muted">
              <strong className="text-foreground">Attribution:</strong> {project.upstreamAttribution}
            </p>
          ) : null}
        </header>

        <section className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:items-start">
          <ProjectMedia project={project} priority allowVideo sizes="(max-width: 1024px) 100vw, 65vw" />
          <dl className="surface-card grid gap-4 p-5">
            <div>
              <dt className="eyebrow">My Role</dt>
              <dd className="mt-1.5 text-sm leading-6 text-foreground">{project.role}</dd>
            </div>
            <div>
              <dt className="eyebrow">Intended Users</dt>
              <dd className="mt-1.5 text-sm leading-6 text-muted">{project.intendedUsers}</dd>
            </div>
            <div>
              <dt className="eyebrow">Technologies</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tag-chip">
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </section>

        <section className="mt-14 grid gap-8 md:grid-cols-3">
          <article className="surface-card p-6">
            <h2 className="eyebrow">Business Problem</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{project.problem}</p>
          </article>
          <article className="surface-card p-6">
            <h2 className="eyebrow">Constraints</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{project.constraints}</p>
          </article>
          <article className="surface-card p-6">
            <h2 className="eyebrow">Solution</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{project.solution}</p>
          </article>
        </section>

        <section className="mt-14 grid gap-8 lg:grid-cols-2">
          <article className="surface-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Major Features Implemented</h2>
            <ul className="mt-4 grid gap-3">
              {project.features.map((feat) => (
                <li key={feat} className="border-l border-accent pl-3 text-sm leading-6 text-muted">
                  {feat}
                </li>
              ))}
            </ul>
          </article>

          <article className="surface-card p-6">
            <h2 className="text-xl font-semibold text-foreground">System Architecture</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{project.architecture.summary}</p>
            <div className="mt-5 grid gap-3">
              {project.architecture.layers.map((layer) => (
                <div key={layer.name} className="rounded-md border border-line bg-background p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">{layer.name}</p>
                  <p className="mt-1 text-sm text-foreground/90">{layer.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-14 grid gap-8 lg:grid-cols-2">
          <article className="surface-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Technical Challenges & Decisions</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{project.challenges}</p>
            <ul className="mt-5 grid gap-3">
              {project.decisions.map((decision) => (
                <li key={decision} className="border-l border-accent pl-3 text-sm leading-6 text-foreground/90">
                  {decision}
                </li>
              ))}
            </ul>
          </article>

          <article className="surface-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Security, Reliability & Verified Results</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{project.securityAndReliability}</p>
            <div className="mt-5 border-t border-line pt-4">
              <p className="eyebrow">Verified Evidence</p>
              <ul className="mt-3 grid gap-2.5">
                {project.verifiedResults.map((res) => (
                  <li key={res} className="text-sm leading-6 text-foreground/90">
                    • {res}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </section>

        {project.media?.mobileImage ? (
          <section className="mt-14 border-t border-line pt-12">
            <h2 className="text-xl font-semibold text-foreground">Additional Interface Capture</h2>
            <div className="mt-6 max-w-sm overflow-hidden rounded-lg border border-line bg-surface">
              <Image
                src={project.media.mobileImage}
                alt={`${project.name} secondary or mobile view`}
                width={780}
                height={1200}
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          </section>
        ) : null}

        <section className="mt-14 surface-card p-6 sm:p-8">
          <p className="eyebrow">Lessons Learned</p>
          <p className="mt-3 max-w-3xl text-base leading-7 text-foreground">{project.lessonsLearned}</p>

          {relatedServices.length > 0 ? (
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
              <span className="text-xs text-muted">Related services:</span>
              {relatedServices.map((svc) => (
                <Link key={svc.slug} href={`/services#${svc.slug}`} className="tag-chip hover:border-[var(--color-accent)]">
                  {svc.title}
                </Link>
              ))}
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={project.cta?.href || "/contact"} className="primary-button">
              {project.cta?.label || "Discuss a project"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/work" className="secondary-button">
              Browse more case studies
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
