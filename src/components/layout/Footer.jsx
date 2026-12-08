import { ArrowUpRight, Command } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { profile } from "../../data/profile";
import { sections, useGoToSection } from "../../lib/nav";

export default function Footer() {
  const { setPaletteOpen } = useApp();
  const goTo = useGoToSection();
  const socials = [
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin },
    profile.github && { label: "GitHub", href: profile.github },
    { label: "Résumé", href: profile.resume },
  ].filter(Boolean);

  return (
    <footer className="relative overflow-hidden border-t border-line pt-20">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-3xl italic text-muted">{profile.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{profile.headline}</p>
            <button
              onClick={() => setPaletteOpen(true)}
              className="eyebrow mt-6 inline-flex items-center gap-2 hover:text-fg"
            >
              <Command size={12} /> Press Ctrl/⌘ K to explore
            </button>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow mb-4">Sections</p>
            <ul className="space-y-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <button onClick={() => goTo(s.id)} className="text-sm text-muted transition-colors hover:text-fg">
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-4">Elsewhere</p>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...(s.href.startsWith("http") || s.href.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-fg"
                  >
                    {s.label}
                    <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="container-x mt-20 flex flex-col items-center justify-between gap-2 border-t border-line py-6 text-xs text-faint sm:flex-row">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span>Designed &amp; built with React, Three.js &amp; GSAP.</span>
      </div>
    </footer>
  );
}
