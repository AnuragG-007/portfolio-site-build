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
    "slug": "waymark-travel",
    "title": "Waymark",
    "subtitle": "Constraint-aware trip planning",
    "category": "Agentic AI / backend systems",
    "description": "A travel planner that turns a destination, dates, interests, and budget into a day-by-day itinerary with comparable routes.",
    "stack": [
      "LangGraph",
      "MCP",
      "FastAPI",
      "PostgreSQL",
      "Next.js",
      "TypeScript"
    ],
    "github": "https://github.com/AnuragG-007/waymark-travel",
    "demo": "https://waymark-travel-woad.vercel.app/",
    "stats": [
      {
        "value": "6",
        "label": "LangGraph nodes"
      },
      {
        "value": "5",
        "label": "MCP tools"
      },
      {
        "value": "Up to 4",
        "label": "Itinerary options"
      }
    ],
    "pipeline": [
      {
        "title": "Research",
        "detail": "Collect sourced sights and forecast data. Rank known candidates using the traveler’s interests."
      },
      {
        "title": "Schedule",
        "detail": "Build a draft around the dates, opening hours, transfers, and estimated costs."
      },
      {
        "title": "Validate",
        "detail": "Check the itinerary and budget. Allow one budget-aware repair pass when the draft fails validation."
      },
      {
        "title": "Compare and save",
        "detail": "Find feasible alternatives and store trip revisions and workflow checkpoints in PostgreSQL."
      }
    ],
    "sections": [
      {
        "title": "Where the model fits",
        "paragraphs": [
          "FastAPI starts a FastMCP worker and connects over stdio. The tools return structured data for discovery, weather, scheduling, validation, and route comparison. Gemini or Groq can help rank sourced candidates. Python checks scheduling and budget constraints, and deterministic ordering is available without a model."
        ]
      },
      {
        "title": "Compare trade-offs within the same brief",
        "paragraphs": [
          "A bounded search looks for distinct options that trade off cost, coverage, pace, and local travel time. When the inputs allow it, the planner includes outbound and return travel. Users can replace a stop, review the revision, and reopen saved trips."
        ]
      },
      {
        "title": "Development benchmark",
        "paragraphs": [
          "The repository reports a historical local run of 20 sequential requests with 327 ms median latency and 479 ms p95. All 76 returned routes passed the tested constraints. The timing excluded startup, guide lookup, forecast calls, and live model calls."
        ]
      }
    ],
    "limitations": "Travel costs are estimates. Dated schedules, venue hours, availability, and booking prices should be confirmed with providers. The published latency figures describe the local benchmark."
  },
  {
    "slug": "sportvision-training",
    "title": "SportVision Model Training",
    "subtitle": "YOLO11 training, evaluation, and ONNX export",
    "category": "Computer vision / model development",
    "description": "The training pipeline behind SportVision AI uses separate models for football instance segmentation and Formula 1 car detection.",
    "stack": [
      "Python",
      "PyTorch",
      "Ultralytics",
      "YOLO11",
      "ONNX",
      "Kaggle"
    ],
    "github": "https://github.com/AnuragG-007/sportsvision-cv-training",
    "secondary": {
      "label": "Deployed inference app",
      "href": "https://open-cv-sports-analysis.vercel.app/"
    },
    "stats": [
      {
        "value": "94.69%",
        "label": "Football box mAP@50"
      },
      {
        "value": "80.17%",
        "label": "Football mask mAP@50"
      },
      {
        "value": "93.49%",
        "label": "F1 box mAP@50"
      }
    ],
    "pipeline": [
      {
        "title": "Prepare labels",
        "detail": "Use versioned Roboflow datasets with four football classes and ten Formula 1 team classes."
      },
      {
        "title": "Fine-tune",
        "detail": "Train YOLO11x-seg for 60 epochs and YOLO11l for 50 epochs with AdamW, augmentation, and mixed precision."
      },
      {
        "title": "Evaluate",
        "detail": "Inspect validation logs, curves, and confusion matrices, including box and mask quality."
      },
      {
        "title": "Export",
        "detail": "Reload the best checkpoints and export separate dynamic-shape FP32 ONNX models."
      }
    ],
    "sections": [
      {
        "title": "Two tasks, two model outputs",
        "paragraphs": [
          "Football needs boxes and pixel masks for players, goalkeepers, referees, and the ball. Formula 1 needs boxes and team labels for cars, so detection is sufficient. The companion app serves both outputs through ONNX Runtime, OpenCV, and FastAPI."
        ]
      },
      {
        "title": "What the validation results show",
        "paragraphs": [
          "The committed final-epoch CSVs show 45.62% football mask mAP@50–95 and 77.27% Formula 1 box mAP@50–95. The stricter overlap thresholds show a larger gap for mask boundaries than for Formula 1 boxes."
        ]
      }
    ],
    "limitations": "The figures come from final-epoch validation. An independent assessment on held-out matches and races, plus ONNX latency and memory benchmarks, would measure generalization and serving performance."
  },
  {
    "slug": "legalwork-research",
    "title": "LegalWork.AI Research",
    "subtitle": "Extractive baselines and domain-adapted transformers",
    "category": "NLP / model evaluation",
    "description": "A research archive for legal summarization that documents BillSum preprocessing, extractive baselines, resumed PEGASUS and LED fine-tuning, and evaluation protocols.",
    "stack": [
      "Python",
      "PyTorch",
      "Hugging Face",
      "PEGASUS",
      "Longformer LED",
      "BillSum"
    ],
    "github": "https://github.com/AnuragG-007/LegalWork-AI-Research",
    "secondary": {
      "label": "Evaluation notes",
      "href": "https://github.com/AnuragG-007/LegalWork-AI-Research/blob/main/docs/EVALUATION.md"
    },
    "stats": [
      {
        "value": "18,949",
        "label": "Processed BillSum training records"
      },
      {
        "value": "7",
        "label": "Extractive baselines"
      },
      {
        "value": "0.8861",
        "label": "PEGASUS BERTScore F1 on 500 documents"
      }
    ],
    "pipeline": [
      {
        "title": "Prepare",
        "detail": "Clean legislative text and preserve section boundaries, citation patterns, and document statistics."
      },
      {
        "title": "Compare baselines",
        "detail": "Measure term and graph-based sentence selection methods such as TF-IDF, TextRank, and LexRank."
      },
      {
        "title": "Resume training",
        "detail": "Use mixed precision, dynamic padding, and gradient accumulation to fine-tune PEGASUS and LED from earlier checkpoints."
      },
      {
        "title": "Evaluate",
        "detail": "Document standard and custom metrics with their sample sizes and reference-access constraints."
      }
    ],
    "sections": [
      {
        "title": "Long documents and context limits",
        "paragraphs": [
          "PEGASUS groups sentences into token-budgeted chunks. LED uses longer paragraph groups and overlapping windows for large sections. The supplied notebooks document resumed training stages. The research archive links the published checkpoints and companion application."
        ]
      },
      {
        "title": "Interpret the scores in context",
        "paragraphs": [
          "The LED evaluator reports 0.8896 BERTScore F1 on 1,000 documents, but it uses gold summaries to rank intermediate outputs. That result is reference-assisted. The PEGASUS evaluator uses a different sample size, and the extractive notebook’s custom overlap scores are distinct from standard ROUGE F1."
        ]
      }
    ],
    "limitations": "Judicial-model scores come from the academic report. The archive includes neither the judgment training notebook nor a reference-free head-to-head evaluation across all models."
  },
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
    secondary: { label: "Training repository", href: "https://github.com/AnuragG-007/sportsvision-cv-training" },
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
    subtitle: "Bookstore and rental marketplace",
    category: "Full-stack / backend systems",
    description: "A live bookstore where independent sellers offer the same inventory for purchase or rental. Customers can browse a sample catalog, check out, track orders, and request returns for sellers to confirm.",
    stack: ["Next.js", "TypeScript", "Django REST", "PostgreSQL", "JWT", "pytest", "Docker"],
    github: "https://github.com/AnuragG-007/bookly-store",
    demo: "https://bookly-store-omega.vercel.app/",
    secondary: { label: "Live API docs", href: "https://bookly-store-api.onrender.com/api/docs/" },
    stats: [{ value: "12", label: "Domain tables" }, { value: "5", label: "Backend domain apps" }, { value: "58", label: "Passing backend tests" }],
    pipeline: [
      { title: "Discover", detail: "Browse, search, and filter the catalog. Sign in or create an account and return to the book you were viewing." },
      { title: "Check out", detail: "Lock the cart and inventory, snapshot order details, and record payment due on delivery. A retry with the same key returns the original order." },
      { title: "Rent", detail: "Reserve a copy from the same stock, then track the rental fee and due date." },
      { title: "Confirm receipt", detail: "The customer requests a return. The seller or an administrator confirms receipt and restores one copy to inventory." },
    ],
    sections: [
      { title: "Shared inventory and checkout retries", paragraphs: ["A purchase and a rental draw from the same physical stock. Django uses transactions and PostgreSQL row locks to coordinate stock changes. Checkout records unit prices and shipping details so later listing edits preserve the original order."], bullets: ["Retry protection scopes the checkout key to the customer and returns the existing order.", "Seller stock edits compare the inventory count seen when the editor opened with the current count.", "The rental return request leaves stock unchanged until an authorized seller or administrator confirms receipt."] },
      { title: "Storefront and role-based workflows", paragraphs: ["The Next.js storefront has a responsive catalog with search, genre and availability filters, and individual book pages. Customers can view orders and rentals. Sellers manage prices, stock, and listing availability. Administrators review seller verification."], bullets: ["Five Django domain apps share twelve UUID-backed domain tables.", "JWT refresh rotation and blacklisting support account sessions. Django REST enforces role and record ownership checks."] },
      { title: "Deployment and verification", paragraphs: ["The live demo uses Vercel for Next.js, Render for Django REST, and Neon for PostgreSQL. The sample catalog supports an end-to-end walkthrough without needing a local setup.", "The project passed 58 backend tests and a Next.js production build. Chrome checks covered guest sign-in prompts, checkout, rental return confirmation, and inventory editing. The deployed guest flow was checked on mobile."] },
    ],
    limitations: "Checkout records payment due on delivery. Live fulfillment, online payments, dependency upgrades, and PostgreSQL contention testing remain before a commercial launch.",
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
