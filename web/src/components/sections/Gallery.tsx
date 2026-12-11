import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Modal } from "../ui/Modal";
import { useGsap } from "../../hooks/useGsap";
import { MQ, gsap } from "../../lib/animations";
import { images, type ImageAsset } from "../../assets/images";

interface Shot {
  image: ImageAsset;
  caption: string;
  /** Grid placement on large screens. Spans keep each photo near its native size. */
  span: string;
}

const feature = { image: images.dieCastingDiePair, caption: "Die-casting dies" };

const shots: Shot[] = [
  { image: images.oerlikonJigBorer, caption: "Oerlikon jig borer", span: "lg:col-span-4" },
  { image: images.mouldBase1, caption: "Mould base", span: "lg:col-span-4 lg:mt-24" },
  { image: images.surfaceGrinder, caption: "Surface grinding bay", span: "lg:col-span-4 lg:mt-8" },
  { image: images.injectionMould2, caption: "Injection mould with side actions", span: "lg:col-span-5" },
  { image: images.rabomaRadialDrill, caption: "Raboma radial drill", span: "lg:col-span-3 lg:mt-20" },
  { image: images.injectionMould1, caption: "Core plate with inserts", span: "lg:col-span-4 lg:mt-6" },
  { image: images.fintekMilling, caption: "Fintek DRO milling", span: "lg:col-span-3 lg:mt-12" },
  { image: images.dieCastingDie1, caption: "Die-casting die halves", span: "lg:col-span-5" },
  { image: images.manfordMilling, caption: "Manford DRO milling", span: "lg:col-span-3 lg:mt-24" },
  { image: images.mouldBase2, caption: "Ground mould base plates", span: "lg:col-span-4 lg:col-start-2" },
  { image: images.handlingBay, caption: "Handling bay", span: "lg:col-span-4 lg:mt-16" },
  { image: images.machinedPlateAssembly, caption: "Machined plate assembly", span: "lg:col-span-3 lg:mt-4" },
];

const all = [feature, ...shots];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      // Feature photo opens from a framed crop to full width as it scrolls up the page.
      const fig = root.querySelector("[data-feature]")!;
      gsap.fromTo(
        fig,
        { clipPath: "inset(14% 22% 14% 22%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: fig, start: "top 90%", end: "center 55%", scrub: true } },
      );
      gsap.fromTo(fig.querySelector("img"), { scale: 1.35 }, { scale: 1, ease: "none", scrollTrigger: { trigger: fig, start: "top 90%", end: "center 55%", scrub: true } });

      root.querySelectorAll<HTMLElement>("[data-shot]").forEach((el, i) => {
        gsap.from(el, {
          y: 80 + (i % 3) * 30,
          autoAlpha: 0,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    });
  });

  const close = useCallback(() => setIndex(null), []);
  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + all.length) % all.length)), []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  const current = index === null ? null : all[index];

  return (
    <section ref={ref} id="gallery" aria-labelledby="gallery-title" className="bg-coal py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionHeading
          id="gallery-title"
          index="07"
          eyebrow="Manufacturing gallery"
          title="From the shop floor at Rajajinagar."
          intro="Photographs of our machines, moulds and dies. Select any image to view it larger."
        />

        <figure className="mx-auto max-w-[1180px]">
          <button
            type="button"
            data-feature
            data-cursor="View"
            onClick={() => setIndex(0)}
            className="grain group relative block w-full overflow-hidden bg-steel"
            style={{ aspectRatio: `${feature.image.width} / ${feature.image.height}` }}
          >
            <img
              src={feature.image.src}
              width={feature.image.width}
              height={feature.image.height}
              alt={feature.image.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <span className="sr-only">View larger: {feature.caption}</span>
          </button>
          <figcaption className="eyebrow mt-3 text-fog">01 · {feature.caption}</figcaption>
        </figure>

        <ul className="mt-16 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-24 lg:grid-cols-12 lg:gap-y-16">
          {shots.map((s, i) => (
            <li data-shot key={s.image.src} className={s.span}>
              <figure>
                <button
                  type="button"
                  data-cursor="View"
                  onClick={() => setIndex(i + 1)}
                  className="group relative block w-full overflow-hidden bg-steel"
                  style={{ aspectRatio: `${s.image.width} / ${s.image.height}` }}
                >
                  <img
                    src={s.image.src}
                    width={s.image.width}
                    height={s.image.height}
                    alt={s.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-[transform,filter] duration-[1.4s] ease-(--ease-expo) group-hover:scale-[1.05] group-hover:brightness-110"
                  />
                  <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center bg-ink/70 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 size={16} aria-hidden />
                  </span>
                  <span className="sr-only">View larger: {s.caption}</span>
                </button>
                <figcaption className="eyebrow mt-3 flex gap-3 text-fog">
                  <span className="tnum text-paper/50">{String(i + 2).padStart(2, "0")}</span>
                  {s.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <Modal open={current !== null} onClose={close} label={current ? `Image: ${current.caption}` : "Image viewer"} className="max-w-6xl">
        {current && index !== null && (
          <figure className="flex flex-col items-center">
            <img
              src={current.image.src}
              width={current.image.width}
              height={current.image.height}
              alt={current.image.alt}
              className="h-auto max-h-[72vh] w-full object-contain"
              style={{ maxWidth: Math.round(current.image.width * 1.6) }}
            />
            <figcaption className="mt-5 flex w-full max-w-3xl items-center justify-between gap-4">
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="grid h-11 w-11 place-items-center border border-paper/20 hover:border-paper">
                <ChevronLeft size={20} aria-hidden />
              </button>
              <span className="text-center text-sm">
                <span className="tnum mr-3 font-mono text-fog">
                  {String(index + 1).padStart(2, "0")} / {String(all.length).padStart(2, "0")}
                </span>
                {current.caption}
              </span>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className="grid h-11 w-11 place-items-center border border-paper/20 hover:border-paper">
                <ChevronRight size={20} aria-hidden />
              </button>
            </figcaption>
          </figure>
        )}
      </Modal>
    </section>
  );
}
