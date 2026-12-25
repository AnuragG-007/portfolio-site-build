import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ subsets:["latin"], variable:"--dm", display:"swap" });
const serif = Instrument_Serif({ subsets:["latin"], weight:"400", style:"italic", variable:"--instrument", display:"swap" });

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
      <body className={[sans.variable, serif.variable, "antialiased"].join(" ")}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
