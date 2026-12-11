import { SectionHeading } from "../ui/SectionHeading";
import { RevealImage } from "../ui/RevealImage";
import { Counter } from "../ui/Counter";
import { useGsap } from "../../hooks/useGsap";
import { MQ, revealOnScroll } from "../../lib/animations";
import { images } from "../../assets/images";
import { company, stats, strengths } from "../../data/company";

export function CompanyIntro() {
  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      revealOnScroll(root.querySelectorAll("[data-copy]"), root.querySelector("[data-copy]")!);
      revealOnScroll(root.querySelectorAll("[data-stat]"), root.querySelector("[data-stats]")!, { stagger: 0.1 });
      revealOnScroll(root.querySelectorAll("[data-strength]"), root.querySelector("[data-strengths]")!, { stagger: 0.1 });
    });
  });

  return (
    <section ref={ref} id="company" aria-labelledby="company-title" className="relative bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionHeading
          id="company-title"
          index="01"
          eyebrow="Company"
          title={
            <>
              A tool-room legacy from 2013, now a <span className="text-accent">one-window</span> tooling partner.
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 text-lg text-paper/80 lg:col-span-5 lg:pt-4">
            {company.overview.map((p) => (
              <p data-copy key={p.slice(0, 20)}>
                {p}
              </p>
            ))}
            <p data-copy className="text-paper/80">
              Design input to delivery, under one roof: DFM review, machining, fitting, trials and inspection are all done in-house.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <RevealImage image={images.facilityBuilding} caption="JTS works · Rajajinagar Industrial Town, Bengaluru" parallax className="max-w-[620px] lg:ml-auto" />
          </div>
        </div>

        <dl data-stats className="mt-24 grid grid-cols-2 border-t border-paper/10 md:mt-32 lg:grid-cols-5">
          {stats.map((s, i) => (
            <div
              data-stat
              key={s.label}
              className={`border-b border-paper/10 py-8 pr-4 lg:border-b-0 lg:pl-6 ${i > 0 ? "lg:border-l" : "lg:pl-0"} ${i % 2 === 1 ? "pl-4 border-l border-paper/10 lg:pl-6" : ""} ${i === 4 ? "col-span-2 lg:col-span-1" : ""}`}
            >
              <dt className="eyebrow text-fog">{s.label}</dt>
              <dd className="mt-4 font-display text-[clamp(2.5rem,4.6vw,4.25rem)] font-semibold leading-none tracking-[-0.04em]">
                {s.prefix && <span className="mr-2 align-top font-sans text-sm font-normal tracking-normal text-fog">{s.prefix}</span>}
                {s.value !== undefined ? <Counter value={s.value} /> : <span className="tnum">{s.display}</span>}
              </dd>
            </div>
          ))}
        </dl>

        <ol data-strengths className="mt-20 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((s, i) => (
            <li data-strength key={s.title} className="bg-ink p-6 md:p-8">
              <span className="eyebrow tnum text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm text-fog">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
