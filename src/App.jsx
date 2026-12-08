import { AnimatePresence, MotionConfig } from "framer-motion";
import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router";
import BackToTop from "./components/global/BackToTop";
import CommandPalette from "./components/global/CommandPalette";
import Cursor from "./components/global/Cursor";
import Loader from "./components/global/Loader";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import { useApp } from "./context/AppContext";

const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  const location = useLocation();
  const { scrollTo } = useApp();

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[300] -translate-y-24 rounded-full bg-fg px-4 py-2 text-sm text-bg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Loader />
      <Navbar />
      <CommandPalette />
      <Cursor />
      <BackToTop />
      <div className="grain" aria-hidden="true" />

      <AnimatePresence mode="wait" onExitComplete={() => scrollTo("top", { immediate: true })}>
        <Suspense fallback={null} key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
    </MotionConfig>
  );
}
