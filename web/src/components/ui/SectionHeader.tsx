import type { ReactNode } from "react";

interface Props {
  id: string;
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}

/** Section heading: short kicker, plain title, optional intro paragraph. */
export function SectionHeader({ id, kicker, title, intro, className = "" }: Props) {
  return (
    <header data-reveal className={`max-w-[760px] ${className}`}>
      <p className="kicker">{kicker}</p>
      <h2 id={id} className="mt-3 text-[clamp(1.75rem,3vw,2.375rem)] font-bold">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg text-body">{intro}</p>}
    </header>
  );
}
