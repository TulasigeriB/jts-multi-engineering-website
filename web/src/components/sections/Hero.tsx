import { useEffect, useRef, useState } from "react";
import { ArrowRight, Move3d } from "lucide-react";
import { ScrollLink } from "../ui/ScrollLink";
import { MouldBaseDrawing } from "../ui/MouldBaseDrawing";
import { useGsap } from "../../hooks/useGsap";
import { EASE, MQ, gsap } from "../../lib/animations";
import { company } from "../../data/company";
import { heroChapters } from "../../data/heroStory";
import type { LabelFrame, ProductScene, SceneState } from "../../three/ProductScene";

type Status = "loading" | "ready" | "fallback";

const LABEL_SLOTS = 6;

/** True when the browser can create a WebGL2 or WebGL context. */
function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * 3D hero: the section pins and the page scroll walks through the four product lines.
 * Each product rises onto the stage, opens up (plates separate, mould halves part, die opens,
 * part spins) and shows one signature step. Reduced motion: no pinning, one still view,
 * and the products listed below.
 */
export function Hero() {
  const [cinematic] = useState(() => window.matchMedia(MQ.motion).matches);
  const [status, setStatus] = useState<Status>("loading");
  const [chapter, setChapter] = useState(0);
  const [hover, setHover] = useState<string | null>(null);
  const host = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<ProductScene | null>(null);
  const stateRef = useRef<Partial<SceneState>>(cinematic ? {} : { ...heroChapters[0].pose, product: 0, open0: 1, labels: 1 });
  const labelEls = useRef<(HTMLDivElement | null)[]>([]);

  // Load three.js only when the hero mounts, then hand it the current scroll pose.
  useEffect(() => {
    let disposed = false;
    let scene: ProductScene | null = null;
    (async () => {
      try {
        // Check for WebGL before downloading three.js, so the fallback shows at once
        if (!webglAvailable()) throw new Error("no webgl");
        const mod = await import("../../three/ProductScene");
        if (disposed || !host.current) return;
        scene = new mod.ProductScene(host.current, {
          onFrame: (labels: LabelFrame[], opacity: number) => {
            for (let i = 0; i < LABEL_SLOTS; i++) {
              const el = labelEls.current[i];
              const l = labels[i];
              if (!el) continue;
              if (!l) {
                el.style.opacity = "0";
                continue;
              }
              const text = el.lastElementChild as HTMLElement;
              if (text.textContent !== l.label) text.textContent = l.label;
              el.style.transform = `translate3d(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px, 0)`;
              el.style.opacity = l.visible ? String(opacity) : "0";
            }
          },
          onHover: setHover,
        });
        scene.setState(stateRef.current);
        sceneRef.current = scene;
        setStatus("ready");
        if (cinematic) {
          const intro = { v: 0 };
          gsap.to(intro, { v: 1, duration: 2.6, ease: "power3.out", delay: 0.1, onUpdate: () => scene?.setIntro(intro.v) });
        } else {
          scene.setIntro(1);
          scene.renderOnce();
        }
      } catch {
        if (!disposed) setStatus("fallback");
      }
    })();
    return () => {
      disposed = true;
      sceneRef.current = null;
      scene?.dispose();
    };
  }, [cinematic]);

  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      // Copy intro
      gsap
        .timeline({ defaults: { ease: EASE.out } })
        .from("[data-hero-line] > span", { yPercent: 115, duration: 1.5, stagger: 0.12 }, 0.3)
        .from("[data-hero-fade]", { y: 28, autoAlpha: 0, duration: 1.2, stagger: 0.1 }, 0.9);

      // Scroll story: pin the stage; per product: bring it on stage, open it, play its signature step
      const st: SceneState = { product: 0, az: 0.75, el: 0.34, dist: 17.5, ty: 0, labels: 0, open0: 0, open1: 0, open2: 0, open3: 0, fx0: 0, fx1: 0, fx2: 0, fx3: 0 };
      stateRef.current = st;
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: `+=${mobile ? 360 : 440}%`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });
      const mids: number[] = [];
      heroChapters.forEach((c) => {
        const i = c.product;
        const start = tl.duration();
        tl.to(st, { product: i, ...c.pose, labels: 0, duration: 1 });
        mids.push(start + 0.5);
        tl.to(st, { [`open${i}`]: 1, labels: 1, duration: 0.8 });
        tl.to(st, { [`fx${i}`]: 1, duration: 1, ease: "none" });
        tl.to({}, { duration: 0.35 });
      });
      tl.eventCallback("onUpdate", () => {
        sceneRef.current?.setState(st);
        const t = tl.time();
        const idx = mids.filter((m) => t >= m).length;
        setChapter((prev) => (prev === idx ? prev : idx));
      });
    });
  });

  const active = heroChapters[chapter - 1];

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative bg-ink">
      <div className="grain relative isolate h-[100svh] min-h-[620px] overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(90%_70%_at_70%_45%,#1f2630_0%,#0b0d10_70%)]" />

        {/* 3D stage */}
        <div
          ref={host}
          role="img"
          aria-label="Illustrative 3D models of our four product lines, shown in turn as you scroll: a mould base, a plastic injection mould, a die-casting die and a precision machined part"
          className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${status === "ready" ? "opacity-100" : "opacity-0"}`}
        />
        {/* Small screens: darken the lower half so the copy stays readable over the model */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-ink via-ink/85 to-transparent lg:hidden" />
        {status !== "ready" && (
          <div aria-hidden className="absolute inset-0 -z-10 flex items-start justify-center pt-20 text-paper/20 lg:items-center lg:justify-end lg:pr-[6%] lg:pt-0">
            <MouldBaseDrawing className="w-[min(80vw,640px)]" />
            {status === "loading" && (
              <span className="eyebrow absolute bottom-28 right-6 text-fog md:right-10">Loading 3D model…</span>
            )}
          </div>
        )}

        {/* Part labels that track the model (exploded view) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
          {Array.from({ length: LABEL_SLOTS }, (_, i) => (
            <div
              key={i}
              ref={(el) => {
                labelEls.current[i] = el;
              }}
              className="absolute left-0 top-0 flex items-center gap-2 opacity-0 will-change-transform"
            >
              <span className="h-1.5 w-1.5 -translate-x-1/2 bg-accent" />
              <span className="h-px w-10 bg-paper/40" />
              <span className="eyebrow whitespace-nowrap bg-ink/70 px-2 py-1 !text-[10px] text-paper backdrop-blur-sm" />
            </div>
          ))}
        </div>

        {/* Copy */}
        <div className="pointer-events-none mx-auto flex h-full w-full max-w-[1600px] flex-col justify-end px-5 pb-28 pt-28 md:px-10 lg:justify-center lg:pb-24">
          <div className="relative max-w-[620px]">
            {/* Chapter 0: intro */}
            <div
              className={`pointer-events-auto transition-[opacity,transform] duration-700 ease-(--ease-expo) ${
                chapter === 0 ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-6 opacity-0"
              }`}
              aria-hidden={cinematic && chapter !== 0 ? true : undefined}
            >
              <p data-hero-fade className="eyebrow text-accent">
                Bengaluru, India · Est. {company.established}
              </p>
              <h1 id="hero-title" className="mt-5 text-[clamp(2.6rem,6.6vw,6.5rem)] font-semibold leading-[0.94] tracking-[-0.05em]">
                <span data-hero-line className="block overflow-hidden pb-[0.06em]">
                  <span className="block">Precision machining.</span>
                </span>
                <span data-hero-line className="block overflow-hidden pb-[0.06em]">
                  <span className="block text-fog">Practical partnership.</span>
                </span>
              </h1>
              <p data-hero-fade className="mt-6 max-w-[50ch] text-base text-paper/80 md:text-lg">
                <span className="font-semibold text-paper">{company.name}.</span> {company.heroSummary}
              </p>
              <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
                <ScrollLink
                  href="#infrastructure"
                  data-cursor="Explore"
                  className="group inline-flex h-14 items-center gap-3 bg-accent px-7 font-semibold text-ink transition-colors hover:bg-paper"
                >
                  Explore Capabilities <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
                </ScrollLink>
                <ScrollLink
                  href="#contact"
                  className="inline-flex h-14 items-center border border-paper/40 px-7 font-semibold transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                >
                  Contact Us
                </ScrollLink>
              </div>
            </div>

            {/* Chapters 1–4, cross-faded while pinned */}
            {cinematic &&
              heroChapters.map((c, i) => (
                <div key={c.id} aria-hidden={chapter !== i + 1} className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2">
                  <div
                    className={`transition-[opacity,transform,visibility] duration-700 ease-(--ease-expo) ${
                      chapter === i + 1
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : chapter > i + 1
                          ? "invisible -translate-y-6 opacity-0"
                          : "invisible translate-y-6 opacity-0"
                    }`}
                  >
                  <p className="eyebrow tnum text-accent">
                    Product {c.index} / {String(heroChapters.length).padStart(2, "0")}
                  </p>
                  <h2 className="mt-4 text-[clamp(2.25rem,5vw,4.75rem)] font-semibold leading-[0.98]">{c.title}</h2>
                  <p className="mt-5 max-w-[46ch] text-base text-paper/80 md:text-lg">{c.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.chips.map((chip) => (
                      <li key={chip} className="tnum border border-paper/20 bg-ink/60 px-3 py-1.5 font-mono text-xs backdrop-blur-sm">
                        {chip}
                      </li>
                    ))}
                  </ul>
                  <ScrollLink
                    href="#capabilities"
                    tabIndex={chapter === i + 1 ? undefined : -1}
                    className="group mt-7 inline-flex items-center gap-2 border-b border-accent pb-1 text-sm font-semibold text-paper transition-colors hover:text-accent"
                  >
                    View details <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </ScrollLink>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Bottom HUD: story progress, interaction hint, scroll cue */}
        <div className="absolute inset-x-0 bottom-0 border-t border-paper/10 bg-ink/40 backdrop-blur-sm">
          <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-5 py-4 md:px-10">
            <ol className={`min-w-0 gap-1 ${cinematic ? "flex" : "invisible flex"}`} aria-hidden={!cinematic || undefined} aria-label="Products">
              {[{ id: "intro", index: "00", title: "Overview" }, ...heroChapters].map((c, i) => (
                <li key={c.id} className="flex items-center gap-2">
                  <span className={`h-px transition-all duration-500 ${chapter === i ? "w-8 bg-accent" : "w-4 bg-paper/25"}`} />
                  <span className={`eyebrow tnum hidden transition-colors md:inline ${chapter === i ? "text-paper" : "text-fog/60"}`}>
                    {c.index} {chapter === i && <span className="ml-1 hidden xl:inline">{c.title}</span>}
                  </span>
                </li>
              ))}
            </ol>
            <p className="eyebrow hidden shrink-0 items-center gap-2 text-fog sm:flex">
              <Move3d size={14} aria-hidden className="text-accent" />
              {hover ?? (status === "ready" ? "Drag to rotate · hover a part" : status === "fallback" ? "Schematic view" : "Loading")}
            </p>
            <span className="eyebrow shrink-0 text-paper/70">{cinematic ? (chapter < heroChapters.length ? "Scroll" : "Continue ↓") : ""}</span>
          </div>
        </div>
      </div>

      {/* Reduced motion: the same products as a static list */}
      {!cinematic && (
        <ol className="mx-auto grid max-w-[1600px] gap-px bg-paper/10 px-5 py-px md:grid-cols-2 md:px-10 lg:grid-cols-4">
          {heroChapters.map((c) => (
            <li key={c.id} className="bg-ink p-6">
              <p className="eyebrow text-accent">Product {c.index}</p>
              <h2 className="mt-3 text-2xl font-semibold">{c.title}</h2>
              <p className="mt-3 text-sm text-fog">{c.text}</p>
              <p className="tnum mt-4 font-mono text-xs text-paper/80">{c.chips[0]}</p>
            </li>
          ))}
        </ol>
      )}
      {active && <span className="sr-only" aria-live="polite">{`Product ${active.index}: ${active.title}`}</span>}
    </section>
  );
}
