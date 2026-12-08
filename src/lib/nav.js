import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router";
import { useApp } from "../context/AppContext";

export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "code", label: "Code" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

/** Scroll to a home-page section, navigating home first if needed. */
export function useGoToSection() {
  const { scrollTo } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (id) => {
      if (pathname === "/") scrollTo(id === "top" ? "top" : `#${id}`);
      else navigate("/", { state: { scrollTo: id } });
    },
    [pathname, navigate, scrollTo]
  );
}
