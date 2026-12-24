import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://anurag-g-portfolio.vercel.app"),
  title: { default: "Anurag Gaikwad | AI & Backend Engineer", template: "%s | Anurag Gaikwad" },
  description: "Final-year CSE (AI & ML) student at IIIT Nagpur. Building agentic RAG, secure LLM services, computer vision systems and Python backends.",
  openGraph: {
    title: "Anurag Gaikwad | AI & Backend Engineer",
    description: "Explore my work across Agentic AI, computer vision, recommendation systems and backend engineering.",
    type: "website",
    url: "https://anurag-g-portfolio.vercel.app",
  },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
