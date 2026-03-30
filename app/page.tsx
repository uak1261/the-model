import SubscribeForm from "@/components/SubscribeForm";
import Link from "next/link";
import { ArrowRight, Zap, BookOpen, Cpu, Link2, HelpCircle } from "lucide-react";

const whatYouGet = [
  { icon: Zap, label: "Lead story", desc: "One thing worth paying attention to this week" },
  { icon: BookOpen, label: "Practitioner take", desc: "What it means if you're actually building and deploying AI" },
  { icon: Cpu, label: "In the field", desc: "Real deployments, real numbers, real lessons" },
  { icon: Link2, label: "3 links", desc: "Curated reads — each with a one-line reason why it matters" },
  { icon: HelpCircle, label: "The question", desc: "One thing worth thinking about this week" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-glow relative overflow-hidden px-4 pb-24 pt-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
            </span>
            Issue #1 drops April 7, 2026
          </div>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            The{" "}
            <span className="gradient-text">Model</span>
          </h1>
          <p className="mt-4 text-xl text-muted-foreground sm:text-2xl font-light">
            AI that ships. Weekly.
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground leading-relaxed">
            A weekly intelligence brief for enterprise AI practitioners. No hype, no vendor
            spin — just what actually works when you&apos;re building and deploying AI at scale.
          </p>

          <div className="mx-auto mt-10 max-w-lg" id="subscribe">
            <SubscribeForm />
            <p className="mt-3 text-xs text-muted-foreground">
              Free. Every Monday. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="border-t border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              What&apos;s in every issue
            </h2>
            <p className="mt-3 text-muted-foreground">
              250–350 words. Five sections. Under 5 minutes. Always useful.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {whatYouGet.map((item, i) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-xs font-mono text-muted-foreground">
                    0{i + 1}
                  </span>
                  <item.icon size={16} className="text-blue-400" />
                </div>
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest issue preview */}
      <section className="border-t border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Latest Issues</h2>
            <Link
              href="/newsletter"
              className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="rounded-xl border border-blue-500/20 bg-card p-8 text-center">
            <span className="text-xs font-mono text-muted-foreground">Issue #001</span>
            <h3 className="mt-2 text-xl font-bold text-foreground">
              Coming April 7, 2026
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
              The first issue of The Model is being written right now. Subscribe to get it
              the moment it drops.
            </p>
            <div className="mx-auto mt-6 max-w-sm">
              <SubscribeForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* Who writes this */}
      <section className="border-t border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold">Written by a practitioner, for practitioners</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Usman Khan</strong> is Director of Data Science & AI at Gulf States Toyota,
            part of The Friedkin Group — one of the largest private companies in the US. He leads AI deployment
            across a network of 156 Toyota dealerships, building models that actually ship to production.
          </p>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            The Model is what he wishes existed when he started: practitioner-level signal with no vendor agenda,
            no thought-leadership fluff, and no AI content written by someone who&apos;s never deployed a model.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            More about The Model <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
