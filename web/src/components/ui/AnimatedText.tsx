import { createElement, type ReactNode } from "react";
import { useGsap } from "../../hooks/useGsap";
import { EASE, MQ, SplitText, gsap } from "../../lib/animations";

type Tag = "h1" | "h2" | "h3" | "p" | "blockquote";

interface Props {
  as?: Tag;
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

/** Masked line-by-line reveal as the text scrolls into view. Static text when motion is reduced. */
export function AnimatedText({ as = "h2", children, className, id, delay = 0 }: Props) {
  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      const split = SplitText.create(root, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.3,
            delay,
            ease: EASE.out,
            stagger: 0.09,
            scrollTrigger: { trigger: root, start: "top 86%", once: true },
          }),
      });
      return () => split.revert();
    });
  });

  return createElement(as, { ref, className, id }, children);
}
