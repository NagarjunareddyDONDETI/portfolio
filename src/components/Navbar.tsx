"use client";

import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";

const links = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "opacity-100 translate-y-0"
          : "opacity-90 translate-y-0"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 transition-all duration-500 ${
          scrolled
            ? "glass-sm mt-2 sm:mt-4 rounded-2xl"
            : "sm:bg-transparent"
        }`}
      >
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight"
        >
          <span className="text-gradient">Nagarjuna</span>
          <span className="text-violet-400">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link text-sm font-medium text-white/65"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="btn-gradient btn-glow inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Sparkles size={15} />
            Let&apos;s Connect
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="glass-sm flex h-11 w-11 items-center justify-center rounded-xl text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="glass-sm mx-4 rounded-2xl p-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-gradient mt-2 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
            >
              <Sparkles size={15} /> Let&apos;s Connect
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
