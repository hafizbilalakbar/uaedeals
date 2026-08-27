// ---------------------------------------------------------------------------
// seo.js — per-page document title / meta description / noindex
// ---------------------------------------------------------------------------

import { useEffect } from "react";

export function usePageMeta({ title, description, noindex = false } = {}) {
  useEffect(() => {
    const prevTitle = document.title;
    const prevDescription = document
      .querySelector('meta[name="description"]')
      ?.getAttribute("content");
    const prevRobots = document.querySelector('meta[name="robots"]')?.getAttribute("content");

    if (title) document.title = title;

    let descEl = document.querySelector('meta[name="description"]');
    if (description) {
      if (!descEl) {
        descEl = document.createElement("meta");
        descEl.name = "description";
        document.head.appendChild(descEl);
      }
      descEl.setAttribute("content", description);
    }

    let robotsEl = document.querySelector('meta[name="robots"]');
    if (noindex) {
      if (!robotsEl) {
        robotsEl = document.createElement("meta");
        robotsEl.name = "robots";
        document.head.appendChild(robotsEl);
      }
      robotsEl.setAttribute("content", "noindex, nofollow");
    } else if (robotsEl && robotsEl.getAttribute("content")?.includes("noindex")) {
      robotsEl.setAttribute("content", prevRobots || "index, follow");
    }

    return () => {
      document.title = prevTitle || document.title;
      if (descEl && prevDescription !== undefined) descEl.setAttribute("content", prevDescription);
    };
  }, [title, description, noindex]);
}