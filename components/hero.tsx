import Link from "next/link";
import { ArrowDownRight, ArrowRight, FileText, Github, Layers, ShieldCheck, Server } from "lucide-react";

const focuses = [
  { icon: Layers, title: "Agentic AI & RAG", detail: "Tool calling, semantic retrieval, hybrid ranking and grounded generation." },
  { icon: ShieldCheck, title: "Applied AI engineering", detail: "YOLO, ONNX inference, model evaluation and LLM security guardrails." },
  { icon: Server, title: "Python backend systems", detail: "FastAPI, Django REST, PostgreSQL, transactional workflows and tests." },
];

export default function Hero() {
  return (
    <section id="hero" className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.3fr_0.8fr] lg:gap-16 lg:py-28">
      <div>
        <p className="mb-5 flex items-center gap-2 text-sm font-medium text-cyan-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Final-year CSE (AI & ML) · IIIT Nagpur
        </p>
        <h1 className="text-5xl font-bold leading-[1.05] tracking-[-0.055em] text-white sm:text-6xl md:text-7xl">Anurag Gaikwad</h1>
        <p className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-cyan-300 sm:text-3xl">AI & Backend Engineer</p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          I build end-to-end AI systems, from training and retrieval to reliable Python APIs. My work spans secure agentic RAG, computer vision, recommendation engines and transactional backend applications.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200">Explore projects <ArrowDownRight size={18} /></a>
          <Link href="/resume" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:border-cyan-300"><FileText size={18} /> View résumé</Link>
          <a href="https://github.com/AnuragG-007" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-slate-300 hover:text-white"><Github size={18} /> GitHub <ArrowRight size={14} /></a>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101827]/90 shadow-2xl shadow-black/20">
        <div className="border-b border-white/10 px-6 py-4">
          <p className="font-semibold text-white">Engineering focus</p>
          <p className="mt-1 text-sm text-slate-400">Model development to application delivery</p>
        </div>
        <div className="divide-y divide-white/10">
          {focuses.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex gap-4 px-6 py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300"><Icon size={21} /></div>
              <div><h2 className="font-semibold text-white">{title}</h2><p className="mt-1 text-sm leading-relaxed text-slate-400">{detail}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
