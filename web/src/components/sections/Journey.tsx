import { SectionHeading } from "../ui/SectionHeading";
import { useGsap } from "../../hooks/useGsap";
import { MQ, gsap, revealOnScroll } from "../../lib/animations";
import { journey, roadmap } from "../../data/company";

export function Journey() {
  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      const list = root.querySelector("[data-timeline]")!;
      gsap.from("[data-axis]", { scaleX: 0, scaleY: 0, duration: 2.2, ease: "power3.inOut", scrollTrigger: { trigger: list, start: "top 80%", once: true } });
      revealOnScroll(list.querySelectorAll("li"), list, { stagger: 0.12, delay: 0.3 });
      revealOnScroll(root.querySelectorAll("[data-plan]"), root.querySelector("[data-plans]")!, { stagger: 0.15 });
    });
  });

  return (
    <section ref={ref} id="journey" aria-labelledby="journey-title" className="bg-paper py-24 text-ink md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionHeading tone="light" id="journey-title" index="08" eyebrow="Journey & roadmap" title="2013 to 2027: from tool room to casting." />

        <ol data-timeline className="relative grid gap-10 pl-10 lg:grid-cols-6 lg:gap-6 lg:pl-0 lg:pt-12">
          <span aria-hidden data-axis className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-ink/30 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[7px] lg:h-px lg:w-auto lg:origin-left" />
          {journey.map((m) => (
            <li key={m.year} className="relative">
              <span
                aria-hidden
                className={`absolute -left-10 top-1.5 h-[15px] w-[15px] lg:-top-12 lg:left-0 ${
                  m.planned ? "border-2 border-accent-deep bg-paper" : m.year === 2026 ? "bg-accent-deep" : "bg-ink"
                }`}
              />
              <p className="tnum font-mono text-2xl font-medium">{m.year}</p>
              <p className="mt-2 flex items-center gap-2 font-display text-lg font-semibold">
                {m.title}
                {m.planned && <span className="eyebrow border border-accent-deep px-1.5 py-0.5 !text-[9px] text-accent-deep">Planned</span>}
              </p>
              <p className="mt-2 text-sm text-slate">{m.text}</p>
            </li>
          ))}
        </ol>

        <div data-plans className="mt-24 grid gap-px bg-ink/15 md:mt-32 md:grid-cols-2">
          {roadmap.map((r, i) => (
            <article data-plan key={r.title} className="bg-paper p-8 md:p-12">
              <p className="eyebrow text-accent-deep">Planned · 2027 · {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-6 text-3xl font-semibold leading-tight md:text-4xl">{r.title}</h3>
              <ul className="mt-6 space-y-3 text-slate">
                {r.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-accent-deep" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
