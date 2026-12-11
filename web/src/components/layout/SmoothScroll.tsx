import { createContext, useCallback, useContext, useMemo, useRef, type ReactNode } from "react";

interface ScrollApi {
  /** Scrolls to a selector or element, below the sticky header. Native smooth scrolling (none with reduced motion). */
  scrollTo: (target: string | HTMLElement) => void;
  /** Pauses page scrolling (dialogs). Calls nest; each lock() needs one unlock(). */
  lock: () => void;
  unlock: () => void;
}

const ScrollContext = createContext<ScrollApi | null>(null);

export function useScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("useScroll must be used inside <SmoothScroll>");
  return ctx;
}

/** Plain browser scrolling with a small shared API for in-page links and dialogs. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const locks = useRef(0);

  const scrollTo = useCallback<ScrollApi["scrollTo"]>((target) => {
    const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
    el?.scrollIntoView({ block: "start" });
  }, []);

  const lock = useCallback(() => {
    locks.current += 1;
    document.documentElement.style.overflow = "hidden";
  }, []);

  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current === 0) document.documentElement.style.overflow = "";
  }, []);

  const api = useMemo(() => ({ scrollTo, lock, unlock }), [scrollTo, lock, unlock]);
  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}
