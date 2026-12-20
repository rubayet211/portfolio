import Link from "next/link";
import { Github, Globe, Linkedin, Twitter } from "lucide-react";
import { navigationItems, siteContent } from "@/content/site";
import ResumeLink from "@/components/ResumeLink";
import { TrackedAnchor } from "@/components/TrackedLink";

const socialIcons = {
  GitHub: Github,
  X: Twitter,
  LinkedIn: Linkedin,
  Axinofy: Globe,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-shell px-4 py-12 sm:px-0">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.8fr_0.9fr]">
          <div>
            <p className="eyebrow">{siteContent.person.name}</p>
            <p className="mt-3 max-w-md text-2xl font-semibold tracking-tight text-foreground">
              {siteContent.person.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted">{siteContent.footer.note}</p>
            <a
              href={`mailto:${siteContent.person.email}`}
              className="mt-4 inline-flex min-h-11 items-center text-sm text-foreground hover:text-accent"
            >
              {siteContent.person.email}
            </a>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Explore</p>
            <div className="mt-3 grid grid-cols-2 gap-x-4">
              <Link href="/" className="inline-flex min-h-10 items-center text-sm text-muted hover:text-foreground">
                Home
              </Link>
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-10 items-center text-sm text-muted hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
              <ResumeLink className="inline-flex min-h-10 items-center text-sm text-muted hover:text-foreground">
                Résumé
              </ResumeLink>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Profiles & Studio</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {siteContent.socialLinks.map((link) => {
                const Icon = socialIcons[link.label] || Globe;
                return (
                  <TrackedAnchor
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={link.label}
                    title={link.label}
                    eventName={link.label === "GitHub" ? "github_click" : "social_click"}
                    eventProps={{ target: link.label, source: "footer" }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </TrackedAnchor>
                );
              })}
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">{siteContent.person.availability}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteContent.person.name}
          </p>
          <p>{siteContent.person.location}</p>
        </div>
      </div>
    </footer>
  );
}
