import { Layers } from "lucide-react";

export const metadata = {
  title: "Resources — The Model",
  description: "Curated tools, frameworks, and reading for AI practitioners.",
};

const categories = [
  { name: "Tools", desc: "Production-grade AI tooling worth knowing" },
  { name: "Frameworks", desc: "Architecture patterns that actually scale" },
  { name: "Reading", desc: "Papers, posts, and reports worth your time" },
  { name: "Prompts", desc: "Prompts that work in enterprise contexts" },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold">
          <span className="gradient-text">Resources</span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          Curated. No affiliate links. No sponsored placements. Just what works.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-12">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="rounded-xl border border-dashed border-border p-6 text-center opacity-60"
          >
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-card">
              <Layers size={16} className="text-blue-400" />
            </div>
            <p className="text-sm font-semibold">{cat.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">{cat.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-dashed border-border p-12 text-center">
        <h3 className="text-lg font-semibold">Being curated now</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Every resource here gets used in production first. No filler.
          Check back after Issue #1.
        </p>
      </div>
    </div>
  );
}
