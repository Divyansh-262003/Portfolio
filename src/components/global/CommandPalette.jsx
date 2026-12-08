import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, Copy, CornerDownLeft, Download, FolderGit2, Hash, Mail, Moon, Search, Sun, Volume2, VolumeX,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useApp } from "../../context/AppContext";
import { profile, projects } from "../../data/profile";
import { sections, useGoToSection } from "../../lib/nav";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";

export default function CommandPalette() {
  const { paletteOpen, setPaletteOpen, theme, toggleTheme, sound, toggleSound, play } = useApp();
  const goTo = useGoToSection();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const lastFocus = useRef(null);

  const close = () => setPaletteOpen(false);

  const commands = useMemo(() => {
    const list = [
      ...sections.map((s) => ({ group: "Navigate", label: `Go to ${s.label}`, icon: Hash, run: () => goTo(s.id) })),
      ...projects.map((p) => ({ group: "Projects", label: p.title, icon: FolderGit2, run: () => navigate(`/projects/${p.slug}`) })),
      { group: "Actions", label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme", icon: theme === "dark" ? Sun : Moon, run: toggleTheme, keep: true },
      { group: "Actions", label: sound ? "Turn sound off" : "Turn sound on", icon: sound ? VolumeX : Volume2, run: toggleSound, keep: true },
      {
        group: "Actions", label: "Copy email address", icon: Copy, keep: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setToast("Email copied to clipboard");
          } catch {
            setToast(profile.email);
          }
        },
      },
      { group: "Actions", label: "Download résumé", icon: Download, run: () => window.open(profile.resume, "_blank") },
      { group: "Links", label: "Send an email", icon: Mail, run: () => (window.location.href = `mailto:${profile.email}`) },
      { group: "Links", label: "Open LinkedIn", icon: LinkedinIcon, run: () => window.open(profile.linkedin, "_blank", "noopener") },
    ];
    if (profile.github) list.push({ group: "Links", label: "Open GitHub", icon: GithubIcon, run: () => window.open(profile.github, "_blank", "noopener") });
    return list;
  }, [goTo, navigate, theme, toggleTheme, sound, toggleSound]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => `${c.label} ${c.group}`.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    if (paletteOpen) {
      play("open");
      lastFocus.current = document.activeElement;
      setQuery("");
      setToast("");
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      lastFocus.current?.focus?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paletteOpen]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const runCommand = (cmd) => {
    if (!cmd) return;
    play("click");
    cmd.run();
    if (!cmd.keep) close();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runCommand(filtered[active]);
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the palette
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          className="fixed inset-0 z-[160] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onKeyDown={onKeyDown}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={close} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="glass relative w-full max-w-xl overflow-hidden rounded-2xl shadow-[var(--shadow)]"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search size={18} className="text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                aria-controls="palette-list"
                aria-activedescendant={filtered[active] ? `cmd-${active}` : undefined}
                className="h-14 flex-1 bg-transparent text-[15px] text-fg outline-none placeholder:text-faint"
              />
              <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">ESC</kbd>
            </div>

            <ul id="palette-list" ref={listRef} role="listbox" className="max-h-[50vh] overflow-y-auto p-2" data-lenis-prevent>
              {filtered.length === 0 && <li className="px-4 py-10 text-center text-sm text-muted">No results for “{query}”</li>}
              {filtered.map((cmd, i) => {
                const header = cmd.group !== lastGroup ? cmd.group : null;
                lastGroup = cmd.group;
                const Icon = cmd.icon;
                return (
                  <li key={cmd.label} role="presentation">
                    {header && <div className="eyebrow px-3 pb-2 pt-3 text-[10px]">{header}</div>}
                    <div
                      id={`cmd-${i}`}
                      role="option"
                      aria-selected={i === active}
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={() => runCommand(cmd)}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                        i === active ? "bg-surface-2 text-fg" : "text-muted"
                      }`}
                    >
                      <Icon size={16} />
                      <span className="flex-1">{cmd.label}</span>
                      {i === active && <CornerDownLeft size={14} className="text-faint" />}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between border-t border-line px-5 py-3 text-[11px] text-faint">
              <span className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
              </span>
              <AnimatePresence mode="wait">
                {toast ? (
                  <motion.span key="t" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-fg" role="status">
                    {toast}
                  </motion.span>
                ) : (
                  <motion.span key="h" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1">
                    {profile.name} <ArrowRight size={11} /> portfolio
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
