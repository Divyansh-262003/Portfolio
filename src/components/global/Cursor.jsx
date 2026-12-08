import { useEffect, useRef, useState } from "react";
import { useApp } from "../../context/AppContext";
import { useFinePointer } from "../../lib/hooks";

/**
 * Custom cursor (desktop only): a dot that tracks the pointer exactly and
 * a ring that trails it. Elements can set data-cursor="View" to show a label.
 */
export default function Cursor() {
  const fine = useFinePointer();
  const { reduced } = useApp();
  const dot = useRef(null);
  const ring = useRef(null);
  const [state, setState] = useState({ hover: false, label: "", hidden: true, down: false });
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");
    let mx = -100, my = -100, rx = -100, ry = -100, raf;

    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      setState((s) => (s.hidden ? { ...s, hidden: false } : s));
    };
    const over = (e) => {
      const t = e.target.closest?.("a, button, [role='button'], input, textarea, select, label, [data-cursor]");
      const label = t?.getAttribute?.("data-cursor") || "";
      const isText = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA");
      setState((s) => {
        const hover = !!t && !isText;
        return s.hover === hover && s.label === label ? s : { ...s, hover, label };
      });
    };
    const leave = () => setState((s) => ({ ...s, hidden: true }));
    const down = () => setState((s) => ({ ...s, down: true }));
    const up = () => setState((s) => ({ ...s, down: false }));

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [enabled]);

  if (!enabled) return null;
  const size = state.label ? 84 : state.hover ? 52 : 34;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[150]" style={{ opacity: state.hidden ? 0 : 1, transition: "opacity .3s" }}>
      <div ref={ring} className="absolute left-0 top-0 will-change-transform">
        <div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[11px] font-medium uppercase tracking-[0.14em]"
          style={{
            width: size,
            height: size,
            borderColor: state.label ? "transparent" : "var(--line-strong)",
            background: state.label ? "var(--fg)" : state.hover ? "var(--surface-2)" : "transparent",
            color: "var(--bg)",
            backdropFilter: state.hover && !state.label ? "blur(2px)" : "none",
            transform: `translate(-50%, -50%) scale(${state.down ? 0.85 : 1})`,
            transition: "width .35s cubic-bezier(.22,1,.36,1), height .35s cubic-bezier(.22,1,.36,1), background .3s, border-color .3s, transform .2s",
          }}
        >
          {state.label}
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0 will-change-transform">
        <div
          className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg"
          style={{ opacity: state.label ? 0 : 1, transition: "opacity .2s" }}
        />
      </div>
    </div>
  );
}
