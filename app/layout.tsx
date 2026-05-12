import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Model — Enterprise AI lessons from the operator seat",
  description:
    "A weekly field brief for leaders building AI inside real companies. No hype, no vendor spin, no generic playbooks.",
  metadataBase: new URL("https://the-model.ai"),
  openGraph: {
    title: "The Model — Enterprise AI lessons from the operator seat",
    description:
      "Weekly enterprise AI signal for operators turning models, workflows, governance, and adoption into business value.",
    url: "https://the-model.ai",
    siteName: "The Model",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Model — Enterprise AI lessons from the operator seat",
    description: "Weekly enterprise AI signal for operators building inside real companies.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
