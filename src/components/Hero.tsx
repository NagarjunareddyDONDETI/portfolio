"use client";

import { Download, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import Reveal from "@/components/Reveal";
import AmbientBackground from "@/components/AmbientBackground";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <AmbientBackground accent="violet" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-36 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* left */}
          <div>
            <Reveal>
              <p className="font-mono-label mb-6 flex items-center gap-2 text-sm text-violet-300">
                <span className="text-white/40">
                  {"//"} Hello World
                </span>
                <span className="animate-blink inline-block h-4 w-[2px] bg-violet-400" />
              </p>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="font-display text-[clamp(3rem,9vw,6rem)] font-extrabold leading-[1.02] tracking-tight">
                <span className="text-gradient animate-gradient-pan">
                  {profile.firstName}
                </span>
                <br />
                <span className="text-3xl font-semibold text-white/80 sm:text-4xl">
                  {profile.title}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
                {profile.heroDescription}
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="btn-gradient btn-glow rounded-full px-7 py-3.5 text-sm font-semibold text-white"
                >
                  View My Work
                </a>
                <a
                  href={profile.resume}
                  download
                  className="glass-sm flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white/85 transition hover:border-violet-400/50 hover:text-white"
                >
                  <Download size={16} />
                  Download Resume
                </a>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-3">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="glass-sm flex h-12 w-12 items-center justify-center rounded-xl text-white/80 transition hover:border-violet-400/50 hover:text-white"
                  >
                    <GitHubIcon size={20} />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="glass-sm flex h-12 w-12 items-center justify-center rounded-xl text-white/80 transition hover:border-violet-400/50 hover:text-white"
                  >
                    <LinkedInIcon size={20} />
                  </a>
                </div>

                <div className="flex items-center gap-2 text-sm text-emerald-400">
                  <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Open to opportunities
                </div>

                <div className="flex items-center gap-1.5 text-sm text-white/50">
                  <MapPin size={15} />
                  {profile.location}
                </div>
              </div>
            </Reveal>
          </div>

          {/* right floating card */}
          <div className="hidden lg:block">
            <Reveal variant="3d" delay={250}>
              <div className="glass animate-float-slow ml-auto max-w-xs p-7">
                <p className="font-mono-label mb-4 text-xs text-violet-300">
                  {"//"} mindset
                </p>
                <p className="font-hand text-3xl leading-snug text-white/90">
                  Deterministic math. LLM explanations. Trust by construction.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    ["9", "agent pipeline"],
                    ["562", "tests passing"],
                    ["Top 5", "of 33 teams"],
                    ["MCP", "server shipped"],
                  ].map(([n, l]) => (
                    <div key={l} className="glass-sm p-3">
                      <p className="font-display text-xl font-bold text-violet-300">
                        {n}
                      </p>
                      <p className="text-[11px] text-white/50">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* scroll indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/25 p-1.5">
          <div className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-violet-400" />
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
          Scroll
        </span>
      </div>
    </section>
  );
}
