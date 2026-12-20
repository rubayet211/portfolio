import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { articles, getArticleBySlug } from "@/content/writing";
import { getProjectBySlug } from "@/content/projects";
import { buildPageMetadata, getSiteUrl } from "@/lib/metadata";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({ title: "Article Not Found", description: "Article not found.", path: "/writing" });
  }
  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/writing/${article.slug}`,
  });
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const relatedProjects = (article.relatedProjects || [])
    .map((p) => getProjectBySlug(p))
    .filter(Boolean);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    url: new URL(`/writing/${article.slug}`, siteUrl).toString(),
    author: {
      "@type": "Person",
      name: "Rhyme Rubayet",
    },
  };

  return (
    <div className="page-shell">
      <div className="container-shell max-w-3xl">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
        />

        <Link href="/writing" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-foreground">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All engineering notes
        </Link>

        <header className="mt-6 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="eyebrow">{article.category}</span>
            <span>·</span>
            <span>{article.publishedAt}</span>
            <span>·</span>
            <span>{article.readingTime}</span>
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {article.title}
          </h1>
          <p className="section-copy mt-4">{article.summary}</p>
        </header>

        <div className="mt-10 grid gap-8">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold text-foreground">{section.heading}</h2>
              <p className="mt-3 text-base leading-8 text-foreground/90">{section.body}</p>
            </section>
          ))}
        </div>

        {relatedProjects.length > 0 ? (
          <aside className="mt-12 surface-card p-6">
            <p className="eyebrow">Related Case Studies</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/work/${proj.slug}`}
                  className="secondary-button"
                >
                  {proj.name} →
                </Link>
              ))}
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
