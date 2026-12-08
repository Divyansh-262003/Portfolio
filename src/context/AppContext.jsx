import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createSfx } from "../lib/sfx";

gsap.registerPlugin(ScrollTrigger);

const AppContext = createContext(null);

const read = (key, fallback) => {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
};

export function AppProvider({ children }) {
  const reduced = useReducedMotion();
  const [theme, setTheme] = useState(() => read("theme", "dark"));
  const [sound, setSound] = useState(() => read("sound", "off") === "on");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const lenisRef = useRef(null);
  const sfxRef = useRef(null);

  /* Theme */
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#07070a" : "#f3f2ee");
    write("theme", theme);
  }, [theme]);
  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

  /* Sound (off by default; Web Audio is created only after the user turns it on) */
  useEffect(() => write("sound", sound ? "on" : "off"), [sound]);
  const play = useCallback(
    (type) => {
      if (!sound) return;
      if (!sfxRef.current) sfxRef.current = createSfx();
      sfxRef.current?.(type);
    },
    [sound]
  );
  const toggleSound = useCallback(() => {
    setSound((s) => {
      const next = !s;
      if (next) {
        if (!sfxRef.current) sfxRef.current = createSfx();
        sfxRef.current?.("on");
      }
      return next;
    });
  }, []);

  /* Smooth scroll (Lenis) synced with GSAP ScrollTrigger */
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  /* Pause smooth scroll while the command palette is open */
  useEffect(() => {
    if (!lenisRef.current) return;
    paletteOpen ? lenisRef.current.stop() : lenisRef.current.start();
  }, [paletteOpen]);

  const scrollTo = useCallback((target, opts = {}) => {
    const el = typeof target === "string" ? (target === "top" ? null : document.querySelector(target)) : target;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el ?? 0, { offset: -72, duration: 1.4, ...opts });
    } else {
      const behavior = reduced || opts.immediate ? "auto" : "smooth";
      if (el) el.scrollIntoView({ behavior });
      else window.scrollTo({ top: 0, behavior });
    }
  }, [reduced]);

  /* Global shortcut: Ctrl/Cmd + K */
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(
    () => ({
      theme, toggleTheme,
      sound, toggleSound, play,
      paletteOpen, setPaletteOpen,
      loaded, setLoaded,
      scrollTo, reduced: !!reduced,
    }),
    [theme, toggleTheme, sound, toggleSound, play, paletteOpen, loaded, scrollTo, reduced]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
