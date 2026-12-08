import { AnimatePresence, motion } from "framer-motion";
import { Boxes, Cloud, Code2, Database, LayoutGrid, Monitor, Orbit, Server, Wrench } from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { useApp } from "../context/AppContext";
import { skillCategories, skills } from "../data/profile";
import { hasWebGL, useFinePointer, useOnScreen } from "../lib/hooks";

const SkillsScene = lazy(() => import("../components/three/SkillsScene"));

const categoryIcons = { frontend: Monitor, backend: Server, database: Database, programming: Code2, tools: Wrench, cloud: Cloud };
const colors = Object.fromEntries(skillCategories.map((c) => [c.id, c.color]));
const labelOf = Object.fromEntries(skillCategories.map((c) => [c.id, c.label]));

function Details({ skill }) {
  const Icon = categoryIcons[skill?.category] ?? Boxes;
  return (
    <AnimatePresence mode="wait">
      {skill ? (
        <motion.div
          key={skill.name}
          initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
          transition={{ duration: 0.35 }}
          aria-live="polite"
        >
          <div className="flex items-center gap-2 text-xs" style={{ color: colors[skill.category] }}>
            <Icon size={14} />
            <span className="font-mono uppercase tracking-[0.14em]">{labelOf[skill.category]}</span>
          </div>
          <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight">{skill.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{skill.blurb}</p>
          {skill.usedIn.length > 0 && (
            <div className="mt-5">
              <p className="eyebrow mb-2 text-[10px]">Used in</p>
              <div className="flex flex-wrap gap-1.5">
                {skill.usedIn.map((u) => (
                  <span key={u} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">
                    {u}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Orbit size={22} className="text-muted" />
          <p className="mt-4 font-display text-2xl font-semibold tracking-tight">Explore the universe</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Hover or tap a technology to see how I use it. Drag to rotate, or filter by category.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function IndexView({ filter, active, setActive }) {
  const cats = skillCategories.filter((c) => filter === "all" || c.id === filter);
  return (
    <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {cats.map((c) => {
        const Icon = categoryIcons[c.id];
        return (
          <div key={c.id} className="bg-bg p-6">
            <p className="flex items-center gap-2 text-sm" style={{ color: c.color }}>
              <Icon size={15} /> {c.label}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills
                .filter((s) => s.category === c.id)
                .map((s) => (
                  <li key={s.name}>
                    <button
                      onMouseEnter={() => setActive(s)}
                      onFocus={() => setActive(s)}
                      onClick={() => setActive(s)}
                      className={`rounded-full border px-3 py-1.5 text-[13px] transition-colors ${
                        active?.name === s.name ? "border-fg text-fg" : "border-line text-muted hover:border-line-strong hover:text-fg"
                      }`}
                    >
                      {s.name}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export default function Skills() {
  const { reduced, theme, play } = useApp();
  const fine = useFinePointer();
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);
  const [hovering, setHovering] = useState(false);
  const [view, setView] = useState("universe");
  const [webgl, setWebgl] = useState(true);
  const stageRef = useRef(null);
  const labelRefs = useRef([]);
  const onScreen = useOnScreen(stageRef);

  useEffect(() => {
    const ok = hasWebGL();
    setWebgl(ok);
    if (!ok || reduced) setView("index");
  }, [reduced]);

  // Clear the selected skill if it's filtered out
  useEffect(() => {
    if (active && filter !== "all" && active.category !== filter) setActive(null);
  }, [filter, active]);

  const counts = useMemo(() => Object.fromEntries(skillCategories.map((c) => [c.id, skills.filter((s) => s.category === c.id).length])), []);

  return (
    <section id="skills" className="relative overflow-hidden py-28 md:py-40">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--glow), transparent 65%)" }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <SectionHeading
          index="02"
          label="Skills"
          title="A universe of tools I build with."
          intro="No percentage bars — just the technologies I work with, grouped by what they do and where I've used them."
        />

        <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
            {[{ id: "all", label: "All", color: "var(--fg)" }, ...skillCategories].map((c) => {
              const on = filter === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    play("click");
                    setFilter(c.id);
                  }}
                  aria-pressed={on}
                  className={`relative rounded-full border px-4 py-2 text-[13px] transition-colors ${
                    on ? "border-transparent text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg"
                  }`}
                >
                  {on && <motion.span layoutId="skill-filter" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative flex items-center gap-2">
                    {c.id !== "all" && <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />}
                    {c.label}
                    <span className={`font-mono text-[10px] ${on ? "text-bg/60" : "text-faint"}`}>
                      {c.id === "all" ? skills.length : counts[c.id]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          {webgl && !reduced && (
            <div className="flex rounded-full border border-line p-1" role="group" aria-label="Choose view">
              {[
                { id: "universe", label: "3D", icon: Orbit },
                { id: "index", label: "List", icon: LayoutGrid },
              ].map((v) => (
                <button
                  key={v.id}
                  onClick={() => setView(v.id)}
                  aria-pressed={view === v.id}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors ${
                    view === v.id ? "bg-surface-2 text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  <v.icon size={13} /> {v.label}
                </button>
              ))}
            </div>
          )}
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <Reveal ref={stageRef}>
            {view === "universe" ? (
              <div
                className="relative isolate h-[480px] overflow-hidden rounded-3xl border border-line bg-surface md:h-[580px]"
                data-cursor={fine ? "Drag" : undefined}
              >
                <Suspense fallback={<div className="grid h-full place-items-center text-sm text-muted">Loading universe…</div>}>
                  <SkillsScene
                    skills={skills}
                    labels={labelRefs}
                    filter={filter}
                    active={active?.name}
                    paused={hovering}
                    light={theme === "light"}
                    interactive={fine}
                    running={onScreen}
                  />
                </Suspense>
                {/* Labels positioned every frame by the 3D scene */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden" data-cursor={undefined}>
                  {skills.map((s, i) => {
                    const color = colors[s.category];
                    const on = active?.name === s.name;
                    const dimmed = filter !== "all" && s.category !== filter;
                    return (
                      <button
                        key={s.name}
                        ref={(el) => (labelRefs.current[i] = el)}
                        type="button"
                        tabIndex={dimmed ? -1 : 0}
                        onMouseEnter={() => {
                          play("hover");
                          setActive(s);
                          setHovering(true);
                        }}
                        onMouseLeave={() => setHovering(false)}
                        onFocus={() => {
                          setActive(s);
                          setHovering(true);
                        }}
                        onBlur={() => setHovering(false)}
                        onClick={() => setActive(s)}
                        aria-label={`${s.name} — show details`}
                        className="absolute left-0 top-0 flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-medium text-fg opacity-0 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 will-change-transform"
                        style={{
                          background: on ? `${color}33` : "var(--glass)",
                          borderColor: on ? color : "var(--line-strong)",
                          boxShadow: on ? `0 0 28px ${color}66` : "none",
                        }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
                        {s.name}
                      </button>
                    );
                  })}
                </div>
                <p className="eyebrow pointer-events-none absolute bottom-4 left-5 text-[10px]">
                  {fine ? "Drag to rotate · hover for details" : "Tap a skill for details"}
                </p>
              </div>
            ) : (
              <IndexView filter={filter} active={active} setActive={setActive} />
            )}
          </Reveal>

          <Reveal delay={0.1} className="glass h-fit rounded-3xl p-7 lg:sticky lg:top-28">
            <Details skill={active} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
