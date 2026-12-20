"use client";

import Link from "next/link";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function TrackedAnchor({ eventName, eventProps, onClick, children, ...props }) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent(eventName, eventProps);
        if (onClick) onClick(e);
      }}
    >
      {children}
    </a>
  );
}

export function TrackedNextLink({ eventName, eventProps, onClick, children, ...props }) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        trackEvent(eventName, eventProps);
        if (onClick) onClick(e);
      }}
    >
      {children}
    </Link>
  );
}

export function CaseStudyViewTracker({ slug }) {
  useEffect(() => {
    trackEvent("case_study_view", { slug });
  }, [slug]);

  return null;
}
