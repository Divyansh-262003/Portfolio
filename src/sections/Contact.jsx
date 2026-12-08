import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, Loader2, Mail, Send } from "lucide-react";
import { useState } from "react";
import { GithubIcon, LinkedinIcon } from "../components/ui/BrandIcons";
import MagneticButton from "../components/ui/MagneticButton";
import Reveal, { MaskText } from "../components/ui/Reveal";
import { useApp } from "../context/AppContext";
import { profile } from "../data/profile";

function Field({ id, label, error, textarea, ...props }) {
  const Comp = textarea ? "textarea" : "input";
  return (
    <div className="relative">
      <Comp
        id={id}
        name={id}
        placeholder=" "
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`peer w-full resize-none rounded-2xl border bg-surface px-5 pb-3 pt-7 text-[15px] text-fg outline-none transition-colors focus:border-fg ${
          error ? "border-red-400/70" : "border-line hover:border-line-strong"
        } ${textarea ? "min-h-[160px]" : ""}`}
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-5 top-5 origin-left text-[15px] text-muted transition-all duration-300 peer-focus:top-2.5 peer-focus:text-[11px] peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:text-[11px]"
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 pl-2 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactForm() {
  const { play } = useApp();
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "Please enter a valid email.";
    if (values.message.trim().length < 10) e.message = "A little more detail, please (10+ characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    play("click");

    if (profile.contactFormEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(profile.contactFormEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error();
        setStatus("sent");
        setValues({ name: "", email: "", message: "" });
      } catch {
        setStatus("error");
      }
      return;
    }

    // No form service configured: open the visitor's email app with everything filled in.
    const subject = encodeURIComponent(`Hello from ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("mailto");
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4" aria-label="Contact form">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Your name" value={values.name} onChange={set("name")} error={errors.name} autoComplete="name" />
        <Field id="email" label="Your email" type="email" value={values.email} onChange={set("email")} error={errors.email} autoComplete="email" />
      </div>
      <Field id="message" label="Tell me about your project or role" textarea value={values.message} onChange={set("message")} error={errors.message} />

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <MagneticButton type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          {status === "sending" ? "Sending…" : "Send message"}
        </MagneticButton>
        <AnimatePresence mode="wait">
          {status !== "idle" && status !== "sending" && (
            <motion.p
              key={status}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              role="status"
              className={`text-sm ${status === "error" ? "text-red-400" : "text-muted"}`}
            >
              {status === "sent" && "Thanks — your message is on its way. I'll reply soon."}
              {status === "mailto" && "Your email app should open with the message ready to send."}
              {status === "error" && `Something went wrong. Please email ${profile.email} directly.`}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

export default function Contact() {
  const { play } = useApp();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    play("click");
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { label: "LinkedIn", href: profile.linkedin, icon: LinkedinIcon, note: "Let's connect" },
    profile.github && { label: "GitHub", href: profile.github, icon: GithubIcon, note: "Browse my code" },
    { label: "Résumé", href: profile.resume, icon: Download, note: "Download PDF", download: true },
  ].filter(Boolean);

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      {/* Animated ambient background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/3 h-[80vmax] w-[80vmax] -translate-x-1/2 -translate-y-1/2 opacity-40 blur-[100px] motion-safe:animate-[aurora_30s_linear_infinite]"
          style={{ background: "conic-gradient(from 90deg, transparent, var(--glow), transparent 30%, rgba(227,199,164,0.18), transparent 60%, var(--glow), transparent)" }}
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: "radial-gradient(var(--line-strong) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(ellipse 60% 50% at 50% 30%, #000, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 30%, #000, transparent 75%)",
          }}
        />
      </div>

      <div className="container-x relative">
        <Reveal y={12} className="eyebrow mb-8 flex items-center gap-3">
          <span className="text-fg">07</span>
          <span className="h-px w-10 bg-line-strong" />
          <span>Contact</span>
        </Reveal>

        <MaskText
          as="h2"
          text="LET'S BUILD SOMETHING EXTRAORDINARY."
          stagger={0.07}
          className="block max-w-6xl font-display text-[clamp(2.8rem,8.5vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.055em]"
        />

        <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-3">
          <MagneticButton href={`mailto:${profile.email}`} size="lg" strength={0.4}>
            <Mail size={17} /> Start a conversation
          </MagneticButton>
          <MagneticButton onClick={copy} variant="ghost" size="lg" aria-live="polite">
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span className="max-w-[60vw] truncate">{copied ? "Copied!" : profile.email}</span>
          </MagneticButton>
        </Reveal>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="max-w-sm text-lg leading-relaxed text-muted">
                Have a role, a project or an idea? I'd love to hear about it. I usually reply within a day or two.
              </p>
            </Reveal>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {links.map((l, i) => {
                const Icon = l.icon;
                return (
                  <Reveal as="li" key={l.label} delay={i * 0.06}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...(l.download ? { download: "" } : {})}
                      onMouseEnter={() => play("hover")}
                      className="group flex items-center gap-4 py-5"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:bg-fg group-hover:text-bg">
                        <Icon size={17} />
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-xl font-semibold tracking-tight">{l.label}</span>
                        <span className="text-sm text-muted">{l.note}</span>
                      </span>
                      <ArrowUpRight className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-fg" />
                    </a>
                  </Reveal>
                );
              })}
            </ul>
          </div>

          <Reveal delay={0.1} className="glass rounded-[28px] p-6 md:p-10">
            <p className="mb-6 font-display text-2xl font-semibold tracking-tight">Send a message</p>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
