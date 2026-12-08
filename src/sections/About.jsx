import { animate, AnimatePresence, motion, useInView } from "framer-motion";
import { Briefcase, Compass, Lightbulb, Route, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { useApp } from "../context/AppContext";
import { about, certifications, journey, projects, skills } from "../data/profile";

const ease = [0.22, 1, 0.36, 1];

/* Stats are computed from real data — nothing invented. */
const stats = [
  { value: projects.length, label: "Featured projects" },
  { value: skills.length, label: "Technologies" },
  { value: journey.filter((j) => j.type === "internship").length, label: "Internships" },
  { value: certifications.length, label: "Learning milestones", sub: "certifications" },
];

function Counter({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {String(n).padStart(2, "0")}
    </span>
  );
}

const tabs = [
  { id: "journey", label: "Journey", icon: Route },
  { id: "philosophy", label: "Philosophy", icon: Lightbulb },
  { id: "approach", label: "Approach", icon: Compass },
  { id: "interests", label: "Interests", icon: Sparkles },
];

function JourneyTab() {
  return (
    <ol className="relative space-y-6 border-l border-line pl-6">
      {journey.map((j, i) => (
        <motion.li
          key={j.title}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.07, duration: 0.6, ease }}
          className="relative"
        >
          <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-fg" />
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{j.period}</p>
          <p className="mt-1 font-medium">{j.title}</p>
          <p className="text-sm text-muted">{j.org}</p>
        </motion.li>
      ))}
    </ol>
  );
}

function PhilosophyTab() {
  return (
    <div className="grid gap-3">
      {about.philosophy.map((p, i) => (
        <motion.div
          key={p.title}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.6, ease }}
          className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
        >
          <p className="flex items-baseline gap-3 font-display text-lg font-semibold tracking-tight">
            <span className="font-mono text-xs text-muted">0{i + 1}</span>
            {p.title}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
        </motion.div>
      ))}
    </div>
  );
}

function ApproachTab() {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="relative grid grid-cols-4 gap-2">
        <div className="absolute left-[12.5%] right-[12.5%] top-5 h-px bg-line" aria-hidden="true" />
        <motion.div
          className="absolute left-[12.5%] top-5 h-px bg-fg"
          animate={{ width: `${(active / 3) * 75}%` }}
          transition={{ duration: 0.6, ease }}
          aria-hidden="true"
        />
        {about.approach.map((a, i) => (
          <button
            key={a.step}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            aria-pressed={active === i}
            className="relative flex flex-col items-center gap-3 text-center"
          >
            <span
              className={`grid h-10 w-10 place-items-center rounded-full border font-mono text-xs transition-all duration-500 ${
                i <= active ? "border-fg bg-fg text-bg" : "border-line-strong bg-bg text-muted"
              }`}
            >
              0{i + 1}
            </span>
            <span className={`text-sm transition-colors ${i === active ? "text-fg" : "text-muted"}`}>{a.step}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="mt-8 rounded-2xl border border-line bg-surface p-6 text-[15px] leading-relaxed text-muted"
        >
          <span className="mb-1 block font-display text-lg font-semibold text-fg">{about.approach[active].step}</span>
          {about.approach[active].text}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function InterestsTab() {
  const { play } = useApp();
  return (
    <div className="flex flex-wrap gap-2">
      {about.interests.map((t, i) => (
        <motion.span
          key={t}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.04, type: "spring", stiffness: 260, damping: 18 }}
          whileHover={{ y: -4, rotate: -2 }}
          onHoverStart={() => play("hover")}
          className="cursor-default rounded-full border border-line bg-surface px-4 py-2 text-sm transition-colors hover:border-line-strong"
        >
          {t}
        </motion.span>
      ))}
    </div>
  );
}

const panels = { journey: JourneyTab, philosophy: PhilosophyTab, approach: ApproachTab, interests: InterestsTab };

export default function About() {
  const [tab, setTab] = useState("journey");
  const { play } = useApp();
  const Panel = panels[tab];

  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading index="01" label="About" title="Engineering with intent, designing with care." />

        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <div>
            <Reveal className="text-[clamp(1.15rem,1.8vw,1.45rem)] leading-[1.55] text-muted">
              <span className="text-fg">{about.summary.split(".")[0]}.</span>
              {about.summary.slice(about.summary.indexOf(".") + 1)}
            </Reveal>

            <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className="bg-bg p-6 md:p-8">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-metal font-display text-5xl font-bold tracking-[-0.05em] md:text-6xl">
                    <Counter to={s.value} />
                  </dd>
                  <p className="mt-2 text-sm text-muted" aria-hidden="true">
                    {s.label}
                    {s.sub && <span className="block text-xs text-faint">{s.sub}</span>}
                  </p>
                </Reveal>
              ))}
            </dl>
          </div>

          <Reveal delay={0.1}>
            <div role="tablist" aria-label="About me" className="mb-8 flex flex-wrap gap-1 rounded-full border border-line p-1">
              {tabs.map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={active}
                    aria-controls={`about-panel-${t.id}`}
                    id={`about-tab-${t.id}`}
                    onClick={() => {
                      play("click");
                      setTab(t.id);
                    }}
                    className={`relative flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-2.5 text-[13px] transition-colors ${
                      active ? "text-bg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {active && (
                      <motion.span layoutId="about-tab" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    <Icon size={14} className="relative" />
                    <span className="relative">{t.label}</span>
                  </button>
                );
              })}
            </div>
            <div
              role="tabpanel"
              id={`about-panel-${tab}`}
              aria-labelledby={`about-tab-${tab}`}
              className="min-h-[420px]"
            >
              <AnimatePresence mode="wait">
                <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  <Panel />
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="mt-6 flex items-center gap-2 text-xs text-faint">
              <Briefcase size={12} /> Hover or tap the steps and tabs to explore.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
