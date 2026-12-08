import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { profile } from "../../data/profile";

/** Intro screen with animated initials. Shown once per browser session. */
export default function Loader() {
  const { setLoaded, reduced } = useApp();
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem("intro-seen");
    } catch {
      return true;
    }
  });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!show) {
      setLoaded(true);
      return;
    }
    const duration = reduced ? 400 : 1700;
    const start = performance.now();
    let raf;
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setCount(Math.round(100 * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(step);
      else
        setTimeout(() => {
          try {
            sessionStorage.setItem("intro-seen", "1");
          } catch {
            /* ignore */
          }
          setShow(false);
          setLoaded(true);
        }, 250);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [show, reduced, setLoaded]);

  const letters = profile.initials.split("");

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-label="Loading portfolio"
        >
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--glow), transparent 65%)" }}
          />
          <div className="relative flex overflow-hidden">
            {letters.map((l, i) => (
              <motion.span
                key={i}
                className="text-metal font-display text-[clamp(5rem,18vw,11rem)] font-bold leading-none tracking-[-0.06em]"
                initial={{ y: "105%", rotate: 8 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 1, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {l}
              </motion.span>
            ))}
            <motion.span
              className="font-display text-[clamp(5rem,18vw,11rem)] font-bold leading-none text-accent"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 300, damping: 14 }}
            >
              .
            </motion.span>
          </div>
          <div className="mt-10 w-[min(280px,60vw)]">
            <div className="h-px w-full overflow-hidden bg-line">
              <div className="h-full bg-fg transition-[width] duration-75" style={{ width: `${count}%` }} />
            </div>
            <div className="eyebrow mt-3 flex justify-between">
              <span>{profile.name}</span>
              <span className="tabular-nums text-fg">{String(count).padStart(3, "0")}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
