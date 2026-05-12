import Link from "next/link";
import SubscribeForm from "@/components/SubscribeForm";

export const metadata = {
  title: "Articles — The Model",
  description: "Long-form analysis on enterprise AI, deployment, and strategy.",
};

const TAGS = ["AI Strategy", "Enterprise AI", "Automotive AI", "Operating Model", "MLOps"];

const articles = [
  {
    title: "POC to Product: The Readiness Test for Enterprise AI",
    description:
      "A practical rubric for deciding whether an AI effort is ready for product discipline or still belongs in discovery.",
    tag: "Enterprise AI",
    status: "Drafting",
  },
  {
    title: "Why LLM Products Need Workflow Owners Before Model Tuning",
    description:
      "The fastest way to waste an LLM budget is to optimize the model before defining the work it is supposed to change.",
    tag: "Operating Model",
    status: "Queued",
  },
  {
    title: "The Operator View of AI Governance",
    description:
      "Governance should not be a late-stage approval gate. It should be built into the product operating model from day one.",
    tag: "AI Strategy",
    status: "Queued",
  },
];

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold">
          <span className="gradient-text">Articles</span>
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Long-form analysis for topics that need more than a weekly brief:
          enterprise AI operating models, workflow design, adoption, and delivery.
        </p>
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {articles.map((article) => (
          <div key={article.title} className="rounded-xl border border-border bg-card p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="rounded-full bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 text-xs text-blue-400">
                {article.tag}
              </span>
              <span className="text-xs text-muted-foreground">{article.status}</span>
            </div>
            <h3 className="text-base font-semibold text-foreground">{article.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {article.description}
            </p>
            <Link
              href="/#subscribe"
              className="mt-5 inline-flex text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              Get notified →
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-xl border border-blue-500/20 bg-blue-500/5 p-8 text-center">
        <h2 className="text-xl font-bold text-foreground">Get new articles first</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
          Subscribe for practical AI strategy written from inside the work, not outside looking in.
        </p>
        <div className="mx-auto mt-6 max-w-md">
          <SubscribeForm />
        </div>
      </div>
    </div>
  );
}
