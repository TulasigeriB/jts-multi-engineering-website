import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

export { gsap, ScrollTrigger, SplitText };

/** Media queries shared by CSS (see the `pin` variant in index.css) and GSAP matchMedia. */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktopMotion: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  cursor: "(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)",
} as const;

export const EASE = {
  out: "expo.out",
  inOut: "power3.inOut",
} as const;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fade-and-rise reveal for a set of elements as they enter the viewport. */
export function revealOnScroll(targets: gsap.TweenTarget, trigger: Element, opts: gsap.TweenVars = {}) {
  return gsap.from(targets, {
    y: 40,
    autoAlpha: 0,
    duration: 1.2,
    ease: EASE.out,
    stagger: 0.08,
    ...opts,
    scrollTrigger: { trigger, start: "top 82%", once: true },
  });
}

/** Draws a hairline from left to right when it enters the viewport. */
export function drawRule(target: gsap.TweenTarget, trigger: Element) {
  return gsap.from(target, {
    scaleX: 0,
    transformOrigin: "left center",
    duration: 1.6,
    ease: EASE.inOut,
    scrollTrigger: { trigger, start: "top 88%", once: true },
  });
}
