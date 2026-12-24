import { skills } from "@/lib/profile";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 border-t border-white/10 py-16 sm:py-20">
      <h2 className="mb-8 text-3xl font-bold tracking-tight text-white sm:text-4xl">Technical skills</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((category) => (
          <section key={category.title} className="rounded-xl border border-white/10 bg-[#101827] p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-white">{category.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{category.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">{category.values.map((skill) => <span key={skill} className="rounded-md border border-cyan-400/15 bg-cyan-400/[0.04] px-2.5 py-1 text-xs font-medium text-cyan-100">{skill}</span>)}</div>
          </section>
        ))}
      </div>
    </section>
  );
}
