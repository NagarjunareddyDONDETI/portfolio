"use client";

import { useState } from "react";
import {
  ExternalLink,
  Star,
  Wallet,
  Siren,
  BrainCircuit,
  Bot,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import Reveal from "@/components/Reveal";
import AmbientBackground from "@/components/AmbientBackground";

type Project = {
  name: string;
  tag: string;
  category: string;
  icon: typeof Wallet;
  featured?: boolean;
  description: string;
  points: string[];
  tech: string[];
};

const projects: Project[] = [
  {
    name: "AI Personal CFO",
    tag: "Multi-Agent / RAG",
    category: "ai",
    icon: Wallet,
    featured: true,
    description:
      "Multi-agent financial intelligence platform for PDF/CSV/XLSX statement analysis.",
    points: [
      "Generates a 0–100 health score, cashflow projections, debt-payoff plans, anomaly detection and what-if simulations.",
      "Voice Q&A powered by Groq Whisper; 9-agent debate with deterministic Decimal math and multi-provider LLM failover.",
    ],
    tech: [
      "Python",
      "LangGraph",
      "FastAPI",
      "React",
      "TypeScript",
      "ChromaDB",
      "MCP",
    ],
  },
  {
    name: "The Last-Minute Life Saver (RESCUE)",
    tag: "Agentic PWA",
    category: "ai",
    icon: Siren,
    description:
      "Autonomous AI productivity agent for deadline rescue planning.",
    points: [
      "5-phase agent loop with 0–100 urgency scoring, Eisenhower prioritization and a Panic Mode under 60 minutes to deadline.",
      "Gemini + offline-heuristic dual engine, voice task capture, micro-step decomposition and Google Calendar export.",
    ],
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind",
      "Three.js",
      "Gemini API",
      "Zustand",
    ],
  },
  {
    name: "RAG Finance Engine",
    tag: "Retrieval / MCP",
    category: "rag",
    icon: BrainCircuit,
    description:
      "The retrieval backbone inside AI Personal CFO, built for verified answers.",
    points: [
      "ChromaDB with all-MiniLM-L6-v2 embeddings (384-dim, top-k=3) over parsed statements.",
      "Guardrailed prompts ensure the LLM explains verified outputs only — it never calculates.",
    ],
    tech: ["ChromaDB", "MCP", "FastAPI", "Guardrails", "pytest"],
  },
  {
    name: "9-Agent LangGraph Debate",
    tag: "Multi-Agent",
    category: "agents",
    icon: Bot,
    description:
      "A structured debate of nine specialized agents that converge on one answer.",
    points: [
      "Deterministic Decimal math engine validates every numeric claim before it ships.",
      "Multi-provider LLM failover keeps the pipeline alive across providers.",
    ],
    tech: ["LangGraph", "Python", "Decimal", "LLM Failover"],
  },
];

const filters = [
  { key: "all", label: "All Projects" },
  { key: "ai", label: "AI / ML" },
  { key: "rag", label: "RAG / Tools" },
  { key: "agents", label: "Multi-Agent" },
];

export default function Projects() {
  const [active, setActive] = useState("all");
  const visible =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="relative overflow-hidden py-28">
      <AmbientBackground accent="indigo" />

      {/* decorative side text */}
      <div className="pointer-events-none absolute left-2 top-1/2 hidden -translate-y-1/2 -rotate-90 xl:block">
        <span className="font-display text-xs uppercase tracking-[0.5em] text-white/15">
          Ideas · Code · Impact
        </span>
      </div>
      <div className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 rotate-90 xl:block">
        <span className="font-display text-xs uppercase tracking-[0.5em] text-white/15">
          Build · Solve · Grow
        </span>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="text-center">
            <p className="font-mono-label mb-5 text-sm text-violet-300">
              {"//"} 03. Projects
            </p>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              Projects that solve <span className="text-gradient">real problems</span>.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div
            className="mt-10 flex flex-wrap justify-center gap-3"
            role="tablist"
          >
            {filters.map((f) => (
              <button
                key={f.key}
                role="tab"
                aria-selected={active === f.key}
                onClick={() => setActive(f.key)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  active === f.key
                    ? "btn-gradient text-white"
                    : "glass-sm text-white/60 hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((p, i) => (
            <Reveal
              key={p.name}
              variant="3d"
              delay={i * 90}
              className="h-full"
            >
              <article className="glass glow-hover relative flex h-full flex-col overflow-hidden rounded-3xl p-6">
                {p.featured && (
                  <span className="absolute right-5 top-5 flex items-center gap-1 rounded-full bg-violet-500/20 px-3 py-1 text-[11px] font-semibold text-violet-300">
                    <Star size={12} className="fill-violet-300" /> Featured
                  </span>
                )}

                <div className="flex h-40 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/25 via-indigo-600/15 to-transparent">
                  <p.icon
                    size={44}
                    className="text-violet-300 animate-glow-breathe rounded-xl p-3 bg-violet-500/10"
                  />
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/60">
                    {p.tag}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-xl font-semibold">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {p.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-xs leading-relaxed text-white/50">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                      {pt}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-violet-500/10 px-2 py-0.5 text-[11px] font-medium text-violet-300/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-4">
                  <a
                    href="#contact"
                    className="flex items-center gap-1.5 text-sm font-medium text-violet-300 transition hover:text-white"
                  >
                    <ExternalLink size={14} /> View Project
                  </a>
                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub repository"
                    className="ml-auto text-white/50 transition hover:text-white"
                  >
                    <GitHubIcon size={18} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
