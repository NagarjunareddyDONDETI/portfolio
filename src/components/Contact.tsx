"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import Reveal from "@/components/Reveal";
import AmbientBackground from "@/components/AmbientBackground";

const cards = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    sub: "Fastest response",
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone}`,
    sub: "Available for calls",
  },
  {
    icon: GitHubIcon,
    label: "GitHub",
    value: "github.com",
    href: profile.github,
    sub: "Open source & builds",
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "linkedin.com",
    href: profile.linkedin,
    sub: "Let's network",
  },
];

const subjects = [
  "Generative AI / Agentic AI Internship",
  "Collaboration",
  "Open Source Contribution",
  "Something else",
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = encodeURIComponent(
      `From: ${fd.get("name")}\nSubject: ${fd.get("subject")}\n\n${fd.get("message")}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      fd.get("subject") as string,
    )}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="relative overflow-hidden py-28">
      <AmbientBackground accent="violet" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2">
          {/* left */}
          <div>
            <Reveal>
              <p className="font-mono-label mb-5 text-sm text-violet-300">
                {"//"} 05. Contact
              </p>
              <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
                Let&apos;s build something{" "}
                <span className="text-gradient">amazing together</span>.
              </h2>
            </Reveal>

            <div className="mt-10 space-y-4">
              {cards.map((c, i) => (
                <Reveal key={c.label} variant="3d" delay={i * 80}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="glass-sm glow-hover flex items-center gap-4 rounded-2xl p-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                      <c.icon size={19} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between">
                        <span className="text-sm font-semibold">{c.label}</span>
                        <ArrowUpRight size={15} className="text-white/40" />
                      </span>
                      <span className="block truncate text-sm text-white/55">
                        {c.value}
                      </span>
                      <span className="block text-xs text-white/35">
                        {c.sub}
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal delay={300}>
              <p className="font-hand mt-10 text-4xl text-violet-300/80">
                &ldquo;Let&apos;s turn ideas into reality.&rdquo;
                <span className="ml-3 text-lg text-white/40">
                  — {profile.firstName}
                </span>
              </p>
            </Reveal>
          </div>

          {/* right: form */}
          <Reveal variant="3d" delay={150}>
            <form
              onSubmit={handleSubmit}
              className="glass p-8"
            >
              <h3 className="font-display text-xl font-semibold">
                I&apos;m all ears!
              </h3>
              <p className="mt-1 text-sm text-white/50">
                Drop a message and I&apos;ll get back to you.
              </p>

              <div className="mt-6 grid gap-4">
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Your name"
                  className="glass-sm rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-white/30 focus:border-violet-400/50"
                />
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="Your email"
                  className="glass-sm rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-white/30 focus:border-violet-400/50"
                />
                <select
                  required
                  name="subject"
                  defaultValue={subjects[0]}
                  className="glass-sm rounded-xl px-4 py-3 text-sm outline-none transition focus:border-violet-400/50 [&>option]:bg-[#0a051c]"
                >
                  {subjects.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="Your message"
                  className="glass-sm resize-none rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-white/30 focus:border-violet-400/50"
                />
              </div>

              <button
                type="submit"
                className="btn-gradient btn-glow mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white"
              >
                {sent ? "Opening mail app…" : "Send Message"}
                {!sent && <Send size={15} />}
              </button>

              <div className="mt-6">
                <p className="mb-3 text-xs uppercase tracking-wider text-white/40">
                  Other ways to connect
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-sm flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/75 transition hover:text-white"
                  >
                    <GitHubIcon size={15} /> GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-sm flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/75 transition hover:text-white"
                  >
                    <LinkedInIcon size={15} /> LinkedIn
                  </a>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
