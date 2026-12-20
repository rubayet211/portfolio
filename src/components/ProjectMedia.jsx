"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

export default function ProjectMedia({
  project,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  allowVideo = false,
}) {
  const [showVideo, setShowVideo] = useState(false);
  const desktopImage = project.media?.desktopImage || project.image || "";
  const imageAlt = project.media?.imageAlt || project.imageAlt || project.name || project.title;
  const videoSrc = allowVideo ? project.media?.video : "";
  const isSvg = desktopImage.endsWith(".svg");

  if (!desktopImage) {
    return (
      <div className="flex aspect-[16/10] flex-col justify-end rounded-lg border border-line bg-surface p-6">
        <p className="eyebrow">{project.categoryLabel || "Engineering"}</p>
        <p className="mt-3 max-w-sm text-base leading-6 text-foreground">
          {project.valueProposition}
        </p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface">
      {showVideo && videoSrc ? (
        <video
          src={videoSrc}
          poster={desktopImage}
          controls
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <Image
          src={desktopImage}
          alt={imageAlt}
          fill
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? undefined : "lazy"}
          sizes={sizes}
          className={isSvg ? "bg-[#101214] object-contain p-2" : "object-cover object-top"}
        />
      )}

      {videoSrc ? (
        <button
          type="button"
          onClick={() => setShowVideo((curr) => !curr)}
          className="absolute bottom-3 right-3 inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/20 bg-black/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:border-[var(--color-accent)]"
          aria-label={showVideo ? `Show screenshot for ${project.name}` : `Play live walkthrough for ${project.name}`}
        >
          {showVideo ? (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              Screenshot
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              Walkthrough
            </>
          )}
        </button>
      ) : null}
    </div>
  );
}
