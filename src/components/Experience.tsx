import { Briefcase, Building2, Trophy, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import AmbientBackground from "@/components/AmbientBackground";

const bullets = [
  "Led a 4-member team to build the AI Personal CFO, selected among the Top 5 Performing Teams out of 33.",
  "Built a 9-agent LangGraph debate system with a deterministic Decimal math engine — the LLM explains verified outputs, it never calculates.",
  "Implemented RAG with ChromaDB and all-MiniLM-L6-v2 embeddings, multi-provider LLM failover, an MCP server, and 562 pytest tests.",
];

const tech = [
  "Python",
  "LangGraph",
  "FastAPI",
  "ChromaDB",
  "MCP",
  "GitHub Actions",
];

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-28">
      <AmbientBackground accent="violet" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono-label mb-5 text-sm text-violet-300">
            {"//"} 02. Experience
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
            Where I&apos;ve <span className="text-gradient">shipped</span>.
          </h2>
        </Reveal>

        <div className="mt-12 space-y-6">
          <Reveal variant="3d" delay={120}>
            <div className="glass relative overflow-hidden p-8">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold">
                    Generative AI Intern — Team Leader
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-sm text-white/55">
                    <Building2 size={15} className="text-violet-400" />
                    Huebits Tech Pvt. Ltd.
                    <span className="text-white/30">·</span>
                    <MapPin size={14} className="text-white/40" />
                    Remote
                  </p>
                </div>
                <span className="glass-sm rounded-full px-4 py-1.5 text-xs font-medium text-white/70">
                  Jun 2026 – Jul 2026
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm leading-relaxed text-white/65">
                    <Trophy size={15} className="mt-0.5 shrink-0 text-violet-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="3d" delay={220}>
            <div className="glass flex items-center gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                <Briefcase size={20} />
              </span>
              <div>
                <p className="font-display text-sm font-semibold">
                  Open to Generative AI / Agentic AI internships
                </p>
                <p className="text-xs text-white/50">
                  Seeking teams where I can take multi-agent systems from
                  prototype to production.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
