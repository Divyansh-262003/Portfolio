import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import MagneticButton from "../components/ui/MagneticButton";
import { useApp } from "../context/AppContext";
import { profile } from "../data/profile";
import { hasWebGL, useOnScreen } from "../lib/hooks";
import { useGoToSection } from "../lib/nav";

const HeroScene = lazy(() => import("../components/three/HeroScene"));
const ease = [0.22, 1, 0.36, 1];

function AnimatedName({ text, play }) {
  return (
    <span className="inline-flex flex-wrap" aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em]">
          <motion.span
            className="text-metal inline-block pr-[0.04em]"
            initial={{ y: "110%", rotate: 6, filter: "blur(8px)" }}
            animate={play ? { y: "0%", rotate: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1.1, delay: 0.1 + i * 0.035, ease }}
          >
            {ch === " " ? " " : ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function Availability() {
  const { open, label, busyLabel } = profile.availability;
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    fmt();
    const t = setInterval(fmt, 30_000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="glass inline-flex items-center gap-3 rounded-full py-1.5 pl-3 pr-4 text-[12px]">
      <span className="relative flex h-2 w-2">
        <span className={`absolute inline-flex h-full w-full rounded-full ${open ? "bg-emerald-400" : "bg-amber-400"} motion-safe:animate-[ping-soft_1.8s_cubic-bezier(0,0,.2,1)_infinite]`} />
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-emerald-400" : "bg-amber-400"}`} />
      </span>
      <span className="text-fg">{open ? label : busyLabel}</span>
      {time && <span className="hidden border-l border-line pl-3 font-mono text-muted sm:inline">{time} local</span>}
    </div>
  );
}

export default function Hero() {
  const { loaded, theme, reduced } = useApp();
  const goTo = useGoToSection();
  const ref = useRef(null);
  const onScreen = useOnScreen(ref);
  const [webgl, setWebgl] = useState(false);
  useEffect(() => setWebgl(hasWebGL()), []);

  /* Mouse-following ambient light */
  const mx = useMotionValue(70);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, var(--glow), transparent 60%)`;
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

  /* Content drifts up and fades as you scroll away */
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const lines = ["Building digital", "experiences that", "matter."];

  return (
    <section
      ref={ref}
      id="top"
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-[12vh] pt-32 md:items-center md:pb-0"
      aria-label="Introduction"
    >
      {/* Background layers */}
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage: "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage: "radial-gradient(ellipse 70% 60% at 65% 45%, #000 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 65% 45%, #000 20%, transparent 75%)",
          }}
        />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
        <motion.div className="absolute inset-0" style={{ scale: sceneScale }}>
          {webgl && !reduced ? (
            <Suspense fallback={null}>
              <motion.div
                className="h-full w-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: loaded ? 1 : 0 }}
                transition={{ duration: 2, delay: 0.3 }}
              >
                <HeroScene active={onScreen} theme={theme} />
              </motion.div>
            </Suspense>
          ) : (
            <div
              className="absolute right-[8%] top-1/2 aspect-square w-[min(46vw,520px)] -translate-y-1/2 rounded-full"
              style={{ background: "radial-gradient(circle at 35% 30%, var(--fg), var(--accent) 25%, var(--bg-2) 70%)", opacity: 0.35, filter: "blur(2px)" }}
            />
          )}
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      {/* Content */}
      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container-x relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mb-8 flex flex-wrap items-center gap-4"
        >
          <Availability />
        </motion.div>

        <p className="font-serif text-[clamp(2.4rem,6vw,5.2rem)] italic leading-none tracking-[-0.02em]">
          <AnimatedName text={profile.name} play={loaded} />
        </p>

        <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(2.6rem,7.4vw,7.2rem)] font-bold uppercase leading-[0.9] tracking-[-0.05em]">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${i === lines.length - 1 ? "text-metal" : ""}`}
                initial={{ y: "105%" }}
                animate={loaded ? { y: "0%" } : {}}
                transition={{ duration: 1.1, delay: 0.55 + i * 0.12, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1.05, ease }}
          className="mt-8 max-w-2xl"
        >
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
            {profile.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {i > 0 && <span className="hidden h-3 w-px bg-line-strong sm:block" aria-hidden="true" />}
                {r}
              </span>
            ))}
          </p>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted md:text-base">{profile.intro}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1.2, ease }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <MagneticButton onClick={() => goTo("work")} size="lg">
            Explore My Work
            <ArrowDownRight size={17} className="transition-transform duration-300 group-hover:rotate-[-45deg]" />
          </MagneticButton>
          <MagneticButton onClick={() => goTo("contact")} variant="ghost" size="lg">
            Let's Connect
            <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => goTo("about")}
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        aria-label="Scroll to About section"
      >
        <span className="eyebrow text-[10px]">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-line">
          <span className="absolute left-0 top-0 h-1/3 w-px bg-fg motion-safe:animate-[scroll-dot_1.8s_cubic-bezier(.65,0,.35,1)_infinite]" />
        </span>
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 1.8, duration: 1 }}
        className="eyebrow absolute bottom-8 right-[clamp(20px,4vw,48px)] z-10 hidden text-[10px] md:block"
        aria-hidden="true"
      >
        Portfolio — {new Date().getFullYear()}
      </motion.div>
    </section>
  );
}
