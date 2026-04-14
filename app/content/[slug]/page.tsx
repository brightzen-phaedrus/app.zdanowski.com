import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getArticle, getAllArticles } from "@/lib/mdx";
import Link from "next/link";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: `${article.frontmatter.title} — John Zdanowski`,
    description: article.frontmatter.summary,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link
        href="/content"
        className="text-sm text-muted hover:text-foreground transition-colors"
      >
        &larr; Back to content
      </Link>

      <header className="mt-6 mb-8">
        <h1 className="text-2xl font-semibold tracking-tight mb-2">
          {article.frontmatter.title}
        </h1>
        <div className="flex items-center gap-3 text-sm text-muted">
          {article.frontmatter.date && (
            <time>
              {new Date(article.frontmatter.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          )}
          {article.frontmatter.tags.map((tag: string) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full bg-secondary text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="prose">
        <MDXRemote source={article.content} />
      </div>
    </div>
  );
}
