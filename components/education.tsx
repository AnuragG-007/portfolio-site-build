import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-28 border-t border-white/10 py-16 sm:py-20">
      <h2 className="mb-7 text-3xl font-bold tracking-tight text-white sm:text-4xl">Education</h2>
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-8">
        <div className="flex min-w-0 items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300"><GraduationCap size={25} /></span>
          <div>
            <p className="text-sm font-medium text-cyan-300">2023 – 2027 (expected)</p>
            <h3 className="mt-1 text-xl font-bold text-white">B.Tech. Computer Science (AI & ML)</h3>
            <p className="mt-1 text-slate-400">Indian Institute of Information Technology, Nagpur</p>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-black/20 px-6 py-4">
          <p className="text-sm text-slate-400">CGPA</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-white">7.86 <span className="text-base font-medium text-slate-400">/ 10</span></p>
        </div>
      </div>
    </section>
  );
}
