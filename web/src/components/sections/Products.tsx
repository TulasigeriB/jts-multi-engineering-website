import { useState } from "react";
import { ArrowRight, Box, CalendarClock } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { Photo } from "../ui/Photo";
import { Modal } from "../ui/Modal";
import { ProductViewer } from "../ui/ProductViewer";
import { ScrollLink } from "../ui/ScrollLink";
import { products, supportAreas } from "../../data/capabilities";
import { REQUIREMENT_EVENT } from "../../data/site";
import { delay } from "../../lib/reveal";

/** Product id → option in the enquiry form, so "Request a quote" preselects it. */
export const requirementFor: Record<string, string> = {
  "mould-bases": "Mould base",
  "injection-moulds": "Plastic injection mould",
  "die-casting-dies": "Die-casting die",
  "precision-parts": "Precision machined parts",
};

export function Products() {
  const [viewer, setViewer] = useState<number | null>(null);

  return (
    <section id="products" aria-labelledby="products-title" className="bg-white py-16 md:py-24">
      <div className="container-page">
        <SectionHeader
          id="products-title"
          kicker="Products"
          title="Mould bases, moulds, dies and precision machined parts"
          intro="Custom mould bases, plastic injection moulds, pressure die-casting dies and precision machined components, built to your drawings in our Bengaluru tool room. Monthly capacities are what our current shop floor delivers."
        />

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((p, i) => (
            <li key={p.id} id={`product-${p.id}`} data-reveal style={delay(i % 2)} className="card card-hover flex flex-col overflow-hidden">
              <div className="grid grid-cols-2 gap-px bg-line">
                {p.images.slice(0, 2).map((img) => (
                  <Photo key={img.src} image={img} zoom sizes="(min-width: 768px) 300px, 50vw" className={p.images.length === 1 ? "col-span-2" : ""} frameClassName={`${p.images.length === 1 ? "aspect-[8/3]" : "aspect-[4/3]"} !rounded-none !border-0`} />
                ))}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <span className="tnum rounded-full bg-navy-tint px-3 py-1 text-sm font-semibold text-navy">
                    {p.capacity.value} {p.capacity.unit}
                  </span>
                </div>
                <p className="mt-3">{p.summary}</p>
                <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
                  {p.details.map((d) => (
                    <div key={d.label} className="grid grid-cols-[100px_1fr] gap-3 py-2.5">
                      <dt className="font-medium text-muted">{d.label}</dt>
                      <dd className="text-ink">{d.value}</dd>
                    </div>
                  ))}
                </dl>
                {p.upcoming && (
                  <p className="mt-4 flex items-center gap-2 text-sm text-body">
                    <CalendarClock size={16} aria-hidden className="text-brand" />
                    Planned for 2027: {p.upcoming}
                  </p>
                )}
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <ScrollLink
                    href="#contact"
                    onClick={() => window.dispatchEvent(new CustomEvent(REQUIREMENT_EVENT, { detail: requirementFor[p.id] }))}
                    className="btn btn-primary"
                  >
                    Request a quote <ArrowRight size={16} aria-hidden />
                  </ScrollLink>
                  <button type="button" onClick={() => setViewer(i)} className="btn btn-secondary">
                    <Box size={16} aria-hidden /> View 3D model
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-12 rounded-xl border border-line bg-mist p-6 md:p-8">
          <h3 className="text-lg font-bold">Also supported: tooling, trials and sub-assemblies</h3>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {supportAreas.map((s) => (
              <li key={s.title}>
                <p className="font-semibold text-ink">{s.title}</p>
                <p className="mt-1 text-sm">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Modal open={viewer !== null} onClose={() => setViewer(null)} label={viewer !== null ? `3D model: ${products[viewer].title}` : "3D model"} className="max-w-[1180px]">
        {viewer !== null && <ProductViewer product={products[viewer]} index={viewer} />}
      </Modal>
    </section>
  );
}
