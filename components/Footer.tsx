import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold">
              The <span className="gradient-text">Model</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Enterprise AI lessons from the operator seat.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Written from hands-on enterprise AI delivery across strategy, data science,
              operations, and measurable business value.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Explore</p>
            <div className="mt-4 flex flex-col gap-2">
              {[
                { href: "/newsletter", label: "Newsletter" },
                { href: "/articles", label: "Articles" },
                { href: "/resources", label: "Resources" },
                { href: "/about", label: "About" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              Stay in the loop
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Every Monday. No filler. Just the signal that matters.
            </p>
            <Link
              href="/#subscribe"
              className="mt-4 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
            >
              Subscribe free →
            </Link>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-6 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} The Model. Built for practitioners.
          </p>
          <p className="text-xs text-muted-foreground">
            <a
              href="https://the-model.ai"
              className="hover:text-foreground transition-colors"
            >
              the-model.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
