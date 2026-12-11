import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../../lib/animations";

interface ScrollApi {
  /** Scrolls to a selector, element or pixel offset. Uses Lenis when motion is allowed. */
  scrollTo: (target: string | HTMLElement | number, options?: { offset?: number; immediate?: boolean }) => void;
  /** Pauses page scrolling (menus, dialogs). Calls nest; each lock() needs one unlock(). */
  lock: () => void;
  unlock: () => void;
}

const ScrollContext = createContext<ScrollApi | null>(null);

export function useScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("useScroll must be used inside <SmoothScroll>");
  return ctx;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);

  useEffect(() => {
    if (!prefersReducedMotion()) {
      const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
      lenisRef.current = lenis;
      if (import.meta.env.DEV) (window as unknown as { __lenis: Lenis }).__lenis = lenis;

      // Keep ScrollTrigger in step with Lenis: one clock (GSAP's ticker) drives both.
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    }
  }, []);

  useEffect(() => {
    // Recalculate trigger positions once fonts and images have settled.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  const scrollTo = useCallback<ScrollApi["scrollTo"]>((target, options = {}) => {
    const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
    if (el === null) return;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(el, { offset: options.offset ?? 0, duration: 1.6, immediate: options.immediate, force: true });
    } else if (typeof el === "number") {
      window.scrollTo({ top: el, behavior: "auto" });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + (options.offset ?? 0);
      window.scrollTo({ top, behavior: "auto" });
    }
  }, []);

  const lock = useCallback(() => {
    locks.current += 1;
    lenisRef.current?.stop();
    document.documentElement.style.overflow = "hidden";
  }, []);

  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current === 0) {
      lenisRef.current?.start();
      document.documentElement.style.overflow = "";
    }
  }, []);

  const api = useMemo(() => ({ scrollTo, lock, unlock }), [scrollTo, lock, unlock]);

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}
