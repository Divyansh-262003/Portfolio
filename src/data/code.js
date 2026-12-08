import { skills, skillCategories, about } from "./profile";

/* Files shown in the "Explore My Code" editor.
   Snippets are short, illustrative examples of patterns from my projects. */

const stackJson = JSON.stringify(
  Object.fromEntries(
    skillCategories.map((c) => [c.label.toLowerCase(), skills.filter((s) => s.category === c.id).map((s) => s.name)])
  ),
  null,
  2
);

export const codeFiles = [
  {
    name: "approach.md",
    lang: "md",
    folder: "about",
    code: `# How I build

${about.approach.map((a, i) => `${i + 1}. **${a.step}** — ${a.text}`).join("\n")}

## Principles
${about.philosophy.map((p) => `- ${p.title}`).join("\n")}
`,
  },
  {
    name: "stack.json",
    lang: "json",
    folder: "about",
    code: stackJson + "\n",
  },
  {
    name: "auth.middleware.js",
    lang: "js",
    folder: "hotel-booking/server",
    code: `// Role-based access control for the Hotel Booking API
import jwt from "jsonwebtoken";

export function protect(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Not authorised" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

// Usage: router.delete("/rooms/:id", protect, allow("admin"), deleteRoom)
export const allow = (...roles) => (req, res, next) =>
  roles.includes(req.user.role)
    ? next()
    : res.status(403).json({ message: "Forbidden" });
`,
  },
  {
    name: "useTasks.js",
    lang: "js",
    folder: "task-manager/src/hooks",
    code: `// Task state with priority sorting, built on React Hooks
import { useMemo, useState } from "react";

const RANK = { high: 0, medium: 1, low: 2 };

export function useTasks(initial = []) {
  const [tasks, setTasks] = useState(initial);

  const add = (title, priority = "medium") =>
    setTasks((t) => [...t, { id: crypto.randomUUID(), title, priority, done: false }]);

  const toggle = (id) =>
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));

  // Open tasks first, then by priority
  const sorted = useMemo(
    () => [...tasks].sort((a, b) => a.done - b.done || RANK[a.priority] - RANK[b.priority]),
    [tasks]
  );

  return { tasks: sorted, add, toggle };
}
`,
  },
];

/* ------------------------------------------------------------------
   Tiny syntax highlighter (no dependency). Returns lines of tokens.
   ------------------------------------------------------------------ */
const JS_KEYWORDS =
  /\b(import|from|export|const|let|var|function|return|if|else|try|catch|new|default|async|await|true|false|null|undefined)\b/;

const rules = {
  js: [
    ["comment", /\/\/.*/],
    ["string", /`[^`]*`|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/],
    ["keyword", JS_KEYWORDS],
    ["number", /\b\d+(?:\.\d+)?\b/],
    ["fn", /\b[a-zA-Z_$][\w$]*(?=\s*\()/],
    ["prop", /\.[a-zA-Z_$][\w$]*(?![\w$]|\s*\()/],
    ["punct", /=>|[{}()[\];,.?:=|&!<>+*/-]/],
  ],
  json: [
    ["prop", /"(?:[^"\\]|\\.)*"(?=\s*:)/],
    ["string", /"(?:[^"\\]|\\.)*"/],
    ["number", /\b\d+(?:\.\d+)?\b/],
    ["punct", /[{}[\],:]/],
  ],
  md: [
    ["heading", /^#{1,6} .*/],
    ["bullet", /^\s*(?:-|\d+\.)(?= )/],
    ["prop", /\*\*[^*]+\*\*/],
  ],
};

export function highlight(code, lang) {
  const ruleset = rules[lang] || [];
  return code.replace(/\n$/, "").split("\n").map((line) => {
    const tokens = [];
    let rest = line;
    let guard = 0;
    while (rest.length && guard++ < 500) {
      let best = null;
      for (const [type, re] of ruleset) {
        const m = re.exec(rest);
        if (m && (best === null || m.index < best.index || (m.index === best.index && m[0].length > best.len))) {
          best = { type, index: m.index, len: m[0].length };
        }
      }
      if (!best || best.len === 0) {
        tokens.push({ type: "plain", text: rest });
        break;
      }
      if (best.index > 0) tokens.push({ type: "plain", text: rest.slice(0, best.index) });
      tokens.push({ type: best.type, text: rest.slice(best.index, best.index + best.len) });
      rest = rest.slice(best.index + best.len);
    }
    return tokens;
  });
}
