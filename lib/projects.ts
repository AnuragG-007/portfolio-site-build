export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
  secondary?: { label: string; href: string };
  stats: { value: string; label: string }[];
  pipeline: { title: string; detail: string }[];
  sections: { title: string; paragraphs: string[]; bullets?: string[] }[];
  limitations: string;
};

export const projects: Project[] = [
  {
    slug: "steam-games-recommendation-engine",
    title: "Steam GameFinder",
    subtitle: "Agentic RAG & semantic recommendation engine",
    category: "Agentic AI / LLM security",
    description: "Intent-driven game discovery with hybrid retrieval, tool-calling chat, evidence verification and OWASP-aligned LLM defenses.",
    stack: ["Python", "FastAPI", "Pinecone", "E5 embeddings", "Groq", "GPT-OSS", "RAG"],
    github: "https://github.com/AnuragG-007/steam-games-search-recommend",
    demo: "https://steam-games-amg.vercel.app/",
    stats: [{ value: "5,000", label: "Indexed games" }, { value: "200", label: "Default candidate pool" }, { value: "1,024", label: "Embedding dimensions" }],
    pipeline: [
      { title: "Intent + embedding", detail: "GPT-OSS-assisted parsing in parallel with multilingual E5 query encoding." },
      { title: "Retrieve", detail: "Pinecone cosine similarity; retrieve 200 candidates by default." },
      { title: "Rank", detail: "Intent-specific weights, hard constraints, Bayesian quality and MMR diversity." },
      { title: "Agent + verify", detail: "Read-only tools, evidence ledger, bounded revision and filtered response." },
    ],
    sections: [
      { title: "The recommendation problem", paragraphs: ["Search queries such as “cozy farming games without multiplayer” express mechanics, budget and preferences rather than exact titles. I built a semantic candidate-generation and deterministic re-ranking pipeline instead of letting a language model invent recommendations."] },
      { title: "Ranking and retrieval engineering", paragraphs: ["The offline indexing pipeline curates up to 5,000 games and embeds passages using multilingual-e5-large (1,024 dimensions). Retrieval and intent parsing execute concurrently; the ranking service handles direct title, similar-game and discovery queries differently."], bullets: ["Weighted semantic, fuzzy title, tag, popularity and Bayesian-smoothed quality signals.", "Explicit exclusions and budget filters; duplicate and franchise caps; MMR reduces repetitive results.", "Cached embeddings and intent results, model fallbacks and deterministic heuristic parsing."] },
      { title: "Agentic RAG and grounding", paragraphs: ["A Python tool-calling agent can search the catalogue, retrieve a game, compare titles or optionally search the web. A per-request evidence ledger records tool results and numeric evidence. Draft checks flag unsupported claims, and the agent can revise within a bounded execution loop."], bullets: ["Code-built comparison tables rather than invented model statistics.", "Configurable Groq model fallbacks and plain RAG fallback.", "Optional web evidence via Tavily or Groq Compound; verification is best-effort."] },
      { title: "LLM security and API protection", paragraphs: ["The conversational path treats user history and retrieved material as untrusted and layers checks around tool execution and generated output. The request-level protections apply to both chat and recommendation routes."], bullets: ["Prompt injection detection, Unicode normalization, history role validation and optional Prompt Guard.", "Read-only tool allowlist, validated arguments, secret-pattern redaction, prompt-leak detection and safe output filtering.", "Rate limits, concurrent-request caps, request size limits and bounded agent execution."] },
    ],
    limitations: "The catalogue is a curated snapshot, not live Steam inventory. Verification cannot guarantee correctness, and security controls are an educational defense-in-depth implementation rather than a security audit. Internal ranking explanations and structured traces are not all exposed by the public response schemas.",
  },
  {
    slug: "sportvision-ai",
    title: "SportVision AI",
    subtitle: "Sports computer vision & analytics",
    category: "Computer vision",
    description: "YOLOv11 football instance segmentation and Formula 1 detection, deployed through a custom OpenCV and ONNX inference pipeline.",
    stack: ["PyTorch", "YOLOv11", "OpenCV", "ONNX Runtime", "FastAPI", "Next.js"],
    github: "https://github.com/AnuragG-007/openCV-Sports-Analysis",
    demo: "https://open-cv-sports-analysis.vercel.app/",
    stats: [{ value: "94.7%", label: "Football box mAP@50" }, { value: "80.2%", label: "Football mask mAP@50" }, { value: "93.5%", label: "F1 detection mAP@50" }],
    pipeline: [
      { title: "Upload", detail: "FastAPI receives an image or video and selects the sport mode." },
      { title: "Preprocess", detail: "OpenCV letterbox resize, BGR→RGB, normalization, NCHW tensors." },
      { title: "Infer", detail: "YOLOv11 ONNX sessions with CUDA/CPU provider selection." },
      { title: "Render", detail: "Confidence filtering, NMS, mask contours and structured results." },
    ],
    sections: [
      { title: "Two specialized vision models", paragraphs: ["I trained YOLOv11x-seg to segment football players, goalkeepers, referees and balls, and YOLOv11l to detect ten Formula 1 constructor classes. Training used 640-pixel inputs, AdamW and mixed precision; the checkpoints were exported to ONNX."] },
      { title: "Validation performance", paragraphs: ["The notebook reports football box precision 0.959, recall 0.920, mAP@50 0.947 and mAP@50:95 0.688. Football masks achieved precision 0.835, recall 0.803, mAP@50 0.802 and mAP@50:95 0.456. F1 detection reached precision and recall of 0.884, mAP@50 0.935 and mAP@50:95 0.773. These are validation-set results, not independent production benchmarks."] },
      { title: "Custom inference and rendering", paragraphs: ["The backend loads exported model sessions at startup. It handles raw ONNX tensor orientation, class confidence, cross-class IoU NMS, inverse letterbox coordinates and mask-prototype reconstruction rather than using a training framework at request time."], bullets: ["Image and video uploads, encoded annotated output, detection metadata and per-class counts.", "Video processing in a worker pool with frame sampling and a frame cap.", "Next.js dashboard for sport-specific result visualization."] },
    ],
    limitations: "The video pipeline accumulates detections across sampled frames rather than tracking unique objects. Independent benchmark footage, latency evaluation and temporal tracking are next steps.",
  },
  {
    slug: "bookhub",
    title: "BookHub",
    subtitle: "Multi-role bookstore & rental marketplace",
    category: "Backend / system design",
    description: "A Django REST marketplace with transactional shared inventory, JWT authorization, normalized relational models and tested purchase/rental workflows.",
    stack: ["Python", "Django REST", "PostgreSQL", "JWT", "pytest", "Docker", "Next.js"],
    github: "https://github.com/AnuragG-007/bookly-store",
    stats: [{ value: "12", label: "Domain tables" }, { value: "5", label: "Backend domain apps" }, { value: "54", label: "Backend test cases" }],
    pipeline: [
      { title: "Authenticate", detail: "Email accounts, JWT access/refresh, roles and ownership checks." },
      { title: "Validate", detail: "DRF serializer validation for catalog, cart and order requests." },
      { title: "Transact", detail: "Atomic checkout and rental workflows with PostgreSQL row locks." },
      { title: "Persist", detail: "Update inventory and preserve order price and shipping snapshots." },
    ],
    sections: [
      { title: "The shared-inventory problem", paragraphs: ["Buying and renting a title both compete for the same inventory. The backend uses domain services to coordinate inventory changes while keeping purchase-time monetary and shipping information stable."], bullets: ["Atomic checkout: lock the cart and related stock, validate availability, create order snapshots, decrement inventory and clear cart entries.", "Rental creation locks the book; returns restore stock and reject repeated returns.", "PostgreSQL provides the row-lock semantics; SQLite is supported for local functional development."] },
      { title: "Modular backend architecture", paragraphs: ["Five domain apps separate users, books, cart, orders and rentals. Twelve UUID-backed domain tables model seller profiles, catalog metadata, cart lines, order lines and rental state."], bullets: ["Django ORM with relational constraints, eager loading and migrations.", "Search, filtering, sorting, seller listing management and administrator seller approval.", "JWT refresh rotation/blacklisting, role-based permissions and record ownership checks."] },
      { title: "API and test strategy", paragraphs: ["The repository contains 54 backend test cases covering authentication, seller administration, catalog operations, cart, checkout and rental behavior. OpenAPI documentation and Docker Compose simplify local development with PostgreSQL."] },
    ],
    limitations: "Payments are simulated. Some frontend contracts still need alignment with the API, and concurrent last-copy behavior needs dedicated PostgreSQL contention tests. No public live demo is linked.",
  },
  {
    slug: "legal-led-summarization",
    title: "LegalWork.AI",
    subtitle: "Domain-specific long-document summarization",
    category: "NLP / transformer inference",
    description: "A legal NLP system routing bills and court judgments to specialized PEGASUS and LED checkpoints, with file extraction and hierarchical inference.",
    stack: ["PyTorch", "Transformers", "PEGASUS", "LED", "FastAPI", "Next.js"],
    github: "https://github.com/AnuragG-007/nlp-legal-document-summarizer",
    demo: "https://legalsum.vercel.app/",
    secondary: { label: "Backend repository", href: "https://github.com/AnuragG-007/legal-doc-summarizer-backend" },
    stats: [{ value: "3", label: "Specialized checkpoints" }, { value: "3,000", label: "Bill routing token threshold" }, { value: "PDF / DOCX", label: "File inputs (+ TXT)" }],
    pipeline: [
      { title: "Extract", detail: "Text input or PDF, DOCX and TXT content extraction." },
      { title: "Route", detail: "Document type and token count select PEGASUS or LED." },
      { title: "Summarize", detail: "Sentence or adaptive chunks; global attention for LED." },
      { title: "Consolidate", detail: "Intermediate summary ranking and final generation." },
    ],
    sections: [
      { title: "Long-document NLP", paragraphs: ["Legal text contains long-range dependencies and domain-specific vocabulary. I worked with domain-specialized transformer checkpoints for US legislative bills and Indian court judgments, rather than relying on a general-purpose summarizer."] },
      { title: "Inference strategy", paragraphs: ["Bills shorter than 3,000 PEGASUS tokens take the PEGASUS route; longer bills use Legal LED BillSum. Court judgments take a separate LED checkpoint. The LED path ranks intermediate summaries by ROUGE-L overlap and consolidates selected summaries using a final generation pass."], bullets: ["Sentence-aware PEGASUS chunking and conditional second-pass compression.", "LED global attention, adaptive chunks and constrained beam search.", "PDF extraction with pdfplumber, DOCX extraction with python-docx, and cleanup of temporary files."] },
      { title: "Model and frontend integration", paragraphs: ["A FastAPI service loads checkpoints from Hugging Face, exposes JSON and multipart endpoints, and returns the summary plus the model identifier. The Next.js interface provides document-type selection, file upload, pasted input and response states."] },
    ],
    limitations: "Summaries can omit or misstate legal provisions. The current implementation has truncation and paragraph-boundary constraints; scanned PDFs require OCR not presently implemented. Verify against the original text.",
  },
  {
    slug: "stock-timeseries-analysis",
    title: "QuantMind Alpha",
    subtitle: "Financial time-series forecasting dashboard",
    category: "Deep learning / time series",
    description: "An LSTM/BiLSTM forecasting experiment connected to a FastAPI inference service and an interactive multi-day analytics dashboard.",
    stack: ["TensorFlow", "Keras", "LSTM / BiLSTM", "FastAPI", "Next.js", "Recharts"],
    github: "https://github.com/AnuragG-007/LSTM-financial-dashboard-build",
    demo: "https://stock-pred-lstm.vercel.app/",
    stats: [{ value: "12,041", label: "Normalized sequences" }, { value: "10", label: "Tickers in training data" }, { value: "1–7 days", label: "Forecast horizon" }],
    pipeline: [
      { title: "Market data", detail: "Five years of historical daily observations across ten tickers." },
      { title: "Sequence modeling", detail: "60-day windows, engineered indicators, BiLSTM/LSTM training." },
      { title: "Serve", detail: "FastAPI price-history, prediction and forecast endpoints." },
      { title: "Visualize", detail: "Recharts price series, RSI/MACD and hypothetical scenarios." },
    ],
    sections: [
      { title: "Temporal ML research", paragraphs: ["The training project used 12,041 normalized 60-day sequences across ten tickers from five years of daily market data, with engineered RSI, MACD, moving-average and volume features. I experimented with stacked BiLSTM/LSTM models, dropout, Huber loss and validation-based early stopping."] },
      { title: "Inference and visual analytics", paragraphs: ["The frontend consumes an external FastAPI inference service. Users can select a ticker, request one to seven days of forecast data, and compare projected and historical series with technical indicators."], bullets: ["Prediction, price-history and forecast endpoint integration.", "RSI (14 periods) and MACD (12/26 EMA difference) computed on historical data in the client.", "Hypothetical outcome calculations based on forecasts; no trade execution."] },
    ],
    limitations: "The linked repository contains the frontend and API contracts, not the external training artifacts or Python inference service. Training figures come from my project records; forecast performance and calibrated uncertainty are not established here. For educational research only.",
  },
];

export function getProject(slug: string): Project {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error("Unknown project: " + slug);
  return project;
}
