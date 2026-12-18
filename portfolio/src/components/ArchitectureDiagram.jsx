import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const TOPOLOGIES = {
  "software-architecture": {
    ariaLabel: "Backend software architecture data flow diagram",
    caption: "Select a node to inspect layer responsibilities",
    nodes: [
      { id: "api", layerIndex: 0, x: 16, y: 34, w: 128, h: 66, tag: "01", title: "API Gateway", sub: "Spring / FastAPI", color: "#60A5FA" },
      { id: "tx", layerIndex: 1, x: 194, y: 34, w: 128, h: 66, tag: "02", title: "Queue & DB", sub: "Postgres / Ledger", color: "#38BDF8" },
      { id: "sys", layerIndex: 2, x: 372, y: 34, w: 128, h: 66, tag: "03", title: "Storage Core", sub: "C / Hash / BST", color: "#4ADE80" },
    ],
    edges: [
      { id: "e1", d: "M144 67H194", from: "api", to: "tx", color: "#60A5FA" },
      { id: "e2", d: "M322 67H372", from: "tx", to: "sys", color: "#38BDF8" },
    ],
    lane: { label: "idempotency · retries · binary recovery", x: 16, y: 120, w: 484 },
  },
  "devops-cicd": {
    ariaLabel: "DevOps and CI/CD automated delivery pipeline diagram",
    caption: "Select a stage to inspect pipeline tooling",
    nodes: [
      { id: "env", layerIndex: 0, x: 16, y: 34, w: 128, h: 66, tag: "01", title: "Docker Runtime", sub: "Linux / Tunnels", color: "#60A5FA" },
      { id: "ci", layerIndex: 1, x: 194, y: 34, w: 128, h: 66, tag: "02", title: "CI Build", sub: "Actions / CMake", color: "#38BDF8" },
      { id: "sec", layerIndex: 2, x: 372, y: 34, w: 128, h: 66, tag: "03", title: "Verify & Profile", sub: "CodeQL / Qodana", color: "#4ADE80" },
    ],
    edges: [
      { id: "e1", d: "M144 67H194", from: "env", to: "ci", color: "#60A5FA" },
      { id: "e2", d: "M322 67H372", from: "ci", to: "sec", color: "#4ADE80" },
    ],
    lane: { label: "git push → build → codeql → blackfire", x: 16, y: 120, w: 484 },
  },
  smarttijara: {
    ariaLabel: "SmartTijara multi-service AI commerce architecture diagram",
    caption: "Hover or click a service to inspect SmartTijara request flow",
    nodes: [
      { id: "wh", x: 14, y: 24, w: 108, h: 62, tag: "INGRESS", title: "Webhooks", sub: "WA / IG", color: "#94A3B8", detail: "WhatsApp (Evolution API) & Instagram webhook payloads enter asynchronously." },
      { id: "gw", x: 150, y: 24, w: 108, h: 62, tag: "GATEWAY", title: "API Gateway", sub: "Retries", color: "#60A5FA", detail: "Isolates external latency, authenticates requests, and forwards to queues." },
      { id: "q", x: 286, y: 24, w: 108, h: 62, tag: "WORKER", title: "Queue Pool", sub: "Async Jobs", color: "#38BDF8", detail: "Background workers decouple webhook ACKs from Gemini AI inference." },
      { id: "ai", x: 422, y: 24, w: 112, h: 62, tag: "SERVICE", title: "FastAPI + AI", sub: "102-q Eval", color: "#4ADE80", detail: "FastAPI + Gemini service benchmarked on a fixed 102-query offline suite." },
    ],
    edges: [
      { id: "e1", d: "M122 55H150", from: "wh", to: "gw", color: "#60A5FA" },
      { id: "e2", d: "M258 55H286", from: "gw", to: "q", color: "#38BDF8" },
      { id: "e3", d: "M394 55H422", from: "q", to: "ai", color: "#4ADE80" },
      { id: "ci", d: "M204 86V118H478V86", from: "gw", to: "ai", color: "#4ADE80", slow: true },
    ],
    lane: { label: "CI/CD: GitHub Actions · CodeQL · Qodana · Docker Compose", x: 14, y: 126, w: 520 },
  },
  "in-memory-db": {
    ariaLabel: "Custom In-Memory Database Engine architecture diagram",
    caption: "Dual indexing, Undo/Redo stack, and binary persistence",
    nodes: [
      { id: "cli", x: 14, y: 26, w: 114, h: 62, tag: "WRITE", title: "C Engine API", sub: "CRUD / TX", color: "#60A5FA", detail: "Deterministic in-memory mutations with explicit Undo/Redo stack logging." },
      { id: "ht", x: 158, y: 26, w: 114, h: 62, tag: "INDEX 1", title: "Hash Table", sub: "O(1) lookup", color: "#38BDF8", detail: "Direct constant-time key resolution via bucket chaining." },
      { id: "bst", x: 302, y: 26, w: 114, h: 62, tag: "INDEX 2", title: "BST Index", sub: "O(log N)", color: "#60A5FA", detail: "Ordered record traversal and range queries synchronized on writes." },
      { id: "disk", x: 446, y: 26, w: 88, h: 62, tag: "I/O", title: ".bin File", sub: "Persist", color: "#4ADE80", detail: "Compact binary serialization directly in C for zero-parse recovery." },
    ],
    edges: [
      { id: "e1", d: "M128 57H158", from: "cli", to: "ht", color: "#60A5FA" },
      { id: "e2", d: "M272 57H302", from: "ht", to: "bst", color: "#38BDF8" },
      { id: "e3", d: "M416 57H446", from: "bst", to: "disk", color: "#4ADE80" },
    ],
    lane: { label: "CI: CMake · Automated Linux Regression Checks", x: 14, y: 120, w: 520 },
  },
  "e-wallet-backend": {
    ariaLabel: "E-Wallet Backend transactional ledger architecture diagram",
    caption: "Idempotency and double-entry ledger verification flow",
    nodes: [
      { id: "req", x: 14, y: 26, w: 114, h: 62, tag: "GUARD", title: "Idempotency", sub: "Key Check", color: "#60A5FA", detail: "Persists client request keys so network retries never double-charge." },
      { id: "val", x: 158, y: 26, w: 114, h: 62, tag: "RULES", title: "Validation", sub: "Precision", color: "#38BDF8", detail: "Boundary checks enforcing non-negative balances and valid transitions." },
      { id: "svc", x: 302, y: 26, w: 114, h: 62, tag: "DOMAIN", title: "Spring Boot", sub: "JPA / TX", color: "#60A5FA", detail: "Transactional debit/credit posting with explicit state invariants." },
      { id: "sql", x: 446, y: 26, w: 88, h: 62, tag: "LEDGER", title: "SQL Store", sub: "Audit Log", color: "#4ADE80", detail: "Normalized append-only ledger schema for clean reconciliation." },
    ],
    edges: [
      { id: "e1", d: "M128 57H158", from: "req", to: "val", color: "#60A5FA" },
      { id: "e2", d: "M272 57H302", from: "val", to: "svc", color: "#38BDF8" },
      { id: "e3", d: "M416 57H446", from: "svc", to: "sql", color: "#4ADE80" },
    ],
    lane: { label: "Invariant: Σ Debit = Σ Credit · Retry-safe ACID commits", x: 14, y: 120, w: 520 },
  },
  "turath-ai": {
    ariaLabel: "TURATH.ai fine-tuning and two-stage RAG architecture diagram",
    caption: "Parameter-efficient fine-tuning paired with two-stage retrieval",
    nodes: [
      { id: "data", x: 14, y: 26, w: 114, h: 62, tag: "CORPUS", title: "Hassani Data", sub: "Curated", color: "#94A3B8", detail: "Prepared cultural heritage corpus feeding both tuning and retrieval." },
      { id: "ft", x: 158, y: 26, w: 114, h: 62, tag: "MODEL", title: "LoRA / DoRA", sub: "LLaMA 3.1", color: "#60A5FA", detail: "Parameter-efficient fine-tuning executed via MLX & Hugging Face." },
      { id: "rag", x: 302, y: 26, w: 114, h: 62, tag: "RECALL", title: "ChromaDB", sub: "Re-Ranker", color: "#38BDF8", detail: "Stage 1 vector recall followed by a Stage 2 precision re-ranker pass." },
      { id: "api", x: 446, y: 26, w: 88, h: 62, tag: "SERVE", title: "FastAPI", sub: "Grounded", color: "#4ADE80", detail: "Decoupled API service grounding responses in curated sources." },
    ],
    edges: [
      { id: "e1", d: "M128 57H158", from: "data", to: "ft", color: "#60A5FA" },
      { id: "e2", d: "M272 57H302", from: "ft", to: "rag", color: "#38BDF8" },
      { id: "e3", d: "M416 57H446", from: "rag", to: "api", color: "#4ADE80" },
    ],
    lane: { label: "Decoupled embedding, vector recall & serving layers", x: 14, y: 120, w: 520 },
  },
  "decentralized-library": {
    ariaLabel: "Decentralized Library DApp Ethereum and IPFS architecture diagram",
    caption: "On-chain access rules paired with gas-minimal IPFS asset storage",
    nodes: [
      { id: "ui", x: 14, y: 26, w: 122, h: 62, tag: "CLIENT", title: "React + Web3", sub: "MetaMask", color: "#60A5FA", detail: "Wallet authentication signing lending and return transactions." },
      { id: "sol", x: 176, y: 26, w: 178, h: 62, tag: "CONTRACT", title: "Solidity Smart Contract", sub: "RBAC · 7-day Lending", color: "#38BDF8", detail: "Enforces roles, borrower reputation updates, and 7-day intervals." },
      { id: "ipfs", x: 394, y: 26, w: 140, h: 62, tag: "STORAGE", title: "IPFS Content Pin", sub: "CID On-Chain", color: "#4ADE80", detail: "Book covers stored off-chain with only content hashes on Ethereum." },
    ],
    edges: [
      { id: "e1", d: "M136 57H176", from: "ui", to: "sol", color: "#60A5FA" },
      { id: "e2", d: "M354 57H394", from: "sol", to: "ipfs", color: "#4ADE80" },
    ],
    lane: { label: "Verified with automated Truffle + Chai smart-contract tests", x: 14, y: 120, w: 520 },
  },
};

export default function ArchitectureDiagram({
  topologyKey,
  activeNodeIndex,
  onSelectNode,
  compact = false,
}) {
  const prefersReducedMotion = useReducedMotion();
  const topology = TOPOLOGIES[topologyKey];
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  if (!topology) return null;

  const width = compact ? 548 : 516;
  const height = compact ? 168 : 164;

  const activeNode =
    topology.nodes.find((n) => n.id === hoveredId) ||
    topology.nodes.find((n) => n.id === selectedId) ||
    (typeof activeNodeIndex === "number"
      ? topology.nodes.find((n) => n.layerIndex === activeNodeIndex)
      : null);

  const isEdgeHighlighted = (edge) => {
    if (!activeNode) return true;
    return edge.from === activeNode.id || edge.to === activeNode.id;
  };

  return (
    <div className="rounded-lg border border-hairline bg-canvas/75 p-3">
      <div className="mb-2 flex items-center justify-between gap-2 px-1">
        <span className="font-mono text-[10.5px] tracking-wide text-ink-muted">
          {topology.caption}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-success">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-success"
          />
          live flow
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        role="img"
        aria-label={topology.ariaLabel}
        className="h-auto w-full select-none"
      >
        {/* Subtle micro grid */}
        <defs>
          <pattern
            id={`diag-grid-${topologyKey}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 0H0V24"
              fill="none"
              stroke="#1E2530"
              strokeWidth="0.65"
              opacity="0.65"
            />
          </pattern>
        </defs>
        <rect
          width={width}
          height={height}
          rx="6"
          fill={`url(#diag-grid-${topologyKey})`}
        />

        {/* Flow connectors */}
        {topology.edges.map((edge) => {
          const active = isEdgeHighlighted(edge);
          return (
            <g key={edge.id}>
              <path
                d={edge.d}
                stroke="#2E3949"
                strokeWidth="1.6"
                fill="none"
                opacity={active ? 0.95 : 0.35}
              />
              <path
                d={edge.d}
                stroke={edge.color}
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                opacity={active ? 0.95 : 0.2}
                className={
                  edge.slow ? "svg-flow-line svg-flow-line-slow" : "svg-flow-line"
                }
              />
            </g>
          );
        })}

        {/* Bottom system lane */}
        <rect
          x={topology.lane.x}
          y={topology.lane.y}
          width={topology.lane.w}
          height="28"
          rx="6"
          fill="#10141A"
          stroke="#1E2530"
        />
        <text
          x={topology.lane.x + topology.lane.w / 2}
          y={topology.lane.y + 18}
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10.2"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          {topology.lane.label}
        </text>

        {/* Interactive Nodes */}
        {topology.nodes.map((node) => {
          const isHighlighted = activeNode?.id === node.id;
          return (
            <motion.g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={`${node.title} — ${node.sub}`}
              aria-pressed={isHighlighted}
              initial={false}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: isHighlighted ? -2.5 : 0 }
              }
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => {
                setHoveredId(node.id);
                if (typeof node.layerIndex === "number" && onSelectNode) {
                  onSelectNode(node.layerIndex);
                }
              }}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => {
                setHoveredId(node.id);
                if (typeof node.layerIndex === "number" && onSelectNode) {
                  onSelectNode(node.layerIndex);
                }
              }}
              onBlur={() => setHoveredId(null)}
              onClick={() => {
                setSelectedId((prev) => (prev === node.id ? null : node.id));
                if (typeof node.layerIndex === "number" && onSelectNode) {
                  onSelectNode(node.layerIndex);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId((prev) => (prev === node.id ? null : node.id));
                  if (typeof node.layerIndex === "number" && onSelectNode) {
                    onSelectNode(node.layerIndex);
                  }
                }
              }}
              className="cursor-pointer outline-none focus-visible:outline-accent"
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="8"
                fill={isHighlighted ? "#151B23" : "#10141A"}
                stroke={isHighlighted ? node.color : "#2E3949"}
                strokeWidth={isHighlighted ? 1.6 : 1}
              />
              <circle
                cx={node.x + 14}
                cy={node.y + 18}
                r="3"
                fill={node.color}
              />
              <text
                x={node.x + 23}
                y={node.y + 21}
                fill={node.color}
                fontSize="9"
                fontWeight="500"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
                letterSpacing="0.05em"
              >
                {node.tag}
              </text>
              <text
                x={node.x + 12}
                y={node.y + 39}
                fill="#F1F5F9"
                fontSize="11.5"
                fontWeight="600"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {node.title}
              </text>
              <text
                x={node.x + 12}
                y={node.y + 54}
                fill="#7C8EA3"
                fontSize="9.5"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {node.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {activeNode?.detail && (
        <p className="mt-2 border-t border-hairline/80 px-1 pt-2 font-mono text-[11px] leading-relaxed text-ink-secondary">
          <span className="text-accent">{activeNode.title}:</span>{" "}
          {activeNode.detail}
        </p>
      )}
    </div>
  );
}
