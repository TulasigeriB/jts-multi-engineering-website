import { ChevronDown } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { contact, industries } from "../../data/company";
import { products } from "../../data/capabilities";
import { delay } from "../../lib/reveal";

/** Answers use only facts already on the site (company profile). They also feed the FAQPage structured data. */
export const faqs: { q: string; a: string }[] = [
  {
    q: "What does JTS Multi Engineering Solutions manufacture?",
    a: "We manufacture custom mould bases, plastic injection moulds, pressure die-casting dies for aluminium and zinc parts, and precision machined components, jigs and fixtures, all built to customer drawings in our Bengaluru tool room.",
  },
  {
    q: "Where is your factory in Bangalore?",
    a: `Our works are at ${contact.addressLines.join(", ")}, in Rajajinagar Industrial Town, close to Bengaluru's manufacturing hubs.`,
  },
  {
    q: "What is your monthly production capacity?",
    a: products.map((p) => `${p.title}: ${p.capacity.value.toLowerCase()} ${p.capacity.unit}`).join("; ") + ".",
  },
  {
    q: "Which machines do you use?",
    a: "Three CNC vertical machining centres (AWEA BM1020, BFW Vayu BMV 51 TC24 and EUMACH), an Ace Super Jobber 500 LM CNC turning centre, an Oerlikon jig borer, surface grinders up to 1,000 mm, DRO milling machines and a Raboma radial drill. The AWEA and BFW VMCs have Renishaw tool probing.",
  },
  {
    q: "Do you take VMC machining, jig boring and surface grinding work to drawing?",
    a: "Yes. We machine precision parts, plates, fixtures and small sub-assemblies to customer drawings in small batches, with stage-wise inspection.",
  },
  {
    q: "Which drawing formats can I send for a quote?",
    a: `Send 2D or 3D drawings as STEP, IGES, DXF, DWG or PDF to ${contact.email}. We review geometry, material and critical tolerances and give clear feasibility feedback before we quote.`,
  },
  {
    q: "How do you inspect parts and tools?",
    a: "A dedicated quality team inspects every job at work-in-progress, stage and final inspection, using height gauges, bore gauges, micrometers, verniers, a surface plate, slip gauges and dial indicators. Inspection reports go with each delivery.",
  },
  {
    q: "Which industries do you serve?",
    a: industries.map((i) => i.name).join(", ") + ".",
  },
];

export function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-white py-16 md:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeader
          id="faq-title"
          kicker="FAQ"
          title="Questions buyers ask us"
          intro="About our mould bases, moulds, die-casting dies and precision machining in Bengaluru."
        />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} data-reveal style={delay(i % 4)} className="card group open:shadow-[var(--shadow-lift)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-semibold tracking-normal">{f.q}</h3>
                <ChevronDown size={20} aria-hidden className="shrink-0 text-navy transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-[15px]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  );
}
