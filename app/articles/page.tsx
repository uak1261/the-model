import { PenLine } from "lucide-react";
import SubscribeForm from "@/components/SubscribeForm";

export const metadata = {
  title: "Articles — The Model",
  description: "Long-form analysis on enterprise AI, deployment, and strategy.",
};

const TAGS = ["AI Strategy", "Enterprise AI", "Automotive AI", "Building in Public", "MLOps"];

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold">
          <span className="gradient-text">Articles</span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          Long-form analysis. When a topic needs more than 350 words.
        </p>
        {/* Tag filters */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button className="rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white">
            All
          </button>
          {TAGS.map((tag) => (
            <button
              key={tag}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:border-blue-500/40 hover:text-foreground transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Empty state */}
      <div className="rounded-xl border border-dashed border-border p-16 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-card">
          <PenLine size={20} className="text-blue-400" />
        </div>
        <h3 className="text-lg font-semibold">First article coming soon</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Long-form pieces on AI strategy, enterprise deployment, and what
          actually works in production. Subscribe to get notified.
        </p>
        <div className="mx-auto mt-6 max-w-md">
          <SubscribeForm />
        </div>
      </div>
    </div>
  );
}
