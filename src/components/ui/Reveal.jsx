import { motion } from "framer-motion";

/** Fades/slides children in once when they scroll into view. */
export default function Reveal({ children, delay = 0, y = 32, className = "", as = "div", ...rest }) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Reveals text word by word from behind a mask. */
export function MaskText({ text, className = "", delay = 0, stagger = 0.05, as = "span", animate }) {
  // The parent watches the viewport (the masked words themselves start clipped,
  // so they can't be observed) and passes the state down via variants.
  const Comp = motion[as] ?? motion.span;
  const words = text.split(" ");
  const trigger =
    animate === undefined
      ? { whileInView: "show", viewport: { once: true, margin: "-60px" } }
      : { animate: animate ? "show" : "hidden" };
  return (
    <Comp className={className} aria-label={text} initial="hidden" {...trigger}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 0.9, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}
