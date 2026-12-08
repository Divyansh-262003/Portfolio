import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { useApp } from "../../context/AppContext";
import { useFinePointer } from "../../lib/hooks";

const variants = {
  primary:
    "bg-fg text-bg hover:shadow-[0_0_0_1px_var(--line-strong),0_20px_50px_-12px_var(--glow)]",
  ghost: "glass text-fg hover:border-line-strong",
  plain: "text-fg hover:bg-surface-2",
};

/**
 * Button/link that gently follows the cursor (magnetic effect).
 * Renders <a> when `href` is set, otherwise <button>.
 */
export default function MagneticButton({
  href,
  onClick,
  children,
  variant = "primary",
  size = "md",
  strength = 0.3,
  className = "",
  disabled = false,
  cursor,
  ...rest
}) {
  const ref = useRef(null);
  const { play, reduced } = useApp();
  const fine = useFinePointer();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.4 });
  const active = fine && !reduced && !disabled;

  const onMove = (e) => {
    if (!active) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const sizes = { sm: "h-9 px-4 text-[13px]", md: "h-12 px-6 text-sm", lg: "h-14 px-8 text-[15px]" };
  const Comp = href && !disabled ? motion.a : motion.button;
  const linkProps = href && !disabled
    ? { href, ...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}) }
    : { type: rest.type || "button", disabled };

  return (
    <Comp
      ref={ref}
      {...linkProps}
      {...rest}
      onClick={(e) => {
        if (disabled) return;
        play("click");
        onClick?.(e);
      }}
      onMouseEnter={() => !disabled && play("hover")}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x, y }}
      data-cursor={cursor}
      className={`group relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-tight transition-[background-color,box-shadow,border-color,opacity] duration-300 ${sizes[size]} ${variants[variant]} ${disabled ? "cursor-not-allowed opacity-45" : ""} ${className}`}
    >
      {children}
    </Comp>
  );
}
