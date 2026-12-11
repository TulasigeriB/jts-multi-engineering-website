import { SectionHeading } from "../ui/SectionHeading";
import { useGsap } from "../../hooks/useGsap";
import { MQ, gsap } from "../../lib/animations";
import { mouldRoute, processCommitment, processSteps } from "../../data/company";

export function ProductionProcess() {
  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      const list = root.querySelector("[data-steps]")!;
      gsap.fromTo(
        "[data-line]",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 65%", end: "bottom 65%", scrub: true } },
      );
      root.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
        gsap.from(step.querySelectorAll("[data-step-fade]"), {
          y: 30,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: { trigger: step, start: "top 75%", once: true },
        });
        gsap.to(step.querySelector("[data-node]"), {
          backgroundColor: "#e0652a",
          borderColor: "#e0652a",
          duration: 0.4,
          scrollTrigger: { trigger: step, start: "top 65%", toggleActions: "play none none reverse" },
        });
      });
      gsap.from("[data-route] li", {
        autoAlpha: 0,
        x: -20,
        stagger: 0.15,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-route]", start: "top 85%", once: true },
      });
    });
  });

  return (
    <section ref={ref} id="process" aria-labelledby="process-title" className="bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionHeading
          id="process-title"
          index="04"
          eyebrow="Engineering & production process"
          title="A transparent route from drawing to first article."
        />

        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="text-lg text-paper/80">{processCommitment}</p>
              <div className="mt-10 border-t border-paper/10 pt-6">
                <p className="eyebrow text-fog">Injection mould route</p>
                <ol data-route className="mt-5 flex flex-wrap items-center gap-2 font-mono text-sm">
                  {mouldRoute.map((r, i) => (
                    <li key={r} className="flex items-center gap-2">
                      <span className="border border-paper/20 px-3 py-1.5">{r}</span>
                      {i < mouldRoute.length - 1 && <span aria-hidden className="text-accent">→</span>}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <ol data-steps className="relative lg:col-span-7 lg:col-start-6">
            <span aria-hidden className="absolute bottom-0 left-[11px] top-0 w-px bg-paper/10" />
            <span aria-hidden data-line className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-accent" />
            {processSteps.map((s, i) => (
              <li data-step key={s.title} className="relative pb-16 pl-14 last:pb-0 md:pb-24">
                <span data-node aria-hidden className="absolute left-0 top-2 h-[23px] w-[23px] border border-paper/30 bg-ink" />
                <p data-step-fade className="eyebrow tnum text-accent">
                  Step {String(i + 1).padStart(2, "0")}
                </p>
                <h3 data-step-fade className="mt-3 text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-[1.05]">
                  {s.title}
                </h3>
                <p data-step-fade className="mt-4 max-w-[46ch] text-lg text-fog">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
