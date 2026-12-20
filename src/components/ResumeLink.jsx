"use client";

import Link from "next/link";
import { siteContent } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

export default function ResumeLink({ className, children, mode = "page" }) {
  if (mode === "download") {
    return (
      <a
        href={siteContent.person.resumePath}
        download={siteContent.person.resumeDownloadName}
        className={className}
        onClick={() => trackEvent("resume_download")}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href="/resume"
      className={className}
      onClick={() => trackEvent("resume_view")}
    >
      {children}
    </Link>
  );
}
