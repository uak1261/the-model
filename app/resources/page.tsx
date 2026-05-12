import { ClipboardCheck, Layers, ListChecks, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Resources — The Model",
  description: "Curated tools, frameworks, and reading for AI practitioners.",
};

const resources = [
  {
    icon: ClipboardCheck,
    name: "AI Use Case Qualification Scorecard",
    desc: "Pressure-test value, ownership, data readiness, adoption path, and operating risk before committing resources.",
    status: "Coming soon",
  },
  {
    icon: Layers,
    name: "Enterprise AI Operating Model Checklist",
    desc: "A product-oriented checklist for moving from scattered AI projects to reusable capability.",
    status: "Coming soon",
  },
  {
    icon: ListChecks,
    name: "POC-to-Product Readiness Rubric",
    desc: "Decide when a prototype is ready for staffing, governance, roadmap ownership, and executive sponsorship.",
    status: "Coming soon",
  },
];

const readingList = [
  "Workflow design before model optimization",
  "Governance as a product constraint, not a review meeting",
  "Measuring AI value through adoption, speed, and decision quality",
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold">
          <span className="gradient-text">Resources</span>
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Practical frameworks for leaders building AI inside complex companies.
          No affiliate links. No sponsored placements. Just tools that help operators make better decisions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {resources.map((resource) => (
          <div key={resource.name} className="rounded-xl border border-border bg-card p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10">
              <resource.icon size={18} className="text-blue-400" />
            </div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-foreground">{resource.name}</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{resource.desc}</p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm text-blue-400">
              {resource.status} <ArrowRight size={14} />
            </span>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-xl border border-border bg-secondary/40 p-8">
        <h2 className="text-xl font-bold text-foreground">Research queue</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The resource library will expand around the practical questions operators ask before funding,
          staffing, and scaling AI products.
        </p>
        <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
          {readingList.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
