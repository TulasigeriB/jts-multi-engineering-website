import { SectionHeading } from "../ui/SectionHeading";
import { RevealImage } from "../ui/RevealImage";
import { AnimatedText } from "../ui/AnimatedText";
import { Counter } from "../ui/Counter";
import { useGsap } from "../../hooks/useGsap";
import { MQ, revealOnScroll } from "../../lib/animations";
import { images } from "../../assets/images";
import { leadership } from "../../data/company";

export function Leadership() {
  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      revealOnScroll(root.querySelectorAll("[data-group]"), root.querySelector("[data-groups]")!, { stagger: 0.12 });
    });
  });

  return (
    <section ref={ref} id="leadership" aria-labelledby="leadership-title" className="bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionHeading id="leadership-title" index="09" eyebrow="Leadership" title="Built by a team that has bought, inspected and approved parts for leading OEMs." />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <RevealImage image={images.ownerPortrait} className="max-w-[260px]" />
            <p className="mt-6 font-display text-2xl font-semibold">{leadership.name}</p>
            <p className="text-accent">{leadership.role}</p>
            <p className="mt-8 flex items-baseline gap-3">
              <span className="font-display text-6xl font-semibold tracking-[-0.04em]">
                <Counter value={leadership.experienceYears} />+
              </span>
              <span className="text-sm text-fog">years with leading OEMs</span>
            </p>
          </div>

          <div className="lg:col-span-8">
            <p className="max-w-[60ch] text-lg text-paper/80">{leadership.intro}</p>
            <div data-groups className="mt-12 grid gap-px bg-paper/10 md:grid-cols-3">
              {leadership.groups.map((g) => (
                <div data-group key={g.title} className="bg-ink p-6 md:pr-8">
                  <h3 className="eyebrow text-fog">{g.title}</h3>
                  <ul className="mt-5 space-y-3 text-sm">
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <figure className="mt-16 border-l-2 border-accent pl-6 md:pl-10">
              <p className="max-w-[62ch] text-paper/80">{leadership.statement}</p>
              <AnimatedText as="blockquote" className="mt-6 font-display text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-[1.08]">
                “{leadership.promise}”
              </AnimatedText>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
