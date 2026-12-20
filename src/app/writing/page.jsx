import Link from "next/link";
import { articles, editorialBacklog } from "@/content/writing";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Writing & Engineering Notes",
  description:
    "Technical articles and engineering notes on server-side payment verification, AI workflows, Meta CAPI deduplication, and Chrome extensions.",
  path: "/writing",
});

export default function WritingPage() {
  return (
    <div className="page-shell">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="eyebrow">Writing</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Engineering notes from shipping real software.
          </h1>
          <p className="section-copy mt-4">
            Practical architecture notes grounded in production systems—payments, AI guardrails, browser extensions, and attribution.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <article key={article.slug} className="surface-card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="text-accent">{article.category}</span>
                  <span>·</span>
                  <span>{article.publishedAt}</span>
                  <span>·</span>
                  <span>{article.readingTime}</span>
                </div>
                <h2 className="mt-3 text-xl font-semibold text-foreground">
                  <Link href={`/writing/${article.slug}`} className="hover:text-accent">
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">{article.summary}</p>
              </div>
              <div className="mt-5 border-t border-line pt-4">
                <Link href={`/writing/${article.slug}`} className="text-sm font-semibold text-accent hover:text-foreground">
                  Read note →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-16 border-t border-line pt-12">
          <h2 className="text-2xl font-semibold text-foreground">Upcoming Editorial Backlog</h2>
          <p className="mt-2 text-sm text-muted">
            Topics queued for upcoming deep-dives—kept separate until reviewed and finalized.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {editorialBacklog.map((item) => (
              <div key={item.title} className="surface-card p-5">
                <span className="tag-chip">{item.status}</span>
                <h3 className="mt-3 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-xs leading-5 text-muted">{item.focus}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
