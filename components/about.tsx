export default function About() {
  return (
    <section id="about" className="scroll-mt-28 grid gap-9 border-t border-white/10 py-16 sm:py-20 lg:grid-cols-[0.7fr_1.3fr]">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">About me</h2>
        <p className="mt-3 text-slate-400">A practical, Python-first approach to AI systems.</p>
      </div>
      <div className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
        <p>I'm a final-year Computer Science student specializing in AI & ML at IIIT Nagpur. I enjoy working on problems where machine learning, system design and backend engineering intersect.</p>
        <p>My projects range from fine-tuning transformer models and training YOLO segmentation models to building tool-calling RAG systems, ranking engines and transactional Django APIs. I care about the full lifecycle: data, model behavior, deployment, API contracts and testing.</p>
        <p>I'm currently interested in agent orchestration, retrieval evaluation, MCP integrations and secure LLM applications, while continuing to strengthen my software engineering and core CS fundamentals.</p>
      </div>
    </section>
  );
}
