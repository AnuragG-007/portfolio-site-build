import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PrintResume from "@/components/print-resume";
import { credentials } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Anurag Gaikwad's public résumé — AI, ML and backend engineering.",
};

const skillLines = [
  ["Languages", "Python, C++, SQL, JavaScript, TypeScript"],
  ["AI & ML", "Agentic RAG, LLM APIs, embeddings, prompt engineering, PyTorch, TensorFlow/Keras, Transformers, YOLOv11, OpenCV, ONNX Runtime"],
  ["Backend & data", "FastAPI, Django REST Framework, PostgreSQL, Pinecone, Redis, ORM, JWT/RBAC, REST APIs, concurrency control"],
  ["Tools & deployment", "Docker, Linux, Git/GitHub, pytest, CI/CD fundamentals, AWS EC2, Next.js, Vercel, Hugging Face Spaces"],
];

const projectRows = [
  { title: "Steam GameFinder — Agentic RAG & ranking", href: "https://github.com/AnuragG-007/steam-games-search-recommend", points: ["Engineered semantic retrieval over 5,000 indexed games with 1,024-dimensional E5 embeddings and hybrid ranking.", "Implemented tool-calling RAG, evidence verification, MMR diversity, safety guards and resource limits."] },
  { title: "SportVision AI — Computer vision", href: "https://github.com/AnuragG-007/openCV-Sports-Analysis", points: ["Trained YOLOv11 segmentation and detection models: 94.7% football box mAP@50, 80.2% mask mAP@50 and 93.5% F1 mAP@50 on validation sets.", "Built OpenCV/ONNX Runtime inference and FastAPI-based media analysis."] },
  { title: "BookHub — Django REST marketplace", href: "https://github.com/AnuragG-007/bookly-store", points: ["Built purchasing, rental, seller review and catalog APIs with JWT, RBAC and ownership checks.", "Designed 12 domain tables and atomic inventory workflows using PostgreSQL row locks; 54 backend test cases."] },
  { title: "LegalWork.AI — Legal summarization", href: "https://github.com/AnuragG-007/nlp-legal-document-summarizer", points: ["Integrated domain-specialized PEGASUS and LED inference, document extraction, adaptive chunking and model routing."] },
  { title: "QuantMind Alpha — Financial forecasting", href: "https://github.com/AnuragG-007/LSTM-financial-dashboard-build", points: ["Developed BiLSTM/LSTM sequence modeling and an API-driven dashboard with multi-day forecasts and historical technical indicators."] },
];

export default function ResumePage() {
  return (
    <main id="main-content" className="resume-root mx-auto max-w-4xl px-5 py-8 sm:px-8">
      <div className="resume-toolbar mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white"><ArrowLeft size={16} /> Back to portfolio</Link><PrintResume />
      </div>
      <article className="resume-sheet rounded-xl bg-white px-6 py-8 text-slate-900 shadow-xl sm:px-10">
        <header className="border-b border-slate-300 pb-3">
          <h1 className="text-3xl font-bold tracking-tight">Anurag Gaikwad</h1>
          <p className="mt-1 font-semibold">AI & Backend Engineer · CSE (AI & ML), IIIT Nagpur</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-700">
            <a href="mailto:anugaikwad157@gmail.com">anugaikwad157@gmail.com</a>
            <a href="https://github.com/AnuragG-007">GitHub</a>
            <a href="https://www.linkedin.com/in/anuraggaikwad-tech/">LinkedIn</a>
            <a href="https://anurag-g-portfolio.vercel.app">Portfolio</a>
          </div>
        </header>
        <section className="mt-5">
          <h2 className="resume-heading">Education</h2>
          <p className="font-semibold">Indian Institute of Information Technology, Nagpur</p>
          <p className="text-sm">B.Tech. Computer Science (AI & ML) · 2023–2027 (expected) · CGPA 7.86/10</p>
        </section>
        <section className="mt-5">
          <h2 className="resume-heading">Technical skills</h2>
          <ul className="space-y-1 text-sm">{skillLines.map(([title, detail]) => <li key={title}><strong>{title}:</strong> {detail}</li>)}</ul>
        </section>
        <section className="mt-5">
          <h2 className="resume-heading">Selected projects</h2>
          <div className="space-y-3">
            {projectRows.map((project) => <div key={project.title} className="resume-project"><h3 className="text-sm font-semibold"><a href={project.href}>{project.title}</a></h3><ul className="list-disc space-y-0.5 pl-4 text-sm">{project.points.map((point) => <li key={point}>{point}</li>)}</ul></div>)}
          </div>
        </section>
        <section className="mt-5">
          <h2 className="resume-heading">Achievements</h2>
          <p className="text-sm"><strong>LeetCode:</strong> 300+ solved, 1850+ peak rating, Top 10% global ranking. <strong>CodeChef:</strong> 3-star, 1600+ peak rating.</p>
        </section>
        <section className="mt-5">
          <h2 className="resume-heading">Certifications</h2>
          <ul className="space-y-1 text-sm">{credentials.map((item) => <li key={item.name}><strong>{item.name}</strong> — {item.issuer} ({item.year}){item.result && " · " + item.result}</li>)}</ul>
        </section>
      </article>
    </main>
  );
}
