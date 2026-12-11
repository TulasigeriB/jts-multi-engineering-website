import { useEffect, type CSSProperties } from "react";

/** Stagger index for a [data-reveal] element: each step delays its entrance by 80 ms. */
export const delay = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Fades and lifts [data-reveal] elements into view as they scroll in.
 * Only active when <html> has the "motion" class (set in index.html when reduced motion is off),
 * so the prerendered page and reduced-motion visitors always see the content.
 */
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("motion") || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const watch = () => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    watch();
    root.classList.add("reveal-ready");
    return () => io.disconnect();
  }, []);
}
