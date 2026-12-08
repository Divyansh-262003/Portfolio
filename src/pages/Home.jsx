import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import Footer from "../components/layout/Footer";
import PageTransition from "../components/layout/PageTransition";
import { useApp } from "../context/AppContext";
import { profile } from "../data/profile";
import { useDocumentTitle } from "../lib/hooks";
import About from "../sections/About";
import Beyond from "../sections/Beyond";
import CodeSection from "../sections/CodeSection";
import Contact from "../sections/Contact";
import Hero from "../sections/Hero";
import Journey from "../sections/Journey";
import Projects from "../sections/Projects";
import Skills from "../sections/Skills";

export default function Home() {
  useDocumentTitle(`${profile.name} — ${profile.role}`);
  const { state } = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useApp();

  /* Arriving from another page with a section to scroll to */
  useEffect(() => {
    if (!state?.scrollTo) return;
    const t = setTimeout(() => {
      scrollTo(`#${state.scrollTo}`, { immediate: false });
      navigate(".", { replace: true, state: null });
    }, 900);
    return () => clearTimeout(t);
  }, [state, scrollTo, navigate]);

  return (
    <PageTransition>
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CodeSection />
        <Journey />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </PageTransition>
  );
}
