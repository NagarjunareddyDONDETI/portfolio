import { ArrowUpRight, Sparkles, Heart } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";

const quickLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#07031a]">
      <div className="noise-overlay opacity-40" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="mb-12 text-center">
          <span className="glass-sm inline-block rounded-full px-4 py-2 font-mono-label text-xs text-violet-300">
            {"//"} End of the journey
          </span>
          <h3 className="font-display mt-6 text-3xl font-bold">
            Thanks for{" "}
            <span className="text-gradient animate-neon-flicker">visiting</span>.
          </h3>
        </div>

        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold"
            >
              <span className="text-gradient">{profile.firstName}</span>
              <span className="text-violet-400">.</span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/45">
              {profile.title}. Building deterministic, multi-agent systems that
              explain what they do — and prove it.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="glass-sm flex h-10 w-10 items-center justify-center rounded-lg text-white/70 transition hover:text-white"
              >
                <GitHubIcon size={17} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="glass-sm flex h-10 w-10 items-center justify-center rounded-lg text-white/70 transition hover:text-white"
              >
                <LinkedInIcon size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="group flex items-center gap-1.5 text-sm text-white/55 transition hover:text-white"
                  >
                    <ArrowUpRight
                      size={13}
                      className="text-violet-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">
              Other Places
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-sm text-white/55 transition hover:text-white"
                >
                  <GitHubIcon size={14} className="text-white/40" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-sm text-white/55 transition hover:text-white"
                >
                  <LinkedInIcon size={14} className="text-white/40" /> LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">
              Let&apos;s Connect
            </h4>
            <a
              href="#contact"
              className="btn-gradient btn-glow inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
            >
              <Sparkles size={15} /> Send a Message
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-2 border-t border-white/10 pt-7 text-center">
          <p className="text-xs text-white/40">
            © 2026 {profile.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.25em] text-white/30">
            Ideas · Code · Impact
          </p>
          <p className="flex items-center gap-1 text-xs text-white/35">
            Made with <Heart size={12} className="fill-rose-500 text-rose-500" /> in
            India
          </p>
        </div>
      </div>
    </footer>
  );
}
