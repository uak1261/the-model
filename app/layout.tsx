import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Model — AI that ships. Weekly.",
  description:
    "A weekly intelligence brief for enterprise AI practitioners. No hype, no vendor spin — just what actually works when you're building and deploying AI at scale.",
  metadataBase: new URL("https://the-model.ai"),
  openGraph: {
    title: "The Model — AI that ships. Weekly.",
    description:
      "Weekly AI signal for practitioners who build, not just talk.",
    url: "https://the-model.ai",
    siteName: "The Model",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Model — AI that ships. Weekly.",
    description: "Weekly AI signal for practitioners who build, not just talk.",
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
