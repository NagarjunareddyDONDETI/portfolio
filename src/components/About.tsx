import {
  Bot,
  Code2,
  BrainCircuit,
  Wrench,
  Lightbulb,
  Rocket,
  GraduationCap,
  MapPin,
  CalendarDays,
} from "lucide-react";
import { profile } from "@/data/profile";
import Reveal from "@/components/Reveal";
import AmbientBackground from "@/components/AmbientBackground";

const enjoy = [
  { icon: Bot, label: "Generative & Agentic AI" },
  { icon: BrainCircuit, label: "Multi-Agent Systems" },
  { icon: Code2, label: "Full-Stack Web Dev" },
  { icon: Wrench, label: "MCP & RAG Tooling" },
  { icon: Lightbulb, label: "Problem Solving" },
  { icon: Rocket, label: "Building Projects" },
];

const stats = [
  { value: "2+", label: "Flagship Projects" },
  { value: "25+", label: "Technologies" },
  { value: "Top 5", label: "of 33 Teams" },
  { value: "Always", label: "Learning" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28">
      <AmbientBackground accent="indigo" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Reveal>
              <p className="font-mono-label mb-5 text-sm text-violet-300">
                {"//"} 01. About Me
              </p>
              <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
                More than just a <span className="text-gradient">developer</span>.
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-6 max-w-xl leading-relaxed text-white/60">
                {profile.aboutBio}
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-8 flex flex-wrap gap-4">
                <div className="glass-sm flex items-center gap-3 px-5 py-3">
                  <GraduationCap size={18} className="text-violet-400" />
                  <div>
                    <p className="text-sm font-semibold">B.Tech CSE (AI &amp; ML)</p>
                    <p className="text-xs text-white/50">
                      Sasi Institute of Technology &amp; Engineering
                    </p>
                  </div>
                </div>
                <div className="glass-sm flex items-center gap-3 px-5 py-3">
                  <MapPin size={18} className="text-violet-400" />
                  <div>
                    <p className="text-sm font-semibold">{profile.location}</p>
                    <p className="text-xs text-white/50">Based in India</p>
                  </div>
                </div>
                <div className="glass-sm flex items-center gap-3 px-5 py-3">
                  <CalendarDays size={18} className="text-violet-400" />
                  <div>
                    <p className="text-sm font-semibold">Class of 2027</p>
                    <p className="text-xs text-white/50">CGPA 7.4 / 10</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <p className="font-hand mt-10 text-4xl text-violet-300/80">
                &ldquo;Turning curiosity into meaningful technology.&rdquo;
              </p>
            </Reveal>
          </div>

          <div>
            <Reveal variant="3d" delay={150}>
              <div className="glass p-8">
                <h3 className="font-display mb-6 text-lg font-semibold">
                  What I Enjoy
                </h3>
                <ul className="space-y-4">
                  {enjoy.map(({ icon: Icon, label }) => (
                    <li
                      key={label}
                      className="glow-hover glass-sm flex items-center gap-4 rounded-xl p-4"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                        <Icon size={19} />
                      </span>
                      <span className="text-sm font-medium text-white/80">
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={200}>
          <div className="glass mt-16 grid grid-cols-2 gap-6 p-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl font-bold text-violet-300 animate-glow-breathe inline-block rounded-xl px-2">
                  {s.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/50">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
