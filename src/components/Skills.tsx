import {
  Languages,
  BrainCircuit,
  BarChart3,
  HardHat,
  Award,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { profile } from "@/data/profile";
import Reveal from "@/components/Reveal";
import AmbientBackground from "@/components/AmbientBackground";
import SkillBar from "./SkillBar";

const groups: { label: string; icon: LucideIcon; items: string[] }[] = [
  { label: "Languages", icon: Languages, items: profile.skills.languages },
  { label: "AI / LLM", icon: BrainCircuit, items: profile.skills.ai },
  { label: "ML / DL", icon: BarChart3, items: profile.skills.mldl },
  { label: "Data & Viz", icon: Wrench, items: profile.skills.data },
  { label: "Tools / Cloud", icon: HardHat, items: profile.skills.tools },
];

const bars = [
  { name: "Python", level: 90 },
  { name: "LangGraph", level: 85 },
  { name: "RAG & ChromaDB", level: 80 },
  { name: "TypeScript / React", level: 75 },
  { name: "FastAPI", level: 85 },
  { name: "MCP", level: 70 },
];

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-28">
      <AmbientBackground accent="blue" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="text-center">
            <span className="glass-sm mx-auto mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white/70">
              <Wrench size={14} className="text-violet-400" /> My Toolbox
            </span>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              Skills that build <span className="text-gradient">possibilities</span>.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.6fr]">
          {/* left: progress bars */}
          <Reveal variant="3d" delay={100}>
            <div className="glass p-7">
              <h3 className="font-display mb-6 text-lg font-semibold">
                What I reach for first
              </h3>
              <div className="space-y-5">
                {bars.map((b) => (
                  <SkillBar key={b.name} name={b.name} level={b.level} />
                ))}
              </div>
              <p className="font-hand mt-8 text-2xl text-violet-300/75 animate-neon-flicker">
                &ldquo;Better projects ahead — curiosity first.&rdquo;
              </p>
            </div>
          </Reveal>

          {/* right: grouped chips */}
          <div className="space-y-6">
            {groups.map((g, i) => (
              <Reveal key={g.label} variant="3d" delay={i * 90}>
                <div className="glass p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                      <g.icon size={17} />
                    </span>
                    <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/70">
                      {g.label}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <span
                        key={item}
                        className="glass-sm rounded-lg px-3 py-1.5 text-sm font-medium text-white/75 transition hover:border-violet-400/40 hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* certifications */}
        <Reveal delay={150}>
          <div className="mt-14">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <Award size={17} />
              </span>
              <h3 className="font-display text-lg font-semibold">
                Certifications &amp; Achievements
              </h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {profile.certifications.map((c) => (
                <div
                  key={c}
                  className="glass-sm glow-hover rounded-2xl p-5 text-sm leading-relaxed text-white/70"
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
