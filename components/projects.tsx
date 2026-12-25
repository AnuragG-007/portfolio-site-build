import Link from "next/link"
import { ArrowUpRight, ArrowRight } from "lucide-react"
import { projects } from "@/lib/projects"
import Artwork from "./artwork"

export default function Projects(){
  return <section id="projects">
    <div className="sectionTitle"><h2>Selected <em>work</em></h2>
      <a href="https://github.com/AnuragG-007?tab=repositories">All repositories <ArrowUpRight size={17}/></a>
    </div>
    <div className="gallery">{projects.map(p=><article key={p.slug}>
      <Link href={"/projects/"+p.slug} aria-label={"Read the "+p.title+" case study"}><Artwork slug={p.slug}/></Link>
      <div className="projectText">
        <div className="eyebrow">{p.category}</div>
        <h3><Link href={"/projects/"+p.slug}>{p.title}</Link></h3>
        <p>{p.description}</p>
        <div className="tools">{p.stack.slice(0,4).join("  ·  ")}</div>
        <div className="projectLinks">
          <Link href={"/projects/"+p.slug}>Case study <ArrowRight size={16}/></Link>
          <a href={p.github}>Code <ArrowUpRight size={15}/></a>
          {p.demo&&<a href={p.demo}>Live demo <ArrowUpRight size={15}/></a>}
        </div>
      </div>
    </article>)}</div>
  </section>
}