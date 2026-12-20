import ProjectIndex from "@/components/ProjectIndex";
import { projectFilters, projects } from "@/content/projects";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Selected Work & Case Studies",
  description:
    "Case studies and live deployments across AI SaaS, e-commerce operations, WhatsApp automation, Chrome extensions, and developer tooling.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="page-shell">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="eyebrow">Selected Work</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Production systems, extensions, and engineering case studies.
          </h1>
          <p className="section-copy mt-4">
            Each entry documents what was actually built, my specific role, engineering trade-offs, and verified status. Private repositories stay private; live deployments and store listings link directly.
          </p>
        </div>

        <ProjectIndex projects={projects} filters={projectFilters} />
      </div>
    </div>
  );
}
