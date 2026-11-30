import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { keywordsForPath } from "@/lib/keywords";

/**
 * Keeps <meta name="keywords"> in sync with the current route.
 *
 * This exists for the few engines that still read it (and as documentation of
 * each page's target terms). Google has ignored the tag since 2009, so the
 * terms above must also appear in the page title, H1 and body copy to matter.
 */
export const usePageKeywords = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const content = keywordsForPath(pathname).join(", ");

    let tag = document.querySelector<HTMLMetaElement>('meta[name="keywords"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.name = "keywords";
      document.head.appendChild(tag);
    }
    tag.content = content;
  }, [pathname]);
};
