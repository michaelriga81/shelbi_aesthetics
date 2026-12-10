import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    if (!hash) return;
    // Let the new page render, then jump to the anchor (e.g. /terms-of-service#mobile-terms)
    const t = window.setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    }, 120);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return null;
}
