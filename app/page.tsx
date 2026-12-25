import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Education from "@/components/education";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Credentials from "@/components/credentials";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="wrap home">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Education />
        <Credentials />
        <Contact />
      </main>
      <footer className="border-t border-white/10 px-5 py-6 text-center text-sm text-slate-400">
        Anurag Gaikwad · IIIT Nagpur · 2026
      </footer>
    </>
  );
}
