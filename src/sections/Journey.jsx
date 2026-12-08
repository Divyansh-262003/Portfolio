import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Briefcase, GraduationCap, Rocket } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import SectionHeading from "../components/ui/SectionHeading";
import { useApp } from "../context/AppContext";
import { journey } from "../data/profile";

gsap.registerPlugin(ScrollTrigger);

const typeMeta = {
  internship: { icon: Briefcase, label: "Internship" },
  project: { icon: Rocket, label: "Major project" },
  learning: { icon: Award, label: "Learning milestone" },
  education: { icon: GraduationCap, label: "Education" },
};

function Entry({ item, index }) {
  const { icon: Icon, label } = typeMeta[item.type] ?? typeMeta.project;
  const left = index % 2 === 0;
  return (
    <li className="relative grid items-start md:grid-cols-2 md:gap-16">
      {/* Node on the line */}
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        className="absolute left-0 top-6 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border border-line-strong bg-bg md:left-1/2"
        aria-hidden="true"
      >
        <Icon size={15} />
      </motion.span>

      <motion.div
        initial={{ opacity: 0, x: left ? -40 : 40, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`ml-10 md:ml-0 ${left ? "md:col-start-1 md:text-right" : "md:col-start-2"}`}
      >
        <div className="group rounded-3xl border border-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-line-strong md:p-8">
          <div className={`flex flex-wrap items-center gap-2 ${left ? "md:justify-end" : ""}`}>
            <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {label}
            </span>
            <span className="font-mono text-[11px] text-muted">{item.period}</span>
          </div>
          <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">{item.title}</h3>
          <p className="mt-1 text-sm text-accent">{item.org}</p>
          <ul className={`mt-4 space-y-1.5 text-sm leading-relaxed text-muted ${left ? "md:ml-auto" : ""}`}>
            {item.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </li>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const line = useRef(null);
  const { reduced } = useApp();

  // GSAP: the timeline line draws itself as you scroll through the section
  useLayoutEffect(() => {
    if (reduced) {
      gsap.set(line.current, { scaleY: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 65%", end: "bottom 65%", scrub: 0.6 },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="journey" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="05"
          label="Experience & journey"
          title="The path so far."
          intro="Internships, major projects and learning milestones — in the order they happened."
        />
        <div ref={ref} className="relative">
          <div className="absolute bottom-0 left-0 top-0 w-px bg-line md:left-1/2" aria-hidden="true" />
          <div
            ref={line}
            className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-accent via-fg to-accent-2 md:left-1/2"
            aria-hidden="true"
          />
          <ol className="space-y-10 md:space-y-16">
            {journey.map((item, i) => (
              <Entry key={item.title} item={item} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
