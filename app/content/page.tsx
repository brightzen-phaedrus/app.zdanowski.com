import Link from "next/link";
import { getAllArticles } from "@/lib/mdx";

export default function ContentPage() {
  const articles = getAllArticles();

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold tracking-tight mb-2">Content</h1>
      <p className="text-muted mb-8">
        Frameworks, essays, and deeper explorations.
      </p>

      {articles.length === 0 ? (
        <p className="text-muted">No articles yet. Check back soon.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/content/${article.slug}`}
              className="block group"
            >
              <article className="border border-border rounded-lg p-5 hover:bg-secondary transition-colors">
                <h2 className="text-lg font-medium group-hover:text-accent transition-colors">
                  {article.title}
                </h2>
                {article.summary && (
                  <p className="text-muted text-sm mt-1">{article.summary}</p>
                )}
                <div className="flex items-center gap-3 mt-3 text-xs text-muted">
                  {article.date && (
                    <time>
                      {new Date(article.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  )}
                  {article.tags.length > 0 && (
                    <div className="flex gap-2">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full bg-secondary text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
