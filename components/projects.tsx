import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Gamepad2, ScanLine, BookOpen, Scale, BarChart3 } from "lucide-react";
import { projects } from "@/lib/projects";

const icons = [Gamepad2, ScanLine, BookOpen, Scale, BarChart3];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 border-t border-white/10 py-16 sm:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Selected projects</h2>
          <p className="mt-2 max-w-xl text-slate-400">Working implementations, measurable results, and engineering decisions.</p>
        </div>
        <a href="https://github.com/AnuragG-007?tab=repositories" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-100">All repositories <ArrowUpRight size={16} /></a>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => {
          const Icon = icons[index] || Gamepad2;
          return (
            <article key={project.slug} className={"group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101827] transition hover:border-cyan-400/40 " + (index === 0 ? "md:col-span-2" : "")}>
              <div className={"flex flex-1 flex-col gap-6 p-6 sm:p-7 " + (index === 0 ? "md:grid md:grid-cols-[1.2fr_1fr] md:items-center md:gap-10" : "")}>
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300"><Icon size={21} /></span>
                    <span className="text-xs font-medium uppercase tracking-wide text-cyan-300/90">{project.category}</span>
                  </div>
                  <Link href={"/projects/" + project.slug} className="group/title inline-flex items-center gap-2">
                    <h3 className="text-2xl font-bold tracking-tight text-white group-hover/title:text-cyan-300">{project.title}</h3>
                    <ArrowRight size={19} className="text-slate-500 transition group-hover/title:translate-x-1 group-hover/title:text-cyan-300" />
                  </Link>
                  <p className="mt-1 text-sm font-medium text-slate-400">{project.subtitle}</p>
                  <p className="mt-3 leading-relaxed text-slate-300">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{project.stack.map((tag) => <span key={tag} className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300">{tag}</span>)}</div>
                </div>
                <dl className={"grid gap-3 " + (index === 0 ? "grid-cols-1 sm:grid-cols-3 md:grid-cols-1" : "grid-cols-3")}>
                  {project.stats.map(({ value, label }) => (
                    <div key={label} className="min-w-0 rounded-lg border border-white/10 bg-[#0a101c] px-3 py-3">
                      <dt className="text-xs leading-snug text-slate-400">{label}</dt>
                      <dd className="mt-1 break-words text-lg font-semibold tracking-tight text-white sm:text-xl">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 px-6 py-4 sm:px-7 text-sm">
                <Link href={"/projects/" + project.slug} className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:text-cyan-100">Case study <ArrowRight size={16} /></Link>
                <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"><Github size={16} /> Code</a>
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white">Live demo <ArrowUpRight size={15} /></a>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
