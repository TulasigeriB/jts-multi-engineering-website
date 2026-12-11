import { useEffect, useRef, useState } from "react";
import { MQ, gsap } from "../../lib/animations";

/** Small trailing ring for fine pointers. Grows and shows a label over [data-cursor] targets. Decorative only. */
export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MQ.cursor, () => {
      gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
      const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
      let shown = false;

      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        if (!shown) {
          gsap.set(el, { x: e.clientX, y: e.clientY });
          gsap.to(el, { autoAlpha: 1, duration: 0.3 });
          shown = true;
        }
        x(e.clientX);
        y(e.clientY);
      };
      const over = (e: PointerEvent) => {
        const t = (e.target as Element).closest<HTMLElement>("[data-cursor], a, button");
        const text = t?.dataset.cursor ?? "";
        setLabel(text);
        gsap.to(el, { scale: text ? 3.2 : t ? 1.6 : 1, duration: 0.5, ease: "expo.out" });
      };
      const leave = () => {
        gsap.to(el, { autoAlpha: 0, duration: 0.3 });
        shown = false;
      };

      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerover", over, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerover", over);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-5 w-5 items-center justify-center rounded-full border border-paper mix-blend-difference [@media(pointer:fine)]:flex"
      style={{ visibility: "hidden" }}
    >
      <span className="whitespace-nowrap font-mono text-[3px] uppercase tracking-[0.15em] text-paper">{label}</span>
    </div>
  );
}
