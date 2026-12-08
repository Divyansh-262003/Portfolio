import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, FileCode2, FileJson, FileText, Folder, GitBranch, Star, TerminalSquare } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { useApp } from "../context/AppContext";
import { codeFiles, highlight } from "../data/code";
import { journey, profile, projects, skills } from "../data/profile";
import { useGoToSection } from "../lib/nav";

const fileIcon = { md: FileText, json: FileJson, js: FileCode2 };
const langName = { md: "Markdown", json: "JSON", js: "JavaScript" };

/* ---------------- Editor ---------------- */
function Editor() {
  const [active, setActive] = useState(0);
  const { play } = useApp();
  const file = codeFiles[active];
  const lines = useMemo(() => highlight(file.code, file.lang), [file]);
  const folders = useMemo(() => [...new Set(codeFiles.map((f) => f.folder))], []);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#0b0b10] text-[#d6d6de] shadow-[var(--shadow)]">
      {/* Title bar */}
      <div className="flex h-10 items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="mx-auto font-mono text-[11px] text-white/40">divyansh — portfolio — {file.name}</span>
      </div>

      <div className="grid md:grid-cols-[200px_1fr]">
        {/* Explorer */}
        <nav aria-label="Files" className="hidden border-r border-white/[0.06] py-3 md:block">
          <p className="px-4 pb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">Explorer</p>
          {folders.map((folder) => (
            <div key={folder} className="mb-1">
              <p className="flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] text-white/50">
                <ChevronDown size={12} /> <Folder size={12} /> {folder}
              </p>
              {codeFiles.map((f, i) =>
                f.folder !== folder ? null : (
                  <button
                    key={f.name}
                    onClick={() => {
                      play("click");
                      setActive(i);
                    }}
                    className={`flex w-full items-center gap-2 py-1 pl-9 pr-3 text-left font-mono text-[12px] transition-colors ${
                      i === active ? "bg-white/[0.07] text-white" : "text-white/55 hover:bg-white/[0.03] hover:text-white"
                    }`}
                  >
                    {(() => {
                      const I = fileIcon[f.lang];
                      return <I size={13} className="shrink-0 opacity-70" />;
                    })()}
                    {f.name}
                  </button>
                )
              )}
            </div>
          ))}
        </nav>

        <div className="min-w-0">
          {/* Tabs */}
          <div role="tablist" aria-label="Open files" className="flex overflow-x-auto border-b border-white/[0.06]" data-lenis-prevent>
            {codeFiles.map((f, i) => {
              const I = fileIcon[f.lang];
              return (
                <button
                  key={f.name}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => {
                    play("click");
                    setActive(i);
                  }}
                  className={`relative flex shrink-0 items-center gap-2 border-r border-white/[0.06] px-4 py-2.5 font-mono text-[12px] transition-colors ${
                    i === active ? "bg-[#0b0b10] text-white" : "bg-white/[0.02] text-white/45 hover:text-white/80"
                  }`}
                >
                  {i === active && <motion.span layoutId="editor-tab" className="absolute inset-x-0 top-0 h-px bg-[#a9b8ff]" />}
                  <I size={13} /> {f.name}
                </button>
              );
            })}
          </div>

          {/* Code */}
          <div className="h-[380px] overflow-auto py-4 font-mono text-[12.5px] leading-[1.75] md:h-[440px]" data-lenis-prevent tabIndex={0} aria-label={`${file.name} source`}>
            <AnimatePresence mode="wait">
              <motion.pre key={file.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <code>
                  {lines.map((tokens, li) => (
                    <motion.div
                      key={li}
                      className="flex"
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: Math.min(li * 0.015, 0.5), duration: 0.3 }}
                    >
                      <span className="w-12 shrink-0 select-none pr-4 text-right text-white/20">{li + 1}</span>
                      <span className="whitespace-pre pr-6">
                        {tokens.length === 0 ? " " : tokens.map((t, ti) => <span key={ti} className={t.type === "plain" ? "" : `tok-${t.type}`}>{t.text}</span>)}
                      </span>
                    </motion.div>
                  ))}
                </code>
              </motion.pre>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between border-t border-white/[0.06] bg-white/[0.02] px-4 py-1.5 font-mono text-[10.5px] text-white/45">
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1"><GitBranch size={11} /> main</span>
          <span className="hidden sm:inline">{lines.length} lines</span>
        </span>
        <span className="flex items-center gap-3">
          <span>{langName[file.lang]}</span>
          <span className="hidden sm:inline">UTF-8</span>
          <span className="hidden sm:inline">Spaces: 2</span>
        </span>
      </div>
    </div>
  );
}

/* ---------------- Terminal ---------------- */
function Terminal() {
  const goTo = useGoToSection();
  const { toggleTheme } = useApp();
  const [history, setHistory] = useState([
    { type: "out", text: `Welcome! Type "help" to see what you can do.` },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [history]);

  const commands = {
    help: () => "Commands: about, skills, projects, experience, contact, resume, theme, clear",
    about: () => profile.intro,
    skills: () => skills.map((s) => s.name).join(" · "),
    projects: () => projects.map((p, i) => `${i + 1}. ${p.title}${p.date ? ` (${p.date})` : ""}`).join("\n"),
    experience: () => journey.filter((j) => j.type === "internship").map((j) => `${j.title} @ ${j.org} — ${j.period}`).join("\n"),
    contact: () => {
      setTimeout(() => goTo("contact"), 400);
      return `Email: ${profile.email}\nTaking you to the contact section…`;
    },
    resume: () => {
      window.open(profile.resume, "_blank");
      return "Opening résumé…";
    },
    theme: () => {
      toggleTheme();
      return "Theme toggled.";
    },
    whoami: () => `${profile.name} — ${profile.role}`,
  };

  const run = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    const out = commands[cmd] ? commands[cmd]() : `command not found: ${cmd}. Try "help".`;
    setHistory((h) => [...h, { type: "in", text: cmd }, { type: "out", text: out }]);
    setInput("");
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-[#0b0b10] text-[#d6d6de]">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5 font-mono text-[11px] text-white/45">
        <TerminalSquare size={13} /> terminal — zsh
      </div>
      <div ref={boxRef} className="h-56 flex-1 overflow-auto p-4 font-mono text-[12px] leading-relaxed" data-lenis-prevent onClick={() => endRef.current?.focus()}>
        {history.map((h, i) => (
          <p key={i} className={`whitespace-pre-wrap ${h.type === "in" ? "text-white" : "text-white/55"}`}>
            {h.type === "in" && <span className="text-[#8be9c1]">➜ ~ </span>}
            {h.text}
          </p>
        ))}
        <form onSubmit={run} className="flex items-center">
          <label htmlFor="term-input" className="text-[#8be9c1]">➜ ~&nbsp;</label>
          <input
            id="term-input"
            ref={endRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-white caret-[#a9b8ff] outline-none"
            aria-label="Terminal command"
            placeholder="help"
          />
        </form>
      </div>
    </div>
  );
}

/* ---------------- Activity ---------------- */
function Activity() {
  const [repos, setRepos] = useState(null);
  const user = profile.githubUsername;

  useEffect(() => {
    if (!user) return;
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=updated&per_page=5`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setRepos(Array.isArray(d) ? d : []))
      .catch(() => setRepos([]));
    return () => ctrl.abort();
  }, [user]);

  // Without a GitHub username, show real project/role history as a commit-style log.
  const log = [...journey].reverse().filter((j) => j.date !== "Ongoing").slice(0, 5);

  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="eyebrow text-[10px]">{user ? "Recent GitHub activity" : "Project activity"}</p>
        <GitBranch size={14} className="text-muted" />
      </div>

      {user && (
        <img
          src={`https://ghchart.rshah.org/a9b8ff/${encodeURIComponent(user)}`}
          alt={`${user}'s GitHub contribution chart`}
          loading="lazy"
          className="mb-4 w-full rounded-lg opacity-80"
        />
      )}

      <ul className="space-y-3">
        {user && repos === null && <li className="text-sm text-muted">Loading…</li>}
        {user &&
          repos?.map((r) => (
            <li key={r.id}>
              <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-3">
                <span>
                  <span className="block font-mono text-[13px] group-hover:text-accent">{r.name}</span>
                  <span className="text-xs text-muted">
                    {r.language ?? "—"} · updated {new Date(r.updated_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })}
                  </span>
                </span>
                <span className="flex items-center gap-1 text-xs text-muted">
                  <Star size={11} /> {r.stargazers_count}
                </span>
              </a>
            </li>
          ))}
        {(!user || repos?.length === 0) &&
          log.map((j) => (
            <li key={j.title} className="flex gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-accent" />
              <span>
                <span className="block text-[13px]">{j.title}</span>
                <span className="font-mono text-[11px] text-muted">
                  {j.date} · {j.org}
                </span>
              </span>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default function CodeSection() {
  return (
    <section id="code" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Explore my code"
          title="Peek inside the editor."
          intro="How I approach a build, the stack I reach for, and a few patterns from my projects. Try the terminal, too."
        />
        <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
          <Reveal>
            <Editor />
          </Reveal>
          <div className="grid gap-6">
            <Reveal delay={0.1}>
              <Terminal />
            </Reveal>
            <Reveal delay={0.2}>
              <Activity />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
