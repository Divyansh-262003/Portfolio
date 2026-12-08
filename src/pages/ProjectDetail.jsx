import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link, useNavigate, useParams } from "react-router";
import Footer from "../components/layout/Footer";
import PageTransition from "../components/layout/PageTransition";
import ProjectArt from "../components/ui/ProjectArt";
import Reveal, { MaskText } from "../components/ui/Reveal";
import { profile, projects, skills } from "../data/profile";
import { useDocumentTitle } from "../lib/hooks";
import { useGoToSection } from "../lib/nav";
import { ProjectLinks } from "../sections/Projects";
import NotFound from "./NotFound";

const ease = [0.22, 1, 0.36, 1];

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  useDocumentTitle(project ? `${project.title} — ${profile.name}` : "Project not found");
  const goTo = useGoToSection();
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  if (!project) return <NotFound />;
  const next = projects[(index + 1) % projects.length];
  const stackDetails = project.stack.map((t) => ({ name: t, info: skills.find((s) => s.name === t)?.blurb }));

  return (
    <PageTransition label={project.title}>
      <main id="main">
        <section ref={heroRef} className="relative pt-32 md:pt-40">
          <div className="container-x">
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              onClick={() => goTo("work")}
              className="eyebrow group mb-10 inline-flex items-center gap-2 hover:text-fg"
            >
              <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-1" /> All projects
            </motion.button>

            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <div>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="eyebrow mb-5">
                  Case study · {String(index + 1).padStart(2, "0")}
                </motion.p>
                <MaskText
                  as="h1"
                  text={project.title}
                  animate
                  delay={0.75}
                  className="block font-display text-[clamp(2.8rem,8vw,7rem)] font-bold leading-[0.92] tracking-[-0.05em]"
                />
              </div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.8, ease }}
                className="text-lg leading-relaxed text-muted"
              >
                {project.subtitle}
              </motion.p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60, clipPath: "inset(10% 6% 0 6% round 28px)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0 0% round 28px)" }}
            transition={{ delay: 1, duration: 1.3, ease }}
            className="container-x mt-14"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] border border-line">
              <motion.div style={{ y: artY, scale: artScale }} className="absolute inset-[-6%]">
                <ProjectArt project={project} className="h-full w-full" />
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Meta */}
        <section className="container-x mt-16">
          <Reveal className={`grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 ${project.links.live || project.links.github ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {[
              { k: "Role", v: project.role },
              { k: "Timeline", v: project.date || "—" },
              { k: "Stack", v: project.stack.slice(0, 3).join(", ") + (project.stack.length > 3 ? "…" : "") },
              (project.links.live || project.links.github) && { k: "Links", v: <ProjectLinks project={project} /> },
            ].filter(Boolean).map((m) => (
              <div key={m.k} className="bg-bg p-6">
                <p className="eyebrow mb-3 text-[10px]">{m.k}</p>
                <div className="text-[15px]">{m.v}</div>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Story */}
        <section className="container-x grid gap-16 py-24 md:py-32 lg:grid-cols-[280px_1fr]">
          <Reveal className="eyebrow lg:sticky lg:top-32 lg:h-fit">Overview</Reveal>
          <div className="space-y-20">
            <Reveal>
              <p className="text-[clamp(1.3rem,2.4vw,2rem)] leading-[1.4] tracking-[-0.01em]">{project.description}</p>
            </Reveal>

            <Reveal>
              <h2 className="eyebrow mb-5">The problem</h2>
              <p className="text-lg leading-relaxed text-muted">{project.problem}</p>
            </Reveal>

            <div>
              <Reveal as="h2" className="eyebrow mb-6">Key features</Reveal>
              <ol className="grid gap-3 sm:grid-cols-2">
                {project.features.map((f, i) => (
                  <Reveal as="li" key={f} delay={i * 0.06} className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong">
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    <p className="mt-3 leading-relaxed">{f}</p>
                  </Reveal>
                ))}
              </ol>
            </div>

            <div>
              <Reveal as="h2" className="eyebrow mb-6">Tech stack</Reveal>
              <ul className="divide-y divide-line border-y border-line">
                {stackDetails.map((t, i) => (
                  <Reveal as="li" key={t.name} delay={i * 0.04} className="grid gap-2 py-5 sm:grid-cols-[200px_1fr]">
                    <span className="font-display text-lg font-semibold">{t.name}</span>
                    <span className="text-sm leading-relaxed text-muted">{t.info ?? "Part of the project's toolset."}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Next project */}
        <section className="border-t border-line">
          <Link
            to={`/projects/${next.slug}`}
            data-cursor="Next"
            className="container-x group flex flex-col gap-6 py-20 md:flex-row md:items-end md:justify-between md:py-28"
          >
            <div>
              <p className="eyebrow mb-4">Next project</p>
              <p className="font-display text-[clamp(2.4rem,7vw,6rem)] font-bold leading-none tracking-[-0.05em] text-muted transition-colors duration-500 group-hover:text-fg">
                {next.title}
              </p>
            </div>
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-500 group-hover:bg-fg group-hover:text-bg">
              <ArrowRight className="transition-transform duration-500 group-hover:-rotate-45" />
            </span>
          </Link>
        </section>
      </main>
      <Footer />
      <button className="sr-only" onClick={() => navigate("/")}>
        Back to home
      </button>
    </PageTransition>
  );
}
