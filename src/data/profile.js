/* =====================================================================
   PORTFOLIO CONTENT — edit this file to update the whole site.
   Everything personal (text, links, projects, skills, timeline) lives
   here. Components only read from it. See README.md for a full guide.

   Lines marked  TODO  are placeholders that need your real info.
   ===================================================================== */

export const profile = {
  name: "Divyansh Gupta",
  initials: "DG",
  role: "Full Stack Developer",
  roles: ["Full Stack Developer", "Creative Problem Solver", "Technology Enthusiast"],
  headline: "Building digital experiences that matter.",
  intro:
    "I design and build full-stack web applications with the MERN stack — with a focus on clean code, efficiency and products that feel effortless to use.",
  availability: {
    open: true, // set to false to show "Currently busy"
    label: "Available for opportunities",
    busyLabel: "Currently focused on a project",
  },

  email: "divyanshgupta262003@gmail.com",
  linkedin: "https://www.linkedin.com/in/divyansh-gupta-79914a24a",
  github: "", // TODO: e.g. "https://github.com/your-username"
  githubUsername: "", // TODO: e.g. "your-username" — enables live GitHub activity in the code section
  resume: "/resume.pdf", // replace public/resume.pdf with your latest resume

  // Optional: paste a Formspree / Getform endpoint to receive form messages directly.
  // Left empty, the contact form opens the visitor's email app with the message filled in.
  contactFormEndpoint: "",
};

/* ---------------------------------------------------------------------
   ABOUT
   --------------------------------------------------------------------- */
export const about = {
  summary:
    "I'm a results-driven software developer who enjoys turning ideas into scalable, reliable applications. I care about efficiency, clean code and continuous improvement — and I work best as part of a team that wants to build things properly.",
  philosophy: [
    {
      title: "Clarity over cleverness",
      text: "Readable code outlives clever code. I write components and APIs that the next developer — often future me — can understand at a glance.",
    },
    {
      title: "Performance is a feature",
      text: "Fast load times, smooth interactions and efficient queries are part of the user experience, not an afterthought.",
    },
    {
      title: "Ship, learn, refine",
      text: "I prefer getting a working version in front of people early, then improving it with real feedback.",
    },
  ],
  approach: [
    { step: "Understand", text: "Clarify the problem, the users and what success looks like before writing code." },
    { step: "Design", text: "Plan data models, API contracts and component structure so the build stays simple." },
    { step: "Build", text: "Develop in small, testable pieces — front end and back end moving together." },
    { step: "Refine", text: "Polish the details, optimise performance and iterate on feedback." },
  ],
  interests: [
    "Full-stack web apps",
    "Interactive UI & motion",
    "Backend & REST APIs",
    "Databases & performance",
    "Cloud (AWS)",
    "IoT",
    "Artificial Intelligence",
    "Network security",
  ],
};

/* ---------------------------------------------------------------------
   SKILLS — no percentage ratings on purpose.
   `usedIn` only lists projects/roles where the skill was actually used.
   --------------------------------------------------------------------- */
export const skillCategories = [
  { id: "frontend", label: "Frontend", color: "#a9b8ff" },
  { id: "backend", label: "Backend", color: "#8be9c1" },
  { id: "database", label: "Database", color: "#f5c27a" },
  { id: "programming", label: "Programming", color: "#f59ac0" },
  { id: "tools", label: "Tools", color: "#c8c8d4" },
  { id: "cloud", label: "Cloud", color: "#7fd3ff" },
];

export const skills = [
  { name: "HTML", category: "frontend", blurb: "Semantic, accessible markup as the foundation of every interface I build.", usedIn: ["All web projects"] },
  { name: "CSS", category: "frontend", blurb: "Responsive layouts, animation and design systems — from Flexbox/Grid to Tailwind.", usedIn: ["All web projects"] },
  { name: "JavaScript", category: "frontend", blurb: "My core language across the stack — modern ES features, async logic and DOM work.", usedIn: ["Hotel Booking Website", "Task Management App", "This portfolio"] },
  { name: "React.js", category: "frontend", blurb: "Component-based UIs with hooks and state management for responsive, interactive apps.", usedIn: ["Hotel Booking Website", "Task Management App", "This portfolio"] },
  { name: "Node.js", category: "backend", blurb: "Server-side JavaScript for building APIs and full-stack MERN applications.", usedIn: ["Hotel Booking Website", "Zeetron Networks internship"] },
  { name: "Express.js", category: "backend", blurb: "RESTful APIs, routing, middleware and authentication on top of Node.js.", usedIn: ["Hotel Booking Website"] },
  { name: "MongoDB", category: "database", blurb: "Document database for flexible data models — used for bookings, rooms and users.", usedIn: ["Hotel Booking Website"] },
  { name: "MySQL", category: "database", blurb: "Relational data modelling, queries and procedures with a focus on performance.", usedIn: [] },
  { name: "Java", category: "programming", blurb: "Object-oriented programming fundamentals and problem solving.", usedIn: [] },
  { name: "Python", category: "programming", blurb: "Scripting, automation and exploring data and AI concepts.", usedIn: [] },
  { name: "C++", category: "programming", blurb: "Data structures, algorithms and performance-minded problem solving.", usedIn: [] },
  { name: "Git", category: "tools", blurb: "Version control with clean commits, branches and collaborative workflows.", usedIn: ["All projects"] },
  { name: "GitHub", category: "tools", blurb: "Hosting code, collaborating through pull requests and managing projects.", usedIn: ["All projects"] },
  { name: "VS Code", category: "tools", blurb: "My everyday editor, tuned with extensions for a fast development workflow.", usedIn: ["All projects"] },
  { name: "AWS", category: "cloud", blurb: "Deploying and running applications in the cloud, including EC2 instances.", usedIn: [] },
];

/* ---------------------------------------------------------------------
   PROJECTS
   image: optional path in /public (e.g. "/projects/hotel.webp").
          Leave empty to use the built-in generated preview artwork.
   links: leave a link empty and its button shows "coming soon".
   --------------------------------------------------------------------- */
export const projects = [
  {
    slug: "hotel-booking",
    title: "Hotel Booking Website",
    subtitle: "A full-stack MERN platform for room booking and customer management.",
    date: "Aug 2025",
    role: "Full-stack developer",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    art: "hotel",
    accent: ["#7c8cff", "#c38bff"],
    image: "",
    description:
      "A full-stack hotel management web application that handles room booking and customer management end to end — from browsing rooms to managing reservations as an admin.",
    problem:
      "Managing rooms, bookings and customer records by hand is slow and error-prone. Guests need a simple way to book, and staff need one place to manage everything with the right level of access.",
    features: [
      "Authentication with role-based access for users and admins",
      "RESTful APIs with full CRUD operations for bookings and room data",
      "Room booking and customer management workflows",
      "Responsive React.js interface for a smooth experience on any device",
    ],
    links: { live: "", github: "" }, // TODO: add your links
  },
  {
    slug: "vectorshift",
    title: "VectorShift Project",
    subtitle: "A node-based pipeline builder interface.", // TODO: confirm
    date: "", // TODO
    role: "Frontend developer", // TODO: confirm
    stack: ["React.js", "JavaScript"], // TODO: confirm the stack
    art: "pipeline",
    accent: ["#5ee7c8", "#7c8cff"],
    image: "",
    // TODO: replace this placeholder description with what you actually built.
    description:
      "An interactive interface for building pipelines by connecting nodes on a canvas — designed to make complex workflows easy to compose and understand.",
    problem:
      "Complex multi-step workflows are hard to reason about in code alone. A visual, node-based editor makes them easier to build, read and change.",
    features: [
      "Drag-and-drop nodes connected on an interactive canvas",
      "Reusable node components with a shared abstraction",
      "Pipeline data sent to a backend for processing",
    ],
    links: { live: "", github: "" }, // TODO
  },
  {
    slug: "task-manager",
    title: "React Task Management App",
    subtitle: "A responsive task manager with priorities and dark mode.",
    date: "Dec 2024",
    role: "Frontend developer",
    stack: ["React.js", "React Hooks", "React Icons"],
    art: "tasks",
    accent: ["#f5c27a", "#f59ac0"],
    image: "",
    description:
      "A responsive task management app built with React, featuring priority tracking and a dark mode, on a clean component-based architecture.",
    problem:
      "Simple to-do lists don't help you decide what to do first. Priority tracking makes it clear what matters most, in an interface that's comfortable day or night.",
    features: [
      "Priority tracking to focus on what matters first",
      "Dark mode for comfortable use at any time of day",
      "Component-based architecture with reusable UI pieces",
      "State management with React Hooks",
    ],
    links: { live: "", github: "" }, // TODO
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio Website",
    subtitle: "This site — a cinematic, interactive developer portfolio.",
    date: "2026",
    role: "Designer & developer",
    stack: ["React.js", "Vite", "Tailwind CSS", "Framer Motion", "Three.js", "GSAP"],
    art: "portfolio",
    accent: ["#e3c7a4", "#a9b8ff"],
    image: "",
    description:
      "A premium, dark, cinematic portfolio with real-time 3D, smooth scroll-driven animation and a keyboard-first command palette — designed and built from scratch.",
    problem:
      "Most developer portfolios look the same. This one aims to show craft through the experience itself, while staying fast, accessible and easy to update.",
    features: [
      "Interactive 3D hero and skills universe built with React Three Fiber",
      "Command palette (Ctrl/Cmd + K), theme toggle and optional UI sound",
      "Scroll-driven animation with GSAP, Framer Motion and Lenis",
      "Respects reduced-motion settings and supports keyboard navigation",
    ],
    links: { live: "", github: "" }, // TODO
  },
];

/* ---------------------------------------------------------------------
   JOURNEY — type: "internship" | "project" | "learning" | "education"
   Education is intentionally left out. To add it, add an entry like:
   { date: "2022", period: "2022 — 2025", type: "education",
     title: "Your degree", org: "Your university", points: [] },
   --------------------------------------------------------------------- */
export const journey = [
  {
    date: "May 2023",
    period: "May — Aug 2023",
    type: "internship",
    title: "Database Intern",
    org: "Celebal Technologies",
    points: [
      "Managed and optimised databases; developed queries and procedures",
      "Worked on database design and performance tuning",
    ],
  },
  {
    date: "Jun 2023",
    period: "Jun — Aug 2023",
    type: "internship",
    title: "MERN Stack Intern",
    org: "Zeetron Networks",
    points: [
      "Developed and deployed web applications using the MERN stack",
      "Worked with APIs and integrated third-party services",
    ],
  },
  {
    date: "Dec 2024",
    period: "Dec 2024",
    type: "project",
    title: "Shipped a React Task Management App",
    org: "Personal project",
    points: ["Priority tracking, dark mode and a component-based architecture with React Hooks"],
  },
  {
    date: "Aug 2025",
    period: "Aug 2025",
    type: "project",
    title: "Built a full-stack Hotel Booking platform",
    org: "Personal project",
    points: ["Role-based authentication, RESTful CRUD APIs and a responsive React UI"],
  },
  {
    date: "Ongoing",
    period: "Learning milestones",
    type: "learning",
    title: "Certifications",
    org: "NPTEL · Udemy",
    points: ["Introduction to IoT — NPTEL", "Fundamentals of AI — NPTEL", "Fundamentals of Network Security — Udemy"],
  },
  {
    date: "2026",
    period: "2026",
    type: "project",
    title: "Designed & built this portfolio",
    org: "Personal project",
    points: ["React, Three.js, GSAP and Framer Motion — a cinematic, interactive experience"],
  },
];

export const certifications = [
  { name: "Introduction to IoT", issuer: "NPTEL" },
  { name: "Fundamentals of AI", issuer: "NPTEL" },
  { name: "Fundamentals of Network Security", issuer: "Udemy" },
];

/* ---------------------------------------------------------------------
   BEYOND DEVELOPMENT
   --------------------------------------------------------------------- */
export const beyond = [
  {
    id: "learning",
    title: "Continuous learning",
    short: "Always picking up something new.",
    detail:
      "Outside of web development I've completed courses in IoT, AI and network security — learning across fields makes me a better engineer within mine.",
    tags: ["IoT", "AI", "Network security"],
  },
  {
    id: "creative",
    title: "Creative thinking",
    short: "Code is a craft, not just a task.",
    detail:
      "I enjoy the space where engineering meets design — motion, interaction and the small details that make an interface feel alive.",
    tags: ["Motion", "Interaction", "UI details"],
  },
  {
    id: "problem",
    title: "Problem-solving",
    short: "Break it down, then build it up.",
    detail:
      "I approach hard problems by splitting them into small, testable pieces — a habit sharpened by data structures and algorithms practice.",
    tags: ["DSA", "Debugging", "Systems thinking"],
  },
  {
    id: "explore",
    title: "Exploring new tech",
    short: "Curious about what's next.",
    detail:
      "From 3D on the web to cloud infrastructure, I like experimenting with new tools — this portfolio itself was a chance to learn Three.js and GSAP.",
    tags: ["Three.js", "Cloud", "New frameworks"],
  },
];
