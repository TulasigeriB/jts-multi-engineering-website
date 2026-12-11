import type { ReactNode } from "react";
import { useGsap } from "../../hooks/useGsap";
import { MQ, drawRule, revealOnScroll } from "../../lib/animations";
import { AnimatedText } from "./AnimatedText";

interface Props {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  id?: string;
}

/** Section opener: index + eyebrow on a hairline, a large headline and an optional intro. */
export function SectionHeading({ index, eyebrow, title, intro, tone = "dark", id }: Props) {
  const muted = tone === "dark" ? "text-fog" : "text-slate";
  const rule = tone === "dark" ? "bg-paper/15" : "bg-ink/15";
  const accent = tone === "dark" ? "text-accent" : "text-accent-deep";

  const ref = useGsap<HTMLDivElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      drawRule(root.querySelector("[data-rule]"), root);
      revealOnScroll(root.querySelectorAll("[data-fade]"), root, { delay: 0.3 });
    });
  });

  return (
    <div ref={ref} className="mb-14 md:mb-20">
      <div className="flex items-center gap-4">
        <span data-fade className={`eyebrow tnum ${accent}`}>{index}</span>
        <span data-fade className={`eyebrow ${muted}`}>{eyebrow}</span>
        <span data-rule className={`h-px flex-1 ${rule}`} />
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
        <AnimatedText as="h2" id={id} className="text-[clamp(2.25rem,5.2vw,4.75rem)] font-semibold leading-[1.02] lg:col-span-8">
          {title}
        </AnimatedText>
        {intro && (
          <p data-fade className={`max-w-[46ch] text-base md:text-lg lg:col-span-4 ${muted}`}>
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
