# Divyansh Gupta — Portfolio

A dark, cinematic, interactive developer portfolio built with **React + Vite**, **Tailwind CSS v4**,
**Framer Motion**, **React Three Fiber (Three.js)**, **GSAP** and **Lenis** smooth scrolling.

---

## Quick start

```bash
npm install      # first time only
npm run dev      # local dev server → http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

---

## ✏️ Update your information (one file)

**Almost everything lives in [`src/data/profile.js`](src/data/profile.js).** Search it for `TODO`
to find what still needs your real details.

| What | Where in `profile.js` |
| --- | --- |
| Name, role, intro, availability | `profile` |
| Email, LinkedIn | `profile.email`, `profile.linkedin` |
| **GitHub link** | `profile.github` — e.g. `"https://github.com/yourname"` (the GitHub link appears everywhere once set) |
| **Live GitHub activity** | `profile.githubUsername` — shows your latest repos + contribution chart in the code section |
| Contact form delivery | `profile.contactFormEndpoint` (see below) |
| About text, philosophy, approach, interests | `about` |
| Skills (and where you used them) | `skills`, `skillCategories` |
| Projects | `projects` |
| Timeline (internships, projects, milestones) | `journey` |
| "Beyond development" cards | `beyond` |
| Code snippets in the editor | [`src/data/code.js`](src/data/code.js) |

### Projects
Each project has `title`, `subtitle`, `date`, `role`, `stack`, `description`, `problem`, `features`
and `links: { live, github }`.

- **Links:** paste URLs into `links.live` / `links.github`. Empty links show a disabled
  "coming soon" button, so there are never dead links.
- **Images:** put a screenshot in `public/projects/` (e.g. `public/projects/hotel.webp`, ideally
  1600×1000, WebP) and set `image: "/projects/hotel.webp"`. Images are lazy-loaded. Without an
  image, a generated preview illustration is shown using the project's `accent` colours.
- ⚠️ **VectorShift Project** uses placeholder text — replace its `subtitle`, `date`, `stack`,
  `description`, `problem` and `features` with what you actually built.

### Résumé
Replace **`public/resume.pdf`** with your latest résumé (keep the same file name).
Note: the current file is your full résumé, which includes your education details.

### Education
Education is intentionally left out of the timeline. To add it, add an entry with
`type: "education"` to `journey` (an example is in the comment above it).

### Contact form
By default the form validates input and opens the visitor's email app with the message
pre-filled. To receive messages directly instead, create a free form at
[formspree.io](https://formspree.io), then set:

```js
contactFormEndpoint: "https://formspree.io/f/xxxxxxx",
```

### Social preview & SEO
Title, description and Open Graph tags are in [`index.html`](index.html). The social image is
[`public/og-image.svg`](public/og-image.svg) — for best support on all platforms, export a
1200×630 PNG and update the `og:image` tag. Add your live URL to the `sameAs` list in the JSON-LD
block once you have GitHub.

---

## 🎨 Design system

Colours, fonts and effects are tokens in [`src/index.css`](src/index.css):

- `--bg`, `--fg`, `--muted`, `--line`, `--accent` (icy blue), `--accent-2` (champagne metal)
- `[data-theme="light"]` overrides the same tokens for the light theme
- Fonts: **Inter Tight** (display), **Inter** (body), **Instrument Serif** (accent italic),
  **JetBrains Mono** (labels/code)
- Utilities: `container-x`, `glass`, `text-metal`, `eyebrow`, plus a film-grain overlay

---

## 🧱 Structure

```
src/
  data/            profile.js (your content), code.js (editor files + highlighter)
  context/         AppContext — theme, sound, smooth scroll, command palette
  components/
    global/        Loader, Cursor, CommandPalette, BackToTop
    layout/        Navbar, Footer, PageTransition
    three/         HeroScene (3D orb), SkillsScene (3D skills universe) — lazy-loaded
    ui/            MagneticButton, Reveal/MaskText, SectionHeading, ProjectArt, BrandIcons
  sections/        Hero, About, Skills, Projects, CodeSection, Journey, Beyond, Contact
  pages/           Home, ProjectDetail (/projects/:slug), NotFound
```

## ✨ Features
- Animated intro screen with initials (once per session)
- Interactive 3D hero orb with pointer-following light and particle field
- 3D skills universe with category filters, hover details and a list view
- Stacking project cards + full case-study pages with page transitions
- Code editor with syntax highlighting, a working mini terminal and project/GitHub activity
- GSAP scroll-drawn timeline, magnetic buttons, custom cursor (desktop only)
- Command palette — **Ctrl/⌘ + K**
- Dark/light theme, optional UI sound (off by default), back-to-top progress ring
- Respects `prefers-reduced-motion`; keyboard accessible; 3D pauses when off-screen

---

## 🚀 Deploy

**Vercel / Netlify (easiest):** import the repo — build command `npm run build`, output `dist`.
For client-side routes add a rewrite of `/*` → `/index.html` (Netlify: a `public/_redirects`
file containing `/*  /index.html  200`).

**GitHub Pages:** set `base: "/<repo-name>/"` in `vite.config.js`, run `npm run build`, and
publish `dist/`. The build already copies `index.html` to `404.html` so deep links work.

---

The previous static version of the site is kept in `old-static-site/` for reference — delete it
whenever you like.
