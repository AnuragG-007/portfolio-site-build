import { skills } from "@/lib/profile"
export default function Skills(){
  return <section id="skills">
    <h2>Technical <em>skills</em></h2>
    <dl>{skills.map(s=><div key={s.title}><dt>{s.title}</dt><dd>{s.values.join(" · ")}</dd></div>)}</dl>
  </section>
}