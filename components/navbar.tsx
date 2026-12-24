import Link from "next/link";
import { Github } from "lucide-react";

const sections = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090e18]/95 backdrop-blur-xl">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-cyan-300 focus:p-3 focus:text-slate-950">Skip to content</a>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight text-white">
          <span className="rounded-md border border-cyan-400/40 bg-cyan-400/10 px-2.5 py-1.5 font-mono text-cyan-300">AG</span>
          <span className="hidden sm:inline">Anurag Gaikwad</span>
        </Link>
        <nav aria-label="Main navigation" className="order-3 flex w-full items-center gap-5 overflow-x-auto whitespace-nowrap pb-1 text-sm text-slate-300 sm:order-2 sm:w-auto sm:flex-1 sm:justify-end sm:pb-0">
          {sections.map((section) => (
            <Link key={section.href} href={section.href} className="hover:text-cyan-300 focus-visible:text-cyan-300">{section.label}</Link>
          ))}
        </nav>
        <div className="order-2 flex items-center gap-3 sm:order-3">
          <a href="https://github.com/AnuragG-007" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="rounded-md p-2 text-slate-300 hover:text-white"><Github size={20} /></a>
          <Link href="/resume" className="rounded-md border border-cyan-400/40 px-3 py-2 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/10">Résumé</Link>
        </div>
      </div>
    </header>
  );
}
