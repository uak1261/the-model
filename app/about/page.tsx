import Link from "next/link";
import SubscribeForm from "@/components/SubscribeForm";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About — The Model",
  description: "The Model is written from the operator seat for enterprise AI practitioners.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold">
          About <span className="gradient-text">The Model</span>
        </h1>
      </div>

      <div className="prose prose-invert max-w-none">
        <div className="rounded-xl border border-border bg-card p-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-lg shrink-0">
              U
            </div>
            <div>
              <p className="font-semibold text-foreground">Usman Khan</p>
              <p className="text-sm text-muted-foreground">
                Director of Data Science & AI, Gulf States Toyota, The Friedkin Group
              </p>
              <Link
                href="https://linkedin.com/in/khanusman"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
              >
                LinkedIn <ArrowRight size={10} />
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p className="text-foreground text-lg">
            The Model is written from the operator seat for people who have to make enterprise AI work after the demo.
          </p>

          <p>
            My work sits at the intersection of AI strategy, data science, dealer operations,
            marketing optimization, and enterprise delivery. The focus is simple: what actually works
            when AI has to create measurable business value inside a complex company.
          </p>

          <p>
            Most AI content treats the model as the center of the story. In enterprise work,
            the harder questions are usually around workflow, ownership, governance, data readiness,
            adoption, and whether the business can operate the thing once the demo is over.
          </p>

          <p>
            The Model is the field brief I would want every Monday. Specific. Practical.
            Written for people building AI products that need to survive real operating conditions.
          </p>

          <div className="rounded-xl border border-border bg-secondary/50 p-6 not-prose">
            <h3 className="text-sm font-semibold text-foreground mb-3">What The Model is not:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">✗</span>
                Sponsored content or vendor partnerships
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">✗</span>
                Generic AI news you can get anywhere
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">✗</span>
                Thought leadership from someone outside the work
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">✗</span>
                Daily noise. It is weekly by design
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-6 not-prose">
            <h3 className="text-sm font-semibold text-foreground mb-3">What The Model is:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">✓</span>
                One issue, every Monday, under 5 minutes
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">✓</span>
                Focused on workflow, adoption, governance, and measurable value
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">✓</span>
                Written for directors, VPs, product owners, and technical leads deploying AI
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">✓</span>
                Free. Always.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-12 rounded-xl border border-border bg-card p-8">
        <h2 className="text-xl font-bold mb-2">Get The Model</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Every Monday. Free. Unsubscribe any time.
        </p>
        <SubscribeForm />
      </div>
    </div>
  );
}
