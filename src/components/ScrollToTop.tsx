import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Resets scroll on route changes so a new page always opens at the top.
 * Deep links such as /#about still jump to their section.
 * "instant" is used because the site enables smooth scrolling globally.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "instant", block: "start" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
