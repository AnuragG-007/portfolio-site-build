import { ArrowDownRight, Github, Linkedin } from "lucide-react"
import Constellation from "./constellation"

export default function Hero(){
  return <section id="hero" className="intro">
    <div className="lead">
      <p className="eyebrow availability"><i/> Open to internships & full-time roles</p>
      <h1>Anurag <em>Gaikwad</em></h1>
      <h2>AI & Backend Engineer</h2>
      <p className="summary">I build search engines, vision models and the Python services behind them. Final-year CSE student at IIIT Nagpur, specializing in AI & ML.</p>
      <div className="actions">
        <a className="primaryBtn" href="#projects">Explore projects <ArrowDownRight size={19}/></a>
        <a className="social" href="https://github.com/AnuragG-007" aria-label="GitHub"><Github size={20}/></a>
        <a className="social" href="https://www.linkedin.com/in/anuraggaikwad-tech/" aria-label="LinkedIn"><Linkedin size={20}/></a>
      </div>
    </div>
    <div className="sculpture"><Constellation/></div>
  </section>
}