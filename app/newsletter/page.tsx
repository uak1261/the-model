import SubscribeForm from "@/components/SubscribeForm";
import { Mail } from "lucide-react";

export const metadata = {
  title: "Newsletter Archive — The Model",
  description: "Every issue of The Model, archived.",
};

export default function NewsletterPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold">
          Newsletter <span className="gradient-text">Archive</span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          Every issue, searchable. Practitioner signal, every Monday.
        </p>
      </div>

      {/* Empty state */}
      <div className="rounded-xl border border-dashed border-border p-16 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-card">
          <Mail size={20} className="text-blue-400" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">
          Issue #001 drops April 7
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          The archive starts here. Subscribe to get the first issue — and every
          one after — delivered to your inbox every Monday.
        </p>
        <div className="mx-auto mt-6 max-w-md">
          <SubscribeForm />
        </div>
      </div>
    </div>
  );
}
