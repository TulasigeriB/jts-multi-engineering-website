import { useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ScanLine } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { MachineCard } from "../ui/MachineCard";
import { Modal } from "../ui/Modal";
import { useScroll } from "../layout/SmoothScroll";
import { useGsap } from "../../hooks/useGsap";
import { MQ, ScrollTrigger, gsap } from "../../lib/animations";
import { categories, machines, probingNote, type CategoryId, type Machine } from "../../data/machines";

export function Infrastructure() {
  const [active, setActive] = useState<CategoryId>("cnc");
  const [detail, setDetail] = useState<Machine | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const { scrollTo } = useScroll();

  const activeFromScroll = (scrolledX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const panels = Array.from(track.querySelectorAll<HTMLElement>("[data-panel]"));
    const probe = scrolledX + window.innerWidth * 0.35;
    let current = panels[0]?.dataset.panel as CategoryId;
    for (const p of panels) if (p.offsetLeft <= probe) current = p.dataset.panel as CategoryId;
    setActive((prev) => (prev === current ? prev : current));
  };

  const ref = useGsap<HTMLElement>((mm, root) => {
    const track = root.querySelector<HTMLElement>("[data-track]")!;
    const pinEl = root.querySelector<HTMLElement>("[data-pin]")!;
    const bar = root.querySelector<HTMLElement>("[data-progress]")!;

    // Desktop with motion: pin the section and drive the track sideways with vertical scroll.
    mm.add(MQ.desktopMotion, () => {
      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(bar, { scaleX: self.progress });
            activeFromScroll(self.progress * distance());
          },
        },
      });
      stRef.current = tween.scrollTrigger ?? null;
      gsap.from(track.children, {
        x: 120,
        autoAlpha: 0,
        duration: 1.4,
        stagger: 0.07,
        ease: "expo.out",
        scrollTrigger: { trigger: pinEl, start: "top 70%", once: true },
      });
      return () => {
        stRef.current = null;
      };
    });

    // Elsewhere the track scrolls natively (touch swipe, trackpad, buttons).
    mm.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
      const onScroll = () => {
        const max = track.scrollWidth - track.clientWidth;
        gsap.set(bar, { scaleX: max > 0 ? track.scrollLeft / max : 0 });
        activeFromScroll(track.scrollLeft);
      };
      track.addEventListener("scroll", onScroll, { passive: true });
      return () => track.removeEventListener("scroll", onScroll);
    });
  });

  const goToCategory = (id: CategoryId) => {
    const track = trackRef.current;
    const panel = track?.querySelector<HTMLElement>(`[data-panel="${id}"]`);
    if (!track || !panel) return;
    const st = stRef.current;
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const x = Math.max(0, panel.offsetLeft - track.offsetLeft - pad);
    if (st) {
      const distance = track.scrollWidth - track.clientWidth;
      const y = st.start + (Math.min(x, distance) / distance) * (st.end - st.start);
      scrollTo(y + 2);
    } else {
      track.scrollTo({ left: x, behavior: window.matchMedia(MQ.motion).matches ? "smooth" : "auto" });
    }
    setActive(id);
  };

  const step = (dir: 1 | -1) => {
    const i = categories.findIndex((c) => c.id === active);
    const next = categories[Math.min(categories.length - 1, Math.max(0, i + dir))];
    goToCategory(next.id);
  };

  const counts = Object.fromEntries(categories.map((c) => [c.id, machines.filter((m) => m.category === c.id).length]));

  return (
    <section ref={ref} id="infrastructure" aria-labelledby="infra-title" className="relative border-t border-paper/10 bg-graphite">
      <div className="mx-auto max-w-[1600px] px-5 pt-24 md:px-10 md:pt-36">
        <SectionHeading
          id="infra-title"
          index="02"
          eyebrow="Manufacturing infrastructure"
          title="The shop floor, machine by machine."
          intro="5,300 sq ft at Rajajinagar Industrial Town: CNC machining, a full tool room, jig boring and heavy drilling, with safe handling for heavy blocks."
        />
      </div>

      <div data-pin className="relative flex flex-col pb-20 pin:h-screen pin:justify-center pin:pb-0 pin:pt-[72px]">
        <div className="mx-auto mb-8 flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-4 px-5 md:px-10">
          <div role="group" aria-label="Machine categories" className="-mx-1 flex max-w-full gap-1 overflow-x-auto">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={active === c.id}
                onClick={() => goToCategory(c.id)}
                className={`flex h-11 shrink-0 items-center gap-2 border px-4 text-sm transition-colors ${
                  active === c.id ? "border-accent bg-accent text-ink" : "border-paper/15 text-paper/80 hover:border-paper/50"
                }`}
              >
                {c.label}
                <span className="tnum font-mono text-[11px] opacity-70">{String(counts[c.id]).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-1">
            <button type="button" onClick={() => step(-1)} aria-label="Previous category" className="grid h-11 w-11 place-items-center border border-paper/15 hover:border-paper/60">
              <ArrowLeft size={18} aria-hidden />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next category" className="grid h-11 w-11 place-items-center border border-paper/15 hover:border-paper/60">
              <ArrowRight size={18} aria-hidden />
            </button>
          </div>
        </div>

        <p aria-live="polite" className="mx-auto mb-6 w-full max-w-[1600px] px-5 text-sm text-fog md:px-10">
          {categories.find((c) => c.id === active)?.summary}
        </p>

        <div
          ref={trackRef}
          data-track
          tabIndex={0}
          aria-label="Machines. Scroll sideways to see more."
          className="flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 md:scroll-px-10 [scrollbar-width:thin] md:gap-6 md:px-10 pin:snap-none pin:overflow-visible"
        >
          {machines.map((m, i) => (
            <FragmentWithNote key={m.id} showNote={i === 1}>
              <MachineCard machine={m} onOpen={setDetail} />
            </FragmentWithNote>
          ))}
          <div aria-hidden className="w-1 shrink-0" />
        </div>

        <div className="mx-auto mt-8 w-full max-w-[1600px] px-5 md:px-10">
          <div className="h-px w-full bg-paper/10">
            <div data-progress className="h-px origin-left scale-x-0 bg-accent" />
          </div>
        </div>
      </div>

      <Modal open={detail !== null} onClose={() => setDetail(null)} label={detail ? `${detail.name} details` : "Machine details"} className="max-w-5xl">
        {detail && <MachineDetail machine={detail} />}
      </Modal>
    </section>
  );
}

/** Inserts the Renishaw probing note as its own panel after the second CNC machine. */
function FragmentWithNote({ children, showNote }: { children: ReactNode; showNote: boolean }) {
  return (
    <>
      {children}
      {showNote && (
        <aside data-panel="cnc" className="flex w-[82vw] shrink-0 snap-start flex-col justify-between border border-accent/40 bg-ink p-8 sm:w-[340px] lg:w-[min(24vw,340px)]">
          <ScanLine size={28} className="text-accent" aria-hidden />
          <div>
            <p className="eyebrow text-accent">Precision automation</p>
            <p className="mt-4 font-display text-xl font-medium leading-snug md:text-2xl">{probingNote}</p>
          </div>
        </aside>
      )}
    </>
  );
}

function MachineDetail({ machine }: { machine: Machine }) {
  const { image } = machine;
  const manufacturer = image.kind === "manufacturer";
  return (
    <div className="grid border border-paper/10 bg-coal md:grid-cols-2">
      <div className={`relative grid place-items-center p-6 ${manufacturer ? "bg-white" : "bg-steel"}`}>
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          className="h-auto max-h-[55vh] w-full object-contain"
          style={{ maxWidth: Math.round(image.width * 1.6) }}
        />
        <span className="eyebrow absolute bottom-3 left-3 bg-ink px-2 py-1 !text-[9px] text-paper">
          {manufacturer ? "Manufacturer image of the installed model" : "Photographed at JTS"}
        </span>
      </div>
      <div className="p-6 md:p-10">
        <p className="eyebrow text-accent">{machine.code}</p>
        <h3 className="mt-3 text-3xl font-semibold md:text-4xl">{machine.name}</h3>
        <p className="mt-2 text-fog">{machine.type}</p>
        <p className="mt-6 text-paper/85">{machine.description}</p>
        <dl className="mt-8 border-t border-paper/10">
          {machine.specs.map((s) => (
            <div key={s.label} className="flex justify-between gap-4 border-b border-paper/10 py-3">
              <dt className="text-sm text-fog">{s.label}</dt>
              <dd className="tnum text-right font-mono text-sm">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="eyebrow mt-8 text-fog">Used for</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {machine.applications.map((a) => (
            <li key={a} className="border border-paper/15 px-3 py-1.5 text-sm">
              {a}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
