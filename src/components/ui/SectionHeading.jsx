import Reveal, { MaskText } from "./Reveal";

/** Consistent section header: index + label, large title, optional intro. */
export default function SectionHeading({ index, label, title, intro, align = "left", className = "" }) {
  const center = align === "center";
  return (
    <header className={`mb-14 md:mb-20 ${center ? "mx-auto text-center" : ""} ${className}`}>
      <Reveal y={12} className={`eyebrow mb-6 flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className="text-fg">{index}</span>
        <span className="h-px w-10 bg-line-strong" />
        <span>{label}</span>
      </Reveal>
      <MaskText
        as="h2"
        text={title}
        className={`block max-w-4xl font-display text-[clamp(2.2rem,5.2vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.04em] ${center ? "mx-auto" : ""}`}
      />
      {intro && (
        <Reveal delay={0.15} className={`mt-6 max-w-xl text-[15px] leading-relaxed text-muted md:text-base ${center ? "mx-auto" : ""}`}>
          {intro}
        </Reveal>
      )}
    </header>
  );
}
