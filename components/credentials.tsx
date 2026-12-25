import { Award, ArrowUpRight, Code2 } from "lucide-react";
import { credentials } from "@/lib/profile";

export default function Credentials() {
  return (
    <section id="credentials" className="scroll-mt-28 border-t border-white/10 py-16 sm:py-20">
      <h2 className="mb-8 text-3xl font-bold tracking-tight text-white sm:text-4xl">Credentials & <em>awards</em></h2>
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.035]">
          {credentials.map((credential, index) => (
            <div key={credential.name} className={"flex items-start gap-3 p-5 sm:p-6 " + (index ? "border-t border-white/10" : "")}>
              <Award className="mt-1 shrink-0 text-cyan-300" size={21} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-white">{credential.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{credential.issuer} · {credential.year}</p>
                {credential.result && <p className="mt-2 inline-block rounded-md bg-emerald-400/10 px-2.5 py-1 text-sm font-medium text-emerald-300">{credential.result}</p>}
              </div>
            </div>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <a href="https://leetcode.com/u/Anky_G_33/" target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 bg-white/[0.035] p-6 transition hover:border-cyan-400/40">
            <div className="flex items-center justify-between text-slate-300"><span className="flex items-center gap-2"><Code2 size={18} /> LeetCode</span><ArrowUpRight size={17} /></div>
            <p className="mt-4 text-3xl font-bold text-white">300+</p>
            <p className="mt-1 text-sm text-slate-400">Problems solved · 1850+ peak rating · Top 10% global ranking</p>
          </a>
          <div className="rounded-xl border border-white/10 bg-white/[0.035] p-6">
            <p className="flex items-center gap-2 text-slate-300"><Code2 size={18} /> CodeChef</p>
            <p className="mt-4 text-3xl font-bold text-white">3-star</p>
            <p className="mt-1 text-sm text-slate-400">Competitive programmer · 1600+ peak rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}
