import { Car, Cog, FlaskConical, HeartPulse, Package, Plane, ShoppingBag, Zap, type LucideIcon } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { customers, engagements, industries } from "../../data/company";
import { delay } from "../../lib/reveal";

const icons: Record<string, LucideIcon> = {
  Automotive: Car,
  "Medical devices": HeartPulse,
  "Plastics & packaging": Package,
  "Consumer goods": ShoppingBag,
  "Machine tools": Cog,
  "Motor industries": Zap,
  "R&D organisations & research institutions": FlaskConical,
  "Aerospace & defence": Plane,
};

/** Sectors served, notable work and customers (names only; no logos are used without permission). */
export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="border-t border-line bg-white py-16 md:py-24">
      <div className="container-page">
        <SectionHeader id="industries-title" kicker="Industries & applications" title="Industries we supply tooling and machined parts to" />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => {
            const Icon = icons[ind.name] ?? Cog;
            return (
              <li key={ind.name} data-reveal style={delay(i % 4)} className="card card-hover group p-5">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-tint transition-colors duration-300 group-hover:bg-navy">
                  <Icon size={24} aria-hidden className="text-navy transition-colors duration-300 group-hover:text-white" />
                </span>
                <p className="mt-3 font-semibold text-ink">{ind.name}</p>
                <p className="mt-1 text-sm">{ind.note}</p>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-14 text-xl font-bold">Track record</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {engagements.map((e, i) => (
            <article key={e.client} data-reveal style={delay(i)} className="card card-hover border-l-4 border-l-navy p-6">
              <p className="kicker">{e.sector}</p>
              <h4 className="mt-2 text-lg font-bold">{e.client}</h4>
              <p className="mt-2 text-sm">{e.text}</p>
            </article>
          ))}
        </div>

        <h3 className="mt-14 text-xl font-bold">Customers include</h3>
        <ul data-reveal className="card mt-6 grid grid-cols-3 gap-px overflow-hidden bg-line">
          {customers.map((c) => (
            <li key={c} className="grid min-h-20 place-items-center bg-white px-2 text-center text-sm font-bold text-navy/80 transition-colors hover:text-navy md:text-lg">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
