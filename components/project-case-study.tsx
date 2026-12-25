import Artwork from "./artwork"
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/projects";
import { projects } from "@/lib/projects";
import Navbar from "@/components/navbar";

export default function ProjectCaseStudy({ project }: { project: Project }) {
  const others = projects.filter((item) => item.slug !== project.slug);
  return (
    <>
      <Navbar />
      <main id="main-content" className="study mx-auto max-w-5xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-white"><ArrowLeft size={16} /> Back to projects</Link>
        <header className="mb-10 mt-8">
          <p className="text-sm font-medium text-cyan-300">{project.category}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">{project.title}</h1>
          <p className="mt-3 text-xl font-semibold text-slate-200 sm:text-2xl">{project.subtitle}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300">{item}</span>)}</div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200"><Github size={18} /> Source code <ArrowUpRight size={16} /></a>
            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-3 text-sm font-semibold text-white hover:border-cyan-300">Live demo <ArrowUpRight size={16} /></a>}
            {project.secondary && <a href={project.secondary.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-3 text-sm font-semibold text-white hover:border-cyan-300">{project.secondary.label} <ArrowUpRight size={16} /></a>}
          </div>
        </header>
        <div className="mb-8"><Artwork slug={project.slug}/></div>
        <dl className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:grid-cols-3 sm:p-5">
          {project.stats.map(({ value, label }) => (
            <div key={label} className="rounded-xl bg-black/20 p-4">
              <dt className="text-sm text-slate-400">{label}</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">System workflow</h2>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.pipeline.map((step, index) => (
              <li key={step.title} className="relative rounded-xl border border-white/10 bg-white/5 p-5">
                <span className="mb-3 inline-flex h-7 w-7 items-center justify-center rounded-md bg-cyan-400/10 text-sm font-semibold text-cyan-300">{index + 1}</span>
                <h3 className="font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>
        <div className="mt-12 space-y-10">
          {project.sections.map((section) => (
            <section key={section.title} className="border-t border-white/10 pt-8">
              <h2 className="mb-4 text-2xl font-bold tracking-tight text-white">{section.title}</h2>
              <div className="max-w-3xl space-y-3 leading-relaxed text-slate-300">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul className="list-disc space-y-2 pl-5 marker:text-cyan-300">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
              </div>
            </section>
          ))}
        </div>
        <section className="mt-10 rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-2 text-lg font-semibold text-white">Limitations & next steps</h2>
          <p className="leading-relaxed text-slate-300">{project.limitations}</p>
        </section>
        <section className="mt-12 border-t border-white/10 pt-8">
          <h2 className="mb-4 text-xl font-semibold text-white">Other projects</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {others.map((item) => <Link key={item.slug} href={"/projects/" + item.slug} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/5 p-4 text-sm font-semibold text-slate-200 hover:border-cyan-400/40 hover:text-white">{item.title} <ArrowRight size={17} className="shrink-0 text-cyan-300" /></Link>)}
          </div>
        </section>
      </main>
    </>
  );
}
