import { Car, Cog, FlaskConical, HeartPulse, Package, Plane, ShoppingBag, Zap, type LucideIcon } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { customers, engagements, industries } from "../../data/company";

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
        <SectionHeader id="industries-title" kicker="Industries & applications" title="Sectors we supply" />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => {
            const Icon = icons[ind.name] ?? Cog;
            return (
              <li key={ind.name} className="rounded-[4px] border border-line p-5 transition-colors hover:border-brand">
                <Icon size={26} aria-hidden className="text-brand" />
                <p className="mt-3 font-semibold text-ink">{ind.name}</p>
                <p className="mt-1 text-sm">{ind.note}</p>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-14 text-xl font-bold">Track record</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {engagements.map((e) => (
            <article key={e.client} className="rounded-[4px] border border-line bg-mist p-6">
              <p className="kicker">{e.sector}</p>
              <h4 className="mt-2 text-lg font-bold">{e.client}</h4>
              <p className="mt-2 text-sm">{e.text}</p>
            </article>
          ))}
        </div>

        <h3 className="mt-14 text-xl font-bold">Customers include</h3>
        <ul className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-[4px] border border-line bg-line">
          {customers.map((c) => (
            <li key={c} className="grid min-h-20 place-items-center bg-white px-2 text-center text-sm font-bold text-ink/80 md:text-lg">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
