import { SectionHeading } from "../ui/SectionHeading";
import { useGsap } from "../../hooks/useGsap";
import { MQ, revealOnScroll } from "../../lib/animations";
import { customers, engagements, industries } from "../../data/company";

export function Industries() {
  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      revealOnScroll(root.querySelectorAll("[data-industry]"), root.querySelector("[data-industries]")!, { y: 60, stagger: 0.07 });
      revealOnScroll(root.querySelectorAll("[data-engagement]"), root.querySelector("[data-engagements]")!, { stagger: 0.15 });
    });
  });

  return (
    <section ref={ref} id="industries" aria-labelledby="industries-title" className="overflow-hidden bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionHeading
          id="industries-title"
          index="06"
          eyebrow="Industries & applications"
          title="Tooling and parts for the sectors we already serve."
        />

        <ul data-industries className="border-t border-paper/10">
          {industries.map((ind, i) => (
            <li
              data-industry
              key={ind.name}
              className="group grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-b border-paper/10 py-6 md:grid-cols-[5rem_1fr_minmax(0,24rem)] md:py-8"
            >
              <span className="eyebrow tnum text-fog transition-colors group-hover:text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-[clamp(1.75rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] transition-transform duration-700 ease-(--ease-expo) group-hover:translate-x-3">
                {ind.name}
              </span>
              <span className="col-start-2 mt-2 text-sm text-fog md:col-start-3 md:mt-0 md:text-right">{ind.note}</span>
            </li>
          ))}
        </ul>

        <div className="mt-24 md:mt-32">
          <p className="eyebrow text-fog">Proven track record</p>
          <div data-engagements className="mt-8 grid gap-px bg-paper/10 md:grid-cols-2">
            {engagements.map((e) => (
              <article data-engagement key={e.client} className="bg-coal p-8 md:p-12">
                <p className="eyebrow text-accent">{e.sector}</p>
                <h3 className="mt-6 text-3xl font-semibold md:text-4xl">{e.client}</h3>
                <p className="mt-4 max-w-[52ch] text-fog">{e.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-20 border-y border-paper/10 py-8">
        <p className="eyebrow mx-auto mb-6 max-w-[1600px] px-5 text-fog md:px-10">Customers include</p>
        <div className="group overflow-hidden motion-reduce:hidden">
          <div className="flex w-max [animation:marquee_40s_linear_infinite] group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {customers.map((c) => (
                <li key={c} className="flex items-center whitespace-nowrap px-8 font-display text-[clamp(1.5rem,3vw,2.75rem)] font-semibold tracking-[-0.03em] text-paper/80">
                  {c}
                  <span aria-hidden className="ml-16 h-2 w-2 bg-accent" />
                </li>
              ))}
            </ul>
          ))}
          </div>
        </div>
        <ul className="mx-auto hidden max-w-[1600px] flex-wrap gap-x-8 gap-y-3 px-5 font-display text-2xl font-semibold md:px-10 motion-reduce:flex">
          {customers.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
