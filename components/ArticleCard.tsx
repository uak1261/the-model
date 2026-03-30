import Link from "next/link";

export type Article = {
  title: string;
  description: string;
  date: string;
  slug: string;
  tags?: string[];
  readTime?: string;
};

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <div className="card-hover group rounded-xl border border-border bg-card p-6">
      <div className="flex items-center gap-2 mb-3">
        {article.tags?.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 text-xs text-blue-400"
          >
            {tag}
          </span>
        ))}
        {article.readTime && (
          <span className="ml-auto text-xs text-muted-foreground">
            {article.readTime}
          </span>
        )}
      </div>
      <h3 className="text-base font-semibold text-foreground group-hover:text-blue-400 transition-colors">
        {article.title}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
        {article.description}
      </p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{article.date}</span>
        <Link
          href={`/articles/${article.slug}`}
          className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
        >
          Read →
        </Link>
      </div>
    </div>
  );
}
