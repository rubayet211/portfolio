"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import ProjectActions from "@/components/ProjectActions";
import ProjectMedia from "@/components/ProjectMedia";
import { trackEvent } from "@/lib/analytics";

export default function ProjectIndex({ projects, filters }) {
  const [activeFilter, setActiveFilter] = useState(filters[0]?.id ?? "all");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") {
      return projects;
    }
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter, projects]);

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((filter) => {
          const isActive = filter.id === activeFilter;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setActiveFilter(filter.id);
                trackEvent("work_filter_select", { filter: filter.id });
              }}
              className={isActive ? "primary-button" : "secondary-button"}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4" aria-live="polite">
        <p className="text-sm text-muted">
          Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {visibleProjects.length === 0 ? (
        <p role="status" className="mt-10 border-t border-line py-10 text-muted">
          No projects in this category.
        </p>
      ) : (
        <div className="mt-8 grid gap-12">
          {visibleProjects.map((project) => (
            <article
              key={project.slug}
              className="grid gap-8 border-t border-line pt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start"
            >
              <ProjectMedia project={project} sizes="(max-width: 1024px) 100vw, 42vw" allowVideo />
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="eyebrow">{project.categoryLabel}</p>
                  <span className="tag-chip">{project.ownershipType}</span>
                  <span className="tag-chip">{project.status}</span>
                </div>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
                  <Link href={`/work/${project.slug}`} className="hover:text-accent">
                    {project.name}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-7 text-foreground">{project.valueProposition}</p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  <strong className="font-semibold text-foreground">Role:</strong> {project.role}
                </p>
                <ul className="mt-4 grid gap-2">
                  {project.features.slice(0, 3).map((item) => (
                    <li key={item} className="border-l border-accent pl-3 text-sm leading-6 text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 6).map((item) => (
                    <span key={item} className="tag-chip">
                      {item}
                    </span>
                  ))}
                </div>
                <ProjectActions project={project} />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
