import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

const links = [
  { label: "Email", detail: "anugaikwad157@gmail.com", href: "mailto:anugaikwad157@gmail.com", icon: Mail },
  { label: "GitHub", detail: "AnuragG-007", href: "https://github.com/AnuragG-007", icon: Github },
  { label: "LinkedIn", detail: "Anurag Gaikwad", href: "https://www.linkedin.com/in/anuraggaikwad-tech/", icon: Linkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 border-t border-white/10 py-16 sm:py-20">
      <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#132235] to-[#101827] p-7 sm:p-10">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Let's build something.</h2>
        <p className="mt-3 max-w-xl text-slate-300">Open to AI engineering, backend software engineering and full-time or internship opportunities.</p>
        <div className="mt-7 grid gap-3 md:grid-cols-3">
          {links.map(({ label, detail, href, icon: Icon }) => (
            <a key={label} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#090e18]/70 p-4 transition hover:border-cyan-400/50">
              <Icon className="shrink-0 text-cyan-300" size={21} />
              <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-white">{label}</span><span className="block break-all text-xs text-slate-400">{detail}</span></span>
              <ArrowUpRight className="shrink-0 text-slate-400" size={16} />
            </a>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-cyan-300">
          <a href="https://huggingface.co/Anurag33Gaikwad" target="_blank" rel="noreferrer" className="hover:underline">Hugging Face ↗</a>
          <a href="https://www.kaggle.com/anuraggaikwad33" target="_blank" rel="noreferrer" className="hover:underline">Kaggle ↗</a>
          <a href="https://codeforces.com/profile/Anky_8790" target="_blank" rel="noreferrer" className="hover:underline">Codeforces ↗</a>
        </div>
      </div>
    </section>
  );
}
