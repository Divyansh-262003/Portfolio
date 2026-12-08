import { ArrowLeft } from "lucide-react";
import PageTransition from "../components/layout/PageTransition";
import MagneticButton from "../components/ui/MagneticButton";
import { useDocumentTitle } from "../lib/hooks";
import { useNavigate } from "react-router";

export default function NotFound() {
  useDocumentTitle("Page not found");
  const navigate = useNavigate();
  return (
    <PageTransition>
      <main id="main" className="container-x flex min-h-screen flex-col items-center justify-center text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="text-metal mt-4 font-display text-[clamp(6rem,22vw,16rem)] font-bold leading-none tracking-[-0.06em]">404</h1>
        <p className="mt-4 max-w-md text-muted">This page drifted out of orbit. Let's get you back.</p>
        <MagneticButton className="mt-10" onClick={() => navigate("/")}>
          <ArrowLeft size={16} /> Back home
        </MagneticButton>
      </main>
    </PageTransition>
  );
}
