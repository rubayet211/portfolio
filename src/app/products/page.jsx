import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import ProjectMedia from "@/components/ProjectMedia";
import { TrackedAnchor } from "@/components/TrackedLink";
import { projects } from "@/content/projects";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Independent Products & Live Applications",
  description:
    "Independent SaaS products, Chrome Web Store extensions, AI automation tools, and commercial software ventures built and operated by Rhyme Rubayet.",
  path: "/products",
});

const productSlugs = [
  "spoken-english-gpt",
  "shathi",
  "ai-queue-master",
  "bookmark-explorer-pro",
  "web-page-editor-exporter",
  "moonpace",
  "agent-clipper",
  "khelivo",
  "tools-to-find",
  "axinofy",
];

export default function ProductsPage() {
  const productList = productSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter(Boolean);

  return (
    <div className="page-shell">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="eyebrow">Independent Products</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Software I built, launched, and operate.
          </h1>
          <p className="section-copy mt-4">
            Building my own products forced me to own the entire lifecycle—validation, architecture, billing, store compliance, analytics, and maintenance.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {productList.map((product) => {
            const isPaused = String(product.status || "").toLowerCase().includes("paused");
            return (
              <article key={product.slug} className="surface-card flex flex-col justify-between p-6">
                <div>
                  <ProjectMedia project={product} sizes="(max-width: 768px) 100vw, 45vw" />
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <span className="eyebrow">{product.categoryLabel}</span>
                    <span className="tag-chip">{product.status}</span>
                  </div>
                  <h2 className="mt-2 text-2xl font-semibold text-foreground">{product.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">{product.valueProposition}</p>
                  <ul className="mt-4 grid gap-2">
                    {product.verifiedResults.slice(0, 2).map((res) => (
                      <li key={res} className="text-xs leading-5 text-foreground/85">
                        • {res}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                  <Link href={`/work/${product.slug}`} className="primary-button">
                    Case study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {product.productionUrl && !isPaused ? (
                    <TrackedAnchor
                      href={product.productionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary-button"
                      eventName="live_product_click"
                      eventProps={{ slug: product.slug, source: "products" }}
                    >
                      Open live
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </TrackedAnchor>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
