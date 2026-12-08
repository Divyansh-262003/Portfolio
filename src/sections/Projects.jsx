import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router";
import { GithubIcon } from "../components/ui/BrandIcons";
import MagneticButton from "../components/ui/MagneticButton";
import ProjectArt from "../components/ui/ProjectArt";
import SectionHeading from "../components/ui/SectionHeading";
import { useApp } from "../context/AppContext";
import { projects } from "../data/profile";
import { useFinePointer, useMediaQuery } from "../lib/hooks";

export function ProjectLinks({ project, size = "sm" }) {
  // Buttons only appear for links that are filled in (see profile.js)
  const { live, github } = project.links;
  if (!live && !github) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {live && (
        <MagneticButton href={live} variant="ghost" size={size}>
          <ExternalLink size={14} /> Live Demo
        </MagneticButton>
      )}
      {github && (
        <MagneticButton href={github} variant="ghost" size={size}>
          <GithubIcon size={14} /> GitHub
        </MagneticButton>
      )}
    </div>
  );
}

function ProjectCard({ project, index, total, progress }) {
  const { play, reduced } = useApp();
  const fine = useFinePointer();
  const artRef = useRef(null);
  const stack = useMediaQuery("(min-width: 1024px) and (min-height: 700px)");

  // Cards scale down slightly as later cards stack over them
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  // Subtle 3D tilt on the preview
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const onMove = (e) => {
    if (!fine || reduced) return;
    const r = artRef.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div
      className={stack ? "sticky top-0 flex min-h-screen items-center py-24" : "py-4"}
      style={{ zIndex: index }}
    >
      <motion.article
        style={stack && !reduced ? { scale, y: index * 14 } : undefined}
        className="relative w-full origin-top overflow-hidden rounded-[28px] border border-line bg-bg-2 shadow-[var(--shadow)]"
        aria-labelledby={`project-${project.slug}`}
      >
        <div className="grid lg:grid-cols-[1.25fr_1fr]">
          <Link
            to={`/projects/${project.slug}`}
            ref={artRef}
            onMouseMove={onMove}
            onMouseLeave={reset}
            onMouseEnter={() => play("hover")}
            data-cursor="View"
            className="group relative block aspect-[16/11] overflow-hidden [perspective:1200px] lg:aspect-auto lg:min-h-[560px]"
            aria-label={`Open ${project.title} case study`}
          >
            <motion.div style={{ rotateX: rx, rotateY: ry }} className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-[1.04]">
              <ProjectArt project={project} className="h-full w-full" />
            </motion.div>
            <div className="absolute left-5 top-5 flex items-center gap-2">
              <span className="glass rounded-full px-3 py-1 font-mono text-[11px] text-fg">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              {project.date && <span className="glass rounded-full px-3 py-1 font-mono text-[11px] text-muted">{project.date}</span>}
            </div>
          </Link>

          <div className="flex flex-col p-7 md:p-10">
            <p className="eyebrow">{project.role}</p>
            <h3 id={`project-${project.slug}`} className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              {project.title}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{project.description}</p>

            <div className="mt-6 rounded-2xl border border-line bg-surface p-4">
              <p className="eyebrow mb-1.5 text-[10px]">Problem solved</p>
              <p className="text-sm leading-relaxed text-muted">{project.problem}</p>
            </div>

            <ul className="mt-6 space-y-2">
              {project.features.slice(0, 3).map((f) => (
                <li key={f} className="flex gap-3 text-sm text-muted">
                  <Check size={15} className="mt-0.5 shrink-0 text-accent" />
                  {f}
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
              {project.stack.map((t) => (
                <li key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
              <Link
                to={`/projects/${project.slug}`}
                onClick={() => play("click")}
                className="group/cs inline-flex h-9 items-center gap-2 rounded-full bg-fg px-4 text-[13px] font-medium text-bg transition-shadow hover:shadow-[0_20px_50px_-12px_var(--glow)]"
              >
                Case study <ArrowUpRight size={14} className="transition-transform group-hover/cs:-translate-y-0.5 group-hover/cs:translate-x-0.5" />
              </Link>
              <ProjectLinks project={project} />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="work" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Featured work"
          title="Selected projects, built end to end."
          intro="Click any project for the full case study — the problem, the approach and the details."
        />
        <div ref={ref} className="relative">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} total={projects.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
