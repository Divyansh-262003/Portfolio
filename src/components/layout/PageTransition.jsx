import { motion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1];

/** Wraps a page: content fades, and a curtain sweeps across on enter/exit. */
export default function PageTransition({ children, label }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.35 } }}
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
      >
        {children}
      </motion.div>

      {/* Curtain: covers the screen on exit, uncovers it on enter */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[120] flex items-center justify-center bg-bg-2"
        initial={{ clipPath: "inset(0 0 0 0)" }}
        animate={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.8, ease, delay: 0.1 } }}
        exit={{ clipPath: "inset(0 0 0 0)", transition: { duration: 0.6, ease } }}
        style={{ clipPath: "inset(0 0 100% 0)" }}
      >
        {label && (
          <motion.span
            className="font-serif text-4xl italic text-muted md:text-6xl"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0, transition: { duration: 0.4, delay: 0.3 } }}
            exit={{ opacity: 0 }}
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
