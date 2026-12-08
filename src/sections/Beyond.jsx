import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Lightbulb, Plus, Puzzle, Telescope } from "lucide-react";
import { useState } from "react";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { useApp } from "../context/AppContext";
import { beyond } from "../data/profile";

const icons = { learning: BookOpen, creative: Lightbulb, problem: Puzzle, explore: Telescope };

function Card({ item, index, open, onToggle }) {
  const Icon = icons[item.id] ?? Lightbulb;
  const { play } = useApp();

  // Spotlight that follows the pointer inside the card
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <motion.button
        layout
        onClick={() => {
          play("click");
          onToggle();
        }}
        onMouseMove={onMove}
        onMouseEnter={() => play("hover")}
        aria-expanded={open}
        aria-controls={`beyond-${item.id}`}
        className="group relative flex h-full min-h-[300px] w-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-7 text-left transition-colors duration-500 hover:border-line-strong"
      >
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: "radial-gradient(400px circle at var(--x, 50%) var(--y, 50%), var(--glow), transparent 45%)" }}
          aria-hidden="true"
        />
        <span className="relative flex items-start justify-between">
          <motion.span
            className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-bg"
            whileHover={{ rotate: -8, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <Icon size={20} />
          </motion.span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted"
            aria-hidden="true"
          >
            <Plus size={15} />
          </motion.span>
        </span>

        <span className="relative mt-auto block pt-14">
          <span className="font-mono text-xs text-muted">0{index + 1}</span>
          <span className="mt-2 block font-display text-2xl font-semibold tracking-tight">{item.title}</span>
          <span className="mt-1 block text-sm text-muted">{item.short}</span>

          <AnimatePresence initial={false}>
            {open && (
              <motion.span
                id={`beyond-${item.id}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="block overflow-hidden"
              >
                <span className="block pt-4 text-sm leading-relaxed text-muted">{item.detail}</span>
                <span className="flex flex-wrap gap-1.5 pt-4">
                  {item.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted">
                      {t}
                    </span>
                  ))}
                </span>
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </motion.button>
    </Reveal>
  );
}

export default function Beyond() {
  const [open, setOpen] = useState(null);
  return (
    <section id="beyond" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="06"
          label="Beyond development"
          title="The mindset behind the code."
          intro="A few things that shape how I think and work. Tap a card to read more."
        />
        <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {beyond.map((b, i) => (
            <Card key={b.id} item={b} index={i} open={open === b.id} onToggle={() => setOpen((o) => (o === b.id ? null : b.id))} />
          ))}
        </div>
      </div>
    </section>
  );
}
