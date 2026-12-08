import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";

/** Floating button with a ring that shows scroll progress. */
export default function BackToTop() {
  const { scrollTo, play } = useApp();
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [show, setShow] = useState(false);

  useEffect(() => scrollY.on("change", (v) => setShow(v > window.innerHeight * 0.8)), [scrollY]);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          onClick={() => {
            play("click");
            scrollTo("top");
          }}
          onMouseEnter={() => play("hover")}
          aria-label="Back to top"
          className="group glass fixed bottom-6 right-6 z-[80] grid h-14 w-14 place-items-center rounded-full"
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
            <circle cx="28" cy="28" r="26" fill="none" stroke="var(--line)" strokeWidth="1.5" />
            <motion.circle
              cx="28" cy="28" r="26" fill="none" stroke="var(--fg)" strokeWidth="1.5" strokeLinecap="round"
              style={{ pathLength: progress }}
            />
          </svg>
          <ArrowUp size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
