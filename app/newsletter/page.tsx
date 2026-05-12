import SubscribeForm from "@/components/SubscribeForm";
import IssueCard from "@/components/IssueCard";

export const metadata = {
  title: "Newsletter Archive — The Model",
  description: "Every issue of The Model, archived.",
};

const issues = [
  {
    number: 1,
    date: "Launching soon",
    title: "Why Enterprise AI Fails After the Demo",
    description:
      "The operating gap between a prototype that impresses executives and a product that survives workflow, governance, and adoption.",
    slug: "#",
    tags: ["Enterprise AI", "Adoption"],
  },
  {
    number: 2,
    date: "Queued",
    title: "The Difference Between a Model and a Workflow",
    description:
      "Why enterprise AI value shows up when the workflow changes, not when the model looks clever in isolation.",
    slug: "#",
    tags: ["Operating Model", "Workflow"],
  },
  {
    number: 3,
    date: "Queued",
    title: "How to Pick AI Use Cases Operators Will Actually Adopt",
    description:
      "A practical filter for finding use cases with clear owners, measurable value, and a path into daily operations.",
    slug: "#",
    tags: ["Use Cases", "Strategy"],
  },
];

export default function NewsletterPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold">
          Newsletter <span className="gradient-text">Archive</span>
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Practitioner signal for enterprise AI leaders. Each issue is short,
          specific, and built around what actually changes outcomes in production.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {issues.map((issue) => (
          <IssueCard key={issue.number} issue={issue} />
        ))}
      </div>

      <div className="mt-12 rounded-xl border border-blue-500/20 bg-blue-500/5 p-8 text-center">
        <h2 className="text-xl font-bold text-foreground">Get the weekly field brief</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
          Free every Monday. Built for operators who have to turn AI into business value.
        </p>
        <div className="mx-auto mt-6 max-w-md">
          <SubscribeForm />
        </div>
      </div>
    </div>
  );
}
