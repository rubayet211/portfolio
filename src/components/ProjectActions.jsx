"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, Github, Lock } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export default function ProjectActions({ project, showCaseStudyLink = true }) {
  const isPublicRepo = project.repoVisibility === "public" && Boolean(project.repoUrl);
  const hasLiveUrl = Boolean(project.productionUrl);
  const isPaused = String(project.status || "").toLowerCase().includes("paused");

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {showCaseStudyLink ? (
        <Link
          href={`/work/${project.slug}`}
          className="primary-button"
          onClick={() => trackEvent("case_study_click", { slug: project.slug })}
        >
          Read case study
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}

      {hasLiveUrl && !isPaused ? (
        <a
          href={project.productionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={showCaseStudyLink ? "secondary-button" : "primary-button"}
          onClick={() => trackEvent("live_product_click", { slug: project.slug })}
        >
          Visit live
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}

      {isPublicRepo ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-button"
          onClick={() => trackEvent("github_click", { slug: project.slug })}
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          Source
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Private repository
        </span>
      )}
    </div>
  );
}
