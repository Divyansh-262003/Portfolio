document.documentElement.classList.add("js");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Split hero name into animated letters ---------- */
document.querySelectorAll(".split").forEach((el) => {
  const text = el.textContent.trim();
  el.setAttribute("aria-label", text);
  el.textContent = "";
  let i = 0;
  text.split(" ").forEach((word, w, words) => {
    const wordEl = document.createElement("span");
    wordEl.className = "word";
    wordEl.setAttribute("aria-hidden", "true");
    [...word].forEach((ch) => {
      const c = document.createElement("span");
      c.className = "char";
      c.textContent = ch;
      c.style.setProperty("--i", i++);
      c.addEventListener("animationend", () => c.classList.add("in"), { once: true });
      wordEl.appendChild(c);
    });
    el.appendChild(wordEl);
    if (w < words.length - 1) el.appendChild(document.createTextNode(" "));
  });
});

/* ---------- Typing effect ---------- */
const typed = document.querySelector(".typed");
if (typed && !reduceMotion) {
  const phrases = [
    "scalable full-stack web apps",
    "fast React interfaces",
    "reliable REST APIs",
    "MERN stack projects",
    "clean, efficient code",
  ];
  let p = 0;
  let text = phrases[0];
  let deleting = true;
  const tick = () => {
    const target = phrases[p];
    if (deleting) {
      text = text.slice(0, -1);
      if (!text) {
        deleting = false;
        p = (p + 1) % phrases.length;
      }
      typed.textContent = text;
      setTimeout(tick, 35);
    } else {
      text = phrases[p].slice(0, text.length + 1);
      typed.textContent = text;
      if (text === phrases[p]) {
        deleting = true;
        setTimeout(tick, 2200);
      } else {
        setTimeout(tick, 70);
      }
    }
  };
  setTimeout(tick, 3200);
}

/* ---------- Nav: scrolled state, progress bar, mobile menu ---------- */
const nav = document.querySelector(".nav");
const progress = document.querySelector(".progress");
const onScroll = () => {
  nav.classList.toggle("scrolled", window.scrollY > 8);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Active nav link ---------- */
const sections = [...document.querySelectorAll("main section[id]")];
const updateActive = () => {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  let current = atBottom ? sections[sections.length - 1] : null;
  if (!current) {
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= window.innerHeight * 0.45) current = s;
    }
  }
  navLinks.querySelectorAll("a").forEach((a) =>
    a.classList.toggle("active", !!current && a.getAttribute("href") === `#${current.id}`)
  );
};
window.addEventListener("scroll", updateActive, { passive: true });
updateActive();

/* ---------- Stagger indexes ---------- */
document.querySelectorAll("[data-stagger]").forEach((group) => {
  [...group.children].forEach((child, i) => {
    child.style.setProperty("--i", i);
    // after the entrance finishes, drop the delay so hovers feel instant
    child.addEventListener("transitionend", (e) => {
      if (e.propertyName === "opacity") child.classList.add("done");
    });
  });
});

/* ---------- Count-up numbers ---------- */
const countUp = (el) => {
  const to = Number(el.dataset.to);
  if (reduceMotion) return;
  const start = performance.now();
  const dur = 1200;
  const step = (now) => {
    const t = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(step);
  };
  el.textContent = "0";
  requestAnimationFrame(step);
};

/* ---------- Reveal sections on scroll ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      entry.target.querySelectorAll(".count").forEach(countUp);
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

if (!reduceMotion && finePointer) {
  /* ---------- 3D tilt + spotlight on project cards ---------- */
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.classList.add("tilting");
      card.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
      card.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.style.setProperty("--lift", "-6px");
    });
    card.addEventListener("mouseleave", () => {
      card.classList.remove("tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--lift", "0px");
    });
  });

  /* ---------- Magnetic buttons ---------- */
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
  });

  /* ---------- Cursor ring + glow ---------- */
  const ring = document.querySelector(".cursor-ring");
  const glow = document.querySelector(".cursor-glow");
  let mx = -100, my = -100, rx = -100, ry = -100, gx = -100, gy = -100;
  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    ring.classList.add("active");
  });
  document.addEventListener("mouseleave", () => ring.classList.remove("active"));
  const hoverables = "a, button, .tilt, .skill-list li, .stats li, .cert-list li";
  document.addEventListener("mouseover", (e) => {
    ring.classList.toggle("hover", !!e.target.closest(hoverables));
  });
  const loop = () => {
    rx += (mx - rx) * 0.2;
    ry += (my - ry) * 0.2;
    gx += (mx - gx) * 0.08;
    gy += (my - gy) * 0.08;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    glow.style.transform = `translate(${gx}px, ${gy}px)`;
    requestAnimationFrame(loop);
  };
  loop();
}
