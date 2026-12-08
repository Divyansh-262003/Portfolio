import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Command, Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { useApp } from "../../context/AppContext";
import { sections, useGoToSection } from "../../lib/nav";

function IconButton({ label, onClick, children, pressed }) {
  const { play } = useApp();
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      onClick={() => {
        play("click");
        onClick();
      }}
      onMouseEnter={() => play("hover")}
      className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
    >
      {children}
    </button>
  );
}

export default function Navbar() {
  const { theme, toggleTheme, sound, toggleSound, setPaletteOpen, play, loaded } = useApp();
  const goTo = useGoToSection();
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [isMac, setIsMac] = useState(true);

  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)), []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > prev && y > 400 && !open);
  });

  /* Highlight the section currently in view */
  useEffect(() => {
    if (pathname !== "/") return setActiveId("");
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, loaded]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (id) => {
    setOpen(false);
    play("click");
    goTo(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: loaded && !hidden ? 0 : -100 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[100]"
      >
        <div className="container-x pt-4">
          <nav
            aria-label="Main"
            className={`flex h-14 items-center justify-between rounded-full px-3 pl-5 transition-all duration-500 ${
              scrolled || open ? "glass shadow-[var(--shadow)]" : "border border-transparent"
            }`}
          >
            {/* Spacer keeps the section links centred */}
            <div className="hidden w-[180px] lg:block" aria-hidden="true" />

            <ul className="hidden items-center gap-1 lg:flex">
              {sections.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => go(s.id)}
                    onMouseEnter={() => play("hover")}
                    className={`relative rounded-full px-4 py-2 text-[13px] transition-colors ${
                      activeId === s.id ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {activeId === s.id && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-surface-2" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    <span className="relative">{s.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="ml-auto flex items-center gap-1 lg:ml-0">
              <button
                onClick={() => setPaletteOpen(true)}
                onMouseEnter={() => play("hover")}
                className="mr-1 hidden h-9 items-center gap-2 rounded-full border border-line px-3 text-[12px] text-muted transition-colors hover:border-line-strong hover:text-fg sm:flex"
                aria-label="Open command palette"
              >
                <Command size={13} />
                <span className="font-mono">{isMac ? "⌘" : "Ctrl"} K</span>
              </button>
              <IconButton label={sound ? "Turn sound off" : "Turn sound on"} onClick={toggleSound} pressed={sound}>
                {sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </IconButton>
              <IconButton label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} onClick={toggleTheme}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                  </motion.span>
                </AnimatePresence>
              </IconButton>
              <button
                className="grid h-9 w-9 place-items-center rounded-full text-fg lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[95] bg-bg/95 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="container-x flex h-full flex-col justify-center gap-2">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button onClick={() => go(s.id)} className="flex items-baseline gap-4 py-2 font-display text-5xl font-semibold tracking-[-0.04em]">
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    {s.label}
                  </button>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8">
                <button
                  onClick={() => {
                    setOpen(false);
                    setPaletteOpen(true);
                  }}
                  className="eyebrow flex items-center gap-2"
                >
                  <Command size={12} /> Command palette
                </button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
