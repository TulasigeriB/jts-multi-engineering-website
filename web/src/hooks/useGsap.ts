import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/animations";

/**
 * Runs GSAP setup scoped to a root element, inside a matchMedia context so every
 * tween, ScrollTrigger and SplitText created there is reverted on unmount or when
 * the media conditions change. Selector strings inside `setup` resolve within the root.
 */
export function useGsap<T extends HTMLElement = HTMLElement>(
  setup: (mm: gsap.MatchMedia, root: T) => void,
  deps: unknown[] = [],
) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    setup(mm, root);
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
