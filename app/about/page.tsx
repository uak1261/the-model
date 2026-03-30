import Link from "next/link";
import SubscribeForm from "@/components/SubscribeForm";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About — The Model",
  description: "The Model is written by Usman Khan, Director of Data Science & AI at Gulf States Toyota.",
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
                Director of Data Science & AI — Gulf States Toyota, The Friedkin Group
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
            The Model exists because most AI content is written by people who have never shipped a model to production.
          </p>

          <p>
            I lead data science and AI at Gulf States Toyota — Toyota&apos;s distributor for Texas, Louisiana,
            Mississippi, Arkansas, and Oklahoma, serving 156 dealerships. My team builds and deploys AI across
            the entire value chain: vehicle assignment models, supply-demand forecasting, dealer operations analytics,
            marketing spend optimization.
          </p>

          <p>
            When I look for signal on what&apos;s actually happening in enterprise AI — not demos, not press releases,
            not vendor case studies — I struggle to find it. Most newsletters are either too academic, too hype-driven,
            or written from the outside looking in.
          </p>

          <p>
            The Model is what I&apos;d want to read every Monday. Practitioner-level. Specific. No agenda except
            getting it right.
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
                Thought leadership from someone who&apos;s never deployed a model
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">✗</span>
                Daily noise — it&apos;s weekly, by design
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-6 not-prose">
            <h3 className="text-sm font-semibold text-foreground mb-3">What The Model is:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">✓</span>
                One issue, every Monday — 5 minutes max
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">✓</span>
                Sourced from what&apos;s actually happening in production
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">✓</span>
                Written for directors, VPs, and leads actually deploying AI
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
