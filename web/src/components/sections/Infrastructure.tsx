import { ScanLine } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { Photo, PhotoSlot } from "../ui/Photo";
import { categories, machines, probingNote } from "../../data/machines";

/** Machine list grouped like a plant list: CNC, tool room, boring & drilling, handling. */
export function Infrastructure() {
  return (
    <section id="infrastructure" aria-labelledby="infra-title" className="border-t border-line bg-white py-16 md:py-24">
      <div className="container-page">
        <SectionHeader
          id="infra-title"
          kicker="Infrastructure"
          title="Machines on our shop floor"
          intro="A 5,300 sq ft shop floor with CNC machining, a tool room, jig boring and heavy-part handling."
        />

        <p className="mt-8 flex gap-3 rounded-[4px] border border-line bg-brand-tint p-4 text-sm text-ink">
          <ScanLine size={20} aria-hidden className="shrink-0 text-brand" />
          {probingNote}
        </p>

        {categories.map((c) => {
          const list = machines.filter((m) => m.category === c.id);
          return (
            <div key={c.id} className="mt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                <h3 className="text-xl font-bold">{c.label}</h3>
                <p className="text-sm text-muted">{c.summary}</p>
              </div>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {list.map((m) => (
                  <li key={m.id} className="flex flex-col">
                    <Photo image={m.image} fit={m.image.kind === "manufacturer" ? "contain" : "cover"} />
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted">{m.type}</p>
                    <h4 className="mt-1 text-base font-bold">{m.name}</h4>
                    <p className="mt-1 text-sm">{m.description}</p>
                    <dl className="mt-3 divide-y divide-line border-t border-line text-sm">
                      {m.specs.map((s) => (
                        <div key={s.label} className="flex justify-between gap-3 py-2">
                          <dt className="text-muted">{s.label}</dt>
                          <dd className="tnum text-right font-medium text-ink">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </li>
                ))}
                {c.id === "cnc" && (
                  <li className="sm:col-span-2 lg:col-span-4">
                    <PhotoSlot label="Our CNC section on the shop floor (the machine images above are the manufacturers' catalogue pictures)" frameClassName="aspect-[16/5]" />
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
