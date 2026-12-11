import { ShieldCheck } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Counter } from "../ui/Counter";
import { useGsap } from "../../hooks/useGsap";
import { MQ, gsap, revealOnScroll } from "../../lib/animations";
import { qualityControl } from "../../data/company";

export function QualityControl() {
  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      const flow = root.querySelector("[data-flow]")!;
      gsap.from("[data-flow-line]", { scaleX: 0, transformOrigin: "left", duration: 1.8, ease: "power3.inOut", scrollTrigger: { trigger: flow, start: "top 85%", once: true } });
      gsap.from("[data-flow] li", { autoAlpha: 0, y: 20, stagger: 0.25, duration: 1, ease: "expo.out", scrollTrigger: { trigger: flow, start: "top 85%", once: true } });
      revealOnScroll(root.querySelectorAll("[data-row]"), root.querySelector("[data-table]")!, { y: 20, stagger: 0.06 });
    });
  });

  return (
    <section ref={ref} id="quality" aria-labelledby="quality-title" className="bg-paper-2 py-24 text-ink md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionHeading
          tone="light"
          id="quality-title"
          index="05"
          eyebrow="Quality control & inspection"
          title="Inspected at every stage, measured on the shop floor."
          intro="A dedicated quality team inspects work in progress, at each stage and at final inspection. Inspection reports go with each delivery."
        />

        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-[clamp(7rem,16vw,14rem)] font-semibold leading-[0.8] tracking-[-0.06em]">
              <Counter value={qualityControl.teamSize} />
            </p>
            <p className="mt-6 text-2xl font-semibold">Member qualified inspection team</p>

            <div data-flow className="relative mt-12">
              <span aria-hidden className="absolute left-0 right-0 top-[11px] h-px bg-ink/15" />
              <span aria-hidden data-flow-line className="absolute left-0 right-0 top-[11px] h-px bg-accent-deep" />
              <ol className="relative grid grid-cols-3">
                {qualityControl.stages.map((s, i) => (
                  <li key={s}>
                    <span aria-hidden className="block h-[23px] w-[23px] border border-accent-deep bg-paper-2" />
                    <span className="eyebrow tnum mt-4 block text-slate">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mt-1 block font-display text-xl font-semibold">{s}</span>
                  </li>
                ))}
              </ol>
            </div>

            <p className="mt-12 flex items-start gap-3 border-t border-ink/15 pt-6 text-sm text-slate">
              <ShieldCheck size={20} aria-hidden className="mt-0.5 shrink-0 text-accent-deep" />
              {qualityControl.certification}
            </p>
          </div>

          <div data-table className="lg:col-span-6 lg:col-start-7">
            <table className="w-full border-collapse text-left">
              <caption className="eyebrow mb-4 text-left text-slate">Inspection equipment</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Instrument</th>
                  <th scope="col">Specification / range</th>
                </tr>
              </thead>
              <tbody>
                {qualityControl.instruments.map((ins, i) => (
                  <tr data-row key={ins.name} className="border-t border-ink/15 last:border-b">
                    <td className="eyebrow tnum w-12 py-5 align-baseline text-slate">{String(i + 1).padStart(2, "0")}</td>
                    <th scope="row" className="py-5 pr-4 align-baseline font-display text-lg font-semibold md:text-xl">
                      {ins.name}
                    </th>
                    <td className="tnum py-5 text-right align-baseline font-mono text-sm md:text-base">{ins.spec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
