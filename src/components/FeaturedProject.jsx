import Link from "next/link";
import ProjectActions from "@/components/ProjectActions";
import ProjectMedia from "@/components/ProjectMedia";

export default function FeaturedProject({ project, reverse = false, priority = false }) {
  return (
    <article className="grid gap-8 border-t border-line py-12 lg:grid-cols-2 lg:items-center lg:gap-12">
      <div className={reverse ? "lg:order-2" : undefined}>
        <ProjectMedia project={project} priority={priority} allowVideo />
      </div>
      <div className={reverse ? "lg:order-1" : undefined}>
        <div className="flex flex-wrap items-center gap-3">
          <p className="eyebrow">{project.categoryLabel}</p>
          <span className="tag-chip">{project.status}</span>
        </div>
        <h3 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          <Link href={`/work/${project.slug}`} className="hover:text-accent">
            {project.name}
          </Link>
        </h3>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">{project.valueProposition}</p>
        <ul className="mt-6 grid gap-3">
          {project.features.slice(0, 3).map((item) => (
            <li key={item} className="border-l border-accent pl-3 text-sm leading-6 text-foreground">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className="tag-chip">
              {tech}
            </span>
          ))}
        </div>
        <ProjectActions project={project} />
      </div>
    </article>
  );
}
