import { useGsap } from "../../hooks/useGsap";
import { MQ, gsap } from "../../lib/animations";

interface Props {
  value: number;
  className?: string;
}

const fmt = new Intl.NumberFormat("en-IN");

/** Counts up to a verified figure once in view. Renders the final value without JS or motion. */
export function Counter({ value, className }: Props) {
  const ref = useGsap<HTMLSpanElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      const state = { n: 0 };
      gsap.to(state, {
        n: value,
        duration: 2.2,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 90%", once: true },
        onUpdate: () => {
          root.textContent = fmt.format(Math.round(state.n));
        },
      });
      root.textContent = "0";
      return () => {
        root.textContent = fmt.format(value);
      };
    });
  }, [value]);

  return (
    <span ref={ref} className={`tnum ${className ?? ""}`}>
      {fmt.format(value)}
    </span>
  );
}
