import { useState } from "react";
import type { ImageAsset } from "../../assets/images";
import { useGsap } from "../../hooks/useGsap";
import { EASE, MQ, gsap } from "../../lib/animations";

interface Props {
  image: ImageAsset;
  className?: string;
  imgClassName?: string;
  caption?: string;
  /** Show a small "Manufacturer image" tag on catalogue shots. Default true. */
  tagSource?: boolean;
  eager?: boolean;
  /** Parallax drift inside the frame while scrolling. */
  parallax?: boolean;
}

/** Image that wipes open on scroll, with a lazy load, a loading tone and an error fallback. */
export function RevealImage({ image, className = "", imgClassName = "", caption, tagSource = true, eager, parallax }: Props) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      const frame = root.querySelector("[data-frame]");
      const img = root.querySelector("img");
      gsap.fromTo(frame, { clipPath: "inset(0% 0% 100% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.5,
        ease: EASE.inOut,
        scrollTrigger: { trigger: root, start: "top 88%", once: true },
      });
      gsap.from(img, { scale: 1.2, duration: 2, ease: EASE.out, scrollTrigger: { trigger: root, start: "top 88%", once: true } });
      if (parallax && img) {
        gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });
      }
    });
  });

  const manufacturer = image.kind === "manufacturer";

  return (
    <figure ref={ref} className={className}>
      <div
        data-frame
        className={`group relative overflow-hidden ${manufacturer ? "bg-white" : "bg-steel"} ${state === "loading" ? "animate-pulse" : ""}`}
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
      >
        {state === "error" ? (
          <div className="absolute inset-0 grid place-items-center p-4 text-center font-mono text-xs text-fog">Image unavailable</div>
        ) : (
          <img
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onLoad={() => setState("ready")}
            onError={() => setState("error")}
            className={`h-full w-full transition-transform duration-[1.4s] ease-(--ease-expo) group-hover:scale-[1.04] ${manufacturer ? "object-contain p-[6%]" : "object-cover"} ${imgClassName}`}
          />
        )}
        {manufacturer && tagSource && (
          <span className="eyebrow absolute bottom-2 left-2 bg-ink/80 px-2 py-1 !text-[9px] text-paper">Manufacturer image</span>
        )}
      </div>
      {caption && <figcaption className="eyebrow mt-3 text-fog">{caption}</figcaption>}
    </figure>
  );
}
