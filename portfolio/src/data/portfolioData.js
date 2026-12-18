export const SITE_META = {
  name: "Ayoub Kaddioui",
  domain: "ayoubkaddioui.dev",
  location: "Oued Zem, Morocco",
  cvUrl: "/CV_final_DevOps.pdf",
  githubUrl: "https://github.com/ayoubkad",
  linkedinUrl: "https://www.linkedin.com/in/ayoubkaddioui",
};

export const CV_PREVIEWS = [
  {
    id: "en",
    lang: "EN",
    label: "English CV",
    format: "PDF Ready",
    preview: "/assets/cv-preview-en.webp",
    alt: "Stylized preview of Ayoub Kaddioui English DevOps and Platform Engineering resume",
    width: 600,
    height: 800,
    href: "/CV_final_DevOps.pdf",
    external: true,
    cta: "Open PDF",
  },
  {
    id: "fr",
    lang: "FR",
    label: "CV Français",
    format: "PDF Ready",
    preview: "/assets/cv-preview-fr.webp",
    alt: "Aperçu stylisé du CV français Génie Logiciel et DevOps d'Ayoub Kaddioui",
    width: 600,
    height: 800,
    href: "/CV_fr.pdf",
    external: true,
    cta: "Open PDF",
  },
];

// Assembled client-side to discourage trivial static-HTML scraping
export const CONTACT_PARTS = {
  emailUser: "contact",
  emailDomain: "ayoubkaddioui.dev",
  phoneSegments: ["+212", "6", "58", "95", "70", "78"],
};

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const EDUCATION = [
  {
    degree: "Ingénieur d'État — Computer Engineering",
    institution: "FST Errachidia",
    period: "2025 – 2028",
    note: "Élève-ingénieur d'État",
  },
  {
    degree: "B.Sc. in Software Engineering",
    institution: "FST Errachidia",
    period: "2024 – 2025",
    note: "PFE: Decentralized Library DApp",
  },
  {
    degree: "DEUST — MIP Track",
    institution: "FST Errachidia",
    period: "2023 – 2024",
    note: "Mathematics, Computer Science & Physics",
  },
];

export const LANGUAGES = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
  { name: "French", level: "Intermediate" },
];

export const APPROACH_TABS = [
  {
    id: "software-architecture",
    label: "Software Architecture",
    command: "arch --layer=backend --verify=invariants",
    summary:
      "Designing backend services, relational data models, and low-level storage components with explicit contracts and predictable failure modes.",
    layers: [
      {
        stage: "01",
        title: "Service & API Boundaries",
        detail:
          "Modular REST services in Java/Spring Boot and Python/FastAPI, paired with API gateways and background workers to isolate external webhook latency.",
        tools: ["Spring Boot", "FastAPI", "REST APIs", "API Gateway"],
      },
      {
        stage: "02",
        title: "Transactional Integrity",
        detail:
          "Relational schema design in PostgreSQL/Supabase with monetary validation, ledger modeling, and idempotency keys for safe request retries.",
        tools: ["PostgreSQL", "JPA/Hibernate", "Ledger Modeling", "Idempotency"],
      },
      {
        stage: "03",
        title: "Systems & Data Structures",
        detail:
          "Memory-conscious C storage internals combining hash tables, BST indexing, binary disk persistence, and deterministic undo/redo recovery.",
        tools: ["C / C++", "Hash Tables", "BST", "Binary I/O"],
      },
    ],
  },
  {
    id: "devops-cicd",
    label: "DevOps & CI/CD",
    command: "pipeline --check=build,security,profile",
    summary:
      "Treating delivery, static security verification, and runtime profiling as first-class parts of every software system I ship.",
    layers: [
      {
        stage: "01",
        title: "Reproducible Environments",
        detail:
          "Multi-service Docker containerization coordinating API gateways, AI services, and background workers cleanly on Linux hosts.",
        tools: ["Docker", "Linux", "Bash", "Cloudflare Tunnels"],
      },
      {
        stage: "02",
        title: "Automated CI & Builds",
        detail:
          "GitHub Actions workflows paired with CMake and automated regression suites so every push builds and verifies deterministically.",
        tools: ["GitHub Actions", "CMake", "Regression Checks", "Git"],
      },
      {
        stage: "03",
        title: "DevSecOps & Profiling",
        detail:
          "Automated CodeQL security scanning, Qodana static code analysis, and Blackfire profiling to surface bugs and performance bottlenecks early.",
        tools: ["CodeQL", "Qodana", "Blackfire", "Retry Handling"],
      },
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Backend & Full-Stack Engineering Intern",
    org: "AdoptAI — Helpdesk Project",
    // Replace with exact month range & duration (e.g., "Jul – Aug 2026" and "2 months")
    period: "2026",
    duration: "Engineering Internship",
    location: "Morocco",
    points: [
      "Collaborated on deployment and maintenance of Helpdesk, an incident-ticket management platform built with Spring Boot, React, and PostgreSQL/Supabase.",
      "Structured backend REST endpoints, relational database schemas, and service workflows supporting ticket tracking and resolution.",
    ],
    tags: ["Java", "Spring Boot", "React", "Supabase", "PostgreSQL", "REST APIs"],
  },
  {
    role: "HR Manager & Event Organizer",
    org: "Bisoft Engineering Club",
    period: "2025 – 2026",
    duration: "1 academic year",
    location: "FST Errachidia",
    points: [
      "Co-organized GitHub Copilot Dev Days and Global AI AgentCamp at FST Errachidia, coordinating technical operations and logistics for 400+ attendees per event.",
      "Competed in regional and national engineering hackathons: RallyIA (Merzouga), IBM AI Builders Challenge, and MIATHON'03 (UMP Oujda).",
    ],
    tags: ["FST Errachidia", "Technical Events", "Hackathons", "Team Coordination"],
  },
];

export const TECH_STACK = [
  {
    index: "01",
    category: "Software & Backend",
    focus: "Services, APIs, systems code, and product interfaces.",
    items: [
      { name: "Java / Spring Boot", note: "Backend services & JPA" },
      { name: "Python / FastAPI", note: "Async APIs & AI workers" },
      { name: "Go", note: "Systems & backend tooling" },
      { name: "C / C++", note: "Memory & storage internals" },
      { name: "REST APIs", note: "Contracts, webhooks, gateways" },
      { name: "React", note: "Component UI engineering" },
    ],
  },
  {
    index: "02",
    category: "DevOps & CI/CD",
    focus: "Containerization, automated verification, and profiling.",
    items: [
      { name: "Docker", note: "Multi-service containers" },
      { name: "GitHub Actions", note: "CI builds & test pipelines" },
      { name: "CodeQL", note: "Automated security scanning" },
      { name: "Qodana", note: "Static code quality checks" },
      { name: "Linux", note: "Runtime & shell environment" },
      { name: "Bash", note: "Workflow automation scripts" },
      { name: "Cloudflare Tunnels", note: "Ingress & webhooks" },
      { name: "Blackfire", note: "Runtime profiling" },
    ],
  },
  {
    index: "03",
    category: "Data & Systems",
    focus: "Relational modeling, retrieval stores, and CS foundations.",
    items: [
      { name: "PostgreSQL", note: "Relational persistence" },
      { name: "Supabase", note: "Managed Postgres" },
      { name: "ChromaDB", note: "Vector store & RAG" },
      { name: "SQL", note: "Schemas & queries" },
      { name: "Data Structures", note: "Hash tables & BSTs" },
      { name: "System Architecture", note: "Gateways & retries" },
    ],
  },
];

// `categories` is what the filter chips count. Software Engineering is only
// applied to backend/product work that is not already DevOps or Applied AI,
// so that chip is not a duplicate of All.
export const PROJECT_CATEGORIES = [
  "All",
  "Software Engineering",
  "DevOps & Systems",
  "Applied AI",
];

export const PROJECTS = [
  {
    id: "smarttijara",
    title: "SmartTijara",
    subtitle: "Dockerized Multi-Service AI Commerce Platform",
    period: "2026 – Present",
    primaryCategory: "DevOps & Systems",
    categories: ["DevOps & Systems", "Applied AI"],
    image: "/assets/project-smarttijara.webp",
    imageAlt:
      "SmartTijara multi-service architecture schematic showing WhatsApp and Instagram webhooks flowing through API Gateway, Worker Pool, FastAPI Gemini AI service, and DevSecOps CI pipeline",
    imageWidth: 1280,
    imageHeight: 720,
    summary:
      "Multi-service AI commerce platform combining FastAPI AI services, an API gateway, and background workers for WhatsApp and Instagram webhook integrations, with automated GitHub Actions CI, CodeQL, and Qodana checks.",
    tags: [
      "Docker",
      "FastAPI",
      "API Gateway",
      "GitHub Actions",
      "CodeQL",
      "Qodana",
      "Evolution API",
      "Gemini",
    ],
    github: "https://github.com/ayoubkad/SmartTijara",
    githubStatus: "public",
    architectureHighlights: [
      "Containerized multi-service environment separating the API gateway, FastAPI AI services, and background workers handling WhatsApp (Evolution API) and Instagram webhooks.",
      "Automated CI and DevSecOps checks in GitHub Actions running CodeQL security scanning and Qodana static code analysis on repository changes.",
      "Evaluated multilingual catalog retrieval against a fixed 102-query offline benchmark to measure retrieval accuracy systematically.",
    ],
    engineeringTradeoffs: [
      "Separated webhook ingress from AI processing via background workers and hardened inter-service retry handling so third-party messaging timeouts do not drop customer events.",
      "Standardized local and deployment runtimes through Docker Compose to eliminate drift across gateway, worker, and AI service dependencies.",
    ],
  },
  {
    id: "in-memory-db",
    title: "Custom In-Memory Database Engine",
    subtitle: "C Storage Engine with Binary Persistence & CI",
    period: "2025 – 2026",
    primaryCategory: "DevOps & Systems",
    categories: ["DevOps & Systems"],
    image: "/assets/project-in-memory-db.webp",
    imageAlt:
      "Custom In-Memory Database Engine diagram showing Hash Table O(1) lookup, Binary Search Tree O(log N) indexing, Undo/Redo stack, and binary disk serialization",
    imageWidth: 1280,
    imageHeight: 720,
    summary:
      "In-memory storage engine written in C implementing hash tables and binary search trees for O(1) to O(log N) operations, binary disk persistence, undo/redo recovery, and automated CMake + GitHub Actions CI.",
    tags: ["C", "CMake", "GitHub Actions", "Linux", "Hash Tables", "BST"],
    github: "https://github.com/ayoubkad/Mini-Database",
    githubStatus: "public",
    architectureHighlights: [
      "Dual in-memory indexing combining hash tables for constant-time key lookups with binary search trees for ordered record queries.",
      "Binary disk persistence format paired with an explicit Undo/Redo operation stack for deterministic state recovery.",
      "Repeatable CMake build pipeline integrated with GitHub Actions to run automated compilation and regression checks on Linux.",
    ],
    engineeringTradeoffs: [
      "Implemented binary serialization directly in C instead of text formats to minimize parse overhead and keep memory layout compact.",
      "Maintained both hash table and BST structures on write operations, accepting extra mutation bookkeeping in exchange for fast key lookup and sorted scans.",
    ],
  },
  {
    id: "e-wallet-backend",
    title: "E-Wallet Backend",
    subtitle: "Transaction & Ledger Modeling Service",
    period: "2026 – Present",
    primaryCategory: "Software Engineering",
    categories: ["Software Engineering"],
    image: "/assets/project-e-wallet-backend.webp",
    imageAlt:
      "E-Wallet Backend schematic displaying idempotency key guard, monetary validation, transactional commit flow, and append-only double-entry ledger table",
    imageWidth: 1280,
    imageHeight: 720,
    summary:
      "Account and transaction backend in Java and Spring Boot featuring strict monetary validation, relational ledger modeling, and idempotency patterns for reliable financial request processing.",
    tags: ["Java", "Spring Boot", "JPA/Hibernate", "REST APIs", "SQL"],
    github: null,
    githubStatus: "private",
    githubLabel: "Private repo (on request)",
    architectureHighlights: [
      "Structured account and transaction services in Spring Boot and JPA/Hibernate backed by normalized SQL ledger schemas.",
      "Boundary-level monetary validation enforcing precision, non-negative constraints, and valid state transitions before persistence.",
      "Idempotency patterns applied to transaction endpoints so retried network requests never duplicate financial movements.",
    ],
    engineeringTradeoffs: [
      "Modeled transfers through explicit ledger entries rather than mutable balance overwrites alone, prioritizing auditability and reconciliation accuracy.",
      "Accepted the storage overhead of persisting idempotency keys in order to make client retries safe under transient network failures.",
    ],
  },
  {
    id: "turath-ai",
    title: "TURATH.ai",
    subtitle: "LLM Fine-Tuning & Two-Stage RAG Pipeline",
    period: "2025 – 2026",
    primaryCategory: "Applied AI",
    categories: ["Applied AI"],
    collaboration: "Team project",
    image: "/assets/project-turath-ai.webp",
    imageAlt:
      "TURATH.ai pipeline schematic showing Hassani dataset curation, LoRA/DoRA fine-tuning of LLaMA 3.1 via MLX, ChromaDB recall, Stage 2 re-ranking, and FastAPI response",
    imageWidth: 1280,
    imageHeight: 720,
    summary:
      "Cultural heritage AI system preserving Hassani knowledge through dataset-preparation and LoRA/DoRA fine-tuning workflows for LLaMA 3.1, paired with two-stage ChromaDB retrieval and re-ranking services.",
    tags: ["Python", "LLaMA 3.1", "MLX", "FastAPI", "Hugging Face", "ChromaDB"],
    github: "https://github.com/yosayman/TURATH.ai",
    githubStatus: "public",
    architectureHighlights: [
      "Dataset-preparation pipeline and parameter-efficient LoRA/DoRA fine-tuning workflows for LLaMA 3.1 using MLX and Hugging Face tooling.",
      "Two-stage RAG architecture in Python/FastAPI pairing initial vector recall from ChromaDB with a secondary re-ranking pass.",
      "Decoupled embedding and retrieval services from the web interface so corpora and models can be iterated independently.",
    ],
    engineeringTradeoffs: [
      "Combined LoRA/DoRA fine-tuning with external RAG retrieval rather than relying on model weights alone, keeping compute tractable while grounding answers in curated sources.",
      "Added a second-stage re-ranker over raw cosine-similarity results, trading a modest latency increase for sharper context precision.",
    ],
  },
  {
    id: "decentralized-library",
    title: "Decentralized Library DApp",
    subtitle: "Ethereum Smart Contracts & IPFS Client (PFE)",
    period: "2024 – 2025",
    primaryCategory: "Software Engineering",
    categories: ["Software Engineering"],
    image: "/assets/project-decentralized-library.webp",
    imageAlt:
      "Decentralized Library DApp architecture showing React and Web3.js MetaMask client connected to Solidity smart contracts and IPFS content-addressed asset pinning",
    imageWidth: 1280,
    imageHeight: 720,
    summary:
      "Full-stack Ethereum decentralized library application (B.Sc. PFE) implementing role management, borrower reputation scoring, 7-day lending logic, MetaMask authentication, and IPFS asset hosting.",
    tags: ["React", "Solidity", "Ethereum", "Web3.js", "IPFS", "Truffle"],
    github: "https://github.com/ayoubkad/ApplicationeDcentraliser",
    githubStatus: "public",
    architectureHighlights: [
      "Solidity smart contracts enforcing role-based access, borrower reputation updates, and deterministic 7-day borrowing intervals.",
      "React and Web3.js client with MetaMask wallet authentication connected to contract state transitions.",
      "IPFS content-addressed storage for book covers paired with automated smart-contract verification using Truffle and Chai.",
    ],
    engineeringTradeoffs: [
      "Offloaded binary book cover assets to IPFS and stored only content hashes on-chain to keep gas costs minimal.",
      "Built automated Truffle and Chai test coverage around borrowing windows and role permissions because contract logic is immutable once deployed.",
    ],
  },
];
