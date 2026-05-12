import Link from "next/link";

export type Issue = {
  number: number;
  date: string;
  title: string;
  description: string;
  slug: string;
  tags?: string[];
};

export default function IssueCard({ issue }: { issue: Issue }) {
  const isPreview = issue.slug === "#";

  return (
    <div className="card-hover group rounded-xl border border-border bg-card p-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono text-muted-foreground">
          Issue #{String(issue.number).padStart(3, "0")}
        </span>
        <span className="text-xs text-muted-foreground">{issue.date}</span>
      </div>
      <h3 className="text-base font-semibold text-foreground group-hover:text-blue-400 transition-colors">
        {issue.title}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
        {issue.description}
      </p>
      {issue.tags && issue.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {issue.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      <Link
        href={isPreview ? "/#subscribe" : `/newsletter/${issue.slug}`}
        className="mt-4 inline-flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition-colors"
      >
        {isPreview ? "Get notified →" : "Read issue →"}
      </Link>
    </div>
  );
}
