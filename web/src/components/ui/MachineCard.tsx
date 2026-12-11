import { ArrowUpRight } from "lucide-react";
import type { Machine } from "../../data/machines";

interface Props {
  machine: Machine;
  onOpen: (m: Machine) => void;
}

/** One machine panel in the infrastructure track. The whole card opens the detail dialog. */
export function MachineCard({ machine, onOpen }: Props) {
  const { image } = machine;
  const manufacturer = image.kind === "manufacturer";

  return (
    <article
      data-panel={machine.category}
      className="group relative flex w-[82vw] shrink-0 snap-start flex-col border border-paper/10 bg-coal sm:w-[380px] lg:w-[min(30vw,420px)]"
    >
      <div className={`relative aspect-[4/3] overflow-hidden lg:aspect-[16/11] ${manufacturer ? "bg-white" : "bg-steel"}`}>
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full transition-transform duration-[1.4s] ease-(--ease-expo) group-hover:scale-[1.05] ${manufacturer ? "object-contain p-[8%]" : "object-cover"}`}
        />
        <span className={`eyebrow absolute left-3 top-3 px-2 py-1 !text-[9px] ${manufacturer ? "bg-ink text-paper" : "bg-ink/75 text-paper"}`}>
          {manufacturer ? "Manufacturer image" : "JTS shop floor"}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow text-accent">{machine.code}</p>
        <h3 className="mt-3 text-2xl font-semibold leading-tight">{machine.name}</h3>
        <p className="mt-2 text-sm text-fog">{machine.description}</p>
        <dl className="mt-6 border-t border-paper/10">
          {machine.specs.map((s) => (
            <div key={s.label} className="flex justify-between gap-4 border-b border-paper/10 py-2.5 text-sm">
              <dt className="text-fog">{s.label}</dt>
              <dd className="tnum text-right font-mono text-[13px]">{s.value}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          data-cursor="Details"
          onClick={() => onOpen(machine)}
          className="mt-auto flex items-center justify-between pt-6 text-left text-sm font-medium after:absolute after:inset-0 after:content-[''] hover:text-accent"
        >
          View machine details <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only">: {machine.name}</span>
        </button>
      </div>
    </article>
  );
}
